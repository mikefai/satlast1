// Official Desmos Graphing Calculator Integration (SAT Exam Mode)
// Includes Dock-Left mode, corner resize handle, draggable floating window,
// and an automatic offline Scientific/Graphing fallback if Desmos CDN is unreachable.

class BluebookCalculator {
  constructor() {
    this.desmosInstance = null;
    this.desmosMounting = false;
    this.desmosFailed = false;
    this.isDocked = false;
    this._resizeRaf = null;
    this.mode = 'scientific';
    this.degMode = true;
    this.history = [];
    this.view = { xMin: -10, xMax: 10, yMin: -6, yMax: 6 };
    this.colors = ['#1d4ed8', '#dc2626', '#15803d', '#9333ea'];
    this.equations = ['x^2 - 4', '4', '', ''];
    this.isPanning = false;
    this.lastPan = { x: 0, y: 0 };
  }

  init() {
    this.bindModalActions();
    this.bindFallbackTabs();
    this.bindScientific();
    this.bindGraphing();
    this.makeDraggable(document.getElementById('calcModal'), document.getElementById('calcModalHeader'));
    this.makeDraggable(document.getElementById('refModal'), document.getElementById('refModalHeader'));
    this.makeResizable(document.getElementById('calcModal'), document.getElementById('calcResizeHandle'));
  }

  onOpen() {
    if (this.isDocked) {
      const ws = document.getElementById('examWorkspace');
      if (ws) ws.classList.add('desmos-docked');
    }
    if (!this.desmosInstance && !this.desmosFailed && !this.desmosMounting) {
      this.desmosMounting = true;
      this.mountDesmos();
    } else if (this.desmosInstance) {
      requestAnimationFrame(() => this.desmosInstance.resize());
    } else if (this.mode === 'graphing') {
      requestAnimationFrame(() => this.drawGraph());
    }
  }

  mountDesmos(attempt = 0) {
    if (this.desmosInstance) {
      this.desmosMounting = false;
      return;
    }
    const mountWrap = document.getElementById('desmosMountWrap');
    const calcEl = document.getElementById('desmosCalculatorEl');
    const loadingEl = document.getElementById('desmosLoadingState');
    const fallbackEl = document.getElementById('offlineCalcFallback');

    if (window.Desmos && typeof window.Desmos.GraphingCalculator === 'function') {
      try {
        this.desmosInstance = window.Desmos.GraphingCalculator(calcEl, {
          expressions: true,
          keypad: true,
          settingsMenu: true,
          zoomButtons: true,
          expressionsTopbar: true,
          degreeMode: true,
          border: false,
          pasteGraphLink: false,
          images: false,
          folders: true,
          notes: true,
          sliders: true
        });
        this.desmosMounting = false;
        if (loadingEl) loadingEl.classList.add('hidden');
        requestAnimationFrame(() => this.desmosInstance.resize());
        return;
      } catch (err) {
        console.warn('Desmos init failed, using offline fallback:', err);
      }
    }

    // Retry briefly while deferred script finishes loading (up to ~3 seconds)
    if (attempt < 15) {
      setTimeout(() => this.mountDesmos(attempt + 1), 200);
      return;
    }

    // Fall back gracefully if offline
    this.desmosMounting = false;
    this.desmosFailed = true;
    if (mountWrap) mountWrap.classList.add('hidden');
    if (fallbackEl) fallbackEl.classList.remove('hidden');
  }

  clearDesmos() {
    if (this.desmosInstance) {
      this.desmosInstance.setBlank({ allowUndo: true });
      this.desmosInstance.updateSettings({ degreeMode: true });
    } else {
      const inp = document.getElementById('calcExprInput');
      const res = document.getElementById('calcResultOut');
      if (inp) inp.value = '';
      if (res) res.textContent = '';
    }
  }

  setDocked(dock) {
    const modal = document.getElementById('calcModal');
    const dockBtn = document.getElementById('calcDockBtn');
    const expandBtn = document.getElementById('calcExpandBtn');
    const ws = document.getElementById('examWorkspace');
    this.isDocked = dock;

    modal.classList.toggle('docked-left', dock);
    if (ws) ws.classList.toggle('desmos-docked', dock);

    if (dock) {
      modal.classList.remove('expanded');
      modal.style.left = '';
      modal.style.top = '';
      modal.style.right = '';
      modal.style.width = '';
      modal.style.height = '';
      if (dockBtn) dockBtn.textContent = 'Float';
      if (expandBtn) expandBtn.classList.add('hidden');
    } else {
      if (dockBtn) dockBtn.textContent = 'Dock Left';
      if (expandBtn) {
        expandBtn.classList.remove('hidden');
        expandBtn.textContent = modal.classList.contains('expanded') ? 'Compact' : 'Expand';
      }
    }

    if (this.desmosInstance) {
      requestAnimationFrame(() => this.desmosInstance.resize());
    } else if (this.mode === 'graphing') {
      requestAnimationFrame(() => this.drawGraph());
    }
  }

