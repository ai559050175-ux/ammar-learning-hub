const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const { seedRandom } = require('./helpers/seed');
/* subjects already migrated to the curriculum track grow as tasks land */
const DONE = ['math', 'mfocus', 'punct', 'props', 'body', 'mats', 'mspell', 'mfun', 'science', 'humanities', 'phonics', 'english', 'pshe', 'computing'];
const LEGACY = /carnivore|herbivore|omnivore|\bSpring\b|\bAutumn\b|\bRoots?\b|\bLeaves\b|\bSeed\b|\bStem\b/i;
const resolve = h => (typeof h === 'function' ? h() : h);
const strip = h => String(h).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
const J = (app, code) => JSON.parse(app.run(`JSON.stringify(${code})`));

test('every curriculum entry has a subject, a week and both languages', () => {
  const app = loadApp(); const C = J(app, 'CURRICULUM');
  assert.ok(Object.keys(C).length >= 40);
  for (const [id, e] of Object.entries(C)) {
    assert.ok(e.subj && e.week && e.ar && e.en, id);
    assert.strictEqual(id, e.subj + '|' + e.en);
  }
});

test('migrated subjects only ask curriculum topics, and no legacy phrases appear', () => {
  const app = loadApp(); seedRandom(app, 4);
  const stray = new Set(), legacy = new Set();
  for (const lang of ['ar', 'en']) {
    app.run(`state.lang='${lang}'`);
    for (const s of DONE) for (let l = 1; l <= 4; l++) {
      if (!app.run(`!!GEN['${s}']&&typeof GEN['${s}'][${l}]==='function'`)) continue;
      for (let i = 0; i < 250; i++) {
        const q = app.run(`GEN['${s}'][${l}]()`);
        const id = app.run(`topicOf('${s}',${JSON.stringify({ key: q.key, title: q.title })}).id`);
        if (!app.run(`!!CURRICULUM[${JSON.stringify(id)}]`)) stray.add(`${s} L${l}: ${id}`);
        const texts = [typeof q.title === 'string' ? q.title : q.title.en, ...(q.choices || []).map(c => strip(resolve(c.h)))];
        for (const t of texts) if (LEGACY.test(t)) legacy.add(`${s} L${l}: ${t.slice(0, 60)}`);
      }
    }
  }
  assert.deepStrictEqual([...stray], []);
  assert.deepStrictEqual([...legacy], []);
});

test('every curriculum topic of a migrated subject can actually be asked', () => {
  const app = loadApp(); seedRandom(app, 9);
  const missing = [];
  for (const s of DONE) {
    const want = Object.keys(J(app, 'CURRICULUM')).filter(k => k.startsWith(s + '|'));
    const seen = new Set();
    for (let l = 1; l <= 4; l++) {
      if (!app.run(`!!GEN['${s}']&&typeof GEN['${s}'][${l}]==='function'`)) continue;
      for (let i = 0; i < 1500; i++) { const q = app.run(`GEN['${s}'][${l}]()`); seen.add(app.run(`topicOf('${s}',${JSON.stringify({ key: q.key, title: q.title })}).id`)); }
    }
    for (const k of want) if (!seen.has(k)) missing.push(k);
  }
  assert.deepStrictEqual(missing, []);
});
