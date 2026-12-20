'use strict';
// Exercise public entry points without a crawler, personal account or external share.
// Run after a build. Run with --all to actually start every game on a touch screen.
const {chromium}=require('../../science-harbor/qa/playwright.cjs');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {fork}=require('node:child_process');
const {subjects,games,pages}=require('../discover/catalog.cjs');
const all=process.argv.includes('--all');
const live=process.argv.includes('--live');
const port=Number(process.env.ISLAND_PORT||41739);
const baseURL=live?new URL(process.env.ISLAND_ORIGIN).origin:'http://127.0.0.1:'+port;
const preferred=process.env.ISLAND_PUBLIC_ORIGIN||baseURL;
const out=path.join(__dirname,live?'discover-live':'discover-local');
fs.mkdirSync(out,{recursive:true});
const errors=[];
let service,browser;
const wait=t=>new Promise(resolve=>setTimeout(resolve,t));
async function mobile(width=390,height=844,method='native') {
  const page=await browser.newPage({baseURL,viewport:{width,height},isMobile:true,hasTouch:true,locale:'zh-CN',reducedMotion:'reduce'});
  page.setDefaultTimeout(live?24000:9000);page.setDefaultNavigationTimeout(live?60000:24000);
  page.on('pageerror',e=>{errors.push([new URL(page.url()).pathname,e.message]);console.error(e.message)});
  page.on('response',r=>{if(r.status()>=400)errors.push([new URL(r.url()).pathname,r.status()])});
  page.on('request',r=>{if(r.url().startsWith('https:')&&new URL(r.url()).origin!==baseURL)errors.push('Unexpected host '+new URL(r.url()).hostname)});
  // Simulate OS APIs at the boundary only. Never open a share sheet or touch
  // a real clipboard, even during the two-host HTTPS acceptance test.
  await page.addInitScript(method=>{
    const api={
      clipboard:{writeText:async url=>{if(method==='blocked')throw new DOMException('Denied','NotAllowedError');window.copied=url}},
      canShare:()=>true,
      share:method==='blocked'?undefined:async data=>{
        window.payload=data;
        if(method==='cancel')throw new DOMException('Cancel','AbortError');
        if(method==='denied')throw new DOMException('Denied','NotAllowedError');
      }
    };
    for(const [key,value] of Object.entries(api))Object.defineProperty(navigator,key,{value,configurable:true});
  },method);
  return page;
}
async function snap(p,name){
  await p.evaluate(async()=>Promise.all([...document.images].filter(im=>im.offsetHeight&&im.getBoundingClientRect().top<innerHeight).map(im=>im.decode())));
  await p.screenshot({path:path.join(out,name+'.png')});
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow '+name);
}
const expected=(route,tag='share')=>new URL(route+'?utm_source='+tag,preferred).href;
async function invitation(p,route,shot,selector='[data-share]',method='native') {
  await p.locator(selector).first().tap();
  await p.waitForSelector('#send-card[open]');
  const field=p.locator('#send-card input'), notice=p.locator('#send-card .notice');
  assert.equal(await field.inputValue(),expected(route));
  await p.waitForFunction(()=>document.querySelector('#island-share')?.shadowRoot.querySelector('#poster:not([hidden]),.paper[hidden]'));
  const link=p.locator('#send-card .save');
  assert(await link.isVisible(),route+' '+await notice.innerText());
  assert(await p.locator('#send-card').evaluate(e=>e.clientWidth+1>=e.scrollWidth && e.getBoundingClientRect().bottom<=innerHeight+1));
  if(shot) {
    await snap(p,shot);
    const data=await link.getAttribute('href');
    assert(/^data:image\/jpeg;base64,/.test(data));
    fs.writeFileSync(path.join(out,shot+'.jpg'),Buffer.from(data.split(',')[1],'base64'));
  }
  if(method==='blocked')assert(!(await p.locator('#send-card .native').isVisible()));
  else {
    await p.locator('#send-card .native').tap();
    await p.waitForFunction(()=>window.payload);
    const payload=await p.evaluate(()=>window.payload);
    assert.equal(payload.url,expected(route));assert.deepEqual(Object.keys(payload).sort(),['title','url']);
    if(method==='cancel')assert.equal(await p.evaluate(()=>window.copied),undefined);
    if(method==='denied')assert(!(await p.locator('#send-card .native').isVisible()));
  }
  await p.locator('#send-card .copy').tap();
  if(method==='blocked'){
    assert(await field.isVisible());
    assert(await field.evaluate(i=>i.selectionEnd-i.selectionStart===i.value.length));
  }else assert.equal(await p.evaluate(()=>window.copied),expected(route));
  await p.locator('#send-card .close').tap();
  await p.waitForSelector('#island-share',{state:'detached'});
}
async function tour(){
  for(const [w,h,method] of [[390,844,'native'],[320,480,'blocked'],...live?[]:[[375,667,'cancel'],[412,915,'denied']]]){
    const p=await mobile(w,h,method);
    await p.goto('/?utm_source=school&tracking=do-not-forward#unused');
    await p.waitForSelector('#share-toggle');
    await invitation(p,'/','home-'+w,'#share-toggle',method);
    await p.locator('#find-games').tap();await p.waitForSelector('.tile');
    assert.equal(await p.locator('.tile:visible').count(),85);
    await snap(p,'list-'+w);
    await invitation(p,'/games/','library-'+w,'[data-share]',method);
    const input=p.locator('[type=search]');
    await input.fill('迷宫');
    assert(await p.locator('a[href="/code/maze.html"]').isVisible());
    await p.locator('nav a[href="#math"]').tap();
    assert(await p.locator('#empty button').isVisible());
    await p.locator('#empty button').tap();
    await p.locator('nav a[href="#science"]').tap();
    assert.equal(await p.locator('.tile:visible').count(),24);
    await input.fill('声呐');
    await snap(p,'search-'+w);
    await p.locator('a[href="/science/sonar.html"]').tap();
    await p.waitForSelector('.guesses button');
    await snap(p,'sonar-'+w);
    await p.locator('[data-right=false]').tap();
    assert.match(await p.locator('.reason').innerText(),/2 拍/);
    await p.locator('[data-right=true]').tap();
    assert.match(await p.locator('.reason').innerText(),/答对/);
    await invitation(p,'/science/sonar.html','poster-'+w,'[data-share]',method);
    await p.close();
    console.log('Directory, invitation and '+method+' sharing',w+'×'+h);
  }
}

