addTopics('sen317', [
  {
    id: 'N4',
    short: 'Jacobi & Gauss-Seidel',
    title: 'Iterative Linear Systems (Jacobi & Gauss-Seidel)',
    meta: 'Lecture Note Sec. 3.3 · Tutorial Q3–Q4 · pq exam (2) Q3(c)',
    difficulty: 2, exam: 'Core 2026/2027 exam topic',
    sections: [
      {
        kind: 'idea',
        html: `Instead of eliminating variables directly, <strong>Jacobi</strong> and <strong>Gauss-Seidel</strong> isolate each diagonal variable <code>x<sub>i</sub></code> in row <code>i</code> and iterate from an initial guess <code>X<sup>(0)</sup></code>. The only difference is timing: Jacobi uses <em>all old</em> values from step <code>k</code>, while Gauss-Seidel plugs in <em>newly computed</em> values immediately — usually converging roughly twice as fast.`
      },
      {
        h: 'Why it exists',
        html: `<p>Direct elimination on huge sparse linear systems (thousands of equations in engineering simulations) fills in memory and accumulates round-off error. Iterative solvers start with a guess like <code>(0, 0, 0)</code> and refine it repeatedly until consecutive iterates agree — using very little memory and naturally correcting any small arithmetic slip on later steps.</p>
<p><strong>Analogy:</strong> Updating a group project schedule. In <strong>Jacobi</strong>, everyone writes their new estimate using yesterday's sheet and only shares it at the end of the day. In <strong>Gauss-Seidel</strong>, as soon as Person 1 finishes their update, Person 2 immediately uses Person 1's fresh number.</p>`
      },
      {
        h: 'Formulas & Diagonal Dominance',
        html: `<div class="def"><span class="tag d">Definition — Lecture Note Sec. 3.3.1</span><strong>Jacobi's Iterative Formula</strong> for <code>Ax = b</code> (with <code>a<sub>ii</sub> ≠ 0</code>):
<div class="formula">x<sub>i</sub><sup>(k+1)</sup> = (1 / a<sub>ii</sub>) · [ b<sub>i</sub> − ∑<sub>j≠i</sub> a<sub>ij</sub> x<sub>j</sub><sup>(k)</sup> ] &nbsp;&nbsp; for i = 1, 2, …, n</div></div>
<div class="def"><span class="tag d">Definition — Lecture Note Sec. 3.3.2</span><strong>Gauss-Seidel Iterative Formula</strong> (uses updated <code>(k+1)</code> values for <code>j &lt; i</code> and old <code>(k)</code> values for <code>j &gt; i</code>):
<div class="formula">x<sub>i</sub><sup>(k+1)</sup> = (1 / a<sub>ii</sub>) · [ b<sub>i</sub> − ∑<sub>j=1</sub><sup>i−1</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k+1)</sup> − ∑<sub>j=i+1</sub><sup>n</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k)</sup> ]</div></div>
<div class="def"><span class="tag d">Sufficient Convergence Condition</span>A matrix <code>A</code> is <strong>strictly diagonally dominant</strong> if for every row <code>i</code>, <code>|a<sub>ii</sub>| &gt; ∑<sub>j≠i</sub> |a<sub>ij</sub>|</code>. Strict diagonal dominance guarantees that BOTH Jacobi and Gauss-Seidel converge for ANY initial guess <code>X<sup>(0)</sup></code>.</div>
<p><strong>Row rearrangement rule:</strong> If a system is not diagonally dominant, swap rows so the largest-magnitude coefficient in each row sits on the main diagonal — <em>unless</em> the exam explicitly says <em>"do not swap rows"</em> (as in Tutorial Q3/Q4).</p>`
      },
      {
        h: 'Worked example — 4×4 System: Jacobi vs Gauss-Seidel (Python-verified)',
        html: `<div class="ex"><span class="tag x">Worked Example — 10x₁ − x₂ + 2x₃ = 6, −x₁ + 11x₂ − x₃ + 3x₄ = 25, 2x₁ − x₂ + 10x₃ − x₄ = −11, 3x₂ − x₃ + 8x₄ = 15</span>
<p><strong>Check diagonal dominance:</strong> Row 1: <code>10 &gt; 1+2=3</code> ✓; Row 2: <code>11 &gt; 1+1+3=5</code> ✓; Row 3: <code>10 &gt; 2+1+1=4</code> ✓; Row 4: <code>8 &gt; 3+1=4</code> ✓. Strictly diagonally dominant → convergence guaranteed! Exact solution: <code>(1, 2, −1, 1)</code>.</p>
<p><strong>Rearranged equations:</strong></p>
<ul>
  <li><code>x₁ = (6 + x₂ − 2x₃) / 10</code></li>
  <li><code>x₂ = (25 + x₁ + x₃ − 3x₄) / 11</code></li>
  <li><code>x₃ = (−11 − 2x₁ + x₂ + x₄) / 10</code></li>
  <li><code>x₄ = (15 − 3x₂ + x₃) / 8</code></li>
</ul>
<p>Starting from <code>X<sup>(0)</sup> = (0, 0, 0, 0)</code> (all values to 5 s.f.):</p>
<table>
  <thead><tr><th>Iter k</th><th>Jacobi (x₁, x₂, x₃, x₄)</th><th>Gauss-Seidel (x₁, x₂, x₃, x₄)</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>(0.60000, 2.2727, −1.1000, 1.8750)</td><td>(0.60000, 2.3273, −0.98727, 0.87886)</td></tr>
    <tr><td>2</td><td>(1.0473, 1.7159, −0.80523, 0.88523)</td><td>(1.0302, 2.0369, −1.0145, 0.98434)</td></tr>
    <tr><td>3</td><td>(0.93264, 2.0533, −1.0493, 1.1309)</td><td>(1.0066, 2.0036, −1.0025, 0.99835)</td></tr>
    <tr><td>4</td><td>(1.0152, 1.9537, −0.96811, 0.97384)</td><td>(1.0009, 2.0003, −1.0003, 0.99985)</td></tr>
  </tbody>
</table>
<p>Look at Iteration 4: Gauss-Seidel is already within <code>0.0009</code> of the exact solution <code>(1, 2, −1, 1)</code>, whereas Jacobi still oscillates around <code>0.05</code> away.</p></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Mixing Jacobi and Gauss-Seidel mid-iteration:</strong> In Jacobi, NEVER substitute <code>x₁<sup>(1)</sup></code> when computing <code>x₂<sup>(1)</sup></code>; in Gauss-Seidel, ALWAYS substitute <code>x₁<sup>(1)</sup></code> immediately when computing <code>x₂<sup>(1)</sup></code>.</li>
  <li><strong>Sign errors when isolating <code>x<sub>i</sub></code>:</strong> Moving <code>−x₂</code> to the RHS makes it <code>+x₂</code>. Double-check every sign before iterating.</li>
  <li><strong>Forgetting to divide by <code>a<sub>ii</sub></code>:</strong> Every isolated variable must be divided by its own diagonal coefficient.</li>
  <li><strong>Note on direct methods:</strong> Gaussian elimination / matrix inversion in the Lecture Note were <strong>NOT taught</strong> in 2026/2027 — focus your exam time on Jacobi and Gauss-Seidel.</li>
</ul>`
      },
      {
        h: 'In the exam',
        kind: 'exam',
        html: `<p><strong>Exam Q4(a)</strong> asks you to write the general component-wise iterative formulas/structures for Jacobi and Gauss-Seidel, and <strong>Exam Q4(b)</strong> asks you to solve a 3×3 or 4×4 linear system using Jacobi's (or Gauss-Seidel's) method for 2–3 iterations (sometimes also computing component-wise relative errors). Memorize the two summation formulas cleanly!</p>`
      }
    ],
    qa: [
      {
        type: 'Definition',
        q: 'Write the general component-wise formulas for Jacobi and Gauss-Seidel for Ax = b.',
        a: '<strong>Jacobi:</strong> <code>x<sub>i</sub><sup>(k+1)</sup> = (1/a<sub>ii</sub>)[b<sub>i</sub> − ∑<sub>j≠i</sub> a<sub>ij</sub> x<sub>j</sub><sup>(k)</sup>]</code>.<br><strong>Gauss-Seidel:</strong> <code>x<sub>i</sub><sup>(k+1)</sup> = (1/a<sub>ii</sub>)[b<sub>i</sub> − ∑<sub>j=1</sub><sup>i−1</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k+1)</sup> − ∑<sub>j=i+1</sub><sup>n</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k)</sup>]</code>.'
      },
      {
        type: 'Understanding',
        q: 'What is the single operational difference between Jacobi and Gauss-Seidel?',
        a: 'Jacobi computes every component of <code>X<sup>(k+1)</sup></code> using strictly the previous iterate <code>X<sup>(k)</sup></code>, whereas Gauss-Seidel immediately uses each newly computed component <code>x<sub>1</sub><sup>(k+1)</sup>, …, x<sub>i−1</sub><sup>(k+1)</sup></code> inside the same iteration.'
      },
      {
        type: 'Understanding',
        q: 'State the sufficient condition that guarantees both Jacobi and Gauss-Seidel will converge for any starting vector.',
        a: '<strong>Strict diagonal dominance:</strong> in every row <code>i</code>, <code>|a<sub>ii</sub>| &gt; ∑<sub>j≠i</sub> |a<sub>ij</sub>|</code>. (It is sufficient, not strictly necessary — some non-dominant systems still converge, though rearranging rows to achieve dominance is best practice.)'
      },
      {
        type: 'Application',
        q: 'Apply 2 iterations of Gauss-Seidel to 4x₁ − x₂ + x₃ = 7, 4x₁ − 8x₂ + x₃ = −21, −2x₁ + x₂ + 5x₃ = 15 starting at X⁽⁰⁾ = (1, 2, 2).',
        a: 'Isolate: <code>x₁ = (7 + x₂ − x₃)/4</code>, <code>x₂ = (21 + 4x₁ + x₃)/8</code>, <code>x₃ = (15 + 2x₁ − x₂)/5</code>.<br><strong>Iter 1:</strong> <code>x₁ = (7+2−2)/4 = 1.7500</code>; <code>x₂ = (21+4(1.75)+2)/8 = 3.7500</code>; <code>x₃ = (15+2(1.75)−3.75)/5 = 2.9500</code>.<br><strong>Iter 2:</strong> <code>x₁ = (7+3.75−2.95)/4 = <strong>1.9500</strong></code>; <code>x₂ = (21+4(1.95)+2.95)/8 = <strong>3.9688</strong></code>; <code>x₃ = (15+2(1.95)−3.9688)/5 = <strong>2.9863</strong></code>.'
      },
      {
        type: 'Application',
        q: 'Given the exact solution (2, 4, 3) for the system above, compute the relative error of x₁⁽²⁾ = 1.9500.',
        a: '<code>E<sub>r</sub>(x₁) = |2 − 1.9500| / |2| = 0.05 / 2 = <strong>0.025000</strong></code> (2.5%).'
      },
      {
        type: 'Exam style',
        q: 'If a linear system has a zero on the main diagonal (aᵢᵢ = 0), can you run Jacobi directly?',
        a: 'No — the formula divides by <code>a<sub>ii</sub></code>. You must first swap rows so that every diagonal entry is non-zero (and ideally strictly diagonally dominant).'
      }
    ]
  },
  {
    id: 'N5',
    short: 'Curve Fitting',
    title: 'Least Squares Curve Fitting (Linear, Degree-2 & Exponential y = abˣ)',
    meta: 'Lecture Note Sec. 4.3 & 4.5 · Tutorial Q5 · pq EXAM Q1(a) · pq exam (2) Q1(c)',
    difficulty: 3, exam: 'Core 2026/2027 exam topic',
    sections: [
      {
        kind: 'idea',
        html: `Real experimental data is noisy, so forcing a curve through every point makes it wiggle wildly. <strong>Least squares</strong> finds the smooth curve (line, parabola, or exponential <code>y = ab<sup>x</sup></code>) that minimizes the sum of squared vertical errors <code>E = ∑ (y<sub>i</sub> − P(x<sub>i</sub>))²</code> by solving the <strong>normal equations</strong>.`
      },
      {
        h: 'Why it exists',
        html: `<p>When you measure 5 or 6 data points in a lab, they rarely lie on an exact line or exponential curve due to measurement noise. Curve fitting finds the single best-fit trend equation so you can predict intermediate or future values (like estimating <code>y</code> at <code>x = 8</code>).</p>
<p><strong>Analogy:</strong> Stretching elastic bands vertically from each data point to a rigid wooden rod. The least-squares line is the exact resting position where the total tension energy (sum of squared distances) is minimized.</p>`
      },
      {
        h: 'The three least-squares models',
        html: `<p><strong>1. Straight Line <code>P₁(x) = a₀ + a₁x</code>:</strong> Normal equations (summed over <code>i = 1…n</code>):</p>
<div class="formula">n·a₀ + (∑x)·a₁ = ∑y &nbsp;&nbsp;|&nbsp;&nbsp; (∑x)·a₀ + (∑x²)·a₁ = ∑xy</div>
<p><strong>2. Degree-2 Polynomial <code>P₂(x) = a₀ + a₁x + a₂x²</code>:</strong> 3×3 normal equations:</p>
<div class="formula">n·a₀ + (∑x)·a₁ + (∑x²)·a₂ = ∑y<br>(∑x)·a₀ + (∑x²)·a₁ + (∑x³)·a₂ = ∑xy<br>(∑x²)·a₀ + (∑x³)·a₁ + (∑x⁴)·a₂ = ∑x²y</div>
<p><strong>3. Exponential Curve <code>y = a·b<sup>x</sup></code> (COMPULSORY Q1(a) PRIORITY!):</strong></p>
<ol>
  <li>Linearize by taking <code>log<sub>10</sub></code> (or <code>ln</code> — both give the exact same <code>a</code> and <code>b</code>!): <code>log<sub>10</sub> y = log<sub>10</sub> a + x · log<sub>10</sub> b</code>.</li>
  <li>Let <code>Y = log<sub>10</sub> y</code>, <code>A = log<sub>10</sub> a</code>, <code>B = log<sub>10</sub> b</code>. Now you have a straight line <code>Y = A + B·x</code>!</li>
  <li>Solve the 2×2 normal equations for <code>A</code> and <code>B</code>: <code>n·A + (∑x)·B = ∑Y</code> and <code>(∑x)·A + (∑x²)·B = ∑xY</code>.</li>
  <li>Back-transform: <strong><code>a = 10<sup>A</sup></code></strong> and <strong><code>b = 10<sup>B</sup></code></strong> (or <code>e<sup>A</sup>, e<sup>B</sup></code> if using <code>ln</code>).</li>
</ol>`
      },
      {
        h: 'Worked examples (Python-verified)',
        html: `<div class="ex"><span class="tag x">Worked Example 1 — Exponential Fit y = abˣ (Tutorial Q5 &amp; Lecture Note Sec. 4.5)</span>
<p><strong>Data:</strong> <code>(x, y) = (2, 2.5), (5, 2.0), (10, 4.0), (14, 1.4), (20, 0.97)</code>. Find <code>a, b</code> and estimate <code>y(8)</code>.</p>
<p><strong>Solution (using <code>Y = log<sub>10</sub> y</code>, <code>n = 5</code>):</strong></p>
<ul>
  <li><code>Y = [0.39794, 0.30103, 0.60206, 0.14613, −0.013228]</code></li>
  <li><code>∑x = 51</code>, <code>∑x² = 725</code>, <code>∑Y = 1.4339</code>, <code>∑xY = 10.104</code>.</li>
  <li>Normal equations: <code>5A + 51B = 1.43393</code> and <code>51A + 725B = 10.1043</code>.</li>
  <li>Solving gives <code>A = 0.51207</code>, <code>B = −0.022085</code>.</li>
  <li>Back-transform: <strong><code>a = 10<sup>0.51207</sup> = 3.2514</code></strong>, <strong><code>b = 10<sup>−0.022085</sup> = 0.95042</code></strong>.</li>
  <li>Equation: <code>y = 3.2514 · (0.95042)<sup>x</sup></code>. At <code>x = 8</code>: <code>y(8) = 3.2514 · (0.95042)<sup>8</sup> = <strong>2.1646</strong></code>.</li>
</ul></div>
<div class="warn"><span class="tag w">Slide issue — Lecture Note Sec. 4.5 &amp; Sec. 4.3 Typos</span>In Lecture Note Sec. 4.5 (the exponential example above), <code>log<sub>10</sub>(2.0)</code> was misprinted as <code>0.310</code> instead of <code>0.30103</code>, shifting the note's answer to <code>a = 3.2814, b = 0.9499</code>. Similarly, in Lecture Note Sec. 4.3 (Degree-2 Least Squares for <code>x = [0, 0.15, 0.31, 0.5, 0.6, 0.75]</code>, <code>y = [1.0, 1.004, 1.031, 1.117, 1.223, 1.422]</code>), the product <code>0.15 × 1.004</code> was misprinted as <code>1.1506</code> instead of <code>0.1506</code>, which makes the note's coefficients <code>(−2.9047, 33.025, −40.324)</code> whereas the true Python-verified values are <strong><code>a₀ = 1.0113, a₁ = −0.32570, a₂ = 1.1473</code></strong> with <code>E = 0.00094525</code>. Always compute your own sums cleanly in the exam!</div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Forgetting to back-transform <code>A</code> and <code>B</code>:</strong> <code>A</code> and <code>B</code> are <code>log<sub>10</sub> a</code> and <code>log<sub>10</sub> b</code> — you MUST compute <code>a = 10<sup>A</sup></code> and <code>b = 10<sup>B</sup></code> (or <code>e<sup>A</sup>, e<sup>B</sup></code> if you used <code>ln</code>).</li>
  <li><strong>Mixing <code>ln</code> and <code>10<sup>x</sup></code>:</strong> If you linearize with <code>log<sub>10</sub></code>, invert with <code>10<sup>x</sup></code>; if you linearize with <code>ln</code>, invert with <code>e<sup>x</sup></code>.</li>
  <li><strong>Confusing Curve Fitting (N5) with Interpolation (N6):</strong> Least squares does NOT have to pass through any data point; interpolation MUST pass through every data point exactly.</li>
</ul>`
      },
      {
        h: 'In the exam',
        kind: 'exam',
        html: `<p><strong>COMPULSORY Exam Q1(a)</strong> tests exponential curve fitting <code>y = ab<sup>x</sup></code>: (i) linearize, build the table of <code>x, x², Y, xY</code>, solve the normal equations, and recover <code>a, b</code>; (ii) estimate <code>y</code> at a given <code>x</code>. Past papers also tested degree-1 straight lines (<code>pq exam (2) Q1c</code>) and degree-2 quadratics (<code>pq EXAM Q1a</code>).</p>`
      }
    ],
    qa: [
      {
        type: 'Understanding',
        q: 'What is the fundamental difference between least-squares curve fitting and polynomial interpolation?',
        a: 'Least-squares curve fitting produces a low-degree trend curve that minimizes the sum of squared residuals <code>∑(y<sub>i</sub> − P(x<sub>i</sub>))²</code> and does not need to pass through the data points (ideal for noisy data). Interpolation constructs a polynomial that passes <em>exactly</em> through every given data point.'
      },
      {
        type: 'Application',
        q: 'Linearize y = a·bˣ using base-10 logarithms and write the two normal equations.',
        a: 'Take <code>log<sub>10</sub></code>: <code>log<sub>10</sub> y = log<sub>10</sub> a + x·log<sub>10</sub> b</code>. Let <code>Y = log<sub>10</sub> y, A = log<sub>10</sub> a, B = log<sub>10</sub> b</code>. Normal equations: <code>nA + (∑x)B = ∑Y</code> and <code>(∑x)A + (∑x²)B = ∑xY</code>. Recover <code>a = 10<sup>A</sup></code> and <code>b = 10<sup>B</sup></code>.'
      },
      {
        type: 'Application',
        q: 'Find the least-squares straight line P₁(x) = a₀ + a₁x for (2, 3), (3, 3.7), (4, 5.2), (5, 5.3) and compute P₁(2.9) (pq exam (2) Q1c).',
        a: '<code>n = 4</code>, <code>∑x = 14</code>, <code>∑x² = 54</code>, <code>∑y = 17.2</code>, <code>∑xy = 64.4</code>. Normal equations: <code>4a₀ + 14a₁ = 17.2</code> and <code>14a₀ + 54a₁ = 64.4</code>. Solving gives <code>a₁ = (4(64.4) − 14(17.2)) / (4(54) − 196) = 16.8 / 20 = <strong>0.84000</strong></code> and <code>a₀ = (17.2 − 14(0.84)) / 4 = <strong>1.3600</strong></code>. So <code>P₁(2.9) = 1.36 + 0.84(2.9) = <strong>3.7960</strong></code>.'
      },
      {
        type: 'Understanding',
        q: 'Does using natural log (ln) instead of common log (log₁₀) change the final values of a and b in y = abˣ?',
        a: 'No! As long as you back-transform consistently (<code>e<sup>A</sup>, e<sup>B</sup></code> for <code>ln</code>; <code>10<sup>A</sup>, 10<sup>B</sup></code> for <code>log<sub>10</sub></code>), you obtain the exact same <code>a</code> and <code>b</code>.'
      },
      {
        type: 'Definition',
        q: 'Write the expression for the total squared error E of a least-squares polynomial P(x) fitted to n data points.',
        a: '<code>E = ∑<sub>i=1</sub><sup>n</sup> [y<sub>i</sub> − P(x<sub>i</sub>)]²</code>. The normal equations are derived by setting <code>∂E/∂a<sub>k</sub> = 0</code> for each coefficient <code>a<sub>k</sub></code>.'
      },
      {
        type: 'Exam style',
        q: 'How would you linearize a power-law curve y = a·xᵇ (Lecture Note Sec. 4.5 Ex. 4)?',
        a: 'Take logs of both sides: <code>log y = log a + b·log x</code>. Set <code>Y = log y</code>, <code>X = log x</code>, <code>A = log a</code>, fit the linear model <code>Y = A + bX</code>, and recover <code>a = 10<sup>A</sup></code> (while <code>b</code> needs no back-transformation).'
      }
    ]
  },
  {
    id: 'N6',
    short: 'Interpolation',
    title: 'Polynomial Interpolation (Newton Divided Difference & Lagrange)',
    meta: 'Lecture Note Sec. 4.6 · pq EXAM Q1(b) & Q3(b) · pq CA2',
    difficulty: 2, exam: 'Core 2026/2027 exam topic',
    sections: [
      {
        kind: 'idea',
        html: `Given <code>n + 1</code> exact data points <code>(x<sub>0</sub>, y<sub>0</sub>), …, (x<sub>n</sub>, y<sub>n</sub>)</code>, there is a <strong>unique</strong> polynomial <code>P<sub>n</sub>(x)</code> of degree <code>≤ n</code> passing through all of them. <strong>Newton's Divided Difference</strong> and <strong>Lagrange</strong> are simply two algebraic ways to write that exact same unique polynomial.`
      },
      {
        h: 'Why it exists',
        html: `<p>When you have a table of exact values (like <code>cos x</code> at <code>0, 0.6, 0.9</code>) and need the value at an unlisted point like <code>0.45</code>, interpolation builds a polynomial that hits every table point dead-on and evaluates it at <code>0.45</code>.</p>
<p><strong>Analogy:</strong> Lagrange builds <code>n+1</code> custom spotlight switches <code>L<sub>k</sub>(x)</code> where switch <code>k</code> equals <code>1</code> at point <code>x<sub>k</sub></code> and <code>0</code> at every other point, then multiplies each switch by <code>y<sub>k</sub></code>. Newton builds the polynomial one floor at a time — if a new data point arrives, Newton just adds one new column to the table without redoing earlier work.</p>`
      },
      {
        h: 'Both formulas side by side',
        html: `<div class="def"><span class="tag d">Newton's Divided Difference — Lecture Note Sec. 4.6.2</span>For degree 2 on <code>(x₀, y₀), (x₁, y₁), (x₂, y₂)</code>:
<div class="formula">P₂(x) = f[x₀] + f[x₀, x₁](x − x₀) + f[x₀, x₁, x₂](x − x₀)(x − x₁)</div>
where <code>f[x<sub>i</sub>] = y<sub>i</sub></code>, &nbsp; <code>f[x<sub>i</sub>, x<sub>i+1</sub>] = (f[x<sub>i+1</sub>] − f[x<sub>i</sub>]) / (x<sub>i+1</sub> − x<sub>i</sub>)</code>, &nbsp; and <code>f[x₀, x₁, x₂] = (f[x₁, x₂] − f[x₀, x₁]) / (x₂ − x₀)</code>.</div>
<div class="def"><span class="tag d">Lagrange Interpolating Polynomial — Lecture Note Sec. 4.6.1</span>For degree <code>n</code>:
<div class="formula">P<sub>n</sub>(x) = ∑<sub>k=0</sub><sup>n</sup> y<sub>k</sub> L<sub>k</sub>(x), &nbsp;&nbsp; where L<sub>k</sub>(x) = ∏<sub>j≠k</sub> (x − x<sub>j</sub>) / (x<sub>k</sub> − x<sub>j</sub>)</div>
For degree 2 (<code>n = 2</code>), there are three basis polynomials <code>L₀(x), L₁(x), L₂(x)</code>, each a quadratic with <code>L<sub>k</sub>(x<sub>k</sub>) = 1</code> and <code>L<sub>k</sub>(x<sub>j</sub>) = 0</code> for <code>j ≠ k</code>.</div>`
      },
      {
        h: 'Worked examples (Python-verified)',
        html: `<div class="ex"><span class="tag x">Worked Example 1 — Newton Divided Difference P₂(x) for cos x (pq EXAM Q3b)</span>
<p><strong>Problem:</strong> Construct Newton's degree-2 polynomial <code>P₂(x)</code> for <code>f(x) = cos x</code> using nodes <code>x₀ = 0, x₁ = 0.6, x₂ = 0.9</code> (radians) and compute <code>P₂(0.45)</code>.</p>
<table>
  <thead><tr><th>xᵢ</th><th>f[xᵢ] = cos xᵢ</th><th>1st DD f[xᵢ, xᵢ₊₁]</th><th>2nd DD f[x₀, x₁, x₂]</th></tr></thead>
  <tbody>
    <tr><td>0.0</td><td>1.0000</td><td></td><td></td></tr>
    <tr><td>0.6</td><td>0.82534</td><td>(0.82534 − 1) / (0.6 − 0) = <strong>−0.29111</strong></td><td></td></tr>
    <tr><td>0.9</td><td>0.62161</td><td>(0.62161 − 0.82534) / (0.9 − 0.6) = <strong>−0.67909</strong></td><td>(−0.67909 − (−0.29111)) / (0.9 − 0) = <strong>−0.43109</strong></td></tr>
  </tbody>
</table>
<p>Read the <strong>top diagonal</strong>: <code>P₂(x) = 1.0000 − 0.29111(x − 0) − 0.43109(x − 0)(x − 0.6)</code>.</p>
<p>At <code>x = 0.45</code>: <code>P₂(0.45) = 1 − 0.29111(0.45) − 0.43109(0.45)(−0.15) = 1 − 0.13100 + 0.029099 = <strong>0.89810</strong></code> (exact <code>cos(0.45) = 0.90045</code>, error <code>0.0023470</code>).</p></div>
<div class="ex"><span class="tag x">Worked Example 2 — Lagrange Degree 2 for f(x) = 1/x at x = 3.0</span>
<p><strong>Nodes:</strong> <code>(2, 0.5), (2.75, 4/11 = 0.36364), (4, 0.25)</code>.</p>
<ul>
  <li><code>L₀(3) = [(3 − 2.75)(3 − 4)] / [(2 − 2.75)(2 − 4)] = (0.25)(−1) / (−0.75)(−2) = −0.25 / 1.5 = −0.16667</code>.</li>
  <li><code>L₁(3) = [(3 − 2)(3 − 4)] / [(2.75 − 2)(2.75 − 4)] = (1)(−1) / (0.75)(−1.25) = −1 / −0.9375 = 1.0667</code>.</li>
  <li><code>L₂(3) = [(3 − 2)(3 − 2.75)] / [(4 − 2)(4 − 2.75)] = (1)(0.25) / (2)(1.25) = 0.25 / 2.5 = 0.10000</code>.</li>
  <li>Check: <code>L₀ + L₁ + L₂ = −0.16667 + 1.0667 + 0.10000 = 1.0000</code> ✓!</li>
  <li><code>P₂(3) = (0.5)(−0.16667) + (4/11)(1.0667) + (0.25)(0.10000) = <strong>0.32955</strong></code> (exact <code>1/3 = 0.33333</code>).</li>
</ul></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Wrong denominator in 2nd+ divided differences:</strong> For <code>f[x₀, x₁, x₂]</code>, divide by <code>x₂ − x₀</code> (the <em>outer</em> endpoints), NOT <code>x₂ − x₁</code>!</li>
  <li><strong>Skipping the <code>∑ L<sub>k</sub>(x) = 1</code> sanity check:</strong> For any <code>x</code>, Lagrange basis weights MUST always sum to 1. Checking this takes 3 seconds and catches arithmetic slips immediately.</li>
  <li><strong>Degree vs number of points:</strong> A degree-2 polynomial needs <strong>3 points</strong> (<code>x₀, x₁, x₂</code>), not 2.</li>
</ul>
<p><strong>Connections:</strong> Differentiating the Lagrange interpolating polynomial gives the 3-point differentiation formulas in <strong>N7</strong>, and integrating it over 1 or 2 subintervals gives the Trapezoidal and Simpson's 1/3 rules in <strong>N7</strong>.</p>`
      },
      {
        h: 'In the exam',
        kind: 'exam',
        html: `<p><strong>COMPULSORY Exam Q1(b)</strong> tests Newton's divided difference polynomial <code>P₂(x)</code> (construct + evaluate at a given <code>x</code>), and <strong>Exam Q4(c)</strong> tests Lagrange interpolation of degree <code>≤ 2</code>. Draw the divided difference table neatly so the top diagonal coefficients are unmistakable.</p>`
      }
    ],
    qa: [
      {
        type: 'Understanding',
        q: 'If you interpolate the same 3 points with Newton\'s Divided Difference and with Lagrange, will you get different polynomials?',
        a: 'No — the interpolating polynomial of degree <code>≤ n</code> through <code>n+1</code> distinct points is <strong>unique</strong>. Both methods yield the exact same polynomial, just written in different algebraic forms.'
      },
      {
        type: 'Understanding',
        q: 'Why is Newton\'s Divided Difference preferred over Lagrange when an extra data point is added later?',
        a: 'In Newton\'s form, adding a new point <code>(x<sub>n+1</sub>, y<sub>n+1</sub>)</code> only adds one extra diagonal term <code>f[x₀,…,x<sub>n+1</sub>]∏(x − x<sub>i</sub>)</code> without recomputing earlier terms. In Lagrange, every basis polynomial <code>L<sub>k</sub>(x)</code> must be rebuilt from scratch.'
      },
      {
        type: 'Application',
        q: 'Given (0.800, 0.71736), (0.850, 0.75128), (0.900, 0.78333) for sin x, compute f[x₀, x₁], f[x₁, x₂], and f[x₀, x₁, x₂] to 5 s.f.',
        a: '<code>f[0.800, 0.850] = (0.75128 − 0.71736) / 0.050 = <strong>0.67840</strong></code>.<br><code>f[0.850, 0.900] = (0.78333 − 0.75128) / 0.050 = <strong>0.64100</strong></code>.<br><code>f[0.800, 0.850, 0.900] = (0.64100 − 0.67840) / (0.900 − 0.800) = −0.03740 / 0.100 = <strong>−0.37400</strong></code>.'
      },
      {
        type: 'Definition',
        q: 'State the defining Kronecker-delta property of Lagrange basis polynomials Lₖ(x).',
        a: '<code>L<sub>k</sub>(x<sub>k</sub>) = 1</code> and <code>L<sub>k</sub>(x<sub>j</sub>) = 0</code> for all <code>j ≠ k</code>. Also, <code>∑<sub>k=0</sub><sup>n</sup> L<sub>k</sub>(x) = 1</code> identically for all <code>x</code>.'
      },
      {
        type: 'Application',
        q: 'Using the divided differences from the sin x question above, write Newton\'s P₂(x).',
        a: '<code>P₂(x) = 0.71736 + 0.67840(x − 0.800) − 0.37400(x − 0.800)(x − 0.850)</code>.'
      },
      {
        type: 'Exam style',
        q: 'How many distinct data points are required to uniquely determine a degree-2 interpolating polynomial?',
        a: '<strong>3 distinct points</strong> <code>(x₀, y₀), (x₁, y₁), (x₂, y₂)</code> (in general, <code>n + 1</code> points for degree <code>n</code>).'
      }
    ]
  }
]);
