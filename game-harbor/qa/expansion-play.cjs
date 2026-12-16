'use strict';
// End-to-end registration with guest progress from each expansion, in an
// isolated browser. Clean up only the temporary profile we created ourselves.
const {chromium}=require('../../science-harbor/qa/playwright.cjs');
const assert=require('node:assert/strict'),{randomInt}=require('node:crypto'),fs=require('node:fs');
const baseURL=process.argv[2]||'http://127.0.0.1:41738/',live=baseURL.startsWith('https');
const action=(k,v)=>'[data-act="'+k+'"]'+(v==null?'':'[data-v="'+v+'"]');
const out=__dirname+'/expansion-'+(live?'site':'local');
fs.mkdirSync(out,{recursive:true});
const errors=[], checks=[];
function check(v){checks.push(v);console.log(v)}
const math=['clock','shop','craft','compass','pearl'];
async function run(b,cookie){
 const p=await b.newPage({baseURL,viewport:{width:375,height:667},isMobile:true,hasTouch:true,locale:'zh-CN',reducedMotion:'reduce'});
 const phone='1540'+String(randomInt(1e7)).padStart(7,'0'),password=String(randomInt(100000,1000000));
 if(cookie)await p.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('No storage')}})});
 let id;
 const path=()=>new URL(p.url()).pathname;
 p.on('pageerror',e=>{errors.push([path(),e.message]);console.error(path(),e.message)});
 p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),new URL(r.url()).pathname])});
 p.setDefaultTimeout(16000);p.setDefaultNavigationTimeout(60000);
 const snap=async name=>{
  await p.waitForFunction(()=>[...document.images].every(el=>!el.getClientRects().length||el.naturalWidth>0));
  await p.screenshot({path:out+'/'+name+'.png'});assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 };
 const visit=async subject=>{
   await p.goto('/'+(subject?subject+'/':''));
   await p.waitForSelector(subject?'header [data-hub-switch]':'#account-toggle');
   await p.evaluate(()=>HarborAccount.ready);
 };
 const tap=async sel=>p.locator(sel).first().tap();
 const hit=(k,v)=>tap(action(k,v));
 const user=async()=>await(await p.context().request.get('/api/session')).json();
 const code=async()=>{
   await visit('code');await hit('zone',8);await hit('tier',4);await hit('start','merge');await p.waitForSelector('.cb-board');
 };
 try{
  await visit('math');await hit('grade',6);await hit('tier',2);await p.waitForSelector('.island-card[data-mode=clock]');await snap('math');
  assert.equal(await p.locator('.island-card').count(),10);
  for(const k of math){
    await tap('.island-card[data-mode='+k+']');await tap('[data-b=hint]');
    await p.waitForFunction(k=>BaySave.read(k)?.hint,k);
    if(k==='clock')await snap('clock');
    await tap('.bay-mast .back-bay');await p.waitForSelector('.island-card');
  }
  check('All five new math games open and keep their hint states');
  await visit('science');await hit('island',0);await hit('journeys');
  assert.equal(await p.locator(action('sail')).count(),15);
  await p.locator(action('sail',14)).scrollIntoViewIfNeeded();await snap('journeys');await hit('sail',14);
  await p.waitForSelector('#task');await snap('science');assert.equal(await p.evaluate(()=>Logbook.read('voyage')?.id),14);
  check('Science opens voyage 15');
  await visit('english');await hit('grade',6);await hit('level',2);
  await hit('start','spell');await p.waitForSelector('.pearl');await snap('spell');
  if(cookie)await p.evaluate(()=>Logbook.save('s62tide',{seen:Array.from({length:480},(_,i)=>i%7),weak:[0,479],counts:[4,5,0],last:[479],trips:3,best:4}));
  await code();await snap('merge');await hit('step',1);await hit('pause');
  await tap('dialog[open] [data-hub-switch]');await p.waitForSelector('#account-toggle');
  await p.evaluate(()=>HarborAccount.ready);
  const got=await p.evaluate(async()=>Object.keys(await collectHarborGuest()));
  const required=[...math.map(k=>'bay_run_'+k+'_v1'),'scibay1_voyage','cb1_merge','engbay1_rspell'];
  if(cookie)required.push('engbay1_s62tide');
  for(const k of required)assert(got.includes(k),'guest key '+k);
  await p.evaluate(([phone,password])=>HarborAccount.register(phone,password,true),[phone,password]);
  id=(await user()).user?.id;assert(id);
  for(const subject of ['math','english','science','code']){
    await visit(subject);
    const stored=await p.evaluate(keys=>keys.filter(k=>!!HarborAccount.read(k)),required);
    if(subject==='english'&&cookie){
      const stats=await p.evaluate(()=>Logbook.stats('tide',6,2));
      assert.equal(stats.seen.length,480);assert.equal(stats.seen[479],479%7);
      assert.deepEqual(stats.weak,[0,479]);check('Expanded English cookie index 479 survived registration');
    }
    assert.deepEqual(stored,required.filter(k=>k.startsWith({math:'bay_',science:'scibay1_',english:'engbay1_',code:'cb1_'}[subject])));
  }
  check('All four subjects imported into isolated account '+(cookie?'via cookies':'with localStorage'));
  await hit('zone',8);await hit('tier',4);await hit('start','merge');await p.waitForSelector('.cb-board');
  assert.equal(await p.evaluate(()=>CodeLedger.get('merge').run.keys.length),1);
  await hit('hint');await hit('dismiss');await hit('pause');await tap('dialog[open] [data-hub-switch]');
  await p.waitForSelector('#usage-toggle');await tap('#usage-toggle');await p.waitForSelector('#usage-panel .us-source');
  await snap('report');const rows=await p.evaluate(async()=>(await PlayTime.report()).rows);
  assert(rows.some(r=>r.kind==='hint'&&r.d===4&&r.subject==='code'&&r.mode==='merge'));
  check('Expanded mode restored and logged with competition level');
 }catch(e){await snap('problem').catch(()=>{});throw e}
 finally{
  try{
   if(id){
     const u=await user();assert.equal(id,u.user.id);
     const response=await p.context().request.post('/api/remove',{headers:{Origin:new URL(baseURL).origin,'X-Harbor':'1'},data:{password,confirmed:true,view:u.view}});
     assert(response.ok());assert.equal((await user()).user,null);check('Temporary profile removed');
   }
  }finally{await p.close()}
 }
}
(async()=>{
 const b=await require('./browser.cjs')(chromium,live?[new URL(baseURL).hostname]:[]);
 try{
   await run(b,false);
   if(!live)await run(b,true);
   assert.deepEqual(errors,[]);
 }finally{await b.close();fs.writeFileSync(out+'/checks.json',JSON.stringify({errors,checks},null,2))}
})().catch(e=>{console.error(e.message,errors.slice(0,3));process.exitCode=1});
