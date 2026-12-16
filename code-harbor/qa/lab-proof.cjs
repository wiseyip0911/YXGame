// Independent reference searches for the four optimization/strategy games.
'use strict';
const assert=require('node:assert/strict');
require('../dist/core.js');
require('../dist/lab.js');
const {games,make,verify}=CodeBay;
const total=(a,key)=>a.reduce((s,x)=>s+x[key],0);
let candidates=0,levels=0;
function check(q){
  const g=games[q.id],v=verify(q);
  if(q.id==='pack'||q.id==='berth'){
    let answer=0;
    for(let mask=1;mask<2**q.items.length;mask++){
      const indices=q.items.map((x,i)=>i).filter(i=>mask&(1<<i));
      const goods=indices.map(i=>q.items[i]);
      let feasible,score;
      if(q.id==='pack'){
        feasible=total(goods,'w')<=q.cap&&(q.d!==2||goods.length<=q.slots)&&(q.d!==4||total(goods,'b')<=q.size);
        score=total(goods,'p')+(goods.filter(x=>x.twin).length===2?6:0);
      }else{
        // Sweep touching ends before starts. Cleaning postpones an end.
        const events=goods.flatMap(x=>[[x.l,1],[x.r+(q.d===2?1:0),-1]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
        let count=0;
        feasible=q.d===0?total(goods,'r')<=q.span:events.every(([,delta])=>(count+=delta)<=(q.d===3?2:1));
        score=q.d===4?total(goods,'pay'):goods.length;
      }
      if(feasible)answer=Math.max(answer,score);
      assert.equal(g.judge(q,indices).ok,feasible&&score>=(q.target??q.best));
      candidates++;
    }
    assert.equal(answer,q.best);
    assert.equal(v.verdict.optimal,true);
  }else if(q.id==='stairs'){
    const finals=[];
    function visit(col,path,score,key){
      if(col===q.cols.length){
        if(q.d!==4||key)finals.push(score);
        candidates++;
        return;
      }
      for(let i=0;i<3;i++){
        const cell=q.cols[col][i];
        if(cell.block||Math.abs(i-(path.at(-1)??1))>1)continue;
        visit(col+1,path.concat(i),score+cell.v,key||cell.key);
      }
    }
    visit(0,[],0,false);
    assert.equal(q.value,(q.d===2?Math.min:Math.max)(...finals));
    assert.equal(v.verdict.optimal,true);
  }else{
    // A bottom-up table checks every possible pile pair, independently of
    // the recursive move selector used by the opponent.
    const [one,two=0]=q.start.p;
    const wins=[];
    for(let x=0;x<=one;x++){
      wins[x]=[];
      for(let y=0;y<=two;y++){
        wins[x][y]=!x&&!y?q.misere:q.allowed.some(k=>
          (k<=x&&!wins[x-k][y])||(k<=y&&!wins[x][y-k]));
        candidates++;
      }
    }
    assert(wins[one][two]);
    const [row,k]=v.keys[0].split('-').map(Number);
    assert.equal(wins[one-(row?0:k)][two-(row?k:0)],false);
  }
  levels++;
}
for(const id of ['pack','berth','stairs','nim'])for(let d=0;d<5;d++)for(let n=0;n<4;n++){
  check(make(id,d,n));
  for(let i=0;i<16;i++)check(make(id,d,n,CodeBay.base(id,d,n)^((i+1)*41729),true));
}
console.log({levels,candidates});
