'use strict';
// All responses come from project files. Never visit a live player profile.
const {chromium}=require('../../science-harbor/qa/playwright.cjs');
const path=require('node:path'),assert=require('node:assert/strict');
const old='https://old.example.test',current='https://game.example.test';
const bake=require('../migration/bridge.cjs')(old,current);
const data=path.resolve(__dirname,'../../marble-island/dist');
const bridge=path.resolve(__dirname,'../migration');
const script=['fish-math','fish-save','bay-core','bay-buoy','bay-reef','bay-dock','bay-radio','bay-extra','bay-save'];
const fixture='<!doctype html><meta charset="utf-8">'+
  script.map(name=>'<script src="'+name+'.js"></script>').join('')+
  Array.from({length:14},(_,i)=>'<iframe hidden data-save-shelf="'+i+'" src="save-'+(i>=8?'book-'+(i-7):i===7?'extra':i?'grade-'+i:'shelf')+'.html"></iframe>').join('');

async function run(browser,storage){
  const p=await browser.newPage({serviceWorkers:'block',viewport:{width:375,height:667}});
  const failures=[];
  p.on('pageerror',e=>failures.push(String(e)));
  let imports=0;
  await p.route('**/*',route=>{
    const req=route.request(),url=new URL(req.url());
    assert(!url.search && req.method()==='GET');
    const fromOld=url.origin===old;
    if(!fromOld && url.origin!==current)return route.abort();
    const file=url.pathname.replace(/^\/(?:math\/)?/,'');
    const allowed=fromOld?"'self' "+current:"'self'";
    const headers={'Content-Security-Policy':"default-src 'self'; frame-src 'self' "+(fromOld?'':old)+"; frame-ancestors "+allowed};
    if(fromOld && url.pathname==='/')return route.abort();
    if(!fromOld && url.pathname==='/')return route.fulfill({body:'<!doctype html><meta charset="utf-8"><script defer src="/records.js"></script><script defer src="/import.js"></script><h1>到站</h1>',contentType:'text/html',headers});
    if(file==='fixture.html')return route.fulfill({body:fixture,contentType:'text/html',headers});
    if(file==='legacy.html')imports++;
    if(['import.js','legacy.html','legacy.js','records.js'].includes(file))return route.fulfill({
      body:bake(file,require('node:fs').readFileSync(path.join(bridge,file),'utf8')),
      contentType:file.endsWith('.html')?'text/html':'text/javascript',headers
    });
    if(script.includes(file.slice(0,-3))||/^save-(?:grade-[1-6]|shelf|extra|book-[1-6])\.html$/.test(file))return route.fulfill({path:path.join(data,file),headers});
    return route.abort();
  });
  await p.addInitScript(storage=>{
    if(storage==='local')Object.defineProperty(Document.prototype,'cookie',{get(){return ''},set(){}});
    if(storage==='cookie')Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}});
  },storage);
  const transfer=async()=>{
    // Start at the 301's destination. Explicit reload avoids a hash-only
    // navigation if the current page was already the subject chooser.
    await p.goto(current+'/#import-math',{waitUntil:'commit'});
    if(!await p.locator('iframe').count() && p.url().includes('#import-math'))await p.reload();
    await p.waitForURL(current+'/',{timeout:11500});
    assert.equal(await p.locator('h1').textContent(),'到站');
  };
  const open=async source=>{
    await p.goto((source?old+'/':current+'/math/')+'fixture.html');
    await p.evaluate(()=>FishSave.connect());
  };
  await p.goto(current+'/');assert.equal(imports,0);
  await transfer();assert.equal(imports,1);
  await open(true);
  const names=await p.evaluate(()=>{
    const names=['fish_profile_v1','fish_round_v1','bay_last_v1','bay_cards_v1'];
    FishSave.prefs(x=>{x.g=5;x.d[4]=2;x.sound=false});
    for(let g=1;g<=6;g++)for(let d=0;d<3;d++){
      const round=FishSave.fresh(g,d,-1);
      round.hits=[[1,3000],[2,2134]];
      round.paused=true;FishSave.save(round);FishSave.sync(round);
      BaySave.fish(round);
      names.push('fish_log_'+g+'_'+d,'bay_evidence_'+g+'_'+d);
    }
    for(const m of ['buoy','dock','reef','radio']){
      const game=BaySave.start(m,6,2);
      game.hint=true;game.errors=1;game.diag='count';
      game.lastTry=JSON.stringify(game.board);
      BaySave.finish(game);BaySave.next(game);BaySave.collect(m);
      names.push('bay_run_'+m+'_v1');
    }
    FishSave.writeData('unrelated_key',{example:'unrelated'});
    FishSave.writeData('fish_log_1_0',{example:'unsupported'});
    return names;
  });
  const read=()=>p.evaluate(names=>Object.fromEntries(names.map(k=>[k,FishSave.readData(k)??null])),names);
  const oldValues=await read();
  // Emulate the original seven cookie paths before the subject hub existed.
  await p.evaluate(values=>{
    for(const [key,value] of Object.entries(values)){
      if(!key.startsWith('bay_evidence_')||!value)continue;
      const g=Number(key.split('_')[2]), doc=document.querySelector('[data-save-shelf="'+g+'"]').contentDocument;
      doc.cookie=key+'='+btoa(JSON.stringify(value))+'; Path='+doc.location.pathname+'; SameSite=Lax; Secure';
    }
  }, oldValues);
  assert.equal(names.length,44);
  for(const k of names)assert(oldValues[k],k);
  await open(false);
  await p.evaluate(()=>FishSave.writeData('bay_last_v1',{m:'fish',g:3,d:1}));
  const expected={...oldValues,bay_last_v1:(await read()).bay_last_v1,fish_log_1_0:null};
  await transfer();assert.equal(imports,2);
  await open(false);assert.deepEqual(await read(),expected);
  const checked=await p.evaluate(()=>({
    active:FishSave.active()?.hits.length,profile:FishSave.profile().g,
    unknown:!!FishSave.readData('unrelated_key'),
    other:['buoy','dock','reef','radio'].map(m=>BaySave.read(m)?.i)
  }));
  assert.deepEqual(checked,{active:2,profile:5,unknown:false,other:[1,1,1,1]});
  await p.evaluate(()=>FishSave.prefs(x=>{x.g=4}));
  const changed=await read();
  await transfer();await open(false);
  assert.deepEqual(await read(),changed);
  await open(true);assert.deepEqual(await read(),oldValues);
  await p.close();
  assert.deepEqual(failures,[]);
  console.log(storage,'ok',names.length,'keys tested');
}
(async()=>{
  const browser=await chromium.launch({channel:'msedge',headless:true});
  try { for(const mode of ['both','cookie','local'])await run(browser,mode); }
  finally { await browser.close() }
})().catch(err=>{console.error(err);process.exitCode=1});
