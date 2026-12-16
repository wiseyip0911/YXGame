'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const partial=process.argv.includes('--life');
const files=fs.readFileSync(__dirname+'/../dist/index.html','utf8').matchAll(/<script src="([a-z-]+)\.js"><\/script>/g);
for(const [,name] of files){
 if(name==='store')break;
 if(name.startsWith('harbor')||(partial&&/^field-(planet|forge)$/.test(name)))continue;
 require('../dist/'+name+'.js');
}
const S=Science,report={modes:0,tasks:0,layouts:0,types:{},firstPass:0,legacy:0,cruise:0,duplicates:[],maxCookieBytes:0};
const seen=new Map(),titles=new Set(),ideas=new Set();
const list=partial?Object.keys(S.catalog):S.zones.flatMap(z=>z.ids);
const original={...globalThis.FieldLife,...globalThis.FieldPlanet,...globalThis.FieldForge};
report.legacyCards=0;report.tide=0;report.tideModes=S.tideModes.length;
assert.equal(list.length,partial?8:24);
for(const m of list){
 const s=S.modes[m],rows=S.catalog[m];assert.equal(rows.length,40,m);report.modes++;
 const old=original[m].trim().split(/\r?\n/).filter(x=>x.trim());
 assert.equal(old.length,24);
 for(const [i,line] of old.entries()){
   const [type,goal,,idea]=line.trim().split('|'),q=S.task(m,1,0,[0,i,3]);
   assert.deepEqual([q.type,q.goal,q.idea],[type,goal,idea]);
   report.legacyCards++;
 }
 {
   const r=S.round(m,1,0,{},false,33),st={seen:2**24-1};
   r.results=[0];
   for(let i=39;i>=24;i--){
     r.qs[0]=[2794,i,3];
     const before=st.seen;
     S.record(st,r);
     assert.equal(st.seen,i===24?0:before+2**i);
     if(i!==24){S.record(st,r);assert.equal(st.seen,before+2**i)}
   }
 }
 if(S.tideModes.includes(m)){
   const visual=S.tideSpec(m);
   for(let g=0;g<=6;g++)for(let d=0;d<=2;d++)for(let n=0;n<24;n++){
     const card=[1123+n*1778,n,4],q=S.task(m,g,d,card);
     assert(q.tide);assert.deepEqual(q,S.task(m,g,d,card));
     assert(!s.check(q,q.start)&&s.check(q,q.answer));
     const b=S.clone(q.start),steps=s.solve(q,b);
     assert(steps.length&&s.clue(q,b)&&s.error(q,b));
     const html=visual.html(q,b);
     for(const k of steps){assert(html.includes('data-v="'+k+'"'));s.apply(q,b,k)}
     assert(visual.check(q,b)&&s.check(q,b));
     visual.apply(q,b,'0');visual.apply(q,b,'1');
     for(const k of visual.solve(q,b))visual.apply(q,b,k);
     assert(s.check(q,b));
     report.tide++;
   }
 }
 for(const [index,row] of rows.entries()){
   const {type,goal,idea,items,targets}=row;
   assert(/^[PFBO]$/.test(type)&&goal&&idea&&goal.length<=13&&idea.length<=25,JSON.stringify(row));
   assert(items.length<=6&&items.length>=3);
   for(const group of [items,targets]){
     assert.equal(new Set(group).size,group.length,goal);
     for(const value of group)assert(value&&value.length<=6&&!/[<>|]/.test(value),goal+' '+value);
   }
   const key=JSON.stringify([type,items.slice().sort(),targets.slice().sort()]);
   if(seen.has(key))report.duplicates.push([seen.get(key),goal]);
   seen.set(key,goal);titles.add(goal);ideas.add(idea);
   report.tasks++;report.types[type]=(report.types[type]||0)+1;
   for(let j=0;j<24;j++){
     const card=[j*91319+7,index,3],q=S.task(m,j%7,j%3,card);
     assert.equal(q.goal,goal);
     assert.deepEqual(q,S.task(m,j%7,j%3,JSON.parse(JSON.stringify(card))));
     assert(!s.check(q,q.start)&&s.check(q,q.answer));
     assert(s.html(q,q.start).includes('data-act="change"'));assert(s.clue(q,q.start)&&s.error(q,q.start));
     const b=S.clone(q.start),steps=s.solve(q,b);
     assert(steps.length);for(const k of steps)s.apply(q,b,k);
     assert(s.check(q,b),JSON.stringify({q,b,steps}));
     if(q.targets.length){
       const drag=S.clone(q.start);
       q.answer.v.forEach((n,i)=>s.apply(q,drag,'d'+i+n));
       assert(s.check(q,drag));
     }
     const messed=S.clone(q.start);
     for(const key of ['a0','a2','z0','a1','z1'])s.apply(q,messed,key);
     for(const key of s.solve(q,messed))s.apply(q,messed,key);
     assert(s.check(q,messed),'retry '+goal);
     report.layouts++;
   }
 }
 for(let d=0;d<3;d++)for(let g=1;g<=6;g++)for(const version of [1,2]){
    const q=S.task(m,g,d,[2131+g,d,version]);assert(!q.field&&s.check(q,q.answer));report.legacy++;
 }
 for(let trial=0;trial<21;trial++){
   const log={},first=new Set();let stat={};
   for(let j=0;j<20;j++){
     const g=trial%7,d=(trial+j)%3;
     const r=S.round(m,g,d,stat,false,trial*123451+j*981,log);
     do{
       const q=S.current(r);
       if(q.field&&first.size<rows.length){
         assert(!first.has(q.index),m+' repeated '+q.goal);
         first.add(q.index);report.firstPass++;
       }
       const k=q.field?'@'+q.index:q.skill;
       log[k]=[(log[k]?.[0]||0)+1,1,g,d,r.qs[r.i]];
       for(const step of s.solve(q,r.b))S.edit(r,step);
       assert.equal(S.test(r),'success',m+q.goal);
       stat=S.record(stat,r);
     }while(!S.next(r));
   }
   assert.equal(first.size,rows.length);assert.equal(S.found(log),rows.length);
   const size=Buffer.byteLength(JSON.stringify({v:{at:Date.now(),value:log}}),'utf8')*4/3;
   assert(size<4000,'cookie '+m+' '+size);
   report.maxCookieBytes=Math.ceil(Math.max(size,report.maxCookieBytes));
 }
 console.log(m,rows.length,'OK');
}
if(!partial){assert.equal(S.routes.length,15);assert.equal(S.covers.length,S.routes.length)}
if(!partial)for(let id=0;id<S.routes.length;id++){
 assert.equal(new Set(S.routes[id].slice(1)).size,4);
 assert(fs.existsSync(__dirname+'/../dist/art/'+S.covers[id]+'.webp'));
 const logs={};
 for(let n=0;n<10;n++){
  const r=S.cruise(S.routes[id].slice(1),0,n%3,id,n,1488+n,k=>logs[k]||{});
  do{
   const q=S.current(r),s=S.modes[r.m];for(const k of s.solve(q,r.b))S.edit(r,k);
   assert.equal(S.test(r),'success');report.cruise++;
   const log=logs[r.m]||={};
   if(q.field){assert(!log[q.key]);log[q.key]=[1,1,0,r.d,r.qs[r.i]]}
  }while(!S.next(r));
 }
}
report.titles=titles.size;report.ideas=ideas.size;
console.log(report);
assert.equal(titles.size,report.tasks);assert.equal(ideas.size,report.tasks);assert.deepEqual(report.duplicates,[]);
if(!partial)fs.writeFileSync(__dirname+'/field-results.json',JSON.stringify(report,null,2));
