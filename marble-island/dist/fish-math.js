(() => {
  'use strict';

  // Represent hundredths and common primary-school fractions as integer ticks.
  const unit = 600,
    grades = ['一', '二', '三', '四', '五', '六'].map(x => x + '年级'),
    tiers = ['轻松', '标准', '挑战'];
  const symbol = ['＋', '−', '×', '÷'],
    opNames = ['加法', '减法', '乘法', '除法'];
  const bands = [
    ['10 以内加减', '20 以内加减', '100 以内加减'],
    ['加减与小乘法表', '百以内加减、表内乘除', '进退位、乘除混合'],
    ['百以内加减、表内乘除', '两位数加减、乘除一位数', '跨百加减、两位数巧乘'],
    ['整十数与乘除', '巧算加减、整十乘除', '整百与两位数的口算'],
    ['整数与一位小数', '小数加减、乘除整数', '小数乘除与凑整'],
    ['整数与小数', '小数和简单分数', '分数与小数四则']
  ];
  const maxSum = [[10, 20, 100], [30, 100, 150], [100, 160, 300], [150, 400, 1000], [160, 300, 500], [180, 300, 600]];
  function rng(seed) {
    let x = seed >>> 0;
    const next = () => {
      x = Math.imul(1664525, x) + 1013904223 >>> 0;
      return x / 4294967296;
    };
    const int = (a, b) => a + Math.floor(next() * (b - a + 1));
    function shuffle(a) {
      const b = [...a];
      for (let i = b.length - 1; i > 0; i--) {
        const j = int(0, i);
        [b[j], b[i]] = [b[i], b[j]];
      }
      return b;
    }
    return {
      next,
      int,
      shuffle,
      pick: a => a[int(0, a.length - 1)]
    };
  }
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const ops = g => g === 1 ? [0, 1] : [0, 1, 2, 3];
  function value(q) {
    const [op, a, b] = q;
    return op === 0 ? a + b : op === 1 ? a - b : op === 2 ? a * b / unit : a * unit / b;
  }
  function fmt(n, style = 'i') {
    if (n % unit === 0) return String(n / unit);
    if (style === 'f') {
      const f = gcd(n, unit);
      return n / f + '/' + unit / f;
    }
    return String(Math.round(n / unit * 100) / 100);
  }
  function key(q) {
    const [op, a, b] = q;
    return [op, ...(op === 0 || op === 2 ? [Math.min(a, b), Math.max(a, b)] : [a, b])].join('.');
  }
  function text(q) {
    return fmt(q[1], q[3]) + ' ' + symbol[q[0]] + ' ' + fmt(q[2], q[3]);
  }
  const isValid = q => Array.isArray(q) && q.length === 4 && [0, 1, 2, 3].includes(q[0]) && q.slice(1, 3).every(n => Number.isInteger(n) && n >= 0 && n <= 6000000) && ['i', 'd', 'f'].includes(q[3]) && !(q[0] === 3 && !q[2]) && Number.isInteger(value(q)) && value(q) >= 0;
  function simpleSum(g, d, op, r) {
    const cap = maxSum[g - 1][d],
      wide = g >= 4 && r.next() < .7;
    const step = wide ? r.pick([5, 10]) : 1;
    const shouldCarry = g === 1 ? d === 1 && r.next() < .72 : d > 0 && r.next() < .66;
    let a = 0,
      b = 0;
    for (let attempt = 0; attempt < 80; attempt++) {
      if (g === 1 && d === 0) {
        a = r.int(2, 9);
        b = r.int(1, 9);
      } else if (g === 1 && d === 1) {
        a = r.int(3, 18);
        b = r.int(2, 9);
      } else if (g <= 3) {
        const maxA = g === 3 && d === 1 ? 99 : Math.min(cap - 1, op === 0 ? Math.floor(cap * .82) : cap);
        a = r.int(g === 1 ? 11 : g === 2 ? 9 : 18, maxA);
        b = r.int(g === 3 && d === 1 ? 11 : 2, g === 1 ? 19 : g === 2 && d === 0 ? 12 : Math.min(Math.floor(cap * .48), 89));
      } else {
        a = r.int(3, Math.max(8, Math.floor(cap * .65 / step))) * step;
        b = r.int(2, Math.max(7, Math.floor(cap * .37 / step))) * step;
      }
      if (op === 1 && a < b) [a, b] = [b, a];
      if (op === 0 && a + b > cap) continue;
      if (shouldCarry && attempt < 35 && (op === 0 ? a % 10 + b % 10 < 10 : a % 10 >= b % 10)) continue;
      return [op, a * unit, b * unit, 'i'];
    }
    return [op, (op === 0 ? 6 : 8) * unit, 3 * unit, 'i'];
  }
  function integerProduct(g, d, op, r) {
    let a, b;
    if (g === 2 || g === 3 && d === 0) {
      a = r.int(2, g === 2 && d === 0 ? 5 : 9);
      b = r.int(2, 9);
    } else if (g === 3 && d === 2 && op === 2 && r.next() < .27) {
      b = r.pick([10, 11, 12]);
      a = b === 12 ? r.pick([20, 25, 30]) : r.pick([16, 18, 20, 22, 24, 25, 30]);
    } else if (g === 3) {
      a = r.int(d === 1 ? 11 : 16, d === 1 ? 24 : 39);
      b = r.int(2, d === 1 ? 6 : 9);
    } else if (d === 0) {
      a = r.pick([10, 12, 15, 20, 25, 30]);
      b = r.int(2, 8);
    } else {
      a = r.pick(d === 1 ? [12, 14, 15, 16, 20, 24, 25, 30, 40] : [12, 15, 16, 20, 24, 25, 30, 40, 50, 75, 125]);
      b = r.pick(d === 1 ? [3, 4, 5, 6, 8, 10] : [4, 5, 6, 8, 10, 12, 20]);
    }
    if (op === 2) return r.int(0, 1) ? [op, a * unit, b * unit, 'i'] : [op, b * unit, a * unit, 'i'];
    return [op, a * b * unit, b * unit, 'i'];
  }
  function decimal(d, op, r) {
    const fine = d === 2 && r.next() < .38,
      step = fine ? 6 : 60;
    if (op < 2) {
      let a = r.int(5, fine ? 150 : 65) * step,
        b = r.int(2, fine ? 90 : 35) * step;
      if (a % unit === 0 && b % unit === 0) b += step;
      if (op === 1 && a < b) [a, b] = [b, a];
      return [op, a, b, 'd'];
    }
    let a = r.int(2, fine ? 46 : 28) * step;
    if (a % unit === 0) a += step;
    const b = d === 2 && r.next() < .4 ? r.pick([300, 120, 60]) : r.int(2, d === 0 ? 5 : 9) * unit;
    if (!Number.isInteger(a * b / unit) || a * b / unit % 6 !== 0) return decimal(d, op, r);
    return op === 2 ? [op, a, b, 'd'] : [op, a * b / unit, b, 'd'];
  }
  function fractional(d, op, r) {
    const den = r.pick(d === 2 ? [3, 4, 5, 6, 8, 10, 12] : [2, 3, 4, 6, 8]),
      step = unit / den;
    if (op < 2) {
      let a = r.int(1, den - 1) * step;
      const other = d === 2 && den % 2 === 0 ? den / 2 : den;
      let b = r.int(1, Math.max(1, other - 1)) * unit / other;
      if (op === 1 && a < b) [a, b] = [b, a];
      return [op, a, b, 'f'];
    }
    if (d === 2 && r.next() < .75) {
      const divisor = r.pick([unit / 2, unit / 3, unit * 2 / 3, unit / 4, unit * 3 / 4, unit / 5, unit * 2 / 5, unit * 3 / 5]);
      const candidate = [op, r.int(1, den - 1) * step, divisor, 'f'],
        answer = value(candidate);
      if (Number.isInteger(answer) && unit / gcd(answer, unit) <= 24) return candidate;
    }
    const a = r.int(1, den - 1) * step,
      b = r.pick([2, 3, 4]) * unit;
    return op === 2 ? [op, a, b, 'f'] : [op, a * b / unit, b, 'f'];
  }
  function fact(g, d, op, r, style) {
    if (style === 'f') return fractional(d, op, r);
    if (style === 'd') return decimal(d, op, r);
    return op < 2 ? simpleSum(g, d, op, r) : integerProduct(g, d, op, r);
  }
  function numberStyles(g, d, plan, r) {
    if (g < 5) return [];
    const fractions = g === 6 ? [0, 3, 5][d] : 0;
    const decimals = g === 6 ? [5, 5, 3][d] : [5, 7, 8][d];
    const styles = r.shuffle([...Array(fractions).fill('f'), ...Array(decimals).fill('d'), ...Array(10 - fractions - decimals).fill('i')]);
    if (fractions && !styles.slice(0, 4).includes('f')) {
      const a = r.int(0, 3),
        b = styles.indexOf('f');
      [styles[a], styles[b]] = [styles[b], styles[a]];
    }
    if (g === 6 && d === 2 && plan.slice(0, 10).some(op => op >= 2) && !styles.some((s, i) => s === 'f' && plan[i] >= 2)) {
      const a = styles.lastIndexOf('f'),
        b = plan.findIndex(op => op >= 2);
      [styles[a], styles[b]] = [styles[b], styles[a]];
    }
    return styles;
  }
  function options(q, g, d, rank, r) {
    const y = value(q),
      [op, a, b, style] = q;
    const step = style === 'i' ? unit : style === 'f' ? Math.max(50, gcd(gcd(gcd(a, b), y), unit)) : a % 60 || b % 60 || y % 60 ? 6 : 60;
    const deltas = [step, step * 2, step * 3];
    if (style === 'i') deltas.push(unit * 10, unit * 5);
    if (op === 2 || op === 3) deltas.push(a > 0 && a < y ? a : step, b > 0 && b < y ? b : step);
    const cap = g === 1 ? maxSum[0][d] * unit : Math.max(y + Math.max(12 * step, Math.min(y, 30 * unit)), 12 * step);
    function side(sign) {
      const pool = Array.from(new Set(r.shuffle(deltas).map(n => y + sign * n))).filter(n => n >= 0 && n <= cap && n !== y);
      for (let i = 1; i <= 8 && pool.length < 2; i++) {
        const n = y + sign * i * step;
        if (n >= 0 && n <= cap && !pool.includes(n)) pool.push(n);
      }
      return pool;
    }
    const low = side(-1),
      high = side(1);
    if (low.length < rank || high.length < 2 - rank) return null;
    return [...low.slice(0, rank), y, ...high.slice(0, 2 - rank)];
  }
  function scopeOK(g, d, focus) {
    return Number.isInteger(g) && g >= 1 && g <= 6 && Number.isInteger(d) && d >= 0 && d <= 2 && (focus === -1 || ops(g).includes(focus));
  }
  // Balance the target row and numeric rank independently before placing the two distractors.
  function balancedSlots(n, r) {
    const pool = [];
    while (pool.length < n) pool.push(...r.shuffle([0, 1, 2]));
    let arranged;
    for (let attempt = 0; attempt < 30; attempt++) {
      arranged = r.shuffle(pool.slice(0, n));
      if (!arranged.some((v, i) => i > 1 && v === arranged[i - 1] && v === arranged[i - 2])) break;
    }
    return arranged;
  }
  function build({
    g,
    d,
    focus = -1,
    seed = 1,
    recent = [],
    misses = [],
    review = false
  }) {
    if (!scopeOK(g, d, focus)) throw Error('未知年级或难度');
    const r = rng(seed),
      permitted = focus < 0 ? ops(g) : [focus],
      facts = misses.filter(q => isValid(q) && permitted.includes(q[0]));
    const clean = Array.from(new Map(facts.map(q => [key(q), q])).values()).slice(0, 10);
    if (review && !clean.length) return [];
    const n = review ? clean.length : 10,
      indices = balancedSlots(n, r),
      ranks = balancedSlots(n, r),
      plan = [];
    while (plan.length < n) plan.push(...r.shuffle(permitted));
    const styles = review ? [] : numberStyles(g, d, plan, r);
    // Keep recalled mistakes apart and reserve their original operations in the mixed plan.
    const queued = r.shuffle(clean),
      scheduled = new Map();
    if (!review) {
      for (const q of queued.slice(0, 2)) {
        const pos = plan.findIndex((op, i) => i >= 2 && i < n - 1 && op === q[0] && !scheduled.has(i) && [...scheduled.keys()].every(j => Math.abs(i - j) >= 3));
        if (pos >= 0) scheduled.set(pos, q);
      }
    }
    const used = new Set(),
      avoid = new Set(recent),
      reserved = new Set([...scheduled.values()].map(key)),
      out = [];
    for (let i = 0; i < n; i++) {
      const saved = review ? queued[i] : scheduled.get(i);
      let q,
        raw = null;
      for (let j = 0; j < 350 && !raw; j++) {
        q = saved || fact(g, d, plan[i], r, styles[i]);
        if (used.has(key(q)) || !saved && reserved.has(key(q)) || !saved && j < 65 && avoid.has(key(q))) continue;
        raw = options(q, g, d, j < 50 && !saved ? ranks[i] : j < 3 ? ranks[i] : r.int(0, 2), r);
      }
      if (!raw) throw Error('题目生成失败 ' + [g, d, focus, i]);
      const answer = value(q),
        others = r.shuffle(raw.filter(n => n !== answer));
      others.splice(indices[i], 0, answer);
      out.push({
        q,
        choices: others,
        correct: indices[i]
      });
      used.add(key(q));
    }
    return out;
  }
  globalThis.FishMath = {
    unit,
    grades,
    tiers,
    symbol,
    opNames,
    bands,
    rng,
    gcd,
    ops,
    value,
    fmt,
    key,
    text,
    isValid,
    scopeOK,
    build
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = globalThis.FishMath;
})();
