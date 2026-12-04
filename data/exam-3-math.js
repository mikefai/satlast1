(function () {
// Practice Test 3 — Math Modules (Band 7 Max-Difficulty Form B)
// 2 Modules • 44 Original Questions (22 Module 1, 22 Module 2)
// Domain Mix: Algebra 15, Advanced Math 15, Problem-Solving & Data Analysis 7, Geometry & Trigonometry 7
// SPR Positions: M1 Q5, Q9, Q15, Q20, Q22 | M2 Q6, Q9, Q13, Q15, Q16, Q21
// Pretest Positions: M1 Q19, Q21 | M2 Q9, Q18

window.EXAM_PARTS = window.EXAM_PARTS || {};

const MATH_DIRECTIONS = `The questions in this section address a number of important math skills. Use of a calculator is permitted for all questions. Unless otherwise indicated: all variables and expressions represent real numbers; figures provided are drawn to scale; all figures lie in a plane; the domain of a given function f is the set of all real numbers x for which f(x) is a real number. For multiple-choice questions, solve each problem and choose the correct answer. For student-produced response questions, solve each problem and enter your answer in the field provided.`;

const mathM1 = {
  id: 'math-m1',
  section: 'Math',
  sectionNumber: 2,
  moduleNumber: 1,
  tier: 'Band 7 Max • Module 1',
  title: 'Section 2, Module 1: Math',
  shortTitle: 'Math Module 1',
  durationSeconds: 35 * 60,
  totalQuestions: 22,
  scoredQuestions: 20,
  pretestQuestions: [19, 21],
  directions: MATH_DIRECTIONS,
  questions: [
    {
      number: 1,
      domain: 'Algebra',
      skill: 'Threshold Linear Cost Models and Break-Even Analysis',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `A cloud storage provider offers two monthly data plans for clients transferring more than <span class="math">10</span> terabytes. Plan R costs <span class="math">$140</span> per month plus <span class="math">$<i>c</i></span> per terabyte transferred beyond the first <span class="math">10</span> terabytes, where <span class="math"><i>c</i></span> is a constant. Plan S costs <span class="math">$215</span> per month plus <span class="math">$5</span> per terabyte transferred beyond the first <span class="math">10</span> terabytes. For a client transferring <span class="math">35</span> terabytes in a month, Plan R costs <span class="math">$50</span> more than Plan S. For what monthly transfer amount <span class="math"><i>t</i></span>, in terabytes (<span class="math"><i>t</i> &gt; 10</span>), do Plan R and Plan S cost the same?`,
      choices: [
        { label: 'A', html: '<span class="math">15</span>' },
        { label: 'B', html: '<span class="math">25</span>' },
        { label: 'C', html: '<span class="math">20</span>' },
        { label: 'D', html: '<span class="math">30</span>' }
      ],
      key: 'B',
      explanation: `For t > 10, Plan R costs 140 + c(t &minus; 10) and Plan S costs 215 + 5(t &minus; 10). At t = 35 (25 terabytes over 10), Plan S costs 215 + 5(25) = 340, so Plan R costs 340 + 50 = 390. Solving 140 + 25c = 390 gives 25c = 250, so c = 10. Setting the plans equal gives 140 + 10(t &minus; 10) = 215 + 5(t &minus; 10), so 5(t &minus; 10) = 75, t &minus; 10 = 15, and t = 25. Choice A (15) forgets to add the base 10 terabytes.`,
      verify: () => {
        const planS = t => 215 + 5 * (t - 10);
        const c = (planS(35) + 50 - 140) / (35 - 10);
        const planR = t => 140 + c * (t - 10);
        const choices = [15, 25, 20, 30];
        const matches = choices.filter(t => t > 10 && Math.abs(planR(t) - planS(t)) < 1e-9);
        return Math.abs(c - 10) < 1e-9 && matches.length === 1 && matches[0] === 25;
      }
    },
    {
      number: 2,
      domain: 'Advanced Math',
      skill: 'Rational Expression Simplification and Sign Reversal',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `For <span class="math"><i>x</i> &gt; 3</span>, which expression is equivalent to <span class="math"><span class="frac"><span class="num"><i>x</i><sup>2</sup> + 3<i>x</i> &minus; 6</span><span class="den"><i>x</i><sup>2</sup> &minus; 9</span></span> + <span class="frac"><span class="num">2</span><span class="den">3 &minus; <i>x</i></span></span></span>?`,
      choices: [
        { label: 'A', html: '<span class="math"><span class="frac"><span class="num"><i>x</i> &minus; 4</span><span class="den"><i>x</i> + 3</span></span></span>' },
        { label: 'B', html: '<span class="math"><span class="frac"><span class="num"><i>x</i><sup>2</sup> + 5<i>x</i></span><span class="den"><i>x</i><sup>2</sup> &minus; 9</span></span></span>' },
        { label: 'C', html: '<span class="math"><span class="frac"><span class="num"><i>x</i> + 4</span><span class="den"><i>x</i> &minus; 3</span></span></span>' },
        { label: 'D', html: '<span class="math"><span class="frac"><span class="num"><i>x</i> + 4</span><span class="den"><i>x</i> + 3</span></span></span>' }
      ],
      key: 'D',
      explanation: `Rewrite 2 / (3 &minus; x) as &minus;2 / (x &minus; 3), then multiply numerator and denominator by (x + 3) to obtain &minus;(2x + 6) / (x² &minus; 9). Combining numerators over (x &minus; 3)(x + 3) gives (x² + 3x &minus; 6 &minus; 2x &minus; 6) / [(x &minus; 3)(x + 3)] = (x² + x &minus; 12) / [(x &minus; 3)(x + 3)] = [(x &minus; 3)(x + 4)] / [(x &minus; 3)(x + 3)] = (x + 4) / (x + 3). Choice B omits the sign flip on (3 &minus; x).`,
      verify: () => {
        const xs = [4, 5, 7.5, 11];
        const target = x => (x * x + 3 * x - 6) / (x * x - 9) + 2 / (3 - x);
        const candidates = [
          x => (x - 4) / (x + 3),
          x => (x * x + 5 * x) / (x * x - 9),
          x => (x + 4) / (x - 3),
          x => (x + 4) / (x + 3)
        ];
        const matches = candidates.filter(fn => xs.every(x => Math.abs(fn(x) - target(x)) < 1e-9));
        return matches.length === 1 && matches[0] === candidates[3];
      }
    },
    {
      number: 3,
      domain: 'Geometry and Trigonometry',
      skill: 'Area Scaling in Similar Triangles',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      figure: {
        svg: `<svg viewBox="0 0 270 215" width="255" aria-label="Triangle ABC with segment DE parallel to base BC, AD equal to 6, DB equal to 9, and shaded trapezoid DBCE">
          <polygon points="86,92 166,92 238,188 38,188" fill="rgba(29, 78, 216, 0.14)" stroke="none"/>
          <polygon points="118,28 38,188 238,188" fill="none" stroke="#0c2340" stroke-width="2.1" stroke-linejoin="round"/>
          <line x1="86" y1="92" x2="166" y2="92" stroke="#1d4ed8" stroke-width="2"/>
          <polyline points="122,88 129,92 122,96" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
          <polyline points="134,184 141,188 134,192" fill="none" stroke="#0c2340" stroke-width="1.6"/>
          <circle cx="86" cy="92" r="2.8" fill="#1d4ed8"/>
          <circle cx="166" cy="92" r="2.8" fill="#1d4ed8"/>
          <text x="113" y="20" font-family="Georgia,serif" font-style="italic" font-size="16" fill="#0c2340">A</text>
          <text x="22" y="196" font-family="Georgia,serif" font-style="italic" font-size="16" fill="#0c2340">B</text>
          <text x="243" y="196" font-family="Georgia,serif" font-style="italic" font-size="16" fill="#0c2340">C</text>
          <text x="67" y="96" font-family="Georgia,serif" font-style="italic" font-size="16" fill="#1d4ed8">D</text>
          <text x="174" y="96" font-family="Georgia,serif" font-style="italic" font-size="16" fill="#1d4ed8">E</text>
          <text x="87" y="57" font-family="Georgia,serif" font-size="15" font-weight="600" fill="#0c2340">6</text>
          <text x="45" y="141" font-family="Georgia,serif" font-size="15" font-weight="600" fill="#0c2340">9</text>
        </svg>`,
        note: 'Note: Figure not drawn to scale.'
      },
      stem: `In triangle <span class="math"><i>ABC</i></span> shown, point <span class="math"><i>D</i></span> lies on <span class="math"><i>AB</i></span> and point <span class="math"><i>E</i></span> lies on <span class="math"><i>AC</i></span> such that <span class="math"><i>DE</i></span> is parallel to <span class="math"><i>BC</i></span>. If <span class="math"><i>AD</i> = 6</span>, <span class="math"><i>DB</i> = 9</span>, and the area of the shaded trapezoid <span class="math"><i>DBCE</i></span> is <span class="math">105</span>, what is the area of triangle <span class="math"><i>ADE</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">20</span>' },
        { label: 'B', html: '<span class="math">70</span>' },
        { label: 'C', html: '<span class="math">84</span>' },
        { label: 'D', html: '<span class="math">125</span>' }
      ],
      key: 'A',
      explanation: `Because DE is parallel to BC, △ADE ~ △ABC with side scale factor AD / AB = 6 / (6 + 9) = 6 / 15 = 2 / 5. Thus the area ratio is Area(△ADE) / Area(△ABC) = (2/5)² = 4/25. If Area(△ABC) = 25k, then Area(△ADE) = 4k and Area(DBCE) = 25k &minus; 4k = 21k. Setting 21k = 105 gives k = 5, so Area(△ADE) = 4(5) = 20. Choice B uses the linear scale factor 2/5; Choice C uses AD/DB = 6/9; Choice D reports Area(△ABC).`,
      verify: () => {
        const scale = 6 / (6 + 9);
        const areaRatio = scale * scale;
        const areaAbc = 105 / (1 - areaRatio);
        const areaAde = areaAbc * areaRatio;
        const choices = [20, 70, 84, 125];
        const matches = choices.filter(c => Math.abs(c - areaAde) < 1e-9);
        return Math.abs((areaAbc - areaAde) - 105) < 1e-9 && matches.length === 1 && matches[0] === 20;
      }
    },
    {
      number: 4,
      domain: 'Problem-Solving and Data Analysis',
      skill: 'Constrained Minimum Mean from a Histogram',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      figure: {
        svg: `<svg viewBox="0 0 300 200" width="285" aria-label="Histogram summarizing 40 integer measurements across five intervals: 5 in 10-19, 12 in 20-29, 8 in 30-39, 9 in 40-49, and 6 in 50-59">
          <g stroke="#e2e8f0" stroke-width="1">
            <line x1="44" y1="112" x2="274" y2="112"/>
            <line x1="44" y1="72" x2="274" y2="72"/>
            <line x1="44" y1="32" x2="274" y2="32"/>
          </g>
          <g fill="rgba(29, 78, 216, 0.22)" stroke="#0c2340" stroke-width="1.6">
            <rect x="44" y="102" width="46" height="50"/>
            <rect x="90" y="32" width="46" height="120"/>
            <rect x="136" y="72" width="46" height="80"/>
            <rect x="182" y="62" width="46" height="90"/>
            <rect x="228" y="92" width="46" height="60"/>
          </g>
          <line x1="44" y1="24" x2="44" y2="152" stroke="#0c2340" stroke-width="1.8"/>
          <line x1="44" y1="152" x2="278" y2="152" stroke="#0c2340" stroke-width="1.8"/>
          <g font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="600" fill="#1d4ed8" text-anchor="middle">
            <text x="67" y="96">5</text>
            <text x="113" y="26">12</text>
            <text x="159" y="66">8</text>
            <text x="205" y="56">9</text>
            <text x="251" y="86">6</text>
          </g>
          <g font-family="JetBrains Mono,monospace" font-size="9.5" fill="#475569" text-anchor="end">
            <text x="39" y="156">0</text>
            <text x="39" y="116">4</text>
            <text x="39" y="76">8</text>
            <text x="39" y="36">12</text>
          </g>
          <g font-family="JetBrains Mono,monospace" font-size="9.5" fill="#0c2340" text-anchor="middle">
            <text x="67" y="167">10–19</text>
            <text x="113" y="167">20–29</text>
            <text x="159" y="167">30–39</text>
            <text x="205" y="167">40–49</text>
            <text x="251" y="167">50–59</text>
          </g>
          <text x="159" y="188" font-family="Plus Jakarta Sans,sans-serif" font-size="11" font-weight="600" fill="#334155" text-anchor="middle">Measurement Value</text>
          <text x="14" y="92" font-family="Plus Jakarta Sans,sans-serif" font-size="11" font-weight="600" fill="#334155" text-anchor="middle" transform="rotate(-90 14 92)">Frequency</text>
        </svg>`
      },
      stem: `The histogram summarizes a dataset of <span class="math">40</span> integer measurements grouped into five intervals. If the <strong>median</strong> of the <span class="math">40</span> measurements is <span class="math">35</span>, what is the <strong>least possible value</strong> of the mean of the <span class="math">40</span> measurements?`,
      choices: [
        { label: 'A', html: '<span class="math">29.75</span>' },
        { label: 'B', html: '<span class="math">30</span>' },
        { label: 'C', html: '<span class="math">30.5</span>' },
        { label: 'D', html: '<span class="math">30.75</span>' }
      ],
      key: 'C',
      explanation: `Order the 40 measurements x₁ ≤ x₂ ≤ ... ≤ x₄₀. To minimize the sum, set the 5 values in 10–19 to 10 (sum 50), the 12 values in 20–29 to 20 (sum 240), the 9 values in 40–49 to 40 (sum 360), and the 6 values in 50–59 to 50 (sum 300). The remaining 8 values (x₁₈ through x₂₅) lie in 30–39. Because the median (x₂₀ + x₂₁)/2 = 35 forces x₂₀ + x₂₁ = 70 and ordered values require x₂₁ ≥ 35, the four upper values x₂₂..x₂₅ must each be at least x₂₁ ≥ 35. Setting x₁₈ = x₁₉ = 30 and x₂₀ = ... = x₂₅ = 35 minimizes the 30–39 sum at 60 + 6(35) = 270. Total minimum sum = 50 + 240 + 270 + 360 + 300 = 1,220, so the least mean is 1,220 / 40 = 30.5.`,
      verify: () => {
        const fixedMin = 5 * 10 + 12 * 20 + 9 * 40 + 6 * 50;
        let bestSum = Infinity;
        for (let x20 = 30; x20 <= 35; x20++) {
          const x21 = 70 - x20;
          if (x21 < x20 || x21 > 39) continue;
          const midBucketMin = 30 + 30 + x20 + x21 + 4 * x21;
          bestSum = Math.min(bestSum, fixedMin + midBucketMin);
        }
        const minMean = bestSum / 40;
        const choices = [29.75, 30, 30.5, 30.75];
        const matches = choices.filter(c => Math.abs(c - minMean) < 1e-9);
        return matches.length === 1 && Math.abs(choices[2] - minMean) < 1e-9;
      }
    },
    {
      number: 5,
      domain: 'Algebra',
      skill: 'Two-Phase Linear Rate Equations',
      difficulty: 'Hard',
      type: 'spr',
      pretest: false,
      stem: `Pump A fills a water tank at a constant rate of <span class="math">45</span> liters per minute, and Pump B drains the same tank at a constant rate of <span class="math">20</span> liters per minute. Initially, the tank contains <span class="math">360</span> liters of water. Pump A runs alone for <span class="math"><i>t</i></span> minutes, after which both Pump A and Pump B run simultaneously until the tank contains <span class="math">1,800</span> liters. If the total elapsed time from when Pump A starts until the tank reaches <span class="math">1,800</span> liters is <span class="math">47</span> minutes, what is the value of <span class="math"><i>t</i></span>?`,
      key: '53/4',
      acceptedAnswers: ['53/4', '13.25'],
      explanation: `The net volume to add is 1,800 &minus; 360 = 1,440 liters. For the first t minutes, Pump A adds 45t liters; for the remaining (47 &minus; t) minutes, the combined net rate is 45 &minus; 20 = 25 liters per minute, adding 25(47 &minus; t) liters. Solving 45t + 25(47 &minus; t) = 1,440 gives 20t + 1,175 = 1,440, so 20t = 265 and t = 265/20 = 53/4 (or 13.25).`,
      verify: () => {
        const t = (1800 - 360 - 25 * 47) / (45 - 25);
        const total = 360 + 45 * t + (45 - 20) * (47 - t);
        return t > 0 && t < 47 && Math.abs(total - 1800) < 1e-9 && Math.abs(t - 53 / 4) < 1e-9;
      }
    },
    {
      number: 6,
      domain: 'Advanced Math',
      skill: 'Radical Equations with Symbolic Parameters',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `If <span class="math"><i>x</i> &gt; 0</span> and <span class="math"><i>k</i> &gt; 3</span> is a constant such that <span class="math"><span class="rad"><span class="rad-inner"><i>x</i> + 3<i>k</i></span></span> &minus; <span class="rad"><span class="rad-inner"><i>x</i></span></span> = 3</span>, which expression represents <span class="math"><i>x</i></span> in terms of <span class="math"><i>k</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math"><span class="frac"><span class="num">(<i>k</i> &minus; 3)<sup>2</sup></span><span class="den">4</span></span></span>' },
        { label: 'B', html: '<span class="math">(<i>k</i> &minus; 3)<sup>2</sup></span>' },
        { label: 'C', html: '<span class="math"><span class="frac"><span class="num"><i>k</i><sup>2</sup> &minus; 9</span><span class="den">4</span></span></span>' },
        { label: 'D', html: '<span class="math"><span class="frac"><span class="num">(<i>k</i> + 3)<sup>2</sup></span><span class="den">4</span></span></span>' }
      ],
      key: 'A',
      explanation: `Isolate the first radical: √(x + 3k) = 3 + √x. Squaring both sides gives x + 3k = 9 + 6√x + x, so 3k &minus; 9 = 6√x. Dividing by 6 yields √x = (k &minus; 3) / 2, and squaring again gives x = (k &minus; 3)² / 4. Choice B omits the factor of 2 in 6√x; Choice C misexpands (k &minus; 3)² as k² &minus; 9.`,
      verify: () => {
        const ks = [5, 7, 11];
        const candidates = [
          k => Math.pow(k - 3, 2) / 4,
          k => Math.pow(k - 3, 2),
          k => (k * k - 9) / 4,
          k => Math.pow(k + 3, 2) / 4
        ];
        const matches = candidates.filter(fn =>
          ks.every(k => {
            const x = fn(k);
            return x > 0 && Math.abs(Math.sqrt(x + 3 * k) - Math.sqrt(x) - 3) < 1e-9;
          })
        );
        return matches.length === 1 && matches[0] === candidates[0];
      }
    },
    {
      number: 7,
      domain: 'Algebra',
      skill: 'Concurrency of Parametric Linear Equations',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `In the <span class="math"><i>xy</i></span>-plane, the lines defined by <span class="math"><i>y</i> = <i>kx</i> + 8</span>, <span class="math"><i>y</i> = (<i>k</i> &minus; 4)<i>x</i> + 20</span>, and <span class="math">2<i>x</i> + <i>y</i> = 35</span>, where <span class="math"><i>k</i></span> is a constant, all intersect at a single point <span class="math">(<i>a</i>, <i>b</i>)</span>. What is the value of <span class="math"><i>k</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">5</span>' },
        { label: 'B', html: '<span class="math">7</span>' },
        { label: 'C', html: '<span class="math">9</span>' },
        { label: 'D', html: '<span class="math">11</span>' }
      ],
      key: 'B',
      explanation: `Equate the first two lines at (a, b): ka + 8 = (k &minus; 4)a + 20, which simplifies to 4a = 12, so a = 3 regardless of k. Substituting a = 3 into 2a + b = 35 yields 6 + b = 35, so b = 29. Finally, substituting (3, 29) into y = kx + 8 gives 3k + 8 = 29, so k = 7.`,
      verify: () => {
        const a = (20 - 8) / 4;
        const b = 35 - 2 * a;
        const choices = [5, 7, 9, 11];
        const matches = choices.filter(
          k => Math.abs(k * a + 8 - b) < 1e-9 && Math.abs((k - 4) * a + 20 - b) < 1e-9 && Math.abs(2 * a + b - 35) < 1e-9
        );
        return matches.length === 1 && matches[0] === 7;
      }
    },
    {
      number: 8,
      domain: 'Problem-Solving and Data Analysis',
      skill: 'Reconstructing Two-Way Proportions and Conditional Probability',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `Of <span class="math">600</span> surveyed commuters, <span class="math">45%</span> live in District North and the remaining commuters live in District South. Within District North, <span class="math">60%</span> commute by rail; across all <span class="math">600</span> surveyed commuters, <span class="math">48%</span> commute by rail. If one commuter who does <strong>not</strong> commute by rail is selected at random, what is the probability that this commuter lives in District South?`,
      choices: [
        { label: 'A', html: '<span class="math"><span class="frac"><span class="num">9</span><span class="den">26</span></span></span>' },
        { label: 'B', html: '<span class="math"><span class="frac"><span class="num">17</span><span class="den">50</span></span></span>' },
        { label: 'C', html: '<span class="math"><span class="frac"><span class="num">17</span><span class="den">26</span></span></span>' },
        { label: 'D', html: '<span class="math"><span class="frac"><span class="num">34</span><span class="den">55</span></span></span>' }
      ],
      key: 'C',
      explanation: `District North has 0.45 × 600 = 270 commuters, of whom 0.60 × 270 = 162 commute by rail and 270 &minus; 162 = 108 do not. Overall, 0.48 × 600 = 288 commute by rail and 600 &minus; 288 = 312 do not. Therefore 312 &minus; 108 = 204 District South commuters do not commute by rail, giving conditional probability 204 / 312 = 17 / 26. Choice A selects District North; Choice B divides by all 600 commuters; Choice D conditions on District South.`,
      verify: () => {
        const total = 600;
        const north = 0.45 * total;
        const northRail = 0.6 * north;
        const northNonRail = north - northRail;
        const totalNonRail = (1 - 0.48) * total;
        const southNonRail = totalNonRail - northNonRail;
        const prob = southNonRail / totalNonRail;
        const candidates = [9 / 26, 17 / 50, 17 / 26, 34 / 55];
        const matches = candidates.filter(c => Math.abs(c - prob) < 1e-9);
        return matches.length === 1 && Math.abs(candidates[2] - prob) < 1e-9;
      }
    },
    {
      number: 9,
      domain: 'Advanced Math',
      skill: 'Exponential Equations with Fractional and Radical Bases',
      difficulty: 'Hard',
      type: 'spr',
      pretest: false,
      stem: `If <span class="math"><span class="frac"><span class="num">4<sup>3<i>x</i> &minus; 2</sup></span><span class="den">8<sup><i>x</i> + 1</sup></span></span> = <span class="rad"><span class="rad-inner">2</span></span></span>, what is the value of <span class="math"><i>x</i></span>?`,
      key: '5/2',
      acceptedAnswers: ['5/2', '2.5'],
      explanation: `Express every factor as a power of 2: 4^(3x &minus; 2) = 2^(2(3x &minus; 2)) = 2^(6x &minus; 4), 8^(x + 1) = 2^(3(x + 1)) = 2^(3x + 3), and √2 = 2^(1/2). Subtracting exponents on the left gives 2^((6x &minus; 4) &minus; (3x + 3)) = 2^(3x &minus; 7) = 2^(1/2). Equating exponents gives 3x &minus; 7 = 1/2, so 3x = 15/2 and x = 5/2 (or 2.5).`,
      verify: () => {
        const x = 5 / 2;
        const lhs = Math.pow(4, 3 * x - 2) / Math.pow(8, x + 1);
        return Math.abs(lhs - Math.sqrt(2)) < 1e-9;
      }
    },
    {
      number: 10,
      domain: 'Algebra',
      skill: 'Three-Variable Linear Systems with Equal-Revenue Constraints',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `A courier service ships three flat-rate parcel sizes: Local at <span class="math">$4</span> each, Regional at <span class="math">$7</span> each, and Express at <span class="math">$11</span> each. Yesterday, the service shipped <span class="math">40</span> parcels for <span class="math">$263</span> in total revenue, and the total revenue from Local parcels equaled the total revenue from Express parcels. How many <strong>more</strong> Regional parcels than Local parcels were shipped?`,
      choices: [
        { label: 'A', html: '<span class="math">7</span>' },
        { label: 'B', html: '<span class="math">11</span>' },
        { label: 'C', html: '<span class="math">21</span>' },
        { label: 'D', html: '<span class="math">14</span>' }
      ],
      key: 'D',
      explanation: `Let L, R, and E be the counts of Local, Regional, and Express parcels. Then L + R + E = 40, 4L + 7R + 11E = 263, and 4L = 11E, so E = (4/11)L. Substituting 11E = 4L into the revenue equation yields 8L + 7R = 263, while the count equation becomes (15/11)L + R = 40, or R = 40 &minus; (15/11)L. Plugging into 8L + 7R = 263 gives 8L + 280 &minus; (105/11)L = 263, so (17/11)L = 17 and L = 11. Thus E = 4, R = 25, and R &minus; L = 25 &minus; 11 = 14.`,
      verify: () => {
        const solutions = [];
        for (let L = 0; L <= 40; L++) {
          for (let E = 0; E <= 40 - L; E++) {
            const R = 40 - L - E;
            if (4 * L === 11 * E && 4 * L + 7 * R + 11 * E === 263) {
              solutions.push({ L, R, E });
            }
          }
        }
        const diff = solutions.length === 1 ? solutions[0].R - solutions[0].L : NaN;
        const choices = [7, 11, 21, 14];
        const matches = choices.filter(c => c === diff);
        return solutions.length === 1 && matches.length === 1 && matches[0] === 14;
      }
    },
    {
      number: 11,
      domain: 'Problem-Solving and Data Analysis',
      skill: 'Multi-Step Squared Unit Rate Conversions',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `A highway resurfacing machine paves a lane that is <span class="math">12</span> feet wide while moving forward at a constant speed of <span class="math">3</span> miles per hour. How many <strong>square yards</strong> of roadway does the machine pave per <strong>minute</strong>? (<span class="math">1 mile = 5,280 feet</span>; <span class="math">1 yard = 3 feet</span>)`,
      choices: [
        { label: 'A', html: '<span class="math">88</span>' },
        { label: 'B', html: '<span class="math">352</span>' },
        { label: 'C', html: '<span class="math">1,056</span>' },
        { label: 'D', html: '<span class="math">3,168</span>' }
      ],
      key: 'B',
      explanation: `Convert forward speed to feet per minute: (3 × 5,280) / 60 = 264 feet per minute. Multiplying by the 12-foot lane width gives 12 × 264 = 3,168 square feet per minute. Because 1 square yard equals 3² = 9 square feet, divide by 9: 3,168 / 9 = 352 square yards per minute. Choice C divides by 3 instead of 9; Choice D omits converting square feet to square yards.`,
      verify: () => {
        const feetPerMin = (3 * 5280) / 60;
        const sqFtPerMin = 12 * feetPerMin;
        const sqYdPerMin = sqFtPerMin / (3 * 3);
        const choices = [88, 352, 1056, 3168];
        const matches = choices.filter(c => Math.abs(c - sqYdPerMin) < 1e-9);
        return matches.length === 1 && matches[0] === 352;
      }
    },
    {
      number: 12,
      domain: 'Advanced Math',
      skill: 'Cubic Polynomial Graphs with Multiplicity-Two Roots',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      figure: {
        svg: `<svg viewBox="0 0 300 270" width="280" aria-label="Coordinate plane showing a cubic polynomial y = p(x) tangent to the x-axis at (-1, 0), passing through (0, -4), and crossing the x-axis at (2, 0)">
          <defs>
            <pattern id="grid3m1q12" width="36" height="24" patternUnits="userSpaceOnUse" x="44" y="24">
              <path d="M 36 0 L 0 0 0 24" fill="none" stroke="#e2e8f0" stroke-width="1"/>
            </pattern>
          </defs>
          <rect x="44" y="24" width="216" height="192" fill="url(#grid3m1q12)" stroke="#cbd5e1" stroke-width="1"/>
          <line x1="34" y1="96" x2="272" y2="96" stroke="#0c2340" stroke-width="1.7"/>
          <line x1="152" y1="226" x2="152" y2="14" stroke="#0c2340" stroke-width="1.7"/>
          <polygon points="274,96 266,92 266,100" fill="#0c2340"/>
          <polygon points="152,12 148,20 156,20" fill="#0c2340"/>
          <text x="278" y="100" font-family="Georgia,serif" font-style="italic" font-size="13" fill="#0c2340">x</text>
          <text x="157" y="17" font-family="Georgia,serif" font-style="italic" font-size="13" fill="#0c2340">y</text>
          <g font-family="JetBrains Mono,monospace" font-size="9.5" fill="#475569" text-anchor="middle">
            <text x="80" y="110">-2</text>
            <text x="116" y="110">-1</text>
            <text x="188" y="110">1</text>
            <text x="260" y="110">3</text>
          </g>
          <g font-family="JetBrains Mono,monospace" font-size="9.5" fill="#475569" text-anchor="end">
            <text x="147" y="52">4</text>
            <text x="147" y="76">2</text>
            <text x="147" y="148">-4</text>
            <text x="147" y="196">-8</text>
          </g>
          <polyline points="76.4,215.1 80,192 89,146.6 98,117 107,100.9 116,96 125,100.1 134,111 143,126.4 152,144 170,177 188,192 206,171 215,141.4 224,96 229.4,60.3 233,32.6" fill="none" stroke="#1d4ed8" stroke-width="2.3" stroke-linecap="round"/>
          <circle cx="116" cy="96" r="4" fill="#1d4ed8"/>
          <circle cx="152" cy="144" r="4" fill="#1d4ed8"/>
          <circle cx="224" cy="96" r="4" fill="#1d4ed8"/>
          <text x="116" y="83" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="600" fill="#0c2340" text-anchor="middle">(-1, 0)</text>
          <text x="160" y="148" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="600" fill="#0c2340">(0, -4)</text>
          <text x="218" y="86" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="600" fill="#0c2340" text-anchor="end">(2, 0)</text>
        </svg>`
      },
      stem: `The graph of the degree-<span class="math">3</span> polynomial function <span class="math"><i>y</i> = <i>p</i>(<i>x</i>)</span> is shown in the <span class="math"><i>xy</i></span>-plane. The graph is tangent to the <span class="math"><i>x</i></span>-axis at <span class="math">(&minus;1, 0)</span>, passes through <span class="math">(0, &minus;4)</span>, and crosses the <span class="math"><i>x</i></span>-axis at <span class="math">(2, 0)</span>. What is the value of <span class="math"><i>p</i>(4)</span>?`,
      choices: [
        { label: 'A', html: '<span class="math">20</span>' },
        { label: 'B', html: '<span class="math">40</span>' },
        { label: 'C', html: '<span class="math">50</span>' },
        { label: 'D', html: '<span class="math">100</span>' }
      ],
      key: 'D',
      explanation: `Because p(x) has degree 3, touches the x-axis at x = &minus;1 (double root), and crosses at x = 2 (simple root), p(x) = a(x + 1)²(x &minus; 2). Using p(0) = &minus;4 gives a(1)²(&minus;2) = &minus;2a = &minus;4, so a = 2. Therefore p(4) = 2(4 + 1)²(4 &minus; 2) = 2(25)(2) = 100. Choice C omits the leading coefficient a = 2; Choice B swaps the exponent to the (x &minus; 2) factor.`,
      verify: () => {
        const a = -4 / (Math.pow(0 + 1, 2) * (0 - 2));
        const p = x => a * Math.pow(x + 1, 2) * (x - 2);
        const p4 = p(4);
        const choices = [20, 40, 50, 100];
        const matches = choices.filter(c => Math.abs(c - p4) < 1e-9);
        return (
          Math.abs(p(-1)) < 1e-9 &&
          Math.abs(p(2)) < 1e-9 &&
          Math.abs(p(0) - (-4)) < 1e-9 &&
          p(-2) < 0 &&
          p(-0.5) < 0 &&
          matches.length === 1 &&
          matches[0] === 100
        );
      }
    },
    {
      number: 13,
      domain: 'Geometry and Trigonometry',
      skill: 'Complementary Angle Trigonometric Identities',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `In right triangle <span class="math"><i>ABC</i></span>, <span class="math">&ang;<i>B</i> = 90&deg;</span>, <span class="math">sin(&ang;<i>A</i>) = <span class="frac"><span class="num">2<i>k</i> + 5</span><span class="den">17</span></span></span>, and <span class="math">cos(&ang;<i>C</i>) = <span class="frac"><span class="num">4<i>k</i> &minus; 5</span><span class="den">17</span></span></span>, where <span class="math"><i>k</i></span> is a constant. If the length of hypotenuse <span class="math"><i>AC</i></span> is <span class="math">34</span>, what is the length of side <span class="math"><i>AB</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">16</span>' },
        { label: 'B', html: '<span class="math">8</span>' },
        { label: 'C', html: '<span class="math">15</span>' },
        { label: 'D', html: '<span class="math">30</span>' }
      ],
      key: 'A',
      explanation: `Because ∠A and ∠C are complementary acute angles in right triangle ABC, sin(∠A) = cos(∠C). Setting (2k + 5)/17 = (4k &minus; 5)/17 gives 2k = 10, so k = 5 and sin(∠A) = 15/17. Since sin(∠A) = BC / AC and AC = 34, BC = (15/17)(34) = 30. By the Pythagorean theorem, AB = √(34² &minus; 30²) = √256 = 16. Choice D reports BC instead of AB; Choice B forgets to scale by AC = 34.`,
      verify: () => {
        const k = 10 / 2;
        const sinA = (2 * k + 5) / 17;
        const cosC = (4 * k - 5) / 17;
        const ac = 34;
        const bc = ac * sinA;
        const ab = Math.sqrt(ac * ac - bc * bc);
        const choices = [16, 8, 15, 30];
        const matches = choices.filter(c => Math.abs(c - ab) < 1e-9);
        return Math.abs(sinA - cosC) < 1e-9 && matches.length === 1 && matches[0] === 16;
      }
    },
    {
      number: 14,
      domain: 'Algebra',
      skill: 'Linear Optimization over Systems of Inequalities',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `The system of inequalities <span class="math"><i>y</i> &le; &minus;2<i>x</i> + 14</span>, <span class="math"><i>y</i> &le; 2<i>x</i> + 2</span>, and <span class="math"><i>y</i> &ge; <span class="frac"><span class="num">2</span><span class="den">3</span></span><i>x</i> &minus; 2</span> defines a triangular region in the <span class="math"><i>xy</i></span>-plane. For all points <span class="math">(<i>x</i>, <i>y</i>)</span> in this region, what is the <strong>maximum</strong> possible value of <span class="math">5<i>x</i> + 2<i>y</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">30</span>' },
        { label: 'B', html: '<span class="math">31</span>' },
        { label: 'C', html: '<span class="math">34</span>' },
        { label: 'D', html: '<span class="math">46</span>' }
      ],
      key: 'C',
      explanation: `Find the three vertices of the feasible triangle by pairing the boundary lines: y = &minus;2x + 14 and y = 2x + 2 intersect at (3, 8); y = &minus;2x + 14 and y = (2/3)x &minus; 2 intersect at (6, 2); y = 2x + 2 and y = (2/3)x &minus; 2 intersect at (&minus;3, &minus;4). Evaluating 5x + 2y at these vertices yields 5(3) + 2(8) = 31, 5(6) + 2(2) = 34, and 5(&minus;3) + 2(&minus;4) = &minus;23. Thus the maximum is 34. Choice B evaluates at the topmost vertex (3, 8); Choice D pairs max x = 6 with max y = 8, which lies outside the region.`,
      verify: () => {
        const vertices = [
          [3, 8],
          [6, 2],
          [-3, -4]
        ];
        const feasible = (x, y) => y <= -2 * x + 14 + 1e-9 && y <= 2 * x + 2 + 1e-9 && y >= (2 / 3) * x - 2 - 1e-9;
        const maxVal = Math.max(...vertices.map(([x, y]) => 5 * x + 2 * y));
        const choices = [30, 31, 34, 46];
        const matches = choices.filter(c => Math.abs(c - maxVal) < 1e-9);
        return vertices.every(([x, y]) => feasible(x, y)) && !feasible(6, 8) && matches.length === 1 && matches[0] === 34;
      }
    },
    {
      number: 15,
      domain: 'Advanced Math',
      skill: 'Symmetry of Quadratic Functions',
      difficulty: 'Hard',
      type: 'spr',
      pretest: false,
      stem: `The quadratic function <span class="math"><i>f</i></span> is defined by <span class="math"><i>f</i>(<i>x</i>) = 2<i>x</i><sup>2</sup> &minus; 14<i>x</i> + <i>c</i></span>, where <span class="math"><i>c</i></span> is a constant. For a real number <span class="math"><i>k</i></span> such that <span class="math"><i>k</i> &ne; 3<i>k</i> &minus; 11</span>, <span class="math"><i>f</i>(<i>k</i>) = <i>f</i>(3<i>k</i> &minus; 11)</span>. What is the value of <span class="math"><i>k</i></span>?`,
      key: '9/2',
      acceptedAnswers: ['9/2', '4.5'],
      explanation: `The axis of symmetry of f(x) = 2x² &minus; 14x + c is x = &minus;(&minus;14) / (2 · 2) = 7/2. Two distinct inputs give equal outputs for a quadratic function if and only if their average equals the axis of symmetry: [k + (3k &minus; 11)] / 2 = 7/2, so 4k &minus; 11 = 7, 4k = 18, and k = 9/2 (or 4.5). Setting k = 3k &minus; 11 yields k = 5.5, which is excluded because the inputs must be distinct.`,
      verify: () => {
        const k = 9 / 2;
        const other = 3 * k - 11;
        const cs = [-10, 0, 17.5];
        const holds = cs.every(c => {
          const f = x => 2 * x * x - 14 * x + c;
          return Math.abs(f(k) - f(other)) < 1e-9;
        });
        return Math.abs(k - other) > 1e-9 && holds;
      }
    },
    {
      number: 16,
      domain: 'Geometry and Trigonometry',
      skill: 'Concentric Circles and Tangent Chord Area',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      figure: {
        svg: `<svg viewBox="0 0 260 232" width="245" aria-label="Two concentric circles with center O and shaded ring between them, where chord AB of the larger circle has length 24 and is tangent to the smaller circle at point T">
          <path d="M 130,22 A 82,82 0 1,0 130,186 A 82,82 0 1,0 130,22 Z M 130,58 A 46,46 0 1,1 130,150 A 46,46 0 1,1 130,58 Z" fill="rgba(29, 78, 216, 0.14)" fill-rule="evenodd" stroke="none"/>
          <circle cx="130" cy="104" r="82" fill="none" stroke="#0c2340" stroke-width="2"/>
          <circle cx="130" cy="104" r="46" fill="none" stroke="#0c2340" stroke-width="1.9"/>
          <line x1="62.1" y1="150" x2="197.9" y2="150" stroke="#0c2340" stroke-width="2"/>
          <line x1="130" y1="104" x2="130" y2="150" stroke="#1d4ed8" stroke-width="1.5" stroke-dasharray="4,3"/>
          <rect x="130" y="140" width="10" height="10" fill="none" stroke="#1d4ed8" stroke-width="1.4"/>
          <circle cx="130" cy="104" r="3" fill="#0c2340"/>
          <circle cx="62.1" cy="150" r="2.8" fill="#0c2340"/>
          <circle cx="197.9" cy="150" r="2.8" fill="#0c2340"/>
          <circle cx="130" cy="150" r="2.8" fill="#1d4ed8"/>
          <line x1="62.1" y1="156" x2="62.1" y2="194" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2"/>
          <line x1="197.9" y1="156" x2="197.9" y2="194" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2"/>
          <polyline points="62.1,196 62.1,202 197.9,202 197.9,196" fill="none" stroke="#1d4ed8" stroke-width="1.3"/>
          <text x="124" y="97" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#0c2340">O</text>
          <text x="45" y="155" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#0c2340">A</text>
          <text x="204" y="155" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#0c2340">B</text>
          <text x="125" y="167" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#1d4ed8">T</text>
          <text x="130" y="218" font-family="Georgia,serif" font-size="14.5" font-weight="600" fill="#1d4ed8" text-anchor="middle">24</text>
        </svg>`,
        note: 'Note: Figure not drawn to scale.'
      },
      stem: `In the figure shown, two concentric circles have center <span class="math"><i>O</i></span>. Chord <span class="math"><i>AB</i></span> of the larger circle has length <span class="math">24</span> and is tangent to the smaller circle at point <span class="math"><i>T</i></span>. What is the area of the shaded region between the two circles?`,
      choices: [
        { label: 'A', html: '<span class="math">48&pi;</span>' },
        { label: 'B', html: '<span class="math">144&pi;</span>' },
        { label: 'C', html: '<span class="math">288&pi;</span>' },
        { label: 'D', html: '<span class="math">576&pi;</span>' }
      ],
      key: 'B',
      explanation: `Let R and r be the radii of the larger and smaller circles. Because tangent AB is perpendicular to radius OT at T, OT bisects chord AB, so AT = 24 / 2 = 12. In right triangle OTA, R² &minus; r² = AT² = 12² = 144. The shaded area is πR² &minus; πr² = π(R² &minus; r²) = 144π, independent of the individual radii. Choice D squares the full chord 24 instead of half the chord.`,
      verify: () => {
        const halfChord = 24 / 2;
        const sampleAreas = [5, 9, 16].map(r => {
          const R2 = r * r + halfChord * halfChord;
          return Math.PI * (R2 - r * r);
        });
        const choices = [48 * Math.PI, 144 * Math.PI, 288 * Math.PI, 576 * Math.PI];
        const matches = choices.filter(c => sampleAreas.every(a => Math.abs(c - a) < 1e-9));
        return matches.length === 1 && Math.abs(choices[1] - sampleAreas[0]) < 1e-9;
      }
    },
    {
      number: 17,
      domain: 'Algebra',
      skill: 'Dual Linear Inequality Optimization',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `A warehouse fulfills freight orders using two truck types. Each Type A truck carries <span class="math">5</span> pallets of dry goods and <span class="math">1</span> pallet of cold storage, while each Type B truck carries <span class="math">2</span> pallets of dry goods and <span class="math">4</span> pallets of cold storage. A shipment requires <strong>at least</strong> <span class="math">50</span> pallets of dry goods and <strong>at least</strong> <span class="math">46</span> pallets of cold storage. What is the <strong>minimum</strong> total number of trucks (<span class="math">Type A + Type B</span>) needed to fulfill the shipment?`,
      choices: [
        { label: 'A', html: '<span class="math">16</span>' },
        { label: 'B', html: '<span class="math">14</span>' },
        { label: 'C', html: '<span class="math">19</span>' },
        { label: 'D', html: '<span class="math">22</span>' }
      ],
      key: 'A',
      explanation: `Let x be the number of Type A trucks and y be the number of Type B trucks (x, y ≥ 0). The constraints are 5x + 2y ≥ 50 and x + 4y ≥ 46. Adding both inequalities yields 6x + 6y ≥ 96, so x + y ≥ 16. Equality is achieved at the intersection x = 6, y = 10 (5(6) + 2(10) = 50 and 6 + 4(10) = 46), giving a minimum total of 16 trucks.`,
      verify: () => {
        let minTotal = Infinity;
        for (let x = 0; x <= 50; x++) {
          for (let y = 0; y <= 50; y++) {
            if (5 * x + 2 * y >= 50 && x + 4 * y >= 46) {
              minTotal = Math.min(minTotal, x + y);
            }
          }
        }
        const choices = [16, 14, 19, 22];
        const matches = choices.filter(c => c === minTotal);
        return minTotal === 16 && matches.length === 1;
      }
    },
    {
      number: 18,
      domain: 'Advanced Math',
      skill: 'Equating Exponential Growth Models with Different Doubling Periods',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `Two bacterial cultures are grown in separate flasks starting at time <span class="math"><i>t</i> = 0</span> hours. Culture P begins with <span class="math">120</span> cells and doubles every <span class="math">4</span> hours. Culture Q begins with <span class="math">1,920</span> cells and doubles every <span class="math">12</span> hours. At a certain time <span class="math"><i>t</i> &gt; 0</span>, both cultures contain the exact same number of cells. How many cells are in each culture at that time?`,
      choices: [
        { label: 'A', html: '<span class="math">960</span>' },
        { label: 'B', html: '<span class="math">3,840</span>' },
        { label: 'C', html: '<span class="math">7,680</span>' },
        { label: 'D', html: '<span class="math">15,360</span>' }
      ],
      key: 'C',
      explanation: `Model the populations as P(t) = 120 · 2^(t/4) and Q(t) = 1,920 · 2^(t/12). Setting P(t) = Q(t) and dividing by 120 gives 2^(t/4) = 16 · 2^(t/12) = 2^(4 + t/12). Equating exponents gives t/4 = 4 + t/12, so t/6 = 4 and t = 24 hours. At t = 24, P(24) = 120 · 2^(24/4) = 120 · 64 = 7,680 cells (and Q(24) = 1,920 · 4 = 7,680).`,
      verify: () => {
        const t = 4 / (1 / 4 - 1 / 12);
        const popP = 120 * Math.pow(2, t / 4);
        const popQ = 1920 * Math.pow(2, t / 12);
        const choices = [960, 3840, 7680, 15360];
        const matches = choices.filter(c => Math.abs(c - popP) < 1e-9);
        return Math.abs(popP - popQ) < 1e-9 && matches.length === 1 && matches[0] === 7680;
      }
    },
    {
      number: 19,
      domain: 'Problem-Solving and Data Analysis',
      skill: 'Interpreting Margin of Error and Confidence Intervals',
      difficulty: 'Hard',
      type: 'mc',
      pretest: true,
      stem: `A polling agency selected a random sample of <span class="math">1,200</span> registered voters across a state and found that <span class="math">43%</span> favored a municipal bond proposal, with an associated margin of error of <span class="math">2.8</span> percentage points at the <span class="math">95%</span> confidence level. Based on this survey, which of the following statements is best supported?`,
      choices: [
        { label: 'A', html: 'Exactly <span class="math">43%</span> of all registered voters in the state favor the municipal bond proposal.' },
        { label: 'B', html: 'It is plausible that between <span class="math">40.2%</span> and <span class="math">45.8%</span> of all registered voters in the state favor the municipal bond proposal.' },
        { label: 'C', html: 'Between <span class="math">40.2%</span> and <span class="math">45.8%</span> of the <span class="math">1,200</span> surveyed voters are undecided about the proposal.' },
        { label: 'D', html: 'If the survey is repeated with a new random sample of <span class="math">1,200</span> voters, the new sample proportion is guaranteed to fall between <span class="math">40.2%</span> and <span class="math">45.8%</span>.' }
      ],
      key: 'B',
      explanation: `A sample proportion of 43% with a margin of error of 2.8 percentage points at the 95% confidence level yields the plausible interval 43% ± 2.8%, or 40.2% to 45.8%, for the true population percentage of all registered voters in the state. Choice A ignores sampling variability; Choice C misinterprets the interval as undecided respondents; Choice D falsely claims a 95% confidence interval guarantees future sample outcomes.`,
      verify: () => {
        const low = 43 - 2.8;
        const high = 43 + 2.8;
        const claims = [
          { exactPoint: true, plausiblePop: false, undecided: false, guaranteed: false },
          { exactPoint: false, plausiblePop: Math.abs(low - 40.2) < 1e-9 && Math.abs(high - 45.8) < 1e-9, undecided: false, guaranteed: false },
          { exactPoint: false, plausiblePop: false, undecided: true, guaranteed: false },
          { exactPoint: false, plausiblePop: false, undecided: false, guaranteed: true }
        ];
        const valid = claims.map(c => !c.exactPoint && c.plausiblePop && !c.undecided && !c.guaranteed);
        return valid.filter(Boolean).length === 1 && valid[1] === true;
      }
    },
    {
      number: 20,
      domain: 'Advanced Math',
      skill: 'Parabola Axis of Symmetry Under Linear Shift',
      difficulty: 'Hard',
      type: 'spr',
      pretest: false,
      stem: `In the <span class="math"><i>xy</i></span>-plane, the graph of the quadratic function <span class="math"><i>y</i> = <i>g</i>(<i>x</i>)</span> has its vertex on the line <span class="math"><i>x</i> = 4</span>. The function <span class="math"><i>p</i></span> is defined by <span class="math"><i>p</i>(<i>x</i>) = <i>g</i>(<i>x</i>) + 3<i>x</i></span>. If <span class="math"><i>p</i>(1) = 19</span>, what is the value of <span class="math"><i>p</i>(7)</span>?`,
      key: '37',
      acceptedAnswers: ['37'],
      explanation: `From p(1) = g(1) + 3(1) = 19, we get g(1) = 16. Because g is a quadratic function whose vertex lies on x = 4, its graph is symmetric across the line x = 4. Since 7 and 1 are each 3 units from 4, g(7) = g(1) = 16. Therefore p(7) = g(7) + 3(7) = 16 + 21 = 37.`,
      verify: () => {
        const as = [-2, 1, 28 / 9];
        const results = as.map(a => {
          const k = 16 - a * Math.pow(1 - 4, 2);
          const g = x => a * Math.pow(x - 4, 2) + k;
          const p = x => g(x) + 3 * x;
          return Math.abs(p(1) - 19) < 1e-9 ? p(7) : NaN;
        });
        return results.every(v => Math.abs(v - 37) < 1e-9);
      }
    },
    {
      number: 21,
      domain: 'Algebra',
      skill: 'Literal Equations for Weighted Average Speed',
      difficulty: 'Hard',
      type: 'mc',
      pretest: true,
      stem: `A freight train travels a distance <span class="math"><i>d</i></span> miles at a constant speed of <span class="math"><i>v</i><sub>1</sub></span> miles per hour and then immediately travels an additional <span class="math">2<i>d</i></span> miles at a constant speed of <span class="math"><i>v</i><sub>2</sub></span> miles per hour (<span class="math"><i>d</i>, <i>v</i><sub>1</sub>, <i>v</i><sub>2</sub> &gt; 0</span>). Which expression gives the train&rsquo;s average speed, in miles per hour, over the entire <span class="math">3<i>d</i></span>-mile trip?`,
      choices: [
        { label: 'A', html: '<span class="math"><span class="frac"><span class="num"><i>v</i><sub>1</sub> + 2<i>v</i><sub>2</sub></span><span class="den">3</span></span></span>' },
        { label: 'B', html: '<span class="math"><span class="frac"><span class="num">3<i>v</i><sub>1</sub><i>v</i><sub>2</sub></span><span class="den"><i>v</i><sub>1</sub> + 2<i>v</i><sub>2</sub></span></span></span>' },
        { label: 'C', html: '<span class="math"><span class="frac"><span class="num">2<i>v</i><sub>1</sub><i>v</i><sub>2</sub></span><span class="den"><i>v</i><sub>1</sub> + <i>v</i><sub>2</sub></span></span></span>' },
        { label: 'D', html: '<span class="math"><span class="frac"><span class="num">3<i>v</i><sub>1</sub><i>v</i><sub>2</sub></span><span class="den">2<i>v</i><sub>1</sub> + <i>v</i><sub>2</sub></span></span></span>' }
      ],
      key: 'D',
      explanation: `Average speed equals total distance divided by total time. Total distance is d + 2d = 3d, and total time is d/v₁ + 2d/v₂ = d(v₂ + 2v₁) / (v₁v₂). Dividing 3d by total time cancels d and yields (3v₁v₂) / (2v₁ + v₂). Choice A takes a weighted arithmetic mean of speeds; Choice B reverses the coefficients in the denominator; Choice C assumes equal distances.`,
      verify: () => {
        const pairs = [
          [30, 60],
          [40, 50],
          [25, 75]
        ];
        const avg = (v1, v2) => 3 / (1 / v1 + 2 / v2);
        const candidates = [
          (v1, v2) => (v1 + 2 * v2) / 3,
          (v1, v2) => (3 * v1 * v2) / (v1 + 2 * v2),
          (v1, v2) => (2 * v1 * v2) / (v1 + v2),
          (v1, v2) => (3 * v1 * v2) / (2 * v1 + v2)
        ];
        const matches = candidates.filter(fn => pairs.every(([v1, v2]) => Math.abs(fn(v1, v2) - avg(v1, v2)) < 1e-9));
        return matches.length === 1 && matches[0] === candidates[3];
      }
    },
    {
      number: 22,
      domain: 'Advanced Math',
      skill: 'Rational Equations Yielding Quadratics with Extraneous Roots',
      difficulty: 'Hard',
      type: 'spr',
      pretest: false,
      stem: `What is the <strong>sum</strong> of all real solutions to the equation <span class="math"><span class="frac"><span class="num">2<i>x</i></span><span class="den"><i>x</i> &minus; 3</span></span> &minus; <span class="frac"><span class="num">5</span><span class="den"><i>x</i> + 2</span></span> = <span class="frac"><span class="num">30</span><span class="den"><i>x</i><sup>2</sup> &minus; <i>x</i> &minus; 6</span></span></span>?`,
      key: '-5/2',
      acceptedAnswers: ['-5/2', '-2.5'],
      explanation: `Notice x² &minus; x &minus; 6 = (x &minus; 3)(x + 2), so x ≠ 3 and x ≠ &minus;2. Multiplying every term by (x &minus; 3)(x + 2) gives 2x(x + 2) &minus; 5(x &minus; 3) = 30, which expands to 2x² &minus; x + 15 = 30, or 2x² &minus; x &minus; 15 = 0. Factoring yields (2x + 5)(x &minus; 3) = 0, giving candidates x = &minus;5/2 and x = 3. Because x = 3 makes denominators zero (extraneous), the only valid solution is x = &minus;5/2 (or &minus;2.5).`,
      verify: () => {
        const disc = (-1) * (-1) - 4 * 2 * (-15);
        const candidates = [(1 - Math.sqrt(disc)) / 4, (1 + Math.sqrt(disc)) / 4];
        const valid = candidates.filter(x => {
          if (Math.abs(x - 3) < 1e-9 || Math.abs(x + 2) < 1e-9) return false;
          const lhs = (2 * x) / (x - 3) - 5 / (x + 2);
          const rhs = 30 / (x * x - x - 6);
          return Math.abs(lhs - rhs) < 1e-9;
        });
        const sum = valid.reduce((a, b) => a + b, 0);
        return candidates.some(x => Math.abs(x - 3) < 1e-9) && valid.length === 1 && Math.abs(sum - (-2.5)) < 1e-9;
      }
    }
  ]
};

const mathM2 = {
  id: 'math-m2',
  section: 'Math',
  sectionNumber: 2,
  moduleNumber: 2,
  tier: 'Band 7 Max • Module 2',
  title: 'Section 2, Module 2: Math',
  shortTitle: 'Math Module 2 (Upper)',
  durationSeconds: 35 * 60,
  totalQuestions: 22,
  scoredQuestions: 20,
  pretestQuestions: [9, 18],
  directions: MATH_DIRECTIONS,
  questions: [
    {
      number: 1,
      domain: 'Advanced Math',
      skill: 'Parametric Quadratic Extrema and Evaluation',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `The quadratic function <span class="math"><i>f</i></span> is defined by <span class="math"><i>f</i>(<i>x</i>) = 2<i>x</i><sup>2</sup> &minus; 8<i>px</i> + 10<i>p</i><sup>2</sup> &minus; 11</span>, where <span class="math"><i>p</i></span> is a constant and <span class="math"><i>p</i> &lt; 0</span>. If the minimum value of <span class="math"><i>f</i>(<i>x</i>)</span> is <span class="math">21</span>, what is the value of <span class="math"><i>f</i>(1)</span>?`,
      choices: [
        { label: 'A', html: '<span class="math">47</span>' },
        { label: 'B', html: '<span class="math">119</span>' },
        { label: 'C', html: '<span class="math">183</span>' },
        { label: 'D', html: '<span class="math">161</span>' }
      ],
      key: 'C',
      explanation: `The parabola opens upward with vertex at x = 8p / (2 · 2) = 2p. Evaluating the minimum gives f(2p) = 2(4p²) &minus; 8p(2p) + 10p² &minus; 11 = 2p² &minus; 11. Setting 2p² &minus; 11 = 21 gives 2p² = 32, or p² = 16; since p < 0, p = &minus;4. Therefore f(x) = 2x² + 32x + 149, and f(1) = 2 + 32 + 149 = 183. Choice B uses p = +4 instead of p < 0.`,
      verify: () => {
        const p = -Math.sqrt((21 + 11) / 2);
        const f = x => 2 * x * x - 8 * p * x + 10 * p * p - 11;
        const minVal = f(2 * p);
        const val1 = f(1);
        const choices = [47, 119, 183, 161];
        const matches = choices.filter(c => Math.abs(c - val1) < 1e-9);
        return p < 0 && Math.abs(minVal - 21) < 1e-9 && matches.length === 1 && matches[0] === 183;
      }
    },
    {
      number: 2,
      domain: 'Algebra',
      skill: 'Homogeneous Three-Variable Linear Systems and Ratios',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `If <span class="math"><i>x</i></span>, <span class="math"><i>y</i></span>, and <span class="math"><i>z</i></span> are nonzero real numbers satisfying <span class="math"><i>x</i> + <i>y</i> &minus; <i>z</i> = 0</span> and <span class="math">2<i>x</i> &minus; 3<i>y</i> + <i>z</i> = 0</span>, what is the value of <span class="math"><span class="frac"><span class="num">3<i>x</i> + <i>z</i></span><span class="den">2<i>y</i></span></span></span>?`,
      choices: [
        { label: 'A', html: '<span class="math"><span class="frac"><span class="num">7</span><span class="den">6</span></span></span>' },
        { label: 'B', html: '<span class="math"><span class="frac"><span class="num">11</span><span class="den">6</span></span></span>' },
        { label: 'C', html: '<span class="math"><span class="frac"><span class="num">1</span><span class="den">6</span></span></span>' },
        { label: 'D', html: '<span class="math"><span class="frac"><span class="num">11</span><span class="den">3</span></span></span>' }
      ],
      key: 'B',
      explanation: `Add the two equations directly to eliminate z: (x + y &minus; z) + (2x &minus; 3y + z) = 0 gives 3x &minus; 2y = 0, so x = (2/3)y. Substituting into x + y &minus; z = 0 gives z = (2/3)y + y = (5/3)y. Therefore (3x + z) / (2y) = (2y + (5/3)y) / (2y) = (11/3) / 2 = 11/6. Choice D omits the factor of 2 in the denominator.`,
      verify: () => {
        const ratios = [3, 9, -6].map(y => {
          const x = (2 / 3) * y;
          const z = x + y;
          const ok = Math.abs(x + y - z) < 1e-9 && Math.abs(2 * x - 3 * y + z) < 1e-9;
          return ok ? (3 * x + z) / (2 * y) : NaN;
        });
        const choices = [7 / 6, 11 / 6, 1 / 6, 11 / 3];
        const matches = choices.filter(c => ratios.every(r => Math.abs(c - r) < 1e-9));
        return matches.length === 1 && Math.abs(choices[1] - ratios[0]) < 1e-9;
      }
    },
    {
      number: 3,
      domain: 'Geometry and Trigonometry',
      skill: 'Frustum Volume via Similar Right Circular Cones',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      figure: {
        svg: `<svg viewBox="0 0 296 230" width="270" aria-label="Right circular cone of base radius 12 cm and height 18 cm sliced horizontally 6 cm above its base to form a frustum">
          <path d="M 63,135.3 A 52,12 0 0,0 167,135.3 L 193,192 A 78,18 0 0,1 37,192 Z" fill="rgba(29, 78, 216, 0.12)" stroke="none"/>
          <path d="M 37,192 A 78,18 0 0,1 193,192" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,3"/>
          <path d="M 37,192 A 78,18 0 0,0 193,192" fill="none" stroke="#0c2340" stroke-width="2"/>
          <path d="M 63,135.3 A 52,12 0 0,1 167,135.3" fill="none" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/>
          <path d="M 63,135.3 A 52,12 0 0,0 167,135.3" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>
          <line x1="115" y1="22" x2="37" y2="192" stroke="#0c2340" stroke-width="2"/>
          <line x1="115" y1="22" x2="193" y2="192" stroke="#0c2340" stroke-width="2"/>
          <line x1="115" y1="22" x2="115" y2="192" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/>
          <line x1="115" y1="192" x2="193" y2="192" stroke="#0c2340" stroke-width="1.6"/>
          <circle cx="115" cy="192" r="2.4" fill="#0c2340"/>
          <polyline points="196,135.3 202,135.3 202,192 196,192" fill="none" stroke="#1d4ed8" stroke-width="1.2"/>
          <polyline points="242,22 248,22 248,192 242,192" fill="none" stroke="#0c2340" stroke-width="1.2"/>
          <text x="154" y="186" font-family="Georgia,serif" font-size="13" font-weight="600" fill="#0c2340" text-anchor="middle">12 cm</text>
          <text x="206" y="167" font-family="Georgia,serif" font-size="12.5" font-weight="600" fill="#1d4ed8">6 cm</text>
          <text x="253" y="111" font-family="Georgia,serif" font-size="12.5" font-weight="600" fill="#0c2340">18 cm</text>
        </svg>`,
        note: 'Note: Figure not drawn to scale.'
      },
      stem: `A solid right circular cone has a base radius of <span class="math">12</span> centimeters and a total height of <span class="math">18</span> centimeters. A plane parallel to the base cuts the cone <span class="math">6</span> centimeters above the base, and the top cone is removed. What is the volume, in cubic centimeters, of the remaining shaded bottom portion?`,
      choices: [
        { label: 'A', html: '<span class="math">256&pi;</span>' },
        { label: 'B', html: '<span class="math">480&pi;</span>' },
        { label: 'C', html: '<span class="math">576&pi;</span>' },
        { label: 'D', html: '<span class="math">608&pi;</span>' }
      ],
      key: 'D',
      explanation: `The full cone has volume V_full = (1/3)π(12²)(18) = 864π cm³. Removing the bottom 6 cm leaves a top cone of height 18 &minus; 6 = 12 cm, which is similar to the full cone with height ratio 12 / 18 = 2 / 3. Its volume is (2/3)³ · 864π = (8/27)(864π) = 256π cm³. Subtracting gives 864π &minus; 256π = 608π cm³. Choice A is the removed top cone; Choice B uses the squared ratio (2/3)² instead of (2/3)³; Choice C uses the linear ratio 2/3.`,
      verify: () => {
        const rFull = 12;
        const hFull = 18;
        const hTop = hFull - 6;
        const rTop = rFull * (hTop / hFull);
        const vFull = (1 / 3) * Math.PI * rFull * rFull * hFull;
        const vTop = (1 / 3) * Math.PI * rTop * rTop * hTop;
        const vFrustum = vFull - vTop;
        const choices = [256 * Math.PI, 480 * Math.PI, 576 * Math.PI, 608 * Math.PI];
        const matches = choices.filter(c => Math.abs(c - vFrustum) < 1e-9);
        return matches.length === 1 && Math.abs(choices[3] - vFrustum) < 1e-9;
      }
    },
    {
      number: 4,
      domain: 'Advanced Math',
      skill: 'Root Multiplicity and Shared Zeros in Factored Cubics',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `The equation <span class="math">(<i>x</i> &minus; 2)(<i>x</i><sup>2</sup> &minus; <i>kx</i> + 16) = 0</span>, where <span class="math"><i>k</i></span> is a positive constant, has <strong>exactly two</strong> distinct real solutions. What is the sum of all possible values of <span class="math"><i>k</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">18</span>' },
        { label: 'B', html: '<span class="math">8</span>' },
        { label: 'C', html: '<span class="math">10</span>' },
        { label: 'D', html: '<span class="math">12</span>' }
      ],
      key: 'A',
      explanation: `Since x = 2 is already a root, exactly two distinct real solutions arise in two ways: (1) x² &minus; kx + 16 = 0 has a single repeated root not equal to 2, which requires discriminant k² &minus; 64 = 0; with k > 0 this gives k = 8 (root x = 4, solution set {2, 4}); or (2) x² &minus; kx + 16 = 0 has two distinct real roots one of which is x = 2, requiring 4 &minus; 2k + 16 = 0, so k = 10 (roots x = 2 and x = 8, solution set {2, 8}). Summing gives 8 + 10 = 18.`,
      verify: () => {
        const countDistinctRoots = k => {
          const roots = new Set([2]);
          const disc = k * k - 64;
          if (disc > 1e-9) {
            const r1 = (k - Math.sqrt(disc)) / 2;
            const r2 = (k + Math.sqrt(disc)) / 2;
            if (Math.abs(r1 - 2) > 1e-9) roots.add(Number(r1.toFixed(6)));
            if (Math.abs(r2 - 2) > 1e-9) roots.add(Number(r2.toFixed(6)));
          } else if (Math.abs(disc) <= 1e-9) {
            const r = k / 2;
            if (Math.abs(r - 2) > 1e-9) roots.add(Number(r.toFixed(6)));
          }
          return roots.size;
        };
        const kRepeated = Math.sqrt(4 * 16);
        const kShared = (4 + 16) / 2;
        const candidates = [kRepeated, kShared];
        const ok =
          kRepeated !== kShared &&
          candidates.every(k => k > 0 && countDistinctRoots(k) === 2) &&
          [7.5, 8.5, 9.5, 10.5].every(k => countDistinctRoots(k) !== 2);
        const sum = candidates.reduce((a, b) => a + b, 0);
        const choices = [18, 8, 10, 12];
        const matches = choices.filter(c => Math.abs(c - sum) < 1e-9);
        return ok && matches.length === 1 && matches[0] === 18;
      }
    },
    {
      number: 5,
      domain: 'Problem-Solving and Data Analysis',
      skill: 'Sequential Percentage Changes and Cross-Group Ratios',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `From 2021 to 2022, the population of Town A increased by <span class="math">50%</span>, and from 2022 to 2023, its population decreased by <span class="math">20%</span>. Over the two-year period from 2021 to 2023, the population of Town B increased by <span class="math">56%</span>. If Town A and Town B had the same population in 2023, the 2021 population of Town A was what percent of the 2021 population of Town B?`,
      choices: [
        { label: 'A', html: '<span class="math">120%</span>' },
        { label: 'B', html: '<span class="math">126%</span>' },
        { label: 'C', html: '<span class="math">130%</span>' },
        { label: 'D', html: '<span class="math">136%</span>' }
      ],
      key: 'C',
      explanation: `Let A₀ and B₀ be the 2021 populations of Town A and Town B. In 2023, Town A has population (1.50)(0.80)A₀ = 1.20A₀, and Town B has population 1.56B₀. Setting 1.20A₀ = 1.56B₀ yields A₀ / B₀ = 1.56 / 1.20 = 1.30, or 130%. Choice A mistakenly combines +50% and &minus;20% additively to get 1.30A₀ = 1.56B₀.`,
      verify: () => {
        const factorA = 1.5 * 0.8;
        const factorB = 1.56;
        const pct = (factorB / factorA) * 100;
        const choices = [120, 126, 130, 136];
        const matches = choices.filter(c => Math.abs(c - pct) < 1e-9);
        return matches.length === 1 && matches[0] === 130;
      }
    },
    {
      number: 6,
      domain: 'Algebra',
      skill: 'Parametric Linear Systems with Coordinate Constraints',
      difficulty: 'Hard',
      type: 'spr',
      pretest: false,
      stem: `In the system of equations below, <span class="math"><i>k</i></span> is a constant:<br><div style="margin:10px 0 10px 18px;"><span class="math">2<i>x</i> + 3<i>y</i> = 3<i>k</i> + 9</span><br><span class="math"><i>x</i> &minus; 2<i>y</i> = <i>k</i> &minus; 7</span></div>If the solution <span class="math">(<i>x</i>, <i>y</i>)</span> to the system satisfies <span class="math"><i>x</i> + <i>y</i> = &minus;5</span>, what is the value of <span class="math"><i>k</i></span>?`,
      key: '-11/2',
      acceptedAnswers: ['-11/2', '-5.5'],
      explanation: `Multiply the second equation by 2 to get 2x &minus; 4y = 2k &minus; 14, and subtract from the first equation: 7y = k + 23, so y = (k + 23)/7. Substituting back gives x = (k &minus; 7) + 2(k + 23)/7 = (9k &minus; 3)/7. Thus x + y = (10k + 20)/7 = &minus;5, so 10k + 20 = &minus;35, 10k = &minus;55, and k = &minus;11/2 (or &minus;5.5).`,
      verify: () => {
        const k = -11 / 2;
        const det = 2 * (-2) - 3 * 1;
        const r1 = 3 * k + 9;
        const r2 = k - 7;
        const x = (r1 * (-2) - 3 * r2) / det;
        const y = (2 * r2 - r1 * 1) / det;
        return Math.abs(2 * x + 3 * y - r1) < 1e-9 && Math.abs(x - 2 * y - r2) < 1e-9 && Math.abs((x + y) - (-5)) < 1e-9;
      }
    },
    {
      number: 7,
      domain: 'Algebra',
      skill: 'Parametric Linear Intersections Restricted by Quadrant',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `In the <span class="math"><i>xy</i></span>-plane, the lines <span class="math"><i>y</i> = 2<i>x</i> &minus; 6</span> and <span class="math"><i>y</i> = &minus;<i>x</i> + <i>k</i></span>, where <span class="math"><i>k</i></span> is a constant, intersect at a point in <strong>Quadrant IV</strong> (<span class="math"><i>x</i> &gt; 0</span> and <span class="math"><i>y</i> &lt; 0</span>). Which inequality represents all possible values of <span class="math"><i>k</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math"><i>k</i> &lt; 3</span>' },
        { label: 'B', html: '<span class="math">&minus;6 &lt; <i>k</i> &lt; 3</span>' },
        { label: 'C', html: '<span class="math">&minus;3 &lt; <i>k</i> &lt; 6</span>' },
        { label: 'D', html: '<span class="math"><i>k</i> &lt; &minus;6</span> or <span class="math"><i>k</i> &gt; 3</span>' }
      ],
      key: 'B',
      explanation: `Equate the expressions: 2x &minus; 6 = &minus;x + k gives 3x = k + 6, so x = (k + 6)/3 and y = 2(k + 6)/3 &minus; 6 = (2k &minus; 6)/3. Quadrant IV requires x > 0 (so k + 6 > 0, giving k > &minus;6) and y < 0 (so 2k &minus; 6 < 0, giving k < 3). Combining yields &minus;6 < k < 3. Choice A omits the x > 0 constraint.`,
      verify: () => {
        const inQ4 = k => {
          const x = (k + 6) / 3;
          const y = 2 * x - 6;
          return x > 0 && y < 0;
        };
        const grid = [];
        for (let k = -10; k <= 10; k += 0.5) grid.push(k);
        const predicates = [
          k => k < 3,
          k => k > -6 && k < 3,
          k => k > -3 && k < 6,
          k => k < -6 || k > 3
        ];
        const matches = predicates.filter(pred => grid.every(k => pred(k) === inQ4(k)));
        return matches.length === 1 && matches[0] === predicates[1];
      }
    },
    {
      number: 8,
      domain: 'Advanced Math',
      skill: 'Interpreting and Solving Square-Root Function Graphs',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      figure: {
        svg: `<svg viewBox="0 0 300 260" width="280" aria-label="Coordinate plane showing square-root curve y = f(x) with endpoint at (-2, 7) and passing downward through (2, 1)">
          <defs>
            <pattern id="grid3m2q8" width="20" height="18" patternUnits="userSpaceOnUse" x="40" y="22">
              <path d="M 20 0 L 0 0 0 18" fill="none" stroke="#e2e8f0" stroke-width="1"/>
            </pattern>
          </defs>
          <rect x="40" y="22" width="220" height="198" fill="url(#grid3m2q8)" stroke="#cbd5e1" stroke-width="1"/>
          <line x1="30" y1="166" x2="270" y2="166" stroke="#0c2340" stroke-width="1.7"/>
          <line x1="100" y1="228" x2="100" y2="12" stroke="#0c2340" stroke-width="1.7"/>
          <polygon points="272,166 264,162 264,170" fill="#0c2340"/>
          <polygon points="100,10 96,18 104,18" fill="#0c2340"/>
          <text x="276" y="170" font-family="Georgia,serif" font-style="italic" font-size="13" fill="#0c2340">x</text>
          <text x="105" y="15" font-family="Georgia,serif" font-style="italic" font-size="13" fill="#0c2340">y</text>
          <g font-family="JetBrains Mono,monospace" font-size="9.5" fill="#475569" text-anchor="middle">
            <text x="60" y="180">-2</text>
            <text x="140" y="180">2</text>
            <text x="180" y="180">4</text>
            <text x="220" y="180">6</text>
            <text x="260" y="180">8</text>
          </g>
          <g font-family="JetBrains Mono,monospace" font-size="9.5" fill="#475569" text-anchor="end">
            <text x="95" y="62">6</text>
            <text x="95" y="98">4</text>
            <text x="95" y="134">2</text>
            <text x="95" y="206">-2</text>
          </g>
          <polyline points="60,40 62,57.1 65,67 70,78.2 80,94 100,116.4 120,133.5 140,148 180,172.3 240,202 260,210.8" fill="none" stroke="#1d4ed8" stroke-width="2.3" stroke-linecap="round"/>
          <circle cx="60" cy="40" r="4.2" fill="#1d4ed8"/>
          <circle cx="140" cy="148" r="4" fill="#1d4ed8"/>
          <rect x="65" y="26" width="49" height="14" rx="2" fill="#ffffff"/>
          <text x="68" y="37" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="600" fill="#0c2340">(-2, 7)</text>
          <text x="147" y="144" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="600" fill="#0c2340">(2, 1)</text>
        </svg>`
      },
      stem: `The graph of <span class="math"><i>y</i> = <i>f</i>(<i>x</i>)</span> is shown in the <span class="math"><i>xy</i></span>-plane, where <span class="math"><i>f</i>(<i>x</i>) = <i>a</i><span class="rad"><span class="rad-inner"><i>x</i> &minus; <i>h</i></span></span> + <i>k</i></span> for <span class="math"><i>x</i> &ge; <i>h</i></span>, and <span class="math"><i>a</i></span>, <span class="math"><i>h</i></span>, and <span class="math"><i>k</i></span> are constants. The graph begins at endpoint <span class="math">(&minus;2, 7)</span> and passes through <span class="math">(2, 1)</span>. For what value of <span class="math"><i>x</i></span> does <span class="math"><i>f</i>(<i>x</i>) = &minus;5</span>?`,
      choices: [
        { label: 'A', html: '<span class="math">14</span>' },
        { label: 'B', html: '<span class="math">18</span>' },
        { label: 'C', html: '<span class="math">62</span>' },
        { label: 'D', html: '<span class="math">66</span>' }
      ],
      key: 'A',
      explanation: `Because the endpoint is (&minus;2, 7), h = &minus;2 and k = 7, so f(x) = a√(x + 2) + 7. Substituting (2, 1) gives a√(2 + 2) + 7 = 1, so 2a = &minus;6 and a = &minus;3. Solving &minus;3√(x + 2) + 7 = &minus;5 yields &minus;3√(x + 2) = &minus;12, or √(x + 2) = 4. Squaring gives x + 2 = 16, so x = 14. Choice B uses x &minus; 2 instead of x + 2; Choice C omits taking √4 = 2 when solving for a.`,
      verify: () => {
        const h = -2;
        const k = 7;
        const a = (1 - k) / Math.sqrt(2 - h);
        const f = x => a * Math.sqrt(x - h) + k;
        const choices = [14, 18, 62, 66];
        const matches = choices.filter(x => x >= h && Math.abs(f(x) - (-5)) < 1e-9);
        return matches.length === 1 && matches[0] === 14;
      }
    },
    {
      number: 9,
      domain: 'Geometry and Trigonometry',
      skill: 'Perpendicular Intersecting Chords and Circle Radius',
      difficulty: 'Hard',
      type: 'spr',
      pretest: true,
      figure: {
        svg: `<svg viewBox="0 0 260 220" width="245" aria-label="Circle with center O and perpendicular chords AB and CD intersecting at right angle at E, with AE equal to 9, EB equal to 39, and CE equal to 13">
          <circle cx="130" cy="110" r="80" fill="none" stroke="#0c2340" stroke-width="2"/>
          <line x1="53.2" y1="132.4" x2="206.8" y2="132.4" stroke="#0c2340" stroke-width="1.9"/>
          <line x1="82" y1="46" x2="82" y2="174" stroke="#0c2340" stroke-width="1.9"/>
          <rect x="82" y="122.4" width="10" height="10" fill="none" stroke="#1d4ed8" stroke-width="1.4"/>
          <circle cx="130" cy="110" r="3" fill="#1d4ed8"/>
          <circle cx="82" cy="132.4" r="2.8" fill="#0c2340"/>
          <text x="135" y="107" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#1d4ed8">O</text>
          <text x="37" y="137" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#0c2340">A</text>
          <text x="213" y="137" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#0c2340">B</text>
          <text x="77" y="191" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#0c2340">C</text>
          <text x="77" y="38" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#0c2340">D</text>
          <text x="67" y="126" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#1d4ed8">E</text>
          <text x="66" y="148" font-family="Georgia,serif" font-size="13.5" font-weight="600" fill="#0c2340" text-anchor="middle">9</text>
          <text x="145" y="148" font-family="Georgia,serif" font-size="13.5" font-weight="600" fill="#0c2340" text-anchor="middle">39</text>
          <text x="90" y="159" font-family="Georgia,serif" font-size="13.5" font-weight="600" fill="#0c2340">13</text>
        </svg>`,
        note: 'Note: Figure drawn to scale.'
      },
      stem: `In the circle shown with center <span class="math"><i>O</i></span>, chords <span class="math"><i>AB</i></span> and <span class="math"><i>CD</i></span> intersect at a right angle at point <span class="math"><i>E</i></span>. If <span class="math"><i>AE</i> = 9</span>, <span class="math"><i>EB</i> = 39</span>, and <span class="math"><i>CE</i> = 13</span>, what is the radius of the circle?`,
      key: '25',
      acceptedAnswers: ['25'],
      explanation: `By the intersecting chords theorem, AE · EB = CE · ED, so 9 × 39 = 13 × ED, giving ED = 27. Thus AB = 9 + 39 = 48 (half-length 24) and CD = 13 + 27 = 40 (half-length 20). The perpendicular from center O to CD bisects CD at distance 20 &minus; 13 = 7 from E, which equals the distance from O to chord AB. Applying the Pythagorean theorem to half of AB and this perpendicular distance gives radius R = √(24² + 7²) = √625 = 25.`,
      verify: () => {
        const ae = 9;
        const eb = 39;
        const ce = 13;
        const ed = (ae * eb) / ce;
        const halfAb = (ae + eb) / 2;
        const halfCd = (ce + ed) / 2;
        const distToAb = halfCd - ce;
        const r = Math.sqrt(halfAb * halfAb + distToAb * distToAb);
        const rAlt = Math.sqrt(halfCd * halfCd + (halfAb - ae) * (halfAb - ae));
        return Math.abs(r - rAlt) < 1e-9 && Math.abs(r - 25) < 1e-9;
      }
    },
    {
      number: 10,
      domain: 'Algebra',
      skill: 'Linear Function Composition and Fixed-Point Equations',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `The linear functions <span class="math"><i>f</i></span> and <span class="math"><i>g</i></span> satisfy <span class="math"><i>f</i>(1) = 4</span>, <span class="math"><i>f</i>(4) = 13</span>, and <span class="math"><i>g</i>(<i>f</i>(<i>x</i>)) = 6<i>x</i> &minus; 5</span> for all real numbers <span class="math"><i>x</i></span>. For what value of <span class="math"><i>c</i></span> does <span class="math"><i>f</i>(<i>c</i>) = <i>g</i>(<i>c</i>)</span>?`,
      choices: [
        { label: 'A', html: '<span class="math">&minus;3</span>' },
        { label: 'B', html: '<span class="math">2</span>' },
        { label: 'C', html: '<span class="math">6</span>' },
        { label: 'D', html: '<span class="math">&minus;8</span>' }
      ],
      key: 'D',
      explanation: `First determine f(x): its slope is (13 &minus; 4) / (4 &minus; 1) = 3, so f(x) = 3(x &minus; 1) + 4 = 3x + 1. Let g(t) = mt + b; then g(f(x)) = m(3x + 1) + b = 3mx + (m + b) = 6x &minus; 5. Matching coefficients gives 3m = 6 (so m = 2) and 2 + b = &minus;5 (so b = &minus;7), yielding g(x) = 2x &minus; 7. Solving 3c + 1 = 2c &minus; 7 gives c = &minus;8. Choice A reverses the composition order to f(g(x)) = 6x &minus; 5.`,
      verify: () => {
        const slopeF = (13 - 4) / (4 - 1);
        const f = x => slopeF * (x - 1) + 4;
        const m = 6 / slopeF;
        const b = -5 - m * f(0);
        const g = t => m * t + b;
        const xs = [-2, 0, 5];
        const okComp = xs.every(x => Math.abs(g(f(x)) - (6 * x - 5)) < 1e-9);
        const choices = [-3, 2, 6, -8];
        const matches = choices.filter(c => Math.abs(f(c) - g(c)) < 1e-9);
        return okComp && matches.length === 1 && matches[0] === -8;
      }
    },
    {
      number: 11,
      domain: 'Problem-Solving and Data Analysis',
      skill: 'Effect of Adding the Mean on Median and Standard Deviation',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `A dataset consists of <span class="math">19</span> <strong>distinct</strong> integers and has a mean of <span class="math">42</span>, a median of <span class="math">40</span>, a range of <span class="math">30</span>, and a standard deviation of <span class="math"><i>s</i> &gt; 0</span>. If a <span class="math">20</span>th integer equal to <span class="math">42</span> is added to the dataset, which statement must be true about the resulting <span class="math">20</span>-integer dataset compared with the original <span class="math">19</span>-integer dataset?`,
      choices: [
        { label: 'A', html: 'The mean stays the same, the median stays the same, and the standard deviation decreases.' },
        { label: 'B', html: 'The mean stays the same, the median increases, and the standard deviation decreases.' },
        { label: 'C', html: 'The mean stays the same, the median increases, and the standard deviation stays the same.' },
        { label: 'D', html: 'The mean increases, the median increases, and the standard deviation decreases.' }
      ],
      key: 'B',
      explanation: `Adding a value equal to the existing mean (42) keeps the mean unchanged at 42. Because this new value has zero squared deviation from 42 while the divisor increases (from 19 to 20 for population SD, or 18 to 19 for sample SD), the standard deviation strictly decreases. For the median: originally the 10th sorted value is x₁₀ = 40, and because all 19 integers are distinct, the 11th sorted value satisfies x₁₁ ≥ 41. Inserting 42 makes the new 10th and 11th values 40 and min(x₁₁, 42) ≥ 41, so the new median is at least (40 + 41)/2 = 40.5 > 40—meaning the median strictly increases.`,
      verify: () => {
        const stats = arr => {
          const s = [...arr].sort((a, b) => a - b);
          const n = s.length;
          const mean = s.reduce((a, b) => a + b, 0) / n;
          const med = n % 2 === 1 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
          const ss = s.reduce((acc, v) => acc + (v - mean) * (v - mean), 0);
          return { mean, med, sdPop: Math.sqrt(ss / n), sdSamp: Math.sqrt(ss / (n - 1)), range: s[n - 1] - s[0] };
        };
        const ds1 = [27, 30, 31, 32, 33, 34, 35, 36, 37, 40, 41, 44, 51, 52, 53, 54, 55, 56, 57];
        const ds2 = [26, 31, 32, 33, 34, 35, 36, 37, 38, 40, 44, 46, 47, 50, 51, 53, 54, 55, 56];
        const checkAll = [ds1, ds2].every(ds => {
          if (new Set(ds).size !== 19) return false;
          const b = stats(ds);
          const a = stats([...ds, 42]);
          return (
            Math.abs(b.mean - 42) < 1e-9 &&
            Math.abs(b.med - 40) < 1e-9 &&
            Math.abs(b.range - 30) < 1e-9 &&
            Math.abs(a.mean - b.mean) < 1e-9 &&
            a.med > b.med + 1e-9 &&
            a.sdPop < b.sdPop - 1e-9 &&
            a.sdSamp < b.sdSamp - 1e-9
          );
        });
        const behaviors = [
          { sameMean: true, medInc: false, sdDec: true },
          { sameMean: true, medInc: true, sdDec: true },
          { sameMean: true, medInc: true, sdDec: false },
          { sameMean: false, medInc: true, sdDec: true }
        ];
        const valid = behaviors.map(x => x.sameMean && x.medInc && x.sdDec);
        return checkAll && valid.filter(Boolean).length === 1 && valid[1] === true;
      }
    },
    {
      number: 12,
      domain: 'Algebra',
      skill: 'Piecewise Tiered Linear Models',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `A water utility charges commercial customers a fixed monthly service fee of <span class="math">$60</span>, plus <span class="math">$2.50</span> per thousand gallons for the first <span class="math">20</span> thousand gallons used, plus <span class="math">$<i>r</i></span> per thousand gallons for all usage above <span class="math">20</span> thousand gallons, where <span class="math"><i>r</i></span> is a constant. In May, a bakery used <span class="math">36</span> thousand gallons and received a bill for <span class="math">$174</span>. In June, the bakery&rsquo;s bill was <span class="math">$238</span>. How many thousand gallons of water did the bakery use in June?`,
      choices: [
        { label: 'A', html: '<span class="math">32</span>' },
        { label: 'B', html: '<span class="math">46</span>' },
        { label: 'C', html: '<span class="math">52</span>' },
        { label: 'D', html: '<span class="math">68</span>' }
      ],
      key: 'C',
      explanation: `The first 20 thousand gallons cost 60 + 20(2.50) = 110 dollars. In May (36 &minus; 20 = 16 thousand gallons above 20), 110 + 16r = 174 gives 16r = 64, so r = $4 per thousand gallons. In June, the bill $238 exceeds $110, so usage x satisfies 110 + 4(x &minus; 20) = 238, giving 4(x &minus; 20) = 128, x &minus; 20 = 32, and x = 52 thousand gallons. Choice A omits adding the initial 20 thousand gallons; Choice D adds May's 36 instead of 20.`,
      verify: () => {
        const base20 = 60 + 20 * 2.5;
        const r = (174 - base20) / (36 - 20);
        const juneX = 20 + (238 - base20) / r;
        const choices = [32, 46, 52, 68];
        const matches = choices.filter(c => Math.abs(c - juneX) < 1e-9);
        return matches.length === 1 && matches[0] === 52;
      }
    },
    {
      number: 13,
      domain: 'Advanced Math',
      skill: 'Polynomial Remainder Theorem Systems',
      difficulty: 'Hard',
      type: 'spr',
      pretest: false,
      stem: `The polynomial <span class="math"><i>p</i>(<i>x</i>) = <i>x</i><sup>3</sup> + <i>ax</i><sup>2</sup> + <i>bx</i> + 10</span>, where <span class="math"><i>a</i></span> and <span class="math"><i>b</i></span> are constants, leaves a remainder of <span class="math">14</span> when divided by <span class="math">(<i>x</i> &minus; 2)</span> and leaves a remainder of <span class="math">5</span> when divided by <span class="math">(<i>x</i> + 1)</span>. What is the value of <span class="math"><i>p</i>(4)</span>?`,
      key: '50',
      acceptedAnswers: ['50'],
      explanation: `By the Polynomial Remainder Theorem, p(2) = 14 and p(&minus;1) = 5. Evaluating p(2) = 8 + 4a + 2b + 10 = 14 gives 4a + 2b = &minus;4, or 2a + b = &minus;2. Evaluating p(&minus;1) = &minus;1 + a &minus; b + 10 = 5 gives a &minus; b = &minus;4. Adding these two equations yields 3a = &minus;6, so a = &minus;2 and b = 2. Therefore p(x) = x³ &minus; 2x² + 2x + 10, and p(4) = 64 &minus; 32 + 8 + 10 = 50.`,
      verify: () => {
        const rhs1 = 14 - 8 - 10;
        const rhs2 = 5 + 1 - 10;
        const det = 4 * (-1) - 2 * 1;
        const a = (rhs1 * (-1) - 2 * rhs2) / det;
        const b = (4 * rhs2 - rhs1 * 1) / det;
        const p = x => x * x * x + a * x * x + b * x + 10;
        return Math.abs(p(2) - 14) < 1e-9 && Math.abs(p(-1) - 5) < 1e-9 && Math.abs(p(4) - 50) < 1e-9;
      }
    },
    {
      number: 14,
      domain: 'Geometry and Trigonometry',
      skill: 'Square Inscribed in a Semicircle',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      figure: {
        svg: `<svg viewBox="0 0 280 192" width="265" aria-label="Semicircle with center O and radius 10 containing inscribed square PQRS, with the region inside the semicircle and outside the square shaded">
          <path d="M 40,145 A 100,100 0 0,1 240,145 Z M 95.3,145 L 95.3,55.6 L 184.7,55.6 L 184.7,145 Z" fill="rgba(29, 78, 216, 0.15)" fill-rule="evenodd" stroke="none"/>
          <path d="M 40,145 A 100,100 0 0,1 240,145 Z" fill="none" stroke="#0c2340" stroke-width="2" stroke-linejoin="round"/>
          <rect x="95.3" y="55.6" width="89.4" height="89.4" fill="none" stroke="#1d4ed8" stroke-width="2"/>
          <circle cx="140" cy="145" r="2.8" fill="#0c2340"/>
          <polyline points="140,164 140,170 240,170 240,164" fill="none" stroke="#0c2340" stroke-width="1.2"/>
          <text x="135" y="159" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#0c2340">O</text>
          <text x="89" y="159" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#1d4ed8">P</text>
          <text x="182" y="159" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#1d4ed8">Q</text>
          <text x="188" y="51" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#1d4ed8">R</text>
          <text x="82" y="51" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#1d4ed8">S</text>
          <text x="190" y="185" font-family="Georgia,serif" font-size="13.5" font-weight="600" fill="#0c2340" text-anchor="middle">10</text>
        </svg>`,
        note: 'Note: Figure drawn to scale.'
      },
      stem: `In the figure shown, square <span class="math"><i>PQRS</i></span> is inscribed in a semicircle with center <span class="math"><i>O</i></span> and radius <span class="math">10</span>, such that side <span class="math"><i>PQ</i></span> lies along the diameter and vertices <span class="math"><i>R</i></span> and <span class="math"><i>S</i></span> lie on the semicircular arc. What is the area of the shaded region inside the semicircle and outside the square?`,
      choices: [
        { label: 'A', html: '<span class="math">50&pi; &minus; 50</span>' },
        { label: 'B', html: '<span class="math">50&pi; &minus; 80</span>' },
        { label: 'C', html: '<span class="math">50&pi; &minus; 100</span>' },
        { label: 'D', html: '<span class="math">100&pi; &minus; 80</span>' }
      ],
      key: 'B',
      explanation: `Let s be the side length of square PQRS. By symmetry, O is the midpoint of PQ, so OQ = s/2 and QR = s. Applying the Pythagorean theorem to right triangle OQR (where hypotenuse OR equals the radius 10) gives (s/2)² + s² = 10², or (5/4)s² = 100, so the area of the square is s² = 80. The semicircle area is (1/2)π(10²) = 50π, leaving shaded area 50π &minus; 80.`,
      verify: () => {
        const r = 10;
        const semiArea = 0.5 * Math.PI * r * r;
        const s2 = (4 / 5) * r * r;
        const shaded = semiArea - s2;
        const choices = [50 * Math.PI - 50, 50 * Math.PI - 80, 50 * Math.PI - 100, 100 * Math.PI - 80];
        const matches = choices.filter(c => Math.abs(c - shaded) < 1e-9);
        return matches.length === 1 && Math.abs(choices[1] - shaded) < 1e-9;
      }
    },
    {
      number: 15,
      domain: 'Advanced Math',
      skill: 'Reciprocal Algebraic Identities from Quadratic Equations',
      difficulty: 'Hard',
      type: 'spr',
      pretest: false,
      stem: `If <span class="math"><i>t</i></span> is a positive real number such that <span class="math"><i>t</i><sup>2</sup> &minus; 4<i>t</i> &minus; 1 = 0</span>, what is the value of <span class="math"><i>t</i><sup>3</sup> &minus; <span class="frac"><span class="num">1</span><span class="den"><i>t</i><sup>3</sup></span></span></span>?`,
      key: '76',
      acceptedAnswers: ['76'],
      explanation: `Because t > 0, divide both sides of t² &minus; 4t &minus; 1 = 0 by t to obtain t &minus; 4 &minus; 1/t = 0, so t &minus; 1/t = 4. Using the algebraic identity (t &minus; 1/t)³ = t³ &minus; 3t + 3/t &minus; 1/t³ = (t³ &minus; 1/t³) &minus; 3(t &minus; 1/t), we get t³ &minus; 1/t³ = (t &minus; 1/t)³ + 3(t &minus; 1/t) = 4³ + 3(4) = 64 + 12 = 76.`,
      verify: () => {
        const t = (4 + Math.sqrt(16 + 4)) / 2;
        const val = t * t * t - 1 / (t * t * t);
        return t > 0 && Math.abs(t * t - 4 * t - 1) < 1e-9 && Math.abs(val - 76) < 1e-9;
      }
    },
    {
      number: 16,
      domain: 'Algebra',
      skill: 'Linear Functional Equations and Intercepts',
      difficulty: 'Hard',
      type: 'spr',
      pretest: false,
      stem: `The linear function <span class="math"><i>f</i></span> satisfies <span class="math">2<i>f</i>(<i>x</i>) &minus; <i>f</i>(6 &minus; <i>x</i>) = 12<i>x</i> &minus; 33</span> for all real numbers <span class="math"><i>x</i></span>. In the <span class="math"><i>xy</i></span>-plane, what is the <span class="math"><i>x</i></span>-coordinate of the <span class="math"><i>x</i></span>-intercept of the graph of <span class="math"><i>y</i> = <i>f</i>(<i>x</i>)</span>?`,
      key: '9/4',
      acceptedAnswers: ['9/4', '2.25'],
      explanation: `Write f(x) = mx + b. Then 2(mx + b) &minus; [m(6 &minus; x) + b] = 2mx + 2b &minus; 6m + mx &minus; b = 3mx + (b &minus; 6m). Matching coefficients with 12x &minus; 33 gives 3m = 12 (so m = 4) and b &minus; 6(4) = &minus;33 (so b = &minus;9). Thus f(x) = 4x &minus; 9. Setting f(x) = 0 yields 4x = 9, so the x-intercept has x-coordinate 9/4 (or 2.25).`,
      verify: () => {
        const m = 12 / 3;
        const b = -33 + 6 * m;
        const f = x => m * x + b;
        const xs = [-3, 0, 2, 7];
        const okIdentity = xs.every(x => Math.abs(2 * f(x) - f(6 - x) - (12 * x - 33)) < 1e-9);
        const xInt = -b / m;
        return okIdentity && Math.abs(f(xInt)) < 1e-9 && Math.abs(xInt - 2.25) < 1e-9;
      }
    },
    {
      number: 17,
      domain: 'Geometry and Trigonometry',
      skill: 'Radian Sector Perimeter and Area Relationships',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `In a circle with center <span class="math"><i>O</i></span>, central angle <span class="math"><i>AOB</i></span> measures <span class="math"><span class="frac"><span class="num">5&pi;</span><span class="den">6</span></span></span> radians. If the perimeter of sector <span class="math"><i>AOB</i></span> (consisting of radii <span class="math"><i>OA</i></span> and <span class="math"><i>OB</i></span> together with minor arc <span class="math"><i>AB</i></span>) is <span class="math">12 + 5&pi;</span>, what is the area of sector <span class="math"><i>AOB</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">15&pi;</span>' },
        { label: 'B', html: '<span class="math">5&pi;</span>' },
        { label: 'C', html: '<span class="math">30&pi;</span>' },
        { label: 'D', html: '<span class="math">60&pi;</span>' }
      ],
      key: 'A',
      explanation: `Let r be the circle's radius. Arc AB has length rθ = (5π/6)r, so the sector perimeter is 2r + (5π/6)r = r(2 + 5π/6). Equating this to 12 + 5π = 6(2 + 5π/6) gives r = 6. The area of sector AOB is (1/2)r²θ = (1/2)(36)(5π/6) = 15π. Choice C omits the 1/2 factor in (1/2)r²θ; Choice D uses r = 12 instead of r = 6.`,
      verify: () => {
        const theta = (5 * Math.PI) / 6;
        const r = (12 + 5 * Math.PI) / (2 + theta);
        const area = 0.5 * r * r * theta;
        const choices = [15 * Math.PI, 5 * Math.PI, 30 * Math.PI, 60 * Math.PI];
        const matches = choices.filter(c => Math.abs(c - area) < 1e-9);
        return Math.abs(r - 6) < 1e-9 && matches.length === 1 && Math.abs(choices[0] - area) < 1e-9;
      }
    },
    {
      number: 18,
      domain: 'Problem-Solving and Data Analysis',
      skill: 'Subgroup vs. Aggregate Rates (Simpson Paradox)',
      difficulty: 'Hard',
      type: 'mc',
      pretest: true,
      table: {
        title: 'Surgical Outcomes Across 500 Patients by Risk Level',
        headers: ['Patient Risk Tier', 'Procedure X (Success / Total)', 'Procedure Y (Success / Total)'],
        rows: [
          ['Low-Risk Patients', '48 / 50', '180 / 200'],
          ['High-Risk Patients', '140 / 200', '30 / 50'],
          ['All Patients Combined', '188 / 250', '210 / 250']
        ]
      },
      stem: `The table summarizes the outcomes of <span class="math">500</span> surgeries across two procedures (<span class="math">X</span> and <span class="math">Y</span>), grouped by patient risk tier. Which statement is supported by the data in the table?`,
      choices: [
        { label: 'A', html: 'Procedure Y had a higher success rate than Procedure X in each individual risk tier, as well as overall.' },
        { label: 'B', html: 'Procedure X had a higher overall success rate than Procedure Y because Procedure X achieved a higher rate among high-risk patients.' },
        { label: 'C', html: 'Because equal numbers of patients received Procedure X and Procedure Y, patient risk tier could not influence the overall success rates.' },
        { label: 'D', html: 'Procedure X had a higher success rate than Procedure Y in both individual risk tiers, even though Procedure Y had a higher overall success rate.' }
      ],
      key: 'D',
      explanation: `Computing success rates by tier: for low-risk patients, Procedure X succeeded in 48/50 = 96% versus 180/200 = 90% for Procedure Y; for high-risk patients, Procedure X succeeded in 140/200 = 70% versus 30/50 = 60% for Procedure Y. Yet overall, Procedure X succeeded in 188/250 = 75.2% versus 210/250 = 84.0% for Procedure Y—an example of Simpson's paradox driven by Procedure X treating predominantly high-risk patients (200 of 250).`,
      verify: () => {
        const xLow = 48 / 50;
        const yLow = 180 / 200;
        const xHigh = 140 / 200;
        const yHigh = 30 / 50;
        const xAll = (48 + 140) / (50 + 200);
        const yAll = (180 + 30) / (200 + 50);
        const facts = {
          yHigherLow: yLow > xLow,
          yHigherHigh: yHigh > xHigh,
          xHigherLow: xLow > yLow,
          xHigherHigh: xHigh > yHigh,
          xHigherAll: xAll > yAll,
          yHigherAll: yAll > xAll,
          riskBalanced: 50 / 250 === 200 / 250
        };
        const evals = [
          facts.yHigherLow && facts.yHigherHigh && facts.yHigherAll,
          facts.xHigherAll && facts.xHigherHigh,
          facts.riskBalanced,
          facts.xHigherLow && facts.xHigherHigh && facts.yHigherAll
        ];
        return evals.filter(Boolean).length === 1 && evals[3] === true;
      }
    },
    {
      number: 19,
      domain: 'Algebra',
      skill: 'Double-Bounded Absolute Value Integer Inequalities',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `What is the <strong>sum</strong> of all integers <span class="math"><i>x</i></span> that satisfy <span class="math">4 &le; |3<i>x</i> &minus; 5| &lt; 14</span>?`,
      choices: [
        { label: 'A', html: '<span class="math">12</span>' },
        { label: 'B', html: '<span class="math">16</span>' },
        { label: 'C', html: '<span class="math">15</span>' },
        { label: 'D', html: '<span class="math">18</span>' }
      ],
      key: 'C',
      explanation: `Split into two cases. Case 1: 4 ≤ 3x &minus; 5 < 14 gives 9 ≤ 3x < 19, or 3 ≤ x < 19/3, yielding integers {3, 4, 5, 6} with sum 18. Case 2: &minus;14 < 3x &minus; 5 ≤ &minus;4 gives &minus;9 < 3x ≤ 1, or &minus;3 < x ≤ 1/3, yielding integers {&minus;2, &minus;1, 0} with sum &minus;3 (note x = &minus;3 is excluded by strict < 14). The total sum is 18 + (&minus;3) = 15. Choice D omits the negative branch; Choice A mistakenly includes x = &minus;3.`,
      verify: () => {
        let sum = 0;
        for (let x = -50; x <= 50; x++) {
          const val = Math.abs(3 * x - 5);
          if (val >= 4 && val < 14) sum += x;
        }
        const choices = [12, 16, 15, 18];
        const matches = choices.filter(c => c === sum);
        return matches.length === 1 && matches[0] === 15;
      }
    },
    {
      number: 20,
      domain: 'Advanced Math',
      skill: 'Recovering Exponential Initial Values from Non-Adjacent Observations',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `The charge capacity <span class="math"><i>C</i>(<i>m</i>)</span>, in milliamp-hours, of a prototype battery after <span class="math"><i>m</i></span> charge cycles is modeled by <span class="math"><i>C</i>(<i>m</i>) = <i>C</i><sub>0</sub> &middot; <i>r</i><sup><i>m</i>/100</sup></span>, where <span class="math"><i>C</i><sub>0</sub></span> and <span class="math"><i>r</i></span> are positive constants. After <span class="math">300</span> cycles, the capacity is <span class="math">3,200</span> milliamp-hours; after <span class="math">500</span> cycles, the capacity is <span class="math">2,048</span> milliamp-hours. According to the model, what was the initial capacity <span class="math"><i>C</i><sub>0</sub></span>, in milliamp-hours?`,
      choices: [
        { label: 'A', html: '<span class="math">4,000</span>' },
        { label: 'B', html: '<span class="math">4,928</span>' },
        { label: 'C', html: '<span class="math">5,000</span>' },
        { label: 'D', html: '<span class="math">6,250</span>' }
      ],
      key: 'D',
      explanation: `Divide C(500) by C(300): (C₀ · r⁵) / (C₀ · r³) = r² = 2,048 / 3,200 = 16 / 25, so r = 4/5 = 0.80 (since r > 0). Next, C(300) = C₀ · (0.80)³ = 0.512 C₀ = 3,200, which yields C₀ = 3,200 / 0.512 = 6,250 milliamp-hours. Choice B uses linear extrapolation instead of exponential decay; Choice C divides by r² instead of r³.`,
      verify: () => {
        const r = Math.sqrt(2048 / 3200);
        const c0 = 3200 / Math.pow(r, 3);
        const model = m => c0 * Math.pow(r, m / 100);
        const choices = [4000, 4928, 5000, 6250];
        const matches = choices.filter(c => Math.abs(c - c0) < 1e-9);
        return Math.abs(model(300) - 3200) < 1e-9 && Math.abs(model(500) - 2048) < 1e-9 && matches.length === 1 && matches[0] === 6250;
      }
    },
    {
      number: 21,
      domain: 'Algebra',
      skill: 'Coupled Parameters in Systems with Infinitely Many Solutions',
      difficulty: 'Hard',
      type: 'spr',
      pretest: false,
      stem: `In the system of equations below, <span class="math"><i>a</i></span> and <span class="math"><i>b</i></span> are constants:<br><div style="margin:10px 0 10px 18px;"><span class="math">(<i>a</i> + <i>b</i>)<i>x</i> + 18<i>y</i> = 36</span><br><span class="math">6<i>x</i> + (2<i>a</i> &minus; <i>b</i>)<i>y</i> = 24</span></div>If the system has <strong>infinitely many</strong> solutions, what is the value of <span class="math"><span class="frac"><span class="num"><i>a</i></span><span class="den"><i>b</i></span></span></span>?`,
      key: '7/2',
      acceptedAnswers: ['7/2', '3.5'],
      explanation: `For infinitely many solutions, the ratios of corresponding coefficients and constants must all equal 36 / 24 = 3 / 2. Setting (a + b) / 6 = 3/2 gives a + b = 9, and setting 18 / (2a &minus; b) = 3/2 gives 2a &minus; b = 12. Adding these two equations gives 3a = 21, so a = 7 and b = 9 &minus; 7 = 2. Thus a / b = 7/2 (or 3.5).`,
      verify: () => {
        const ratio = 36 / 24;
        const aPlusB = 6 * ratio;
        const twoAMinusB = 18 / ratio;
        const a = (aPlusB + twoAMinusB) / 3;
        const b = aPlusB - a;
        const eq1At = (x, y) => (a + b) * x + 18 * y - 36;
        const eq2At = (x, y) => 6 * x + (2 * a - b) * y - 24;
        const pts = [
          [0, 2],
          [4, 0],
          [2, 1]
        ];
        return (
          pts.every(([x, y]) => Math.abs(eq1At(x, y)) < 1e-9 && Math.abs(eq2At(x, y)) < 1e-9) &&
          Math.abs(a / b - 3.5) < 1e-9
        );
      }
    },
    {
      number: 22,
      domain: 'Advanced Math',
      skill: 'Constructing Polynomials from Equal Output Values',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `The polynomial function <span class="math"><i>p</i></span> has degree <span class="math">3</span> and satisfies <span class="math"><i>p</i>(1) = 8</span>, <span class="math"><i>p</i>(4) = 8</span>, <span class="math"><i>p</i>(&minus;2) = 8</span>, and <span class="math"><i>p</i>(0) = 24</span>. What is the value of <span class="math"><i>p</i>(3)</span>?`,
      choices: [
        { label: 'A', html: '<span class="math">&minus;12</span>' },
        { label: 'B', html: '<span class="math">&minus;22</span>' },
        { label: 'C', html: '<span class="math">&minus;20</span>' },
        { label: 'D', html: '<span class="math">&minus;2</span>' }
      ],
      key: 'A',
      explanation: `Because p(x) has degree 3 and takes the value 8 at x = 1, 4, and &minus;2, the polynomial p(x) &minus; 8 has roots 1, 4, and &minus;2, so p(x) = a(x &minus; 1)(x &minus; 4)(x + 2) + 8 for some constant a. Using p(0) = 24 gives a(&minus;1)(&minus;4)(2) + 8 = 24, so 8a = 16 and a = 2. Evaluating at x = 3 gives p(3) = 2(3 &minus; 1)(3 &minus; 4)(3 + 2) + 8 = 2(2)(&minus;1)(5) + 8 = &minus;20 + 8 = &minus;12. Choice C omits the +8 shift; Choice D uses a = 1.`,
      verify: () => {
        const A = [
          [1, 1, 1, 1, 8],
          [64, 16, 4, 1, 8],
          [-8, 4, -2, 1, 8],
          [0, 0, 0, 1, 24]
        ];
        for (let col = 0; col < 4; col++) {
          let pivot = col;
          for (let r = col + 1; r < 4; r++) {
            if (Math.abs(A[r][col]) > Math.abs(A[pivot][col])) pivot = r;
          }
          [A[col], A[pivot]] = [A[pivot], A[col]];
          for (let r = 0; r < 4; r++) {
            if (r === col) continue;
            const factor = A[r][col] / A[col][col];
            for (let c = col; c < 5; c++) A[r][c] -= factor * A[col][c];
          }
        }
        const [c3, c2, c1, c0] = A.map((row, i) => row[4] / row[i]);
        const p3 = c3 * 27 + c2 * 9 + c1 * 3 + c0;
        const choices = [-12, -22, -20, -2];
        const matches = choices.filter(c => Math.abs(c - p3) < 1e-9);
        return Math.abs(c3) > 1e-9 && matches.length === 1 && matches[0] === -12;
      }
    }
  ]
};

window.EXAM_PARTS['exam-3:math'] = [mathM1, mathM2];
})();
