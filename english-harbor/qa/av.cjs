'use strict';
// Real clocks for Web Audio. Tap the game in an isolated mobile context, listen
// to each of the three outputs, and check visible feedback without mutating scores.
const { chromium } = require('./playwright.cjs');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const base = process.env.ENGLISH_URL || 'http://127.0.0.1:41736/';
const report = { url:base, peaks: {}, audioFiles: [], checks: [], screens: [], errors: [] };
const listen = process.argv.includes('--listen');

function meters(record) {
  if (window !== window.top || !window.AudioNode) return;
  const connect = AudioNode.prototype.connect;
  const originalStart = AudioBufferSourceNode.prototype.start;
  const meters = [];
  const starts = [];
  let ctx, out, recorder;
  const master = { peak:0 };
  const chunks = [];
  window.probe = {
    meters,
    starts,
    master,
    state: () => ctx?.state || 'new',
    clear: () => [...meters, master].forEach(m => { m.peak = 0; }),
    record() {
      recorder = new MediaRecorder(out.stream);
      recorder.ondataavailable = e => chunks.push(e.data);
      recorder.start();
    },
    export() {
      return new Promise(resolve => {
        recorder.onstop = async () => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result.split(',')[1]);
          reader.readAsDataURL(new Blob(chunks));
        };
        recorder.stop();
      });
    }
  };
  AudioBufferSourceNode.prototype.start = function(when, offset, duration) {
    starts.push({ loop:this.loop, offset, duration });
    return originalStart.apply(this, arguments);
  };
  AudioNode.prototype.connect = function(target, ...args) {
    const output = target === this.context.destination;
    if (output || target instanceof DynamicsCompressorNode) {
      ctx = this.context;
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      connect.call(this, analyser);
      if (output && record) {
        out ||= ctx.createMediaStreamDestination();
        connect.call(this, out);
      }
      const m = output ? master : { peak:0 };
      if (!output) meters.push(m);
      const wave = new Float32Array(analyser.fftSize);
      setInterval(() => {
        if (ctx.state !== 'running') return;
        analyser.getFloatTimeDomainData(wave);
        for (const x of wave) m.peak = Math.max(m.peak, Math.abs(x));
      }, 22);
    }
    return connect.call(this, target, ...args);
  };
}

