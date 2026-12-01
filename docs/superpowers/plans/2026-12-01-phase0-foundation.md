# Phase 0 — Foundation and Safety Net Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Put an automated safety net (Node tests) around the existing Ammar Learning Hub, fix every real bug the tests expose, then split the 1,600-line `index.html` into plain CSS/JS files with identical behaviour.

**Architecture:** Tests load the app's scripts into a Node `vm` context with a small DOM stub (no browser, no dependencies, Node 22 `node:test`). The loader reads `index.html` and executes its `<script>` tags in order, skipping the boot code, so the same tests run before and after the file split and prove the split changed nothing. The split uses classic `<script src>` files (not ES modules) so top-level `const`/`function` globals keep working.

**Tech Stack:** Node 22 (`node --test`), Python 3 (one-off split script), plain HTML/CSS/JS, static PWA on GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-01-ammar-hub-v2-design.md` (Phase 0).

## Global Constraints

- Static site, GitHub Pages, offline PWA; iPad Safari is the main target.
- No build step, no runtime dependencies, no new npm packages (tests use only Node built-ins).
- Saved progress key `ammar_hub_v1` and backup-code prefix `AMMAR1.` must keep working unchanged.
- Arabic RTL with embedded English/digits; digit runs inside Arabic text must sit in a `.ltr` span.
- Do not change school-approved question content; only fix wrong or broken behaviour.
- Commits are local only. Do not push.
- Bump the `sw.js` cache version whenever served files change.

## Review Focus

1. **Fresh install:** empty `localStorage` must render home, levels and every round without errors.
2. **Corrupt or partial saved state:** garbage JSON, or JSON missing `prog`/`stats`/`bonus`, must not break home, report or rounds.
3. **Old backup code missing newer fields** (no `stats`, no `examBest`) restores and the parent report still renders.
4. **Digits in Arabic labels:** a run like `1 3 5 7 9` outside a `.ltr` span renders reversed in RTL; no generator may produce one.
5. **Repeated or ambiguous questions:** a round must not show the same question twice when the pool allows, and no question may have zero or two right answers.

## File Structure

- `package.json` — `"scripts": {"test": "node --test tests/"}`; no dependencies.
- `tests/helpers/dom-stub.js` — fake `document`/`window`/`localStorage`/`Audio` objects.
- `tests/helpers/load-app.js` — builds the vm context from `index.html`.
- `tests/load.test.js`, `tests/generators.test.js`, `tests/render.test.js`, `tests/state.test.js`, `tests/assets.test.js`, `tests/regressions.test.js`.
- `tests/fixtures/state-v1.json` — a realistic saved state.
- `tools/split-index.py` — one-off splitter (kept for reference).
- After the split: `css/app.css`, `js/data.js`, `js/engine.js`, `js/gen-math.js`, `js/heroes.js`, `js/gen-subjects.js`, `js/ui.js`, `js/extras.js`, `js/fun.js`, `js/focus.js`, `js/boot.js`.

---

### Task 1: Commit the current baseline

**Files:**
- Modify (commit only): `index.html`, `sw.js`, `docs/`

**Interfaces:** Produces a clean git baseline so later diffs show only Phase 0 work.

- [ ] **Step 1: Check the working tree**

Run: `cd /Users/mac/Desktop/Ammar_Game && git status --short`
Expected: `index.html`, `sw.js`, `docs/` listed as changed or new; `.claude/` untracked (leave it out).

- [ ] **Step 2: Commit**

```bash
git add index.html sw.js docs
git commit -m "Weak-spot missions (props, weather, punctuation, odd/even & length), v2 design and Phase 0 plan"
```

- [ ] **Step 3: Verify**

Run: `git status --short`
Expected: only `?? .claude/`.

---

### Task 2: Test harness that loads the app

**Files:**
- Create: `package.json`, `tests/helpers/dom-stub.js`, `tests/helpers/load-app.js`, `tests/load.test.js`

**Interfaces:**
- Produces `tests/helpers/load-app.js` exporting `loadApp(opts?: {storage?: string | object | null, lang?: 'ar' | 'en'}) -> App` where `App = { run(code: string): any, html(): string, errors: string[] }`.
  - `run` evaluates code in the app's global scope (can read `GEN`, `ALLS`, `state`, call `renderHome()` etc.).
  - `html()` returns the latest `innerHTML` written to `#app`.
  - `errors` collects exceptions thrown by app callbacks caught by the stub.
  - `storage` pre-seeds `localStorage['ammar_hub_v1']` (objects are `JSON.stringify`-ed, strings used raw, `null` means empty).
