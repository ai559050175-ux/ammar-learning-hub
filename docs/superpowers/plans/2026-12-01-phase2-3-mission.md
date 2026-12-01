# Phases 2–3 — Subject Balance, Daily Mission, Spaced Repetition, Mock Quiz Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Prove every unlockable is reachable with only Math/English/Science visible (Phase 2), then add the weak-spot engine (Phase 3): a Daily Mission that re-asks missed topics on a spaced schedule, school-format mock quizzes, and a richer parent report.

**Architecture:** One new script `js/mission.js` holds pure, testable logic (day numbers, topic identity, spaced-repetition store, mission builder, quiz builder). `js/ui.js` gets thin wiring (home slot, start/finish flows, report cards). New saved fields live in the existing `state` object (so progress, backup code and restore carry them) and pass through `sanitizeState`.

**Tech Stack:** Plain classic scripts, Node 22 `node:test` harness from Phase 0, real-browser checks in the preview.

**Spec:** `docs/superpowers/specs/2026-12-01-ammar-hub-v2-design.md` (Phases 2 and 3).

## Global Constraints

- Static site, offline PWA, iPad Safari main target; no build step, no dependencies, no network.
- Saved progress key `ammar_hub_v1`, backup prefix `AMMAR1.`, photo key `ammar_photo_v1` unchanged; photo never enters state or backup.
- Existing stars (including hidden Arabic/Quran) keep counting; school-approved question content is not changed.
- Arabic RTL first, English fully usable; digit runs in Arabic sit in `.ltr`; AA contrast; tap targets at least 48px.
- Only Math, English, Science (and their groups) appear in missions and quizzes; Arabic/Quran never.
- Commits local only; bump `sw.js` cache for served-file changes; `npm test` green after every task.

## Review Focus

1. **Day boundaries:** a mission finished today gives stars once; replaying gives none; a clock that moves backwards (saved `daily.day` greater than today) neither awards stars nor breaks; local-midnight rollover starts a new mission.
2. **Brand-new child:** empty `srs`/`stats` still builds a full 10-question mission from the school-feedback groups, never from hidden subjects.
3. **Corrupt or old saves:** garbage `srs`, `daily`, `streak`, `quiz`, `mstars` are sanitised; old backup codes without them restore.
4. **Spaced-repetition bounds:** box stays 1–5, a miss always resets to box 1 and due tomorrow, a correct answer never schedules in the past.
5. **Mock quiz integrity:** exactly 20/20/30/20 one-mark choice questions, no duplicates, score never above max, wrong answers feed "words to review".
6. **Backup carries the new data:** `mkCode` → `restoreFromCode` round-trips `srs`, `mstars`, `daily`, `streak`, `quiz`.

## File Structure

- `js/mission.js` (new) — `BOX_DAYS`, `dayNumber`, `topicOf`, `srsRecord`, `srsDue`, `buildMission`, `QUIZZES`, `buildQuiz`, `completeMission`, `missionSlotHTML`, `missionStatus`.
- `index.html`, `sw.js` — script tag (before `js/ui.js`, after `js/profile.js`) and cache list.
- `js/profile.js` — `sanitizeState` (in `index`/`engine` today: it lives in `js/engine.js`; keep it there) gets new fields.
- `js/engine.js` — `totalStars`, `sanitizeState`, `mkCode`, `restoreFromCode`.
- `js/ui.js` — `recStat`, `homeCard` slot (in `js/heroes.js`), click handlers, `renderResult`, `renderQuizMenu`, `renderQuizResult`, report cards, `rerender`.
- Tests: `tests/phase2.test.js`, `tests/srs.test.js`, `tests/mission.test.js`, `tests/mission-ui.test.js`, `tests/quiz.test.js`, `tests/report.test.js`.

---

### Task 1: Phase 2 — every unlockable is reachable with the visible subjects

**Files:**
- Create: `tests/phase2.test.js`

**Interfaces:** Consumes `visibleSubjects()`, `GROUPS`, `HEROES`, `PICS`, `RANK_AT`.