async function launches(subject){
  let p=await mobile(360,640);
  const sample={math:'fish',english:'spell',science:'sonar',code:'maze'}[subject];
  await p.goto('/'+subject+'/');
  await p.waitForSelector('header [data-share]');
  await invitation(p,'/'+subject+'/','subject-'+subject);
  let n=0;
  for(const item of games.filter(g=>g.subject===subject&&(all||g.id===sample||subject==='math'&&g.id==='dock'))){
    try{
      // A forwarded URL must start on a genuinely new device with no record
      // left by any previous test, even an unrelated game of the same subject.
      if(all&&!live){await p.close();p=await mobile(360,640)}
      await p.goto(item.path+'?utm_source=share');
      await p.waitForSelector('.options select');
      assert.equal(await p.locator('h1').innerText(),item.name);
      assert(await p.locator('.launch').evaluate(el=>el.getBoundingClientRect().bottom<innerHeight));
      const chosen=item.id===sample||n%2===1;
      if(chosen){
        await p.selectOption('#year',subject==='science'?'0':'4');
        await p.selectOption('#level',subject==='code'?'4':'2');
      }
      if(item.id===sample)await snap(p,'start-'+subject);
      await p.locator('.launch').tap();
      await p.waitForFunction(key=>window.PlayActivity?.context().mode===key,item.id);
      const state=await p.evaluate(()=>PlayActivity.context());
      if(chosen){assert.equal(state.g,subject==='science'?0:4);assert.equal(state.d,subject==='code'?4:2)}
      assert(!p.url().includes('#join/'),'Temporary route not consumed');
      if(item.id===sample){
        await snap(p,'open-'+subject);
        await p.locator('[data-act=pause]').first().tap();
        await p.waitForSelector('[data-share=game]');
        await snap(p,'pause-'+subject);
        await invitation(p,item.path,'from-'+subject,'[data-share=game]');
        assert((await p.evaluate(()=>PlayActivity.context())).paused);
        await p.locator('[data-act=continue],[data-act=resume]').first().tap();
        await p.waitForFunction(()=>!PlayActivity.context().paused);
        // A blank selection is a resume request on this browser.
        await p.goto(item.path);await p.locator('.launch').tap();
        await p.waitForFunction(key=>window.PlayActivity?.context().mode===key,item.id);
        assert.deepEqual(await p.evaluate(()=>PlayActivity.context()),state);
      }
      n++;
    }catch(e){console.error('Entry',item.path,p.url());await snap(p,'fail-'+subject).catch(()=>{});throw e}
  }
  await p.goto('/'+subject+'/#join/constructor/5/1');
  await p.waitForSelector('header [data-hub-switch]');
  assert.equal(await p.evaluate(()=>PlayActivity.context().mode),'');
  await p.close();console.log('Opened',n,subject,'games and checked resume');
}

