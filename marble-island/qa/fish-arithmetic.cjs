'use strict';

const assert = require('node:assert/strict');

// Interpret exactly what is printed on the screen. No game-engine arithmetic is imported here.
function fraction(text) {
  assert.match(text, /^\d+(?:[./]\d+)?$/);
  if (text.includes('/')) {
    const [n, d] = text.split('/').map(BigInt);
    assert(d > 0n);
    return [n, d];
  }
  const [whole, part = ''] = text.split('.');
  return [BigInt(whole + part), 10n ** BigInt(part.length)];
}
function solve(line, choices) {
  const m = /^(\S+) ([＋−×÷]) (\S+)(?: ＝ .*)?$/.exec(line.trim());
  assert(m, 'One arithmetic operation: ' + line);
  const [a, b] = fraction(m[1]),
    [c, d] = fraction(m[3]);
  if (m[2] === '÷') assert(c !== 0n);
  const [n, den] = {
    '＋': [a * d + c * b, b * d],
    '−': [a * d - c * b, b * d],
    '×': [a * c, b * d],
    '÷': [a * d, b * c]
  }[m[2]];
  assert(n >= 0n && den > 0n);
  let rank = 0;
  const matches = [];
  const numeric = choices.map(fraction);
  numeric.forEach(([x, y], i) => {
    if (x * den === n * y) matches.push(i);
    if (x * den < n * y) rank++;
    for (let j = 0; j < i; j++) assert.notEqual(x * numeric[j][1], y * numeric[j][0], 'Distinct visible choices');
  });
  assert.equal(matches.length, 1, 'Exactly one correct displayed fish: ' + line + ' / ' + choices);
  return {
    index: matches[0],
    rank,
    op: '＋−×÷'.indexOf(m[2]),
    operands: [m[1], m[3]]
  };
}
module.exports = {
  solve
};
