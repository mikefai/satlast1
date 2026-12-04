// tests/exam-store.test.js
const test = require('node:test');
const assert = require('node:assert');
const S = require('../exam-store');

const fake = (init = {}) => {
  const m = new Map(Object.entries(init));
  return {
    getItem: k => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
    removeItem: k => m.delete(k),
    _m: m
  };
};

function withCapturedWarn(fn) {
  const originalWarn = console.warn;
  const calls = [];
  console.warn = (...args) => {
    calls.push(args);
  };
  try {
    return { result: fn(), warnings: calls };
  } finally {
    console.warn = originalWarn;
  }
}

test('examKey namespaces by exam', () => {
  assert.strictEqual(S.examKey('exam-2'), 'bluebook_v5::exam-2');
});

test('save then load round-trips', () => {
  const st = fake();
  S.saveExamModules(st, 'exam-2', { 'rw-m1': { answers: { 1: 'A' } } });
  assert.deepStrictEqual(S.loadExamModules(st, 'exam-2'), { 'rw-m1': { answers: { 1: 'A' } } });
});

test('exams are isolated', () => {
  const st = fake();
  S.saveExamModules(st, 'exam-2', { x: 1 });
  assert.strictEqual(S.loadExamModules(st, 'exam-3'), null);
});

test('corrupt JSON for one exam returns null, warns, keeps key, others intact', () => {
  const st = fake({
    'bluebook_v5::exam-2': '{bad',
    'bluebook_v5::exam-3': JSON.stringify({ modules: { y: 2 } })
  });
  const { result, warnings } = withCapturedWarn(() => S.loadExamModules(st, 'exam-2'));
  assert.strictEqual(result, null);
  assert.strictEqual(warnings.length, 1);
  assert.strictEqual(st.getItem('bluebook_v5::exam-2'), '{bad');
  assert.deepStrictEqual(S.loadExamModules(st, 'exam-3'), { y: 2 });
});

test('loadExamModules returns null when payload has no valid modules object', () => {
  const st = fake({
    'bluebook_v5::exam-2': JSON.stringify({ modules: null }),
    'bluebook_v5::exam-3': JSON.stringify({ other: 1 })
  });
  assert.strictEqual(S.loadExamModules(st, 'exam-2'), null);
  assert.strictEqual(S.loadExamModules(st, 'exam-3'), null);
});

test('legacy migration copies once into exam-1', () => {
  const st = fake({
    [S.LEGACY_KEY]: JSON.stringify({
      timedMode: false,
      largeFont: true,
      highContrast: true,
      modules: { 'rw-m1': { started: true } }
    })
  });
  assert.strictEqual(S.migrateLegacy(st), true);
  assert.deepStrictEqual(S.loadExamModules(st, 'exam-1'), { 'rw-m1': { started: true } });
  assert.deepStrictEqual(S.loadMeta(st), {
    lastExamId: null,
    timedMode: false,
    largeFont: true,
    highContrast: true
  });
  assert.ok(st.getItem(S.LEGACY_KEY));
});

test('legacy migration preserves existing meta fields like lastExamId', () => {
  const st = fake({
    [S.META_KEY]: JSON.stringify({ lastExamId: 'exam-2', timedMode: true, largeFont: false, highContrast: false }),
    [S.LEGACY_KEY]: JSON.stringify({ timedMode: false, modules: { 'rw-m1': { started: true } } })
  });
  assert.strictEqual(S.migrateLegacy(st), true);
  assert.deepStrictEqual(S.loadMeta(st), {
    lastExamId: 'exam-2',
    timedMode: false,
    largeFont: false,
    highContrast: false
  });
});

test('legacy migration never overwrites existing exam-1 progress', () => {
  const st = fake({
    [S.LEGACY_KEY]: JSON.stringify({ modules: { old: 1 } }),
    'bluebook_v5::exam-1': JSON.stringify({ modules: { fresh: 2 } })
  });
  assert.strictEqual(S.migrateLegacy(st), false);
  assert.deepStrictEqual(S.loadExamModules(st, 'exam-1'), { fresh: 2 });
});

test('legacy migration returns false when legacy key is absent or lacks valid modules', () => {
  assert.strictEqual(S.migrateLegacy(fake()), false);
  const stInvalid = fake({ [S.LEGACY_KEY]: JSON.stringify({ timedMode: false }) });
  assert.strictEqual(S.migrateLegacy(stInvalid), false);
  assert.strictEqual(stInvalid.getItem(S.examKey('exam-1')), null);
});

test('corrupt LEGACY_KEY JSON logs console.warn, does not throw, does not remove key, returns false', () => {
  const st = fake({ [S.LEGACY_KEY]: '{corrupt-legacy' });
  const { result, warnings } = withCapturedWarn(() => S.migrateLegacy(st));
  assert.strictEqual(result, false);
  assert.strictEqual(warnings.length, 1);
  assert.strictEqual(st.getItem(S.LEGACY_KEY), '{corrupt-legacy');
  assert.strictEqual(st.getItem(S.examKey('exam-1')), null);
});

test('resolveExamId falls back to first exam, then null', () => {
  const exams = [{ id: 'exam-1' }, { id: 'exam-2' }];
  assert.strictEqual(S.resolveExamId(exams, 'exam-2'), 'exam-2');
  assert.strictEqual(S.resolveExamId(exams, 'exam-9'), 'exam-1');
  assert.strictEqual(S.resolveExamId(exams, null), 'exam-1');
  assert.strictEqual(S.resolveExamId([], 'exam-1'), null);
});

test('loadMeta defaults and saveMeta round-trip', () => {
  const st = fake();
  assert.deepStrictEqual(S.loadMeta(st), {
    lastExamId: null,
    timedMode: true,
    largeFont: false,
    highContrast: false
  });
  S.saveMeta(st, { lastExamId: 'exam-2', timedMode: false, largeFont: true, highContrast: false });
  assert.deepStrictEqual(S.loadMeta(st), {
    lastExamId: 'exam-2',
    timedMode: false,
    largeFont: true,
    highContrast: false
  });
});

test('corrupt META_KEY JSON logs console.warn, does not throw, does not remove key, returns defaults', () => {
  const st = fake({ [S.META_KEY]: '{corrupt-meta' });
  const { result, warnings } = withCapturedWarn(() => S.loadMeta(st));
  assert.deepStrictEqual(result, {
    lastExamId: null,
    timedMode: true,
    largeFont: false,
    highContrast: false
  });
  assert.strictEqual(warnings.length, 1);
  assert.strictEqual(st.getItem(S.META_KEY), '{corrupt-meta');
});

test('saveExamModules and saveMeta safely no-op when storage is missing or invalid', () => {
  assert.doesNotThrow(() => S.saveExamModules(null, 'exam-1', {}));
  assert.doesNotThrow(() => S.saveExamModules({}, 'exam-1', {}));
  assert.doesNotThrow(() => S.saveMeta(null, { lastExamId: 'exam-1' }));
  assert.doesNotThrow(() => S.saveMeta({}, { lastExamId: 'exam-1' }));
});
