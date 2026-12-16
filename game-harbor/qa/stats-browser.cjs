'use strict';
// Disposable loopback server, never connected to a production account database.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {fork,spawnSync}=require('node:child_process'),assert=require('node:assert/strict');
const {chromium}=require('../../science-harbor/qa/playwright.cjs');
const root=path.dirname(__dirname),baseURL='http://127.0.0.1:41738/';
fs.mkdirSync(path.join(root,'.local-data'),{recursive:true});
const data=fs.mkdtempSync(path.join(root,'.local-data','stats-qa-'));
const out=path.join(__dirname,'stats-screens');
fs.mkdirSync(out,{recursive:true});
const secret=crypto.randomBytes(32).toString('base64url');
fs.writeFileSync(path.join(data,'admin.sha256'),crypto.createHash('sha256').update(secret).digest('hex'));
const errors=[],telemetry=[],checks=[],active=[];
let server,browser;
const wait=n=>new Promise(r=>setTimeout(r,n));
const tapKey=(a,k)=>'[data-act="'+a+'"]'+(k==null?'':'[data-v="'+k+'"]');
const check=msg=>{console.log(msg);checks.push(msg)};
async function shot(p,name){
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+name);
  await p.screenshot({path:path.join(out,name+'.png')});
}
async function page(width,height){
 const p=await browser.newPage({baseURL,viewport:{width,height},isMobile:width<800,hasTouch:true,locale:'zh-CN',timezoneId:'America/Chicago',reducedMotion:'reduce'});
 active.push(p);p.setDefaultTimeout(9000);
 p.on('pageerror',e=>{console.error(e.message);errors.push(e.message)});
 p.on('response',r=>{
   const path=new URL(r.url()).pathname;
   if(r.status()>=400&&!(path==='/api/admin'&&r.status()===401))errors.push([r.status(),path]);
   if(path==='/api/metrics')telemetry.push(...r.request().postDataJSON().rows);
 });
 return p;
}
const post=async(p,body)=>p.evaluate(async body=>{
  const r=await fetch('/api/admin',{method:'POST',headers:{'Content-Type':'application/json','X-Harbor':'1'},body:JSON.stringify(body)});
  return {status:r.status,data:await r.json()};
},body);
async function play(){
 const p=await page(390,844),tap=sel=>p.locator(sel).first().tap(),hit=(k,v)=>tap(tapKey(k,v));
 const go=async s=>{await p.goto(s?'/'+s+'/':'/?utm_source=school');await p.evaluate(()=>HarborAccount.ready);await p.waitForSelector(s?'[data-act]':'#usage-toggle')};
 const prior=await page(320,568);
 await prior.addInitScript(()=>localStorage.setItem('island_metrics_off','true'));
 for(const url of ['/','/math/']){
   await prior.goto(url);await prior.evaluate(()=>HarborAccount.ready);
   assert.equal(await prior.evaluate(()=>IslandMetrics.profile()),undefined);
 }
 await prior.close();assert.equal(telemetry.length,0);
 const view=p.waitForResponse(r=>r.url().endsWith('/api/metrics')&&r.ok());
 await go();await view;await shot(p,'home');
 assert.equal(await p.locator('#privacy-toggle,#privacy,#privacy-action').count(),0);
 assert.deepEqual(await p.evaluate(()=>Object.keys(IslandMetrics).sort()),['game','point','profile']);
 assert(telemetry.some(r=>r.k==='view'&&r.s==='home'&&r.meta[0]==='school'));
 await tap('nav .math');await hit('grade',3);await hit('tier',2);await tap('.island-card[data-mode=fish]');
 await p.waitForSelector('[data-pick]');await wait(600);await p.keyboard.press('1');await wait(650);
 await go('english');await hit('grade',3);await hit('level',1);await hit('start','spell');
 await hit('help');await hit('pause');await wait(300);await hit('resume');
 for(let i=0;i<5;i++){
   const solution=await p.evaluate(()=>{
     const r=structuredClone(Logbook.read('rspell')),out=[];
     for(let n=0;n<32&&!r.done;n++){
       const pos=Harbor.options(r).findIndex((_,j)=>!r.used.includes(j)&&Harbor.correct(r,j));
       if(pos===-1)throw Error('Missing spelling piece');
       out.push(pos);Harbor.choose(r,pos);
     }
     return out;
   });
   for(const index of solution)await hit('pick',index);
   await hit('next');
 }
 await p.waitForSelector('.scorecard');
 await go('science');await hit('island',0);await hit('open','garden');await hit('hint');await hit('test');await wait(350);
 await go('code');await hit('zone',5);await hit('tier',4);await hit('start','trace');
 await hit('test');if(await p.locator(tapKey('skip')).count())await hit('skip');
 await p.waitForSelector('.cb-miss');await hit('hint');await wait(400);
 await go();await tap('#usage-toggle');await p.waitForSelector('#usage-panel .us-source');await tap('[data-usage=close]');
 await tap('#account-toggle');await tap('[data-account=register]');
 const phone='151'+String(crypto.randomInt(1e8)).padStart(8,'0'),pw=crypto.randomBytes(12).toString('hex');
 await p.fill('#ac-phone',phone);await p.fill('#ac-password',pw);await tap('[data-account=submit]');
 await p.waitForSelector('#account-toggle.ac-signed');assert.equal((await post(p,{op:'report'})).status,401);
 await go('science');await hit('island',0);await hit('open','garden');await hit('hint');await wait(200);
 await go();await p.evaluate(()=>HarborAccount.logout());
 await p.evaluate(([a,b])=>HarborAccount.login(a,b),[phone,pw]);
 await p.evaluate(pw=>HarborAccount.remove(pw),pw);
 await wait(900);
 const sent=JSON.stringify(telemetry);
 for(const v of [phone,pw,'?utm_source','http','/api','"answer"','"uid"'])assert(!sent.includes(v));
 const kinds=telemetry.filter(x=>['start','right','wrong'].includes(x.k)).map(x=>x.s+'/'+x.m+' '+x.k);
 console.log([...new Set(kinds)]);
 for(const s of ['math','english','science','code'])assert(telemetry.some(x=>x.s===s&&x.k==='start'),s);
 for(const s of ['math','science','code','english'])assert(telemetry.some(x=>x.s===s&&['right','wrong'].includes(x.k)&&x.topic>0),'missing topic '+s);
 check('Automatic aggregate metrics, legacy choice, four games, real registration, login, deletion and separation');
 await p.close();
}
async function login(p){
 await p.goto('/admin/');
 await p.waitForFunction(()=>!document.querySelector('#login button').disabled);
 await shot(p,'login-'+p.viewportSize().width);
 await p.fill('#secret',secret);await p.locator('#login button').click();
 await p.waitForSelector('.live');
}
async function report(p){
 const v=await post(p,{op:'report'});assert.equal(v.status,200);return v.data;
}
async function dashboard(width,height){
 const p=await page(width,height);await login(p);
 const name='dashboard-'+width;
 assert(await p.evaluate(()=>Array.from(document.querySelectorAll('nav button')).every(b=>b.scrollWidth<=b.clientWidth+1)));
 await shot(p,name);
 const tab=async t=>{await p.locator('[data-tab='+t+']').click();await wait(120);await shot(p,t+'-'+width)};
 for(const k of ['traffic','retention','games','behavior','devices','guide','overview'])await tab(k);
 const updated=async sel=>{
  await Promise.all([p.waitForResponse(r=>r.url().endsWith('/api/admin')&&r.status()===200),p.locator(sel).click()]);
  await p.waitForFunction(()=>!document.querySelector('#refresh').disabled);
 };
 await updated('[data-span="1"]');
 await p.locator('[data-series=time]').click();await p.locator('.chart svg').press('ArrowLeft');
 await updated('[data-span="30"]');
 await p.locator('#dates').click();await p.locator('#start').fill((await report(p)).today);
 await updated('#custom button.primary');
 await tab('games');
 await p.locator('select[data-filter=s]').selectOption('code');
 await p.locator('[data-filter=d]').selectOption('4');
 assert((await p.locator('#t-games').innerText()).includes('双瓶实验室'));
 await p.locator('[data-sort=games][data-i="1"]').click();
 await p.fill('#query','未命中');await wait(420);assert.equal(await p.locator('#t-skills').count(),0);
 await p.locator('#reset').click();
 const [download]=await Promise.all([p.waitForEvent('download'),p.locator('#export').click()]);
 const csv=fs.readFileSync(await download.path(),'utf8');
 assert(download.suggestedFilename().startsWith('研象科学园-')&&csv.includes('研象科学园'));
 assert(csv.includes('知识点明细')&&csv.includes('双瓶实验室')&&!csv.includes(secret)&&!csv.includes('token'));
 await p.locator('#logout').click();await p.waitForSelector('#gate');await wait(300);
 assert.equal((await post(p,{op:'report'})).status,401);
 await p.close();check(width+'px: all views, sort, filters, dates, export, logout');
}
async function main(){
 server=fork(path.join(root,'local.cjs'),[],{cwd:root,windowsHide:true,env:{...process.env,ISLAND_QA_DATA:data}});
 for(let i=0;i<50;i++){
   if(server.exitCode!=null)throw Error('Local service did not start');
   try{if((await fetch(baseURL+'api/session')).ok)break}catch{}
   await wait(180);
 }
 browser=await require('./browser.cjs')(chromium);
 const a=await page(1366,880);
 await login(a);await shot(a,'empty');
 assert.equal((await report(a)).totals.uv,0);
 await play();
 const v=await report(a);console.log('Totals:',JSON.stringify(v.totals));
 assert.equal(v.live.accounts,0);
 for(const k of ['signups','converted','logins','deletions'])assert.equal(v.totals[k],1,k);
 assert.equal(v.totals.uv,1,'One browser keeps a single daily visitor marker across all four subjects');
 assert(v.totals.time>0&&v.totals.start>=5);
 assert.equal(v.groups.games['english/spell'].right,5);
 assert.equal(v.groups.games['english/spell'].helped,1);
 assert.equal(v.groups.games['english/spell'].solo,4);
 assert.equal(v.groups.games['english/spell'].finish,1);
 assert(v.groups.roles.member?.players===1);
 assert(!Object.keys(v.groups.topics).some(k=>k.includes('综合练习')));
 await a.close();
 if(fs.existsSync(path.join(__dirname,'stats-fixture.py'))){
   const fixture=spawnSync('python',['-B',path.join(__dirname,'stats-fixture.py'),data],{encoding:'utf8',windowsHide:true});
   if(fixture.status!==0)throw Error(fixture.stderr);
   console.log(fixture.stdout);
 }
 for(const [w,h] of [[1366,880],[375,667],[320,568],[768,1024]])await dashboard(w,h);
 assert.deepEqual(errors,[]);
 fs.writeFileSync(path.join(out,'checks.json'),JSON.stringify({checks,errors},null,2));
}
main().catch(async err=>{
 for(const p of active.filter(p=>!p.isClosed()))await p.screenshot({path:path.join(out,'failed.png')}).catch(()=>{});
 console.error(err.message,err.stack?.split('\n').filter(x=>x.includes('stats-browser')).slice(-3),errors.slice(0,5));process.exitCode=1;
}).finally(async()=>{await browser?.close();if(server?.connected)server.disconnect()});
