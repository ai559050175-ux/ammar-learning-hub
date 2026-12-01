# Phase 6 — Term 1 Curriculum Track Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Every study section, question, mission and quiz in the app comes only from Ammar's school Term 1 curriculum (Maths, English, Phonics and Guided Reading, Science, Humanities, PSHE), organised by the school's weeks and learning objectives.

**Architecture:** Curriculum content is data: banks of question entries and fact tables in `js/term1-*.js`, one file per subject, turned into generators with the existing helpers (`qFromEntry`, `dyn`, choice builders). A registry (`CURRICULUM`) lists every topic with its school week; a test fails if any generator can produce a question whose topic is not in the registry. Old non-curriculum generators are deleted.

**Tech Stack:** Plain classic scripts, Node 22 `node:test` harness, real-browser checks.

**Spec:** `docs/superpowers/specs/2026-12-01-ammar-hub-v2-design.md`; topics and gaps: `docs/term1-coverage.md`.

## Global Constraints

- **Curriculum only.** If a topic is not in the school's Term 1 decks (or the teacher's quiz feedback), it does not appear in a study section, mission or quiz.
- **No school text in the repository.** Questions are written fresh; slide wording, images and stories are never copied. Facts and vocabulary the school teaches are fair to test.
- Static site, offline PWA, iPad Safari; no build step, no dependencies, no network.
- Saved progress keys and subject ids that existed in the deployed app (`math`, `english`, `science`, `arabic`, `quran`, `body`, `mats`, `mspell`, `mfun`) keep their ids so stars are not lost; ids created only in unreleased work (`props`, `wthr`, `punct`, `mfocus`) may be changed.
- Arabic RTL first, English fully usable; each question has Arabic and English text; digit runs in `.ltr`; AA contrast; tap targets ≥ 48px; no horizontal scroll at 360px.
- Commits local only; bump `sw.js`; `npm test` green before every commit.

## Review Focus

1. **Out-of-curriculum leakage:** no generator may produce a topic outside `CURRICULUM`; legacy topics (animal diets, seasons, plant parts, "what plants give") are gone.
2. **Fact consistency:** each animal belongs to exactly one of the five groups, every animal in the five groups is a vertebrate, invertebrates are never in them; a property pair never marks one object with both opposites.
3. **Ambiguous answers:** a correct answer never also appears as a distractor, and no distractor is arguably right (checked by fact tables, not by luck).
4. **Bilingual completeness:** every title and every choice has Arabic and English text; no empty strings.
5. **Saved progress:** stars from old subject ids still count; removed or renamed subjects never crash home, report, mission or quiz with old saved data.

## File Structure

- `js/term1-core.js` — `CURRICULUM` registry (topic id → subject, week, title), helper `T(pre, ar, en, correct, wrongs, emoji)`.
- `js/term1-science.js`, `js/term1-humanities.js`, `js/term1-phonics.js`, `js/term1-english.js`, `js/term1-maths.js`, `js/term1-pshe.js`.
- `js/gen-subjects.js`, `js/focus.js` — old non-curriculum generators and groups deleted or rewired.
- `js/engine.js` (`SUBJ`, `GROUPS`, `LVD`), `js/mission.js` (`QUIZZES`, defaults), `js/ui.js` (home tiles), `js/profile.js` (`ENABLED_SUBJECTS`).
- Tests: `tests/term1-registry.test.js` and one test file per subject.

---

### Task 1: Registry, subject map and legacy removal

**Interfaces:** `CURRICULUM = {[topicId]: {subj, week, ar, en}}`; new subject ids `phonics`, `humanities`, `pshe`; `ENABLED_SUBJECTS = ['math','english','phonics','science','humanities']` (PSHE added in Task 7); `GROUPS` updated; `TOPIC[subj][prefix]` must resolve every prefix to a `CURRICULUM` topic.
- [ ] Write `tests/term1-registry.test.js`: for every visible subject and level, 300 draws; every question's `topicOf(...)` id belongs to `CURRICULUM`; every `CURRICULUM` entry is reachable (appears in 3000 draws of its subject); legacy phrases (`carnivore`, `herbivore`, `Spring`, `Autumn`, `Roots`, `Leaves`) never appear in any title or choice.
- [ ] Run (expected FAIL), implement registry and subject wiring, delete legacy generators, run `npm test`, commit.

