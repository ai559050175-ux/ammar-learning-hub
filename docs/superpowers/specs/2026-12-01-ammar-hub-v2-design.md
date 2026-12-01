# Ammar Learning Hub v2 — Design

Date: 2026-12-01 · Status: draft for approval

## Intent

Ammar (Year 1, British-curriculum school, Arabic-speaking family) uses a single-file PWA (`index.html`, ~1,400 long lines, `sw.js`, 190 pre-recorded `.m4a` clips) on iPad/phone. His parent wants v2 to be:

1. **Faithful to the school syllabus** and focused on Ammar's measured weak spots (school quiz, Dec 2026: Math 17/20, English 17/20, Science 19/30, Humanities 14/20).
2. **A complete new identity** from start to finish: Ammar's own photo and "أهلًا عمّار", consistent layout, better sound.
3. **Bug-free.** The parent's strongest requirement. Every feature ships with automated checks, not just a visual look.

Why now: the app grew by accretion (subjects, heroes, colouring, games) so layout and behaviour are inconsistent, the colouring system has many errors, the sounds need rework, and the parent wants richer ideas (stories, better games) without breaking the school-approved syllabus.

## Goals

- New identity: name/brand, palette, type scale, spacing tokens, one icon style, one component set (cards, buttons, level tiles) used everywhere.
- Home screen: Ammar's photo as profile ("أهلًا عمّار 👋"), police-ID-card style rank card, today's mission, subject map.
- Subjects shown now: **Math, English, Science (incl. Humanities topics)**. Arabic and Quran are hidden behind a flag, with code, data and saved progress kept, for re-adding when the parent has the material.
- Weak-spot engine: parent report (exists) feeds a **Daily Mission** (about 10 minutes) that re-asks missed topics with spaced repetition (next day, 3 days, 1 week).
- School-style **mock quiz** per subject with the school's mark format (out of 20 / 30) and a report comparing to real school marks.
- **Sound overhaul**: audit the 190 clips, add recording of real voice (parent records sounds and praise on the device), clear pure phoneme set, TTS only as fallback, a built-in "sound test" page.
- **Colouring rebuilt**: new fill engine, original line art plus verified CC0 art, no old system.
- **Stories/reading**: a reader (page turn, audio, word highlight, comprehension questions) fed only by licensed or parent-supplied content.
- **New games** (original builds): marble-jar reward, order by length, hundreds chart, interactive clock, five senses, seasons/days, letter and sentence tracing, build-a-vehicle.
- Existing stars, hero unlocks and saved progress survive the upgrade (migration test required).

## Non-goals / anti-goals

- No copying or embedding of copyrighted material (Oxford Owl books, Crayola/Disney characters, Storyline Online videos, SuperColoring, etc.). Links only, in the parent corner.
- No accounts, no server, no analytics, no ads. Ammar's photo and recordings stay on the device.
- No AI-authored stories passed off as curriculum content. If decodable practice texts are ever added they are labelled and need the parent's review.
- No Arabic/Quran work in this version beyond hiding them cleanly.
- Do not change the school-approved math/English/science content without the parent's say.
- Anti-goal: a pretty app that still has wrong answers, broken layouts or silent audio.

## Constraints

- Static site, GitHub Pages, works offline as a PWA; iPad Safari is the main target (audio unlock, no background audio, small storage quota).
- `localStorage` key `ammar_hub_v1` and backup code `AMMAR1.` format must keep restoring.
- Arabic RTL with embedded English/digits (digit order bugs already seen in v1).
- Free-licence rule: only CC0/public domain or content with an explicit licence verified per item, with an attribution page in the app for CC BY.

## Free-source findings (checked 2026-12-01)

| Source | Status |
|---|---|
| Openclipart | **Verified CC0** (FAQ: "entirely in the public domain", Creative Commons Zero). Use for colouring line art and sticker-style art. |
| Book Dash | Open picture-book library, many languages; licence text not found on the pages I could read, so verify per book before use. |
| Global Digital Library, StoryWeaver | Reported CC BY; not verified yet. Verify per book. |
| Free Kids Books | Per-book tags only (Public Domain / Creative Commons / restricted); no blanket licence. |
| Oxford Owl | Free resources for personal study/teaching **on Oxford Owl only**. Link out, never copy. |
| SuperColoring | Bot check blocks me; not bypassed. Its own page says only items marked with a public licence are reusable. |
| Monkey Pen, KidsColorOnline, Monday Mandala | Free to print/colour on their sites; no reuse licence found. |

## Approaches considered

- **A. Patch the current single file.** Fastest, but it is how the inconsistencies and colouring bugs accumulated, and it is hard to test.
- **B. Rewrite with a framework and build step (React/Vite).** Cleanest in theory, but adds a toolchain the parent does not use and changes how it is deployed.
- **C. Restructure into plain ES modules, no build step, with a test harness.** Same deploy (static files on GitHub Pages), small files per concern, testable generators.

**Recommended: C** (my call, not yet approved): split `index.html` into `css/`, `js/` modules (data, generators, ui, audio, colouring, reader, report) plus `tests/`; keep the PWA and storage contract.

## Phases (each ends with tests passing and a browser check)

0. **Foundation and safety net:** modules split, behaviour unchanged, fuzz tests for every generator (exactly one correct answer, no duplicate choices, topic mapped), storage-migration test, offline test.
1. **Identity and home:** brand, tokens, components, profile photo (cropped to a circle, stored locally), "أهلًا عمّار", ID-card rank, new home and level layouts.
2. **Subjects:** hide Arabic and Quran via flag, rebalance star totals and hero thresholds so unlocks still work with three subjects.
3. **Weak-spot engine:** Daily Mission, spaced repetition store, mock quiz mode, richer parent report.
4. **Sound:** audit clips against word list, recorder UI, pure phonemes, sound-test page, iPad unlock checks.
5. **Colouring:** new engine, original and CC0 pictures, attribution file, remove the old system.
6. **Reading:** reader component plus the first content batch from the parent's own school books and verified free books; parent-corner links to Oxford Owl and others.
7. **Games:** the builds listed in Goals, each tied to a syllabus topic.
8. **Release QA:** full walkthrough at phone and tablet sizes in Arabic and English, service-worker version bump, backup/restore test.

## Decisions made by the parent

- Build on the plan above, with zero tolerance for errors.
- Free/open sources should be searched for and used where legal.
- Hide Arabic and Quran for now; colouring system to be replaced.
- Ammar's photo as profile with "أهلًا عمّار".

## Left to the builder (my calls, changeable)

- Brand name and mascot style (placeholder: «أبطال عمّار» / "Ammar's Heroes").
- Exact palette and type, test tooling (Node scripts and a headless browser).
- Star and hero threshold rebalance numbers.

## Open items needing the parent

1. A photo of Ammar (or say how to add it later in the app).
2. What exactly is wrong with the current sounds (quality, wrong pronunciation, not playing on iPad, wrong voice?).
3. Names of the school's reading/phonics books or photos of the pages for the reader.
4. Brand name preference.
