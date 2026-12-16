'use strict';
const assert=require('node:assert/strict');
const {writeFileSync}=require('node:fs');
require('../dist/science.js');require('../dist/forge.js');
const S=Science,report={stages:0,recovery:0,levels:0,skills:{},sizes:[0,0,0]};
for(const m of ['magnet','sound','build','matter']){
 const spec=S.modes[m],skills=new Set();
 function safe(q,b){
   const copy=S.clone(b);
   for(const k of spec.solve(q,b)){
     assert(spec.html(q,b).includes('data-v="'+k+'"'),JSON.stringify([m,q.kind,k]));
     b=spec.apply(q,b,k);
     assert(b);
   }
   assert(spec.check(q,b),JSON.stringify({q,copy,b}));
 }
 for(let l=0;l<18;l++){
  const g=1+Math.floor(l/3),d=l%3;
  for(let j=0;j<224;j++){
    const q=S.task(m,g,d,[j*7321+8*l+3,j]);
    assert(!spec.check(q,q.start)&&spec.check(q,q.answer),JSON.stringify(q));
    assert(spec.clue(q,q.start)&&spec.error(q,q.start));
    [q.goal,q.instruction,q.idea].forEach((s,i)=>report.sizes[i]=Math.max(report.sizes[i],s.length));
    skills.add(q.skill);
    let b=S.clone(q.start);
    safe(q,S.clone(b));report.stages++;
    for(let k=0;k<3;k++){
      const keys=Array.from(spec.html(q,b).matchAll(/data-v="([^"]+)"/g),m=>m[1]);
      b=spec.apply(q,b,keys[(j*17+k*11)%keys.length]);
      assert(b);
    }
    safe(q,S.clone(b));report.recovery++;
  }
  const r=S.round(m,g,d,{},false,39821);
  for(let i=0;i<4;i++){
    const q=S.current(r);
    if(i===1)assert.equal(S.test(r),'retry');
    if(i>=2)S.help(r);
    if(i===3)S.help(r);
    for(const k of spec.solve(q,r.b))S.edit(r,k);
    assert.equal(S.test(r),'success');
    assert.equal(r.results.at(-1),i);
    S.next(r);
  }
  report.levels++;
 }
 report.skills[m]=[...skills];
}
writeFileSync(__dirname+'/forge-checks.json',JSON.stringify(report,null,2));
console.log(report);
