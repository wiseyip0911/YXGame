'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path'),crypto=require('node:crypto');
const {chromium}=require('../../science-harbor/qa/playwright.cjs');
const baseURL='http://127.0.0.1:41738/',folder=path.join(__dirname,'usage-screens');
const log={checks:[],errors:[],screens:[]};
const check=text=>{console.log(text);log.checks.push(text)};
const cmd=a=>'[data-usage="'+a+'"]';
const action=(a,v)=>'[data-act="'+a+'"]'+(v==null?'':'[data-v="'+v+'"]');
fs.mkdirSync(folder,{recursive:true});
let browser;
async function open(width,height,virtual){
 const ctx=await browser.newContext({baseURL,viewport:{width,height},reducedMotion:'reduce',isMobile:true,hasTouch:true,locale:'zh-CN',timezoneId:'America/New_York'});
 await ctx.route('**/*',r=>new URL(r.request().url()).origin===new URL(baseURL).origin?r.continue():r.abort());
 if(virtual)await ctx.addInitScript(()=>{
   const real=Date.now.bind(Date);
   Date.now=()=>real()+Number(sessionStorage.getItem('virtual')||0);
   window.advance=ms=>sessionStorage.setItem('virtual',Number(sessionStorage.getItem('virtual')||0)+ms);
 });
 const p=await ctx.newPage();
 p.setDefaultTimeout(9000);p.setDefaultNavigationTimeout(35000);
 p.on('pageerror',e=>log.errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400&&r.status()!==401)log.errors.push([r.status(),new URL(r.url()).pathname])});
 const tap=sel=>p.locator(sel).first().tap();
 const shot=async name=>{
   const file=width+'-'+name+'.png';
   await p.screenshot({path:path.join(folder,file)});log.screens.push(file);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 };
 const go=async subject=>{
   await p.goto('/'+(subject?subject+'/':''));
   await p.waitForSelector(subject?'header [data-act]':'#usage-toggle');
   await p.evaluate(async()=>{await HarborAccount.ready});
 };
 const report=()=>p.evaluate(()=>PlayTime.report());
 const tick=async ms=>{await p.evaluate(n=>advance(n),ms);await p.waitForTimeout(520)};
 const panel=async tab=>{
   await tap('#usage-toggle');await p.waitForSelector('#usage-panel .us-source');if(tab)await tap(cmd(tab));
 };
 const config=async(limit,rest,password)=>{
   if(!await p.locator('[name=enabled]').isChecked())await tap('.us-enable input');
   await p.fill('#usage-settings [name=limit]',String(limit));await p.fill('#usage-settings [name=rest]',String(rest));
   if(password)await p.fill('#usage-settings [name=password]',password);
   await tap(cmd('save'));
 };
 return {p,ctx,go,tap,shot,report,tick,panel,config};
}
async function guest(){
 const {p,ctx,go,tap,shot,report,tick,panel,config}=await open(390,844,true);
 await go();await shot('home');await panel('settings');await config(1,1);await p.waitForSelector('.us-notice');await shot('rules');
 assert.equal((await report()).limit,1);check('Guest settings saved via UI');
 await go('science');await tap(action('island',0));await tap(action('open','garden'));
 await tick(17300);await tap(action('hint'));
 await tap(action('test'));await tap(action('pause'));await tick(10500);
 await tap(action('resume'));await tick(3700);
 await go('english');await tap(action('grade',2));await tap(action('level',1));await tap(action('start','spell'));
 await tick(10300);await tap(action('pause'));
 await go();
 const first=await report(),sum=rows=>rows.filter(r=>r.kind==='time').reduce((n,r)=>n+r.end-r.at,0);
 assert(first.used>=31000&&first.used<45000,'pause included '+first.used);
 assert(Math.abs(first.used-sum(first.rows))<10);
 assert(first.rows.some(r=>r.kind==='hint'&&r.mode==='garden'));
 assert(first.rows.some(r=>r.kind==='wrong'&&r.mode==='garden'));
 assert(first.rows.some(r=>r.kind==='start'&&r.mode==='spell'&&r.g===2));
 assert(!first.rows.some(r=>Object.keys(r).some(k=>!['kind','at','end','subject','mode','g','d','id'].includes(k))));
 check('Visible foreground, pause excluded, context metadata and no text');
 await panel();await shot('overview');await tap('[data-days="30"]');await shot('trend');await tap(cmd('timeline'));await shot('timeline');
 await go('math');await tap(action('grade',3));await tap(action('tier',2));await tap('.island-card[data-mode=dock]');
 await p.waitForSelector('.load-range');await tick(60000-first.used-8100);
 await p.waitForSelector('#time-warning');await tick(11000);
 const modal=p.locator('#island-rest dialog[open]');
 await modal.waitFor();await shot('rest');
 const during=await report();assert.equal(during.used,60000);assert(during.until>during.now);
 assert(during.rows.some(t=>t.mode==='dock'&&t.kind==='time'));
 assert.equal(sum(during.rows),60000);assert(during.rows.some(t=>t.kind==='break'));
 await p.keyboard.press('Escape');assert(await modal.isVisible());await p.reload();await modal.waitFor();
 await go('science');await modal.waitFor();
 const carried=await report();assert.equal(carried.until,during.until);
 await tick(61000);await p.locator('#island-rest button').waitFor();await shot('ready');await tap('#island-rest button');
 assert(!await modal.isVisible());assert((await report()).used<2000);
 check('One-minute limit across subjects, reload, Escape, timed release');
 await go('science');await tap(action('island',0));await tap(action('open','garden'));
 await tick(61000);await modal.waitFor();await shot('rest-science');await tick(62000);await tap('#island-rest button');
 await p.waitForSelector('.playfield');await tap(action('hint'));
 assert.equal(await p.locator('dialog[open]').count(),0);
 check('Resume the same board after forced pause');
 await go();await panel('settings');await tap(cmd('clear'));await tap(cmd('confirm-clear'));
 await p.waitForSelector('.us-notice');assert.equal((await report()).rows.length,0);assert.equal((await report()).limit,1);
 assert(await p.evaluate(()=>!!localStorage.getItem('scibay1_rgarden')));
 await p.evaluate(()=>PlayTime.configure({limit:0,rest:1}));
 await go('english');await tick(181000);await go();
 const idle=await report();assert(sum(idle.rows)>=89980&&sum(idle.rows)<92000,JSON.stringify(idle));assert.equal(idle.used,0);
 check('Clear leaves game save and preferences; ninety-second idle cap');
 await ctx.close();
}
async function member(){
 const a=await open(320,480),b=await open(390,844);
 const phone='1540'+String(crypto.randomInt(1e7)).padStart(7,'0'),pwd=String(crypto.randomInt(100000,999999));
 await a.go();await a.shot('home');
 await a.p.evaluate(([n,p])=>HarborAccount.register(n,p,false),[phone,pwd]);
 try{
   await a.panel('settings');await a.config(1,1,pwd);await a.p.waitForSelector('.us-notice');await a.shot('rules');
   await a.go('science');await a.tap(action('island',0));await a.tap(action('open','garden'));await a.tap(action('hint'));
   await a.tap(action('hint'));await a.tap(action('test'));await a.tap(action('pause'));await a.go();
   const current=await a.report();assert(current.member&&current.rows.some(r=>r.kind==='right')&&current.limit===1);
   await a.panel();await a.shot('overview');await a.tap(cmd('timeline'));await a.shot('timeline');await a.tap(cmd('close'));
   await b.go();await b.p.evaluate(([n,p])=>HarborAccount.login(n,p),[phone,pwd]);
   const remote=await b.report();assert(remote.member);assert.equal(remote.limit,1);
   assert(remote.rows.some(r=>r.kind==='demo'&&r.mode==='garden'));
   assert.equal(remote.used,current.used);check('Cross-device cloud history and limit; demo and completion');
   await b.p.evaluate(async()=>{try{await PlayTime.configure({limit:0,rest:5,password:'not-valid'})}catch{return}throw Error('Must require account password')});
   assert.equal((await b.report()).limit,1);
   await b.p.evaluate(pass=>PlayTime.clear(pass),pwd);assert.equal((await a.report()).rows.length,0);
   assert.equal((await a.report()).used,current.used);await b.p.evaluate(()=>HarborAccount.logout());assert(!(await b.report()).member);
   check('Account password needed; clearing preserves active timer; guest isolation');
 }finally{
  await a.go();await a.p.evaluate(pass=>HarborAccount.remove(pass),pwd);
  await a.ctx.close();await b.ctx.close();
 }
}
async function cloudTimer(){
 const a=await open(390,844),b=await open(320,480);
 const phone='1540'+String(crypto.randomInt(1e7)).padStart(7,'0'),pwd=String(crypto.randomInt(100000,999999));
 await a.go();await a.p.evaluate(([n,p])=>HarborAccount.register(n,p,false),[phone,pwd]);
 try{
   await b.go();await b.p.evaluate(([n,p])=>HarborAccount.login(n,p),[phone,pwd]);
   await a.p.evaluate(async password=>{
     await PlayTime.configure({limit:1,rest:1,password});
     // Local fixture only, leave a few seconds of a one-minute session.
     const t=(await PlayTime.report()).now;
     const testRow=(at,end)=>({id:HarborJournal.id(),at,end,subject:'math',mode:'dock',g:3,d:1,kind:'time'});
     await HarborAccount.usage('tick',{rows:[testRow(t-53500,t-26600),testRow(t-26600,t)]});
   },pwd);
   await b.go('science');await b.tap(action('island',0));await b.tap(action('open','garden'));
   await b.p.locator('#island-rest dialog[open]').waitFor({timeout:15000});
   await b.shot('cloud-break');
   await b.p.waitForTimeout(700);
   const r=await a.report();
   assert.equal(r.used,60000);assert(r.until>r.now);
   assert.equal(r.rows.filter(row=>row.kind==='break').length,1);
   await a.p.evaluate(p=>PlayTime.clear(p),pwd);
   assert.equal((await a.report()).until,r.until);
   await a.go('math');await a.p.locator('#island-rest dialog[open]').waitFor();
   await a.go();await a.p.evaluate(p=>PlayTime.configure({password:p,limit:0,rest:1}),pwd);
   await b.p.locator('#island-rest dialog[open]').waitFor({state:'hidden',timeout:18000});
   check('Account limit crossed on a second device; clear and switch leave countdown intact; parent can disable');
 }finally{
   await a.go();await a.p.evaluate(p=>HarborAccount.remove(p),pwd);
   await a.ctx.close();await b.ctx.close();
 }
}
(async()=>{
 browser=await chromium.launch({channel:'msedge',headless:true});
 try{await guest();await member();await cloudTimer();assert.deepEqual(log.errors,[]);log.ok=true}
 finally{console.log(log.errors);await browser.close();fs.writeFileSync(path.join(__dirname,'usage-local.json'),JSON.stringify(log,null,2))}
})().catch(e=>{console.error(e.message,e.stack.split('\n').slice(-4).join('\n'));process.exitCode=1});
