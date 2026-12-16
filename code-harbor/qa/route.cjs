'use strict';
const assert = require('node:assert/strict');
require('../dist/core.js');
require('../dist/route.js');
const {games,make,step,base,copy}=CodeBay;
let rounds=0,moves=0;
const repeat=Number(process.argv[2]||40);
for (const [id,spec] of Object.entries(games)){
  const boards=new Map(),solutions=[];
  assert.equal(spec.skills.length,5);
  assert.equal(new Set(spec.skills).size,5);
  assert.ok(spec.skills.every(k=>k.length<=12));
  assert.ok(spec.name.length<=6&&spec.brief.length<=10,id);
  for(let d=0;d<5;d++){
    const paths=new Set();
    for(let n=0;n<4;n++)for(let index=0;index<=repeat;index++){
      const seed=index?(base(id,d,n)+Math.imul(index,0x9364aa93))>>>0:base(id,d,n);
      const desc=[id,d,n,seed].join(' ');
      const q=make(id,d,n,seed,index>0);
      for(const [field,length] of Object.entries({goal:16,tip:22,hint:34,idea:34,test:5})){
        assert.ok(q[field]?.length>0&&q[field].length<=length,desc+' '+field+' '+q[field]);
      }
      const keys=spec.solve(q);assert.ok(keys.length,desc);
      let state=copy(q.start);
      if(!index){
        const start=spec.html(q,state)+q.goal;
        assert.ok(!boards.has(start),desc+' duplicate '+boards.get(start));
        boards.set(start,desc);paths.add(keys.join('/'));
        assert.deepEqual(copy(q),make(id,d,n),desc+' deterministic JSON');
      }
      assert.equal(spec.judge(q,state).ok,false,desc);
      for(const key of keys){
        assert.equal(typeof key,'string');
        if(index<4){
          const html=spec.html(q,state);
          const controls=[...html.matchAll(/<button[^>]+data-v="([^"]+)"[^>]*>/g)];
          assert.equal(controls.length,new Set(controls.map(x=>x[1])).size,desc+' duplicate control');
          assert.ok(controls.some(([tag,k])=>k===key&&!tag.includes(' disabled')),desc+' missing '+key);
          assert.ok(!html.includes('undefined')&&!html.includes('NaN'),desc+' unsafe HTML');
          const before=copy(state),failed=spec.judge(q,state);
          assert.deepEqual(before,state,desc+' judgement changes state');
          assert.ok(!failed.ok&&failed.msg.length<=30,desc+' early or invalid judgment');
        }
        state=step(q,state,key);
        assert.ok(state,desc+' invalid move '+key);
        moves++;
      }
      const final=spec.judge(q,state);
      assert.ok(final.ok&&final.msg.length<=30&&final.optimal!==false&&(!final.score||final.score.length<=16),desc);
      rounds++;
    }
    solutions.push(paths.size);
  }
  console.log(id,boards.size,'base boards, distinct solutions by tier:',solutions.join('/'));
}
console.log({rounds,moves});

