// Bluebook™ Digital SAT Practice Exam Engine
// Handles navigation, timer, highlights/notes, option eliminator, SPR validation,
// persistence, scaled scoring (400-1600), and question-by-question review.

const state = {
  examId: null,
  view: 'lobby', // 'lobby' | 'exam' | 'break' | 'score'
  timedMode: true,
  currentModuleIdx: 0,
  currentQuestionIdx: 0,
  inModuleReview: false,
  timerHidden: false,
  highlightMode: false,
  eliminatorMode: false,
  teacherPanelKey: null,
  largeFont: false,
  highContrast: false,
  leftPanePercent: 50,
  // Per-module progress keyed by module.id for the active exam
  modules: {},
  // Score report review filter
  reviewFilter: 'all', // 'all' | 'incorrect' | 'flagged' | 'pretest' | moduleId
  reviewFilteredList: [],
  reviewActiveIdx: 0
};

let timerInterval = null;
let breakInterval = null;
let breakSecondsRemaining = 10 * 60;
let noteSaveTimeout = null;
let lastScoreItems = [];
const paneDragState = { dragging: false, resizer: null, leftPane: null, ws: null };

// ============================================================================
// EXAM REGISTRY & INITIALIZATION / PERSISTENCE
// ============================================================================
function getRegisteredExams() {
  return Array.isArray(window.SAT_EXAMS) ? window.SAT_EXAMS : [];
}

function getActiveExam() {
  if (!state.examId) return undefined;
  return getRegisteredExams().find(exam => exam && exam.id === state.examId);
}

function getModules() {
  const exam = getActiveExam();
  return exam && Array.isArray(exam.modules) ? exam.modules : [];
}

function computeExamTotals(exam) {
  if (!exam || !Array.isArray(exam.modules)) {
    return { totalQuestions: 0, pretestCount: 0 };
  }
  let totalQuestions = 0;
  let pretestCount = 0;
  exam.modules.forEach(mod => {
    if (!mod) return;
    if (Array.isArray(mod.questions)) {
      totalQuestions += mod.questions.length;
      mod.questions.forEach(q => {
        if (q && q.pretest) pretestCount += 1;
      });
    } else {
      totalQuestions += Number(mod.totalQuestions) || 0;
      if (Array.isArray(mod.pretestQuestions)) {
        pretestCount += mod.pretestQuestions.length;
      }
    }
  });
  return { totalQuestions, pretestCount };
}

function getStorage() {
  try {
    return window.localStorage;
  } catch (err) {
    console.warn('localStorage unavailable:', err);
    return null;
  }
}

function createDefaultModuleState(mod) {
  return {
    answers: {},      // { qNum: 'A' | '12' }
    flagged: {},      // { qNum: true }
    eliminated: {},   // { qNum: { A: true } }
    notes: {},        // { qNum: 'note text' }
    highlights: {},   // { qNum: '<saved passage html>' }
    timeRemaining: mod.durationSeconds,
    completed: false,
    started: false
  };
}

function normalizeModuleState(mod, savedMod) {
  const base = createDefaultModuleState(mod);
  if (!savedMod || typeof savedMod !== 'object') return base;
  const merged = Object.assign(base, savedMod);
  if (!merged.answers || typeof merged.answers !== 'object') merged.answers = {};
  if (!merged.flagged || typeof merged.flagged !== 'object') merged.flagged = {};
  if (!merged.eliminated || typeof merged.eliminated !== 'object') merged.eliminated = {};
  if (!merged.notes || typeof merged.notes !== 'object') merged.notes = {};
  if (!merged.highlights || typeof merged.highlights !== 'object') merged.highlights = {};
  if (typeof merged.timeRemaining !== 'number' || !Number.isFinite(merged.timeRemaining)) {
    merged.timeRemaining = mod.durationSeconds;
  }
  merged.completed = Boolean(merged.completed);
  merged.started = Boolean(merged.started);
  return merged;
}

function buildModuleStatesForExam(exam, savedModules) {
  const modulesMap = {};
  if (!exam || !Array.isArray(exam.modules)) return modulesMap;
  const src = savedModules && typeof savedModules === 'object' ? savedModules : {};
  exam.modules.forEach(mod => {
    modulesMap[mod.id] = normalizeModuleState(mod, src[mod.id]);
  });
  return modulesMap;
}

function loadActiveExamModules(storage = getStorage()) {
  const exam = getActiveExam();
  if (!exam) {
    state.modules = {};
    return;
  }
  let saved = null;
  try {
    saved = storage ? window.ExamStore.loadExamModules(storage, exam.id) : null;
  } catch (err) {
    console.warn('Could not load saved exam modules:', err);
  }
  state.modules = buildModuleStatesForExam(exam, saved);
}

function saveMetaState(storage = getStorage()) {
  if (!storage) return;
  try {
    window.ExamStore.saveMeta(storage, {
      lastExamId: state.examId,
      timedMode: state.timedMode,
      largeFont: state.largeFont,
      highContrast: state.highContrast
    });
  } catch (err) {
    console.warn('Could not save Bluebook metadata:', err);
  }
}

function initState() {
  const storage = getStorage();
  const exams = getRegisteredExams();

  try {
    if (storage) {
      window.ExamStore.migrateLegacy(storage);
    }
  } catch (err) {
    console.warn('Could not migrate legacy Bluebook state:', err);
  }

  let meta = { lastExamId: null, timedMode: true, largeFont: false, highContrast: false };
  try {
    if (storage) {
      meta = window.ExamStore.loadMeta(storage);
    }
  } catch (err) {
    console.warn('Could not load Bluebook metadata:', err);
  }

  state.timedMode = meta.timedMode;
  state.largeFont = meta.largeFont;
  state.highContrast = meta.highContrast;
  state.examId = window.ExamStore.resolveExamId(exams, meta.lastExamId);

  loadActiveExamModules(storage);
}

function flushPendingSave() {
  if (noteSaveTimeout) {
    clearTimeout(noteSaveTimeout);
    noteSaveTimeout = null;
    saveState();
  }
}

function scheduleNoteSave() {
  if (noteSaveTimeout) clearTimeout(noteSaveTimeout);
  noteSaveTimeout = setTimeout(() => {
    noteSaveTimeout = null;
    saveState();
  }, 300);
}

function saveState() {
  if (noteSaveTimeout) {
    clearTimeout(noteSaveTimeout);
    noteSaveTimeout = null;
  }
  const storage = getStorage();
  if (!storage) return;
  try {
    if (state.examId) {
      window.ExamStore.saveExamModules(storage, state.examId, state.modules);
    }
    saveMetaState(storage);
  } catch (err) {
    console.warn('Could not save Bluebook state:', err);
  }
}

function selectExam(examId) {
  const targetExam = getRegisteredExams().find(exam => exam && exam.id === examId);
  if (!targetExam) return;

  flushPendingSave();
  stopTimers();
  const storage = getStorage();
  if (storage && state.examId) {
    try {
      window.ExamStore.saveExamModules(storage, state.examId, state.modules);
    } catch (err) {
      console.warn('Could not save current exam modules:', err);
    }
  }

  state.examId = targetExam.id;
  state.currentModuleIdx = 0;
  state.currentQuestionIdx = 0;
  state.inModuleReview = false;
  state.teacherPanelKey = null;
  state.reviewFilter = 'all';
  state.reviewFilteredList = [];
  state.reviewActiveIdx = 0;

  loadActiveExamModules(storage);
  saveMetaState(storage);

  if (state.view !== 'lobby') {
    showView('lobby');
  } else {
    renderLobby();
  }
}

function getCurrentModule() {
  return getModules()[state.currentModuleIdx];
}

function getCurrentModState() {
  const mod = getCurrentModule();
  return mod ? state.modules[mod.id] : undefined;
}

function countAnsweredInModule(ms) {
  if (!ms || !ms.answers || typeof ms.answers !== 'object') return 0;
  return Object.values(ms.answers).filter(v => v !== undefined && String(v).trim() !== '').length;
}

function countAnsweredForExam(exam, moduleStates) {
  if (!exam || !Array.isArray(exam.modules)) return 0;
  return exam.modules.reduce((acc, mod) => {
    const ms = moduleStates ? moduleStates[mod.id] : null;
    return acc + countAnsweredInModule(ms);
  }, 0);
}

function hasAnyProgress(exam = getActiveExam(), moduleStates = state.modules) {
  const modules = exam && Array.isArray(exam.modules) ? exam.modules : [];
  return modules.some(m => {
    const ms = moduleStates && moduleStates[m.id];
    return Boolean(ms && (ms.started || ms.completed || countAnsweredInModule(ms) > 0));
  });
}

// ============================================================================
// VIEW SWITCHING
// ============================================================================
function showView(viewName) {
  flushPendingSave();
  state.view = viewName;
  stopTimers();
  closeAllPopovers();
  closeFloatingModals();

  document.getElementById('lobbyScreen').classList.toggle('hidden', viewName !== 'lobby');
  document.getElementById('examScreen').classList.toggle('hidden', viewName !== 'exam');
  document.getElementById('breakScreen').classList.toggle('hidden', viewName !== 'break');
  document.getElementById('scoreScreen').classList.toggle('hidden', viewName !== 'score');

  if (viewName === 'lobby') {
    renderLobby();
  } else if (viewName === 'exam') {
    if (!getCurrentModule()) return;
    renderExamShell();
    startModuleTimer();
  } else if (viewName === 'break') {
    const mathM1 = getModules()[2];
    const breakSummaryEl = document.getElementById('breakSummaryText');
    if (breakSummaryEl && mathM1) {
      const mins = Math.round(mathM1.durationSeconds / 60);
      breakSummaryEl.innerHTML = `You have completed Reading and Writing. When you are ready, continue to Section 2: Math (Module 1, ${mathM1.totalQuestions} questions, ${mins} minutes). The built-in <strong>Desmos Graphing Calculator</strong> and Reference Sheet will be enabled automatically.`;
    }
    startBreakTimer();
  } else if (viewName === 'score') {
    renderScoreReport();
  }
}

function stopTimers() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  if (breakInterval) {
    clearInterval(breakInterval);
    breakInterval = null;
  }
}

function closeAllPopovers() {
  document.getElementById('directionsPopover').classList.add('hidden');
  document.getElementById('morePopover').classList.add('hidden');
  document.getElementById('qmapPopover').classList.add('hidden');
}

function closeFloatingModals() {
  document.getElementById('calcModal').classList.add('hidden');
  document.getElementById('refModal').classList.add('hidden');
  const playbookOverlay = document.getElementById('teacherPlaybookOverlay');
  if (playbookOverlay) playbookOverlay.classList.add('hidden');
  document.getElementById('toolCalcBtn').classList.remove('active');
  document.getElementById('toolRefBtn').classList.remove('active');
  if (window.bluebookCalc) window.bluebookCalc.onClose();
}

