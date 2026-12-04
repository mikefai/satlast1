# Digital SAT Math Mastery Guide — Complete Answers, Approaches & Step-by-Step Solutions

> **Coverage:** All **132 Hard / Band-7 Math questions** across **Practice Test 1, Practice Test 2, and Practice Test 3** (44 Math questions per test: 22 in Module 1 + 22 in Module 2; 11 Student-Produced Response [SPR] questions per test). Every answer key in Practice Tests 2 and 3 is additionally backed by an automated `verify()` mathematical proof in `tools/validate-exams.js`.

---

## Part 1: How to Solve Band-7 SAT Math Questions (Core Approaches)

Hard Digital SAT Math questions are rarely hard because of obscure calculus or advanced theorems—they stay strictly within Algebra I/II, Geometry, basic Trigonometry, and Data Analysis. What makes Band-7 items difficult is **two-step structural linking**, **hidden constraints** (`p < 0`, `x > 0`, extraneous roots, strict `<` vs. `≤`), and **parameter traps** designed to resist blind plugging into Desmos.

### The 4-Step Band-7 Solving Method
1. **Underline the exact target first.** Before doing any algebra, note whether the stem asks for `x`, `x + y`, `2k − 1`, the *sum* of solutions, the *greatest integer*, or the *radius* vs. *diameter*. Over 30% of Band-7 misses come from solving for `x` when the prompt asked for `3x + 2`.
2. **Classify the archetype and choose Algebra vs. Desmos.** Use the decision table below within the first 10 seconds so you never waste 2 minutes graphing a parameter problem that takes 15 seconds with Vieta's formulas.
3. **Exploit structure before brute-forcing.** Look for common factors, substitution (`u = x − 3`), matching coefficients, symmetry (`h = (r₁ + r₂)/2`), and scaling ratios (`k`, `k²`, `k³`).
4. **Run the 5-second sanity & trap check.** Check domain exclusions (denominators ≠ 0, even radicals ≥ 0), sign constraints (`a < 0`), units (minutes vs. hours, cm² vs. m²), and SPR entry rules.

### Desmos vs. Algebra Decision Matrix

| Question Type | Best Tool | Why & Exact Technique |
|---|---|---|
| Explicit system of equations or intersection of two concrete graphs | **Desmos** | Type both equations verbatim and click the intersection point(s). |
| Linear/quadratic/exponential regression from a data table | **Desmos** | Enter table `(x₁, y₁)` and type `y₁ ~ mx₁ + b` or `y₁ ~ a(x₁ − h)² + k`. |
| Single-parameter tangency / intersection count (`k` slider) | **Hybrid** | Graph with a slider `k` to visualize, then confirm exact rational value via `Δ = 0`. |
| "No solution" / "Infinitely many solutions" with 2 parameters (`a, b`) | **Algebra** | Match `x` and `y` coefficient ratios directly (`A₁/A₂ = B₁/B₂`); takes 15 seconds. |
| Sum or product of roots (`r₁ + r₂`, `r₁·r₂`) or vertex symmetry | **Algebra** | Vieta's formulas (`−b/a`, `c/a`) work instantly even when roots are irrational or parametric. |
| Circle equation with unknown `k` or radical linear terms (`x√t`) | **Algebra** | Complete the square: `(x − h)² + (y − k)² = r²` gives exact `r²` with zero rounding error. |
| "Which CANNOT be..." / integer bounds / triangle sufficiency | **Algebra** | Prove the exact boundary inequality (`<` vs `≤`) or geometric constraint directly. |

### Domain-by-Domain Playbook (Formulas & High-Frequency Band-7 Moves)

#### 1. Algebra (~35% of Math)
- **Parallel vs. Coincident Systems (`Ax + By = C`):** Multiply one equation to match the `y`-coefficient (or check ratios). **No solution:** `A₁/A₂ = B₁/B₂ ≠ C₁/C₂`. **Infinitely many solutions:** `A₁/A₂ = B₁/B₂ = C₁/C₂`. **Unique solution:** `A₁/A₂ ≠ B₁/B₂`.
- **Transformations & Perpendicular Lines:** If `g(x) = f(x + h) + k`, shifting left by `h` and up by `k` transforms `(x, y) → (x − h, y + k)`. Perpendicular slopes satisfy `m₁·m₂ = −1`.
- **Solve for the Target Expression Directly:** If asked for `4x − 6y` given `2x − 3y = 9`, multiply by `2` to get `18`—don't waste time solving for `x` and `y`.
- **Compound & Absolute-Value Inequalities:** `|ax + b| < c` splits into `−c < ax + b < c`; `|ax + b| > c` splits into two outer rays (`ax + b > c` OR `ax + b < −c`). Always test whether boundary integers are included (`≤`) or excluded (`<`).

#### 2. Advanced Math (~35% of Math)
- **Quadratic Trinity (Switch Forms Fluently):**
  - Standard `ax² + bx + c`: `y`-intercept `c`, sum of roots `−b/a`, product of roots `c/a`, vertex `x = −b/(2a)`.
  - Vertex `a(x − h)² + k`: extremum is `k` at `x = h` (minimum if `a > 0`, maximum if `a < 0`).
  - Factored `a(x − r₁)(x − r₂)`: `x`-intercepts `r₁, r₂`, symmetry axis `h = (r₁ + r₂)/2`.
- **Discriminant (`Δ = b² − 4ac`):** Used for both standalone quadratics AND line-parabola / line-circle intersections (substitute the line into the curve, collect into `Ax² + Bx + C = 0`, then apply `Δ > 0`, `Δ = 0`, or `Δ < 0`).
- **Polynomial Factor & Remainder Theorems:** `(x − c)` is a factor of `P(x)` iff `P(c) = 0`; the remainder when dividing `P(x)` by `(x − c)` is `P(c)`.
- **Rational & Radical Equations (Extraneous Root Trap):** After clearing denominators or squaring both sides, always check that no solution makes a denominator `0` or makes an isolated principal square root `√(...)` equal to a negative number.
- **Exponential Models & Asymptotes:** In `f(x) = a·b^(x/k) + c` (`b > 0`), `y = c` is the horizontal asymptote, `f(0) = a + c`, and increasing `x` by `k` multiplies `(f(x) − c)` by `b`.

#### 3. Problem-Solving and Data Analysis (~15% of Math)
- **Weighted Averages & Sum Conversion:** Immediately convert means into totals (`Total = Mean × n`). For "greatest/least possible value" with fixed mean, median, and range, pack all other values as tightly as possible against the median and bounds.
- **Standard Deviation Rules:** Adding `c` to every value changes mean & median by `+c` and leaves standard deviation and range **unchanged**. Multiplying every value by `k > 0` multiplies mean, median, range, and standard deviation all by `k`.
- **Compound Percent & Scaling:** Two successive changes (`+r%` then `−s%`) multiply: `(1 + r/100)(1 − s/100)`—never add/subtract percents directly. When linear dimensions scale by `k`, area scales by `k²` and volume scales by `k³`.
- **Conditional Probability & Study Design:** For "given B, find P(A)", restrict the table to row/column B ONLY (`P(A ∩ B) / P(B)`). Random *selection* → population generalization; random *assignment* → causation.

#### 4. Geometry and Trigonometry (~15% of Math)
- **Circles (`(x − h)² + (y − k)² = r²`):** Always divide out any common coefficient on `x²` and `y²` first, then add `(b/2)²` to both sides. Arc length `s = rθ` (radians) and sector area `A = ½r²θ` (or `(θ°/360°)·2πr` and `(θ°/360°)·πr²`).
- **Similar Triangles & Intersecting Lines:** Parallel lines (`DE ∥ BC`) or bow-tie triangles create equal angles → write ratios carefully (`short/long = short/long`, or altitude-to-hypotenuse geometric mean `h² = p·q`).
- **Right-Triangle Trigonometry:** `SOH-CAH-TOA`, Pythagorean identities, and the #1 SAT shortcut: if `A + B = 90°`, then **`sin(A) = cos(B)`** and **`tan(A) = 1 / tan(B)`**.
- **3D Solids & Coordinate Polygons:** Use the Reference Sheet formulas cleanly (`V_pyramid = ⅓Bh`, `V_cone = ⅓πr²h`, `V_frustum = V_large − V_small`, `V_sphere = ⁴⁄₃πr³`). For tilted polygons in the `xy`-plane, either box the figure in a rectangle and subtract corner right triangles, or use the Shoelace formula.

### Top 6 Traps & SPR Entry Rules
1. **Bluebook SPR character limits:** Max **5 characters** for positive answers (e.g., `13.25`, `53/4`, `.6667`), max **6 characters** including leading `-` for negative answers (e.g., `-250`, `-11/2`). Never enter mixed numbers (`3 1/2` reads as `31/2`), commas, `%`, or `$`.
2. **Solving for the wrong quantity:** Re-read the final question phrase after finding `x`.
3. **Forgetting `r²` vs. `r` (or radius vs. diameter):** Circle equations give `r²`; volume/area formulas use `r`, not `d`.
4. **Sign/domain restrictions:** Watch for `k < 0`, `x > 1`, `positive constant`, and strict `<` vs. `≤`.
5. **Extraneous solutions:** Always back-substitute into radical and rational equations.
6. **Extraneous diagram numbers:** Figures marked *Note: Figure not drawn to scale* often include unused side lengths to tempt wrong ratios.

---

## Part 2: Quick-Reference Answer Keys (Practice Tests 1–3)

### Practice Test 1 (Band 7 Q-Bank Calibrated Form)

| Q# | Module 1 Answer | Module 1 Type / Domain | Module 2 Answer | Module 2 Type / Domain |
|---:|---|---|---|---|
| 1 | **B** | MC · Algebra | **B** | MC · Algebra |
| 2 | **C** | MC · Advanced Math | **A** | MC · Algebra |
| 3 | **A** | MC · Problem-Solving and Data Analysis | **D** | MC · Problem-Solving and Data Analysis |
| 4 | **C** | MC · Geometry and Trigonometry | **C** | MC · Advanced Math |
| 5 | **`4`** | SPR · Algebra | **B** | MC · Geometry and Trigonometry |
| 6 | **A** | MC · Advanced Math | **`14`** | SPR · Algebra |
| 7 | **B** | MC · Algebra | **B** | MC · Advanced Math |
| 8 | **B** | MC · Problem-Solving and Data Analysis | **A** | MC · Problem-Solving and Data Analysis |
| 9 | **`10`** | SPR · Algebra | **`48`** *(Pretest)* | SPR · Geometry and Trigonometry |
| 10 | **B** | MC · Advanced Math | **C** | MC · Algebra |
| 11 | **B** | MC · Geometry and Trigonometry | **B** | MC · Advanced Math |
| 12 | **C** | MC · Algebra | **B** | MC · Algebra |
| 13 | **A** | MC · Problem-Solving and Data Analysis | **`13`** | SPR · Problem-Solving and Data Analysis |
| 14 | **C** | MC · Advanced Math | **A** | MC · Geometry and Trigonometry |
| 15 | **`850`** | SPR · Algebra | **`2`** | SPR · Advanced Math |
| 16 | **B** | MC · Advanced Math | **`72`** | SPR · Algebra |
| 17 | **C** | MC · Geometry and Trigonometry | **A** | MC · Advanced Math |
| 18 | **A** | MC · Advanced Math | **B** *(Pretest)* | MC · Problem-Solving and Data Analysis |
| 19 | **A** *(Pretest)* | MC · Problem-Solving and Data Analysis | **A** | MC · Geometry and Trigonometry |
| 20 | **`14`** | SPR · Advanced Math | **D** | MC · Algebra |
| 21 | **C** *(Pretest)* | MC · Geometry and Trigonometry | **`-14`** | SPR · Advanced Math |
| 22 | **`288`** | SPR · Geometry and Trigonometry | **B** | MC · Advanced Math |

### Practice Test 2 (Band 7 Max-Difficulty Form)

| Q# | Module 1 Answer | Module 1 Type / Domain | Module 2 Answer | Module 2 Type / Domain |
|---:|---|---|---|---|
| 1 | **B** | MC · Algebra | **C** | MC · Algebra |
| 2 | **A** | MC · Advanced Math | **B** | MC · Advanced Math |
| 3 | **D** | MC · Problem-Solving and Data Analysis | **D** | MC · Geometry and Trigonometry |
| 4 | **C** | MC · Geometry and Trigonometry | **A** | MC · Algebra |
| 5 | **`15`** | SPR · Algebra | **C** | MC · Problem-Solving and Data Analysis |
| 6 | **A** | MC · Advanced Math | **`-250`** | SPR · Algebra |
| 7 | **D** | MC · Algebra | **A** | MC · Advanced Math |
| 8 | **B** | MC · Problem-Solving and Data Analysis | **D** | MC · Advanced Math |
| 9 | **`7/2`** (or `3.5`) | SPR · Algebra | **`9`** *(Pretest)* | SPR · Geometry and Trigonometry |
| 10 | **C** | MC · Advanced Math | **B** | MC · Algebra |
| 11 | **A** | MC · Problem-Solving and Data Analysis | **C** | MC · Problem-Solving and Data Analysis |
| 12 | **B** | MC · Algebra | **A** | MC · Advanced Math |
| 13 | **D** | MC · Algebra | **`6`** | SPR · Advanced Math |
| 14 | **C** | MC · Geometry and Trigonometry | **D** | MC · Geometry and Trigonometry |
| 15 | **`-20`** | SPR · Advanced Math | **`91`** | SPR · Algebra |
| 16 | **A** | MC · Algebra | **`12.5`** (or `25/2`) | SPR · Algebra |
| 17 | **B** | MC · Advanced Math | **B** | MC · Advanced Math |
| 18 | **D** | MC · Advanced Math | **D** *(Pretest)* | MC · Problem-Solving and Data Analysis |
| 19 | **C** *(Pretest)* | MC · Problem-Solving and Data Analysis | **C** | MC · Geometry and Trigonometry |
| 20 | **`2`** | SPR · Advanced Math | **A** | MC · Algebra |
| 21 | **A** *(Pretest)* | MC · Geometry and Trigonometry | **`43`** | SPR · Advanced Math |
| 22 | **`-39`** | SPR · Algebra | **B** | MC · Advanced Math |

### Practice Test 3 (Band 7 Max-Difficulty Form B)

| Q# | Module 1 Answer | Module 1 Type / Domain | Module 2 Answer | Module 2 Type / Domain |
|---:|---|---|---|---|
| 1 | **B** | MC · Algebra | **C** | MC · Advanced Math |
| 2 | **D** | MC · Advanced Math | **B** | MC · Algebra |
| 3 | **A** | MC · Geometry and Trigonometry | **D** | MC · Geometry and Trigonometry |
| 4 | **C** | MC · Problem-Solving and Data Analysis | **A** | MC · Advanced Math |
| 5 | **`53/4`** (or `13.25`) | SPR · Algebra | **C** | MC · Problem-Solving and Data Analysis |
| 6 | **A** | MC · Advanced Math | **`-11/2`** (or `-5.5`) | SPR · Algebra |
| 7 | **B** | MC · Algebra | **B** | MC · Algebra |
| 8 | **C** | MC · Problem-Solving and Data Analysis | **A** | MC · Advanced Math |
| 9 | **`5/2`** (or `2.5`) | SPR · Advanced Math | **`25`** *(Pretest)* | SPR · Geometry and Trigonometry |
| 10 | **D** | MC · Algebra | **D** | MC · Algebra |
| 11 | **B** | MC · Problem-Solving and Data Analysis | **B** | MC · Problem-Solving and Data Analysis |
| 12 | **D** | MC · Advanced Math | **C** | MC · Algebra |
| 13 | **A** | MC · Geometry and Trigonometry | **`50`** | SPR · Advanced Math |
| 14 | **C** | MC · Algebra | **B** | MC · Geometry and Trigonometry |
| 15 | **`9/2`** (or `4.5`) | SPR · Advanced Math | **`76`** | SPR · Advanced Math |
| 16 | **B** | MC · Geometry and Trigonometry | **`9/4`** (or `2.25`) | SPR · Algebra |
| 17 | **A** | MC · Algebra | **A** | MC · Geometry and Trigonometry |
| 18 | **C** | MC · Advanced Math | **D** *(Pretest)* | MC · Problem-Solving and Data Analysis |
| 19 | **B** *(Pretest)* | MC · Problem-Solving and Data Analysis | **C** | MC · Algebra |
| 20 | **`37`** | SPR · Advanced Math | **D** | MC · Advanced Math |
| 21 | **D** *(Pretest)* | MC · Algebra | **`7/2`** (or `3.5`) | SPR · Algebra |
| 22 | **`-5/2`** (or `-2.5`) | SPR · Advanced Math | **A** | MC · Advanced Math |

---

## Part 3: Complete Worked Solutions & Approaches (All 132 Questions)

# Practice Test 1 — Math Solutions (Band 7 Q-Bank Calibrated Form)

## Practice Test 1 · Section 2, Module 1: Math (Band 7 Hard • Module 1)

### Q1 — Systems of Linear Equations with No Solution
*Multiple Choice | Algebra | Hard*

**Question:** In the system of equations below, p and q are constants:
>
> 2/5x − 3/4y = 7
> px − 15y = q
If the system has no solution, which of the following must be true?

- **A.** p = 8 and q = 140
- **B.** p = 8 and q ≠ 140
- **C.** p = −8 and q ≠ 140
- **D.** p ≠ 8 and q = 140

**Correct Answer:** **B** (p = 8 and q ≠ 140)

**Correct Approach:** Align both equations in standard form (`Ax + By = C`) or slope-intercept form. Match the variable ratios (`A₁/A₂ = B₁/B₂`) for parallel/coincident lines, then enforce `C₁/C₂ ≠ A₁/A₂` (no solution) or `C₁/C₂ = A₁/A₂` (infinitely many solutions).

**Step-by-Step Solution:** Multiply the first equation by 20 to match the y-coefficient (−15): 8x − 15y = 140. For parallel distinct lines (no solution), the x-coefficients must match (p = 8) while the constant terms differ (q ≠ 140).

---

### Q2 — Quadratic Structure and Sum of Solutions
*Multiple Choice | Advanced Math | Hard*

**Question:** In the equation (x − k)² = 4x − 4k + 21, where k is a positive constant, what is the sum of the solutions to the equation in terms of k?

- **A.** 4
- **B.** 2k − 4
- **C.** 2k + 4
- **D.** k² + 4k − 21

**Correct Answer:** **C** (2k + 4)

**Correct Approach:** Avoid computing messy radical roots directly. Rewrite as `ax² + bx + c = 0` and use Vieta's formulas: sum of roots `r₁ + r₂ = −b/a`, product `r₁·r₂ = c/a`, and axis of symmetry `x = −b/(2a)`.

**Step-by-Step Solution:** Let u = x − k: u² = 4u + 21 → u² − 4u − 21 = (u − 7)(u + 3) = 0, so x − k = 7 (x = k + 7) or x − k = −3 (x = k − 3). Their sum is (k + 7) + (k − 3) = 2k + 4.

---

### Q3 — Chained Percentage Relationships
*Multiple Choice | Problem-Solving and Data Analysis | Hard*

**Question:** The positive number a is 240% of the positive number b, and b is 35% of the positive number c. If a is p% of c, what is the value of p?

- **A.** 84
- **B.** 119
- **C.** 205
- **D.** 275

**Correct Answer:** **A** (84)

**Correct Approach:** Express percent changes multiplicatively (`+p%` → `×(1 + p/100)`, `−p%` → `×(1 − p/100)`) rather than adding percentages, and cancel units explicitly when converting area (`u²`) or volume (`u³`).

**Step-by-Step Solution:** Translate directly: a = 2.40b and b = 0.35c, so a = 2.40(0.35c) = 0.84c, which means a is 84% of c (p = 84). Trap B misreads "240% of" as "240% more than" (3.40 × 35 = 119).

---

### Q4 — Right Triangles and Trigonometry
*Multiple Choice | Geometry and Trigonometry | Hard | Has Diagram*

**Diagram:** Right triangle DEF with right angle at F and hypotenuse DE of length 34 *(Note: Figure not drawn to scale.)*

**Question:** Triangle DEF shown is a right triangle with right angle F, hypotenuse DE = 34, and sin(∠E) = 8/17. What is the length of side EF?

- **A.** 15
- **B.** 16
- **C.** 30
- **D.** 32

