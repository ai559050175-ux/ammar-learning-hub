# Phase 5 — New Colouring Studio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the old colouring system with a data-driven studio: original, consistent line-art pictures made of closed regions, a tested paint engine (paint, undo, clear, eraser, auto-save, completion), and a clean menu. No picture or fill logic is carried over from the old code.

**Architecture:** Pictures are plain data (`js/colour-art.js`): each region is a shape descriptor converted to an SVG path; a validator test enforces size, bounds and id rules for every picture. Paint state is a small pure engine (`js/colour.js`) saved under its own key `ammar_col_v1` (outside `ammar_hub_v1`, the backup code and the photo key). UI renders the SVG and listens for taps on `[data-r]` regions.

**Tech Stack:** Plain classic scripts, SVG, Node 22 `node:test` harness from Phase 0, real-browser visual review of every picture.

**Spec:** `docs/superpowers/specs/2026-12-01-ammar-hub-v2-design.md` (Phase 5). Source decision: Openclipart (verified CC0) was searched and offers too few suitable, consistent kids' colouring pictures (one relevant "emergency vehicles" sheet), so the pictures are original drawings made for this app; third-party art is not used in this phase.

## Global Constraints

- Static site, offline PWA, iPad Safari; no build step, no dependencies, no network.
- Original artwork only; no third-party characters or brands.
- Colour data key `ammar_col_v1` only; never in `ammar_hub_v1`, the backup code, or the photo key.
- Pictures use the app's stars as before: some always open (`need: 0`), others unlock by total stars; every `need` must be at most the visible-subject maximum (132).
- Fill colours are only palette hex values (`#rrggbb`), nothing else is ever written into a `style` attribute.
- Arabic RTL first, English fully usable; AA contrast; tap targets at least 48px; no horizontal scroll at 360px.
- Commits local only; bump `sw.js` cache for served-file changes; `npm test` green after every task.

## Review Focus

1. **Corrupt colour storage:** garbage JSON, wrong types, unknown picture/region ids, and non-palette colours (including `red;background:url(x)`) are dropped on load; nothing unsanitised reaches the DOM.
2. **Tiny regions:** every filled region is at least 14×14 viewBox units so a 6-year-old can hit it; decorative `lines` are never tappable.
3. **Completion:** the celebration fires only when every region is non-white; erasing one region un-completes; reloading a finished picture shows it complete without re-firing confetti.
4. **Locked pictures:** requesting a locked picture shows the menu, never the picture; stars dropping (parent −5) while a picture is open re-locks it safely on the next render.
5. **Undo/clear:** undo past the start is a no-op; undo after clear restores nothing it never held; history is per picture and picture switching never mixes fills.
6. **Valid markup:** every picture renders to balanced SVG with unique `data-r` ids and fits its viewBox.

## File Structure

- `js/colour-art.js` (new) — `PALETTE`, shape helpers, `shapeD`, `regionBBox`, `pictureSVG`, `PICS`.
- `js/colour.js` (new) — paint engine, storage, `renderColMenu`, `renderColor`, handlers helpers.
- `js/fun.js` — remove the old colouring code (`COL`, `PICS`, `SCENES`, `colorize*`, `renderColMenu`, `renderColor`, palettes) and keep memory cards.
- `js/ui.js` — click handlers for colouring replaced; `rerender` kept.
- `index.html`, `sw.js` — script tags (colour-art, colour before `js/fun.js`? see Task 3) and cache list.
- Tests: `tests/colour-art.test.js`, `tests/colour-engine.test.js`, `tests/colour-ui.test.js`.

---

### Task 1: Picture data model and validator

**Files:**
- Create: `js/colour-art.js`, `tests/colour-art.test.js`
- Modify: `index.html`, `sw.js` (script + cache list; script goes before `js/ui.js`)

