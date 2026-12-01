# Phase 1 — New Identity and Home Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give the app its new identity: Ammar's own photo as profile, a "أهلًا عمّار" home built from design direction **B (Hero Base)**, a rank system, hidden Arabic/Quran, one consistent look across every screen.

**Architecture:** Plain CSS tokens in `css/app.css`; one new script `js/profile.js` holding the pure, testable logic (photo crop maths, photo storage, rank thresholds, visible-subject list); `js/ui.js` renders the new home from those functions. Tests run in the Phase 0 Node harness; layout is checked in the real browser at phone and tablet widths.

**Tech Stack:** Plain HTML/CSS/JS (classic scripts), Node 22 `node:test`, canvas for the photo crop (browser only).

**Spec:** `docs/superpowers/specs/2026-12-01-ammar-hub-v2-design.md` (Phase 1 and Phase 2 hide-flag only). Mockup choice recorded: direction **B** — bright sky/cream background, large circular photo with orange ring, speech-bubble greeting, big orange "mission" slot (reserved, built in Phase 3), big rounded subject tiles.

## Global Constraints

- Static site, GitHub Pages, offline PWA, iPad Safari is the main target.
- No build step, no runtime dependencies, no network calls.
- **Ammar's photo is private: never write it to the repo, never commit it, never upload it.** It lives only in this device's `localStorage` under key `ammar_photo_v1`, outside `ammar_hub_v1` and outside the backup code.
- Saved progress key `ammar_hub_v1` and backup prefix `AMMAR1.` unchanged; existing stars (including Arabic/Quran) must keep counting.
- Arabic RTL first; English (LTR) must be fully usable; digit runs inside Arabic text sit in `.ltr`.
- Text contrast WCAG AA (4.5:1 body, 3:1 large); touch targets at least 48px.
- Brand (my placeholder, parent may change): «أبطال عمّار» / "Ammar's Heroes".
- Commits are local only; bump `sw.js` cache version when served files change; keep `npm test` green after every task.

## Review Focus

1. **Bad photo input:** a non-image, an over-size image, or a full `localStorage` must be rejected without a crash and without losing the previous photo.
2. **No photo yet:** first launch shows the hero-medal avatar and the greeting; nothing says "undefined" or shows a broken image.
3. **Rank edges:** stars exactly at 12, 36, 72; 0; very large totals; `NaN`/negative never give a wrong or missing rank.
4. **Hidden subjects keep their stars:** a saved state with Arabic/Quran stars still counts them in totals, and no Arabic/Quran tile or link appears on any screen.
5. **Small screens and English:** at 360px wide and in English (LTR) the home, levels and a round have no horizontal scroll and no clipped text.

## File Structure

- `js/profile.js` (new) — `cropRect`, `saveProfilePhoto`, `loadProfilePhoto`, `clearProfilePhoto`, `RANK_AT`, `rankIdx`, `rankProgress`, `ENABLED_SUBJECTS`, `visibleSubjects`.
- `tests/profile.test.js` (new) — unit tests for the functions above.
- `js/ui.js` — `renderTop`, `renderHome`, `renderLevels` use the new functions.
- `js/heroes.js` — `heroPanel` replaced by the new home card (squad strip stays).
- `js/ui.js` parent menu — new "صورة عمّار" button and photo editor modal.
- `css/app.css` — tokens and component styles. `index.html`, `manifest.webmanifest`, `sw.js` — brand strings, script tag, cache list.

---

### Task 1: Design tokens and shared components

**Files:**
- Modify: `css/app.css` (top of file and existing `.card`, `.lv`, `.choice`, `.qcard`, `.top`, `.pill`, `.btn` rules)

**Interfaces:** Produces CSS custom properties used by all later tasks: `--sky1:#bfe6ff`, `--cream:#fff5cf`, `--orange:#ff7a3d`, `--orange-d:#e85d1c`, `--navy:#14284b`, `--ink:#27304d`, `--soft:#4f5b78` (darker than today for AA), `--r-card:24px`, `--r-btn:20px`, `--shadow-press:0 5px 0 rgba(0,0,0,.14)`, `--tap:56px`.

