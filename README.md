# Homemade TOEIC Trainer

Independent educational TOEIC Listening & Reading trainer created by **Eglantine Lecomte** (Université Claude Bernard Lyon 1), with assistance from ChatGPT.

Live site: `https://lecomteeglantine.github.io/homemade-toeic-trainer/`

## Current release

**Release 31 — 17 December 2026**

The trainer is local-first: learner progress is stored in the browser. No learner progress is sent to a server.

The short diagnostic reports raw performance (`/24`, Listening `/12`, Reading `/12`, and Parts 1–7). It **does not manufacture a TOEIC /990 score**.

## Main architecture

- `index.html` — main single-page trainer interface.
- `diagnostic-toeic.html` — 24-question Listening & Reading mini-diagnostic.
- `toeic-bank.js` — canonical shared TOEIC question/vocabulary bank.
- `toeic-bank-fixes.js` — temporary compatibility shim; linguistic corrections are now consolidated in `toeic-bank.js`.
- `ht-kit.js` / `ht-kit.css` — shared enhancements, gamification, accessibility and compatibility layer.
- `progress-core.js` — unified local progress contract.
- `lyon1-library.js` — Lyon 1 library recommendations, Sudoc holdings lookup and Sherlock handoff.
- `sauvegarde-progression.html` — export/import of TOEIC Trainer local progress only.
- `system-check.html` — deployment/device checks.
- `sw.js` / `manifest.webmanifest` — PWA/offline support.
- `qa-site.mjs` / `qa-progress.mjs` — zero-regression checks.
- `.github/workflows/toeic-qa.yml` — CI workflow on Node 24.

## Autonomous modules

The repository also contains the autonomous games and tools:

- Corporate Mysteries
- Successful TOEIC Kingdom
- TOEIC Survival Island
- Zombie Grammar Survival
- Escape Game TOEIC
- Detective Academy
- Grammar Time Machine
- Phrasal Verb City
- Modal Galaxy Explorer
- Sentence Builder
- Flashcards
- Pronunciation & Listening

Each autonomous module keeps its own score/state while `progress-core.js` exposes a common progress summary.

## Local progress

The unified progress contract currently recognises the keys declared in `progress-core.js`, including:

- homepage training and My Words
- mini-diagnostic
- gamification / error bank / daily activity
- all autonomous games
- Sentence Builder
- Pronunciation & Listening
- audio accent and speed preferences

Do **not** add or rename a progress key without updating:

1. `progress-core.js`
2. `sauvegarde-progression.html`
3. `qa-progress.mjs`
4. any relevant migration logic

## Question bank rules

`toeic-bank.js` is the canonical source.

Current audited bank:

- 210 shared practice questions
- 338 vocabulary entries
- answer-position distribution: 53 / 53 / 52 / 52 (A/B/C/D)

Before adding or changing questions:

- keep one defensible answer only;
- avoid ambiguous British/American variants as distractors;
- preserve explanations;
- avoid leaked UI labels inside vocabulary collocations;
- keep A/B/C/D answer positions balanced;
- run the complete QA suite.

## Diagnostic rules

The mini-diagnostic must remain clearly separate from practice.

- 24 questions total.
- 12 Listening + 12 Reading.
- Parts 1–7 represented.
- No artificial conversion to /990.
- Listening transcripts stay hidden until review.
- Diagnostic results are stored locally and feed the dashboard.
- Recommendations are pedagogical indications, not official score predictions.

## Lyon 1 library helper

Topic headings can expose a small book icon. The helper:

1. recommends relevant Lyon 1 language/TOEIC resources;
2. queries Sudoc holdings when available;
3. filters Lyon 1 locations;
4. sends the user to Sherlock for current availability/reservation.

Sudoc indicates holdings; **Sherlock remains the reference for current availability**.

## PWA / offline scope

The service worker caches the application shell, the autonomous HTML modules and selected critical media.

The correct promise is: **core functions are available offline**. Do not claim that every optional media asset is guaranteed offline unless it has been added to the cache strategy and tested.

Whenever critical deployment files change, bump:

- `release.json`
- the cache name in `sw.js`
- System Check expectations
- QA expectations when applicable

## Quality checks

Run locally with Node 24:

```bash
node qa-site.mjs
node qa-progress.mjs
```

GitHub Actions runs the same checks on pushes to `main` and pull requests.

The QA suite guards, among other things:

- JavaScript syntax
- duplicate IDs and missing local assets
- PWA/release consistency
- progress/reset/export contracts
- shared bank structure and answer balance
- known game regressions
- mini-diagnostic integrity
- removal of the legacy homemade /990 score formula
- Lyon 1 library helper presence

## Safe editing workflow

For substantial changes:

1. create a branch;
2. edit canonical source files rather than adding runtime patches;
3. run QA;
4. open a pull request;
5. merge only after the checks are green.

Prefer removing obsolete compatibility code over stacking another hotfix on top of it.

## Independence and attribution

This is an original educational resource. It is **not affiliated with ETS Global**. TOEIC and ETS are registered trademarks of ETS.

© Eglantine Lecomte. Original teaching resources and site created by Eglantine Lecomte, with the assistance of ChatGPT.
