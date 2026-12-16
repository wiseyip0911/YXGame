'use strict';
// Deterministic simulation of the browser lifecycle independent of timer throttling.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const load=f=>fs.readFileSync(__dirname+'/../shared/'+f+'.js','utf8');
const origin=Date.parse('2026-12-12T23:59:55+08:00');
let now=origin,clock={},rows=[],seq=0,heartbeat;
const events={},listen=(key,fn)=>{events[key]=fn};
const ctx=vm.createContext({
  window:null,addEventListener:listen,location:{pathname:'/science/'},
  document:{readyState:'complete',addEventListener:listen,hidden:false,body:{}},
  Date:{now:()=>now},setInterval:fn=>{heartbeat=fn},
  HarborAccount:{user:null,ready:Promise.resolve()},
  HarborJournal:{
    id:()=>++seq,read:()=>ctx.HarborTime.clock(clock),write:(_,value)=>{clock={...value}},
    append:(_,items)=>rows.push(...items),guest:async()=>rows.slice()
  }
});
ctx.window=ctx;
(async()=>{
 vm.runInContext(load('time-model'),ctx);
 vm.runInContext(load('playtime'),ctx);
 await new Promise(setImmediate);
 const T=ctx.PlayTime;
 T.event('start',{mode:'wild',g:3,d:1});
 now+=2000;events.blur();now+=20000;heartbeat();events.focus();
 now+=4000;ctx.document.hidden=true;events.visibilitychange();
 now+=30000;heartbeat();ctx.document.hidden=false;events.visibilitychange();
 now+=4000;T.event('pause',{mode:'wild',g:3,d:1});
 assert.equal((await T.report()).used,10000);
 now+=300000;heartbeat();assert.equal((await T.report()).used,0);
 events.pointerdown({type:'pointerdown',isTrusted:true});
 T.event('resume',{mode:'wild',g:3,d:1});
 now+=200000;heartbeat();events.pagehide();
 let r=await T.report();
 const total=r.rows.reduce((sum,x)=>sum+x.end-x.at,0);
 assert.equal(total,100000);
 assert.equal(r.rows.filter(t=>t.kind==='start').length,1);
 assert.equal(r.rows.filter(t=>t.kind==='leave').length,1);
 console.log('10 seconds across midnight, background excluded, five-minute reset and 90-second idle cap verified.');
})().catch(e=>{console.error(e);process.exitCode=1});