- [ ] **Step 1: Write the test.** Assert `maxVisibleStars` (sum over `visibleSubjects()` of `GROUPS[id].length * 12`) is at least `max(HEROES.map(h=>h.need))`, at least `max(PICS.map(p=>p.need))`, and at least `RANK_AT[3]`; and that every `GROUPS` id exists in `ALLS`.
- [ ] **Step 2: Run** `node --test tests/phase2.test.js`. Expected: PASS (132 ≥ 102). If it fails, lower the offending thresholds in `HEROES`/`PICS`/`RANK_AT` to fit and rerun.
- [ ] **Step 3: Commit** `git add tests && git commit -m "test: all heroes, pictures and ranks are reachable with the visible subjects"`.

---

### Task 2: Spaced-repetition core and new saved fields

**Files:**
- Create: `js/mission.js`, `tests/srs.test.js`
- Modify: `index.html`, `sw.js` (script + cache), `js/engine.js` (`totalStars`, `sanitizeState`, `mkCode`, `restoreFromCode`), `js/ui.js` (`recStat`)

**Interfaces:**
- Produces: `BOX_DAYS = [0, 1, 3, 7, 14, 30]` (index = box 1–5, index 0 unused).
- `dayNumber(date?: Date) -> number` — whole local days since 1970-01-01 (`Math.floor((t - tzOffsetMs) / 86400000)`).
- `topicOf(subj: string, q: Question) -> {id: string, ar: string, en: string}` — identical label rule to today's `recStat` (the `TOPIC[subj][keyPrefix]` text, else the question title); `id = subj + '|' + en`.
- `srsRecord(subj: string, lvl: number, q: Question, firstTry: boolean, today: number) -> void` — creates/updates `state.srs[topic.id] = {subj, lvl, ar, en, box, due, seen, miss}`; first time `box = firstTry ? 2 : 1`; later `box = firstTry ? min(5, box+1) : 1`; `due = today + BOX_DAYS[box]`; `seen++`, `miss++` when not first try; saves.
- `srsDue(today: number) -> SrsEntry[]` — entries with `due <= today`, sorted by `due` asc, then `box` asc, then `miss` desc.
- New state fields (all optional, sanitised): `srs` object, `mstars` number ≥ 0, `daily {day:number, done:boolean, stars:number}`, `streak {last:number, n:number}`, `quiz {[id]: {best:number, last:number, max:number, at:number}}`. `totalStars()` adds `state.mstars||0`. `mkCode`/`restoreFromCode` carry `srs`, `mstars`, `daily`, `streak`, `quiz`.
- `recStat` now computes the topic through `topicOf(q.msubj || S.subj, q)` (so mission questions count under their real subject and level `q.mlvl || S.lvl`) and calls `srsRecord(..., S.tries === 0, dayNumber())`.

- [ ] **Step 1: Write the failing tests** (`tests/srs.test.js`, seeded `Math.random` where needed):
  - `dayNumber(new Date(2026,11,1,0,0,1))` is exactly one more than `dayNumber(new Date(2026,10,30,23,59,59))`.
  - `srsRecord` first correct → `box 2`, `due = today + 3`... use `BOX_DAYS[2]`; first miss → `box 1`, `due = today + 1`; correct,correct,correct,correct,correct climbs to box 5 and stays 5; any miss from box 4 → box 1 and `due === today+1`; `due >= today` always; `seen`/`miss` counters right.
  - `topicOf('props', {key:'psty:rubber band', title:{ar:'..',en:'..'}}).en` equals the `TOPIC.props.psty` English half; an unmapped key falls back to the English title text.
  - `srsDue` ordering and filtering with 4 hand-made entries.
  - `totalStars()` includes `mstars`; with `mstars:'abc'` in storage it is still a finite number (sanitised to 0).
  - Garbage `srs`, `daily`, `streak`, `quiz` values (arrays, strings, negative numbers, `box:99`, missing fields) load without error and `state.srs` only contains valid entries with `box` 1–5.
  - Backup round trip (`mkCode` → decode, and `restoreFromCode`) preserves `srs`, `mstars`, `daily`, `streak`, `quiz`; an old code without them restores with empty defaults.
  - Playing a normal round to the end through `answer()`/`nextQ()` creates `state.srs` entries for the topics seen, with `miss` counted once for a wrong first try.
