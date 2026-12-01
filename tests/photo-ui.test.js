const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const jpeg = 'data:image/jpeg;base64,' + 'QUJD'.repeat(20);
const modal = app => app.run("document.querySelector('#modal').innerHTML");

for (const lang of ['ar', 'en']) {
  test(`parent corner has the photo button and the privacy sentence (${lang})`, () => {
    const app = loadApp({ lang });
    app.run('parentMenu()');
    const m = modal(app);
    assert.match(m, /data-act="photo"/);
    assert.ok(lang === 'ar' ? m.includes('على هذا الجهاز فقط') && m.includes('رمز النسخة الاحتياطية') : m.includes('stays on this device only') && m.includes('backup code'));
  });
}

test('applyPhotoDataUrl keeps the previous photo when the new one is invalid', () => {
  const app = loadApp();
  assert.strictEqual(app.run(`applyPhotoDataUrl(${JSON.stringify(jpeg)})`), true);
  assert.strictEqual(app.run('applyPhotoDataUrl("data:text/plain;base64,AAAA")'), false);
  assert.strictEqual(app.run('loadProfilePhoto()'), jpeg);
});

test('a saved photo appears on home and removing it brings the medal back', () => {
  const app = loadApp();
  app.run(`applyPhotoDataUrl(${JSON.stringify(jpeg)})`);
  app.run('renderHome()');
  assert.ok(app.html().includes('<img class="avatar"'));
  app.run('removeProfilePhoto()');
  app.run('renderHome()');
  assert.ok(!app.html().includes('<img class="avatar"'));
  assert.strictEqual(app.run('loadProfilePhoto()'), null);
});

test('the photo editor modal offers save, remove and cancel', () => {
  const app = loadApp();
  app.run('photoModal({naturalWidth:1200,naturalHeight:1600,width:1200,height:1600},"blob:x")');
  const m = modal(app);
  for (const a of ['photosave', 'photoclear', 'photocancel']) assert.match(m, new RegExp(`data-act="${a}"`));
  assert.match(m, /id="phz"/);
});
