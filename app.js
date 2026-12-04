// Bluebook™ Digital SAT Practice Exam Engine
// Handles navigation, timer, highlights/notes, option eliminator, SPR validation,
// persistence, scaled scoring (400-1600), and question-by-question review.

const SAT_MODULES = window.SAT_EXAMS[0].modules;

const STORAGE_KEY = 'bluebook_sat_exam_state_v4_math_refined';

const state = {
  view: 'lobby', // 'lobby' | 'exam' | 'break' | 'score'
  timedMode: true,
  currentModuleIdx: 0,
  currentQuestionIdx: 0,
  inModuleReview: false,
  timerHidden: false,
  highlightMode: false,
  eliminatorMode: false,
  largeFont: false,
  highContrast: false,
  leftPanePercent: 50,
  // Per-module progress keyed by module.id
  modules: {},
  // Score report review filter
  reviewFilter: 'all', // 'all' | 'incorrect' | 'flagged' | 'pretest' | moduleId
  reviewFilteredList: [],
  reviewActiveIdx: 0
};

let timerInterval = null;
let breakInterval = null;
let breakSecondsRemaining = 10 * 60;

// ============================================================================
// INITIALIZATION & PERSISTENCE
// ============================================================================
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

function initState() {
  SAT_MODULES.forEach(mod => {
    state.modules[mod.id] = createDefaultModuleState(mod);
  });

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (typeof saved.timedMode === 'boolean') state.timedMode = saved.timedMode;
      if (typeof saved.largeFont === 'boolean') state.largeFont = saved.largeFont;
      if (typeof saved.highContrast === 'boolean') state.highContrast = saved.highContrast;
      if (saved.modules) {
        SAT_MODULES.forEach(mod => {
          if (saved.modules[mod.id]) {
            state.modules[mod.id] = Object.assign(
              createDefaultModuleState(mod),
              saved.modules[mod.id]
            );
          }
        });
      }
    }
  } catch (err) {
    console.warn('Could not load saved Bluebook state:', err);
  }
}

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        timedMode: state.timedMode,
        largeFont: state.largeFont,
        highContrast: state.highContrast,
        modules: state.modules
      })
    );
  } catch (err) {
    console.warn('Could not save Bluebook state:', err);
  }
}

function getCurrentModule() {
  return SAT_MODULES[state.currentModuleIdx];
}

function getCurrentModState() {
  return state.modules[getCurrentModule().id];
}

function hasAnyProgress() {
  return SAT_MODULES.some(m => {
    const ms = state.modules[m.id];
    return ms.started || ms.completed || Object.keys(ms.answers).length > 0;
  });
}

// ============================================================================
// VIEW SWITCHING
// ============================================================================
function showView(viewName) {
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
    renderExamShell();
    startModuleTimer();
  } else if (viewName === 'break') {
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
  document.getElementById('toolCalcBtn').classList.remove('active');
  document.getElementById('toolRefBtn').classList.remove('active');
  if (window.bluebookCalc) window.bluebookCalc.onClose();
}