- [ ] **Step 1: Write the failing test** in `tests/design.test.js`: reads `css/app.css` and asserts it declares each token above in `:root`, and that no rule sets `font-size` below `14px` outside `@media print`.
- [ ] **Step 2: Run** `node --test tests/design.test.js`. Expected: FAIL naming the missing tokens.
- [ ] **Step 3: Implement** the `:root` tokens; switch the background to `linear-gradient(180deg,var(--sky1),var(--cream))`; make `.card`, `.lv`, `.choice`, `.qcard`, `.btn`, `.pill` use `--r-card`/`--r-btn`/`--shadow-press`; give `.btn`, `.choice`, `.lv`, `.ico` a `min-height:var(--tap)`. Raise any small text below 14px.
- [ ] **Step 4: Run** `npm test`. Expected: PASS (all prior tests still green).
- [ ] **Step 5: Commit** `git add css tests && git commit -m "style: design tokens and shared component radius/shadow/tap size"`.

---

### Task 2: Profile logic — crop maths, photo storage, ranks, visible subjects

**Files:**
- Create: `js/profile.js`, `tests/profile.test.js`
- Modify: `index.html` (add `<script src="js/profile.js"></script>` before `js/ui.js`), `sw.js` (add `js/profile.js` to `FILES`)

**Interfaces:** Produces (global functions/consts):
- `cropRect(imgW:number, imgH:number, zoom:number, cx:number, cy:number) -> {sx:number, sy:number, sw:number, sh:number}` — the square source rectangle for a circle crop; `zoom` ≥ 1 (1 = largest square that fits), `cx`/`cy` in 0..1 are the centre of the crop as a fraction of the image; result is always inside the image and square.
- `saveProfilePhoto(dataUrl:string) -> boolean` — accepts only `data:image/jpeg;base64,…` up to 200,000 characters; writes `localStorage['ammar_photo_v1']`; returns false (and keeps the old photo) on wrong type, too long, or storage error.
- `loadProfilePhoto() -> string|null`; `clearProfilePhoto() -> void`.
- `RANK_AT = [0, 12, 36, 72]`; `rankIdx(totalStars:number) -> 0|1|2|3` (non-finite or negative → 0); `rankProgress(totalStars) -> {idx:number, next:number|null, pct:number}` (`pct` 0–100, `next` null at top rank). Rank names/icons reuse `LVN[idx]`.
- `ENABLED_SUBJECTS = ['math','english','science']`; `visibleSubjects() -> SUBJ entries` filtered by it, in that order.

- [ ] **Step 1: Write the failing tests** (`tests/profile.test.js`, using `loadApp`):
  - `cropRect(4000,3000,1,0.5,0.5)` equals `{sx:500,sy:0,sw:3000,sh:3000}`; `cropRect(3000,4000,2,0.5,0.9)` has `sw===1500` and `sy+sh<=4000`; any rect has `sw===sh` and stays inside the image for 200 random inputs including `cx,cy` of 0 and 1.
  - `saveProfilePhoto('data:text/html;base64,AAA')` is false; a 250,000-char jpeg data URL is false; a valid small one is true and `loadProfilePhoto()` returns it; after a failed save the previous photo is still returned; with a `localStorage.setItem` that throws, returns false.
  - `loadProfilePhoto()` returns `null` when the stored value is garbage (not a jpeg data URL).
  - `rankIdx` returns 0,0,1,1,2,2,3,3 for stars 0,11,12,35,36,71,72,500 and 0 for `NaN`, `-5`, `Infinity`; `rankProgress(12)` is `{idx:1,next:36,pct:0}` and `rankProgress(72).next === null` with `pct===100`.
  - `visibleSubjects().map(s=>s.id)` equals `['math','english','science']`; with the Phase 0 fixture plus `arabic: {1:{stars:3,plays:1}}` added, `totalStars()` still counts the Arabic stars.
- [ ] **Step 2: Run** `node --test tests/profile.test.js`. Expected: FAIL, `cropRect is not defined`.
- [ ] **Step 3: Implement** the functions in `js/profile.js` (pure; `cropRect` clamps the centre so the rectangle stays inside; `saveProfilePhoto` validates the prefix and length before touching storage and wraps `setItem` in try/catch).
- [ ] **Step 4: Run** `npm test`. Expected: PASS including `tests/assets.test.js` (new script is cached).
- [ ] **Step 5: Commit** `git add js index.html sw.js tests && git commit -m "feat: profile photo storage, crop maths, rank thresholds, visible subjects"`.

