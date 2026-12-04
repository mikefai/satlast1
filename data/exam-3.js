(function () {
  const parts = window.EXAM_PARTS || {};
  window.registerExam({
    id: 'exam-3',
    title: 'Practice Test 3',
    subtitle: 'Band 7 Max-Difficulty Form B',
    draft: true,
    modules: [
      ...(parts['exam-3:rw'] || []),
      ...(parts['exam-3:math'] || [])
    ]
  });
})();
