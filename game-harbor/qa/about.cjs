'use strict';
// Browser-only checks for the public project note. No accounts or admin key.
const {chromium}=require('../../science-harbor/qa/playwright.cjs');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {fork}=require('node:child_process');
const live=process.argv.includes('--live');
const host=live?new URL(process.env.ISLAND_ORIGIN).hostname:'';
const baseURL=live?'https://'+host+'/':'http://127.0.0.1:41738/';
const out=path.join(__dirname,live?'about-live':'about-local');
fs.mkdirSync(out,{recursive:true});
const errors=[],checks=[];
const brand='研象科学园';
let service,browser;
const pause=n=>new Promise(r=>setTimeout(r,n));
async function checkMark(p){
 const heading=p.getByRole('heading',{name:brand,exact:true});
 assert.equal(await heading.textContent(),brand);
 const img=heading.locator('img');
 await img.evaluate(el=>el.decode());
 await img.waitFor({state:'visible'});
 assert(await img.evaluate(el=>{
   const {width,height}=el.getBoundingClientRect();
   return el.naturalWidth>=width*2&&Math.abs(width/height-el.naturalWidth/el.naturalHeight)<.01;
 }),'The sail, lettering and wave must all fit the reserved space');
 assert.equal(await heading.locator('span').isVisible(),false);
}
async function checkFallback(){
 const p=await browser.newPage({baseURL,viewport:{width:320,height:480},hasTouch:true,isMobile:true,locale:'zh-CN'});
 p.setDefaultTimeout(8000);
 await p.route('**/wordmark.webp',route=>route.abort());
 await p.goto('/');
 const heading=p.getByRole('heading',{name:brand,exact:true});
 assert.equal(await heading.innerText(),brand);
 assert.equal(await heading.locator('img').isVisible(),false);
 const bounds=async()=>Promise.all([heading,p.locator('#about-toggle'),p.locator('nav')].map(x=>x.boundingBox()));
 const before=await bounds();
 assert(await heading.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
 await p.screenshot({path:path.join(out,'320x480-fallback.png')});
 await p.unroute('**/wordmark.webp');
 // A late image or deferred script must never flash the system font on a successful visit.
 let sendImage,sendScript;
 const imageReady=new Promise(resolve=>{sendImage=resolve});
 const scriptReady=new Promise(resolve=>{sendScript=resolve});
 await p.route('**/wordmark.webp',async route=>{await imageReady;await route.continue()});
 await p.route('**/about.js',async route=>{await scriptReady;await route.continue()});
 try{
   await p.reload({waitUntil:'commit'});
   await heading.waitFor({state:'visible'});
   assert.equal(await heading.locator('span').isVisible(),false);
   assert.deepEqual(await bounds(),before,'Controls shifted while waiting for artwork');
   sendImage();
   await checkMark(p);
   assert.deepEqual(await bounds(),before,'Title or controls shifted after image load');
 }finally{sendImage();sendScript()}
 await p.waitForLoadState('load');await checkMark(p);
 await p.setViewportSize({width:280,height:653});
 await checkMark(p);
 assert(await p.locator('#account-toggle').evaluate(el=>{
   const title=document.querySelector('h1').getBoundingClientRect();
   return el.scrollWidth<=el.clientWidth+1&&el.getBoundingClientRect().left>title.right+2;
 }),'Narrow account label or title gap');
 await p.screenshot({path:path.join(out,'280x653-title.png')});
 await p.locator('#about-toggle').tap();
 await p.waitForSelector('#about-panel[open]');
 await checkTitleGap(p);
 await p.screenshot({path:path.join(out,'280x653-about.png')});
 await p.close();
 console.log('Title fallback, delayed image, delayed script and layout verified');
}
async function checkTitleGap(p){
 assert(await p.locator('#about-title').evaluate(title=>{
   const r=document.createRange();r.selectNodeContents(title);
   const words=r.getBoundingClientRect(),close=document.querySelector('.about-close').getBoundingClientRect();
   return words.top>=close.bottom||words.right+4<=close.left;
 }),'The note title must stay clear of the close button');
}
async function run(width,height){
 const p=await browser.newPage({baseURL,viewport:{width,height},hasTouch:true,isMobile:width<700,locale:'zh-CN',reducedMotion:'reduce'});
 p.setDefaultTimeout(live?23000:8000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),new URL(r.url()).pathname])});
 const shot=async id=>p.screenshot({path:path.join(out,width+'x'+height+'-'+id+'.png')});
 const tap=async s=>p.locator(s).tap();
 const closed=async()=>assert.equal(await p.locator('dialog[open]').count(),0);
 // Read a clone in the document that sent the request. Do not wait on
 // response bodies belonging to a page that has already been replaced.
 if(live)await p.addInitScript(()=>{
   const send=window.fetch;
   window.fetch=async function(...args){
     const res=await send.apply(this,args);
     if(args[0]==='/api/metrics'&&JSON.parse(args[1].body).rows.some(r=>r.k==='view')){
       res.clone().json().then(value=>{
         window.viewReceipt=[res.status,value.excluded,value.accepted];
       }).catch(()=>{window.viewReceipt=['invalid']});
     }
     return res;
   };
 });
 async function verifyView(){
   if(!live)return;
   await p.waitForFunction(()=>Array.isArray(window.viewReceipt));
   assert.deepEqual(await p.evaluate(()=>window.viewReceipt),[200,true,0]);
 }
 await p.goto('/');
 await verifyView();
 await p.waitForSelector('#usage-toggle');await p.evaluate(()=>HarborAccount.ready);await closed();
 await checkMark(p);
 assert.equal(await p.locator('meta[name=application-name]').getAttribute('content'),brand);
 assert((await p.title()).includes(brand));
 assert((await p.locator('meta[name=description]').getAttribute('content')).includes(brand));
 assert((await p.locator('link[rel=icon]').getAttribute('href')).endsWith('explorer.png'));
 if(live)assert.equal(await p.locator('meta[property="og:image"]').getAttribute('content'),new URL('/covers/home.jpg',process.env.ISLAND_SHARE_ORIGIN||baseURL).href);
 await p.evaluate(async()=>{const bg=new Image();bg.src='welcome.webp';await bg.decode()});
 await shot('home');
 const dims=await p.evaluate(()=>{
   const el=[...document.querySelectorAll('main button,main a,main h1')];
   const boxes=el.map(x=>x.getBoundingClientRect());
   const fail=[];
   boxes.forEach((r,i)=>{
      const a=el[i];
      if(r.right>innerWidth+1||r.bottom>innerHeight+1||r.left<0||r.top<0||(a.tagName!=='H1'&&a.scrollWidth>a.clientWidth+1))fail.push(a.id||a.tagName);
      if(a.tagName==='H1'){
        const mark=a.querySelector('img').getBoundingClientRect();
        if(mark.left<0||mark.right>innerWidth||mark.bottom>document.querySelector('#about-toggle').getBoundingClientRect().top)fail.push('wordmark');
        if(mark.left<document.querySelector('#sound-toggle').getBoundingClientRect().right+2||
           mark.right>document.querySelector('#account-toggle').getBoundingClientRect().left-2)fail.push('title gap');
      }
      if(a.tagName!=='H1'&&!a.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))fail.push('hit-'+a.id);
      boxes.slice(i+1).forEach((b,j)=>{
        if(Math.min(r.right,b.right)>Math.max(r.left,b.left)+1&&Math.min(r.bottom,b.bottom)>Math.max(r.top,b.top)+1)fail.push([a.id||a.tagName,el[i+j+1].id||el[i+j+1].tagName])
      });
   });
   return [el.length,fail];
 });
 assert.equal(dims[0],11);assert.deepEqual(dims[1],[]);
 assert.equal(await p.locator('#find-games').getAttribute('href'),'/games/');
 assert.deepEqual(await p.locator('main > button').evaluateAll(buttons=>buttons.map(b=>b.id).sort()),['account-toggle','share-toggle','sound-toggle','usage-toggle']);
 assert.equal(await p.locator('#privacy,#privacy-toggle,#privacy-action').count(),0);
 assert.deepEqual(await p.evaluate(()=>Object.keys(IslandMetrics).sort()),['game','point','profile']);
 await tap('#about-toggle');
 await p.waitForSelector('#about-panel[open]');
 assert.equal(await p.locator('#about-title').textContent(),'关于'+brand);
 await p.waitForFunction(()=>{const img=document.querySelector('.about-mast img');return !img.offsetHeight||img.naturalWidth>0});
 const check=await p.locator('#about-panel').evaluate(el=>[el.innerText.includes('纯公益项目'),el.innerText.includes('没有广告'),el.scrollWidth<=el.clientWidth+1,el.getBoundingClientRect().bottom<=innerHeight+1,el.scrollHeight-el.clientHeight]);
 assert(check.slice(0,4).every(Boolean));
 assert.equal(check[4],0,'Unexpected scroll for '+width+'x'+height);
 await checkTitleGap(p);
 const author=p.locator('#about-panel .about-author');
 assert.match(await author.innerText(),/微信视频号\s*叶伟志/);
 assert.equal(await author.locator('a').getAttribute('href'),'mailto:wiseyip0911@gmail.com');
 assert.equal(await author.locator('a').innerText(),'wiseyip0911@gmail.com');
 assert.match(await p.locator('#about-panel').innerText(),/开源[\s\S]+用 AI 改题目、调难度、换玩法/);
 const source=p.locator('#about-panel .about-source');
 assert.equal(await source.getAttribute('href'),'https://github.com/wiseyip0911/YXGame');
 const note=p.locator('#about-panel .about-thanks');
 const platform=note.getByRole('link',{name:'研象平台'});
 assert.match(await note.innerText(),/感谢研象平台对科学园的支持[\s\S]*科研[\s\S]*论文[\s\S]*虚拟实验室/);
 assert.equal(await platform.getAttribute('href'),'https://yanxiang.hk/');
 for(const link of [source,platform]){
   assert.equal(await link.getAttribute('target'),'_blank');
   assert.match(await link.getAttribute('rel'),/\bnoopener\b/);
   assert.match(await link.getAttribute('rel'),/\bnoreferrer\b/);
   assert(await link.evaluate(el=>{const r=el.getBoundingClientRect();return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}));
 }
 const readable=await author.evaluate(el=>{
    const link=el.querySelector('a'),range=document.createRange();
    range.selectNodeContents(link);
    return range.getClientRects().length===1&&link.scrollWidth<=link.clientWidth+1&&
       [...document.querySelectorAll('.about-letter p')].every(x=>getComputedStyle(x).display==='block'&&getComputedStyle(x).textShadow==='none');
 });
 assert(readable,'Email or paragraph layout');
 await shot('about');await tap('.about-play');await closed();
 await tap('#about-toggle');await tap('.about-close');await closed();
 await p.goto('/?utm_source=share#about');await p.waitForSelector('#about-panel[open]');
 await p.keyboard.press('Escape');await p.waitForFunction(()=>location.hash===''&&location.search==='?utm_source=share');await closed();
 await tap('#sound-toggle .tool-icon');await p.waitForSelector('#sound-settings[open]');
 assert.match(await p.locator('.mix-info').innerText(),/四科/);await tap('[data-mix=close]');
 await tap('#usage-toggle .tool-icon');await p.waitForSelector('#usage-panel[open] .us-info');
 assert.equal(await p.locator('.us-info').evaluate(d=>d.open),false);
 await tap('.us-info summary');
 assert.match(await p.locator('.us-info').innerText(),/30 天[\s\S]*90 秒[\s\S]*汇总/);
 assert.equal(await p.locator('.us-info input,.us-info button').count(),0);
 await tap('[data-usage=settings]');assert.equal(await p.locator('#usage-settings [role=switch]').count(),1);
 await tap('[data-usage=close]');
 await tap('#account-toggle');
 const checkAccount=async()=>{
   assert.doesNotMatch(await p.locator('#account').innerText(),/统计|隐私|上报|无法找回|不能仅凭/);
   assert(await p.locator('#account .ac-note').evaluate(e=>e.innerText.length<=22));
   assert(await p.locator('#account').evaluate(e=>e.scrollWidth<=e.clientWidth+1&&e.scrollHeight<=e.clientHeight+1),'Account overflow at '+width+'x'+height);
 };
 await checkAccount();await shot('login');
 await tap('#account [data-account=register]');await checkAccount();
 assert.equal(await p.locator('#ac-password').getAttribute('placeholder'),'至少 6 位');
 assert.match(await p.locator('#account .ac-note').innerText(),/手机号就是账号，无需验证码/);
 assert.equal(await p.locator('#account-title').textContent(),'加入'+brand);
 assert(await p.locator('#account .ac-mast').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
 await shot('register');await tap('#account [data-account=close]');
 for(const subject of (width===390||height===480?['math','english','science','code']:['math'])){
   await tap('nav .'+subject);await p.waitForSelector('[data-hub-switch]');
   await verifyView();
   assert((await p.title()).includes(brand));
   const link=p.locator('header [data-hub-switch]').first();
   assert((await link.getAttribute('title')).includes(brand));
   assert.equal(await p.evaluate(()=>HarborAccount.unavailable),false,'Failed to load the session for '+subject);
   await p.evaluate(async()=>Promise.all([...document.images].filter(i=>i.getClientRects().length&&i.loading!=='lazy').map(img=>img.decode())));
   assert(await link.evaluate(a=>a.parentNode.scrollWidth<=a.parentNode.clientWidth+1));
   if(width===390||height===480)await shot(subject);
   await link.tap();await p.waitForSelector('#usage-toggle');
   await checkMark(p);
 }
 checks.push([width,height,check[4]]);console.log('passed',width,height,'scroll',check[4]);
 await p.close();
}
(async()=>{
 if(!live){
   const data=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'island-note-'));
   service=fork(path.join(__dirname,'../local.cjs'),[],{windowsHide:true,env:{...process.env,ISLAND_QA_DATA:data}});
   for(let i=0;i<60;i++){
     if(service.exitCode!==null)throw Error('Local service unavailable');
     try{if((await fetch(baseURL+'api/session')).ok)break}catch{}
     await pause(150);
   }
 }
 browser=await require('./browser.cjs')(chromium,live?[host]:[]);
 if(!live)await checkFallback();
 for(const d of live?[[390,844],[320,480]]:[[390,844],[320,480],[320,568],[375,667],[412,915],[360,640],[430,932],[1280,900],[350,700],[360,720],[393,852],[390,700]])await run(...d);
 assert.deepEqual(errors,[]);
 fs.writeFileSync(path.join(out,'check.json'),JSON.stringify({checks,errors},null,2));
})().catch(e=>{console.error(e.message,errors.slice(0,4),e.stack.split('\n').slice(-3));process.exitCode=1}).finally(async()=>{await browser?.close();if(service?.connected)service.disconnect()});
