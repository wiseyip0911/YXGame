'use strict';
// Real clocks for Web Audio. Tap the game in an isolated mobile context, listen
// to each of the two outputs, and check visible feedback without mutating scores.
const { chromium } = require('./playwright.cjs');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const base = process.env.FISH_URL || 'http://127.0.0.1:41735/';
const report = { url:base, peaks: {}, masterPeaks: {}, clips: {}, audioFiles: [], checks: [], screens: [], errors: [] };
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
  const doBay = n => p.locator('[data-b="' + n + '"]').tap();
  const shot = async name => {
    const f = 'av-' + name + '.png';
    await p.screenshot({path:path.join(__dirname, 'screens', f)});
    report.screens.push(f);
  };
  const clear = async () => p.evaluate(() => probe.clear());
  const peak = async (name, music, sound) => {
    const levels = await p.evaluate(() => probe.meters.map(m => +m.peak.toFixed(4)));
    report.peaks[name] = levels;
    report.masterPeaks[name] = await p.evaluate(() => +probe.master.peak.toFixed(4));
    assert(report.masterPeaks[name] < .88,'The mixed output must preserve headroom');
    assert.equal(levels.length, 2, 'Should only have one music and one SFX bus');
    for (const [i, expected] of [music, sound].entries()) {
      if (expected === null) continue;
      assert(levels[i] < .98 && (expected ? levels[i] > .007 : levels[i] < .0002), name + ' peak ' + levels);
    }
  };
  const state = s => p.waitForFunction(s => probe.state() === s, s);
  const upcoming = () => p.evaluate(() => probe.starts.length);
  const expectClip = async (name, startingFrom) => {
    await p.waitForFunction(([name, first]) => {
      const [offset, duration] = HarborSoundData.cues[name];
      return probe.starts.slice(first).some(event => !event.loop &&
        Math.abs(event.offset - offset) < .001 && Math.abs(event.duration - duration) < .001);
    }, [name, startingFrom]);
    report.clips[name] = true;
  };
  const tapTick = async v => {
    const r = await p.locator('.axis-rail').boundingBox();
    const n = await p.evaluate(() => BaySave.current(BaySave.read('buoy')).n);
    await p.touchscreen.tap(r.x + r.width * v / n, r.y + r.height / 2);
  };
  try {
    await p.goto(base,{waitUntil:'domcontentloaded'});
    await state('new');
    await p.locator('[data-act="grade"][data-v="3"]').tap();
    await state('running');
    await p.waitForFunction(() => probe.starts.some(start => start.loop));
    if (listen) await p.evaluate(() => probe.record());
    await p.waitForTimeout(listen ? 11000 : 1200);
    await peak('port', true, false);
    await p.locator('[data-act="tier"][data-v="0"]').tap();
    await p.locator('[data-mode="buoy"]').tap();
    await p.locator('.axis-rail').waitFor();
    await clear();
    await p.waitForTimeout(listen ? 6500 : 2500);
    await peak('buoy', true, false);
    await act('music').tap();
    assert.equal(await act('music').getAttribute('aria-pressed'), 'false');
    await p.waitForTimeout(350);
    await clear();
    await p.waitForTimeout(400);
    await peak('music off', false, false);
    await doBay('submit');
    await p.locator('.station-note.unset').waitFor();
    assert.equal(await p.locator('.try-here,.station-note.retry').count(), 0);
    await p.waitForTimeout(520);
    const task = await p.evaluate(() => BaySave.current(BaySave.read('buoy')));
    const wrong = task.aim > task.n / 2 ? 0 : task.n;
    let after = await upcoming();
    await tapTick(wrong);
    await expectClip('buoy-move-1', after);
    await clear();
    after = await upcoming();
    await doBay('submit');
    await expectClip('retry', after);
    await p.locator('#stage-effect .verdict.retry').waitFor();
    await p.waitForTimeout(150);
    await peak('retry', false, true);
    await shot('retry');
    assert.equal(await p.locator('.sailing-boat.try-here').count(), 1);
    after = await upcoming();
    await tapTick(task.aim);
    await expectClip('buoy-move-2', after);
    assert.equal(await p.locator('.try-here,.otter').count(), 0);
    await clear();
    after = await upcoming();
    await doBay('submit');
    await expectClip('buoy-win', after);
    await p.locator('#stage-effect .verdict.success').waitFor();
    await p.waitForTimeout(160);
    assert.equal(await p.locator('.star-spray.reward i').count(), 20);
    await shot('success');
    await peak('success', false, true);
    if (listen) {
      const sound = await p.evaluate(() => probe.export());
      fs.writeFileSync(path.join(__dirname,'screens','av-listen.webm'), Buffer.from(sound,'base64'));
    }
    await p.waitForTimeout(900);
    assert.equal(await p.locator('.star-spray').count(), 0);
    await act('sound').tap();
    await state('suspended');
    await p.reload();
    for (const key of ['sound','music']) assert.equal(await act(key).getAttribute('aria-pressed'),'false');
    await doBay('next');
    await state('new');
    await act('music').tap();
    await state('running');
    await p.waitForFunction(() => probe.starts.some(start => start.loop));
    await doBay('submit');
    await p.waitForTimeout(750);
    await peak('effects off', true, false);
    const loops = await p.evaluate(() => probe.starts.filter(start => start.loop).length);
    report.checks.push('gesture start, independent persisted mutes, actual audio, unset / retry / success, cleanup');

    await p.evaluate(() => {
      Object.defineProperty(document,'hidden',{value:true, configurable:true});
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await state('suspended');
    await p.evaluate(() => {
      delete document.hidden;
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await state('running');
    assert.equal(await p.evaluate(() => probe.starts.filter(start => start.loop).length), loops,
      'Hiding the page should pause the same loop at its current position');
    await p.locator('.bay-mast a').tap();
    await act('sound').tap();
    await p.locator('[data-mode="fish"]').tap();
    await act('pause').tap();
    await state('suspended');
    await shot('pause');
    await p.reload();
    await act('continue').waitFor();
    await state('new');
    await act('continue').tap();
    await state('running');
    await p.waitForTimeout(350);
    const pick = async ok => {
      const i = await p.evaluate(ok => {
        const s = FishSave.active(), q = s.deck[s.hits.length];
        return q.slice(4).findIndex(v => (v === FishMath.value(q)) === ok);
      }, ok);
      const r = await p.locator('[data-pick="' + i + '"]').boundingBox();
      await p.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2);
    };
    await clear();
    after = await upcoming();
    await pick(false);
    await expectClip('fish-miss', after);
    await p.waitForTimeout(180);
    assert.equal(await p.locator('.escaped,.correct-fish').count(),2);
    await shot('miss');
    await p.waitForSelector('#pond[data-wave="1"]');
    await peak('fish miss', true, true);
    await clear();
    after = await upcoming();
    await pick(true);
    await expectClip('catch-1', after);
    await p.waitForTimeout(85);
    await shot('catch');
    await p.waitForSelector('#pond[data-wave="2"]');
    await peak('catch', null, true);
    assert.equal(await p.locator('.star-spray,.escaped,.correct-fish').count(),0);
    after = await upcoming();
    await pick(true);
    await expectClip('catch-2', after);
    await p.waitForSelector('#pond[data-wave="3"]');
    after = await upcoming();
    await pick(true);
    await expectClip('streak', after);
    await p.waitForSelector('#pond[data-wave="4"]');
    report.checks.push('hidden and restored, pause / continue, fish miss and catch, no residue on next question');

    await p.emulateMedia({reducedMotion:'reduce'});
    await p.setViewportSize({width:320,height:568});
    await p.goto(base + '#isle/3/0/buoy');
    await p.locator('.axis-rail').waitFor();
    const q = await p.evaluate(() => BaySave.current(BaySave.read('buoy')));
    await tapTick(q.aim);
    await doBay('submit');
    await p.locator('.success .otter').waitFor();
    await shot('small');
    assert.equal(await p.locator('.star-spray').count(),0);
    assert.equal(await p.locator('.station-note').evaluate(el => el.getAnimations({subtree:true}).length),0);
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await p.setViewportSize({width:568,height:320});
    await p.waitForTimeout(300); // Respect the post-submit double-tap guard.
    await doBay('next');
    await p.locator('[data-control="axis"]').waitFor();
    const landscape = await p.evaluate(() => BaySave.current(BaySave.read('buoy')));
    await tapTick(landscape.aim ? 0 : landscape.n);
    await doBay('submit');
    await p.locator('#stage-effect .verdict.retry').waitFor();
    await shot('landscape');
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    report.checks.push('320 portrait, 568 landscape, reduced motion');
    await p.emulateMedia({reducedMotion:'no-preference'});
    await p.setViewportSize({width:390,height:844});
    for (const [mode, level, highlight] of [
      ['reef', '5/1', '.silhouette:first-child'],
      ['radio', '1/0', '.bar-hit'],
      ['dock', '1/0', '.boat-pair']
    ]) {
      await p.goto(base + '#isle/' + level + '/' + mode);
      await p.locator('.station-shell[data-mode="' + mode + '"]').waitFor();
      await clear();
      await doBay('submit');
      await p.locator(highlight + '.try-here').waitFor();
      await p.locator('#stage-effect .verdict.retry').waitFor();
      await p.waitForTimeout(460);
      await shot(mode);
      await p.waitForTimeout(2480);
      await peak(mode, true, true);
      const el = p.locator({reef:'.garden-cell:not(:disabled)', radio:'.bar-hit', dock:'.cargo-boat'}[mode]).first();
      after = await upcoming();
      if (mode === 'dock') {
        const n = await p.evaluate(() => BaySave.read('dock').board);
        await p.locator(n ? '.cargo-boat.blue' : '.cargo-boat.red').tap();
      } else await el.tap();
      await expectClip(mode+'-move-1', after);
      assert.equal(await p.locator('.try-here,.station-note.retry').count(),0);
    }
    report.checks.push('one-tap audio after a paused reload, reef view / radio column / cargo cues removed on edit');
    assert.equal(report.audioFiles.length,4,'One shared SFX bank and three on-demand stereo music tracks');
    assert.deepEqual(report.errors, []);
  } finally {
    await ctx.close();
  }
}

(async () => {
  const browser = await chromium.launch({ channel:'msedge', headless:true });
  try { await check(browser); }
  finally { await browser.close(); }
  fs.writeFileSync(path.join(__dirname,'harbor-av-results.json'), JSON.stringify(report,null,2) + '\n');
  console.log(JSON.stringify(report));
})().catch(e => { console.error(e, report); process.exitCode = 1; });