**Correct Answer:** **C** (30)

**Correct Approach:** Label opposite, adjacent, and hypotenuse relative to the reference angle, and check for the complementary-angle identity `sin(θ) = cos(90° − θ)` or special right triangles (`30-60-90`, `45-45-90`).

**Step-by-Step Solution:** Because sin(∠E) = DF / DE = 8/17 and DE = 34, DF = (8/17)(34) = 16. By the Pythagorean theorem, EF = √(34² − 16²) = √(1156 − 256) = √900 = 30. Trap B gives opposite leg DF instead of adjacent leg EF.

---

### Q5 — Transformations of Linear Functions
*SPR | Algebra | Hard*

**Question:** In the xy-plane, the graph of the linear function y = f(x) passes through (3, −8) and (9, 10). If g(x) = f(x + 4) − 7, what is the x-coordinate of the x-intercept of the graph of y = g(x)?

**Correct Answer (SPR):** `4`

**Correct Approach:** Translate the constraints directly into linear equations/inequalities, isolate the target expression (often you can solve for a linear combination like `3x + 2y` directly without finding `x` and `y` separately), and verify units/endpoints.

**Step-by-Step Solution:** Slope of f is (10 − (−8)) / (9 − 3) = 18/6 = 3, giving f(x) = 3(x − 3) − 8 = 3x − 17. Then g(x) = 3(x + 4) − 17 − 7 = 3x − 12. Setting g(x) = 0 gives x = 4.

---

### Q6 — Rational Exponents
*Multiple Choice | Advanced Math | Hard*

**Question:** If a and b are positive real numbers such that (a^(3/4)b^(−1/2))/(a^(−1/4)b^(3/2)) = 8 and b = 1/4, what is the value of a?

- **A.** 1/2
- **B.** 2
- **C.** 32
- **D.** 128

**Correct Answer:** **A** (1/2)

**Correct Approach:** Convert every root and power into fractional exponents (`ⁿ√(x^m) = x^(m/n)`), combine using `x^a · x^b = x^(a+b)`, `x^a / x^b = x^(a−b)`, and `(x^a)^b = x^(ab)`, then translate back to the form shown in the choices.

**Step-by-Step Solution:** Subtract exponents: a^(3/4 − (−1/4)) · b^(−1/2 − 3/2) = a¹ · b^(−2) = a / b² = 8. Substituting b = 1/4 gives a / (1/16) = 16a = 8, so a = 1/2.

---

### Q7 — Systems of Linear Inequalities
*Multiple Choice | Algebra | Hard*

**Question:** If real numbers x and y satisfy the system of inequalities 2x + 3y ≥ 19 and 4x − y ≥ 3, what is the minimum possible value of x + y?

- **A.** 5
- **B.** 7
- **C.** 9
- **D.** 11

**Correct Answer:** **B** (7)

**Correct Approach:** Split `|u| < c` into `−c < u < c` and `|u| > c` into `u > c` or `u < −c`, or combine linear inequalities directly toward the target expression (`x + y`). Always verify boundary tightness (`<` vs. `≤`) and integer feasibility.

**Step-by-Step Solution:** Form the positive linear combination (5/14)(2x + 3y) + (1/14)(4x − y) ≥ (5/14)(19) + (1/14)(3) → x + y ≥ 98/14 = 7. Equality is attained at the boundary intersection (x, y) = (2, 5), giving x + y = 7.

---

### Q8 — Linear Transformations of Mean and Standard Deviation
*Multiple Choice | Problem-Solving and Data Analysis | Hard*

**Question:** Dataset X consists of 25 measurements with a mean of 18 and a standard deviation of 4.2. Dataset Y is created by multiplying each value in Dataset X by 3 and then subtracting 10. What are the mean and standard deviation of Dataset Y?

- **A.** Mean = 44, standard deviation = 2.6
- **B.** Mean = 44, standard deviation = 12.6
- **C.** Mean = 54, standard deviation = 12.6
- **D.** Mean = 44, standard deviation = 4.2

**Correct Answer:** **B** (Mean = 44, standard deviation = 12.6)

**Correct Approach:** Use `Sum = Mean × Count` to convert averages into exact sums. For spread, remember adding a constant shifts mean/median by `+c` without changing standard deviation, whereas multiplying by `k` scales both by `|k|`.

**Step-by-Step Solution:** Under the linear transformation Y = 3X − 10, the mean transforms to 3(18) − 10 = 44, while standard deviation scales only by the multiplier |3| (unaffected by shifting by −10): 3 × 4.2 = 12.6.

---

### Q9 — Infinitely Many Solutions with Parameters
*SPR | Algebra | Hard*

**Question:** In the system of equations ax + by = 18 and 6x − 9y = 27, a and b are constants. If the system has infinitely many solutions, what is the value of a − b?

**Correct Answer (SPR):** `10`

**Correct Approach:** Align both equations in standard form (`Ax + By = C`) or slope-intercept form. Match the variable ratios (`A₁/A₂ = B₁/B₂`) for parallel/coincident lines, then enforce `C₁/C₂ ≠ A₁/A₂` (no solution) or `C₁/C₂ = A₁/A₂` (infinitely many solutions).

**Step-by-Step Solution:** Scaling 6x − 9y = 27 by 18/27 = 2/3 produces 4x − 6y = 18, so a = 4 and b = −6. Therefore a − b = 4 − (−6) = 10.

---

### Q10 — Integer Factorability of Quadratics
*Multiple Choice | Advanced Math | Hard*

**Question:** The expression 6x² + kx − 15 can be written in the form (px + r)(qx + s), where p, q, r, and s are integers. Which of the following CANNOT be the value of k?

- **A.** −1
- **B.** 11
- **C.** 13
- **D.** 27

**Correct Answer:** **B** (11)

**Correct Approach:** Use vertex form `f(x) = a(x − h)² + k` (where `(h, k)` is the extremum) or factored form `f(x) = a(x − r₁)(x − r₂)` (with vertex halfway at `h = (r₁ + r₂)/2`). Check the sign of `a` for min vs. max.

**Step-by-Step Solution:** Checking all integer factorizations with pq = 6 and rs = −15: (2x+3)(3x−5) gives k = −1; (x+3)(6x−5) gives k = 13; (x+5)(6x−3) or (2x+1)(3x−15) gives k = ±27. The complete set of possible |k| values is {1, 9, 13, 27, 43, 89}, so 11 is impossible.

---

### Q11 — Circles and Arc Length Ratios
*Multiple Choice | Geometry and Trigonometry | Hard | Has Diagram*

**Diagram:** Circle with center O, central angle x degrees subtending minor arc PSQ, and point R on major arc PRQ

**Question:** The circle shown has center O, the length of minor arc PSQ is 6π, and x = 80. What is the length of major arc PRQ?

- **A.** 13.5π
- **B.** 21π
- **C.** 24π
- **D.** 27π

**Correct Answer:** **B** (21π)

**Correct Approach:** Group `x` and `y` terms and complete the square into `(x − h)² + (y − k)² = r²` (divide by any leading coefficient first). Remember that the right-hand side equals `r²`, not `r`.

**Step-by-Step Solution:** Major arc PRQ is subtended by central angle 360° − 80° = 280°. By proportionality of arc lengths to central angles, s / (6π) = 280 / 80 = 7/2, so s = 6π × (7/2) = 21π. Trap A is half the circumference; Trap D is the full circumference.

---

### Q12 — Relative Rate Linear Models
*Multiple Choice | Algebra | Hard*

**Question:** Two trains depart simultaneously from stations 455 miles apart and travel toward each other on parallel tracks. Train A travels 14 miles per hour faster than Train B. If the two trains pass each other after 3.5 hours, what is the speed of Train A, in miles per hour?

- **A.** 58
- **B.** 65
- **C.** 72
- **D.** 79

**Correct Answer:** **C** (72)

**Correct Approach:** Express percent changes multiplicatively (`+p%` → `×(1 + p/100)`, `−p%` → `×(1 − p/100)`) rather than adding percentages, and cancel units explicitly when converting area (`u²`) or volume (`u³`).

**Step-by-Step Solution:** Combined closing speed is 455 / 3.5 = 130 mph. If Train A's speed is v, then Train B's speed is v − 14, so v + (v − 14) = 130 → 2v = 144 → v = 72 mph.

---

### Q13 — Median of Frequency Distributions
*Multiple Choice | Problem-Solving and Data Analysis | Hard*

*Table: Quiz Scores for 40 Students*

| Score | Frequency |
| --- | --- |
| 6 | 7 |
| 7 | 9 |
| 8 | m |
| 9 | n |
| 10 | 6 |

**Question:** The frequency table summarizes the integer scores of 40 students, where m and n are positive integers. If the median score of the 40 students is 8.5, what is the value of m?

- **A.** 4
- **B.** 5
- **C.** 14
- **D.** 18

**Correct Answer:** **A** (4)

**Correct Approach:** Use `Sum = Mean × Count` to convert averages into exact sums. For spread, remember adding a constant shifts mean/median by `+c` without changing standard deviation, whereas multiplying by `k` scales both by `|k|`.

**Step-by-Step Solution:** For 40 ordered integer values, the median is the average of the 20th and 21st scores. A median of 8.5 requires the 20th score to be 8 and the 21st score to be 9. Since scores 6 and 7 account for 7 + 9 = 16 students, score 8 must occupy exactly positions 17 through 20, giving m = 4.

---

### Q14 — Polynomial Division and Equivalent Rational Forms
*Multiple Choice | Advanced Math | Hard*

**Question:** The expression (4x² − 7x + 11)/(x − 2) is equivalent to 4x + 1 + r/(x − 2) for all x ≠ 2, where r is a constant. What is the value of r?

- **A.** 9
- **B.** 11
- **C.** 13
- **D.** 25

**Correct Answer:** **C** (13)

**Correct Approach:** Use either coefficient matching (expand and equate like powers of `x`) or strategic substitution (plug in values like `x = 0, 1, −1` or root values via the Remainder Theorem `P(c) = remainder`).

**Step-by-Step Solution:** By the Remainder Theorem, r equals the numerator evaluated at x = 2: 4(2)² − 7(2) + 11 = 16 − 14 + 11 = 13. Equivalently, (4x + 1)(x − 2) + r = 4x² − 7x − 2 + r = 4x² − 7x + 11 → r = 13.

---

### Q15 — Piecewise Linear Cost Models
*SPR | Algebra | Hard*

**Question:** A print shop charges a flat setup fee of $120 plus $0.45 per booklet for the first 500 booklets, and $0.30 per booklet for each additional booklet beyond 500. If a customer's total bill was $450, how many total booklets did the customer order?

**Correct Answer (SPR):** `850`

**Correct Approach:** Translate the constraints directly into linear equations/inequalities, isolate the target expression (often you can solve for a linear combination like `3x + 2y` directly without finding `x` and `y` separately), and verify units/endpoints.

**Step-by-Step Solution:** The first 500 booklets cost 120 + 0.45(500) = $345. The remaining $450 − $345 = $105 pays for 105 / 0.30 = 350 additional booklets, for a total of 500 + 350 = 850 booklets.

---

### Q16 — Discriminant Bounds for No Real Solutions
*Multiple Choice | Advanced Math | Hard*

**Question:** The equation 3x² + kx + 27 = 0 has no real solutions. What is the greatest possible integer value of the constant k?

- **A.** 16
- **B.** 17
- **C.** 18
- **D.** 19

**Correct Answer:** **B** (17)

**Correct Approach:** Rewrite in standard quadratic form `ax² + bx + c = 0` and apply the discriminant `Δ = b² − 4ac`: `Δ > 0` (2 real roots), `Δ = 0` (1 real root / tangent), `Δ < 0` (no real roots).

**Step-by-Step Solution:** No real solutions require discriminant k² − 4(3)(27) < 0 → k² < 324 → −18 < k < 18. The greatest integer strictly less than 18 is 17 (k = 18 yields one real solution).

---

### Q17 — Triangle Congruence Sufficiency
*Multiple Choice | Geometry and Trigonometry | Hard*

**Question:** In triangles PQR and STU, angles Q and T each have measure 34°, and angles R and U each have measure 52°. Which additional piece of information is sufficient to determine whether triangle PQR is congruent to triangle STU?

- **A.** The measure of angle P
- **B.** The length of side PQ
- **C.** The lengths of sides QR and TU
- **D.** No additional information is necessary.

**Correct Answer:** **C** (The lengths of sides QR and TU)

**Correct Approach:** Match corresponding vertices by equal angles (vertical angles, alternate interior angles, or right angles) before writing side ratios; ignore any extraneous measurements not needed for the ratio.

**Step-by-Step Solution:** Two pairs of congruent angles already establish that △PQR ~ △STU (AA similarity), where side QR corresponds to side TU. To determine whether two similar triangles are congruent (scale factor = 1), knowing the lengths of one pair of corresponding sides (QR and TU) is sufficient. Choice A is already determined (94°); Choice B gives only one triangle's side; Choice D confuses similarity with congruence.

---

### Q18 — Shifted Exponential Functions
*Multiple Choice | Advanced Math | Hard*

**Question:** The function f is defined by f(x) = a(0.5)^(x/4) + c, where a and c are constants. If f(0) = 52 and f(8) = 16, what is the value of c?

- **A.** 4
- **B.** 8
- **C.** 12
- **D.** 16

**Correct Answer:** **A** (4)

**Correct Approach:** Identify the base model `y = a·b^(t/k) + c`: `c` is the horizontal asymptote, `a + c` is the `y`-intercept at `t = 0`, and `b` is the growth/decay factor every `k` units of time.

**Step-by-Step Solution:** From f(0) = 52 we get a + c = 52. From f(8) = 16 we get a(0.5)² + c = 0.25a + c = 16. Subtracting gives 0.75a = 36 → a = 48, so c = 52 − 48 = 4.

---

### Q19 — Subgroup Margin of Error
*Multiple Choice | Problem-Solving and Data Analysis | Hard | Unscored Pretest*

**Question:** A random sample of 900 adults in a city of 400,000 found that 62% supported building a new municipal library, with a margin of error of 3.2%. A follow-up question on the same survey was answered only by the 225 parents in the sample, of whom 74% supported the library. Which statement is most accurate?

- **A.** The margin of error for the parents subgroup estimate (74%) is larger than 3.2% because it is based on a smaller sample size.
- **B.** The margin of error for the parents subgroup estimate is smaller than 3.2% because 74% is greater than 62%.
- **C.** Exactly 248,000 adults in the city support building the new municipal library.
- **D.** Because only 225 parents answered the follow-up question, the 62% city-wide estimate is statistically invalid.

**Correct Answer:** **A** (The margin of error for the parents subgroup estimate (74%) is larger than 3.2% because it is based on a smaller sample size.)

**Correct Approach:** Form the plausible population interval as `sample estimate ± margin of error`. A confidence interval estimates the **population** parameter (not individual outcomes or guaranteed future sample values).

**Step-by-Step Solution:** Because margin of error is inversely proportional to √n, narrowing the estimate to a subgroup of 225 respondents (one-fourth the full sample size) roughly doubles the margin of error compared to the full 900-adult sample.

---

### Q20 — Nonlinear Systems and Vieta Shortcuts
*SPR | Advanced Math | Hard*

**Question:** In the xy-plane, the system of equations y = x² − 6x + 11 and y = 2x − 1 has two solutions, (x₁, y₁) and (x₂, y₂). What is the value of y₁ + y₂?

**Correct Answer (SPR):** `14`

**Correct Approach:** Avoid computing messy radical roots directly. Rewrite as `ax² + bx + c = 0` and use Vieta's formulas: sum of roots `r₁ + r₂ = −b/a`, product `r₁·r₂ = c/a`, and axis of symmetry `x = −b/(2a)`.

**Step-by-Step Solution:** Set equations equal: x² − 8x + 12 = (x − 2)(x − 6) = 0, giving x = 2 (y = 3) and x = 6 (y = 11). Thus y₁ + y₂ = 3 + 11 = 14 (or directly: 2(x₁ + x₂) − 2 = 2(8) − 2 = 14).

---

### Q21 — Area and Volume of Cylinders
*Multiple Choice | Geometry and Trigonometry | Hard | Unscored Pretest*

**Question:** The circumference of the base of a right circular cylinder is 16π meters, and the height of the cylinder is 9 meters. What is the volume, in cubic meters, of the cylinder?

- **A.** 72π
- **B.** 144π
- **C.** 576π
- **D.** 2,304π

**Correct Answer:** **C** (576π)

**Correct Approach:** Write the exact 3D formula first, connect slant height / height / base radius with the Pythagorean theorem if needed, and remember scaling rules: length × `k` → area × `k²`, volume × `k³`.

**Step-by-Step Solution:** From C = 2πr = 16π, the radius is r = 8 meters. Volume V = πr²h = π(8²)(9) = 576π cubic meters. Trap B computes lateral surface area (16π × 9); Trap D squares the diameter (16² × 9).

---

### Q22 — Right Triangle Area via Trigonometry
*SPR | Geometry and Trigonometry | Hard*

**Question:** In triangle KLM, angle L is a right angle, the measure of angle M is 29°, and the length of LM is 24 units. If the area, in square units, of triangle KLM can be represented by the expression k tan 29°, where k is a constant, what is the value of k?

**Correct Answer (SPR):** `288`

**Correct Approach:** Label opposite, adjacent, and hypotenuse relative to the reference angle, and check for the complementary-angle identity `sin(θ) = cos(90° − θ)` or special right triangles (`30-60-90`, `45-45-90`).

**Step-by-Step Solution:** Since ∠L = 90°, leg KL is opposite ∠M and leg LM = 24 is adjacent to ∠M. Thus tan 29° = KL / 24 → KL = 24 tan 29°. The triangle's area is (1/2)(LM)(KL) = (1/2)(24)(24 tan 29°) = 288 tan 29°, so k = 288.

---

## Practice Test 1 · Section 2, Module 2: Math (Band 7 Upper Tier • Module 2)

### Q1 — Homogeneous Linear Ratios
*Multiple Choice | Algebra | Hard*

**Question:** If (3x − 2y)/(x + 4y) = 5/7, where y ≠ 0 and x + 4y ≠ 0, what is the value of x/y?

- **A.** 8/17
- **B.** 17/8
- **C.** 19/8
- **D.** 3/4

**Correct Answer:** **B** (17/8)

**Correct Approach:** Express percent changes multiplicatively (`+p%` → `×(1 + p/100)`, `−p%` → `×(1 − p/100)`) rather than adding percentages, and cancel units explicitly when converting area (`u²`) or volume (`u³`).

**Step-by-Step Solution:** Cross-multiply: 7(3x − 2y) = 5(x + 4y) → 21x − 14y = 5x + 20y → 16x = 34y → x/y = 34/16 = 17/8.

---

### Q2 — Vertical Shifts and Intercepts of Linear Functions
*Multiple Choice | Algebra | Hard*

**Question:** The linear function g is defined by g(x) = f(x) + 9, where f is a linear function. In the xy-plane, the graph of y = g(x) passes through (−4, 15) and (2, −3). What is the x-intercept of the graph of y = f(x)?

- **A.** (−2, 0)
- **B.** (1, 0)
- **C.** (2, 0)
- **D.** (4, 0)

**Correct Answer:** **A** ((−2, 0))

**Correct Approach:** Translate the constraints directly into linear equations/inequalities, isolate the target expression (often you can solve for a linear combination like `3x + 2y` directly without finding `x` and `y` separately), and verify units/endpoints.

**Step-by-Step Solution:** Slope of g (and f) is (−3 − 15) / (2 − (−4)) = −18/6 = −3, giving g(x) = −3x + 3. Then f(x) = g(x) − 9 = −3x − 6, whose x-intercept is (−2, 0). Trap B finds the x-intercept of g(x).

---

### Q3 — Density and Cubic Unit Conversions
*Multiple Choice | Problem-Solving and Data Analysis | Hard*

**Question:** A metallic alloy has a density of 8.4 grams per cubic centimeter. What is the mass, in kilograms, of a solid block of this alloy with a volume of 0.05 cubic meters? (1 meter = 100 centimeters; 1 kilogram = 1,000 grams)

- **A.** 0.42
- **B.** 4.2
- **C.** 42
- **D.** 420

**Correct Answer:** **D** (420)

**Correct Approach:** Express percent changes multiplicatively (`+p%` → `×(1 + p/100)`, `−p%` → `×(1 − p/100)`) rather than adding percentages, and cancel units explicitly when converting area (`u²`) or volume (`u³`).