async function englishEntry(direct){
  const p=await mobile(320,480);
  try{
    // Verify that the actual word's decoded sample starts on the Web Audio
    // clock, independently of the UI label or a background music request.
    await p.addInitScript(()=>{
      const start=AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start=function(...args){
        const result=start.apply(this,args);
        const round=window.Logbook?.read('rfish');
        if(round&&window.Harbor&&this.buffer&&!this.loop){
          const word=Harbor.utter(Harbor.current(round));
          const [offset,duration]=VOICES['words-'+round.g+'-'+round.d][word];
          if(args[1]===offset&&args[2]===duration){
            const samples=this.buffer.getChannelData(0),rate=this.buffer.sampleRate;
            const end=Math.min(samples.length,Math.floor((offset+duration)*rate));
            let peak=0;
            for(let i=Math.floor(offset*rate);i<end;i++)peak=Math.max(peak,Math.abs(samples[i]));
            window.firstVoice={peak,duration,state:this.context.state};
          }
        }
        return result;
      };
    });
    if(direct)await p.goto('/english/#join/fish/3/1');
    else{
      await p.goto('/english/fish.html?utm_source=qr');
      await p.locator('.launch').tap();
    }
    await p.waitForSelector('#speak-label');
    const label=await p.locator('#speak-label').innerText();
    assert.notEqual(label,'重试');
    assert.match(await p.locator('#task').innerText(),/听单词/);
    if(direct){
      assert.equal(label,'点我听');
      await snap(p,'tap-listen');
    }
    if(label==='点我听'){
      if(!direct)await wait(650);
      if(await p.locator('.tap-listen').count())await p.locator('[data-act=listen]').tap();
    }
    await p.waitForFunction(()=>!!window.firstVoice);
    const voice=await p.evaluate(()=>firstVoice);
    assert(voice.duration>0&&voice.peak>.001&&voice.state==='running');
    console.log(direct?'Tap-to-listen':'First word after invitation',label,'decoded and playing');
  }finally{await p.close()}
}

async function complete(subject,key){
  const p=await mobile(320,480);
  const route='/'+subject+'/'+key+'.html';
  await p.goto(route);
  await p.selectOption('#year','2');await p.selectOption('#level','0');
  await p.locator('.launch').tap();
  await p.waitForFunction(id=>window.PlayActivity?.context().mode===id,key);
  const tap=(act,v)=>p.locator('[data-act="'+act+'"]'+(v==null?'':'[data-v="'+v+'"]')).first().tap();
  try{
    if(subject==='math'){
      const n=await p.evaluate(()=>BaySave.read('dock').cards.length);
      for(let i=0;i<n;i++){
        const delta=await p.evaluate(()=>{
          const r=BaySave.read('dock');return Bay.handlers.dock.solution(BaySave.current(r))-r.board;
        });
        for(let j=0;j<Math.abs(delta);j++)await p.locator('[data-b=cargo][data-val="'+Math.sign(delta)+'"]').tap();
        await p.locator('[data-b=submit]').tap();
        await p.waitForSelector('[data-b=next]');await wait(300);
        await p.locator('[data-b=next]').tap();
      }
    }else if(subject==='english'){
      for(let i=0;i<5;i++){
        const sequence=await p.evaluate(()=>{
          const r=structuredClone(Logbook.read('rspell')),seq=[];
          while(!r.done && seq.length<32){
            const at=Harbor.options(r).findIndex((_,i)=>!r.used.includes(i)&&Harbor.correct(r,i));
            if(at<0)throw Error('Missing letter');
            seq.push(at);Harbor.choose(r,at);
          }
          return seq;
        });
        for(const i of sequence)await tap('pick',i);
        await tap('next');
      }
    }else if(subject==='science'){
      for(let i=0;i<4;i++){
        await tap('hint');await tap('hint');await tap('test');await tap('next');
      }
    }else{
      for(let i=0;i<4;i++){
        const sequence=await p.evaluate(()=>{
          const r=CodeLedger.get('pilot').run;
          return CodeBay.verify(CodeBay.make('pilot',r.d,r.order[r.i],r.seed,r.extra)).keys;
        });
        for(const k of sequence)await tap('step',k);
        await tap('test');await p.waitForSelector('.cb-win');await tap('next');
      }
    }
    await p.waitForSelector('[data-share=game]');
    await snap(p,'finish-'+subject);
    await invitation(p,route,'done-'+subject,'[data-share=game]');
    console.log('Finished and shared',route);
  }catch(e){await snap(p,'problem-'+subject).catch(()=>{});throw e}
  finally{await p.close()}
}

(async()=>{
  if(!live){
    const data=fs.mkdtempSync(path.join(os.tmpdir(),'harbor-discover-'));
    service=fork(path.join(__dirname,'../local.cjs'),[],{windowsHide:true,env:{...process.env,ISLAND_QA_DATA:data,ISLAND_PORT:String(port)}});
    for(let t=0;t<80;t++){
      if(service.exitCode!==null)throw Error('Local service unavailable');
      try{if((await fetch(baseURL+'/api/session')).ok)break}catch{}
      await wait(125);
    }
  }
  browser=await require('./browser.cjs')(chromium,live?[new URL(baseURL).hostname]:[]);
  const listenOnly=process.argv.includes('--listen-only');
  if(!process.argv.includes('--finish-only')&&!listenOnly){
    if(!process.argv.includes('--games-only'))await tour();
    for(const subject of Object.keys(subjects))await launches(subject);
  }
  if(!live&&!listenOnly)for(const [s,key] of Object.entries({math:'dock',english:'spell',science:'garden',code:'pilot'}))await complete(s,key);
  await englishEntry(true);await englishEntry(false);
  assert.deepEqual(errors.slice(0,5),[]);
  console.log('Public entry checks passed');
})().catch(e=>{console.error(e,errors.slice(0,5));process.exitCode=1}).finally(async()=>{
  await browser?.close();
  if(service?.connected)service.disconnect();
});
