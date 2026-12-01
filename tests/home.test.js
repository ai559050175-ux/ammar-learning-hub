const test = require('node:test'), assert = require('node:assert');
const fs = require('fs'), path = require('path');
const { loadApp } = require('./helpers/load-app');
const fixture = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'state-v1.json'), 'utf8'));
const jpeg = 'data:image/jpeg;base64,' + 'QUJD'.repeat(20);
const text = h => h.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
const home = (opts) => { const app = loadApp(opts); app.run('renderHome()'); return { app, html: app.html() }; };

test('greeting, visible subjects, fun hub and mission slot (ar + en)', () => {
  const ar = home({ lang: 'ar' }).html, en = home({ lang: 'en' }).html;
  assert.ok(ar.includes('أهلًا عمّار'));
  assert.ok(en.includes('Hello Ammar'));
  for (const h of [ar, en]) {
    for (const id of ['math', 'english', 'science', 'humanities']) assert.ok(h.includes(`data-id="${id}"`), id);
    assert.ok(h.includes('data-act="funhub"'));
    assert.ok(h.includes('id="missionSlot"'));
    assert.ok(!h.includes('data-id="arabic"') && !h.includes('data-id="quran"'));
  }
});
test('no photo shows the hero medal, a saved photo shows the img', () => {
  const none = home({}).html;
  assert.ok(!none.includes('<img class="avatar"'));
  const app = loadApp();
  app.run(`saveProfilePhoto(${JSON.stringify(jpeg)})`); app.run('renderHome()');
  assert.ok(app.html().includes(`<img class="avatar" src="${jpeg}"`));
});
test('rank name and progress text', () => {
  const r0 = home({ lang: 'ar' }).html, r3 = home({ lang: 'ar', storage: { bonus: 72 } }).html;
  const app = loadApp(); const names = JSON.parse(app.run('JSON.stringify(LVN.map(x=>x.ar))'));
  assert.ok(r0.includes(names[0])); assert.ok(r3.includes(names[3]));
  assert.ok(r0.includes('للرتبة التالية'));
  assert.ok(!r3.includes('للرتبة التالية'));
  const e3 = home({ lang: 'en', storage: { bonus: 72 } }).html;
  assert.ok(!e3.includes('to the next rank'));
});
test('no placeholder leaks on the new home', () => {
  for (const storage of [null, fixture, { bonus: 500 }]) for (const lang of ['ar', 'en']) {
    const t = text(home({ storage, lang }).html);
    assert.ok(!/undefined|NaN|\[object Object\]|\bnull\b/.test(t), `${lang}: ${t.match(/undefined|NaN|\[object Object\]|\bnull\b/)}`);
  }
});
test('no screen links to Arabic or Quran', () => {
  const app = loadApp({ storage: { ...fixture, prog: { ...fixture.prog, arabic: { 1: { stars: 3, plays: 1 } } } } });
  const ids = JSON.parse(app.run('JSON.stringify(ALLS.map(s=>s.id))')).filter(i => i !== 'arabic' && i !== 'quran');
  for (const c of ['renderHome()', 'renderHeroes()', 'renderReport()', 'renderFunHub()', ...ids.map(i => `renderLevels('${i}')`)]) {
    app.run(c); const h = app.html();
    assert.ok(!h.includes('data-id="arabic"') && !h.includes('data-id="quran"'), c);
  }
});

test('top bar can hide the badge pill on phones and the voice picker lives in the parent corner', () => {
  const app = loadApp();
  app.run('renderTop()');
  const top = app.run("document.querySelector('#top').innerHTML");
  assert.match(top, /class="pill bdg"/);
  assert.match(top, /data-act="voice"/);
  app.run('parentMenu()');
  assert.match(app.run("document.querySelector('#modal').innerHTML"), /data-act="voice"/);
});

test('home subject grid is a fixed 2x2 / 4-up grid (no orphan tile)', () => {
  const h = home({}).html;
  assert.match(h, /<div class="grid g4">/);
  const app = loadApp(); assert.strictEqual((h.match(/<button class="card( wide)?"/g) || []).length, app.run('visibleSubjects().length') + 1);
});