---

### Task 3: New home screen (direction B) and hidden subjects

**Files:**
- Modify: `js/ui.js` (`renderHome`, `renderTop`), `js/heroes.js` (`heroPanel` → replaced by `homeCard()`), `css/app.css` (home styles)
- Test: `tests/home.test.js`

**Interfaces:**
- Consumes `visibleSubjects`, `rankProgress`, `loadProfilePhoto`, `LVN`, `totalStars`, `totalBadges`, `medal`, `buddyIdx` (existing).
- Produces `homeCard() -> string` (HTML): avatar (`<img class="avatar" src=…>` when a photo exists, else the buddy medal), a greeting bubble «أهلًا عمّار!» / "Hello Ammar!", a line with rank name+icon, stars and badges, a rank-progress bar with text of stars left to the next rank (or a "top rank" message), a reserved empty `<div id="missionSlot"></div>`, then the squad strip (existing `hp-shelf`).

- [ ] **Step 1: Write the failing tests** (`tests/home.test.js`):
  - Arabic home html contains «أهلًا عمّار», English contains "Hello Ammar"; contains `data-id="math"`, `data-id="english"`, `data-id="science"` and the fun-hub tile; contains neither `data-id="arabic"` nor `data-id="quran"`; contains `id="missionSlot"`.
  - With no photo: no `<img class="avatar"`; with a photo saved: the `<img class="avatar"` has that exact `src`.
  - Rank text for stars 0 and 72 shows `LVN[0].ar` and `LVN[3].ar`; top rank shows no "stars left" text.
  - No `undefined`/`NaN` in visible text for fresh state and for the fixture.
  - Every other screen's html (`renderLevels` for every id, `renderHeroes`, `renderReport`) contains no `data-id="arabic"` or `data-id="quran"` except `renderLevels('arabic'|'quran')` itself (still reachable by id).