**Step-by-Step Solution:** Convert volume: 0.05 m³ × (100 cm/m)³ = 0.05 × 1,000,000 = 50,000 cm³. Mass = 50,000 × 8.4 = 420,000 g = 420 kg. Trap B multiplies by 100² instead of 100³.

---

### Q4 — Factored Cubic Polynomials
*Multiple Choice | Advanced Math | Hard*

**Question:** The polynomial function p is defined by p(x) = a(x + 2)²(x − 3), where a is a constant. If p(1) = −36, what is the value of p(4)?

- **A.** −72
- **B.** 36
- **C.** 72
- **D.** 108

**Correct Answer:** **C** (72)

**Correct Approach:** Use either coefficient matching (expand and equate like powers of `x`) or strategic substitution (plug in values like `x = 0, 1, −1` or root values via the Remainder Theorem `P(c) = remainder`).

**Step-by-Step Solution:** Evaluate at x = 1: a(3)²(−2) = −18a = −36 → a = 2. Then p(4) = 2(4 + 2)²(4 − 3) = 2(36)(1) = 72.

---

### Q5 — Lines, Angles, and Similar Triangles
*Multiple Choice | Geometry and Trigonometry | Hard | Has Diagram*

**Diagram:** Intersecting segments AD and BC at point P forming triangles APB and CPD with angles A and C marked a degrees *(Note: Figure not drawn to scale.)*

**Question:** In the figure shown, segments AD and BC intersect at point P. If CP = 56, AP = 64, AB = 48, and BP = 96, what is the length of segment CD?

- **A.** 28
- **B.** 42
- **C.** 52
- **D.** 56

**Correct Answer:** **B** (42)

**Correct Approach:** Match corresponding vertices by equal angles (vertical angles, alternate interior angles, or right angles) before writing side ratios; ignore any extraneous measurements not needed for the ratio.

**Step-by-Step Solution:** Vertical angles ∠APB and ∠CPD are congruent, and ∠A = ∠C = a°, so △APB ~ △CPD by AA similarity. Corresponding sides satisfy CD / AB = CP / AP (BP = 96 is extraneous information!). Thus CD / 48 = 56 / 64 = 7/8, giving CD = 48 × (7/8) = 42. Trap A mistakenly uses BP = 96 in the denominator (48 × 56/96 = 28).

---

### Q6 — Absolute Value Inequalities
*SPR | Algebra | Hard*

**Question:** How many integers x satisfy the inequality |2x − 7| < 15?

**Correct Answer (SPR):** `14`

**Correct Approach:** Split `|u| < c` into `−c < u < c` and `|u| > c` into `u > c` or `u < −c`, or combine linear inequalities directly toward the target expression (`x + y`). Always verify boundary tightness (`<` vs. `≤`) and integer feasibility.

**Step-by-Step Solution:** Rewrite as −15 < 2x − 7 < 15 → −8 < 2x < 22 → −4 < x < 11. The integers strictly between −4 and 11 are −3 through 10 inclusive: 10 − (−3) + 1 = 14 integers.

---

### Q7 — Exponential Equations in Quadratic Form
*Multiple Choice | Advanced Math | Hard*

**Question:** What is the sum of all real solutions to the equation 4ˣ − 9(2ˣ) + 8 = 0?

- **A.** 2
- **B.** 3
- **C.** 8
- **D.** 9

**Correct Answer:** **B** (3)

**Correct Approach:** Identify the base model `y = a·b^(t/k) + c`: `c` is the horizontal asymptote, `a + c` is the `y`-intercept at `t = 0`, and `b` is the growth/decay factor every `k` units of time.

**Step-by-Step Solution:** Let u = 2^x: u² − 9u + 8 = (u − 8)(u − 1) = 0, giving 2^x = 8 (x = 3) or 2^x = 1 (x = 0). The sum of the real solutions is 3 + 0 = 3. Trap D applies Vieta's formula to u instead of x.

---

### Q8 — Comparing Standard Deviations of Distributions
*Multiple Choice | Problem-Solving and Data Analysis | Hard*

*Table: Frequency Distributions of Data Set A and Data Set B (20 Values Each)*

| Value | Set A Frequency | Set B Frequency |
| --- | --- | --- |
| 1 | 5 | 2 |
| 2 | 2 | 5 |
| 3 | 6 | 6 |
| 4 | 2 | 5 |
| 5 | 5 | 2 |

**Question:** Data Set A and Data Set B each contain 20 integers summarized in the table. Which statement accurately compares the mean and standard deviation of Data Set A with those of Data Set B?

- **A.** The mean of Set A equals the mean of Set B, and the standard deviation of Set A is greater than that of Set B.
- **B.** The mean of Set A equals the mean of Set B, and the standard deviation of Set A is less than that of Set B.
- **C.** The mean of Set A is greater than the mean of Set B, and their standard deviations are equal.
- **D.** Both the mean and the standard deviation of Set A are equal to those of Set B.

**Correct Answer:** **A** (The mean of Set A equals the mean of Set B, and the standard deviation of Set A is greater than that of Set B.)

**Correct Approach:** Use `Sum = Mean × Count` to convert averages into exact sums. For spread, remember adding a constant shifts mean/median by `+c` without changing standard deviation, whereas multiplying by `k` scales both by `|k|`.

**Step-by-Step Solution:** Both distributions are symmetric around 3, so both have mean = 3. Because Set A places far more values at the extremes (1 and 5) rather than clustered near the center (2 and 4), Set A has a strictly greater standard deviation.

---

### Q9 — Area of Coordinate Polygons
*SPR | Geometry and Trigonometry | Hard | Unscored Pretest | Has Diagram*

**Diagram:** Coordinate plane from -8 to 8 showing four plotted points at (-5,-1), (1,5), (5,1), and (-1,-5)

**Question:** A rectangle is formed by the four points shown in the xy-plane: (−5, −1), (1, 5), (5, 1), and (−1, −5). What is the area, in square units, of the rectangle?

**Correct Answer (SPR):** `48`

**Correct Approach:** Sketch or annotate all given lengths, angles, and coordinates, identify hidden right triangles or similar triangles, and double-check whether the question asks for a side, perimeter, area, angle, or ratio.

**Step-by-Step Solution:** Compute the lengths of two adjacent sides using the distance formula: from (−5, −1) to (1, 5), length = √((1 − (−5))² + (5 − (−1))²) = √(36 + 36) = √72 = 6√2. From (1, 5) to (5, 1), width = √((5 − 1)² + (1 − 5)²) = √(16 + 16) = √32 = 4√2. Area = (6√2)(4√2) = 24 × 2 = 48.

---

### Q10 — Perpendicular Lines and Shared Intercepts
*Multiple Choice | Algebra | Hard*

**Question:** In the xy-plane, the graphs of 3x + ay = 12 and bx − 4y = 16, where a and b are nonzero constants, are perpendicular lines that intersect on the x-axis. What is the value of a?

- **A.** −3
- **B.** 3/4
- **C.** 3
- **D.** 4

**Correct Answer:** **C** (3)

**Correct Approach:** Convert the given line to slope-intercept form `y = mx + b`, take the negative reciprocal slope `−1/m` for the perpendicular line, and apply the slope formula or point-slope form `(y − y₁) = m_⊥(x − x₁)`.

**Step-by-Step Solution:** On the x-axis (y = 0), the first line gives 3x = 12 → (4, 0). Plugging (4, 0) into the second line gives 4b = 16 → b = 4, so the second line has slope b/4 = 1. Since the lines are perpendicular, the first line's slope (−3/a) must equal −1, giving a = 3.

---

### Q11 — Strictly Positive Quadratic Functions
*Multiple Choice | Advanced Math | Hard*

**Question:** The function f(x) = px² − 12x + 9, where p is a constant, satisfies f(x) > 0 for all real numbers x. Which of the following must be true about p?

- **A.** p > 0
- **B.** p > 4
- **C.** 0 < p < 4
- **D.** p < 4

**Correct Answer:** **B** (p > 4)

**Correct Approach:** Use vertex form `f(x) = a(x − h)² + k` (where `(h, k)` is the extremum) or factored form `f(x) = a(x − r₁)(x − r₂)` (with vertex halfway at `h = (r₁ + r₂)/2`). Check the sign of `a` for min vs. max.

**Step-by-Step Solution:** For f(x) > 0 everywhere, the parabola must open upward (p > 0) and have no x-intercepts (discriminant < 0): (−12)² − 4(p)(9) < 0 → 144 − 36p < 0 → p > 4.

---

### Q12 — Linear Models with Non-Unit Rate Steps
*Multiple Choice | Algebra | Hard*

**Question:** A linear function L models air temperature L(h), in degrees Celsius, at altitude h kilometers. For every 2.5-kilometer increase in altitude, L(h) decreases by 16.25°C. If L(4) = −5, at what altitude h, in kilometers, is L(h) = −31?

- **A.** 6
- **B.** 8
- **C.** 9
- **D.** 12

**Correct Answer:** **B** (8)

**Correct Approach:** Express percent changes multiplicatively (`+p%` → `×(1 + p/100)`, `−p%` → `×(1 − p/100)`) rather than adding percentages, and cancel units explicitly when converting area (`u²`) or volume (`u³`).

**Step-by-Step Solution:** Rate of change = −16.25 / 2.5 = −6.5 °C/km. A temperature drop from −5 to −31 is −26 °C, requiring an altitude gain of (−26) / (−6.5) = 4 km. Thus h = 4 + 4 = 8 km.

---

### Q13 — Sample Size from Mean Shift
*SPR | Problem-Solving and Data Analysis | Hard*

**Question:** A list of n positive integers has a mean of 24. When two additional integers, 48 and 60, are added to the list, the mean of the resulting n + 2 integers is 28. What is the value of n?

**Correct Answer (SPR):** `13`

**Correct Approach:** Use `Sum = Mean × Count` to convert averages into exact sums. For spread, remember adding a constant shifts mean/median by `+c` without changing standard deviation, whereas multiplying by `k` scales both by `|k|`.

**Step-by-Step Solution:** Set total sums equal: 24n + 48 + 60 = 28(n + 2) → 24n + 108 = 28n + 56 → 4n = 52 → n = 13.

---

### Q14 — Circles with Radical Parameters
*Multiple Choice | Geometry and Trigonometry | Hard*

**Question:** > x² + x√t + y² − 3y − 54 = 0
The given equation, where t is a positive constant, defines a circle in the xy-plane. The radius of this circle is √70. What is the value of t?

- **A.** 55
- **B.** 61
- **C.** 64
- **D.** 73

**Correct Answer:** **A** (55)

**Correct Approach:** Group `x` and `y` terms and complete the square into `(x − h)² + (y − k)² = r²` (divide by any leading coefficient first). Remember that the right-hand side equals `r²`, not `r`.

**Step-by-Step Solution:** Move 54 to the right and complete the square in both variables: (x + √t / 2)² + (y − 3/2)² = 54 + t/4 + 9/4 = (225 + t) / 4. Since r = √70, r² = 70, so (225 + t) / 4 = 70 → 225 + t = 280 → t = 55. Trap C omits adding (3/2)² = 9/4; Trap D subtracts 9/4 instead of adding.

---

### Q15 — Vieta Identities and Reciprocal Roots
*SPR | Advanced Math | Hard*

**Question:** The equation 3x² − 14x + 7 = 0 has two distinct real solutions, r and s. What is the value of 1/r + 1/s?

**Correct Answer (SPR):** `2`

**Correct Approach:** Rewrite in standard quadratic form `ax² + bx + c = 0` and apply the discriminant `Δ = b² − 4ac`: `Δ > 0` (2 real roots), `Δ = 0` (1 real root / tangent), `Δ < 0` (no real roots).

**Step-by-Step Solution:** Combine fractions: 1/r + 1/s = (r + s) / (rs). By Vieta's formulas, r + s = 14/3 and rs = 7/3, so (r + s) / (rs) = (14/3) / (7/3) = 2.

---

### Q16 — Regions Bounded by Parallel Lines
*SPR | Algebra | Hard*

**Question:** In the xy-plane, line ℓ is defined by 3x + 4y = 48, and line m is parallel to line ℓ and passes through (0, 6). What is the area of the trapezoid in Quadrant I bounded by lines ℓ and m and the positive x- and y-axes?

**Correct Answer (SPR):** `72`

**Correct Approach:** Translate the constraints directly into linear equations/inequalities, isolate the target expression (often you can solve for a linear combination like `3x + 2y` directly without finding `x` and `y` separately), and verify units/endpoints.

**Step-by-Step Solution:** Line ℓ has intercepts (16, 0) and (0, 12), enclosing a right triangle of area (1/2)(16)(12) = 96. Parallel line m through (0, 6) is 3x + 4y = 24, with intercepts (8, 0) and (0, 6), enclosing a smaller triangle of area (1/2)(8)(6) = 24. Subtracting gives trapezoid area 96 − 24 = 72.

---

### Q17 — Function Transformations and Extrema
*Multiple Choice | Advanced Math | Hard*

**Question:** The quadratic function f attains its maximum value of 11 when x = 2. If the function g is defined by g(x) = f(x + 5) − 3, at what point (x, y) does the graph of y = g(x) attain its maximum value?

- **A.** (−3, 8)
- **B.** (7, 8)
- **C.** (−3, 14)
- **D.** (7, 14)

**Correct Answer:** **A** ((−3, 8))

**Correct Approach:** Look for algebraic structure (factoring, substitution `u = ...`, vertex/root symmetry, or function composition) before expanding; check domain restrictions on every final value.

**Step-by-Step Solution:** Replacing x with x + 5 shifts the graph 5 units left (x + 5 = 2 → x = −3), and subtracting 3 shifts it 3 units down (11 − 3 = 8), moving the vertex from (2, 11) to (−3, 8).

---

### Q18 — Confounding in Observational Studies
*Multiple Choice | Problem-Solving and Data Analysis | Hard | Unscored Pretest*

**Question:** A medical system randomly selected 800 patients from its regional network of 120,000 patients and reviewed five years of records. Patients who received an annual eye exam experienced 35% fewer emergency hospitalizations than patients who did not. Which conclusion is best supported?

- **A.** Annual eye exams caused a 35% reduction in emergency hospitalizations across the 120,000-patient network.
- **B.** Among patients in the regional network, receiving annual eye exams is associated with fewer emergency hospitalizations, though confounding factors such as overall preventive-care habits may explain the difference.
- **C.** The association applies only to the 800 reviewed patients because patients were not randomly assigned to receive eye exams.
- **D.** Annual eye exams had no measurable association with emergency hospitalizations in the regional network.

**Correct Answer:** **B** (Among patients in the regional network, receiving annual eye exams is associated with fewer emergency hospitalizations, though confounding factors such as overall preventive-care habits may explain the difference.)

**Correct Approach:** Anchor on exact definitions (weighted sums, multiplicative factors, restricted denominators, or linear regression slope/intercept interpretations) and verify what quantity the stem asks for.

**Step-by-Step Solution:** Random sampling from the 120,000-patient network allows generalizing the observed *association* to the network, while the observational design (no random assignment) precludes establishing causation due to potential confounders.

---

### Q19 — Symbolic Right Triangle Trigonometry
*Multiple Choice | Geometry and Trigonometry | Hard*

**Question:** In right triangle PQR, angle Q is 90°, and cos(∠P) = k/13, where 0 < k < 13. Which expression is equal to tan(∠R)?

- **A.** k/(√(169 − k²))
- **B.** (√(169 − k²))/k
- **C.** (√(169 − k²))/13
- **D.** 13/k

**Correct Answer:** **A** (k/(√(169 − k²)))

**Correct Approach:** Label opposite, adjacent, and hypotenuse relative to the reference angle, and check for the complementary-angle identity `sin(θ) = cos(90° − θ)` or special right triangles (`30-60-90`, `45-45-90`).

**Step-by-Step Solution:** Take PQ = k and hypotenuse PR = 13, so QR = √(169 − k²). Relative to angle R, the opposite leg is PQ = k and the adjacent leg is QR = √(169 − k²), giving tan(∠R) = k / √(169 − k²). Trap B computes tan(∠P).

---

### Q20 — Scaling Relationships in Literal Equations
*Multiple Choice | Algebra | Hard*

**Question:** The period T of a simple pendulum of length L under gravitational acceleration g is given by T = 2π√Lg. At the same location (constant g), if Pendulum B has a period 3 times as long as Pendulum A, the length of Pendulum B is how many times the length of Pendulum A?

- **A.** √3
- **B.** 3
- **C.** 6
- **D.** 9

**Correct Answer:** **D** (9)

**Correct Approach:** Start from the exact governing formula (e.g., `Average Speed = Total Distance / Total Time`, never the arithmetic mean of speeds), express every piece in terms of the given variables, and simplify the complex fraction.

**Step-by-Step Solution:** Square both sides to isolate L: T² = 4π²L / g → L = gT² / (4π²). Because L is proportional to T², tripling T multiplies L by 3² = 9.

---

### Q21 — Desmos-Resistant Quadratic Evaluation via Vieta
*SPR | Advanced Math | Hard*

**Question:** The quadratic function f(x) = 2x² + bx + c has x-intercepts at (r, 0) and (s, 0), where r + s = 7 and rs = 5. What is the value of f(3)?

**Correct Answer (SPR):** `-14`

**Correct Approach:** Avoid computing messy radical roots directly. Rewrite as `ax² + bx + c = 0` and use Vieta's formulas: sum of roots `r₁ + r₂ = −b/a`, product `r₁·r₂ = c/a`, and axis of symmetry `x = −b/(2a)`.

**Step-by-Step Solution:** Write f(x) = 2(x − r)(x − s) = 2(x² − (r + s)x + rs) = 2(x² − 7x + 5). Evaluating at x = 3 yields f(3) = 2(9 − 21 + 5) = 2(−7) = −14.

---

### Q22 — Parabola Symmetry and Root Separation
*Multiple Choice | Advanced Math | Hard*

**Question:** In the xy-plane, the parabola y = 2x² − 12x + k intersects the horizontal line y = 5 at two points, (x₁, 5) and (x₂, 5). If |x₁ − x₂| = 8, what is the value of the constant k?

- **A.** −14
- **B.** −9
- **C.** −4
- **D.** 23

**Correct Answer:** **B** (−9)

**Correct Approach:** Express percent changes multiplicatively (`+p%` → `×(1 + p/100)`, `−p%` → `×(1 − p/100)`) rather than adding percentages, and cancel units explicitly when converting area (`u²`) or volume (`u³`).

**Step-by-Step Solution:** The axis of symmetry of y = 2x² − 12x + k is x = −(−12) / (2 · 2) = 3. Two intersection points separated by 8 units must lie at x = 3 ± 4, namely x = −1 and x = 7. Substituting (−1, 5) gives 2(−1)² − 12(−1) + k = 5 → 14 + k = 5 → k = −9.

---

# Practice Test 2 — Math Solutions (Band 7 Max-Difficulty Form)

## Practice Test 2 · Section 2, Module 1: Math (Band 7 Max • Module 1)

### Q1 — Parametric Linear Equations with No Solution
*Multiple Choice | Algebra | Hard*

**Question:** In the equation 3/4(ax − 8) − 5 = 6x + b, a and b are constants. If the equation has no solution for x, which of the following must be true?

- **A.** a = 8 and b = −11
- **B.** a = 8 and b ≠ −11
- **C.** a ≠ 8 and b = −11
- **D.** a = 4.5 and b ≠ −11

**Correct Answer:** **B** (a = 8 and b ≠ −11)

**Correct Approach:** Align both equations in standard form (`Ax + By = C`) or slope-intercept form. Match the variable ratios (`A₁/A₂ = B₁/B₂`) for parallel/coincident lines, then enforce `C₁/C₂ ≠ A₁/A₂` (no solution) or `C₁/C₂ = A₁/A₂` (infinitely many solutions).

**Step-by-Step Solution:** Distribute on the left side: (3/4)ax − 6 − 5 = 6x + b, or (3/4)ax − 11 = 6x + b. For a linear equation in x to have no solution, the x-coefficients on both sides must match while the constant terms differ: (3/4)a = 6 gives a = 8, and b ≠ −11. Choice A yields infinitely many solutions; choices C and D yield a unique solution.

---

