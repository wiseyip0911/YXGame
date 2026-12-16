'use strict';

// End-to-end screen test. All navigation and decisions use Playwright touch input.
// Test-only changes: mute in a fresh isolated profile, deterministic shuffle,
// reduced motion and shorter waits between questions. No gameplay method is called.
const {chromium} = require('./playwright.cjs');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
for (const file of ['lexicon', 'dialog', 'phrases', 'routes']) require('../dist/' + file + '.js');
const content = {fish: LEX, pair: LEX, spell: LEX, tide: ROUTES, line: LINES, radio: TALKS};
const lengths = {fish: 8, pair: 3, spell: 5, tide: 6, line: 4, radio: 5};
const modes = Object.keys(content);
const base = new URL(process.env.ENGLISH_URL || 'http://127.0.0.1:41736/');
base.hash = '';
const file = path.join(__dirname, 'matrix-result.json');
const report = {
  passed: false, base: base.href, viewport: {width: 390, height: 844},
  settings: 'Touchscreen, muted, reduced motion, accelerated feedback timers',
  taps: 0, questions: 0, combinations: 0, resultTypes: [0, 0, 0, 0],
  shellLocks: 0, finishedLogbooks: 0, maxMenuCookieBytes: 0, recordsAfterReload: 0,
  requestsOutsideOrigin: [], errors: [], rounds: []
};
const button = (act, value) => '[data-act="' + act + '"]' +
  (value === undefined ? '' : '[data-v="' + value + '"]');
const textOf = (m, x) => m === 'radio' ? x.q : m === 'tide' ? x.text.replace('_', x.a)
  : m === 'line' ? x.parts.join(' ') + x.end : x.w;
let page, position = '';

async function tap(selector) {
  // Verify that the intended control really receives the touch with no
  // scrollIntoView or force option hiding a layout problem.
  const target = await page.evaluate(s => {
    const el = document.querySelector(s);
    if (!el || el.disabled) return {error: 'no enabled button ' + s};
    const b = el.getBoundingClientRect();
    const x = b.left + b.width / 2, y = b.top + b.height / 2;
    if (b.width < 1 || b.height < 1 || b.left < -1 || b.right > innerWidth + 1 ||
        b.top < -1 || b.bottom > innerHeight + 1) return {error: 'outside viewport ' + s, rect: b.toJSON()};
    const hit = document.elementFromPoint(x, y);
    if (!hit || !el.contains(hit)) return {error: 'blocked ' + s, hit: hit?.outerHTML.slice(0, 140)};
    return {x, y};
  }, selector);
  assert(!target.error, JSON.stringify(target));
  await page.touchscreen.tap(target.x, target.y);
  report.taps++;
}

async function screen(cls, hash) {
  await page.waitForFunction(({cls, hash}) => document.querySelector('#game.' + cls)
    && location.hash === '#' + hash, {cls, hash});
  const dimensions = await page.evaluate(() => [
    document.documentElement.scrollWidth - innerWidth,
    document.documentElement.scrollHeight - innerHeight
  ]);
  assert(dimensions.every(a => a <= 1), 'page overflow in ' + cls + ', ' + dimensions);
}

async function state(m) {
  return page.evaluate(m => {
    const query = s => document.querySelector(s);
    const picks = [...document.querySelectorAll('#board [data-act="pick"]')].map(el => ({
      i: Number(el.dataset.v), disabled: el.disabled,
      value: ((m === 'fish' || m === 'pair' ? el.querySelector('span') :
        m === 'tide' ? el.querySelector('b') : el)?.textContent || '').trim()
    }));
    return {r: Logbook.read('r' + m), picks, task: query('#task')?.textContent,
      meter: query('#meter')?.textContent, clue: query('#clue')?.textContent,
      word: query('.shell.active b')?.textContent, sentence: query('.sentence')?.textContent,
      request: query('.request strong')?.textContent, call: query('.bubble')?.textContent};
  }, m);
}

