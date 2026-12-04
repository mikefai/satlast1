(function () {
  const parts = window.EXAM_PARTS || {};
  window.registerExam({
    id: 'exam-2',
    title: 'Practice Test 2',
    subtitle: 'Band 7 Max-Difficulty Form',
    draft: true,
    modules: [
      ...(parts['exam-2:rw'] || []),
      ...(parts['exam-2:math'] || [])
    ]
  });
})();
