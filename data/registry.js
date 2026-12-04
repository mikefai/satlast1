// Shared exam registry populated by data/exam-*.js files.
(function (global) {
  global.SAT_EXAMS = global.SAT_EXAMS || [];
  global.EXAM_PARTS = global.EXAM_PARTS || {};

  global.registerExam = function registerExam(exam) {
    if (!exam || typeof exam.id !== 'string' || !exam.id.trim()) {
      throw new Error('Exam must have a non-empty string id');
    }
    if (exam.id === 'meta') {
      throw new Error("Exam id 'meta' is reserved for shared storage metadata");
    }
    if (global.SAT_EXAMS.some(existing => existing.id === exam.id)) {
      throw new Error(`Duplicate exam id: ${exam.id}`);
    }
    global.SAT_EXAMS.push(exam);
  };
})(typeof window !== 'undefined' ? window : globalThis);