- Produces `makeDom() -> {document, window, localStorage, getAppHtml()}` in `dom-stub.js`.

- [ ] **Step 1: Write the failing test** `tests/load.test.js`

```js
const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
test('app scripts load without throwing and expose core globals', () => {
  const app = loadApp();
  assert.strictEqual(app.run('typeof GEN'), 'object');
  assert.ok(app.run('ALLS.length') >= 13);
  for (const id of ['math','english','science','props','wthr','punct','mfocus'])
    assert.ok(app.run(`ALLS.some(s=>s.id==='${id}')`), id);
});
test('boot code is not executed by the loader', () => {
  const app = loadApp();
  assert.strictEqual(app.html(), '');
});
test('renderHome writes into #app', () => {
  const app = loadApp();
  app.run('renderHome()');
  assert.ok(app.html().length > 500);
});
```

- [ ] **Step 2: Run to verify it fails**

Run: `node --test tests/load.test.js`
Expected: FAIL, `Cannot find module './helpers/load-app'`.

- [ ] **Step 3: Implement the helpers**

`dom-stub.js`: `makeDom()` returns stub objects built on a `Proxy`-based element: any property read returns a no-op function or nested stub; `innerHTML` is a plain stored string; `classList` has `add/remove/toggle/contains`; `dataset` is `{}`; `style` has `setProperty`; `querySelector('#app')` always returns the one app element, `querySelector('#top')` the top element, any other selector returns a throwaway stub; `querySelectorAll` returns `[]`; `document.createElement`/`createElementNS` return stubs; `document.documentElement`, `document.body` exist; `window` has no `speechSynthesis` (so `canSpeak()` is false) and no `AudioContext`; global `Audio` is a class with `play()` returning a resolved Promise, `pause()`, `load()`; `localStorage` is an in-memory Map with `getItem/setItem/removeItem`; `getAppHtml()` returns the last `#app` innerHTML.

`load-app.js`: read `index.html`; collect `<script>` tags in document order; inline scripts run only up to the first occurrence of the marker `document.addEventListener('visibilitychange'` (the boot code); `src` scripts run from disk, skipping any file named `boot.js`; use `vm.createContext` with the stub globals plus `console`, `btoa`, `atob`, `setTimeout`/`clearTimeout` replaced by versions that never fire (no timers in tests), `Math`, `JSON`; run each script with `vm.runInContext`. Seed storage before running. Set `state.lang` after load when `opts.lang` is given.

`package.json`: `{"name":"ammar-hub","private":true,"scripts":{"test":"node --test tests/"}}`.

- [ ] **Step 4: Run to verify it passes**

Run: `node --test tests/load.test.js`
Expected: 3 passing. If a load-time statement throws, extend the stub (do not edit app code).

- [ ] **Step 5: Commit**

```bash
git add package.json tests
git commit -m "test: vm-based harness that loads the app without a browser"
```

---

### Task 3: Generator invariant tests

**Files:**
- Create: `tests/generators.test.js`

**Interfaces:**
- Consumes `loadApp` from Task 2; app globals `GEN`, `ALLS`, `ch`/choice objects `{h, ok, cls}`, `TOPIC`, `buildRound(subj, lvl)`.
- Produces a list of failing invariants (input to Task 4).

