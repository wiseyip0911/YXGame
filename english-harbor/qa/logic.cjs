'use strict';

// Run directly in Node. Gameplay is judged against the independently loaded content,
// not against Harbor.correct(), Harbor.target() or a shuffled answer index.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const dir=path.join(__dirname,'..',process.env.EN_BANK||'dist');
for (const file of ['lexicon', 'phrases', 'dialog']) require(path.join(dir,file+'.js'));
const hasRoutes = fs.existsSync(path.join(dir, 'routes.js'));
if (hasRoutes) require(path.join(dir,'routes.js'));
else {
  console.warn('*** SKIP tide: dist/routes.js is missing. Only 90 of 108 combinations can run. ***');
  globalThis.ROUTES = [];
}
require(path.join(dir,'game.js'));
const H = globalThis.Harbor;
const banks = {fish: LEX, pair: LEX, spell: LEX, tide: ROUTES, line: LINES, radio: TALKS};
const initial = JSON.stringify(banks);
const size = {fish: 8, pair: 3, spell: 5, tide: 6, line: 4, radio: 5};
const restore = x => JSON.parse(JSON.stringify(x));
const all = n => Array.from({length: n}, (_, i) => i);
const sorted = arr => [...arr].sort();
const issued = r => r.qs.map(q => q.id);
const unique = rows => assert.equal(new Set(rows).size, rows.length, 'duplicate options or IDs');
const report = {
  combinations: 0, completeRounds: 0, questions: 0, contentCoveredByMode: {},
  topicChecks: 0, restored: 0, twoTileDirections: 0, duplicatedChunkChoices: 0, duplicatedChunkMisses: 0,
  repeatedMisses: 0, results: [0, 0, 0, 0]
};

// Reproducible coverage even in browsers where games use an unseeded RNG.
const nativeRandom = Math.random;
let seed = 0x5361696c;
const seeded = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);

function checkRound(r, list, ids) {
  const cap = size[r.m] + (r.m === 'pair' ? r.d : 0);
  assert.equal(r.qs.length, Math.min(ids.length, cap));
  const drawn = issued(r);
  unique(drawn);
  for (const {id, opts} of r.qs) {
    assert(ids.includes(id));
    assert.equal(list[id].g, r.g);
    assert.equal(list[id].d, r.d);
    unique(opts);
  }
  if (r.m === 'pair') {
    assert.deepEqual(sorted(r.left), sorted(drawn));
    assert.deepEqual(sorted(r.right), sorted(drawn));
    unique(r.right.map(id => list[id].zh));
  }
}

// The game checks one tile at a time. Verify that every possible way of
// spelling the same word with the available tiles uses the intended cuts.
// Repeated copies of an identical letter are interchangeable.
function checkCuts(word, chunks) {
  function explore(rest, remaining, chosen) {
    if (rest === '') {
      assert.deepEqual(chosen, chunks, 'different valid segmentation for ' + word);
      return;
    }
    for (const tile of new Set(remaining)) {
      if (!rest.startsWith(tile)) continue;
      const next = remaining.slice();
      next.splice(next.indexOf(tile), 1);
      explore(rest.slice(tile.length), next, [...chosen, tile]);
    }
  }
  explore(word, chunks, []);
}

function inspect(r, list, id) {
  const x = list[id];
  assert.equal(H.index(r), id);
  assert.deepEqual(H.current(r), x);
  const opts = H.options(r);
  let expected, utter;
  if (r.m === 'fish' || r.m === 'pair') {
    const ids = r.m === 'fish' ? r.qs[r.step].opts : r.right;
    assert.deepEqual(opts, ids.map(i => list[i]));
    assert.equal(opts.length, r.m === 'fish' ? 3 : r.qs.length);
    unique(opts.map(v => v.w));
    unique(opts.map(v => v.zh));
    if (r.m === 'fish' && r.d > 0) {
      assert(opts.every(v => v.topic === x.topic), 'harder fishing should use same-topic distractors');
    }
    utter = x.w;
    expected = [x.w];
  } else if (r.m === 'spell' || r.m === 'line') {
    expected = r.m === 'spell' ? x.chunks : x.parts;
    utter = r.m === 'spell' ? x.w : x.parts.join(' ') + x.end;
    assert.deepEqual(sorted(r.qs[r.step].opts), sorted(all(opts.length)));
    if (r.m === 'spell') {
      assert.equal(expected.join(''), x.w);
      checkCuts(x.w, expected);
    }
    const remaining = opts.slice();
    for (const tile of expected) {
      assert(remaining.includes(tile), 'missing tile ' + tile);
      remaining.splice(remaining.indexOf(tile), 1);
    }
    if (r.m === 'spell' && r.d === 2) {
      assert.equal(remaining.length, 1);
      assert(/^[a-z]$/.test(remaining[0]));
      assert(!x.w.includes(remaining[0]), 'spare letter belongs to the word');
    } else assert.equal(remaining.length, 0);
    // For two pieces, forbidding the ordered pair makes the answer *always*
    // right-to-left. Do not require scrambling away either possible order.
    if (expected.length > 2) {
      assert.notDeepEqual(opts.slice(0, expected.length), expected, 'already in answer order');
    }
  } else {
    expected = [x.a];
    unique(opts.map(v => v.trim().toLowerCase()));
    if (r.m === 'tide') {
      assert.equal((x.text.match(/_/g) || []).length, 1);
      utter = x.text.split('_').join(x.a);
      assert.deepEqual(sorted(opts), sorted([x.a, x.b]));
    } else {
      utter = x.q;
      assert.equal(opts.length, r.d === 0 ? 2 : 3);
      assert(opts.includes(x.a));
      assert(opts.every(v => v === x.a || x.wrong.includes(v)));
    }
  }
  assert.equal(H.utter(x), utter);
  return {values: opts.map(v => v.w || v), expected};
}

