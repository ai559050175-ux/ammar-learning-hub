const test = require('node:test'), assert = require('node:assert');
const fs = require('fs'), path = require('path');
const { loadApp } = require('./helpers/load-app');
const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.webmanifest'), 'utf8'));
const AR = 'أبطال عمّار', EN = "Ammar's Heroes";

test('page title, iOS app title and manifest carry the new brand', () => {
  const title = html.match(/<title>(.*?)<\/title>/)[1];
  assert.ok(title.includes(AR) && title.includes(EN), title);
  assert.match(html, new RegExp(`<meta name="apple-mobile-web-app-title" content="${EN.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}">`));
  assert.ok(manifest.name.includes(AR) && manifest.name.includes(EN), manifest.name);
  assert.strictEqual(manifest.short_name, AR);
});

test('top bar shows the brand in both languages', () => {
  for (const [lang, want] of [['ar', AR], ['en', EN]]) {
    const app = loadApp({ lang });
    app.run('renderTop()');
    const top = app.run("document.querySelector('#top').innerHTML");
    assert.ok(top.includes(want), lang);
    assert.ok(!top.includes('منصة عمّار التعليمية') && !top.includes('Ammar Learning Hub'));
  }
});

test('levels pages share one layout: back button, level cards, no stray old brand', () => {
  for (const lang of ['ar', 'en']) {
    const app = loadApp({ lang });
    for (const id of JSON.parse(app.run('JSON.stringify(visibleSubjects().map(s=>s.id))'))) {
      app.run(`renderLevels('${id}')`);
      const h = app.html();
      assert.match(h, /data-act="home"/, `${id} back`);
      assert.strictEqual((h.match(/class="lv"/g) || []).length, 4, `${id} level cards`);
    }
  }
});

test('a choice round renders buttons inside .choices and uses the shared play header', () => {
  const app = loadApp();
  app.run("startRound('math',1)"); app.run('S.i=0;renderPlay()');
  const h = app.html();
  assert.match(h, /class="playtop"/);
  assert.match(h, /class="choices"[^>]*>(\s*<button class="choice)/);
});
