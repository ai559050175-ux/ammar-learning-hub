/* Loads the app's <script> tags from index.html into a Node vm context.
   Inline scripts run only up to the boot code; src scripts run from disk (boot.js skipped). */
const fs = require('fs'), path = require('path'), vm = require('vm');
const { makeDom } = require('./dom-stub');
const ROOT = path.join(__dirname, '..', '..');
const BOOT_MARKER = "document.addEventListener('visibilitychange'";

function scriptsFromIndex() {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const out = [];
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/g;
  let m;
  while ((m = re.exec(html))) {
    const src = /\bsrc="([^"]+)"/.exec(m[1]);
    if (src) {
      if (path.basename(src[1]) === 'boot.js') continue;
      out.push({ name: src[1], code: fs.readFileSync(path.join(ROOT, src[1]), 'utf8') });
    } else {
      const cut = m[2].indexOf(BOOT_MARKER);
      out.push({ name: 'inline', code: cut >= 0 ? m[2].slice(0, cut) : m[2] });
    }
  }
  return out;
}

function loadApp(opts = {}) {
  const dom = makeDom();
  const errors = [];
  if (opts.storage !== undefined && opts.storage !== null)
    dom.localStorage.setItem('ammar_hub_v1', typeof opts.storage === 'string' ? opts.storage : JSON.stringify(opts.storage));
  const sandbox = {
    document: dom.document, window: dom.window, localStorage: dom.localStorage, Audio: dom.Audio,
    navigator: {}, location: { protocol: 'file:' }, console, btoa, atob,
    setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
    confirm: () => true, alert() {}, escape, unescape, performance: { now: () => 0 }
  };
  const ctx = vm.createContext(sandbox);
  for (const s of scriptsFromIndex()) vm.runInContext(s.code, ctx, { filename: s.name });
  if (opts.lang) vm.runInContext(`state.lang=${JSON.stringify(opts.lang)}`, ctx);
  return {
    run: code => vm.runInContext(code, ctx),
    html: () => dom.getAppHtml(),
    /* simulate a tap on an element with data-act (and optional dataset fields) */
    click: (act, data = {}) => { const el = { dataset: { act, ...data } }; for (const fn of dom.listeners.click || []) fn({ target: { closest: sel => (String(sel).includes('data-r') ? null : el) } }); },
    /* simulate a tap on a colouring region; returns the attributes the app set on it */
    tap: id => { const attrs = {}; const el = { dataset: { r: id }, getAttribute: k => (k === 'data-r' ? id : null), setAttribute: (k, v) => { attrs[k] = v; } };
      for (const fn of dom.listeners.click || []) fn({ target: { closest: sel => (String(sel).includes('data-r') ? el : null) } }); return attrs; },
    errors
  };
}

module.exports = { loadApp, scriptsFromIndex };