- [ ] **Step 2: Run** `node --test tests/srs.test.js`. Expected: FAIL (`dayNumber is not defined`).
- [ ] **Step 3: Implement** `js/mission.js` pure functions, extend `sanitizeState`/`mkCode`/`restoreFromCode`/`totalStars`, and wire `recStat`.
- [ ] **Step 4: Run** `npm test`. Expected: PASS.
- [ ] **Step 5: Commit** `git add -A js index.html sw.js tests && git commit -m "feat: spaced-repetition store, day numbers, topic identity, new saved fields"`.

---

### Task 3: Mission builder

**Files:**
- Modify: `js/mission.js`
- Test: `tests/mission.test.js`

**Interfaces:**
- Produces `buildMission(today: number, n = 10) -> Question[]`: each question carries `q.mtopic = {id, ar, en}`, `q.msubj`, `q.mlvl`.
  1. Candidates = `srsDue(today)` restricted to visible groups, at most 5 distinct topics (most overdue first).
  2. If none: weak topics from `state.stats` (`n >= 3` and `w/n >= .3`, highest rate first, visible groups only).
  3. If none: the school-feedback defaults `[['props',1],['wthr',1],['punct',1],['mfocus',1],['props',2],['wthr',2],['punct',2],['mfocus',2]]`, rotated by `today % 8`.
  4. Slots filled round-robin over candidates; each slot calls `GEN[subj][lvl]()` until `topicOf(subj, q).id === candidate.id` (cap 200, then any question from that generator); no two questions share a `key` (retry cap 30); if fewer than 3 candidate topics exist the rest is padded from the defaults.
- Consumes `srsDue`, `topicOf`, `GEN`, `visibleSubjects`, `GROUPS`.

- [ ] **Step 1: Write the failing tests** (`tests/mission.test.js`, 200 builds each, seeded random):
  - Fresh state: returns exactly 10 questions; every `msubj` belongs to a visible group; keys distinct; each passes the Phase 0 invariants (one right answer for choice kinds, etc.); across `today`, `today+1`, `today+2` the first topic differs.
  - With three due entries (one overdue 5 days, two due today) the mission's first questions are from the most overdue topic and every candidate topic appears at least once.
  - With no due entries but `stats` containing a topic missed 3 of 5, that topic appears.
  - Entries from hidden subjects (`arabic`, `quran`) in `srs`/`stats` never appear.
  - `buildMission(today, 4)` returns 4.
- [ ] **Step 2: Run** `node --test tests/mission.test.js`. Expected: FAIL (`buildMission is not defined`).
- [ ] **Step 3: Implement** `buildMission` as specified.
- [ ] **Step 4: Run** `npm test`. Expected: PASS (repeat 3 times; random).
- [ ] **Step 5: Commit** `git add -A js tests && git commit -m "feat: daily mission builder (due topics, weak topics, school-feedback defaults)"`.

---

### Task 4: Daily Mission flow in the UI

**Files:**
- Modify: `js/mission.js` (`completeMission`, `missionStatus`, `missionSlotHTML`, `startMission`), `js/heroes.js` (`homeCard` fills `#missionSlot`), `js/ui.js` (click handlers `mission`, `again`, `back`, `levels`; `renderResult`), `js/engine.js` (`MISSION` subject definition pushed to `ALLS`), `css/app.css`
- Test: `tests/mission-ui.test.js`

