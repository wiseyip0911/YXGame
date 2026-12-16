const {chromium}=require('./playwright.cjs'), fs=require('node:fs');
const path=require('node:path');
const base=process.env.ENGLISH_URL||'http://127.0.0.1:41736/';
const dir=path.join(__dirname,'screens');
fs.mkdirSync(dir,{recursive:true});
const sizes=[[390,844],[320,480],[320,568],[360,640],[375,667],[393,710],[375,812],[412,915],[430,932],[414,736],[360,740],[1280,920]];
const fast=process.argv.includes('--quick');
(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true});
 const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844},reducedMotion:'reduce'});
 const issues=[];
 p.on('pageerror',e=>{console.error(e);issues.push(e.message)});
 p.on('response',r=>{if(!r.ok())issues.push([r.url(),r.status()])});
 await p.goto(base);
 await p.evaluate(()=>{let s=11;Math.random=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)});
 async function visit(url){await p.evaluate(hash=>{location.hash=hash},url);await p.waitForTimeout(55)}
 async function snap(name){
   await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))));
   for(const [width,height] of sizes.slice(0,fast?2:undefined)){
     await p.setViewportSize({width,height});
     const bad=await p.evaluate(()=>{
       const found=[];
       for(const el of document.querySelectorAll('button:not(.used),#game,header,.goal,.brief,.request,.manifest,.bubble,.sentence,.pairs,.rack span,.tray,.playfield,.playfield>div,.call,.responses,.levels, .gradepanel, .gallery, .prize, .scorecard, .poster,select,.outro')){
         const r=el.getBoundingClientRect();
         if(!r.width||!r.height)continue;
         const err=[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight];
         if(r.left<-.6||r.right>innerWidth+.6||r.bottom>innerHeight+.6||r.top<-.6||err[0]>2||err[1]>2)found.push([el.className||el.id,...err,+(r.bottom-innerHeight).toFixed(2)]);
       }
       return found;
     });
     if(bad.length)issues.push([name,width,height,bad]);
     if([320,390,360,1280].includes(width))await p.screenshot({path:path.join(dir,name+'-'+width+'x'+height+'.png')});
   }
   await p.setViewportSize({width:390,height:844});
 }
 await snap('welcome');await p.locator('[data-act=grade][data-v="3"]').tap();await p.waitForSelector('.gallery');
 await snap('menu');await visit('log/3/1');await snap('log');
 for(const m of ['fish','pair','spell','tide','line','radio']){
   await visit('play/3/1/'+m);await snap(m);
   if(m==='pair')await p.locator('[data-act=open]').first().tap();
   if(!fast) {
     await visit('play/6/2/'+m);if(m==='pair')await p.locator('[data-act=open]').first().tap();
     await p.locator('[data-act=help]').tap();await p.locator('[data-act=help]').tap();await snap('demo-'+m);
   }
 }
 await b.close();
 fs.writeFileSync(path.join(__dirname,'portrait-results.json'),JSON.stringify({sizes,issues},null,2));
 console.log(issues.length,JSON.stringify(issues.slice(0,18)));
 if(issues.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exit(1)})
