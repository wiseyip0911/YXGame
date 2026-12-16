'use strict';

// Run with node qa/dialog.cjs. No browser, speakers, or network required.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createHash } = require('node:crypto');

const bank = process.env.EN_BANK || 'dist';
const source = fs.readFileSync(path.join(__dirname, '..', bank, 'dialog.js'), 'utf8');
const scope = {};
vm.runInNewContext(source, scope, { timeout: 2000, filename: 'dialog.js' });
const all = scope.TALKS;
assert(Array.isArray(all));

const normalize = str => str.toLowerCase().replace(/[^a-z]/g, '');
const count = (rows, get) => new Set(rows.map(get)).size;
const mean = nums => nums.reduce((total, n) => n + total, 0) / nums.length;
const spoken = (line, max, id) => {
  assert.equal(typeof line, 'string', id);
  assert(line.length <= max && line === line.trim(), id + ' 长度异常 ' + line);
  assert(/^[A-Z][a-zA-Z,.!? '\-]*[.!?]$/.test(line), id + ' 英语字符或标点异常 ' + line);
  assert(!/ {2}| [,.?!]|[,.?!][^ ]|\b[a-z]+'\b'/.test(line), id + ' 英语空格或标点异常 ' + line);
};
function translation(line, max, id) {
  assert.equal(typeof line, 'string', id);
  assert(line.length <= max && line === line.trim(), id + ' 中文长度异常 ' + line);
  assert(/[一-龥]/.test(line) && !/[<>|\r\n]/.test(line), id + ' 中文字段异常 ' + line);
}

// Keep saved indices stable within each grade and difficulty, even with expanded calls.
const legacy = all.filter(t => !t.family);
const raw = source.split('// Short messages')[0].split(/\r?\n/).filter(row => row.includes('|') && !row.includes('split('));
assert.equal(legacy.length, 216);
const originalDigest = createHash('sha256').update(JSON.stringify(legacy.map(
  ({g,d,q,a,wrong,zh,reply,tip,skill}) => [g,d,q,a,...wrong,zh,reply,tip,skill]
))).digest('hex');
assert.equal(originalDigest, '806e2917bf569c9fb9d671caa7c2f0740710bb982ed76cedc4875db069739669', '原 216 条来电的内容或顺序已变化');
assert.equal(raw.length, legacy.length);
for (const row of raw) assert.equal(row.split('|').length, 8, row);
assert.deepEqual(Array.from(legacy, t => [t.q, t.a, ...t.wrong, t.zh, t.reply, t.tip, t.skill].join('|')), raw.map(s => s.trim()));
assert.equal(count(all, t => normalize(t.q)), all.length, '来电语音重复');
assert.equal(count(all, t => t.zh), all.length, '来电中译重复');
assert(count(all, t => normalize(t.a)) >= .90 * all.length, '应答语句重复过多');
assert(!/undefined|null|#\d/.test(JSON.stringify(all)), '题目中包含未填充字段');

for (const [i, t] of all.entries()) {
  const id = '第' + (i + 1) + '条 ' + t.q;
  assert(Number.isInteger(t.g) && t.g >= 1 && t.g <= 6, id);
  assert([0, 1, 2].includes(t.d), id);
  spoken(t.q, 54, id);
  assert(Array.isArray(t.wrong) && t.wrong.length === 2, id);
  const choices = [t.a, ...t.wrong];
  choices.forEach(s => spoken(s, 36, id));
  assert.equal(count(choices, normalize), 3, id + ' 选项相同');
  translation(t.zh, 24, id);
  // The spelling challenges correctly show letters in both languages.
  if (/^([A-Z], )+[A-Z]\.$/.test(t.a)) {
    assert.equal(t.reply.replace(/、/g, ', ').replace('。', '.'), t.a, id);
  } else translation(t.reply, 18, id);
  translation(t.tip, 19, id);
  translation(t.skill, 5, id);
}

const grades = [];
for (let g = 1; g <= 6; ++g) {
  const rows = all.filter(t => t.g === g);
  const levels = [0, 1, 2].map(d => rows.filter(t => t.d === d));
  for (const [d, group] of levels.entries()) {
    const id = g + '年级 · 难度' + d;
    assert(group.length >= 170, id + ' 题量不足');
    const original = group.slice(0, 12);
    assert(original.every(t => !t.family), id + ' 旧题顺序有变');
    assert(count(original, t => t.skill) >= 7, id + ' 旧题情境过于集中');
    assert(count(original, t => t.tip) >= original.length - 1, id + ' 旧题提示过于重复');
    assert.equal(count(original, t => normalize(t.a)), original.length, id + ' 旧题有重复答案');
    const added = group.slice(12);
    assert(added.every(t => typeof t.family === 'string' && /^call\d+$/.test(t.family)), id + ' 新来电缺少情境标识');
    const families = new Set(added.map(t => t.family));
    assert(families.size >= 16, id + ' 情境种类不足');
    for (const key of families) {
      const uses = all.filter(t => t.family === key);
      assert(uses.length <= 12, id + ' 情境重复过多 ' + key);
      assert(uses.every(t => t.g === g && t.d === d), id + ' 情境编号跨档 ' + key);
    }
    assert(count(group, t => t.skill) >= 15, id + ' 情境过于集中');
    assert(count(added, t => t.tip) >= families.size, id + ' 情境间提示重复');
    // Grade 1 starters share one-word animal and number answers across different tasks.
    const answerRatio = (g === 1 && d === 0) ? .85 : .95;
    assert(count(group, t => normalize(t.a)) >= answerRatio * group.length, id + ' 同档应答重复过多');
  }
  const left = mean(rows.map(t => t.a.length));
  const right = mean(rows.flatMap(t => t.wrong.map(s => s.length)));
  const longest = rows.filter(t => t.wrong.every(w => t.a.length > w.length)).length;
  assert(Math.abs(left - right) < 2, g + '年级正确选项长度偏差');
  assert(longest <= rows.length * .50, g + '年级正确选项过于频繁地最长');
  const incoming = mean(rows.map(t => t.q.length));
  if (grades.length) assert(incoming > grades.at(-1).incoming, g + '年级对话平均输入过短');
  const lengths = levels.map(group => mean(group.map(t => t.q.length)));
  assert(lengths[2] > lengths[1] && lengths[1] > lengths[0], g + '年级难度梯度不明显');
  grades.push({ grade: g, levels: levels.map(l => l.length), families: levels.map(l => count(l.slice(12), t => t.family)), skills: count(rows, t => t.skill),
    incoming: +incoming.toFixed(1), reply: +left.toFixed(1), distractor: +right.toFixed(1), longest });
}

// Hand-checked anchors cover easily inverted relationships, time, and indirect answers.
for (const [cue, expected] of [
  ['How old are you?', "I'm six."],
  ['What do you do with your ears?', 'I listen.'],
  ["It's Friday today.", 'Saturday.'],
  ['We meet at a quarter past', 'Eight fifteen.'],
  ['Tom is flying', "It's Ben's."],
  ['How often does your dad', 'Every other day.'],
  ['Can we meet on Friday', 'OK, see you Friday.'],
  ['Can I have two glasses', 'Sure. Two, no ice.'],
  ["Ben's taller", 'Jo is.'],
  ['I nearly missed', "I'm glad you caught it!"],
  ['Do you mind if', 'Not at all. Go ahead.'],
  ['Can I take a rain check', "Sure, let's pick another day."]
]) {
  const matches = legacy.filter(t => t.q.startsWith(cue));
  assert.equal(matches.length, 1, cue);
  assert.equal(matches[0].a, expected, cue);
}
// Regression cases across grade bands, including common answers that also fit the prompt.
for (const [cue, expected, exclude] of [
  ['Who says meow?', 'A cat.'],
  ['Which animal has long ears?', 'A rabbit.', /kangaroo/],
  ['Where can I borrow books?', 'At a library.', /school/],
  ['Where can I go on the swings?', 'At a playground.', /school/],
  ['It is Tuesday today. What day was yesterday?', 'Yesterday was Monday.'],
  ['It is hot. What should I do?', 'You can use a fan.', /take off|sun hat/],
  ['It is a quarter to seven. What does that mean?', 'It is six forty-five.'],
  ['Where does a baker usually work?', 'At a bakery.', /kitchen|restaurant/],
  ['My trip begins on Monday. I return the next day.', 'You return on Tuesday.'],
  ['Mia is not as old as Dan. Who is younger?', 'Mia is younger.'],
  ['I left my lunch box under a chair. Where was it?', 'You left it under a chair.'],
  ['Amy beat me, and I beat Luke. Who finished last?', 'Luke finished last.'],
  ['The cake was gone in no time. What does that mean?', 'It disappeared very quickly.'],
  ['I hoped to meet a pilot, but I never got the chance.', 'You never got to meet a pilot.']
]) {
  const item = all.find(t => t.q === cue && t.family);
  assert(item, cue);
  assert.equal(item.a, expected, cue);
  if (exclude) assert(!item.wrong.some(reply => exclude.test(reply)), cue + ' 干扰项可能也正确');
}
console.log(JSON.stringify({ dialogues: all.length, originals: legacy.length, skills: count(all, t => t.skill), grades }, null, 2));

