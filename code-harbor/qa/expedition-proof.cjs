// Read-only cross-check. Independent objectives are calculated from visible puzzle data.
'use strict';
const assert=require('node:assert/strict');
require('../dist/core.js');require('../dist/expedition.js');
const range=n=>Array.from({length:n},(_,i)=>i);
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const add=a=>a.reduce((s,x)=>s+x,0);
const move=(q,keys)=>CodeBay.run(q,keys);
const check=(q,b)=>CodeBay.games[q.id].judge(q,b);
const scores={generated:0,objective:0,invalidChecked:0,validOptimal:0,suboptimal:{},shortcuts:{},format:{},iceMats:0,iceWithMats:0};
let where;
function probe(q,b,legal,best){
  const v=check(q,b);
  if(!legal){
    assert.equal(v.ok,false,'accepted illegal '+JSON.stringify([b,v]));
    scores.invalidChecked++;
  }else if(best){
    assert.equal(v.ok,true,'rejected optimal '+JSON.stringify([b,v]));
    assert.notEqual(v.optimal,false);
    scores.validOptimal++;
  }else if(v.ok){
    assert.notEqual(v.optimal,true);
    const k=q.id+'-'+q.d;
    scores.suboptimal[k]=(scores.suboptimal[k]||0)+1;
  }
}
function shortcut(q,b,kind){
  if(check(q,b).ok)scores.shortcuts[kind]=(scores.shortcuts[kind]||0)+1;
}
function optimum(q,actual,want){
  assert.equal(actual,want,'wrong optimum for '+where+' '+JSON.stringify(q));
  scores.objective++;
}
function shortest(start,goal,next){
  let states=[start],seen=new Set([JSON.stringify(start)]);
  for(let depth=0;states.length;depth++){
    const more=[];
    for(const board of states){
      if(goal(board))return depth;
      for(const b of next(board)){
        const sig=JSON.stringify(b);
        if(!seen.has(sig)){seen.add(sig);more.push(b)}
      }
    }
    states=more;
  }
  return Infinity;
}
const xy=(p,s)=>[p%s,Math.floor(p/s)];
const slide=[[0,-1],[1,0],[0,1],[-1,0]];
function paths(q){
  const {s}=q;
  if(q.id==='tile'){
    const step=(a,k)=>{
      const result=[];
      for(let i=0;i<a.length;i++){
        const [x,y]=xy(i,s);
        const [u,v]={r:[s-y-1,x],l:[y,s-x-1],h:[s-1-x,y],v:[x,s-1-y],t:[y,x],c:[(x+s-1)%s,y],p:[x,(y+s-1)%s]}[k];
        result[u+s*v]=a[i];
      }
      return result;
    };
    return shortest(q.a,a=>eq(a,q.target),a=>q.keys.map(k=>step(a,k)));
  }
  if(q.id==='paint'){
    const apply=(a,k)=>{
      const reached=new Set([0]);
      for(const i of reached){
        const [x,y]=xy(i,s);
        for(let j=0;j<a.length;j++){
          const [u,v]=xy(j,s),dx=Math.abs(u-x),dy=Math.abs(v-y);
          if(a[j]===a[0]&&(q.diag?Math.max(dx,dy):dx+dy)===1)reached.add(j);
        }
      }
      return a.map((x,i)=>reached.has(i)?k:x);
    };
    return shortest(q.a,a=>new Set(a).size===1&&(q.target==null||a[0]===q.target),a=>q.keys.filter(k=>k!==a[0]).map(k=>apply(a,k)));
  }
  if(q.id==='ice'){
    const next=([p,left])=>slide.map(([dx,dy])=>{
      let [x,y]=xy(p,s),remaining=left;
      for(let j=0;j<s;j++){
        const rx=x+dx,ry=y+dy,t=rx+ry*s;
        if(Math.min(rx,ry)<0||Math.max(rx,ry)>=s||q.rock.includes(t))break;
        [x,y]=[rx,ry];remaining=remaining.filter(k=>k!==t);
        if(q.stops.includes(t))break;
      }
      return [x+y*s,remaining];
    });
    if(q.stops.length){scores.iceWithMats++;if(q.path.some((_,i)=>q.stops.includes(move(q,q.path.slice(0,i+1)).i)))scores.iceMats++}
    return shortest([q.start.i,q.toys],([p,left])=>p===q.end&&!left.length,next);
  }
  const N=q.target.length;let best=Infinity;
  for(let k=0;k<4**N;k++){
    const taps=range(N).map(i=>(k>>(i*2))&3);
    const good=taps.every((t,i)=>{
      const prev=q.d&&(i>0||q.d>=3)?taps[(i+N-1)%N]*(q.d===1?1:-1):0;
      const skip=q.d===4?taps[(i+N-2)%N]:0;
      return (q.start.a[i]+t+prev+skip+4)%4===q.target[i];
    });
    if(good)best=Math.min(best,add(taps));
  }
  return best;
}
function flags(q){
  const {d,x,y}=q,N=x.length;
  let best=0;
  if(d===4){
    const dp=range(N+1).map(()=>Array(N+1).fill(0));
    for(let i=1;i<=N;i++)for(let j=1;j<=N;j++)
      dp[i][j]=x[i-1]===y[j-1]?1+dp[i-1][j-1]:Math.max(dp[i-1][j],dp[i][j-1]);
    best=dp[N][N];
  }else{
    for(let i=0;i<N;i++)for(let j=0;j<N;j++){
      if(!d&&(i||j))continue;
      let diff=0;
      for(let k=0;k+Math.max(i,j)<N;k++){
        if(x[i+k]!==y[j+k])diff++;
        if(d===1&&(i+k!==N-1||j+k!==N-1))continue;
        if(diff<=(d===3?1:0))best=Math.max(best,k+1);
      }
    }
  }
  if(d===3)shortcut(q,{x:[0],y:[0]},'oneFlag');
  optimum(q,q.path.length/2,best);
}
function maxPal(q){
  const a=q.a,n=a.length,dp=range(n).map(()=>Array(n).fill(0));
  for(let len=1;len<=n;len++)for(let i=0;i+len<=n;i++){
    const j=i+len-1;
    dp[i][j]=i===j?1:a[i]===a[j]?2+dp[i+1][j-1]:Math.max(dp[i+1][j],dp[i][j-1]);
  }
  optimum(q,q.path.length,n-dp[0][n-1]);
  shortcut(q,range(n).filter(i=>/[DE]/.test(a[i])),'removeDE');
  if(q.d===4)for(let i=0;i<n;i++)for(let j=0;j<i;j++){
    if(a[i]===a[j])probe(q,range(n).filter(t=>t!==i&&t!==j),true,dp[0][n-1]===2);
  }
}
function sequence(q){
  const {a,target,d}=q,options=[];
  const search=(I)=>{
    if(I.length===target.length){options.push(I);return}
    for(let i=(I.at(-1)??-1)+1;i<a.length;i++){
      if(I.length&&i-I.at(-1)>(d<2?1:d===3?2:99))break;
      if(target[I.length]===a[i]||target[I.length]==='?')search([...I,i]);
    }
  };
  search([]);
  const width=I=>I.at(-1)-I[0]+1,best=Math.min(...options.map(width));
  options.forEach(I=>probe(q,I,true,d!==4||width(I)===best));
  if(d===4)optimum(q,width(q.path),best);
}
function span(q){
  const {a,len,d,target}=q,options=[];
  for(let x=0;x<a.length;x++)for(let y=x;y<a.length;y++){
    const v=add(a.slice(x,y+1)),length=y-x+1;
    const legal=[v===target,length===len,v>=target,true,length<=len][d];
    options.push({b:[x,y],legal,score:d===2?-length:v});
    if(d>=3&&v<0&&length===1)shortcut(q,[x,y],'oneNegative');
  }
  const best=Math.max(...options.filter(o=>o.legal).map(o=>o.score));
  optimum(q,options.find(o=>eq(o.b,q.path)).score,best);
  for(const o of options)probe(q,o.b,o.legal,o.score===best);
}
function fuse(q){
  const {a}=q.start,n=a.length;
  if(q.d>0){
    for(let i=0;i<n-1;i++){
      let b=move(q,[i,i+1]);
      while(b.a.length>1)b=CodeBay.step(q,CodeBay.step(q,b,0),1);
      probe(q,b,true,b.cost===q.cost);
    }
  }
  if(q.d===4){
    const dp=a.map(()=>Array(n).fill(0));
    for(let L=2;L<=n;L++)for(let i=0;i+L<=n;i++){
      const j=i+L-1;
      dp[i][j]=add(a.slice(i,j+1))+Math.min(...range(L-1).map(k=>dp[i][i+k]+dp[i+k+1][j]));
    }
    return optimum(q,q.cost,dp[0][n-1]);
  }
  const numbers=a.slice();let answer=0;
  while(numbers.length>1){
    numbers.sort((x,y)=>q.d===3?x-y:y-x);
    const v=numbers.pop()+numbers.pop();answer+=v;numbers.push(v);
  }
  optimum(q,q.cost,answer);
}
function rise(q){
  const {a,d,values}=q,dp=[];
  const test=(i,j)=>[a[j]<a[i],a[j]>a[i],a[j]<=a[i],a[j]<a[i]&&a[i]<=3+a[j],a[j]<a[i]][d];
  for(let i=0;i<a.length;i++){
    dp.push((d===4?values[i]:1)+Math.max(0,...range(i).filter(j=>test(i,j)).map(j=>dp[j])));
  }
  optimum(q,q.best,Math.max(...dp));
  for(let j=0;j<a.length;j++)for(let i=j+1;i<a.length;i++)probe(q,[j,i],test(i,j),(d===4?values[i]+values[j]:2)===q.best);
}
function coins(q){
  let best=Infinity;
  const rec=(i,rem,c)=>{
    if(!rem){best=Math.min(best,c);return}
    if(i<0||rem<0||c>=best)return;
    for(let j=Math.min(Math.floor(rem/q.v[i]),q.stock[i]);j>=0;j--)rec(i-1,rem-j*q.v[i],c+j*q.cost[i]);
  };
  rec(q.v.length-1,q.goalValue,0);
  optimum(q,q.best,best);
  if(q.d>=1&&q.d<=2)probe(q,Array(q.goalValue).fill(0),true,best===q.goalValue);
  for(const i of range(q.stock.length))assert.equal(CodeBay.step(q,Array(q.stock[i]).fill(i),i),null);
}
function merge(q){
  const all=q.groups.flatMap((a,j)=>a.map(v=>[v,j]));
  const rank=q.d===4?[2,0,1]:[0,1,2];
  all.sort(([u,i],[v,j])=>q.down?v-u:u-v||rank[i]-rank[j]);
  const expected=all.map(([v])=>v),ties=q.d===2||q.d===4;
  const order=all.map(([,j])=>j);
  probe(q,order,true,true);
  for(let i=0;i<order.length;i++)for(let j=i+1;j<order.length;j++){
    const p=order.slice();[p[i],p[j]]=[p[j],p[i]];
    const a=q.groups.map(r=>r.slice());
    const valid=eq(p.map(k=>a[k].shift()),expected)&&(!ties||eq(p,order));
    probe(q,p,valid,valid);
  }
}
function exercise(q){
  where=[q.id,q.d,q.n,q.seed].join('/');
  const {id,d,path}=q,game=CodeBay.games[id];
  let b=CodeBay.copy(q.start);
  for(const k of path){
    const html=game.html(q,b);
    const tag=html.match(/<button[^>]*>/g).find(t=>t.includes('data-v="'+k+'"'));
    assert(tag&&!tag.includes('disabled'),'solution uses unavailable button '+k);
    b=CodeBay.step(q,b,k);assert(b);
  }
  assert.equal(check(q,q.start).ok,false);probe(q,b,true,true);
  for(const [k,n]of Object.entries({goal:16,tip:22,hint:34,idea:34}))
    if(q[k].length>n)scores.format[id+'-'+k]=q[k];
  if(['ice','wheel','paint','tile'].includes(id))optimum(q,path.length,paths(q));
  if(id==='string')sequence(q);
  if(id==='flags')flags(q);
  if(id==='palin'&&d>=3)maxPal(q);
  if(id==='span')span(q);
  if(id==='rise')rise(q);
  if(id==='coins')coins(q);
  if(id==='merge')merge(q);
  if(id==='fuse')fuse(q);
  if(id==='crown'){
    const valid=b=>new Set(b.map(i=>Math.floor(i/q.s))).size===q.s&&new Set(b.map(i=>i%q.s)).size===q.s&&
      (!q.diag||b.every(i=>b.every(j=>i===j||Math.abs(i%q.s-j%q.s)!==Math.abs(Math.floor(i/q.s)-Math.floor(j/q.s)))));
    assert(valid(b));
    for(const pos of path)for(let i=0;i<q.s*q.s;i++)if(!b.includes(i)&&!q.block.includes(i)){
      const candidate=b.map(t=>t===pos?i:t);
      probe(q,candidate,valid(candidate),true);
    }
  }
  if(id==='zip'){
    const all=d?path.map(v=>v[0].repeat(+v[1])).join(''):path.join('');
    assert.equal(all,(d===4?q.a.slice().reverse():q.a).join(''));
    if(d)assert(path.every(v=>+v[1]<=q.limit));
    probe(q,path.slice(1),false);
  }
  if(id==='bracket'){
    for(let i=0;i<path.length;i++)for(const key of q.keys){
      const p=path.slice();p[i]=key;
      const a=q.a.slice();p.forEach((v,j)=>a[q.holes[j]]=v);
      let x=a.join(''),n=0;
      while(x){const reduced=x.replace(/\(\)|\[\]|\{\}/g,'');if(reduced===x)break;x=reduced;n++}
      probe(q,p,!x&&(d!==4||n===q.depth),true);
    }
  }
  scores.generated++;
}
try{
  for(const id of Object.keys(CodeBay.games))for(let d=0;d<5;d++)for(let n=0;n<4;n++){
    exercise(CodeBay.make(id,d,n));
    if(n===0)exercise(CodeBay.make(id,d,n,375109+d,true));
  }
  assert.deepEqual(scores.shortcuts,{});
  assert.deepEqual(scores.suboptimal,{});
  console.log(JSON.stringify(scores,null,2));
}catch(e){console.error('failed at',where);throw e}
