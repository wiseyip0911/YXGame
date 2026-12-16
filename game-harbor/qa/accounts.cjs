'use strict';
// Disposable profiles on a local test database. No production URL is accepted.
const {chromium}=require('../../science-harbor/qa/playwright.cjs');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {randomInt,randomBytes}=require('node:crypto');
const origin='http://127.0.0.1:41738';
const out=path.join(__dirname,'account-screens');
fs.mkdirSync(out,{recursive:true});
const report={ok:false,checks:[],screens:[],taps:0,errors:[]};
const phone=()=> '1540'+String(randomInt(1e7)).padStart(7,'0');
const digits=()=>String(randomInt(100000,1000000));
const who=phone(),second=phone(),pass=digits(),replacement='a!'+randomBytes(2).toString('hex');
assert.notEqual(who,second);
let step='opening test browser';
const account=action=>'#account[open] [data-account="'+action+'"]';
const field=name=>'#account[open] input[name="'+name+'"]';
const action=(name,id)=>'[data-act="'+name+'"]'+(id==null?'':'[data-v="'+id+'"]');
const games=['math','english','science'];
const active={math:'.load-range',english:'.pearl:not(.used)',science:'.sn-map'};
const resume={math:'bay-resume',english:'continue',science:'last'};
function check(title){
  report.checks.push(title);
  console.log('ok',title);
}
async function device(browser,width,height,cookieOnly=false){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,isMobile:true,hasTouch:true,
    reducedMotion:'reduce',locale:'zh-CN',serviceWorkers:'block'});
  // Reject any non-local destination before sending even a test phone number.
  await context.route('**/*',route=>{
    if(new URL(route.request().url()).origin===origin)return route.continue();
    report.errors.push('unexpected external request');return route.abort();
  });
  if(cookieOnly)await context.addInitScript(()=>{
    Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Blocked','SecurityError')}});
  });
  const p=await context.newPage();
  p.on('pageerror',e=>report.errors.push(step+' '+e.name));
  p.on('response',res=>{
    const url=new URL(res.url());
    if(res.status()>=500 || (res.status()>=400 && !url.pathname.startsWith('/api/')))
      report.errors.push([step,res.status(),url.pathname]);
    if([who,second].some(n=>url.href.includes(n)))report.errors.push('test account in URL');
  });
  p.setDefaultNavigationTimeout(20000);p.setDefaultTimeout(9000);
  const el=s=>p.locator(s).first();
  const visible=async s=>el(s).waitFor({state:'visible'});
  async function tap(s){
    await visible(s);await el(s).tap();report.taps++;
  }
  async function snap(name){
    const file=width+'-'+name+'.png';
    const extra=await p.evaluate(()=>{
      const d=document.querySelector('#account[open]');
      return Math.max(document.documentElement.scrollWidth-innerWidth,d?d.scrollWidth-d.clientWidth:0);
    });
    assert(extra<3,'overflow at '+file);
    assert(![who,second].some(n=>p.url().includes(n)));
    const body=await el('body').innerText();
    assert(![who,second].some(n=>body.includes(n)),'full phone visible');
    await p.screenshot({path:path.join(out,file),mask:[p.locator('input:not([type="checkbox"])').and(p.locator(':not(:placeholder-shown)'))]});
    report.screens.push(file);
  }
  async function home(logged){
    await p.waitForURL(origin+'/');
    await visible('#account-toggle');
    await p.evaluate(async()=>{await window.HarborAccount.ready});
    await p.waitForFunction(isMember=>{
      const b=document.querySelector('#account-toggle');
      return !!b&&!b.disabled&&!document.querySelector('#account[open]')&&
        (isMember?b.innerText.includes('我的账号'):b.innerText.includes('登录'));
    },logged);
  }
  async function panel(mode){
    await visible('#account[open][data-mode="'+mode+'"]');
  }
  async function accountPanel(logged){
    await home(logged);await tap('#account-toggle');await panel(logged?'profile':'login');
  }
  async function register(n,password,takeGuest){
    await accountPanel(false);
    await tap(account('register'));await panel('register');
    assert(!await el(field('copyGuest')).isChecked());
    await snap('register');
    await el(field('phone')).fill('+86 '+n.slice(0,3)+'-'+n.slice(3));
    await el(field('password')).fill(password.slice(0,5));
    if(!await el(account('submit')).isDisabled()){
      await tap(account('submit'));
      await p.waitForFunction(()=>document.querySelector('#account-error')?.textContent.includes('6'));
    }
    await panel('register');
    await el(field('password')).fill(password);
    if(takeGuest){
      await tap(field('copyGuest'));assert(await el(field('copyGuest')).isChecked());
    }
    await tap(account('submit'));await home(true);
    await p.reload();await home(true);
    await snap('logged');
  }
  async function login(n,password,fail=false){
    await accountPanel(false);
    await snap('login');
    await el(field('phone')).fill(n);
    await el(field('password')).fill(password);
    await tap(account('submit'));
    if(fail){
      await p.waitForFunction(()=>!!document.querySelector('#account-error')?.textContent.trim());
      await panel('login');await tap(account('close'));await home(false);
    }else await home(true);
  }
  async function change(old,next){
    await accountPanel(true);await snap('profile');
    await tap(account('password'));await panel('password');await snap('password');
    await el(field('password')).fill(old);
    await el(field('newPassword')).fill(next);
    await tap(account('submit'));await panel('profile');
    await tap(account('close'));await home(true);
  }
  async function logout(){
    await accountPanel(true);await tap(account('logout'));await home(false);
    await p.reload();await home(false);
  }
  async function remove(password){
    await accountPanel(true);
    await tap(account('remove'));await panel('remove');
    await el(field('password')).fill(password);
    await tap(account('submit'));await panel('confirm');await snap('remove-confirm');
    await tap(account('confirm'));await home(false);
  }
  async function enter(g){
    await tap('nav a[href="'+g+'/"]');
    await p.waitForURL(url=>url.origin===origin&&url.pathname==='/'+g+'/');
    await visible('header a[data-hub-switch]');
  }
  async function exit(g,logged){
    if(g==='math'){
      await tap('.bay-mast .back-bay');await visible('.island-card');await tap('header a[data-hub-switch]');
    }else{
      await tap(action('pause'));await tap('dialog[open] a[data-hub-switch]');
    }
    await home(logged);
  }
  async function begin(g){
    await enter(g);
    if(g==='math'){
      await tap(action('grade',3));await tap(action('tier',2));await tap('.island-card[data-mode=dock]');
    }else if(g==='english'){
      await tap(action('grade',2));await tap(action('level',1));await tap(action('start','spell'));
    }else{
      await tap(action('years'));await tap(action('grade',4));await tap(action('zone',3));
      await tap(action('level',0));await tap(action('open','sonar'));
    }
    await visible(active[g]);
  }
  const state=g=>p.evaluate(game=>{
    if(game==='math'){
      const {seed,g,d,board,cards,i}=BaySave.read('dock');return {seed,g,d,board,cards,i};
    }
    if(game==='english'){
      const {qs,used,g,d,step,help}=Logbook.read('rspell');return {qs,used,g,d,step,help};
    }
    const {qs,b,g,d,i,help}=Logbook.read('rsonar');return {qs,b,g,d,i,help};
  },g);
  async function move(g,advance){
    const before=await state(g);
    if(g==='math'){
      const blue=Number(await el('.cargo-boat.blue em').textContent());
      await tap('.cargo-boat.'+(blue?'red':'blue'));
    }else if(g==='english'){
      if(advance)await tap(action('help'));
      else{
        const key=await p.evaluate(()=>{const r=Logbook.read('rspell');return Harbor.options(r).findIndex((_,i)=>Harbor.correct(r,i))});
        assert(key>=0);await tap(action('pick',key));
      }
    }else if(advance)await tap(action('hint'));
    else await tap(action('change','p0'));
    const after=await state(g);assert.notDeepEqual(after,before,g+' action failed');
    return after;
  }
  async function guestProgress(subjects=games){
    const progress={};
    for(const g of subjects){
      await begin(g);progress[g]=await move(g,false);await exit(g,false);
    }
    return progress;
  }
  async function restore(expected,logged,advance=false){
    const out={};
    for(const [g,value] of Object.entries(expected)){
      await enter(g);await tap(action(resume[g]));
      if(g==='english')await tap(action('start','spell'));
      await visible(active[g]);assert.deepEqual(await state(g),value,g+' resume');
      if(advance)out[g]=await move(g,true);
      await exit(g,logged);
    }
    return out;
  }
  async function empty(logged){
    for(const g of games){
      await enter(g);
      assert.equal(await p.locator(action(resume[g])).count(),0,'unexpected '+g+' resume');
      await tap('header a[data-hub-switch]');await home(logged);
    }
  }
  await p.goto(origin+'/');await home(false);
  return {p,home,snap,register,login,logout,change,remove,empty,guestProgress,restore};
}
async function run(browser){
  const a=await device(browser,390,844);
  const b=await device(browser,320,480);
  await a.snap('home');await b.snap('home');
  step='guest progress';const guest=await a.guestProgress();check(step);
  step='register and reload';await a.register(who,pass,true);check(step);
  step='guest import and in-game updates';const cloud=await a.restore(guest,true,true);check(step);
  step='independent browser login';await b.login(who,pass);await b.restore(cloud,true);check(step);
  step='password change';await b.change(pass,replacement);check(step);
  step='old session expired';await a.p.reload();await a.home(false);await a.restore(guest,false);check(step);
  step='logout, guest isolation';await b.logout();await b.empty(false);check(step);
  step='old password declined';await b.login(who,pass,true);check(step);
  step='updated password, all subjects';await a.login(who,replacement);await a.restore(cloud,true);await a.logout();check(step);
  step='guest progress after logout';await a.restore(guest,false);check(step);
  step='new account without import';const other=digits();
  await a.register(second,other,false);await a.empty(true);await a.remove(other);check(step);
  step='account removal';await b.login(who,replacement);await b.remove(replacement);await b.login(who,replacement,true);check(step);
  step='guest cookies without local storage';
  const c=await device(browser,320,480,true),round=await c.guestProgress(['math']);
  await c.p.reload();await c.home(false);await c.restore(round,false);check(step);
  assert.deepEqual(report.errors,[]);
}
(async()=>{
  const browser=await chromium.launch({channel:'msedge',headless:true});
  try{await run(browser);report.ok=true}
  catch(e){
    report.failure={step,reason:String(e).replaceAll(who,'test-phone').replaceAll(second,'test-phone')
      .replaceAll(pass,'***').replaceAll(replacement,'***')};
    console.error(report.failure,report.errors);process.exitCode=1;
  }finally{
    fs.writeFileSync(path.join(__dirname,'accounts-local.json'),JSON.stringify(report,null,2)+'\n');
    await browser.close();
  }
})().catch(e=>{console.error(e.name);process.exitCode=1});
