'use strict';

const {
    chromium
  } = require('./playwright.cjs'),
  assert = require('node:assert/strict'),
  fs = require('node:fs'),
  path = require('node:path');
const O = require('./bay-oracle.cjs');
const base = process.env.FISH_URL || 'http://127.0.0.1:41735/';
const out = path.join(__dirname, 'screens'),
  shots = new Set();
const report = {
  matrix: [],
  screens: [],
  skills: {},
  diagnostics: [],
  access: [],
  viewports: [],
  storage: [],
  errors: [],
  offsite: [],
  failedRequests: []
};
const control = (p, id) => p.locator('[data-b="' + id + '"]').first();
const cards = (p, m) => p.locator('.island-card[data-mode="' + m + '"]');
const back = p => p.locator('.bay-mast .back-bay').first();
async function setup(browser, w = 390, h = 844, virtualClock = true) {
  const ctx = await browser.newContext({
    viewport: {
      width: w,
      height: h
    },
    deviceScaleFactor: 1,
    hasTouch: true,
    isMobile: w < 1000,
    reducedMotion: 'reduce',
    locale: 'zh-CN'
  });
  const p = await ctx.newPage();
  p.setDefaultTimeout(5000);
  p.on('pageerror', e => report.errors.push(String(e)));
  p.on('request', r => {
    if (/^https?:/.test(r.url()) && new URL(r.url()).origin !== new URL(base).origin) report.offsite.push(r.url());
  });
  p.on('response', r => {
    if (r.status() >= 400) report.failedRequests.push(r.status() + ' ' + r.url());
  });
  if (virtualClock) {
    await p.clock.install({
      time: new Date('2026-06-02T02:00:00Z')
    });
    await p.clock.pauseAt(new Date('2026-06-02T02:01:00Z'));
  }
  return {
    ctx,
    p
  };
}
async function box(p, loc) {
  await loc.waitFor({
    state: 'visible'
  });
  let b = await loc.boundingBox();
  const v = p.viewportSize();
  if (b.y < 0 || b.y + b.height > v.height || b.x < 0 || b.x + b.width > v.width + 1) {
    await loc.evaluate(e => e.scrollIntoView({
      block: 'center',
      inline: 'nearest',
      behavior: 'instant'
    }));
    b = await loc.boundingBox();
  }
  assert(b && b.width > 0 && b.height > 0);
  return b;
}
async function touch(p, loc) {
  const b = await box(p, loc);
  await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
}
async function snap(p, name) {
  if (shots.has(name)) return;
  shots.add(name);
  await p.evaluate(() => Promise.all([...document.images].map(i => i.decode().catch(() => {}))));
  await p.screenshot({
    path: path.join(out, 'bay-' + name + '.png')
  });
  report.screens.push('bay-' + name + '.png');
}
async function harbor(p, g, d) {
  await p.goto(base);
  await touch(p, p.locator('[data-act="grade"][data-v="' + g + '"]'));
  await touch(p, p.locator('[data-act="tier"][data-v="' + d + '"]'));
  assert.equal(await p.locator('.level-tab[aria-pressed="true"]').getAttribute('data-v'), String(d));
  assert.equal(await p.locator('.island-card').count(), 10);
}
async function see(p) {
  await p.locator('.station-title h1').waitFor();
  return p.locator('.station-shell').evaluate(root => {
    const txt = s => root.querySelector(s)?.textContent.trim() || '';
    const all = s => [...root.querySelectorAll(s)];
    const mode = root.dataset.mode,
      prompt = txt('h1'),
      cap = txt('.board-caption'),
      ctx = txt('.record-key');
    if (mode === 'buoy') {
      const marks = all('.axis-tick.labelled b').map(e => e.textContent);
      return {
        mode,
        prompt,
        unit: /厘米|分米/.exec(cap)?.[0] || '',
        n: all('.axis-tick').length - 1,
        left: marks[0],
        right: marks.at(-1)
      };
    }
    if (mode === 'dock') {
      const transfer = txt('.transfer-ticket'),
        v = Number(/(\d+) 箱/.exec(transfer)?.[1] || 0) * (transfer.includes('蓝 → 红') ? -1 : 1);
      return {
        mode,
        prompt,
        total: Number(/\d+/.exec(txt('.manifest span'))[0]),
        transfer: v
      };
    }
    if (mode === 'reef') {
      const grid = root.querySelector('.garden-grid'),
        w = Number(grid.style.getPropertyValue('--cols')),
        h = Number(grid.style.getPropertyValue('--rows'));
      const cells = all('.garden-cell'),
        initial = Array(w * h).fill(0),
        locked = [];
      cells.forEach(c => {
        const i = Number(c.dataset.val);
        initial[i] = c.querySelector('b') ? Number(c.querySelector('b').textContent) : Number(c.classList.contains('grown'));
        if (c.classList.contains('fixed')) locked.push(i);
      });
      const silhouettes = all('.elevation').map(e => [...e.children].map(c => c.querySelectorAll('.solid').length));
      return {
        mode,
        prompt,
        context: cap,
        w,
        h,
        axis: grid.classList.contains('mirror-v') ? 'v' : 'h',
        locked,
        initial,
        front: silhouettes[0],
        side: silhouettes[1]
      };
    }
    const plot = root.querySelector('.bar-grid'),
      n = Number(plot?.style.getPropertyValue('--divisions') || 1);
    const y = Math.max(0, ...all('.y-axis i').map(x => Number(x.textContent)));
    const parts = all('.pie-key span').map(x => parseFloat(/([\d.]+)%/.exec(x.textContent)[1]) / 100);
    const names = ['橘尾鱼', '月帆鱼', '圆泡鱼'];
    return {
      mode,
      prompt,
      step: y / n,
      n,
      parts: parts.length ? parts : null,
      known: Number(/(\d+) 条/.exec(ctx)?.[1] || 0),
      reference: ctx.includes('已知') ? names.findIndex(s => ctx.includes(s)) : -1,
      counts: all('.fish-log>div').map(e => e.querySelectorAll('img').length),
      mult: Number(/代表 (\d+)/.exec(ctx)?.[1] || 1),
      times: txt('.trend-chart') ? root.querySelector('.trend-chart svg').getAttribute('aria-label').match(/\d+/g).map(Number) : null,
      values: all('.read-bar b').map(e => Number(e.textContent)),
      morning: all('.morning').length ? all('.morning strong').map(e => Number(e.textContent)) : null,
      changes: all('.delta-key b').map(e => Number(e.textContent.replace('−', '-')))
    };
  });
}
function solve(s) {
  if (s.mode === 'buoy') return O.position(s.prompt, s.left, s.right, s.n, s.unit);
  if (s.mode === 'dock') return O.loading(s.prompt, s.total, s.transfer);
  if (s.mode === 'reef') return O.garden(s.prompt, s.context, s);
  return O.stationRadio(s.prompt, s);
}
async function touchRange(p, loc, where, vertical) {
  const b = await box(p, loc);
  const x = b.x + (vertical ? b.width / 2 : Math.max(1, Math.min(b.width - 1, where * b.width)));
  const y = b.y + (vertical ? Math.max(1, Math.min(b.height - 1, (1 - where) * b.height)) : b.height / 2);
  await p.touchscreen.tap(x, y);
}
async function setAnswer(p, s, a) {
  if (s.mode === 'buoy' || s.mode === 'dock') {
    await touchRange(p, p.locator('[data-track]'), a / (s.mode === 'dock' ? s.total : s.n), false);
    return;
  }
  if (s.mode === 'reef') {
    for (let i = 0; i < a.length; i++) {
      if (s.locked.includes(i)) continue;
      const delta = s.front ? (a[i] - s.initial[i] + 4) % 4 : Number(s.initial[i] !== a[i]);
      for (let hit = 0; hit < delta; hit++) await touch(p, p.locator('.garden-cell[data-val="' + i + '"]'));
    }
    return;
  }
  if (s.times) {
    await touch(p, p.locator('.trend-hits button').nth(a));
    return;
  }
  if (!Array.isArray(a)) {
    await touchRange(p, p.locator('.mean-plot'), a / s.n, true);
    return;
  }
  for (let i = 0; i < a.length; i++) await touchRange(p, p.locator('.bar-hit').nth(i), a[i] / s.n, true);
}
async function submit(p) {
  await touch(p, control(p, 'submit'));
}
async function advance(p) {
  await control(p, 'next').waitFor();
  await p.clock.runFor(320);
  await touch(p, control(p, 'next'));
}
async function pass(p, s = undefined) {
  s = s || (await see(p));
  await setAnswer(p, s, solve(s));
  await submit(p);
  if (!(await control(p, 'next').count())) throw Error('Solver failed ' + JSON.stringify(s) + ' :: ' + (await p.locator('.station-note').innerText()));
  assert.equal(await p.locator('.station-note.success .otter').count(), 1);
  return s;
}
async function normal(browser, channel, grades) {
  const {
    p,
    ctx
  } = await setup(browser);
  try {
    for (const g of grades) for (let d = 0; d < 3; d++) {
      await harbor(p, g, d);
      if (g === 5 && d === 1) await snap(p, 'catalog-final');
      for (const m of ['reef', 'dock', 'radio', 'buoy']) {
        await touch(p, cards(p, m));
        const prompts = [];
        for (let i = 0; i < 4; i++) {
          const s = await see(p);
          prompts.push(s.prompt);
          if (i === 0 && g === 5 && d === 1) {
            if (m === 'reef') assert(s.front && s.side && !s.prompt.includes('体积'));
            if (m === 'radio') assert(s.times);
            if (m === 'dock') assert.match(s.prompt, /=/);
          }
          if (i === 0 && g === 6 && d === 2) {
            if (m === 'reef') assert(s.front && s.side && s.prompt.includes('体积'));
            if (m === 'radio') assert(s.parts && s.reference >= 0);
            if (m === 'dock') assert(s.transfer && s.prompt.includes('∶'));
          }
          if (g >= 5) {
            if (s.front && s.prompt.includes('体积')) await snap(p, 'volume-start');
            if (s.mode === 'dock' && s.transfer && s.prompt.includes('∶')) await snap(p, 'ratio-departure');
            if (s.times) await snap(p, 'trend');
            if (s.parts && s.reference >= 0) await snap(p, 'pie-part');
            if (s.morning) await snap(p, 'double-chart');
            if (s.mode === 'buoy' && s.prompt.includes('从') && String(s.left).includes('−')) await snap(p, 'signed');
          }
          await pass(p, s);
          if (s.front && s.prompt.includes('体积')) await snap(p, 'volume-built');
          if (s.parts && s.reference >= 0) await snap(p, 'pie-filled');
          await advance(p);
        }
        await p.locator('.station-outcomes').waitFor();
        assert.equal(await p.locator('.station-postcard.arriving').count(), 1);
        const lines = await p.locator('.station-outcomes li').allTextContents();
        assert.equal(lines.length, 4);
        assert(lines.every(t => t.endsWith('独立完成')));
        lines.forEach(line => {
          const id = line.replace(/独立完成$/, '');
          report.skills[id] = (report.skills[id] || 0) + 1;
        });
        report.matrix.push({
          channel,
          g,
          d,
          m,
          stages: 4,
          independent: 4
        });
        await touch(p, back(p));
        await cards(p, m).waitFor();
      }
      console.log(channel + ' · ' + g + '/' + d + ' completed');
    }
  } finally {
    await ctx.close();
  }
}
async function feedback(browser) {
  const {
    p,
    ctx
  } = await setup(browser);
  try {
    await harbor(p, 6, 2);
    await touch(p, cards(p, 'dock'));
    const driven = [],
      trouble = [];
    let other = 0;
    for (let i = 0; i < 4; i++) {
      let s = await see(p),
        sol = solve(s);
      if (s.transfer) {
        const departureError = sol - s.transfer;
        await setAnswer(p, s, departureError);
        await submit(p);
        assert.match(await p.locator('.station-note').innerText(), /到港的数量/);
        assert.equal(await p.locator('.transfer-ticket.try-here').count(), 1);
        await submit(p);
        assert.equal(await p.evaluate(() => BaySave.read('dock').errors), 1);
        await snap(p, 'before-after-feedback');
        await touch(p, back(p));
        await touch(p, cards(p, 'dock'));
        assert.equal(await p.locator('.cargo-boat.red em').innerText(), String(departureError));
        await p.reload();
        await touch(p, control(p, 'hint'));
        assert(await p.locator('.station-hint').isVisible());
        await pass(p, await see(p));
        driven.push('提示后完成');
        trouble.push(s.prompt);
      } else if (other++ === 0) {
        await setAnswer(p, s, (sol + 1) % (s.total + 1));
        await submit(p);
        assert(await p.locator('.station-note.retry').isVisible());
        await pass(p, await see(p));
        driven.push('改后完成');
        trouble.push(s.prompt);
      } else if (other === 2) {
        for (const wrong of [0, 1, 2, 3].filter(v => v !== sol).slice(0, 2)) {
          await setAnswer(p, s, wrong);
          await submit(p);
        }
        await touch(p, control(p, 'demo'));
        assert.match(await p.locator('.station-note').innerText(), /示范/);
        assert.equal(await p.locator('.station-note.demo').count(), 1);
        assert.equal(await p.locator('.try-here,.station-note.success,.star-spray').count(), 0);
        driven.push('看过示范');
        trouble.push(s.prompt);
      } else {
        await pass(p, s);
        driven.push('独立完成');
      }
      await advance(p);
    }
    const lines = await p.locator('.station-outcomes li span').allTextContents();
    assert.deepEqual(lines.map(s => s.split(' · ')[0]), driven);
    const before = await p.evaluate(() => JSON.stringify(BaySave.loadBook(6, 2).skills));
    await p.reload();
    await p.locator('.station-outcomes').waitFor();
    assert.equal(await p.locator('.arriving').count(), 0, 'Opening a saved result should not replay the celebration');
    assert.equal(await p.evaluate(() => JSON.stringify(BaySave.loadBook(6, 2).skills)), before);
    await snap(p, 'assessment');
    await touch(p, control(p, 'practice'));
    await p.locator('#bay-board').waitFor();
    const saved = await p.evaluate(() => BaySave.read('dock'));
    assert.equal(saved.cards.length, 3);
    assert(saved.cards.every(c => c[0] !== ''));
    assert.equal(saved.results.length, 0);
    await touch(p, back(p));
    await touch(p, p.locator('.skill-trail summary').first());
    assert((await p.locator('.skill-trail li').count()) >= 4);
    await snap(p, 'skills');
    await touch(p, p.locator('button[data-act="skill-drill"][data-skill="arrival"]'));
    assert.deepEqual(await p.evaluate(() => BaySave.read('dock').cards.map(c => c[0])), ['arrival', 'arrival']);
    await touch(p, back(p));
    await touch(p, p.locator('.port-album summary'));
    assert.equal(await p.locator('.postmark.collected').count(), 1);
    report.diagnostics.push('把到港比当出发比、同一方案连点、换游戏后回来、刷新恢复装货', '独立／改后／提示／示范、四种证据逐条核验、刷新不重复记分', '困难能力换题复练、指定能力单练、明信片与学习记录独立');
  } finally {
    await ctx.close();
  }
}
async function persistence(browser) {
  for (const mode of ['cookie', 'local', 'none']) {
    const {
      ctx,
      p
    } = await setup(browser);
    try {
      await ctx.addInitScript(m => {
        if (m !== 'local') Object.defineProperty(window, 'localStorage', {
          get() {
            throw Error('storage disabled');
          }
        });
        if (m !== 'cookie') Object.defineProperty(document, 'cookie', {
          get() {
            return '';
          },
          set() {}
        });
      }, mode);
      await harbor(p, 5, 1);
      await touch(p, cards(p, 'reef'));
      const first = await see(p);
      const free = p.locator('.garden-cell:not([disabled])').first();
      await touch(p, free);
      if (mode !== 'none') {
        const planted = (await see(p)).initial;
        assert.notDeepEqual(planted, first.initial);
        await p.reload();
        await p.locator('.garden-grid').waitFor();
        assert.deepEqual((await see(p)).initial, planted);
        assert.equal((await see(p)).prompt, first.prompt);
      } else assert.match(await p.locator('.offline-note').innerText(), /本次游戏/);
      for (let i = 0; i < 4; i++) {
        await pass(p);
        await advance(p);
      }
      await p.locator('.station-outcomes').waitFor();
      if (mode !== 'none') {
        await p.reload();
        await p.locator('.station-outcomes').waitFor();
      }
      if (mode === 'cookie') {
        const jars = await ctx.cookies();
        assert(jars.find(c => c.name === 'bay_run_reef_v1')?.value.length > 80);
        assert(jars.find(c => c.name === 'bay_evidence_5_1'));
        assert(jars.every(c => c.value.length < 3900));
      }
      report.storage.push(mode);
    } finally {
      await ctx.close();
    }
  }
}
async function accessibility(browser) {
  const {
    ctx,
    p
  } = await setup(browser, 390, 844, false);
  try {
    await harbor(p, 5, 1);
    await touch(p, cards(p, 'buoy'));
    let s = await see(p);
    const target = solve(s);
    const axis = p.getByRole('slider', {
      name: '浮标航线'
    });
    await axis.focus();
    await p.keyboard.press('Home');
    for (let i = 0; i < target; i++) await p.keyboard.press('ArrowRight');
    await control(p, 'submit').focus();
    await p.keyboard.press('Enter');
    await control(p, 'next').waitFor();
    await touch(p, back(p));
    await touch(p, cards(p, 'dock'));
    s = await see(p);
    const rail = await box(p, p.locator('.load-rail'));
    const cdp = await ctx.newCDPSession(p);
    const at = n => ({
      x: rail.x + Math.max(1, Math.min(rail.width - 1, rail.width * n / s.total)),
      y: rail.y + rail.height / 2
    });
    const start = at(0),
      finish = at(solve(s));
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [start]
    });
    for (const part of [.25, .5, .75, 1]) {
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: [{
          x: start.x + (finish.x - start.x) * part,
          y: start.y
        }]
      });
      await p.evaluate(() => new Promise(resolve => requestAnimationFrame(() => resolve())));
    }
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchEnd',
      touchPoints: []
    });
    assert.equal(Number(await p.locator('.red em').innerText()), solve(s), 'Drag end ' + s.prompt + ' total ' + s.total);
    const after = await box(p, p.locator('.load-rail'));
    assert(Math.abs(after.y - rail.y) <= 1, 'Cargo loading must not move the rope under the finger');
    await control(p, 'submit').tap();
    await control(p, 'next').waitFor();
    report.access.push('全键盘定位和确认', '实际触屏拖动分货');
  } finally {
    await ctx.close();
  }
}
async function buoyGestures(browser, w, h, mouse = false) {
  const {ctx, p} = await setup(browser, w, h, false);
  try {
    await harbor(p, 3, 0);
    // Keep the examples repeatable. All selections and submissions use browser input.
    await p.evaluate(() => { Bay.randSeed = () => 84; });
    await touch(p, cards(p, 'buoy'));
    const rail = p.locator('.axis-rail');
    const boat = p.locator('.sailing-boat');
    const thumb = p.locator('.bay-buoy-token');
    const flag = p.locator('.axis-flag');
    const axis = p.getByRole('slider', {name:'浮标航线'});
    const cdp = mouse ? null : await ctx.newCDPSession(p);
    const center = b => ({x:b.x + b.width/2, y:b.y + b.height/2});
    const tickX = async (index, count) => {
      const r = await rail.boundingBox();
      return r.x + index / count * r.width;
    };
    const point = (x,y) => mouse ? p.mouse.click(x,y) : p.touchscreen.tap(x,y);
    async function press(cmd) {
      const button = control(p,cmd);
      if (mouse) await button.click(); else await button.tap();
    }
    async function next() {
      await control(p,'next').waitFor();
      // The game briefly ignores accidental double taps when a station ends.
      await p.waitForTimeout(300);
      await press('next');
    }
    async function drag(piece, destination, onRail = false, offset = 0) {
      const start = center(await box(p,piece));
      const r = await rail.boundingBox();
      start.x += offset;
      const end = {x:onRail ? destination : destination + offset, y:onRail ? r.y+1 : start.y};
      if (mouse) {
        await p.mouse.move(start.x,start.y);
        await p.mouse.down();
        await p.mouse.move(end.x,end.y,{steps:8});
        await p.mouse.up();
      } else {
        const send = (type,points) => cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points});
        await send('touchStart',[start]);
        for (const t of [.25,.5,.75,1]) {
          await send('touchMove',[{x:start.x+(end.x-start.x)*t, y:start.y+(end.y-start.y)*t}]);
        }
        await send('touchEnd',[]);
      }
    }
    async function aligned(index, count, landed = false) {
      const x = await tickX(index,count);
      for (const marker of [boat,thumb]) {
        assert(Math.abs(center(await marker.boundingBox()).x-x)<1.5,'Boat and buoy must use the same tick');
      }
      if (!landed) {
        const labels = await p.locator('.axis-tick.labelled b').allTextContents();
        const lo = O.numeric(labels[0]), hi = O.numeric(labels.at(-1));
        assert.equal(Number(await axis.getAttribute('aria-valuemin')),lo);
        assert.equal(Number(await axis.getAttribute('aria-valuemax')),hi);
        assert(Math.abs(Number(await axis.getAttribute('aria-valuenow')) - (lo+(hi-lo)*index/count)) < 1e-7);
      }
    }
    // The open water accepts a tap before a marker has ever been selected.
    await aligned(0,6);
    await press('submit');
    assert.match(await p.locator('.station-note').innerText(),/选好落点/);
    await point(await tickX(3,6),center(await boat.boundingBox()).y);
    await aligned(3,6);
    await press('submit');
    await next();

    assert.equal((await see(p)).prompt,'从 10 向右走 20');
    await aligned(1,6);
    assert(Math.abs(center(await flag.boundingBox()).x-await tickX(1,6))<1.5);
    assert.match(await flag.innerText(),/起点 10/);
    assert.match(await p.locator('.board-caption').innerText(),/每格 10/);
    await drag(boat,await tickX(2,6),true);
    await press('submit');
    assert.match(await p.locator('.station-note').innerText(),/停在 20/,'A fast submit after dragging must see the released position');
    await p.reload();
    await axis.waitFor();
    await aligned(2,6);
    await drag(thumb,await tickX(3,6),false,8);
    if (w===390 && h===844) await snap(p,'buoy');
    await press('submit');
    assert.match(await p.locator('.station-note').innerText(),/停在 30/);
    await aligned(3,6,true);
    await next();

    // Capture survives a release past either end of the ruler.
    const scene = await p.locator('.buoy-scene').boundingBox();
    await drag(boat,scene.x+scene.width+3);
    await aligned(8,8);
    await drag(thumb,scene.x-3);
    await aligned(0,8);
    await drag(boat,await tickX(2,8));
    await press('submit');
    await next();

    assert.equal((await see(p)).prompt,'从 16 向左走 10');
    await aligned(8,8);
    const textBox = await flag.locator('small').boundingBox(), frameBox = await p.locator('.buoy-scene').boundingBox();
    assert(textBox.x>=frameBox.x && textBox.x+textBox.width<=frameBox.x+frameBox.width);
    await axis.focus();
    await p.keyboard.press('ArrowLeft');
    assert.equal(await axis.getAttribute('aria-valuetext'),'落点 14','First arrow starts at the flag');
    await drag(boat,await tickX(3,8),true);
    await press('submit');
    assert.match(await p.locator('.station-note').innerText(),/停在 6/);
    await next();
    assert.deepEqual(await p.locator('.station-outcomes li span').allTextContents(),
      ['独立完成','改后完成 · 试错 1 次','独立完成','独立完成']);
    assert.equal(await p.locator('#live').textContent(),'','Past feedback must clear on arrival');
    // On a narrow, dense ruler the edge of the boat can be over a neighboring tick.
    await harbor(p,6,2);
    await p.evaluate(() => { Bay.randSeed = () => 20; });
    await touch(p,cards(p,'buoy'));
    assert.equal((await see(p)).prompt,'从 1 向左走 1.4');
    const label = center(await box(p,flag.locator('small')));
    await point(label.x,label.y);
    assert.equal(await axis.getAttribute('aria-valuetext'),'落点 1');
    await drag(boat,await tickX(3,10),true,-18);
    await aligned(3,10);
    await press('submit');
    assert.match(await p.locator('.station-note').innerText(),/停在 −0.4/);
    report.access.push('浮标从船身和锚点拖动、左右起点和松手判定 '+w+'×'+h+' '+(mouse?'鼠标':'触屏'));
  } finally {
    await ctx.close();
  }
}
async function sizes(browser) {
  for (const [w, h] of [[320, 480], [320, 568], [360, 640], [390, 844], [430, 932], [568, 320], [844, 390], [1280, 760]]) {
    const {
      ctx,
      p
    } = await setup(browser, w, h);
    try {
      await harbor(p, 6, 2);
      let minTile = 1000;
      for (const m of ['reef', 'buoy', 'dock', 'radio']) {
        await touch(p, cards(p, m));
        const s = await see(p);
        const bounds = await p.evaluate(() => {
          const root = document.querySelector('.station-shell'),
            goal = root.querySelector('h1'),
            board = root.querySelector('#bay-board');
          const r = b => [b.left, b.top, b.right, b.bottom];
          return {
            vw: innerWidth,
            scroll: document.documentElement.scrollWidth,
            goal: r(goal.getBoundingClientRect()),
            board: r(board.getBoundingClientRect()),
            tile: root.querySelector('.garden-cell')?.getBoundingClientRect().width
          };
        });
        assert(bounds.scroll <= bounds.vw);
        assert(bounds.goal[0] >= 0 && bounds.goal[2] <= bounds.vw + 1 && bounds.board[0] >= 0 && bounds.board[2] <= bounds.vw + 1);
        if (bounds.tile) minTile = Math.min(minTile, bounds.tile);
        await pass(p, s);
        if (m === 'reef' && (w === 320 || w === 568)) await snap(p, 'screen-' + (h === 480 ? '320x480' : w));
        await touch(p, back(p));
      }
      report.viewports.push({
        w,
        h,
        minReefTarget: Math.round(minTile)
      });
    } finally {
      await ctx.close();
    }
  }
}
(async () => {
  fs.mkdirSync(out, {
    recursive: true
  });
  const smoke = process.argv.includes('--smoke');
  if (process.argv.includes('--buoy')) {
    for (const [channel,w,h,mouse] of [['msedge',320,568,false],['chrome',390,844,false],['chrome',568,320,false],['msedge',1100,760,true]]) {
      const browser = await chromium.launch({channel,headless:true});
      try { await buoyGestures(browser,w,h,mouse); } finally { await browser.close(); }
    }
    assert.deepEqual(report.errors,[]);
    assert.deepEqual(report.failedRequests,[]);
    console.log(report.access.join('\n'));
    return;
  }
  if (process.argv.includes('--interactions')) {
    const b = await chromium.launch({
      channel: 'chrome',
      headless: true
    });
    try {
      await accessibility(b);
      await feedback(b);
      await persistence(b);
      await sizes(b);
    } finally {
      await b.close();
    }
    assert.deepEqual(report.errors, []);
    console.log(JSON.stringify({
      access: report.access,
      storage: report.storage,
      sizes: report.viewports
    }));
    return;
  }
  for (const [channel, grades] of smoke ? [['msedge', [5]]] : [['msedge', [1, 2, 3]], ['chrome', [4, 5, 6]]]) {
    const b = await chromium.launch({
      channel,
      headless: true
    });
    try {
      await normal(b, channel, grades);
      if (channel === 'msedge') await buoyGestures(b,320,568);
      else await buoyGestures(b,1100,760,true);
      if (channel === 'chrome' || smoke) {
        await feedback(b);
        await persistence(b);
        await accessibility(b);
        await sizes(b);
      }
    } finally {
      await b.close();
    }
  }
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.offsite, []);
  assert.deepEqual(report.failedRequests, []);
  if (!smoke) {
    assert.equal(report.matrix.length, 72);
    assert.equal(Object.keys(report.skills).length, 30);
    fs.writeFileSync(path.join(__dirname, 'bay-browser-results.json'), JSON.stringify(report, null, 2) + '\n');
  }
  console.log(JSON.stringify({
    matrix: report.matrix.length,
    skills: Object.keys(report.skills).length,
    diagnostics: report.diagnostics,
    storage: report.storage,
    viewports: report.viewports,
    requests: report.offsite,
    errors: report.errors
  }));
})().catch(err => {
  console.error(err);
  process.exitCode = 1;
});
