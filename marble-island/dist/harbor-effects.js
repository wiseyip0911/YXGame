window.HarborEffects = (() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const cheers = { buoy:'停准啦！', reef:'好手艺！', dock:'到港啦！', radio:'发送成功！',clock:'对准啦！',shop:'刚刚好！',craft:'拼好啦！',compass:'找到了！',pearl:'收集成功！' };
  const art = { success:'art/bay-cheer.webp', retry:'art/bay-retry.webp' };
  for (const src of [...Object.values(art), 'art/target-flag.webp', 'art/quest-wood.webp', 'art/silk-win.webp', 'art/silk-retry.webp']) {
    const img = new Image();
    img.src = src;
    img.decode?.().catch(() => {});
  }

  function target(label) {
    return '<div class="goal-flag"><img src="art/target-flag.webp" alt="" draggable="false">' +
      '<span>' + label + '</span></div>';
  }

  // Keep the actual clue inside the illustration, including on a restored game.
  function note(state, mode, message) {
    const title = { success:cheers[mode], retry:'再试试', demo:'示范', unset:'先选一选', hint:'小提示' }[state];
    const img = art[state] ? '<img class="otter" src="' + art[state] + '" alt="" draggable="false">' : '';
    return '<div class="' + (state === 'hint' ? 'station-hint' : 'station-note') + ' ' + state + '">' + img +
      '<div class="speech"><b>' + title + '</b>' + message + '</div></div>';
  }

  function clearBurst() {
    document.getElementById('stage-effect')?.replaceChildren();
    document.getElementById('station-signal')?.classList.remove('bursting');
  }

  // The feedback layer belongs to the board, never to the viewport or action bar.
  // Discard just this reaction when it expires, even after a second fast attempt.
  function burst(state, mode) {
    const host = document.getElementById('stage-effect');
    const signal = document.getElementById('station-signal');
    const win = state === 'success';
    const mark = document.createElement('div');
    mark.className = 'verdict ' + state;
    mark.innerHTML = '<div class="verdict-art"><img src="' + art[state] + '" alt="">' +
      '<strong class="ribbon">' + (win ? cheers[mode] : '再试试！') + '</strong></div>';
    signal.classList.add('bursting');
    host.replaceChildren(mark);
    setTimeout(() => {
      if (host.firstElementChild !== mark) return;
      mark.remove();
      signal.classList.remove('bursting');
    }, reduced.matches ? 560 : win ? 1090 : 880);
  }

  // Use board coordinates, independent of the viewport and the pointer capture target.
  function spray(host, x, y, style, count, size) {
    if (!host || reduced.matches) return;
    const group = document.createElement('div');
    group.setAttribute('aria-hidden', 'true');
    group.className = 'star-spray ' + style;
    group.style.left = x + 'px';
    group.style.top = y + 'px';
    for (let i = 0; i < count; i++) {
      const bit = document.createElement('i');
      const angle = (i + .12) * Math.PI * 2 / count;
      const distance = size * (.72 + (i * 7 % 13) / 25);
      bit.style.setProperty('--dx', Math.round(distance * Math.cos(angle)) + 'px');
      bit.style.setProperty('--dy', Math.round(distance * Math.sin(angle) * .76 - size * (style === 'reward' ? .02 : .18)) + 'px');
      bit.style.setProperty('--spin', ((i % 2 ? -1 : 1) * (45 + i * 21 % 130)) + 'deg');
      bit.style.setProperty('--delay', (i % 4) * .026 + 's');
      group.appendChild(bit);
    }
    group.onanimationend = e => { if (e.target === group) group.remove(); };
    host.appendChild(group);
  }

  function clearFocus() {
    document.querySelectorAll('.try-here').forEach(el => {
      el.classList.remove('try-here');
      delete el.dataset.nudge;
      delete el.dataset.tight;
    });
  }
  function focus(round, task) {
    const board = round.board;
    const code = Bay.handlers[round.m].judge(task, board).code;
    if (code === 'unset') return;
    let target;
    if (round.m === 'buoy') {
      target = '.sailing-boat';
    } else if (round.m === 'reef') {
      target = { front:'.silhouette:first-child', side:'.silhouette:nth-child(2)', hidden:'.isometric' }[code] || '.garden-grid';
    } else if (round.m === 'dock') {
      if (code === 'empty') target = task.transfer > 0 ? '.cargo-boat.red' : '.cargo-boat.blue';
      else if (code === 'before' || code === 'arrival') target = '.transfer-ticket';
      else if (code === 'base' && task.base === 'blue') target = '.cargo-boat.blue';
      else target = '.boat-pair';
    } else if (Bay.handlers[round.m].move) {
      target = '.mx-play';
    } else if (Array.isArray(board)) {
      const col = board.findIndex((v,i) => v !== task.goal[i]);
      target = code === 'category' ? '.bar-hit[data-col="' + col + '"]' : '.record-key';
    } else {
      target = task.id === 'trend' ? '.trend-hits [aria-pressed="true"]' : '.mean-line';
    }
    const el = document.querySelector(target);
    if (!el) return;
    el.classList.add('try-here');
    if (round.m === 'buoy' && ['low','high','direction'].includes(code)) {
      el.dataset.nudge = board < task.aim ? 'right' : 'left';
      const water = el.closest('.buoy-scene').getBoundingClientRect(), boat = el.getBoundingClientRect();
      if ((board < task.aim ? water.right - boat.right : boat.left - water.left) < 45) el.dataset.tight = '';
    }
  }

  function station(state, round, task) {
    const result = document.querySelector('.station-note');
    result.classList.add('react');
    clearFocus();
    if (state === 'success') {
      const board = document.getElementById('bay-board');
      const anchor = board.querySelector('.sailing-boat,.garden-grid,.boat-pair,.chart-frame,.trend-chart') || board;
      const host = round.m === 'buoy' ? board.querySelector('.buoy-scene') : board;
      const a = anchor.getBoundingClientRect(), b = host.getBoundingClientRect();
      const reach = Math.min(165, b.width * .39, b.height * .59);
      spray(host, a.x - b.x + a.width / 2, a.y - b.y + a.height / 2, 'reward', 20, reach);
      HarborAudio.play('win');
    } else if (state === 'retry') {
      focus(round, task);
      HarborAudio.play('retry');
    } else HarborAudio.play('hint');
    if (state === 'retry' || state === 'success') burst(state, round.m);
  }

  function cast(ok, p, chain) {
    const combo = ok && chain % 3 === 0;
    // Float the ribbon in the gap next to this catch, clear of all three answers.
    const pond = document.getElementById('pond'), label = document.getElementById('streak');
    label.style.setProperty('--catch-x', (p.x / pond.clientWidth * 100) + '%');
    label.style.setProperty('--catch-y', p.y < pond.clientHeight * .51 ? '34.5%' : '65.5%');
    // On narrow screens keep the mark on the inward side of each fish.
    document.querySelectorAll('.caught, .correct-fish, .escaped').forEach(fish => {
      const box = fish.querySelector('b').getBoundingClientRect();
      const edge = fish.closest('#pond').getBoundingClientRect().right;
      if (edge - box.right < 38) fish.classList.add('mark-left');
    });
    spray(document.getElementById('effects'), p.x, p.y, ok ? 'catch' : 'bubbles-out',
      combo ? 18 : ok ? 11 : 7, combo ? 107 : ok ? 82 : 64);
    HarborAudio.play(ok ? 'catch' : 'retry', chain);
  }
  function arrive(celebrate) {
    const card = document.querySelector('.station-results .station-postcard,.result-art');
    if (!card || document.hidden) return;
    card.classList.add('arriving');
    if (celebrate) {
      const w = card.clientWidth;
      for (const side of [.23, .77]) spray(card, w * side, card.clientHeight * .74, 'finale', 18, Math.min(w * .4, 175));
    }
    HarborAudio.play(celebrate ? 'finish' : 'hint');
  }
  return { target, clearBurst, note, station, clearFocus, focus, cast, arrive };
})();
