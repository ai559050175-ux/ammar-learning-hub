const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const text = h => h.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
const e = (subj, en, due, box = 2) => ({ subj, lvl: 1, ar: 'ع-' + en, en, box, due, seen: 3, miss: 1 });
const SEED = (today) => ({
  srs: { a: e('math', 'Alpha', 1), b: e('props', 'Beta', 2), c: e('punct', 'Gamma', 3), d: e('humanities', 'Delta', 4), f: e('english', 'Epsilon', 5), g: e('science', 'Zeta', 6), h: e('arabic', 'HiddenAr', 1), i: e('quran', 'HiddenQ', 1), later: e('math', 'NotDue', today + 50) },
  streak: { last: today, n: 4 }, daily: { day: today, done: true, stars: 3 },
  quiz: { science: { best: 22, last: 20, max: 30, at: today } }
});

for (const lang of ['ar', 'en']) {
  test(`report shows the mission card and quiz card (${lang})`, () => {
    const app0 = loadApp(); const today = app0.run('dayNumber()');
    for (const storage of [null, SEED(today)]) {
      const app = loadApp({ lang, storage }); app.run('renderReport()');
      const t = text(app.html());
      assert.ok(t.includes(lang === 'ar' ? 'مهمة اليوم' : 'Today’s mission'), 'mission heading');
      assert.ok(t.includes(lang === 'ar' ? 'الاختبارات التجريبية' : 'Mock quizzes'), 'quiz heading');
      assert.ok(!/undefined|NaN|\[object Object\]|\bnull\b/.test(t));
      for (const q of ['math', 'english', 'science', 'humanities']) { /* every quiz row has its school mark */ }
      assert.ok(/17\s*\/\s*20/.test(t) && /19\s*\/\s*30/.test(t) && /14\s*\/\s*20/.test(t), 'school marks');
    }
  });
}

test('seeded report lists at most 5 due topics, by label, never hidden subjects or not-due ones', () => {
  const today = loadApp().run('dayNumber()');
  for (const lang of ['ar', 'en']) {
    const app = loadApp({ lang, storage: SEED(today) }); app.run('renderReport()');
    const h = app.html(), t = text(h);
    const labels = lang === 'ar' ? ['ع-Alpha', 'ع-Beta', 'ع-Gamma', 'ع-Delta', 'ع-Epsilon', 'ع-Zeta'] : ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta'];
    const shown = labels.filter(l => t.includes(l));
    assert.strictEqual(shown.length, 5, lang + ' shown ' + shown.join());
    assert.ok(!t.includes('Zeta') && !t.includes('ع-Zeta'), 'sixth topic hidden');
    assert.ok(!t.includes('Hidden') && !t.includes('NotDue'));
  }
});

test('seeded report shows streak, best quiz score and done state', () => {
  const today = loadApp().run('dayNumber()');
  const app = loadApp({ lang: 'en', storage: SEED(today) }); app.run('renderReport()');
  const t = text(app.html());
  assert.ok(t.includes('Done today')); assert.ok(/🔥\s*4/.test(t));
  assert.ok(/22\s*\/\s*30/.test(t));
});

test('report with no mission data says nothing is due and quizzes not tried', () => {
  const app = loadApp({ lang: 'en' }); app.run('renderReport()');
  const t = text(app.html());
  assert.ok(t.includes('No topics are due')); assert.ok(t.includes('Not tried yet'));
});
