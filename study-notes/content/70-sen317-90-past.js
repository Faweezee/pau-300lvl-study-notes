addPast('sen317', [
  {
    paper: 'Past Exam — February 2026 (2025/2026 Session, pq EXAM.pdf)',
    note: '2 Hours · Answer any THREE (3) questions · Each Question = 21⅔ Marks · Every calculation Python-verified to 5 s.f. symmetric rounding',
    items: [
      {
        label: 'Q1(a)–(b)',
        marks: '21⅔',
        q: `<p>(a)(i) Fit the least-squares polynomial <code>P₂(x)</code> of degree two (2) to the data: <code>(0, 1.0), (0.15, 1.004), (0.31, 1.031), (0.5, 1.117), (0.6, 1.223), (0.75, 1.422)</code>. <em>(13 Marks)</em> (ii) Compute <code>P₂(0.2)</code>. <em>(1 Mark)</em></p>
<p>(b) Obtain a smaller interval after two (2) iterations, in which the root <code>α</code> of the polynomial <code>P₂(x)</code> in 1(ai) lies. Hint: <code>f(x) = P₂(x)</code>, also <code>α</code> lies within the interval <code>[0, 1/2]</code>. Use Bisection method. <em>(7⅔ Marks)</em></p>`,
        a: `<p><strong>(a)(i) Exact 3×3 Normal Equations (<code>m = 6</code>):</strong></p>
<div class="tablewrap"><table>
  <thead><tr><th><code>x<sub>i</sub></code></th><th><code>y<sub>i</sub></code></th><th><code>x<sub>i</sub>²</code></th><th><code>x<sub>i</sub>³</code></th><th><code>x<sub>i</sub>⁴</code></th><th><code>y<sub>i</sub>x<sub>i</sub></code></th><th><code>y<sub>i</sub>x<sub>i</sub>²</code></th></tr></thead>
  <tbody>
    <tr><td>0</td><td>1.0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
    <tr><td>0.15</td><td>1.004</td><td>0.0225</td><td>0.003375</td><td>0.00050625</td><td><strong>0.1506</strong></td><td>0.02259</td></tr>
    <tr><td>0.31</td><td>1.031</td><td>0.0961</td><td>0.029791</td><td>0.00923521</td><td>0.31961</td><td>0.0990791</td></tr>
    <tr><td>0.5</td><td>1.117</td><td>0.25</td><td>0.125</td><td>0.0625</td><td>0.5585</td><td>0.27925</td></tr>
    <tr><td>0.6</td><td>1.223</td><td>0.36</td><td>0.216</td><td>0.1296</td><td>0.7338</td><td>0.44028</td></tr>
    <tr><td>0.75</td><td>1.422</td><td>0.5625</td><td>0.421875</td><td>0.31640625</td><td>1.0665</td><td>0.799875</td></tr>
    <tr><td><strong>2.3100</strong></td><td><strong>6.7970</strong></td><td><strong>1.2911</strong></td><td><strong>0.79604</strong></td><td><strong>0.51825</strong></td><td><strong>2.8290</strong></td><td><strong>1.6411</strong></td></tr>
  </tbody>
</table></div>
<ul>
  <li>Normal equations: <code>6a₀ + 2.31a₁ + 1.2911a₂ = 6.797</code>; <code>2.31a₀ + 1.2911a₁ + 0.796041a₂ = 2.82901</code>; <code>1.2911a₀ + 0.796041a₁ + 0.518248a₂ = 1.641074</code>.</li>
  <li><strong>True Python-verified solution:</strong> <code>a₀ = <strong>1.0113</strong>, a₁ = <strong>−0.32570</strong>, a₂ = <strong>1.1473</strong></code> → <code>P₂(x) = 1.0113 − 0.32570x + 1.1473x²</code> (residual <code>E = 0.00094525</code>).</li>
  <li><strong>(a)(ii)</strong> <code>P₂(0.2) = 1.0113 − 0.32570(0.2) + 1.1473(0.04) = <strong>0.99209</strong></code>.</li>
</ul>
<div class="warn"><span class="tag w">Extraordinary Paper/Note Typo Caught in Q1(b)!</span> Why did Prof. Muka give the hint "<code>α</code> lies within <code>[0, 1/2]</code>"?! The TRUE least-squares parabola <code>1.0113 − 0.32570x + 1.1473x²</code> has discriminant <code>Δ = (−0.3257)² − 4(1.1473)(1.0113) = −4.535 &lt; 0</code> — it stays strictly above <code>+0.988</code> everywhere and has <strong>NO REAL ROOTS AT ALL</strong>! Prof. Muka wrote Q1(b) using his Lecture Note Sec. 4.3 misprinted polynomial <code>P₂*(x) = −40.3242x² + 33.025x − 2.90469</code> (caused by misprinting <code>0.15 × 1.004</code> as <code>1.1506</code>), which DOES change sign on <code>[0, 0.5]</code>!</div>
<p><strong>(b) Bisection on Prof. Muka's intended (misprinted) <code>P₂*(x) = −40.3242x² + 33.025x − 2.90469</code> on <code>[0, 0.5]</code>:</strong></p>
<ul>
  <li>Endpoint check: <code>f(0) = −2.9047 &lt; 0</code>, <code>f(0.5) = −10.081 + 16.5125 − 2.90469 = +3.5268 &gt; 0</code> → opposite signs ✓.</li>
  <li><strong>Iter 1:</strong> <code>m₁ = (0 + 0.5)/2 = 0.25000</code>, <code>f(0.25) = +2.8313 &gt; 0</code> → <code>f(0)·f(0.25) &lt; 0</code> → new interval <code>[0, 0.25000]</code>.</li>
  <li><strong>Iter 2:</strong> <code>m₂ = (0 + 0.25)/2 = 0.12500</code>, <code>f(0.125) = +0.59337 &gt; 0</code> → <code>f(0)·f(0.125) &lt; 0</code> → smaller interval after 2 iterations is <strong><code>[0, 0.12500]</code></strong> (root ≈ <code>0.09986</code>).</li>
</ul>`
      },
      {
        label: 'Q2(a)–(c)',
        marks: '21⅔',
        q: `<p>(a) Use the (i) mid-point and (ii) end-point three-point formulae to estimate <code>f'(0.900)</code>, where <code>f(x) = sin x</code> and <code>h = 0.050</code>, from the table: <code>0.800 (0.71736), 0.850 (0.75128), 0.900 (0.78333), 0.950 (0.81342), 1.000 (0.84147)</code>. <em>(8 Marks)</em></p>
<p>(b)(i) Compute absolute error <code>E<sub>a</sub></code> for each method (exact <code>cos(0.900) = 0.62161</code>). <em>(4 Marks)</em> (ii) State which formula gives a better approximation. <em>(2 Marks)</em></p>
<p>(c)(i) Compute <code>∫₀² dx / (x + 1)</code> using Trapezoidal rule; (ii) Compute <code>∫₀² sin x dx</code> using Simpson's Rule. <em>(7⅔ Marks)</em></p>`,
        a: `<p><strong>(a)(i) Three-Point Midpoint (<code>h = 0.050, 2h = 0.100</code>):</strong><br>
<code>f'(0.900) ≈ [f(0.950) − f(0.850)] / (2h) = (0.81342 − 0.75128) / 0.100 = <strong>0.62140</strong></code>.</p>
<p><strong>(a)(ii) Three-Point Forward Endpoint (<code>h = 0.050, 2h = 0.100</code>):</strong><br>
<code>f'(0.900) ≈ [−3f(0.900) + 4f(0.950) − f(1.000)] / (2h) = [−3(0.78333) + 4(0.81342) − 0.84147] / 0.100 = <strong>0.62220</strong></code>.</p>
<p><strong>(b)(i) Absolute Errors (exact <code>0.62161</code>):</strong><br>
Midpoint: <code>E<sub>a</sub> = |0.62161 − 0.62140| = <strong>0.00021000</strong></code>. Endpoint: <code>E<sub>a</sub> = |0.62161 − 0.62220| = <strong>0.00059000</strong></code>.</p>
<p><strong>(b)(ii) Comparison:</strong> The <strong>midpoint three-point formula</strong> gives the better approximation (smaller error: <code>0.00021 &lt; 0.00059</code>, matching theoretical bounds <code>h²/6</code> vs <code>h²/3</code>).</p>
<p><strong>(c)(i) Basic Trapezoidal on <code>∫₀² dx/(x+1)</code> (<code>n = 1, h = 2</code>):</strong><br>
<code>I<sub>T</sub> = (2/2)[f(0) + f(2)] = 1 · (1 + 1/3) = 4/3 = <strong>1.3333</strong></code> (exact <code>ln 3 = 1.0986</code>; <code>E<sub>a</sub> = 0.23472, E<sub>r</sub> = 0.21365</code>).</p>
<p><strong>(c)(ii) Basic Simpson's 1/3 on <code>∫₀² sin x dx</code> (<code>n = 2, h = 1</code>, RAD mode!):</strong><br>
<code>I<sub>S</sub> = (1/3)[sin(0) + 4 sin(1) + sin(2)] = (1/3)[0 + 4(0.8414710) + 0.9092974] = <strong>1.4251</strong></code> (exact <code>1 − cos 2 = 1.4161</code>; <code>E<sub>a</sub> = 0.0089136, E<sub>r</sub> = 0.0062943</code>).</p>`
      },
      {
        label: 'Q3(a)–(b)',
        marks: '21⅔',
        q: `<p>(a) Using the Regula-Falsi method to approximate the root of nonlinear equation <code>x<sup>x</sup> + 2x − 6 = 0</code>, if the root lies in <code>[1, 2]</code>. Do three (3) iterations. <em>(10⅔ Marks)</em></p>
<p>(b)(i) Construct Newton interpolation polynomial of degree 2, that is <code>P₂(x)</code>, where <code>f(x) = √(1 + x)</code>, <code>x₀ = 0, x₁ = 0.6</code> and <code>x₂ = 0.9</code>. <em>(10 Marks)</em> (ii) Compute <code>P₂(0.045)</code>, using the polynomial obtained in 3b(i). <em>(1 Mark)</em></p>`,
        a: `<p><strong>(a) Regula-Falsi on <code>f(x) = x<sup>x</sup> + 2x − 6 = 0</code>, <code>[1, 2]</code>:</strong></p>
<p>Sign check: <code>f(1) = 1 + 2 − 6 = −3 &lt; 0</code>, <code>f(2) = 4 + 4 − 6 = +2 &gt; 0</code> ⇒ <code>f(1)f(2) &lt; 0</code> ✓.</p>
<ul>
  <li><strong>Iter 1:</strong> <code>x₁ = [1(2) − 2(−3)] / [2 − (−3)] = 8/5 = <strong>1.6000</strong></code>; <code>f(1.6) = 1.6<sup>1.6</sup> + 3.2 − 6 = −0.67875 &lt; 0</code> → bracket <code>[1.6000, 2]</code>.</li>
  <li><strong>Iter 2:</strong> <code>x₂ = [1.6(2) − 2(−0.67875)] / [2 + 0.67875] = <strong>1.7014</strong></code>; <code>f(x₂) = −0.12749 &lt; 0</code> → bracket <code>[1.7014, 2]</code>.</li>
  <li><strong>Iter 3:</strong> <code>x₃ = [1.70135(2) − 2(−0.12749)] / [2 + 0.12749] = <strong>1.7192</strong></code> (or <code>1.7193</code> if using rounded <code>1.7014</code> at step 2; <code>f(x₃) = −0.022832</code>).</li>
</ul>
<p><strong>(b)(i) Newton Divided Difference <code>P₂(x)</code> for <code>f(x) = √(1 + x)</code>:</strong></p>
<ul>
  <li><code>f[0] = 1.0000</code>, <code>f[0.6] = √1.6 = 1.2649</code>, <code>f[0.9] = √1.9 = 1.3784</code>.</li>
  <li><code>f[0, 0.6] = (1.26491 − 1) / 0.6 = <strong>0.44152</strong></code>; <code>f[0.6, 0.9] = (1.37840 − 1.26491) / 0.3 = 0.37831</code>.</li>
  <li><code>f[0, 0.6, 0.9] = (0.378313 − 0.441518) / (0.9 − 0) = <strong>−0.070229</strong></code>.</li>
  <li><strong>Polynomial:</strong> <code><strong>P₂(x) = 1.0000 + 0.44152x − 0.070229x(x − 0.6)</strong></code>.</li>
</ul>
<p><strong>(b)(ii) Evaluation:</strong> <code>P₂(0.045) = 1 + 0.441518(0.045) − 0.0702286(0.045)(−0.555) = <strong>1.0216</strong></code> (exact <code>√1.045 = 1.0223</code>).</p>`
      },
      {
        label: 'Q4(a)–(b)',
        marks: '21⅔',
        q: `<p>(a) Reduce the second-order differential equation <code>y'' + 101y' + 100y = 0</code> to a system of first-order differential equations. <em>(4 Marks)</em></p>
<p>(b) Use the Runge-Kutta method with compact Butcher's Tableau <code>1 | 1</code> over <code>| 1/2  1/2</code> to integrate the IVP <code>y' = y + x, 0 ≤ x ≤ 1, y(0) = −1</code>. Compute <code>y₁, y₂</code> and <code>y₃</code>. <em>(17⅔ Marks)</em></p>`,
        a: `<p><strong>(a) First-Order System Reduction:</strong> Let <code>y₁ = y</code> and <code>y₂ = y'</code>. Then <code>y₁' = y₂</code> and <code>y₂' = y'' = −100y₁ − 101y₂</code>. In matrix form:</p>
<div class="diagram">┌ y₁' ┐   ┌   0      1  ┐ ┌ y₁ ┐
│     │ = │             │ │    │
└ y₂' ┘   └ −100   −101 ┘ └ y₂ ┘</div>
<div class="warn"><span class="tag w">Paper Omission</span> The printed paper omitted step size <code>h</code> in Q4(b). Always state your chosen <code>h</code> explicitly (e.g., <code>h = 0.1</code>)!</div>
<p><strong>(b) Heun's 2-Stage RK (taking <code>h = 0.1</code>):</strong> Compact tableau decodes (implicit row 1 = <code>0 | 0 0</code>) to <code>Y₁ = f(x<sub>n</sub>, y<sub>n</sub>) = y<sub>n</sub> + x<sub>n</sub></code>, <code>Y₂ = f(x<sub>n</sub> + h, y<sub>n</sub> + hY₁)</code>, <code>y<sub>n+1</sub> = y<sub>n</sub> + (h/2)(Y₁ + Y₂)</code>.</p>
<ul>
  <li><strong>Step 1 (<code>x₀ = 0, y₀ = −1</code>):</strong> <code>Y₁ = −1 + 0 = −1.0000</code>; <code>Y₂ = f(0.1, −1 − 0.1) = −1.1 + 0.1 = −1.0000</code> ⇒ <code>y₁ = −1 + 0.05(−2) = <strong>−1.1000</strong></code>.</li>
  <li><strong>Step 2 (<code>x₁ = 0.1, y₁ = −1.1</code>):</strong> <code>Y₁ = −1.0000</code>; <code>Y₂ = f(0.2, −1.2) = −1.0000</code> ⇒ <code>y₂ = <strong>−1.2000</strong></code>.</li>
  <li><strong>Step 3 (<code>x₂ = 0.2, y₂ = −1.2</code>):</strong> <code>Y₁ = −1.0000</code>; <code>Y₂ = f(0.3, −1.3) = −1.0000</code> ⇒ <code>y₃ = <strong>−1.3000</strong></code>.</li>
  <li><em>(Note: exact solution is the straight line <code>y(x) = −x − 1</code>, so for ANY chosen step size <code>h</code>, Heun's method is exact: <code>y<sub>n</sub> = −1 − nh</code>! If you instead choose <code>h = (1 − 0)/3 = 1/3 ≈ 0.33333</code> so 3 steps span <code>[0, 1]</code>, you get <code>y₁ = <strong>−1.3333</strong></code> at <code>x₁ = 1/3</code>, <code>y₂ = <strong>−1.6667</strong></code> at <code>x₂ = 2/3</code>, and <code>y₃ = <strong>−2.0000</strong></code> at <code>x₃ = 1</code>.)</em></li>
</ul>`
      },
      {
        label: 'Q5',
        marks: '21⅔',
        q: `<p>Compute <code>X₁</code> and <code>X₂</code> using the Newton-Raphson method for the system of nonlinear equations (initial guess <code>X₀ = (0, 0)<sup>T</sup></code>):<br>
<code>4x₁² − 20x₁ + (1/4)x₂² + 8 = 0</code><br>
<code>(1/2)x₁x₂² + 2x₁ − 5x₂ + 8 = 0</code></p>`,
        a: `<p><strong>Jacobian:</strong> <code>J(X) = [[8x₁ − 20, (1/2)x₂], [(1/2)x₂² + 2, x₁x₂ − 5]]</code>.</p>
<ul>
  <li><strong>Iteration 1 (<code>X₀ = [0, 0]<sup>T</sup></code>):</strong> <code>F(X₀) = [8, 8]<sup>T</sup></code>, <code>J(X₀) = [[−20, 0], [2, −5]]</code>. Solving <code>J(X₀)Y(X₀) = F(X₀)</code> gives <code>y₁ = −0.40000, y₂ = −1.7600</code>. Thus <strong><code>X₁ = [0.40000, 1.7600]<sup>T</sup></code></strong> (<code>[2/5, 44/25]<sup>T</sup></code>).</li>
  <li><strong>Iteration 2 (<code>X₁ = [0.4, 1.76]<sup>T</sup></code>):</strong> <code>F(X₁) = [1.4144, 0.61952]<sup>T</sup></code>, <code>J(X₁) = [[−16.800, 0.88000], [3.5488, −4.2960]]</code> (<code>det = 69.050</code>). Solving <code>J(X₁)Y(X₁) = F(X₁)</code> yields <code>Y(X₁) = [−0.095894, −0.22342]<sup>T</sup></code>.</li>
  <li>Update <code>X₂ = X₁ − Y(X₁)</code>: <strong><code>X₂ = [0.49589, 1.9834]<sup>T</sup></code></strong> (rapidly approaching the exact root <code>(0.5, 2.0)</code>!).</li>
</ul>`
      }
    ]
  },
  {
    paper: 'Past Exam — February 2025 (2024/2025 Session, pq exam (2).pdf — Taught Questions)',
    note: '2 Hours · Q1 Compulsory (25 Marks) + Any 2 of Q2–Q5 (20 Marks each) · Untaught Q2(b) PDE classification & Q5 Faddeev-Leverrier/Gaussian Elimination excluded',
    items: [
      {
        label: 'Q1(a)–(d)',
        marks: 25,
        q: `<p>(a) Write down an executable Bisection algorithm.<br>
(b) Use Newton-Raphson's method to approximate the root <code>α</code> of <code>F(x) = x⁵ − 4.5x⁴ + 4.55x³ + 2.675x² − 3.3x − 1.4375</code>, with <code>x₀ = −0.51</code>. Do two (2) iterations.<br>
(c) Use the method of least squares to determine the best-fit straight line <code>y<sub>i</sub> = p(x<sub>i</sub>)</code> for <code>(2, 3), (3, 3.7), (4, 5.2), (5, 5.3)</code> and compute <code>p(2.9)</code>.<br>
(d) Use the three-point midpoint formula to approximate <code>f'(0.900)</code> for <code>f(x) = sin x</code> with <code>h = 0.050</code> from the table <code>(0.800..1.000)</code>, exact <code>cos(0.900) = 0.62161</code>, and estimate the absolute error.</p>`,
        a: `<p><strong>(a) Executable Bisection Algorithm (Lecture Note Sec. 2.9):</strong><br>
1. Start. 2. Define <code>f(x)</code>. 3. Input <code>[a, b]</code> and tolerance <code>ε</code>. 4. If <code>f(a)f(b) &lt; 0</code> go to Step 5, else stop (no bracket). 5. Set <code>x = (a + b)/2</code>. 6. If <code>f(a)f(x) &lt; 0</code> set <code>b = x</code>; else if <code>f(x)f(b) &lt; 0</code> set <code>a = x</code>. 7. If <code>|a − b| &lt; ε</code> (or <code>f(x) = 0</code>) go to Step 8, else go to Step 5. 8. Print <code>x</code>. 9. Stop.</p>
<p><strong>(b) Newton-Raphson (<code>F'(x) = 5x⁴ − 18x³ + 13.65x² + 5.35x − 3.3</code>):</strong><br>
Iter 1: <code>F(−0.51) = −0.0012311, F'(−0.51) = 0.24784</code> ⇒ <code>x₁ = <strong>−0.50503</strong></code> (<code>−0.5050327</code>).<br>
Iter 2: <code>F(x₁) = −0.00030978, F'(x₁) = 0.12352</code> ⇒ <code>x₂ = <strong>−0.50252</strong></code> (<code>−0.5025246</code>).</p>
<p><strong>(c) Least-Squares Line (<code>m = 4</code>):</strong> <code>∑x = 14, ∑y = 17.2, ∑x² = 54, ∑xy = 64.4</code> → <code>a₁ = <strong>0.84000</strong>, a₀ = <strong>1.3600</strong></code> → <code>p(x) = 1.3600 + 0.84000x</code> → <code>p(2.9) = <strong>3.7960</strong></code>.</p>
<p><strong>(d) 3-Point Midpoint:</strong> <code>f'(0.900) ≈ (0.81342 − 0.75128) / 0.100 = <strong>0.62140</strong></code>; <code>E<sub>a</sub> = |0.62161 − 0.62140| = <strong>0.00021000</strong></code>.</p>`
      },
      {
        label: 'Q2(a), (c)',
        marks: 20,
        q: `<p>(a) The IVP <code>x'' + x = t + e<sup>−2t</sup>, x(0) = 1, x'(0) = 0</code> has particular solution <code>x<sub>p</sub>(t) = t + (1/5)e<sup>−2t</sup></code>. Construct the equivalent first-order IVP. <em>[Q2(b) PDE classification skipped — untaught.]</em><br>
(c) Given <code>y'(x) = x² − 2y, y(0) = 1</code>, obtain the first five approximates using Euler's iterative formula with <code>h = 0.01</code>.</p>`,
        a: `<p><strong>(a) Equivalent First-Order System:</strong> Let <code>x₁ = x, x₂ = x'</code>. Then <code>x₁' = x₂</code>, <code>x₂' = −x₁ + t + e<sup>−2t</sup></code> with <code>x₁(0) = 1, x₂(0) = 0</code> (matrix form: <code>X' = [[0, 1], [−1, 0]]X + [0, t + e<sup>−2t</sup>]<sup>T</sup></code>; particular vector <code>X<sub>p</sub> = [t + (1/5)e<sup>−2t</sup>, 1 − (2/5)e<sup>−2t</sup>]<sup>T</sup></code>).</p>
<p><strong>(c) Euler's Method (<code>y<sub>n+1</sub> = y<sub>n</sub> + 0.01(x<sub>n</sub>² − 2y<sub>n</sub>)</code>):</strong></p>
<ul>
  <li><code>y₁ = y(0.01) = <strong>0.98000</strong></code></li>
  <li><code>y₂ = y(0.02) = <strong>0.96040</strong></code> (0.960401)</li>
  <li><code>y₃ = y(0.03) = <strong>0.94120</strong></code> (0.941197)</li>
  <li><code>y₄ = y(0.04) = <strong>0.92238</strong></code> (0.922382)</li>
  <li><code>y₅ = y(0.05) = <strong>0.90395</strong></code> (0.903950)</li>
</ul>`
      },
      {
        label: 'Q3(a)–(c)',
        marks: 20,
        q: `<p>(a) Define: (i) Absolute Error (ii) Relative Error.<br>
(b) Evaluate using Simpson's rule on <code>[0, 2]</code>: (i) <code>∫₀² e<sup>x</sup> dx</code> (ii) <code>∫₀² sin x dx</code>. Also compute absolute error for each.<br>
(c) Apply Gauss-Seidel on <code>4x₁ + 3x₂ = 24</code>, <code>3x₁ + 4x₂ − x₃ = 30</code>, <code>−x₂ + 4x₃ = −24</code> with <code>X<sup>(0)</sup> = (1, 1, 1)<sup>T</sup></code> for 2 iterations. Given exact solution <code>(3, 4, −5)<sup>T</sup></code>, compute relative errors of each component.</p>`,
        a: `<p><strong>(a)</strong> Absolute Error: <code>E<sub>a</sub> = |x − x*|</code>. Relative Error: <code>E<sub>r</sub> = |x − x*| / |x|</code> (<code>x ≠ 0</code>).</p>
<p><strong>(b) Basic Simpson's 1/3 (<code>n = 2, h = 1</code>):</strong></p>
<ul>
  <li>(i) <code>∫₀² e<sup>x</sup> dx ≈ (1/3)(1 + 4e + e²) = <strong>6.4207</strong></code>; exact <code>e² − 1 = 6.3891</code>; <code>E<sub>a</sub> = <strong>0.031672</strong></code>.</li>
  <li>(ii) <code>∫₀² sin x dx ≈ (1/3)(0 + 4 sin 1 + sin 2) = <strong>1.4251</strong></code>; exact <code>1 − cos 2 = 1.4161</code>; <code>E<sub>a</sub> = <strong>0.0089136</strong></code>.</li>
</ul>
<p><strong>(c) Gauss-Seidel (<code>x₁ = (24 − 3x₂)/4</code>, <code>x₂ = (30 − 3x₁ + x₃)/4</code>, <code>x₃ = (−24 + x₂)/4</code>):</strong></p>
<ul>
  <li>Iter 1: <code>X<sup>(1)</sup> = (<strong>5.2500</strong>, <strong>3.8125</strong>, <strong>−5.0469</strong>)<sup>T</sup></code>.</li>
  <li>Iter 2: <code>X<sup>(2)</sup> = (<strong>3.1406</strong>, <strong>3.8828</strong>, <strong>−5.0293</strong>)<sup>T</sup></code>.</li>
  <li>Relative errors vs <code>(3, 4, −5)</code>: <code>E<sub>r</sub>(x₁) = <strong>0.046875</strong></code>, <code>E<sub>r</sub>(x₂) = <strong>0.029297</strong></code>, <code>E<sub>r</sub>(x₃) = <strong>0.0058594</strong></code>.</li>
</ul>`
      },
      {
        label: 'Q4(a)–(b)',
        marks: 20,
        q: `<p>(a) Recast both Butcher Tableaux into standard RKM form <code>y<sub>n+1</sub> = y<sub>n</sub> + h ∑ b<sub>j</sub> Y<sub>j</sub></code>: (i) 3-stage <code>c=[0, 1/3, 2/3], a₂₁=1/3, a₃₁=0, a₃₂=2/3, b=[1/4, 0, 3/4]</code>; (ii) 4-stage <code>c=[0, 1/2, 1, 1], a₂₁=1/2, a₃₂=1, a₄₃=1, b=[1/6, 2/3, 0, 1/6]</code>.<br>
(b) Approximate <code>y' = e<sup>−x</sup> − 2y, 0 ≤ x ≤ 1, y(0) = 0</code> using <code>y<sub>n+1</sub> = y<sub>n</sub> + (h/4)(Y₁ + 3Y₂)</code>, <code>Y₂ = f(x<sub>n</sub> + (2/3)h, y<sub>n</sub> + (2/3)h Y₁)</code>. Do 2 iterations with <code>h = 0.5</code>.</p>`,
        a: `<p><strong>(a)(i):</strong> <code>Y₁ = f(x<sub>n</sub>, y<sub>n</sub>)</code>, <code>Y₂ = f(x<sub>n</sub> + (1/3)h, y<sub>n</sub> + (1/3)h Y₁)</code>, <code>Y₃ = f(x<sub>n</sub> + (2/3)h, y<sub>n</sub> + (2/3)h Y₂)</code>, <code>y<sub>n+1</sub> = y<sub>n</sub> + (h/4)(Y₁ + 3Y₃)</code>.</p>
<p><strong>(a)(ii):</strong> <code>Y₁ = f(x<sub>n</sub>, y<sub>n</sub>)</code>, <code>Y₂ = f(x<sub>n</sub> + (1/2)h, y<sub>n</sub> + (1/2)h Y₁)</code>, <code>Y₃ = f(x<sub>n</sub> + h, y<sub>n</sub> + h Y₂)</code>, <code>Y₄ = f(x<sub>n</sub> + h, y<sub>n</sub> + h Y₃)</code>, <code>y<sub>n+1</sub> = y<sub>n</sub> + (h/6)(Y₁ + 4Y₂ + Y₄)</code>.</p>
<p><strong>(b) Ralston 2-Stage RK (<code>h = 0.5</code>):</strong></p>
<ul>
  <li>Iter 1 (<code>x₀=0, y₀=0</code>): <code>Y₁ = 1.0000</code>, <code>Y₂ = e<sup>−1/3</sup> − 2/3 = 0.049865</code> ⇒ <strong><code>y₁ = 0.14370</code></strong>.</li>
  <li>Iter 2 (<code>x₁=0.5, y₁=0.14370</code>): <code>Y₁ = 0.31913</code>, <code>Y₂ = e<sup>−5/6</sup> − 2(0.25008) = −0.065555</code> ⇒ <strong><code>y₂ = 0.15901</code></strong>.</li>
</ul>`
      }
    ]
  },
  {
    paper: 'Past C.A. 2 — 21 Jan 2026 (pq CA2.pdf) & 2026/2027 C.A. 2 Take-Home',
    note: 'Covers all 20 MCQs from 21 Jan 2026 CA 2 (Option E) + Full 6-Step Midpoint RK2 Take-Home Assignment',
    items: [
      {
        label: 'CA2 Jan 2026 (Q1–Q20)',
        marks: 20,
        q: `<p>20 MCQs based on: (A) Transcendental 2×2 system <code>sin(πx₁x₂) − 2x₂ − x₁ = 0</code>, <code>((4π−1)/(4π))(e<sup>2x₁</sup>−e) + 4ex₂² − 2ex₁ = 0</code>; (B) Table 1 (6 quadratic points <code>0..0.75</code>); (C) Table 2 (<code>sin x</code> at <code>0.800..1.000</code>); (D) ODEs &amp; Integration.</p>`,
        a: `<ul>
  <li><strong>Q1 (Compact Butcher Tableau <code>2/3 | 2/3 / | 1/4 3/4</code>):</strong> <strong>(a)</strong> <code>y<sub>n+1</sub> = y<sub>n</sub> + (h/4)(k₁ + 3k₂)</code>, <code>k₂ = f(x<sub>n</sub> + (2/3)h, y<sub>n</sub> + (2/3)h k₁)</code>.</li>
  <li><strong>Q2 (Euler's method):</strong> <strong>(c)</strong> <code>y<sub>n+1</sub> = y<sub>n</sub> + h f(x<sub>n</sub>, y<sub>n</sub>)</code>.</li>
  <li><strong>Q3, Q14, Q15 (Jacobian &amp; <code>F(X₀)</code>):</strong> Q3 = <strong>(d)</strong>; Q14 = <strong>(d)</strong> <code>[[-1, -2], [(4π-1)/(2π)-2e, 0]]</code>; Q15 = <strong>(a)</strong> <code>[0, ((4π-1)/(4π))(1-e)]<sup>T</sup></code>.</li>
  <li><strong>Q4, Q5, Q6 (Table 1 Sums):</strong> Q4 <code>∑x<sub>i</sub>² = 1.2911</code> → <strong>(c)</strong>; Q5 <code>∑x<sub>i</sub>³ = 0.796041</code> → <strong>(a)</strong>; Q6 asks <code>∑y<sub>i</sub>x<sub>i</sub>²</code> (true = <code>1.64107</code> → <strong>(e) None of the above</strong>; option (d) <code>3.28901</code> was the Lecture Note's misprinted <code>∑y<sub>i</sub>x<sub>i</sub></code> total!).</li>
  <li><strong>Q11, Q16, Q17 (Table 1 <code>P₂(x)</code>):</strong> Using Prof. Muka's Lecture Note coefficients (from the <code>1.1506</code> typo), Q11 <code>a₁ = 33.025</code> → <strong>(c)</strong>; Q16 <code>a₂ = −40.3242</code> → <strong>(a)</strong>; Q17 <code>a₀ = −2.90469</code> → <strong>(d)</strong>. <em>(True un-misprinted values are <code>a₀ = 1.0113, a₁ = −0.32570, a₂ = 1.1473</code>!)</em></li>
  <li><strong>Q8, Q9 (3-pt diff on Table 2):</strong> Q8 Midpoint = <strong>(b) <code>0.6214</code></strong>; Q9 Endpoint = <strong>(b) <code>0.6222</code></strong>.</li>
  <li><strong>Q10, Q12 (<code>∫₀² sin x dx</code>):</strong> Q10 Trapezoidal = <strong>(c) <code>0.909297</code></strong>; Q12 Simpson's = <strong>(b) <code>1.4250605</code></strong>.</li>
  <li><strong>Q13 (2nd-order reduction <code>y'' − 5y' + 101y = 16e<sup>−5x</sup> + sin x</code>):</strong> <strong>(d)</strong> <code>[[0, 1], [−101, 5]]y + [0, 16e<sup>−5x</sup> + sin x]<sup>T</sup></code>.</li>
  <li><strong>Q7, Q18, Q19, Q20 (Newton DD on Table 2 <code>sin x</code>):</strong> Q18 <code>f[x₀,x₁] = <strong>0.6784</strong></code> → <strong>(d)</strong>; Q19 <code>f[x₁,x₂] = <strong>0.641</strong></code> → <strong>(a)</strong>; Q20 <code>f[x₀,x₁,x₂] = <strong>−0.374</strong></code> → <strong>(e) None of the above</strong>; Q7 <code>P₂(x)</code> → <strong>(e) None of the Above</strong> (distractors a–d accidentally used <code>cos x</code> table values <code>0.69671, −0.7342</code>!).</li>
</ul>`
      },
      {
        label: 'CA2 Take-Home (2026/2027)',
        q: `<p>Use the Explicit Midpoint Runge-Kutta method (Butcher Tableau <code>0 | 0 0; 1/2 | 1/2 0; | 0 1</code>) to approximate <code>y' = y² − y, y(0) = −1</code> with <code>h = 0.05</code> for <code>y(0.05), y(0.10), y(0.15), y(0.20), y(0.25), y(0.30)</code>.</p>`,
        a: `<p>Formulas: <code>Y₁ = y<sub>n</sub>² − y<sub>n</sub></code>, <code>y<sub>mid</sub> = y<sub>n</sub> + 0.025 Y₁</code>, <code>Y₂ = y<sub>mid</sub>² − y<sub>mid</sub></code>, <code>y<sub>n+1</sub> = y<sub>n</sub> + 0.05 Y₂</code>. Exact solution: <code>y(x) = 1 / (1 − 2e<sup>x</sup>)</code>.</p>
<div class="tablewrap"><table>
  <thead><tr><th><code>n</code></th><th><code>x<sub>n+1</sub></code></th><th><code>Y₁</code></th><th><code>y<sub>mid</sub></code></th><th><code>Y₂</code></th><th><code>y<sub>n+1</sub></code> (5 s.f.)</th><th>Exact <code>y(x<sub>n+1</sub>)</code></th><th><code>E<sub>a</sub></code></th></tr></thead>
  <tbody>
    <tr><td>0</td><td>0.05</td><td>2.0000</td><td>−0.95000</td><td>1.8525</td><td><strong>−0.90738</strong> (−0.907375)</td><td>−0.90699</td><td>0.00038023</td></tr>
    <tr><td>1</td><td>0.10</td><td>1.7307</td><td>−0.86411</td><td>1.6108</td><td><strong>−0.82684</strong> (−0.826836)</td><td>−0.82621</td><td>0.00062268</td></tr>
    <tr><td>2</td><td>0.15</td><td>1.5105</td><td>−0.78907</td><td>1.4117</td><td><strong>−0.75625</strong> (−0.756250)</td><td>−0.75548</td><td>0.00077389</td></tr>
    <tr><td>3</td><td>0.20</td><td>1.3282</td><td>−0.72305</td><td>1.2458</td><td><strong>−0.69396</strong> (−0.693958)</td><td>−0.69309</td><td>0.00086388</td></tr>
    <tr><td>4</td><td>0.25</td><td>1.1755</td><td>−0.66457</td><td>1.1062</td><td><strong>−0.63865</strong> (−0.638647)</td><td>−0.63773</td><td>0.00091245</td></tr>
    <tr><td>5</td><td>0.30</td><td>1.0465</td><td>−0.61248</td><td>0.98762</td><td><strong>−0.58927</strong> (−0.589266)</td><td>−0.58833</td><td>0.00093282</td></tr>
  </tbody>
</table></div>`
      }
    ]
  },
  {
    paper: 'Past C.A. 1 Papers (2025/2026 & 2024/2025 — pq CA1.pdf, Option B Script & pq CA1 24.pdf)',
    note: 'High-value MCQ traps that Prof. Muka grades strictly!',
    items: [
      {
        label: 'CA1 2025/2026 Key Traps',
        q: `<p>(1) Round <code>0.067005</code> to 4 s.f. (Q11). (2) Chop <code>4.095325</code> to 3 d.p. (Q12). (3) Compute <code>x + y</code> for <code>x = 5/7, y = 1/3</code> using 5-digit chopping arithmetic and find <code>E<sub>r</sub></code> &amp; <code>E<sub>a</sub></code> (Option B Q7, Q18). (4) For <code>10<sup>x</sup> + x − 4 = 0, x₀ = 0.5</code>, find <code>f'(x₀), x₁, x₂</code> (Option B Q10, Q14, Q19). (5) For <code>3x − e<sup>x</sup> = 0</code> on <code>[1, 2]</code>, find Regula-Falsi <code>x₁</code> and Bisection <code>m₂</code> (Option B Q13, Q15).</p>`,
        a: `<ul>
  <li><strong>(1) Symmetric Rounding Trap:</strong> <code>0.067005</code> → 4th s.f. is <code>0</code> (even!) and tail is exact <code>5</code> → Prof. Muka's Lecture Note Sec. 1.5 round-half-to-even gives <strong><code>0.06700</code> (option a)</strong>! (Student ticking <code>0.06701</code> was marked wrong on the graded script!)</li>
  <li><strong>(2) Chopping:</strong> <code>4.095325</code> chopped to 3 d.p. = <strong><code>4.095</code> (option d)</strong>.</li>
  <li><strong>(3) 5-Digit Chopping Addition Trap:</strong> <code>fl(5/7) = 0.71428</code>, <code>fl(1/3) = 0.33333</code>, sum <code>= 1.04761</code> (6 s.f.!) → MUST chop sum back to 5 s.f.: <strong><code>1.0476</code></strong>! Exact <code>22/21 = 1.04761905</code> ⇒ <code>E<sub>a</sub> = <strong>1.9048 × 10<sup>−5</sup></strong></code> (option b: <code>0.1900 × 10<sup>−4</sup></code>), <code>E<sub>r</sub> = <strong>1.8182 × 10<sup>−5</sup></strong></code> (option c: <code>0.18200 × 10<sup>−4</sup></code>)!</li>
  <li><strong>(4) Newton-Raphson on <code>10<sup>x</sup> + x − 4 = 0</code>:</strong> <code>f'(0.5) = 10<sup>0.5</sup> ln 10 + 1 = <strong>8.2814</strong></code> (<code>8.281413</code>); <code>x₁ = <strong>0.54078</strong></code> (<code>0.540781</code>); <code>x₂ = <strong>0.53918</strong></code> (<code>0.539184</code>).</li>
  <li><strong>(5) <code>3x − e<sup>x</sup> = 0</code> on <code>[1, 2]</code>:</strong> Regula-Falsi <code>x₁ = <strong>1.1686</strong></code> (<code>1.168615</code>, option a); Bisection <code>m₁ = 1.5</code> (<code>f &gt; 0</code>) → <code>[1.5, 2]</code> → <code>m₂ = <strong>1.7500</strong></code> (option b).</li>
</ul>`
      },
      {
        label: 'CA1 2024/2025 Taught Items',
        q: `<p>L1: <code>F(x) = x⁵ − 4.5x⁴ + 4.55x³ + 2.675x² − 3.3x − 1.4375, x₀ = −0.51</code> (exact <code>α = −0.5</code>). L2: Jacobi on 3×3 Hilbert matrix <code>a<sub>ij</sub> = 1/(i+j−1)</code>, <code>B = (2, −5, −11)<sup>T</sup></code>. L3: Gauss-Seidel on <code>6x₁ + 2x₂ + x₃ = −11, 3x₂ + x₃ = 2, x₁ + 2x₂ + 5x₃ = −5</code> (exact <code>(−2, 1, −1)<sup>T</sup></code>). Plus theory Q1, Q6, Q7, Q9, Q11.</p>`,
        a: `<ul>
  <li><strong>L1 (Q3, Q5, Q10, Q14, Q18):</strong> <code>F'(x<sub>n</sub>) = 5x<sub>n</sub>⁴ − 18x<sub>n</sub>³ + 13.65x<sub>n</sub>² + 5.35x<sub>n</sub> − 3.3</code> (Q14 b); <code>x₁ = −0.50503</code> (Q3 c/e); <code>E<sub>a</sub>(x₁) = 0.0050327</code> (Q10 a); <code>x₂ = −0.50252</code> (Q18 b); <code>E<sub>r</sub>(x₂) = 0.0050493</code> (Q5 d: <code>0.00505</code>).</li>
  <li><strong>L2 (Q2, Q4):</strong> <code>A = [[1, 1/2, 1/3], [1/2, 1/3, 1/4], [1/3, 1/4, 1/5]]</code> (Q4 d); <code>X<sup>(1)</sup> = (2, −15, −55)<sup>T</sup></code>; <code>x₂<sup>(2)</sup> = 93/4 = <strong>23.250</strong></code> (Q2 a).</li>
  <li><strong>L3 (Q13, Q15–17, Q19):</strong> <code>X<sup>(1)</sup> = (−1.8333, 0.66667, −0.90000)<sup>T</sup></code>; <code>X<sup>(2)</sup> = (−1.9056, 0.96667, −1.0056)<sup>T</sup></code>; <code>E<sub>a</sub> = (<strong>0.094444, 0.033333, 0.0055556</strong>)<sup>T</sup></code> (Q17 a).</li>
  <li><strong>Theory:</strong> Q1 <code>a₀</code> formula = (b); Q6 <code>a₁</code> formula = (a); Q7 <code>E<sub>a</sub> = |x − x*|</code> = (a); Q9 non-direct method = (d) Gauss-Seidel; Q11 non-curve-fitting method = (b) Bisection.</li>
</ul>`
      }
    ]
  },
  {
    paper: '2026/2027 Tutorial Sheet (0.2 - CSC317_QUESTIONS 2026 2027.pdf)',
    note: 'ALL computations verified in Python to 5 s.f. symmetric rounding · Q5 directly mirrors Compulsory Exam Q1(a) and Q6 mirrors Optional Exam Q2(b)!',
    items: [
      {
        label: 'Tut Q1 & Q2 (Roots)',
        q: `<p><strong>Q1 (Bisection, 4 iterations):</strong> (a) <code>x³ + x² + x + 7 = 0</code>; (b) <code>x³ − x − 4 = 0</code>; (c) <code>x = 3e<sup>−x</sup></code>; (d) <code>x tan x + 1 = 0</code>.<br>
<strong>Q2 (Newton-Raphson, 4 iterations, 5 d.p.):</strong> (a) <code>2x − 3 sin x − 5 = 0, x₀ = 2.2</code>; (b) <code>x³ + x² + 3x + 4 = 0, x₀ = −1.2</code>; (c) <code>x log<sub>10</sub> x − 1.2 = 0, x₀ = 2.5</code>; (d) <code>10<sup>x</sup> + x − 4 = 0, x₀ = 0.5</code>; (e) <code>x sin x + cos x = 0, x₀ = 2.6</code>; (f) <code>2x − log<sub>10</sub> x = 7, x₀ = 3</code>.</p>`,
        a: `<p><strong>Q1 (Bisection, 4th midpoint <code>m₄</code>):</strong></p>
<ul>
  <li>(a) Bracket <code>[−3, −2]</code>: <code>m₁ = −2.5, m₂ = −2.25, m₃ = −2.125, m₄ = <strong>−2.0625</strong></code> (<code>−2.063</code> to 3 d.p.).</li>
  <li>(b) Bracket <code>[1, 2]</code>: <code>m₁ = 1.5, m₂ = 1.75, m₃ = 1.875, m₄ = <strong>1.8125</strong></code> (<code>1.813</code> to 3 d.p.).</li>
  <li>(c) Bracket <code>[1, 2]</code>: <code>m₁ = 1.5, m₂ = 1.25, m₃ = 1.125, m₄ = <strong>1.0625</strong></code> (<code>1.063</code> to 3 d.p.).</li>
  <li>(d) Bracket <code>[2, 3]</code> (RAD!): <code>m₁ = 2.5, m₂ = 2.75, m₃ = 2.875, m₄ = <strong>2.8125</strong></code> (<code>2.813</code> to 3 d.p.).</li>
</ul>
<p><strong>Q2 (Newton-Raphson, 4th iterate <code>x₄</code> to 5 d.p.):</strong> (a) <code><strong>2.88324</strong></code>; (b) <code><strong>−1.22249</strong></code>; (c) <code><strong>2.74065</strong></code>; (d) <code><strong>0.53918</strong></code>; (e) <code><strong>2.79839</strong></code>; (f) <code><strong>3.78928</strong></code>.</p>`
      },
      {
        label: 'Tut Q3 & Q4 (Jacobi & GS)',
        q: `<p>Approximate <code>2x₁ + 2x₂ + 4x₃ = 2</code>, <code>−x₁ + 3x₂ + 4x₃ = 4</code>, <code>x₁ − 2x₂ − 3x₃ = 6</code> with <code>X<sup>(0)</sup> = (0, 0, 0)<sup>T</sup></code> (3 iterations, no row swap) by (Q3) Jacobi and (Q4) Gauss-Seidel.</p>`,
        a: `<ul>
  <li><strong>Q3 (Jacobi):</strong> <code>X<sup>(1)</sup> = (1.0000, 1.3333, −2.0000)</code>; <code>X<sup>(2)</sup> = (3.6667, 4.3333, −2.5556)</code>; <code>X<sup>(3)</sup> = <strong>(1.7778, 5.9630, −3.6667)</strong></code>.</li>
  <li><strong>Q4 (Gauss-Seidel):</strong> <code>X<sup>(1)</sup> = (1.0000, 1.6667, −2.7778)</code>; <code>X<sup>(2)</sup> = (4.8889, 6.6667, −4.8148)</code>; <code>X<sup>(3)</sup> = <strong>(3.9630, 9.0741, −6.7284)</strong></code>.</li>
</ul>`
      },
      {
        label: 'Tut Q5 (Exp Fit — Q1a Target!)',
        q: `<p>Find the best values of <code>a</code> and <code>b</code> in <code>y = ab<sup>x</sup></code> by least squares for <code>(2, 2.5), (5, 2.0), (10, 4.0), (14, 1.4), (20, 0.97)</code> (and estimate <code>y(8)</code>).</p>`,
        a: `<p>Linearize <code>Y = log<sub>10</sub> y = A + Bx</code> (<code>n = 5</code>): <code>∑x = 51</code>, <code>∑x² = 725</code>, <code>∑Y = 1.4339</code> (<code>1.43393</code>), <code>∑xY = 10.103</code> (<code>10.10287</code>). Solving <code>5A + 51B = 1.43393</code> and <code>51A + 725B = 10.10287</code> yields <code>A = 0.51206</code>, <code>B = −0.022086</code>. Back-transform: <strong><code>a = 10<sup>A</sup> = 3.2514</code></strong>, <strong><code>b = 10<sup>B</sup> = 0.95042</code></strong> → <code>y = 3.2514 (0.95042)<sup>x</sup></code>; at <code>x = 8</code>: <strong><code>y(8) = 2.1646</code></strong>. <em>(Lecture note typo <code>log<sub>10</sub>(2) = 0.310</code> gave <code>a = 3.2814, b = 0.9499</code>.)</em></p>`
      },
      {
        label: 'Tut Q6 (Heun RK2 — Q2b Target!)',
        q: `<p>Use the Runge-Kutta method with compact Butcher's Tableau <code>1 | 1</code> over <code>| 1/2  1/2</code> to compute <code>y₁</code> and <code>y₂</code> for <code>dy/dx = (y + x)/(y − x), 0 ≤ x ≤ 1, y(0) = 1</code> using <code>h = 0.1</code>.</p>`,
        a: `<p>Decodes to Heun's 2-stage RK: <code>Y₁ = f(x<sub>n</sub>, y<sub>n</sub>)</code>, <code>Y₂ = f(x<sub>n</sub> + h, y<sub>n</sub> + hY₁)</code>, <code>y<sub>n+1</sub> = y<sub>n</sub> + (h/2)(Y₁ + Y₂)</code>.</p>
<ul>
  <li><strong>Step 1 (<code>x = 0 → 0.1</code>):</strong> <code>Y₁ = 1.0000</code>, <code>Y₂ = f(0.1, 1.1) = 1.2000</code> ⇒ <strong><code>y₁ = 1.1100</code></strong> (exact <code>1.1100</code>, <code>E<sub>a</sub> = 4.9506 × 10<sup>−5</sup></code>).</li>
  <li><strong>Step 2 (<code>x = 0.1 → 0.2</code>):</strong> <code>Y₁ = f(0.1, 1.11) = 1.1980</code>, <code>Y₂ = f(0.2, 1.2298) = 1.3884</code> ⇒ <strong><code>y₂ = 1.2393</code></strong> (exact <code>1.2392</code>, <code>E<sub>a</sub> = 9.1715 × 10<sup>−5</sup></code>).</li>
</ul>`
      }
    ]
  }
]);