### Q2 — Polynomial Identities and Coefficient Matching
*Multiple Choice | Advanced Math | Hard*

**Question:** The equation (2x + p)(ax − 5) = 6x² + bx − 20 holds for all real values of x, where a, b, and p are constants. What is the value of b?

- **A.** 2
- **B.** −2
- **C.** 12
- **D.** 22

**Correct Answer:** **A** (2)

**Correct Approach:** Use either coefficient matching (expand and equate like powers of `x`) or strategic substitution (plug in values like `x = 0, 1, −1` or root values via the Remainder Theorem `P(c) = remainder`).

**Step-by-Step Solution:** Expand the left side: 2ax² + (ap − 10)x − 5p = 6x² + bx − 20. Equating like coefficients gives 2a = 6 (so a = 3) and −5p = −20 (so p = 4). Therefore b = ap − 10 = 3(4) − 10 = 2.

---

### Q3 — Conditional Probability from Two-Way Tables
*Multiple Choice | Problem-Solving and Data Analysis | Hard*

*Table: Battery Cell Quality Inspection Results*

| Facility | Passed | Minor Defect | Rejected | Total |
| --- | --- | --- | --- | --- |
| North Plant | 78 | 24 | 18 | 120 |
| South Plant | 66 | 36 | 18 | 120 |
| Total | 144 | 60 | 36 | 240 |

**Question:** The table summarizes the inspection results for 240 battery cells manufactured across two facilities. If one battery cell is selected at random from those that **did not pass** inspection, what is the probability that the selected cell came from the South Plant?

- **A.** 9/40
- **B.** 9/20
- **C.** 7/16
- **D.** 9/16

**Correct Answer:** **D** (9/16)

**Correct Approach:** Read the conditioning phrase ("given that...", "of the participants who...") first—that phrase defines your denominator; the numerator is the intersection inside that restricted group.

**Step-by-Step Solution:** Cells that did not pass include both Minor Defect and Rejected cells. From the South Plant, 36 + 18 = 54 cells did not pass. Out of all 240 cells, 60 + 36 = 96 did not pass. Thus the conditional probability is 54/96 = 9/16. Choice A (54/240) divides by all cells; Choice B (54/120) conditions on South Plant instead; Choice C (42/96) computes the probability for the North Plant.

---

### Q4 — Right Triangle Similarity and Altitude to Hypotenuse
*Multiple Choice | Geometry and Trigonometry | Hard | Has Diagram*

**Diagram:** Right triangle ABC with right angle at B and altitude BD to hypotenuse AC *(Note: Figure not drawn to scale.)*

**Question:** In triangle ABC shown, ∠ABC = 90°, segment BD is perpendicular to AC, BD = 12, and BC = 20. What is the area of triangle ABD?

- **A.** 48
- **B.** 50
- **C.** 54
- **D.** 96

**Correct Answer:** **C** (54)

**Correct Approach:** Match corresponding vertices by equal angles (vertical angles, alternate interior angles, or right angles) before writing side ratios; ignore any extraneous measurements not needed for the ratio.

**Step-by-Step Solution:** In right triangle BDC, DC = √(20² − 12²) = √256 = 16. Because altitude BD divides right triangle ABC into similar right triangles (△ABD ~ △BCD), AD / BD = BD / DC, so AD = 12² / 16 = 9. Therefore the area of △ABD is (1/2)(9)(12) = 54. Choice D (96) is the area of △BCD.

---

### Q5 — Perpendicular Lines Through Coordinate Points
*SPR | Algebra | Hard*

**Question:** In the xy-plane, line p passes through the point (6, 1) and is perpendicular to the line defined by 3x − 4y = 20. If line p also passes through the point (k, −11), what is the value of k?

**Correct Answer (SPR):** `15`

**Correct Approach:** Convert the given line to slope-intercept form `y = mx + b`, take the negative reciprocal slope `−1/m` for the perpendicular line, and apply the slope formula or point-slope form `(y − y₁) = m_⊥(x − x₁)`.

**Step-by-Step Solution:** Rewrite 3x − 4y = 20 as y = (3/4)x − 5, so its slope is 3/4. Line p, being perpendicular, has slope −4/3. Setting (−11 − 1) / (k − 6) = −4/3 gives −12 / (k − 6) = −4/3, so k − 6 = 9 and k = 15.

---

### Q6 — Rational Exponents and Radical Simplification
*Multiple Choice | Advanced Math | Hard*

**Question:** For x > 0, which expression is equivalent to ((27x^(5/2))^(2/3))/((x^(−1/2))^(2/3)) · x^(−1/2)?

- **A.** 9x√x
- **B.** 9x²√x
- **C.** 18x√x
- **D.** 9√x

**Correct Answer:** **A** (9x√x)

**Correct Approach:** Convert every root and power into fractional exponents (`ⁿ√(x^m) = x^(m/n)`), combine using `x^a · x^b = x^(a+b)`, `x^a / x^b = x^(a−b)`, and `(x^a)^b = x^(ab)`, then translate back to the form shown in the choices.

**Step-by-Step Solution:** Simplify the fraction first: 27^(2/3) = 9, and the exponent on x inside the fraction is ((5/2) − (−1/2)) · (2/3) = 3 · (2/3) = 2, giving 9x². Multiplying by x^(−1/2) produces 9x^(3/2) = 9x√x.

---

### Q7 — Linear Profit Inequalities with Strict Boundary
*Multiple Choice | Algebra | Hard*

**Question:** A catering company charges a fixed event fee of $240 plus $18 per guest. The company's total cost for an event consists of $110 for equipment rental plus $11.50 per guest for ingredients. What is the least integer number of guests for which the company's revenue exceeds its total cost by **more than** $325?

- **A.** 19
- **B.** 29
- **C.** 30
- **D.** 31

**Correct Answer:** **D** (31)

**Correct Approach:** Split `|u| < c` into `−c < u < c` and `|u| > c` into `u > c` or `u < −c`, or combine linear inequalities directly toward the target expression (`x + y`). Always verify boundary tightness (`<` vs. `≤`) and integer feasibility.

**Step-by-Step Solution:** Net profit for n guests is (240 + 18n) − (110 + 11.50n) = 130 + 6.5n. Requiring 130 + 6.5n > 325 gives 6.5n > 195, so n > 30. Because profit must be strictly more than $325 (at n = 30, profit equals $325 exactly), the least integer is 31.

---

### Q8 — Dot Plot Mean and Median Shift
*Multiple Choice | Problem-Solving and Data Analysis | Hard | Has Diagram*

**Diagram:** Dot plot showing books read by 15 students: one at 1, three at 2, four at 3, three at 4, two at 5, one at 6, and one at 7

**Question:** The dot plot summarizes the number of books read by 15 students during a summer program. When 3 additional students are added to the dataset, each having read k books, the mean number of books read across all 18 students becomes 4.5. By how much does the median of the dataset increase when the 3 students are added?

- **A.** 0.5
- **B.** 1
- **C.** 1.5
- **D.** 2

**Correct Answer:** **B** (1)

**Correct Approach:** Use `Sum = Mean × Count` to convert averages into exact sums. For spread, remember adding a constant shifts mean/median by `+c` without changing standard deviation, whereas multiplying by `k` scales both by `|k|`.

**Step-by-Step Solution:** The initial 15 values are {1, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 5, 5, 6, 7}, whose 8th value (median) is 3 and whose sum is 54. For 18 values to have mean 4.5, the new total must be 18 × 4.5 = 81, so 3k = 81 − 54 = 27 and k = 9. Adding three 9s places the 9th and 10th values of the 18-value ordered list both at 4, giving a new median of 4. The median increases by 4 − 3 = 1.

---

### Q9 — Transformed Linear Function Equations
*SPR | Algebra | Hard*

**Question:** The linear function f satisfies f(2x − 1) = 4x + 5 for all real numbers x. If f(k) = 14, what is the value of k?

**Correct Answer (SPR):** `7/2` *(also accepted: `3.5`)*

**Correct Approach:** Translate the constraints directly into linear equations/inequalities, isolate the target expression (often you can solve for a linear combination like `3x + 2y` directly without finding `x` and `y` separately), and verify units/endpoints.

**Step-by-Step Solution:** Set 4x + 5 = 14 to find the corresponding input x: 4x = 9, so x = 9/4. Then k = 2x − 1 = 2(9/4) − 1 = 9/2 − 1 = 7/2 (or 3.5). Equivalently, writing 4x + 5 = 2(2x − 1) + 7 shows f(t) = 2t + 7, so 2k + 7 = 14 yields k = 7/2.

---

### Q10 — Quadratic Zeros and Extrema Parameters
*Multiple Choice | Advanced Math | Hard*

**Question:** In the xy-plane, the graph of y = ax² + bx + c, where a, b, and c are constants and a > 0, has x-intercepts at (−2, 0) and (8, 0). If the minimum value of y is −75, what is the value of b + c?

- **A.** −75
- **B.** −69
- **C.** −66
- **D.** −22

**Correct Answer:** **C** (−66)

**Correct Approach:** Use vertex form `f(x) = a(x − h)² + k` (where `(h, k)` is the extremum) or factored form `f(x) = a(x − r₁)(x − r₂)` (with vertex halfway at `h = (r₁ + r₂)/2`). Check the sign of `a` for min vs. max.

**Step-by-Step Solution:** Write the parabola in factored form: y = a(x + 2)(x − 8). By symmetry, the vertex lies at x = (−2 + 8) / 2 = 3. Plugging x = 3 and y = −75 gives a(5)(−5) = −25a = −75, so a = 3. Expanding y = 3(x² − 6x − 16) = 3x² − 18x − 48 gives b = −18 and c = −48, so b + c = −66.

---

### Q11 — Weighted Averages and Mixture Percentages
*Multiple Choice | Problem-Solving and Data Analysis | Hard*

**Question:** At a research conference, 60% of the attendees in Room X are physicists, and 35% of the attendees in Room Y are physicists. When all attendees from both rooms gather in an auditorium, 45% of the combined group are physicists. If there are 60 attendees in Room Y, how many attendees are in Room X?

- **A.** 40
- **B.** 45
- **C.** 60
- **D.** 90

**Correct Answer:** **A** (40)

**Correct Approach:** Express percent changes multiplicatively (`+p%` → `×(1 + p/100)`, `−p%` → `×(1 − p/100)`) rather than adding percentages, and cancel units explicitly when converting area (`u²`) or volume (`u³`).

**Step-by-Step Solution:** Let x be the number of attendees in Room X. Equating total physicists gives 0.60x + 0.35(60) = 0.45(x + 60), so 0.60x + 21 = 0.45x + 27, which simplifies to 0.15x = 6 and x = 40.

---

### Q12 — Systems of Linear Equations with Direct Combination
*Multiple Choice | Algebra | Hard*

**Question:** A botanical greenhouse blends two fertilizers. Brand P is 14% nitrogen and 6% potassium by mass, while Brand Q is 8% nitrogen and 12% potassium by mass. A custom mixture containing p kilograms of Brand P and q kilograms of Brand Q supplies 11.4 kilograms of nitrogen and 9.6 kilograms of potassium. What is the total mass, p + q, in kilograms, of the mixture?

- **A.** 95
- **B.** 105
- **C.** 110
- **D.** 210

**Correct Answer:** **B** (105)

**Correct Approach:** Translate the constraints directly into linear equations/inequalities, isolate the target expression (often you can solve for a linear combination like `3x + 2y` directly without finding `x` and `y` separately), and verify units/endpoints.

**Step-by-Step Solution:** Write the system 0.14p + 0.08q = 11.4 and 0.06p + 0.12q = 9.6. Adding the two equations directly yields 0.20p + 0.20q = 21.0, so 0.20(p + q) = 21.0 and p + q = 105 kilograms.

---

### Q13 — Systems of Linear Inequalities and Extreme Coordinates
*Multiple Choice | Algebra | Hard*

**Question:** The system of inequalities y ≤ 3x + k and y ≥ −2x + 17, where k is a constant, is graphed in the xy-plane. If the minimum possible x-coordinate among all points (x, y) in the solution set is 5, what is the value of k?

- **A.** −17
- **B.** −2
- **C.** 8
- **D.** −8

**Correct Answer:** **D** (−8)

**Correct Approach:** Split `|u| < c` into `−c < u < c` and `|u| > c` into `u > c` or `u < −c`, or combine linear inequalities directly toward the target expression (`x + y`). Always verify boundary tightness (`<` vs. `≤`) and integer feasibility.

**Step-by-Step Solution:** A value of y satisfies both inequalities if and only if −2x + 17 ≤ 3x + k, which rearranges to 5x ≥ 17 − k, or x ≥ (17 − k) / 5. Setting the minimum x-coordinate (17 − k) / 5 equal to 5 gives 17 − k = 25, so k = −8.

---

### Q14 — Circle Tangents, Central Angles, and Inscribed Angles
*Multiple Choice | Geometry and Trigonometry | Hard | Has Diagram*

**Diagram:** Circle with center O, tangent segment AP at point A, secant OP meeting circle at B, and point C on minor arc AB *(Note: Figure not drawn to scale.)*

**Question:** In the circle shown with center O, segment AP is tangent to the circle at A, segment OP intersects the circle at point B, and point C lies on minor arc AB. If the measure of ∠APB is 28°, what is the degree measure of ∠ACB?

- **A.** 31
- **B.** 118
- **C.** 149
- **D.** 152

**Correct Answer:** **C** (149)

**Correct Approach:** Group `x` and `y` terms and complete the square into `(x − h)² + (y − k)² = r²` (divide by any leading coefficient first). Remember that the right-hand side equals `r²`, not `r`.

**Step-by-Step Solution:** A tangent is perpendicular to the radius at the point of tangency, so ∠OAP = 90°. In right triangle OAP, ∠AOB = 90° − 28° = 62°, meaning minor arc AB measures 62° and major arc AB measures 360° − 62° = 298°. Because C lies on minor arc AB, inscribed angle ∠ACB intercepts major arc AB and therefore measures 298° / 2 = 149°. Choice A (31°) corresponds to a point on major arc AB instead.

---

### Q15 — Rational Equations and Extraneous Conditions
*SPR | Advanced Math | Hard*

**Question:** The equation (2x + k)/(x − 5) = 3 − 10/(x − 5), where k is a constant, has no solution for x. What is the value of k?

**Correct Answer (SPR):** `-20`

**Correct Approach:** Align both equations in standard form (`Ax + By = C`) or slope-intercept form. Match the variable ratios (`A₁/A₂ = B₁/B₂`) for parallel/coincident lines, then enforce `C₁/C₂ ≠ A₁/A₂` (no solution) or `C₁/C₂ = A₁/A₂` (infinitely many solutions).

**Step-by-Step Solution:** Assuming x ≠ 5, multiply every term by x − 5 to obtain 2x + k = 3(x − 5) − 10 = 3x − 25, which yields the single candidate x = k + 25. For the original equation to have no solution, this candidate must equal the excluded value x = 5, so k + 25 = 5 and k = −20.

---

### Q16 — Linear Rate Mixtures and Comparison Quantities
*Multiple Choice | Algebra | Hard*

**Question:** An electric rail car uses 42 kilowatt-hours per mile on mountain grades and 24 kilowatt-hours per mile on level track. During a 150-mile test run consisting solely of mountain grade and level track, the rail car consumed 4,590 kilowatt-hours in total. How many **more** miles of level track than mountain grade were on the test run?

- **A.** 40
- **B.** 55
- **C.** 75
- **D.** 95

**Correct Answer:** **A** (40)

**Correct Approach:** Express percent changes multiplicatively (`+p%` → `×(1 + p/100)`, `−p%` → `×(1 − p/100)`) rather than adding percentages, and cancel units explicitly when converting area (`u²`) or volume (`u³`).

**Step-by-Step Solution:** Let m be the miles of mountain grade; then 150 − m is the miles of level track. Solving 42m + 24(150 − m) = 4,590 gives 18m + 3,600 = 4,590, so 18m = 990 and m = 55. Thus level track is 150 − 55 = 95 miles, and the difference is 95 − 55 = 40 miles.

---

### Q17 — Exponential Unit Conversions and Equivalent Bases
*Multiple Choice | Advanced Math | Hard*

**Question:** The concentration C(t), in micrograms per liter, of a chemical compound t **minutes** after treatment is modeled by C(t) = 500(0.80)^(t/15). Which equation models the same concentration h **hours** after treatment (1 hour = 60 minutes), with the hourly decay factor shown as the base?

- **A.** C(h) = 500(0.20)^(h)
- **B.** C(h) = 500(0.4096)^(h)
- **C.** C(h) = 500(0.80)^(h/4)
- **D.** C(h) = 500(0.9457)^(h)

**Correct Answer:** **B** (C(h) = 500(0.4096)^(h))

**Correct Approach:** Use either coefficient matching (expand and equate like powers of `x`) or strategic substitution (plug in values like `x = 0, 1, −1` or root values via the Remainder Theorem `P(c) = remainder`).

**Step-by-Step Solution:** Substitute t = 60h into the exponent: t / 15 = 60h / 15 = 4h. Using exponent rules, (0.80)^(4h) = (0.80⁴)^h = (0.4096)^h, giving C(h) = 500(0.4096)^h.

---

### Q18 — Quadratic Graph Interpretation and Transformations
*Multiple Choice | Advanced Math | Hard | Has Diagram*

**Diagram:** Coordinate plane showing parabola y = f(x) with vertex at (2, -8) passing through (0, 4) and (4, 4)

**Question:** The graph of the quadratic function y = f(x) is shown in the xy-plane, with vertex at (2, −8) and passing through (0, 4) and (4, 4). If the function g is defined by g(x) = f(x + 3) + 2, what is the y-coordinate of the y-intercept of the graph of y = g(x)?

- **A.** −6
- **B.** 6
- **C.** 69
- **D.** −3

**Correct Answer:** **D** (−3)

**Correct Approach:** Use vertex form `f(x) = a(x − h)² + k` (where `(h, k)` is the extremum) or factored form `f(x) = a(x − r₁)(x − r₂)` (with vertex halfway at `h = (r₁ + r₂)/2`). Check the sign of `a` for min vs. max.

**Step-by-Step Solution:** Write f(x) = a(x − 2)² − 8. Using (0, 4): 4a − 8 = 4 gives a = 3, so f(x) = 3(x − 2)² − 8. The y-intercept of g occurs at x = 0: g(0) = f(3) + 2 = [3(3 − 2)² − 8] + 2 = (3 − 8) + 2 = −3. Choice A (−6) is the minimum y-value of g; Choice B (6) computes f(0) + 2 without the horizontal shift; Choice C (69) shifts right to f(−3) + 2.

---

### Q19 — Random Assignment vs. Random Sampling in Experiments
*Multiple Choice | Problem-Solving and Data Analysis | Hard | Unscored Pretest*

**Question:** A clinical nutrition researcher selected 200 adult volunteers from a single hospital's outpatient clinic and randomly assigned 100 of them to take a daily magnesium supplement and 100 to take a daily placebo for 16 weeks. At the end of the trial, the magnesium group showed a statistically significant reduction in nighttime muscle cramps compared with the placebo group. Which conclusion is best supported by this study?

- **A.** The magnesium supplement caused a reduction in nighttime muscle cramps for all adults nationwide.
- **B.** No causal relationship can be concluded because the 200 volunteers were recruited from a single clinic.
- **C.** The magnesium supplement caused a reduction in nighttime muscle cramps among the study participants, though the findings cannot automatically be generalized to all adults nationwide.
- **D.** Confounding variables such as age and baseline diet necessarily account for the observed difference between the two groups.

**Correct Answer:** **C** (The magnesium supplement caused a reduction in nighttime muscle cramps among the study participants, though the findings cannot automatically be generalized to all adults nationwide.)

**Correct Approach:** Check two rules: (1) random **selection** allows generalizing to the sampled population; (2) random **assignment** to treatment/control is required to establish cause and effect.

**Step-by-Step Solution:** Random assignment to treatment and placebo groups supports a causal conclusion for the volunteers in the study (controlling for confounders such as age and diet), whereas recruiting volunteers from one clinic rather than a random nationwide sample prevents automatically generalizing to all adults nationwide.

---

### Q20 — Tangent Intersection of a Line and Parabola
*SPR | Advanced Math | Hard*

**Question:** In the xy-plane, the line y = 2x + k, where k is a constant, intersects the parabola y = 3x² − 10x + 14 at exactly one point. What is the value of k?

