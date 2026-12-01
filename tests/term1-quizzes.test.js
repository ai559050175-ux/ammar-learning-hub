const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const { seedRandom } = require('./helpers/seed');
const J = (app, code) => JSON.parse(app.run(`JSON.stringify(${code})`));

test('quizzes keep the school mark sizes and use only curriculum topics', () => {
  const app = loadApp(); seedRandom(app, 5);
  const sizes = { math: 20, english: 20, science: 30, humanities: 20 };
  for (const [id, n] of Object.entries(sizes)) for (let r = 0; r < 10; r++) {
    const qs = app.run(`buildQuiz('${id}')`); assert.strictEqual(qs.length, n, id);
    for (const q of qs) { const t = app.run(`topicOf(${JSON.stringify(q.qsubj)},${JSON.stringify({ key: q.key, title: q.title })}).id`); assert.ok(app.run(`!!CURRICULUM[${JSON.stringify(t)}]`), `${id}: ${t}`); }
  }
});

test('the English quiz covers phonics and the English units; Science covers animals, materials and properties; Humanities only humanities', () => {
  const app = loadApp(); seedRandom(app, 6);
  const subjects = id => { const s = new Set(); for (let r = 0; r < 15; r++) for (const q of app.run(`buildQuiz('${id}')`)) s.add(q.qsubj); return s; };
  const en = subjects('english'); for (const s of ['english', 'phonics']) assert.ok(en.has(s), 'english quiz lacks ' + s);
  const sc = subjects('science'); for (const s of ['science', 'props']) assert.ok(sc.has(s), 'science quiz lacks ' + s);
  assert.deepStrictEqual([...subjects('humanities')], ['humanities']);
});

test('mission defaults rotate across the curriculum subjects', () => {
  const app = loadApp();
  const subs = new Set(J(app, 'MISSION_DEFAULTS.map(d=>d[0])'));
  for (const s of ['props', 'humanities', 'punct', 'mfocus', 'phonics', 'science', 'english', 'math']) assert.ok(subs.has(s), s);
  const firsts = new Set(); for (let d = 20000; d < 20000 + J(app, 'MISSION_DEFAULTS.length'); d++) { seedRandom(app, d); const q = app.run(`buildMission(${d})`); firsts.add(q[0].msubj + q[0].mlvl); }
  assert.ok(firsts.size >= 8, 'first topic should change every day, got ' + firsts.size);
});

test('home shows seven subject tiles in a 2-column grid, the break tile fills the last pair', () => {
  const app = loadApp(); app.run('renderHome()');
  const h = app.html();
  assert.strictEqual((h.match(/<button class="card" data-act="subj"/g) || []).length, 7);
  assert.strictEqual((h.match(/<button class="card" data-act="funhub"/g) || []).length, 1);
  assert.ok(!h.includes('card wide'));
  for (const id of ['math', 'phonics', 'english', 'science', 'humanities', 'pshe', 'computing']) assert.ok(h.includes(`data-id="${id}"`), id);
});

test('report names every visible subject', () => {
  const app = loadApp({ storage: { stats: { 'phonics|1|T': { s: 'phonics', l: 1, ar: 'ت', en: 'T', n: 5, w: 4 }, 'pshe|1|U': { s: 'pshe', l: 1, ar: 'ث', en: 'U', n: 5, w: 4 } } } });
  app.run('renderReport()'); const t = app.html().replace(/<[^>]*>/g, ' ');
  assert.ok(t.includes('الفونيكس والقراءة') && t.includes('PSHE'));
});
