const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const { seedRandom } = require('./helpers/seed');
const app = loadApp(); seedRandom(app, 55);
const J = code => JSON.parse(app.run(`JSON.stringify(${code})`));
const draw = (lvl, n) => Array.from({ length: n }, () => app.run(`GEN['phonics'][${lvl}]()`));
const VOWELS = 'aeiou';

test('subject exists, is visible, bilingual levels', () => {
  assert.ok(J('visibleSubjects().map(s=>s.id)').includes('phonics'));
  const L = J("LVD['phonics']"); assert.strictEqual(L.length, 4); for (const l of L) assert.ok(l.ar && l.en);
  assert.deepStrictEqual(J("GROUPS['phonics']"), ['phonics']);
});

test('CVC and CCVC word tables follow their patterns', () => {
  const cvc = J('PH_CVC'), ccvc = J('PH_CCVC');
  assert.ok(cvc.length >= 8 && ccvc.length >= 6);
  for (const [, w] of cvc) assert.ok(w.length === 3 && !VOWELS.includes(w[0]) && VOWELS.includes(w[1]) && !VOWELS.includes(w[2]), 'CVC ' + w);
  for (const [, w] of ccvc) assert.ok(w.length === 4 && !VOWELS.includes(w[0]) && !VOWELS.includes(w[1]) && VOWELS.includes(w[2]) && !VOWELS.includes(w[3]), 'CCVC ' + w);
  const all = [...cvc, ...ccvc].map(x => x[1]); assert.strictEqual(new Set(all).size, all.length);
});

test('sound tables: every word contains its sound; school sounds are all present', () => {
  const S = J('PH_SOUNDS');
  for (const s of ['j', 'y', 'v', 'w', 'x', 'z', 'ch', 'sh', 'qu', 'zz', 'th', 'igh', 'ar', 'or']) assert.ok(S[s], 'missing sound ' + s);
  for (const [s, words] of Object.entries(S)) { assert.ok(words.length >= 3, s); for (const [, w] of words) assert.ok(w.includes(s), `${w} should contain ${s}`); }
  const soft = J('PH_TH.soft').map(x => x[1]), hard = J('PH_TH.hard').map(x => x[1]);
  assert.deepStrictEqual(soft.filter(w => hard.includes(w)), []);
  for (const w of [...soft, ...hard]) assert.ok(w.includes('th'), w);
  for (const w of ['thumb', 'think', 'three']) assert.ok(soft.includes(w), w);
  for (const w of ['this', 'that', 'mother', 'father']) assert.ok(hard.includes(w), w);
});

test('"which word has the sound" never offers a second right answer', () => {
  let n = 0;
  for (const l of [2, 3, 4]) for (const q of draw(l, 500)) if (q.chk && q.chk.kind === 'has-sound') {
    n++; assert.ok(q.chk.answer.includes(q.chk.sound), q.chk.answer);
    for (const w of q.chk.wrong) assert.ok(!w.includes(q.chk.sound), `${w} contains ${q.chk.sound}`);
  }
  assert.ok(n > 200);
});

test('blending questions: the sounds spell the right word and only one choice matches', () => {
  let n = 0;
  for (const q of draw(1, 500)) if (q.chk && q.chk.kind === 'blend') { n++; assert.strictEqual(q.chk.letters.join(''), q.chk.answer); assert.ok(!q.chk.wrong.includes(q.chk.answer)); assert.ok(q.chk.letters.length === q.chk.answer.length); }
  assert.ok(n > 100);
});

test('soft/hard th, vowels and consonants are always right', () => {
  const soft = new Set(J('PH_TH.soft').map(x => x[1]));
  let th = 0, vc = 0;
  for (const q of draw(3, 800)) if (q.chk && q.chk.kind === 'th') { th++; assert.strictEqual(q.chk.answer === 'soft', soft.has(q.chk.word)); }
  for (const q of draw(1, 800)) if (q.chk && q.chk.kind === 'letter-type') { vc++; assert.strictEqual(VOWELS.includes(q.chk.letter), q.chk.answer === 'vowel'); }
  assert.ok(th > 40 && vc > 40);
});

test('sight words, opinions, finding information and sequencing are consistent', () => {
  let sw = 0, op = 0, fi = 0, sq = 0;
  for (const q of draw(4, 1500)) {
    if (!q.chk) continue;
    if (q.chk.kind === 'sight') { sw++; assert.ok(q.chk.sentence.includes('___')); assert.ok(!q.chk.wrong.includes(q.chk.answer)); }
    if (q.chk.kind === 'opinion') { op++; assert.ok(/because/i.test(q.chk.answer)); for (const w of q.chk.wrong) assert.ok(!/because/i.test(w), w); }
    if (q.chk.kind === 'find-info') { fi++; assert.ok(q.chk.text.toLowerCase().includes(q.chk.answer.toLowerCase())); for (const w of q.chk.wrong) assert.ok(!q.chk.text.toLowerCase().includes(w.toLowerCase()), `${w} appears in the text`); }
    if (q.chk.kind === 'sequence') { sq++; const o = q.chk.order; assert.strictEqual(q.chk.which === 'first' ? o[0] : o[o.length - 1], q.chk.answer); assert.ok(!q.chk.wrong.includes(q.chk.answer)); }
  }
  assert.ok(sw > 40 && op > 40 && fi > 40 && sq > 40, [sw, op, fi, sq].join());
});

test('levels ask the sounds in the school order', () => {
  const sounds = lvl => { const s = new Set(); for (const q of draw(lvl, 900)) if (q.chk && q.chk.sound) s.add(q.chk.sound); return s; };
  const l2 = sounds(2), l3 = sounds(3), l4 = sounds(4);
  for (const s of ['j', 'y', 'v', 'w', 'x', 'z']) assert.ok(l2.has(s), 'L2 ' + s);
  for (const s of ['ch', 'sh', 'qu', 'zz']) assert.ok(l3.has(s), 'L3 ' + s);
  for (const s of ['igh', 'ar', 'or']) assert.ok(l4.has(s), 'L4 ' + s);
  for (const s of l2) assert.ok(['j', 'y', 'v', 'w', 'x', 'z'].includes(s), 'L2 stray ' + s);
});

test('legacy english phonics (ai ee oa, tricky words, patterns) is not part of the phonics subject', () => {
  for (const lang of ['ar', 'en']) { app.run(`state.lang='${lang}'`);
    for (const l of [1, 2, 3, 4]) for (const q of draw(l, 300)) { const t = JSON.stringify(q.choices.map(c => (typeof c.h === 'function' ? c.h() : c.h))) + JSON.stringify(q.title); assert.ok(!/\b(ai|ee|oa)\b/.test(t) || /missing/i.test(q.title.en || ''), t.slice(0, 80)); assert.ok(q.title && (q.title.ar || typeof q.title === 'string')); } }
});