**Correct Answer (SPR):** `2`

**Correct Approach:** Use vertex form `f(x) = a(x − h)² + k` (where `(h, k)` is the extremum) or factored form `f(x) = a(x − r₁)(x − r₂)` (with vertex halfway at `h = (r₁ + r₂)/2`). Check the sign of `a` for min vs. max.

**Step-by-Step Solution:** Set the equations equal: 3x² − 10x + 14 = 2x + k, which gives 3x² − 12x + (14 − k) = 0. For exactly one intersection point, the discriminant must equal zero: (−12)² − 4(3)(14 − k) = 0, so 144 = 12(14 − k), giving 12 = 14 − k and k = 2.

---

### Q21 — Volume Conservation Between Cones and Cylinders
*Multiple Choice | Geometry and Trigonometry | Hard | Unscored Pretest*

**Question:** A solid right circular cone with radius r and height h is melted and recast without loss of material into a right circular cylinder whose base radius is 1/2r. What is the height of the resulting cylinder in terms of h?

- **A.** 4/3h
- **B.** 2/3h
- **C.** 3/4h
- **D.** 4h

**Correct Answer:** **A** (4/3h)

**Correct Approach:** Write the exact 3D formula first, connect slant height / height / base radius with the Pythagorean theorem if needed, and remember scaling rules: length × `k` → area × `k²`, volume × `k³`.

**Step-by-Step Solution:** Equate the cone volume and cylinder volume: (1/3)πr²h = π(r/2)²H = (1/4)πr²H. Dividing both sides by πr² gives (1/3)h = (1/4)H, so H = (4/3)h.

---

### Q22 — Nested Absolute Value Equations
*SPR | Algebra | Hard*

**Question:** What is the **product** of all real solutions to the equation |2|x − 5| − 7| = 9?

**Correct Answer (SPR):** `-39`

**Correct Approach:** Split `|u| < c` into `−c < u < c` and `|u| > c` into `u > c` or `u < −c`, or combine linear inequalities directly toward the target expression (`x + y`). Always verify boundary tightness (`<` vs. `≤`) and integer feasibility.

**Step-by-Step Solution:** The outer absolute value yields two cases: 2|x − 5| − 7 = 9 or 2|x − 5| − 7 = −9. The second case gives 2|x − 5| = −2, or |x − 5| = −1, which has no real solutions. The first case gives 2|x − 5| = 16, or |x − 5| = 8, yielding x = 13 and x = −3. Their product is 13 × (−3) = −39.

---

## Practice Test 2 · Section 2, Module 2: Math (Band 7 Max • Module 2)

### Q1 — Excluded Parameter Values in No-Solution Systems
*Multiple Choice | Algebra | Hard*

**Question:** In the system of equations below, a and b are nonzero constants:
>
> ax + 6y = 18
> 10x + by = 45
If the system has **no solution**, which of the following CANNOT be the value of a?

- **A.** −4
- **B.** 3
- **C.** 4
- **D.** 12

**Correct Answer:** **C** (4)

**Correct Approach:** Align both equations in standard form (`Ax + By = C`) or slope-intercept form. Match the variable ratios (`A₁/A₂ = B₁/B₂`) for parallel/coincident lines, then enforce `C₁/C₂ ≠ A₁/A₂` (no solution) or `C₁/C₂ = A₁/A₂` (infinitely many solutions).

**Step-by-Step Solution:** For the system to have no solution, the lines must be parallel (a / 10 = 6 / b) with different constant ratios (a / 10 ≠ 18 / 45 = 2 / 5). If a = 4, then a / 10 = 2 / 5, which forces the system to have either a unique solution (when b ≠ 15) or infinitely many solutions (when b = 15), never no solution. Each other choice pairs with b = 60 / a to create parallel distinct lines.

---

### Q2 — Polynomial Factor Theorem with Multiple Unknowns
*Multiple Choice | Advanced Math | Hard*

**Question:** The polynomial p(x) = 2x³ + ax² + bx − 12, where a and b are constants, is divisible by both (x − 2) and (x + 3). What is the value of a − b?

- **A.** −6
- **B.** 14
- **C.** 6
- **D.** −14

**Correct Answer:** **B** (14)

**Correct Approach:** Use either coefficient matching (expand and equate like powers of `x`) or strategic substitution (plug in values like `x = 0, 1, −1` or root values via the Remainder Theorem `P(c) = remainder`).

**Step-by-Step Solution:** By the Factor Theorem, p(2) = 0 and p(−3) = 0. Evaluating gives 16 + 4a + 2b − 12 = 0 (2a + b = −2) and −54 + 9a − 3b − 12 = 0 (3a − b = 22). Adding yields 5a = 20, so a = 4 and b = −10. Therefore a − b = 4 − (−10) = 14.

---

### Q3 — Right Square Pyramid Surface Area and Volume
*Multiple Choice | Geometry and Trigonometry | Hard | Has Diagram*

**Diagram:** Right square pyramid with base side length 18 centimeters and dashed vertical altitude *(Note: Figure not drawn to scale.)*

**Question:** The right square pyramid shown has a square base with side length 18 centimeters and a total surface area (including the base) of 864 square centimeters. What is the volume, in cubic centimeters, of the pyramid?

- **A.** 972
- **B.** 1,080
- **C.** 1,620
- **D.** 1,296

**Correct Answer:** **D** (1,296)

**Correct Approach:** Write the exact 3D formula first, connect slant height / height / base radius with the Pythagorean theorem if needed, and remember scaling rules: length × `k` → area × `k²`, volume × `k³`.

**Step-by-Step Solution:** The square base has area 18² = 324 cm², leaving 864 − 324 = 540 cm² across the 4 congruent triangular faces (135 cm² each). From (1/2)(18)(s) = 135, the slant height is s = 15 cm. Using half the base edge (9 cm), the vertical height is h = √(15² − 9²) = 12 cm. Thus V = (1/3)(324)(12) = 1,296 cm³. Choice C (1,620) mistakenly uses the slant height 15 instead of the vertical height.

---

### Q4 — Self-Composition of Linear Functions with Slope Sign Constraint
*Multiple Choice | Algebra | Hard*

**Question:** For the linear function f, f(x) = ax + b, where a and b are constants and a < 0. If f(f(x)) = 9x − 16 for all real numbers x, what is the value of f(5)?

- **A.** −7
- **B.** 11
- **C.** 23
- **D.** −23

**Correct Answer:** **A** (−7)

**Correct Approach:** Translate the constraints directly into linear equations/inequalities, isolate the target expression (often you can solve for a linear combination like `3x + 2y` directly without finding `x` and `y` separately), and verify units/endpoints.

**Step-by-Step Solution:** Compute f(f(x)) = a(ax + b) + b = a²x + b(a + 1) = 9x − 16. Since a² = 9 and a < 0, we must take a = −3. Then b(−3 + 1) = −2b = −16 gives b = 8, so f(x) = −3x + 8 and f(5) = −3(5) + 8 = −7. Choice B uses a = +3 instead.

---

### Q5 — Conservation of Dry Mass in Percentage Mixtures
*Multiple Choice | Problem-Solving and Data Analysis | Hard*

**Question:** A silo stores 400 kilograms of a grain mixture that is 76% dry grain and 24% water by mass. After kiln drying, water evaporates while the dry grain mass stays unchanged until the dried mixture is 5% water by mass. How many kilograms of water evaporated?

- **A.** 76
- **B.** 20
- **C.** 80
- **D.** 320

**Correct Answer:** **C** (80)

**Correct Approach:** Express percent changes multiplicatively (`+p%` → `×(1 + p/100)`, `−p%` → `×(1 − p/100)`) rather than adding percentages, and cancel units explicitly when converting area (`u²`) or volume (`u³`).

**Step-by-Step Solution:** The dry grain mass is 0.76 × 400 = 304 kg, which remains constant. In the dried mixture, 304 kg makes up 100% − 5% = 95% of the final mass M, so M = 304 / 0.95 = 320 kg. Thus 400 − 320 = 80 kg of water evaporated. Choice A (76) mistakenly computes (24% − 5%) of the initial 400 kg.

---

### Q6 — Absolute Value Inequality Interval Bounds
*SPR | Algebra | Hard*

**Question:** The inequality |5x − a| ≤ b, where a and b are constants, has solution set −7 ≤ x ≤ 3. What is the value of ab?

**Correct Answer (SPR):** `-250`

**Correct Approach:** Split `|u| < c` into `−c < u < c` and `|u| > c` into `u > c` or `u < −c`, or combine linear inequalities directly toward the target expression (`x + y`). Always verify boundary tightness (`<` vs. `≤`) and integer feasibility.

**Step-by-Step Solution:** Rewrite |5x − a| ≤ b as (a − b) / 5 ≤ x ≤ (a + b) / 5. Equating the endpoints gives (a − b) / 5 = −7 (so a − b = −35) and (a + b) / 5 = 3 (so a + b = 15). Adding yields 2a = −20, so a = −10 and b = 25. Therefore ab = (−10)(25) = −250.

---

### Q7 — Symmetric Algebraic Identities with Irrational Roots
*Multiple Choice | Advanced Math | Hard*

**Question:** If x and y are positive real numbers such that x > y, x² + y² = 97, and (x + y)² = 145, what is the value of x − y?

- **A.** 7
- **B.** 12
- **C.** 24
- **D.** 49

**Correct Answer:** **A** (7)

**Correct Approach:** Express percent changes multiplicatively (`+p%` → `×(1 + p/100)`, `−p%` → `×(1 − p/100)`) rather than adding percentages, and cancel units explicitly when converting area (`u²`) or volume (`u³`).

**Step-by-Step Solution:** Subtracting x² + y² = 97 from (x + y)² = x² + 2xy + y² = 145 yields 2xy = 48. Then (x − y)² = x² + y² − 2xy = 97 − 48 = 49. Since x > y, x − y = √49 = 7.

---

### Q8 — Polynomial Long Division with Multiple Unknowns
*Multiple Choice | Advanced Math | Hard*

**Question:** For all x ≠ −3/2, the equation (6x² + ax + 14)/(2x + 3) = 3x − 4 + b/(2x + 3) holds, where a and b are constants. What is the value of a + b?

- **A.** 1
- **B.** 15
- **C.** 25
- **D.** 27

**Correct Answer:** **D** (27)

**Correct Approach:** Look for algebraic structure (factoring, substitution `u = ...`, vertex/root symmetry, or function composition) before expanding; check domain restrictions on every final value.

**Step-by-Step Solution:** Multiply both sides by 2x + 3: 6x² + ax + 14 = (3x − 4)(2x + 3) + b = 6x² + x − 12 + b. Matching coefficients gives a = 1 and −12 + b = 14, so b = 26. Therefore a + b = 1 + 26 = 27.

---

### Q9 — Externally Tangent Circles on a Common Tangent Line
*SPR | Geometry and Trigonometry | Hard | Unscored Pretest | Has Diagram*

**Diagram:** Two externally tangent circles with centers O1 and O2 resting on horizontal line l at points A and B *(Note: Figure not drawn to scale.)*

**Question:** In the figure shown, two circles with centers O₁ and O₂ are externally tangent to each other and are both tangent to line ℓ at points A and B, respectively. If circle O₁ has radius 25 and AB = 30, what is the radius of circle O₂?

**Correct Answer (SPR):** `9`

**Correct Approach:** Group `x` and `y` terms and complete the square into `(x − h)² + (y − k)² = r²` (divide by any leading coefficient first). Remember that the right-hand side equals `r²`, not `r`.

**Step-by-Step Solution:** Let r be the radius of circle O₂. Draw radii O₁A = 25 and O₂B = r perpendicular to line ℓ, and drop a perpendicular from O₂ to O₁A. This forms a right triangle with hypotenuse 25 + r, vertical leg 25 − r, and horizontal leg AB = 30. By the Pythagorean theorem, (25 + r)² = (25 − r)² + 30², so 100r = 900 and r = 9.

---

### Q10 — Perpendicular Bisectors and Linear Intersections
*Multiple Choice | Algebra | Hard*

**Question:** In the xy-plane, line m is the perpendicular bisector of the line segment with endpoints (−4, 9) and (8, 1). Line m intersects the line x + 2y = 20 at point (p, q). What is the value of p + q?

- **A.** 8
- **B.** 12
- **C.** 9
- **D.** 15

**Correct Answer:** **B** (12)

**Correct Approach:** Convert the given line to slope-intercept form `y = mx + b`, take the negative reciprocal slope `−1/m` for the perpendicular line, and apply the slope formula or point-slope form `(y − y₁) = m_⊥(x − x₁)`.

**Step-by-Step Solution:** The segment's midpoint is ((-4 + 8)/2, (9 + 1)/2) = (2, 5), and its slope is (1 − 9)/(8 − (−4)) = −8/12 = −2/3. Thus line m has slope 3/2 and equation y − 5 = (3/2)(x − 2), or y = (3/2)x + 2. Substituting into x + 2y = 20 gives x + 3x + 4 = 20, so x = 4 and y = 8. Hence p + q = 4 + 8 = 12.

---

### Q11 — Margin of Error and Sample Size Scaling
*Multiple Choice | Problem-Solving and Data Analysis | Hard*

**Question:** A polling institute surveyed a random sample of 400 registered voters in a state and found that 58% supported a ballot initiative, with an associated margin of error of 4.8 percentage points at the 95% confidence level. A second polling institute wants to survey a larger random sample from the same population so that, assuming a similar sample proportion, its 95% margin of error will be approximately 1.2 percentage points. Approximately how many voters must the second institute survey?

- **A.** 1,600
- **B.** 3,200
- **C.** 6,400
- **D.** 12,800

**Correct Answer:** **C** (6,400)

**Correct Approach:** Form the plausible population interval as `sample estimate ± margin of error`. A confidence interval estimates the **population** parameter (not individual outcomes or guaranteed future sample values).

**Step-by-Step Solution:** Margin of error is inversely proportional to √n. Cutting the margin of error from 4.8 to 1.2 reduces it by a factor of 4, which requires multiplying √n by 4 and thus multiplying the sample size n by 4² = 16: 400 × 16 = 6,400 voters.

---

### Q12 — Shifted Exponential Graphs and Horizontal Asymptotes
*Multiple Choice | Advanced Math | Hard | Has Diagram*

**Diagram:** Coordinate plane showing exponential curve y = f(x) with dashed horizontal asymptote y = -4 passing through (0, -1) and (2, 8)

**Question:** The graph of y = f(x) is shown in the xy-plane, where f(x) = a · bˣ + c and a, b, and c are constants with b > 0. The dashed line y = −4 is a horizontal asymptote of the graph, and the curve passes through (0, −1) and (2, 8). What is the value of f(5)?

- **A.** 92
- **B.** 96
- **C.** 100
- **D.** 44

**Correct Answer:** **A** (92)

**Correct Approach:** Identify the base model `y = a·b^(t/k) + c`: `c` is the horizontal asymptote, `a + c` is the `y`-intercept at `t = 0`, and `b` is the growth/decay factor every `k` units of time.

**Step-by-Step Solution:** Because y = −4 is the horizontal asymptote and b > 0, c = −4. Using (0, −1) gives a(1) − 4 = −1, so a = 3. Using (2, 8) gives 3b² − 4 = 8, so b² = 4 and b = 2. Thus f(x) = 3 · 2^x − 4, and f(5) = 3(32) − 4 = 92.

---

### Q13 — Vieta Identities for Sum of Squared Roots
*SPR | Advanced Math | Hard*

**Question:** The equation 2x² − 10x + k = 0, where k is a constant, has two distinct real solutions, r and s. If r² + s² = 19, what is the value of k?

**Correct Answer (SPR):** `6`

**Correct Approach:** Rewrite in standard quadratic form `ax² + bx + c = 0` and apply the discriminant `Δ = b² − 4ac`: `Δ > 0` (2 real roots), `Δ = 0` (1 real root / tangent), `Δ < 0` (no real roots).

**Step-by-Step Solution:** By Vieta's formulas, r + s = 10/2 = 5 and rs = k/2. Using r² + s² = (r + s)² − 2rs gives 25 − k = 19, so k = 6. Checking the discriminant confirms (−10)² − 4(2)(6) = 52 > 0, so the roots are indeed real and distinct.

---

### Q14 — Circle Equations and Chord Length Intersections
*Multiple Choice | Geometry and Trigonometry | Hard*

**Question:** In the xy-plane, a circle is defined by x² − 14x + y² + 6y − k = 0, where k is a constant. The vertical line x = 12 intersects the circle at two points that are 16 units apart. What is the value of k?

- **A.** −17
- **B.** 6
- **C.** 89
- **D.** 31

**Correct Answer:** **D** (31)

**Correct Approach:** Group `x` and `y` terms and complete the square into `(x − h)² + (y − k)² = r²` (divide by any leading coefficient first). Remember that the right-hand side equals `r²`, not `r`.

**Step-by-Step Solution:** Complete the square: (x − 7)² + (y + 3)² = k + 49 + 9 = k + 58 = r². The center (7, −3) is |12 − 7| = 5 units from the line x = 12, and half of the chord length is 16 / 2 = 8. By the Pythagorean theorem, r² = 5² + 8² = 89, so k + 58 = 89 and k = 31. Choice C reports r² instead of k.

---

### Q15 — Linear Combinations in Underdetermined Systems
*SPR | Algebra | Hard*

**Question:** If 4x − 3y + 2z = 29 and 2x + 5y − 4z = 11, what is the value of 14x + 9y − 8z?

**Correct Answer (SPR):** `91`

**Correct Approach:** Translate the constraints directly into linear equations/inequalities, isolate the target expression (often you can solve for a linear combination like `3x + 2y` directly without finding `x` and `y` separately), and verify units/endpoints.

**Step-by-Step Solution:** Multiply the first equation by 2 to get 8x − 6y + 4z = 58, and multiply the second equation by 3 to get 6x + 15y − 12z = 33. Adding these two equations yields 14x + 9y − 8z = 58 + 33 = 91.

---

### Q16 — Triangular Regions and Linear Intercepts
*SPR | Algebra | Hard*

**Question:** In the xy-plane, line ℓ passes through (0, 12) and has a negative slope. The right triangle bounded by line ℓ, the positive x-axis, and the positive y-axis has an area of 60 square units. If line ℓ passes through the point (k, −3), what is the value of k?

**Correct Answer (SPR):** `12.5` *(also accepted: `25/2`)*

**Correct Approach:** Translate the constraints directly into linear equations/inequalities, isolate the target expression (often you can solve for a linear combination like `3x + 2y` directly without finding `x` and `y` separately), and verify units/endpoints.

**Step-by-Step Solution:** The triangle's height along the y-axis is 12, so (1/2)(b)(12) = 60 gives x-intercept b = 10 at (10, 0). Thus line ℓ has slope (0 − 12)/(10 − 0) = −6/5 and equation y = (−6/5)x + 12. Setting y = −3 yields −3 = (−6/5)k + 12, so (6/5)k = 15 and k = 25/2 = 12.5.

---

### Q17 — Constrained Extrema of Composite Quadratic Functions
*Multiple Choice | Advanced Math | Hard*

**Question:** Let f(x) = −x² + 6x + k, where k is a constant, and let g(x) = x² − 10x + 29. If f(x) ≤ 5 for all real numbers x and the minimum possible value of g(f(x)) is 13, what is the value of k?

- **A.** −11
- **B.** −7
- **C.** −1
- **D.** 2

**Correct Answer:** **B** (−7)

**Correct Approach:** Use vertex form `f(x) = a(x − h)² + k` (where `(h, k)` is the extremum) or factored form `f(x) = a(x − r₁)(x − r₂)` (with vertex halfway at `h = (r₁ + r₂)/2`). Check the sign of `a` for min vs. max.

**Step-by-Step Solution:** Complete the square on both functions: f(x) = −(x − 3)² + (9 + k), so its maximum output M = 9 + k satisfies M ≤ 5; and g(u) = (u − 5)² + 4. Because u = f(x) takes all values in (−∞, M] and M ≤ 5, g(u) decreases on (−∞, M] and achieves its minimum at u = M. Setting (M − 5)² + 4 = 13 gives (M − 5)² = 9, so M = 2 (since M ≤ 5). Thus 9 + k = 2 and k = −7.

---

### Q18 — Regression Extrapolation and Domain Mismatch
*Multiple Choice | Problem-Solving and Data Analysis | Hard | Unscored Pretest*

