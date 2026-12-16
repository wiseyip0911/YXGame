'use strict';

const assert = require('node:assert/strict'),
  fs = require('node:fs'),
  path = require('node:path');
require('../dist/fish-math.js');
for (const part of ['core', 'buoy', 'reef', 'dock', 'radio']) require('../dist/bay-' + part + '.js');
const O = require('./bay-oracle.cjs');
const report = {
  seeds: 120,
  combinations: 0,
  rounds: 0,
  stations: 0,
  skillCounts: {},
  byGrade: [],
  dupeInRound: 0,
  alternateGardens: 0,
  checks: {},
  transferTrials: 0,
  transferChanged: 0
};
const bump = key => report.checks[key] = (report.checks[key] || 0) + 1;
const hFor = t => Bay.handlers[t.mode];
function independent(t) {
  if (t.mode === 'buoy') return O.position(t.prompt, t.labels[0], t.labels.at(-1), t.n, t.unit);
  if (t.mode === 'dock') return O.loading(t.prompt, t.total, t.transfer);
  if (t.mode === 'reef') {
    const h = hFor(t),
      m = O.describe(t.form, t.w, t.h);
    return O.garden(t.prompt, t.context, {
      w: t.w,
      h: t.h,
      locked: t.locked,
      initial: h.initial(t),
      axis: t.axis,
      front: t.stack ? m.front : null,
      side: t.stack ? m.side : null
    });
  }
  const perc = t.parts?.map(x => x / t.parts.reduce((a, b) => a + b));
  return O.stationRadio(t.prompt, {
    times: t.data,
    values: t.data,
    counts: t.counts,
    mult: t.mult,
    parts: perc,
    morning: t.morning,
    changes: t.changes,
    step: t.unit,
    reference: t.id === 'whole' ? t.reference : -1,
    known: t.id === 'whole' ? t.data[t.reference] : t.data.reduce((a, b) => a + b)
  });
}
function misconceptions(t, h, solution) {
  if (t.mode === 'buoy' || t.mode === 'dock' || t.id === 'mean' || t.id === 'trend') {
    const max = t.mode === 'buoy' ? t.n : t.mode === 'dock' ? t.total : t.id === 'trend' ? 3 : t.max;
    for (let n = 0; n <= max; n++) assert.equal(h.judge(t, n).ok, n === solution, 'Every input: ' + t.key);
    if (t.transfer) {
      assert.equal(h.judge(t, t.red).code, 'before');
      bump('arrivalVsDeparture');
    }
    if (t.id === 'trend') {
      const absolute = t.drop ? Math.min(...t.data) : Math.max(...t.data),
        day = t.data.indexOf(absolute);
      if (day >= 1) {
        assert.equal(h.judge(t, day - 1).code, 'level');
        bump('peakVsChange');
      }
    }
  } else if (t.mode === 'radio') {
    solution.forEach((v, i) => {
      const wrong = solution.slice();
      wrong[i] = (v + 1) % (t.max + 1);
      assert(!h.judge(t, wrong).ok);
    });
    if (t.id === 'compare') {
      assert.equal(h.judge(t, t.morning.map(v => v / t.unit)).code, 'period');
      bump('morningVsAfternoon');
    }
    if (t.id === 'whole' && t.data[t.reference] < t.data.reduce((a, b) => a + b)) {
      assert.equal(h.judge(t, t.goal.map(() => 0)).code, 'whole');
      bump('partVsWhole');
    }
  } else {
    const different = solution.join() !== t.form.join();
    if (different) report.alternateGardens++;
    if (t.id === 'volume') {
      const m = O.describe(solution, t.w, t.h),
        caps = O.towers(m.front, m.side, null);
      if (m.sum !== caps.reduce((a, b) => a + b)) {
        assert.equal(h.judge(t, caps).code, 'hidden');
        bump('sameViewsWrongVolume');
      }
    }
    if (t.id === 'fence') {
      const original = O.describe(solution, t.w, t.h);
      const compact = O.garden('种出 ' + original.n + ' m² 的花圃', '每格边长 1 m', {
        w: t.w,
        h: t.h,
        initial: [],
        locked: []
      });
      if (O.describe(compact, t.w, t.h).edges !== original.edges) {
        assert.equal(h.judge(t, compact).code, 'perimeter');
        bump('sameAreaWrongFence');
      }
    }
    if (t.id === 'mirror') {
      const wrong = solution.slice();
      const i = wrong.findIndex((_, i) => !t.locked.includes(i));
      wrong[i] = 1 - wrong[i];
      assert.equal(h.judge(t, wrong).code, 'reflection');
      bump('wrongReflection');
    }
  }
}
for (let g = 1; g <= 6; g++) {
  const skillSet = new Set();
  for (let d = 0; d < 3; d++) for (const m of ['buoy', 'reef', 'dock', 'radio']) {
    const allowed = Bay.skills(m, g, d);
    const firstVisit = Bay.deck(m, g, d, 37, [], [], true);
    assert.equal(firstVisit[0][0], allowed[0], 'First visit must open on the postcard activity');
    assert.deepEqual(new Set(firstVisit.map(card => card[0])), new Set(allowed));
    report.combinations++;
    const signatures = new Set();
    for (let seed = 0; seed < report.seeds; seed++) {
      const round = Bay.deck(m, g, d, Math.imul(seed + 1, 1664525) >>> 0);
      assert.equal(round.length, 4);
      assert.deepEqual(new Set(round.map(c => c[0])), new Set(allowed));
      const keys = [];
      for (const entry of round) {
        const t = Bay.task(m, g, d, ...entry),
          h = hFor(t),
          a = independent(t);
        assert(h.valid(t, a), t.key);
        assert(h.judge(t, a).ok, t.key + ' independent action: ' + JSON.stringify(a));
        assert(!h.judge(t, h.initial(t)).ok, 'Startup wins ' + t.key);
        assert(h.judge(t, h.solution(t)).ok, 'Demonstration ' + t.key);
        assert(t.prompt.length <= 36, t.prompt);
        misconceptions(t, h, a);
        keys.push(t.key);
        signatures.add(t.key);
        report.skillCounts[t.id] = (report.skillCounts[t.id] || 0) + 1;
        skillSet.add(t.id);
        report.stations++;
      }
      if (keys.length !== new Set(keys).size) report.dupeInRound++;
      if (seed < 15) {
        const id = round[0][0],
          again = Bay.deck(m, g, d, seed + 991, [id], keys).map(c => Bay.task(m, g, d, ...c));
        assert(again.length === 2 && again.every(t => t.id === id));
        report.transferTrials++;
        if (again.every(t => !keys.includes(t.key))) report.transferChanged++;
      }
      report.rounds++;
    }
    assert(signatures.size >= 8, m + '/' + g + '/' + d + ' only ' + signatures.size);
  }
  report.byGrade.push({
    grade: g,
    skills: [...skillSet]
  });
}
assert.equal(report.combinations, 72);
assert.equal(Object.keys(report.skillCounts).length, 30);
assert(report.alternateGardens > 100);
for (const k of ['sameAreaWrongFence', 'sameViewsWrongVolume', 'arrivalVsDeparture', 'peakVsChange', 'morningVsAfternoon', 'partVsWhole', 'wrongReflection']) assert(report.checks[k] > 20, k);
assert.equal(report.dupeInRound, 0);
assert.equal(report.transferChanged, report.transferTrials);
fs.writeFileSync(path.join(__dirname, 'bay-rules-results.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({
  combinations: report.combinations,
  rounds: report.rounds,
  stations: report.stations,
  distinctSkills: Object.keys(report.skillCounts).length,
  dupeInRound: report.dupeInRound,
  alternateGardens: report.alternateGardens,
  checks: report.checks,
  transfer: [report.transferChanged, report.transferTrials]
}));