**Interfaces:**
- Produces `PALETTE` — 16 entries `{hex, ar, en}` (hex lowercase `#rrggbb`, white `#ffffff` is the eraser and last entry).
- Region descriptors: `{id:string, t:'rect', x,y,w,h,r?}`, `{t:'circle', x,y,r}`, `{t:'ell', x,y,rx,ry}`, `{t:'poly', pts:[x,y,...]}`, `{t:'path', d}` where `d` uses only absolute `M L H V Q C Z`.
- `shapeD(reg) -> string` — SVG path data for any descriptor (circle/ellipse/rounded-rect become `M/L/C/Z` curves; no `A` commands).
- `regionBBox(reg) -> {x,y,w,h}` — exact for rect/circle/ell/poly, control-point hull for path.
- `pictureSVG(pic, fills = {}, opts = {}) -> string` — `<svg viewBox=…>` with each region as `<path data-r="id" d=… fill="#fff|fills[id]">` in order, then decorative `lines` as `<path class="cl" … pointer-events="none">`; `opts.thumb` omits `data-r`.
- `PICS = [{id:string, need:number, group:'free'|'hero'|'scene', title:{ar,en}, vb:[w,h], regions:[…], lines:[{d:string}]}]` — starts with one tiny picture so the validator has something real; later tasks add the rest.

- [ ] **Step 1: Write the failing tests** (`tests/colour-art.test.js`):
  - `PALETTE.length === 16`, hex values unique and `/^#[0-9a-f]{6}$/`, last is `#ffffff`, every entry has `ar` and `en`.
  - For every picture: `id` unique and `/^[a-z0-9-]+$/`; `title.ar` and `title.en` non-empty; `need` integer 0–132; `group` valid; `vb` two positive numbers; 6–60 regions; region ids unique within the picture and `/^[a-z0-9-]+$/`; every region bbox lies inside `[0,vb[0]]×[0,vb[1]]` and has `w >= 14 && h >= 14`; `lines` paths use only `MLHVQCZ` letters.
  - `shapeD` unit tests: `rect` 10,20,30,40 → bbox exactly `{10,20,30,40}`; `circle` r 15 bbox `{x-15,y-15,30,30}`; rounded rect keeps bbox; `poly` of a triangle starts with `M` and ends with `Z`; no output contains `A` or `a`.
  - `pictureSVG(pic, {a:'#ff0000'})` is balanced (equal count of `<svg`/`</svg>`, every `<path` self-closed), contains each region id exactly once as `data-r`, applies only palette colours (a fill of `red;x` is replaced by `#fff`), and `{thumb:true}` has no `data-r`.
- [ ] **Step 2: Run** `node --test tests/colour-art.test.js`. Expected: FAIL (`PALETTE is not defined`).
- [ ] **Step 3: Implement** `js/colour-art.js` (circle/ellipse as four cubic arcs with kappa 0.5523; rounded rect with corner cubics) and one starter picture `starter-square` (3 regions is invalid, so give it 6 simple blocks of 60×60 on a 400×300 view box); wire script and cache.
- [ ] **Step 4: Run** `npm test`. Expected: PASS.
- [ ] **Step 5: Commit** `git add -A js tests index.html sw.js && git commit -m "feat: colouring picture data model with validator tests"`.

---

### Task 2: Paint engine and storage

**Files:**
- Create: `js/colour.js`, `tests/colour-engine.test.js`
- Modify: `index.html`, `sw.js` (script + cache, after `js/colour-art.js`)

**Interfaces:**
- Consumes `PICS`, `PALETTE`.
- Produces `COLKEY = 'ammar_col_v1'`; `colSanitize(raw) -> {fills:{[picId]:{[regionId]:hex}}, done:{[picId]:true}}` (keeps only known picture ids, known region ids, palette hex values other than white; arrays/strings/null → empty).
- `colLoad() -> void` (reads storage into `COLS = {fills, done, hist:{}}`), `colSave() -> boolean` (try/catch, returns false on failure).
- `colPaint(picId, regionId, hex) -> boolean` — false for unknown picture/region or colour not in `PALETTE`; painting white (`#ffffff`) erases (deletes the entry); pushes `{r, prev}` onto `COLS.hist[picId]` (max 100 entries); same colour twice returns true without a history entry; saves.
- `colUndo(picId) -> boolean`; `colClear(picId) -> void` (clears fills, history and `done` for that picture only); `colProgress(pic) -> {done:number,total:number}`; `colComplete(pic) -> boolean`; `colMarkDone(picId) -> boolean` (true only the first time a complete picture is marked, then saves).