// ============================================================================
// LOBBY RENDERING
// ============================================================================
function formatDurationSummary(totalSeconds) {
  const totalMins = Math.round((totalSeconds || 0) / 60);
  const hrs = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  if (hrs > 0 && mins > 0) return `${hrs}h ${mins}m`;
  if (hrs > 0) return `${hrs}h`;
  return `${mins}m`;
}

function updateLobbySpecifications(exam, totals) {
  const modules = exam && Array.isArray(exam.modules) ? exam.modules : [];
  let totalSecs = 0;
  let rwQuestions = 0;
  let mathQuestions = 0;
  let sprQuestions = 0;

  modules.forEach(mod => {
    if (!mod) return;
    totalSecs += Number(mod.durationSeconds) || 0;
    const qCount = Array.isArray(mod.questions) ? mod.questions.length : (Number(mod.totalQuestions) || 0);
    if (mod.section === 'Math') {
      mathQuestions += qCount;
      if (Array.isArray(mod.questions)) {
        sprQuestions += mod.questions.filter(q => q && q.type === 'spr').length;
      }
    } else {
      rwQuestions += qCount;
    }
  });

  const scoredTotal = Math.max(0, totals.totalQuestions - totals.pretestCount);
  const elTotal = document.getElementById('statTotalQuestions');
  const elScoredLabel = document.getElementById('statScoredLabel');
  const elTime = document.getElementById('statTotalTime');
  const elRw = document.getElementById('statRwCount');
  const elMath = document.getElementById('statMathCount');
  const elMathLabel = document.getElementById('statMathSprLabel');

  if (elTotal) elTotal.textContent = String(totals.totalQuestions);
  if (elScoredLabel) elScoredLabel.textContent = `Questions (${scoredTotal} Scored)`;
  if (elTime) elTime.textContent = formatDurationSummary(totalSecs);
  if (elRw) elRw.textContent = String(rwQuestions);
  if (elMath) elMath.textContent = String(mathQuestions);
  if (elMathLabel) elMathLabel.textContent = `Math \u2022 ${sprQuestions} SPR`;
}

function renderExamPicker(exams, storage) {
  const picker = document.getElementById('examPicker');
  if (!picker) return;

  if (!exams.length) {
    picker.innerHTML = '<div class="exam-picker-empty">No exams loaded</div>';
    return;
  }

  picker.innerHTML = exams
    .map(exam => {
      const isActive = exam.id === state.examId;
      const examModules = Array.isArray(exam.modules) ? exam.modules : [];
      let savedExamModules = null;
      if (!isActive && storage) {
        try {
          savedExamModules = window.ExamStore.loadExamModules(storage, exam.id);
        } catch (err) {
          console.warn(`Could not load saved modules for ${exam.id}:`, err);
        }
      }
      const examModStates = isActive
        ? state.modules
        : buildModuleStatesForExam(exam, savedExamModules);
      const totals = computeExamTotals(exam);
      const answered = countAnsweredForExam(exam, examModStates);
      const allCompleted =
        examModules.length > 0 &&
        examModules.every(m => Boolean(examModStates[m.id] && examModStates[m.id].completed));
      const scoreSummary = allCompleted ? computeFullScoreSummary(exam, examModStates) : null;

      return `
        <button
          type="button"
          class="exam-pick-card ${isActive ? 'active' : ''}"
          data-exam-id="${escapeHtml(exam.id)}"
          aria-pressed="${isActive}"
        >
          <div>
            <div class="exam-pick-top">
              <span class="exam-pick-title">${escapeHtml(exam.title)}</span>
              ${isActive ? '<span class="exam-pick-active-tag">Selected</span>' : ''}
            </div>
            <div class="exam-pick-sub">${escapeHtml(exam.subtitle || '')}</div>
          </div>
          <div class="exam-pick-meta">
            <span class="exam-pick-progress">${answered} / ${totals.totalQuestions} answered</span>
            ${allCompleted ? `<span class="exam-pick-score">Last score: ${scoreSummary.total}</span>` : ''}
          </div>
        </button>
      `;
    })
    .join('');

  picker.querySelectorAll('[data-exam-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectExam(btn.dataset.examId);
    });
  });
}

function renderLobby() {
  const timedToggle = document.getElementById('timedModeToggle');
  timedToggle.checked = state.timedMode;

  const exams = getRegisteredExams();
  const exam = getActiveExam();
  const modules = getModules();
  const storage = getStorage();

  renderExamPicker(exams, storage);

  const totals = computeExamTotals(exam);
  updateLobbySpecifications(exam, totals);

  const totalAnswered = countAnsweredForExam(exam, state.modules);
  const overallBadge = document.getElementById('lobbyOverallBadge');
  if (overallBadge) {
    overallBadge.textContent = exam
      ? `${exam.title} \u2022 ${totalAnswered} / ${totals.totalQuestions} answered`
      : '0 / 0 answered';
  }

  const startBtn = document.getElementById('startFullTestBtn');
  const startLabel = startBtn.querySelector('span') || startBtn;
  const viewScoreBtn = document.getElementById('viewScoreReportLobbyBtn');
  const resetBtn = document.getElementById('resetAllProgressBtn');
  const grid = document.getElementById('lobbyModuleGrid');

  if (!exam || !modules.length) {
    startBtn.disabled = true;
    startLabel.textContent = 'Start Full Practice Test';
    viewScoreBtn.classList.add('hidden');
    resetBtn.classList.add('hidden');
    grid.innerHTML = '';
    return;
  }

  startBtn.disabled = false;
  const anyProgress = hasAnyProgress(exam, state.modules);
  const anyCompleted = modules.some(m => Boolean(state.modules[m.id] && state.modules[m.id].completed));
  const allCompleted = modules.every(m => Boolean(state.modules[m.id] && state.modules[m.id].completed));

  if (allCompleted) {
    startLabel.textContent = 'Retake From Module 1';
  } else if (anyProgress) {
    startLabel.textContent = 'Resume Practice Test';
  } else {
    startLabel.textContent = 'Start Full Practice Test';
  }

  viewScoreBtn.classList.toggle('hidden', !anyProgress && !anyCompleted);
  resetBtn.classList.toggle('hidden', !anyProgress);

  grid.innerHTML = modules.map((mod, idx) => {
    const ms = state.modules[mod.id] || createDefaultModuleState(mod);
    const answeredCount = countAnsweredInModule(ms);
    const pct = mod.totalQuestions > 0 ? Math.round((answeredCount / mod.totalQuestions) * 100) : 0;
    const isUpper = mod.moduleNumber === 2;
    const isMath = mod.section === 'Math';
    let statusClass = '';
    let statusText = 'Not Started';
    if (ms.completed) {
      statusClass = 'done';
      statusText = 'Completed';
    } else if (ms.started || answeredCount > 0) {
      statusClass = 'in-progress';
      statusText = 'In Progress';
    }

    const mins = Math.round(mod.durationSeconds / 60);
    return `
      <div class="module-card ${isMath ? 'is-math' : ''}">
        <div>
          <div class="module-card-top">
            <span class="module-tag ${isUpper ? 'upper' : ''}">${mod.tier}</span>
            <span class="module-status-pill ${statusClass}">&bull; ${statusText}</span>
          </div>
          <h3 class="module-card-title">${mod.title}</h3>
          <div class="module-card-meta">
            <span class="module-meta-chip">${mod.totalQuestions} Questions</span>
            <span class="module-meta-chip">${mins} Min</span>
            <span class="module-meta-chip">${isMath ? 'Desmos Allowed' : 'Split-Pane Passages'}</span>
          </div>
          <div class="module-progress-bar">
            <div class="module-progress-fill" style="width:${pct}%;"></div>
          </div>
        </div>
        <div class="module-card-footer">
          <span class="module-progress-text">${answeredCount} / ${mod.totalQuestions} answered</span>
          <button class="btn ${ms.started && !ms.completed ? 'btn-primary' : 'btn-secondary'} btn-sm" data-launch-module="${idx}" type="button">
            ${ms.completed ? 'Reopen Module' : ms.started ? 'Continue' : 'Launch Module'}
          </button>
        </div>
      </div>
    `;
  }).join('');

  grid.querySelectorAll('[data-launch-module]').forEach(btn => {
    btn.addEventListener('click', () => {
      launchModule(Number(btn.dataset.launchModule), 0);
    });
  });
}

function launchModule(modIdx, qIdx = 0) {
  const modules = getModules();
  if (!modules.length || modIdx < 0 || modIdx >= modules.length) return;
  state.currentModuleIdx = modIdx;
  state.currentQuestionIdx = qIdx;
  state.inModuleReview = false;
  state.highlightMode = false;
  state.eliminatorMode = false;
  state.teacherPanelKey = null;
  const modState = getCurrentModState();
  modState.started = true;
  if (modState.timeRemaining <= 0) {
    modState.timeRemaining = getCurrentModule().durationSeconds;
  }
  saveState();
  showView('exam');
}

