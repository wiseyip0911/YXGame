'use strict';
// Request the assets through the integrated English player and check the
// audio graph starts each real clip, including both turns of new dialogues.
const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require('../../science-harbor/qa/playwright.cjs');
const baseURL=process.argv[2]||'http://127.0.0.1:41738/',live=baseURL.startsWith('https');
(async()=>{
 const browser=await require('./browser.cjs')(chromium,live?[new URL(baseURL).hostname]:[]);
 const played=[],errors=[];
 try{
  const p=await browser.newPage({baseURL,viewport:{width:390,height:844},isMobile:true,hasTouch:true,locale:'zh-CN'});
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),new URL(r.url()).pathname])});
  p.setDefaultTimeout(30000);p.setDefaultNavigationTimeout(55000);
  await p.addInitScript(()=>{
    const start=AudioBufferSourceNode.prototype.start;
    window.voiceLog=[];
    AudioBufferSourceNode.prototype.start=function(...args){
      const [t,offset,duration]=args;
      if(this.buffer&&offset!=null&&!this.loop){
        const data=this.buffer.getChannelData(0),rate=this.buffer.sampleRate;
        const a=Math.floor(offset*rate),b=Math.min(data.length,Math.ceil((offset+duration)*rate));
        let sum=0;for(let i=a;i<b;i++)sum+=data[i]**2;
        voiceLog.push({offset,duration,decoded:this.buffer.duration,rms:Math.sqrt(sum/(b-a)),state:this.context.state});
      }
      return start.apply(this,args);
    };
  });
  await p.goto('/english/');await p.locator('[data-act=grade][data-v="6"]').tap();
  await p.evaluate(()=>{HarborAudio.settings({music:false,sound:false,voice:true});HarborAudio.unlock()});
  for(const g of [1,3,6]){
   const d=g===1?0:g===3?1:2;
   for(const m of ['spell','tide','line','radio']){
    const entries=await p.evaluate(({m,g,d})=>{
      const item=Harbor.deck(m,g,d).at(-1),bank=({spell:'words',tide:'tide',line:'lines',radio:'calls'})[m]+'-'+g+'-'+d;
      const texts=m==='radio'?[item.q,'>'+item.a,'>'+item.wrong[0]]:[Harbor.utter(item)];
      return texts.map(text=>({bank,text,cue:VOICES[bank]?.[text]}));
    },{m,g,d});
    for(const entry of entries){
      assert(entry.cue,entry.text);
      const ok=await p.evaluate(async({bank,text,cue})=>{
        voiceLog.length=0;const events=[];
        await HarborAudio.say(bank,text,1,s=>events.push(s));
        const clip=voiceLog.find(x=>x.offset===cue[0]&&x.duration===cue[1]);HarborAudio.hush();
        return {clip,events};
      },entry);
      assert(ok.clip&&ok.events.includes('playing')&&ok.clip.state==='running',JSON.stringify({entry,ok}));
      assert(ok.clip.rms>.001&&ok.clip.decoded+.03>=ok.clip.offset+ok.clip.duration,JSON.stringify({entry,ok}));
      played.push({bank:entry.bank,sample:entry.text,seconds:ok.clip.duration,rms:+ok.clip.rms.toFixed(4)});
    }
   }
  }
  console.log(played.length,'English spoken samples verified in a mobile browser');assert.deepEqual(errors,[]);
 }finally{
   fs.writeFileSync(__dirname+'/voice-clips-'+(live?'site':'local')+'.json',JSON.stringify({played,errors},null,2));
   await browser.close();
 }
})().catch(e=>{console.error(e.message);process.exitCode=1});