**Question:** A municipal transit agency fitted a linear regression model to predict daily bus ridership y from daily high temperature x (in degrees Fahrenheit) using 120 weekdays recorded between May and September: ŷ = 14,200 + 85x. On a sample of 30 winter weekdays in January with high temperatures between 18°F and 34°F, actual daily ridership ranged from 11,900 to 13,100. Which statement best explains why the model's January predictions differ substantially from actual ridership?

- **A.** The positive slope 85 proves that warmer temperatures directly caused more residents to ride buses during summer.
- **B.** The constant 14,200 represents the exact ridership whenever the daily high temperature is 0°F in any season.
- **C.** The correlation coefficient between temperature and ridership during May through September must have been negative.
- **D.** The regression model was estimated over May-through-September temperatures and is being extrapolated to winter temperatures well outside that range.

**Correct Answer:** **D** (The regression model was estimated over May-through-September temperatures and is being extrapolated to winter temperatures well outside that range.)

**Correct Approach:** Anchor on exact definitions (weighted sums, multiplicative factors, restricted denominators, or linear regression slope/intercept interpretations) and verify what quantity the stem asks for.

**Step-by-Step Solution:** Plugging 18°F–34°F into 14,200 + 85x predicts 15,730 to 17,090 riders—well above actual January ridership (11,900–13,100). Predicting at winter temperatures far below the May–September training range is invalid extrapolation across different seasonal conditions.

---

### Q19 — Area of Circular Segments and Special Right Triangles
*Multiple Choice | Geometry and Trigonometry | Hard | Has Diagram*

**Diagram:** Circle with center O, radius 6, central angle AOB measuring 120 degrees, and shaded circular segment between chord AB and minor arc AB *(Note: Figure not drawn to scale.)*

**Question:** In the circle shown with center O, the radius is 6 and ∠AOB = 120°. What is the area of the shaded region bounded by chord AB and minor arc AB?

- **A.** 12π − 18√3
- **B.** 6π − 9√3
- **C.** 12π − 9√3
- **D.** 24π − 9√3

**Correct Answer:** **C** (12π − 9√3)

**Correct Approach:** Match corresponding vertices by equal angles (vertical angles, alternate interior angles, or right angles) before writing side ratios; ignore any extraneous measurements not needed for the ratio.

**Step-by-Step Solution:** Sector AOB has area (120/360)π(6²) = 12π. Triangle OAB has two sides of length 6 enclosing a 120° angle, so its area is (1/2)(6)(6)sin(120°) = 18(√3 / 2) = 9√3. Subtracting gives 12π − 9√3.

---

### Q20 — Fixed Intersection Point of a Parametric Line Family
*Multiple Choice | Algebra | Hard*

**Question:** For every real number k, the graph of the equation (2k + 5)x + (k − 2)y = 11k + 14 in the xy-plane passes through the same fixed point (x₀, y₀). What is the value of x₀ + y₀?

- **A.** 7
- **B.** 1
- **C.** 12
- **D.** 11

**Correct Answer:** **A** (7)

**Correct Approach:** Translate the constraints directly into linear equations/inequalities, isolate the target expression (often you can solve for a linear combination like `3x + 2y` directly without finding `x` and `y` separately), and verify units/endpoints.

**Step-by-Step Solution:** Group terms containing k: k(2x + y − 11) + (5x − 2y − 14) = 0. For this identity to hold for every real k, both 2x + y = 11 and 5x − 2y = 14 must hold simultaneously. Solving gives 9x = 36, so x₀ = 4 and y₀ = 3, and x₀ + y₀ = 7.

---

### Q21 — Rational Function Vertical Asymptotes and Parameters
*SPR | Advanced Math | Hard*

**Question:** The rational function f is defined by f(x) = k/(x² + bx + c), where k, b, and c are constants. If f(x) is undefined only at x = −3 and x = 5, and f(7) = 3, what is the value of k + b + c?

**Correct Answer (SPR):** `43`

**Correct Approach:** Identify the base model `y = a·b^(t/k) + c`: `c` is the horizontal asymptote, `a + c` is the `y`-intercept at `t = 0`, and `b` is the growth/decay factor every `k` units of time.

**Step-by-Step Solution:** Because x² + bx + c has leading coefficient 1 and zeros only at x = −3 and x = 5, x² + bx + c = (x + 3)(x − 5) = x² − 2x − 15, giving b = −2 and c = −15. From f(7) = k / ((7 + 3)(7 − 5)) = k / 20 = 3, we obtain k = 60. Thus k + b + c = 60 + (−2) + (−15) = 43.

---

### Q22 — Discriminant Inequalities for Line–Parabola Intersections
*Multiple Choice | Advanced Math | Hard*

**Question:** In the xy-plane, the parabola y = x² − 6x + 14 and the line y = mx + 5, where m is a constant, intersect at **two distinct points**. Which inequality represents all possible values of m?

- **A.** m > 0
- **B.** m < −12 or m > 0
- **C.** −12 < m < 0
- **D.** m < −6 or m > 6

**Correct Answer:** **B** (m < −12 or m > 0)

**Correct Approach:** Rewrite in standard quadratic form `ax² + bx + c = 0` and apply the discriminant `Δ = b² − 4ac`: `Δ > 0` (2 real roots), `Δ = 0` (1 real root / tangent), `Δ < 0` (no real roots).

**Step-by-Step Solution:** Equate the expressions: x² − 6x + 14 = mx + 5 gives x² − (6 + m)x + 9 = 0. Two distinct intersections require a strictly positive discriminant: (6 + m)² − 36 > 0, so (6 + m)² > 36. Therefore 6 + m > 6 (giving m > 0) or 6 + m < −6 (giving m < −12).

---

# Practice Test 3 — Math Solutions (Band 7 Max-Difficulty Form B)

## Practice Test 3 · Section 2, Module 1: Math (Band 7 Max • Module 1)

### Q1 — Threshold Linear Cost Models and Break-Even Analysis
*Multiple Choice | Algebra | Hard*

**Question:** A cloud storage provider offers two monthly data plans for clients transferring more than 10 terabytes. Plan R costs $140 per month plus $c per terabyte transferred beyond the first 10 terabytes, where c is a constant. Plan S costs $215 per month plus $5 per terabyte transferred beyond the first 10 terabytes. For a client transferring 35 terabytes in a month, Plan R costs $50 more than Plan S. For what monthly transfer amount t, in terabytes (t > 10), do Plan R and Plan S cost the same?

- **A.** 15
- **B.** 25
- **C.** 20
- **D.** 30

**Correct Answer:** **B** (25)

**Correct Approach:** Translate the constraints directly into linear equations/inequalities, isolate the target expression (often you can solve for a linear combination like `3x + 2y` directly without finding `x` and `y` separately), and verify units/endpoints.

**Step-by-Step Solution:** For t > 10, Plan R costs 140 + c(t − 10) and Plan S costs 215 + 5(t − 10). At t = 35 (25 terabytes over 10), Plan S costs 215 + 5(25) = 340, so Plan R costs 340 + 50 = 390. Solving 140 + 25c = 390 gives 25c = 250, so c = 10. Setting the plans equal gives 140 + 10(t − 10) = 215 + 5(t − 10), so 5(t − 10) = 75, t − 10 = 15, and t = 25. Choice A (15) forgets to add the base 10 terabytes.

---

### Q2 — Rational Expression Simplification and Sign Reversal
*Multiple Choice | Advanced Math | Hard*

**Question:** For x > 3, which expression is equivalent to (x² + 3x − 6)/(x² − 9) + 2/(3 − x)?

- **A.** (x − 4)/(x + 3)
- **B.** (x² + 5x)/(x² − 9)
- **C.** (x + 4)/(x − 3)
- **D.** (x + 4)/(x + 3)

**Correct Answer:** **D** ((x + 4)/(x + 3))

**Correct Approach:** Express percent changes multiplicatively (`+p%` → `×(1 + p/100)`, `−p%` → `×(1 − p/100)`) rather than adding percentages, and cancel units explicitly when converting area (`u²`) or volume (`u³`).

**Step-by-Step Solution:** Rewrite 2 / (3 − x) as −2 / (x − 3), then multiply numerator and denominator by (x + 3) to obtain −(2x + 6) / (x² − 9). Combining numerators over (x − 3)(x + 3) gives (x² + 3x − 6 − 2x − 6) / [(x − 3)(x + 3)] = (x² + x − 12) / [(x − 3)(x + 3)] = [(x − 3)(x + 4)] / [(x − 3)(x + 3)] = (x + 4) / (x + 3). Choice B omits the sign flip on (3 − x).

---

### Q3 — Area Scaling in Similar Triangles
*Multiple Choice | Geometry and Trigonometry | Hard | Has Diagram*

**Diagram:** Triangle ABC with segment DE parallel to base BC, AD equal to 6, DB equal to 9, and shaded trapezoid DBCE *(Note: Figure not drawn to scale.)*

**Question:** In triangle ABC shown, point D lies on AB and point E lies on AC such that DE is parallel to BC. If AD = 6, DB = 9, and the area of the shaded trapezoid DBCE is 105, what is the area of triangle ADE?

- **A.** 20
- **B.** 70
- **C.** 84
- **D.** 125

**Correct Answer:** **A** (20)

**Correct Approach:** Match corresponding vertices by equal angles (vertical angles, alternate interior angles, or right angles) before writing side ratios; ignore any extraneous measurements not needed for the ratio.

**Step-by-Step Solution:** Because DE is parallel to BC, △ADE ~ △ABC with side scale factor AD / AB = 6 / (6 + 9) = 6 / 15 = 2 / 5. Thus the area ratio is Area(△ADE) / Area(△ABC) = (2/5)² = 4/25. If Area(△ABC) = 25k, then Area(△ADE) = 4k and Area(DBCE) = 25k − 4k = 21k. Setting 21k = 105 gives k = 5, so Area(△ADE) = 4(5) = 20. Choice B uses the linear scale factor 2/5; Choice C uses AD/DB = 6/9; Choice D reports Area(△ABC).

---

### Q4 — Constrained Minimum Mean from a Histogram
*Multiple Choice | Problem-Solving and Data Analysis | Hard | Has Diagram*

**Diagram:** Histogram summarizing 40 integer measurements across five intervals: 5 in 10-19, 12 in 20-29, 8 in 30-39, 9 in 40-49, and 6 in 50-59

**Question:** The histogram summarizes a dataset of 40 integer measurements grouped into five intervals. If the **median** of the 40 measurements is 35, what is the **least possible value** of the mean of the 40 measurements?

- **A.** 29.75
- **B.** 30
- **C.** 30.5
- **D.** 30.75

**Correct Answer:** **C** (30.5)

**Correct Approach:** Use `Sum = Mean × Count` to convert averages into exact sums. For spread, remember adding a constant shifts mean/median by `+c` without changing standard deviation, whereas multiplying by `k` scales both by `|k|`.

**Step-by-Step Solution:** Order the 40 measurements x₁ ≤ x₂ ≤ ... ≤ x₄₀. To minimize the sum, set the 5 values in 10–19 to 10 (sum 50), the 12 values in 20–29 to 20 (sum 240), the 9 values in 40–49 to 40 (sum 360), and the 6 values in 50–59 to 50 (sum 300). The remaining 8 values (x₁₈ through x₂₅) lie in 30–39. Because the median (x₂₀ + x₂₁)/2 = 35 forces x₂₀ + x₂₁ = 70 and ordered values require x₂₁ ≥ 35, the four upper values x₂₂..x₂₅ must each be at least x₂₁ ≥ 35. Setting x₁₈ = x₁₉ = 30 and x₂₀ = ... = x₂₅ = 35 minimizes the 30–39 sum at 60 + 6(35) = 270. Total minimum sum = 50 + 240 + 270 + 360 + 300 = 1,220, so the least mean is 1,220 / 40 = 30.5.

---

### Q5 — Two-Phase Linear Rate Equations
*SPR | Algebra | Hard*

**Question:** Pump A fills a water tank at a constant rate of 45 liters per minute, and Pump B drains the same tank at a constant rate of 20 liters per minute. Initially, the tank contains 360 liters of water. Pump A runs alone for t minutes, after which both Pump A and Pump B run simultaneously until the tank contains 1,800 liters. If the total elapsed time from when Pump A starts until the tank reaches 1,800 liters is 47 minutes, what is the value of t?

**Correct Answer (SPR):** `53/4` *(also accepted: `13.25`)*

**Correct Approach:** Express percent changes multiplicatively (`+p%` → `×(1 + p/100)`, `−p%` → `×(1 − p/100)`) rather than adding percentages, and cancel units explicitly when converting area (`u²`) or volume (`u³`).

**Step-by-Step Solution:** The net volume to add is 1,800 − 360 = 1,440 liters. For the first t minutes, Pump A adds 45t liters; for the remaining (47 − t) minutes, the combined net rate is 45 − 20 = 25 liters per minute, adding 25(47 − t) liters. Solving 45t + 25(47 − t) = 1,440 gives 20t + 1,175 = 1,440, so 20t = 265 and t = 265/20 = 53/4 (or 13.25).

---

### Q6 — Radical Equations with Symbolic Parameters
*Multiple Choice | Advanced Math | Hard*

**Question:** If x > 0 and k > 3 is a constant such that √(x + 3k) − √x = 3, which expression represents x in terms of k?

- **A.** ((k − 3)²)/4
- **B.** (k − 3)²
- **C.** (k² − 9)/4
- **D.** ((k + 3)²)/4

**Correct Answer:** **A** (((k − 3)²)/4)

**Correct Approach:** Clear denominators or isolate the radical and square both sides, then **always plug every candidate back into the original equation** to reject extraneous roots or zero-denominator values.

**Step-by-Step Solution:** Isolate the first radical: √(x + 3k) = 3 + √x. Squaring both sides gives x + 3k = 9 + 6√x + x, so 3k − 9 = 6√x. Dividing by 6 yields √x = (k − 3) / 2, and squaring again gives x = (k − 3)² / 4. Choice B omits the factor of 2 in 6√x; Choice C misexpands (k − 3)² as k² − 9.

---

### Q7 — Concurrency of Parametric Linear Equations
*Multiple Choice | Algebra | Hard*

**Question:** In the xy-plane, the lines defined by y = kx + 8, y = (k − 4)x + 20, and 2x + y = 35, where k is a constant, all intersect at a single point (a, b). What is the value of k?

- **A.** 5
- **B.** 7
- **C.** 9
- **D.** 11

**Correct Answer:** **B** (7)

**Correct Approach:** Translate the constraints directly into linear equations/inequalities, isolate the target expression (often you can solve for a linear combination like `3x + 2y` directly without finding `x` and `y` separately), and verify units/endpoints.

**Step-by-Step Solution:** Equate the first two lines at (a, b): ka + 8 = (k − 4)a + 20, which simplifies to 4a = 12, so a = 3 regardless of k. Substituting a = 3 into 2a + b = 35 yields 6 + b = 35, so b = 29. Finally, substituting (3, 29) into y = kx + 8 gives 3k + 8 = 29, so k = 7.

---

### Q8 — Reconstructing Two-Way Proportions and Conditional Probability
*Multiple Choice | Problem-Solving and Data Analysis | Hard*

**Question:** Of 600 surveyed commuters, 45% live in District North and the remaining commuters live in District South. Within District North, 60% commute by rail; across all 600 surveyed commuters, 48% commute by rail. If one commuter who does **not** commute by rail is selected at random, what is the probability that this commuter lives in District South?

- **A.** 9/26
- **B.** 17/50
- **C.** 17/26
- **D.** 34/55

**Correct Answer:** **C** (17/26)

**Correct Approach:** Read the conditioning phrase ("given that...", "of the participants who...") first—that phrase defines your denominator; the numerator is the intersection inside that restricted group.

**Step-by-Step Solution:** District North has 0.45 × 600 = 270 commuters, of whom 0.60 × 270 = 162 commute by rail and 270 − 162 = 108 do not. Overall, 0.48 × 600 = 288 commute by rail and 600 − 288 = 312 do not. Therefore 312 − 108 = 204 District South commuters do not commute by rail, giving conditional probability 204 / 312 = 17 / 26. Choice A selects District North; Choice B divides by all 600 commuters; Choice D conditions on District South.

---

### Q9 — Exponential Equations with Fractional and Radical Bases
*SPR | Advanced Math | Hard*

**Question:** If (4^(3x − 2))/(8^(x + 1)) = √2, what is the value of x?

**Correct Answer (SPR):** `5/2` *(also accepted: `2.5`)*

**Correct Approach:** Convert every root and power into fractional exponents (`ⁿ√(x^m) = x^(m/n)`), combine using `x^a · x^b = x^(a+b)`, `x^a / x^b = x^(a−b)`, and `(x^a)^b = x^(ab)`, then translate back to the form shown in the choices.

**Step-by-Step Solution:** Express every factor as a power of 2: 4^(3x − 2) = 2^(2(3x − 2)) = 2^(6x − 4), 8^(x + 1) = 2^(3(x + 1)) = 2^(3x + 3), and √2 = 2^(1/2). Subtracting exponents on the left gives 2^((6x − 4) − (3x + 3)) = 2^(3x − 7) = 2^(1/2). Equating exponents gives 3x − 7 = 1/2, so 3x = 15/2 and x = 5/2 (or 2.5).

---

### Q10 — Three-Variable Linear Systems with Equal-Revenue Constraints
*Multiple Choice | Algebra | Hard*

**Question:** A courier service ships three flat-rate parcel sizes: Local at $4 each, Regional at $7 each, and Express at $11 each. Yesterday, the service shipped 40 parcels for $263 in total revenue, and the total revenue from Local parcels equaled the total revenue from Express parcels. How many **more** Regional parcels than Local parcels were shipped?

- **A.** 7
- **B.** 11
- **C.** 21
- **D.** 14

**Correct Answer:** **D** (14)

**Correct Approach:** Translate the constraints directly into linear equations/inequalities, isolate the target expression (often you can solve for a linear combination like `3x + 2y` directly without finding `x` and `y` separately), and verify units/endpoints.

**Step-by-Step Solution:** Let L, R, and E be the counts of Local, Regional, and Express parcels. Then L + R + E = 40, 4L + 7R + 11E = 263, and 4L = 11E, so E = (4/11)L. Substituting 11E = 4L into the revenue equation yields 8L + 7R = 263, while the count equation becomes (15/11)L + R = 40, or R = 40 − (15/11)L. Plugging into 8L + 7R = 263 gives 8L + 280 − (105/11)L = 263, so (17/11)L = 17 and L = 11. Thus E = 4, R = 25, and R − L = 25 − 11 = 14.

---

### Q11 — Multi-Step Squared Unit Rate Conversions
*Multiple Choice | Problem-Solving and Data Analysis | Hard*

**Question:** A highway resurfacing machine paves a lane that is 12 feet wide while moving forward at a constant speed of 3 miles per hour. How many **square yards** of roadway does the machine pave per **minute**? (1 mile = 5,280 feet; 1 yard = 3 feet)

- **A.** 88
- **B.** 352
- **C.** 1,056
- **D.** 3,168

**Correct Answer:** **B** (352)

**Correct Approach:** Express percent changes multiplicatively (`+p%` → `×(1 + p/100)`, `−p%` → `×(1 − p/100)`) rather than adding percentages, and cancel units explicitly when converting area (`u²`) or volume (`u³`).

**Step-by-Step Solution:** Convert forward speed to feet per minute: (3 × 5,280) / 60 = 264 feet per minute. Multiplying by the 12-foot lane width gives 12 × 264 = 3,168 square feet per minute. Because 1 square yard equals 3² = 9 square feet, divide by 9: 3,168 / 9 = 352 square yards per minute. Choice C divides by 3 instead of 9; Choice D omits converting square feet to square yards.

---

### Q12 — Cubic Polynomial Graphs with Multiplicity-Two Roots
*Multiple Choice | Advanced Math | Hard | Has Diagram*

**Diagram:** Coordinate plane showing a cubic polynomial y = p(x) tangent to the x-axis at (-1, 0), passing through (0, -4), and crossing the x-axis at (2, 0)

**Question:** The graph of the degree-3 polynomial function y = p(x) is shown in the xy-plane. The graph is tangent to the x-axis at (−1, 0), passes through (0, −4), and crosses the x-axis at (2, 0). What is the value of p(4)?