- [ ] **Step 2: Run** `node --test tests/home.test.js`. Expected: FAIL (old greeting text, Arabic/Quran tiles present).
- [ ] **Step 3: Implement** `homeCard()`; `renderHome` renders `homeCard()` then a 2×2 grid built from `visibleSubjects()` plus the existing fun-hub tile, using the existing `data-act="subj"` and star counters via `GROUPS`; `renderTop` shows the brand «أبطال عمّار» and drops the 🎓 text. Style per direction B (centered large avatar with `--orange` ring, bubble, big orange mission-slot placeholder hidden while empty, 24px-radius tiles with large icons).
- [ ] **Step 4: Run** `npm test`. Expected: PASS.
- [ ] **Step 5: Check in the browser** (preview `ammar-game`, unregister service worker first) at widths 360, 820, in Arabic and English: no horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`), all four tiles tappable, screenshot reviewed.
- [ ] **Step 6: Commit** `git add -A js css tests && git commit -m "feat: new home (hero base) with greeting, rank and hidden Arabic/Quran"`.

---

### Task 4: Photo picker and crop editor in the parent corner

**Files:**
- Modify: `js/ui.js` (`parentMenu`, new `photoModal()`, click handlers `photo`, `photozoom`, `photosave`, `photoclear`), `css/app.css`
- Test: `tests/photo-ui.test.js`

**Interfaces:**
- Consumes `cropRect`, `saveProfilePhoto`, `clearProfilePhoto`, `loadProfilePhoto` from Task 2.
- Produces `photoCropToDataUrl(img:HTMLImageElement, zoom:number, cx:number, cy:number) -> string` (browser only: draws `cropRect` onto a 256×256 canvas clipped to full square, returns `canvas.toDataURL('image/jpeg', .85)`).

- [ ] **Step 1: Write the failing tests:** `parentMenu()` html contains a button with `data-act="photo"` in both languages and a sentence saying the photo stays on this device and is not part of the backup code; after `saveProfilePhoto(valid)` then `clearProfilePhoto()` the home html has no `<img class="avatar"`; the action handler for `photosave` with an invalid data URL leaves the previous photo (calls `saveProfilePhoto` result false path and shows a toast message).
- [ ] **Step 2: Run** `node --test tests/photo-ui.test.js`. Expected: FAIL (no `data-act="photo"`).
- [ ] **Step 3: Implement** the picker: hidden `<input type="file" accept="image/*">` triggered by the button; on selection load the image with `URL.createObjectURL`, show a modal with a 280×280 preview canvas (circle mask), pointer-drag pans (`cx`,`cy`), a zoom range 1–3, buttons Save / Remove / Cancel; Save calls `photoCropToDataUrl` then `saveProfilePhoto`; on false show a toast "الصورة كبيرة أو غير مناسبة" / "That picture is not suitable" and keep the editor open; on success close and `renderHome()`. Revoke the object URL when the modal closes.
- [ ] **Step 4: Run** `npm test`. Expected: PASS.
- [ ] **Step 5: Check in the browser** using a generated test image (canvas-made, not a real photo): choose file via the input, drag and zoom, save, see the circle avatar on home, reload, still there, remove, medal returns, and confirm the repo has no image files added (`git status`).
- [ ] **Step 6: Commit** `git add -A js css tests && git commit -m "feat: parent-corner photo picker with crop, stored only on this device"`.

---

### Task 5: Brand strings, manifest and consistency pass

**Files:**
- Modify: `index.html` (`<title>`, `apple-mobile-web-app-title`), `manifest.webmanifest` (`name`, `short_name`), `js/ui.js` (`renderLevels`, `renderPlay`, result screen headings), `css/app.css`
- Test: `tests/brand.test.js`

**Interfaces:** Consumes tokens from Task 1.

- [ ] **Step 1: Write the failing test** (`tests/brand.test.js`): `index.html` `<title>` contains «أبطال عمّار» and "Ammar's Heroes"; `manifest.webmanifest` `name` and `short_name` match; `renderLevels(id)` for every visible subject contains a back button and its level cards use class `lv`; `renderPlay`-rendered html for a choice question has `choice` buttons inside `.choices`.
- [ ] **Step 2: Run** `node --test tests/brand.test.js`. Expected: FAIL (old title).
- [ ] **Step 3: Implement** the strings; make the levels page, play card and result card share the home's header spacing, tile radius and orange primary button; keep all existing behaviour.
- [ ] **Step 4: Run** `npm test`. Expected: PASS.
- [ ] **Step 5: Browser check** at 360 and 820 widths, Arabic and English: home, levels (science with its toggles), a round of each kind (choice, spell, match), result, parent report, hero squad: no horizontal scroll, no clipped text, contrast spot-checked on small grey text.
- [ ] **Step 6: Commit** `git add -A index.html manifest.webmanifest js css tests && git commit -m "style: brand strings and consistent header/tile/button look across screens"`.

---

### Task 6: Release prep

**Files:**
- Modify: `sw.js` (cache version), `docs/superpowers/plans/` none

- [ ] **Step 1: Bump** `V` in `sw.js` to the next `ammar-vN`.
- [ ] **Step 2: Run** `npm test` three times. Expected: PASS each time (random generators).
- [ ] **Step 3: Full browser walkthrough** after unregistering the service worker: fresh install → home → each subject → one round → parent report → photo flow → language toggle, console free of errors.
- [ ] **Step 4: Commit** `git commit -am "chore: bump cache for Phase 1"`.

---

## Self-review

- **Spec coverage:** identity/home/photo/rank (Tasks 1–5), hide Arabic/Quran flag (Tasks 2–3), keep progress and privacy (Global Constraints, Tasks 2 and 4 tests). Rank thresholds, tile list and the empty mission slot are my calls, stated here.
- **Types:** `cropRect`/`rankProgress`/`visibleSubjects` defined in Task 2 and consumed unchanged in Tasks 3–4.
- **Review Focus:** 1 → Task 2 and 4 tests; 2 → Task 3; 3 → Task 2; 4 → Tasks 2–3; 5 → Tasks 3 and 5 browser checks.
- **Proportion:** tests are stated by assertion; no function bodies except where the signature is the contract.