async function check(browser) {
  const ctx = await browser.newContext({ viewport:{width:390, height:844}, isMobile:true, hasTouch:true, locale:'zh-CN' });
  await ctx.addInitScript(meters, listen);
  const p = await ctx.newPage();
  p.setDefaultTimeout(8500);
  p.setDefaultNavigationTimeout(20000);
  p.on('pageerror', e => report.errors.push(String(e)));
  p.on('request', r => {
    if (/^https?:/.test(r.url()) && new URL(r.url()).origin !== new URL(base).origin) report.errors.push(r.url());
  });
  p.on('response', r => {
    const file = new URL(r.url()).pathname.split('/').at(-1);
    if (!file.endsWith('.mp3') || r.status() === 304) return;
    if (!r.ok() || !r.headers()['content-type']?.includes('audio/mpeg')) report.errors.push(r.status() + ' ' + file);
    else if (!report.audioFiles.includes(file)) report.audioFiles.push(file);
  });
  const act = n => p.locator('[data-act="' + n + '"]');


  const tap=async (type,n)=>p.locator('[data-act="'+type+'"]'+(n===undefined?'':'[data-v="'+n+'"]')).tap();
  const wait=ms=>p.waitForTimeout(ms);
  async function verify(label,on,ms){
    await p.evaluate(()=>probe.clear());
    await wait(ms);
    const data=await p.evaluate(()=>[...probe.meters.map(m=>m.peak),probe.master.peak]);
    report.peaks[label]=data.map(x=>+x.toFixed(4));
    assert.equal(data.length,4);
    for(let i=0;i<3;i++)if(on[i]!==null)assert(on[i]?data[i]>.008:data[i]<.0001,label+' '+data);
    assert(data[3]<1.001,label+' clipping');
  }
  const cue=async (m,how)=>{
    await p.waitForSelector('#game.'+m);
    await p.waitForFunction(([m,how])=>{
      const r=Logbook.read('r'+m), item=Harbor.current(r);
      const name=Harbor.modes[m].bank+'-'+r.g+'-'+r.d;
      const k=how==='answer'?'>'+item.a:how==='sample'?'>'+Harbor.options(r)[0]:Harbor.utter(item);
      const [off,sec]=VOICES[name][k];
      return probe.starts.some(x=>x.offset===off&&x.duration===sec);
    },[m,how]);
    report.checks.push(m+'/'+how);
  };
  const shot = async name => {
    await p.screenshot({path:path.join(__dirname,'screens','av-'+name+'.png')});report.screens.push(name)
  }
  await p.goto(base);
  assert.equal(await p.evaluate(()=>probe.state()),'new');
  await tap('grade',5);await wait(480);
  await verify('harbor',[true,false,false],420);
  await tap('start','radio');await cue('radio','prompt');
  await verify('incoming',[true,false,true],300);
  await tap('sample',0);await cue('radio','sample');
  await tap('pause');await p.waitForFunction(()=>probe.state()==='suspended');await shot('paused');
  await tap('music');await tap('sound');await tap('resume');
  await p.waitForFunction(()=>probe.state()==='running'&&document.querySelector('.speaking'));
  await wait(110); // Let the 2048-sample analyser history and fade drain before measuring silence.
  await verify('voice-only',[false,false,true],440);
  await tap('pause');await tap('music');await tap('sound');await tap('voice');await tap('resume');
  await wait(180);await verify('without-voice',[true,false,false],430);
  assert(await p.locator('.bubble').innerText());
  await tap('pause');await tap('voice');await tap('resume');
  const correct=()=>p.evaluate(()=>{
    const r=Logbook.read('r'+location.hash.split('/').at(-1));
    return Harbor.options(r).findIndex((_,i)=>Harbor.correct(r,i)&&!r.used.includes(i));
  });
  await tap('pick',await correct());await cue('radio','answer');
  await verify('response',[true,null,true],550);
  await tap('bay');await tap('start','tide');await p.waitForSelector('#boat');
  const cdp=await ctx.newCDPSession(p);
  async function drag(side,cancel=false){
    const a=await p.locator('#boat').boundingBox();
    const b=await p.locator('.gate').nth(side).boundingBox();
    const pt=(type,u)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'||type==='touchCancel'?[]:[
      {id:3,x:(a.x+a.width/2)*(1-u)+(b.x+b.width/2)*u,y:(a.y+a.height/2)*(1-u)+(b.y+b.height/2)*u}
    ]});
    await pt('touchStart',0);for(let i=1;i<=6;i++)await pt('touchMove',i/6);
    await pt(cancel?'touchCancel':'touchEnd',1);
  }
  const side=await correct();
  await drag(side,true);await wait(100);
  assert.deepEqual(await p.evaluate(()=>{const r=Logbook.read('rtide');return [r.wrong,r.done]}),[[],false]);
  await drag(1-side);await p.waitForSelector('.verdict.retry');await verify('retry',[true,true,false],305);
  await p.waitForSelector('.verdict',{state:'hidden'});await drag(side);
  await p.waitForSelector('.verdict.success');await cue('tide','answer-read');
  report.checks.push('touch cancel / wrong / right');
  await tap('bay');await wait(340);
  if(!await p.locator('.menu').count()){
    await shot('back-after-drag');
    console.log('after drag',p.url(),await p.locator('body').innerText());
  }
  await tap('start','spell');await cue('spell','word');
  await tap('pick',await correct());await tap('bay');await tap('start','line');
  await p.waitForSelector('.manifest');await tap('listen');await cue('line','hint');
  assert.equal(await p.evaluate(()=>Logbook.read('rline').help),1);
  await tap('bay');await tap('start','fish');await cue('fish','word');
  await p.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'))});
  await p.waitForFunction(()=>probe.state()==='suspended'&&document.querySelector('dialog[open]'));
  await p.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))});
  await tap('resume');await p.waitForFunction(()=>probe.state()==='running');
  report.checks.push('background pauses, resume unlocks');
  await tap('bay');await tap('start','pair');await p.locator('.shell').first().tap();await cue('pair','word');
  await shot('pair');
  await tap('bay');await tap('level',2);
  await p.route('**/calls-5-2*.mp3',r=>r.abort());
  await tap('start','radio');await p.waitForFunction(()=>document.querySelector('.bubble')?.innerText.length>4);
  report.checks.push('network interruption shows text');
  await p.unroute('**/calls-5-2*.mp3');await tap('listen');await cue('radio','recovery');
  assert.equal(report.errors.length,0,JSON.stringify(report.errors));
  assert(report.audioFiles.length>=9);
  await ctx.close();
}
(async()=>{
  const b=await chromium.launch({channel:'msedge',headless:true});
  try{await check(b)}finally{await b.close();fs.writeFileSync(path.join(__dirname,'av-results.json'),JSON.stringify(report,null,2))}
  console.log(report);
})().catch(err=>{console.error(err);process.exitCode=1});