- [ ] **Step 1: Write the tests** (all drawn 200 times per subject id in `ALLS` and level 1–4, both `lang` values)

Assertions per question `q` (resolve `h` with `typeof c.h === 'function' ? c.h() : c.h`):
- `q.key` is a non-empty string; `q.title` has non-empty `ar` and `en` (or is a string).
- `q.kind` undefined/`'multi'`: `q.choices.length >= 2`, resolved choice HTML strings are all distinct, and the count of `ok` is exactly 1 (exactly 2 for `kind==='multi'`).
- `kind==='spell'`: `q.word` non-empty; if `q.units`, `q.units.join(' ') === q.word`.
- `kind==='match'`: `q.pairs.length >= 2`, pair `id`s unique.
- `kind==='order'`: `q.items` unique by `n`.
- `kind==='tap'`: skip choice checks.
- Test name `rounds contain distinct keys`: for each subject/level run `buildRound` 30 times; assert at least `min(ROUND_LEN, 5)` distinct keys per round.
- Test name `new focus groups map every key to a topic`: for ids `props, wthr, punct, mfocus`, `TOPIC[id][key.split(':')[0]]` is a non-empty string.

- [ ] **Step 2: Run and record failures**

Run: `node --test tests/generators.test.js 2>&1 | tee /tmp/gen-failures.txt`
Expected: either all pass, or a precise list of failing subject/level/key combinations. Do not edit tests to hide a failure.

- [ ] **Step 3: Commit the tests only if they pass; otherwise commit them in Task 4 together with the fixes**

---

### Task 4: Fix the real bugs the tests found

**Files:**
- Modify: whichever generator/data lines the failures point to in `index.html`
- Create: `tests/regressions.test.js`

**Interfaces:** Consumes the failure list from Task 3. Produces zero failures in `tests/generators.test.js`.

- [ ] **Step 1: For each distinct failure, write a regression test first**

In `tests/regressions.test.js`, one `test(...)` per bug, named after the key/prefix (e.g. `m2c comparison never has two right answers`), that calls the offending generator 500 times and asserts the violated invariant.

- [ ] **Step 2: Run it and confirm it fails for the right reason**

Run: `node --test tests/regressions.test.js`
Expected: FAIL naming the same bug.

- [ ] **Step 3: Fix the generator or data** with the smallest change that satisfies the invariant (for example ensure distractors can never equal the answer, widen a pool so a round has enough distinct keys). Keep question wording untouched.

- [ ] **Step 4: Run the whole suite**

Run: `npm test`
Expected: PASS. If Task 3 found nothing, say so and keep `regressions.test.js` out of the commit.

- [ ] **Step 5: Commit**

```bash
git add index.html tests
git commit -m "fix: generator bugs found by invariant tests, with regression tests"
```

---

### Task 5: Render smoke tests and Arabic-digit lint

**Files:**
- Create: `tests/render.test.js`

**Interfaces:** Consumes `loadApp`, app functions `renderHome()`, `renderLevels(id)`, `startRound(id,l)`, `renderPlay()`, `renderReport()`, `renderHeroes()`, `renderFunHub()`, `S` (current screen state), `nextQ()`.

- [ ] **Step 1: Write the tests**

- `every screen renders in both languages`: for `lang` in `['ar','en']`, call `renderHome`, `renderHeroes`, `renderFunHub`, `renderReport`, `renderLevels(id)` for every `id` in `ALLS`; assert `app.html()` non-empty and `app.errors` empty.
- `every round renders every question`: for each subject/level `startRound`, then loop `S.qs.length` times calling `renderPlay()` after setting `S.i`; assert html non-empty.
- `no placeholder leaks`: html never contains `undefined`, `NaN`, `[object Object]`, or `null` as visible text (strip tags first, ignore attribute values).
- `arabic digit runs sit inside .ltr` (Review Focus 4): with `lang='ar'`, for 150 draws per subject/level, take each resolved choice and title html; remove `<span class="ltr">…</span>` and any `<small dir="ltr">…</small>`; assert no remaining match of `/\d+(?:\s+\d+){2,}/`.

