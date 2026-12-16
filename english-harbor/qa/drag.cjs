const {chromium}=require('./playwright.cjs');
const fs=require('node:fs'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true});
 const p=await b.newPage({hasTouch:true,isMobile:true,viewport:{width:390,height:844}});
 await p.addInitScript(()=>{
   if(top!==window)return;
   window.events=[];
   for(const name of ['pointerdown','pointerup','pointercancel','touchstart','touchend','touchcancel','click'])document.addEventListener(name,e=>events.push([Math.round(performance.now()),name,e.target.dataset.act||e.target.id||e.target.className]),true);
 });
 await p.goto((process.env.ENGLISH_URL||'http://127.0.0.1:41736/')+'#play/5/1/tide');
 const cdp=await p.context().newCDPSession(p);
 const trials=[];
 for(const wait of [480,710,1020,200,1300]){
   await p.reload();
   const target=await p.evaluate(()=>Harbor.options(Logbook.read('rtide')).findIndex((_,i)=>Harbor.correct(Logbook.read('rtide'),i)));
   const a=await p.locator('#boat').boundingBox();
   const m=await p.locator('.gate').nth(target).boundingBox();
   const pt=(type,u)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[
      {id:3,x:(a.x+a.width/2)*(1-u)+(m.x+m.width/2)*u,y:(a.y+a.height/2)*(1-u)+(m.y+m.height/2)*u}
    ]});
   await pt('touchStart',0);for(let i=1;i<=6;i++)await pt('touchMove',i/6);await pt('touchEnd',1);
   await p.waitForTimeout(wait);
   await p.locator('[data-act="bay"]').tap();await p.waitForTimeout(110);
   const trace=await p.evaluate(()=>[location.hash,events]);
   console.log(wait,JSON.stringify(trace));trials.push(trace[0]);
   await p.evaluate(()=>{Logbook.save('rtide',null);history.replaceState(null,'','#play/5/1/tide')});
 }
 await b.close();
 if(trials.some(h=>!h.startsWith('#bay/')))process.exitCode=1;
})().catch(e=>{console.error(e);process.exit(1)})
