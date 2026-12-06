addPast('sen317', [
  {
    paper: 'Past Exam — February 2026 (pq EXAM.pdf)',
    note: '2 Hours · Q1 Compulsory (25 mks) + Any 2 of Q2–Q5 · Verified to 5 s.f. (symmetric rounding)',
    items: [
      {
        label: 'Q1',
        q: '(a) Fit the least-squares polynomial P₂(x) = a₀ + a₁x + a₂x² to (x, y) = (0, 1.0), (0.15, 1.004), (0.31, 1.031), (0.5, 1.117), (0.6, 1.223), (0.75, 1.422) and compute E. (b) Construct Newton\'s divided difference polynomial for (1.0, 0.7651977), (1.3, 0.6200860), (1.6, 0.4554022), (1.9, 0.2818186), (2.2, 0.1103623) and evaluate P₄(1.5).',
        a: `<p><strong>(a) Degree-2 Least Squares (n = 6):</strong></p>
<ul>
  <li>Exact sums: <code>∑x = 2.3100</code>, <code>∑x² = 1.2911</code>, <code>∑x³ = 0.79604</code>, <code>∑x⁴ = 0.51825</code>, <code>∑y = 6.7970</code>, <code>∑xy = 2.8290</code>, <code>∑x²y = 1.6411</code>.</li>
  <li>Normal equations: <code>6a₀ + 2.31a₁ + 1.2911a₂ = 6.7970</code>; <code>2.31a₀ + 1.2911a₁ + 0.79604a₂ = 2.8290</code>; <code>1.2911a₀ + 0.79604a₁ + 0.51825a₂ = 1.6411</code>.</li>
  <li>Python-verified solution: <strong><code>a₀ = 1.0113, a₁ = −0.32570, a₂ = 1.1473</code></strong>, so <code>P₂(x) = 1.0113 − 0.32570x + 1.1473x²</code> and <strong><code>E = 0.00094525</code></strong>.</li>
</ul>
<div class="warn"><span class="tag w">Slide issue</span>Lecture Note Sec. 4.3 misprinted <code>0.15 × 1.004</code> as <code>1.1506</code> (+1.0 error in <code>∑xy</code>), producing <code>(−2.9047, 33.025, −40.324)</code>. Always compute sums accurately in the exam!</div>
<p><strong>(b) Newton Divided Difference Table (top diagonal):</strong></p>
<ul>
  <li><code>f[x₀] = 0.76520</code>; <code>f[x₀, x₁] = −0.48371</code>; <code>f[x₀, x₁, x₂] = −0.10873</code>; <code>f[x₀,…,x₃] = 0.065878</code>; <code>f[x₀,…,x₄] = 0.0018251</code>.</li>
  <li><code>P₄(1.5) = 0.76520 − 0.48371(0.5) − 0.10873(0.5)(0.2) + 0.065878(0.5)(0.2)(−0.1) + 0.0018251(0.5)(0.2)(−0.1)(−0.4) = <strong>0.51182</strong></code>.</li>
</ul>`
      },
      {
        label: 'Q2',
        q: '(a)–(b) Using the table for f(x) = sin x at x = 0.800 (0.71736), 0.850 (0.75128), 0.900 (0.78333), 0.950 (0.81342), 1.000 (0.84147) with h = 0.050, estimate f\'(0.900) using (i) 3-point midpoint and (ii) 3-point forward endpoint formulas. Compute absolute errors (exact cos 0.900 = 0.62161) and state which is better. (c) Approximate ∫₀² x² dx using Trapezoidal rule (n = 1) and find relative error.',
        a: `<p><strong>(a) 3-Point Midpoint:</strong> <code>f'(0.900) ≈ (0.81342 − 0.75128) / (2 × 0.050) = <strong>0.62140</strong></code>. Absolute error: <code>|0.62161 − 0.62140| = <strong>0.00020997</strong></code> (or <code>0.00021000</code> using rounded 0.62161).</p>
<p><strong>(b) 3-Point Forward Endpoint:</strong> <code>f'(0.900) ≈ (−3(0.78333) + 4(0.81342) − 0.84147) / 0.100 = <strong>0.62220</strong></code>. Absolute error: <code>|0.62161 − 0.62220| = <strong>0.00059003</strong></code>.</p>
<p><strong>Comparison:</strong> The <strong>midpoint formula</strong> is better (error is less than half of endpoint error, matching <code>h²/6</code> vs <code>h²/3</code>).</p>
<p><strong>(c) Basic Trapezoidal on ∫₀² x² dx (n = 1, h = 2):</strong> <code>I<sub>T</sub> = (2/2)[0² + 2²] = <strong>4.0000</strong></code>. Exact value: <code>[x³/3]₀² = 8/3 = 2.6667</code>. Relative error: <code>|2.6667 − 4| / 2.6667 = <strong>0.50000</strong></code> (50%).</p>`
      },
      {
        label: 'Q3',
        q: '(a) Use Regula-Falsi to approximate the root of f(x) = x³ + 4x² − 10 = 0 in [1, 2] (3 iterations). (b) Construct Newton\'s degree-2 polynomial P₂(x) for f(x) = cos x at x₀ = 0, x₁ = 0.6, x₂ = 0.9 and compute P₂(0.45).',
        a: `<p><strong>(a) Regula-Falsi on [1, 2]:</strong> <code>f(1) = −5, f(2) = 14</code> (opposite signs ✓).</p>
<ul>
  <li><strong>Iter 1:</strong> <code>c₁ = (1(14) − 2(−5)) / (14 − (−5)) = <strong>1.2632</strong></code>, <code>f(c₁) = −1.6023 &lt; 0</code> → bracket <code>[1.2632, 2]</code>.</li>
  <li><strong>Iter 2:</strong> <code>c₂ = (1.2632(14) − 2(−1.6023)) / (14 + 1.6023) = <strong>1.3388</strong></code>, <code>f(c₂) = −0.43036 &lt; 0</code> → bracket <code>[1.3388, 2]</code>.</li>
  <li><strong>Iter 3:</strong> <code>c₃ = (1.3388(14) − 2(−0.43036)) / (14 + 0.43036) = <strong>1.3585</strong></code>, <code>f(c₃) = −0.11001</code>.</li>
</ul>
<p><strong>(b) Newton P₂(x) for cos x (radians):</strong> <code>cos(0) = 1.0000</code>, <code>cos(0.6) = 0.82534</code>, <code>cos(0.9) = 0.62161</code>.</p>
<ul>
  <li><code>f[0, 0.6] = (0.82534 − 1)/0.6 = −0.29111</code>; <code>f[0.6, 0.9] = (0.62161 − 0.82534)/0.3 = −0.67909</code>; <code>f[0, 0.6, 0.9] = (−0.67909 + 0.29111)/0.9 = −0.43109</code>.</li>
  <li><code>P₂(x) = 1.0000 − 0.29111x − 0.43109x(x − 0.6)</code>.</li>
  <li><code>P₂(0.45) = 1 − 0.29111(0.45) − 0.43109(0.45)(−0.15) = <strong>0.89810</strong></code> (exact <code>0.90045</code>).</li>
</ul>`
      },
      {
        label: 'Q4',
        q: '(a) Reduce y\'\' − 2y\' + y = t·eᵗ − t, y(0) = 0, y\'(0) = 0 to a system of first-order ODEs. (b) Use the Runge-Kutta method with Butcher Tableau (1 | 1 over | 1/2  1/2) to integrate y\' = y + x, y(0) = −1 on 0 ≤ x ≤ 1.',
        a: `<p><strong>(a) First-Order System Reduction:</strong> Set <code>u₁ = y</code> and <code>u₂ = y'</code>. Then:</p>
<ul>
  <li><code>u₁' = u₂</code>, &nbsp; <code>u₁(0) = 0</code></li>
  <li><code>u₂' = 2u₂ − u₁ + t·e<sup>t</sup> − t</code>, &nbsp; <code>u₂(0) = 0</code></li>
</ul>
<div class="warn"><span class="tag w">Slide issue</span>The printed exam paper omitted the step size <code>h</code> for Q4(b). Always state your chosen <code>h</code> explicitly (e.g. <code>h = 0.1</code>).</div>
<p><strong>(b) Heun's 2-Stage RK (<code>h = 0.1</code>):</strong> <code>k₁ = f(x<sub>n</sub>, y<sub>n</sub>) = y<sub>n</sub> + x<sub>n</sub></code>, <code>k₂ = f(x<sub>n</sub> + h, y<sub>n</sub> + h k₁)</code>, <code>y<sub>n+1</sub> = y<sub>n</sub> + (h/2)(k₁ + k₂)</code>.</p>
<ul>
  <li>Step 1 (<code>x₀ = 0, y₀ = −1</code>): <code>k₁ = −1.0000</code>, <code>k₂ = (−1 − 0.1) + 0.1 = −1.0000</code> → <strong><code>y₁ = −1.1000</code></strong>.</li>
  <li>Step 2 (<code>x₁ = 0.1, y₁ = −1.1</code>): <code>k₁ = −1.0000</code>, <code>k₂ = −1.0000</code> → <strong><code>y₂ = −1.2000</code></strong>.</li>
  <li>Because the exact solution is linear (<code>y(x) = −x − 1</code>), Heun's method is exact at every step: <code>y<sub>n</sub> = −1 − 0.1n</code>, reaching <code>y(1) = −2.0000</code>.</li>
</ul>`
      },
      {
        label: 'Q5',
        q: 'Compute X⁽¹⁾ and X⁽²⁾ using Newton-Raphson\'s method for the nonlinear system x² − 10x + y² + 8 = 0, xy² + x − 10y + 8 = 0 with initial guess X⁽⁰⁾ = (0, 0).',
        a: `<p><strong>Functions &amp; Jacobian:</strong> <code>f₁ = x² − 10x + y² + 8</code>, <code>f₂ = xy² + x − 10y + 8</code>.</p>
<div class="formula">J(x, y) = [ 2x − 10 &nbsp;&nbsp; 2y ; &nbsp; y² + 1 &nbsp;&nbsp; 2xy − 10 ]</div>
<p><strong>Iteration 1 at <code>(0, 0)</code>:</strong> <code>F(0, 0) = [8, 8]<sup>T</sup></code>, <code>J(0, 0) = [−10 &nbsp; 0 ; 1 &nbsp; −10]</code>.</p>
<ul>
  <li>Solve <code>J ΔX = −F</code>: <code>−10Δx = −8 ⇒ Δx = 0.80000</code>; <code>0.8 − 10Δy = −8 ⇒ Δy = 0.88000</code>.</li>
  <li><strong><code>X<sup>(1)</sup> = (0.80000, 0.88000)</code></strong>.</li>
</ul>
<p><strong>Iteration 2 at <code>(0.80000, 0.88000)</code>:</strong></p>
<ul>
  <li><code>f₁ = 0.64 − 8 + 0.7744 + 8 = 1.4144</code>; <code>f₂ = 0.8(0.7744) + 0.8 − 8.8 + 8 = 0.61952</code>.</li>
  <li><code>J = [−8.4000 &nbsp; 1.7600 ; 1.7744 &nbsp; −8.5920]</code>, <code>det(J) = 69.050</code>.</li>
  <li>Solving gives <code>Δx = 0.19179, Δy = 0.11171</code> → <strong><code>X<sup>(2)</sup> = (0.99179, 0.99171)</code></strong> (converging rapidly to the exact root <code>(1, 1)</code>).</li>
</ul>`
      }
    ]
  },
  {
    paper: 'Past Exam — February 2025 (pq exam (2).pdf, Taught Questions)',
    note: 'Untaught Q2(b) PDE classification and Q5 Faddeev-Leverrier/Gaussian Elimination excluded per 2026/2027 syllabus',
    items: [
      {
        label: 'Q1(a),(c)',
        q: '(a) Write down an executable Bisection algorithm. (c) Use the method of least squares to find the best-fit straight line P₁(x) = a₀ + a₁x for (2, 3), (3, 3.7), (4, 5.2), (5, 5.3) and compute P₁(2.9).',
        a: `<p><strong>(a) Executable Bisection Algorithm:</strong></p>
<ol>
  <li>Input <code>a, b, TOL, N<sub>max</sub></code>. Compute <code>fa = f(a)</code>, <code>fb = f(b)</code>.</li>
  <li>If <code>fa · fb ≥ 0</code>, stop (interval does not bracket a root).</li>
  <li>For <code>i = 1</code> to <code>N<sub>max</sub></code>: set <code>c = (a + b) / 2</code>, <code>fc = f(c)</code>.</li>
  <li>If <code>fc == 0</code> or <code>(b − a) / 2 &lt; TOL</code>, output <code>c</code> and stop.</li>
  <li>If <code>fa · fc &lt; 0</code>, set <code>b = c</code>, <code>fb = fc</code>; else set <code>a = c</code>, <code>fa = fc</code>.</li>
  <li>Output failure message if <code>N<sub>max</sub></code> reached.</li>
</ol>
<p><strong>(c) Least-Squares Straight Line (n = 4):</strong> <code>∑x = 14, ∑x² = 54, ∑y = 17.2, ∑xy = 64.4</code>.</p>
<ul>
  <li><code>4a₀ + 14a₁ = 17.2</code> and <code>14a₀ + 54a₁ = 64.4</code> → <strong><code>a₁ = 0.84000, a₀ = 1.3600</code></strong>.</li>
  <li><code>P₁(x) = 1.3600 + 0.84000x</code>; at <code>x = 2.9</code>: <code>P₁(2.9) = 1.36 + 0.84(2.9) = <strong>3.7960</strong></code>.</li>
</ul>`
      },
      {
        label: 'Q3(a)–(c)',
        q: '(a) Define Absolute Error and Relative Error. (b) Evaluate ∫₀² eˣ dx using (i) Trapezoidal rule and (ii) Simpson\'s 1/3 rule. (c) Apply 2 iterations of Gauss-Seidel to 4x₁ − x₂ + x₃ = 7, 4x₁ − 8x₂ + x₃ = −21, −2x₁ + x₂ + 5x₃ = 15 with X⁽⁰⁾ = (1, 2, 2) and compute relative errors (exact (2, 4, 3)).',
        a: `<p><strong>(a)</strong> Absolute error: <code>E<sub>a</sub> = |p − p*|</code>. Relative error: <code>E<sub>r</sub> = |p − p*| / |p|</code> (<code>p ≠ 0</code>).</p>
<p><strong>(b) ∫₀² eˣ dx (exact <code>e² − 1 = 6.3891</code>):</strong></p>
<ul>
  <li>Trapezoidal (<code>n = 1, h = 2</code>): <code>(2/2)(e⁰ + e²) = <strong>8.3891</strong></code>.</li>
  <li>Simpson's 1/3 (<code>n = 2, h = 1</code>): <code>(1/3)(e⁰ + 4e¹ + e²) = <strong>6.4207</strong></code> (abs error <code>0.031672</code>).</li>
</ul>
<p><strong>(c) Gauss-Seidel (2 iterations):</strong> <code>x₁ = (7 + x₂ − x₃)/4</code>, <code>x₂ = (21 + 4x₁ + x₃)/8</code>, <code>x₃ = (15 + 2x₁ − x₂)/5</code>.</p>
<ul>
  <li>Iter 1: <code>(1.7500, 3.7500, 2.9500)</code>.</li>
  <li>Iter 2: <strong><code>(1.9500, 3.9688, 2.9863)</code></strong>.</li>
  <li>Relative errors vs <code>(2, 4, 3)</code>: <code>E<sub>r</sub>(x₁) = 0.025000</code>, <code>E<sub>r</sub>(x₂) = 0.0078125</code>, <code>E<sub>r</sub>(x₃) = 0.0045833</code>.</li>
</ul>`
      },
      {
        label: 'Q4(a)',
        q: 'Recast the Butcher Tableau c = [0, 1/3, 2/3], a₂₁ = 1/3, a₃₁ = 0, a₃₂ = 2/3, b = [1/4, 0, 3/4] into standard explicit Runge-Kutta form.',
        a: `<p>Since <code>A</code> is strictly lower triangular, this is an explicit 3-stage RK method:</p>
<ul>
  <li><code>k₁ = f(t<sub>n</sub>, y<sub>n</sub>)</code></li>
  <li><code>k₂ = f(t<sub>n</sub> + (1/3)h, y<sub>n</sub> + (1/3)h·k₁)</code></li>
  <li><code>k₃ = f(t<sub>n</sub> + (2/3)h, y<sub>n</sub> + (2/3)h·k₂)</code></li>
  <li><code>y<sub>n+1</sub> = y<sub>n</sub> + h · [ (1/4)k₁ + (3/4)k₃ ]</code></li>
</ul>
<p>Check: row sums of <code>A</code> match <code>c</code> (<code>0, 1/3, 2/3</code>) and weights sum to <code>1/4 + 0 + 3/4 = 1</code> ✓.</p>`
      }
    ]
  },
  {
    paper: '2026/2027 Tutorial Sheet — Key Exam Targets (0.2 - CSC317_QUESTIONS)',
    note: 'Directly mirrors Compulsory Q1(a) and Optional Q2(b)',
    items: [
      {
        label: 'Tut Q5',
        q: 'Find the best values of a and b in y = a·bˣ by the method of least squares for (x, y) = (2, 2.5), (5, 2.0), (10, 4.0), (14, 1.4), (20, 0.97), and estimate y when x = 8.',
        a: `<p>Linearize with <code>Y = log<sub>10</sub> y</code>, <code>A = log<sub>10</sub> a</code>, <code>B = log<sub>10</sub> b</code> (<code>n = 5</code>):</p>
<ul>
  <li><code>∑x = 51</code>, <code>∑x² = 725</code>, <code>∑Y = 1.4339</code>, <code>∑xY = 10.104</code>.</li>
  <li>Solve <code>5A + 51B = 1.43393</code> and <code>51A + 725B = 10.1043</code> → <code>A = 0.51207</code>, <code>B = −0.022085</code>.</li>
  <li>Back-transform: <strong><code>a = 10<sup>A</sup> = 3.2514</code></strong>, <strong><code>b = 10<sup>B</sup> = 0.95042</code></strong>.</li>
  <li>Model: <code>y = 3.2514 · (0.95042)<sup>x</sup></code>. At <code>x = 8</code>: <strong><code>y(8) = 2.1646</code></strong>.</li>
</ul>`
      },
      {
        label: 'Tut Q6',
        q: 'Use the 2-stage Runge-Kutta method with Butcher Tableau (1 | 1 over | 1/2  1/2) to compute y₁ and y₂ for y\' = y − t² + 1, y(0) = 0.5 with h = 0.2.',
        a: `<p>This is Heun's 2-stage method: <code>k₁ = f(t<sub>n</sub>, y<sub>n</sub>)</code>, <code>k₂ = f(t<sub>n</sub> + h, y<sub>n</sub> + h k₁)</code>, <code>y<sub>n+1</sub> = y<sub>n</sub> + (h/2)(k₁ + k₂)</code>.</p>
<ul>
  <li><strong>Step 1 (<code>t = 0 → 0.2</code>):</strong> <code>k₁ = 1.5000</code>, <code>k₂ = f(0.2, 0.8) = 1.7600</code> → <strong><code>y₁ = 0.82600</code></strong> (exact <code>0.82930</code>, abs error <code>0.0032986</code>).</li>
  <li><strong>Step 2 (<code>t = 0.2 → 0.4</code>):</strong> <code>k₁ = 1.7860</code>, <code>k₂ = f(0.4, 1.1832) = 2.0232</code> → <strong><code>y₂ = 1.2069</code></strong> (exact <code>1.2141</code>, abs error <code>0.0071677</code>).</li>
</ul>`
      }
    ]
  }
]);