- [ ] **Step 2: Run**

Run: `node --test tests/render.test.js`
Expected: PASS, or failures listing screen/subject. Fix app code for real failures (for the digit lint, wrap the digit run in `<span class="ltr">`), add each to `regressions.test.js`.

- [ ] **Step 3: Commit**

```bash
git add tests index.html
git commit -m "test: render smoke tests and RTL digit lint; fix leaks found"
```

---

### Task 6: Saved-state robustness and backup migration

**Files:**
- Create: `tests/state.test.js`, `tests/fixtures/state-v1.json`
- Modify (only if tests fail): load/restore code in `index.html` (`load`, `save`, `mkCode`, the `prestore` handler, `getP`, `renderReport`)

**Interfaces:** Consumes `loadApp({storage})`, globals `state`, `totalStars()`, `mkCode()`, `BK`.

- [ ] **Step 1: Create the fixture** `state-v1.json` with realistic data: `lang:"ar"`, `prog` for `math` levels 1–3 (stars 3/2/1), `science` level 1 (stars 2), `props` level 1 (stars 3), `bonus: 4`, `buddy: 2`, `examBest: 31`, `stats` with three topics. Expected `totalStars() = 3+2+1+2+3+4 = 15`.

- [ ] **Step 2: Write the tests**

- `fixture state loads and counts stars`: `totalStars()` equals 15; `renderHome()` and `renderReport()` produce html with no errors.
- `empty storage works` (Review Focus 1): `storage: null` → home, every `renderLevels`, one round per subject render.
- `garbage storage works` (Review Focus 2): `storage: '{not json'`, `'null'`, `'[]'`, `'{"lang":"en"}'`, `'{"prog":null,"stats":null}'` → `renderHome()`, `renderReport()` and one round render without errors and `totalStars()` is a finite number.
- `backup code round trip`: `mkCode()` starts with `AMMAR1.`; decoding it with `JSON.parse(decodeURIComponent(escape(atob(code.slice(BK.length)))))` returns the same `prog`, `bonus`, `buddy`, `examBest`, `stats`.
- `old backup without newer fields restores` (Review Focus 3): build a code from `{prog:{math:{1:{stars:2,plays:1}}},bonus:0}`, run the same restore logic the `prestore` handler uses (extract it into `restoreFromCode(code) -> boolean` in `index.html` if it is inline; the handler then calls it), assert `state.stats` is `{}` and `renderReport()` works.

- [ ] **Step 3: Run**

Run: `node --test tests/state.test.js`
Expected: the restore test fails first if `restoreFromCode` does not exist yet; implement it by moving the existing decode logic out of the click handler unchanged, then PASS. Fix any other failing case so it is tolerant (missing objects default to `{}`/`0`).

- [ ] **Step 4: Run the full suite and commit**

Run: `npm test`
Expected: PASS.

```bash
git add tests index.html
git commit -m "test+fix: saved-state robustness, backup code round trip"
```

---

### Task 7: Asset and offline-cache tests

**Files:**
- Create: `tests/assets.test.js`
- Modify (only if tests fail): `sw.js`

**Interfaces:** Consumes `loadApp` (for `AUD`, a `Set` of clip ids), `sw.js` text, files on disk.

- [ ] **Step 1: Write the tests**

- `every audio id has a file`: for each `k` in `AUD`, `audio/${k}.m4a` exists.
- `every audio file is known to the app and cached`: each file in `audio/` is in `AUD` and is listed in the `FILES` array of `sw.js` (parse with `JSON.parse(sw.match(/const FILES=(\[.*?\]);/s)[1])`).
- `every local asset referenced by index.html is cached`: all `href`/`src` values that are relative paths (css, js, icons, manifest) appear in `FILES`, and `"./"` and `"index.html"` are present.
- `cache version is a string like ammar-vN`: `sw.js` matches `/const V='ammar-v\d+'/`.

