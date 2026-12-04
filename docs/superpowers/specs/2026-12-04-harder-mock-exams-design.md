# Harder Mock Exams (Practice Tests 2 & 3) — Design

**Date:** 2026-12-04
**Status:** Approved in brainstorming, pending written-spec review

## Goal

Add two new full-length Bluebook-style Digital SAT mock exams (Practice Tests 2 and 3, 98 questions each, 196 new questions total) that are harder than the current exam while staying fully within official SAT specifications, so scores remain realistic.

## Decisions (from brainstorming)

| Topic | Decision |
|---|---|
| Meaning of "harder" | Max difficulty **on-spec**: same skills, passage lengths, answer formats, and timing as the real SAT. No beyond-SAT topics. |
| Number of new exams | 2 (Practice Test 2, Practice Test 3) |
| Difficulty distribution | Hard everywhere. Module 1 of each section = Band 6–7 only. Module 2 of each section = Band 7 only. |
| Architecture | Exam registry + one data file per exam + automated Node validator |

## Architecture

### File layout

| File | Responsibility |
|---|---|
| `data/registry.js` | Defines `window.SAT_EXAMS = []` and `window.registerExam(exam)`. Throws on duplicate `exam.id`. |
| `data/exam-1.js` | Existing 98 questions moved verbatim from `data.js`, registered as `{ id: 'exam-1', title: 'Practice Test 1', ... }`. |
| `data/exam-2.js` | New Practice Test 2 (98 questions). |
| `data/exam-3.js` | New Practice Test 3 (98 questions). |
| `data.js` | Deleted after migration. |
| `tools/validate-exams.js` | Node validator (no dependencies). |
| `index.html` | Script order: `data/registry.js`, `data/exam-1.js`, `data/exam-2.js`, `data/exam-3.js`, `calculator.js`, `app.js`. |
| `app.js` | Multi-exam state, per-exam persistence, exam picker. |

### Exam object shape

```js
{
  id: 'exam-2',                 // unique, kebab-case
  title: 'Practice Test 2',
  subtitle: 'Band 7 Max-Difficulty Form',
  modules: [rwM1, rwM2, mathM1, mathM2] // existing module shape, unchanged
}
```

Module ids stay `rw-m1`, `rw-m2`, `math-m1`, `math-m2` inside every exam. They are unique within an exam and namespaced by exam in storage.

Math questions in exams 2 and 3 add one field:

```js
verify: () => boolean   // returns true iff `key` is mathematically correct
```

`verify` is never called by the app. Only the validator calls it.

### App behavior (`app.js`)

- `state.examId` selects the active exam. `getActiveExam()` returns the registry entry; `getModules()` returns `getActiveExam().modules`. Every existing `SAT_MODULES` reference is replaced by `getModules()`.
- Persistence: one `localStorage` key per exam, `bluebook_v5::<examId>`, holding that exam's module states. A separate key `bluebook_v5::meta` stores `{ lastExamId, timedMode, largeFont, highContrast }`.
- **Migration:** on first load, if `bluebook_v5::exam-1` is absent and the old key `bluebook_sat_exam_state_v4_math_refined` exists, copy its `modules` into `bluebook_v5::exam-1` once. The old key is left untouched.
- **Fallbacks:** if `lastExamId` is not in `SAT_EXAMS`, use the first registered exam. If `SAT_EXAMS` is empty, the lobby shows "No exams loaded" and disables Start.
- **Lobby exam picker:** a row of exam cards above the module grid. Each card shows title, subtitle, `answered / 98`, and the last total score if all four modules are completed. Selecting a card sets `state.examId`, saves `lastExamId`, and re-renders the module grid for that exam.
- Header pill and score report title include the active exam's title.
- Score report, review filters, "Finish & Score Exam," break screen, and resume logic all operate on the active exam only.
- Reset Progress resets only the active exam (confirm text names the exam).

## Question authoring standard (exams 2 and 3)

### Originality

Every question is newly written. The College Board Question Bank exports guide **mechanics only** (trap types, reasoning structure). No passage, stem, or choice may be copied or lightly reworded from College Board material.

### Reading & Writing (27 per module, 54 per exam)

