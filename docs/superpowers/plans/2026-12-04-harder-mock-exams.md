# Harder Mock Exams (Practice Tests 2 & 3) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add two new on-spec, Band-7 max-difficulty Digital SAT mock exams (196 new questions) behind an exam registry, an exam picker, per-exam saved progress, and an automated validator that proves every answer key.

**Architecture:** Exam data moves into `data/` files that call `registerExam()` on a shared `window.SAT_EXAMS` list. Pure storage logic lives in a new `exam-store.js` (unit-tested with `node --test`). `app.js` reads modules from the active exam instead of the global `SAT_MODULES`. `tools/validate-exams.js` enforces the spec's structural and math-key rules.

**Tech Stack:** Vanilla HTML/CSS/JS (no build step), Node 26 built-in `node:test`, `node:vm`, `node:assert`. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-04-harder-mock-exams-design.md`

## Global Constraints

- No npm dependencies; the site must keep working by opening `index.html` directly.
- Every new question is original; College Board Question Bank exports guide mechanics only.
- R&W passages 25–150 words; module order Q1–7 Craft & Structure, Q8–14 Information & Ideas, Q15–21 Standard English Conventions, Q22–27 Expression of Ideas.
- Module sizes 27 / 27 / 22 / 22; module ids `rw-m1`, `rw-m2`, `math-m1`, `math-m2`.
- Pretest items exactly: R&W M1 none; R&W M2 Q3, Q12; Math M1 Q19, Q21; Math M2 Q9, Q18.
- Exams 2 and 3: every question `difficulty: 'Hard'`; 11 SPR per exam (5 in M1, 6 in M2); ≥ 6 `figure` items per exam; math domains Algebra 15–16, Advanced Math 15–16, PSDA 6–7, Geometry & Trig 6–7.
- SPR entries match `^-?(\d+(\.\d+)?|\.\d+|\d+\/\d+)$`, max 5 chars positive / 6 with leading minus.
- MC key balance (exams 2 and 3): each letter 18–32% of MC keys per exam; ≤ 3 identical consecutive keys within a module.
- Storage keys: `bluebook_v5::<examId>` per exam, `bluebook_v5::meta` for `{ lastExamId, timedMode, largeFont, highContrast }`; legacy key `bluebook_sat_exam_state_v4_math_refined` migrated once, never deleted.

## Review Focus

1. **Legacy migration overwriting newer progress** — if `bluebook_v5::exam-1` already exists, migration must not touch it, even if the legacy key exists. Test in Task 2.
2. **Corrupt saved JSON for one exam** — that exam starts fresh; other exams keep their progress. Test in Task 2.
3. **Saved `lastExamId` for an exam that no longer exists** — app opens the first registered exam instead of crashing. Test in Task 2.
4. **SPR alternate forms disagreeing with the key** — e.g. `acceptedAnswers: ['22.5','45/2']` must all equal the key numerically, or a correct student answer is marked wrong. Test in Task 1.
5. **Hardcoded "98" / "6" counts in UI** — lobby badge and review filter labels must be computed from the active exam, so a future exam with different counts never shows wrong totals. Asserted in Task 3's browser check.

---

## File Structure

| File | Status | Responsibility |
|---|---|---|
| `data/registry.js` | Create | `window.SAT_EXAMS`, `window.EXAM_PARTS`, `window.registerExam()` |
| `data/exam-1.js` | Create | Existing 98 questions (moved from `data.js`), registered as `exam-1` |
| `data/exam-2-rw.js`, `data/exam-2-math.js` | Create | Exam 2 module arrays, stored in `EXAM_PARTS['exam-2:rw']` / `['exam-2:math']` |
| `data/exam-2.js` | Create | Registers `exam-2` from its parts |
| `data/exam-3-rw.js`, `data/exam-3-math.js`, `data/exam-3.js` | Create | Same pattern for exam 3 |
| `data.js` | Delete | Replaced by `data/exam-1.js` |
| `exam-store.js` | Create | Pure persistence logic (keys, load/save, migration, exam resolution) |
| `tools/validate-exams.js` | Create | Validator library + CLI |
| `tools/fixtures.js` | Create | `makeValidExam(id)` synthetic exam for validator tests |
| `tests/validate-exams.test.js` | Create | Validator unit tests |
| `tests/exam-store.test.js` | Create | Storage unit tests |
| `app.js` | Modify | Multi-exam state, picker, per-exam persistence |
| `index.html` | Modify | Script tags, exam picker container |
| `styles.css` | Modify | Exam picker card styles |
| `README.md` | Modify | Document exams and validator |

> **Refinement vs. spec file table:** each new exam is split into `-rw.js` and `-math.js` part files plus a small registering `exam-N.js`, because a single 98-question file is ~2,000 lines. Loading order works alphabetically (`exam-2-math.js` < `exam-2-rw.js` < `exam-2.js`).

---

### Task 1: Registry, exam-1 migration, and validator

**Files:**
- Create: `data/registry.js`, `data/exam-1.js`, `tools/validate-exams.js`, `tools/fixtures.js`, `tests/validate-exams.test.js`
- Delete: `data.js`
- Modify: `index.html:556` (replace `data.js` tag)

**Interfaces:**
- Produces (browser globals):
  - `window.SAT_EXAMS: Exam[]`
  - `window.EXAM_PARTS: Record<string, Module[]>` (keys like `'exam-2:rw'`)
  - `window.registerExam(exam: Exam): void`. Throws `Error('Duplicate exam id: <id>')` on duplicates.
- Produces (Node, `tools/validate-exams.js` via `module.exports`):
  - `validateExams(exams: Exam[], opts?: { allowDraft?: boolean }): string[]` — returns failure messages, each prefixed `"<examId> <moduleId> Q<n>: "` when it concerns one question.
  - `loadExamsFromDisk(rootDir: string): Exam[]` — runs `data/registry.js` then every `data/exam-*.js` (sorted by filename) in one `vm` context with a `window` stub, returns `window.SAT_EXAMS`.
  - CLI: `node tools/validate-exams.js [--allow-draft]` prints `OK: <n> exams, <q> questions` and exits 0, or prints each failure and exits 1.
- Produces (`tools/fixtures.js`): `makeValidExam(id: string): Exam` — passes every check, including strict ones, for any id.
- `Exam` = `{ id, title, subtitle, draft?: boolean, modules: Module[] }`. `Module` is the existing shape in `data.js`.
- Strict checks (spec checks 6–10) apply when `exam.id !== 'exam-1'`.
- Draft rule: with `--allow-draft`, an exam with `draft: true` validates only the modules it contains and skips exam-level checks (module count/order, key balance, SPR total, figure total, math domain counts). Without the flag, `draft: true` is itself a failure.

- [ ] **Step 1: Write the failing validator tests**

```js
// tests/validate-exams.test.js
const test = require('node:test');
const assert = require('node:assert');
const { validateExams, loadExamsFromDisk } = require('../tools/validate-exams');
const { makeValidExam } = require('../tools/fixtures');
const clone = o => structuredClone(o);