- **A.** 20
- **B.** 40
- **C.** 50
- **D.** 100

**Correct Answer:** **D** (100)

**Correct Approach:** Look for algebraic structure (factoring, substitution `u = ...`, vertex/root symmetry, or function composition) before expanding; check domain restrictions on every final value.

**Step-by-Step Solution:** Because p(x) has degree 3, touches the x-axis at x = −1 (double root), and crosses at x = 2 (simple root), p(x) = a(x + 1)²(x − 2). Using p(0) = −4 gives a(1)²(−2) = −2a = −4, so a = 2. Therefore p(4) = 2(4 + 1)²(4 − 2) = 2(25)(2) = 100. Choice C omits the leading coefficient a = 2; Choice B swaps the exponent to the (x − 2) factor.

---

### Q13 — Complementary Angle Trigonometric Identities
*Multiple Choice | Geometry and Trigonometry | Hard*

**Question:** In right triangle ABC, ∠B = 90°, sin(∠A) = (2k + 5)/17, and cos(∠C) = (4k − 5)/17, where k is a constant. If the length of hypotenuse AC is 34, what is the length of side AB?

- **A.** 16
- **B.** 8
- **C.** 15
- **D.** 30

**Correct Answer:** **A** (16)

**Correct Approach:** Label opposite, adjacent, and hypotenuse relative to the reference angle, and check for the complementary-angle identity `sin(θ) = cos(90° − θ)` or special right triangles (`30-60-90`, `45-45-90`).

**Step-by-Step Solution:** Because ∠A and ∠C are complementary acute angles in right triangle ABC, sin(∠A) = cos(∠C). Setting (2k + 5)/17 = (4k − 5)/17 gives 2k = 10, so k = 5 and sin(∠A) = 15/17. Since sin(∠A) = BC / AC and AC = 34, BC = (15/17)(34) = 30. By the Pythagorean theorem, AB = √(34² − 30²) = √256 = 16. Choice D reports BC instead of AB; Choice B forgets to scale by AC = 34.

---

### Q14 — Linear Optimization over Systems of Inequalities
*Multiple Choice | Algebra | Hard*

**Question:** The system of inequalities y ≤ −2x + 14, y ≤ 2x + 2, and y ≥ 2/3x − 2 defines a triangular region in the xy-plane. For all points (x, y) in this region, what is the **maximum** possible value of 5x + 2y?

- **A.** 30
- **B.** 31
- **C.** 34
- **D.** 46

**Correct Answer:** **C** (34)

**Correct Approach:** Split `|u| < c` into `−c < u < c` and `|u| > c` into `u > c` or `u < −c`, or combine linear inequalities directly toward the target expression (`x + y`). Always verify boundary tightness (`<` vs. `≤`) and integer feasibility.

**Step-by-Step Solution:** Find the three vertices of the feasible triangle by pairing the boundary lines: y = −2x + 14 and y = 2x + 2 intersect at (3, 8); y = −2x + 14 and y = (2/3)x − 2 intersect at (6, 2); y = 2x + 2 and y = (2/3)x − 2 intersect at (−3, −4). Evaluating 5x + 2y at these vertices yields 5(3) + 2(8) = 31, 5(6) + 2(2) = 34, and 5(−3) + 2(−4) = −23. Thus the maximum is 34. Choice B evaluates at the topmost vertex (3, 8); Choice D pairs max x = 6 with max y = 8, which lies outside the region.

---

### Q15 — Symmetry of Quadratic Functions
*SPR | Advanced Math | Hard*

**Question:** The quadratic function f is defined by f(x) = 2x² − 14x + c, where c is a constant. For a real number k such that k ≠ 3k − 11, f(k) = f(3k − 11). What is the value of k?

**Correct Answer (SPR):** `9/2` *(also accepted: `4.5`)*

**Correct Approach:** Use vertex form `f(x) = a(x − h)² + k` (where `(h, k)` is the extremum) or factored form `f(x) = a(x − r₁)(x − r₂)` (with vertex halfway at `h = (r₁ + r₂)/2`). Check the sign of `a` for min vs. max.

**Step-by-Step Solution:** The axis of symmetry of f(x) = 2x² − 14x + c is x = −(−14) / (2 · 2) = 7/2. Two distinct inputs give equal outputs for a quadratic function if and only if their average equals the axis of symmetry: [k + (3k − 11)] / 2 = 7/2, so 4k − 11 = 7, 4k = 18, and k = 9/2 (or 4.5). Setting k = 3k − 11 yields k = 5.5, which is excluded because the inputs must be distinct.

---

### Q16 — Concentric Circles and Tangent Chord Area
*Multiple Choice | Geometry and Trigonometry | Hard | Has Diagram*

**Diagram:** Two concentric circles with center O and shaded ring between them, where chord AB of the larger circle has length 24 and is tangent to the smaller circle at point T *(Note: Figure not drawn to scale.)*

**Question:** In the figure shown, two concentric circles have center O. Chord AB of the larger circle has length 24 and is tangent to the smaller circle at point T. What is the area of the shaded region between the two circles?

- **A.** 48π
- **B.** 144π
- **C.** 288π
- **D.** 576π

**Correct Answer:** **B** (144π)

**Correct Approach:** Group `x` and `y` terms and complete the square into `(x − h)² + (y − k)² = r²` (divide by any leading coefficient first). Remember that the right-hand side equals `r²`, not `r`.

**Step-by-Step Solution:** Let R and r be the radii of the larger and smaller circles. Because tangent AB is perpendicular to radius OT at T, OT bisects chord AB, so AT = 24 / 2 = 12. In right triangle OTA, R² − r² = AT² = 12² = 144. The shaded area is πR² − πr² = π(R² − r²) = 144π, independent of the individual radii. Choice D squares the full chord 24 instead of half the chord.

---

### Q17 — Dual Linear Inequality Optimization
*Multiple Choice | Algebra | Hard*

**Question:** A warehouse fulfills freight orders using two truck types. Each Type A truck carries 5 pallets of dry goods and 1 pallet of cold storage, while each Type B truck carries 2 pallets of dry goods and 4 pallets of cold storage. A shipment requires **at least** 50 pallets of dry goods and **at least** 46 pallets of cold storage. What is the **minimum** total number of trucks (Type A + Type B) needed to fulfill the shipment?

- **A.** 16
- **B.** 14
- **C.** 19
- **D.** 22

**Correct Answer:** **A** (16)

**Correct Approach:** Split `|u| < c` into `−c < u < c` and `|u| > c` into `u > c` or `u < −c`, or combine linear inequalities directly toward the target expression (`x + y`). Always verify boundary tightness (`<` vs. `≤`) and integer feasibility.

**Step-by-Step Solution:** Let x be the number of Type A trucks and y be the number of Type B trucks (x, y ≥ 0). The constraints are 5x + 2y ≥ 50 and x + 4y ≥ 46. Adding both inequalities yields 6x + 6y ≥ 96, so x + y ≥ 16. Equality is achieved at the intersection x = 6, y = 10 (5(6) + 2(10) = 50 and 6 + 4(10) = 46), giving a minimum total of 16 trucks.

---

### Q18 — Equating Exponential Growth Models with Different Doubling Periods
*Multiple Choice | Advanced Math | Hard*

**Question:** Two bacterial cultures are grown in separate flasks starting at time t = 0 hours. Culture P begins with 120 cells and doubles every 4 hours. Culture Q begins with 1,920 cells and doubles every 12 hours. At a certain time t > 0, both cultures contain the exact same number of cells. How many cells are in each culture at that time?

- **A.** 960
- **B.** 3,840
- **C.** 7,680
- **D.** 15,360

**Correct Answer:** **C** (7,680)

**Correct Approach:** Identify the base model `y = a·b^(t/k) + c`: `c` is the horizontal asymptote, `a + c` is the `y`-intercept at `t = 0`, and `b` is the growth/decay factor every `k` units of time.

**Step-by-Step Solution:** Model the populations as P(t) = 120 · 2^(t/4) and Q(t) = 1,920 · 2^(t/12). Setting P(t) = Q(t) and dividing by 120 gives 2^(t/4) = 16 · 2^(t/12) = 2^(4 + t/12). Equating exponents gives t/4 = 4 + t/12, so t/6 = 4 and t = 24 hours. At t = 24, P(24) = 120 · 2^(24/4) = 120 · 64 = 7,680 cells (and Q(24) = 1,920 · 4 = 7,680).

---

### Q19 — Interpreting Margin of Error and Confidence Intervals
*Multiple Choice | Problem-Solving and Data Analysis | Hard | Unscored Pretest*

**Question:** A polling agency selected a random sample of 1,200 registered voters across a state and found that 43% favored a municipal bond proposal, with an associated margin of error of 2.8 percentage points at the 95% confidence level. Based on this survey, which of the following statements is best supported?

- **A.** Exactly 43% of all registered voters in the state favor the municipal bond proposal.
- **B.** It is plausible that between 40.2% and 45.8% of all registered voters in the state favor the municipal bond proposal.
- **C.** Between 40.2% and 45.8% of the 1,200 surveyed voters are undecided about the proposal.
- **D.** If the survey is repeated with a new random sample of 1,200 voters, the new sample proportion is guaranteed to fall between 40.2% and 45.8%.

**Correct Answer:** **B** (It is plausible that between 40.2% and 45.8% of all registered voters in the state favor the municipal bond proposal.)

**Correct Approach:** Form the plausible population interval as `sample estimate ± margin of error`. A confidence interval estimates the **population** parameter (not individual outcomes or guaranteed future sample values).

**Step-by-Step Solution:** A sample proportion of 43% with a margin of error of 2.8 percentage points at the 95% confidence level yields the plausible interval 43% ± 2.8%, or 40.2% to 45.8%, for the true population percentage of all registered voters in the state. Choice A ignores sampling variability; Choice C misinterprets the interval as undecided respondents; Choice D falsely claims a 95% confidence interval guarantees future sample outcomes.

---

### Q20 — Parabola Axis of Symmetry Under Linear Shift
*SPR | Advanced Math | Hard*

**Question:** In the xy-plane, the graph of the quadratic function y = g(x) has its vertex on the line x = 4. The function p is defined by p(x) = g(x) + 3x. If p(1) = 19, what is the value of p(7)?

**Correct Answer (SPR):** `37`

**Correct Approach:** Use vertex form `f(x) = a(x − h)² + k` (where `(h, k)` is the extremum) or factored form `f(x) = a(x − r₁)(x − r₂)` (with vertex halfway at `h = (r₁ + r₂)/2`). Check the sign of `a` for min vs. max.

**Step-by-Step Solution:** From p(1) = g(1) + 3(1) = 19, we get g(1) = 16. Because g is a quadratic function whose vertex lies on x = 4, its graph is symmetric across the line x = 4. Since 7 and 1 are each 3 units from 4, g(7) = g(1) = 16. Therefore p(7) = g(7) + 3(7) = 16 + 21 = 37.

---

### Q21 — Literal Equations for Weighted Average Speed
*Multiple Choice | Algebra | Hard | Unscored Pretest*

**Question:** A freight train travels a distance d miles at a constant speed of v₁ miles per hour and then immediately travels an additional 2d miles at a constant speed of v₂ miles per hour (d, v₁, v₂ > 0). Which expression gives the train's average speed, in miles per hour, over the entire 3d-mile trip?

- **A.** (v₁ + 2v₂)/3
- **B.** 3v₁v₂/(v₁ + 2v₂)
- **C.** 2v₁v₂/(v₁ + v₂)
- **D.** 3v₁v₂/(2v₁ + v₂)

**Correct Answer:** **D** (3v₁v₂/(2v₁ + v₂))

**Correct Approach:** Start from the exact governing formula (e.g., `Average Speed = Total Distance / Total Time`, never the arithmetic mean of speeds), express every piece in terms of the given variables, and simplify the complex fraction.

**Step-by-Step Solution:** Average speed equals total distance divided by total time. Total distance is d + 2d = 3d, and total time is d/v₁ + 2d/v₂ = d(v₂ + 2v₁) / (v₁v₂). Dividing 3d by total time cancels d and yields (3v₁v₂) / (2v₁ + v₂). Choice A takes a weighted arithmetic mean of speeds; Choice B reverses the coefficients in the denominator; Choice C assumes equal distances.

---

### Q22 — Rational Equations Yielding Quadratics with Extraneous Roots
*SPR | Advanced Math | Hard*

**Question:** What is the **sum** of all real solutions to the equation 2x/(x − 3) − 5/(x + 2) = 30/(x² − x − 6)?

**Correct Answer (SPR):** `-5/2` *(also accepted: `-2.5`)*

**Correct Approach:** Clear denominators or isolate the radical and square both sides, then **always plug every candidate back into the original equation** to reject extraneous roots or zero-denominator values.

**Step-by-Step Solution:** Notice x² − x − 6 = (x − 3)(x + 2), so x ≠ 3 and x ≠ −2. Multiplying every term by (x − 3)(x + 2) gives 2x(x + 2) − 5(x − 3) = 30, which expands to 2x² − x + 15 = 30, or 2x² − x − 15 = 0. Factoring yields (2x + 5)(x − 3) = 0, giving candidates x = −5/2 and x = 3. Because x = 3 makes denominators zero (extraneous), the only valid solution is x = −5/2 (or −2.5).

---

## Practice Test 3 · Section 2, Module 2: Math (Band 7 Max • Module 2)

### Q1 — Parametric Quadratic Extrema and Evaluation
*Multiple Choice | Advanced Math | Hard*

**Question:** The quadratic function f is defined by f(x) = 2x² − 8px + 10p² − 11, where p is a constant and p < 0. If the minimum value of f(x) is 21, what is the value of f(1)?

- **A.** 47
- **B.** 119
- **C.** 183
- **D.** 161

**Correct Answer:** **C** (183)

**Correct Approach:** Use vertex form `f(x) = a(x − h)² + k` (where `(h, k)` is the extremum) or factored form `f(x) = a(x − r₁)(x − r₂)` (with vertex halfway at `h = (r₁ + r₂)/2`). Check the sign of `a` for min vs. max.

**Step-by-Step Solution:** The parabola opens upward with vertex at x = 8p / (2 · 2) = 2p. Evaluating the minimum gives f(2p) = 2(4p²) − 8p(2p) + 10p² − 11 = 2p² − 11. Setting 2p² − 11 = 21 gives 2p² = 32, or p² = 16; since p < 0, p = −4. Therefore f(x) = 2x² + 32x + 149, and f(1) = 2 + 32 + 149 = 183. Choice B uses p = +4 instead of p < 0.

---

### Q2 — Homogeneous Three-Variable Linear Systems and Ratios
*Multiple Choice | Algebra | Hard*

**Question:** If x, y, and z are nonzero real numbers satisfying x + y − z = 0 and 2x − 3y + z = 0, what is the value of (3x + z)/2y?

- **A.** 7/6
- **B.** 11/6
- **C.** 1/6
- **D.** 11/3

**Correct Answer:** **B** (11/6)

**Correct Approach:** Express percent changes multiplicatively (`+p%` → `×(1 + p/100)`, `−p%` → `×(1 − p/100)`) rather than adding percentages, and cancel units explicitly when converting area (`u²`) or volume (`u³`).

**Step-by-Step Solution:** Add the two equations directly to eliminate z: (x + y − z) + (2x − 3y + z) = 0 gives 3x − 2y = 0, so x = (2/3)y. Substituting into x + y − z = 0 gives z = (2/3)y + y = (5/3)y. Therefore (3x + z) / (2y) = (2y + (5/3)y) / (2y) = (11/3) / 2 = 11/6. Choice D omits the factor of 2 in the denominator.

---

### Q3 — Frustum Volume via Similar Right Circular Cones
*Multiple Choice | Geometry and Trigonometry | Hard | Has Diagram*

**Diagram:** Right circular cone of base radius 12 cm and height 18 cm sliced horizontally 6 cm above its base to form a frustum *(Note: Figure not drawn to scale.)*

**Question:** A solid right circular cone has a base radius of 12 centimeters and a total height of 18 centimeters. A plane parallel to the base cuts the cone 6 centimeters above the base, and the top cone is removed. What is the volume, in cubic centimeters, of the remaining shaded bottom portion?

- **A.** 256π
- **B.** 480π
- **C.** 576π
- **D.** 608π

**Correct Answer:** **D** (608π)

**Correct Approach:** Match corresponding vertices by equal angles (vertical angles, alternate interior angles, or right angles) before writing side ratios; ignore any extraneous measurements not needed for the ratio.

**Step-by-Step Solution:** The full cone has volume V_full = (1/3)π(12²)(18) = 864π cm³. Removing the bottom 6 cm leaves a top cone of height 18 − 6 = 12 cm, which is similar to the full cone with height ratio 12 / 18 = 2 / 3. Its volume is (2/3)³ · 864π = (8/27)(864π) = 256π cm³. Subtracting gives 864π − 256π = 608π cm³. Choice A is the removed top cone; Choice B uses the squared ratio (2/3)² instead of (2/3)³; Choice C uses the linear ratio 2/3.

---

### Q4 — Root Multiplicity and Shared Zeros in Factored Cubics
*Multiple Choice | Advanced Math | Hard*

**Question:** The equation (x − 2)(x² − kx + 16) = 0, where k is a positive constant, has **exactly two** distinct real solutions. What is the sum of all possible values of k?

- **A.** 18
- **B.** 8
- **C.** 10
- **D.** 12

**Correct Answer:** **A** (18)

**Correct Approach:** Look for algebraic structure (factoring, substitution `u = ...`, vertex/root symmetry, or function composition) before expanding; check domain restrictions on every final value.

**Step-by-Step Solution:** Since x = 2 is already a root, exactly two distinct real solutions arise in two ways: (1) x² − kx + 16 = 0 has a single repeated root not equal to 2, which requires discriminant k² − 64 = 0; with k > 0 this gives k = 8 (root x = 4, solution set {2, 4}); or (2) x² − kx + 16 = 0 has two distinct real roots one of which is x = 2, requiring 4 − 2k + 16 = 0, so k = 10 (roots x = 2 and x = 8, solution set {2, 8}). Summing gives 8 + 10 = 18.

---

### Q5 — Sequential Percentage Changes and Cross-Group Ratios
*Multiple Choice | Problem-Solving and Data Analysis | Hard*

**Question:** From 2021 to 2022, the population of Town A increased by 50%, and from 2022 to 2023, its population decreased by 20%. Over the two-year period from 2021 to 2023, the population of Town B increased by 56%. If Town A and Town B had the same population in 2023, the 2021 population of Town A was what percent of the 2021 population of Town B?

- **A.** 120%
- **B.** 126%
- **C.** 130%
- **D.** 136%

**Correct Answer:** **C** (130%)

**Correct Approach:** Express percent changes multiplicatively (`+p%` → `×(1 + p/100)`, `−p%` → `×(1 − p/100)`) rather than adding percentages, and cancel units explicitly when converting area (`u²`) or volume (`u³`).

**Step-by-Step Solution:** Let A₀ and B₀ be the 2021 populations of Town A and Town B. In 2023, Town A has population (1.50)(0.80)A₀ = 1.20A₀, and Town B has population 1.56B₀. Setting 1.20A₀ = 1.56B₀ yields A₀ / B₀ = 1.56 / 1.20 = 1.30, or 130%. Choice A mistakenly combines +50% and −20% additively to get 1.30A₀ = 1.56B₀.

---

### Q6 — Parametric Linear Systems with Coordinate Constraints
*SPR | Algebra | Hard*

**Question:** In the system of equations below, k is a constant:
>
> 2x + 3y = 3k + 9
> x − 2y = k − 7
If the solution (x, y) to the system satisfies x + y = −5, what is the value of k?

**Correct Answer (SPR):** `-11/2` *(also accepted: `-5.5`)*

**Correct Approach:** Translate the constraints directly into linear equations/inequalities, isolate the target expression (often you can solve for a linear combination like `3x + 2y` directly without finding `x` and `y` separately), and verify units/endpoints.

**Step-by-Step Solution:** Multiply the second equation by 2 to get 2x − 4y = 2k − 14, and subtract from the first equation: 7y = k + 23, so y = (k + 23)/7. Substituting back gives x = (k − 7) + 2(k + 23)/7 = (9k − 3)/7. Thus x + y = (10k + 20)/7 = −5, so 10k + 20 = −35, 10k = −55, and k = −11/2 (or −5.5).

---

