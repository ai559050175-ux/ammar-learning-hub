const test = require('node:test'), assert = require('node:assert');
const fs = require('fs'), path = require('path');
const { loadApp } = require('./helpers/load-app');
const { seedRandom } = require('./helpers/seed');
const fixture = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'state-v1.json'), 'utf8'));
const J = (app, code) => JSON.parse(app.run(`JSON.stringify(${code})`));
const Q = (key, en = 'Title') => ({ key, title: { ar: 'عنوان', en } });
const rec = (app, subj, lvl, key, first, today) => app.run(`srsRecord(${JSON.stringify(subj)},${lvl},${JSON.stringify(Q(key))},${first},${today})`);
const encode = o => 'AMMAR1.' + btoa(unescape(encodeURIComponent(JSON.stringify(o))));

test('dayNumber moves by exactly one at local midnight', () => {
  const app = loadApp();
  assert.strictEqual(app.run('dayNumber(new Date(2026,11,1,0,0,1))') - app.run('dayNumber(new Date(2026,10,30,23,59,59))'), 1);
});

test('topicOf uses the topic map, else the English title', () => {
  const app = loadApp();
  const [ar, en] = app.run('TOPIC.props.psty').split('|');
  assert.deepStrictEqual(J(app, `topicOf('props',${JSON.stringify(Q('psty:rubber band'))})`), { id: 'props|' + en, ar, en });
  assert.deepStrictEqual(J(app, `topicOf('math',${JSON.stringify(Q('zzz:1', 'My Title'))})`), { id: 'math|My Title', ar: 'عنوان', en: 'My Title' });
});

test('srsRecord box ladder, misses reset, due never in the past', () => {
  const app = loadApp();
  const days = J(app, 'BOX_DAYS');
  const e = () => J(app, "state.srs['math|Title']");
  rec(app, 'math', 1, 'zzz:1', true, 100);
  assert.deepStrictEqual([e().box, e().due], [2, 100 + days[2]]);
  for (let i = 0; i < 6; i++) rec(app, 'math', 1, 'zzz:1', true, 100);
  assert.strictEqual(e().box, 5);
  rec(app, 'math', 1, 'zzz:1', false, 200);
  assert.deepStrictEqual([e().box, e().due, e().miss], [1, 201, 1]);
  rec(app, 'math', 1, 'zzz:1', false, 201);
  assert.deepStrictEqual([e().box, e().due, e().miss], [1, 202, 2]);
  assert.strictEqual(e().seen, 9);
  const fresh = loadApp();
  rec(fresh, 'math', 1, 'zzz:1', false, 50);
  assert.deepStrictEqual([J(fresh, "state.srs['math|Title']").box, J(fresh, "state.srs['math|Title']").due], [1, 51]);
});

test('srsDue filters and orders', () => {
  const app = loadApp();
  app.run(`state.srs={a:{subj:'math',lvl:1,ar:'a',en:'a',box:3,due:10,seen:1,miss:0},b:{subj:'math',lvl:1,ar:'b',en:'b',box:1,due:8,seen:1,miss:1},c:{subj:'math',lvl:1,ar:'c',en:'c',box:2,due:10,seen:2,miss:3},d:{subj:'math',lvl:1,ar:'d',en:'d',box:1,due:99,seen:1,miss:0}}`);
  assert.deepStrictEqual(J(app, 'srsDue(10).map(e=>e.en)'), ['b', 'c', 'a']);
});

test('totalStars includes mission stars and survives a bad mstars', () => {
  assert.strictEqual(loadApp({ storage: { ...fixture, mstars: 2 } }).run('totalStars()'), 17);
  for (const bad of ['abc', -4, null, {}, [3]]) {
    const t = loadApp({ storage: { ...fixture, mstars: bad } }).run('totalStars()');
    assert.ok(Number.isFinite(t) && t >= 15, String(bad));
  }
});

test('garbage mission data is sanitised on load', () => {
  const app = loadApp({ storage: { srs: { ok: { subj: 'math', lvl: 2, ar: 'a', en: 'E', box: 99, due: 'x', seen: '2', miss: -1 }, arr: [1], str: 'x', nosubj: { en: 'x' }, num: 5 },
    daily: 'nope', streak: [1], quiz: { math: { best: 99, last: 'x', max: 20, at: 1 }, bad: 7 }, mstars: 1 } });
  const srs = J(app, 'state.srs'), keys = Object.keys(srs);
  assert.deepStrictEqual(keys, ['ok']);
  assert.ok(srs.ok.box >= 1 && srs.ok.box <= 5 && Number.isFinite(srs.ok.due) && srs.ok.seen >= 0 && srs.ok.miss >= 0);
  assert.strictEqual(app.run('state.daily'), undefined);
  assert.strictEqual(app.run('state.streak'), undefined);
  assert.deepStrictEqual(Object.keys(J(app, 'state.quiz')), ['math']);
  assert.ok(J(app, 'state.quiz.math.best') <= 20);
  app.run('renderHome()'); app.run('renderReport()');
});

test('backup round trip carries the mission data; old codes restore with defaults', () => {
  const mission = { srs: { 'math|E': { subj: 'math', lvl: 1, ar: 'a', en: 'E', box: 2, due: 10, seen: 3, miss: 1 } }, mstars: 4, daily: { day: 20000, done: true, stars: 3 }, streak: { last: 20000, n: 3 }, quiz: { math: { best: 15, last: 14, max: 20, at: 20000 } } };
  const app = loadApp({ storage: { ...fixture, ...mission } });
  const code = app.run('mkCode()');
  const o = JSON.parse(decodeURIComponent(escape(atob(code.slice(7)))));
  for (const k of Object.keys(mission)) assert.deepStrictEqual(o[k], mission[k], k);
  const other = loadApp();
  assert.strictEqual(other.run(`restoreFromCode(${JSON.stringify(code)})`), true);
  for (const k of Object.keys(mission)) assert.deepStrictEqual(J(other, `state.${k}`), mission[k], k);
  const old = loadApp({ storage: { ...fixture, ...mission } });
  assert.strictEqual(old.run(`restoreFromCode(${JSON.stringify(encode({ prog: { math: { 1: { stars: 1, plays: 1 } } } }))})`), true);
  assert.deepStrictEqual(J(old, 'state.srs'), {});
  assert.strictEqual(old.run('state.mstars||0'), 0);
  old.run('renderReport()');
});

test('finishing a normal round records spaced-repetition entries and counts a first-try miss once', () => {
  const app = loadApp(); seedRandom(app, 7);
  app.run("startRound('math',1)");
  const n = app.run('S.qs.length');
  for (let i = 0; i < n; i++) {
    app.run('S.i=' + i + ';renderPlay()');
    if (i === 0) app.run('answer(S.qs[0].choices.findIndex(c=>!c.ok))');
    app.run(`answer(S.qs[${i}].choices.findIndex(c=>c.ok))`);
    app.run('nextQ()');
  }
  const srs = J(app, 'state.srs'), vals = Object.values(srs);
  assert.ok(vals.length >= 1);
  assert.strictEqual(vals.reduce((a, e) => a + e.miss, 0), 1);
  assert.strictEqual(vals.reduce((a, e) => a + e.seen, 0), n);
  for (const e of vals) assert.ok(e.box >= 1 && e.box <= 5);
});
