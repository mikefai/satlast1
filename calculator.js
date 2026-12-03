// Built-in Desmos-Inspired Graphing & Scientific Calculator for Bluebook Math

class BluebookCalculator {
  constructor() {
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
    this.bindTabs();
    this.bindScientific();
    this.bindGraphing();
    this.makeDraggable(document.getElementById('calcModal'), document.getElementById('calcModalHeader'));
    this.makeDraggable(document.getElementById('refModal'), document.getElementById('refModalHeader'));
  }

  bindTabs() {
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

    const expandBtn = document.getElementById('calcExpandBtn');
    const modal = document.getElementById('calcModal');
    if (expandBtn) {
      expandBtn.addEventListener('click', () => {
        modal.classList.toggle('expanded');
        expandBtn.textContent = modal.classList.contains('expanded') ? 'Compact' : 'Expand';
        if (this.mode === 'graphing') {
          requestAnimationFrame(() => this.drawGraph());
        }
      });
    }
  }

  bindScientific() {
    const input = document.getElementById('calcExprInput');
    const resultEl = document.getElementById('calcResultOut');
    const degBtn = document.getElementById('calcDegToggle');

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

    // Strip leading "y=" if graphing
    if (allowX) {
      expr = expr.replace(/^y\s*=/i, '').replace(/^f\s*\(\s*x\s*\)\s*=/i, '');
    }

    // Basic security whitelist check: only math tokens allowed
    const cleaned = expr
      .replace(/π/g, 'pi')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-');

    if (/[^0-9a-zA-Z_+\-*/^().,|\s]/.test(cleaned)) {
      throw new Error('Invalid character');
    }

    // Handle absolute value bars |...|
    let js = cleaned.replace(/\|([^|]+)\|/g, 'abs($1)');

    // Implicit multiplication: 2x, 2(, )x, )(, x(, 2pi, 2sqrt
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
    } else {
      const fn = new Function(...argNames, `"use strict"; return (${js});`);
      return fn(...argVals);
    }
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
      .map(
        (h, i) => `
      <div class="calc-history-item" data-idx="${i}">
        <span>${this.escapeHtml(h.expr)}</span>
        <strong>${this.escapeHtml(h.res)}</strong>
      </div>`
      )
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
    const inputs = document.querySelectorAll('.graph-eq-input');
    inputs.forEach((inp, idx) => {
      inp.value = this.equations[idx] || '';
      inp.addEventListener('input', () => {
        this.equations[idx] = inp.value;
        this.drawGraph();
      });
    });

    const canvas = document.getElementById('graphCanvas');
    const coordsEl = document.getElementById('graphCoords');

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
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const x = this.view.xMin + (px / rect.width) * (this.view.xMax - this.view.xMin);
        const y = this.view.yMax - (py / rect.height) * (this.view.yMax - this.view.yMin);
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

    canvas.addEventListener(
      'wheel',
      e => {
        e.preventDefault();
        this.zoom(e.deltaY > 0 ? 1.15 : 0.87);
      },
      { passive: false }
    );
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
    if (rect.width === 0 || rect.height === 0) return;

    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = rect.height;
    const { xMin, xMax, yMin, yMax } = this.view;

    const toPxX = x => ((x - xMin) / (xMax - xMin)) * w;
    const toPxY = y => ((yMax - y) / (yMax - yMin)) * h;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    // Compute clean grid step
    const spanX = xMax - xMin;
    const rawStep = spanX / 10;
    const mag = Math.pow(10, Math.floor(Math.log10(rawStep)));
    const norm = rawStep / mag;
    const step = (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;

    // Gridlines
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = Math.ceil(xMin / step) * step; x <= xMax; x += step) {
      const px = toPxX(x);
      ctx.moveTo(px, 0);
      ctx.lineTo(px, h);
    }
    for (let y = Math.ceil(yMin / step) * step; y <= yMax; y += step) {
      const py = toPxY(y);
      ctx.moveTo(0, py);
      ctx.lineTo(w, py);
    }
    ctx.stroke();

    // Axes
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (xMin <= 0 && xMax >= 0) {
      const x0 = toPxX(0);
      ctx.moveTo(x0, 0);
      ctx.lineTo(x0, h);
    }
    if (yMin <= 0 && yMax >= 0) {
      const y0 = toPxY(0);
      ctx.moveTo(0, y0);
      ctx.lineTo(w, y0);
    }
    ctx.stroke();

    // Axis labels
    ctx.fillStyle = '#64748b';
    ctx.font = '10px "JetBrains Mono", monospace';
    const yAxisPos = Math.min(Math.max(toPxY(0) + 12, 12), h - 4);
    const xAxisPos = Math.min(Math.max(toPxX(0) + 4, 4), w - 26);

    for (let x = Math.ceil(xMin / step) * step; x <= xMax; x += step) {
      if (Math.abs(x) < step * 0.01) continue;
      ctx.fillText(Number(x.toPrecision(4)), toPxX(x) + 2, yAxisPos);
    }
    for (let y = Math.ceil(yMin / step) * step; y <= yMax; y += step) {
      if (Math.abs(y) < step * 0.01) continue;
      ctx.fillText(Number(y.toPrecision(4)), xAxisPos, toPxY(y) - 3);
    }

    // Plot equations
    this.equations.forEach((eq, idx) => {
      if (!eq || !eq.trim()) return;
      let fn;
      try {
        fn = this.compileExpression(eq, true);
      } catch {
        return;
      }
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
        if (Number.isNaN(y) || !Number.isFinite(y)) {
          started = false;
          prevPy = null;
          continue;
        }
        const py = toPxY(y);
        if (prevPy !== null && Math.abs(py - prevPy) > h * 0.9) {
          started = false;
        }
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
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
