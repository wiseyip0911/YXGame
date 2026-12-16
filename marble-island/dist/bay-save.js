(() => {
  'use strict';

  const B = Bay,
    S = FishSave,
    ops = ['add', 'sub', 'mul', 'div'];
  const tag = m => 'bay_run_' + m + '_v1';
  const logKey = (g, d) => 'bay_evidence_' + g + '_' + d;
  const outcomes = ['独立完成', '改后完成', '提示后完成', '看过示范', '错网'];
  const diagnostics = {
    reflection: '对折位置',
    array: '行与列',
    area: '单位面积',
    perimeter: '围栏长度',
    islands: '边相连',
    count: '对应数量',
    front: '正面轮廓',
    side: '右面轮廓',
    hidden: '遮挡和体积',
    before: '出发与到港',
    arrival: '调运方向',
    empty: '可搬货量',
    ratio: '两船份数',
    base: '分数的整体',
    equation: '等量关系',
    relation: '两船的关系',
    unit: '单位或单位长度',
    direction: '移动方向',
    low: '位置偏低或偏左',
    high: '位置偏高或偏右',
    whole: '整体与部分',
    legend: '每图代表的量',
    total: '全图总量',
    category: '图例与柱高',
    level: '高低与变化',
    period: '两组数据',
    calc: '口算得数'
  };
  function validRound(r) {
    if (!r || r.v !== 1 || !B.courseOK(r.m, r.g, r.d) || !Number.isInteger(r.seed) || !Array.isArray(r.cards) || r.cards.length < 2 || r.cards.length > 4) return false;
    const ids = B.skills(r.m, r.g, r.d);
    if (!r.cards.every(c => Array.isArray(c) && c.length === 2 && ids.includes(c[0]) && Number.isInteger(c[1]) && c[1] >= 0 && c[1] <= 4294967295)) return false;
    if (!Number.isInteger(r.i) || r.i < 0 || r.i >= r.cards.length || !['play', 'won', 'demo', 'end'].includes(r.phase)) return false;
    if (r.phase === 'end' && r.i !== r.cards.length - 1) return false;
    if (!Array.isArray(r.results) || r.results.length !== (r.phase === 'play' ? r.i : r.i + 1)) return false;
    if (!r.results.every(x => Array.isArray(x) && x.length === 3 && Number.isInteger(x[0]) && x[0] >= 0 && x[0] <= 3 && Number.isInteger(x[1]) && x[1] >= 0 && typeof x[2] === 'string')) return false;
    if (!Number.isInteger(r.errors) || r.errors < 0 || typeof r.hint !== 'boolean' || typeof r.diag !== 'string') return false;
    return B.handlers[r.m].valid(current(r), r.board);
  }
  function current(r) {
    return B.task(r.m, r.g, r.d, ...r.cards[r.i]);
  }
  function read(m) {
    const r = S.readData(tag(m));
    return validRound(r) ? r : null;
  }
  function save(r) {
    S.writeData(tag(r.m), r);
  }
  function visit(m, g, d) {
    S.writeData('bay_last_v1', {
      m,
      g,
      d
    });
  }
  function last() {
    const x = S.readData('bay_last_v1');
    return x && (x.m === 'fish' ? FishMath.scopeOK(x.g, x.d, -1) : B.courseOK(x.m, x.g, x.d)) ? x : null;
  }
  function start(m, g, d, practice = [], previous = null) {
    const seed = B.randSeed(),
      avoid = previous ? previous.cards.map(c => B.task(m, previous.g, previous.d, ...c).key) : [];
    const firstVisit = !loadBook(g, d).seen[m];
    const cards = B.deck(m, g, d, seed, practice, avoid, firstVisit);
    const r = {
      v: 1,
      m,
      g,
      d,
      seed,
      cards,
      i: 0,
      errors: 0,
      hint: false,
      diag: '',
      phase: 'play',
      results: [],
      board: null
    };
    r.board = B.handlers[m].initial(current(r));
    save(r);
    visit(m, g, d);
    return r;
  }
  function open(m, g, d, replay = false) {
    let r = read(m);
    if (!r || r.g !== g || r.d !== d || replay && r.phase === 'end') return start(m, g, d, [], r && r.g === g && r.d === d ? r : null);
    visit(m, g, d);
    sync(r);
    return r;
  }
  function loadBook(g, d) {
    const raw = S.readData(logKey(g, d)) || {};
    const book = {
      skills: {
        ...(raw.skills || {})
      },
      seen: {
        ...(raw.seen || {})
      }
    };
    if (raw.v === 2) {
      for (const [id, entry] of Object.entries(book.skills)) {
        const e = empty();
        if (Array.isArray(entry)) {
          let i = 0;
          for (const part of entry) {
            if (typeof part === 'string') e[6] = part;else if (i < 6) e[i++] = part;
          }
        }
        book.skills[id] = e;
      }
    }
    return book;
  }
  const empty = () => [0, 0, 0, 0, 0, 0, ''];
  function writeBook(g, d, book) {
    const skills = {};
    for (const id of Object.keys(book.skills)) {
      const entry = evidence(book, id);
      const counts = entry.slice(0, 6);
      while (counts.length && counts.at(-1) === 0) counts.pop();
      if (entry[6]) counts.push(entry[6]);
      skills[id] = counts;
    }
    S.writeData(logKey(g, d), {
      v: 2,
      skills,
      seen: book.seen
    });
  }
  function evidence(book, id) {
    const e = book.skills[id];
    return Array.isArray(e) && e.length === 7 && e.slice(0, 6).every(n => Number.isInteger(n) && n >= 0) ? e.slice() : empty();
  }
  function record(book, m, seed, i, id, outcome, errors, diag) {
    const previous = book.seen[m];
    if (previous && previous[0] === seed && previous[1] >= i) return false;
    const e = evidence(book, id);
    e[outcome]++;
    e[5] += errors;
    if (Object.hasOwn(diagnostics, diag)) e[6] = diag;
    book.skills[id] = e;
    book.seen[m] = [seed, i];
    return true;
  }
  function sync(r) {
    const book = loadBook(r.g, r.d);
    let changed = false;
    r.results.forEach(([method, errors, diag], i) => {
      if (record(book, r.m, r.seed, i, r.cards[i][0], method, errors, diag)) changed = true;
    });
    if (changed) writeBook(r.g, r.d, book);
  }
  function fish(round) {
    const book = loadBook(round.g, round.d);
    let changed = false;
    round.hits.forEach(([choice], i) => {
      const q = round.deck[i],
        right = q[4 + choice] === FishMath.value(q);
      if (record(book, 'fish', round.seed, i, ops[q[0]], right ? 0 : 4, right ? 0 : 1, right ? '' : 'calc')) changed = true;
    });
    if (changed) writeBook(round.g, round.d, book);
    if (!round.review && round.hits.length === 10 && round.hits.length === round.deck.length) collect('fish');
  }
  function album() {
    const ports = S.readData('bay_cards_v1')?.ports;
    return Array.isArray(ports) ? [...new Set(ports.filter(m => Object.hasOwn(B.modes, m)))] : [];
  }
  function collect(m) {
    const ports = album();
    if (!ports.includes(m)) S.writeData('bay_cards_v1', {
      ports: [...ports, m]
    });
  }
  function finish(r, demo = false) {
    const method = demo ? 3 : r.hint ? 2 : r.errors ? 1 : 0;
    r.results.push([method, r.errors, r.diag]);
    r.phase = demo ? 'demo' : 'won';
    save(r);
    sync(r);
  }
  function next(r) {
    if (r.phase !== 'won' && r.phase !== 'demo') return;
    if (r.i + 1 === r.cards.length) {
      r.phase = 'end';
      collect(r.m);
    } else {
      r.i++;
      r.phase = 'play';
      r.errors = 0;
      r.diag = '';
      r.hint = false;
      r.lastTry = '';
      r.showError = false;
      r.board = B.handlers[r.m].initial(current(r));
    }
    save(r);
  }
  globalThis.BaySave = {
    current,
    read,
    save,
    open,
    start,
    next,
    finish,
    sync,
    fish,
    visit,
    last,
    loadBook,
    evidence,
    outcomes,
    diagnostics,
    album,
    collect
  };
})();
