(() => {
  'use strict';

  const B = Bay;
  function make(id, g, d, r) {
    let n = r.pick(d === 0 ? [4, 5, 6] : [6, 8, 10]),
      scale = 1,
      lo = 0,
      step = 1,
      unit = '',
      marker = null,
      aim,
      prompt,
      format,
      targetText;
    if (id === 'fraction' || id === 'percent' || id === 'signed' || id === 'hop' && g >= 5) {
      scale = r.pick(d === 0 ? [2, 4] : [2, 4, 5]);
      n = scale * r.pick(d === 0 ? [1, 2] : [2, 3]);
      if (n > 12) n = scale * 2;
      lo = id === 'signed' ? -Math.floor(n / 2) : g >= 5 && d && r.next() < .35 ? scale : 0;
      format = v => id === 'percent' || id === 'signed' ? B.num(v / scale) : B.frac(v, scale);
    } else if (id === 'decimal') {
      scale = r.pick(d === 2 ? [10, 100] : [10]);
      n = r.pick([5, 8, 10]);
      lo = r.int(0, g > 4 ? 4 : 2) * scale + (d > 0 ? r.int(1, 5) : 0);
      step = d === 2 ? r.pick([1, 2, 5]) : 1;
      format = v => B.num(v / scale);
    } else if (id === 'units') {
      n = r.pick([4, 6, 8, 10]);
      unit = g === 2 ? '厘米' : r.pick(['厘米', '分米']);
      step = g === 2 ? 100 : r.pick([1, 2, 5]);
      lo = g >= 4 && d ? r.int(1, 4) * step : 0;
      format = v => String(v);
    } else {
      n = r.pick(g === 1 && d === 0 ? [4, 5, 8] : [5, 6, 8, 10]);
      step = g === 1 ? d === 2 ? r.pick([1, 2, 5]) : 1 : r.pick(g === 2 ? [1, 2, 5] : [2, 5, 10, 20]);
      lo = d === 0 ? 0 : r.int(0, g === 1 ? 2 : 8) * step;
      format = v => String(v);
    }
    const hi = lo + n * step;
    aim = r.int(1, n - 1);
    if (id === 'fraction' || id === 'percent') {
      const candidates = Array.from({
        length: n - 1
      }, (_, i) => i + 1).filter(i => (lo + i * step) % scale !== 0);
      if (candidates.length) aim = r.pick(candidates);
    }
    if (id === 'signed') {
      const zero = -lo;
      const left = r.int(0, zero - 1),
        right = r.int(zero + 1, n);
      [marker, aim] = r.int(0, 1) ? [left, right] : [right, left];
    } else if (id === 'hop') {
      const starts = Array.from({
        length: n + 1
      }, (_, i) => i).filter(i => i !== aim && Math.abs(i - aim) <= Math.max(2, n - 2));
      marker = r.pick(starts);
    }
    const value = lo + aim * step;
    targetText = format(value) + unit;
    if (id === 'percent') targetText = B.num(value / scale * 100) + '%';
    if (id === 'units') targetText = g === 2 ? B.num(value / 100) + ' 米' : value * 10 + (unit === '厘米' ? ' 毫米' : ' 厘米');
    if (marker !== null) {
      const amount = Math.abs(aim - marker) * step;
      prompt = '从 ' + format(lo + marker * step) + ' ' + (aim > marker ? '向右' : '向左') + '走 ' + format(amount);
    } else prompt = '把浮标放在 ' + targetText;
    const labels = Array.from({
      length: n + 1
    }, (_, i) => format(lo + i * step));
    return {
      key: B.signature(id, n, lo, step, scale, unit, aim, marker),
      n,
      lo,
      hi,
      scale,
      step,
      unit,
      aim,
      marker,
      labels,
      stepText: format(step),
      targetText,
      prompt,
      context: unit ? '航道刻度 · ' + unit : '航道刻度',
      hint: marker === null ? '先看两端相差多少，再数它们之间有几段。' : '从起点小旗出发，每跨一格，数就改变 ' + format(step) + '。',
      confirm: '放下浮标',
      solutionText: '浮标停在 ' + labels[aim] + unit + '，航线接通。'
    };
  }
  function judge(t, a) {
    if (!Number.isInteger(a) || a < 0 || a > t.n) return B.fail('unset', '拖动小船或点一下刻度，选好落点再放浮标。');
    if (a === t.aim) return B.ok(t.solutionText);
    if (t.marker !== null && a === 2 * t.marker - t.aim) return B.fail('direction', '走反方向了。看看起点小旗和题里的方向。');
    if (t.id === 'fraction' && t.lo === 0 && t.hi !== t.scale && a === t.aim * t.hi / t.scale) return B.fail('unit', '一整段航道可能超过 1。先找出 0 到 1 的距离。');
    if (t.id === 'units') return B.fail('unit', '题目和航道用的单位不同。' + (t.g === 2 ? '1 米是 100 厘米。' : t.unit === '厘米' ? '10 毫米是 1 厘米。' : '10 厘米是 1 分米。'));
    const next = a < t.aim ? '右' : '左';
    const feedback = '浮标停在 ' + t.labels[a] + t.unit + '，再向' + next + '调。';
    return B.fail(a < t.aim ? 'low' : 'high', feedback);
  }
  function render(t, a, done) {
    const start = t.marker ?? 0;
    const pos = a ?? start;
    const value = t.labels[pos] + t.unit;
    const at = index => index / t.n * 100 + '%';
    const labelled = i => i === 0 || i === t.n || t.id === 'signed' && t.lo + i * t.step === 0 || t.g <= 2 && t.d === 0 && i === Math.floor(t.n / 2);
    let route = '', flag = '';
    if (t.marker !== null) {
      route = '<i class="axis-journey" style="left:' + at(Math.min(start, pos)) + ';width:' + at(Math.abs(pos - start)) + '"></i>';
      const edge = start === 0 ? ' at-left' : start === t.n ? ' at-right' : '';
      flag = '<span class="axis-flag' + edge + (labelled(start) ? ' on-mark' : '') + '" data-axis-grip="start" style="left:' + at(start) + '"><small>起点' + (labelled(start) ? '' : ' ' + t.labels[start]) + '</small></span>';
    }
    const ticks = B.scaleTicks(t.n, i => labelled(i) ? t.labels[i] : '');
    const lane = Array.from({length:t.n+1}, (_, i) => '<i style="left:' + at(i) + '"></i>').join('');
    const reading = (a === null ? '起点 ' : '落点 ') + value;
    const description = '航道从 ' + t.labels[0] + t.unit + ' 到 ' + t.labels[t.n] + t.unit + '，共 ' + t.n + ' 格。';
    const attrs = done ? 'role="img" aria-label="浮标停在 ' + value + '"' :
      'data-control="axis" role="slider" aria-label="浮标航线" aria-describedby="buoy-limits" tabindex="0"' +
      ' aria-valuemin="' + t.lo / t.scale + '" aria-valuemax="' + t.hi / t.scale + '" aria-valuenow="' +
      (t.lo + pos * t.step) / t.scale + '" aria-valuetext="' + reading + '"';
    const caption = t.marker === null ? t.context : '每格 ' + t.stepText + (a === null ? '' : ' · 落点 ' + value);
    return '<div class="buoy-scene' + (done ? ' sailed' : '') + '" style="--landing:' + at(pos) + '" ' + attrs + '>' +
      '<div class="axis-panel" aria-hidden="true"></div><div class="buoy-course" aria-hidden="true">' +
      '<div class="lane-dots">' + lane + '</div><span class="sailing-boat" data-axis-grip><img src="art/goal-boat.webp" alt="" draggable="false"></span><div class="axis-rail" data-track>' + route + ticks + flag +
      '<b class="bay-buoy-token" data-axis-grip>⚓</b></div></div></div>' +
      '<div class="board-caption"><span>' + caption + '</span>' + (done ? '' : '<span>拖小船或点刻度</span>') + '</div>' +
      (done ? '' : '<span class="sr" id="buoy-limits">' + description + '</span>');
  }
  B.handlers.buoy = {
    make,
    initial: () => null,
    valid: (t, a) => a === null || Number.isInteger(a) && a >= 0 && a <= t.n,
    judge,
    solution: t => t.aim,
    render
  };
})();
