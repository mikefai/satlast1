// Per-exam persistence and legacy migration for Bluebook™ Digital SAT practice exams.
// Works in both browser (window.ExamStore) and Node (module.exports).

(function (root) {
  const META_KEY = 'bluebook_v5::meta';
  const LEGACY_KEY = 'bluebook_sat_exam_state_v4_math_refined';
  const EXAM_PREFIX = 'bluebook_v5::';

  function isPlainObject(value) {
    return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
  }

  function parseJsonSafely(raw, label) {
    try {
      return JSON.parse(raw);
    } catch (err) {
      console.warn(`Could not parse ${label}:`, err);
      return undefined;
    }
  }

  function normalizeMeta(rawMeta) {
    const src = isPlainObject(rawMeta) ? rawMeta : {};
    return {
      lastExamId: typeof src.lastExamId === 'string' ? src.lastExamId : null,
      timedMode: typeof src.timedMode === 'boolean' ? src.timedMode : true,
      largeFont: typeof src.largeFont === 'boolean' ? src.largeFont : false,
      highContrast: typeof src.highContrast === 'boolean' ? src.highContrast : false
    };
  }

  /** Build the namespaced storage key for an exam's module progress. */
  function examKey(examId) {
    return EXAM_PREFIX + examId;
  }

  /** Load saved module progress for an exam, or null if absent/corrupt. */
  function loadExamModules(storage, examId) {
    if (!storage || typeof storage.getItem !== 'function') return null;
    const raw = storage.getItem(examKey(examId));
    if (!raw) return null;
    const parsed = parseJsonSafely(raw, `exam state (${examId})`);
    if (!isPlainObject(parsed) || !isPlainObject(parsed.modules)) return null;
    return parsed.modules;
  }

  /** Persist an exam's module progress under its namespaced key. */
  function saveExamModules(storage, examId, modules) {
    if (!storage || typeof storage.setItem !== 'function') return;
    storage.setItem(examKey(examId), JSON.stringify({ modules }));
  }

  /** Load shared user preferences and last selected exam id with defaults. */
  function loadMeta(storage) {
    if (!storage || typeof storage.getItem !== 'function') return normalizeMeta(null);
    const raw = storage.getItem(META_KEY);
    if (!raw) return normalizeMeta(null);
    const parsed = parseJsonSafely(raw, 'exam meta');
    return normalizeMeta(parsed);
  }

  /** Persist shared user preferences and last selected exam id. */
  function saveMeta(storage, meta) {
    if (!storage || typeof storage.setItem !== 'function') return;
    storage.setItem(META_KEY, JSON.stringify(normalizeMeta(meta)));
  }

  /** Copy v4 legacy state into exam-1 and meta once without deleting the legacy key. */
  function migrateLegacy(storage) {
    if (!storage || typeof storage.getItem !== 'function') return false;
    const existingExam1 = storage.getItem(examKey('exam-1'));
    if (existingExam1 !== null && existingExam1 !== undefined) return false;

    const rawLegacy = storage.getItem(LEGACY_KEY);
    if (!rawLegacy) return false;

    const legacy = parseJsonSafely(rawLegacy, 'legacy exam state');
    if (!isPlainObject(legacy) || !isPlainObject(legacy.modules)) return false;

    saveExamModules(storage, 'exam-1', legacy.modules);

    const meta = loadMeta(storage);
    if (typeof legacy.timedMode === 'boolean') meta.timedMode = legacy.timedMode;
    if (typeof legacy.largeFont === 'boolean') meta.largeFont = legacy.largeFont;
    if (typeof legacy.highContrast === 'boolean') meta.highContrast = legacy.highContrast;
    saveMeta(storage, meta);

    return true;
  }

  /** Resolve preferredId against registered exams, falling back to first exam or null. */
  function resolveExamId(exams, preferredId) {
    if (!Array.isArray(exams) || exams.length === 0) return null;
    if (typeof preferredId === 'string' && exams.some(exam => exam && exam.id === preferredId)) {
      return preferredId;
    }
    return exams[0] && typeof exams[0].id === 'string' ? exams[0].id : null;
  }

  const api = {
    META_KEY,
    LEGACY_KEY,
    examKey,
    loadExamModules,
    saveExamModules,
    loadMeta,
    saveMeta,
    migrateLegacy,
    resolveExamId
  };

  root.ExamStore = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
