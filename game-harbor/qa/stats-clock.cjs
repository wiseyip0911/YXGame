'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const src=fs.readFileSync(path.join(__dirname,'../shared/metrics.js'),'utf8');
const day=86400000,midnight=21500*day-28800000;
const wait=()=>new Promise(resolve=>setImmediate(resolve));
let now=midnight-5000,cookie='',offline=false;
class TestDate extends Date{
 constructor(...args){super(...(args.length?args:[now]))}
 static now(){return now}
}
function store(){
 const data=new Map();
 return {getItem:k=>data.get(k)??null,removeItem:k=>data.delete(k),setItem:(k,v)=>data.set(k,v)};
}
const storage=store();
function session({local=true,temporary=store(),dnt=false,gpc=false}={}){
 const hooks={},calls=[];
 const ctx={crypto,Date:TestDate,sessionStorage:temporary,AbortController,URLSearchParams,URL,
   setTimeout:()=>1,clearTimeout:()=>{},top:null,window:null,innerWidth:390,
   addEventListener:(n,fn)=>{hooks[n]=fn},
   navigator:{userAgent:'iPhone Mobile Safari',cookieEnabled:true,doNotTrack:dnt?'1':'0',globalPrivacyControl:gpc},
   location:{origin:'https://game.test',protocol:'https:',pathname:'/science/',search:'?utm_source=school&secret=random'},
   fetch:async(url,req)=>{assert.equal(url,'/api/metrics');calls.push(JSON.parse(req.body));if(offline)throw Error('unavailable');return {status:200}}};
 ctx.window=ctx.top=ctx;
 ctx.document={referrer:'https://secret.test/never-forward',addEventListener:ctx.addEventListener,
   get cookie(){return cookie},set cookie(v){cookie=v.split(';')[0]}};
 Object.defineProperty(ctx,'localStorage',{get(){if(!local)throw Error();return storage}});
 vm.runInNewContext(src,ctx);
 return {m:ctx.IslandMetrics,calls,hooks};
}
(async()=>{
 const a=session();await wait();
 assert.equal(a.calls.length,1);
 assert(!JSON.stringify(a.calls).includes('secret'));
 const profile=a.m.profile();assert.equal(profile.age,0);
 const details={mode:'garden',g:0,d:1};
 a.m.game({...details,kind:'start',at:now},null,null,0);await wait();
 now+=10000;
 // Rotate the date before the old span is closed.
 const today=a.m.profile();assert.equal(today.age,1);assert.equal(today.playgap,1);assert.equal(today.gap,1);
 assert.notEqual(profile.token,today.token);
 a.m.game({...details,kind:'time',at:midnight-3000,end:midnight+2000},null,null,0);
 await a.hooks.online();await wait();await a.hooks.online();await wait();
 const times=a.calls.flatMap(b=>b.rows.filter(x=>x.k==='time').map(x=>[b.profile.token,x.ms]));
 assert.deepEqual(times,[[profile.token,3000],[today.token,2000]]);
 now+=6*day;
 const b=session();await wait();
 assert.equal(b.m.profile().age,7);assert.equal(b.m.profile().gap,6);assert.equal(b.m.profile().playgap,7);
 now+=23*day;
 const c=session();await wait();assert.equal(c.m.profile().age,30);
 offline=true;
 c.m.point('join');await wait();const first=c.calls.at(-1);
 offline=false;await c.hooks.online();await wait();assert.deepEqual(c.calls.at(-1),first);
 for(const opts of [{dnt:true},{gpc:true}]){
   const off=session(opts);off.m.point('view');await wait();assert.equal(off.calls.length,0);
 }
 assert.deepEqual(Object.keys(a.m).sort(),['game','point','profile']);
 const x=session({local:false});await wait();assert.equal(x.calls.length,1);
 assert.equal(cookie,'');
 cookie='island_metrics_off=1';
 const y=session({local:false});await wait();assert.equal(y.calls.length,0);assert.equal(y.m.profile(),undefined);
 assert.equal(cookie,'island_metrics_off=1');
 cookie='';
 const tab=store(),old=session({temporary:tab});await wait();
 old.m.point('record');assert(tab.getItem('island_send_v1'));
 storage.setItem('island_metrics_off','true');
 old.hooks.storage({key:'island_metrics_off'});old.hooks.pagehide();await wait();
 assert.equal(tab.getItem('island_send_v1'),null);assert.equal(old.calls.length,1);
 const prior=session();prior.m.point('join');await wait();
 assert.equal(prior.calls.length,0);assert.equal(prior.m.profile(),undefined);
 assert.equal(storage.getItem('island_metrics_off'),'true');
 console.log('Daily rotation, split spans, return ages, DNT/GPC, previous preferences, no game toggle and retry identity OK');
})().catch(err=>{console.error(err);process.exitCode=1});

