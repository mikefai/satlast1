// Exam data validator and Node CLI (zero external dependencies).
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const MODULE_SPECS = [
  { id: 'rw-m1', section: 'rw', sectionLabel: 'Reading and Writing', count: 27, sprCount: 0, pretest: new Set() },
  { id: 'rw-m2', section: 'rw', sectionLabel: 'Reading and Writing', count: 27, sprCount: 0, pretest: new Set([3, 12]) },
  { id: 'math-m1', section: 'math', sectionLabel: 'Math', count: 22, sprCount: 5, pretest: new Set([19, 21]) },
  { id: 'math-m2', section: 'math', sectionLabel: 'Math', count: 22, sprCount: 6, pretest: new Set([9, 18]) }
];
const MODULE_SPEC_BY_ID = new Map(MODULE_SPECS.map(s => [s.id, s]));
const EXPECTED_MODULE_ORDER = MODULE_SPECS.map(s => s.id);

const MC_LETTERS = ['A', 'B', 'C', 'D'];
const SPR_REGEX = /^-?(\d+(\.\d+)?|\.\d+|\d+\/\d+)$/;

const RW_DOMAIN_RANGES = [
  [1, 7, 'Craft and Structure'],
  [8, 14, 'Information and Ideas'],
  [15, 21, 'Standard English Conventions'],
  [22, 27, 'Expression of Ideas']
];

const MATH_DOMAIN_RANGES = {
  'Algebra': [15, 16],
  'Advanced Math': [15, 16],
  'Problem-Solving and Data Analysis': [6, 7],
  'Geometry and Trigonometry': [6, 7]
};

function expectedRwDomain(num) {
  for (const [start, end, domain] of RW_DOMAIN_RANGES) {
    if (num >= start && num <= end) return domain;
  }
  return null;
}

function isValidSprFormat(str) {
  if (typeof str !== 'string' || !SPR_REGEX.test(str)) return false;
  const maxLen = str.startsWith('-') ? 6 : 5;
  return str.length <= maxLen;
}

function parseSprNumber(str) {
  if (typeof str !== 'string' || !SPR_REGEX.test(str)) return NaN;
  if (str.includes('/')) {
    const [numStr, denStr] = str.split('/');
    const n = Number(numStr);
    const d = Number(denStr);
    if (!Number.isFinite(n) || !Number.isFinite(d) || d === 0) return NaN;
    return n / d;
  }
  const val = Number(str);
  return Number.isFinite(val) ? val : NaN;
}

