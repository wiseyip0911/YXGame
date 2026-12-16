(() => {
  'use strict';

  const B = Bay;
  function make(id, g, d, r) {
    let red,
      blue,
      transfer = 0,
      prompt,
      hint,
      base = '',
      a = 0,
      b = 0,
      c = 0;
    const small = r.int(1, g === 1 ? 3 + d : g === 2 ? 4 + d : 5 + d);
    if (id === 'split') {
      red = r.int(1, g === 1 ? 3 + d : 5 + d);
      blue = r.int(2, g === 1 ? 4 + d : 6 + d);
      const askRed = Boolean(r.int(0, 1));
      prompt = (askRed ? '红船装 ' + red : '蓝船装 ' + blue) + ' 箱';
      hint = '点要装货的那条船，每点一次就从另一条船搬过来一箱。';
    } else if (id === 'difference' || id === 'move') {
      const gap = id === 'move' && d === 0 ? 0 : r.int(id === 'move' ? 0 : 1, 2 + g + d);
      const lower = small + (id === 'move' ? 2 : 0),
        redLarger = Boolean(r.int(0, 1));
      red = lower + (redLarger ? gap : 0);
      blue = lower + (redLarger ? 0 : gap);
      prompt = gap ? (redLarger ? '红船比蓝船' : '蓝船比红船') + '多 ' + gap + ' 箱' : '两船一样多';
      hint = '一箱从蓝船搬到红船，红加一、蓝减一，两船的差会变两箱。';
    } else if (id === 'times') {
      const factor = r.int(2, Math.min(5, 2 + Math.floor(g / 2) + d)),
        redLarger = Boolean(r.int(0, 1));
      red = small * (redLarger ? factor : 1);
      blue = small * (redLarger ? 1 : factor);
      prompt = (redLarger ? '红船是蓝船的 ' : '蓝船是红船的 ') + factor + ' 倍';
      hint = '把少的那船看成一份，另一船要有几份？两船一起用完所有箱子。';
    } else if (id === 'equation') {
      a = r.int(2, d === 0 ? 2 : 4);
      c = r.int(1, 2 + d);
      const redSmall = Boolean(r.int(0, 1));
      red = redSmall ? small : a * small + c;
      blue = redSmall ? a * small + c : small;
      prompt = redSmall ? '蓝船 = 红船 × ' + a + ' ＋ ' + c : '红船 = 蓝船 × ' + a + ' ＋ ' + c;
      hint = '先从总箱数里留出多出来的那几箱，剩下的按相同的份分。';
    } else {
      const pair = r.pick(d === 0 ? [[1, 2], [2, 3], [1, 3]] : [[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [1, 4]]);
      [a, b] = r.int(0, 1) ? pair : [pair[1], pair[0]];
      c = r.int(2, Math.min(5, 2 + d + 1));
      red = a * c;
      blue = b * c;
      if (id === 'share') {
        base = g >= 5 && d > 0 && r.int(0, 1) ? 'blue' : 'all';
        prompt = base === 'blue' ? '红船是蓝船的 ' + B.frac(a, b) : '红船占总数的 ' + B.frac(a, a + b);
        hint = base === 'blue' ? '这里把蓝船单独当作一整份。看清两船各占几份，再分总箱数。' : '把整个码头的货看作 1。先按分母分份，再取红船的份数。';
      } else {
        prompt = '红船 ∶ 蓝船 = ' + a + ' ∶ ' + b;
        hint = '总份数是红、蓝两边的份数之和。先算一份有几箱。';
      }
    }
    const total = red + blue;
    if (id === 'move' || id === 'arrival') {
      const direction = r.int(0, 1) ? 1 : -1;
      const max = Math.min(direction > 0 ? blue : red, 1 + d + (g >= 5 ? 1 : 0));
      transfer = direction * r.int(1, max);
      hint = '目标指到港时的两船。先配出到港的样子，再把途中搬的箱子反向搬回。';
    }
    const goal = red + transfer;
    const startChoices = Array.from({
      length: total + 1
    }, (_, i) => i).filter(i => i !== goal && Math.abs(i - goal) <= Math.max(4, Math.ceil(total * .65)));
    const start = r.pick(startChoices);
    return {
      key: B.signature(id, total, red, transfer, prompt),
      g,
      d,
      red,
      blue,
      total,
      transfer,
      goal,
      start,
      base,
      a,
      b,
      c,
      prompt,
      context: transfer ? '途中　' + (transfer > 0 ? '红 → 蓝　' : '蓝 → 红　') + Math.abs(transfer) + ' 箱' : '两船合计 ' + total + ' 箱',
      hint,
      confirm: '发船'
    };
  }
  function judge(t, departure) {
    if (!Number.isInteger(departure) || departure < 0 || departure > t.total) return B.fail('load', '把两条船的货装好再试。');
    const arrived = departure - t.transfer,
      blue = t.total - arrived;
    if (t.transfer && departure === t.red) return B.fail('before', '你配出的是到港的数量。出发后还会搬 ' + Math.abs(t.transfer) + ' 箱。');
    if (arrived < 0 || blue < 0) return B.fail('empty', '途中要搬的货不够。先给出货的那条船多装一些。');
    if (arrived === t.red) return B.ok((t.transfer ? '到港' : '装好') + '时红船 ' + arrived + ' 箱、蓝船 ' + blue + ' 箱，正好！');
    if (t.transfer) return B.fail('arrival', '照这样发船，到港是红 ' + arrived + '、蓝 ' + blue + '。再调出发时的货。');
    if (t.id === 'share') return B.fail('base', t.base === 'blue' ? '这次以蓝船为整体。分数要和蓝船的箱数比较。' : '分母对应两船的总量。再看红船占了总数的几份。');
    if (t.id === 'ratio') return B.fail('ratio', '箱数的比还不对。两边同时乘同一个数，比才相同。');
    if (t.id === 'equation') return B.fail('equation', '把两船现在的箱数代入等式，两边还不相等。');
    return B.fail('relation', '这次红船 ' + arrived + ' 箱，蓝船 ' + blue + ' 箱。两边的关系还差一点。');
  }
  function hold(color, n, done) {
    const name = color === 'red' ? '红船' : '蓝船';
    const crates = Array.from({
      length: n
    }, () => '<i aria-hidden="true"></i>').join('');
    return '<button type="button" data-b="cargo" data-val="' + (color === 'red' ? 1 : -1) + '" class="cargo-boat ' + color + '" aria-label="搬一箱到' + name + '" ' + (done ? 'disabled' : '') + '><strong>' + name + ' <em>' + n + '</em> 箱</strong><span class="cargo-deck" aria-hidden="true">' + crates + '</span><span class="cargo-keel"></span></button>';
  }
  function render(t, a, done) {
    const red = done ? a - t.transfer : a,
      blue = t.total - red;
    const attrs = 'role="slider" tabindex="' + (done ? -1 : 0) + '" aria-label="出发时红船装几箱" aria-valuemin="0" aria-valuemax="' + t.total + '" aria-valuenow="' + a + '"';
    return '<div class="shipping ' + (done ? 'launched' : '') + '"><div class="manifest"><span>共 ' + t.total + ' 箱</span><b>' + (done ? '已到港' : '出发装货') + '</b></div><div class="boat-pair" style="--crate-rows:' + Math.ceil(t.total / 8) + '">' + hold('red', red, done) + hold('blue', blue, done) + (done && t.transfer ? '<i class="moving-crate ' + (t.transfer < 0 ? 'to-red' : '') + '" aria-hidden="true"></i>' : '') + '</div></div>' + (!done ? '<div class="load-range bay-range" ' + attrs + ' data-control="cargo"><div class="load-rail" data-track><i style="width:' + a / t.total * 100 + '%"></i><b style="left:' + a / t.total * 100 + '%">↔</b></div></div><div class="board-caption"><span>拖动分货</span><span>点船微调一箱</span></div>' : '<div class="board-caption">出发　红 ' + a + ' · 蓝 ' + (t.total - a) + (t.transfer ? '　　 到港　红 ' + red + ' · 蓝 ' + blue : '') + '</div>');
  }
  B.handlers.dock = {
    make,
    initial: t => t.start,
    valid: (t, a) => Number.isInteger(a) && a >= 0 && a <= t.total,
    judge,
    solution: t => t.goal,
    render
  };
})();
