'use strict';
// Open a new browser profile for each viewport. Only touch the visible controls.
// --mock exercises the same three builds via an intercepted local-only fixture.
const {chromium}=require('../../science-harbor/qa/playwright.cjs');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const mock=process.argv.includes('--mock');
const base=new URL((!mock&&process.argv[2])||'http://127.0.0.1:41738/');
const tag=mock?'mock':base.hostname==='127.0.0.1'?'local':base.hostname.replace(/[^a-z0-9.-]/gi,'_');
const dir=path.join(__dirname,'hub-screens',tag);
fs.mkdirSync(dir,{recursive:true});
const report={base:base.href,mock,passes:[],errors:[],taps:0,screenshots:[],ok:false};
const games={math:'marble-island',english:'english-harbor',science:'science-harbor'};
const switcher='a[data-hub-switch][href="../"]';
const act=(key,value)=>'[data-act="'+key+'"]'+(value===undefined?'':'[data-v="'+value+'"]');
const entry=game=>'a[href="'+game+'/"], a[href="/'+game+'/"]';
async function fixture(page){
  await page.route('**/*',route=>{
    const url=new URL(route.request().url());
    if(url.origin!==base.origin)return route.abort();
    if(url.pathname==='/')return route.fulfill({contentType:'text/html',body:'<meta name="viewport" content="width=device-width, initial-scale=1"><style>a{display:block;padding:20px}</style>'+Object.keys(games).map(s=>'<a href="'+s+'/">'+s+'</a>').join('')});
    const [,game,...rest]=url.pathname.split('/');
    if(game==='shared')return route.fulfill({path:path.join(__dirname,'../shared',...rest)});
    if(!games[game])return route.abort();
    const source=path.join(__dirname,'../..',games[game],'dist',rest.join('/')||'index.html');
    if(!rest.join('/'))return route.fulfill({contentType:'text/html',body:fs.readFileSync(source,'utf8').replace('</body>','<link rel="stylesheet" href="../shared/switcher.css"><script src="../shared/switcher.js"></script></body>')});
    return route.fulfill({path:source});
  });
}
async function run(browser,width,height,cookieOnly){
  const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:1,locale:'zh-CN',reducedMotion:'reduce'});
  if(mock)await fixture(page);
  const item={width,height,cookieOnly,resumed:[],audio:[],verifiedCookies:[]};
  let step='open';
  page.setDefaultNavigationTimeout(60000);
  page.setDefaultTimeout(18000);
  page.on('pageerror',e=>report.errors.push([width,step,e.message]));
  page.on('response',r=>{
    if(r.status()>=400)report.errors.push([width,r.status(),r.url()]);
    if(/\/english\/audio\/words-.*\.mp3/.test(r.url())&&r.ok())item.audio.push({file:new URL(r.url()).pathname,mime:r.headers()['content-type']});
  });
  page.on('requestfailed',r=>{
    if(!['net::ERR_ABORTED','net::ERR_FAILED; maybe frame was detached?'].includes(r.failure()?.errorText))report.errors.push([width,step,r.url(),r.failure()?.errorText]);
  });
  await page.addInitScript(cookieOnly=>{
    if(cookieOnly)Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Blocked','SecurityError')}});
    if(self!==top)return;
    // Notice even the shortest utterance on slow hosts without changing audio playback.
    new MutationObserver(()=>{
      if(document.querySelector('#game.speaking'))window.verifiedSpeech=true;
    }).observe(document,{subtree:true,attributes:true,attributeFilter:['class']});
  },cookieOnly);
  const dom=sel=>page.locator(sel).first();
  async function target(sel){
    await dom(sel).waitFor({state:'visible'});
    const check=await dom(sel).evaluate(el=>{
      const b=el.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2;
      return {inBounds:b.x>=-1&&b.y>=-1&&b.right<=innerWidth+1&&b.bottom<=innerHeight+1,hit:el.contains(document.elementFromPoint(x,y)),box:b.toJSON()};
    });
    assert(check.inBounds&&check.hit,step+' unreachable '+sel+' '+JSON.stringify(check));
  }
  async function tap(sel){await target(sel);await dom(sel).tap();report.taps++}
  async function snap(name){
    const screen=width+'-'+name+'.png';
    await page.evaluate(()=>Promise.all([...document.images].filter(x=>x.getClientRects().length).map(img=>img.decode())));
    const extra=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    assert(extra<2,'horizontal overflow '+screen+' '+extra);
    if(!mock){
      await page.screenshot({path:path.join(dir,screen)});
      report.screenshots.push(screen);
    }
  }
  async function hub(){
    await page.waitForURL(url=>url.origin===base.origin&&url.pathname===base.pathname);
    for(const game of Object.keys(games))await target(entry(game));
  }
  async function enter(game,first=true){
    step=(first?'open ':'resume ')+game;
    await tap(entry(game));await page.waitForURL(url=>url.pathname===base.pathname+game+'/');
    await target('header '+switcher);
    if(first)await snap(game+'-home');
  }
  async function exit(game,first=true){
    step='return from '+game;
    if(game==='math'){
      await tap('.bay-mast .back-bay');await dom('.island-card').waitFor();await tap('header '+switcher);
    }else{
      await tap(act('pause'));await target('dialog[open] '+switcher);
      if(first)await snap(game+'-pause');
      await tap('dialog[open] '+switcher);
    }
    await hub();
  }
  const state=game=>page.evaluate(g=>{
    if(g==='math'){const {seed,g:grade,d,board,cards}=BaySave.read('dock');return {seed,grade,d,board,cards}}
    if(g==='english'){const {qs,used,g:grade,d,step}=Logbook.read('rspell');return {qs,used,grade,d,step}}
    const {qs,b,g:grade,d,i}=Logbook.read('rsonar');return {qs,b,grade,d,i};
  },game);
  try{
    await page.goto(base.href);await hub();await snap('subjects');
    const before={};
    await enter('math');await tap(act('grade',3));await tap(act('tier',2));
    await target('header '+switcher);await snap('math-menu');
    await tap('.island-card[data-mode="dock"]');await dom('.load-range').waitFor();
    const red=Number(await dom('.cargo-boat.red em').textContent()),blue=Number(await dom('.cargo-boat.blue em').textContent());
    await tap('.cargo-boat.'+(blue?'red':'blue'));
    before.math=await state('math');
    assert.deepEqual([before.math.grade,before.math.d,before.math.board],[3,2,red+(blue?1:-1)]);
    await snap('math-action');await exit('math');
    await enter('english');await tap(act('grade',2));await tap(act('level',1));
    await page.waitForURL(/#bay\/2\/1$/);await target('header '+switcher);await snap('english-menu');
    await tap(act('start','spell'));await dom('.pearl').waitFor();
    await page.waitForFunction(()=>window.verifiedSpeech===true,null,{timeout:45000});
    assert(item.audio.some(a=>a.mime?.includes('audio/mpeg')),'No playable English MP3');
    const key=await page.evaluate(()=>{const r=Logbook.read('rspell');return Harbor.options(r).findIndex((_,i)=>Harbor.correct(r,i))});
    assert(key>=0);await tap(act('pick',key));before.english=await state('english');
    assert.deepEqual([before.english.grade,before.english.d,before.english.used],[2,1,[key]]);
    await snap('english-action');await exit('english');
    await enter('science');await tap(act('years'));await tap(act('grade',4));await tap(act('zone',3));await tap(act('level',0));
    await target('header '+switcher);await snap('science-menu');
    await tap(act('open','sonar'));await tap(act('change','p0'));before.science=await state('science');
    assert.deepEqual([before.science.grade,before.science.d,before.science.b[0]],[4,0,1]);
    await snap('science-action');await exit('science');
    // All visits run in a single isolated browser profile, including the return trips.
    await page.reload();await hub();await snap('after-subjects');
    for(const g of Object.keys(games)){
      await enter(g,false);
      if(g==='math'){await tap(act('bay-resume'));await dom('.load-range').waitFor()}
      if(g==='english'){await tap(act('continue'));await tap(act('start','spell'));await dom('.pearl:not(.used)').waitFor()}
      if(g==='science'){await tap(act('last'));await dom('.sn-map').waitFor()}
      assert.deepEqual(await state(g),before[g],g+' lost progress after switching');
      item.resumed.push(g);await exit(g,false);
    }
    const cookies=await page.context().cookies();
    for(const [game,name] of Object.entries({math:'bay_run_dock_v1',english:'engbay1_rspell',science:'scibay1_rsonar'})){
      const cookie=cookies.find(c=>c.name===name);
      assert(cookie&&cookie.path.startsWith(base.pathname+game+'/save-'),game+' cookie escaped its own storage path');
      item.verifiedCookies.push(cookie.path);
    }
    report.passes.push(item);console.log(width,item.resumed,item.audio.length,'English responses');
  }catch(e){
    report.failure={width,step,url:page.url(),reason:String(e)};
    await page.screenshot({path:path.join(dir,width+'-error.png')}).catch(()=>{});
    throw e;
  }finally{await page.close()}
}
(async()=>{
  const browser=await require('./browser.cjs')(chromium,base.protocol==='https:'?[base.hostname]:[]);
  try{
    await run(browser,390,844,false);await run(browser,320,480,true);
    assert.deepEqual(report.errors,[]);report.ok=true;
  }finally{
    fs.writeFileSync(path.join(__dirname,'hub-'+tag+'.json'),JSON.stringify(report,null,2)+'\n');
    await browser.close();
  }
  console.log('Hub integration passed',report.taps,'taps');
})().catch(e=>{console.error(report.failure||'',e);process.exitCode=1});