- Passage length 25–150 words (notes-based synthesis: 4–5 bullet notes).
- Domain order per module, matching the existing exam's pattern:
  - Q1–7 Craft & Structure
  - Q8–14 Information & Ideas
  - Q15–21 Standard English Conventions
  - Q22–27 Expression of Ideas
- Pretest items: Module 2 Q3 and Q12 (consistent with Practice Test 1).
- Every question uses at least one hardening move:
  - Clue split across two sentences
  - Concession or contrast that must be resolved
  - Comparative claim where only one choice tests both groups
  - Model-application cross-text (apply Text 1's model to Text 2's situation)
  - Audience-familiarity constraint in rhetorical synthesis
  - Long-distance subject–verb agreement or modifier placement
- Distractor rule: at least one wrong choice is accurate to the passage but fails the question; at least one reverses direction or scope.
- Words-in-Context targets secondary meanings of standard academic vocabulary, not obscure words.

### Math (22 per module, 44 per exam)

- Domain mix per exam (44 items): Algebra 15–16, Advanced Math 15–16, Problem-Solving & Data Analysis 6–7, Geometry & Trigonometry 6–7.
- Student-produced response (SPR): exactly 11 per exam (5 in Module 1, 6 in Module 2).
- Pretest items: Module 1 Q19, Q21; Module 2 Q9, Q18 (consistent with Practice Test 1).
- Every item needs at least two linked steps or a structural insight that resists brute-forcing in Desmos. Examples: parameter-based answers, "which CANNOT be," Vieta relations, discriminant ranges, symmetry, extraneous roots, similar figures with distracting extra measurements.
- At least 6 inline SVG figures per exam (`figure: { svg, note? }`, existing format).
- SPR keys follow Bluebook entry rules: max 5 characters positive, 6 with a leading minus; digits, one `.` or one `/`.

### Scoring

Unchanged scaled-score function, applied per exam over scored (non-pretest) items.

## Validator (`tools/validate-exams.js`)

Run: `node tools/validate-exams.js`. Loads `data/registry.js` and every `data/exam-*.js` in a `vm` context with a `window` stub. Exits non-zero and prints every failure.

Checks for **every** exam:
1. Exactly 4 modules in order `rw-m1, rw-m2, math-m1, math-m2` with 27, 27, 22, 22 questions; question numbers 1..N in order.
2. Pretest items are exactly: R&W Module 1 none; R&W Module 2 Q3, Q12; Math Module 1 Q19, Q21; Math Module 2 Q9, Q18.
3. Every MC question: exactly 4 choices labeled A, B, C, D; `key` ∈ {A,B,C,D}; non-empty `stem` and `explanation`.
4. Every SPR question: `key` and every `acceptedAnswers` entry match `^-?(\d+(\.\d+)?|\.\d+|\d+\/\d+)$` and satisfy the length rule.
5. No duplicate normalized stems (lowercase, tags stripped, whitespace collapsed) across all exams.

Additional checks for **exams 2 and 3**:
6. Answer-key balance per exam (MC only): each letter 18–32% of MC keys; no more than 3 identical keys in a row within a module.
7. R&W domain order matches the Q1–7 / Q8–14 / Q15–21 / Q22–27 pattern.
8. Math: 11 SPR per exam; ≥ 6 items with `figure`; domain counts within the ranges above.
9. Every math question has a `verify` function and `verify() === true`.
10. Every question's `difficulty` is `'Hard'`.

## Error handling

- Registry throws on duplicate ids. The validator surfaces this; the browser logs it and keeps the first registration.
- Corrupt JSON in a per-exam storage key: discard that exam's saved state (log a warning) and start it fresh; other exams are unaffected.

## Testing

- `node tools/validate-exams.js` passes with zero failures.
- Browser check:
  - Lobby shows Practice Tests 1, 2, 3.
  - Answering in Test 2 does not change Test 1 or 3 counts.
  - Scoring Test 3 shows a report titled Practice Test 3 with only its questions.
  - Old Test 1 progress survives migration.
  - Desmos and SVG figures render in Tests 2 and 3.

## Out of scope

- Beyond-SAT content, adaptive module routing, accounts, server-side storage, auto-assembled exams.
