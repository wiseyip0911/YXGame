'use strict';
const {chromium}=require('./playwright.cjs'),assert=require('node:assert/strict'),fs=require('node:fs');
const base=process.env.SCIENCE_URL||'http://127.0.0.1:41737/';
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 const report={trips:0,stops:0,predictions:0,errors:[]};
 const play=async(width,height)=>{
   const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
   p.on('pageerror',e=>report.errors.push(String(e)));
   p.on('response',r=>{if(r.status()>=400)report.errors.push(r.url())});
   p.setDefaultTimeout(6500);
   await p.addInitScript(()=>{let seed=7713;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)});
   const read=key=>p.evaluate(key=>Logbook.read(key),key);
   const tap=(act,v)=>p.locator(`[data-act="${act}"]`+(v==null?'':`[data-v="${v}"]`)+':visible').tap();
   const shot=async name=>{await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))));await p.screenshot({path:`qa/screens/${width}-${name}.png`})};
   async function solve(key){
     const keys=await p.evaluate(key=>{const r=Logbook.read(key),q=Science.current(r);return Science.modes[r.m].solve(q,r.b)},key);
     for(const k of keys)await tap('change',k);
     if(!await p.locator('[data-act=next]').count())await tap('test');
     assert.equal(await p.locator('[data-act=next]').count(),1,p.url());
     await tap('next');
   }
   await p.goto(base);await shot('home');await tap('music');await tap('sound');
   await tap('island',0);await tap('open','garden');await tap('hint');const held=await read('rgarden');
   await tap('menu');await tap('journeys');
   const routes=await p.evaluate(()=>Science.routes.length);
   for(let id=0;id<routes;id++){
     await tap('sail',id);
     for(let i=0;i<4;i++){
       let v=await read('voyage');assert.deepEqual([v.id,v.i,v.stops[i]],[id,i,v.m]);
       if(id===0&&i===1){
         await tap('hint');v=await read('voyage');await p.reload();assert.deepEqual(await read('voyage'),v);
         await tap('journeys');await tap('sail',2);await p.locator('.replace [data-act=close]').tap();await tap('voyage');assert.deepEqual(await read('voyage'),v);
       }
       await solve('voyage');report.stops++;
     }
     await p.waitForSelector('.result');await shot('result-'+id);
     assert.equal(await read('voyage'),null);assert.equal(await read('pass'+id),1);
     await tap('journeys');report.trips++;
   }
   assert.deepEqual(await read('rgarden'),held);
   for(const m of ['light','power','dive','moon']){
     const before=await p.evaluate(m=>Logbook.album(m)[Science.modes[m].predictSkill]?.[1]||0,m);
     await p.goto(base+'#play/6/2/'+m);await p.waitForSelector('.play.'+m);
     await solve('r'+m);await solve('r'+m);
     assert.equal(await p.locator('.forecast').count(),1);
     assert.equal(await p.locator('.forecast .spark,.forecast .reflector.lit,.forecast .on,.forecast .lit').count(),0);
     await shot('forecast-'+m);await solve('r'+m);report.predictions++;
     assert.equal(await p.evaluate(m=>Logbook.album(m)[Science.modes[m].predictSkill][1],m),before+1);
   }
   await tap('menu');await tap('log');await tap('cards','moon');await shot('album');
   const unlocked=await p.locator('.cards li').allTextContents();
   assert(unlocked.some(line=>line.includes('月相变化顺序')&&line.includes('2 / 2')));
   assert(unlocked.some(line=>line.includes('月相推演')&&line.includes('1 次')));
   assert(unlocked.some(line=>line.includes('自主完成')&&line.includes('1 / 1')));
   await tap('close');await tap('menu');await tap('years');await tap('grade',1);await tap('zone',1);await tap('log');await tap('cards','moon');
   assert.deepEqual(await p.locator('.cards li').allTextContents(),unlocked);
   await p.close();
 };
 await Promise.all([play(320,480),play(390,844)]);
 await browser.close();
 fs.writeFileSync('qa/islands-results.json',JSON.stringify(report,null,2));
 console.log(report);assert.deepEqual(report.errors,[]);
})().catch(e=>{console.error(e);process.exit(1)});
