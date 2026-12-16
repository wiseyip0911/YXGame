'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
require('../'+(process.env.EN_BANK||'dist')+'/phrases.js');
const lines = globalThis.LINES;
const unique = (values, message) => assert.equal(new Set(values).size, values.length, message);
const complete = line => line.parts.join(' ') + line.end;
const average = (group, get) => group.reduce((sum, row) => sum + get(row), 0) / group.length;
const maxParts = [0, 3, 4, 5, 5, 5, 6];
const buckets = [];
const endings = {'.':'。', '?':'？', '!':'！'};

assert(Array.isArray(lines));
assert.equal(lines.length,5400);
assert.equal(createHash('sha256').update(JSON.stringify(lines.slice(0,270))).digest('hex'),
  'e8d113cfb1bcf2e3f6c59c812c6e944a0680ed87f2599efca824158d4d9a2a36', '旧题的顺序、分块或内容改变');
assert(lines.slice(270).every(q=>/^ln[1-6][012]-\d+$/.test(q.family)&&q.family.startsWith('ln'+q.g+q.d+'-')));
unique(lines.map(r => complete(r).toLowerCase()), '重复的英文');
unique(lines.map(r => r.zh), '重复的中文');
// If two target sentences used the same movable parts in a different order,
// that could make a correct sentence fail a positional check.
unique(lines.map(r => r.parts.map(p => p.toLowerCase()).sort().join('/')), '相同词块可拼出两种语序');
for (const line of lines) {
  const {g, d, parts, end, zh, tip, skill} = line;
  const text = complete(line);
  assert(Number.isInteger(g) && g >= 1 && g <= 6, text);
  assert(Number.isInteger(d) && d >= 0 && d <= 2, text);
  assert(parts.length >= 2 && parts.length <= maxParts[g], text);
  assert(parts.every(p => p.length <= 15 && /^[A-Za-z]+(?: [A-Za-z]+)*$/.test(p)), text);
  unique(parts.map(p => p.toLowerCase()), '可互换的相同词块 ' + text);
  assert(text.length <= 60 && /^[A-Z]/.test(text), text);
  assert.doesNotMatch(text,/\b(?:undefined|null|leaded|seted|seting|sweeped|claped|claping)\b|#|at home at home/i,text);
  assert.doesNotMatch(text,/\b([a-z]+(?: [a-z]+)?) \1\b/i,text);
  assert.doesNotMatch(zh+tip,/undefined|#|过过|口口袋/i,text);
  assert(Object.hasOwn(endings, end) && zh.endsWith(endings[end]), text);
  assert(/^[\u4e00-\u9fff]{2,6}$/.test(skill), text);
  assert(/[\u4e00-\u9fff]/.test(zh) && zh.length <= 16, text);
  assert(/[\u4e00-\u9fff]/.test(tip) && tip.length <= 20, text);
  assert(!tip.toLowerCase().includes(text.slice(0, -1).toLowerCase()), '提示直接给出全句 ' + text);
  assert(!/\b(a [aeiou]|an [bcdfgjklmnpqrstvwxz])/i.test(text), '检查冠词 ' + text);
  // Keep separable particles together so "Put on your coat" and
  // "Put your coat on" cannot both be made from the same pieces.
  assert(!/\b(?:try\/on|take\/off|put\/on)\//i.test(parts.join('/')), text);
}

let prevParts = 0;
let prevWords = 0;
for (let g = 1; g <= 6; g++) {
  const grade = lines.filter(r => r.g === g);
  const partCount = average(grade, r => r.parts.length);
  const wordCount = average(grade, r => complete(r).split(' ').length);
  assert(partCount > prevParts && wordCount > prevWords, '跨年级的平均词块数和词数应递增');
  prevParts = partCount;
  prevWords = wordCount;
  for (let d = 0; d < 3; d++) {
    const rows = grade.filter(r => r.d === d);
    assert.equal(rows.length,300,[g,d]);
    assert.equal(rows.filter(x=>!x.family).length,15,[g,d]);
    assert(new Set(rows.slice(15).map(x=>x.family)).size>=15,[g,d]);
    const skills = new Set(rows.map(r => r.skill));
    assert(skills.size >= 8, [g, d]);
    for (const skill of skills) assert(rows.filter(r => r.skill === skill).length >= 5, skill);
    buckets.push(rows.length);
  }
  if (g >= 3) assert(grade.filter(r => r.end === '?').length >= 10, g);
}
assert(lines.some(r => r.g === 6 && /if/.test(complete(r))));
assert(lines.some(r => r.g === 6 && /have you ever/i.test(complete(r))));
assert(lines.some(r => r.g === 5 && /\bdid\b/i.test(complete(r))));
assert(lines.some(r => r.g === 4 && /\b\w+ing\b/.test(complete(r))));
console.log({
  sentences: lines.length,
  gradesAndLevels: buckets.length,
  questions: lines.filter(r => r.end === '?').length,
  skills: new Set(lines.map(r => r.skill)).size,
  maxTile: Math.max(...lines.flatMap(r => r.parts.map(p => p.length))),
  maxLength: Math.max(...lines.map(r => complete(r).length)),
  maxChinese: Math.max(...lines.map(r => r.zh.length)),
  maxTip: Math.max(...lines.map(r => r.tip.length))
});