- [ ] **Step 2: Run**

Run: `node --test tests/assets.test.js`
Expected: PASS now; it will start failing if the split in Task 8 forgets `sw.js`, which is the point.

- [ ] **Step 3: Commit**

```bash
git add tests
git commit -m "test: audio files and service-worker cache completeness"
```

---

### Task 8: Split `index.html` into CSS and JS files

**Files:**
- Create: `tools/split-index.py`, `css/app.css`, `js/data.js`, `js/engine.js`, `js/gen-math.js`, `js/heroes.js`, `js/gen-subjects.js`, `js/ui.js`, `js/extras.js`, `js/fun.js`, `js/focus.js`, `js/boot.js`
- Modify: `index.html`, `sw.js`

**Interfaces:**
- Consumes the loader from Task 2 (it already reads `<script src>` files and skips `boot.js`) and the tests from Tasks 3–7 as the proof.
- Produces the file layout above; `index.html` keeps `<div class="top" id="top">` and `<main id="app">` and loads scripts at the end of `<body>` in the order listed (classic scripts, no `defer`, no `type=module`).

- [ ] **Step 1: Write `tools/split-index.py`**

It reads `index.html`; extracts the `<style>…</style>` body to `css/app.css`; takes the inline script body; cuts it at these exact start markers, each required to appear exactly once and in this order, and writes each part (from its marker up to the next marker):

| File | Starts at |
|---|---|
| `js/data.js` | `/* ===================== DATA` |
| `js/engine.js` | `/* ===================== ENGINE` |
| `js/gen-math.js` | `/* ===================== GENERATORS` |
| `js/heroes.js` | `/* ===== Ammar's Heroes` |
| `js/gen-subjects.js` | `/* ----- English ----- */` |
| `js/ui.js` | `/* ===================== UI` |
| `js/extras.js` | `/* ===================== SCIENCE: HUMAN BODY` |
| `js/fun.js` | `/* ===================== CALM FUN` |
| `js/focus.js` | `/* ===================== WEAK-SPOT MISSIONS` |
| `js/boot.js` | `document.addEventListener('visibilitychange'` |

It asserts that the concatenation of the parts equals the original script text byte for byte, then rewrites `index.html`: the `<style>` block becomes `<link rel="stylesheet" href="css/app.css">`, the inline script becomes the ten `<script src="js/…"></script>` tags in table order. It also rewrites `sw.js`: adds `css/app.css` and the ten `js/*.js` files to `FILES` and bumps `V` to the next `ammar-vN`.

- [ ] **Step 2: Run the suite before the split (baseline)**

Run: `npm test`
Expected: PASS.

- [ ] **Step 3: Run the splitter and the suite after**

Run: `python3 tools/split-index.py && npm test`
Expected: splitter prints the part sizes and `concatenation identical`; `npm test` still PASS (same tests, now loading from files).

- [ ] **Step 4: Check in the real browser** (preview server `ammar-game`, unregister any old service worker first)

Verify: home renders, open Science → Properties → start a round and answer one question, open the parent report, console has no errors, and the network panel shows all `css/` and `js/` files returning 200.

- [ ] **Step 5: Commit**

```bash
git add -A css js tools index.html sw.js
git commit -m "refactor: split index.html into css/app.css and js modules; bump cache version"
```

---

## Self-review

- **Spec coverage:** Phase 0 asks for module split (Task 8), fuzz tests for generators (3–4), storage-migration test (6), offline test (7); render and RTL safety (5) cover the spec's RTL constraint. Phases 1–8 get their own plans.
- **Type consistency:** `loadApp`/`App` (Task 2) is the only shared interface; `restoreFromCode(code) -> boolean` is introduced and consumed within Task 6.
- **Review Focus:** items 1–3 are Task 6, item 4 is Task 5, item 5 is Task 3.
- **Proportion:** tests are described by assertion, not transcribed; only the stub requirements and split table are spelled out because they decide the outcome.
