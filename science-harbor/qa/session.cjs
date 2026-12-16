'use strict';
const {chromium}=require('./playwright.cjs'),fs=require('node:fs'),assert=require('node:assert/strict');
const base=process.env.SCIENCE_URL||'http://127.0.0.1:41737/';
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true}),report={};
 for(const type of ['local','cookie','none']){
   const p=await browser.newPage({viewport:{width:375,height:667},isMobile:true,hasTouch:true});
   p.setDefaultTimeout(5000);
   const errors=[];
   p.on('pageerror',e=>errors.push(String(e)));
   await p.addInitScript(type=>{
     if(type!=='local')Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}});
     if(type!=='cookie')Object.defineProperty(Document.prototype,'cookie',{get(){return ''},set(){}});
   },type);
   const read=()=>p.evaluate(()=>Logbook.read('rmoon'));
   const tap=(act,v)=>p.locator(`[data-act=${act}]`+(v==null?'':`[data-v="${v}"]`)).tap();
   await p.goto(base);
   await tap('years');await tap('grade',6);await tap('zone',1);await tap('level',2);await tap('open','moon');
   await tap('test');await p.waitForSelector('.verdict.retry');
   await tap('hint');await tap('pause');await tap('sound');await tap('music');await tap('resume');
   const cdp=await p.context().newCDPSession(p),r=await read();
   assert.equal(r.wrong.length,1);assert.equal(r.help,1);
   const go=(r.b[0]+2)%8;
   const point=async i=>{const rect=await p.locator(`.orb[data-v="${i}"]`).boundingBox();return {x:rect.x+rect.width/2,y:rect.y+rect.height/2,id:7}};
   const send=async(type,i)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:i==null?[]:[await point(i)]});
   await send('touchStart',r.b[0]);await send('touchMove',(go+7)%8);await send('touchMove',go);await send('touchEnd');
   assert.equal((await read()).b[0],go);
   await p.waitForTimeout(300);
   await p.evaluate(()=>{window.trace=[];for(const ev of ['pointerdown','pointerup','click','touchend','pointercancel'])document.addEventListener(ev,e=>trace.push([e.type,e.target.className,e.target.dataset?.act,e.defaultPrevented,document.querySelector('dialog')?.open]),true)});
   await tap('menu');await p.waitForSelector('.menu').catch(async e=>{console.log(p.url(),errors,await p.evaluate(()=>trace));throw e});await tap('open','moon');const now=await read();
   assert.equal(now.b[0],go);
   const sizes=await p.evaluate(()=>{
     for(const m of Object.keys(Science.modes)){
       for(let g=0;g<=6;g++)for(let d=0;d<3;d++){
         const seeds=Array.from({length:12},(_,i)=>[15678890+i,18000+i,2]);
         Logbook.save('s'+g+d+m,{counts:[1999,203,109,55],best:4,trips:250,weak:seeds,recent:Array(8).fill('1o7fj9u'),notes:seeds.slice(0,4)});
       }
       if(m!=='moon')Logbook.round(Science.round(m,6,2));
     }
     return Array.from(document.querySelectorAll('iframe'),x=>x.contentDocument.cookie.length);
   });
   assert(Math.max(...sizes)<7500);
   await p.reload();await p.waitForSelector('.orbit');
   if(type==='none')assert.equal((await read()).help,0);
   else{
     assert.deepEqual(await read(),now);
     const count=await p.evaluate(()=>{
       let ok=0;
       for(const m of Object.keys(Science.modes))for(let g=0;g<=6;g++)for(let d=0;d<3;d++){
         const st=Logbook.stats(m,g,d);if(st.trips===250&&st.weak.length>=9)ok++;
       }
       return ok;
     });
     assert.equal(count,24*7*3);
   }
   await tap('hint');if(type==='none')await tap('hint');
   await tap('test');await p.waitForSelector('.verdict.success');await tap('next');
   assert.equal((await read()).i,1);
   const hold=await read();
   await tap('menu');await tap('log');await tap('cards','moon');
   assert(await p.locator('.cards li').count());
   await tap('close');await tap('review','moon');
   assert.equal((await read()).review,true);
   for(let i=0;i<4;i++){
     await tap('hint');await tap('hint');await tap('test');await tap('next');
   }
   assert.deepEqual(await read(),hold);
   assert.deepEqual(errors,[]);
   report[type]={sizes,drag:true,review:true,save:type!=='none'};console.log(type,sizes);await p.close();
 }
 await browser.close();fs.writeFileSync('qa/session-results.json',JSON.stringify(report,null,2));
})().catch(e=>{console.error(e);process.exit(1)});
