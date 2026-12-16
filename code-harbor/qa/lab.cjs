'use strict';
const assert=require('node:assert/strict');
require('../dist/core.js');require('../dist/lab.js');
const {games,base,make,step,verify,copy}=CodeBay;
const count=Number(process.argv[2]||25);
let levels=0,taps=0,maxSteps=0,tests=0;
const failures=[],notes=new Set();
for(const [id,g] of Object.entries(games)){
  const diversity=[];
  for(let d=0;d<5;d++){
    const variants=new Set();
    for(let n=0;n<4;n++)for(let i=0;i<=count;i++){
      const seed=i?(Math.imul(base(id,d,n)^i,2654435761)>>>0):base(id,d,n);
      try{
        const q=make(id,d,n,seed,!!i);
        for(const [prop,cap] of Object.entries({goal:16,tip:22,hint:34,idea:34,test:5})){
          if(!q[prop]||q[prop].length>cap)notes.add(id+' '+prop+': '+q[prop]);
        }
        assert.deepEqual(q,copy(q),'JSON');
        const {keys,state}=verify(q);
        variants.add(g.html(q,q.start));
        let b=copy(q.start);
        for(const k of keys){
          const html=g.html(q,b);
          assert(!/undefined|NaN|Infinity/.test(html));
          const parts=html.match(/<button[^>]*>/g)||[];
          assert.equal(new Set(parts.map(p=>p.match(/data-v="([^"]+)"/)?.[1])).size,parts.length);
          const hit=parts.find(p=>p.includes('data-v="'+k+'"'));
          assert(hit&&!hit.includes('disabled'),'solver tile '+k+' unavailable');
          b=step(q,b,k);taps++;
        }
        assert.deepEqual(b,state);
        const pre=copy(state);
        const v=g.judge(q,b);
        assert(v.ok&&v.msg.length<=30);
        assert.deepEqual(b,pre,'mutation in judge');
        for(const f of g.frames?.(q,b)||[])assert(!/NaN|undefined|Infinity/.test(g.html(q,f)));
        maxSteps=Math.max(maxSteps,keys.length);
        if(!i)levels++;
        tests++;
      }catch(e){if(failures.length<15)failures.push([id,d,n,seed,i,e.message.slice(0,140)])}
    }
    diversity.push(variants.size);
  }
  console.log(id,diversity.join(' / '));
}
console.log({levels,taps,tests,maxSteps,notes:[...notes],failures});
if(notes.size||failures.length||tests!==200*(count+1))process.exitCode=1;