test('valid fixture passes', () => {
  assert.deepStrictEqual(validateExams([makeValidExam('exam-2')]), []);
});
test('wrong module question count fails', () => {
  const e = makeValidExam('exam-2'); e.modules[0].questions.pop();
  assert.ok(validateExams([e]).some(m => m.includes('rw-m1') && m.includes('27')));
});
test('pretest set must match spec', () => {
  const e = makeValidExam('exam-2'); e.modules[1].questions[2].pretest = false;
  assert.ok(validateExams([e]).some(m => m.includes('pretest')));
});
test('MC needs four choices A-D and a valid key', () => {
  const e = makeValidExam('exam-2'); e.modules[0].questions[0].key = 'E';
  assert.ok(validateExams([e]).length > 0);
});
test('SPR key format and length rule', () => {
  const e = makeValidExam('exam-2');
  const spr = e.modules[2].questions.find(q => q.type === 'spr');
  spr.key = '123456'; spr.acceptedAnswers = ['123456'];
  assert.ok(validateExams([e]).some(m => m.includes('SPR')));
});
test('SPR accepted answers must equal key numerically', () => {
  const e = makeValidExam('exam-2');
  const spr = e.modules[2].questions.find(q => q.type === 'spr');
  spr.acceptedAnswers = [spr.key, '999'];
  assert.ok(validateExams([e]).some(m => m.includes('acceptedAnswers')));
});
test('duplicate question content across exams fails', () => {
  const a = makeValidExam('exam-2'); const b = makeValidExam('exam-3');
  b.modules[0].questions[0].stem = a.modules[0].questions[0].stem;
  b.modules[0].questions[0].passage = a.modules[0].questions[0].passage;
  assert.ok(validateExams([a, b]).some(m => m.toLowerCase().includes('duplicate')));
});
test('strict: more than 3 identical consecutive MC keys fails', () => {
  const e = makeValidExam('exam-2');
  e.modules[0].questions.slice(0, 4).forEach(q => { q.key = 'A'; });
  assert.ok(validateExams([e]).some(m => m.includes('consecutive')));
});
test('strict: failing verify() fails', () => {
  const e = makeValidExam('exam-2'); e.modules[2].questions[0].verify = () => false;
  assert.ok(validateExams([e]).some(m => m.includes('verify')));
});
test('strict: non-Hard difficulty fails', () => {
  const e = makeValidExam('exam-2'); e.modules[0].questions[0].difficulty = 'Medium';
  assert.ok(validateExams([e]).some(m => m.includes('Hard')));
});
test('strict checks are skipped for exam-1', () => {
  const e = makeValidExam('exam-1'); e.modules[0].questions[0].difficulty = 'Medium';
  assert.deepStrictEqual(validateExams([e]), []);
});
test('draft exams fail without allowDraft, partially validate with it', () => {
  const e = makeValidExam('exam-2'); e.draft = true; e.modules = e.modules.slice(0, 2);
  assert.ok(validateExams([e]).length > 0);
  assert.deepStrictEqual(validateExams([e], { allowDraft: true }), []);
});
test('real data on disk passes', () => {
  assert.deepStrictEqual(validateExams(loadExamsFromDisk(require('path').join(__dirname, '..'))), []);
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `node --test tests/`
Expected: FAIL with `Cannot find module '../tools/validate-exams'`

- [ ] **Step 3: Create `data/registry.js`**

Define the three globals listed under Interfaces. `registerExam` pushes onto `SAT_EXAMS` and throws on a duplicate id.

- [ ] **Step 4: Move exam 1 into `data/exam-1.js`, delete `data.js`**

Copy the module arrays from `data.js` verbatim, then end with:

```js
registerExam({ id: 'exam-1', title: 'Practice Test 1', subtitle: 'Band 7 Q-Bank Calibrated Form',
  modules: [...RW_MODULES, ...MATH_MODULES] });
```

Wrap the file in an IIFE so `RW_MODULES` / `MATH_MODULES` don't leak as globals that collide with later exam files.

- [ ] **Step 5: Implement `tools/fixtures.js` and `tools/validate-exams.js`**

Implement the signatures above and every spec check (1–10), plus Review Focus #4: each `acceptedAnswers` entry must parse (decimal or `a/b`) to within `1e-9` of the parsed key.

Duplicate check (resolves a spec ambiguity): R&W stems are generic ("Which choice completes the text…") and repeat by design, so comparing `stem` alone would flag almost every question. Compare a **content fingerprint** instead: `stem + passage + texts[].body + notes[] + poem[]`, lowercased, HTML tags stripped, whitespace collapsed. `makeValidExam(id)` must give every question a unique passage/stem that includes the exam id. Math domain names are exactly `'Algebra'`, `'Advanced Math'`, `'Problem-Solving and Data Analysis'`, `'Geometry and Trigonometry'`.

- [ ] **Step 6: Update `index.html:556`**

Replace `<script src="data.js"></script>` with `<script src="data/registry.js"></script>` and `<script src="data/exam-1.js"></script>`. Temporarily add `const SAT_MODULES = window.SAT_EXAMS[0].modules;` at the top of `app.js` so the app keeps running until Task 3. Task 3 removes this line.

- [ ] **Step 7: Run tests and CLI to verify they pass**

Run: `node --test tests/` → Expected: all tests PASS
Run: `node tools/validate-exams.js` → Expected: `OK: 1 exams, 98 questions`

If exam 1 fails a non-strict check (e.g. an SPR `acceptedAnswers` mismatch), fix the exam 1 data, not the validator.

- [ ] **Step 8: Commit**

```bash
git add data/ tools/ tests/validate-exams.test.js index.html app.js
git rm data.js
git commit -m "feat: add exam registry, move exam 1 to data/, add exam validator"
```

---

### Task 2: Per-exam storage module

**Files:**
- Create: `exam-store.js`, `tests/exam-store.test.js`

**Interfaces:**
- Produces `window.ExamStore` (browser) and `module.exports` (Node), same object:
  - `examKey(examId: string): string` → `'bluebook_v5::' + examId`
  - `META_KEY = 'bluebook_v5::meta'`, `LEGACY_KEY = 'bluebook_sat_exam_state_v4_math_refined'`
  - `loadExamModules(storage: Storage, examId: string): object | null` — parsed `modules` object, or `null` if absent or corrupt (logs `console.warn` and removes nothing).
  - `saveExamModules(storage: Storage, examId: string, modules: object): void`
  - `loadMeta(storage: Storage): { lastExamId: string|null, timedMode: boolean, largeFont: boolean, highContrast: boolean }` — defaults `null, true, false, false`.
  - `saveMeta(storage: Storage, meta: object): void`
  - `migrateLegacy(storage: Storage): boolean` — copies legacy `modules` into `examKey('exam-1')` and legacy `timedMode/largeFont/highContrast` into meta, only if `examKey('exam-1')` is absent. Returns `true` if it copied.
  - `resolveExamId(exams: {id:string}[], preferredId: string|null): string|null` — `preferredId` if registered, else first exam id, else `null`.
- `Storage` = any object with `getItem/setItem/removeItem` (tests use an in-memory fake).

- [ ] **Step 1: Write the failing tests**

```js
// tests/exam-store.test.js
const test = require('node:test');
const assert = require('node:assert');
const S = require('../exam-store');
const fake = (init = {}) => { const m = new Map(Object.entries(init));
  return { getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)),
           removeItem: k => m.delete(k), _m: m }; };

test('examKey namespaces by exam', () => assert.strictEqual(S.examKey('exam-2'), 'bluebook_v5::exam-2'));
test('save then load round-trips', () => {
  const st = fake(); S.saveExamModules(st, 'exam-2', { 'rw-m1': { answers: { 1: 'A' } } });
  assert.deepStrictEqual(S.loadExamModules(st, 'exam-2'), { 'rw-m1': { answers: { 1: 'A' } } });
});
test('exams are isolated', () => {
  const st = fake(); S.saveExamModules(st, 'exam-2', { x: 1 });
  assert.strictEqual(S.loadExamModules(st, 'exam-3'), null);
});
test('corrupt JSON for one exam returns null, others intact', () => {
  const st = fake({ 'bluebook_v5::exam-2': '{bad', 'bluebook_v5::exam-3': JSON.stringify({ modules: { y: 2 } }) });
  assert.strictEqual(S.loadExamModules(st, 'exam-2'), null);
  assert.deepStrictEqual(S.loadExamModules(st, 'exam-3'), { y: 2 });
});
test('legacy migration copies once into exam-1', () => {
  const st = fake({ [S.LEGACY_KEY]: JSON.stringify({ timedMode: false, modules: { 'rw-m1': { started: true } } }) });
  assert.strictEqual(S.migrateLegacy(st), true);
  assert.deepStrictEqual(S.loadExamModules(st, 'exam-1'), { 'rw-m1': { started: true } });
  assert.strictEqual(S.loadMeta(st).timedMode, false);
  assert.ok(st.getItem(S.LEGACY_KEY));
});
test('legacy migration never overwrites existing exam-1 progress', () => {
  const st = fake({ [S.LEGACY_KEY]: JSON.stringify({ modules: { old: 1 } }),
                    'bluebook_v5::exam-1': JSON.stringify({ modules: { fresh: 2 } }) });
  assert.strictEqual(S.migrateLegacy(st), false);
  assert.deepStrictEqual(S.loadExamModules(st, 'exam-1'), { fresh: 2 });
});
test('resolveExamId falls back to first exam, then null', () => {
  const exams = [{ id: 'exam-1' }, { id: 'exam-2' }];
  assert.strictEqual(S.resolveExamId(exams, 'exam-2'), 'exam-2');
  assert.strictEqual(S.resolveExamId(exams, 'exam-9'), 'exam-1');
  assert.strictEqual(S.resolveExamId([], 'exam-1'), null);
});
test('loadMeta defaults', () => {
  assert.deepStrictEqual(S.loadMeta(fake()), { lastExamId: null, timedMode: true, largeFont: false, highContrast: false });
});
```

- [ ] **Step 2: Run to verify it fails**

Run: `node --test tests/exam-store.test.js`
Expected: FAIL with `Cannot find module '../exam-store'`

- [ ] **Step 3: Implement `exam-store.js`**

Use a UMD-style wrapper: `(function (root) { const api = {...}; root.ExamStore = api; if (typeof module !== 'undefined') module.exports = api; })(typeof window !== 'undefined' ? window : globalThis);`. Saved exam payload shape: `{ modules }`.

- [ ] **Step 4: Run to verify it passes**

Run: `node --test tests/`
Expected: all tests PASS

- [ ] **Step 5: Commit**

```bash
git add exam-store.js tests/exam-store.test.js
git commit -m "feat: add per-exam storage module with legacy migration"
```

---

### Task 3: Multi-exam app wiring and lobby exam picker

**Files:**
- Modify: `app.js` (state at ~1–45, `initState` 47–73, `saveState` 75–89, `getCurrentModule` 91–97, `hasAnyProgress` 99, `renderLobby` 160–238, `computeFullScoreSummary` 1011, `renderScoreReport` 1062–1160, reset handler 1338, bootstrap 1579)
- Modify: `index.html` (add `<div id="examPicker" class="exam-picker"></div>` above `index.html:124`; add `<script src="exam-store.js"></script>` before `calculator.js`)
- Modify: `styles.css` (append `.exam-picker`, `.exam-pick-card`, `.exam-pick-card.active` styles, reusing existing tokens `--bb-navy`, `--bb-blue`, `--bb-border-subtle`, `--bb-shadow-xs`)

**Interfaces:**
- Consumes: `window.SAT_EXAMS` (Task 1); `ExamStore.*` (Task 2).
- Produces (in `app.js`):
  - `state.examId: string|null`
  - `getActiveExam(): Exam|undefined`
  - `getModules(): Module[]` (returns `[]` if no active exam)
  - `selectExam(examId: string): void` — stops timers, saves the current exam, sets `state.examId`, loads that exam's module states via `ExamStore.loadExamModules` merged onto `createDefaultModuleState`, saves meta, re-renders the lobby.
  - `computeExamTotals(exam): { totalQuestions: number, pretestCount: number }`

- [ ] **Step 1: Replace global module access**

Delete `STORAGE_KEY` and the temporary `SAT_MODULES` line from Task 1. Replace every `SAT_MODULES` reference with `getModules()`. `state.modules` holds only the active exam's module states.

- [ ] **Step 2: Rewrite `initState` / `saveState` on top of `ExamStore`**

`initState`: `migrateLegacy(localStorage)`, `loadMeta`, then `state.examId = resolveExamId(SAT_EXAMS, meta.lastExamId)`, then load that exam's modules. `saveState`: `saveExamModules` for the active exam plus `saveMeta`.

- [ ] **Step 3: Render the exam picker in `renderLobby`**

For each exam card show `title`, `subtitle`, `answered / totalQuestions` (read from that exam's storage), and `Last score: <total>` when all four of its modules are `completed`. Use `computeFullScoreSummary` generalized to take `(exam, moduleStates)`. Clicking a card calls `selectExam`. If `SAT_EXAMS` is empty, show "No exams loaded" in the picker and disable `#startFullTestBtn`.

- [ ] **Step 4: Remove hardcoded counts**

- `app.js:169` badge: `${answered} / ${totalQuestions} answered` for the active exam.
- `app.js:1150` and `1153`: `All (${totalQuestions})` and `Pretest Items (${pretestCount})` from `computeExamTotals`.

- [ ] **Step 5: Scope titles and reset to the active exam**

- Score report heading and lobby header pill prefix: `${exam.title} • `.
- Reset handler (`app.js:1338`) confirm text: `Reset all saved answers for ${exam.title}?`. It resets only that exam's modules.

- [ ] **Step 6: Verify syntax and existing behavior**

Run: `node -e "new Function(require('fs').readFileSync('app.js','utf8'))"` → no output (OK)
Run: `node --test tests/` → all PASS

Then serve with `npx --yes http-server -p 4173 -c-1` (or the existing Node static server) and check in a browser:
- The lobby shows one exam card, "Practice Test 1".
- Old progress appears (migration).
- Answering a question, reloading, and seeing it persist works.
- The review filter shows `All (98)`.

- [ ] **Step 7: Commit**

```bash
git add app.js index.html styles.css
git commit -m "feat: multi-exam lobby picker with per-exam progress"
```

---

### Task 4: Practice Test 2 — Reading & Writing (54 questions)

**Files:**
- Create: `data/exam-2-rw.js`, `data/exam-2.js`

**Interfaces:**
- Produces: `EXAM_PARTS['exam-2:rw'] = [rwM1, rwM2]` (module ids `rw-m1`, `rw-m2`; `tier` strings `'Band 7 Max • Module 1'` / `'Band 7 Max • Module 2'`; durations `32 * 60`; titles, `shortTitle` and `directions` copied from exam 1's R&W modules).
- `data/exam-2.js` registers `{ id: 'exam-2', title: 'Practice Test 2', subtitle: 'Band 7 Max-Difficulty Form', draft: true, modules: [...(EXAM_PARTS['exam-2:rw']||[]), ...(EXAM_PARTS['exam-2:math']||[])] }`.
- `index.html` does **not** load exam 2 yet (drafts never reach the app).

- [ ] **Step 1: Author R&W Module 1 and Module 2**

Follow the spec's "Question authoring standard → Reading & Writing" exactly. Per module:
- Craft & Structure Q1–7: 4 Words in Context, 2 Text Structure & Purpose (≥ 1 poem across the exam), 1 Cross-Text Connections
- Information & Ideas Q8–14, in this exact order: Q8 Central Ideas, Q9–Q10 Command of Evidence: Textual, Q11–Q12 Command of Evidence: Quantitative (with `table`), Q13–Q14 Inferences.
- Standard English Conventions Q15–21: 4 Boundaries, 3 Form, Structure, and Sense
- Expression of Ideas Q22–27: 3 Transitions, 3 Rhetorical Synthesis

Every question: `difficulty: 'Hard'`, an `explanation` naming why each distractor fails, and at least one hardening move named in the explanation. Plan MC keys to satisfy the balance rule before writing.

- [ ] **Step 2: Run the validator in draft mode**

Run: `node tools/validate-exams.js --allow-draft`
Expected: `OK: 2 exams, 152 questions`

- [ ] **Step 3: Run the full test suite**

Run: `node --test tests/`
Expected: the "real data on disk passes" test FAILS only because exam 2 is a draft. The test must call `validateExams(..., { allowDraft: true })` while any draft exists. Change that test to pass `{ allowDraft: true }`, then confirm all PASS.

- [ ] **Step 4: Commit**

```bash
git add data/exam-2-rw.js data/exam-2.js tests/validate-exams.test.js
git commit -m "content: add Practice Test 2 Reading & Writing modules (draft)"
```

---

### Task 5: Practice Test 2 — Math (44 questions) and publish exam 2

**Files:**
- Create: `data/exam-2-math.js`
- Modify: `data/exam-2.js` (remove `draft: true`), `index.html` (add the three exam-2 script tags after `data/exam-1.js`, in order `exam-2-math.js`, `exam-2-rw.js`, `exam-2.js`)

**Interfaces:**
- Produces: `EXAM_PARTS['exam-2:math'] = [mathM1, mathM2]` (ids `math-m1`, `math-m2`; durations `35 * 60`; titles, `shortTitle`, `directions` copied from exam 1's math modules).

- [ ] **Step 1: Author Math Module 1 (22) and Module 2 (22)**

Follow the spec's "Question authoring standard → Math".
- SPR positions: M1 Q5, Q9, Q15, Q20, Q22; M2 Q6, Q9, Q13, Q15, Q16, Q21.
- Pretest: M1 Q19, Q21; M2 Q9, Q18.
- At least 6 questions carry `figure` (SVG, same style as exam 1's `figure.svg`, `viewBox` sized to fit ≤ 300px wide).
- Every question has `verify: () => <boolean expression that recomputes the answer from the givens and compares to key>`. For MC, the expression must also show that every other choice is wrong when the question has a unique numeric answer (e.g. `[a,b,c,d].filter(isSolution).length === 1`).

- [ ] **Step 2: Run the validator in strict mode**

Run: `node tools/validate-exams.js`
Expected: `OK: 2 exams, 196 questions`

- [ ] **Step 3: Revert the draft allowance in the disk test**

Change the "real data on disk passes" test back to strict `validateExams(...)` with no options.
Run: `node --test tests/` → all PASS

- [ ] **Step 4: Browser check**

The lobby shows Practice Tests 1 and 2. Confirm each of these:
- Answering in Test 2 leaves Test 1's count unchanged.
- At least two Test 2 SVG figures render.
- Desmos opens on a Test 2 math question.

- [ ] **Step 5: Commit**

```bash
git add data/exam-2-math.js data/exam-2.js index.html tests/validate-exams.test.js
git commit -m "content: add Practice Test 2 Math and publish exam 2"
```

---

### Task 6: Practice Test 3 — Reading & Writing (54 questions)

Same as Task 4 with `exam-3` everywhere (`data/exam-3-rw.js`, `data/exam-3.js` with `draft: true`, `title: 'Practice Test 3'`, `subtitle: 'Band 7 Max-Difficulty Form B'`).

Additional requirements:
- No topic (subject of a passage) may repeat a topic used in exams 1 or 2.
- The validator's duplicate-stem check must pass.

Validator expectation: `node tools/validate-exams.js --allow-draft` → `OK: 3 exams, 250 questions`.

Commit: `content: add Practice Test 3 Reading & Writing modules (draft)`.

---

### Task 7: Practice Test 3 — Math (44 questions) and publish exam 3

Same as Task 5 with `exam-3`. Additional requirements:
- Every question's underlying archetype differs from its exam-2 counterpart at the same position.
- Validator expectation: `node tools/validate-exams.js` → `OK: 3 exams, 294 questions`.
- The browser check covers Practice Tests 1, 2, and 3, including that scoring Test 3 produces a report titled Practice Test 3 containing only its 98 questions.

Commit: `content: add Practice Test 3 Math and publish exam 3`.

---

### Task 8: Docs and final verification

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Update README**

Document:
- Practice Tests 1–3
- How to add an exam: create `data/exam-N-rw.js`, `data/exam-N-math.js`, `data/exam-N.js`, then add script tags
- `node tools/validate-exams.js`
- `node --test tests/`

- [ ] **Step 2: Full verification**

Run: `node --test tests/` → all PASS
Run: `node tools/validate-exams.js` → `OK: 3 exams, 294 questions`

- [ ] **Step 3: Commit**

```bash
git add README.md
git commit -m "docs: document multi-exam structure and validator"
```
