'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const M = require('../dist/fish-math.js');
const F = require('../dist/fish-motion.js');
const {
  solve
} = require('./fish-arithmetic.cjs');
const trials = 150,
  rows = [],
  positions = [0, 0, 0],
  ranks = [0, 0, 0],
  species = [0, 0, 0];
let rounds = 0,
  total = 0,
  maxRow = 0,
  maxRank = 0,
  maxSpecies = 0,
  speciesPerfect = 0,
  randomPerfect = 0,
  randomHits = 0;
const wrongReintroductions = [],
  examples = {};
let rand = 239801301;
function guess() {
  rand = Math.imul(1664525, rand) + 1013904223 >>> 0;
  return Math.floor(rand / 4294967296 * 3);
}
const canonical = ({
  q: [op, a, b]
}) => op + ':' + (op === 0 || op === 2 ? [Math.min(a, b), Math.max(a, b)] : [a, b]).join(',');
for (let g = 1; g <= 6; g++) for (let d = 0; d < 3; d++) {
  const row = {
    g,
    d,
    facts: 0,
    questions: 0,
    regroupNumerator: 0,
    regroupDenominator: 0,
    decimal: 0,
    fraction: 0,
    fractionByFraction: 0,
    twoDigitProducts: 0,
    tableBeyond: 0,
    products: 0
  };
  const facts = new Set();
  for (const focus of [-1, ...(g === 1 ? [0, 1] : [0, 1, 2, 3])]) for (let t = 0; t < trials; t++) {
    const seed = (Math.imul(t + 1, 2654435761) ^ (g * 17 + d * 5 + focus + 1) * 739) >>> 0;
    const round = M.build({
      g,
      d,
      focus,
      seed
    });
    assert.equal(round.length, 10);
    assert.equal(new Set(round.map(canonical)).size, 10);
    if (g >= 5) assert(round.filter(p => p.q[3] === 'd').length >= (g === 6 ? 3 : 5));
    if (g === 6 && d > 0) {
      assert.equal(round.filter(p => p.q[3] === 'f').length, d === 1 ? 3 : 5);
      assert(round.slice(0, 4).some(p => p.q[3] === 'f'));
      if (d === 2 && (focus < 0 || focus >= 2)) assert(round.some(p => p.q[3] === 'f' && p.q[0] >= 2));
    }
    const use = [0, 0, 0, 0],
      slots = [0, 0, 0],
      sizes = [0, 0, 0],
      kinds = [0, 0, 0];
    let lucky = 0;
    for (const [i, p] of round.entries()) {
      const line = M.text(p.q),
        choices = p.choices.map(n => M.fmt(n, p.q[3]));
      const oracle = solve(line, choices),
        {
          index,
          rank,
          op,
          operands
        } = oracle;
      assert.equal(index, p.correct);
      assert.equal(op, p.q[0]);
      if (focus >= 0) assert.equal(op, focus);
      if (g === 1) assert(op <= 1);
      const kind = F.school(seed, i)[index].kind;
      slots[index]++;
      sizes[rank]++;
      kinds[kind]++;
      positions[index]++;
      ranks[rank]++;
      species[kind]++;
      use[op]++;
      if (guess() === index) {
        lucky++;
        randomHits++;
      }
      total++;
      row.questions++;
      facts.add(canonical(p));
      if (p.q[3] === 'd' && [...operands, choices[index]].some(x => x.includes('.'))) row.decimal++;
      if (p.q[3] === 'f' && [...operands, choices[index]].some(x => x.includes('/'))) row.fraction++;
      if (op >= 2 && operands.every(x => x.includes('/'))) row.fractionByFraction++;
      if (g <= 4) assert([...operands, ...choices].every(s => /^\d+$/.test(s)));
      if (g === 1) assert([...operands, ...choices].every(s => Number(s) <= [10, 20, 100][d]));
      if (g === 2 && op >= 2) {
        const [a, b] = operands.map(Number);
        const factors = op === 2 ? [a, b] : [b, Number(choices[index])];
        assert(Math.min(...factors) >= 2 && Math.max(...factors) <= 9);
      }
      if (g === 3 && d === 1 && op < 2) assert(operands.every(x => Number(x) >= 10 && Number(x) <= 99));
      if (op < 2 && p.q[3] === 'i') {
        row.regroupDenominator++;
        const [a, b] = operands.map(Number);
        if (op === 0 ? a % 10 + b % 10 >= 10 : a % 10 < b % 10) row.regroupNumerator++;
      }
      if (g === 3 && op >= 2) {
        row.products++;
        if (op === 2 && operands.every(x => Number(x) >= 10)) row.twoDigitProducts++;
        const factor = op === 2 ? Math.max(...operands.map(Number)) : Number(choices[index]);
        if (factor > 9) row.tableBeyond++;
        if (d > 0) assert(factor > 9 && factor <= [9, 24, 39][d]);
      }
      if (focus === -1 && t === 1) (examples[g + '/' + d] ||= []).push(line + ' ＝ ' + choices[index]);
    }
    if (focus === -1) {
      const active = use.slice(0, g === 1 ? 2 : 4);
      assert(Math.max(...active) - Math.min(...active) <= 1);
    }
    assert(Math.max(...slots) <= 4 && Math.min(...slots) >= 3);
    maxRow = Math.max(maxRow, ...slots);
    maxRank = Math.max(maxRank, ...sizes);
    maxSpecies = Math.max(maxSpecies, ...kinds);
    if (kinds.includes(10)) speciesPerfect++;
    if (lucky === 10) randomPerfect++;
    rounds++;
  }
  row.facts = facts.size;
  if (g === 1 && d === 1 || g === 3 && d === 1) assert(row.regroupNumerator / row.regroupDenominator > .5);
  if (g >= 5) assert(row.decimal > row.questions * .18);
  if (g === 6 && d > 0) assert(row.fraction > row.questions * .13);
  if (g === 6 && d === 2) assert(row.fractionByFraction > row.questions * .08);
  if (g === 3 && d === 2) assert(row.twoDigitProducts > row.products * .08);
  if (g === 3 && d === 1) assert.equal(row.twoDigitProducts, 0);
  rows.push(row);
}
const scopes = rounds / trials;
assert.equal(scopes, 84);
for (const counts of [positions, ranks, species]) for (const n of counts) assert(n / total > .30 && n / total < .37);
assert(randomHits / total > .31 && randomHits / total < .36);
assert(maxRank <= 5);
for (let g = 1; g <= 6; g++) for (let d = 0; d < 3; d++) for (let seed = 1; seed <= 24; seed++) {
  const deck = M.build({
      g,
      d,
      seed
    }),
    miss = [deck[1].q, deck[6].q];
  const review = M.build({
    g,
    d,
    seed: seed + 91,
    misses: miss,
    review: true
  });
  assert.deepEqual(new Set(review.map(canonical)), new Set(miss.map(q => canonical({
    q
  }))));
  const next = M.build({
    g,
    d,
    seed: seed + 547,
    misses: miss,
    recent: deck.map(x => M.key(x.q))
  });
  const added = next.map((p, i) => ({
    p,
    i
  })).filter(({
    p
  }) => miss.some(q => canonical({
    q
  }) === canonical(p)));
  assert(added.length >= 1);
  assert(added.some(({
    i
  }) => i >= 2 && i < 9));
  wrongReintroductions.push(added.length);
  const mul = g === 1 ? 1 : 2;
  const scoped = M.build({
    g,
    d,
    focus: mul,
    seed: seed + 1,
    misses: miss
  });
  assert(scoped.every(p => p.q[0] === mul));
}
let frames = 0,
  largestSpeed = 0,
  minTargetH = 1000,
  minTargetW = 1000;