- [ ] **Step 1: Write the failing tests:**
  - Paint/erase/undo ladder on the starter picture: paint r1 red, r2 blue → progress 2/6; undo → 1/6; undo → 0/6; undo again returns false and changes nothing; painting `#ffffff` erases and is undoable.
  - `colPaint` returns false for unknown picture, unknown region, `'red'`, `'red;background:url(x)'`, `'#FF0000'` if not in the palette, and `42`; state unchanged.
  - Same-colour repaint adds no history; history capped at 100 (paint two regions alternating colours 150 times, then 100 undos are possible and the 101st returns false).
  - Completion: `colComplete` false until all six are coloured, `colMarkDone` true once then false; erasing one region makes `colComplete` false; `colClear` resets `done`, history and fills for that picture but not for another picture.
  - Storage round trip: paint, `colSave`, new app instance with the same `localStorage` value, `colLoad`, same fills; `done` survives.
  - Corrupt storage (`'{bad'`, `'null'`, `'[]'`, `{"fills":"x"}`, `{"fills":{"nope":{"a":"#ff0000"}}}`, `{"fills":{"starter-square":{"zzz":"#ff0000","<id>":"red;x","<id2>":"#ffffff"}}}`, `done` not an object): load never throws, result only has valid entries.
  - `colSave` returns false when `localStorage.setItem` throws, and the in-memory state is still correct.
  - The colour key is absent from `mkCode()` output and from `state`.
- [ ] **Step 2: Run** `node --test tests/colour-engine.test.js`. Expected: FAIL.
- [ ] **Step 3: Implement** the engine as specified; call `colLoad()` at the end of the script so state exists at startup.
- [ ] **Step 4: Run** `npm test`. Expected: PASS.
- [ ] **Step 5: Commit** `git add -A js tests index.html sw.js && git commit -m "feat: colouring paint engine with undo, clear, completion and safe storage"`.

---

### Task 3: Colouring UI and removal of the old system

**Files:**
- Modify: `js/colour.js` (`renderColMenu`, `renderColor`, `colourTap`, `picOpen`), `js/fun.js` (delete old colouring code, keep memory cards and `renderFunHub`), `js/ui.js` (handlers `color`, `colmenu`, `cpic`, `cpick`, `cundo`, `cclear`, `ctap`; `rerender`; home tile uses new `PICS`), `css/app.css`, `index.html`, `sw.js`
- Test: `tests/colour-ui.test.js`

