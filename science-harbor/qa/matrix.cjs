'use strict';
const {chromium}=require('./playwright.cjs'),fs=require('node:fs'),assert=require('node:assert/strict');
const url=process.env.SCIENCE_URL||'http://127.0.0.1:41737/';
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 const report={complete:0,stages:0,taps:0,lowestHit:200,checks:[],errors:[]};
 const test=async(d)=>{
 const p=await browser.newPage({viewport:[{width:320,height:480},{width:375,height:667},{width:390,height:844}][d],isMobile:true,hasTouch:true,reducedMotion:'reduce'});
 p.setDefaultTimeout(16000);
 p.setDefaultNavigationTimeout(30000);
 p.on('pageerror',e=>report.errors.push(String(e)));
 p.on('response',r=>{if(r.status()>=400)report.errors.push(r.status()+' '+r.url())});
 await p.addInitScript(()=>{let seed=14321;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)});
 const tap=async(act,k)=>{
   const point=await p.evaluate(({act,k})=>{
     const t=document.querySelector(`[data-act="${act}"]${k===undefined?'':'[data-v="'+k+'"]'}`);
     if(!t||t.disabled)throw Error(`${location.hash} cannot tap ${act} ${k}`);
     const r=t.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
     if(!t.contains(document.elementFromPoint(x,y)))throw Error(`${location.hash} blocked ${act} ${k} at ${[x,y]}`);
     return [x,y];
   },{act,k});
   await p.touchscreen.tap(...point);report.taps++;
 };
 await p.goto(url);
 await tap('sound');await tap('music');
 const zones=await p.evaluate(()=>Science.zones);
 for(let g=0;g<=6;g++){
   await tap('years');await tap('grade',g);await tap('level',d);
   for(const [z,zone] of zones.entries()){
    if(z!==0)await tap('zone',z);
    for(const m of zone.ids){
     await tap('open',m);
     for(let i=0;i<4;i++){
       const data=await p.evaluate(m=>{
         const r=Logbook.read('r'+m),q=Science.current(r),s=Science.modes[m];
         const keys=s.solve(q,r.b);
         const data={keys,i:r.i,errors:[],min:550};
         const nodes=document.querySelectorAll('.playfield button, #task,#actions button, #clue');
         for(const el of nodes){
           const v=el.getBoundingClientRect();
           if(v.left<-1||v.top<-1||v.bottom>innerHeight+1||v.right>innerWidth+1||v.height<2||v.width<2||el.scrollWidth>el.clientWidth+3||el.scrollHeight>el.clientHeight+3){
             if(!el.matches('.animal,.reflector,.orb,.lever')) data.errors.push([location.hash,el.className,el.innerText,v.width,v.height,el.scrollWidth,el.scrollHeight]);
           }
           if(el.tagName==='BUTTON'&&!el.disabled)data.min=Math.min(data.min,v.width,v.height);
         }
         return data;
       },m);
       report.lowestHit=Math.min(data.min,report.lowestHit);report.errors.push(...data.errors);
       assert.equal(data.i,i);
       for(const k of data.keys)await tap('change',k);
       if(!await p.locator('[data-act=next]').count())await tap('test');
       assert.equal(await p.locator('[data-act=next]').count(),1,'test failed '+p.url()+' '+i+' '+data.keys);
       await tap('next');report.stages++;
     }
     assert.equal(await p.locator('.scorecard .k0').count(),4,p.url());
     report.complete++;
     await tap('menu');
    }
   }
   await tap('log');
   assert.equal(await p.locator('.records article').count(),6);
   await tap('menu');await tap('home');
   report.checks.push([g,d]);console.log('grade',g,d,'passed');
 }
 await p.close();
 };
 await Promise.all([0,1,2].map(test));
 await browser.close();
 fs.writeFileSync('qa/matrix-results.json',JSON.stringify(report,null,2));
 console.log(report.complete,report.stages,report.taps,report.lowestHit,report.errors.length,report.errors.slice(0,3));
 assert.equal(report.errors.length,0);
})().catch(e=>{console.error(e);process.exit(1)});
