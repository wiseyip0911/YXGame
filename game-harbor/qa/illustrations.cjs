'use strict';
const {chromium}=require('../../science-harbor/qa/playwright.cjs');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const dir=path.join(__dirname,'illustrations');
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
  await p.goto('http://127.0.0.1:41738/science/');
  await p.waitForSelector('[data-act=island]');
  for(const [m,pattern] of [['garden','叶片上的纹路'],['light','对称的字母'],['moon','亮面从少'],['prism','叠加两束'],['magnet','磁极面对面']]){
   await p.evaluate(({m,pattern})=>{
     const id=Science.catalog[m].findIndex(q=>q.goal.includes(pattern));
     if(id<0)throw Error(m+' '+pattern);
     const r=Science.round(m,0,1,{},false,193);
     r.qs[0]=[5430,id,3];r.b=Science.clone(Science.current(r).start);
     Logbook.round(r);
     location.hash='#play/0/1/'+m;
   },{m,pattern});
   await p.waitForSelector('.play.'+m+' .fd-ref');
   assert.equal(await p.locator('.fd-ref').count(),await p.locator('.fd-chip').count());
   for(const [width,height] of [[390,844],[320,480]]){
     await p.setViewportSize({width,height});
     await p.screenshot({path:path.join(dir,m+width+'.png')});
   }
   console.log(m,'OK');
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
