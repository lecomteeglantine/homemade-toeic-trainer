# Homemade TOEIC Trainer

Independent educational TOEIC Listening & Reading trainer created by **Eglantine Lecomte** (Université Claude Bernard Lyon 1), with assistance from ChatGPT.

Live site: `https://lecomteeglantine.github.io/homemade-toeic-trainer/`

## Current release

**Release 56 — 1 January 2027**

The trainer is local-first: learner progress is stored in the browser. No learner progress is sent to a server.

The short diagnostic reports raw performance (`/24`, Listening `/12`, Reading `/12`, and Parts 1–7). It **does not manufacture a TOEIC /990 score**.

## Main architecture

- `index.html` — main single-page trainer interface.
- `diagnostic-toeic.html` — runner for the 24-question Listening & Reading mini-diagnostic.
- `diagnostic-bank.js` — canonical A/B/C diagnostic bank (3 × 24 questions).
- `part6-text.html` / `part6-bank.js` / `part6-lab.js` — dedicated Part 6 Text Completion Lab: 12 original texts, 48 questions.
- `part7-reading.html` / `part7-bank.js` — dedicated Part 7 Reading Lab with 9 original document packs and 36 questions.
- `audio/diag-*.mp3` — 24 fixed listening files; every learner hears the same recording.
- `audio/TOEIC_Pilot_*.mp3` — four recorded exercises attached to their exam-question groups; all other exam groups retain browser speech.
- `scripts/generate-diagnostic-audio.py` — reproducible neural-audio build script.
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
- Part 7 Reading Lab
- Part 6 Text Completion Lab

Each autonomous module keeps its own score/state while `progress-core.js` exposes a common progress summary.

## Local progress

The unified progress contract currently recognises the keys declared in `progress-core.js`, including:

- homepage training and My Words
- mini-diagnostic
- gamification / error bank / daily activity
- all autonomous games
- Sentence Builder
- Pronunciation & Listening
- Part 7 Reading Lab progress
- Part 6 Text Completion Lab progress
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

- Three equivalent variants: A, B and C.
- 24 questions per variant.
- 12 Listening + 12 Reading per variant.
- Listening distribution: Part 1 ×2, Part 2 ×4, Part 3 ×3, Part 4 ×3.
- Reading distribution: Part 5 ×4, Part 6 ×4, Part 7 ×4.
- The next attempt does not immediately repeat the previous variant.
- Listening uses 24 fixed MP3 files plus one audio-check file; no browser TTS is used by the diagnostic.
- Listening transcripts stay hidden until review.
- No artificial conversion to /990.
- Diagnostic results are stored locally and feed the dashboard.
- Recommendations are pedagogical indications, not official score predictions.

## Part 6 Text Completion Lab

Release 34 adds genuine four-blank work documents: email, notice, memo, invitation, report, letter and policy update.

- 12 original texts × 4 independently explained questions; grammar, vocabulary, connectors and sentence insertion appear in every text.
- Quick session: 4 questions. Complete session: 16 questions across four texts, including all three difficulty bands.
- Each text's answers are balanced A/B/C/D; display positions are reshuffled and persisted with canonical IDs, not copied document HTML.
- Unseen texts are prioritised, immediate repeat avoided where possible, and all 12 texts can be completed.
- Exact resume, timer, error review, session history, local reset and whitelisted backup through the `toeicPart6Lab_v1` key.
- Progress Core includes 15 activities. Part 6 is recommended by the mini-diagnostic and dashboard when applicable.
- Full offline core cache includes the Part 6 page, bank and runner.

## Part 7 Reading Lab

Release 33 adds a dedicated Part 7 trainer rather than relying on isolated strategy questions.

- 9 original document packs: 3 single, 3 double and 3 triple passages.
- 36 questions total; each pack contains 4 questions with source answer positions balanced A/B/C/D.
- A mixed session draws one pack of each type (12 questions) and avoids immediately repeating the last pack used at each level.
- Skills include detail retrieval, purpose, inference, vocabulary in context, reference tracking, sentence insertion and cross-document synthesis.
- Every question stores a correct-answer explanation plus an explanation for all three distractors.
- Progress is stored under `toeicPart7Lab_v1`, exported by the TOEIC-only backup and surfaced through Progress Core as the 14th activity adapter.
- The module is considered complete after all 9 packs have been worked at least once; replay remains available for practice.


