'use strict';
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const bank = process.env.EN_BANK || 'dist';
require('../'+bank+'/lexicon.js');
const words = globalThis.LEX;
// Old saves and the first 432 recordings rely on stable word positions.
assert.equal(createHash('sha256').update(JSON.stringify(words.slice(0,432))).digest('hex'),
  'eb87ad0fa3fbacc3086fbe8df30cdac493485cd6a424ba300c65d4b6ddc449a7',
  'Legacy words, tiles, or indices changed');
const confusingPairs = [
  'one won','two too to','bee be','son sun','see sea','sail sale','flower flour','pear pair',
  'here hear','week weak','right write','meat meet','wear where','buy bye by','wood would',
  'knight night','plane plain','peace piece','whole hole','no know','hour our','blue blew',
  'mail male','new knew','role roll','mom mother','dad father','scent cent','some sum',
  'tale tail','made maid','eight ate','rode road','red read','wait weight',
  'weather whether','bear bare','stair stare','break brake','die dye','allowed aloud',
  'four for','fair fare','flew flu','hair hare','heal heel',
  'steel steal','their there','threw through','waist waste','way weigh','wrote rote'
].map(group => group.split(' '));
const segmenter = new Intl.Segmenter('en', {granularity: 'grapheme'});
const seen = { w: new Set(), zh: new Set(), pic: new Set() };
const buckets = new Map();
let permutations = 0, repeats = 0;

// Explore all distinct tap orders, treating identical tiles as interchangeable.
// A different cut with the same spelling would wrongly reject a valid answer.
function checkSpell(word, chunks, result, path) {
  if (!chunks.length) {
    permutations++;
    if (result === word.w) assert.deepEqual(path, word.chunks, word.w);
    return;
  }
  for (const chunk of new Set(chunks)) {
    const left = chunks.slice();
    left.splice(left.indexOf(chunk), 1);
    checkSpell(word, left, result + chunk, [...path, chunk]);
  }
}

for (const x of words) {
  for (const k of ['w','zh']) {
    assert.ok(x[k] && !seen[k].has(x[k]), 'Repeated or empty '+ k + ' for ' + x.w);
    seen[k].add(x[k]);
  }
  assert.match(x.w,/^[a-z]{3,11}$/);
  assert.match(x.zh,/^\p{Script=Han}{1,6}$/u);
  assert.match(x.topic,/^\p{Script=Han}{1,6}$/u);
  if (x.pic) {
    assert.equal([...segmenter.segment(x.pic)].length, 1, x.w);
    assert.match(x.pic,/\p{Extended_Pictographic}|[0-9]\uFE0F\u20E3/u);
    const icon = x.g + '-' + x.d + '-' + x.pic.replaceAll('\uFE0F','');
    assert.ok(!seen.pic.has(icon), 'Repeated picture for ' + x.w);
    seen.pic.add(icon);
  }
  assert.equal(x.chunks.join(''), x.w);
  assert.ok(x.chunks.every(c => c.length >= 1 && c.length <= 4), x.w);
  assert.ok(x.chunks.length >= 2 && x.chunks.length <= 6);
  const n = new Set(x.chunks).size;
  assert.ok(n >= 2, 'No possible scramble for ' + x.w);
  if (n < x.chunks.length) repeats++;
  checkSpell(x, x.chunks, '', []);
  const key = x.g + '-' + x.d;
  if (!buckets.has(key)) buckets.set(key, []);
  buckets.get(key).push(x);
}
assert.equal(buckets.size, 18);
let lastGrade = 0;
const levels = [];
for (let g = 1; g <= 6; g++) {
  let lastTier = 0, total = 0;
  for (let d = 0; d <= 2; d++) {
    const pack = buckets.get(g+'-'+d);
    assert.equal(pack.length, 144);
    const illustrated = pack.filter(x => x.pic).length;
    if (g <= 2) assert.ok(illustrated >= 70, 'Too few pictures in '+g+'-'+d);
    for (const group of confusingPairs) {
      const matches = pack.filter(x => group.includes(x.w));
      assert.ok(matches.length <= 1, 'Confusable choices in '+g+'-'+d+': '+matches.map(x => x.w));
    }
    const topics = new Map();
    for (const {topic} of pack) topics.set(topic,(topics.get(topic) || 0) + 1);
    assert.equal(topics.size, 24);
    assert.ok([...topics.values()].every(n => n === 6));
    const count = pack.reduce((sum,x) => sum + x.chunks.length, 0);
    assert.ok(count > lastTier, 'Spelling should grow within grade ' + g);
    lastTier = count;
    total += count;
    levels.push({g,d,illustrated,meanTiles:+(count / pack.length).toFixed(2)});
  }
  assert.ok(total > lastGrade, 'Spelling should grow across grades');
  lastGrade = total;
}
assert.equal(words.length, 2592);
console.log(JSON.stringify({words: words.length, illustrations: seen.pic.size, repeats, permutations, levels}));