async function play(g, d, m, firstType) {
  const level = g + '/' + d;
  const length = lengths[m] + (m === 'pair' ? d : 0);
  const list = content[m].filter(x => x.g === g && x.d === d);
  const outcomes = [];
  const ids = [];
  position = level + '/' + m;
  await tap(button('start', m));
  await screen('play.' + m, 'play/' + level + '/' + m);
  const progress = (await state(m)).r;
  assert.deepEqual([progress.g, progress.d, progress.m, progress.step, progress.qs.length], [g, d, m, 0, length]);
  for (let step = 0; step < length; step++) {
    position = level + '/' + m + ', step ' + (step + 1);
    const type = step === 0 ? firstType : 0;
    const id = m === 'pair' ? progress.left[step] : progress.qs[step].id;
    assert(!ids.includes(id), 'same question twice');
    ids.push(id);
    const row = list[id];
    assert(row, 'question out of range');
    if (m === 'pair') await tap(button('open', id));
    let board = await state(m);
    assert.equal(board.r.step, step);
    assert(board.task && board.meter.endsWith((step + 1) + ' / ' + length));
    if (m === 'fish') assert(board.clue.includes(row.w), 'missing visual word while muted');
    if (m === 'pair') assert.equal(board.word, row.w);
    if (m === 'line' || m === 'spell') assert(board.request.includes(row.zh));
    if (m === 'radio') assert(board.call.includes(row.q));
    if (m === 'tide') assert.equal(board.sentence.replace(/\u00a0+/g, '_').trim(), row.text);
    const answers = m === 'spell' ? row.chunks : m === 'line' ? row.parts :
      m === 'fish' || m === 'pair' ? [row.zh] : [row.a];
    if (type === 1) {
      const miss = board.picks.find(b => !b.disabled && b.value !== answers[0]);
      assert(miss);
      for (let i = 0; i < 2; i++) {
        await tap(button('pick', miss.i));
        await page.waitForFunction(() => !document.querySelector('.verdict'));
        const retry = await state(m);
        assert.equal(retry.r.wrong.length, 1, 'a repeated mistake was counted twice');
        assert.equal(retry.r.results.length, step);
        assert(retry.clue);
      }
    } else if (type >= 2) {
      await tap(button('help'));
      if (type === 3) await tap(button('help'));
      const helped = await state(m);
      assert.equal(helped.r.help, type - 1);
      assert(helped.clue);
    }
    if (m === 'pair' && type) {
      await tap(button('open', progress.left[1]));
      const locked = await state(m);
      assert.equal(locked.r.open, id, 'mistake or help applied to another word');
      assert.equal(locked.word, row.w);
      report.shellLocks++;
    }
    for (const [pos, answer] of answers.entries()) {
      if (pos || type) board = await state(m);
      assert.equal(board.r.used.length, pos);
      const hit = board.picks.find(b => !b.disabled && b.value === answer);
      assert(hit, 'missing ' + answer + ' from ' + JSON.stringify(board.picks));
      await tap(button('pick', hit.i));
    }
    if (m !== 'pair' && m !== 'fish') {
      const done = (await state(m)).r;
      assert(done.done);
      assert.deepEqual(done.results.at(-1), [id, type]);
      await tap(button('next'));
    }
    await page.waitForFunction(({m, step, length}) => step + 1 === length ?
      document.querySelector('#game.result') !== null : Logbook.read('r' + m)?.step === step + 1, {m, step, length});
    outcomes.push(type);
    report.resultTypes[type]++;
    report.questions++;
  }
  await screen('result', 'play/' + level + '/' + m);
  const summary = await page.evaluate(({m, g, d}) => ({
    rows: [...document.querySelectorAll('.scorecard li')].map(li => ({
      title: li.querySelector('span')?.textContent, label: li.querySelector('b')?.textContent
    })),
    score: document.querySelector('.scorecard h2')?.textContent,
    header: document.querySelector('.prize h1')?.textContent,
    stats: Logbook.stats(m, g, d), saved: Logbook.read('r' + m)
  }), {m, g, d});
  const labels = ['独立完成', '改后完成', '用过提示', '看过示范'];
  const counts = labels.map((_, k) => outcomes.filter(i => i === k).length);
  assert(summary.header);
  assert.equal(summary.saved, null);
  assert.equal(summary.stats.trips, 1);
  assert.deepEqual(summary.stats.counts, counts);
  assert.deepEqual(summary.stats.weak, firstType ? [ids[0]] : []);
  assert(summary.score.includes(counts[0] + ' / ' + length));
  assert.deepEqual(summary.rows.map(o => o.label), outcomes.map(k => labels[k]));
  assert.deepEqual(summary.rows.map(o => o.title), ids.map(id => textOf(m, list[id])));
  report.rounds.push({g, d, m, counts, ids});
  report.combinations++;
  await tap('header ' + button('bay'));
  await screen('menu', 'bay/' + level);
}