## Mobile navigation

On screens up to 720 px, the bottom navigation deliberately shows only the four primary destinations — Home, Diagnostic, Practice and Progress — plus a **More** button. The More dialog exposes every secondary section; no route is removed. Desktop navigation keeps the complete tab row.

## Diagnostic audio build

The committed diagnostic MP3 files are build artifacts: learners do not call a speech service at runtime. To regenerate them, install `edge-tts` and `ffmpeg`, then run:

```bash
python scripts/generate-diagnostic-audio.py
```

The generator uses fixed UK, US, Australian and Canadian neural voices and produces the exact filenames referenced by `diagnostic-bank.js`.

## Lyon 1 library helper

Topic headings can expose a small book icon. The helper:

1. recommends relevant Lyon 1 language/TOEIC resources;
2. queries Sudoc holdings when available;
3. filters Lyon 1 locations;
4. sends the user to Sherlock for current availability/reservation.

Sudoc indicates holdings; **Sherlock remains the reference for current availability**.

## PWA / offline scope

The service worker caches the application shell, the autonomous HTML modules, the full diagnostic bank and all 25 diagnostic MP3 files.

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
- A/B/C mini-diagnostic integrity and fixed-audio inventory
- removal of the legacy homemade /990 score formula
- expanded Pronunciation & Listening content
- mobile primary-navigation contract
- Part 7 bank structure, distractor feedback, anti-repeat selection and unified progress
- Part 6 bank structure, four ordered blanks, four skills, answer balance, feedback and unified progress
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

### Complément de la release 34 — Vidéothèque TOEIC

La vidéothèque référence 36 vidéos TOEIC gratuites (281 passages horodatés) en français et anglais. Les segments sont indexés après consultation des transcriptions publiques. Les icônes apparaissent uniquement sur les notions et activités correspondantes, et les liens ouvrent directement le minutage utile sur YouTube. Recherche et filtre de langue dans Ressources. Le catalogue est évolutif. Aucun lecteur vidéo intégré ni copie des transcriptions.

Deuxième enrichissement : stratégies Listening et Part 6, grammaire ciblée, faux amis et vocabulaire professionnel. Les icônes de vocabulaire utilisent des correspondances exactes ; les thèmes renvoient uniquement aux passages pertinents.

Troisième enrichissement : accents TOEIC, pièges sonores, exemples de compréhension d’heures et de quantités, pronoms relatifs, dénombrables, adjectifs en -ed/-ing, et exercices de grammaire. Les modules Pronunciation & Listening et Survival Island ont leurs propres liens, sans cours IELTS ni cours générique. Les sous-thèmes non documentés ne reçoivent pas de lien artificiel.

## V53 — TOEIC blanc sans guidage

200 original questions, 45-minute Listening and 75-minute Reading limits, single user-triggered playback per group, no hints or correction until submission, indicative linear score and detailed individual feedback. Existing generated photographs are reused with new statements. The exam has distinct local storage and the adaptive pathway imports the latest completed mock; incomplete/failed audio limits import to Reading. Browser voices are device-dependent and the test is not officially calibrated.

## V54 — Audio pilote

Four MP3 recordings are integrated into EXAM-001, EXAM-007, EXAM-032–034 and EXAM-071–073. Multi-question conversations and talks play once per group. Other groups keep the existing browser-speech behavior; pilot recordings are cached for offline use.

## V55 — TOEIC blanc en conditions d’examen

The six supplied Part 1 photographs are mapped in order to EXAM-001–006, with the requested A/B/C/D answer positions fixed and detailed French feedback for every option. EXAM-001 uses browser speech rather than the unrelated V54 office recording. Three V54 recordings remain associated with their original question groups.

An explicit start click begins one continuous Listening sequence, capped at 45 minutes, followed by the 75-minute Reading section. Listening groups play once and advance automatically; saved answers and deadlines support resuming after reload. Reading supports question navigation, marked items, editable answers and timed/manual submission. The browser voice, listening timings and automatic transition still merit hands-on validation on supported devices.

## V56 — Profil étudiant et parcours personnalisé

Adds a local-only student profile and 35-item self-assessment. The homepage shows a compact personalised entry point, while the profile page lists existing direct resources, competency states and a coverage inventory. Profile and error metadata use `progress-core.js` so V55 exams, V54 recordings, guided practice, progress and backups remain compatible.

