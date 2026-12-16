'use strict';

const {
  chromium
} = require('./playwright.cjs');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {
  solve
} = require('./fish-arithmetic.cjs');
const questions = require('../dist/fish-math.js');
const base = process.env.FISH_URL || 'http://127.0.0.1:41735/';
const output = path.join(__dirname, 'screens');
fs.mkdirSync(output, {
  recursive: true
});
const report = {
  browsers: [],
  rounds: [],
  scenarios: [],
  screens: [],
  layout: [],
  storage: [],
  feedback: [],
  errors: [],
  outside: [],
  httpFailures: []
};
const action = (p, a, v) => p.locator('[data-act="' + a + '"]' + (v === undefined ? '' : '[data-v="' + v + '"]')).last();
const mode = p => p.locator('body').getAttribute('data-view');
async function waitMode(p, v) {
  await p.locator('body[data-view="' + v + '"]').waitFor({
    timeout: 4000
  });
}
async function tap(p, l) {
  let b = await l.boundingBox();
  assert(b, 'Visible touch target');
  const viewport=p.viewportSize();
  if(b.y+b.height/2>viewport.height||b.y+b.height/2<0){
    await l.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
    b=await l.boundingBox();
  }
  await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
}
async function setup(browser, viewport = {
  width: 390,
  height: 844
}, other = {}) {
  const ctx = await browser.newContext({
    viewport,
    isMobile: viewport.width < 1000,
    deviceScaleFactor: 1,
    hasTouch: true,
    ...other
  });
  const p = await ctx.newPage();
  p.setDefaultTimeout(5000);
  p.on('pageerror', err => report.errors.push(String(err)));
  p.on('request', req => {
    const url = new URL(req.url());
    if (['https:', 'http:'].includes(url.protocol) && url.origin !== new URL(base).origin) report.outside.push(url.href);
  });
  p.on('response', res => {
    if (res.status() >= 400) report.httpFailures.push([res.status(), res.url()]);
  });
  return {
    ctx,
    p
  };
}
async function fake(p) {
  await p.clock.install({
    time: new Date('2026-06-01T08:00:00Z')
  });
  await p.clock.pauseAt(new Date('2026-06-01T08:01:00Z'));
}
async function shot(p, n) {
  await p.screenshot({
    path: path.join(output, 'fish-' + n + '.png')
  });
  report.screens.push('fish-' + n + '.png');
}
async function read(p) {
  const a = await p.locator('#equation').textContent(),
    values = await p.locator('.swimmer b').allTextContents();
  assert.equal(values.length, 3);
  return {
    line: a,
    values,
    ...solve(a, values)
  };
}
async function next(p, {
  bad = false,
  clock = true,
  input = 'touch',
  wantFeedback = false
} = {}) {
  const a = await read(p);
  const pick = bad ? (a.index + 1) % 3 : a.index;
  if (clock) await p.clock.runFor(180);
  if (input === 'key') await p.keyboard.press(String(pick + 1));else if (input === 'mouse') {
    const b = await p.locator('.swimmer b').nth(pick).boundingBox();
    await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
  } else await tap(p, p.locator('.swimmer b').nth(pick));
  assert.equal(await mode(p), 'feedback');
  const feedback = await p.locator('#equation').textContent();
  assert.equal(feedback, a.line.replace('?', a.values[a.index]));
  if (bad) assert.equal(await p.locator('.correct-fish b').innerText(), a.values[a.index]);
  if (wantFeedback) return {
    ...a,
    pick
  };
  if (clock) await p.clock.runFor(bad ? 1120 : 380);else await p.waitForFunction(() => document.body.dataset.view !== 'feedback');
  return {
    ...a,
    pick
  };
}
async function start(p, g, d, scope = -1) {
  await waitMode(p, 'grade');
  await tap(p, action(p, 'grade', g));
  await waitMode(p, 'tier');
  if (scope >= 0) {
    await tap(p, action(p, 'focus-toggle'));
    await tap(p, action(p, 'focus', scope));
    assert.match(await p.locator('[data-mode="fish"] .card-copy').innerText(), /快练/);
  }
  await tap(p, action(p, 'tier', d));
  await tap(p,p.locator('.island-card[data-mode="fish"]'));
  await waitMode(p, 'swim');
}
async function observeTiming(p) {
  await p.evaluate(() => {
    window.testFeedback = [];
    let last = null;
    const ob = new MutationObserver(() => {
      const v = document.body.dataset.view;
      if (v === 'feedback' && !last) last = {
        at: performance.now(),
        wrong: !!document.querySelector('.correct-fish')
      };
      if (last && (v === 'swim' || v === 'result')) {
        window.testFeedback.push({
          wrong: last.wrong,
          ms: Math.round(performance.now() - last.at)
        });
        last = null;
      }
    });
    ob.observe(document.body, {
      attributes: true,
      attributeFilter: ['data-view']
    });
  });
}
async function realFlow(browser) {
  const {
    ctx,
    p
  } = await setup(browser);
  try {
    await p.goto(base);
    await waitMode(p, 'grade');
    assert.equal(await p.locator('.grade-f').count(), 6);
    await shot(p, 'grade');
    await tap(p, action(p, 'grade', 3));
    await waitMode(p, 'tier');
    await shot(p, 'tier');
    assert.equal(await p.locator('.tier-f').count(), 3);
    await tap(p, action(p, 'tier', 1));
    await tap(p,p.locator('.island-card[data-mode="fish"]'));
    await waitMode(p, 'swim');
    assert.equal(await p.locator('#index-text').innerText(), '第 1 / 10 网');
    await p.evaluate(() => Promise.all([...document.images].map(i => i.decode().catch(() => {}))));
    await shot(p, 'play');
    const pond = await p.locator('#pond').boundingBox();
    for (let i = 0; i < 2; i++) await p.touchscreen.tap(pond.x + 4, pond.y + 4);
    assert.match(await p.locator('#hint').innerText(), /直接点/);
    assert.equal(await p.evaluate(() => FishSave.active().hits.length), 0);
    const places = () => p.locator('.swimmer').evaluateAll(list => list.map(e => e.getBoundingClientRect().x));
    const before = await places();
    await p.waitForTimeout(420);
    assert((await places()).some((x, i) => Math.abs(before[i] - x) > 2), 'Fish swim');
    await tap(p, action(p, 'pause'));
    await waitMode(p, 'paused');
    assert.equal(await p.locator('#pause-cover [data-act="continue"]').evaluate(e => e === document.activeElement), true);
    await tap(p, action(p, 'sound'));
    await tap(p, action(p, 'still'));
    const savedMs = await p.evaluate(() => FishSave.active().pendingMs);
    await p.waitForTimeout(540);
    assert.equal(await p.evaluate(() => FishSave.active().pendingMs), savedMs);
    await p.reload();
    await waitMode(p, 'paused');
    assert.equal(await p.evaluate(() => FishSave.active().pendingMs), savedMs);
    await tap(p, action(p, 'continue'));
    await waitMode(p, 'swim');
    const pos = await places();
    await p.waitForTimeout(300);
    assert.deepEqual(await places(), pos);
    await observeTiming(p);
    const misses = [];
    for (let i = 0; i < 10; i++) {
      const bad = [0, 4, 9].includes(i);
      const a = await next(p, {
        bad,
        clock: false,
        input: i === 8 ? 'key' : 'touch',
        wantFeedback: true
      });
      if (bad) misses.push(a.line.split(' ＝')[0]);
      if (i === 0) {
        await tap(p, p.locator('.swimmer b').nth(a.pick));
        await p.keyboard.press(String(a.pick + 1));
        assert.equal(await p.evaluate(() => FishSave.active().hits.length), 1);
        await shot(p, 'miss');
      }
      if (i === 3) assert.match(await p.locator('#streak').innerText(), /连捞 3/);
      if (i === 4) {
        report.feedback.push(...(await p.evaluate(() => window.testFeedback)));
        await p.reload();
        if ((await mode(p)) === 'paused') await tap(p, action(p, 'continue'));
        await waitMode(p, 'swim');
        assert.equal(await p.locator('#pond').getAttribute('data-wave'), '5');
        assert.equal(await p.evaluate(() => FishSave.active().hits.length), 5);
        assert.match(await p.locator('#hint').innerText(), /刚才那网/);
        await observeTiming(p);
      } else {
        await p.waitForFunction(() => document.body.dataset.view !== 'feedback');
        if (i === 0) assert((await p.locator('#hint').innerText()).includes(a.line.replace('?', a.values[a.index])));
      }
    }
    report.feedback.push(...(await p.evaluate(() => window.testFeedback)));
    const right = report.feedback.filter(x => !x.wrong).map(x => x.ms),
      wrong = report.feedback.filter(x => x.wrong).map(x => x.ms);
    assert(right.length >= 5 && right.every(n => n >= 275 && n <= 560));
    assert(wrong.length >= 2 && wrong.every(n => n >= 1010 && n <= 1350));
    await waitMode(p, 'result');
    assert.equal(await p.locator('.result-numbers strong').first().innerText(), '7 / 10');
    assert.equal(await p.locator('.result-numbers strong').nth(2).innerText(), '4');
    await tap(p, p.locator('.miss-list summary'));
    const recap = await p.locator('.miss-list p').allTextContents();
    assert.equal(recap.length, 3);
    misses.forEach(w => assert(recap.some(t => t.startsWith(w + ' ＝ '))));
    await shot(p, 'result');
    await tap(p, action(p, 'review'));
    const retried = [];
    for (let i = 0; i < 3; i++) retried.push((await next(p, {
      clock: false
    })).line.split(' ＝')[0]);
    assert.deepEqual(new Set(retried), new Set(misses));
    await waitMode(p, 'result');
    assert.equal(await p.locator('.result-numbers strong').first().innerText(), '3 / 3');
    assert.equal(await p.evaluate(() => FishSave.book(3, 1).miss.length), 0);
    assert.equal(await p.locator('.best').count(), 0);
    await tap(p, action(p, 'change'));
    await tap(p, action(p, 'quick'));
    await waitMode(p, 'swim');
    assert.equal(await p.locator('#index-text').innerText(), '第 1 / 10 网');
    assert.match(await p.locator('.profile-name').innerText(), /三年级 · 标准/);
    report.scenarios.push('从年级、难度和游戏港进入捞鱼、回访一次开玩、空水不扣分、真实游动、静止和静音、暂停时间与刷新、连点防重、连捞、错题当场提示与下题回显、末题答错、三道专练移出错题、本档成绩');
  } finally {
    await ctx.close();
  }
}
async function matrix(browser, channel, grades) {
  const {
    ctx,
    p
  } = await setup(browser);
  try {
    await fake(p);
    await p.goto(base);
    for (const g of grades) for (let d = 0; d < 3; d++) {
      await start(p, g, d);
      const kinds = [],
        picked = [];
      for (let i = 0; i < 10; i++) {
        const q = await next(p, {
          input: i % 5 === 4 ? 'key' : 'touch'
        });
        kinds.push(q.op);
        picked.push(q.index);
      }
      await waitMode(p, 'result');
      assert.equal(await p.locator('.result-numbers strong').first().innerText(), '10 / 10');
      assert.equal(await p.locator('.result-numbers strong').nth(2).innerText(), '10');
      assert(await p.locator('.best').isVisible());
      assert.equal(new Set(kinds).size, g === 1 ? 2 : 4);
      report.rounds.push({
        channel,
        g,
        d,
        score: '10/10',
        distinctOps: new Set(kinds).size
      });
      await tap(p, action(p, 'change'));
    }
  } finally {
    await ctx.close();
  }
}
async function scoped(browser) {
  const {
    ctx,
    p
  } = await setup(browser);
  try {
    await fake(p);
    await p.goto(base);
    await tap(p, action(p, 'grade', 1));
    await tap(p, action(p, 'focus-toggle'));
    assert.equal(await p.locator('.scope-list button').count(), 3);
    await tap(p, action(p, 'home'));
    await start(p, 3, 1, 3);
    let missed = '';
    for (let i = 0; i < 10; i++) {
      const q = await next(p, {
        bad: i === 8
      });
      assert.equal(q.op, 3);
      if (i === 8) missed = q.line;
    }
    await tap(p, action(p, 'again'));
    let appeared = -1;
    for (let i = 0; i < 10; i++) {
      const q = await next(p, {
        input: i % 2 ? 'key' : 'touch'
      });
      assert.equal(q.op, 3);
      if (q.line === missed) appeared = i;
    }
    assert(appeared >= 2 && appeared < 9);
    assert.equal(await p.evaluate(() => FishSave.book(3, 1).miss.length), 0);
    const best = await p.evaluate(() => FishSave.book(3, 1).best);
    assert(best[4] > 0 && best[0] === 0);
    await tap(p, action(p, 'change'));
    await waitMode(p, 'grade');
    await tap(p, action(p, 'quick'));
    await waitMode(p, 'swim');
    await p.waitForURL(/#fish\/3\/1\/div$/, {
      timeout: 3500
    });
    await next(p);
    await tap(p, action(p, 'pause'));
    await tap(p, action(p, 'change'));
    await tap(p, action(p, 'resume-home'));
    assert.equal(await p.locator('#pond').getAttribute('data-wave'), '1');
    await p.goto(base + '#classic/3/2/1');
    assert.match(p.url(), /#(?:classic|fish)/);
    await p.waitForFunction(() => location.hash === '#fish/3/2/mix');
    assert.match(await p.locator('.profile-name').innerText(), /三年级 · 挑战/);
    report.scenarios.push('一年级限制运算、除法单练、错题跨局间隔重现、满分纪录按运算分开、中途从首页续玩、旧三年级书签');
  } finally {
    await ctx.close();
  }
}
async function storage(browser) {
  for (const modeName of ['cookie', 'local', 'none']) {
    const {
      ctx,
      p
    } = await setup(browser);
    try {
      await ctx.addInitScript(name => {
        if (name !== 'local') Object.defineProperty(window, 'localStorage', {
          get() {
            throw Error('blocked storage');
          }
        });
        if (name !== 'cookie') Object.defineProperty(document, 'cookie', {
          get() {
            return '';
          },
          set() {}
        });
      }, modeName);
      await fake(p);
      await p.goto(base);
      await start(p, 4, 1);
      await next(p);
      if (modeName === 'none') {
        assert.match(await p.locator('#hint').innerText(), /仅保存本次/);
        await next(p, {bad:true});
        assert.match(await p.locator('#hint').innerText(), /刚才那网/);
        for (let i = 2; i < 10; i++) await next(p);
        await waitMode(p, 'result');
        assert.equal(await p.locator('.result-numbers strong').first().innerText(), '9 / 10');
        await p.reload();
        await waitMode(p, 'swim');
        assert.equal(await p.locator('#pond').getAttribute('data-wave'), '0');
      } else {
        const original = await p.locator('#equation').innerText();
        await p.reload();
        if ((await mode(p)) === 'paused') await tap(p, action(p, 'continue'));
        assert.equal(await p.locator('#pond').getAttribute('data-wave'), '1');
        assert.equal(await p.locator('#equation').innerText(), original);
        if (modeName === 'cookie') {
          const cookies = await ctx.cookies();
          assert(cookies.find(x => x.name === 'fish_round_v1')?.value.length > 100);
          assert(cookies.every(c => c.value.length < 3950));
        }
      }
      report.storage.push(modeName);
    } finally {
      await ctx.close();
    }
  }
}
async function leavingAndAiming(browser) {
  const {
    ctx,
    p
  } = await setup(browser);
  try {
    await fake(p);
    await p.goto(base);
    await start(p, 3, 1);
    const screen = await read(p),
      fish = p.locator('.swimmer').nth(screen.index);
    let old = await fish.boundingBox(),
      moving = old;
    for (let j = 0; j < 35; j++) {
      old = moving;
      await p.clock.runFor(500);
      moving = await fish.boundingBox();
      if (Math.abs(moving.x - old.x) > 5) break;
    }
    assert(Math.abs(moving.x - old.x) > 5);
    const x = moving.x + (moving.x > old.x ? 2 : moving.width - 2),
      y = moving.y + moving.height / 2;
    await p.mouse.move(x, y);
    await p.mouse.down();
    await p.clock.runFor(1150);
    const later = await fish.boundingBox();
    assert(x < later.x || x > later.x + later.width, 'Fish has moved from under a held finger');
    await p.mouse.up();
    await waitMode(p, 'feedback');
    assert.equal(await p.locator('#basket .filled').count(), 1);
    await p.clock.runFor(390);
    const question = await p.locator('#equation').innerText();
    await p.clock.runFor(650);
    await p.goto('about:blank');
    await p.clock.runFor(6000);
    await p.goBack();
    await waitMode(p, 'paused');
    const saved = await p.evaluate(() => FishSave.active());
    assert.equal(saved.hits.length, 1);
    assert(saved.pendingMs < 2500);
    await tap(p, action(p, 'continue'));
    assert.equal(await p.locator('#equation').innerText(), question);
    await p.keyboard.press('Escape');
    await waitMode(p, 'paused');
    await p.keyboard.press('Shift+Tab');
    assert.equal(await p.evaluate(() => document.activeElement.dataset.act), 'change');
    await p.keyboard.press('Tab');
    await p.keyboard.press('Enter');
    await waitMode(p, 'swim');
    await p.keyboard.press('Tab');
    const q = await read(p);
    for (let i = 0; i < 10; i++) {
      if ((await p.evaluate(() => document.activeElement.dataset.pick)) === String(q.index)) break;
      await p.keyboard.press('Tab');
    }
    assert.equal(await p.evaluate(() => document.activeElement.dataset.pick), String(q.index));
    await p.keyboard.press('Enter');
    await waitMode(p, 'feedback');
    assert.equal(await p.locator('#basket .filled').count(), 2);
    report.scenarios.push('点中后鱼游离仍可收网、浏览器真实离开并返回、离页不计时、键盘焦点循环与 Enter 收网');
  } finally {
    await ctx.close();
  }
}
async function layout(browser) {
  const pool = new Map();
  for (let seed = 0; seed < 250; seed++) for (const {
    q,
    choices
  } of questions.build({
    g: 6,
    d: 2,
    seed
  })) {
    const line = questions.text(q) + ' ＝ ' + questions.fmt(questions.value(q), q[3]);
    pool.set(line, [...q, ...choices]);
  }
  const longDeck = [...pool].sort((a, b) => b[0].length - a[0].length).slice(0, 10).map(x => x[1]);
  for (const [w, h] of [[320, 480], [320, 568], [360, 640], [390, 844], [430, 932], [568, 320], [844, 390], [1280, 760]]) {
    const {
      p,
      ctx
    } = await setup(browser, {
      width: w,
      height: h
    }, {
      reducedMotion: 'reduce'
    });
    try {
      await fake(p);
      await p.goto(base);
      await start(p, 6, 2);
      const metrics = await p.evaluate(() => {
        const b = e => {
          const r = e.getBoundingClientRect();
          return [r.left, r.top, r.right, r.bottom];
        };
        return {
          viewport: [innerWidth, innerHeight],
          scroll: document.documentElement.scrollWidth,
          pond: b(document.querySelector('#pond')),
          formula: b(document.querySelector('#equation')),
          hud: b(document.querySelector('.basket-bar')),
          fish: [...document.querySelectorAll('.swimmer')].map(b)
        };
      });
      const [vw, vh] = metrics.viewport;
      assert(metrics.scroll <= vw);
      for (const [l, t, r, b] of [metrics.pond, metrics.formula, metrics.hud, ...metrics.fish]) assert(l >= 0 && t >= 0 && r <= vw + 1 && b <= vh + 1);
      for (const [l, t, r, b] of metrics.fish) assert(r - l >= 76 && b - t >= 47.9);
      const stable = await p.locator('.swimmer').first().getAttribute('style');
      await p.clock.runFor(900);
      assert.equal(await p.locator('.swimmer').first().getAttribute('style'), stable);
      if (w === 568 || w === 1280) await shot(p, w === 568 ? 'landscape' : 'desktop');
      await next(p, {
        input: w === 1280 ? 'mouse' : 'touch'
      });
      await p.goto('about:blank');
      await ctx.addInitScript(deck => {
        if (location.protocol === 'http:' && !sessionStorage.getItem('fitFixture')) {
          localStorage.setItem('fish_round_v1', JSON.stringify({
            g: 6,
            d: 2,
            f: -1,
            seed: 504,
            deck,
            hits: [],
            pendingMs: 0,
            paused: false,
            at: Date.now() + 1000000
          }));
          sessionStorage.setItem('fitFixture', '1');
        }
      }, longDeck);
      await p.goto(base + '#fish/6/2/mix');
      await waitMode(p, 'swim');
      async function readable() {
        const inside = await p.locator('#equation').evaluate(el => {
          const frame = el.getBoundingClientRect();
          return Array.from(el.children).every(s => {
            const r = s.getBoundingClientRect();
            return r.left >= frame.left - 1 && r.right <= frame.right + 1;
          });
        });
        assert(inside, 'Whole fraction and result at ' + w + ' × ' + h + ': ' + (await p.locator('#equation').textContent()));
      }
      for (let i = 0; i < longDeck.length; i++) {
        await readable();
        await next(p, {
          input: 'key',
          wantFeedback: true
        });
        await readable();
        await p.clock.runFor(400);
      }
      report.layout.push({
        w,
        h,
        pondSize: [Math.round(metrics.pond[2] - metrics.pond[0]), Math.round(metrics.pond[3] - metrics.pond[1])]
      });
    } finally {
      await ctx.close();
    }
  }
  report.scenarios.push('最长十道六年级算式与完整反馈在八种屏幕中的逐字可见性');
}
(async () => {
  for (const [channel, grades] of [['msedge', [1, 2, 3]], ['chrome', [4, 5, 6]]]) {
    const browser = await chromium.launch({
      channel,
      headless: true
    });
    try {
      report.browsers.push({
        channel,
        version: browser.version()
      });
      if (channel === 'msedge') await realFlow(browser);
      await matrix(browser, channel, grades);
      if (channel === 'chrome') {
        await scoped(browser);
        await storage(browser);
        await leavingAndAiming(browser);
        await layout(browser);
      }
    } finally {
      await browser.close();
    }
  }
  assert.equal(report.rounds.length, 18);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.outside, []);
  assert.deepEqual(report.httpFailures, []);
  fs.writeFileSync(path.join(__dirname, 'fish-browser-results.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({
    browsers: report.browsers,
    rounds: report.rounds.length,
    scenarios: report.scenarios,
    storage: report.storage,
    screens: report.screens,
    feedback: report.feedback,
    layouts: report.layout,
    errors: report.errors,
    outside: report.outside
  }));
})().catch(e => {
  console.error(e);
  process.exitCode = 1;
});