**Interfaces:**
- Produces `missionStatus(today: number) -> {doneToday: boolean, dueCount: number, streak: number}` (streak 0 if `streak.last < today-1`).
- `completeMission(stars: 1|2|3, today: number) -> number` (stars awarded): if `daily.day === today && daily.done` returns 0; if `daily.day > today` (clock went back) returns 0 and changes nothing; else adds to `mstars`, sets `daily = {day: today, done: true, stars}`, updates `streak` (`last === today-1` → `n+1`; `last === today` → unchanged; otherwise `n = 1`), saves, returns `stars`.
- `missionSlotHTML() -> string`: orange button `data-act="mission"` with label «🚨 ابدأ مهمة اليوم» / "Start today's mission"; when done today a green «✅ تمّت مهمة اليوم» tile (still `data-act="mission"` for a replay without stars) with 🔥 streak when ≥ 2; shows the due-topic count when > 0.
- `startMission()` builds `buildMission(dayNumber())`, sets `S = {screen:'play', subj:'mission', lvl:4, qs, i:0, score:0, lock:false, mission:true}`, theme from the mission subject, `renderPlay()`.
- `renderResult` for `S.mission` calls `completeMission(stars, dayNumber())` instead of `setP`, shows the stars awarded (or "already done today"), has Again and Home buttons, no Next/Levels.

- [ ] **Step 1: Write the failing tests:**
  - Home html contains `data-act="mission"` in both languages; after `completeMission(3, today)` the home shows the done tile and streak text for streak ≥ 2.
  - `completeMission` rules: first call returns the stars and raises `totalStars()` by exactly that; second same-day call returns 0 and changes nothing; next-day call awards again and streak becomes 2; skipping a day resets streak to 1; `daily.day = today+5` (clock back) returns 0 without throwing.
  - `startMission()` then answering all questions correctly through `answer()`/`nextQ()` ends on the result screen (`S.screen==='result'`), `state.mstars` increased once, `state.prog.mission` was **not** created, and `S.mission` survives `rerender()`.
  - 'back' and 'levels' actions during a mission render home (no exception); `again` starts a new mission without extra stars.
  - Hero unlock detection still fires when mission stars cross a hero threshold (`S.newHero` set).
- [ ] **Step 2: Run** `node --test tests/mission-ui.test.js`. Expected: FAIL.
- [ ] **Step 3: Implement** the functions and handlers; style the mission button per direction B (full-width orange, 24px radius, large text) and the done tile (green).
- [ ] **Step 4: Run** `npm test`. Expected: PASS.
- [ ] **Step 5: Browser check** at 360 and 820, Arabic and English: slot visible on home, a mission plays through, result shows stars, home shows the done tile, no horizontal scroll, console clean.
- [ ] **Step 6: Commit** `git add -A js css tests && git commit -m "feat: daily mission on the home screen with daily stars and streak"`.

---

### Task 5: School-format mock quizzes

**Files:**
- Modify: `js/mission.js` (`QUIZZES`, `buildQuiz`), `js/ui.js` (`renderQuizMenu`, `renderQuizResult`, `nextQ`, click handlers `quizmenu`, `quiz`, `quizagain`, `rerender`), `js/heroes.js` (home strip button), `css/app.css`
- Test: `tests/quiz.test.js`

**Interfaces:**
- Produces `QUIZZES = [{id:'math', ar:'الرياضيات', en:'Math', max:20, school:17, pools:[...]}, {id:'english', max:20, school:17, ...}, {id:'science', max:30, school:19, ...}, {id:'humanities', max:20, school:14, ...}]`; pools are `[subj, lvl]` pairs over the matching groups (math: `math` 1–4 + `mfocus` 1–4; english: `english` 1–4 + `punct` 1–2 and 4; science: `science` 1–4 + `props` 1–4 + `mats` 1–3; humanities: `wthr` 1–4).
- `buildQuiz(id: string) -> Question[]` — exactly `max` plain choice questions (no `kind`), distinct keys, each with `q.part = id`, `q.max = 1`, drawn evenly across the pools.
- `startQuiz(id)` uses the exam path (`S.exam = true`, `S.quiz = id`, `S.ex = {pts:{}, max:{[id]: max}}`, `S.wr = new Map()`); `nextQ` at the end calls `renderQuizResult()` when `S.quiz`.
- `renderQuizResult()` saves `state.quiz[id] = {best: max(old, score), last: score, max, at: dayNumber()}`, shows `score / max` next to the school mark (`school / max`), a message («أحسنت، أعلى من درجة المدرسة» when `score >= school`, else encouragement), the review words, and buttons Again / Quizzes / Home.

