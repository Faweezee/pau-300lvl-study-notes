setGuide('sen317', `
<h3 class="nb">Exam format, rules &amp; global precision mandate</h3>
<p><strong>PAU-SEN 317 Introduction to Numerical Analysis</strong> (Prof. Kingsley O. Muka) · Exam Date: <strong>Thu 17 Dec 2026, 12:00 – 2:00 pm</strong> (2 Hours).<br>
<strong>Structure:</strong> Answer <strong>THREE (3) questions total</strong> — <strong>Question 1 (Compulsory, 25 Marks)</strong> plus <strong>ANY TWO of Questions 2–5</strong>.<br>
<strong>Global Precision Rule:</strong> Report ALL numerical approximations to <strong>5 significant figures (5 s.f.) using symmetric rounding</strong> unless a question states otherwise. <em>(Note: exam blueprint predictions below are drawn from class syllabus coverage, Tutorial 2026/2027, CA 1/CA 2, and Feb 2025 / Feb 2026 past papers.)</em></p>

<h3 class="nb">Confirmed 2026/2027 exam blueprint &amp; strategic pairing guide</h3>
<div class="tablewrap"><table>
  <thead><tr><th>Q#</th><th>Weight</th><th>Topics Tested</th><th>Sub-parts &amp; Scoring Keys</th></tr></thead>
  <tbody>
    <tr><td><strong>Q1</strong></td><td><strong>COMPULSORY (25 mks)</strong></td><td><strong>N5</strong> Exponential Fit <code>y = ab<sup>x</sup></code> + <strong>N6</strong> Newton Divided Diff <code>P₂(x)</code></td><td><strong>(a)</strong> Linearize via <code>log<sub>10</sub> y = log<sub>10</sub> a + x log<sub>10</sub> b</code>, show full <code>x, y, Y, x², xY</code> table, solve normal equations, back-transform <code>a = 10<sup>A</sup>, b = 10<sup>B</sup></code>, predict <code>y(x*)</code>.<br><strong>(b)</strong> Build divided difference table cleanly (watch <code>x₂ − x₀</code>!), write <code>P₂(x)</code> from top diagonal, evaluate <code>P₂(x*)</code>.</td></tr>
    <tr><td><strong>Q2</strong></td><td>Optional</td><td><strong>N9</strong> Euler + Runge-Kutta + <strong>N1</strong> Absolute Error</td><td><strong>(a)</strong> Euler <code>y<sub>n+1</sub> = y<sub>n</sub> + h f(x<sub>n</sub>, y<sub>n</sub>)</code> + <code>E<sub>a</sub> = |y<sub>exact</sub> − y<sub>approx</sub>|</code>.<br><strong>(b)</strong> Decode Butcher Tableau (watch compact notation!), compute stages <code>Y<sub>r</sub></code> keeping 7–8 digits internally.</td></tr>
    <tr><td><strong>Q3</strong></td><td>Optional</td><td><strong>N3</strong> 2×2 Nonlinear Systems</td><td><strong>(a)</strong> Compute <code>X₁, X₂</code> via <code>J(X<sub>n</sub>)Y(X<sub>n</sub>) = F(X<sub>n</sub>)</code>, <code>X<sub>n+1</sub> = X<sub>n</sub> − Y(X<sub>n</sub>)</code>.<br><strong>(b)</strong> Evaluate Jacobian <code>J(X)</code> at given point (Row 1 = <code>f₁</code>, Row 2 = <code>f₂</code>!).</td></tr>
    <tr><td><strong>Q4</strong></td><td>Optional</td><td><strong>N4</strong> Jacobi &amp; Gauss-Seidel + <strong>N6</strong> Lagrange (deg ≤ 2)</td><td><strong>(a)</strong> Write exact summation formulas for BOTH Jacobi &amp; Gauss-Seidel.<br><strong>(b)</strong> Solve 3×3 system with Jacobi (check diagonal dominance; obey any "do not swap" note).<br><strong>(c)</strong> Lagrange <code>L₀, L₁, L₂</code> (check <code>∑ L<sub>k</sub> = 1</code>!) &amp; <code>P₂(x)</code>.</td></tr>
    <tr><td><strong>Q5</strong></td><td>Optional</td><td><strong>N7</strong> 3-Pt Diff + <strong>N8</strong> Trap/Simpson + <strong>N2</strong> Regula-Falsi</td><td><strong>(a)</strong> Midpoint &amp; Endpoint 3-pt formulas (divide by <code>2h</code>!), state midpoint beats endpoint.<br><strong>(b)</strong> Trapezoidal / Simpson's rule + Relative Error <code>E<sub>r</sub></code>.<br><strong>(c)</strong> Regula-Falsi (check <code>f(a)f(b) &lt; 0</code>, watch minus signs!).</td></tr>
  </tbody>
</table></div>

<div class="callout"><strong>Which 2 Optional Questions Should You Pair With Compulsory Q1?</strong>
<ul>
  <li><strong>Best Default Pair — Q5 + Q2 (or Q5 + Q4):</strong> <strong>Q5</strong> is split into three independent short problems (3-pt diff, Trap/Simpson, Regula-Falsi), so one arithmetic slip never ruins the whole question! Pair Q5 with <strong>Q2</strong> (Euler + RK is fresh from CA 2!) OR <strong>Q4</strong> (purely mechanical Jacobi + Lagrange with built-in <code>∑L<sub>k</sub> = 1</code> check!).</li>
  <li><strong>Fastest High-Ceiling Wildcard — Q3 (2×2 Nonlinear Systems):</strong> If you are rock-solid on partial derivatives and the 2×2 inverse shortcut, Q3 can be finished cleanly in 20 minutes — just double-check <code>J</code> isn't transposed and constants were moved to the LHS!</li>
</ul></div>

<h3 class="nb">Recommended 2-hour (120 min) exam time plan</h3>
<ol class="steps">
  <li><strong>Minutes 0 – 5:</strong> Switch calculator to <strong>RAD mode</strong> (if trig appears anywhere!), scan Q2–Q5, and pick your cleanest 2 optional questions before writing a single word.</li>
  <li><strong>Minutes 5 – 45 (40 mins):</strong> Nail <strong>Compulsory Q1 (25 Marks)</strong> — 22 mins on Q1(a) exponential fit (verify every table product twice!), 18 mins on Q1(b) Newton divided difference.</li>
  <li><strong>Minutes 45 – 78 (33 mins):</strong> Complete your <strong>First Optional Question</strong> (e.g., Q5 or Q2).</li>
  <li><strong>Minutes 78 – 110 (32 mins):</strong> Complete your <strong>Second Optional Question</strong> (e.g., Q2, Q4, or Q3).</li>
  <li><strong>Minutes 110 – 120 (10 mins):</strong> Final <strong>5 s.f. Symmetric Rounding &amp; Sanity Audit</strong> — check every final boxed answer has 5 s.f., check <code>∑ L<sub>k</sub> = 1</code>, check Regula-Falsi <code>x<sub>n+1</sub> ∈ (a<sub>n</sub>, b<sub>n</sub>)</code>, check <code>2h</code> in differentiation, and check <code>a = 10<sup>A</sup>, b = 10<sup>B</sup></code> back-transformation!</li>
</ol>

<h3 class="nb">5 s.f. symmetric rounding rules &amp; traps</h3>
<ul>
  <li><strong>Count from the FIRST NONZERO digit:</strong> <code>0.0045612</code> = 5 s.f.; <code>123.46</code> = 5 s.f.; <code>0.06700</code> = 4 s.f. (leading zeros don't count; trailing zeros after a decimal point DO count!).</li>
  <li><strong>Prof. Muka's Exact-Half Tie Rule (Sec. 1.5 &amp; CA 1 Q11):</strong> Discard digits after the <code>k</code>-th s.f. If discarded tail &lt; half a unit → keep <code>d<sub>k</sub></code>; if &gt; half a unit → round <code>d<sub>k</sub></code> up; if <em>exactly</em> half a unit (<code>5000…</code>) → <strong>leave <code>d<sub>k</sub></code> unchanged if EVEN, add 1 if ODD</strong> (round-half-to-even: <code>27.355 → 27.36</code>, <code>27.365 → 27.36</code>, <code>0.067005 → 0.06700</code>!).</li>
  <li><strong>Internal precision habit:</strong> Keep <strong>7–8 digits</strong> (or use calculator memory/<code>ANS</code>) during intermediate sums, determinants, and RK stages, then round reported results cleanly to <strong>5 s.f.</strong></li>
</ul>

<h3 class="nb">Prof. Muka's compact Butcher Tableau decoder (Exam Q2b)</h3>
<p>Prof. Muka frequently omits the all-zero top row <code>0 | 0  0</code> AND upper-right zeros! <strong>Rule:</strong> count the weights <code>b<sub>j</sub></code> below the horizontal line to know the number of stages <code>s</code>, then prepend <code>0 | 0 … 0</code> as Row 1 if it is missing:</p>
<div class="diagram">  Compact Tableau       Full Tableau            Decoded Method (Y₁ = f(x_n, y_n) ALWAYS!)
  ──────────────────    ───────────────────     ─────────────────────────────────────────────────────────
    1 │ 1                 0 │ 0   0             Heun's RK2: Y₂ = f(x_n + h, y_n + hY₁)
  ────┼────────           1 │ 1   0                         y_{n+1} = y_n + (h/2)(Y₁ + Y₂)
      │ 1/2  1/2        ────┼──────
                            │ 1/2 1/2

   2/3│ 2/3               0 │ 0   0             Ralston's RK2: Y₂ = f(x_n + (2/3)h, y_n + (2/3)hY₁)
  ────┼────────          2/3│ 2/3 0                            y_{n+1} = y_n + (h/4)(Y₁ + 3Y₂)
      │ 1/4  3/4        ────┼──────
                            │ 1/4 3/4

   1/2│ 1/2               0 │ 0   0             Midpoint RK2: Y₂ = f(x_n + h/2, y_n + (h/2)Y₁)
  ────┼────────          1/2│ 1/2 0                           y_{n+1} = y_n + h·Y₂
      │  0    1         ────┼──────
                            │  0   1</div>

<h3 class="nb">Master formula sheet (all 9 topics — last-day cheat sheet)</h3>
<div class="tablewrap"><table>
  <thead><tr><th>Topic</th><th>Must-Know Exact Formulas</th></tr></thead>
  <tbody>
    <tr><td><strong>N1 Errors</strong></td><td><code>E<sub>a</sub> = |x − x*|</code> · <code>E<sub>r</sub> = |x − x*| / |x|</code> (<code>x ≠ 0</code>) · <code>E<sub>p</sub> = E<sub>r</sub> × 100%</code> · Chop bound <code>b<sup>1−k</sup></code>, Round bound <code>(1/2)b<sup>1−k</sup></code> · <code>ΔW<sub>max</sub> = ∑|∂W/∂u<sub>i</sub>|Δu<sub>i</sub></code></td></tr>
    <tr><td><strong>N2 Roots</strong></td><td>IVT: <code>f(a)f(b) &lt; 0</code> · Bisection: <code>m = (a+b)/2</code> · <strong>Regula-Falsi:</strong> <code>x<sub>n+1</sub> = [a<sub>n</sub>f(b<sub>n</sub>) − b<sub>n</sub>f(a<sub>n</sub>)] / [f(b<sub>n</sub>) − f(a<sub>n</sub>)]</code> · Newton: <code>x<sub>n+1</sub> = x<sub>n</sub> − f(x<sub>n</sub>)/f'(x<sub>n</sub>)</code></td></tr>
    <tr><td><strong>N3 2×2 Systems</strong></td><td><code>J<sub>ij</sub> = ∂f<sub>i</sub>/∂x<sub>j</sub></code> · Solve <code>J(X<sub>n</sub>)Y(X<sub>n</sub>) = F(X<sub>n</sub>)</code> → <code>X<sub>n+1</sub> = X<sub>n</sub> − Y(X<sub>n</sub>)</code> · 2×2 inverse: <code>(1/(ad−bc))[[d, −b], [−c, a]]</code></td></tr>
    <tr><td><strong>N4 Linear Iter.</strong></td><td>SDD: <code>|a<sub>ii</sub>| &gt; ∑<sub>j≠i</sub>|a<sub>ij</sub>|</code> · <strong>Jacobi:</strong> <code>x<sub>i</sub><sup>(k+1)</sup> = (1/a<sub>ii</sub>)(b<sub>i</sub> − ∑<sub>j≠i</sub> a<sub>ij</sub> x<sub>j</sub><sup>(k)</sup>)</code> · <strong>Gauss-Seidel:</strong> <code>x<sub>i</sub><sup>(k+1)</sup> = (1/a<sub>ii</sub>)(b<sub>i</sub> − ∑<sub>j=1</sub><sup>i−1</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k+1)</sup> − ∑<sub>j=i+1</sub><sup>n</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k)</sup>)</code></td></tr>
    <tr><td><strong>N5 Least Sq.</strong></td><td><strong>Exp <code>y = ab<sup>x</sup></code>:</strong> <code>Y = log<sub>10</sub> y = A + Bx</code> → <code>nA + B∑x = ∑Y</code>, <code>A∑x + B∑x² = ∑xY</code> → <code>a = 10<sup>A</sup>, b = 10<sup>B</sup></code> · Power <code>y = ax<sup>b</sup></code>: <code>X = log<sub>10</sub> x, Y = log<sub>10</sub> y, a = 10<sup>A</sup></code></td></tr>
    <tr><td><strong>N6 Interp.</strong></td><td><strong>Newton <code>P₂</code>:</strong> <code>f[x₀] + f[x₀,x₁](x−x₀) + f[x₀,x₁,x₂](x−x₀)(x−x₁)</code> (<code>f[x₀,x₁,x₂] = (f[x₁,x₂]−f[x₀,x₁])/(x₂−x₀)</code>) · <strong>Lagrange:</strong> <code>L<sub>k</sub> = ∏<sub>j≠k</sub>(x−x<sub>j</sub>)/(x<sub>k</sub>−x<sub>j</sub>)</code>, check <code>∑L<sub>k</sub> = 1</code></td></tr>
    <tr><td><strong>N7 Diff.</strong></td><td><strong>3-pt Midpoint:</strong> <code>[f(x₀+h) − f(x₀−h)] / (2h)</code> (error <code>−h²f'''/6</code>) · <strong>3-pt Endpoint:</strong> <code>[−3f(x₀) + 4f(x₀+h) − f(x₀+2h)] / (2h)</code> (error <code>+h²f'''/3</code>; flip <code>h → −h</code> at right edge)</td></tr>
    <tr><td><strong>N8 Integ.</strong></td><td><strong>Trapezoidal:</strong> <code>(h/2)[f(x₀) + 2∑f(x<sub>i</sub>) + f(x<sub>n</sub>)]</code> (default <code>n=1, h=b−a</code>) · <strong>Simpson's 1/3 (even <code>n</code>!):</strong> <code>(h/3)[f(x₀) + 4∑<sub>odd</sub> + 2∑<sub>even</sub> + f(x<sub>n</sub>)]</code> (default <code>n=2, h=(b−a)/2</code>; exact for cubics)</td></tr>
    <tr><td><strong>N9 ODEs</strong></td><td><strong>Euler:</strong> <code>y<sub>n+1</sub> = y<sub>n</sub> + h f(x<sub>n</sub>, y<sub>n</sub>)</code> · <strong>RK:</strong> <code>y<sub>n+1</sub> = y<sub>n</sub> + h∑b<sub>j</sub>Y<sub>j</sub></code>, <code>Y<sub>r</sub> = f(x<sub>n</sub>+c<sub>r</sub>h, y<sub>n</sub>+h∑a<sub>rj</sub>Y<sub>j</sub>)</code> · <strong>RK4:</strong> <code>(h/6)(Y₁ + 2Y₂ + 2Y₃ + Y₄)</code> · 2nd-order: <code>y₁ = y, y₂ = y'</code></td></tr>
  </tbody>
</table></div>

<h3 class="nb">Untaught sections of the lecture note (SKIP for exam!)</h3>
<ul>
  <li><strong>Direct Linear Solvers (Sec. 3.1–3.2):</strong> Gaussian Elimination, LU decomposition, Cramer's rule, Matrix Inversion.</li>
  <li><strong>Continuous Least Squares (second Sec. 4.5):</strong> Integral-based least squares.</li>
  <li><strong>Linear Multistep Methods (after Sec. 7.0 RK Ex. 2):</strong> Adams-Bashforth, Adams-Moulton, BDF, Dahlquist Barrier.</li>
  <li><strong>PDEs (Sec. 8.0), Eigenvalue Problems (Sec. 9.0–9.6, Faddeev-Leverrier), and Optimization Methods.</strong></li>
</ul>

<h3 class="nb">Verified lecture-note &amp; past-paper typo watchlist</h3>
<p>Do NOT be confused when revising from the raw lecture note — these verified typos are corrected throughout our study notes:</p>
<ul>
  <li><strong>Sec. 1.4:</strong> Prints <code>π = 3.142857…</code> (that's <code>22/7</code>, not <code>3.14159265…</code>).</li>
  <li><strong>Sec. 2.11:</strong> Misprints Regula-Falsi with PLUS signs <code>(af(b)+bf(a))/(f(a)+f(b))</code>; true formula has MINUS signs!</li>
  <li><strong>Sec. 4.3 Quadratic Ex. (Feb 2026 Q1a):</strong> Misprints <code>0.15 × 1.004</code> as <code>1.1506</code> (+1.0 error in <code>∑xy</code>).</li>
  <li><strong>Sec. 4.5 Exponential Ex. (Tut Q5):</strong> Misprints <code>log<sub>10</sub>(2.0) = 0.310</code> instead of <code>0.30103</code>.</li>
  <li><strong>Sec. 5.0:</strong> Prints <code>1/1.8 = 0.5</code>, <code>+h/3 f'''</code> (missing <code>²</code>), and <code>f(2.2) = 19.885030</code> (should be <code>19.855030</code>).</li>
  <li><strong>Sec. 7.0:</strong> Classical RK4 misprints <code>3Y₃</code> instead of <code>2Y₃</code> (under wrong heading "Three-Stage"); 3-stage RK omits <code>h</code> on <code>−hY₁</code>; Euler table <code>h = 0.05</code> at <code>x = 0.5</code> copies <code>1.6875555</code> instead of <code>1.706570</code>; Midpoint RK2 Ex. 1 drops digit <code>5</code> in <code>−0.696952</code>.</li>
</ul>
`);