async function run() {
  const browser = await chromium.launch({channel: 'msedge', headless: true});
  try {
    report.browser = browser.version();
    page = await browser.newPage({viewport: report.viewport, isMobile: true, hasTouch: true,
      deviceScaleFactor: 1, reducedMotion: 'reduce', locale: 'zh-CN'});
    page.setDefaultTimeout(6000);
    page.on('pageerror', e => report.errors.push(String(e)));
    page.on('response', response => {
      if (response.status() >= 400) report.errors.push(response.status() + ' ' + response.url());
    });
    page.on('request', req => {
      if (/^https?:/.test(req.url()) && new URL(req.url()).origin !== base.origin)
        report.requestsOutsideOrigin.push(req.url());
    });
    await page.addInitScript(() => {
      if (self !== top) return;
      if (!localStorage.getItem('engbay1_prefs')) localStorage.setItem('engbay1_prefs', JSON.stringify({
        at: Date.now(), value: {voice: false, music: false, sound: false}
      }));
      let seed = 0x454e4753;
      Math.random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
      const timeout = window.setTimeout.bind(window);
      window.setTimeout = (fn, ms, ...args) => timeout(fn, ms >= 400 ? Math.ceil(ms / 24) : ms, ...args);
      window.verifiedTouchCount = 0;
      document.addEventListener('pointerdown', e => {
        if (e.isTrusted && e.pointerType === 'touch') window.verifiedTouchCount++;
      }, true);
    });
    await page.goto(base.href, {waitUntil: 'load', timeout: 20000});
    await page.waitForSelector('#game.home');
    assert.equal(await page.evaluate(() => document.styleSheets.length >= 2), true, 'style sheets missing');
    for (let g = 1; g <= 6; g++) {
      position = 'select grade ' + g;
      await tap(button('grade', g));
      await screen('menu', 'bay/' + g + '/' + (g < 3 ? 0 : 1));
      for (let d = 0; d < 3; d++) {
        const level = g + '/' + d;
        position = 'select ' + level;
        await tap(button('level', d));
        await screen('menu', 'bay/' + level);
        for (const [i, m] of modes.entries()) await play(g, d, m, ((g - 1) * 3 + d + i) % 4);
        position = 'logbook ' + level;
        await tap(button('log'));
        await screen('log', 'log/' + level);
        assert((await page.locator('.banner strong').textContent()).includes('6 / 6'));
        assert.equal(await page.locator('.records article').count(), modes.length);
        report.finishedLogbooks++;
        await tap('header ' + button('bay'));
        await screen('menu', 'bay/' + level);
        assert.equal(await page.locator('.gallery .won').count(), modes.length);
        const bytes = await page.evaluate(() => new TextEncoder().encode(document.cookie).length);
        report.maxMenuCookieBytes = Math.max(bytes, report.maxMenuCookieBytes);
        assert.deepEqual(report.errors, []);
        console.log('passed', level, report.combinations + '/108', report.taps, 'touches');
      }
      await tap(button('home'));
      await screen('home', 'home');
    }
    report.trustedTouches = await page.evaluate(() => window.verifiedTouchCount);
    assert.equal(report.trustedTouches, report.taps);
    assert.equal(report.combinations, 108);
    assert.equal(report.questions, 576);
    assert.equal(report.finishedLogbooks, 18);
    assert(report.shellLocks > 0);
    assert(report.resultTypes.every(n => n > 0));
    assert.deepEqual(report.errors, []);
    assert.deepEqual(report.requestsOutsideOrigin, []);
    // Flush the in-memory log and force a real HTTP round trip with accumulated
    // cookies. Otherwise an oversized header might break the very next visit.
    position = 'reload after all 108 trips';
    const reloaded = await page.reload({waitUntil: 'load', timeout: 20000});
    assert(reloaded.ok(), 'reopening failed with HTTP ' + reloaded.status());
    await screen('home', 'home');
    const saved = await page.evaluate(rounds => rounds.map(({m, g, d}) =>
      Logbook.stats(m, g, d)), report.rounds);
    for (const [i, entry] of saved.entries()) {
      assert.equal(entry.trips, 1);
      assert.deepEqual(entry.counts, report.rounds[i].counts);
      report.recordsAfterReload++;
    }
    assert.deepEqual(report.errors, []);
    assert.deepEqual(report.requestsOutsideOrigin, []);
    report.passed = true;
  } catch (e) {
    report.failure = {position, error: String(e.stack || e)};
    if (page) {
      report.failure.url = page.url();
      report.failure.screen = await page.locator('#game').innerText({timeout: 1000}).catch(() => '');
    }
    console.error(report.failure);
    process.exitCode = 1;
  } finally {
    fs.writeFileSync(file, JSON.stringify(report, null, 2) + '\n');
    await browser.close();
  }
}
run().catch(e => {console.error(e); process.exitCode = 1;});