### Task 2: Science (25 school lessons)
Units: same-but-different and body parts and functions, five senses, five animal groups, vertebrates and invertebrates (exoskeleton, antennae, segments), objects vs materials (wood, metal, plastic, glass, fabric, paper, cardboard, rocks), properties (hard/soft, rough/smooth, flexible/rigid, shiny/dull, weak/strong, stretchy/bendy, waterproof/absorbent), testing materials.
- [ ] Tests: fact tables (Review Focus 2), five-group and vertebrate questions, properties dataset, every unit reachable, level descriptions in both languages.
- [ ] Implement `js/term1-science.js` (levels 1–4 of `science`, updates to `props`, `body`, `mats`), run, commit.

### Task 3: Humanities (10 lessons)
Units: my family (generations, who helps), air, water (natural vs human-made, who needs it), weather and clothes and sun/rain for plants, rocks, soil, UAE symbols (falcon, flag colours, camel, dhow), Sheikh Rashid, shopping then and now.
- [ ] Tests per unit plus bilingual completeness; implement `js/term1-humanities.js` (new subject `humanities`, 4 levels, retire `wthr`), commit.

### Task 4: Phonics and Guided Reading (16 lessons)
Sounds in school order: CVC, CCVC, j y, v w x z, ch sh, qu, z zz, soft/hard th, igh, ar, or; sight words (is, was, were, are, any, his, all, I, am, my, me, like, this, very, before); GR skills: find information, opinion with "because", understanding and sequencing events.
- [ ] Tests: each sound's word list contains the sound and only taught sounds in the distractors' difference; sight-word gap sentences have one right answer; sequencing items have one correct order.
- [ ] Implement `js/term1-phonics.js` (new subject `phonics`), commit.

### Task 5: English (28 lessons)
Story parts (character, setting, problem, solution, beginning/middle/end), time words (first, next, then, finally, last), past tense (went, saw, ate, played...), days of the week, diary and recount sentences, postcard parts (greeting, message, closing, address, front picture), holiday news, capital letters and full stops (keeps the sentence workshop).
- [ ] Tests and implementation `js/term1-english.js` (`english` levels rebuilt, `punct` kept as the sentence workshop), commit.

### Task 6: Maths gap fill and audit
- [ ] Test: every Maths generator topic maps to a Term 1 week; add commutative addition and addition-fact questions (W10 decks); commit.

### Task 7: PSHE values cards
Topics: resilience and growth mindset, kindness, empathy, friendship, Flag Day, personal hygiene, mental health and five ways to wellbeing, sleep/eat/rest, World Children's Day, World Heart Day, fire drill.
- [ ] Tests and `js/term1-pshe.js`: scenario questions "what is the kind/healthy/safe choice", enable subject `pshe`, commit.

### Task 8: Quizzes, mission, report and home aligned
- [ ] `QUIZZES` rebuilt from the revision decks' structure (Maths 20, English incl. phonics 20, Science 30, Humanities 20); mission defaults rotate over the weak school-feedback topics inside the curriculum; report groups and the "school feedback" card updated; home grid shows six subject tiles plus the break tile; tests for each; commit.

### Task 9: British voice
- [ ] `tools/make-audio.py` generates a British-English clip for every speakable string the app can ask for (collected by running the generators), higher quality than today (44.1 kHz, ≥ 96 kbps AAC); `AUD` and `sw.js` lists regenerated; test: every `q.speak.t` produced by any generator has a clip; commit.

### Task 10: Release QA
- [ ] Bump cache; `npm test` ×3; full browser walkthrough of every subject and level at 360 and 820, Arabic and English; commit.

---

## Self-review

Spec Phases 3–8 pieces (curriculum track, quizzes, sound, QA) are covered by Tasks 1–10; Review Focus 1 → Task 1, 2 and 3 → Tasks 2–5, 4 → every subject test, 5 → Task 1.