function normalizeText(str) {
  return String(str || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function getContentFingerprint(q) {
  const parts = [];
  if (q.stem) parts.push(q.stem);
  if (q.passage) parts.push(q.passage);
  if (Array.isArray(q.texts)) {
    for (const t of q.texts) {
      if (t && t.body) parts.push(t.body);
    }
  }
  if (Array.isArray(q.notes)) {
    for (const n of q.notes) {
      if (n) parts.push(n);
    }
  }
  if (Array.isArray(q.poem)) {
    for (const line of q.poem) {
      if (line) parts.push(line);
    }
  }
  if (q.table && typeof q.table === 'object') {
    if (q.table.title) parts.push(q.table.title);
    if (Array.isArray(q.table.headers)) parts.push(...q.table.headers);
    if (Array.isArray(q.table.rows)) {
      for (const row of q.table.rows) {
        if (Array.isArray(row)) parts.push(...row);
      }
    }
  }
  return normalizeText(parts.join(' '));
}

function validateMcQuestion(q, prefix, failures) {
  if (!Array.isArray(q.choices) || q.choices.length !== 4) {
    failures.push(`${prefix}: MC question must have exactly 4 choices`);
  } else {
    for (let idx = 0; idx < 4; idx++) {
      const ch = q.choices[idx];
      const expectedLabel = MC_LETTERS[idx];
      if (!ch || ch.label !== expectedLabel || typeof ch.html !== 'string' || !ch.html.trim()) {
        failures.push(`${prefix}: choice ${idx + 1} must have label '${expectedLabel}' and non-empty html`);
      }
    }
  }
  if (!MC_LETTERS.includes(q.key)) {
    failures.push(`${prefix}: MC key must be one of A, B, C, D (got '${q.key}')`);
  }
}

function validateSprQuestion(q, prefix, failures) {
  if (!isValidSprFormat(q.key)) {
    failures.push(`${prefix}: SPR key '${q.key}' fails format or length rule (max 5 chars positive, 6 with leading '-')`);
  }
  const keyVal = parseSprNumber(q.key);
  if (!Number.isFinite(keyVal)) {
    failures.push(`${prefix}: SPR key '${q.key}' does not parse to a finite number`);
  }

  if (q.acceptedAnswers !== undefined) {
    if (!Array.isArray(q.acceptedAnswers)) {
      failures.push(`${prefix}: SPR acceptedAnswers must be an array`);
      return;
    }
    for (const ans of q.acceptedAnswers) {
      if (!isValidSprFormat(ans)) {
        failures.push(`${prefix}: SPR acceptedAnswers entry '${ans}' fails format or length rule`);
        continue;
      }
      const ansVal = parseSprNumber(ans);
      if (!Number.isFinite(ansVal)) {
        failures.push(`${prefix}: SPR acceptedAnswers entry '${ans}' does not parse to a finite number`);
        continue;
      }
      if (Number.isFinite(keyVal) && Math.abs(ansVal - keyVal) > 1e-9) {
        failures.push(`${prefix}: SPR acceptedAnswers entry '${ans}' does not match key '${q.key}' within 1e-9`);
      }
    }
  }
}

function validateModule(examId, mod, modSpec, isStrict, seenFingerprints, stats, failures) {
  if (mod.section !== modSpec.sectionLabel) {
    failures.push(`${examId} ${mod.id}: expected section '${modSpec.sectionLabel}', got '${mod.section}'`);
  }
  if (mod.totalQuestions !== modSpec.count) {
    failures.push(`${examId} ${mod.id}: expected totalQuestions ${modSpec.count}, got ${mod.totalQuestions}`);
  }
  if (typeof mod.durationSeconds !== 'number' || !Number.isFinite(mod.durationSeconds) || mod.durationSeconds <= 0) {
    failures.push(`${examId} ${mod.id}: durationSeconds must be a positive number`);
  }
  if (typeof mod.title !== 'string' || !mod.title.trim()) {
    failures.push(`${examId} ${mod.id}: title must be a non-empty string`);
  }
  if (typeof mod.shortTitle !== 'string' || !mod.shortTitle.trim()) {
    failures.push(`${examId} ${mod.id}: shortTitle must be a non-empty string`);
  }
  if (!Array.isArray(mod.questions)) {
    failures.push(`${examId} ${mod.id}: questions must be an array (expected ${modSpec.count})`);
    return;
  }
  if (mod.questions.length !== modSpec.count) {
    failures.push(`${examId} ${mod.id}: expected ${modSpec.count} questions, got ${mod.questions.length}`);
  }

  let runKey = null;
  let runLen = 0;

  for (let i = 0; i < mod.questions.length; i++) {
    const expectedNum = i + 1;
    const q = mod.questions[i];
    const qNumLabel = q && q.number != null ? q.number : expectedNum;
    const prefix = `${examId} ${mod.id} Q${qNumLabel}`;

    if (!q || typeof q !== 'object') {
      failures.push(`${prefix}: question must be an object`);
      continue;
    }

    if (q.number !== expectedNum) {
      failures.push(`${prefix}: expected question number ${expectedNum}, got ${q.number}`);
    }

    const shouldBePretest = modSpec.pretest.has(expectedNum);
    if (Boolean(q.pretest) !== shouldBePretest) {
      failures.push(`${prefix}: pretest must be ${shouldBePretest}`);
    }

    if (typeof q.stem !== 'string' || !q.stem.trim()) {
      failures.push(`${prefix}: stem must be non-empty`);
    }
    if (typeof q.explanation !== 'string' || !q.explanation.trim()) {
      failures.push(`${prefix}: explanation must be non-empty`);
    }

    if (modSpec.section === 'rw' && q.type !== 'mc') {
      failures.push(`${prefix}: R&W questions must have type 'mc' (got '${q.type}')`);
    } else if (q.type !== 'mc' && q.type !== 'spr') {
      failures.push(`${prefix}: invalid question type '${q.type}'`);
    }

    if (q.type === 'mc') {
      validateMcQuestion(q, prefix, failures);
      if (MC_LETTERS.includes(q.key)) {
        stats.mcCounts[q.key]++;
        stats.mcTotal++;
        if (isStrict) {
          if (q.key === runKey) {
            runLen++;
            if (runLen === 4) {
              failures.push(`${prefix}: more than 3 consecutive identical MC keys ('${q.key}')`);
            }
          } else {
            runKey = q.key;
            runLen = 1;
          }
        }
      } else {
        runKey = null;
        runLen = 0;
      }
    } else if (q.type === 'spr' && modSpec.section === 'math') {
      runKey = null;
      runLen = 0;
      validateSprQuestion(q, prefix, failures);
      stats.sprByModule[mod.id] = (stats.sprByModule[mod.id] || 0) + 1;
      stats.sprTotal++;
    } else {
      runKey = null;
      runLen = 0;
    }

    const fp = getContentFingerprint(q);
    if (fp) {
      if (seenFingerprints.has(fp)) {
        failures.push(`${prefix}: Duplicate question content (matches ${seenFingerprints.get(fp)})`);
      } else {
        seenFingerprints.set(fp, `${examId} ${mod.id} Q${qNumLabel}`);
      }
    }

    if (isStrict) {
      if (q.difficulty !== 'Hard') {
        failures.push(`${prefix}: expected difficulty 'Hard', got '${q.difficulty}'`);
      }

      if (modSpec.section === 'rw') {
        const expDomain = expectedRwDomain(expectedNum);
        if (expDomain && q.domain !== expDomain) {
          failures.push(`${prefix}: expected domain '${expDomain}', got '${q.domain}'`);
        }
      } else if (modSpec.section === 'math') {
        if (!Object.prototype.hasOwnProperty.call(MATH_DOMAIN_RANGES, q.domain)) {
          failures.push(`${prefix}: invalid math domain '${q.domain}'`);
        } else {
          stats.mathDomains[q.domain]++;
        }

        if (typeof q.verify !== 'function') {
          failures.push(`${prefix}: math question missing verify() function`);
        } else {
          let verified = false;
          try {
            verified = q.verify() === true;
          } catch (err) {
            failures.push(`${prefix}: verify() threw error: ${err.message}`);
            verified = null;
          }
          if (verified === false) {
            failures.push(`${prefix}: verify() returned non-true result`);
          }
        }

        if (q.figure && typeof q.figure.svg === 'string' && q.figure.svg.trim()) {
          stats.mathFigures++;
        }
      }
    }
  }
}

function validateExamAggregates(examId, exam, isStrict, stats, failures) {
  const gotIds = exam.modules.map(m => (m ? m.id : '(null)'));
  const orderOk =
    gotIds.length === EXPECTED_MODULE_ORDER.length &&
    gotIds.every((id, idx) => id === EXPECTED_MODULE_ORDER[idx]);
  if (!orderOk) {
    failures.push(
      `${examId}: expected 4 modules in order ${EXPECTED_MODULE_ORDER.join(', ')}, got [${gotIds.join(', ')}]`
    );
  }

  if (!isStrict) return;

  if (stats.mcTotal > 0) {
    for (const letter of MC_LETTERS) {
      const count = stats.mcCounts[letter];
      const pct = count / stats.mcTotal;
      if (pct < 0.18 || pct > 0.32) {
        failures.push(
          `${examId}: MC key '${letter}' is ${(pct * 100).toFixed(1)}% (${count}/${stats.mcTotal}), must be 18%–32%`
        );
      }
    }
  }

  const expectedTotalSpr = MODULE_SPECS.reduce((sum, spec) => sum + spec.sprCount, 0);
  if (stats.sprTotal !== expectedTotalSpr) {
    failures.push(`${examId}: expected ${expectedTotalSpr} SPR questions total, got ${stats.sprTotal}`);
  }
  for (const spec of MODULE_SPECS) {
    if (spec.sprCount > 0 && (stats.sprByModule[spec.id] || 0) !== spec.sprCount) {
      failures.push(`${examId} ${spec.id}: expected ${spec.sprCount} SPR questions, got ${stats.sprByModule[spec.id] || 0}`);
    }
  }

  if (stats.mathFigures < 6) {
    failures.push(`${examId}: expected at least 6 math items with figure, got ${stats.mathFigures}`);
  }

  for (const [domain, [minCount, maxCount]] of Object.entries(MATH_DOMAIN_RANGES)) {
    const count = stats.mathDomains[domain];
    if (count < minCount || count > maxCount) {
      failures.push(
        `${examId}: math domain '${domain}' count is ${count}, expected ${minCount}–${maxCount}`
      );
    }
  }
}

function validateExams(exams, opts = {}) {
  const failures = [];
  if (!Array.isArray(exams)) {
    failures.push('exams must be an array');
    return failures;
  }

  const allowDraft = Boolean(opts && opts.allowDraft);
  const seenExamIds = new Set();
  const seenFingerprints = new Map();

  for (const exam of exams) {
    if (!exam || typeof exam !== 'object') {
      failures.push('exam entry must be an object');
      continue;
    }

    const examId = typeof exam.id === 'string' && exam.id.trim() ? exam.id.trim() : '(unknown)';
    if (examId === '(unknown)') {
      failures.push('(unknown): exam must have a non-empty string id');
    } else if (examId === 'meta') {
      failures.push("meta: exam id 'meta' is reserved for shared storage metadata");
    } else if (seenExamIds.has(examId)) {
      failures.push(`${examId}: duplicate exam id`);
    } else {
      seenExamIds.add(examId);
    }

    const isDraft = Boolean(exam.draft);
    if (isDraft && !allowDraft) {
      failures.push(`${examId}: exam is marked as draft (pass --allow-draft to validate drafts)`);
    }

    if (!Array.isArray(exam.modules)) {
      failures.push(`${examId}: modules must be an array`);
      continue;
    }

    const isStrict = examId !== 'exam-1';
    const skipExamAggregates = isDraft && allowDraft;
    const stats = {
      mcCounts: { A: 0, B: 0, C: 0, D: 0 },
      mcTotal: 0,
      sprByModule: {},
      sprTotal: 0,
      mathFigures: 0,
      mathDomains: {
        'Algebra': 0,
        'Advanced Math': 0,
        'Problem-Solving and Data Analysis': 0,
        'Geometry and Trigonometry': 0
      }
    };

    const seenModIds = new Set();
    for (const mod of exam.modules) {
      if (!mod || typeof mod !== 'object' || typeof mod.id !== 'string') {
        failures.push(`${examId} (unknown): module must be an object with a string id`);
        continue;
      }
      if (seenModIds.has(mod.id)) {
        failures.push(`${examId} ${mod.id}: duplicate module id`);
        continue;
      }
      seenModIds.add(mod.id);
      const modSpec = MODULE_SPEC_BY_ID.get(mod.id);
      if (!modSpec) {
        failures.push(`${examId} ${mod.id}: invalid module id`);
        continue;
      }
      validateModule(examId, mod, modSpec, isStrict, seenFingerprints, stats, failures);
    }

    if (!skipExamAggregates) {
      validateExamAggregates(examId, exam, isStrict, stats, failures);
    }
  }

  return failures;
}

function compareExamFilenames(a, b) {
  const numA = Number((a.match(/^exam-(\d+)/) || [])[1] || 0);
  const numB = Number((b.match(/^exam-(\d+)/) || [])[1] || 0);
  if (numA !== numB) return numA - numB;
  return a < b ? -1 : a > b ? 1 : 0;
}

function loadExamsFromDisk(rootDir) {
  const dataDir = path.join(rootDir, 'data');
  const registryPath = path.join(dataDir, 'registry.js');
  const files = fs.readdirSync(dataDir);
  const partFiles = files.filter(f => /^exam-\d+-.+\.js$/.test(f)).sort(compareExamFilenames);
  const examFiles = files.filter(f => /^exam-\d+\.js$/.test(f)).sort(compareExamFilenames);

  const sandbox = { console };
  sandbox.window = sandbox;
  const context = vm.createContext(sandbox);

  const loadOrder = [
    registryPath,
    ...partFiles.map(f => path.join(dataDir, f)),
    ...examFiles.map(f => path.join(dataDir, f))
  ];
  for (const filePath of loadOrder) {
    const code = fs.readFileSync(filePath, 'utf8');
    vm.runInContext(code, context, { filename: filePath });
  }

  return Array.isArray(context.window.SAT_EXAMS) ? context.window.SAT_EXAMS : [];
}

function runCli() {
  const args = process.argv.slice(2);
  const unknownArgs = args.filter(a => a !== '--allow-draft');
  if (unknownArgs.length > 0) {
    console.error(`Unknown argument(s): ${unknownArgs.join(' ')}`);
    console.error('Usage: node tools/validate-exams.js [--allow-draft]');
    process.exit(1);
  }
  const allowDraft = args.includes('--allow-draft');
  const rootDir = path.resolve(__dirname, '..');

  let exams;
  try {
    exams = loadExamsFromDisk(rootDir);
  } catch (err) {
    console.error(`Failed to load exams: ${err.message}`);
    process.exit(1);
  }

  const failures = validateExams(exams, { allowDraft });
  if (failures.length > 0) {
    for (const msg of failures) {
      console.error(msg);
    }
    process.exit(1);
  }

  const totalQuestions = exams.reduce(
    (sum, exam) =>
      sum +
      (Array.isArray(exam.modules)
        ? exam.modules.reduce((mSum, m) => mSum + (Array.isArray(m.questions) ? m.questions.length : 0), 0)
        : 0),
    0
  );
  console.log(`OK: ${exams.length} exams, ${totalQuestions} questions`);
  process.exit(0);
}

if (require.main === module) {
  runCli();
}

module.exports = {
  validateExams,
  loadExamsFromDisk,
  getContentFingerprint,
  parseSprNumber,
  isValidSprFormat
};