## V57 — Analyse des erreurs et remédiation ciblée

The guided and timed 200-question TOEIC mocks now feed a shared local analysis record. It keeps wrong answers, omissions, assisted Listening answers and selected distractors distinct; a single result is treated as provisional, and mastery requires two separate unseen, unassisted practice sets at 80% or higher. Part 6, Part 7, the existing A/B/C mini-diagnostic and adaptive mini-tests also contribute when their question metadata supports a useful competency association.

All 35 profile difficulties now have an original French micro-lesson, an original professional-English example and a direct link to a five-question set drawn from the existing 457-item adaptive bank. `student-profile.html` computes an inventory of eligible questions and only counts existing, verified direct video clips; no game is presented as targeted coverage where none was verified. The V57 analysis is stored locally in `htoeic_error_attempts_v1`, included in the unified backup/restore contract, and does not replace older profile, exam or progress keys. The service worker cache and QA/System Check contracts are updated for offline use.

## V58 — Ateliers de révision directement ciblés

35 lessons with a rule, method, examples and common pitfalls; 350 dedicated practice questions, ten per competency, selected separately from the original 457-item adaptive bank. Each targeted session selects five distinct questions, preferring unseen items. Targeted results do not inflate broad adaptive-skill progress; methodological quizzes assess strategy knowledge, not real examination performance. Listening reuses existing photographs and local browser speech synthesis; regional voices depend on the device. Incorrect choices receive an explanation of the correct answer. Existing profile, attempts (80 most recent), backup keys, original mock tests and general practice remain intact. Supplementary videos are existing TOEIC resources, not new dedicated clips. QA adds 669 assertions for exact links, targeted selection, evidence and persistence.

### V59 — Carnet d’erreurs et révisions espacées

Depuis le profil et le parcours de révision : carnet des erreurs, omissions et réponses assistées ; échéances par compétence (1, 3, 7, 14, 30 jours). La validation réclame deux séries inédites distinctes, sans aide, à 80 % minimum sur deux journées différentes. Les 28 activités de production en grammaire et vocabulaire sont autocorrigées sans incidence sur le score. Les stratégies sont des connaissances méthodologiques, non des performances en examen. Historique local existant conservé (80 tentatives) ; les corrections exactes ne sont montrées que si la banque peut être reliée à la réponse enregistrée.

### V60 — Enrichissement des 35 ateliers

1 050 questions ciblées, soit 30 par compétence et six séries de cinq questions inédites (hors réutilisation des photographies et documents partagés entre compétences). Les 350 questions et 35 leçons V58 restent à l’identique. Les 700 nouvelles questions couvrent grammaire (160), vocabulaire (120), lecture (140, 20 nouveaux dossiers), écoute (160, dont 20 nouvelles consignes sur les photos existantes) et stratégie (120). L’écoute utilise les voix disponibles dans le navigateur, sans nouveaux fichiers audio. Les connaissances de stratégie ne constituent pas une mesure de performance en examen. Les nouvelles activités de niveau intermédiaire et approfondissement suivent les séries initiales.

### V61 — Deuxième TOEIC blanc intégral

- Deux sujets indépendants de 200 questions, avec la même répartition par partie, les mêmes conditions d’examen et les mêmes bilans ciblés.
- Sujet 2 : 200 nouveaux énoncés originaux, six photographies existantes, synthèse vocale du navigateur uniquement.
- Historique séparé par sujet, sauvegarde/restauration/réinitialisation intégrées à Progress Core. Le diagnostic adaptatif importe le dernier sujet terminé, avec le bon corrigé.
- Les scores restent des indices pédagogiques non officiels.

### V62 — Missions immersives

- Neuf missions bonus indépendantes, une par jeu existant : 27 étapes en anglais, avec des documents à ouvrir, réponses à saisir, messages à reconstruire, et trois écoutes radio (voix navigateur, transcription facultative signalée comme assistance).
- Les choix déclenchent des conséquences narratives et un dénouement adapté, avec une correction explicite. Les erreurs et aides renvoient aux ateliers ciblés et au carnet de révision ; les missions ne valident pas une maîtrise et ne modifient pas les scores du jeu d'origine.
- Réutilisation des illustrations existantes, sans nouveaux médias. Les missions bonus inachevées ne sont pas sauvegardées ; les campagnes originelles restent inchangées.
