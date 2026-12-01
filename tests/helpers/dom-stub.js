/* Minimal fake browser objects, just enough to run the app's scripts in Node. */
function makeElement(name, hooks) {
  const store = { innerHTML: '', textContent: '', className: '', id: '', value: '', disabled: false, children: [] };
  const classes = new Set();
  const el = new Proxy(function () {}, {
    get(_, p) {
      if (p === 'innerHTML' || p === 'textContent' || p === 'className' || p === 'id' || p === 'value' || p === 'disabled') return store[p];
      if (p === 'classList') return { add: c => classes.add(c), remove: c => classes.delete(c), toggle: c => (classes.has(c) ? classes.delete(c) : classes.add(c)), contains: c => classes.has(c) };
      if (p === 'dataset' || p === 'style') return store[p] || (store[p] = p === 'style' ? { setProperty() {} } : {});
      if (p === 'children' || p === 'childNodes') return [];
      if (p === 'nodeType') return 1;
      if (p === 'getBoundingClientRect') return () => ({ left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0 });
      if (p === 'appendChild' && hooks && hooks.onAppend) return e => { hooks.onAppend(e); return e; };
      if (p === 'select' || p === 'focus' || p === 'remove' || p === 'appendChild' || p === 'setAttribute' || p === 'addEventListener' || p === 'removeEventListener' || p === 'getBBox') return () => {};
      if (p === 'closest' || p === 'querySelector') return () => null;
      if (p === 'querySelectorAll') return () => [];
      if (p === Symbol.toPrimitive) return () => '';
      if (p in store) return store[p];
      return undefined;
    },
    set(_, p, v) { store[p] = v; return true; },
    apply() { return undefined; }
  });
  return el;
}

function makeDom() {
  let lastModal = null;
  const listeners = {};
  const app = makeElement('app'), top = makeElement('top');
  const mem = new Map();
  const localStorage = { getItem: k => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
  const document = {
    querySelector(sel) { return sel === '#app' ? app : sel === '#top' ? top : sel === '#modal' && lastModal ? lastModal : makeElement(sel); },
    querySelectorAll() { return []; },
    getElementById(id) { return id === 'app' ? app : id === 'top' ? top : null; },
    createElement: makeElement,
    createElementNS: makeElement,
    addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
    documentElement: makeElement('html'),
    body: makeElement('body', { onAppend: e => { if (e && e.id === 'modal') lastModal = e; } }),
    hidden: false
  };
  const window = { addEventListener() {}, removeEventListener() {} };
  window.window = window;
  class Audio { constructor() { this.src = ''; } play() { return Promise.resolve(); } pause() {} load() {} }
  return { document, window, localStorage, Audio, app, listeners, getAppHtml: () => app.innerHTML };
}

module.exports = { makeDom };