**Interfaces:**
- Consumes the engine from Task 2 and `PICS`/`pictureSVG` from Task 1.
- Produces `picOpen(i: number) -> boolean` (`totalStars() >= PICS[i].need`), `COLUI = {pic: 0, color: '#ff6b6b'}`, `renderColMenu()` (groups: free pictures always open; locked cards show 🔒 and the stars needed; each card shows a thumbnail drawn with the saved fills and a small ✅ when done), `renderColor()` (locked or bad `COLUI.pic` → menu; otherwise SVG with `data-r` regions, palette with names, undo, eraser (white), clear with confirm via `confirm()`, progress bar `done / total`, celebration block when complete).
- Click actions: `color` (menu), `cpic` (`data-i` index), `cpick` (`data-c` colour), `ctap` (`data-r` region from the SVG listener; calls `colPaint`, updates the single region's `fill` and progress without re-rendering the whole screen), `cundo`, `cclear`, `colmenu`.

- [ ] **Step 1: Write the failing tests** (using `app.click`): opening the menu lists every picture with its title; locked pictures show 🔒 and the star count; `cpic` on a locked index renders the menu not the picture (Review Focus 4); on an open picture `renderColor()` html contains one `data-r` per region and the palette with 16 swatches and names in both languages; `cpick` changes `COLUI.color`; `ctap` with a region paints with the current colour, saves, and changes the progress text; tapping every region marks the picture done exactly once (`colMarkDone` first true) and the celebration block appears; `cundo` after completion removes the celebration; reopening a finished picture shows it complete and does not call confetti again (spy via a counter incremented by overriding `confetti`); `cclear` empties only the current picture; stars dropping below `need` while the picture is open sends `rerender()` to the menu; old globals `COL`, `colorizeInner`, `SCENES` no longer exist; the fun hub still shows memory cards and colouring cards; no `undefined`/`NaN` text; both languages.
- [ ] **Step 2: Run** `node --test tests/colour-ui.test.js`. Expected: FAIL.
- [ ] **Step 3: Implement** the UI; remove old code from `js/fun.js` and the old handlers from `js/ui.js`; style the studio (paper card, 16 round swatches ≥48px, tool buttons ≥48px, picture cards with thumbnails); the SVG region cursor is `pointer`, lines `pointer-events:none`.
- [ ] **Step 4: Run** `npm test`. Expected: PASS (the Phase 0–4 suites still green).
- [ ] **Step 5: Browser check** at 360 and 820, Arabic and English: menu, open the starter picture, paint several regions with different colours, undo, eraser, clear, reload (fills persist), complete it (celebration), no overflow, console clean.
- [ ] **Step 6: Commit** `git add -A js css tests index.html sw.js && git commit -m "feat: new colouring studio UI; old colouring code removed"`.

---

### Task 4: Pictures batch 1 — six always-open pictures

**Files:**
- Modify: `js/colour-art.js` (`PICS`: replace the starter with six pictures)
- Test: existing validator runs on them; add `tests/colour-pics.test.js`

**Interfaces:** Adds six pictures with `need: 0`, group `free`, view box `[400, 300]`: `police-car` «سيارة الشرطة» / "Police car", `ambulance` «سيارة الإسعاف» / "Ambulance", `helicopter` «طائرة الشرطة المروحية» / "Police helicopter", `k9-dog` «كلب الشرطة» / "Police dog", `fish` «السمكة» / "Fish", `flower` «الوردة» / "Flower". Chunky style: 4px outline, closed shapes, wheels/windows/doors as separate regions, 12–40 regions each, a ground or sky region where it helps.

- [ ] **Step 1: Write the failing test** (`tests/colour-pics.test.js`): `PICS` contains exactly these six ids in that order with `need === 0`; `starter-square` is gone; each has between 12 and 40 regions; titles match.
- [ ] **Step 2: Run** `node --test tests/colour-pics.test.js`. Expected: FAIL.
- [ ] **Step 3: Implement** the six pictures. For each, render it in the browser at 820px, take a screenshot, check by eye that shapes read clearly (a car looks like a car, wheels round, windows inside the body), regions are tappable, and nothing sits outside its outline; iterate until clean. Record one line per picture in the commit message body about what was checked.
- [ ] **Step 4: Run** `npm test`. Expected: PASS (validator enforces bounds, size, unique ids on all six).
- [ ] **Step 5: Commit** `git add -A js tests && git commit -m "feat: six original always-open colouring pictures"`.

---

### Task 5: Pictures batch 2 — star-gated hero and scene pictures

**Files:**
- Modify: `js/colour-art.js` (`PICS`: append six)
- Test: extend `tests/colour-pics.test.js`

**Interfaces:** Appends, in this order, with `need` values rising and all ≤ 132: `police-motorbike` need 5 «دراجة الشرطة» / "Police motorbike" (group `hero`); `army-truck` need 12 «شاحنة الجيش» / "Army truck" (`hero`); `tank` need 20 «دبابة الجيش» / "Army tank" (`hero`); `jet` need 30 «طائرة حربية» / "Fighter jet" (`hero`); `police-station` need 45 «مركز الشرطة» / "Police station" (`scene`, 400×300, 20–50 regions); `hospital` need 60 «المستشفى وسيارة الإسعاف» / "Hospital and ambulance" (`scene`).

- [ ] **Step 1: Extend the test:** the full list order and `need` values above, `need` strictly non-decreasing across the list, each between 12 and 50 regions, and at least one picture unlocks before 10 stars (so a new child sees a goal within the first mission).
- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Implement** and visually review each picture exactly as in Task 4.
- [ ] **Step 4: Run** `npm test`. Expected: PASS.
- [ ] **Step 5: Commit** `git add -A js tests && git commit -m "feat: six original star-gated colouring pictures"`.

---

### Task 6: Release prep

- [ ] **Step 1:** bump `sw.js` `V`; confirm `tests/assets.test.js` covers the new files.
- [ ] **Step 2:** `npm test` three times; expected PASS.
- [ ] **Step 3:** full browser walkthrough after unregistering the service worker: fun hub → studio → every picture opens (stars set high) and every region paints; locked pictures stay locked at 0 stars; 360px and 820px, Arabic and English, no overflow, console clean.
- [ ] **Step 4:** commit `chore: bump cache for Phase 5`.

---

## Self-review

- **Spec coverage:** new fill engine and original art (Tasks 1–5), removal of the old system (Task 3), attribution not needed because no third-party art (source decision above).
- **Types:** shape descriptors, `shapeD`, `pictureSVG`, `PICS` (Task 1) feed the engine (Task 2) and UI (Task 3) unchanged.
- **Review Focus:** 1 → Task 2; 2 and 6 → Tasks 1, 4, 5; 3 and 5 → Tasks 2–3; 4 → Task 3.
- **Proportion:** assertions over bodies; pictures are data the validator checks.
