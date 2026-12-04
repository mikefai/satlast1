# Bluebook™ Digital SAT Practice Exams

An authentic, offline-ready **College Board Bluebook™-style Digital SAT** practice exam web application featuring **3 full-length exams (294 questions total)** calibrated to **Official College Board Band-7 (Hard) Question Bank** mechanics, with zero build steps or external dependencies.

## Available Practice Tests
Each full-length practice test contains **98 questions** across **4 modules**:

- **Practice Test 1** (`exam-1`) — *Band 7 Q-Bank Calibrated Form* (`data/exam-1.js`)
- **Practice Test 2** (`exam-2`) — *Band 7 Max-Difficulty Form* (`data/exam-2-rw.js`, `data/exam-2-math.js`, `data/exam-2.js`)
- **Practice Test 3** (`exam-3`) — *Band 7 Max-Difficulty Form B* (`data/exam-3-rw.js`, `data/exam-3-math.js`, `data/exam-3.js`)

## Exam Structure (Per Test)
- **Section 1, Module 1: Reading and Writing** — 27 questions (32 minutes)
- **Section 1, Module 2: Reading and Writing (Upper Tier)** — 27 questions (32 minutes, including 2 unscored pretest items: Q3, Q12)
- **10-Minute Break** between Reading & Writing and Math (skippable)
- **Section 2, Module 1: Math** — 22 questions (35 minutes, including 2 unscored pretest items: Q19, Q21; 5 Student-Produced Response items)
- **Section 2, Module 2: Math (Upper Tier)** — 22 questions (35 minutes, including 2 unscored pretest items: Q9, Q18; 6 Student-Produced Response items)

## Features
- **Multi-Exam Lobby & Selector**: Switch between Practice Tests 1–3 with per-exam progress tracking and resume/retake controls.
- **Authentic Bluebook Interface**: Top header bar with countdown timer (Hide/Show + 5-minute warning), Directions popover, signature dashed dividers, draggable split-pane layout, and bottom Question Map navigator.
- **Exam Tools**:
  - **Highlights & Notes** (Yellow, Blue, Pink passage highlights + per-question scratchpad)
  - **Mark for Review** bookmarking and **Option Eliminator (`ABC`)**
  - **Desmos Graphing Calculator** (SAT Exam Mode with dock-left and resize support, plus automatic offline Scientific/Graphing fallback canvas with keypad and history)
  - **Official SAT Math Reference Sheet** with geometry diagrams and formulas
  - **Student-Produced Response (SPR)** input validation and live fraction/decimal preview
- **Scoring & Review**:
  - Estimated **400–1600** SAT total score and **200–800** Reading & Writing and Math section scores (excluding unscored pretest items)
  - Domain performance breakdown bars and filterable Question-by-Question Review with full distractor and error-model explanations
  - Isolated per-exam `localStorage` persistence (`bluebook_v5::<examId>`, shared preferences in `bluebook_v5::meta`, and one-time legacy v4 migration via `exam-store.js`)

## Usage
Open `index.html` directly in any modern browser — no build step, package installation, or local server required.

## Adding a New Exam
Exam data lives under `data/` and registers into `window.SAT_EXAMS` via `data/registry.js` (`window.EXAM_PARTS` and `window.registerExam`). To add Practice Test `N`:

1. Create `data/exam-N-rw.js` defining the two Reading & Writing modules (`rw-m1`, `rw-m2`) and assigning them to `window.EXAM_PARTS['exam-N:rw']`.
2. Create `data/exam-N-math.js` defining the two Math modules (`math-m1`, `math-m2`, with `verify()` checks for strict validation) and assigning them to `window.EXAM_PARTS['exam-N:math']`.
3. Create `data/exam-N.js` calling `window.registerExam({ id: 'exam-N', title: 'Practice Test N', subtitle: '...', modules: [...(parts['exam-N:rw'] || []), ...(parts['exam-N:math'] || [])] })`.
4. Add `<script>` tags in `index.html` after `data/registry.js` and before `exam-store.js` (loading part files before `data/exam-N.js`):
   ```html
   <script src="data/exam-N-rw.js"></script>
   <script src="data/exam-N-math.js"></script>
   <script src="data/exam-N.js"></script>
   ```
5. Run the validator and test suite to verify structure, SPR rules, domain balance, and uniqueness across all exams.

## Validation & Testing
Both tools use Node.js built-in modules with zero external dependencies:

- **Validate all exams on disk** (expects `OK: 3 exams, 294 questions`):
  ```bash
  node tools/validate-exams.js
  ```
  Pass `--allow-draft` while authoring a partial exam (e.g., R&W modules before Math modules are added):
  ```bash
  node tools/validate-exams.js --allow-draft
  ```
- **Run unit & integration tests**:
  ```bash
  node --test tests/
  ```
