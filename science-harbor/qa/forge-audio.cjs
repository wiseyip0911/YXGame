'use strict';
const {chromium}=require('./playwright.cjs'),fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 const p=await browser.newPage({viewport:{width:375,height:667},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
 const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.setContent('<meta name="viewport" content="width=device-width,initial-scale=1"><button id=unlock>play</button>');
 for(const file of ['science','forge'])await p.addScriptTag({path:__dirname+'/../dist/'+file+'.js'});
 await p.evaluate(()=>{
   document.getElementById('unlock').onclick=async()=>{
     window.ctx=new AudioContext();await ctx.resume();
     window.ready=true;
   };
 });
 await p.locator('#unlock').tap();
 await p.waitForFunction(()=>window.ready);
 const result=await p.evaluate(async()=>{
   const S=Science,M=S.modes.sound,ctx=window.ctx;
   const tap=async(q,b,k,off=280)=>{
     const analyser=ctx.createAnalyser();analyser.fftSize=8192;
     const silent=ctx.createGain();silent.gain.value=0;analyser.connect(silent);silent.connect(ctx.destination);
     M.hear(q,b,k,ctx,analyser);
     const data=new Float32Array(analyser.fftSize),freqs=new Float32Array(analyser.frequencyBinCount);
     let peak=0,freq=0;
     const start=ctx.currentTime;
     while(1000*(ctx.currentTime-start)<off){
       await new Promise(r=>setTimeout(r,17));analyser.getFloatTimeDomainData(data);
       for(const v of data)peak=Math.max(peak,Math.abs(v));
       if(peak>.002&&ctx.currentTime-start>.1&&!freq){
         analyser.getFloatFrequencyData(freqs);
         freq=Math.round(freqs.indexOf(Math.max(...freqs))*ctx.sampleRate/analyser.fftSize);
       }
     }
     analyser.disconnect();silent.disconnect();
     return {peak:Math.round(10000*peak)/10000,freq};
   };
   const q=Array.from({length:4},(_,i)=>S.task('sound',4,2,[78+i,i]));
   const strings=[];
   for(const i of q[0].answer)strings.push(await tap(q[0],[i],String(i)));
   const soft=await tap(q[1],[0,0],'+0'),bright=await tap(q[1],[0,4],'+1'),high=await tap(q[1],[4,0],'+0');
   const open=await tap(q[2],q[2].answer,'0-'+q[2].answer[0]);
   const shut=await tap(q[2],[q[2].data[0].indexOf(0)],'0-0');
   const echo=await tap(q[3],q[3].answer,String(q[3].answer[0]),680);
   await ctx.close();return {strings,ascend:q[0].ascend,soft,bright,high,open,shut,echo};
 });
 console.log(result);
 assert.equal(errors.length,0);
 assert(result.strings.every((x,i,a)=>x.freq>0&&(!i||(result.ascend?x.freq>a[i-1].freq:x.freq<a[i-1].freq))));
 assert(result.bright.peak>result.soft.peak*3);
 assert(result.high.freq>result.soft.freq*2);
 assert(result.open.peak>.01&&result.shut.peak===0&&result.echo.peak>.01);
 fs.writeFileSync(__dirname+'/forge-audio.json',JSON.stringify(result,null,2));
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