for (const [w, h] of [[298, 225], [320, 231], [368, 409], [490, 236], [480, 291], [510, 320], [420, 200]]) for (let seed = 1; seed <= 24; seed++) {
  const school = F.school(seed, seed % 10);
  assert.equal(new Set(school.map(f => f.kind)).size, 3);
  for (let t = 0; t < 90000; t += 197) {
    const boxes = school.map(f => F.place(f, w, h, t, false));
    for (const [i, b] of boxes.entries()) {
      assert(b.x - b.w / 2 >= 0 && b.x + b.w / 2 <= w && b.y - b.h / 2 >= 0 && b.y + b.h / 2 <= h);
      minTargetH = Math.min(minTargetH, b.h);
      minTargetW = Math.min(minTargetW, b.w);
      assert(b.w >= 76 && b.h >= 48);
      assert.equal(F.hit(boxes, b.x, b.y), i);
      assert.equal(F.hit(boxes, b.x + b.w / 2 + 4, b.y), i);
      if (i) assert(b.y - b.h / 2 - 5 > boxes[i - 1].y + boxes[i - 1].h / 2 + 5);
      const n = F.place(school[i], w, h, t + 20, false);
      largestSpeed = Math.max(largestSpeed, Math.hypot(b.x - n.x, b.y - n.y) * 50);
      assert.deepEqual(F.place(school[i], w, h, 0, true), F.place(school[i], w, h, t, true));
    }
    frames++;
  }
}
assert(largestSpeed < 25);
const report = {
  trials,
  scopes,
  rounds,
  questions: total,
  positions,
  ranks,
  species,
  randomHits,
  randomPerfect,
  maxRow,
  maxRank,
  maxSpecies,
  speciesPerfect,
  rows,
  examples,
  spacedRecall: {
    cases: wrongReintroductions.length,
    oneOrMore: wrongReintroductions.filter(n => n >= 1).length,
    both: wrongReintroductions.filter(n => n >= 2).length
  },
  motion: {
    frames,
    largestSpeed: Number(largestSpeed.toFixed(2)),
    minTargetH: Number(minTargetH.toFixed(2)),
    minTargetW: Number(minTargetW.toFixed(2))
  }
};
fs.writeFileSync(path.join(__dirname, 'fish-rules-results.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({
  scopes,
  rounds,
  total,
  positions,
  ranks,
  species,
  randomHits,
  randomPerfect,
  maxRow,
  maxRank,
  maxSpecies,
  speciesPerfect,
  facts: rows.map(r => r.facts),
  motion: report.motion,
  spacedRecall: report.spacedRecall
}));
