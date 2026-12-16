(() => {
  'use strict';

  const B = Bay,
    S = BaySave;
  const app = document.getElementById('app'),
    live = document.getElementById('live');
  let round = null,
    task = null,
    pointer = null,
    guard = 0;
  let dragEnded = -Infinity,
    buttonPress = null,
    activatedButton = null;
  const invitations = {
    marks: '点航线，给船放浮标',
    hop: '从小旗出发，找落点',
    units: '换好航道单位再下锚',
    decimal: '在小数之间下锚',
    fraction: '让船停在分数上',
    percent: '百分数落在哪一格？',
    signed: '越过零点放浮标',
    plant: '种下一片珊瑚',
    rows: '把珊瑚排成行列',
    mirror: '补上镜中的另一半',
    area: '圈一片合适的花圃',
    fence: '用定长围栏围花圃',
    patch: '种满花圃的几分之几',
    views: '看两个侧影搭礁塔',
    volume: '让礁塔的轮廓和体积都对上',
    split: '把货分给红蓝两船',
    difference: '让一条船比另一条多',
    times: '装出成倍的箱数',
    move: '倒推出发时的货量',
    share: '给红船分到指定份额',
    equation: '按等量关系给两船装货',
    ratio: '按比分给红蓝两船',
    arrival: '调运后刚好达到目标比',
    tally: '数一数，画出渔获',
    scale: '看图例画渔获',
    mean: '把几天的水位拉平',
    trend: '找到变化最大的一段',
    compare: '补上下午的三根柱子',
    circle: '把渔获圆图画成柱图',
    whole: '用一类鱼还原整张图',
    hour:'把时针拨到整点',minute:'拨动指针看时间',span:'算算几点到港',reverse:'倒推开船时间',
    convert:'把分钟变成时和分',daytime:'跨过午夜调时间',
    coin:'凑出刚好的钱',change:'帮店长找零',bundle:'凑够货款',bill:'一起买要付多少',
    price:'找出每件的价钱',saving:'算算能不能满减',discount:'打折后付多少',
    bond:'挑数字凑出得数',sign:'补一补运算符',factor:'找两个数相乘',precedence:'拼出混合算式',
    group:'移动括号改顺序',equiv:'拼出等值分数',reduce:'约成最简分数',
    locate:'点海图找位置',path:'看箭头找终点',shift:'平移小岛',rotate:'转动海图找位置',
    vector:'按坐标找到宝藏',mapscale:'按比例尺找位置',
    repeat:'补齐一串彩珠',step:'找找相差多少',missing:'接着排两串数',multiple:'找倍数捡珍珠',
    common:'给两组数找伙伴',chance:'按机会配彩珠'
  };
  function route(g, d, m) {
    return '#isle/' + g + '/' + d + '/' + m;
  }
  function cards(g, d, focus) {
    const order = g <= 2 ? ['fish', 'reef', 'buoy', 'dock', 'radio'] : g <= 4 ? ['reef', 'buoy', 'dock', 'radio', 'fish'] : g === 5 ? ['reef', 'radio', 'dock', 'buoy', 'fish'] : ['dock', 'reef', 'radio', 'buoy', 'fish'];
    return order.concat(['clock','shop','craft','compass','pearl']).map(m => {
      const cfg = B.modes[m];
      const skills = m === 'fish' ? [] : B.skills(m, g, d);
      const caption = m === 'fish' ? focus < 0 ? '算出得数，点鱼撒网' : FishMath.opNames[focus] + '快练' : invitations[skills[0]];
      const existing = m === 'fish' ? FishSave.active() : S.read(m);
      const pending = existing && existing.g === g && existing.d === d && (m === 'fish' ? existing.f === focus && existing.hits.length < existing.deck.length : existing.phase !== 'end');
      return '<button class="island-card ' + cfg.theme + '" data-act="choose-game" data-mode="' + m + '">' + B.img(cfg.art, '', 'card-art') + '<span class="card-copy"><b>' + cfg.name + '</b><small>' + caption + '</small></span>' + (pending ? '<span class="saved-dot">继续</span>' : '') + '</button>';
    }).join('');
  }
  function trail(g, d) {
    const book = S.loadBook(g, d),
      entries = [];
    for (const [id, name] of Object.entries(B.names)) {
      const e = S.evidence(book, id),
        n = e.slice(0, 5).reduce((a, b) => a + b, 0);
      if (!n) continue;
      const m = Object.keys(B.modes).find(m => m!=='fish' && B.skills(m, g, d).includes(id)) || 'fish';
      const history = [e[0] ? '独立 ' + e[0] : '', e[1] ? '改后 ' + e[1] : '', e[2] ? '提示后 ' + e[2] : '', e[3] ? '示范 ' + e[3] : '', e[4] ? '错网 ' + e[4] : ''].filter(Boolean).join(' · ');
      const diagnostic = e[6] && S.diagnostics[e[6]] ? '曾卡在' + S.diagnostics[e[6]] : '';
      entries.push('<li><div><b>' + name + '</b><small>' + history + '</small>' + (diagnostic ? '<small>' + diagnostic + '</small>' : '') + '</div><button data-act="skill-drill" data-mode="' + m + '" data-skill="' + id + '">再练</button></li>');
    }
    return '<details class="skill-trail"><summary>练习足迹</summary>' + (entries.length ? '<p>' + FishMath.grades[g - 1] + ' · ' + FishMath.tiers[d] + '</p><ul>' + entries.join('') + '</ul>' : '<p>玩过一站，这里就会留下记录。</p>') + '</details>';
  }
  function album() {
    const found = S.album();
    const stamps = Object.entries(B.modes).map(([m, c]) => '<figure class="postmark ' + (found.includes(m) ? 'collected' : 'waiting') + '">' + B.img(c.art, '') + '<figcaption>' + c.name + (found.includes(m) ? ' ✓' : '') + '</figcaption></figure>').join('');
    return '<details class="skill-trail port-album"><summary>海港明信片　' + found.length + ' / ' + Object.keys(B.modes).length + '</summary><p>每个码头玩完一趟，就带回一张明信片。</p><div class="postmark-grid">' + stamps + '</div></details>';
  }
  function prepare(m, g, d, id) {
    if (id && B.skills(m, g, d).includes(id)) S.start(m, g, d, [id], S.read(m));else S.open(m, g, d, true);
  }
  function mount(m, g, d) {
    pointer = null;
    dragEnded = -Infinity;
    buttonPress = activatedButton = null;
    guard = 0;
    round = S.open(m, g, d);
    task = S.current(round);
    screen(true);
  }
  function leave() {
    if (pointer && round) S.save(round);
    pointer = null;
    round = null;
    task = null;
  }
  function menuLink() {
    return '<a class="back-bay" href="#bay/' + round.g + '/' + round.d + '"><span aria-hidden="true">‹</span> 游戏港</a>';
  }
  function mast() {
    const heading = FishMath.grades[round.g - 1] + ' · ' + FishMath.tiers[round.d];
    return '<header class="bay-mast">' + menuLink() + '<span>' + heading + '</span>' + HarborAudio.controls() + '</header>';
  }
  function sceneMessage(preferHint = false) {
    if (round.phase === 'play') {
      if (round.hint && (preferHint || !round.showError)) return HarborEffects.note('hint', round.m, task.hint);
      if (!round.showError) return '';
    }
    const j = B.handlers[round.m].judge(task, round.board);
    const state = round.phase === 'demo' ? 'demo' : j.ok ? 'success' : j.code === 'unset' ? 'unset' : 'retry';
    return HarborEffects.note(state, round.m, j.text);
  }
  function controls() {
    const done = round.phase !== 'play', last = round.i + 1 === round.cards.length;
    const main = done ? B.keyButton('next', '', last ? '收下航行记录' : '去下一站　→', 'class="dock-primary"')
      : B.keyButton('submit', '', task.confirm, 'class="dock-primary"');
    const helper = done ? '' : round.errors >= 2 ? B.keyButton('demo', '', '看示范', 'class="dock-link"')
      : B.keyButton('hint', '', '小提示', 'class="dock-link"');
    return '<div class="station-actions">' + main + helper + '</div>' +
      (!FishSave.available ? '<small class="offline-note">当前浏览器只保存本次游戏</small>' : '');
  }
  function updateSignal(preferHint = false) {
    HarborEffects.clearBurst();
    document.getElementById('station-signal').innerHTML = sceneMessage(preferHint);
  }
  function goal() {
    const transfer = round.m === 'dock' && task.transfer;
    const words = task.prompt.replace(/−?\d+(?:\.\d+)?(?:\/\d+)?%?|向[左右]|下降|上升/g, '<em>$&</em>');
    return '<div class="station-title quest-plaque">' + HarborEffects.target(transfer ? '到港目标' : '本关目标') +
      '<h1>' + words + '</h1>' +
      (transfer ? '<div class="transfer-ticket">' + task.context + '</div>' : '') + '</div>';
  }
  function result() {
    document.body.dataset.view = 'isle-result';
    document.title = B.modes[round.m].name + ' · 收航 · 研象科学园';
    const counts = [0, 0, 0, 0];
    round.results.forEach(o => counts[o[0]]++);
    const lines = round.results.map(([method, errors, diag], i) => {
      const id = round.cards[i][0];
      return '<li data-method="' + method + '"><b>' + B.names[id] + '</b><span>' + S.outcomes[method] + (errors ? ' · 试错 ' + errors + ' 次' : '') + '</span></li>';
    }).join('');
    const repeat = round.results.some(o => o[0] > 0);
    app.innerHTML = '<main class="bay-shell station-results" id="main">' + mast() + '<section class="station-card"><div class="station-postcard' + (counts[3] === round.results.length ? ' watched' : '') + '">' + B.img(B.modes[round.m].art) + '<strong>' + B.modes[round.m].name + '</strong></div><div class="arrival-content"><h1>这一趟靠岸啦！</h1><p>走完 ' + round.cards.length + ' 站 · 独立完成 ' + counts[0] + ' 站</p><p class="card-earned">集到「' + B.modes[round.m].name + '」明信片</p><ul class="station-outcomes">' + lines + '</ul><div class="station-actions">' + (repeat ? B.keyButton('practice', '', '再练刚卡住的', 'class="dock-primary"') : '') + B.keyButton('again', '', '再航行一趟', 'class="' + (repeat ? 'dock-secondary' : 'dock-primary') + '"') + '</div>' + menuLink() + '</div></section></main>';
  }
  function screen(scroll = false) {
    if (!round) return;
    HarborAudio.setScene(round.phase === 'end' ? 'harbor' : round.m);
    if (scroll) live.textContent = '';
    if (round.phase === 'end') {
      result();
      if (scroll) window.scrollTo(0, 0);
      return;
    }
    const m = B.modes[round.m],
      done = round.phase !== 'play';
    document.body.dataset.view = 'isle';
    document.title = m.name + ' · ' + FishMath.grades[round.g - 1] + ' · 研象科学园';
    const badge = round.cards.map((c, i) => '<i class="' + (i < round.i || i === round.i && done ? 'visited' : i === round.i ? 'current' : '') + '"></i>').join('');
    app.innerHTML = '<main id="main" class="bay-shell station-shell ' + m.theme + '" data-mode="' + round.m + '">' + mast() +
      '<section class="station-card"><div class="station-postcard">' + B.img(m.art) +
      '<strong>' + m.name + '</strong><div class="station-counter">第 ' + (round.i + 1) + ' / ' + round.cards.length + ' 站' +
      '<div class="station-progress" aria-hidden="true">' + badge + '</div></div>' +
      '<div id="station-signal" role="status">' + sceneMessage() + '</div></div>' +
      '<div class="station-inner">' + goal() +
      '<div class="play-stage"><div id="bay-board">' + B.handlers[round.m].render(task, round.board, done) +
      '</div><div id="stage-effect" aria-hidden="true"></div></div>' +
      '<div id="station-controls">' + controls() + '</div></div></section></main>';
    if (!done && round.showError) HarborEffects.focus(round, task);
    if (scroll) window.scrollTo(0, 0);
  }
  // Touch browsers keep tracking the original element until release. Updating its
  // attributes in place lets a child drag a piece and immediately tap the next control.
  function updateChildren(parent, snapshot) {
    for (let i = 0; i < snapshot.childNodes.length; i++) {
      const next = snapshot.childNodes[i];
      const node = parent.childNodes[i];
      if (!node) {
        parent.append(next.cloneNode(true));
      } else if (!node.isEqualNode(next)) {
        if (node.nodeName !== next.nodeName || node.namespaceURI !== next.namespaceURI) {
          node.replaceWith(next.cloneNode(true));
        } else if (node.nodeType !== Node.ELEMENT_NODE) {
          node.nodeValue = next.nodeValue;
        } else {
          for (const name of node.getAttributeNames()) {
            if (!next.hasAttribute(name)) node.removeAttribute(name);
          }
          for (const attr of next.attributes) {
            if (node.getAttribute(attr.name) !== attr.value) node.setAttribute(attr.name, attr.value);
          }
          updateChildren(node, next);
        }
      }
    }
    while (parent.childNodes.length > snapshot.childNodes.length) parent.lastChild.remove();
  }
  function afterEdit(saveNow = true, focusSelector = null) {
    const clearError = round.showError;
    if (clearError) HarborEffects.clearFocus();
    round.showError = false;
    const board = document.getElementById('bay-board');
    if (!board) return;
    const snapshot = document.createElement('template');
    snapshot.innerHTML = B.handlers[round.m].render(task, round.board, false);
    updateChildren(board, snapshot.content);
    if (clearError) updateSignal();
    if (focusSelector) board.querySelector(focusSelector)?.focus({
      preventScroll: true
    });
    if (saveNow) S.save(round);
  }
  function edited(value, saveNow = true, focusSelector = null) {
    if (JSON.stringify(value) === JSON.stringify(round.board)) return;
    round.board = value;
    afterEdit(saveNow, focusSelector);
    HarborAudio.play('move');
  }
  function cell(i, level, saveNow, keyboard = false) {
    if (!Number.isInteger(i) || i < 0 || i >= round.board.length || task.locked.includes(i)) return;
    const a = round.board.slice();
    a[i] = level;
    edited(a, saveNow, keyboard ? '[data-b="cell"][data-val="' + i + '"]' : null);
  }
  function channel(el) {
    const type = el.dataset.control;
    if (!type) return null;
    const column = Number(el.dataset.col),
      vertical = type === 'column' || type === 'mean';
    const max = type === 'axis' ? task.n : type === 'cargo' ? task.total : task.max;
    const selector = '[data-control="' + type + '"]' + (type === 'column' ? '[data-col="' + column + '"]' : '');
    return {
      type,
      column,
      max,
      vertical,
      selector,
      track: el.querySelector('[data-track]') || el
    };
  }
  function onRange(c, n, saveNow, keyboard = false) {
    n = B.limit(n, 0, c.max);
    if (c.type === 'column') {
      const a = round.board.slice();
      a[c.column] = n;
      edited(a, saveNow, keyboard ? c.selector : null);
    } else edited(n, saveNow, keyboard ? c.selector : null);
  }
  function pointValue(c, x, y) {
    const r = c.track.getBoundingClientRect();
    if (c.vertical) return Math.round((1 - (y - r.top) / r.height) * c.max);
    let distance = x - r.left;
    if (c.grip) {
      // While carrying a piece keep the grab offset. When dropped on the ruler,
      // use the tick under the fingertip, even when the boat was grabbed at its edge.
      const moved = Math.hypot(x - c.grip.x, y - c.grip.y) > 5;
      const onRuler = Math.abs(y - (r.top + r.height / 2)) <= 7;
      if (!moved || !onRuler) distance -= c.grip.offset;
    }
    return Math.round(distance / r.width * c.max);
  }
  function setDial(e) {
    const rect=pointer.face.getBoundingClientRect();
    if(!rect.width||!rect.height)return;
    const x=(e.clientX-rect.left)/rect.width-.5,y=(e.clientY-rect.top)/rect.height-.5;
    edited(B.handlers.clock.point(task,round.board,x,y),false);
  }
  app.addEventListener('pointerdown', e => {
    if (!round || round.phase !== 'play' || !e.isPrimary || e.button !== 0) return;
    buttonPress = activatedButton = null;
    if (e.target.closest('#bay-board')) HarborEffects.clearBurst();
    // Some mobile browsers suppress the next native click immediately after a drag.
    const button = e.target.closest('button[data-b]:not([data-b="cell"]):enabled, a.back-bay');
    if (button && e.pointerType === 'touch' && performance.now() - dragEnded < 500) {
      buttonPress = {
        button,
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY
      };
    }
    const el = e.target.closest('[data-control],[data-b="cell"],[data-mx-clock]');
    if (!el || !el.closest('#bay-board') || el.disabled) return;
    e.preventDefault();
    const board = document.getElementById('bay-board');
    board.setPointerCapture?.(e.pointerId);
    if (el.hasAttribute('data-mx-clock') && round.m==='clock') {
      pointer={id:e.pointerId,face:el};
      setDial(e);
    } else if (el.dataset.control) {
      const c = channel(el);
      if (c.type === 'axis') {
        el.focus({preventScroll:true});
        const grip = e.target.closest('[data-axis-grip]');
        if (grip) {
          // Keep a grab near the edge of the boat on its current tick.
          const r = c.track.getBoundingClientRect();
          const tick = grip.dataset.axisGrip === 'start' ? task.marker : round.board ?? task.marker ?? 0;
          c.grip = {x:e.clientX, y:e.clientY, offset:e.clientX - (r.left + tick / c.max * r.width)};
        }
      }
      pointer = {
        id: e.pointerId,
        c
      };
      onRange(c, pointValue(c, e.clientX, e.clientY), false);
    } else {
      const i = Number(el.dataset.val),
        level = task.stack ? (round.board[i] + 1) % 4 : 1 - round.board[i];
      pointer = {
        id: e.pointerId,
        level,
        seen: new Set([i])
      };
      cell(i, level, false);
    }
    pointer.startX = e.clientX;
    pointer.startY = e.clientY;
  });
  app.addEventListener('pointermove', e => {
    if (!pointer || !round || e.pointerId !== pointer.id) return;
    if (pointer.face) return setDial(e);
    if (pointer.c) {
      const c = pointer.c;
      onRange(c, pointValue(c, e.clientX, e.clientY), false);
      return;
    }
    if (task.stack) return;
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-b="cell"]');
    if (el && !el.disabled) {
      const i = Number(el.dataset.val);
      if (!pointer.seen.has(i)) {
        pointer.seen.add(i);
        cell(i, pointer.level, false);
      }
    }
  });
  const release = e => {
    if (buttonPress && buttonPress.id === e.pointerId) {
      const press = buttonPress;
      buttonPress = null;
      if (e.type === 'pointerup' && Math.hypot(e.clientX - press.x, e.clientY - press.y) < 10 && press.button.contains(document.elementFromPoint(e.clientX, e.clientY))) {
        activatedButton = press.button;
        press.button.click();
      }
    }
    if (!pointer || !round || pointer.id !== e.pointerId) return;
    // Some touch screens deliver the last position only on release.
    if (e.type === 'pointerup' && pointer.face) {
      setDial(e);
    } else if (e.type === 'pointerup' && pointer.c) {
      const c = pointer.c;
      onRange(c, pointValue(c, e.clientX, e.clientY), false);
    } else if (e.type === 'pointerup' && !task.stack && pointer.seen) {
      const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-b="cell"]');
      if (el && !el.disabled) cell(Number(el.dataset.val), pointer.level, false);
    }
    if (e.type === 'pointerup' && e.pointerType === 'touch' && Math.hypot(e.clientX - pointer.startX, e.clientY - pointer.startY) >= 8) dragEnded = performance.now();
    pointer = null;
    S.save(round);
  };
  app.addEventListener('pointerup', release);
  app.addEventListener('pointercancel', release);
  app.addEventListener('click', e => {
    if (e.isTrusted && e.detail > 0 && activatedButton?.contains(e.target)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      activatedButton = null;
    }
  }, true);
  window.addEventListener('pagehide', () => {
    if (pointer && round) S.save(round);
    pointer = null;
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && pointer && round) {
      S.save(round);
      pointer = null;
    }
  });
  app.addEventListener('keydown', e => {
    if (!round || round.phase !== 'play') return;
    const el = e.target.closest('[data-control]');
    if (!el) return;
    const c = channel(el),
      v = c.type === 'column' ? round.board[c.column] : round.board ?? (c.type === 'axis' ? task.marker ?? 0 : 0);
    const keys = {
      ArrowRight: v + 1,
      ArrowUp: v + 1,
      ArrowLeft: v - 1,
      ArrowDown: v - 1,
      Home: 0,
      End: c.max
    };
    if (Object.hasOwn(keys, e.key)) {
      e.preventDefault();
      onRange(c, keys[e.key], true, true);
    }
  });
  function submit() {
    if (round.phase !== 'play') return;
    const judgement = B.handlers[round.m].judge(task, round.board);
    live.textContent = judgement.text;
    if (judgement.ok) {
      S.finish(round);
      guard = performance.now() + 260;
      screen();
      HarborEffects.station('success', round, task);
      return;
    }
    if (judgement.code !== 'unset' && round.lastTry !== JSON.stringify(round.board)) {
      round.errors++;
      round.diag = judgement.code;
      round.lastTry = JSON.stringify(round.board);
    }
    round.showError = true;
    S.save(round);
    updateSignal();
    document.getElementById('station-controls').innerHTML = controls();
    HarborEffects.station(judgement.code === 'unset' ? 'unset' : 'retry', round, task);
  }
  app.addEventListener('click', e => {
    const el = e.target.closest('[data-b]');
    if (!round || !el) return;
    const cmd = el.dataset.b,
      v = Number(el.dataset.val);
    if (cmd === 'next' && performance.now() >= guard) {
      S.next(round);
      task = S.current(round);
      screen(true);
      if (round.phase === 'end') HarborEffects.arrive(round.results.some(r => r[0] !== 3));
      return;
    }
    if (cmd === 'again' || cmd === 'practice') {
      const old = round,
        ids = cmd === 'practice' ? old.cards.filter((c, i) => old.results[i]?.[0] > 0).map(c => c[0]) : [];
      round = S.start(old.m, old.g, old.d, ids, old);
      task = S.current(round);
      guard = 0;
      screen(true);
      return;
    }
    if (round.phase !== 'play') return;
    if (cmd === 'extra') {
      const board = B.handlers[round.m].move?.(task, round.board, el.dataset.val);
      if (board) edited(board, true, e.detail === 0 ? '[data-b="extra"][data-val="' + el.dataset.val + '"]' : null);
      return;
    }
    if (cmd === 'submit') submit();
    if (cmd === 'hint') {
      round.hint = true;
      S.save(round);
      updateSignal(true);
      live.textContent = task.hint;
    }
    if (cmd === 'demo' && round.errors >= 2) {
      round.board = B.handlers[round.m].solution(task);
      S.finish(round, true);
      guard = performance.now() + 260;
      screen();
      live.textContent = '示范　' + B.handlers[round.m].judge(task, round.board).text;
      HarborEffects.station('demo', round, task);
    }
    if (cmd === 'segment') edited(v, true, e.detail === 0 ? '[data-b="segment"][data-val="' + v + '"]' : null);
    if (cmd === 'cargo') edited(B.limit(round.board + v, 0, task.total), true, e.detail === 0 ? '[data-b="cargo"][data-val="' + v + '"]' : null);
    if (cmd === 'cell' && e.detail === 0) cell(v, task.stack ? (round.board[v] + 1) % 4 : 1 - round.board[v], true, true);
  });
  globalThis.BayUI = {
    cards,
    trail,
    album,
    prepare,
    mount,
    leave,
    route
  };
})();
