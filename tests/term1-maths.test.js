const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const { seedRandom } = require('./helpers/seed');
const app = loadApp(); seedRandom(app, 13);
const J = code => JSON.parse(app.run(`JSON.stringify(${code})`));
const draw = (n) => Array.from({ length: n }, () => app.run("GEN['math'][3]()"));

test('addition facts: a 2-digit number plus a 1-digit number within 20, answer correct', () => {
  let n = 0;
  for (const q of draw(1500)) if (q.chk && q.chk.kind === 'fact') { n++; const { a, b, answer } = q.chk; assert.ok(a >= 11 && a <= 19 && b >= 1 && b <= 9 && a + b <= 20); assert.strictEqual(answer, a + b); }
  assert.ok(n > 100);
});

test('commutative addition: complete, true/false and swap-pair questions are right', () => {
  const kinds = new Set(); let n = 0;
  for (const q of draw(2500)) if (q.chk && q.chk.kind === 'swap') {
    n++; kinds.add(q.chk.form); const { a, b, c } = q.chk;
    assert.ok(a >= 1 && b >= 1 && a + b <= 20);
    if (q.chk.form === 'complete') { assert.notStrictEqual(a, b); assert.strictEqual(q.chk.answer, b); }
    if (q.chk.form === 'truefalse') assert.strictEqual(q.chk.answer, c === a);
    if (q.chk.form === 'pair') { assert.notStrictEqual(a, b); assert.notStrictEqual(c, b); }
  }
  assert.deepStrictEqual([...kinds].sort(), ['complete', 'pair', 'truefalse']); assert.ok(n > 150);
});

test('the new maths topics are in the registry with their school week', () => {
  const C = J('CURRICULUM');
  for (const id of ['math|Addition facts (1-digit + 2-digit)', 'math|Swapping the numbers when adding']) assert.ok(C[id] && /W10/.test(C[id].week), id);
});

test('every maths topic has a school week', () => {
  const C = J('CURRICULUM'); for (const [id, e] of Object.entries(C)) if (id.startsWith('math|')) assert.ok(/^W\d/.test(e.week), id + ' ' + e.week);
});
