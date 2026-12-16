'use strict';
const {chromium}=require('../../science-harbor/qa/playwright.cjs');
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const baseURL=process.argv.includes('--live')?new URL('/',process.env.ISLAND_ORIGIN).href:'http://127.0.0.1:41738/';
const root=path.join(__dirname,'sound-screens');fs.mkdirSync(root,{recursive:true});
(async()=>{
 const browser=await require('./browser.cjs')(chromium,baseURL.startsWith('https')?[new URL(baseURL).hostname]:[]);
 const errors=[];
 try{
   const p=await browser.newPage({baseURL,isMobile:true,hasTouch:true,viewport:{width:320,height:480}});
   p.on('pageerror',e=>errors.push(e.message));
   p.on('response',r=>{if(r.status()>=400)errors.push([r.url(),r.status()])});
   p.setDefaultTimeout(45000);
   await p.addInitScript(()=>{
     window.sounds=[];window.mixes=[];
     const start=AudioBufferSourceNode.prototype.start;
     AudioBufferSourceNode.prototype.start=function(...args){
        sounds.push({len:this.buffer?.duration,loop:this.loop,off:args[1],seconds:args[2],ctx:this.context.state});
        return start.apply(this,args);
     };
     const target=AudioParam.prototype.setTargetAtTime;
     AudioParam.prototype.setTargetAtTime=function(value,...args){mixes.push(value);return target.call(this,value,...args)};
   });
   await p.goto('/');
   const tap=s=>p.locator(s).first().tap(),mix=k=>tap('[data-mix="'+k+'"]');
   await tap('#sound-toggle');
   await p.screenshot({path:path.join(root,'small.png')});
   for(const name of ['music','sound']){
     await p.locator('#mix-'+name).evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))},name==='music'?53:76);
   }
   await p.setViewportSize({width:390,height:844});
   await p.screenshot({path:path.join(root,'large.png')});
   for(const [id,len] of Object.entries({harbor:72,current:89.6,quiet:84})){
     await p.selectOption('#sound-track',id);await mix('preview');
     await p.waitForFunction(len=>sounds.some(x=>Math.abs(x.len-len)<.04&&x.ctx==='running'),len);
     await mix('preview');
   }
   await mix('effect');await p.waitForFunction(()=>sounds.some(x=>x.len<24&&x.ctx==='running'));
   await mix('sound');assert(await p.locator('[data-mix=effect]').isDisabled());await mix('sound');
   await mix('close');console.log('Preview OK',await p.evaluate(()=>sounds.map(x=>x.len)));
   for(const game of ['math','english','science','code']){
     if(game==='science'&&process.argv.includes('--partial'))break;
     await p.goto('/'+game+'/');
     const grade=game==='code'?'zone':game==='science'?'island':'grade';
     await tap('[data-act='+grade+']');
     await p.waitForFunction(()=>sounds.some(x=>x.loop));
     // A cold phone can finish decoding the bank after the 240ms stale
     // action cutoff. Trigger a new action instead of expecting late audio.
     await p.waitForFunction(()=>{
       if(sounds.some(x=>x.len<24))return true;
       HarborAudio.play('move');return false;
     },null,{polling:500});
     assert(await p.evaluate(()=>mixes.includes(.53)&&mixes.includes(.76)));
     const report=await p.evaluate(async()=>{
       const data=HarborSoundData;
       const bank=sounds.find(x=>x.len<24);
       const invalid=Object.entries(data.cues).filter(([name,[s,d]])=>s<0||d<=0||s+d>bank.len+.01);
       for(const cue of ['move','catch','retry','hint','finish']){
         HarborAudio.play(cue);await new Promise(r=>setTimeout(r,120));
       }
       const before=sounds.length;
       HarborAudio.setScene('paused');HarborAudio.play('finish');
       return {count:before,hidden:sounds.length-before,invalid,bank:bank.len,track:sounds.find(x=>x.loop).len};
     });
     assert.equal(report.hidden,0);assert(report.count>=7);assert.deepEqual(report.invalid,[]);
     console.log(game,report);
   }
   assert.deepEqual(errors,[]);
 }finally{console.log(errors.slice(0,3));await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
