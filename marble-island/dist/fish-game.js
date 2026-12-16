(() => {
  'use strict';

  const M = FishMath,
    S = FishSave,
    F = FishMotion;
  const app = document.getElementById('app'),
    live = document.getElementById('live');
  const parts = ['<path d="m15 5-7 7 7 7"/>', '<path d="M8 5v14m8-14v14" stroke-width="4"/>', '<path d="m8 5 10 7-10 7z" fill="currentColor"/>', '<path d="M3 9h4l5-4v14l-5-4H3zm13-1q5 4 0 8m3-11q8 7 0 14"/>', '<path d="M3 9h4l5-4v14l-5-4H3zm13 0 6 6m0-6-6 6"/>', '<circle cx="12" cy="13" r="8"/><path d="M12 9v5l3 1M9 2h6"/>', '<path d="m4 9 3-4h10a6 6 0 0 1 0 12H9m-5-8 1-6m-1 6 6-1"/>', '<path d="m4 12 5 6 11-12"/>', '<path d="m3 18 5-3q4 4 8 0l5-3M3 10q4-5 9 0t9-2"/>'];
  const icon = (n, size = 19) => '<svg class="fi" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + parts[n] + '</svg>';
  const btn = (action, label, cls = '', v = '') => '<button type="button" class="' + cls + '" data-act="' + action + '" data-v="' + v + '">' + label + '</button>';
  const fishImg = (k, cls = '') => '<img class="' + cls + '" src="art/' + F.art[k] + '.webp" alt="" draggable="false">';
  const modeName = f => f < 0 ? '混合' : M.opNames[f];
  const sec = n => (Math.max(0, n) / 1000).toFixed(1) + ' 秒';
  const scoped = (g, d, f) => 'fish/' + g + '/' + d + '/' + (f < 0 ? 'mix' : ['add', 'sub', 'mul', 'div'][f]);
  const oldRoute = /^(?:port|classic|play|voyage|arcade|atlas|chart)\/([1-6])\/([012])(?:\/\d{1,2})*(?:\/)?$/;
  const stillMedia = matchMedia('(prefers-reduced-motion: reduce)');
  let pref = S.profile(),
    s = null,
    view = '',
    grade = 3,
    focus = -1,
    focusOpen = false,
    feedback = null,
    started = null;
  let pond = null,
    fishEls = [],
    swim = [],
    coords = [],
    bounds = {
      w: 0,
      h: 0
    },
    lastDraw = -1,
    lastStore = 0,
    lastSecond = -1,
    hold = null,
    missWater = 0;
  let observer = null,
    currentIndex = -1;
  let frame = 0;
  const roundLabel = () => M.grades[s.g - 1] + ' · ' + M.tiers[s.d] + ' · ' + modeName(s.f);
  function elapsed(now = performance.now()) {
    return s ? (s.pendingMs || 0) + (started === null ? 0 : Math.max(0, now - started)) : 0;
  }
  function stash(stop = false) {
    if (!s || !['swim', 'feedback', 'paused'].includes(view)) return;
    if (started !== null) {
      s.pendingMs = Math.round(elapsed());
      started = stop ? null : performance.now();
    }
    S.save(s);
    lastStore = performance.now();
  }
  function navigate(hash, replace = false) {
    if (location.hash.slice(1) !== hash) history[replace ? 'replaceState' : 'pushState'](null, '', '#' + hash);
  }
  function cleanView() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    observer?.disconnect();
    observer = null;
    pond = null;
    fishEls = [];
    hold = null;
    lastDraw = -1;
    lastSecond = -1;
  }
  function setView(v) {
    if (view === 'island') BayUI.leave();
    cleanView();
    view = v;
    document.body.dataset.view = v;
    if (v !== 'island') HarborAudio.setScene(v === 'swim' ? 'fish' : 'harbor');
    window.scrollTo(0, 0);
  }
  function mast(left, right) {
    return '<header class="mast-f">' + left + right + '</header>';
  }
  const soundBtn = HarborAudio.controls;
  function home() {
    if (view === 'swim' || view === 'feedback') stash(true);
    started = null;
    feedback = null;
    setView('grade');
    pref = S.profile();
    const a = S.active();
    s = null;
    const last = BaySave.last();
    const adventure = last && last.m !== 'fish' ? BaySave.read(last.m) : null;
    const resume = adventure ? btn('bay-resume', icon(2, 15) + (adventure.phase === 'end' ? ' 再玩' : ' 继续') + Bay.modes[last.m].name, 'resume-home') : a ? a.hits.length < a.deck.length ? btn('resume-home', icon(2, 15) + ' 继续第 ' + (a.hits.length + 1) + ' 网', 'resume-home') : btn('quick', icon(2, 15) + ' 用上次设置', 'resume-home') : '';
    const cards = M.grades.map((v, i) => btn('grade', '<b>' + v + '</b>', 'grade-f g' + i, i + 1)).join('');
    app.innerHTML = '<main id="main" class="start-shell">' + mast('<b class="brand"><i>≈</i> 研象科学园</b>', soundBtn()) + '<section class="cove-cover"><img src="art/port-portrait.webp" alt="海獭从小帆船上向你招手" fetchpriority="high"><div><h1>潮汐游乐港</h1><p>下网、装船、搭礁塔，选个码头出发。</p></div></section><section class="pick-shell"><div class="pick-title"><h2>你上几年级？</h2>' + resume + '</div><div class="grade-grid">' + cards + '</div></section></main>';
    document.title = '潮汐游乐港 · 研象科学园';
  }
  function showTier(g, f) {
    setView('tier');
    grade = g;
    focus = M.ops(g).includes(f) ? f : -1;
    const allowed = M.ops(g);
    const practice = focusOpen ? '<div class="scope-list">' + [-1, ...allowed].map(n => '<button data-act="focus" data-v="' + n + '" aria-pressed="' + (n === focus) + '">' + (n < 0 ? '混合' : M.opNames[n]) + '</button>').join('') + '</div>' : '';
    const d = pref.d[g - 1];
    const levels = M.tiers.map((name, i) => '<button class="level-tab tier-f" data-act="tier" data-v="' + i + '" aria-pressed="' + (d === i) + '">' + name + '</button>').join('');
    const launchers = BayUI.cards(g, d, focus);
    app.innerHTML = '<main id="main" class="bay-shell bay-catalog"><header class="bay-mast">' + btn('home', icon(0, 16) + ' 换年级', 'plain') + soundBtn() + '</header>' + '<section class="bay-overlook"><img src="art/bay-harbor.webp" alt=""><div><p>' + M.grades[g - 1] + '</p><h1>今天去哪玩？</h1></div></section>' + '<div class="level-line"><b>难度</b><div class="level-tabs" aria-label="选择难度">' + levels + '</div></div>' + '<div class="island-grid">' + launchers + '</div><div class="catalog-options">' + btn('focus-toggle', '捞鱼范围　' + modeName(focus) + ' ﹀', 'scope-toggle') + practice + '</div>' + BayUI.trail(g, d) + BayUI.album() + '</main>';
    document.title = M.grades[g - 1] + ' · 潮汐游乐港 · 研象科学园';
  }
  function catalog(g, d, replace = false) {
    if (s && ['swim', 'feedback', 'paused'].includes(view)) stash(true);
    started = null;
    feedback = null;
    s = null;
    pref = S.prefs(p => {
      p.g = g;
      p.d[g - 1] = d;
    });
    navigate('bay/' + g + '/' + d, replace);
    showTier(g, pref.f[g - 1]);
  }
  function playMode(mode, id) {
    const d = pref.d[grade - 1];
    if (mode === 'fish') {
      const op = id ? ['add', 'sub', 'mul', 'div'].indexOf(id) : focus;
      const a = S.active();
      if (a && a.g === grade && a.d === d && a.f === op && a.hits.length < a.deck.length) {
        navigate(scoped(grade, d, op));
        restoreOrStart(grade, d, op);
        if (view === 'paused') resume();
      } else begin(grade, d, op);
      return;
    }
    if (!Bay.courseOK(mode, grade, d)) return;
    BayUI.prepare(mode, grade, d, id);
    navigate(BayUI.route(grade, d, mode).slice(1));
    stateURL();
  }
  function begin(g, d, f, review = null) {
    if (s && ['swim', 'feedback', 'paused'].includes(view)) stash(true);
    pref = S.prefs(p => {
      p.g = g;
      p.d[g - 1] = d;
      p.f[g - 1] = f;
    });
    s = S.fresh(g, d, f, review);
    BaySave.visit('fish', g, d);
    if (!s) {
      home();
      return;
    }
    navigate(scoped(g, d, f));
    feedback = null;
    showPond();
    HarborAudio.play('cast');
  }
  function stateURL() {
    const hash = location.hash.slice(1),
      old = hash.match(oldRoute);
    const bay = hash.match(/^bay\/([1-6])\/([012])$/);
    if (bay) {
      focusOpen = false;
      return catalog(+bay[1], +bay[2], true);
    }
    const isle = hash.match(/^isle\/([1-6])\/([012])\/(buoy|reef|dock|radio|clock|shop|craft|compass|pearl)$/);
    if (isle) {
      if (s && ['swim', 'feedback', 'paused'].includes(view)) stash(true);
      s = null;
      started = null;
      feedback = null;
      grade = +isle[1];
      pref = S.prefs(p => {
        p.g = grade;
        p.d[grade - 1] = +isle[2];
      });
      setView('island');
      BayUI.mount(isle[3], grade, +isle[2]);
      return;
    }
    if (old) {
      const g = +old[1],
        d = +old[2];
      navigate(scoped(g, d, -1), true);
      return restoreOrStart(g, d, -1);
    }
    const match = hash.match(/^fish\/([1-6])\/([012])\/(mix|add|sub|mul|div)$/);
    if (match) {
      const g = +match[1],
        d = +match[2],
        f = ['add', 'sub', 'mul', 'div'].indexOf(match[3]);
      if (M.scopeOK(g, d, f)) return restoreOrStart(g, d, f);
    }
    const tier = hash.match(/^grade\/([1-6])$/);
    if (tier) {
      if (view === 'swim' || view === 'feedback') stash(true);
      s = null;
      started = null;
      feedback = null;
      focusOpen = false;
      return catalog(+tier[1], pref.d[+tier[1] - 1], true);
    }
    if (hash !== 'fishery' && hash !== '') navigate('fishery', true);
    home();
  }
  function restoreOrStart(g, d, f) {
    if (s && ['swim', 'feedback', 'paused'].includes(view)) stash(true);
    const a = S.active();
    if (!a || a.g !== g || a.d !== d || a.f !== f) {
      begin(g, d, f);
      return;
    }
    s = a;
    S.sync(s);
    BaySave.fish(s);
    BaySave.visit('fish', g, d);
    pref = S.prefs(p => {
      p.g = g;
      p.d[g - 1] = d;
      p.f[g - 1] = f;
    });
    feedback = null;
    if (s.hits.length === s.deck.length) {
      result();
      return;
    }
    showPond(s.paused);
  }
  function renderFish(row, def, n, style) {
    return '<button class="swimmer" data-pick="' + row + '" data-i="' + currentIndex + '" aria-label="捞得数 ' + M.fmt(n, style) + ' 的鱼"><span class="fish-image">' + fishImg(def.kind) + '</span><b>' + M.fmt(n, style) + '</b></button>';
  }
  function setEquation(pack, answer) {
    const field = document.getElementById('equation'),
      left = document.createElement('span'),
      right = document.createElement('span');
    left.textContent = M.text(pack);
    right.textContent = '＝ ' + answer;
    field.classList.toggle('long-fact', left.textContent.length + right.textContent.length >= 14);
    field.replaceChildren(left, ' ', right);
  }
  function showPond(startPaused = false) {
    setView('swim');
    document.title = '口算捞鱼 · ' + M.grades[s.g - 1] + ' · 研象科学园';
    document.body.dataset.view = 'swim';
    app.innerHTML = '<main class="fish-shell" id="main">' +
      mast(btn('bay-return', icon(0, 15) + ' 游戏港', 'pond-name back-bay'), '<span class="profile-name">' + roundLabel() + '</span><button class="round-f" data-act="pause" aria-label="暂停">' + icon(1, 18) + '</button>') +
      '<section class="water-window"><header class="math-head"><div class="round-hud"><span id="index-text"></span><span class="clock">' + icon(5, 14) + ' <span id="clock"></span></span></div>' +
      '<div class="quest-plaque">' + HarborEffects.target('目标 · 捞对得数') + '<h1 id="equation" aria-live="polite"></h1></div>' +
      '<div id="hint" role="status"></div></header>' +
      '<div id="pond" aria-label="鱼塘，点带有正确得数的鱼"><div class="water-lines" aria-hidden="true"></div><div class="bubbles" aria-hidden="true"><i></i><i></i><i></i></div>' +
      '<div id="swimmers"></div><div id="effects" aria-hidden="true"></div><div id="streak" role="status"></div></div>' +
      '<footer class="basket-bar"><span>鱼篓</span><div id="basket"></div></footer></section></main>';
    pond = document.getElementById('pond');
    if (window.ResizeObserver) {
      observer = new ResizeObserver(() => move(performance.now(), true));
      observer.observe(pond);
    }
    updateWave(!startPaused);
    if (startPaused) pause(false);
    animate();
  }
  function holes() {
    const n = s.deck.length;
    return Array.from({
      length: n
    }, (_, i) => {
      if (i >= s.hits.length) return '<i class="hole"></i>';
      const p = s.deck[i],
        choice = s.hits[i][0],
        ok = p[4 + choice] === M.value(p);
      return ok ? '<i class="filled">' + fishImg(F.school(s.seed, i)[choice].kind) + '</i>' : '<i class="empty-cast">·</i>';
    }).join('');
  }
  function updateWave(startClock = true) {
    if (s.hits.length === s.deck.length) {
      result();
      return;
    }
    view = 'swim';
    document.body.dataset.view = 'swim';
    currentIndex = s.hits.length;
    const pack = s.deck[currentIndex];
    swim = F.school(s.seed, currentIndex);
    document.getElementById('swimmers').innerHTML = swim.map((k, i) => renderFish(i, k, pack[i + 4], pack[3])).join('');
    fishEls = Array.from(app.querySelectorAll('[data-pick]'));
    pond.classList.remove('cast-good', 'cast-off');
    document.querySelectorAll('#effects .star-spray, #effects .net').forEach(el => el.remove());
    document.getElementById('index-text').textContent = (s.review ? '错题 ' : '第 ') + (currentIndex + 1) + ' / ' + s.deck.length + ' 网';
    setEquation(pack, '?');
    document.getElementById('basket').innerHTML = holes();
    document.getElementById('streak').textContent = '';
    const prev = currentIndex ? s.deck[currentIndex - 1] : null,
      wrong = prev && prev[4 + s.hits[currentIndex - 1][0]] !== M.value(prev);
    let hint = currentIndex === 0 ? '点鱼肚子上的得数，撒网。' : '';
    if (!S.available) hint = '当前浏览器仅保存本次游戏';
    if (wrong) hint = '刚才那网　' + M.text(prev) + ' ＝ ' + M.fmt(M.value(prev), prev[3]);
    document.getElementById('hint').textContent = hint;
    const now = performance.now();
    pond.dataset.wave = String(currentIndex);
    missWater = 0;
    feedback = null;
    started = startClock ? now : null;
    s.paused = !startClock;
    lastDraw = -1;
    lastSecond = -1;
    move(now, true);
    updateClock(now);
    S.save(s);
  }
  function move(now, measure = false) {
    if (!pond || !fishEls.length) return;
    if (measure || !bounds.w) {
      bounds = {
        w: pond.clientWidth,
        h: pond.clientHeight
      };
    }
    const liveMs = feedback ? feedback.age : elapsed(now);
    coords = swim.map(f => F.place(f, bounds.w, bounds.h, liveMs, pref.still || stillMedia.matches));
    coords.forEach((p, i) => {
      const e = fishEls[i];
      e.style.width = p.w + 'px';
      e.style.height = p.h + 'px';
      e.style.transform = 'translate(' + (p.x - p.w / 2) + 'px,' + (p.y - p.h / 2) + 'px)';
      e.style.setProperty('--direction', p.dir);
    });
    lastDraw = now;
  }
  function updateClock(now) {
    const total = S.stats(s).ms + (view === 'swim' ? elapsed(now) : 0),
      v = Math.floor(total / 1000);
    if (v !== lastSecond) {
      const out = document.getElementById('clock');
      if (out) out.textContent = v + ' 秒';
      lastSecond = v;
    }
  }
  function splash(x, y, cast) {
    const fx = document.getElementById('effects');
    if (!fx) return;
    const ring = document.createElement('i');
    ring.className = cast ? 'net' : 'ripple';
    ring.style.left = x + 'px';
    ring.style.top = y + 'px';
    fx.appendChild(ring);
    ring.addEventListener('animationend', () => ring.remove(), {
      once: true
    });
    while (fx.childElementCount > 4) fx.firstElementChild.remove();
  }
  function catchFish(pick, x, y) {
    if (view !== 'swim' || started === null || pick < 0 || pick > 2 || currentIndex !== s.hits.length) return;
    const now = performance.now(),
      age = Math.round(elapsed(now)),
      pack = s.deck[currentIndex],
      correct = M.value(pack),
      ok = pack[4 + pick] === correct;
    s.hits.push([pick, age]);
    s.pendingMs = 0;
    started = null;
    s.paused = false;
    S.save(s);
    S.sync(s);
    BaySave.fish(s);
    const stats = S.stats(s);
    view = 'feedback';
    document.body.dataset.view = 'feedback';
    feedback = {
      age,
      until: now + (ok ? 320 : 1050)
    };
    fishEls.forEach((el, i) => {
      el.setAttribute('aria-disabled', 'true');
      if (i === pick) el.classList.add(ok ? 'caught' : 'escaped');
      if (!ok && pack[4 + i] === correct) el.classList.add('correct-fish');
    });
    const p = coords[pick];
    splash(x ?? p.x, y ?? p.y, true);
    setEquation(pack, M.fmt(correct, pack[3]));
    pond.classList.add(ok ? 'cast-good' : 'cast-off');
    document.getElementById('basket').innerHTML = holes();
    const note = ok ? stats.chain >= 3 ? '连捞 ' + stats.chain + ' 条！' : '捞到了！' : '答案 ' + M.fmt(correct, pack[3]);
    document.getElementById('streak').textContent = note;
    document.getElementById('hint').textContent = '';
    live.textContent = note;
    HarborEffects.cast(ok, p, stats.chain);
    if (ok && stats.chain % 3 === 0) pond.classList.add('shoal');
  }
  function animate() {
    if (!frame && !document.hidden && (view === 'swim' || view === 'feedback')) frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    frame = 0;
    if (!document.hidden && view === 'swim') {
      if (now - lastDraw > 32) move(now);
      updateClock(now);
      if (now - lastStore > 1300) stash();
    } else if (!document.hidden && view === 'feedback' && now >= feedback.until) {
      pond.classList.remove('shoal');
      updateWave();
    }
    animate();
  }
  function pause(manual = true) {
    if (!s || !['swim', 'feedback'].includes(view)) return;
    if (s.hits.length === s.deck.length) {
      result();
      return;
    }
    stash(true);
    s.paused = true;
    S.save(s);
    feedback = null;
    view = 'paused';
    document.body.dataset.view = 'paused';
    HarborAudio.setScene('paused');
    const overlay = document.createElement('div');
    overlay.className = 'pause-cover';
    overlay.id = 'pause-cover';
    overlay.innerHTML = '<section class="pause-card" role="dialog" aria-modal="true" aria-labelledby="pause-title"><h2 id="pause-title">歇一会儿</h2><p>' + roundLabel() + '</p>' + btn('continue', icon(2, 16) + ' 继续捞鱼', 'primary-f') + soundBtn() + '<div class="pause-links">' + btn('still', pref.still ? '让鱼游动' : '让鱼停一停', 'subtle') + btn('bay-return', '回游戏港', 'subtle') + btn('change', '换年级', 'subtle') + '</div></section>';
    app.appendChild(overlay);
    app.querySelector('.fish-shell').inert = true;
    overlay.querySelector('[data-act="continue"]').focus({
      preventScroll: true
    });
    if (manual) live.textContent = '已暂停';
  }
  function resume() {
    if (view !== 'paused') return;
    document.getElementById('pause-cover')?.remove();
    app.querySelector('.fish-shell').inert = false;
    s.paused = false;
    showPond();
    // On a restored pause screen, Continue may be the first gesture in a new tab.
    HarborAudio.unlock();
  }
  function result() {
    const fresh = view === 'feedback' && !document.hidden;
    started = null;
    feedback = null;
    s.pendingMs = 0;
    s.paused = false;
    S.save(s);
    const b = S.sync(s),
      a = S.stats(s);
    setView('result');
    const tally = [0, 0, 0];
    for (let i = 0; i < s.hits.length; i++) {
      const k = s.hits[i][0];
      if (s.deck[i][4 + k] === M.value(s.deck[i])) tally[F.school(s.seed, i)[k].kind]++;
    }
    const wrong = a.wrong,
      marks = tally.map((v, i) => '<div class="fish-haul">' + fishImg(i) + '<small>' + F.names[i] + ' × ' + v + '</small></div>').join('');
    const record = b.best[s.f + 1];
    const target = wrong.length ? btn('review', '再捞错过的 ' + wrong.length + ' 条', 'second-f') : '';
    const recap = wrong.length ? '<details class="miss-list"><summary>看这轮错题</summary>' + wrong.map(q => '<p>' + M.text(q) + ' ＝ <b>' + M.fmt(M.value(q), q[3]) + '</b></p>').join('') + '</details>' : '';
    app.innerHTML = '<main id="main" class="start-shell result-shell">' + mast('<b class="brand"><i>≈</i> 口算渔湾</b>', soundBtn()) + '<section class="result-card"><div class="result-art' + (a.win ? ' landed' : '') + '"><img src="art/fish-cove.webp" alt="小海獭收网回船"></div><div class="result-content"><p class="eyebrow">' + roundLabel() + (s.review ? ' · 错题重练' : '') + '</p><h1>' + (!a.win ? '回来再试试' : a.win === s.deck.length ? '满载而归！' : '收网啦！') + '</h1><div class="result-numbers"><div><strong>' + a.win + ' / ' + s.deck.length + '</strong><small>捞对</small></div><div><strong>' + sec(a.ms) + '</strong><small>作答用时</small></div><div><strong>' + a.longest + '</strong><small>最长连中</small></div></div><div class="haul">' + marks + '</div>' + (record && !s.review ? '<p class="best">本档满分最快 ' + sec(record) + '</p>' : '') + '<div class="result-actions">' + btn('again', icon(2, 16) + ' 再玩一轮', 'primary-f') + target + '</div>' + (!s.review && BaySave.album().includes('fish') ? '<p class="card-earned">已收进口算渔湾明信片</p>' : '') + recap + btn('bay-return', '回游戏港', 'subtle') + btn('change', '换年级', 'subtle') + '</div></section></main>';
    document.title = '收网 · 口算渔湾 · 研象科学园';
    if (fresh) HarborEffects.arrive(a.win > 0);
    live.textContent = '本轮捞对 ' + a.win + ' 条';
  }
  function clickAction(el) {
    const a = el.dataset.act,
      v = Number(el.dataset.v);
    if (a === 'home' || a === 'change') {
      if (s && view === 'paused') {
        S.save(s);
      }
      navigate('fishery');
      home();
      return;
    }
    if (a === 'grade') {
      grade = v;
      focusOpen = false;
      catalog(v, pref.d[v - 1]);
      return;
    }
    if (a === 'focus-toggle') {
      focusOpen = !focusOpen;
      showTier(grade, focus);
      return;
    }
    if (a === 'focus') {
      pref = S.prefs(p => {
        p.f[grade - 1] = v;
      });
      showTier(grade, v);
      return;
    }
    if (a === 'tier') {
      catalog(grade, v, true);
      return;
    }
    if (a === 'resume-home') {
      const r = S.active();
      if (r) {
        s = r;
        navigate(scoped(s.g, s.d, s.f));
        S.sync(s);
        showPond();
      }
      return;
    }
    if (a === 'quick') {
      const r = S.active();
      if (r) begin(r.g, r.d, r.f);
      return;
    }
    if (a === 'bay-return' && s) {
      focusOpen = false;
      catalog(s.g, s.d);
      return;
    }
    if (a === 'choose-game' || a === 'skill-drill') {
      playMode(el.dataset.mode, el.dataset.skill);
      return;
    }
    if (a === 'bay-resume') {
      const last = BaySave.last();
      if (last && last.m !== 'fish') {
        grade = last.g;
        pref = S.profile();
        BayUI.prepare(last.m, last.g, last.d);
        navigate(BayUI.route(last.g, last.d, last.m).slice(1));
        stateURL();
      }
      return;
    }
    if (a === 'pause') {
      pause();
      return;
    }
    if (a === 'continue') {
      resume();
      return;
    }
    if (a === 'again') {
      begin(s.g, s.d, s.f);
      return;
    }
    if (a === 'review') {
      begin(s.g, s.d, s.f, S.stats(s).wrong);
      return;
    }
    if (a === 'sound' || a === 'music') {
      pref = S.prefs(p => { p[a] = !p[a]; });
      HarborAudio.toggle(el, pref);
      return;
    }
    if (a === 'still') {
      pref = S.prefs(p => {
        p.still = !p.still;
      });
      el.textContent = pref.still ? '让鱼游动' : '让鱼停一停';
    }
  }
  document.addEventListener('click', e => {
    if (e.target.closest('.skip')) {
      e.preventDefault();
      const main = document.getElementById('main');
      main?.setAttribute('tabindex', '-1');
      main?.focus();
      return;
    }
    const b = e.target.closest('[data-act]');
    if (b) {
      clickAction(b);
      return;
    }
    const f = e.target.closest('[data-pick]');
    if (f && e.detail === 0 && +f.dataset.i === currentIndex) catchFish(+f.dataset.pick);
  });
  document.addEventListener('pointerdown', e => {
    if (view !== 'swim' || !pond?.contains(e.target) || e.button !== 0 || !e.isPrimary) return;
    const r = pond.getBoundingClientRect(),
      x = e.clientX - r.left,
      y = e.clientY - r.top;
    hold = {
      id: e.pointerId,
      i: currentIndex,
      x,
      y,
      pick: F.hit(coords, x, y)
    };
  });
  document.addEventListener('pointercancel', () => {
    hold = null;
  });
  document.addEventListener('pointerup', e => {
    if (!hold || hold.id !== e.pointerId) return;
    const h = hold;
    hold = null;
    if (view !== 'swim' || h.i !== currentIndex) return;
    const r = pond.getBoundingClientRect(),
      x = e.clientX - r.left,
      y = e.clientY - r.top;
    const pick = h.pick >= 0 && Math.hypot(x - h.x, y - h.y) < 16 ? h.pick : F.hit(coords, x, y);
    if (pick >= 0) {
      e.preventDefault();
      catchFish(pick, x, y);
    } else if (x >= 0 && x <= r.width && y >= 0 && y <= r.height) {
      splash(x, y, false);
      if (++missWater >= 2) document.getElementById('hint').textContent = '直接点鱼身上的数字。';
    }
  });
  document.addEventListener('keydown', e => {
    if (e.repeat && (['Enter', ' '].includes(e.key) || /^[123]$/.test(e.key))) {
      e.preventDefault();
      return;
    }
    if (view === 'swim' && /^[123]$/.test(e.key)) {
      e.preventDefault();
      catchFish(+e.key - 1);
    }
    if (e.key === 'Escape' || e.key.toLowerCase() === 'p') {
      if (view === 'swim' || view === 'feedback') {
        e.preventDefault();
        pause();
      } else if (view === 'paused') {
        e.preventDefault();
        resume();
      }
    }
    if (view === 'paused' && e.key === 'Tab') {
      const items = Array.from(document.querySelectorAll('#pause-cover button'));
      if (e.shiftKey && document.activeElement === items[0]) {
        e.preventDefault();
        items.at(-1).focus();
      } else if (!e.shiftKey && document.activeElement === items.at(-1)) {
        e.preventDefault();
        items[0].focus();
      }
    }
  });
  const suspend = () => {
    if (view === 'swim' || view === 'feedback') pause(false);else stash(true);
  };
  window.addEventListener('hashchange', stateURL);
  window.addEventListener('pagehide', suspend);
  window.addEventListener('pageshow', e => {
    if (e.persisted) {
      stateURL();
      if (view === 'swim') pause(false);
    }
  });
  window.addEventListener('resize', () => move(performance.now(), true));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) suspend();
  });
  document.addEventListener('freeze', suspend);
  function enterGame() {
    S.connect();
    pref = S.profile();
    HarborAudio.settings(pref);
    stateURL();
    animate();
  }
  if (document.readyState === 'complete') enterGame();else window.addEventListener('load', enterGame, {
    once: true
  });
})();
