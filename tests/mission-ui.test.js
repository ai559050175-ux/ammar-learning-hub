const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const { seedRandom } = require('./helpers/seed');
const J = (app, code) => JSON.parse(app.run(`JSON.stringify(${code})`));
const playAllCorrect = app => {
  const n = app.run('S.qs.length');
  for (let i = 0; i < n; i++) { app.run(`S.i=${i};renderPlay()`); app.run(`answer(S.qs[${i}].choices.findIndex(c=>c.ok))`); app.run('nextQ()'); }
};

for (const lang of ['ar', 'en']) test(`home shows the mission button (${lang})`, () => {
  const app = loadApp({ lang }); app.run('renderHome()');
  assert.match(app.html(), /data-act="mission"/);
});

test('home shows the done tile and the streak after two days', () => {
  const app = loadApp({ lang: 'ar' });
  const t = app.run('dayNumber()');
  app.run(`completeMission(2,${t - 1});completeMission(1,${t})`);
  app.run('renderHome()');
  const h = app.html();
  assert.ok(h.includes('تمّت مهمة اليوم')); assert.ok(h.includes('🔥'));
});

test('completeMission: once per day, streak rules, clock going backwards', () => {
  const app = loadApp();
  const t = 20000, s0 = app.run('totalStars()');
  assert.strictEqual(app.run(`completeMission(3,${t})`), 3);
  assert.strictEqual(app.run('totalStars()'), s0 + 3);
  assert.strictEqual(app.run(`completeMission(2,${t})`), 0);
  assert.strictEqual(app.run('totalStars()'), s0 + 3);
  assert.strictEqual(app.run(`completeMission(1,${t + 1})`), 1);
  assert.strictEqual(app.run('state.streak.n'), 2);
  assert.strictEqual(app.run(`completeMission(1,${t + 3})`), 1);
  assert.strictEqual(app.run('state.streak.n'), 1);
  const before = JSON.stringify(J(app, '[state.mstars,state.daily,state.streak]'));
  assert.strictEqual(app.run(`completeMission(3,${t})`), 0);
  assert.strictEqual(JSON.stringify(J(app, '[state.mstars,state.daily,state.streak]')), before);
  assert.deepStrictEqual(J(app, `missionStatus(${t + 10})`), { doneToday: false, dueCount: 0, streak: 0 });
});

test('a mission plays through, awards once, writes no level progress, survives rerender', () => {
  const app = loadApp(); seedRandom(app, 11);
  app.run('startMission()');
  assert.strictEqual(app.run('S.qs.length'), 10);
  playAllCorrect(app);
  assert.strictEqual(app.run('S.screen'), 'result');
  assert.strictEqual(app.run('state.mstars'), 3);
  assert.strictEqual(app.run('state.prog.mission'), undefined);
  assert.ok(app.run('!!S.newHero'), 'hero unlock fires when mission stars cross a threshold');
  app.run('rerender()');
  assert.strictEqual(app.run('S.mission'), true);
  assert.strictEqual(app.run('state.mstars'), 3);
  assert.ok(!/undefined|NaN/.test(app.html().replace(/<[^>]*>/g, ' ')));
});

test('back and levels during a mission go home; again replays without extra stars', () => {
  const app = loadApp(); seedRandom(app, 12);
  app.run('startMission()');
  app.click('back'); assert.strictEqual(app.run('S.screen'), 'home');
  app.run('startMission()'); playAllCorrect(app);
  const stars = app.run('totalStars()');
  app.click('levels'); assert.strictEqual(app.run('S.screen'), 'home');
  app.run('startMission()'); playAllCorrect(app);
  assert.strictEqual(app.run('totalStars()'), stars);
  assert.match(app.html(), /تمّت من قبل|already done/);
  app.click('again'); assert.strictEqual(app.run('S.screen'), 'play'); assert.strictEqual(app.run('S.mission'), true);
  assert.ok(!/data-act="levels"/.test(app.html()));
});

test('the mission subject never gets a levels page of its own', () => {
  const app = loadApp(); app.run("renderLevels('mission')");
  assert.strictEqual(app.run('S.screen'), 'home');
});

test('long rounds (mission 10, quizzes 20-30) use a compact progress bar, short rounds keep dots', () => {
  const app = loadApp(); seedRandom(app, 31);
  app.run('startMission()');
  let h = app.html();
  assert.match(h, /class="dots compact"/);
  assert.ok((h.match(/<i class="(done|cur)?"/g) || []).length <= 1, 'no per-question dots');
  assert.match(h, /1 \/ 10/);
  app.run('startQuiz("science")');
  h = app.html();
  assert.match(h, /class="dots compact"/); assert.match(h, /1 \/ 30/);
  app.run("startRound('math',1)");
  h = app.html();
  assert.ok(!/dots compact/.test(h)); assert.strictEqual((h.match(/<i class="(done|cur)?"><\/i>/g) || []).length, 6);
});
