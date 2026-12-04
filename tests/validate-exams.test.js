// tests/validate-exams.test.js
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { validateExams, loadExamsFromDisk } = require('../tools/validate-exams');
const { makeValidExam } = require('../tools/fixtures');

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
  assert.deepStrictEqual(validateExams(loadExamsFromDisk(path.join(__dirname, '..'))), []);
});

test('wrong module order fails', () => {
  const e = makeValidExam('exam-2');
  [e.modules[0], e.modules[1]] = [e.modules[1], e.modules[0]];
  assert.ok(validateExams([e]).some(m => m.includes('rw-m1') && m.includes('order')));
});

test('question numbering out of order fails', () => {
  const e = makeValidExam('exam-2');
  e.modules[0].questions[0].number = 2;
  assert.ok(validateExams([e]).some(m => m.includes('rw-m1') && m.includes('number')));
});

test('empty stem or explanation fails', () => {
  const e = makeValidExam('exam-2');
  e.modules[0].questions[0].stem = '   ';
  e.modules[0].questions[1].explanation = '';
  const failures = validateExams([e]);
  assert.ok(failures.some(m => m.includes('Q1:') && m.includes('stem')));
  assert.ok(failures.some(m => m.includes('Q2:') && m.includes('explanation')));
});

test('SPR allows 6 chars with leading minus and rejects 7 chars or division by zero', () => {
  const e = makeValidExam('exam-2');
  const spr1 = e.modules[2].questions.find(q => q.type === 'spr');
  spr1.key = '-12.34';
  spr1.acceptedAnswers = ['-12.34'];
  spr1.verify = () => true;
  assert.deepStrictEqual(validateExams([e]), []);

  spr1.key = '-12.345';
  spr1.acceptedAnswers = ['-12.345'];
  assert.ok(validateExams([e]).some(m => m.includes('SPR')));

  spr1.key = '1/0';
  spr1.acceptedAnswers = ['1/0'];
  assert.ok(validateExams([e]).some(m => m.includes('SPR')));
});

test('SPR equivalent fraction and decimal within 1e-9 pass', () => {
  const e = makeValidExam('exam-2');
  const spr = e.modules[2].questions.find(q => q.type === 'spr');
  spr.key = '45/2';
  spr.acceptedAnswers = ['45/2', '22.5'];
  assert.deepStrictEqual(validateExams([e]), []);
});

test('duplicate fingerprint catches identical texts/notes/poem/table across exams', () => {
  const a = makeValidExam('exam-2');
  const b = makeValidExam('exam-3');
  const sharedTexts = [{ label: 'Text 1', body: '<p>Shared <b>unique</b> body.</p>' }];
  const qA = a.modules[0].questions[1];
  const qB = b.modules[0].questions[1];
  qA.stem = 'Which choice best compares the two texts?';
  qA.passage = '';
  qA.texts = sharedTexts;
  qB.stem = 'Which choice best compares the two texts?';
  qB.passage = '';
  qB.texts = [{ label: 'Text 1', body: 'Shared   unique body.' }];
  assert.ok(validateExams([a, b]).some(m => m.toLowerCase().includes('duplicate')));
});

test('strict: MC key balance outside 18-32% fails', () => {
  const e = makeValidExam('exam-2');
  // Skew module 0 and 1 keys heavily toward A/B while avoiding >3 consecutive
  let idx = 0;
  for (const mod of e.modules) {
    for (const q of mod.questions) {
      if (q.type === 'mc') {
        q.key = idx % 2 === 0 ? 'A' : 'B';
        idx++;
      }
    }
  }
  const failures = validateExams([e]);
  assert.ok(failures.some(m => m.includes('18%') || m.includes('32%')));
});

test('strict: wrong R&W domain order fails', () => {
  const e = makeValidExam('exam-2');
  e.modules[0].questions[0].domain = 'Information and Ideas';
  assert.ok(validateExams([e]).some(m => m.includes('rw-m1 Q1:') && m.includes('Craft and Structure')));
});

test('strict: math SPR count, figure count, and domain mix are enforced', () => {
  const e = makeValidExam('exam-2');
  // Remove all figures
  for (const mod of e.modules.slice(2)) {
    for (const q of mod.questions) delete q.figure;
  }
  assert.ok(validateExams([e]).some(m => m.includes('figure')));

  // Skew math domain out of 15-16 (math-m2 questions 0..3 are Advanced Math / PSDA / Geo)
  const e2 = makeValidExam('exam-2');
  for (let i = 0; i < 4; i++) {
    e2.modules[3].questions[i].domain = 'Algebra';
  }
  assert.ok(validateExams([e2]).some(m => m.includes('Algebra')));

  // Wrong SPR count (6 in math-m1, 12 total)
  const e3 = makeValidExam('exam-2');
  const firstMc = e3.modules[2].questions.find(q => q.type === 'mc');
  firstMc.type = 'spr';
  firstMc.key = '7';
  firstMc.acceptedAnswers = ['7'];
  assert.ok(validateExams([e3]).some(m => m.includes('SPR')));
});