// ============================================================================
// LOBBY RENDERING
// ============================================================================
function renderLobby() {
  const timedToggle = document.getElementById('timedModeToggle');
  timedToggle.checked = state.timedMode;

  const totalAnswered = SAT_MODULES.reduce((acc, m) => {
    const ms = state.modules[m.id];
    return acc + Object.values(ms.answers).filter(v => v !== undefined && String(v).trim() !== '').length;
  }, 0);
  const overallBadge = document.getElementById('lobbyOverallBadge');
  if (overallBadge) overallBadge.textContent = `${totalAnswered} / 98 answered`;

  const anyProgress = hasAnyProgress();
  const anyCompleted = SAT_MODULES.some(m => state.modules[m.id].completed);
  const allCompleted = SAT_MODULES.every(m => state.modules[m.id].completed);

  const startBtn = document.getElementById('startFullTestBtn');
  const startLabel = startBtn.querySelector('span') || startBtn;
  if (allCompleted) {
    startLabel.textContent = 'Retake From Module 1';
  } else if (anyProgress) {
    startLabel.textContent = 'Resume Practice Test';
  } else {
    startLabel.textContent = 'Start Full Practice Test';
  }

  document.getElementById('viewScoreReportLobbyBtn').classList.toggle('hidden', !anyProgress && !anyCompleted);
  document.getElementById('resetAllProgressBtn').classList.toggle('hidden', !anyProgress);

  const grid = document.getElementById('lobbyModuleGrid');
  grid.innerHTML = SAT_MODULES.map((mod, idx) => {
    const ms = state.modules[mod.id];
    const answeredCount = Object.values(ms.answers).filter(v => v !== undefined && String(v).trim() !== '').length;
    const pct = Math.round((answeredCount / mod.totalQuestions) * 100);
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
  state.currentModuleIdx = modIdx;
  state.currentQuestionIdx = qIdx;
  state.inModuleReview = false;
  state.highlightMode = false;
  state.eliminatorMode = false;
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

function buildQuestionCardHtml(q, ms) {
  const isFlagged = Boolean(ms.flagged[q.number]);
  const selectedAns = ms.answers[q.number] ?? '';
  const eliminatedMap = ms.eliminated[q.number] || {};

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
      ${
        q.type === 'mc'
          ? `<button type="button" id="abcToggleBtn" class="abc-toggle-btn ${state.eliminatorMode ? 'active' : ''}" title="Toggle answer choice eliminator">ABC</button>`
          : ''
      }
    </div>
    <div class="q-stem">${q.stem}</div>
    ${answerBlock}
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

function bindQuestionInteractions(q, ms) {
  const markBtn = document.getElementById('markReviewBtn');
  if (markBtn) {
    markBtn.addEventListener('click', () => {
      ms.flagged[q.number] = !ms.flagged[q.number];
      if (!ms.flagged[q.number]) delete ms.flagged[q.number];
      saveState();
      renderActiveQuestion();
    });
  }

  const abcBtn = document.getElementById('abcToggleBtn');
  if (abcBtn) {
    abcBtn.addEventListener('click', () => {
      state.eliminatorMode = !state.eliminatorMode;
      renderActiveQuestion();
    });
  }

  // Choice clicks
  document.querySelectorAll('[data-choice]').forEach(btn => {
    btn.addEventListener('click', () => {
      const label = btn.dataset.choice;
      if (ms.eliminated[q.number] && ms.eliminated[q.number][label]) {
        delete ms.eliminated[q.number][label];
      }
      ms.answers[q.number] = label;
      saveState();
      renderActiveQuestion();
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
      renderActiveQuestion();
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
      saveState();
    });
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
  if (!resizer || !leftPane) return;

  let dragging = false;
  resizer.addEventListener('mousedown', e => {
    e.preventDefault();
    dragging = true;
    resizer.classList.add('dragging');
    document.body.style.cursor = 'col-resize';
  });

  const onMove = e => {
    if (!dragging) return;
    const rect = ws.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    state.leftPanePercent = Math.min(70, Math.max(30, pct));
    leftPane.style.flexBasis = `${state.leftPanePercent}%`;
  };

  const onUp = () => {
    if (!dragging) return;
    dragging = false;
    resizer.classList.remove('dragging');
    document.body.style.cursor = '';
  };

  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onUp);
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
    const isLastModule = state.currentModuleIdx === SAT_MODULES.length - 1;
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
        On test day, you won&rsquo;t be able to move on to the next module until time expires. Here, click any question below to revisit it, or click <strong>${state.currentModuleIdx === SAT_MODULES.length - 1 ? 'Finish &amp; Score Exam' : 'Next Module'}</strong> when ready.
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
  const ms = getCurrentModState();
  ms.completed = true;
  saveState();

  if (autoExpired) {
    alert(`Time has expired for ${getCurrentModule().title}. Advancing automatically.`);
  }

  // After RW Module 2 (idx 1) -> show 10-minute Break before Math Module 1 (idx 2)
  if (state.currentModuleIdx === 1) {
    showView('break');
  } else if (state.currentModuleIdx < SAT_MODULES.length - 1) {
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
    if (parts.length !== 2) return NaN;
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

function computeFullScoreSummary() {
  const summary = {
    rw: { scoredCorrect: 0, scoredTotal: 0, pretestCorrect: 0, pretestTotal: 0, domains: {} },
    math: { scoredCorrect: 0, scoredTotal: 0, pretestCorrect: 0, pretestTotal: 0, domains: {} },
    allItems: []
  };

  SAT_MODULES.forEach(mod => {
    const ms = state.modules[mod.id];
    const bucket = mod.section === 'Math' ? summary.math : summary.rw;

    mod.questions.forEach(q => {
      const userAns = ms.answers[q.number] ?? '';
      const answered = String(userAns).trim() !== '';
      const correct = answered && isQuestionCorrect(q, userAns);
      const flagged = Boolean(ms.flagged[q.number]);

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
  return summary;
}

// ============================================================================
// SCORE REPORT & QUESTION-BY-QUESTION REVIEW UI
// ============================================================================
function renderScoreReport() {
  const s = computeFullScoreSummary();
  const main = document.getElementById('scoreMain');

  const rwPct = Math.round((s.rw.scoredCorrect / s.rw.scoredTotal) * 100);
  const mathPct = Math.round((s.math.scoredCorrect / s.math.scoredTotal) * 100);

  const buildDomainRows = domainsObj =>
    Object.entries(domainsObj)
      .map(([name, d]) => {
        const pct = Math.round((d.correct / d.total) * 100);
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
    <section class="score-hero-grid">
      <div class="score-total-card">
        <div>
          <div class="score-eyebrow">Estimated Total SAT Score</div>
          <div class="score-big-num">${s.totalScaled}</div>
          <div class="score-scale-note">Scale: 400 &ndash; 1600 (Scored items only)</div>
        </div>
        <div style="margin-top:20px;padding-top:14px;border-top:1px solid rgba(255,255,255,0.16);font-size:0.82rem;color:#cbd5e1;">
          Unscored Pretest Items: ${s.rw.pretestCorrect + s.math.pretestCorrect}/${s.rw.pretestTotal + s.math.pretestTotal} correct
          (RW M2 Q3, Q12 &bull; Math M1 Q19, Q21 &bull; Math M2 Q9, Q18)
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
          <button class="filter-pill ${state.reviewFilter === 'all' ? 'active' : ''}" data-filter="all">All (98)</button>
          <button class="filter-pill ${state.reviewFilter === 'incorrect' ? 'active' : ''}" data-filter="incorrect">Incorrect &amp; Omitted</button>
          <button class="filter-pill ${state.reviewFilter === 'flagged' ? 'active' : ''}" data-filter="flagged">Marked for Review</button>
          <button class="filter-pill ${state.reviewFilter === 'pretest' ? 'active' : ''}" data-filter="pretest">Pretest Items (6)</button>
          ${SAT_MODULES.map(
            m => `<button class="filter-pill ${state.reviewFilter === m.id ? 'active' : ''}" data-filter="${m.id}">${m.shortTitle}</button>`
          ).join('')}
        </div>
      </div>
      <div id="reviewItemList" class="review-item-list"></div>
    </section>
  `;

  main.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.reviewFilter = btn.dataset.filter;
      renderScoreReport();
    });
  });

  renderReviewItemList(s.allItems);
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
              <span>${item.module.shortTitle} &bull; Q${q.number}</span>
              <span style="font-weight:500;color:var(--bb-muted);font-size:0.82rem;">${q.domain} &mdash; ${q.skill} (${q.difficulty})</span>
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

  listEl.querySelectorAll('[data-review-idx]').forEach(row => {
    row.addEventListener('click', () => {
      openReviewDetailModal(Number(row.dataset.reviewIdx));
    });
  });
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
    .replace(/"/g, '&quot;');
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
    // Resume first incomplete module, or start Module 1
    const nextIncomplete = SAT_MODULES.findIndex(m => !state.modules[m.id].completed);
    launchModule(nextIncomplete === -1 ? 0 : nextIncomplete, 0);
  });

  document.getElementById('viewScoreReportLobbyBtn').addEventListener('click', () => {
    showView('score');
  });

  document.getElementById('resetAllProgressBtn').addEventListener('click', () => {
    if (!confirm('Reset all saved answers, notes, highlights, and timers across all 4 modules?')) return;
    SAT_MODULES.forEach(mod => {
      state.modules[mod.id] = createDefaultModuleState(mod);
    });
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
    getCurrentModState().completed = true;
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

  // Keyboard shortcuts during exam
  document.addEventListener('keydown', e => {
    if (state.view !== 'exam' || state.inModuleReview) return;
    const active = document.activeElement;
    const tag = active?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || active?.isContentEditable || active?.closest('#calcModal')) return;

    const mod = getCurrentModule();
    const ms = getCurrentModState();
    const q = mod.questions[state.currentQuestionIdx];

    if (e.key === 'ArrowRight') {
      document.getElementById('nextBtn').click();
    } else if (e.key === 'ArrowLeft') {
      document.getElementById('backBtn').click();
    } else if (e.key.toLowerCase() === 'm') {
      document.getElementById('markReviewBtn')?.click();
    } else if (q.type === 'mc' && ['a', 'b', 'c', 'd'].includes(e.key.toLowerCase())) {
      const label = e.key.toUpperCase();
      ms.answers[q.number] = label;
      saveState();
      renderActiveQuestion();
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
