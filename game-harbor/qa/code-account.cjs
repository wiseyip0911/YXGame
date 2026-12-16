'use strict';
const assert=require('node:assert/strict'),{randomInt}=require('node:crypto');
const {chromium}=require('../../science-harbor/qa/playwright.cjs');
const baseURL=process.argv[2]||'http://127.0.0.1:41738/',live=baseURL.startsWith('https');
(async()=>{
 const b=await require('./browser.cjs')(chromium,live?[new URL(baseURL).hostname]:[]);
 const phone='1540'+String(randomInt(1e7)).padStart(7,'0'),password=String(randomInt(100000,1000000));
 const device=()=>b.newPage({baseURL,viewport:{width:375,height:667},isMobile:true,hasTouch:true});
 const p=await device();let id;
 const go=async(page,path)=>{await page.goto(path);await page.waitForSelector(path==='/'?'#account-toggle':'.cb-island');await page.evaluate(()=>HarborAccount.ready)};
 const use=async(page)=>{await page.locator('.cb-island').nth(4).tap();await page.locator('.cb-tabs button').nth(4).tap();await page.locator('[data-act=start][data-v=pack]').tap();await page.locator('.cb-board').waitFor()};
 const who=async()=>await(await p.context().request.get('/api/session')).json();
 try{
   await go(p,'/code/');await use(p);
   await p.locator('[data-act=step]').first().tap();const prev=await p.locator('.cb-board').innerText();
   await go(p,'/');
   await p.evaluate(async([phone,password])=>HarborAccount.register(phone,password,true),[phone,password]);
   id=(await who()).user.id;assert(id);
   await go(p,'/code/');await use(p);
   assert.equal(await p.locator('.cb-board').innerText(),prev);
   await p.locator('[data-act=hint]').tap();await p.locator('[data-act=dismiss]').tap();
   await p.locator('[data-act=pause]').tap();await p.evaluate(async()=>await HarborAccount.flush());await p.waitForTimeout(900);
   const second=await device();await go(second,'/');
   await second.evaluate(async([phone,password])=>HarborAccount.login(phone,password),[phone,password]);
   await go(second,'/code/');await use(second);
   assert.equal(await second.locator('.cb-board').innerText(),prev);
   assert.equal(await second.evaluate(()=>CodeLedger.get('pack').run.help),1);
   const rows=await second.evaluate(async()=>(await PlayTime.report()).rows);
   assert(rows.some(t=>t.mode==='pack'&&t.subject==='code'&&t.kind==='hint'&&t.d===4));
   console.log('Guest import + cloud progress + competition level + cross-device timeline OK');
   await second.close();
   if(!live){
     const guest=await device();
     await guest.addInitScript(()=>{const real=Date.now.bind(Date);Date.now=()=>real()+Number(sessionStorage.getItem('delta')||0)});
     await go(guest,'/');await guest.evaluate(()=>PlayTime.configure({limit:1,rest:1}));await go(guest,'/code/');await use(guest);
     for(let i=1;i<=4;i++){
       await guest.evaluate(n=>sessionStorage.setItem('delta',n*15500),i);
       await guest.waitForTimeout(600);
     }
     await guest.waitForSelector('#island-rest dialog[open]');await guest.waitForSelector('.pause-card');
     await guest.evaluate(()=>sessionStorage.setItem('delta',130000));
     await guest.locator('#island-rest button').tap();await guest.locator('.pause-card').waitFor({state:'hidden'});
     await guest.locator('[data-act=step]').first().tap();
     console.log('Continuous play cutoff / resume verified');await guest.close();
   }
 }finally{
   try{if(id){
     const u=await who();assert.equal(u.user.id,id);
     const res=await p.context().request.post('/api/remove',{headers:{Origin:new URL(baseURL).origin,'X-Harbor':'1'},data:{view:u.view,confirmed:true,password}});
     assert(res.ok());assert.equal((await who()).user,null);console.log('Temporary profile removed');
   }}finally{await b.close()}
 }
})().catch(e=>{console.error(e.message);process.exitCode=1});

