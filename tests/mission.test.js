const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const { seedRandom } = require('./helpers/seed');
const J = (app, code) => JSON.parse(app.run(`JSON.stringify(${code})`));
const HIDDEN = ['arabic', 'quran'];
const entry = (subj, lvl, en, due, box = 1, miss = 1) => ({ subj, lvl, ar: en, en, box, due, seen: 3, miss });
const resolve = h => (typeof h === 'function' ? h() : h);
function valid(q) {
  if (q.kind === 'spell') return !!q.word;
  if (q.kind === 'match') return q.pairs && q.pairs.length >= 2;
  if (q.kind === 'order' || q.kind === 'tap') return true;
  const html = q.choices.map(c => resolve(c.h));
  return new Set(html).size === html.length && q.choices.filter(c => c.ok).length === (q.kind === 'multi' ? 2 : 1);
}
const visible = new Set(['math', 'mfocus', 'english', 'punct', 'science', 'body', 'mats', 'mspell', 'mfun', 'props', 'humanities', 'phonics', 'pshe', 'computing']);

test('fresh child: 10 valid questions from visible groups, distinct keys, differs day by day', () => {
  const firsts = new Set();
  for (let r = 0; r < 60; r++) {
    const app = loadApp(); seedRandom(app, r + 1);
    const today = 20000 + (r % 3);
    const qs = app.run(`buildMission(${today})`);
    assert.strictEqual(qs.length, 10);
    assert.strictEqual(new Set(qs.map(q => q.key)).size, 10);
    for (const q of qs) { assert.ok(visible.has(q.msubj), q.msubj); assert.ok(valid(q), q.key); assert.ok(q.mtopic && q.mtopic.id); assert.ok(q.mlvl >= 1); }
    if (r % 3 === 0) firsts.add(qs[0].msubj + qs[0].mlvl);
  }
  const a = loadApp(), b = loadApp(), c = loadApp();
  const f = app => { seedRandom(app, 5); const q = app.run('buildMission(20000)'); return q[0].msubj + q[0].mlvl; };
  const g = app => { seedRandom(app, 5); const q = app.run('buildMission(20001)'); return q[0].msubj + q[0].mlvl; };
  const h = app => { seedRandom(app, 5); const q = app.run('buildMission(20002)'); return q[0].msubj + q[0].mlvl; };
  assert.strictEqual(new Set([f(a), g(b), h(c)]).size, 3);
});

test('due topics come first, most overdue first, and every candidate appears', () => {
  const srs = {
    'props|Properties: stretchy': entry('props', 1, 'Properties: stretchy', 19995),
    'punct|Capital letters for names and I': entry('punct', 1, 'Capital letters for names and I', 20000),
    'mfocus|Odd and even': entry('mfocus', 1, 'Odd and even', 20000, 2, 3)
  };
  for (let r = 0; r < 40; r++) {
    const app = loadApp({ storage: { srs } }); seedRandom(app, r + 1);
    const qs = app.run('buildMission(20000)');
    assert.strictEqual(qs[0].mtopic.id, 'props|Properties: stretchy');
    const ids = new Set(qs.map(q => q.mtopic.id));
    for (const k of Object.keys(srs)) assert.ok(ids.has(k), k);
  }
});

test('with nothing due, a weak topic from stats is used', () => {
  const stats = { 'props|1|Properties: bendy': { s: 'props', l: 1, ar: 'x', en: 'Properties: bendy', n: 5, w: 3 } };
  for (let r = 0; r < 30; r++) {
    const app = loadApp({ storage: { stats } }); seedRandom(app, r + 1);
    const qs = app.run('buildMission(20000)');
    assert.ok(qs.some(q => q.mtopic.id === 'props|Properties: bendy'));
    assert.strictEqual(qs.length, 10);
  }
});

test('hidden subjects never appear, even if they are due or weak', () => {
  const srs = {}, stats = {};
  for (const s of HIDDEN) { srs[`${s}|T`] = entry(s, 1, 'T', 1); stats[`${s}|1|W`] = { s, l: 1, ar: 'w', en: 'W', n: 9, w: 9 }; }
  const app = loadApp({ storage: { srs, stats } }); seedRandom(app, 3);
  for (const q of app.run('buildMission(20000)')) assert.ok(!HIDDEN.includes(q.msubj));
});

test('a corrupt entry for an unknown subject is skipped, count argument respected', () => {
  const app = loadApp({ storage: { srs: { 'zzz|T': entry('zzz', 1, 'T', 1) } } }); seedRandom(app, 9);
  const qs = app.run('buildMission(20000, 4)');
  assert.strictEqual(qs.length, 4);
  for (const q of qs) assert.ok(visible.has(q.msubj));
});