### Q7 — Parametric Linear Intersections Restricted by Quadrant
*Multiple Choice | Algebra | Hard*

**Question:** In the xy-plane, the lines y = 2x − 6 and y = −x + k, where k is a constant, intersect at a point in **Quadrant IV** (x > 0 and y < 0). Which inequality represents all possible values of k?

- **A.** k < 3
- **B.** −6 < k < 3
- **C.** −3 < k < 6
- **D.** k < −6 or k > 3

**Correct Answer:** **B** (−6 < k < 3)

**Correct Approach:** Translate the constraints directly into linear equations/inequalities, isolate the target expression (often you can solve for a linear combination like `3x + 2y` directly without finding `x` and `y` separately), and verify units/endpoints.

**Step-by-Step Solution:** Equate the expressions: 2x − 6 = −x + k gives 3x = k + 6, so x = (k + 6)/3 and y = 2(k + 6)/3 − 6 = (2k − 6)/3. Quadrant IV requires x > 0 (so k + 6 > 0, giving k > −6) and y < 0 (so 2k − 6 < 0, giving k < 3). Combining yields −6 < k < 3. Choice A omits the x > 0 constraint.

---

### Q8 — Interpreting and Solving Square-Root Function Graphs
*Multiple Choice | Advanced Math | Hard | Has Diagram*

**Diagram:** Coordinate plane showing square-root curve y = f(x) with endpoint at (-2, 7) and passing downward through (2, 1)

**Question:** The graph of y = f(x) is shown in the xy-plane, where f(x) = a√(x − h) + k for x ≥ h, and a, h, and k are constants. The graph begins at endpoint (−2, 7) and passes through (2, 1). For what value of x does f(x) = −5?

- **A.** 14
- **B.** 18
- **C.** 62
- **D.** 66

**Correct Answer:** **A** (14)

**Correct Approach:** Look for algebraic structure (factoring, substitution `u = ...`, vertex/root symmetry, or function composition) before expanding; check domain restrictions on every final value.

**Step-by-Step Solution:** Because the endpoint is (−2, 7), h = −2 and k = 7, so f(x) = a√(x + 2) + 7. Substituting (2, 1) gives a√(2 + 2) + 7 = 1, so 2a = −6 and a = −3. Solving −3√(x + 2) + 7 = −5 yields −3√(x + 2) = −12, or √(x + 2) = 4. Squaring gives x + 2 = 16, so x = 14. Choice B uses x − 2 instead of x + 2; Choice C omits taking √4 = 2 when solving for a.

---

### Q9 — Perpendicular Intersecting Chords and Circle Radius
*SPR | Geometry and Trigonometry | Hard | Unscored Pretest | Has Diagram*

**Diagram:** Circle with center O and perpendicular chords AB and CD intersecting at right angle at E, with AE equal to 9, EB equal to 39, and CE equal to 13 *(Note: Figure drawn to scale.)*

**Question:** In the circle shown with center O, chords AB and CD intersect at a right angle at point E. If AE = 9, EB = 39, and CE = 13, what is the radius of the circle?

**Correct Answer (SPR):** `25`

**Correct Approach:** Convert the given line to slope-intercept form `y = mx + b`, take the negative reciprocal slope `−1/m` for the perpendicular line, and apply the slope formula or point-slope form `(y − y₁) = m_⊥(x − x₁)`.

**Step-by-Step Solution:** By the intersecting chords theorem, AE · EB = CE · ED, so 9 × 39 = 13 × ED, giving ED = 27. Thus AB = 9 + 39 = 48 (half-length 24) and CD = 13 + 27 = 40 (half-length 20). The perpendicular from center O to CD bisects CD at distance 20 − 13 = 7 from E, which equals the distance from O to chord AB. Applying the Pythagorean theorem to half of AB and this perpendicular distance gives radius R = √(24² + 7²) = √625 = 25.

---

### Q10 — Linear Function Composition and Fixed-Point Equations
*Multiple Choice | Algebra | Hard*

**Question:** The linear functions f and g satisfy f(1) = 4, f(4) = 13, and g(f(x)) = 6x − 5 for all real numbers x. For what value of c does f(c) = g(c)?

- **A.** −3
- **B.** 2
- **C.** 6
- **D.** −8

**Correct Answer:** **D** (−8)

**Correct Approach:** Translate the constraints directly into linear equations/inequalities, isolate the target expression (often you can solve for a linear combination like `3x + 2y` directly without finding `x` and `y` separately), and verify units/endpoints.

**Step-by-Step Solution:** First determine f(x): its slope is (13 − 4) / (4 − 1) = 3, so f(x) = 3(x − 1) + 4 = 3x + 1. Let g(t) = mt + b; then g(f(x)) = m(3x + 1) + b = 3mx + (m + b) = 6x − 5. Matching coefficients gives 3m = 6 (so m = 2) and 2 + b = −5 (so b = −7), yielding g(x) = 2x − 7. Solving 3c + 1 = 2c − 7 gives c = −8. Choice A reverses the composition order to f(g(x)) = 6x − 5.

---

### Q11 — Effect of Adding the Mean on Median and Standard Deviation
*Multiple Choice | Problem-Solving and Data Analysis | Hard*

**Question:** A dataset consists of 19 **distinct** integers and has a mean of 42, a median of 40, a range of 30, and a standard deviation of s > 0. If a 20th integer equal to 42 is added to the dataset, which statement must be true about the resulting 20-integer dataset compared with the original 19-integer dataset?

- **A.** The mean stays the same, the median stays the same, and the standard deviation decreases.
- **B.** The mean stays the same, the median increases, and the standard deviation decreases.
- **C.** The mean stays the same, the median increases, and the standard deviation stays the same.
- **D.** The mean increases, the median increases, and the standard deviation decreases.

**Correct Answer:** **B** (The mean stays the same, the median increases, and the standard deviation decreases.)

**Correct Approach:** Use `Sum = Mean × Count` to convert averages into exact sums. For spread, remember adding a constant shifts mean/median by `+c` without changing standard deviation, whereas multiplying by `k` scales both by `|k|`.

**Step-by-Step Solution:** Adding a value equal to the existing mean (42) keeps the mean unchanged at 42. Because this new value has zero squared deviation from 42 while the divisor increases (from 19 to 20 for population SD, or 18 to 19 for sample SD), the standard deviation strictly decreases. For the median: originally the 10th sorted value is x₁₀ = 40, and because all 19 integers are distinct, the 11th sorted value satisfies x₁₁ ≥ 41. Inserting 42 makes the new 10th and 11th values 40 and min(x₁₁, 42) ≥ 41, so the new median is at least (40 + 41)/2 = 40.5 > 40—meaning the median strictly increases.

---

### Q12 — Piecewise Tiered Linear Models
*Multiple Choice | Algebra | Hard*

**Question:** A water utility charges commercial customers a fixed monthly service fee of $60, plus $2.50 per thousand gallons for the first 20 thousand gallons used, plus $r per thousand gallons for all usage above 20 thousand gallons, where r is a constant. In May, a bakery used 36 thousand gallons and received a bill for $174. In June, the bakery's bill was $238. How many thousand gallons of water did the bakery use in June?

- **A.** 32
- **B.** 46
- **C.** 52
- **D.** 68

**Correct Answer:** **C** (52)

**Correct Approach:** Translate the constraints directly into linear equations/inequalities, isolate the target expression (often you can solve for a linear combination like `3x + 2y` directly without finding `x` and `y` separately), and verify units/endpoints.

**Step-by-Step Solution:** The first 20 thousand gallons cost 60 + 20(2.50) = 110 dollars. In May (36 − 20 = 16 thousand gallons above 20), 110 + 16r = 174 gives 16r = 64, so r = $4 per thousand gallons. In June, the bill $238 exceeds $110, so usage x satisfies 110 + 4(x − 20) = 238, giving 4(x − 20) = 128, x − 20 = 32, and x = 52 thousand gallons. Choice A omits adding the initial 20 thousand gallons; Choice D adds May's 36 instead of 20.

---

### Q13 — Polynomial Remainder Theorem Systems
*SPR | Advanced Math | Hard*

**Question:** The polynomial p(x) = x³ + ax² + bx + 10, where a and b are constants, leaves a remainder of 14 when divided by (x − 2) and leaves a remainder of 5 when divided by (x + 1). What is the value of p(4)?

**Correct Answer (SPR):** `50`

**Correct Approach:** Use either coefficient matching (expand and equate like powers of `x`) or strategic substitution (plug in values like `x = 0, 1, −1` or root values via the Remainder Theorem `P(c) = remainder`).

**Step-by-Step Solution:** By the Polynomial Remainder Theorem, p(2) = 14 and p(−1) = 5. Evaluating p(2) = 8 + 4a + 2b + 10 = 14 gives 4a + 2b = −4, or 2a + b = −2. Evaluating p(−1) = −1 + a − b + 10 = 5 gives a − b = −4. Adding these two equations yields 3a = −6, so a = −2 and b = 2. Therefore p(x) = x³ − 2x² + 2x + 10, and p(4) = 64 − 32 + 8 + 10 = 50.

---

### Q14 — Square Inscribed in a Semicircle
*Multiple Choice | Geometry and Trigonometry | Hard | Has Diagram*

**Diagram:** Semicircle with center O and radius 10 containing inscribed square PQRS, with the region inside the semicircle and outside the square shaded *(Note: Figure drawn to scale.)*

**Question:** In the figure shown, square PQRS is inscribed in a semicircle with center O and radius 10, such that side PQ lies along the diameter and vertices R and S lie on the semicircular arc. What is the area of the shaded region inside the semicircle and outside the square?

- **A.** 50π − 50
- **B.** 50π − 80
- **C.** 50π − 100
- **D.** 100π − 80

**Correct Answer:** **B** (50π − 80)

**Correct Approach:** Group `x` and `y` terms and complete the square into `(x − h)² + (y − k)² = r²` (divide by any leading coefficient first). Remember that the right-hand side equals `r²`, not `r`.

**Step-by-Step Solution:** Let s be the side length of square PQRS. By symmetry, O is the midpoint of PQ, so OQ = s/2 and QR = s. Applying the Pythagorean theorem to right triangle OQR (where hypotenuse OR equals the radius 10) gives (s/2)² + s² = 10², or (5/4)s² = 100, so the area of the square is s² = 80. The semicircle area is (1/2)π(10²) = 50π, leaving shaded area 50π − 80.

---

### Q15 — Reciprocal Algebraic Identities from Quadratic Equations
*SPR | Advanced Math | Hard*

**Question:** If t is a positive real number such that t² − 4t − 1 = 0, what is the value of t³ − 1/t³?

**Correct Answer (SPR):** `76`

**Correct Approach:** Use vertex form `f(x) = a(x − h)² + k` (where `(h, k)` is the extremum) or factored form `f(x) = a(x − r₁)(x − r₂)` (with vertex halfway at `h = (r₁ + r₂)/2`). Check the sign of `a` for min vs. max.

**Step-by-Step Solution:** Because t > 0, divide both sides of t² − 4t − 1 = 0 by t to obtain t − 4 − 1/t = 0, so t − 1/t = 4. Using the algebraic identity (t − 1/t)³ = t³ − 3t + 3/t − 1/t³ = (t³ − 1/t³) − 3(t − 1/t), we get t³ − 1/t³ = (t − 1/t)³ + 3(t − 1/t) = 4³ + 3(4) = 64 + 12 = 76.

---

### Q16 — Linear Functional Equations and Intercepts
*SPR | Algebra | Hard*

**Question:** The linear function f satisfies 2f(x) − f(6 − x) = 12x − 33 for all real numbers x. In the xy-plane, what is the x-coordinate of the x-intercept of the graph of y = f(x)?

**Correct Answer (SPR):** `9/4` *(also accepted: `2.25`)*

**Correct Approach:** Translate the constraints directly into linear equations/inequalities, isolate the target expression (often you can solve for a linear combination like `3x + 2y` directly without finding `x` and `y` separately), and verify units/endpoints.

**Step-by-Step Solution:** Write f(x) = mx + b. Then 2(mx + b) − [m(6 − x) + b] = 2mx + 2b − 6m + mx − b = 3mx + (b − 6m). Matching coefficients with 12x − 33 gives 3m = 12 (so m = 4) and b − 6(4) = −33 (so b = −9). Thus f(x) = 4x − 9. Setting f(x) = 0 yields 4x = 9, so the x-intercept has x-coordinate 9/4 (or 2.25).

---

### Q17 — Radian Sector Perimeter and Area Relationships
*Multiple Choice | Geometry and Trigonometry | Hard*

**Question:** In a circle with center O, central angle AOB measures 5π/6 radians. If the perimeter of sector AOB (consisting of radii OA and OB together with minor arc AB) is 12 + 5π, what is the area of sector AOB?

- **A.** 15π
- **B.** 5π
- **C.** 30π
- **D.** 60π

**Correct Answer:** **A** (15π)

**Correct Approach:** Sketch or annotate all given lengths, angles, and coordinates, identify hidden right triangles or similar triangles, and double-check whether the question asks for a side, perimeter, area, angle, or ratio.

**Step-by-Step Solution:** Let r be the circle's radius. Arc AB has length rθ = (5π/6)r, so the sector perimeter is 2r + (5π/6)r = r(2 + 5π/6). Equating this to 12 + 5π = 6(2 + 5π/6) gives r = 6. The area of sector AOB is (1/2)r²θ = (1/2)(36)(5π/6) = 15π. Choice C omits the 1/2 factor in (1/2)r²θ; Choice D uses r = 12 instead of r = 6.

---

### Q18 — Subgroup vs. Aggregate Rates (Simpson Paradox)
*Multiple Choice | Problem-Solving and Data Analysis | Hard | Unscored Pretest*

*Table: Surgical Outcomes Across 500 Patients by Risk Level*

| Patient Risk Tier | Procedure X (Success / Total) | Procedure Y (Success / Total) |
| --- | --- | --- |
| Low-Risk Patients | 48 / 50 | 180 / 200 |
| High-Risk Patients | 140 / 200 | 30 / 50 |
| All Patients Combined | 188 / 250 | 210 / 250 |

**Question:** The table summarizes the outcomes of 500 surgeries across two procedures (X and Y), grouped by patient risk tier. Which statement is supported by the data in the table?

- **A.** Procedure Y had a higher success rate than Procedure X in each individual risk tier, as well as overall.
- **B.** Procedure X had a higher overall success rate than Procedure Y because Procedure X achieved a higher rate among high-risk patients.
- **C.** Because equal numbers of patients received Procedure X and Procedure Y, patient risk tier could not influence the overall success rates.
- **D.** Procedure X had a higher success rate than Procedure Y in both individual risk tiers, even though Procedure Y had a higher overall success rate.

**Correct Answer:** **D** (Procedure X had a higher success rate than Procedure Y in both individual risk tiers, even though Procedure Y had a higher overall success rate.)

**Correct Approach:** Express percent changes multiplicatively (`+p%` → `×(1 + p/100)`, `−p%` → `×(1 − p/100)`) rather than adding percentages, and cancel units explicitly when converting area (`u²`) or volume (`u³`).

**Step-by-Step Solution:** Computing success rates by tier: for low-risk patients, Procedure X succeeded in 48/50 = 96% versus 180/200 = 90% for Procedure Y; for high-risk patients, Procedure X succeeded in 140/200 = 70% versus 30/50 = 60% for Procedure Y. Yet overall, Procedure X succeeded in 188/250 = 75.2% versus 210/250 = 84.0% for Procedure Y—an example of Simpson's paradox driven by Procedure X treating predominantly high-risk patients (200 of 250).

---

### Q19 — Double-Bounded Absolute Value Integer Inequalities
*Multiple Choice | Algebra | Hard*

**Question:** What is the **sum** of all integers x that satisfy 4 ≤ |3x − 5| < 14?

- **A.** 12
- **B.** 16
- **C.** 15
- **D.** 18

**Correct Answer:** **C** (15)

**Correct Approach:** Split `|u| < c` into `−c < u < c` and `|u| > c` into `u > c` or `u < −c`, or combine linear inequalities directly toward the target expression (`x + y`). Always verify boundary tightness (`<` vs. `≤`) and integer feasibility.

**Step-by-Step Solution:** Split into two cases. Case 1: 4 ≤ 3x − 5 < 14 gives 9 ≤ 3x < 19, or 3 ≤ x < 19/3, yielding integers {3, 4, 5, 6} with sum 18. Case 2: −14 < 3x − 5 ≤ −4 gives −9 < 3x ≤ 1, or −3 < x ≤ 1/3, yielding integers {−2, −1, 0} with sum −3 (note x = −3 is excluded by strict < 14). The total sum is 18 + (−3) = 15. Choice D omits the negative branch; Choice A mistakenly includes x = −3.

---

### Q20 — Recovering Exponential Initial Values from Non-Adjacent Observations
*Multiple Choice | Advanced Math | Hard*

**Question:** The charge capacity C(m), in milliamp-hours, of a prototype battery after m charge cycles is modeled by C(m) = C₀ · r^(m/100), where C₀ and r are positive constants. After 300 cycles, the capacity is 3,200 milliamp-hours; after 500 cycles, the capacity is 2,048 milliamp-hours. According to the model, what was the initial capacity C₀, in milliamp-hours?

- **A.** 4,000
- **B.** 4,928
- **C.** 5,000
- **D.** 6,250

**Correct Answer:** **D** (6,250)

**Correct Approach:** Identify the base model `y = a·b^(t/k) + c`: `c` is the horizontal asymptote, `a + c` is the `y`-intercept at `t = 0`, and `b` is the growth/decay factor every `k` units of time.

**Step-by-Step Solution:** Divide C(500) by C(300): (C₀ · r⁵) / (C₀ · r³) = r² = 2,048 / 3,200 = 16 / 25, so r = 4/5 = 0.80 (since r > 0). Next, C(300) = C₀ · (0.80)³ = 0.512 C₀ = 3,200, which yields C₀ = 3,200 / 0.512 = 6,250 milliamp-hours. Choice B uses linear extrapolation instead of exponential decay; Choice C divides by r² instead of r³.

---

### Q21 — Coupled Parameters in Systems with Infinitely Many Solutions
*SPR | Algebra | Hard*

**Question:** In the system of equations below, a and b are constants:
>
> (a + b)x + 18y = 36
> 6x + (2a − b)y = 24
If the system has **infinitely many** solutions, what is the value of a/b?

**Correct Answer (SPR):** `7/2` *(also accepted: `3.5`)*

**Correct Approach:** Align both equations in standard form (`Ax + By = C`) or slope-intercept form. Match the variable ratios (`A₁/A₂ = B₁/B₂`) for parallel/coincident lines, then enforce `C₁/C₂ ≠ A₁/A₂` (no solution) or `C₁/C₂ = A₁/A₂` (infinitely many solutions).

**Step-by-Step Solution:** For infinitely many solutions, the ratios of corresponding coefficients and constants must all equal 36 / 24 = 3 / 2. Setting (a + b) / 6 = 3/2 gives a + b = 9, and setting 18 / (2a − b) = 3/2 gives 2a − b = 12. Adding these two equations gives 3a = 21, so a = 7 and b = 9 − 7 = 2. Thus a / b = 7/2 (or 3.5).

---

### Q22 — Constructing Polynomials from Equal Output Values
*Multiple Choice | Advanced Math | Hard*

**Question:** The polynomial function p has degree 3 and satisfies p(1) = 8, p(4) = 8, p(−2) = 8, and p(0) = 24. What is the value of p(3)?

- **A.** −12
- **B.** −22
- **C.** −20
- **D.** −2

**Correct Answer:** **A** (−12)

**Correct Approach:** Look for algebraic structure (factoring, substitution `u = ...`, vertex/root symmetry, or function composition) before expanding; check domain restrictions on every final value.

**Step-by-Step Solution:** Because p(x) has degree 3 and takes the value 8 at x = 1, 4, and −2, the polynomial p(x) − 8 has roots 1, 4, and −2, so p(x) = a(x − 1)(x − 4)(x + 2) + 8 for some constant a. Using p(0) = 24 gives a(−1)(−4)(2) + 8 = 24, so 8a = 16 and a = 2. Evaluating at x = 3 gives p(3) = 2(3 − 1)(3 − 4)(3 + 2) + 8 = 2(2)(−1)(5) + 8 = −20 + 8 = −12. Choice C omits the +8 shift; Choice D uses a = 1.

---