// ============================================================================
// TIMER LOGIC
// ============================================================================
function formatTime(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function renderTimerDisplay() {
  const display = document.getElementById('timerDisplay');
  const toggleBtn = document.getElementById('timerToggleBtn');
  const ms = getCurrentModState();

  if (!state.timedMode) {
    display.textContent = 'Untimed';
    display.classList.remove('warning');
    toggleBtn.classList.add('hidden');
    return;
  }

  toggleBtn.classList.remove('hidden');
  const isWarning = ms.timeRemaining <= 300; // <= 5 min

  if (state.timerHidden && !isWarning) {
    display.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15 14"></polyline></svg>`;
    display.classList.remove('warning');
    toggleBtn.textContent = 'Show';
  } else {
    display.textContent = formatTime(ms.timeRemaining);
    display.classList.toggle('warning', isWarning);
    toggleBtn.textContent = 'Hide';
  }
}

function startModuleTimer() {
  renderTimerDisplay();
  if (!state.timedMode) return;

  timerInterval = setInterval(() => {
    const ms = getCurrentModState();
    if (ms.timeRemaining > 0) {
      ms.timeRemaining -= 1;
      if (ms.timeRemaining % 10 === 0) saveState();
      renderTimerDisplay();
    } else {
      stopTimers();
      completeCurrentModule(true);
    }
  }, 1000);
}

function startBreakTimer() {
  breakSecondsRemaining = 10 * 60;
  const el = document.getElementById('breakTimerDisplay');
  el.textContent = formatTime(breakSecondsRemaining);

  breakInterval = setInterval(() => {
    if (breakSecondsRemaining > 0) {
      breakSecondsRemaining -= 1;
      el.textContent = formatTime(breakSecondsRemaining);
    } else {
      stopTimers();
      launchModule(2, 0);
    }
  }, 1000);
}

// ============================================================================
// EXAM RUNNER RENDERING
// ============================================================================
function renderExamShell() {
  const mod = getCurrentModule();
  if (!mod) return;
  const isMath = mod.section === 'Math';

  document.getElementById('headerModuleTitle').textContent = mod.title;
  document.getElementById('directionsTitle').textContent = `${mod.section} Directions`;
  document.getElementById('directionsBody').textContent = mod.directions;

  // Toggle Math vs RW Header Tools
  document.getElementById('toolHighlightBtn').classList.toggle('hidden', isMath);
  document.getElementById('toolCalcBtn').classList.toggle('hidden', !isMath);
  document.getElementById('toolRefBtn').classList.toggle('hidden', !isMath);
  document.getElementById('toolHighlightBtn').classList.toggle('active', state.highlightMode);

  renderTimerDisplay();

  if (state.inModuleReview) {
    renderModuleReviewPage();
  } else {
    renderActiveQuestion();
  }

  renderFooterControls();
}

function renderActiveQuestion() {
  const mod = getCurrentModule();
  const ms = getCurrentModState();
  const q = mod.questions[state.currentQuestionIdx];
  const currentTeacherKey = getCurrentTeacherKey(q);
  if (state.teacherPanelKey && state.teacherPanelKey !== currentTeacherKey) {
    state.teacherPanelKey = null;
  }

  document.getElementById('moduleReviewScreen').classList.add('hidden');
  const ws = document.getElementById('examWorkspace');
  ws.classList.remove('hidden');

  const isRW = mod.section === 'Reading and Writing';
  const isSPR = q.type === 'spr';
  const hasMathVisual = !isRW && (Boolean(q.table) || Boolean(q.figure));
  const useSplit = isRW || isSPR || hasMathVisual;

  ws.classList.toggle('split-mode', useSplit);

  if (useSplit) {
    let leftHtml = '';
    if (isRW) {
      leftHtml = buildPassagePaneHtml(q, ms);
    } else {
      if (q.figure) leftHtml += buildMathFigureHtml(q.figure);
      if (q.table) leftHtml += buildMathTablePaneHtml(q);
      if (isSPR) leftHtml += buildSprDirectionsHtml();
    }

    const rightHtml = buildQuestionCardHtml(q, ms);

    ws.innerHTML = `
      <section class="bb-pane bb-pane-left" id="leftPane" style="flex-basis:${state.leftPanePercent}%;">
        ${leftHtml}
      </section>
      <div class="bb-resizer" id="paneResizer" title="Drag to resize panes"></div>
      <section class="bb-pane bb-pane-right" id="rightPane">
        ${rightHtml}
      </section>
    `;

    bindPaneResizer();
    if (isRW) bindHighlightTools(q, ms);
  } else {
    ws.innerHTML = `
      <section class="bb-pane-single">
        ${buildQuestionCardHtml(q, ms)}
      </section>
    `;
  }

  bindQuestionInteractions(q, ms);
}

function formatPassageText(text) {
  return text.replace(/______/g, '<span class="passage-blank" aria-label="blank">&nbsp;</span>');
}

function buildTableHtml(tableObj) {
  return `
    <div class="sat-table-wrap">
      ${tableObj.title ? `<div class="sat-table-caption">${tableObj.title}</div>` : ''}
      <table class="sat-table">
        <thead>
          <tr>${tableObj.headers.map(h => `<th>${h}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${tableObj.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function buildPassageContentHtml(q) {
  let inner = '';

  if (q.texts && q.texts.length) {
    inner += q.texts
      .map(
        t => `
      <div class="dual-text-block">
        <div class="dual-text-label">${t.label}</div>
        <p>${formatPassageText(t.body)}</p>
      </div>`
      )
      .join('');
  } else if (q.poem && q.poem.length) {
    inner += `<div class="passage-poem">${q.poem
      .map(line => `<span class="passage-poem-line">${line}</span>`)
      .join('')}</div>`;
  } else if (q.notes && q.notes.length) {
    inner += `
      <p>${q.notesIntro || 'While researching a topic, a student has taken the following notes:'}</p>
      <ul class="notes-list">
        ${q.notes.map(n => `<li>${n}</li>`).join('')}
      </ul>
    `;
  } else if (q.passage) {
    inner += `<p>${formatPassageText(q.passage)}</p>`;
  }

  if (q.table) {
    inner += buildTableHtml(q.table);
  }

  return inner;
}

function buildPassagePaneHtml(q, ms) {
  const savedHtml = ms.highlights[q.number];
  const passageHtml = savedHtml || buildPassageContentHtml(q);
  const noteText = ms.notes[q.number] || '';

  const hlToolbar = state.highlightMode
    ? `
      <div class="highlight-toolbar">
        <span style="font-weight:700;color:var(--bb-navy);">Select text to highlight:</span>
        <button class="hl-swatch yellow" data-hl-color="yellow" title="Highlight Yellow" type="button"></button>
        <button class="hl-swatch blue" data-hl-color="blue" title="Highlight Blue" type="button"></button>
        <button class="hl-swatch pink" data-hl-color="pink" title="Highlight Pink" type="button"></button>
        <button class="btn btn-ghost btn-sm" id="clearHighlightsBtn" style="padding:3px 9px;font-size:0.75rem;" type="button">Clear Highlights</button>
      </div>
    `
    : '';

  const noteArea =
    state.highlightMode || noteText.trim()
      ? `
      <div class="note-box-inline">
        <label for="questionNoteInput">Question ${q.number} Scratchpad Note</label>
        <textarea id="questionNoteInput" placeholder="Jot down key clues, transition logic, or elimination notes...">${escapeHtml(noteText)}</textarea>
      </div>
    `
      : '';

  return `
    ${hlToolbar}
    <div class="passage-container" id="passageEditableArea">${passageHtml}</div>
    ${noteArea}
  `;
}

function buildMathFigureHtml(fig) {
  return `
    <div class="sat-figure-wrap">
      ${fig.svg}
      ${fig.note ? `<div class="sat-figure-note">${fig.note}</div>` : ''}
    </div>
  `;
}

function buildMathTablePaneHtml(q) {
  return `
    <div style="max-width:520px;margin:0 auto;">
      ${buildTableHtml(q.table)}
    </div>
  `;
}

function buildSprDirectionsHtml() {
  return `
    <div class="spr-directions-box">
      <h3>Student-Produced Response Directions</h3>
      <ul>
        <li>If you find <strong>more than one correct answer</strong>, enter only one answer.</li>
        <li>You can enter up to <strong>5 characters</strong> for a <strong>positive</strong> answer and up to <strong>6 characters</strong> (including the negative sign) for a <strong>negative</strong> answer.</li>
        <li>If your answer is a <strong>fraction</strong> that doesn&rsquo;t fit in the provided space, enter the decimal equivalent.</li>
        <li>If your answer is a <strong>decimal</strong> that doesn&rsquo;t fit in the provided space, enter it by truncating or rounding at the fourth digit.</li>
        <li>If your answer is a <strong>mixed number</strong> (such as 3&frac12;), enter it as an improper fraction (<span class="math">7/2</span>) or its decimal equivalent (<span class="math">3.5</span>).</li>
        <li>Don&rsquo;t enter symbols such as a percent sign, comma, or dollar sign.</li>
      </ul>

      <div class="sat-table-wrap">
        <div class="sat-table-caption">Examples of Acceptable &amp; Unacceptable Responses</div>
        <table class="sat-table">
          <thead>
            <tr>
              <th>Answer</th>
              <th>Acceptable ways to enter</th>
              <th>Unacceptable</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="math">3.5</span></td>
              <td><code>3.5</code>, <code>3.50</code>, <code>7/2</code></td>
              <td><code>31/2</code>, <code>3 1/2</code></td>
            </tr>
            <tr>
              <td><span class="math"><span class="frac"><span class="num">2</span><span class="den">3</span></span></span></td>
              <td><code>2/3</code>, <code>.6666</code>, <code>.6667</code>, <code>0.666</code></td>
              <td><code>0.66</code>, <code>.66</code>, <code>0.67</code></td>
            </tr>
            <tr>
              <td><span class="math">&minus;<span class="frac"><span class="num">1</span><span class="den">3</span></span></span></td>
              <td><code>-1/3</code>, <code>-.3333</code>, <code>-0.333</code></td>
              <td><code>-.33</code>, <code>-0.33</code></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function getCurrentTeacherKey(q) {
  const mod = getCurrentModule();
  if (!mod || !q) return null;
  return `${state.examId || ''}:${mod.id}:${q.number}`;
}

function getMathApproachInfo(q) {
  const skill = String(q.skill || '').toLowerCase();
  const domain = String(q.domain || '');
  const stemText = String(q.stem || '').replace(/<[^>]*>/g, ' ').toLowerCase();

  if (skill.includes('no solution') || skill.includes('infinitely many') || stemText.includes('no solution') || stemText.includes('infinitely many')) {
    return {
      tool: 'Best with: Algebra',
      approach: 'Align both equations in standard form (Ax + By = C) or slope-intercept form. Match variable ratios (A₁/A₂ = B₁/B₂), then enforce C₁/C₂ ≠ A₁/A₂ for no solution or C₁/C₂ = A₁/A₂ for infinitely many solutions.'
    };
  }
  if (skill.includes('perpendicular') || stemText.includes('perpendicular to the line')) {
    return {
      tool: 'Best with: Algebra',
      approach: 'Rewrite the given line in slope-intercept form y = mx + b, take the negative reciprocal slope −1/m for the perpendicular line, and apply the slope formula or point-slope form.'
    };
  }
  if (skill.includes('average speed') || skill.includes('literal equation')) {
    return {
      tool: 'Best with: Algebra',
      approach: 'Start from the exact governing formula (e.g., Average Speed = Total Distance / Total Time, never the arithmetic mean of speeds), express every piece in the given variables, and simplify.'
    };
  }
  if (skill.includes('rational exponent') || (skill.includes('exponent') && skill.includes('radical'))) {
    return {
      tool: 'Best with: Algebra',
      approach: 'Convert every root and power into fractional exponents (ⁿ√(x^m) = x^(m/n)), combine using exponent laws, then translate back to the form shown in the choices.'
    };
  }
  if (skill.includes('discriminant') || stemText.includes('no real solution') || stemText.includes('exactly one real solution') || stemText.includes('two distinct real')) {
    return {
      tool: 'Best with: Hybrid (Algebra + Desmos)',
      approach: 'Rewrite in standard quadratic form ax² + bx + c = 0 and apply the discriminant Δ = b² − 4ac: Δ > 0 gives 2 real roots, Δ = 0 gives 1 real root (tangency), and Δ < 0 gives no real roots.'
    };
  }
  if (skill.includes('vieta') || (skill.includes('sum') && skill.includes('root')) || (skill.includes('product') && skill.includes('solution')) || stemText.includes('sum of the solutions') || stemText.includes('product of the solutions')) {
    return {
      tool: 'Best with: Algebra',
      approach: 'Avoid computing messy radical roots directly. Rewrite as ax² + bx + c = 0 and use Vieta’s formulas: sum of roots r₁ + r₂ = −b/a, product r₁·r₂ = c/a, and axis of symmetry x = −b/(2a).'
    };
  }
  if (domain === 'Geometry and Trigonometry' && (skill.includes('circle') || stemText.includes('circle in the xy-plane') || stemText.includes('radius of the circle') || stemText.includes('tangent to'))) {
    return {
      tool: 'Best with: Algebra',
      approach: 'Group x and y terms and complete the square into (x − h)² + (y − k)² = r² (divide by any leading coefficient first). Remember the right-hand side equals r², not r.'
    };
  }
  if (skill.includes('extraneous') || skill.includes('radical equation') || skill.includes('rational equation')) {
    return {
      tool: 'Best with: Hybrid (Algebra + Desmos)',
      approach: 'Clear denominators or isolate the radical and square both sides, then always plug every candidate back into the original equation to reject extraneous roots or zero-denominator values.'
    };
  }
  if (skill.includes('equivalent') || (skill.includes('polynomial') && (skill.includes('identity') || skill.includes('coefficient') || skill.includes('factor') || skill.includes('remainder')))) {
    return {
      tool: 'Best with: Algebra',
      approach: 'Use coefficient matching (expand and equate like powers of x) or strategic substitution (plug in x = 0, 1, −1, or apply the Remainder Theorem P(c) = remainder).'
    };
  }
  if (skill.includes('exponential') || skill.includes('compound') || skill.includes('decay') || skill.includes('asymptote')) {
    return {
      tool: 'Best with: Hybrid (Algebra + Desmos)',
      approach: 'Identify the base model y = a·b^(t/k) + c: y = c is the horizontal asymptote, a + c is the y-intercept at t = 0, and b is the growth/decay factor every k units of time.'
    };
  }
  if (domain === 'Geometry and Trigonometry' && (skill.includes('trig') || /\b(sin|cos|tan)\b/.test(stemText))) {
    return {
      tool: 'Best with: Algebra / Trig',
      approach: 'Label opposite, adjacent, and hypotenuse relative to the reference angle, and check for the complementary-angle identity sin(θ) = cos(90° − θ) or special right triangles (30-60-90, 45-45-90).'
    };
  }
  if (domain === 'Geometry and Trigonometry' && (skill.includes('similar') || skill.includes('congruen') || skill.includes('triangle') || skill.includes('bow-tie'))) {
    return {
      tool: 'Best with: Geometry',
      approach: 'Match corresponding vertices by equal angles (vertical, alternate interior, or right angles) before writing side ratios; ignore extraneous measurements not needed for the ratio.'
    };
  }
  if (domain === 'Geometry and Trigonometry' && (skill.includes('volume') || skill.includes('surface area') || skill.includes('pyramid') || skill.includes('cone') || skill.includes('cylinder') || skill.includes('frustum') || skill.includes('prism') || skill.includes('sphere'))) {
    return {
      tool: 'Best with: Geometry',
      approach: 'Write the exact 3D formula first, link height/slant height/radius with the Pythagorean theorem if needed, and apply scaling rules: length × k → area × k², volume × k³.'
    };
  }
  if (skill.includes('margin of error') || skill.includes('confidence interval')) {
    return {
      tool: 'Best with: Conceptual Data',
      approach: 'Form the plausible population interval as sample estimate ± margin of error. A confidence interval applies to the true population parameter, not individual subjects or guaranteed future samples.'
    };
  }
  if (skill.includes('standard deviation') || skill.includes('mean') || skill.includes('median') || skill.includes('data')) {
    return {
      tool: 'Best with: Algebra / Data',
      approach: 'Use Sum = Mean × Count to convert averages into exact sums. Adding +c shifts mean/median by +c without changing standard deviation; multiplying by k scales both by |k|.'
    };
  }
  if (skill.includes('probability') || skill.includes('two-way') || skill.includes('conditional')) {
    return {
      tool: 'Best with: Table Filtering',
      approach: 'Read the conditioning phrase (“given that…”, “from those that…”) first—that phrase defines your denominator; the numerator is the intersection inside that restricted group.'
    };
  }
  if (skill.includes('sampling') || skill.includes('inference') || skill.includes('study')) {
    return {
      tool: 'Best with: Study Design',
      approach: 'Check two rules: random selection allows generalizing to the sampled population; random assignment to treatment/control is required to establish cause and effect.'
    };
  }
  if (skill.includes('percent') || skill.includes('rate') || skill.includes('ratio') || skill.includes('unit') || skill.includes('scaling')) {
    return {
      tool: 'Best with: Algebra',
      approach: 'Express successive percent changes multiplicatively ((1 + r/100)(1 − s/100)) rather than adding percentages, and cancel units explicitly when converting area (u²) or volume (u³).'
    };
  }
  if (skill.includes('quadratic') || skill.includes('parabola') || skill.includes('vertex')) {
    return {
      tool: 'Best with: Hybrid (Algebra + Desmos)',
      approach: 'Use vertex form f(x) = a(x − h)² + k for extrema or factored form a(x − r₁)(x − r₂) with vertex halfway at h = (r₁ + r₂)/2. Check the sign of a for minimum vs. maximum.'
    };
  }
  if (skill.includes('absolute value') || skill.includes('inequalit')) {
    return {
      tool: 'Best with: Algebra',
      approach: 'Split |u| < c into −c < u < c and |u| > c into outer rays, or add linear inequalities directly toward the target expression (x + y). Always check strict (<) vs. inclusive (≤) integer bounds.'
    };
  }
  if (domain === 'Algebra') {
    return {
      tool: 'Best with: Algebra / Desmos',
      approach: 'Translate the constraints into linear equations or inequalities, isolate the target expression directly when possible, and verify units and domain endpoints.'
    };
  }
  if (domain === 'Advanced Math') {
    return {
      tool: 'Best with: Hybrid (Algebra + Desmos)',
      approach: 'Look for algebraic structure (factoring, substitution, symmetry, or function composition) before expanding, and check domain restrictions on every final value.'
    };
  }
  if (domain === 'Problem-Solving and Data Analysis') {
    return {
      tool: 'Best with: Data / Desmos',
      approach: 'Anchor on exact definitions (weighted sums, multiplicative factors, restricted denominators, or regression slope/intercept meaning) and confirm what quantity the stem asks for.'
    };
  }
  return {
    tool: 'Best with: Geometry / Desmos',
    approach: 'Annotate all given lengths, angles, and coordinates, identify hidden right or similar triangles, and double-check whether the stem asks for a side, perimeter, area, angle, or ratio.'
  };
}

function buildTeacherSolutionPanelHtml(q) {
  const info = getMathApproachInfo(q);
  let answerHtml = '';
  if (q.type === 'mc' && Array.isArray(q.choices)) {
    const ch = q.choices.find(c => c.label === q.key);
    answerHtml = `
      <span class="teacher-answer-label">Correct Answer</span>
      <span class="teacher-answer-key">${escapeHtml(q.key)}</span>
      ${ch ? `<span class="teacher-answer-alt">(${ch.html})</span>` : ''}
    `;
  } else {
    const alts = Array.isArray(q.acceptedAnswers)
      ? [...new Set(q.acceptedAnswers)].filter(a => a !== q.key)
      : [];
    answerHtml = `
      <span class="teacher-answer-label">Correct Answer (SPR)</span>
      <span class="teacher-answer-key">${escapeHtml(q.key)}</span>
      ${alts.length ? `<span class="teacher-answer-alt">Also accepted: ${alts.map(a => `<code>${escapeHtml(a)}</code>`).join(', ')}</span>` : ''}
    `;
  }

  return `
    <aside id="teacherSolutionPanel" class="teacher-solution-panel" aria-label="Teacher solution and approach">
      <div class="teacher-panel-top">
        <div class="teacher-panel-meta">
          <span class="teacher-tag">Teacher</span>
          <span class="teacher-tool-pill">${escapeHtml(info.tool)}</span>
          <span class="teacher-skill-label">${escapeHtml(q.domain)} &bull; ${escapeHtml(q.skill)}</span>
        </div>
        <button type="button" id="openTeacherPlaybookBtn" class="teacher-playbook-trigger">Band-7 Playbook</button>
      </div>
      <div class="teacher-answer-row">${answerHtml}</div>
      <div class="teacher-block">
        <div class="teacher-block-title">Correct Approach</div>
        <div>${escapeHtml(info.approach)}</div>
      </div>
      <div class="teacher-block">
        <div class="teacher-block-title">Step-by-Step Solution</div>
        <div>${q.explanation}</div>
      </div>
    </aside>
  `;
}

function buildQuestionCardHtml(q, ms) {
  const mod = getCurrentModule();
  const isMath = Boolean(mod && mod.section === 'Math');
  const isFlagged = Boolean(ms.flagged[q.number]);
  const selectedAns = ms.answers[q.number] ?? '';
  const eliminatedMap = ms.eliminated[q.number] || {};
  const isTeacherOpen = isMath && state.teacherPanelKey === getCurrentTeacherKey(q);

  const bookmarkIcon = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
    </svg>
  `;

  let answerBlock = '';
  if (q.type === 'mc') {
    answerBlock = `
      <div class="choices-list" role="radiogroup" aria-label="Answer choices">
        ${q.choices
          .map(ch => {
            const isSel = selectedAns === ch.label;
            const isElim = Boolean(eliminatedMap[ch.label]);
            return `
              <div class="choice-row">
                <button
                  type="button"
                  class="choice-card ${isSel ? 'selected' : ''} ${isElim ? 'eliminated' : ''}"
                  data-choice="${ch.label}"
                  role="radio"
                  aria-checked="${isSel}"
                >
                  <span class="choice-letter">${ch.label}</span>
                  <span class="choice-text">${ch.html}</span>
                </button>
                ${
                  state.eliminatorMode
                    ? `<button type="button" class="eliminate-btn ${isElim ? 'is-eliminated' : ''}" data-eliminate="${ch.label}" title="${isElim ? 'Undo eliminate' : 'Cross out option ' + ch.label}">
                        ${isElim ? 'Undo' : ch.label}
                      </button>`
                    : ''
                }
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  } else {
    const previewHtml = formatSprPreview(selectedAns);
    answerBlock = `
      <div class="spr-input-group">
        <label class="spr-input-label" for="sprAnswerInput">Your Answer</label>
        <input
          id="sprAnswerInput"
          class="spr-input"
          type="text"
          inputmode="decimal"
          autocomplete="off"
          placeholder="Enter answer"
          value="${escapeHtml(selectedAns)}"
        >
        <div id="sprErrorMsg" class="spr-error-msg"></div>
        <div class="spr-preview-box">
          <span class="spr-preview-label">Answer Preview:</span>
          <span id="sprPreviewVal" class="spr-preview-val">${previewHtml}</span>
        </div>
      </div>
    `;
  }

  return `
    <div class="q-header-strip">
      <div class="q-header-left">
        <div class="q-num-badge">${q.number}</div>
        <button type="button" id="markReviewBtn" class="mark-review-btn ${isFlagged ? 'marked' : ''}">
          ${bookmarkIcon}
          <span>${isFlagged ? 'Marked for Review' : 'Mark for Review'}</span>
        </button>
      </div>
      <div class="q-header-right">
        ${
          isMath
            ? `<button type="button" id="teacherToggleBtn" class="teacher-secret-btn ${isTeacherOpen ? 'active' : ''}" aria-expanded="${isTeacherOpen}" aria-controls="teacherPanelHost" title="Teacher solution and approach">Teacher</button>`
            : ''
        }
        ${
          q.type === 'mc'
            ? `<button type="button" id="abcToggleBtn" class="abc-toggle-btn ${state.eliminatorMode ? 'active' : ''}" title="Toggle answer choice eliminator">ABC</button>`
            : ''
        }
      </div>
    </div>
    <div class="q-stem">${q.stem}</div>
    ${answerBlock}
    ${isMath ? `<div id="teacherPanelHost">${isTeacherOpen ? buildTeacherSolutionPanelHtml(q) : ''}</div>` : ''}
  `;
}

function formatSprPreview(val) {
  const s = String(val || '').trim();
  if (!s) return '<span style="color:var(--bb-muted);font-weight:400;font-size:0.9rem;">—</span>';
  if (s.includes('/')) {
    const parts = s.split('/');
    if (parts.length === 2 && parts[0] !== '' && parts[1] !== '') {
      const neg = parts[0].startsWith('-');
      const num = neg ? parts[0].slice(1) : parts[0];
      return `<span class="math">${neg ? '&minus;' : ''}<span class="frac"><span class="num">${escapeHtml(num)}</span><span class="den">${escapeHtml(parts[1])}</span></span></span>`;
    }
  }
  return `<span class="math">${escapeHtml(s.replace('-', '−'))}</span>`;
}

function validateSprEntry(raw) {
  if (raw === '') return { valid: true, msg: '' };
  if (!/^-?[0-9./]*$/.test(raw)) {
    return { valid: false, msg: 'Use only digits, a decimal point (.), a slash (/), or a leading minus (-).' };
  }
  const maxLen = raw.startsWith('-') ? 6 : 5;
  if (raw.length > maxLen) {
    return { valid: false, msg: `Maximum ${maxLen} characters allowed (${raw.startsWith('-') ? 'including minus sign' : 'for positive answers'}).` };
  }
  if ((raw.match(/\//g) || []).length > 1) {
    return { valid: false, msg: 'Only one fraction slash (/) is allowed.' };
  }
  if ((raw.match(/\./g) || []).length > 1) {
    return { valid: false, msg: 'Only one decimal point (.) is allowed.' };
  }
  if (raw.includes('/') && raw.includes('.')) {
    return { valid: false, msg: 'Cannot combine decimals and fractions.' };
  }
  return { valid: true, msg: '' };
}

function updateQuestionCardUi(q, ms) {
  const isFlagged = Boolean(ms.flagged[q.number]);
  const selectedAns = ms.answers[q.number] ?? '';
  const eliminatedMap = ms.eliminated[q.number] || {};

  const markBtn = document.getElementById('markReviewBtn');
  if (markBtn) {
    markBtn.classList.toggle('marked', isFlagged);
    const labelSpan = markBtn.querySelector('span');
    if (labelSpan) labelSpan.textContent = isFlagged ? 'Marked for Review' : 'Mark for Review';
  }

  if (q.type === 'mc') {
    document.querySelectorAll('[data-choice]').forEach(btn => {
      const label = btn.dataset.choice;
      const isSel = selectedAns === label;
      const isElim = Boolean(eliminatedMap[label]);
      btn.classList.toggle('selected', isSel);
      btn.classList.toggle('eliminated', isElim);
      btn.setAttribute('aria-checked', String(isSel));
    });
    document.querySelectorAll('[data-eliminate]').forEach(btn => {
      const label = btn.dataset.eliminate;
      const isElim = Boolean(eliminatedMap[label]);
      btn.classList.toggle('is-eliminated', isElim);
      btn.title = isElim ? 'Undo eliminate' : 'Cross out option ' + label;
      btn.textContent = isElim ? 'Undo' : label;
    });
  }
}

function rerenderQuestionCard(q, ms) {
  const container = document.getElementById('rightPane') || document.querySelector('#examWorkspace .bb-pane-single');
  if (!container) {
    renderActiveQuestion();
    return;
  }
  const prevScrollTop = container.scrollTop;
  container.innerHTML = buildQuestionCardHtml(q, ms);
  container.scrollTop = prevScrollTop;
  bindQuestionInteractions(q, ms);
}

function bindQuestionInteractions(q, ms) {
  const markBtn = document.getElementById('markReviewBtn');
  if (markBtn) {
    markBtn.addEventListener('click', () => {
      ms.flagged[q.number] = !ms.flagged[q.number];
      if (!ms.flagged[q.number]) delete ms.flagged[q.number];
      saveState();
      updateQuestionCardUi(q, ms);
    });
  }

  const abcBtn = document.getElementById('abcToggleBtn');
  if (abcBtn) {
    abcBtn.addEventListener('click', () => {
      state.eliminatorMode = !state.eliminatorMode;
      rerenderQuestionCard(q, ms);
    });
  }

  const bindPlaybookTrigger = () => {
    const playbookBtn = document.getElementById('openTeacherPlaybookBtn');
    if (playbookBtn) {
      playbookBtn.addEventListener('click', () => {
        const overlay = document.getElementById('teacherPlaybookOverlay');
        if (overlay) {
          overlay.classList.remove('hidden');
          document.getElementById('closeTeacherPlaybookBtn')?.focus();
        }
      });
    }
  };
  bindPlaybookTrigger();

  const teacherBtn = document.getElementById('teacherToggleBtn');
  if (teacherBtn) {
    teacherBtn.addEventListener('click', () => {
      const key = getCurrentTeacherKey(q);
      const willOpen = state.teacherPanelKey !== key;
      state.teacherPanelKey = willOpen ? key : null;
      teacherBtn.classList.toggle('active', willOpen);
      teacherBtn.setAttribute('aria-expanded', String(willOpen));
      const host = document.getElementById('teacherPanelHost');
      if (host) {
        host.innerHTML = willOpen ? buildTeacherSolutionPanelHtml(q) : '';
        if (willOpen) {
          bindPlaybookTrigger();
          host.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    });
  }

  // Choice clicks (in-place update preserves left-pane scroll, SVG, and text selection)
  document.querySelectorAll('[data-choice]').forEach(btn => {
    btn.addEventListener('click', () => {
      const label = btn.dataset.choice;
      if (ms.eliminated[q.number] && ms.eliminated[q.number][label]) {
        delete ms.eliminated[q.number][label];
      }
      ms.answers[q.number] = label;
      saveState();
      updateQuestionCardUi(q, ms);
    });
  });

  // Eliminate clicks
  document.querySelectorAll('[data-eliminate]').forEach(btn => {
    btn.addEventListener('click', () => {
      const label = btn.dataset.eliminate;
      if (!ms.eliminated[q.number]) ms.eliminated[q.number] = {};
      if (ms.eliminated[q.number][label]) {
        delete ms.eliminated[q.number][label];
      } else {
        ms.eliminated[q.number][label] = true;
        if (ms.answers[q.number] === label) {
          delete ms.answers[q.number];
        }
      }
      saveState();
      updateQuestionCardUi(q, ms);
    });
  });

  // SPR Input
  const sprInput = document.getElementById('sprAnswerInput');
  if (sprInput) {
    sprInput.addEventListener('input', () => {
      const raw = sprInput.value.trim();
      const check = validateSprEntry(raw);
      const errEl = document.getElementById('sprErrorMsg');
      const prevEl = document.getElementById('sprPreviewVal');

      if (!check.valid) {
        sprInput.classList.add('invalid');
        errEl.textContent = check.msg;
      } else {
        sprInput.classList.remove('invalid');
        errEl.textContent = '';
        if (raw === '') {
          delete ms.answers[q.number];
        } else {
          ms.answers[q.number] = raw;
        }
        saveState();
      }
      prevEl.innerHTML = formatSprPreview(raw);
    });
  }
}

function bindHighlightTools(q, ms) {
  const area = document.getElementById('passageEditableArea');
  const noteInput = document.getElementById('questionNoteInput');

  if (noteInput) {
    noteInput.addEventListener('input', () => {
      ms.notes[q.number] = noteInput.value;
      scheduleNoteSave();
    });
    noteInput.addEventListener('blur', flushPendingSave);
  }

  document.querySelectorAll('[data-hl-color]').forEach(btn => {
    btn.addEventListener('mousedown', e => {
      e.preventDefault(); // preserve text selection
    });
    btn.addEventListener('click', () => {
      const color = btn.dataset.hlColor;
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || !sel.rangeCount) return;
      const range = sel.getRangeAt(0);
      if (!area.contains(range.commonAncestorContainer)) return;

      const span = document.createElement('mark');
      span.className = `hl-mark-${color}`;
      try {
        range.surroundContents(span);
        sel.removeAllRanges();
        ms.highlights[q.number] = area.innerHTML;
        saveState();
      } catch {
        // Fallback for selections spanning multiple elements
        const text = range.toString();
        if (text.trim()) {
          const frag = range.extractContents();
          span.appendChild(frag);
          range.insertNode(span);
          sel.removeAllRanges();
          ms.highlights[q.number] = area.innerHTML;
          saveState();
        }
      }
    });
  });

  const clearBtn = document.getElementById('clearHighlightsBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      delete ms.highlights[q.number];
      saveState();
      renderActiveQuestion();
    });
  }
}

function bindPaneResizer() {
  const resizer = document.getElementById('paneResizer');
  const leftPane = document.getElementById('leftPane');
  const ws = document.getElementById('examWorkspace');
  if (!resizer || !leftPane || !ws) return;

  resizer.addEventListener('mousedown', e => {
    e.preventDefault();
    paneDragState.dragging = true;
    paneDragState.resizer = resizer;
    paneDragState.leftPane = leftPane;
    paneDragState.ws = ws;
    resizer.classList.add('dragging');
    document.body.style.cursor = 'col-resize';
  });
}

// ============================================================================
// FOOTER CONTROLS & QUESTION MAP
// ============================================================================
function renderFooterControls() {
  const mod = getCurrentModule();
  const qTriggerText = document.getElementById('qmapTriggerText');
  const backBtn = document.getElementById('backBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (state.inModuleReview) {
    qTriggerText.textContent = `Review Page (${mod.shortTitle})`;
    backBtn.disabled = false;
    backBtn.textContent = 'Back';
    const isLastModule = state.currentModuleIdx === getModules().length - 1;
    nextBtn.textContent = isLastModule ? 'Finish & Score Exam' : 'Next Module';
  } else {
    qTriggerText.textContent = `Question ${state.currentQuestionIdx + 1} of ${mod.totalQuestions}`;
    backBtn.disabled = state.currentQuestionIdx === 0;
    backBtn.textContent = 'Back';
    nextBtn.textContent = 'Next';
  }
}

function renderQuestionMapGrid(containerEl) {
  const mod = getCurrentModule();
  const ms = getCurrentModState();

  const flagSvg = `
    <svg class="tile-flag" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
    </svg>
  `;

  containerEl.innerHTML = mod.questions
    .map((q, idx) => {
      const answered = ms.answers[q.number] !== undefined && String(ms.answers[q.number]).trim() !== '';
      const flagged = Boolean(ms.flagged[q.number]);
      const isCurr = !state.inModuleReview && idx === state.currentQuestionIdx;
      return `
        <button
          type="button"
          class="qmap-tile ${answered ? 'answered' : ''} ${isCurr ? 'current' : ''}"
          data-jump-q="${idx}"
          title="Question ${q.number}${answered ? ' (Answered)' : ' (Unanswered)'}${flagged ? ' (For Review)' : ''}"
        >
          ${q.number}
          ${flagged ? flagSvg : ''}
        </button>
      `;
    })
    .join('');

  containerEl.querySelectorAll('[data-jump-q]').forEach(tile => {
    tile.addEventListener('click', () => {
      state.inModuleReview = false;
      state.currentQuestionIdx = Number(tile.dataset.jumpQ);
      closeAllPopovers();
      renderExamShell();
    });
  });
}

// ============================================================================
// CHECK YOUR WORK (END OF MODULE REVIEW PAGE)
// ============================================================================
function renderModuleReviewPage() {
  state.teacherPanelKey = null;
  const mod = getCurrentModule();
  const ms = getCurrentModState();

  document.getElementById('examWorkspace').classList.add('hidden');
  const rev = document.getElementById('moduleReviewScreen');
  rev.classList.remove('hidden');

  const answeredCount = mod.questions.filter(
    q => ms.answers[q.number] !== undefined && String(ms.answers[q.number]).trim() !== ''
  ).length;
  const unansweredCount = mod.totalQuestions - answeredCount;
  const flaggedCount = Object.keys(ms.flagged).length;

  rev.innerHTML = `
    <div class="review-module-card">
      <h2 class="review-module-title">Check Your Work</h2>
      <p class="review-module-sub">
        On test day, you won&rsquo;t be able to move on to the next module until time expires. Here, click any question below to revisit it, or click <strong>${state.currentModuleIdx === getModules().length - 1 ? 'Finish &amp; Score Exam' : 'Next Module'}</strong> when ready.
      </p>

      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding-bottom:14px;border-bottom:1px solid var(--bb-border-subtle);">
        <strong style="color:var(--bb-navy);">${mod.title}</strong>
        <div class="qmap-legend" style="margin:0;">
          <span class="qmap-legend-item"><span class="legend-dot answered"></span>Answered (${answeredCount})</span>
          <span class="qmap-legend-item"><span class="legend-dot unanswered"></span>Unanswered (${unansweredCount})</span>
          <span class="qmap-legend-item"><span class="legend-dot flagged"></span>For Review (${flaggedCount})</span>
        </div>
      </div>

      <div id="reviewPageGrid" class="review-grid-large"></div>

      ${
        unansweredCount > 0
          ? `<div style="background:var(--bb-amber-soft);color:#92400e;padding:12px 16px;border-radius:8px;font-size:0.86rem;margin-bottom:16px;">
               You have <strong>${unansweredCount}</strong> unanswered ${unansweredCount === 1 ? 'question' : 'questions'} in this module. On the Digital SAT there is no penalty for guessing.
             </div>`
          : ''
      }
    </div>
  `;

  renderQuestionMapGrid(document.getElementById('reviewPageGrid'));
}

function completeCurrentModule(autoExpired = false) {
  const modules = getModules();
  const ms = getCurrentModState();
  if (!ms) return;
  ms.completed = true;
  saveState();

  if (autoExpired) {
    alert(`Time has expired for ${getCurrentModule().title}. Advancing automatically.`);
  }

  // After RW Module 2 (idx 1) -> show 10-minute Break before Math Module 1 (idx 2)
  if (state.currentModuleIdx === 1 && modules.length > 2) {
    showView('break');
  } else if (state.currentModuleIdx < modules.length - 1) {
    launchModule(state.currentModuleIdx + 1, 0);
  } else {
    showView('score');
  }
}

// ============================================================================
// GRADING & OFFICIAL-STYLE SCALED SCORING (400–1600)
// ============================================================================
function parseNumericValue(str) {
  const s = String(str || '').trim();
  if (!s) return NaN;
  if (s.includes('/')) {
    const parts = s.split('/');
    if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) return NaN;
    const n = Number(parts[0]);
    const d = Number(parts[1]);
    if (!Number.isFinite(n) || !Number.isFinite(d) || d === 0) return NaN;
    return n / d;
  }
  const v = Number(s);
  return Number.isFinite(v) ? v : NaN;
}

function isQuestionCorrect(q, userAnswer) {
  if (userAnswer === undefined || String(userAnswer).trim() === '') return false;
  if (q.type === 'mc') {
    return String(userAnswer).trim().toUpperCase() === q.key;
  }
  const userTrim = String(userAnswer).trim();
  if (q.acceptedAnswers && q.acceptedAnswers.includes(userTrim)) return true;
  const userNum = parseNumericValue(userTrim);
  const keyNum = parseNumericValue(q.key);
  if (Number.isFinite(userNum) && Number.isFinite(keyNum)) {
    return Math.abs(userNum - keyNum) < 1e-4;
  }
  return false;
}

function computeSectionScaledScore(scoredCorrect, scoredTotal) {
  if (scoredTotal === 0) return 200;
  const pct = scoredCorrect / scoredTotal;
  // Realistic Digital SAT Upper-Tier curve (200–800 rounded to nearest 10)
  const rawScaled = 200 + Math.round((pct * 600) / 10) * 10;
  return Math.min(800, Math.max(200, rawScaled));
}

function computeFullScoreSummary(exam = getActiveExam(), moduleStates = state.modules) {
  const summary = {
    rw: { scoredCorrect: 0, scoredTotal: 0, pretestCorrect: 0, pretestTotal: 0, domains: {} },
    math: { scoredCorrect: 0, scoredTotal: 0, pretestCorrect: 0, pretestTotal: 0, domains: {} },
    allItems: []
  };

  const modules = exam && Array.isArray(exam.modules) ? exam.modules : [];
  const states = moduleStates && typeof moduleStates === 'object' ? moduleStates : {};

  modules.forEach(mod => {
    const ms = states[mod.id] || createDefaultModuleState(mod);
    const answers = ms.answers || {};
    const flaggedMap = ms.flagged || {};
    const bucket = mod.section === 'Math' ? summary.math : summary.rw;

    (mod.questions || []).forEach(q => {
      const userAns = answers[q.number] ?? '';
      const answered = String(userAns).trim() !== '';
      const correct = answered && isQuestionCorrect(q, userAns);
      const flagged = Boolean(flaggedMap[q.number]);

      if (q.pretest) {
        bucket.pretestTotal += 1;
        if (correct) bucket.pretestCorrect += 1;
      } else {
        bucket.scoredTotal += 1;
        if (correct) bucket.scoredCorrect += 1;
      }

      if (!bucket.domains[q.domain]) {
        bucket.domains[q.domain] = { correct: 0, total: 0 };
      }
      bucket.domains[q.domain].total += 1;
      if (correct) bucket.domains[q.domain].correct += 1;

      summary.allItems.push({
        module: mod,
        question: q,
        userAns,
        answered,
        correct,
        flagged
      });
    });
  });

  summary.rw.scaled = computeSectionScaledScore(summary.rw.scoredCorrect, summary.rw.scoredTotal);
  summary.math.scaled = computeSectionScaledScore(summary.math.scoredCorrect, summary.math.scoredTotal);
  summary.totalScaled = summary.rw.scaled + summary.math.scaled;
  summary.total = summary.totalScaled;
  return summary;
}

// ============================================================================
// SCORE REPORT & QUESTION-BY-QUESTION REVIEW UI
// ============================================================================
function renderScoreReport() {
  const exam = getActiveExam();
  const main = document.getElementById('scoreMain');
  const scoreHeaderSubtitle = document.getElementById('scoreHeaderSubtitle');

  if (!exam) {
    if (scoreHeaderSubtitle) scoreHeaderSubtitle.textContent = 'Score Report & Answer Review';
    if (main) {
      main.innerHTML = '<div style="text-align:center;padding:48px;color:var(--bb-muted);">No active exam loaded.</div>';
    }
    return;
  }

  if (scoreHeaderSubtitle) {
    scoreHeaderSubtitle.textContent = `${exam.title} \u2022 Score Report & Answer Review`;
  }

  const modules = getModules();
  const totals = computeExamTotals(exam);
  const s = computeFullScoreSummary(exam, state.modules);

  const rwPct = s.rw.scoredTotal > 0 ? Math.round((s.rw.scoredCorrect / s.rw.scoredTotal) * 100) : 0;
  const mathPct = s.math.scoredTotal > 0 ? Math.round((s.math.scoredCorrect / s.math.scoredTotal) * 100) : 0;

  const pretestSummary = modules
    .map(mod => {
      const qs = (mod.questions || []).filter(q => q.pretest);
      if (!qs.length) return null;
      const prefix = mod.section === 'Math' ? 'Math' : 'RW';
      return `${prefix} M${mod.moduleNumber} ${qs.map(q => `Q${q.number}`).join(', ')}`;
    })
    .filter(Boolean)
    .join(' \u2022 ');

  const buildDomainRows = domainsObj =>
    Object.entries(domainsObj)
      .map(([name, d]) => {
        const pct = d.total > 0 ? Math.round((d.correct / d.total) * 100) : 0;
        return `
          <div class="domain-row">
            <div class="domain-row-top">
              <span>${name}</span>
              <span class="domain-row-stat">${d.correct}/${d.total} (${pct}%)</span>
            </div>
            <div class="score-bar-track">
              <div class="score-bar-fill" style="width:${pct}%;"></div>
            </div>
          </div>
        `;
      })
      .join('');

  main.innerHTML = `
    <div class="score-report-header">
      <h1 class="score-report-heading">${escapeHtml(exam.title)} &bull; Score Report</h1>
    </div>

    <section class="score-hero-grid">
      <div class="score-total-card">
        <div>
          <div class="score-eyebrow">Estimated Total SAT Score</div>
          <div class="score-big-num">${s.totalScaled}</div>
          <div class="score-scale-note">Scale: 400 &ndash; 1600 (Scored items only)</div>
        </div>
        <div style="margin-top:20px;padding-top:14px;border-top:1px solid rgba(255,255,255,0.16);font-size:0.82rem;color:#cbd5e1;">
          Unscored Pretest Items: ${s.rw.pretestCorrect + s.math.pretestCorrect}/${s.rw.pretestTotal + s.math.pretestTotal} correct${pretestSummary ? ` (${escapeHtml(pretestSummary)})` : ''}
        </div>
      </div>

      <div class="section-scores-card">
        <div class="section-score-col">
          <div>
            <div class="score-eyebrow" style="color:var(--bb-blue);">Reading and Writing</div>
            <div class="section-score-num">${s.rw.scaled}</div>
            <div style="font-size:0.84rem;color:var(--bb-muted);">200 &ndash; 800 scale</div>
          </div>
          <div>
            <div class="score-bar-track">
              <div class="score-bar-fill" style="width:${rwPct}%;"></div>
            </div>
            <div style="font-size:0.84rem;color:var(--bb-ink-secondary);font-weight:600;">
              ${s.rw.scoredCorrect} / ${s.rw.scoredTotal} scored correct (${rwPct}%)
            </div>
          </div>
        </div>

        <div class="section-score-col">
          <div>
            <div class="score-eyebrow" style="color:var(--bb-blue);">Math</div>
            <div class="section-score-num">${s.math.scaled}</div>
            <div style="font-size:0.84rem;color:var(--bb-muted);">200 &ndash; 800 scale</div>
          </div>
          <div>
            <div class="score-bar-track">
              <div class="score-bar-fill" style="width:${mathPct}%;"></div>
            </div>
            <div style="font-size:0.84rem;color:var(--bb-ink-secondary);font-weight:600;">
              ${s.math.scoredCorrect} / ${s.math.scoredTotal} scored correct (${mathPct}%)
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="domain-grid">
      <div class="domain-card">
        <h3>Reading and Writing Domain Performance</h3>
        ${buildDomainRows(s.rw.domains)}
      </div>
      <div class="domain-card">
        <h3>Math Domain Performance</h3>
        ${buildDomainRows(s.math.domains)}
      </div>
    </section>

    <section class="review-panel">
      <div class="review-filters">
        <div class="filter-pills" id="reviewFilterPills">
          <button class="filter-pill ${state.reviewFilter === 'all' ? 'active' : ''}" data-filter="all">All (${totals.totalQuestions})</button>
          <button class="filter-pill ${state.reviewFilter === 'incorrect' ? 'active' : ''}" data-filter="incorrect">Incorrect &amp; Omitted</button>
          <button class="filter-pill ${state.reviewFilter === 'flagged' ? 'active' : ''}" data-filter="flagged">Marked for Review</button>
          <button class="filter-pill ${state.reviewFilter === 'pretest' ? 'active' : ''}" data-filter="pretest">Pretest Items (${totals.pretestCount})</button>
          ${modules.map(
            m => `<button class="filter-pill ${state.reviewFilter === m.id ? 'active' : ''}" data-filter="${escapeHtml(m.id)}">${escapeHtml(m.shortTitle)}</button>`
          ).join('')}
        </div>
      </div>
      <div id="reviewItemList" class="review-item-list"></div>
    </section>
  `;

  lastScoreItems = s.allItems;

  const pillsWrap = document.getElementById('reviewFilterPills');
  if (pillsWrap) {
    pillsWrap.addEventListener('click', e => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      state.reviewFilter = btn.dataset.filter;
      pillsWrap.querySelectorAll('[data-filter]').forEach(p => {
        p.classList.toggle('active', p === btn);
      });
      renderReviewItemList(lastScoreItems);
    });
  }

  const listEl = document.getElementById('reviewItemList');
  if (listEl) {
    listEl.addEventListener('click', e => {
      const row = e.target.closest('[data-review-idx]');
      if (!row) return;
      openReviewDetailModal(Number(row.dataset.reviewIdx));
    });
  }

  renderReviewItemList(lastScoreItems);
}

function renderReviewItemList(allItems) {
  const filtered = allItems.filter(item => {
    if (state.reviewFilter === 'all') return true;
    if (state.reviewFilter === 'incorrect') return !item.correct;
    if (state.reviewFilter === 'flagged') return item.flagged;
    if (state.reviewFilter === 'pretest') return item.question.pretest;
    return item.module.id === state.reviewFilter;
  });

  state.reviewFilteredList = filtered;
  const listEl = document.getElementById('reviewItemList');

  if (!filtered.length) {
    listEl.innerHTML = `<div style="text-align:center;padding:32px;color:var(--bb-muted);">No questions match this filter.</div>`;
    return;
  }

  listEl.innerHTML = filtered
    .map((item, idx) => {
      const q = item.question;
      const statusClass = !item.answered ? 'omitted' : item.correct ? 'correct' : 'incorrect';
      const statusLabel = !item.answered ? 'Omitted' : item.correct ? 'Correct' : 'Incorrect';
      return `
        <div class="review-row" data-review-idx="${idx}">
          <span class="status-badge ${statusClass}">${statusLabel}</span>
          <div style="min-width:0;">
            <div style="font-weight:700;color:var(--bb-navy);font-size:0.92rem;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span>${escapeHtml(item.module.shortTitle)} &bull; Q${q.number}</span>
              <span style="font-weight:500;color:var(--bb-muted);font-size:0.82rem;">${escapeHtml(q.domain)} &mdash; ${escapeHtml(q.skill)} (${escapeHtml(q.difficulty)})</span>
              ${q.pretest ? `<span class="status-badge pretest">Pretest</span>` : ''}
            </div>
            <div style="font-size:0.84rem;color:var(--bb-ink-secondary);margin-top:4px;">
              Your Answer: <strong>${item.answered ? escapeHtml(item.userAns) : '—'}</strong>
              &nbsp;&bull;&nbsp;
              Correct Answer: <strong style="color:var(--bb-green);">${escapeHtml(q.key)}</strong>
            </div>
          </div>
          <span style="font-size:0.82rem;font-weight:600;color:var(--bb-blue);">Review &rarr;</span>
        </div>
      `;
    })
    .join('');
}

function openReviewDetailModal(idx) {
  state.reviewActiveIdx = idx;
  const overlay = document.getElementById('reviewDetailOverlay');
  overlay.classList.remove('hidden');
  renderReviewDetailModal();
}

function renderReviewDetailModal() {
  const item = state.reviewFilteredList[state.reviewActiveIdx];
  if (!item) return;

  const { module: mod, question: q, userAns, answered, correct } = item;
  const isRW = mod.section === 'Reading and Writing';
  const hasLeft = isRW || Boolean(q.table) || Boolean(q.figure);

  document.getElementById('reviewDetailTitle').textContent =
    `${mod.title} — Question ${q.number} (${q.domain} • ${q.difficulty}${q.pretest ? ' • Unscored Pretest' : ''})`;

  document.getElementById('reviewPrevBtn').disabled = state.reviewActiveIdx === 0;
  document.getElementById('reviewNextBtn').disabled = state.reviewActiveIdx >= state.reviewFilteredList.length - 1;

  const body = document.getElementById('reviewDetailBody');
  body.classList.toggle('single-col', !hasLeft);

  let leftCol = '';
  if (isRW) {
    leftCol = `<div class="passage-container">${buildPassageContentHtml(q)}</div>`;
  } else {
    if (q.figure) leftCol += buildMathFigureHtml(q.figure);
    if (q.table) leftCol += `<div>${buildTableHtml(q.table)}</div>`;
  }

  let choicesHtml = '';
  if (q.type === 'mc') {
    choicesHtml = `
      <div class="choices-list">
        ${q.choices
          .map(ch => {
            let cls = '';
            if (ch.label === q.key) cls = 'review-correct';
            else if (answered && ch.label === userAns && !correct) cls = 'review-wrong';
            return `
              <div class="choice-card ${cls}" style="cursor:default;">
                <span class="choice-letter">${ch.label}</span>
                <span class="choice-text">${ch.html}</span>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  } else {
    choicesHtml = `
      <div style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:14px;">
        <div style="padding:12px 16px;border-radius:8px;border:1.5px solid ${correct ? 'var(--bb-green)' : 'var(--bb-red)'};background:${correct ? 'var(--bb-green-soft)' : 'var(--bb-red-soft)'};">
          <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--bb-muted);">Your Response</div>
          <div style="font-family:var(--font-mono);font-size:1.2rem;font-weight:700;margin-top:4px;">${answered ? escapeHtml(userAns) : 'Omitted'}</div>
        </div>
        <div style="padding:12px 16px;border-radius:8px;border:1.5px solid var(--bb-green);background:var(--bb-green-soft);">
          <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--bb-green);">Correct Key</div>
          <div style="font-family:var(--font-mono);font-size:1.2rem;font-weight:700;margin-top:4px;color:var(--bb-green);">${escapeHtml(q.key)}</div>
        </div>
      </div>
    `;
  }

  const rightCol = `
    <div>
      <div class="q-stem">${q.stem}</div>
      ${choicesHtml}
      <div class="explanation-box">
        <strong>Rationale &amp; Distractor Analysis:</strong><br>
        ${q.explanation}
      </div>
    </div>
  `;

  body.innerHTML = hasLeft ? `<div>${leftCol}</div>${rightCol}` : rightCol;
}

// ============================================================================
// GLOBAL EVENT WIRING
// ============================================================================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function applyDisplayPreferences() {
  document.body.classList.toggle('font-large', state.largeFont);
  document.body.classList.toggle('high-contrast', state.highContrast);
  document.getElementById('fontSizeStatus').textContent = state.largeFont ? 'On' : 'Off';
  document.getElementById('contrastStatus').textContent = state.highContrast ? 'On' : 'Off';
}

function bindGlobalEvents() {
  // Lobby buttons
  document.getElementById('timedModeToggle').addEventListener('change', e => {
    state.timedMode = e.target.checked;
    saveState();
  });

  document.getElementById('startFullTestBtn').addEventListener('click', () => {
    const modules = getModules();
    if (!modules.length) return;
    // Resume first incomplete module, or start Module 1
    const nextIncomplete = modules.findIndex(m => !(state.modules[m.id] && state.modules[m.id].completed));
    launchModule(nextIncomplete === -1 ? 0 : nextIncomplete, 0);
  });

  document.getElementById('viewScoreReportLobbyBtn').addEventListener('click', () => {
    showView('score');
  });

  document.getElementById('resetAllProgressBtn').addEventListener('click', () => {
    const exam = getActiveExam();
    if (!exam) return;
    if (!confirm(`Reset all saved answers for ${exam.title}?`)) return;
    state.modules = buildModuleStatesForExam(exam, null);
    saveState();
    renderLobby();
  });

  // Exam Header Controls
  document.getElementById('directionsBtn').addEventListener('click', e => {
    e.stopPropagation();
    const pop = document.getElementById('directionsPopover');
    const wasHidden = pop.classList.contains('hidden');
    closeAllPopovers();
    if (wasHidden) pop.classList.remove('hidden');
  });

  document.getElementById('closeDirectionsBtn').addEventListener('click', () => {
    document.getElementById('directionsPopover').classList.add('hidden');
  });

  document.getElementById('timerToggleBtn').addEventListener('click', () => {
    state.timerHidden = !state.timerHidden;
    renderTimerDisplay();
  });

  document.getElementById('toolHighlightBtn').addEventListener('click', () => {
    state.highlightMode = !state.highlightMode;
    document.getElementById('toolHighlightBtn').classList.toggle('active', state.highlightMode);
    if (!state.inModuleReview) renderActiveQuestion();
  });

  document.getElementById('toolCalcBtn').addEventListener('click', () => {
    const modal = document.getElementById('calcModal');
    const refModal = document.getElementById('refModal');
    const willOpen = modal.classList.contains('hidden');
    modal.classList.toggle('hidden', !willOpen);
    document.getElementById('toolCalcBtn').classList.toggle('active', willOpen);
    if (willOpen) {
      modal.style.zIndex = '82';
      refModal.style.zIndex = '80';
      if (window.bluebookCalc.isDocked) {
        document.getElementById('examWorkspace')?.classList.add('desmos-docked');
      }
      window.bluebookCalc.onOpen();
    } else {
      window.bluebookCalc.onClose();
    }
  });

  document.getElementById('closeCalcBtn').addEventListener('click', () => {
    document.getElementById('calcModal').classList.add('hidden');
    document.getElementById('toolCalcBtn').classList.remove('active');
    window.bluebookCalc.onClose();
  });

  document.getElementById('toolRefBtn').addEventListener('click', () => {
    const modal = document.getElementById('refModal');
    const calcModal = document.getElementById('calcModal');
    const willOpen = modal.classList.contains('hidden');
    modal.classList.toggle('hidden', !willOpen);
    document.getElementById('toolRefBtn').classList.toggle('active', willOpen);
    if (willOpen) {
      modal.style.zIndex = '82';
      calcModal.style.zIndex = '80';
    }
  });

  document.getElementById('closeRefBtn').addEventListener('click', () => {
    document.getElementById('refModal').classList.add('hidden');
    document.getElementById('toolRefBtn').classList.remove('active');
  });

  document.getElementById('toolMoreBtn').addEventListener('click', e => {
    e.stopPropagation();
    const pop = document.getElementById('morePopover');
    const wasHidden = pop.classList.contains('hidden');
    closeAllPopovers();
    if (wasHidden) pop.classList.remove('hidden');
  });

  document.getElementById('toggleFontSizeBtn').addEventListener('click', () => {
    state.largeFont = !state.largeFont;
    applyDisplayPreferences();
    saveState();
  });

  document.getElementById('toggleContrastBtn').addEventListener('click', () => {
    state.highContrast = !state.highContrast;
    applyDisplayPreferences();
    saveState();
  });

  document.getElementById('goToReviewFromMoreBtn').addEventListener('click', () => {
    closeAllPopovers();
    state.inModuleReview = true;
    renderExamShell();
  });

  document.getElementById('scoreExamNowBtn').addEventListener('click', () => {
    closeAllPopovers();
    const ms = getCurrentModState();
    if (ms) ms.completed = true;
    saveState();
    showView('score');
  });

  document.getElementById('exitToLobbyBtn').addEventListener('click', () => {
    saveState();
    showView('lobby');
  });

  // Footer Navigation
  document.getElementById('qmapTriggerBtn').addEventListener('click', e => {
    e.stopPropagation();
    const pop = document.getElementById('qmapPopover');
    const wasHidden = pop.classList.contains('hidden');
    closeAllPopovers();
    if (wasHidden) {
      document.getElementById('qmapTitle').textContent = getCurrentModule().title;
      renderQuestionMapGrid(document.getElementById('qmapGrid'));
      pop.classList.remove('hidden');
    }
  });

  document.getElementById('closeQmapBtn').addEventListener('click', () => {
    document.getElementById('qmapPopover').classList.add('hidden');
  });

  document.getElementById('qmapGoReviewBtn').addEventListener('click', () => {
    closeAllPopovers();
    state.inModuleReview = true;
    renderExamShell();
  });

  document.getElementById('backBtn').addEventListener('click', () => {
    closeAllPopovers();
    if (state.inModuleReview) {
      state.inModuleReview = false;
      state.currentQuestionIdx = getCurrentModule().totalQuestions - 1;
      renderExamShell();
    } else if (state.currentQuestionIdx > 0) {
      state.currentQuestionIdx -= 1;
      renderExamShell();
    }
  });

  document.getElementById('nextBtn').addEventListener('click', () => {
    closeAllPopovers();
    const mod = getCurrentModule();
    if (state.inModuleReview) {
      completeCurrentModule(false);
    } else if (state.currentQuestionIdx < mod.totalQuestions - 1) {
      state.currentQuestionIdx += 1;
      renderExamShell();
    } else {
      state.inModuleReview = true;
      renderExamShell();
    }
  });

  // Break screen buttons
  document.getElementById('resumeAfterBreakBtn').addEventListener('click', () => {
    launchModule(2, 0);
  });

  document.getElementById('breakToLobbyBtn').addEventListener('click', () => {
    showView('lobby');
  });

  // Score report buttons
  document.getElementById('scoreBackToLobbyBtn').addEventListener('click', () => {
    showView('lobby');
  });

  document.getElementById('closeReviewDetailBtn').addEventListener('click', () => {
    document.getElementById('reviewDetailOverlay').classList.add('hidden');
  });

  document.getElementById('reviewDetailOverlay').addEventListener('click', e => {
    if (e.target.id === 'reviewDetailOverlay') {
      document.getElementById('reviewDetailOverlay').classList.add('hidden');
    }
  });

  const closePlaybookBtn = document.getElementById('closeTeacherPlaybookBtn');
  if (closePlaybookBtn) {
    closePlaybookBtn.addEventListener('click', () => {
      document.getElementById('teacherPlaybookOverlay').classList.add('hidden');
    });
  }

  const playbookOverlay = document.getElementById('teacherPlaybookOverlay');
  if (playbookOverlay) {
    playbookOverlay.addEventListener('click', e => {
      if (e.target.id === 'teacherPlaybookOverlay') {
        playbookOverlay.classList.add('hidden');
      }
    });
  }

  document.getElementById('reviewPrevBtn').addEventListener('click', () => {
    if (state.reviewActiveIdx > 0) {
      state.reviewActiveIdx -= 1;
      renderReviewDetailModal();
    }
  });

  document.getElementById('reviewNextBtn').addEventListener('click', () => {
    if (state.reviewActiveIdx < state.reviewFilteredList.length - 1) {
      state.reviewActiveIdx += 1;
      renderReviewDetailModal();
    }
  });

  // Close popovers when clicking outside
  document.addEventListener('click', e => {
    if (!e.target.closest('.directions-popover') && !e.target.closest('#directionsBtn')) {
      document.getElementById('directionsPopover').classList.add('hidden');
    }
    if (!e.target.closest('.more-popover') && !e.target.closest('#toolMoreBtn')) {
      document.getElementById('morePopover').classList.add('hidden');
    }
    if (!e.target.closest('.qmap-popover') && !e.target.closest('#qmapTriggerBtn')) {
      document.getElementById('qmapPopover').classList.add('hidden');
    }
  });

  // Global split-pane drag handlers (bound once, preventing per-question listener leaks)
  window.addEventListener('mousemove', e => {
    if (!paneDragState.dragging || !paneDragState.ws || !paneDragState.leftPane) return;
    const rect = paneDragState.ws.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    state.leftPanePercent = Math.min(70, Math.max(30, pct));
    paneDragState.leftPane.style.flexBasis = `${state.leftPanePercent}%`;
  });

  window.addEventListener('mouseup', () => {
    if (!paneDragState.dragging) return;
    paneDragState.dragging = false;
    if (paneDragState.resizer) paneDragState.resizer.classList.remove('dragging');
    paneDragState.resizer = null;
    paneDragState.leftPane = null;
    paneDragState.ws = null;
    document.body.style.cursor = '';
  });

  window.addEventListener('beforeunload', flushPendingSave);

  // Keyboard shortcuts during exam & modal Escape handling
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const playbookOverlay = document.getElementById('teacherPlaybookOverlay');
      if (playbookOverlay && !playbookOverlay.classList.contains('hidden')) {
        playbookOverlay.classList.add('hidden');
        document.getElementById('openTeacherPlaybookBtn')?.focus();
        return;
      }
      const reviewOverlay = document.getElementById('reviewDetailOverlay');
      if (reviewOverlay && !reviewOverlay.classList.contains('hidden')) {
        reviewOverlay.classList.add('hidden');
        return;
      }
      closeAllPopovers();
      return;
    }

    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (state.view !== 'exam' || state.inModuleReview) return;
    const playbookOverlay = document.getElementById('teacherPlaybookOverlay');
    if (playbookOverlay && !playbookOverlay.classList.contains('hidden')) return;
    const active = document.activeElement;
    const tag = active?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || active?.isContentEditable || active?.closest('#calcModal')) return;

    const mod = getCurrentModule();
    const ms = getCurrentModState();
    if (!mod || !ms) return;
    const q = mod.questions[state.currentQuestionIdx];

    if (e.key === 'ArrowRight') {
      document.getElementById('nextBtn').click();
    } else if (e.key === 'ArrowLeft') {
      document.getElementById('backBtn').click();
    } else if (e.key.toLowerCase() === 'm') {
      document.getElementById('markReviewBtn')?.click();
    } else if (q.type === 'mc' && ['a', 'b', 'c', 'd'].includes(e.key.toLowerCase())) {
      const label = e.key.toUpperCase();
      if (ms.eliminated[q.number] && ms.eliminated[q.number][label]) {
        delete ms.eliminated[q.number][label];
      }
      ms.answers[q.number] = label;
      saveState();
      updateQuestionCardUi(q, ms);
    }
  });
}

// ============================================================================
// BOOTSTRAP
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  initState();
  applyDisplayPreferences();
  window.bluebookCalc.init();
  bindGlobalEvents();
  showView('lobby');
});
