(() => {
  'use strict';

  const B = Bay,
    list = n => Array.from({
      length: n
    }, (_, i) => i);
  function neighbors(i, w, h) {
    const x = i % w,
      y = Math.floor(i / w),
      out = [];
    if (x) out.push(i - 1);
    if (x + 1 < w) out.push(i + 1);
    if (y) out.push(i - w);
    if (y + 1 < h) out.push(i + w);
    return out;
  }
  function metrics(a, w, h) {
    const cells = list(a.length).filter(i => a[i] > 0),
      used = new Set(cells);
    const edge = cells.reduce((s, i) => s + 4 - neighbors(i, w, h).filter(j => used.has(j)).length, 0);
    const reachable = new Set(),
      stack = cells.length ? [cells[0]] : [];
    while (stack.length) {
      const i = stack.pop();
      if (reachable.has(i)) continue;
      reachable.add(i);
      stack.push(...neighbors(i, w, h).filter(j => used.has(j) && !reachable.has(j)));
    }
    const front = list(w).map(x => Math.max(...list(h).map(z => a[z * w + x])));
    const side = list(h).map(z => Math.max(...a.slice(z * w, (z + 1) * w)));
    return {
      count: cells.length,
      volume: a.reduce((s, n) => s + n, 0),
      edge,
      connected: cells.length > 0 && reachable.size === cells.length,
      front,
      side
    };
  }
  function grow(w, h, k, r) {
    const a = Array(w * h).fill(0);
    a[r.int(0, a.length - 1)] = 1;
    for (let mark = 1; mark < k; mark++) {
      const next = list(a.length).filter(i => !a[i] && neighbors(i, w, h).some(j => a[j]));
      a[r.pick(next)] = 1;
    }
    return a;
  }
  function make(id, g, d, r) {
    let w = g <= 2 ? 4 : r.pick([4, 5]),
      h = g <= 2 ? 3 : 4,
      edge = g >= 4 && d > 0 ? r.pick([1, 2]) : 1;
    let form,
      locked,
      axis = '',
      k,
      rows,
      cols,
      prompt,
      context,
      hint;
    const stack = id === 'views' || id === 'volume';
    if (stack) {
      w = d === 2 ? r.pick([3, 4]) : 3;
      h = d === 0 ? 2 : 3;
      edge = id === 'volume' && d === 2 ? r.pick([1, 2]) : 1;
      for (let tries = 0; tries < 80; tries++) {
        form = list(w * h).map(() => r.next() < .5 ? 0 : r.int(1, 3));
        const m = metrics(form, w, h);
        if (m.volume >= 5 && Math.max(...form) >= 2 && new Set(m.front).size > 1 && new Set(m.side).size > 1) break;
      }
      const m = metrics(form, w, h);
      prompt = id === 'volume' ? '搭出两面 · 体积 ' + m.volume * edge ** 3 + ' cm³' : '搭出图里的两个侧影';
      context = '每点一格就加一层，三层后清空。' + (id === 'volume' ? '每块棱长 ' + edge + ' cm。' : '');
      hint = id === 'volume' ? '先对上两个轮廓。藏在高塔后面的方块也占体积。' : '从正面看，每一列只看得见最高的一摞。再从右面看一次。';
    } else if (id === 'mirror') {
      axis = g > 1 && r.int(0, 1) ? 'h' : 'v';
      w = 4;
      h = g === 1 ? 3 : 4;
      if (axis === 'h') h = 4;
      const reflect = i => axis === 'v' ? Math.floor(i / w) * w + w - 1 - i % w : (h - 1 - Math.floor(i / w)) * w + i % w;
      const left = i => axis === 'v' ? i % w < w / 2 : Math.floor(i / w) < h / 2;
      locked = list(w * h).filter(left);
      form = Array(w * h).fill(0);
      const take = r.shuffle(locked).slice(0, r.int(2, Math.min(locked.length - 1, 2 + g + d)));
      take.forEach(i => {
        form[i] = 1;
        form[reflect(i)] = 1;
      });
      prompt = '沿虚线，补齐另一半';
      context = '金色珊瑚已经种好';
      hint = '沿虚线对折。两边的珊瑚离虚线应一样远。';
    } else if (id === 'rows') {
      rows = r.int(2, Math.min(h, g === 2 && d === 0 ? 2 : 3));
      cols = r.int(1 + (g > 1), Math.min(w, 2 + d + 1));
      const x0 = r.int(0, w - cols),
        y0 = r.int(0, h - rows);
      form = list(w * h).map(i => Number(i % w >= x0 && i % w < x0 + cols && Math.floor(i / w) >= y0 && Math.floor(i / w) < y0 + rows));
      locked = r.shuffle(list(form.length).filter(i => form[i])).slice(0, d >= 1 && r.int(0, 1) ? 2 : 1);
      prompt = '种成 ' + rows + ' 行 × ' + cols + ' 列';
      context = '把金色珊瑚围进长方形';
      hint = '每一行都种同样多，行与行对齐。';
    } else {
      if (id === 'patch') {
        w = r.pick([4, 5, 6]);
        h = r.pick([3, 4]);
      }
      if (id === 'patch') {
        const candidates = list(w * h - 1).map(i => i + 1).filter(v => {
          const f = B.frac(v, w * h).split('/');
          return v >= 2 && v <= w * h * .8 && [2, 3, 4, 5, 6, 8, 10].includes(Number(f[1]));
        });
        k = r.pick(candidates);
      } else k = r.int(id === 'plant' ? 2 : 3, Math.min(w * h - 2, id === 'plant' ? 5 + d * 2 : 7 + d * 2));
      form = grow(w, h, k, r);
      const m = metrics(form, w, h);
      if (id === 'plant') {
        locked = r.shuffle(list(form.length).filter(i => form[i])).slice(0, r.int(0, Math.min(k - 1, 2 + d)));
        prompt = '种到 ' + k + ' 株珊瑚';
        context = locked.length ? '金色的已经种好，点空格继续种' : '点空格种下，再点就收回';
        hint = '已经长好的也算在内。每个亮起的格子里有一株。';
      }
      if (id === 'area') {
        prompt = '种出 ' + k * edge ** 2 + ' m² 的花圃';
        context = '连成一片 · 每格边长 ' + edge + ' m';
        hint = '先算一格有多大，再把需要的格子连在一起。';
      }
      if (id === 'fence') {
        prompt = '面积 ' + k * edge ** 2 + ' m² · 围栏 ' + m.edge * edge + ' m';
        context = '连成一片 · 每格边长 ' + edge + ' m';
        hint = '面积看格子，围栏沿着露在外面的边走。移动一格，面积可以相同，围栏却会改变。';
      }
      if (id === 'patch') {
        const percentage = g === 6 && d > 0 && 100 * k % (w * h) === 0 && r.int(0, 1);
        prompt = '种满花圃的 ' + (percentage ? Math.round(100 * k / (w * h)) + '%' : B.frac(k, w * h));
        context = '把珊瑚连成一片';
        hint = '整块花圃是 1。先数一共有几格，再取需要的份数。';
      }
    }
    locked = (locked || []).sort((a,b) => a-b);
    const m = metrics(form, w, h);
    let key;
    if (stack) key = B.signature(id, w, h, edge, m.front.join(''), m.side.join(''), id === 'volume' ? m.volume : 0);
    else if (id === 'mirror') key = B.signature(id, w, h, axis, form.join(''));
    else key = B.signature(id, w, h, id === 'patch' ? '' : edge, m.count, id === 'fence' ? m.edge : '', rows || '', cols || '', locked.join('.'));
    return {
      key,
      w,
      h,
      edge,
      stack,
      form,
      locked,
      axis,
      rows,
      cols,
      prompt,
      context,
      hint,
      confirm: stack ? '看看礁塔' : '让珊瑚开花'
    };
  }
  function initial(t) {
    return t.form.map((n, i) => t.locked.includes(i) ? n : 0);
  }
  function valid(t, a) {
    return Array.isArray(a) && a.length === t.w * t.h && a.every((x, i) => Number.isInteger(x) && x >= 0 && x <= (t.stack ? 3 : 1) && (!t.locked.includes(i) || x === t.form[i]));
  }
  function judge(t, a) {
    if (!valid(t, a)) return B.fail('shape', '再看看格子的位置。');
    const m = metrics(a, t.w, t.h),
      target = metrics(t.form, t.w, t.h);
    if (t.stack) {
      if (m.front.join() !== target.front.join()) return B.fail('front', '正面的侧影还没对齐。每一列取最高的一摞。');
      if (m.side.join() !== target.side.join()) return B.fail('side', '正面对上了，再从右面核对每一排。');
      if (t.id === 'volume' && m.volume !== target.volume) return B.fail('hidden', '两个轮廓都对了。现有 ' + m.volume * t.edge ** 3 + ' cm³，可以调整挡在后面的方块。');
      return B.ok(t.id === 'volume' ? '两个侧影和体积全对上了。' : '从正面和右面看，轮廓都对上了。');
    }
    if (t.id === 'mirror') {
      return a.every((v, i) => v === t.form[i]) ? B.ok('两边的珊瑚正好重合。') : B.fail('reflection', '还有位置对折后不能重合。看看它到虚线隔了几格。');
    }
    if (m.count !== target.count) return B.fail(t.id === 'patch' ? 'whole' : t.id === 'area' || t.id === 'fence' ? 'area' : 'count', t.id === 'fence' || t.id === 'area' ? '这片花圃目前是 ' + m.count * t.edge ** 2 + ' m²。' : t.id === 'patch' ? '现在种了全圃的 ' + B.frac(m.count, t.w * t.h) + '，再看一次目标所占的份数。' : '现在种了 ' + m.count + ' 株，再看看目标。');
    if (t.id === 'rows') {
      const cols = m.front.filter(Boolean).length,
        rows = m.side.filter(Boolean).length;
      if (cols !== t.cols || rows !== t.rows || !m.connected) return B.fail('array', '株数对了。横向看列数，竖向看行数，每一行要排齐。');
    }
    if (t.id !== 'plant' && !m.connected) return B.fail('islands', '数量对了。把隔开的珊瑚沿格子的边连起来。');
    if (t.id === 'fence' && m.edge !== target.edge) return B.fail('perimeter', '面积对了。你这圈围栏长 ' + m.edge * t.edge + ' m，移动珊瑚试试看。');
    return B.ok(t.id === 'fence' ? '面积和围栏都合适，珊瑚开花了。' : '珊瑚开花了！');
  }
  function silhouette(values, label, ends) {
    return '<div class="silhouette"><strong>' + label + '</strong><div class="elevation">' + values.map(v => '<span aria-label="' + v + ' 层">' + [3, 2, 1].map(z => '<i class="' + (z <= v ? 'solid' : '') + '"></i>').join('') + '</span>').join('') + '</div><small>' + ends + '</small></div>';
  }
  function iso(t, a) {
    const dx = 10,
      dy = 5,
      dz = 9,
      originY = 39;
    const point = (x, z, y) => [3 + (x + z) * dx, originY + (x - z) * dy - y * dz];
    function face(points, color) {
      return '<polygon points="' + points.map(v => v.join(',')).join(' ') + '" fill="' + color + '" stroke="#286f67" stroke-width=".6"/>';
    }
    const order = list(a.length).sort((l, r) => l % t.w - Math.floor(l / t.w) - (r % t.w - Math.floor(r / t.w)));
    let shapes = '';
    for (const i of order) {
      const x = i % t.w,
        z = Math.floor(i / t.w);
      shapes += face([point(x, z, 0), point(x + 1, z, 0), point(x + 1, z + 1, 0), point(x, z + 1, 0)], '#e6e4c9');
      for (let y = 0; y < a[i]; y++) {
        shapes += face([point(x, z, y + 1), point(x + 1, z, y + 1), point(x + 1, z, y), point(x, z, y)], '#64a998');
        shapes += face([point(x + 1, z, y + 1), point(x + 1, z + 1, y + 1), point(x + 1, z + 1, y), point(x + 1, z, y)], '#34887e');
        shapes += face([point(x, z, y + 1), point(x + 1, z, y + 1), point(x + 1, z + 1, y + 1), point(x, z + 1, y + 1)], '#b8debb');
      }
    }
    return '<svg viewBox="0 -5 ' + ((t.w + t.h) * dx + 6) + ' ' + (originY + t.w * dy + 10) + '" role="img" aria-label="你搭出的礁塔">' + shapes + '</svg>';
  }
  function render(t, a, done) {
    const m = metrics(t.form, t.w, t.h);
    const heads = t.stack ? '<div class="stack-views">' + silhouette(m.front, '正面', '左 → 右') + silhouette(m.side, '右面', '前 → 后') + '<div class="isometric"><strong>你的礁塔</strong>' + iso(t, a) + '</div></div>' : '';
    const order = list(t.w * t.h);
    if (t.stack) order.sort((i, j) => Math.floor(j / t.w) - Math.floor(i / t.w) || i % t.w - j % t.w);
    const tiles = order.map(i => {
      const locked = t.locked.includes(i),
        level = a[i],
        row = Math.floor(i / t.w) + 1,
        col = i % t.w + 1;
      const label = (t.stack ? '从前数' : '第') + row + ' 行 ' + col + ' 列，' + (t.stack ? level + ' 层' : level ? '有珊瑚' : '空格');
      return '<button type="button" data-b="cell" data-val="' + i + '" class="garden-cell ' + (level ? 'grown ' : '') + (locked ? 'fixed' : '') + '" aria-label="' + label + '" aria-pressed="' + Boolean(level) + '" ' + (locked || done ? 'disabled' : '') + '>' + (t.stack ? level ? '<b>' + level + '</b>' : '<i>·</i>' : level ? '<span aria-hidden="true">✿</span>' : '') + '</button>';
    }).join('');
    return heads + '<div class="reef-play ' + (t.stack ? 'stack-play ' : '') + (done ? 'bloomed' : '') + '">' + '<div class="garden-grid mirror-' + (t.axis || 'none') + '" style="--cols:' + t.w + ';--rows:' + t.h + '">' + tiles + '</div>' + (t.stack ? '<small class="front-edge">▲ 正面</small>' : '') + '</div><div class="board-caption"><span>' + t.context + '</span>' + (!done && t.id === 'plant' ? '<span>已种 ' + a.filter(Boolean).length + ' 株</span>' : '') + '</div>';
  }
  B.handlers.reef = {
    make,
    initial,
    valid,
    judge,
    solution: t => t.form.slice(),
    render
  };
})();
