const {chromium}=require('./playwright.cjs'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
 p.on('pageerror',e=>console.error(e));p.on('response',r=>{if(r.status()>=400)console.error(r.status(),r.url())});
 await p.addInitScript(()=>{let seed=85531;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)});
 fs.mkdirSync('qa/screens',{recursive:true});
 const base='http://127.0.0.1:41737/';
 await p.goto(base);
 for(const [width,height] of [[390,844],[320,480]]){
   await p.setViewportSize({width,height});
   const ports=await p.evaluate(()=>Science.zones.flatMap(z=>z.ids));
   for(const [name,hash] of Object.entries({home:'home',menu:'menu/0/1/0',sky:'menu/1/0/1',forge:'menu/6/2/2',curiosity:'menu/0/1/3',log:'log/6/2/1',journey:'journeys/0/1/2',...Object.fromEntries(ports.map(m=>[m,'play/6/2/'+m]))})){
     await p.goto(base+'#'+hash);
     await p.waitForSelector('.'+(['sky','forge','curiosity'].includes(name)?'menu':name));
     await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))));
     await p.screenshot({path:`qa/screens/${width}-${name}.png`});
   }
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
