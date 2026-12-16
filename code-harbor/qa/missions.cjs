'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
for(const file of ['core','gear','route','lab','expedition'])require('../dist/'+file+'.js');
const {make,verify,areas,step,games,base,copy}=CodeBay;
const counts={foundations:0,dynamic:0,actions:0,qualities:0}, skills=new Set(), stats={},errors=[];
const count=Number(process.argv[2]||25);
for(const k of areas.flatMap(a=>a.ids)){
  const s=games[k], shots=new Set(), paths=new Set(),variants=new Set();
  assert.equal(s.skills.length,5);
  s.skills.forEach(skill=>skills.add(skill));
  stats[k]={};
  for(let d=0;d<5;d++)for(let n=0;n<4;n++)for(let i=0;i<=count;i++){
    const extra=i>0,seed=extra?base(k+'sample'+i,d,n):base(k,d,n);
    try{
      const q=make(k,d,n,seed,extra);
      const {keys,verdict}=verify(q);
      assert(keys.length<150);
      if(!extra)assert.deepEqual(q, make(k,d,n));
      for(const f of ['idea','tip','goal','hint'])assert(q[f],k+' '+f);
      const pic=s.html(q,copy(q.start))+q.goal;
      if(extra)variants.add(pic);
      else{shots.add(pic);paths.add(keys.join('/'));if(verdict.optimal!=null)counts.qualities++}
      if(!extra||i<=3){
        let b=copy(q.start);
        for(const key of keys){
          const ui=s.html(q,b);
          assert(ui.includes('data-v="'+CodeBay.esc(key)+'"'),k+': missing '+key);
          b=step(q,b,key);
        }
        s.html(q,b);
      }
      counts[extra?'dynamic':'foundations']++;
      counts.actions+=keys.length;
    }catch(e){errors.push([k,d,n,seed,extra,e.message.slice(0,150)])}
  }
  stats[k]={baseBoards:shots.size,paths:paths.size,maps:variants.size};
}
fs.writeFileSync(__dirname+'/missions.json',JSON.stringify({counts,skills:skills.size,stats,errors:errors.slice(0,40)},null,2));
console.log(counts,skills.size,'skills. Errors',errors.length,errors.slice(0,8));console.table(stats);
assert.equal(errors.length,0);

