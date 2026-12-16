'use strict';
const {chromium}=require('../../science-harbor/qa/playwright.cjs'),fs=require('node:fs'),assert=require('node:assert/strict');
const baseURL=process.argv[2]||'http://127.0.0.1:41738/',live=baseURL.startsWith('https');
const out=__dirname+'/../../code-harbor/qa/'+(live?'live':'local');
fs.mkdirSync(out,{recursive:true});
const errors=[];
const act=(a,v)=>'[data-act="'+a+'"]'+(v==null?'':'[data-v="'+v+'"]');
async function mobile(b,width,height){
 const p=await b.newPage({baseURL,viewport:{width,height},hasTouch:true,isMobile:true,locale:'zh-CN',reducedMotion:'reduce'});
 await p.addInitScript(()=>{
   window.clipLog=[];
   const play=AudioBufferSourceNode.prototype.start;
   AudioBufferSourceNode.prototype.start=function(...args){
     if(!this.loop&&args[1]!=null&&window.HarborSoundData){
       const cue=Object.keys(HarborSoundData.cues).find(k=>HarborSoundData.cues[k][0]===args[1]);
       if(cue)clipLog.push(cue);
     }
     return play.apply(this,args);
   };
 });
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),new URL(r.url()).pathname])});
 p.setDefaultTimeout(10000);p.setDefaultNavigationTimeout(30000);
 const shot=async name=>{
   await p.waitForFunction(()=>[...document.images].every(el=>!el.getClientRects().length||el.naturalWidth>0));
   await p.screenshot({path:out+'/'+width+'-'+name+'.png'});
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 };
 const tap=(a,v)=>p.locator(act(a,v)).first().tap();
 if(width===320)await p.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('Cookies only')}})});
 await p.goto('/');await p.locator('#usage-toggle').waitFor();await shot('hub');
 await p.locator('nav a.code').tap();await p.waitForSelector('.cb-island');await shot('home');
 await tap('grade');await tap('setgrade',6);await tap('zone',5);await tap('tier',4);await shot('zone');
 await tap('start','trace');await shot('trace');
 await tap('test');if(await p.locator(act('skip')).count())await tap('skip');
 await p.waitForSelector('.cb-miss');await shot('miss');await tap('hint');await tap('demo');await p.waitForTimeout(320);await shot('demo');
 await tap('dismiss');await tap('pause');await shot('pause');await tap('resume');
 const answer=()=>p.evaluate(()=>{let k=document.querySelector('#game').classList[1],r=CodeLedger.get(k).run;return CodeBay.verify(CodeBay.make(k,r.d,r.order[r.i],r.seed,r.extra)).keys});
 const keys=await answer();await tap('step',keys[0]);await tap('undo');await tap('step',keys[0]);
 const before=await p.locator('.cb-board').innerText();
 await p.reload();await p.waitForSelector('.cb-board');assert.equal(await p.locator('.cb-board').innerText(),before);
 for(const key of keys.slice(1))await tap('step',key);
 await tap('test');await p.waitForSelector('.cb-win');await shot('won');
 await p.reload();await p.waitForSelector('.cb-win');
 assert.equal(await p.evaluate(()=>CodeLedger.get('trace').total),1);
 await tap('next');await tap('pause');await tap('exit');await tap('book');await shot('book');
 await tap('review');for(const key of await answer())await tap('step',key);
 await tap('test');await p.waitForSelector('.cb-win');await tap('next');await shot('end');
 assert.equal(await p.evaluate(()=>CodeLedger.get('trace').pending),0);
 await tap('extra');await p.waitForSelector('.cb-board');assert(await p.evaluate(()=>CodeLedger.get('trace').run.extra));
 await tap('pause');await p.locator('[data-hub-switch]').tap();await p.waitForSelector('#usage-toggle');
 const events=await p.evaluate(async()=>(await PlayTime.report()).rows.filter(r=>r.subject==='code'&&r.mode==='trace'&&r.d===4).map(r=>r.kind));
 for(const k of ['wrong','right','hint','demo','finish','pause'])assert(events.includes(k),k+' '+events);
 await p.locator('nav a.code').tap();await p.waitForSelector('.cb-island');
 const catalog=await p.evaluate(()=>CodeBay.areas.map(z=>z.ids));
 for(let z=0;z<catalog.length;z++){
   await tap('zone',z);await tap('tier',width===320?4:1);
   for(const k of catalog[z]){
     await tap('start',k);await p.waitForSelector('.cb-board');
     if(!live||['pilot','maze','pack','switch','bridge','tree'].includes(k))await shot(k);
     for(const key of await answer())await tap('step',key);
     await tap('test');if(await p.locator(act('skip')).count())await tap('skip');
     await p.waitForSelector('.cb-win');
     if(!live)assert(await p.evaluate(()=>clipLog.at(-1)?.endsWith('-win')),'missing success sound '+k+' '+await p.evaluate(()=>clipLog.slice(-3).join('/')));
     await tap('next');await tap('pause');await tap('exit');
   }
   await tap('home');
 }
 console.log(width,height,'OK, 45 games by taps, resume, review, demo, stars, timeline');await p.close();
}
(async()=>{
 const b=await require('./browser.cjs')(chromium,live?[new URL(baseURL).hostname]:[]);
 try{
   const result=await Promise.allSettled((live?[[390,844]]:[[320,480],[390,844]]).map(s=>mobile(b,...s)));
   for(const item of result)if(item.status==='rejected')console.error(item.reason);
   assert(!result.some(r=>r.status==='rejected'));assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
