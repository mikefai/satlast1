// Synthetic exam fixture factory for validator tests.

const RW_DOMAIN_BY_RANGE = [
  [1, 7, 'Craft and Structure'],
  [8, 14, 'Information and Ideas'],
  [15, 21, 'Standard English Conventions'],
  [22, 27, 'Expression of Ideas']
];

const RW_SKILL_BY_DOMAIN = {
  'Craft and Structure': 'Words in Context',
  'Information and Ideas': 'Central Ideas and Details',
  'Standard English Conventions': 'Boundaries',
  'Expression of Ideas': 'Transitions'
};

const MATH_DOMAIN_PLAN = [
  ...Array(15).fill('Algebra'),
  ...Array(15).fill('Advanced Math'),
  ...Array(7).fill('Problem-Solving and Data Analysis'),
  ...Array(7).fill('Geometry and Trigonometry')
];

const MC_KEYS = ['A', 'B', 'C', 'D'];
const SPR_KEYS = ['12', '3/2', '-5', '2.5', '18', '7/4', '-14', '0.75', '42', '9', '-2/3'];

const SAMPLE_SVG =
  '<svg viewBox="0 0 120 80" width="120" aria-label="Synthetic diagram">' +
  '<line x1="10" y1="70" x2="110" y2="10" stroke="#0c2340" stroke-width="2" />' +
  '</svg>';

function rwDomainForNumber(num) {
  for (const [start, end, domain] of RW_DOMAIN_BY_RANGE) {
    if (num >= start && num <= end) return domain;
  }
  throw new Error(`Invalid R&W question number: ${num}`);
}

function makeMcChoices(examId, modId, num) {
  return MC_KEYS.map(label => ({
    label,
    html: `Choice ${label} for ${examId} ${modId} Q${num}`
  }));
}

function makeRwModule(examId, moduleNumber, pretestNums, keyOffset) {
  const modId = `rw-m${moduleNumber}`;
  const pretestSet = new Set(pretestNums);
  const questions = [];

  for (let num = 1; num <= 27; num++) {
    const domain = rwDomainForNumber(num);
    questions.push({
      number: num,
      domain,
      skill: RW_SKILL_BY_DOMAIN[domain],
      difficulty: 'Hard',
      type: 'mc',
      pretest: pretestSet.has(num),
      passage: `Synthetic passage for ${examId} ${modId} question ${num}.`,
      stem: `Synthetic R&W stem for ${examId} ${modId} question ${num}?`,
      choices: makeMcChoices(examId, modId, num),
      key: MC_KEYS[(num - 1 + keyOffset) % 4],
      explanation: `Synthetic explanation for ${examId} ${modId} Q${num}.`
    });
  }

  return {
    id: modId,
    section: 'Reading and Writing',
    sectionNumber: 1,
    moduleNumber,
    tier: `Band 7 Hard • Module ${moduleNumber}`,
    title: `Section 1, Module ${moduleNumber}: Reading and Writing`,
    shortTitle: `R&W Module ${moduleNumber}`,
    durationSeconds: 32 * 60,
    totalQuestions: 27,
    scoredQuestions: 27 - pretestNums.length,
    pretestQuestions: [...pretestNums],
    directions: 'Synthetic R&W module directions.',
    questions
  };
}

function makeMathModule(examId, moduleNumber, pretestNums, sprNums, domainOffset, sprOffset, mcOffset) {
  const modId = `math-m${moduleNumber}`;
  const pretestSet = new Set(pretestNums);
  const sprSet = new Set(sprNums);
  const questions = [];
  let sprIdx = 0;
  let mcIdx = 0;

  for (let num = 1; num <= 22; num++) {
    const isSpr = sprSet.has(num);
    const domain = MATH_DOMAIN_PLAN[domainOffset + num - 1];
    const q = {
      number: num,
      domain,
      skill: `${domain} Problem Solving`,
      difficulty: 'Hard',
      type: isSpr ? 'spr' : 'mc',
      pretest: pretestSet.has(num),
      stem: `Synthetic math stem for ${examId} ${modId} question ${num}.`,
      explanation: `Synthetic math explanation for ${examId} ${modId} Q${num}.`,
      verify: () => true
    };

    if (num <= 3) {
      q.figure = { svg: SAMPLE_SVG, note: 'Note: Figure not drawn to scale.' };
    }

    if (isSpr) {
      const key = SPR_KEYS[sprOffset + sprIdx];
      sprIdx++;
      q.key = key;
      q.acceptedAnswers = [key];
    } else {
      q.choices = makeMcChoices(examId, modId, num);
      q.key = MC_KEYS[(mcIdx + mcOffset) % 4];
      mcIdx++;
    }

    questions.push(q);
  }

  return {
    id: modId,
    section: 'Math',
    sectionNumber: 2,
    moduleNumber,
    tier: `Band 7 Hard • Module ${moduleNumber}`,
    title: `Section 2, Module ${moduleNumber}: Math`,
    shortTitle: `Math Module ${moduleNumber}`,
    durationSeconds: 35 * 60,
    totalQuestions: 22,
    scoredQuestions: 22 - pretestNums.length,
    pretestQuestions: [...pretestNums],
    directions: 'Synthetic Math module directions.',
    questions
  };
}

function makeValidExam(id = 'exam-2') {
  return {
    id,
    title: `Practice Test (${id})`,
    subtitle: 'Band 7 Max-Difficulty Form',
    modules: [
      makeRwModule(id, 1, [], 0),
      makeRwModule(id, 2, [3, 12], 1),
      makeMathModule(id, 1, [19, 21], [5, 9, 15, 20, 22], 0, 0, 2),
      makeMathModule(id, 2, [9, 18], [6, 9, 13, 15, 16, 21], 22, 5, 3)
    ]
  };
}

module.exports = { makeValidExam };