function roundTrip(r) {
  const copy = restore(r);
  assert.deepEqual(copy, r);
  if (!r.done) {
    assert.deepEqual(H.current(copy), H.current(r));
    assert.deepEqual(H.options(copy), H.options(r));
  }
  report.restored++;
  return copy;
}
function skipped(r, i) {
  const before = JSON.stringify(r);
  assert.equal(H.choose(r, i), 'skip');
  assert.equal(JSON.stringify(r), before);
}

function play(r, list, stat, grades, reached) {
  let chain = 0, best = 0;
  const order = r.m === 'pair' ? r.left.slice().reverse() : issued(r);
  const beforeTrips = stat.trips || 0;
  const finished = [];
  for (const [step, id] of order.entries()) {
    let grade = grades[step % grades.length];
    if (r.m === 'pair') {
      skipped(r, 0); // A meaning cannot be matched before a shell is open.
      r.open = id;
      for (const prior of r.found) skipped(r, r.right.indexOf(prior));
      if (step === order.length - 1) grade = 0; // Only one possible match remains.
    }
    reached.add(id);
    assert.equal(r.step, step);
    assert.equal(H.advance(r), false);
    const {values, expected} = inspect(r, list, id);
    for (const invalid of [-1, '0', 0.5, values.length]) skipped(r, invalid);
    const blocked = new Set(r.m === 'pair' ? r.found.map(i => r.right.indexOf(i)) : []);
    const available = () => all(values.length).filter(i => !blocked.has(i));
    const wrong = available().filter(i => values[i] !== expected[0]);
    if (grade !== 0) {
      assert(wrong.length, 'no distractor for deliberate error');
      const mistake = wrong[0];
      for (let repeat = 0; repeat < 2; repeat++) {
        assert.equal(H.choose(r, mistake), 'miss');
        assert.equal(r.chain, 0);
        assert.equal(r.wrong.length, 1);
        assert.equal(r.results.length, step);
        assert.equal(r.used.length, 0);
        r = roundTrip(r);
      }
      report.repeatedMisses++;
      const different = wrong.find(i => values[i] !== values[mistake]);
      if (different !== undefined) {
        assert.equal(H.choose(r, different), 'miss');
        assert.equal(r.wrong.length, 2);
      }
    }
    r.help = Math.max(0, grade - 1);
    r = roundTrip(r);
    for (const [pos, tile] of expected.entries()) {
      assert.equal(H.target(r), tile);
      for (const i of available()) assert.equal(H.correct(r, i), values[i] === tile);
      const good = available().filter(i => values[i] === tile);
      assert(good.length, 'missing answer ' + tile);
      if (good.length > 1) {
        for (const i of good) {
          const branch = restore(r);
          assert.equal(H.choose(branch, i), 'move');
          skipped(branch, i);
        }
        report.duplicatedChunkChoices++;
      }
      const index = good.at(-1);
      const end = pos === expected.length - 1;
      assert.equal(H.choose(r, index), end ? 'win' : 'move');
      blocked.add(index);
      r = roundTrip(r);
      skipped(r, index);
      assert.equal(r.done, end);
      assert.equal(r.results.length, step + Number(end));
    }
    skipped(r, 0);
    finished.push([id, grade]);
    assert.deepEqual(r.results, finished);
    chain = grade === 0 ? chain + 1 : 0;
    best = Math.max(best, chain);
    assert.equal(r.chain, chain);
    assert.equal(r.best, best);
    const old = restore(stat);
    stat = restore(H.record(stat, r));
    const counts = old.counts || [0, 0, 0, 0];
    counts[grade]++;
    assert.deepEqual(stat.counts, counts);
    assert.equal(stat.seen[id], (old.seen?.[id] || 0) + 1);
    assert.equal(stat.best, Math.max(best, old.best || 0));
    const weak = (old.weak || []).filter(i => i !== id);
    if (grade > 0) weak.push(id);
    assert.deepEqual(sorted(stat.weak), sorted(weak));
    const final = step === order.length - 1;
    assert.equal(stat.trips || 0, beforeTrips + Number(final));
    assert.equal(H.advance(r), final);
    assert.equal(r.open, -1);
    assert.equal(r.wrong.length + r.used.length + r.help, 0);
    assert.equal(r.step, step + 1);
    if (r.m === 'pair') assert.deepEqual(r.found, order.slice(0, step + 1));
    report.questions++;
    report.results[grade]++;
  }
  report.completeRounds++;
  return stat;
}