test('strict: missing verify() fails on math questions', () => {
  const e = makeValidExam('exam-2');
  delete e.modules[3].questions[0].verify;
  assert.ok(validateExams([e]).some(m => m.includes('math-m2 Q1:') && m.includes('verify')));
});

test('draft mode with allowDraft still validates per-module rules and catches strict errors', () => {
  const e = makeValidExam('exam-2');
  e.draft = true;
  e.modules = [e.modules[0], e.modules[2]];
  e.modules[0].questions[0].difficulty = 'Medium';
  e.modules[1].questions[0].verify = () => false;
  const failures = validateExams([e], { allowDraft: true });
  assert.ok(failures.some(m => m.includes('rw-m1 Q1:') && m.includes('Hard')));
  assert.ok(failures.some(m => m.includes('math-m1 Q1:') && m.includes('verify')));
});

test('loadExamsFromDisk loads part files before top-level exam files and enforces duplicate ids', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'sat-loader-'));
  try {
    const dataDir = path.join(tmpRoot, 'data');
    fs.mkdirSync(dataDir);
    fs.copyFileSync(path.join(__dirname, '..', 'data', 'registry.js'), path.join(dataDir, 'registry.js'));
    const exam2 = makeValidExam('exam-2');
    // Write exam-2-zz.js alphabetically AFTER exam-2.js if naive, though regex separation guarantees parts first
    fs.writeFileSync(
      path.join(dataDir, 'exam-2-rw.js'),
      `window.EXAM_PARTS['exam-2:rw'] = ${JSON.stringify(exam2.modules.slice(0, 2))};\n`,
      'utf8'
    );
    fs.writeFileSync(
      path.join(dataDir, 'exam-2-math.js'),
      `window.EXAM_PARTS['exam-2:math'] = ${JSON.stringify(exam2.modules.slice(2))};\n`,
      'utf8'
    );
    fs.writeFileSync(
      path.join(dataDir, 'exam-2.js'),
      `registerExam({ id: 'exam-2', title: 'Test 2', subtitle: 'Sub', modules: [...EXAM_PARTS['exam-2:rw'], ...EXAM_PARTS['exam-2:math']] });\n`,
      'utf8'
    );
    const loaded = loadExamsFromDisk(tmpRoot);
    assert.strictEqual(loaded.length, 1);
    assert.strictEqual(loaded[0].id, 'exam-2');
    assert.strictEqual(loaded[0].modules.length, 4);

    // Duplicate exam id throws Error('Duplicate exam id: exam-2')
    fs.writeFileSync(
      path.join(dataDir, 'exam-3.js'),
      `registerExam({ id: 'exam-2', title: 'Dup', subtitle: 'Sub', modules: [] });\n`,
      'utf8'
    );
    assert.throws(() => loadExamsFromDisk(tmpRoot), /Duplicate exam id: exam-2/);
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test('CLI prints OK summary and exits 0 on valid disk data', () => {
  const out = execFileSync(process.execPath, [path.join(__dirname, '..', 'tools', 'validate-exams.js')], {
    encoding: 'utf8'
  });
  assert.match(out.trim(), /^OK: \d+ exams, \d+ questions$/);
});

test('module metadata (section, totalQuestions, durationSeconds, title) and reserved meta id are enforced', () => {
  const e = makeValidExam('meta');
  assert.ok(validateExams([e]).some(m => m.includes("reserved")));

  const badMod = makeValidExam('exam-2');
  badMod.modules[2].section = 'math';
  badMod.modules[2].totalQuestions = 99;
  badMod.modules[2].durationSeconds = 0;
  badMod.modules[2].title = '   ';
  const failures = validateExams([badMod]);
  assert.ok(failures.some(m => m.includes("expected section 'Math'")));
  assert.ok(failures.some(m => m.includes('expected totalQuestions 22')));
  assert.ok(failures.some(m => m.includes('durationSeconds')));
  assert.ok(failures.some(m => m.includes('title must be a non-empty')));
});

test('duplicate module id does not double-count stats and R&W spr does not inflate SPR count', () => {
  const dup = makeValidExam('exam-2');
  dup.modules.push(dup.modules[2]);
  const dupFailures = validateExams([dup]);
  assert.ok(dupFailures.some(m => m.includes('duplicate module id')));
  assert.ok(!dupFailures.some(m => m.includes('expected 11 SPR questions total')));

  const rwSpr = makeValidExam('exam-2');
  rwSpr.modules[0].questions[0].type = 'spr';
  const rwFailures = validateExams([rwSpr]);
  assert.ok(rwFailures.some(m => m.includes("R&W questions must have type 'mc'")));
  assert.ok(!rwFailures.some(m => m.includes('expected 11 SPR questions total')));
});
