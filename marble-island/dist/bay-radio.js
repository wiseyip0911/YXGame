(() => {
  'use strict';

  const B = Bay,
    colors = ['#df8141', '#8873b3', '#4f9f86'],
    marks = ['●', '◆', '▲'];
  const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
  function make(id, g, d, r) {
    let data,
      unit = 1,
      goal,
      max = 8,
      mult = 1,
      prompt,
      context,
      hint,
      counts,
      parts,
      morning,
      changes,
      reference = 0,
      drop = false;
    if (id === 'tally' || id === 'scale') {
      const n = g === 1 && d === 0 ? 2 : 3;
      counts = Array.from({
        length: n
      }, () => r.int(1, Math.min(7, 3 + Math.min(g, 2) + d)));
      if (counts.every(k => k === counts[0])) counts[n - 1] = counts[0] === 1 ? 2 : counts[0] - 1;
      mult = id === 'scale' ? r.pick(d === 0 ? [2, 5] : [2, 3, 5]) : 1;
      unit = id === 'scale' && g >= 3 && d > 0 && mult % 2 === 0 && r.int(0, 1) ? 2 : 1;
      if (Math.max(...counts) * mult / unit > 15) unit = mult;
      data = counts.map(n => n * mult);
      goal = data.map(n => n / unit);
      max = Math.max(5, Math.max(...goal) + 1);
      prompt = '把观测到的鱼画成柱图';
      context = '每个鱼图代表 ' + mult + ' 条鱼';
      hint = '同种鱼放在同一列。先看一个图代表几条，再看柱图的一格代表几条。';
    } else if (id === 'compare') {
      unit = r.pick(d === 2 ? [2, 3, 5] : [1, 2, 3]);
      const dawn = Array.from({
        length: 3
      }, () => r.int(3, 7));
      const diff = r.shuffle([r.int(1, 3), -r.int(1, 2), r.pick([-2, -1, 1, 2])]);
      morning = dawn.map(v => v * unit);
      changes = diff.map(v => v * unit);
      goal = dawn.map((v, i) => v + diff[i]);
      data = goal.map(v => v * unit);
      max = Math.max(...dawn, ...goal) + 1;
      prompt = '补上下午的三根柱子';
      context = '灰柱是上午 · 彩柱是下午';
      hint = '认准同一种鱼的两根柱子。从灰柱读上午的条数，再按上方的变化补出下午。';
    } else if (id === 'mean') {
      const n = g <= 4 && d === 0 ? 3 : d === 2 ? 5 : 4,
        center = r.int(3, 7);
      unit = g >= 5 && d > 0 ? r.pick([.5, 1, 2, 5]) : r.pick([1, 2]);
      let levels;
      for (let i = 0; i < 100; i++) {
        const first = Array.from({
          length: n - 1
        }, () => r.int(1, 9));
        const last = n * center - first.reduce((s, x) => s + x, 0);
        if (last >= 1 && last <= 10 && new Set([...first, last]).size >= 3) {
          levels = [...first, last];
          break;
        }
      }
      levels = levels || r.shuffle(n === 3 ? [center - 2, center, center + 2] : n === 4 ? [center - 2, center - 1, center + 1, center + 2] : [center - 2, center - 1, center, center + 1, center + 2]);
      data = levels.map(x => x * unit);
      goal = center;
      max = Math.max(10, ...levels);
      prompt = '拉出平均水位线';
      context = '每天的水位 · 米';
      hint = '想象把高处的水移到低处。都一样高时，就是平均水位。';
    } else if (id === 'trend') {
      drop = d > 0 && Boolean(r.int(0, 1));
      unit = r.pick(d === 0 ? [1, 2] : [1, 2, 5]);
      max = 10;
      for (let attempt = 0; attempt < 300; attempt++) {
        const values = Array.from({
          length: 5
        }, () => r.int(1, 9));
        const dif = values.slice(1).map((x, i) => (x - values[i]) * (drop ? -1 : 1));
        const top = Math.max(...dif),
          idx = dif.indexOf(top),
          end = values[idx + 1];
        if (top >= 2 && dif.filter(x => x === top).length === 1 && end !== (drop ? Math.min(...values) : Math.max(...values))) {
          data = values;
          goal = idx;
          break;
        }
      }
      if (!data) {
        data = drop ? [4, 1, 7, 2, 3] : [6, 7, 1, 5, 8];
        goal = 2;
      }
      data = data.map(x => x * unit);
      prompt = '点出' + (drop ? '下降' : '上升') + '最多的一段';
      context = '五天的鲸歌记录 · 次';
      hint = '逐段看相邻两天相差多少。最高的点只是某一天的记录。';
    } else {
      const ratios = d === 0 ? [[1, 1, 2], [1, 2, 2], [1, 1, 3]] : [[1, 1, 2], [1, 2, 2], [1, 3, 4], [2, 3, 3], [1, 2, 5], [2, 3, 5]];
      parts = r.shuffle(r.pick(ratios));
      mult = r.int(2, 3 + d);
      data = parts.map(x => x * mult);
      unit = Math.max(...data) > 14 ? mult : 1;
      goal = data.map(x => x / unit);
      max = Math.max(...goal) + 1;
      reference = r.int(0, 2);
      prompt = id === 'whole' ? '用一类鱼，还原全部渔获' : '把扇形图变成渔获柱图';
      context = id === 'whole' ? '已知 ' + B.fruit[reference] + ' 有 ' + data[reference] + ' 条' : '共捕到 ' + data.reduce((s, x) => s + x, 0) + ' 条鱼';
      hint = id === 'whole' ? '已知的条数只占圆的一部分。先用它和对应百分数还原一整圆。' : '整圆是全部渔获。用每一类所占的百分数求条数。';
    }
    return {
      key: B.signature(id, unit, mult, data.join('.'), id === 'trend' ? Number(drop) : id === 'whole' ? reference : '', morning?.join('.') || ''),
      data,
      unit,
      goal,
      max,
      mult,
      counts,
      parts,
      morning,
      changes,
      reference,
      drop,
      prompt,
      context,
      hint,
      confirm: '发送观测图'
    };
  }
  function barsTask(t) {
    return Array.isArray(t.goal);
  }
  function initial(t) {
    return barsTask(t) ? t.goal.map(() => 0) : null;
  }
  function valid(t, a) {
    if (barsTask(t)) return Array.isArray(a) && a.length === t.goal.length && a.every(v => Number.isInteger(v) && v >= 0 && v <= t.max);
    return a === null || Number.isInteger(a) && a >= 0 && a <= (t.id === 'trend' ? t.data.length - 2 : t.max);
  }
  function judge(t, a) {
    if (!valid(t, a) || a === null) return B.fail('unset', '先在图上放好你的标记。');
    if (barsTask(t)) {
      if (same(a, t.goal)) return B.ok('图和观测记录一致，电台收到！');
      if (t.id === 'compare' && same(a.map(v => v * t.unit), t.morning)) return B.fail('period', '你画的是上午记录。看看每一类下午多了或少了几条。');
      if (t.id === 'scale' && same(a.map(x => x * t.unit), t.counts)) return B.fail('legend', '你数的是小图的个数。每个小图代表 ' + t.mult + ' 条。');
      if (t.id === 'circle' || t.id === 'whole') {
        const sum = a.reduce((s, x) => s + x * t.unit, 0),
          total = t.data.reduce((s, x) => s + x, 0);
        if (sum !== total) return B.fail(t.id === 'whole' ? 'whole' : 'total', t.id === 'whole' ? '所有柱的总数还没有对上。先从已知那一类推回总渔获。' : '这些柱合起来是 ' + B.num(sum) + ' 条，再看整圆的总数。');
      }
      const i = a.findIndex((x, i) => x !== t.goal[i]);
      return B.fail('category', '再核对' + B.fruit[i] + '这列。注意左边刻度的单位。');
    }
    if (a === t.goal) {
      if (t.id === 'mean') return B.ok('水面均衡了，平均水位是 ' + B.num(a * t.unit) + ' 米。');
      const delta = t.data[a + 1] - t.data[a];
      return B.ok('这两天' + (delta < 0 ? '减少' : '增加') + '了 ' + Math.abs(delta) + ' 次，变化幅度符合目标。');
    }
    if (t.id === 'trend') return B.fail('level', '这段从 ' + t.data[a] + ' 到 ' + t.data[a + 1] + '。比较每段的变化量。');
    return B.fail(a < t.goal ? 'low' : 'high', '水位线偏' + (a < t.goal ? '低' : '高') + '。线上的盈余和线下的缺口要抵平。');
  }
  function countLog(t) {
    return '<div class="fish-log">' + t.counts.map((v, i) => '<div aria-label="' + B.fruit[i] + '，' + v + ' 个图"><b style="color:' + colors[i] + '">' + marks[i] + '</b><span>' + Array.from({
      length: v
    }, () => B.img(B.fishArt[i])).join('') + '</span></div>').join('') + '</div>';
  }
  function pie(t) {
    const all = t.parts.reduce((s, n) => s + n, 0);
    let sum = 0;
    const segments = t.parts.map((n, i) => {
      const start = sum / all * 100;
      sum += n;
      return colors[i] + ' ' + start + '% ' + sum / all * 100 + '%';
    });
    return '<div class="pie-log"><div class="pie" role="img" aria-label="各类渔获占比" style="background:conic-gradient(' + segments.join(',') + ')"></div><div class="pie-key">' + t.parts.map((n, i) => '<span><i style="color:' + colors[i] + '">' + marks[i] + '</i>' + B.fruit[i] + ' <strong>' + B.num(n / all * 100) + '%</strong></span>').join('') + '</div></div>';
  }
  function yAxis(t) {
    const interval = t.max <= 8 ? 1 : t.max <= 13 ? 2 : 3;
    return '<div class="y-axis">' + Array.from({
      length: t.max + 1
    }, (_, i) => i).filter(i => i === 0 || i === t.max || i % interval === 0 && t.max - i >= interval).map(i => '<i style="bottom:' + i / t.max * 100 + '%">' + B.num(i * t.unit) + '</i>').join('') + '</div>';
  }
  function bars(t, a, done) {
    const subject = t.goal.map((_, i) => '<span><i style="color:' + colors[i] + '">' + marks[i] + '</i>' + B.fruit[i] + '</span>').join('');
    const hits = a.map((v, i) => {
      const reference = t.morning ? '<span class="morning" style="height:' + t.morning[i] / t.unit / t.max * 100 + '%"><strong>' + t.morning[i] + '</strong></span>' : '';
      return '<div class="bar-hit ' + (t.morning ? 'paired' : '') + '" data-control="column" data-col="' + i + '" role="slider" aria-label="' + B.fruit[i] + '的柱高" aria-valuemin="0" aria-valuemax="' + t.max * t.unit + '" aria-valuenow="' + v * t.unit + '" tabindex="' + (done ? -1 : 0) + '">' + reference + '<i style="height:' + v / t.max * 100 + '%;--bar:' + colors[i] + '"></i><b style="bottom:' + v / t.max * 100 + '%">' + B.num(v * t.unit) + '</b></div>';
    }).join('');
    return '<div class="chart-frame">' + yAxis(t) + '<div class="bar-grid" style="--divisions:' + t.max + '">' + hits + '</div><div class="x-labels">' + subject + '</div></div>';
  }
  function meanChart(t, a, done) {
    const columns = t.data.map((v, i) => '<div class="read-bar"><i style="height:' + v / t.unit / t.max * 100 + '%"><b>' + B.num(v) + '</b></i></div>').join('');
    const pointer = a === null ? '' : '<b class="mean-line" style="bottom:' + a / t.max * 100 + '%"><i>' + B.num(a * t.unit) + '</i></b>';
    return '<div class="chart-frame">' + yAxis(t) + '<div class="bar-grid mean-plot" style="--divisions:' + t.max + '" data-control="mean" role="slider" aria-label="平均水位线" aria-valuemin="0" aria-valuemax="' + t.max * t.unit + '" aria-valuenow="' + (a ?? 0) * t.unit + '" tabindex="' + (done ? -1 : 0) + '">' + columns + pointer + '</div><div class="x-labels">' + t.data.map((_, i) => '<span>第' + (i + 1) + '天</span>').join('') + '</div></div>';
  }
  function trendChart(t, a, done) {
    // The plot scales with the remaining vertical space. Keep type and dots in
    // CSS pixels so a tall phone never stretches the labels or the tap targets.
    const point = (v, i) => [(7 + i * 21.5) + '%', (100 - v / (t.unit * t.max) * 100) + '%'];
    const pts = t.data.map(point),
      lines = pts.slice(1).map((p, i) => '<line x1="' + pts[i][0] + '" y1="' + pts[i][1] + '" x2="' + p[0] + '" y2="' + p[1] + '" stroke="' + (a === i ? '#df8b31' : '#418b87') + '" stroke-width="' + (a === i ? 7 : 4) + '"/>').join('');
    const dots = pts.map(([x, y], i) => '<circle cx="' + x + '" cy="' + y + '" r="5" fill="#245d68"/><text x="' + x + '" y="' + y + '" dy="-10" text-anchor="middle">' + t.data[i] + '</text><text x="' + x + '" y="100%" dy="19" text-anchor="middle">' + (i + 1) + '天</text>').join('');
    return '<div class="trend-chart"><svg role="img" aria-label="每天鲸歌次数 ' + t.data.join('、') + '">' + lines + dots + '</svg><div class="trend-hits">' + pts.slice(1).map((_, i) => B.keyButton('segment', i, '<span>' + (i + 1) + '→' + (i + 2) + '</span>', 'aria-label="第 ' + (i + 1) + ' 到 ' + (i + 2) + ' 天" aria-pressed="' + (a === i) + '" ' + (done ? 'disabled' : ''))).join('') + '</div></div>';
  }
  function render(t, a, done) {
    const differences = t.changes ? '<div class="delta-key">' + t.changes.map((v, i) => '<span><i style="color:' + colors[i] + '">' + marks[i] + '</i>' + B.fruit[i] + ' <b>' + (v > 0 ? '+' : '−') + Math.abs(v) + '</b></span>').join('') + '</div>' : '';
    const content = t.id === 'mean' ? meanChart(t, a, done) : t.id === 'trend' ? trendChart(t, a, done) : (t.changes ? differences : t.parts ? pie(t) : countLog(t)) + bars(t, a, done);
    const hint = t.id === 'mean' ? '上下拖动水位线' : t.id === 'trend' ? '点两天之间的线段' : '点或拖每根柱子的高度';
    return '<div class="radio-board ' + (done ? 'sent' : '') + '"><div class="record-key">' + t.context + '</div>' + content + '</div><div class="board-caption">' + (!done ? '<span>' + hint + '</span>' : '') + '</div>';
  }
  B.handlers.radio = {
    make,
    initial,
    valid,
    judge,
    solution: t => Array.isArray(t.goal) ? t.goal.slice() : t.goal,
    render
  };
})();
