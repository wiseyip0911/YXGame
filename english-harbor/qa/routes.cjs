'use strict';
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const scope = {};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..',process.env.EN_BANK||'dist','routes.js'),'utf8'),scope,{timeout:5000});
const all = scope.ROUTES;

// Answer key in grade / tier / question order. Keep independent of the
// runtime's left-right randomization and the voice file generator.
const keys = [
  'am/are/is/are/dog/pigs/pens/bag/an/a/an/a',
  'is/is/are/am/is/are/is/are/have/have/has/has',
  'run/swim/sing/dance/my/your/her/his/Clap/Close/sit/stand',
  'boxes/bus/chairs/dishes/like/likes/like/likes/This/These/That/Those',
  'am/is/are/are/What/How/What/How/at/to/to/for',
  "is/are/Is/Are/teeth/feet/mice/children/don't/doesn't/don't/doesn't",
  'Do/Does/Do/Does/walks/fly/watches/love/an/a/an/a',
  'Where/What time/Who/How much/at/in/on/in/me/us/him/them',
  'swimming/walking/reading/doing/much/many/is/are/clean/have/eat/live',
  'comes/teaches/work/flies/at/for/from/to/fly/wash/see/open',
  'Whose/How/Why/How often/was/were/Was/were/to/of/between/from',
  'climbed/caught/went/kick/to be/climbing/to visit/pick/write/to draw/are/join',
  'took/traveled/lost/bring/longer/taller/heavier/faster/of/across/about/me',
  'mine/yours/ours/their/is/arrives/walk/drink/any/many/little/few',
  'largest/youngest/best/heaviest/from/to/to/to help/has/is/are/are',
  'won/got/stay/moved/quiet/fast/tall/kind/to get/helping/to visit/running',
  "rains/arrive/leave/comes/less/fewer/more/more/I/so/I'll/of",
  'they/it is/she is/he is/who/that/who/which/seen/eaten/ridden/finished'
];
const sentence = q => q.text.replace('_',q.a);
const other = q => q.text.replace('_',q.b);
const unique = (list, why) => assert.equal(new Set(list).size,list.length,why);
assert.ok(Array.isArray(all));
assert.equal(all.length,8640);
assert.equal(createHash('sha256').update(JSON.stringify(all.slice(0,216))).digest('hex'),
  'e725f17f1556d984fd01df98ac561c2fd26a9ee4de6a538bdac7c2c7e890d3dc', 'legacy question order or contents changed');
assert.ok(all.slice(216).every(q=>/^rt[1-6][012]-\d+$/.test(q.family)&&q.family.startsWith('rt'+q.g+q.d+'-')));
unique(all.map(q=>q.text.toLowerCase()), 'duplicate question');
unique(all.map(q=>sentence(q).toLowerCase()), 'duplicate spoken sentence');
unique(all.map(q=>q.zh), 'duplicate translation');
const valid = new Set(all.map(q=>sentence(q).toLowerCase()));
const endings = {'.':'。','?':'？','!':'！'};
for(const q of all) {
  const id = q.text;
  assert.ok(Number.isInteger(q.g) && q.g >= 1 && q.g <= 6, id);
  assert.ok([0,1,2].includes(q.d),id);
  assert.equal(q.text.split('_').length,2,id);
  assert.match(q.text,/(?:^| )_(?=[ ,.?!])/,id);
  assert.notEqual(q.a.toLowerCase(),q.b.toLowerCase(),id);
  assert.ok(!valid.has(other(q).toLowerCase()),'Distractor is a target ' + id);
  for (const x of [q.a,q.b]) {
    assert.match(x,/^[A-Za-z]+(?:'[a-z]+)?(?: [A-Za-z]+(?:'[a-z]+)?)?$/,id);
    assert.ok(x.length <= 12,id);
    const s = q.text.replace('_',x);
    assert.ok(s.length <= 48 && !/ {2}| [,.?!]|[,.?!][^ ]/.test(s),id);
    assert.match(s,/^[A-Z][A-Za-z ,.?!']+[.?!]$/,id);
  }
  assert.match(q.zh,/^[\u4e00-\u9fff，。？！]+$/,id);
  assert.ok(q.zh.length <= 16 && q.zh.endsWith(endings[id.at(-1)]),id);
  assert.match(q.tip,/[\u4e00-\u9fff]/,id);
  assert.ok(q.tip.length <= 20 && !/[<>|]/.test(q.tip),id);
  assert.match(q.skill,/^[\u4e00-\u9fff]{2,6}$/,id);
  // A few language-specific guards beyond layout and option ordering.
  const s = sentence(q);
  assert.doesNotMatch(s,/\b(?:undefined|null|leaded|seted|seting|sweeped|claped|claping)\b|#|at home at home/i,id);
  assert.doesNotMatch(s,/\b([a-z]+(?: [a-z]+)?) \1\b/i,id);
  assert.doesNotMatch(q.zh,/口口袋|过过|undefined|#/i,id);
  assert.ok(!/\b(?:a [aeiou]|an [bcdfgjklmnpqrstvwxyz])/i.test(s.replace('an hour','one hour')),id);
  if (q.skill === '说本领' || q.skill === '情态动词') {
    const third = ({go:'goes',do:'does',have:'has'})[q.a]||q.a.replace(/([^aeiou])y$/,'$1ie')+(/(s|sh|ch|x|z)$/.test(q.a)?'es':'s');
    const stem=q.a.replace(/e$/,'');
    assert.ok(q.b===third||q.b===stem+'ing'||q.b===stem+stem.at(-1)+'ing',id);
  }
  if (q.skill === '正在做' && q.g === 3) assert.ok(q.a.endsWith('ing'),id);
  if (q.skill === '两者比较') assert.match(q.a,/er$/,id);
  if (q.skill === '最高级') assert.match(q.a,/est$|^most$/,id);
  if (q.skill === '同级比较') assert.ok(!q.a.endsWith('er'),id);
  if (q.skill === '条件与时间') assert.ok(!s.includes('will '),id);
}
const grades = [];
let previous = 0;
for (let g = 1; g <= 6; g++) {
  const grade = all.filter(q=>q.g === g);
  const length = grade.reduce((n,q)=>n+sentence(q).split(' ').length,0)/grade.length;
  assert.ok(length > previous,'mean word count by grade');
  previous = length;
  for (const dir of [-1,1]) {
    const count = grade.filter(q=>dir*(q.a.length-q.b.length)>0).length;
    assert.ok(count <= grade.length / 2, 'answer length bias at grade '+g);
  }
  for (let d = 0; d < 3; d++) {
    const pack = grade.filter(q=>q.d === d);
    const id = g+'-'+d;
    assert.equal(pack.length,480,id);
    const core=pack.slice(0,12);
    assert.equal(core.map(q=>q.a).join('/'),keys[(g-1)*3+d],id);
    const skills = new Set(core.map(q=>q.skill));
    assert.equal(skills.size,3,id);
    for (const skill of skills) assert.equal(core.filter(q=>q.skill===skill).length,4,id);
    assert(new Set(pack.map(q=>q.skill)).size>=6,id);
    assert(new Set(pack.slice(12).map(q=>q.family)).size>=18,id);
    assert(new Set(pack.map(q=>q.a)).size>=8,id);
  }
  grades.push({g,meanWords:+length.toFixed(2),maxChars:Math.max(...grade.map(q=>sentence(q).length))});
}
console.log(JSON.stringify({routes:all.length,skills:new Set(all.map(q=>q.skill)).size,grades}));
