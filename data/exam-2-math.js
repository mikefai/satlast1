(function () {
// Practice Test 2 — Math Modules (Band 7 Max-Difficulty Form)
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
      skill: 'Parametric Linear Equations with No Solution',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `In the equation <span class="math"><span class="frac"><span class="num">3</span><span class="den">4</span></span>(<i>ax</i> &minus; 8) &minus; 5 = 6<i>x</i> + <i>b</i></span>, <span class="math"><i>a</i></span> and <span class="math"><i>b</i></span> are constants. If the equation has no solution for <span class="math"><i>x</i></span>, which of the following must be true?`,
      choices: [
        { label: 'A', html: '<span class="math"><i>a</i> = 8</span> and <span class="math"><i>b</i> = &minus;11</span>' },
        { label: 'B', html: '<span class="math"><i>a</i> = 8</span> and <span class="math"><i>b</i> &ne; &minus;11</span>' },
        { label: 'C', html: '<span class="math"><i>a</i> &ne; 8</span> and <span class="math"><i>b</i> = &minus;11</span>' },
        { label: 'D', html: '<span class="math"><i>a</i> = 4.5</span> and <span class="math"><i>b</i> &ne; &minus;11</span>' }
      ],
      key: 'B',
      explanation: `Distribute on the left side: (3/4)ax &minus; 6 &minus; 5 = 6x + b, or (3/4)ax &minus; 11 = 6x + b. For a linear equation in x to have no solution, the x-coefficients on both sides must match while the constant terms differ: (3/4)a = 6 gives a = 8, and b ≠ &minus;11. Choice A yields infinitely many solutions; choices C and D yield a unique solution.`,
      verify: () => {
        const xs = [-4, 0, 5];
        const hasNoSolution = (a, b) => {
          const diffs = xs.map(x => (0.75 * (a * x - 8) - 5) - (6 * x + b));
          return diffs.every(d => Math.abs(d - diffs[0]) < 1e-9) && Math.abs(diffs[0]) > 1e-9;
        };
        const results = [
          hasNoSolution(8, -11),
          hasNoSolution(8, -10) && hasNoSolution(8, 0),
          hasNoSolution(4, -11),
          hasNoSolution(4.5, 0)
        ];
        return results.filter(Boolean).length === 1 && results[1] === true;
      }
    },
    {
      number: 2,
      domain: 'Advanced Math',
      skill: 'Polynomial Identities and Coefficient Matching',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `The equation <span class="math">(2<i>x</i> + <i>p</i>)(<i>ax</i> &minus; 5) = 6<i>x</i><sup>2</sup> + <i>bx</i> &minus; 20</span> holds for all real values of <span class="math"><i>x</i></span>, where <span class="math"><i>a</i></span>, <span class="math"><i>b</i></span>, and <span class="math"><i>p</i></span> are constants. What is the value of <span class="math"><i>b</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">2</span>' },
        { label: 'B', html: '<span class="math">&minus;2</span>' },
        { label: 'C', html: '<span class="math">12</span>' },
        { label: 'D', html: '<span class="math">22</span>' }
      ],
      key: 'A',
      explanation: `Expand the left side: 2ax² + (ap &minus; 10)x &minus; 5p = 6x² + bx &minus; 20. Equating like coefficients gives 2a = 6 (so a = 3) and &minus;5p = &minus;20 (so p = 4). Therefore b = ap &minus; 10 = 3(4) &minus; 10 = 2.`,
      verify: () => {
        const a = 6 / 2;
        const p = -20 / -5;
        const xs = [-3, 0, 1, 7];
        const isIdentity = b => xs.every(x => Math.abs((2 * x + p) * (a * x - 5) - (6 * x * x + b * x - 20)) < 1e-9);
        const choices = [2, -2, 12, 22];
        const matches = choices.filter(isIdentity);
        return matches.length === 1 && matches[0] === 2;
      }
    },
    {
      number: 3,
      domain: 'Problem-Solving and Data Analysis',
      skill: 'Conditional Probability from Two-Way Tables',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      table: {
        title: 'Battery Cell Quality Inspection Results',
        headers: ['Facility', 'Passed', 'Minor Defect', 'Rejected', 'Total'],
        rows: [
          ['North Plant', '78', '24', '18', '120'],
          ['South Plant', '66', '36', '18', '120'],
          ['Total', '144', '60', '36', '240']
        ]
      },
      stem: `The table summarizes the inspection results for 240 battery cells manufactured across two facilities. If one battery cell is selected at random from those that <strong>did not pass</strong> inspection, what is the probability that the selected cell came from the South Plant?`,
      choices: [
        { label: 'A', html: '<span class="math"><span class="frac"><span class="num">9</span><span class="den">40</span></span></span>' },
        { label: 'B', html: '<span class="math"><span class="frac"><span class="num">9</span><span class="den">20</span></span></span>' },
        { label: 'C', html: '<span class="math"><span class="frac"><span class="num">7</span><span class="den">16</span></span></span>' },
        { label: 'D', html: '<span class="math"><span class="frac"><span class="num">9</span><span class="den">16</span></span></span>' }
      ],
      key: 'D',
      explanation: `Cells that did not pass include both Minor Defect and Rejected cells. From the South Plant, 36 + 18 = 54 cells did not pass. Out of all 240 cells, 60 + 36 = 96 did not pass. Thus the conditional probability is 54/96 = 9/16. Choice A (54/240) divides by all cells; Choice B (54/120) conditions on South Plant instead; Choice C (42/96) computes the probability for the North Plant.`,
      verify: () => {
        const southFail = 36 + 18;
        const northFail = 24 + 18;
        const prob = southFail / (southFail + northFail);
        const candidates = [9 / 40, 9 / 20, 7 / 16, 9 / 16];
        const matches = candidates.filter(c => Math.abs(c - prob) < 1e-9);
        return matches.length === 1 && Math.abs(candidates[3] - prob) < 1e-9;
      }
    },
    {
      number: 4,
      domain: 'Geometry and Trigonometry',
      skill: 'Right Triangle Similarity and Altitude to Hypotenuse',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      figure: {
        svg: `<svg viewBox="0 0 270 210" width="255" aria-label="Right triangle ABC with right angle at B and altitude BD to hypotenuse AC">
          <polygon points="36,175 236,175 108,79" fill="none" stroke="#0c2340" stroke-width="2.1" stroke-linejoin="round"/>
          <line x1="108" y1="79" x2="108" y2="175" stroke="#0c2340" stroke-width="1.9"/>
          <rect x="108" y="163" width="12" height="12" fill="none" stroke="#0c2340" stroke-width="1.5"/>
          <path d="M 100.8,88.6 L 110.4,95.8 L 117.6,86.2" fill="none" stroke="#0c2340" stroke-width="1.5"/>
          <text x="18" y="182" font-family="Georgia,serif" font-style="italic" font-size="16" fill="#0c2340">A</text>
          <text x="103" y="68" font-family="Georgia,serif" font-style="italic" font-size="16" fill="#0c2340">B</text>
          <text x="242" y="182" font-family="Georgia,serif" font-style="italic" font-size="16" fill="#0c2340">C</text>
          <text x="103" y="196" font-family="Georgia,serif" font-style="italic" font-size="16" fill="#0c2340">D</text>
          <text x="86" y="133" font-family="Georgia,serif" font-size="15" font-weight="600" fill="#1d4ed8">12</text>
          <text x="178" y="119" font-family="Georgia,serif" font-size="15" font-weight="600" fill="#0c2340">20</text>
        </svg>`,
        note: 'Note: Figure not drawn to scale.'
      },
      stem: `In triangle <span class="math"><i>ABC</i></span> shown, <span class="math">&ang;<i>ABC</i> = 90&deg;</span>, segment <span class="math"><i>BD</i></span> is perpendicular to <span class="math"><i>AC</i></span>, <span class="math"><i>BD</i> = 12</span>, and <span class="math"><i>BC</i> = 20</span>. What is the area of triangle <span class="math"><i>ABD</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">48</span>' },
        { label: 'B', html: '<span class="math">50</span>' },
        { label: 'C', html: '<span class="math">54</span>' },
        { label: 'D', html: '<span class="math">96</span>' }
      ],
      key: 'C',
      explanation: `In right triangle BDC, DC = √(20² &minus; 12²) = √256 = 16. Because altitude BD divides right triangle ABC into similar right triangles (△ABD ~ △BCD), AD / BD = BD / DC, so AD = 12² / 16 = 9. Therefore the area of △ABD is (1/2)(9)(12) = 54. Choice D (96) is the area of △BCD.`,
      verify: () => {
        const bd = 12;
        const bc = 20;
        const dc = Math.sqrt(bc * bc - bd * bd);
        const ad = (bd * bd) / dc;
        const areaAbd = 0.5 * ad * bd;
        const choices = [48, 50, 54, 96];
        const matches = choices.filter(c => Math.abs(c - areaAbd) < 1e-9);
        return matches.length === 1 && Math.abs(choices[2] - areaAbd) < 1e-9;
      }
    },
    {
      number: 5,
      domain: 'Algebra',
      skill: 'Perpendicular Lines Through Coordinate Points',
      difficulty: 'Hard',
      type: 'spr',
      pretest: false,
      stem: `In the <span class="math"><i>xy</i></span>-plane, line <span class="math"><i>p</i></span> passes through the point <span class="math">(6, 1)</span> and is perpendicular to the line defined by <span class="math">3<i>x</i> &minus; 4<i>y</i> = 20</span>. If line <span class="math"><i>p</i></span> also passes through the point <span class="math">(<i>k</i>, &minus;11)</span>, what is the value of <span class="math"><i>k</i></span>?`,
      key: '15',
      acceptedAnswers: ['15'],
      explanation: `Rewrite 3x &minus; 4y = 20 as y = (3/4)x &minus; 5, so its slope is 3/4. Line p, being perpendicular, has slope &minus;4/3. Setting (&minus;11 &minus; 1) / (k &minus; 6) = &minus;4/3 gives &minus;12 / (k &minus; 6) = &minus;4/3, so k &minus; 6 = 9 and k = 15.`,
      verify: () => {
        const slopeGiven = 3 / 4;
        const k = 15;
        const slopeP = (-11 - 1) / (k - 6);
        return Math.abs(slopeP * slopeGiven + 1) < 1e-9;
      }
    },
    {
      number: 6,
      domain: 'Advanced Math',
      skill: 'Rational Exponents and Radical Simplification',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `For <span class="math"><i>x</i> &gt; 0</span>, which expression is equivalent to <span class="math"><span class="frac"><span class="num">(27<i>x</i><sup>5/2</sup>)<sup>2/3</sup></span><span class="den">(<i>x</i><sup>&minus;1/2</sup>)<sup>2/3</sup></span></span> &middot; <i>x</i><sup>&minus;1/2</sup></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">9<i>x</i><span class="rad"><span class="rad-inner"><i>x</i></span></span></span>' },
        { label: 'B', html: '<span class="math">9<i>x</i><sup>2</sup><span class="rad"><span class="rad-inner"><i>x</i></span></span></span>' },
        { label: 'C', html: '<span class="math">18<i>x</i><span class="rad"><span class="rad-inner"><i>x</i></span></span></span>' },
        { label: 'D', html: '<span class="math">9<span class="rad"><span class="rad-inner"><i>x</i></span></span></span>' }
      ],
      key: 'A',
      explanation: `Simplify the fraction first: 27^(2/3) = 9, and the exponent on x inside the fraction is ((5/2) &minus; (&minus;1/2)) · (2/3) = 3 · (2/3) = 2, giving 9x². Multiplying by x^(&minus;1/2) produces 9x^(3/2) = 9x√x.`,
      verify: () => {
        const xs = [4, 9, 16];
        const target = x => (Math.pow(27 * Math.pow(x, 2.5), 2 / 3) / Math.pow(Math.pow(x, -0.5), 2 / 3)) * Math.pow(x, -0.5);
        const candidates = [
          x => 9 * x * Math.sqrt(x),
          x => 9 * x * x * Math.sqrt(x),
          x => 18 * x * Math.sqrt(x),
          x => 9 * Math.sqrt(x)
        ];
        const matches = candidates.filter(fn => xs.every(x => Math.abs(fn(x) - target(x)) < 1e-9));
        return matches.length === 1 && matches[0] === candidates[0];
      }
    },
    {
      number: 7,
      domain: 'Algebra',
      skill: 'Linear Profit Inequalities with Strict Boundary',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `A catering company charges a fixed event fee of $240 plus $18 per guest. The company&rsquo;s total cost for an event consists of $110 for equipment rental plus $11.50 per guest for ingredients. What is the least integer number of guests for which the company&rsquo;s revenue exceeds its total cost by <strong>more than</strong> $325?`,
      choices: [
        { label: 'A', html: '<span class="math">19</span>' },
        { label: 'B', html: '<span class="math">29</span>' },
        { label: 'C', html: '<span class="math">30</span>' },
        { label: 'D', html: '<span class="math">31</span>' }
      ],
      key: 'D',
      explanation: `Net profit for n guests is (240 + 18n) &minus; (110 + 11.50n) = 130 + 6.5n. Requiring 130 + 6.5n > 325 gives 6.5n > 195, so n > 30. Because profit must be strictly more than $325 (at n = 30, profit equals $325 exactly), the least integer is 31.`,
      verify: () => {
        const profit = n => (240 + 18 * n) - (110 + 11.5 * n);
        let least = null;
        for (let n = 0; n <= 100; n++) {
          if (profit(n) > 325) {
            least = n;
            break;
          }
        }
        const choices = [19, 29, 30, 31];
        return least === 31 && profit(30) <= 325 && choices.filter(c => c === least).length === 1;
      }
    },
    {
      number: 8,
      domain: 'Problem-Solving and Data Analysis',
      skill: 'Dot Plot Mean and Median Shift',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      figure: {
        svg: `<svg viewBox="0 0 300 175" width="285" aria-label="Dot plot showing books read by 15 students: one at 1, three at 2, four at 3, three at 4, two at 5, one at 6, and one at 7">
          <line x1="24" y1="132" x2="276" y2="132" stroke="#0c2340" stroke-width="1.8"/>
          <g stroke="#0c2340" stroke-width="1.4">
            <line x1="45" y1="128" x2="45" y2="136"/>
            <line x1="80" y1="128" x2="80" y2="136"/>
            <line x1="115" y1="128" x2="115" y2="136"/>
            <line x1="150" y1="128" x2="150" y2="136"/>
            <line x1="185" y1="128" x2="185" y2="136"/>
            <line x1="220" y1="128" x2="220" y2="136"/>
            <line x1="255" y1="128" x2="255" y2="136"/>
          </g>
          <g font-family="JetBrains Mono,monospace" font-size="11" fill="#0c2340" text-anchor="middle">
            <text x="45" y="149">1</text>
            <text x="80" y="149">2</text>
            <text x="115" y="149">3</text>
            <text x="150" y="149">4</text>
            <text x="185" y="149">5</text>
            <text x="220" y="149">6</text>
            <text x="255" y="149">7</text>
          </g>
          <g fill="#1d4ed8">
            <circle cx="45" cy="116" r="5.2"/>
            <circle cx="80" cy="116" r="5.2"/><circle cx="80" cy="100" r="5.2"/><circle cx="80" cy="84" r="5.2"/>
            <circle cx="115" cy="116" r="5.2"/><circle cx="115" cy="100" r="5.2"/><circle cx="115" cy="84" r="5.2"/><circle cx="115" cy="68" r="5.2"/>
            <circle cx="150" cy="116" r="5.2"/><circle cx="150" cy="100" r="5.2"/><circle cx="150" cy="84" r="5.2"/>
            <circle cx="185" cy="116" r="5.2"/><circle cx="185" cy="100" r="5.2"/>
            <circle cx="220" cy="116" r="5.2"/>
            <circle cx="255" cy="116" r="5.2"/>
          </g>
          <text x="150" y="167" font-family="Plus Jakarta Sans,sans-serif" font-size="11.5" font-weight="600" fill="#334155" text-anchor="middle">Number of Books Read</text>
        </svg>`
      },
      stem: `The dot plot summarizes the number of books read by 15 students during a summer program. When 3 additional students are added to the dataset, each having read <span class="math"><i>k</i></span> books, the mean number of books read across all 18 students becomes <span class="math">4.5</span>. By how much does the median of the dataset increase when the 3 students are added?`,
      choices: [
        { label: 'A', html: '<span class="math">0.5</span>' },
        { label: 'B', html: '<span class="math">1</span>' },
        { label: 'C', html: '<span class="math">1.5</span>' },
        { label: 'D', html: '<span class="math">2</span>' }
      ],
      key: 'B',
      explanation: `The initial 15 values are {1, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 5, 5, 6, 7}, whose 8th value (median) is 3 and whose sum is 54. For 18 values to have mean 4.5, the new total must be 18 × 4.5 = 81, so 3k = 81 &minus; 54 = 27 and k = 9. Adding three 9s places the 9th and 10th values of the 18-value ordered list both at 4, giving a new median of 4. The median increases by 4 &minus; 3 = 1.`,
      verify: () => {
        const base = [1, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 5, 5, 6, 7];
        const median = arr => {
          const s = [...arr].sort((a, b) => a - b);
          const m = Math.floor(s.length / 2);
          return s.length % 2 === 1 ? s[m] : (s[m - 1] + s[m]) / 2;
        };
        const origSum = base.reduce((acc, v) => acc + v, 0);
        const k = (18 * 4.5 - origSum) / 3;
        const diff = median([...base, k, k, k]) - median(base);
        const choices = [0.5, 1, 1.5, 2];
        const matches = choices.filter(c => Math.abs(c - diff) < 1e-9);
        return matches.length === 1 && Math.abs(choices[1] - diff) < 1e-9;
      }
    },
    {
      number: 9,
      domain: 'Algebra',
      skill: 'Transformed Linear Function Equations',
      difficulty: 'Hard',
      type: 'spr',
      pretest: false,
      stem: `The linear function <span class="math"><i>f</i></span> satisfies <span class="math"><i>f</i>(2<i>x</i> &minus; 1) = 4<i>x</i> + 5</span> for all real numbers <span class="math"><i>x</i></span>. If <span class="math"><i>f</i>(<i>k</i>) = 14</span>, what is the value of <span class="math"><i>k</i></span>?`,
      key: '7/2',
      acceptedAnswers: ['7/2', '3.5'],
      explanation: `Set 4x + 5 = 14 to find the corresponding input x: 4x = 9, so x = 9/4. Then k = 2x &minus; 1 = 2(9/4) &minus; 1 = 9/2 &minus; 1 = 7/2 (or 3.5). Equivalently, writing 4x + 5 = 2(2x &minus; 1) + 7 shows f(t) = 2t + 7, so 2k + 7 = 14 yields k = 7/2.`,
      verify: () => {
        const f = t => 2 * t + 7;
        const xs = [-3, 0, 2.25, 6];
        const okIdentity = xs.every(x => Math.abs(f(2 * x - 1) - (4 * x + 5)) < 1e-9);
        return okIdentity && Math.abs(f(7 / 2) - 14) < 1e-9;
      }
    },
    {
      number: 10,
      domain: 'Advanced Math',
      skill: 'Quadratic Zeros and Extrema Parameters',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `In the <span class="math"><i>xy</i></span>-plane, the graph of <span class="math"><i>y</i> = <i>ax</i><sup>2</sup> + <i>bx</i> + <i>c</i></span>, where <span class="math"><i>a</i></span>, <span class="math"><i>b</i></span>, and <span class="math"><i>c</i></span> are constants and <span class="math"><i>a</i> &gt; 0</span>, has <span class="math"><i>x</i></span>-intercepts at <span class="math">(&minus;2, 0)</span> and <span class="math">(8, 0)</span>. If the minimum value of <span class="math"><i>y</i></span> is <span class="math">&minus;75</span>, what is the value of <span class="math"><i>b</i> + <i>c</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">&minus;75</span>' },
        { label: 'B', html: '<span class="math">&minus;69</span>' },
        { label: 'C', html: '<span class="math">&minus;66</span>' },
        { label: 'D', html: '<span class="math">&minus;22</span>' }
      ],
      key: 'C',
      explanation: `Write the parabola in factored form: y = a(x + 2)(x &minus; 8). By symmetry, the vertex lies at x = (&minus;2 + 8) / 2 = 3. Plugging x = 3 and y = &minus;75 gives a(5)(&minus;5) = &minus;25a = &minus;75, so a = 3. Expanding y = 3(x² &minus; 6x &minus; 16) = 3x² &minus; 18x &minus; 48 gives b = &minus;18 and c = &minus;48, so b + c = &minus;66.`,
      verify: () => {
        const vx = (-2 + 8) / 2;
        const a = -75 / ((vx + 2) * (vx - 8));
        const b = a * (-6);
        const c = a * (-16);
        const f = x => a * x * x + b * x + c;
        const ok = a > 0 && Math.abs(f(-2)) < 1e-9 && Math.abs(f(8)) < 1e-9 && Math.abs(f(vx) - (-75)) < 1e-9;
        const choices = [-75, -69, -66, -22];
        const matches = choices.filter(v => Math.abs(v - (b + c)) < 1e-9);
        return ok && matches.length === 1 && matches[0] === -66;
      }
    },
    {
      number: 11,
      domain: 'Problem-Solving and Data Analysis',
      skill: 'Weighted Averages and Mixture Percentages',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `At a research conference, <span class="math">60%</span> of the attendees in Room X are physicists, and <span class="math">35%</span> of the attendees in Room Y are physicists. When all attendees from both rooms gather in an auditorium, <span class="math">45%</span> of the combined group are physicists. If there are <span class="math">60</span> attendees in Room Y, how many attendees are in Room X?`,
      choices: [
        { label: 'A', html: '<span class="math">40</span>' },
        { label: 'B', html: '<span class="math">45</span>' },
        { label: 'C', html: '<span class="math">60</span>' },
        { label: 'D', html: '<span class="math">90</span>' }
      ],
      key: 'A',
      explanation: `Let x be the number of attendees in Room X. Equating total physicists gives 0.60x + 0.35(60) = 0.45(x + 60), so 0.60x + 21 = 0.45x + 27, which simplifies to 0.15x = 6 and x = 40.`,
      verify: () => {
        const choices = [40, 45, 60, 90];
        const matches = choices.filter(x => Math.abs((0.6 * x + 0.35 * 60) / (x + 60) - 0.45) < 1e-9);
        return matches.length === 1 && matches[0] === 40 && Math.abs(0.6 * 40 - 24) < 1e-9;
      }
    },
    {
      number: 12,
      domain: 'Algebra',
      skill: 'Systems of Linear Equations with Direct Combination',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `A botanical greenhouse blends two fertilizers. Brand P is <span class="math">14%</span> nitrogen and <span class="math">6%</span> potassium by mass, while Brand Q is <span class="math">8%</span> nitrogen and <span class="math">12%</span> potassium by mass. A custom mixture containing <span class="math"><i>p</i></span> kilograms of Brand P and <span class="math"><i>q</i></span> kilograms of Brand Q supplies <span class="math">11.4</span> kilograms of nitrogen and <span class="math">9.6</span> kilograms of potassium. What is the total mass, <span class="math"><i>p</i> + <i>q</i></span>, in kilograms, of the mixture?`,
      choices: [
        { label: 'A', html: '<span class="math">95</span>' },
        { label: 'B', html: '<span class="math">105</span>' },
        { label: 'C', html: '<span class="math">110</span>' },
        { label: 'D', html: '<span class="math">210</span>' }
      ],
      key: 'B',
      explanation: `Write the system 0.14p + 0.08q = 11.4 and 0.06p + 0.12q = 9.6. Adding the two equations directly yields 0.20p + 0.20q = 21.0, so 0.20(p + q) = 21.0 and p + q = 105 kilograms.`,
      verify: () => {
        const det = 0.14 * 0.12 - 0.08 * 0.06;
        const p = (11.4 * 0.12 - 0.08 * 9.6) / det;
        const q = (0.14 * 9.6 - 11.4 * 0.06) / det;
        const ok = p > 0 && q > 0 && Math.abs(0.14 * p + 0.08 * q - 11.4) < 1e-9 && Math.abs(0.06 * p + 0.12 * q - 9.6) < 1e-9;
        const choices = [95, 105, 110, 210];
        const matches = choices.filter(c => Math.abs(c - (p + q)) < 1e-9);
        return ok && matches.length === 1 && matches[0] === 105;
      }
    },
    {
      number: 13,
      domain: 'Algebra',
      skill: 'Systems of Linear Inequalities and Extreme Coordinates',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `The system of inequalities <span class="math"><i>y</i> &le; 3<i>x</i> + <i>k</i></span> and <span class="math"><i>y</i> &ge; &minus;2<i>x</i> + 17</span>, where <span class="math"><i>k</i></span> is a constant, is graphed in the <span class="math"><i>xy</i></span>-plane. If the minimum possible <span class="math"><i>x</i></span>-coordinate among all points <span class="math">(<i>x</i>, <i>y</i>)</span> in the solution set is <span class="math">5</span>, what is the value of <span class="math"><i>k</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">&minus;17</span>' },
        { label: 'B', html: '<span class="math">&minus;2</span>' },
        { label: 'C', html: '<span class="math">8</span>' },
        { label: 'D', html: '<span class="math">&minus;8</span>' }
      ],
      key: 'D',
      explanation: `A value of y satisfies both inequalities if and only if &minus;2x + 17 ≤ 3x + k, which rearranges to 5x ≥ 17 &minus; k, or x ≥ (17 &minus; k) / 5. Setting the minimum x-coordinate (17 &minus; k) / 5 equal to 5 gives 17 &minus; k = 25, so k = &minus;8.`,
      verify: () => {
        const minXForK = k => (17 - k) / 5;
        const choices = [-17, -2, 8, -8];
        const matches = choices.filter(k => {
          const xm = minXForK(k);
          const feasibleAtMin = 3 * xm + k >= -2 * xm + 17 - 1e-9;
          const infeasibleBefore = 3 * (xm - 0.1) + k < -2 * (xm - 0.1) + 17;
          return feasibleAtMin && infeasibleBefore && Math.abs(xm - 5) < 1e-9;
        });
        return matches.length === 1 && matches[0] === -8;
      }
    },
    {
      number: 14,
      domain: 'Geometry and Trigonometry',
      skill: 'Circle Tangents, Central Angles, and Inscribed Angles',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      figure: {
        svg: `<svg viewBox="0 0 270 215" width="255" aria-label="Circle with center O, tangent segment AP at point A, secant OP meeting circle at B, and point C on minor arc AB">
          <circle cx="90" cy="132" r="72" fill="none" stroke="#0c2340" stroke-width="2"/>
          <line x1="90" y1="60" x2="225.4" y2="60" stroke="#0c2340" stroke-width="1.9"/>
          <line x1="90" y1="132" x2="90" y2="60" stroke="#0c2340" stroke-width="1.7"/>
          <line x1="90" y1="132" x2="225.4" y2="60" stroke="#0c2340" stroke-width="1.9"/>
          <polyline points="90,60 127.1,70.3 153.6,98.2" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>
          <path d="M 191.4,60 A 34,34 0 0 0 195.4,76.0" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
          <circle cx="90" cy="132" r="3" fill="#0c2340"/>
          <circle cx="90" cy="60" r="3" fill="#0c2340"/>
          <circle cx="153.6" cy="98.2" r="3" fill="#0c2340"/>
          <circle cx="127.1" cy="70.3" r="3" fill="#1d4ed8"/>
          <circle cx="225.4" cy="60" r="3" fill="#0c2340"/>
          <text x="74" y="142" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#0c2340">O</text>
          <text x="84" y="48" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#0c2340">A</text>
          <text x="159" y="111" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#0c2340">B</text>
          <text x="119" y="89" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#1d4ed8">C</text>
          <text x="232" y="64" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#0c2340">P</text>
          <text x="165" y="75" font-family="Georgia,serif" font-size="13.5" fill="#1d4ed8">28&deg;</text>
        </svg>`,
        note: 'Note: Figure not drawn to scale.'
      },
      stem: `In the circle shown with center <span class="math"><i>O</i></span>, segment <span class="math"><i>AP</i></span> is tangent to the circle at <span class="math"><i>A</i></span>, segment <span class="math"><i>OP</i></span> intersects the circle at point <span class="math"><i>B</i></span>, and point <span class="math"><i>C</i></span> lies on minor arc <span class="math"><i>AB</i></span>. If the measure of <span class="math">&ang;<i>APB</i></span> is <span class="math">28&deg;</span>, what is the degree measure of <span class="math">&ang;<i>ACB</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">31</span>' },
        { label: 'B', html: '<span class="math">118</span>' },
        { label: 'C', html: '<span class="math">149</span>' },
        { label: 'D', html: '<span class="math">152</span>' }
      ],
      key: 'C',
      explanation: `A tangent is perpendicular to the radius at the point of tangency, so ∠OAP = 90°. In right triangle OAP, ∠AOB = 90° &minus; 28° = 62°, meaning minor arc AB measures 62° and major arc AB measures 360° &minus; 62° = 298°. Because C lies on minor arc AB, inscribed angle ∠ACB intercepts major arc AB and therefore measures 298° / 2 = 149°. Choice A (31°) corresponds to a point on major arc AB instead.`,
      verify: () => {
        const angleAOB = 90 - 28;
        const majorArc = 360 - angleAOB;
        const angleACB = majorArc / 2;
        const choices = [31, 118, 149, 152];
        const matches = choices.filter(c => Math.abs(c - angleACB) < 1e-9);
        return matches.length === 1 && matches[0] === 149;
      }
    },
    {
      number: 15,
      domain: 'Advanced Math',
      skill: 'Rational Equations and Extraneous Conditions',
      difficulty: 'Hard',
      type: 'spr',
      pretest: false,
      stem: `The equation <span class="math"><span class="frac"><span class="num">2<i>x</i> + <i>k</i></span><span class="den"><i>x</i> &minus; 5</span></span> = 3 &minus; <span class="frac"><span class="num">10</span><span class="den"><i>x</i> &minus; 5</span></span></span>, where <span class="math"><i>k</i></span> is a constant, has no solution for <span class="math"><i>x</i></span>. What is the value of <span class="math"><i>k</i></span>?`,
      key: '-20',
      acceptedAnswers: ['-20'],
      explanation: `Assuming x ≠ 5, multiply every term by x &minus; 5 to obtain 2x + k = 3(x &minus; 5) &minus; 10 = 3x &minus; 25, which yields the single candidate x = k + 25. For the original equation to have no solution, this candidate must equal the excluded value x = 5, so k + 25 = 5 and k = &minus;20.`,
      verify: () => {
        const hasValidSol = k => {
          const x = k + 25;
          if (Math.abs(x - 5) < 1e-9) return false;
          const lhs = (2 * x + k) / (x - 5);
          const rhs = 3 - 10 / (x - 5);
          return Math.abs(lhs - rhs) < 1e-9;
        };
        return !hasValidSol(-20) && hasValidSol(-19) && hasValidSol(-21);
      }
    },
    {
      number: 16,
      domain: 'Algebra',
      skill: 'Linear Rate Mixtures and Comparison Quantities',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `An electric rail car uses <span class="math">42</span> kilowatt-hours per mile on mountain grades and <span class="math">24</span> kilowatt-hours per mile on level track. During a <span class="math">150</span>-mile test run consisting solely of mountain grade and level track, the rail car consumed <span class="math">4,590</span> kilowatt-hours in total. How many <strong>more</strong> miles of level track than mountain grade were on the test run?`,
      choices: [
        { label: 'A', html: '<span class="math">40</span>' },
        { label: 'B', html: '<span class="math">55</span>' },
        { label: 'C', html: '<span class="math">75</span>' },
        { label: 'D', html: '<span class="math">95</span>' }
      ],
      key: 'A',
      explanation: `Let m be the miles of mountain grade; then 150 &minus; m is the miles of level track. Solving 42m + 24(150 &minus; m) = 4,590 gives 18m + 3,600 = 4,590, so 18m = 990 and m = 55. Thus level track is 150 &minus; 55 = 95 miles, and the difference is 95 &minus; 55 = 40 miles.`,
      verify: () => {
        const m = (4590 - 24 * 150) / (42 - 24);
        const level = 150 - m;
        const diff = level - m;
        const choices = [40, 55, 75, 95];
        const matches = choices.filter(c => Math.abs(c - diff) < 1e-9);
        return Math.abs(42 * m + 24 * level - 4590) < 1e-9 && matches.length === 1 && matches[0] === 40;
      }
    },
    {
      number: 17,
      domain: 'Advanced Math',
      skill: 'Exponential Unit Conversions and Equivalent Bases',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `The concentration <span class="math"><i>C</i>(<i>t</i>)</span>, in micrograms per liter, of a chemical compound <span class="math"><i>t</i></span> <strong>minutes</strong> after treatment is modeled by <span class="math"><i>C</i>(<i>t</i>) = 500(0.80)<sup><i>t</i>/15</sup></span>. Which equation models the same concentration <span class="math"><i>h</i></span> <strong>hours</strong> after treatment (<span class="math">1</span> hour = <span class="math">60</span> minutes), with the hourly decay factor shown as the base?`,
      choices: [
        { label: 'A', html: '<span class="math"><i>C</i>(<i>h</i>) = 500(0.20)<sup><i>h</i></sup></span>' },
        { label: 'B', html: '<span class="math"><i>C</i>(<i>h</i>) = 500(0.4096)<sup><i>h</i></sup></span>' },
        { label: 'C', html: '<span class="math"><i>C</i>(<i>h</i>) = 500(0.80)<sup><i>h</i>/4</sup></span>' },
        { label: 'D', html: '<span class="math"><i>C</i>(<i>h</i>) = 500(0.9457)<sup><i>h</i></sup></span>' }
      ],
      key: 'B',
      explanation: `Substitute t = 60h into the exponent: t / 15 = 60h / 15 = 4h. Using exponent rules, (0.80)^(4h) = (0.80⁴)^h = (0.4096)^h, giving C(h) = 500(0.4096)^h.`,
      verify: () => {
        const ref = h => 500 * Math.pow(0.8, (60 * h) / 15);
        const hs = [1, 2, 3];
        const candidates = [
          h => 500 * Math.pow(0.2, h),
          h => 500 * Math.pow(0.4096, h),
          h => 500 * Math.pow(0.8, h / 4),
          h => 500 * Math.pow(0.9457, h)
        ];
        const matches = candidates.filter(fn => hs.every(h => Math.abs(fn(h) - ref(h)) < 1e-9));
        return matches.length === 1 && matches[0] === candidates[1];
      }
    },
    {
      number: 18,
      domain: 'Advanced Math',
      skill: 'Quadratic Graph Interpretation and Transformations',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      figure: {
        svg: `<svg viewBox="0 0 300 280" width="280" aria-label="Coordinate plane showing parabola y = f(x) with vertex at (2, -8) passing through (0, 4) and (4, 4)">
          <defs>
            <pattern id="grid2m1q18" width="28" height="20" patternUnits="userSpaceOnUse" x="38" y="20">
              <path d="M 28 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" stroke-width="1"/>
            </pattern>
          </defs>
          <rect x="38" y="20" width="224" height="220" fill="url(#grid2m1q18)" stroke="#cbd5e1" stroke-width="1"/>
          <line x1="30" y1="140" x2="274" y2="140" stroke="#0c2340" stroke-width="1.7"/>
          <line x1="94" y1="248" x2="94" y2="12" stroke="#0c2340" stroke-width="1.7"/>
          <polygon points="276,140 268,136 268,144" fill="#0c2340"/>
          <polygon points="94,10 90,18 98,18" fill="#0c2340"/>
          <text x="279" y="144" font-family="Georgia,serif" font-style="italic" font-size="13" fill="#0c2340">x</text>
          <text x="99" y="15" font-family="Georgia,serif" font-style="italic" font-size="13" fill="#0c2340">y</text>
          <g font-family="JetBrains Mono,monospace" font-size="9.5" fill="#475569" text-anchor="middle">
            <text x="38" y="154">-2</text>
            <text x="150" y="154">2</text>
            <text x="206" y="154">4</text>
            <text x="262" y="154">6</text>
          </g>
          <g font-family="JetBrains Mono,monospace" font-size="9.5" fill="#475569" text-anchor="end">
            <text x="89" y="24">12</text>
            <text x="89" y="64">8</text>
            <text x="89" y="104">4</text>
            <text x="89" y="184">-4</text>
            <text x="89" y="224">-8</text>
          </g>
          <path d="M 80,32.5 Q 150,407.5 220,32.5" fill="none" stroke="#1d4ed8" stroke-width="2.3" stroke-linecap="round"/>
          <circle cx="94" cy="100" r="4" fill="#1d4ed8"/>
          <circle cx="150" cy="220" r="4" fill="#1d4ed8"/>
          <circle cx="206" cy="100" r="4" fill="#1d4ed8"/>
          <text x="101" y="96" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="600" fill="#0c2340">(0, 4)</text>
          <text x="150" y="236" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="600" fill="#0c2340" text-anchor="middle">(2, -8)</text>
          <text x="212" y="96" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="600" fill="#0c2340">(4, 4)</text>
        </svg>`
      },
      stem: `The graph of the quadratic function <span class="math"><i>y</i> = <i>f</i>(<i>x</i>)</span> is shown in the <span class="math"><i>xy</i></span>-plane, with vertex at <span class="math">(2, &minus;8)</span> and passing through <span class="math">(0, 4)</span> and <span class="math">(4, 4)</span>. If the function <span class="math"><i>g</i></span> is defined by <span class="math"><i>g</i>(<i>x</i>) = <i>f</i>(<i>x</i> + 3) + 2</span>, what is the <span class="math"><i>y</i></span>-coordinate of the <span class="math"><i>y</i></span>-intercept of the graph of <span class="math"><i>y</i> = <i>g</i>(<i>x</i>)</span>?`,
      choices: [
        { label: 'A', html: '<span class="math">&minus;6</span>' },
        { label: 'B', html: '<span class="math">6</span>' },
        { label: 'C', html: '<span class="math">69</span>' },
        { label: 'D', html: '<span class="math">&minus;3</span>' }
      ],
      key: 'D',
      explanation: `Write f(x) = a(x &minus; 2)² &minus; 8. Using (0, 4): 4a &minus; 8 = 4 gives a = 3, so f(x) = 3(x &minus; 2)² &minus; 8. The y-intercept of g occurs at x = 0: g(0) = f(3) + 2 = [3(3 &minus; 2)² &minus; 8] + 2 = (3 &minus; 8) + 2 = &minus;3. Choice A (&minus;6) is the minimum y-value of g; Choice B (6) computes f(0) + 2 without the horizontal shift; Choice C (69) shifts right to f(&minus;3) + 2.`,
      verify: () => {
        const a = (4 - (-8)) / Math.pow(0 - 2, 2);
        const f = x => a * Math.pow(x - 2, 2) - 8;
        const gZero = f(0 + 3) + 2;
        const choices = [-6, 6, 69, -3];
        const matches = choices.filter(c => Math.abs(c - gZero) < 1e-9);
        return Math.abs(f(4) - 4) < 1e-9 && matches.length === 1 && matches[0] === -3;
      }
    },
    {
      number: 19,
      domain: 'Problem-Solving and Data Analysis',
      skill: 'Random Assignment vs. Random Sampling in Experiments',
      difficulty: 'Hard',
      type: 'mc',
      pretest: true,
      stem: `A clinical nutrition researcher selected 200 adult volunteers from a single hospital&rsquo;s outpatient clinic and randomly assigned 100 of them to take a daily magnesium supplement and 100 to take a daily placebo for 16 weeks. At the end of the trial, the magnesium group showed a statistically significant reduction in nighttime muscle cramps compared with the placebo group. Which conclusion is best supported by this study?`,
      choices: [
        { label: 'A', html: 'The magnesium supplement caused a reduction in nighttime muscle cramps for all adults nationwide.' },
        { label: 'B', html: 'No causal relationship can be concluded because the 200 volunteers were recruited from a single clinic.' },
        { label: 'C', html: 'The magnesium supplement caused a reduction in nighttime muscle cramps among the study participants, though the findings cannot automatically be generalized to all adults nationwide.' },
        { label: 'D', html: 'Confounding variables such as age and baseline diet necessarily account for the observed difference between the two groups.' }
      ],
      key: 'C',
      explanation: `Random assignment to treatment and placebo groups supports a causal conclusion for the volunteers in the study (controlling for confounders such as age and diet), whereas recruiting volunteers from one clinic rather than a random nationwide sample prevents automatically generalizing to all adults nationwide.`,
      verify: () => {
        const design = { randomAssignment: true, randomNationwideSample: false };
        const evaluates = [
          { causeParticipants: true, generalizeNation: true },   // A
          { causeParticipants: false, generalizeNation: false }, // B
          { causeParticipants: true, generalizeNation: false },  // C
          { causeParticipants: false, generalizeNation: false }  // D (also misstates confounding)
        ];
        const valid = evaluates.map((e, idx) =>
          idx !== 3 &&
          e.causeParticipants === design.randomAssignment &&
          e.generalizeNation === design.randomNationwideSample
        );
        return valid.filter(Boolean).length === 1 && valid[2] === true;
      }
    },
    {
      number: 20,
      domain: 'Advanced Math',
      skill: 'Tangent Intersection of a Line and Parabola',
      difficulty: 'Hard',
      type: 'spr',
      pretest: false,
      stem: `In the <span class="math"><i>xy</i></span>-plane, the line <span class="math"><i>y</i> = 2<i>x</i> + <i>k</i></span>, where <span class="math"><i>k</i></span> is a constant, intersects the parabola <span class="math"><i>y</i> = 3<i>x</i><sup>2</sup> &minus; 10<i>x</i> + 14</span> at exactly one point. What is the value of <span class="math"><i>k</i></span>?`,
      key: '2',
      acceptedAnswers: ['2'],
      explanation: `Set the equations equal: 3x² &minus; 10x + 14 = 2x + k, which gives 3x² &minus; 12x + (14 &minus; k) = 0. For exactly one intersection point, the discriminant must equal zero: (&minus;12)² &minus; 4(3)(14 &minus; k) = 0, so 144 = 12(14 &minus; k), giving 12 = 14 &minus; k and k = 2.`,
      verify: () => {
        const k = 2;
        const disc = (-12) * (-12) - 4 * 3 * (14 - k);
        const x = 12 / (2 * 3);
        const yPara = 3 * x * x - 10 * x + 14;
        const yLine = 2 * x + k;
        return Math.abs(disc) < 1e-9 && Math.abs(yPara - yLine) < 1e-9;
      }
    },
    {
      number: 21,
      domain: 'Geometry and Trigonometry',
      skill: 'Volume Conservation Between Cones and Cylinders',
      difficulty: 'Hard',
      type: 'mc',
      pretest: true,
      stem: `A solid right circular cone with radius <span class="math"><i>r</i></span> and height <span class="math"><i>h</i></span> is melted and recast without loss of material into a right circular cylinder whose base radius is <span class="math"><span class="frac"><span class="num">1</span><span class="den">2</span></span><i>r</i></span>. What is the height of the resulting cylinder in terms of <span class="math"><i>h</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math"><span class="frac"><span class="num">4</span><span class="den">3</span></span><i>h</i></span>' },
        { label: 'B', html: '<span class="math"><span class="frac"><span class="num">2</span><span class="den">3</span></span><i>h</i></span>' },
        { label: 'C', html: '<span class="math"><span class="frac"><span class="num">3</span><span class="den">4</span></span><i>h</i></span>' },
        { label: 'D', html: '<span class="math">4<i>h</i></span>' }
      ],
      key: 'A',
      explanation: `Equate the cone volume and cylinder volume: (1/3)πr²h = π(r/2)²H = (1/4)πr²H. Dividing both sides by πr² gives (1/3)h = (1/4)H, so H = (4/3)h.`,
      verify: () => {
        const r = 6;
        const h = 9;
        const vCone = (1 / 3) * Math.PI * r * r * h;
        const heights = [(4 / 3) * h, (2 / 3) * h, (3 / 4) * h, 4 * h];
        const matches = heights.filter(H => Math.abs(Math.PI * Math.pow(r / 2, 2) * H - vCone) < 1e-9);
        return matches.length === 1 && Math.abs(matches[0] - heights[0]) < 1e-9;
      }
    },
    {
      number: 22,
      domain: 'Algebra',
      skill: 'Nested Absolute Value Equations',
      difficulty: 'Hard',
      type: 'spr',
      pretest: false,
      stem: `What is the <strong>product</strong> of all real solutions to the equation <span class="math">|2|<i>x</i> &minus; 5| &minus; 7| = 9</span>?`,
      key: '-39',
      acceptedAnswers: ['-39'],
      explanation: `The outer absolute value yields two cases: 2|x &minus; 5| &minus; 7 = 9 or 2|x &minus; 5| &minus; 7 = &minus;9. The second case gives 2|x &minus; 5| = &minus;2, or |x &minus; 5| = &minus;1, which has no real solutions. The first case gives 2|x &minus; 5| = 16, or |x &minus; 5| = 8, yielding x = 13 and x = &minus;3. Their product is 13 × (&minus;3) = &minus;39.`,
      verify: () => {
        const roots = [];
        for (let x = -50; x <= 50; x += 0.5) {
          if (Math.abs(Math.abs(2 * Math.abs(x - 5) - 7) - 9) < 1e-9) {
            roots.push(x);
          }
        }
        return roots.length === 2 && Math.abs(roots[0] * roots[1] - (-39)) < 1e-9;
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
      domain: 'Algebra',
      skill: 'Excluded Parameter Values in No-Solution Systems',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `In the system of equations below, <span class="math"><i>a</i></span> and <span class="math"><i>b</i></span> are nonzero constants:<br><div style="margin:10px 0 10px 18px;"><span class="math"><i>ax</i> + 6<i>y</i> = 18</span><br><span class="math">10<i>x</i> + <i>by</i> = 45</span></div>If the system has <strong>no solution</strong>, which of the following CANNOT be the value of <span class="math"><i>a</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">&minus;4</span>' },
        { label: 'B', html: '<span class="math">3</span>' },
        { label: 'C', html: '<span class="math">4</span>' },
        { label: 'D', html: '<span class="math">12</span>' }
      ],
      key: 'C',
      explanation: `For the system to have no solution, the lines must be parallel (a / 10 = 6 / b) with different constant ratios (a / 10 ≠ 18 / 45 = 2 / 5). If a = 4, then a / 10 = 2 / 5, which forces the system to have either a unique solution (when b ≠ 15) or infinitely many solutions (when b = 15), never no solution. Each other choice pairs with b = 60 / a to create parallel distinct lines.`,
      verify: () => {
        const canHaveNoSolution = a => {
          const b = 60 / a;
          const parallel = Math.abs(a * b - 60) < 1e-9;
          const distinctConstants = Math.abs(a * 45 - 10 * 18) > 1e-9;
          return parallel && distinctConstants;
        };
        const choices = [-4, 3, 4, 12];
        const impossible = choices.filter(a => !canHaveNoSolution(a));
        return impossible.length === 1 && impossible[0] === 4;
      }
    },
    {
      number: 2,
      domain: 'Advanced Math',
      skill: 'Polynomial Factor Theorem with Multiple Unknowns',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `The polynomial <span class="math"><i>p</i>(<i>x</i>) = 2<i>x</i><sup>3</sup> + <i>ax</i><sup>2</sup> + <i>bx</i> &minus; 12</span>, where <span class="math"><i>a</i></span> and <span class="math"><i>b</i></span> are constants, is divisible by both <span class="math">(<i>x</i> &minus; 2)</span> and <span class="math">(<i>x</i> + 3)</span>. What is the value of <span class="math"><i>a</i> &minus; <i>b</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">&minus;6</span>' },
        { label: 'B', html: '<span class="math">14</span>' },
        { label: 'C', html: '<span class="math">6</span>' },
        { label: 'D', html: '<span class="math">&minus;14</span>' }
      ],
      key: 'B',
      explanation: `By the Factor Theorem, p(2) = 0 and p(&minus;3) = 0. Evaluating gives 16 + 4a + 2b &minus; 12 = 0 (2a + b = &minus;2) and &minus;54 + 9a &minus; 3b &minus; 12 = 0 (3a &minus; b = 22). Adding yields 5a = 20, so a = 4 and b = &minus;10. Therefore a &minus; b = 4 &minus; (&minus;10) = 14.`,
      verify: () => {
        const a = (-2 + 22) / 5;
        const b = -2 - 2 * a;
        const p = x => 2 * x ** 3 + a * x ** 2 + b * x - 12;
        const choices = [-6, 14, 6, -14];
        const matches = choices.filter(c => Math.abs(c - (a - b)) < 1e-9);
        return Math.abs(p(2)) < 1e-9 && Math.abs(p(-3)) < 1e-9 && matches.length === 1 && matches[0] === 14;
      }
    },
    {
      number: 3,
      domain: 'Geometry and Trigonometry',
      skill: 'Right Square Pyramid Surface Area and Volume',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      figure: {
        svg: `<svg viewBox="0 0 260 220" width="245" aria-label="Right square pyramid with base side length 18 centimeters and dashed vertical altitude">
          <line x1="75" y1="140" x2="205" y2="140" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
          <line x1="75" y1="140" x2="45" y2="185" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
          <line x1="75" y1="140" x2="125" y2="32" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
          <line x1="125" y1="32" x2="125" y2="162.5" stroke="#1d4ed8" stroke-width="1.6" stroke-dasharray="4,3"/>
          <polyline points="45,185 175,185 205,140" fill="none" stroke="#0c2340" stroke-width="2" stroke-linejoin="round"/>
          <line x1="125" y1="32" x2="45" y2="185" stroke="#0c2340" stroke-width="2"/>
          <line x1="125" y1="32" x2="175" y2="185" stroke="#0c2340" stroke-width="2"/>
          <line x1="125" y1="32" x2="205" y2="140" stroke="#0c2340" stroke-width="2"/>
          <circle cx="125" cy="162.5" r="2.5" fill="#1d4ed8"/>
          <text x="110" y="205" font-family="Georgia,serif" font-size="14.5" font-weight="600" fill="#0c2340" text-anchor="middle">18 cm</text>
        </svg>`,
        note: 'Note: Figure not drawn to scale.'
      },
      stem: `The right square pyramid shown has a square base with side length <span class="math">18</span> centimeters and a total surface area (including the base) of <span class="math">864</span> square centimeters. What is the volume, in cubic centimeters, of the pyramid?`,
      choices: [
        { label: 'A', html: '<span class="math">972</span>' },
        { label: 'B', html: '<span class="math">1,080</span>' },
        { label: 'C', html: '<span class="math">1,620</span>' },
        { label: 'D', html: '<span class="math">1,296</span>' }
      ],
      key: 'D',
      explanation: `The square base has area 18² = 324 cm², leaving 864 &minus; 324 = 540 cm² across the 4 congruent triangular faces (135 cm² each). From (1/2)(18)(s) = 135, the slant height is s = 15 cm. Using half the base edge (9 cm), the vertical height is h = √(15² &minus; 9²) = 12 cm. Thus V = (1/3)(324)(12) = 1,296 cm³. Choice C (1,620) mistakenly uses the slant height 15 instead of the vertical height.`,
      verify: () => {
        const side = 18;
        const baseArea = side * side;
        const lateralArea = 864 - baseArea;
        const slant = lateralArea / (2 * side);
        const h = Math.sqrt(slant * slant - (side / 2) * (side / 2));
        const vol = (1 / 3) * baseArea * h;
        const choices = [972, 1080, 1620, 1296];
        const matches = choices.filter(c => Math.abs(c - vol) < 1e-9);
        return matches.length === 1 && matches[0] === 1296;
      }
    },
    {
      number: 4,
      domain: 'Algebra',
      skill: 'Self-Composition of Linear Functions with Slope Sign Constraint',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `For the linear function <span class="math"><i>f</i></span>, <span class="math"><i>f</i>(<i>x</i>) = <i>ax</i> + <i>b</i></span>, where <span class="math"><i>a</i></span> and <span class="math"><i>b</i></span> are constants and <span class="math"><i>a</i> &lt; 0</span>. If <span class="math"><i>f</i>(<i>f</i>(<i>x</i>)) = 9<i>x</i> &minus; 16</span> for all real numbers <span class="math"><i>x</i></span>, what is the value of <span class="math"><i>f</i>(5)</span>?`,
      choices: [
        { label: 'A', html: '<span class="math">&minus;7</span>' },
        { label: 'B', html: '<span class="math">11</span>' },
        { label: 'C', html: '<span class="math">23</span>' },
        { label: 'D', html: '<span class="math">&minus;23</span>' }
      ],
      key: 'A',
      explanation: `Compute f(f(x)) = a(ax + b) + b = a²x + b(a + 1) = 9x &minus; 16. Since a² = 9 and a < 0, we must take a = &minus;3. Then b(&minus;3 + 1) = &minus;2b = &minus;16 gives b = 8, so f(x) = &minus;3x + 8 and f(5) = &minus;3(5) + 8 = &minus;7. Choice B uses a = +3 instead.`,
      verify: () => {
        const a = -Math.sqrt(9);
        const b = -16 / (a + 1);
        const f = x => a * x + b;
        const xs = [-2, 0, 5];
        const okComp = xs.every(x => Math.abs(f(f(x)) - (9 * x - 16)) < 1e-9);
        const choices = [-7, 11, 23, -23];
        const matches = choices.filter(c => Math.abs(c - f(5)) < 1e-9);
        return a < 0 && okComp && matches.length === 1 && matches[0] === -7;
      }
    },
    {
      number: 5,
      domain: 'Problem-Solving and Data Analysis',
      skill: 'Conservation of Dry Mass in Percentage Mixtures',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `A silo stores <span class="math">400</span> kilograms of a grain mixture that is <span class="math">76%</span> dry grain and <span class="math">24%</span> water by mass. After kiln drying, water evaporates while the dry grain mass stays unchanged until the dried mixture is <span class="math">5%</span> water by mass. How many kilograms of water evaporated?`,
      choices: [
        { label: 'A', html: '<span class="math">76</span>' },
        { label: 'B', html: '<span class="math">20</span>' },
        { label: 'C', html: '<span class="math">80</span>' },
        { label: 'D', html: '<span class="math">320</span>' }
      ],
      key: 'C',
      explanation: `The dry grain mass is 0.76 × 400 = 304 kg, which remains constant. In the dried mixture, 304 kg makes up 100% &minus; 5% = 95% of the final mass M, so M = 304 / 0.95 = 320 kg. Thus 400 &minus; 320 = 80 kg of water evaporated. Choice A (76) mistakenly computes (24% &minus; 5%) of the initial 400 kg.`,
      verify: () => {
        const dry = 400 * 0.76;
        const finalMass = dry / 0.95;
        const evap = 400 - finalMass;
        const choices = [76, 20, 80, 320];
        const matches = choices.filter(c => Math.abs((400 * 0.24 - c) / (400 - c) - 0.05) < 1e-9);
        return matches.length === 1 && Math.abs(matches[0] - evap) < 1e-9 && matches[0] === 80;
      }
    },
    {
      number: 6,
      domain: 'Algebra',
      skill: 'Absolute Value Inequality Interval Bounds',
      difficulty: 'Hard',
      type: 'spr',
      pretest: false,
      stem: `The inequality <span class="math">|5<i>x</i> &minus; <i>a</i>| &le; <i>b</i></span>, where <span class="math"><i>a</i></span> and <span class="math"><i>b</i></span> are constants, has solution set <span class="math">&minus;7 &le; <i>x</i> &le; 3</span>. What is the value of <span class="math"><i>ab</i></span>?`,
      key: '-250',
      acceptedAnswers: ['-250'],
      explanation: `Rewrite |5x &minus; a| ≤ b as (a &minus; b) / 5 ≤ x ≤ (a + b) / 5. Equating the endpoints gives (a &minus; b) / 5 = &minus;7 (so a &minus; b = &minus;35) and (a + b) / 5 = 3 (so a + b = 15). Adding yields 2a = &minus;20, so a = &minus;10 and b = 25. Therefore ab = (&minus;10)(25) = &minus;250.`,
      verify: () => {
        const a = (-35 + 15) / 2;
        const b = 15 - a;
        const satisfies = x => Math.abs(5 * x - a) <= b + 1e-9;
        return satisfies(-7) && satisfies(3) && !satisfies(-7.01) && !satisfies(3.01) && Math.abs(a * b - (-250)) < 1e-9;
      }
    },
    {
      number: 7,
      domain: 'Advanced Math',
      skill: 'Symmetric Algebraic Identities with Irrational Roots',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `If <span class="math"><i>x</i></span> and <span class="math"><i>y</i></span> are positive real numbers such that <span class="math"><i>x</i> &gt; <i>y</i></span>, <span class="math"><i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> = 97</span>, and <span class="math">(<i>x</i> + <i>y</i>)<sup>2</sup> = 145</span>, what is the value of <span class="math"><i>x</i> &minus; <i>y</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">7</span>' },
        { label: 'B', html: '<span class="math">12</span>' },
        { label: 'C', html: '<span class="math">24</span>' },
        { label: 'D', html: '<span class="math">49</span>' }
      ],
      key: 'A',
      explanation: `Subtracting x² + y² = 97 from (x + y)² = x² + 2xy + y² = 145 yields 2xy = 48. Then (x &minus; y)² = x² + y² &minus; 2xy = 97 &minus; 48 = 49. Since x > y, x &minus; y = √49 = 7.`,
      verify: () => {
        const twoXY = 145 - 97;
        const diff = Math.sqrt(97 - twoXY);
        const x = (Math.sqrt(145) + diff) / 2;
        const y = (Math.sqrt(145) - diff) / 2;
        const choices = [7, 12, 24, 49];
        const matches = choices.filter(c => Math.abs(c - (x - y)) < 1e-9);
        return x > y && y > 0 && Math.abs(x * x + y * y - 97) < 1e-9 && matches.length === 1 && matches[0] === 7;
      }
    },
    {
      number: 8,
      domain: 'Advanced Math',
      skill: 'Polynomial Long Division with Multiple Unknowns',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `For all <span class="math"><i>x</i> &ne; &minus;<span class="frac"><span class="num">3</span><span class="den">2</span></span></span>, the equation <span class="math"><span class="frac"><span class="num">6<i>x</i><sup>2</sup> + <i>ax</i> + 14</span><span class="den">2<i>x</i> + 3</span></span> = 3<i>x</i> &minus; 4 + <span class="frac"><span class="num"><i>b</i></span><span class="den">2<i>x</i> + 3</span></span></span> holds, where <span class="math"><i>a</i></span> and <span class="math"><i>b</i></span> are constants. What is the value of <span class="math"><i>a</i> + <i>b</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">1</span>' },
        { label: 'B', html: '<span class="math">15</span>' },
        { label: 'C', html: '<span class="math">25</span>' },
        { label: 'D', html: '<span class="math">27</span>' }
      ],
      key: 'D',
      explanation: `Multiply both sides by 2x + 3: 6x² + ax + 14 = (3x &minus; 4)(2x + 3) + b = 6x² + x &minus; 12 + b. Matching coefficients gives a = 1 and &minus;12 + b = 14, so b = 26. Therefore a + b = 1 + 26 = 27.`,
      verify: () => {
        const a = 1;
        const b = 14 + 12;
        const xs = [-4, 0, 2, 5];
        const ok = xs.every(x => Math.abs((6 * x * x + a * x + 14) - ((3 * x - 4) * (2 * x + 3) + b)) < 1e-9);
        const choices = [1, 15, 25, 27];
        const matches = choices.filter(c => Math.abs(c - (a + b)) < 1e-9);
        return ok && matches.length === 1 && matches[0] === 27;
      }
    },
    {
      number: 9,
      domain: 'Geometry and Trigonometry',
      skill: 'Externally Tangent Circles on a Common Tangent Line',
      difficulty: 'Hard',
      type: 'spr',
      pretest: true,
      figure: {
        svg: `<svg viewBox="0 0 280 185" width="265" aria-label="Two externally tangent circles with centers O1 and O2 resting on horizontal line l at points A and B">
          <line x1="18" y1="148" x2="262" y2="148" stroke="#0c2340" stroke-width="2"/>
          <circle cx="92" cy="88" r="60" fill="none" stroke="#0c2340" stroke-width="2"/>
          <circle cx="164" cy="126.4" r="21.6" fill="none" stroke="#0c2340" stroke-width="2"/>
          <line x1="92" y1="88" x2="92" y2="148" stroke="#1d4ed8" stroke-width="1.5" stroke-dasharray="4,3"/>
          <line x1="164" y1="126.4" x2="164" y2="148" stroke="#1d4ed8" stroke-width="1.5" stroke-dasharray="4,3"/>
          <circle cx="92" cy="88" r="3" fill="#0c2340"/>
          <circle cx="164" cy="126.4" r="3" fill="#0c2340"/>
          <circle cx="92" cy="148" r="3" fill="#1d4ed8"/>
          <circle cx="164" cy="148" r="3" fill="#1d4ed8"/>
          <text x="72" y="83" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#0c2340">O<tspan dy="3" font-size="10">1</tspan></text>
          <text x="190" y="130" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#0c2340">O<tspan dy="3" font-size="10">2</tspan></text>
          <text x="72" y="122" font-family="Georgia,serif" font-size="14" font-weight="600" fill="#1d4ed8">25</text>
          <text x="87" y="164" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#0c2340">A</text>
          <text x="160" y="164" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#0c2340">B</text>
          <text x="128" y="172" font-family="Georgia,serif" font-size="14" font-weight="600" fill="#1d4ed8" text-anchor="middle">30</text>
          <text x="266" y="152" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#0c2340">&ell;</text>
        </svg>`,
        note: 'Note: Figure not drawn to scale.'
      },
      stem: `In the figure shown, two circles with centers <span class="math"><i>O</i><sub>1</sub></span> and <span class="math"><i>O</i><sub>2</sub></span> are externally tangent to each other and are both tangent to line <span class="math"><i>&ell;</i></span> at points <span class="math"><i>A</i></span> and <span class="math"><i>B</i></span>, respectively. If circle <span class="math"><i>O</i><sub>1</sub></span> has radius <span class="math">25</span> and <span class="math"><i>AB</i> = 30</span>, what is the radius of circle <span class="math"><i>O</i><sub>2</sub></span>?`,
      key: '9',
      acceptedAnswers: ['9'],
      explanation: `Let r be the radius of circle O₂. Draw radii O₁A = 25 and O₂B = r perpendicular to line ℓ, and drop a perpendicular from O₂ to O₁A. This forms a right triangle with hypotenuse 25 + r, vertical leg 25 &minus; r, and horizontal leg AB = 30. By the Pythagorean theorem, (25 + r)² = (25 &minus; r)² + 30², so 100r = 900 and r = 9.`,
      verify: () => {
        const R = 25;
        const r = 9;
        return r > 0 && Math.abs((R + r) ** 2 - ((R - r) ** 2 + 30 ** 2)) < 1e-9;
      }
    },
    {
      number: 10,
      domain: 'Algebra',
      skill: 'Perpendicular Bisectors and Linear Intersections',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `In the <span class="math"><i>xy</i></span>-plane, line <span class="math"><i>m</i></span> is the perpendicular bisector of the line segment with endpoints <span class="math">(&minus;4, 9)</span> and <span class="math">(8, 1)</span>. Line <span class="math"><i>m</i></span> intersects the line <span class="math"><i>x</i> + 2<i>y</i> = 20</span> at point <span class="math">(<i>p</i>, <i>q</i>)</span>. What is the value of <span class="math"><i>p</i> + <i>q</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">8</span>' },
        { label: 'B', html: '<span class="math">12</span>' },
        { label: 'C', html: '<span class="math">9</span>' },
        { label: 'D', html: '<span class="math">15</span>' }
      ],
      key: 'B',
      explanation: `The segment's midpoint is ((-4 + 8)/2, (9 + 1)/2) = (2, 5), and its slope is (1 &minus; 9)/(8 &minus; (&minus;4)) = &minus;8/12 = &minus;2/3. Thus line m has slope 3/2 and equation y &minus; 5 = (3/2)(x &minus; 2), or y = (3/2)x + 2. Substituting into x + 2y = 20 gives x + 3x + 4 = 20, so x = 4 and y = 8. Hence p + q = 4 + 8 = 12.`,
      verify: () => {
        const mx = (-4 + 8) / 2;
        const my = (9 + 1) / 2;
        const segSlope = (1 - 9) / (8 - (-4));
        const mPerp = -1 / segSlope;
        const p = (20 - 2 * (my - mPerp * mx)) / (1 + 2 * mPerp);
        const q = mPerp * (p - mx) + my;
        const d1 = (p + 4) ** 2 + (q - 9) ** 2;
        const d2 = (p - 8) ** 2 + (q - 1) ** 2;
        const choices = [8, 12, 9, 15];
        const matches = choices.filter(c => Math.abs(c - (p + q)) < 1e-9);
        return Math.abs(d1 - d2) < 1e-9 && Math.abs(p + 2 * q - 20) < 1e-9 && matches.length === 1 && matches[0] === 12;
      }
    },
    {
      number: 11,
      domain: 'Problem-Solving and Data Analysis',
      skill: 'Margin of Error and Sample Size Scaling',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `A polling institute surveyed a random sample of <span class="math">400</span> registered voters in a state and found that <span class="math">58%</span> supported a ballot initiative, with an associated margin of error of <span class="math">4.8</span> percentage points at the <span class="math">95%</span> confidence level. A second polling institute wants to survey a larger random sample from the same population so that, assuming a similar sample proportion, its <span class="math">95%</span> margin of error will be approximately <span class="math">1.2</span> percentage points. Approximately how many voters must the second institute survey?`,
      choices: [
        { label: 'A', html: '<span class="math">1,600</span>' },
        { label: 'B', html: '<span class="math">3,200</span>' },
        { label: 'C', html: '<span class="math">6,400</span>' },
        { label: 'D', html: '<span class="math">12,800</span>' }
      ],
      key: 'C',
      explanation: `Margin of error is inversely proportional to √n. Cutting the margin of error from 4.8 to 1.2 reduces it by a factor of 4, which requires multiplying √n by 4 and thus multiplying the sample size n by 4² = 16: 400 × 16 = 6,400 voters.`,
      verify: () => {
        const n2 = 400 * Math.pow(4.8 / 1.2, 2);
        const choices = [1600, 3200, 6400, 12800];
        const matches = choices.filter(c => Math.abs(c - n2) < 1e-9);
        return matches.length === 1 && matches[0] === 6400;
      }
    },
    {
      number: 12,
      domain: 'Advanced Math',
      skill: 'Shifted Exponential Graphs and Horizontal Asymptotes',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      figure: {
        svg: `<svg viewBox="0 0 300 280" width="280" aria-label="Coordinate plane showing exponential curve y = f(x) with dashed horizontal asymptote y = -4 passing through (0, -1) and (2, 8)">
          <defs>
            <pattern id="grid2m2q12" width="36" height="24" patternUnits="userSpaceOnUse" x="40" y="24">
              <path d="M 36 0 L 0 0 0 24" fill="none" stroke="#e2e8f0" stroke-width="1"/>
            </pattern>
          </defs>
          <rect x="40" y="24" width="216" height="216" fill="url(#grid2m2q12)" stroke="#cbd5e1" stroke-width="1"/>
          <line x1="32" y1="168" x2="266" y2="168" stroke="#0c2340" stroke-width="1.7"/>
          <line x1="112" y1="248" x2="112" y2="14" stroke="#0c2340" stroke-width="1.7"/>
          <polygon points="268,168 260,164 260,172" fill="#0c2340"/>
          <polygon points="112,12 108,20 116,20" fill="#0c2340"/>
          <text x="272" y="172" font-family="Georgia,serif" font-style="italic" font-size="13" fill="#0c2340">x</text>
          <text x="117" y="17" font-family="Georgia,serif" font-style="italic" font-size="13" fill="#0c2340">y</text>
          <g font-family="JetBrains Mono,monospace" font-size="9.5" fill="#475569" text-anchor="middle">
            <text x="40" y="181">-2</text>
            <text x="76" y="181">-1</text>
            <text x="148" y="181">1</text>
            <text x="184" y="181">2</text>
            <text x="220" y="181">3</text>
            <text x="256" y="181">4</text>
          </g>
          <line x1="40" y1="216" x2="256" y2="216" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5,4"/>
          <rect x="91" y="210" width="18" height="12" fill="#ffffff"/>
          <g font-family="JetBrains Mono,monospace" font-size="9.5" fill="#475569" text-anchor="end">
            <text x="107" y="28">12</text>
            <text x="107" y="76">8</text>
            <text x="107" y="124">4</text>
            <text x="107" y="220">-4</text>
          </g>
          <text x="218" y="210" font-family="JetBrains Mono,monospace" font-size="10.5" fill="#475569">y = -4</text>
          <polyline points="40,207 58,203.1 76,198 94,190.5 112,180 130,165.1 148,144 166,114.2 184,72 195,38.0 199,23.8" fill="none" stroke="#1d4ed8" stroke-width="2.3" stroke-linecap="round"/>
          <circle cx="112" cy="180" r="4" fill="#1d4ed8"/>
          <circle cx="184" cy="72" r="4" fill="#1d4ed8"/>
          <text x="119" y="188" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="600" fill="#0c2340">(0, -1)</text>
          <text x="191" y="74" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="600" fill="#0c2340">(2, 8)</text>
        </svg>`
      },
      stem: `The graph of <span class="math"><i>y</i> = <i>f</i>(<i>x</i>)</span> is shown in the <span class="math"><i>xy</i></span>-plane, where <span class="math"><i>f</i>(<i>x</i>) = <i>a</i> &middot; <i>b</i><sup><i>x</i></sup> + <i>c</i></span> and <span class="math"><i>a</i></span>, <span class="math"><i>b</i></span>, and <span class="math"><i>c</i></span> are constants with <span class="math"><i>b</i> &gt; 0</span>. The dashed line <span class="math"><i>y</i> = &minus;4</span> is a horizontal asymptote of the graph, and the curve passes through <span class="math">(0, &minus;1)</span> and <span class="math">(2, 8)</span>. What is the value of <span class="math"><i>f</i>(5)</span>?`,
      choices: [
        { label: 'A', html: '<span class="math">92</span>' },
        { label: 'B', html: '<span class="math">96</span>' },
        { label: 'C', html: '<span class="math">100</span>' },
        { label: 'D', html: '<span class="math">44</span>' }
      ],
      key: 'A',
      explanation: `Because y = &minus;4 is the horizontal asymptote and b > 0, c = &minus;4. Using (0, &minus;1) gives a(1) &minus; 4 = &minus;1, so a = 3. Using (2, 8) gives 3b² &minus; 4 = 8, so b² = 4 and b = 2. Thus f(x) = 3 · 2^x &minus; 4, and f(5) = 3(32) &minus; 4 = 92.`,
      verify: () => {
        const c = -4;
        const a = -1 - c;
        const b = Math.sqrt((8 - c) / a);
        const f = x => a * Math.pow(b, x) + c;
        const choices = [92, 96, 100, 44];
        const matches = choices.filter(v => Math.abs(v - f(5)) < 1e-9);
        return Math.abs(f(0) - (-1)) < 1e-9 && Math.abs(f(2) - 8) < 1e-9 && matches.length === 1 && matches[0] === 92;
      }
    },
    {
      number: 13,
      domain: 'Advanced Math',
      skill: 'Vieta Identities for Sum of Squared Roots',
      difficulty: 'Hard',
      type: 'spr',
      pretest: false,
      stem: `The equation <span class="math">2<i>x</i><sup>2</sup> &minus; 10<i>x</i> + <i>k</i> = 0</span>, where <span class="math"><i>k</i></span> is a constant, has two distinct real solutions, <span class="math"><i>r</i></span> and <span class="math"><i>s</i></span>. If <span class="math"><i>r</i><sup>2</sup> + <i>s</i><sup>2</sup> = 19</span>, what is the value of <span class="math"><i>k</i></span>?`,
      key: '6',
      acceptedAnswers: ['6'],
      explanation: `By Vieta's formulas, r + s = 10/2 = 5 and rs = k/2. Using r² + s² = (r + s)² &minus; 2rs gives 25 &minus; k = 19, so k = 6. Checking the discriminant confirms (&minus;10)² &minus; 4(2)(6) = 52 > 0, so the roots are indeed real and distinct.`,
      verify: () => {
        const k = 6;
        const disc = 100 - 4 * 2 * k;
        const r = (10 + Math.sqrt(disc)) / 4;
        const s = (10 - Math.sqrt(disc)) / 4;
        return disc > 0 && Math.abs(r * r + s * s - 19) < 1e-9;
      }
    },
    {
      number: 14,
      domain: 'Geometry and Trigonometry',
      skill: 'Circle Equations and Chord Length Intersections',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `In the <span class="math"><i>xy</i></span>-plane, a circle is defined by <span class="math"><i>x</i><sup>2</sup> &minus; 14<i>x</i> + <i>y</i><sup>2</sup> + 6<i>y</i> &minus; <i>k</i> = 0</span>, where <span class="math"><i>k</i></span> is a constant. The vertical line <span class="math"><i>x</i> = 12</span> intersects the circle at two points that are <span class="math">16</span> units apart. What is the value of <span class="math"><i>k</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">&minus;17</span>' },
        { label: 'B', html: '<span class="math">6</span>' },
        { label: 'C', html: '<span class="math">89</span>' },
        { label: 'D', html: '<span class="math">31</span>' }
      ],
      key: 'D',
      explanation: `Complete the square: (x &minus; 7)² + (y + 3)² = k + 49 + 9 = k + 58 = r². The center (7, &minus;3) is |12 &minus; 7| = 5 units from the line x = 12, and half of the chord length is 16 / 2 = 8. By the Pythagorean theorem, r² = 5² + 8² = 89, so k + 58 = 89 and k = 31. Choice C reports r² instead of k.`,
      verify: () => {
        const chordAtX12 = k => {
          const disc = 36 - 4 * (144 - 168 - k);
          return disc > 0 ? Math.sqrt(disc) : NaN;
        };
        const choices = [-17, 6, 89, 31];
        const matches = choices.filter(k => Math.abs(chordAtX12(k) - 16) < 1e-9);
        return matches.length === 1 && matches[0] === 31;
      }
    },
    {
      number: 15,
      domain: 'Algebra',
      skill: 'Linear Combinations in Underdetermined Systems',
      difficulty: 'Hard',
      type: 'spr',
      pretest: false,
      stem: `If <span class="math">4<i>x</i> &minus; 3<i>y</i> + 2<i>z</i> = 29</span> and <span class="math">2<i>x</i> + 5<i>y</i> &minus; 4<i>z</i> = 11</span>, what is the value of <span class="math">14<i>x</i> + 9<i>y</i> &minus; 8<i>z</i></span>?`,
      key: '91',
      acceptedAnswers: ['91'],
      explanation: `Multiply the first equation by 2 to get 8x &minus; 6y + 4z = 58, and multiply the second equation by 3 to get 6x + 15y &minus; 12z = 33. Adding these two equations yields 14x + 9y &minus; 8z = 58 + 33 = 91.`,
      verify: () => {
        const solveForZ = z => {
          const r1 = 29 - 2 * z;
          const r2 = 11 + 4 * z;
          const det = 4 * 5 - (-3) * 2;
          const x = (r1 * 5 - (-3) * r2) / det;
          const y = (4 * r2 - r1 * 2) / det;
          return { x, y, z };
        };
        const s1 = solveForZ(0);
        const s2 = solveForZ(13);
        const target = s => 14 * s.x + 9 * s.y - 8 * s.z;
        return Math.abs(target(s1) - 91) < 1e-9 && Math.abs(target(s2) - 91) < 1e-9;
      }
    },
    {
      number: 16,
      domain: 'Algebra',
      skill: 'Triangular Regions and Linear Intercepts',
      difficulty: 'Hard',
      type: 'spr',
      pretest: false,
      stem: `In the <span class="math"><i>xy</i></span>-plane, line <span class="math"><i>&ell;</i></span> passes through <span class="math">(0, 12)</span> and has a negative slope. The right triangle bounded by line <span class="math"><i>&ell;</i></span>, the positive <span class="math"><i>x</i></span>-axis, and the positive <span class="math"><i>y</i></span>-axis has an area of <span class="math">60</span> square units. If line <span class="math"><i>&ell;</i></span> passes through the point <span class="math">(<i>k</i>, &minus;3)</span>, what is the value of <span class="math"><i>k</i></span>?`,
      key: '12.5',
      acceptedAnswers: ['12.5', '25/2'],
      explanation: `The triangle's height along the y-axis is 12, so (1/2)(b)(12) = 60 gives x-intercept b = 10 at (10, 0). Thus line ℓ has slope (0 &minus; 12)/(10 &minus; 0) = &minus;6/5 and equation y = (&minus;6/5)x + 12. Setting y = &minus;3 yields &minus;3 = (&minus;6/5)k + 12, so (6/5)k = 15 and k = 25/2 = 12.5.`,
      verify: () => {
        const b = (2 * 60) / 12;
        const slope = -12 / b;
        const k = (-3 - 12) / slope;
        return b > 0 && slope < 0 && Math.abs(0.5 * b * 12 - 60) < 1e-9 && Math.abs(k - 12.5) < 1e-9;
      }
    },
    {
      number: 17,
      domain: 'Advanced Math',
      skill: 'Constrained Extrema of Composite Quadratic Functions',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `Let <span class="math"><i>f</i>(<i>x</i>) = &minus;<i>x</i><sup>2</sup> + 6<i>x</i> + <i>k</i></span>, where <span class="math"><i>k</i></span> is a constant, and let <span class="math"><i>g</i>(<i>x</i>) = <i>x</i><sup>2</sup> &minus; 10<i>x</i> + 29</span>. If <span class="math"><i>f</i>(<i>x</i>) &le; 5</span> for all real numbers <span class="math"><i>x</i></span> and the minimum possible value of <span class="math"><i>g</i>(<i>f</i>(<i>x</i>))</span> is <span class="math">13</span>, what is the value of <span class="math"><i>k</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">&minus;11</span>' },
        { label: 'B', html: '<span class="math">&minus;7</span>' },
        { label: 'C', html: '<span class="math">&minus;1</span>' },
        { label: 'D', html: '<span class="math">2</span>' }
      ],
      key: 'B',
      explanation: `Complete the square on both functions: f(x) = &minus;(x &minus; 3)² + (9 + k), so its maximum output M = 9 + k satisfies M ≤ 5; and g(u) = (u &minus; 5)² + 4. Because u = f(x) takes all values in (&minus;∞, M] and M ≤ 5, g(u) decreases on (&minus;∞, M] and achieves its minimum at u = M. Setting (M &minus; 5)² + 4 = 13 gives (M &minus; 5)² = 9, so M = 2 (since M ≤ 5). Thus 9 + k = 2 and k = &minus;7.`,
      verify: () => {
        const g = u => u * u - 10 * u + 29;
        const testK = k => {
          const f = x => -x * x + 6 * x + k;
          const maxF = f(3);
          if (maxF > 5 + 1e-9) return false;
          let minComp = Infinity;
          for (let x = -10; x <= 16; x += 0.25) {
            minComp = Math.min(minComp, g(f(x)));
          }
          return Math.abs(minComp - 13) < 1e-9;
        };
        const choices = [-11, -7, -1, 2];
        const matches = choices.filter(testK);
        return matches.length === 1 && matches[0] === -7;
      }
    },
    {
      number: 18,
      domain: 'Problem-Solving and Data Analysis',
      skill: 'Regression Extrapolation and Domain Mismatch',
      difficulty: 'Hard',
      type: 'mc',
      pretest: true,
      stem: `A municipal transit agency fitted a linear regression model to predict daily bus ridership <span class="math"><i>y</i></span> from daily high temperature <span class="math"><i>x</i></span> (in degrees Fahrenheit) using 120 weekdays recorded between May and September: <span class="math"><i>&#375;</i> = 14,200 + 85<i>x</i></span>. On a sample of 30 winter weekdays in January with high temperatures between <span class="math">18&deg;F</span> and <span class="math">34&deg;F</span>, actual daily ridership ranged from <span class="math">11,900</span> to <span class="math">13,100</span>. Which statement best explains why the model&rsquo;s January predictions differ substantially from actual ridership?`,
      choices: [
        { label: 'A', html: 'The positive slope 85 proves that warmer temperatures directly caused more residents to ride buses during summer.' },
        { label: 'B', html: 'The constant 14,200 represents the exact ridership whenever the daily high temperature is 0&deg;F in any season.' },
        { label: 'C', html: 'The correlation coefficient between temperature and ridership during May through September must have been negative.' },
        { label: 'D', html: 'The regression model was estimated over May-through-September temperatures and is being extrapolated to winter temperatures well outside that range.' }
      ],
      key: 'D',
      explanation: `Plugging 18°F–34°F into 14,200 + 85x predicts 15,730 to 17,090 riders—well above actual January ridership (11,900–13,100). Predicting at winter temperatures far below the May–September training range is invalid extrapolation across different seasonal conditions.`,
      verify: () => {
        const yHat = x => 14200 + 85 * x;
        const model = {
          randomizedExperiment: false,
          validAtZeroAnySeason: false,
          slopePositive: 85 > 0,
          winterOutsideTrainingRange: 34 < 50 && yHat(18) > 13100 && yHat(34) > 13100
        };
        const supported = [
          model.randomizedExperiment,
          model.validAtZeroAnySeason,
          !model.slopePositive,
          model.winterOutsideTrainingRange
        ];
        return supported.filter(Boolean).length === 1 && supported[3] === true;
      }
    },
    {
      number: 19,
      domain: 'Geometry and Trigonometry',
      skill: 'Area of Circular Segments and Special Right Triangles',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      figure: {
        svg: `<svg viewBox="0 0 250 230" width="235" aria-label="Circle with center O, radius 6, central angle AOB measuring 120 degrees, and shaded circular segment between chord AB and minor arc AB">
          <circle cx="125" cy="118" r="78" fill="none" stroke="#0c2340" stroke-width="2"/>
          <path d="M 57.5,79 A 78,78 0 0 1 192.5,79 Z" fill="rgba(29, 78, 216, 0.18)" stroke="#0c2340" stroke-width="1.9"/>
          <line x1="125" y1="118" x2="57.5" y2="79" stroke="#0c2340" stroke-width="1.9"/>
          <line x1="125" y1="118" x2="192.5" y2="79" stroke="#0c2340" stroke-width="1.9"/>
          <path d="M 105.9,107 A 22,22 0 0 1 144.1,107" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
          <circle cx="125" cy="118" r="3" fill="#0c2340"/>
          <text x="125" y="92" font-family="Georgia,serif" font-size="13.5" fill="#1d4ed8" text-anchor="middle">120&deg;</text>
          <text x="120" y="135" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#0c2340">O</text>
          <text x="38" y="76" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#0c2340">A</text>
          <text x="198" y="76" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#0c2340">B</text>
          <text x="78" y="109" font-family="Georgia,serif" font-size="14" font-weight="600" fill="#0c2340">6</text>
        </svg>`,
        note: 'Note: Figure not drawn to scale.'
      },
      stem: `In the circle shown with center <span class="math"><i>O</i></span>, the radius is <span class="math">6</span> and <span class="math">&ang;<i>AOB</i> = 120&deg;</span>. What is the area of the shaded region bounded by chord <span class="math"><i>AB</i></span> and minor arc <span class="math"><i>AB</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">12&pi; &minus; 18<span class="rad"><span class="rad-inner">3</span></span></span>' },
        { label: 'B', html: '<span class="math">6&pi; &minus; 9<span class="rad"><span class="rad-inner">3</span></span></span>' },
        { label: 'C', html: '<span class="math">12&pi; &minus; 9<span class="rad"><span class="rad-inner">3</span></span></span>' },
        { label: 'D', html: '<span class="math">24&pi; &minus; 9<span class="rad"><span class="rad-inner">3</span></span></span>' }
      ],
      key: 'C',
      explanation: `Sector AOB has area (120/360)π(6²) = 12π. Triangle OAB has two sides of length 6 enclosing a 120° angle, so its area is (1/2)(6)(6)sin(120°) = 18(√3 / 2) = 9√3. Subtracting gives 12π &minus; 9√3.`,
      verify: () => {
        const sector = (120 / 360) * Math.PI * 36;
        const tri = 0.5 * 6 * 6 * Math.sin((120 * Math.PI) / 180);
        const shaded = sector - tri;
        const choices = [
          12 * Math.PI - 18 * Math.sqrt(3),
          6 * Math.PI - 9 * Math.sqrt(3),
          12 * Math.PI - 9 * Math.sqrt(3),
          24 * Math.PI - 9 * Math.sqrt(3)
        ];
        const matches = choices.filter(c => Math.abs(c - shaded) < 1e-9);
        return matches.length === 1 && Math.abs(choices[2] - shaded) < 1e-9;
      }
    },
    {
      number: 20,
      domain: 'Algebra',
      skill: 'Fixed Intersection Point of a Parametric Line Family',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `For every real number <span class="math"><i>k</i></span>, the graph of the equation <span class="math">(2<i>k</i> + 5)<i>x</i> + (<i>k</i> &minus; 2)<i>y</i> = 11<i>k</i> + 14</span> in the <span class="math"><i>xy</i></span>-plane passes through the same fixed point <span class="math">(<i>x</i><sub>0</sub>, <i>y</i><sub>0</sub>)</span>. What is the value of <span class="math"><i>x</i><sub>0</sub> + <i>y</i><sub>0</sub></span>?`,
      choices: [
        { label: 'A', html: '<span class="math">7</span>' },
        { label: 'B', html: '<span class="math">1</span>' },
        { label: 'C', html: '<span class="math">12</span>' },
        { label: 'D', html: '<span class="math">11</span>' }
      ],
      key: 'A',
      explanation: `Group terms containing k: k(2x + y &minus; 11) + (5x &minus; 2y &minus; 14) = 0. For this identity to hold for every real k, both 2x + y = 11 and 5x &minus; 2y = 14 must hold simultaneously. Solving gives 9x = 36, so x₀ = 4 and y₀ = 3, and x₀ + y₀ = 7.`,
      verify: () => {
        const det = 2 * (-2) - 1 * 5;
        const x0 = (11 * (-2) - 1 * 14) / det;
        const y0 = (2 * 14 - 11 * 5) / det;
        const ks = [-5, 0, 1, 2.5, 10];
        const holdsAllK = ks.every(k => Math.abs((2 * k + 5) * x0 + (k - 2) * y0 - (11 * k + 14)) < 1e-9);
        const choices = [7, 1, 12, 11];
        const matches = choices.filter(c => Math.abs(c - (x0 + y0)) < 1e-9);
        return holdsAllK && matches.length === 1 && matches[0] === 7;
      }
    },
    {
      number: 21,
      domain: 'Advanced Math',
      skill: 'Rational Function Vertical Asymptotes and Parameters',
      difficulty: 'Hard',
      type: 'spr',
      pretest: false,
      stem: `The rational function <span class="math"><i>f</i></span> is defined by <span class="math"><i>f</i>(<i>x</i>) = <span class="frac"><span class="num"><i>k</i></span><span class="den"><i>x</i><sup>2</sup> + <i>bx</i> + <i>c</i></span></span></span>, where <span class="math"><i>k</i></span>, <span class="math"><i>b</i></span>, and <span class="math"><i>c</i></span> are constants. If <span class="math"><i>f</i>(<i>x</i>)</span> is undefined only at <span class="math"><i>x</i> = &minus;3</span> and <span class="math"><i>x</i> = 5</span>, and <span class="math"><i>f</i>(7) = 3</span>, what is the value of <span class="math"><i>k</i> + <i>b</i> + <i>c</i></span>?`,
      key: '43',
      acceptedAnswers: ['43'],
      explanation: `Because x² + bx + c has leading coefficient 1 and zeros only at x = &minus;3 and x = 5, x² + bx + c = (x + 3)(x &minus; 5) = x² &minus; 2x &minus; 15, giving b = &minus;2 and c = &minus;15. From f(7) = k / ((7 + 3)(7 &minus; 5)) = k / 20 = 3, we obtain k = 60. Thus k + b + c = 60 + (&minus;2) + (&minus;15) = 43.`,
      verify: () => {
        const b = 3 - 5;
        const c = 3 * (-5);
        const denom = x => x * x + b * x + c;
        const k = 3 * denom(7);
        return (
          Math.abs(denom(-3)) < 1e-9 &&
          Math.abs(denom(5)) < 1e-9 &&
          Math.abs(k / denom(7) - 3) < 1e-9 &&
          Math.abs((k + b + c) - 43) < 1e-9
        );
      }
    },
    {
      number: 22,
      domain: 'Advanced Math',
      skill: 'Discriminant Inequalities for Line–Parabola Intersections',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      stem: `In the <span class="math"><i>xy</i></span>-plane, the parabola <span class="math"><i>y</i> = <i>x</i><sup>2</sup> &minus; 6<i>x</i> + 14</span> and the line <span class="math"><i>y</i> = <i>mx</i> + 5</span>, where <span class="math"><i>m</i></span> is a constant, intersect at <strong>two distinct points</strong>. Which inequality represents all possible values of <span class="math"><i>m</i></span>?`,
      choices: [
        { label: 'A', html: '<span class="math"><i>m</i> &gt; 0</span>' },
        { label: 'B', html: '<span class="math"><i>m</i> &lt; &minus;12</span> or <span class="math"><i>m</i> &gt; 0</span>' },
        { label: 'C', html: '<span class="math">&minus;12 &lt; <i>m</i> &lt; 0</span>' },
        { label: 'D', html: '<span class="math"><i>m</i> &lt; &minus;6</span> or <span class="math"><i>m</i> &gt; 6</span>' }
      ],
      key: 'B',
      explanation: `Equate the expressions: x² &minus; 6x + 14 = mx + 5 gives x² &minus; (6 + m)x + 9 = 0. Two distinct intersections require a strictly positive discriminant: (6 + m)² &minus; 36 > 0, so (6 + m)² > 36. Therefore 6 + m > 6 (giving m > 0) or 6 + m < &minus;6 (giving m < &minus;12).`,
      verify: () => {
        const twoPoints = m => (6 + m) * (6 + m) - 36 > 0;
        const grid = [];
        for (let m = -20; m <= 10; m += 0.5) grid.push(m);
        const predicates = [
          m => m > 0,
          m => m < -12 || m > 0,
          m => m > -12 && m < 0,
          m => m < -6 || m > 6
        ];
        const matches = predicates.filter(pred => grid.every(m => pred(m) === twoPoints(m)));
        return matches.length === 1 && matches[0] === predicates[1];
      }
    }
  ]
};

window.EXAM_PARTS['exam-2:math'] = [mathM1, mathM2];
})();