function exercise(m, g, d) {
  const list = banks[m].filter(x => x.g === g && x.d === d);
  const ids = all(list.length);
  const n = size[m] + (m === 'pair' ? d : 0);
  assert(list.length >= n);
  assert.deepEqual(H.deck(m, g, d), list);
  const reached = new Set();
  let stat = {};
  // Independent, unassisted trips must rotate unseen content into play.
  for (let pass = 0; pass < Math.ceil(list.length / n); pass++) {
    const r = H.start(m, g, d, stat);
    checkRound(r, list, ids);
    assert.equal(issued(r).filter(i => !reached.has(i)).length, Math.min(n, list.length - reached.size));
    stat = play(r, list, stat, [0], reached);
  }
  assert.equal(reached.size, list.length);
  report.contentCoveredByMode[m] = (report.contentCoveredByMode[m] || 0) + reached.size;
  for (const outcome of [1, 2, 3]) {
    const trial = H.start(m, g, d);
    const failures = play(trial, list, {}, [outcome, 0, 0], reached);
    assert(failures.counts[outcome] > 0);
    const review = H.start(m, g, d, failures, true);
    assert(review.practice);
    assert(failures.weak.every(i => issued(review).includes(i)));
    const corrected = play(review, list, failures, [0], reached);
    assert.deepEqual(corrected.weak, []);
  }
  // More weak items than fit in a voyage. Invalid remembered IDs must not displace them.
  const weak = ids.slice(-n - 1);
  const overflow = {weak: [-1, ...weak, list.length], seen: ids.map(i => weak.includes(i) ? 100 : 0)};
  assert(issued(H.start(m, g, d, overflow, true)).every(i => weak.includes(i)));
  assert(issued(H.start(m, g, d, overflow, false)).some(i => weak.includes(i)));
  if (banks[m] === LEX) {
    const topics = new Set(list.map(x => x.topic));
    assert(topics.size >= 3);
    for (const topic of topics) {
      const allowed = ids.filter(i => list[i].topic === topic);
      const priority = allowed.at(-1);
      const local = {weak: [...ids.filter(i => !allowed.includes(i)), priority]};
      const focused = H.start(m, g, d, local, true, topic);
      assert.equal(focused.focus, topic);
      checkRound(focused, list, allowed);
      assert(issued(focused).includes(priority));
      play(focused, list, {}, [0, 1, 2, 3], reached);
      report.topicChecks++;
    }
  }
  if (m === 'spell' || m === 'line') {
    // Force Fisher-Yates to return the original order and exercise ordered-tile edge cases.
    try {
      for (const id of ids) {
        Math.random = () => 0.999999;
        const r = H.start(m, g, d, {weak: [id]}, true);
        r.step = issued(r).indexOf(id);
        const {values, expected} = inspect(r, list, id);
        if (values.length === 2) {
          Math.random = () => 0;
          const other = H.start(m, g, d, {weak: [id]}, true);
          other.step = issued(other).indexOf(id);
          const flipped = inspect(other, list, id).values;
          assert.deepEqual(flipped, [...values].reverse(), 'predictable two-tile order in ' + H.utter(list[id]));
          report.twoTileDirections++;
        }
        const wrong = all(values.length).filter(i => values[i] !== expected[0]);
        const distinct = new Set();
        for (const i of wrong) {
          distinct.add(values[i]);
          assert.equal(H.choose(r, i), 'miss');
          assert.equal(r.wrong.length, distinct.size, 'same wrong letter counted twice: ' + list[id].w);
        }
        if (wrong.length > distinct.size) report.duplicatedChunkMisses++;
      }
    } finally { Math.random = seeded; }
  }
  report.combinations++;
}

try {
  Math.random = seeded;
  assert.deepEqual(sorted(Object.keys(H.modes)), sorted(Object.keys(banks)));
  for (const m of Object.keys(banks)) {
    if (m === 'tide' && !hasRoutes) continue;
    for (let g = 1; g <= 6; g++) for (let d = 0; d <= 2; d++) {
      try { exercise(m, g, d); }
      catch (error) { console.error({mode: m, grade: g, difficulty: d}); throw error; }
    }
  }
  assert.equal(report.combinations, hasRoutes ? 108 : 90);
  assert(report.twoTileDirections > 0);
  assert(report.results.every(n => n >= report.combinations));
  assert(report.duplicatedChunkChoices > 0 && report.duplicatedChunkMisses > 0);
  assert(initial === JSON.stringify(banks), 'game mutated the source banks');
  if(!process.env.EN_BANK)fs.writeFileSync(path.join(__dirname,'rotation-results.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify(report, null, 2));
} finally {
  Math.random = nativeRandom;
}