  onClose() {
    if (this.isDocked) {
      const ws = document.getElementById('examWorkspace');
      if (ws) ws.classList.remove('desmos-docked');
    }
  }

  bindModalActions() {
    const modal = document.getElementById('calcModal');
    const expandBtn = document.getElementById('calcExpandBtn');
    const dockBtn = document.getElementById('calcDockBtn');
    const clearBtn = document.getElementById('calcClearBtn');

    if (expandBtn) {
      expandBtn.addEventListener('click', () => {
        if (this.isDocked) this.setDocked(false);
        modal.style.width = '';
        modal.style.height = '';
        modal.classList.toggle('expanded');
        expandBtn.textContent = modal.classList.contains('expanded') ? 'Compact' : 'Expand';
        if (this.desmosInstance) {
          requestAnimationFrame(() => this.desmosInstance.resize());
        } else if (this.mode === 'graphing') {
          requestAnimationFrame(() => this.drawGraph());
        }
      });
    }

    if (dockBtn) {
      dockBtn.addEventListener('click', () => {
        this.setDocked(!this.isDocked);
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => this.clearDesmos());
    }
  }

  makeResizable(modalEl, handleEl) {
    if (!modalEl || !handleEl) return;
    let resizing = false;
    let startX = 0;
    let startY = 0;
    let startW = 0;
    let startH = 0;

    handleEl.addEventListener('mousedown', e => {
      if (this.isDocked) return;
      e.preventDefault();
      e.stopPropagation();
      resizing = true;
      const rect = modalEl.getBoundingClientRect();
      startX = e.clientX;
      startY = e.clientY;
      startW = rect.width;
      startH = rect.height;
      modalEl.style.right = 'auto';
      modalEl.style.left = `${rect.left}px`;
      modalEl.style.top = `${rect.top}px`;
    });

    window.addEventListener('mousemove', e => {
      if (!resizing) return;
      const nextW = Math.min(window.innerWidth - 40, Math.max(380, startW + (e.clientX - startX)));
      const nextH = Math.min(window.innerHeight - 100, Math.max(380, startH + (e.clientY - startY)));
      modalEl.style.width = `${nextW}px`;
      modalEl.style.height = `${nextH}px`;
      if (this.desmosInstance && !this._resizeRaf) {
        this._resizeRaf = requestAnimationFrame(() => {
          this._resizeRaf = null;
          if (this.desmosInstance) this.desmosInstance.resize();
        });
      }
    });

    window.addEventListener('mouseup', () => {
      if (!resizing) return;
      resizing = false;
      if (this.desmosInstance) this.desmosInstance.resize();
    });
  }

  // --------------------------------------------------------------------------
  // Offline Fallback Scientific + Graphing Engine
  // --------------------------------------------------------------------------
  bindFallbackTabs() {
    document.querySelectorAll('.calc-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        this.mode = tab.dataset.mode;
        document.querySelectorAll('.calc-tab').forEach(t => t.classList.toggle('active', t === tab));
        document.getElementById('calcSciPane').classList.toggle('hidden', this.mode !== 'scientific');
        document.getElementById('calcGraphPane').classList.toggle('hidden', this.mode !== 'graphing');
        if (this.mode === 'graphing') {
          requestAnimationFrame(() => this.drawGraph());
        }
      });
    });
  }

  bindScientific() {
    const input = document.getElementById('calcExprInput');
    const resultEl = document.getElementById('calcResultOut');
    const degBtn = document.getElementById('calcDegToggle');
    if (!input) return;

    if (degBtn) {
      degBtn.addEventListener('click', () => {
        this.degMode = !this.degMode;
        degBtn.textContent = this.degMode ? 'DEG' : 'RAD';
        if (input.value.trim()) this.evaluateScientific(false);
      });
    }

    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.evaluateScientific(true);
      }
    });

    input.addEventListener('input', () => {
      if (!input.value.trim()) {
        resultEl.textContent = '';
        return;
      }
      this.evaluateScientific(false);
    });

    document.querySelectorAll('.calc-key').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.val;
        if (val === 'CLEAR') {
          input.value = '';
          resultEl.textContent = '';
        } else if (val === 'BACK') {
          input.value = input.value.slice(0, -1);
          this.evaluateScientific(false);
        } else if (val === 'EVAL') {
          this.evaluateScientific(true);
        } else {
          input.value += val;
          input.focus();
          this.evaluateScientific(false);
        }
      });
    });
  }

  compileExpression(raw, allowX = false) {
    let expr = raw.trim();
    if (!expr) return null;
    if (allowX) {
      expr = expr.replace(/^y\s*=/i, '').replace(/^f\s*\(\s*x\s*\)\s*=/i, '');
    }
    const cleaned = expr.replace(/π/g, 'pi').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
    if (/[^0-9a-zA-Z_+\-*/^().,|\s]/.test(cleaned)) throw new Error('Invalid character');
    let js = cleaned.replace(/\|([^|]+)\|/g, 'abs($1)');
    js = js
      .replace(/(\d)(?=[a-zA-Z(])/g, '$1*')
      .replace(/(\))(?=[0-9a-zA-Z(])/g, '$1*')
      .replace(/\b(x|pi)\b(?=\()/g, '$1*')
      .replace(/\^/g, '**');

    const deg = this.degMode;
    const toRad = v => (deg ? (v * Math.PI) / 180 : v);
    const scope = {
      sin: v => Math.sin(toRad(v)),
      cos: v => Math.cos(toRad(v)),
      tan: v => Math.tan(toRad(v)),
      asin: v => (deg ? (Math.asin(v) * 180) / Math.PI : Math.asin(v)),
      acos: v => (deg ? (Math.acos(v) * 180) / Math.PI : Math.acos(v)),
      atan: v => (deg ? (Math.atan(v) * 180) / Math.PI : Math.atan(v)),
      sqrt: Math.sqrt,
      abs: Math.abs,
      log: Math.log10,
      ln: Math.log,
      pi: Math.PI,
      e: Math.E
    };

    const argNames = Object.keys(scope);
    const argVals = Object.values(scope);
    if (allowX) {
      argNames.push('x');
      const fn = new Function(...argNames, `"use strict"; return (${js});`);
      return x => {
        try {
          const val = fn(...argVals, x);
          return typeof val === 'number' && Number.isFinite(val) ? val : NaN;
        } catch {
          return NaN;
        }
      };
    }
    const fn = new Function(...argNames, `"use strict"; return (${js});`);
    return fn(...argVals);
  }

  evaluateScientific(saveHistory) {
    const input = document.getElementById('calcExprInput');
    const resultEl = document.getElementById('calcResultOut');
    const raw = input.value.trim();
    if (!raw) {
      resultEl.textContent = '';
      return;
    }
    try {
      const val = this.compileExpression(raw, false);
      if (typeof val !== 'number' || Number.isNaN(val)) {
        resultEl.textContent = saveHistory ? 'Error' : '';
        return;
      }
      const formatted = Number.isInteger(val) ? String(val) : String(Number(val.toPrecision(10)));
      resultEl.textContent = `= ${formatted}`;
      if (saveHistory) {
        this.history.unshift({ expr: raw, res: formatted });
        if (this.history.length > 10) this.history.pop();
        this.renderHistory();
      }
    } catch {
      resultEl.textContent = saveHistory ? 'Syntax Error' : '';
    }
  }

  renderHistory() {
    const el = document.getElementById('calcHistory');
    if (!el) return;
    el.innerHTML = this.history
      .map((h, i) => `<div class="calc-history-item" data-idx="${i}"><span>${this.escapeHtml(h.expr)}</span><strong>${this.escapeHtml(h.res)}</strong></div>`)
      .join('');
    el.querySelectorAll('.calc-history-item').forEach(row => {
      row.addEventListener('click', () => {
        const item = this.history[Number(row.dataset.idx)];
        document.getElementById('calcExprInput').value = item.expr;
        document.getElementById('calcResultOut').textContent = `= ${item.res}`;
      });
    });
  }

  bindGraphing() {
    const canvas = document.getElementById('graphCanvas');
    if (!canvas) return;
    const coordsEl = document.getElementById('graphCoords');
    document.querySelectorAll('.graph-eq-input').forEach((inp, idx) => {
      inp.value = this.equations[idx] || '';
      inp.addEventListener('input', () => {
        this.equations[idx] = inp.value;
        this.drawGraph();
      });
    });
    document.getElementById('graphZoomIn').addEventListener('click', () => this.zoom(0.75));
    document.getElementById('graphZoomOut').addEventListener('click', () => this.zoom(1.33));
    document.getElementById('graphReset').addEventListener('click', () => {
      this.view = { xMin: -10, xMax: 10, yMin: -6, yMax: 6 };
      this.drawGraph();
    });
    canvas.addEventListener('mousedown', e => {
      this.isPanning = true;
      this.lastPan = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener('mousemove', e => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
        const x = this.view.xMin + ((e.clientX - rect.left) / rect.width) * (this.view.xMax - this.view.xMin);
        const y = this.view.yMax - ((e.clientY - rect.top) / rect.height) * (this.view.yMax - this.view.yMin);
        coordsEl.textContent = `(${x.toFixed(2)}, ${y.toFixed(2)})`;
      }
      if (!this.isPanning) return;
      const dxPx = e.clientX - this.lastPan.x;
      const dyPx = e.clientY - this.lastPan.y;
      this.lastPan = { x: e.clientX, y: e.clientY };
      const dx = -(dxPx / rect.width) * (this.view.xMax - this.view.xMin);
      const dy = (dyPx / rect.height) * (this.view.yMax - this.view.yMin);
      this.view.xMin += dx;
      this.view.xMax += dx;
      this.view.yMin += dy;
      this.view.yMax += dy;
      this.drawGraph();
    });
    window.addEventListener('mouseup', () => {
      this.isPanning = false;
    });
  }

  zoom(factor) {
    const cx = (this.view.xMin + this.view.xMax) / 2;
    const cy = (this.view.yMin + this.view.yMax) / 2;
    const hw = ((this.view.xMax - this.view.xMin) / 2) * factor;
    const hh = ((this.view.yMax - this.view.yMin) / 2) * factor;
    this.view = { xMin: cx - hw, xMax: cx + hw, yMin: cy - hh, yMax: cy + hh };
    this.drawGraph();
  }

  drawGraph() {
    const canvas = document.getElementById('graphCanvas');
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    const w = rect.width;
    const h = rect.height;
    const { xMin, xMax, yMin, yMax } = this.view;
    const toPxX = x => ((x - xMin) / (xMax - xMin)) * w;
    const toPxY = y => ((yMax - y) / (yMax - yMin)) * h;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    const rawStep = (xMax - xMin) / 10;
    const mag = Math.pow(10, Math.floor(Math.log10(rawStep)));
    const norm = rawStep / mag;
    const step = (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;

    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = Math.ceil(xMin / step) * step; x <= xMax; x += step) {
      ctx.moveTo(toPxX(x), 0);
      ctx.lineTo(toPxX(x), h);
    }
    for (let y = Math.ceil(yMin / step) * step; y <= yMax; y += step) {
      ctx.moveTo(0, toPxY(y));
      ctx.lineTo(w, toPxY(y));
    }
    ctx.stroke();

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (xMin <= 0 && xMax >= 0) { ctx.moveTo(toPxX(0), 0); ctx.lineTo(toPxX(0), h); }
    if (yMin <= 0 && yMax >= 0) { ctx.moveTo(0, toPxY(0)); ctx.lineTo(w, toPxY(0)); }
    ctx.stroke();

    this.equations.forEach((eq, idx) => {
      if (!eq || !eq.trim()) return;
      let fn;
      try { fn = this.compileExpression(eq, true); } catch { return; }
      if (!fn) return;
      ctx.strokeStyle = this.colors[idx % this.colors.length];
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      let started = false;
      let prevPy = null;
      const samples = Math.max(300, Math.round(w * 1.5));
      for (let i = 0; i <= samples; i++) {
        const px = (i / samples) * w;
        const x = xMin + (i / samples) * (xMax - xMin);
        const y = fn(x);
        if (Number.isNaN(y) || !Number.isFinite(y)) { started = false; prevPy = null; continue; }
        const py = toPxY(y);
        if (prevPy !== null && Math.abs(py - prevPy) > h * 0.9) started = false;
        if (!started) { ctx.moveTo(px, py); started = true; } else { ctx.lineTo(px, py); }
        prevPy = py;
      }
      ctx.stroke();
    });
  }

  makeDraggable(modalEl, handleEl) {
    if (!modalEl || !handleEl) return;
    let dragging = false;
    let offsetX = 0;
    let offsetY = 0;

    handleEl.addEventListener('mousedown', e => {
      if (e.target.closest('button')) return;
      if (modalEl.id === 'calcModal' && this.isDocked) return;
      dragging = true;
      const rect = modalEl.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
      modalEl.style.right = 'auto';
      modalEl.style.left = `${rect.left}px`;
      modalEl.style.top = `${rect.top}px`;
    });

    window.addEventListener('mousemove', e => {
      if (!dragging) return;
      const maxX = window.innerWidth - modalEl.offsetWidth - 8;
      const maxY = window.innerHeight - 60;
      const left = Math.min(Math.max(8, e.clientX - offsetX), Math.max(8, maxX));
      const top = Math.min(Math.max(8, e.clientY - offsetY), Math.max(8, maxY));
      modalEl.style.left = `${left}px`;
      modalEl.style.top = `${top}px`;
    });

    window.addEventListener('mouseup', () => {
      dragging = false;
    });
  }

  escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
}

window.bluebookCalc = new BluebookCalculator();
