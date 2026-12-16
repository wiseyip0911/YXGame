'use strict';

// These solvers consume the problem as presented. They do not import the generator or its judge.
const assert = require('node:assert/strict');
function numeric(raw) {
  const s = String(raw).trim().replaceAll('−', '-');
  if (s.endsWith('%')) return numeric(s.slice(0, -1)) / 100;
  if (s.includes('/')) {
    const [n, d] = s.split('/').map(Number);
    return n / d;
  }
  const n = Number(s);
  assert(Number.isFinite(n), s);
  return n;
}
function integer(n) {
  const v = Math.round(n);
  assert(Math.abs(n - v) < 1e-7, 'Expected grid point ' + n);
  return v;
}
function position(prompt, left, right, stops, unit) {
  let value;
  const travel = /^从 (\S+) (向左|向右)走 (\S+)$/.exec(prompt);
  if (travel) value = numeric(travel[1]) + (travel[2] === '向左' ? -1 : 1) * numeric(travel[3]);else {
    const target = /^把浮标放在 ([-−\d./%]+)\s*(毫米|厘米|分米|米)?$/.exec(prompt);
    assert(target, prompt);
    value = numeric(target[1]);
    const size = {
      '毫米': 1,
      '厘米': 10,
      '分米': 100,
      '米': 1000
    };
    if (target[2]) value = value * size[target[2]] / size[unit];
  }
  return integer((value - numeric(left)) / (numeric(right) - numeric(left)) * stops);
}
function loading(prompt, total, transfer) {
  const solutions = [];
  for (let departure = 0; departure <= total; departure++) {
    const red = departure - transfer,
      blue = total - red;
    if (red < 0 || blue < 0) continue;
    const vals = {
      '红船': red,
      '蓝船': blue
    };
    let m,
      ok = false;
    if (m = /^(红船|蓝船)装 (\d+) 箱$/.exec(prompt)) ok = vals[m[1]] === +m[2];else if (prompt === '两船一样多') ok = red === blue;else if (m = /^(红船|蓝船)比(红船|蓝船)多 (\d+) 箱$/.exec(prompt)) ok = vals[m[1]] - vals[m[2]] === +m[3];else if (m = /^(红船|蓝船)是(红船|蓝船)的 ([\d/]+)( 倍)?$/.exec(prompt)) ok = Math.abs(vals[m[1]] - vals[m[2]] * numeric(m[3])) < 1e-7;else if (m = /^(红船|蓝船) = (红船|蓝船) × (\d+) ＋ (\d+)$/.exec(prompt)) ok = vals[m[1]] === vals[m[2]] * m[3] + Number(m[4]);else if (m = /^红船占总数的 ([\d/]+)$/.exec(prompt)) ok = Math.abs(red - total * numeric(m[1])) < 1e-7;else if (m = /^红船 ∶ 蓝船 = (\d+) ∶ (\d+)$/.exec(prompt)) ok = red * m[2] === blue * m[1];else throw Error('Unknown manifest ' + prompt);
    if (ok) solutions.push(departure);
  }
  assert.equal(solutions.length, 1, prompt);
  return solutions[0];
}
const range = n => Array.from({
  length: n
}, (_, i) => i);
function describe(a, w, h) {
  let edges = 0;
  const seen = new Set(),
    filled = range(a.length).filter(i => a[i] > 0);
  const near = i => [[i % w + 1, Math.floor(i / w)], [i % w - 1, Math.floor(i / w)], [i % w, Math.floor(i / w) + 1], [i % w, Math.floor(i / w) - 1]];
  for (const i of filled) for (const [x, y] of near(i)) if (x < 0 || y < 0 || x >= w || y >= h || !a[y * w + x]) edges++;
  const stack = filled.slice(0, 1);
  while (stack.length) {
    const p = stack.pop();
    if (seen.has(p)) continue;
    seen.add(p);
    for (const [x, y] of near(p)) if (x >= 0 && y >= 0 && x < w && y < h && a[y * w + x] && !seen.has(y * w + x)) stack.push(y * w + x);
  }
  const front = range(w).map(x => Math.max(...range(h).map(y => a[y * w + x])));
  const side = range(h).map(y => Math.max(...range(w).map(x => a[y * w + x])));
  return {
    n: filled.length,
    edges,
    linked: seen.size === filled.length,
    front,
    side,
    sum: a.reduce((v, x) => v + x, 0)
  };
}
const plots = new Map();
function fenced(w, h, k, p) {
  const key = [w, h, k, p].join('-');
  if (plots.has(key)) return plots.get(key).slice();
  const cells = w * h;
  let found;
  function visit(start, list) {
    if (found) return;
    if (list.length === k) {
      const a = Array(cells).fill(0);
      list.forEach(i => a[i] = 1);
      // The number of shared edges determines perimeter even before testing connectivity.
      const shared = list.reduce((s, i) => s + (i % w + 1 < w ? a[i + 1] : 0) + (i + w < cells ? a[i + w] : 0), 0);
      if (4 * k - 2 * shared === p && describe(a, w, h).linked) found = a;
      return;
    }
    for (let i = start; i <= cells - (k - list.length) && !found; i++) visit(i + 1, [...list, i]);
  }
  visit(0, []);
  assert(found, 'Reachable surface ' + key);
  plots.set(key, found);
  return found.slice();
}
function towers(front, side, volume) {
  const w = front.length,
    h = side.length,
    cap = range(w * h).map(i => Math.min(front[i % w], side[Math.floor(i / w)]));
  if (volume === null) return cap;
  let best = null,
    min = Infinity;
  // Choose a tower witnessing every column maximum. Complete each missing row maximum at minimum cost.
  function placeColumn(x, current) {
    if (x < w) {
      for (let z = 0; z < h; z++) if (side[z] >= front[x]) {
        const a = current.slice();
        a[z * w + x] = front[x];
        placeColumn(x + 1, a);
      }
      return;
    }
    const a = current.slice();
    for (let z = 0; z < h; z++) {
      const row = a.slice(z * w, z * w + w);
      if (Math.max(...row) === side[z]) continue;
      const eligible = range(w).filter(i => front[i] >= side[z]).sort((i, j) => row[j] - row[i]);
      if (!eligible.length) return;
      a[z * w + eligible[0]] = side[z];
    }
    const n = a.reduce((s, v) => s + v, 0);
    if (n < min) {
      min = n;
      best = a;
    }
  }
  placeColumn(0, Array(w * h).fill(0));
  assert(best && volume >= min);
  let add = volume - min;
  for (let i = 0; i < cap.length && add; i++) {
    const amount = Math.min(cap[i] - best[i], add);
    best[i] += amount;
    add -= amount;
  }
  assert.equal(add, 0);
  return best;
}
function garden(prompt, context, {
  w,
  h,
  locked,
  initial,
  axis,
  front,
  side
}) {
  if (front?.length) {
    const volume = /体积 (\d+) cm³/.exec(prompt),
      edge = Number(/棱长 (\d+)/.exec(context)?.[1] || 1);
    return towers(front, side, volume ? integer(Number(volume[1]) / edge ** 3) : null);
  }
  if (prompt.includes('虚线')) {
    const a = initial.slice();
    for (const i of locked) {
      const x = i % w,
        y = Math.floor(i / w);
      const j = axis === 'v' ? y * w + w - 1 - x : (h - 1 - y) * w + x;
      a[j] = a[i];
    }
    return a;
  }
  const a = Array(w * h).fill(0);
  const rows = /种成 (\d+) 行 × (\d+) 列/.exec(prompt);
  if (rows) {
    const tall = Number(rows[1]),
      wide = Number(rows[2]);
    for (let z = h - tall; z >= 0; z--) for (let col = w - wide; col >= 0; col--) {
      if (!locked.every(i => i % w >= col && i % w < col + wide && Math.floor(i / w) >= z && Math.floor(i / w) < z + tall)) continue;
      for (let y = z; y < z + tall; y++) for (let x = col; x < col + wide; x++) a[y * w + x] = 1;
      return a;
    }
    throw Error('No rectangle can include the original plants');
  }
  const edge = Number(/边长 (\d+)/.exec(context)?.[1] || 1);
  const fencedGoal = /面积 (\d+) m² · 围栏 (\d+) m/.exec(prompt);
  if (fencedGoal) return fenced(w, h, integer(+fencedGoal[1] / edge ** 2), integer(+fencedGoal[2] / edge));
  const plant = /种到 (\d+) 株珊瑚/.exec(prompt),
    area = /种出 (\d+) m²/.exec(prompt),
    patch = /种满花圃的 (\S+)/.exec(prompt);
  const count = plant ? Number(plant[1]) : area ? integer(+area[1] / edge ** 2) : integer(numeric(patch[1]) * w * h);
  if (plant) {
    const grown = initial.slice();
    let n = grown.filter(Boolean).length;
    for (let i = grown.length - 1; n < count && i >= 0; i--) if (!grown[i]) {
      grown[i] = 1;
      n++;
    }
    return grown;
  }
  for (let i = a.length - count; i < a.length; i++) a[i] = 1;
  return a;
}
function stationRadio(prompt, {
  times,
  values,
  counts,
  mult,
  parts,
  known,
  reference,
  step,
  morning,
  changes
}) {
  if (morning) return morning.map((v, i) => integer((v + changes[i]) / step));
  if (prompt.includes('最多的一段')) {
    const sign = prompt.includes('下降') ? -1 : 1,
      changes = times.slice(1).map((n, i) => (n - times[i]) * sign);
    assert.equal(changes.filter(x => x === Math.max(...changes)).length, 1);
    return changes.indexOf(Math.max(...changes));
  }
  if (prompt.includes('平均')) return integer(values.reduce((a, b) => a + b) / values.length / step);
  if (parts) {
    const total = reference < 0 ? known : known / parts[reference];
    return parts.map(p => integer(total * p / step));
  }
  return counts.map(n => integer(n * mult / step));
}
module.exports = {
  position,
  loading,
  garden,
  towers,
  describe,
  stationRadio,
  numeric,
  integer
};
