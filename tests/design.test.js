const test = require('node:test'), assert = require('node:assert');
const fs = require('fs'), path = require('path');
const css = fs.readFileSync(path.join(__dirname, '..', 'css', 'app.css'), 'utf8');
const rootBlocks = [...css.matchAll(/:root\s*\{([^}]*)\}/g)].map(m => m[1]).join(';');
const TOKENS = { '--sky1': '#bfe6ff', '--cream': '#fff5cf', '--orange': '#ff7a3d', '--orange-d': '#e85d1c', '--navy': '#14284b', '--ink': '#27304d', '--soft': '#4f5b78', '--r-card': '24px', '--r-btn': '20px', '--shadow-press': '0 5px 0 rgba(0,0,0,.14)', '--tap': '56px' };

test('design tokens are declared in :root', () => {
  const missing = [];
  for (const [k, v] of Object.entries(TOKENS)) {
    const re = new RegExp(k.replace(/-/g, '\\-') + '\\s*:\\s*' + v.replace(/[.()+*?^$|[\]\\]/g, '\\$&'));
    if (!re.test(rootBlocks)) missing.push(`${k}:${v}`);
  }
  assert.deepStrictEqual(missing, []);
});

test('no font-size below 14px outside print', () => {
  const noPrint = css.replace(/@media\s+print\s*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '');
  const small = [...noPrint.matchAll(/([^{}]+)\{[^{}]*font-size:\s*(\d+(?:\.\d+)?)px/g)].filter(m => +m[2] < 14).map(m => `${m[1].trim().slice(0, 50)} -> ${m[2]}px`);
  assert.deepStrictEqual(small, []);
});

test('shared components use the tokens', () => {
  for (const sel of ['.card', '.lv', '.choice', '.qcard', '.btn', '.pill']) {
    const blocks = [...css.matchAll(new RegExp('(?:^|\\})\\s*' + sel.replace('.', '\\.') + '\\s*\\{([^}]*)\\}', 'g'))].map(m => m[1]).join(';');
    assert.match(blocks, /var\(--(r-card|r-btn|shadow-press|tap)\)/, `${sel} does not use a token`);
  }
});
