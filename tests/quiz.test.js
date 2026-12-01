const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const { seedRandom } = require('./helpers/seed');
const J = (app, code) => JSON.parse(app.run(`JSON.stringify(${code})`));
const resolve = h => (typeof h === 'function' ? h() : h);
const SIZES = { math: 20, english: 20, science: 30, humanities: 20 }, SCHOOL = { math: 17, english: 17, science: 19, humanities: 14 };
const visible = new Set(['math', 'mfocus', 'english', 'punct', 'science', 'body', 'mats', 'mspell', 'mfun', 'props', 'humanities', 'phonics', 'pshe', 'computing']);
const text = h => h.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
function playQuiz(app, id, correct) {
  app.run(`startQuiz('${id}')`);
  const n = app.run('S.qs.length');
  for (let i = 0; i < n; i++) {
    app.run(`S.i=${i};renderPlay()`);
    app.run(`answer(S.qs[${i}].choices.findIndex(c=>${correct ? 'c.ok' : '!c.ok'}))`);
    app.run('nextQ()');
  }
}

test('buildQuiz: exact size, one-mark plain choice questions, distinct keys, visible subjects', () => {
  for (const id of Object.keys(SIZES)) for (let r = 0; r < 30; r++) {
    const app = loadApp(); seedRandom(app, r + 3);
    const qs = app.run(`buildQuiz('${id}')`);
    assert.strictEqual(qs.length, SIZES[id], id);
    assert.strictEqual(new Set(qs.map(q => q.key)).size, qs.length, id + ' keys');
    for (const q of qs) {
      assert.ok(!q.kind && q.max === 1 && q.part === id);
      assert.strictEqual(q.choices.filter(c => c.ok).length, 1);
      const html = q.choices.map(c => resolve(c.h)); assert.strictEqual(new Set(html).size, html.length);
      assert.ok(visible.has(q.qsubj), q.qsubj);
    }
  }
});
test('unknown quiz id gives an empty list', () => assert.deepStrictEqual(J(loadApp(), "buildQuiz('nope')"), []));

test('all correct = max, all wrong = 0, best keeps the higher score, school mark is shown', () => {
  const app = loadApp(); seedRandom(app, 21);
  playQuiz(app, 'science', true);
  assert.strictEqual(app.run('S.screen'), 'result');
  assert.strictEqual(app.run('state.quiz.science.last'), 30);
  assert.ok(text(app.html()).includes('19'));
  playQuiz(app, 'science', false);
  assert.strictEqual(app.run('state.quiz.science.last'), 0);
  assert.strictEqual(app.run('state.quiz.science.best'), 30);
  assert.ok(app.run('state.quiz.science.best') <= 30);
});

test('wrong answers feed words to review; result renders in both languages without leaks', () => {
  for (const lang of ['ar', 'en']) {
    const app = loadApp({ lang }); seedRandom(app, 22);
    playQuiz(app, 'science', false);
    assert.ok(app.run('S.wr.size') > 0);
    const t = text(app.html());
    assert.ok(t.includes(lang === 'ar' ? 'كلمات للمراجعة' : 'Words to review'));
    assert.ok(!/undefined|NaN|\[object Object\]|\bnull\b/.test(t));
    assert.ok(t.includes('19 / 30') || t.includes('19  /  30') || /19\s*\/\s*30/.test(t));
  }
});

test('quiz answers do not touch spaced repetition or topic stats', () => {
  const app = loadApp(); seedRandom(app, 23);
  playQuiz(app, 'math', false);
  assert.deepStrictEqual(J(app, 'state.srs||{}'), {});
  assert.deepStrictEqual(J(app, 'state.stats||{}'), {});
});

test('quiz menu lists four quizzes with best scores; home links to it; rerender keeps the result', () => {
  const app = loadApp({ lang: 'ar', storage: { quiz: { math: { best: 15, last: 14, max: 20, at: 20000 } } } });
  app.run('renderHome()'); assert.match(app.html(), /data-act="quizmenu"/);
  app.click('quizmenu');
  const h = app.html();
  for (const id of Object.keys(SIZES)) assert.ok(h.includes(`data-id="${id}"`), id);
  assert.ok(/15\s*\/\s*20/.test(text(h)));
  seedRandom(app, 24); app.click('quiz', { id: 'math' });
  assert.strictEqual(app.run('S.quiz'), 'math'); assert.strictEqual(app.run('S.exam'), true);
  app.click('back'); assert.strictEqual(app.run('S.screen'), 'quizmenu');
  playQuiz(app, 'english', true); app.run('rerender()');
  assert.strictEqual(app.run('S.screen'), 'result'); assert.strictEqual(app.run('state.quiz.english.last'), 20);
  app.click('quizagain'); assert.strictEqual(app.run('S.quiz'), 'english'); assert.strictEqual(app.run('S.screen'), 'play');
});