- [ ] **Step 1: Write the failing tests:**
  - For each quiz id, `buildQuiz` returns exactly 20/20/30/20 questions, all without `kind`, keys unique, one right answer each, `max === 1`, and no hidden-subject questions; run 50 times.
  - Playing a quiz with all correct answers gives `score === max`; all wrong gives 0; the result never exceeds max; `state.quiz[id].best` keeps the higher of two attempts.
  - A wrong answer with `q.rev` appears in the "words to review" list; the result page contains the school mark and both languages render without leaks.
  - `renderQuizMenu()` lists the four quizzes with best scores; home contains a `data-act="quizmenu"` button.
  - Quiz answers do not create `srs` entries and do not change `stats` (assessment is separate).
- [ ] **Step 2: Run** `node --test tests/quiz.test.js`. Expected: FAIL.
- [ ] **Step 3: Implement** quiz builder, menu, result and wiring.
- [ ] **Step 4: Run** `npm test`. Expected: PASS.
- [ ] **Step 5: Browser check** one full science quiz (30 questions answered by script), result shows `x / 30` and school 19/30; menu and result at 360px with no overflow.
- [ ] **Step 6: Commit** `git add -A js css tests && git commit -m "feat: school-format mock quizzes compared with the real school marks"`.

---

### Task 6: Parent report cards

**Files:**
- Modify: `js/ui.js` (`renderReport`), `js/mission.js` (`reportCardsHTML`)
- Test: `tests/report.test.js`

**Interfaces:** Produces `reportCardsHTML() -> string` placed after the school-feedback card: «📅 مهمة اليوم» (streak, today's status, up to 5 due topics with box number), «📝 الاختبارات التجريبية» (four rows `best / max` vs `school / max`, "not tried yet" when absent).

- [ ] **Step 1: Write the failing tests:** report html (both languages, fresh and seeded with `srs`, `quiz`, `streak`) contains the two card headings, lists due topics by label, shows each quiz row with the school mark, contains no `undefined`/`NaN`; due list is capped at 5; hidden-subject entries are not listed.
- [ ] **Step 2: Run** `node --test tests/report.test.js`. Expected: FAIL.
- [ ] **Step 3: Implement** `reportCardsHTML` and insert it in `renderReport` for both the no-data and data branches.
- [ ] **Step 4: Run** `npm test`. Expected: PASS.
- [ ] **Step 5: Commit** `git add -A js tests && git commit -m "feat: parent report shows mission streak, due topics and quiz results"`.

---

### Task 7: Release prep

- [ ] **Step 1:** bump `sw.js` `V` to the next `ammar-vN`.
- [ ] **Step 2:** run `npm test` three times; expected PASS each.
- [ ] **Step 3:** full browser walkthrough after unregistering the service worker: fresh install → mission → quiz → report → parent corner → language toggle; console clean; 360px and 820px no horizontal scroll.
- [ ] **Step 4:** commit `chore: bump cache for Phases 2-3`.

---

## Self-review

- **Spec coverage:** Phase 2 reachability (Task 1); Phase 3 Daily Mission + spaced repetition (Tasks 2–4), mock quiz in school mark format (Task 5), richer report (Task 6).
- **Types:** `topicOf`, `srsRecord`, `srsDue`, `buildMission` defined in Tasks 2–3 and consumed unchanged in 4–6; `completeMission`/`missionStatus` defined in Task 4 and consumed in Task 6.
- **Review Focus:** 1 → Task 4; 2 → Task 3; 3 → Task 2; 4 → Task 2; 5 → Task 5; 6 → Task 2.
- **Proportion:** assertions over bodies; algorithms only where order and caps decide behaviour.
