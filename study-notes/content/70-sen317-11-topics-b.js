addTopics('sen317', [
{
  id: 'N3',
  title: 'Systems of nonlinear equations: Jacobian matrix J(X) and 2D Newton-Raphson method',
  short: 'Nonlinear Systems',
  meta: 'Taught Topic 4 · Lecture Note Sec. 10.0 · 3 - System of Nonlinear Equation.pdf · Exam Q3 Focus',
  difficulty: 3,
  exam: 'Q3 (Full Question)',
  sections: [
    {
      kind: 'idea',
      html: `<strong>Optional Exam Q3 (Full Question) — safe to skip if focusing on Q1, Q2, Q4, Q5!</strong> Compute the 2×2 Jacobian matrix <code>J(X)</code> and two Newton-Raphson iterations (<code>X₁, X₂</code>) for a 2×2 nonlinear system to 5 s.f.`
    },
    {
      kind: 'def',
      h: 'Exact Formulas & Rules to Memorize',
      html: `<p><strong>Homogeneous System (Sec. 10.0 Eq. 10.1):</strong> Rewrite as <code>F(X) = [f₁(x₁, x₂), f₂(x₁, x₂)]<sup>T</sup> = 0</code> (move ALL RHS constants/terms to the LHS).</p>
<div class="callout"><strong>1. 2×2 Jacobian Matrix <code>J(X)</code> (Eq. 10.3 — Row = function, Column = variable):</strong><br>
<code>J(x₁, x₂) = [[ ∂f₁/∂x₁, &nbsp; ∂f₁/∂x₂ ], &nbsp; [ ∂f₂/∂x₁, &nbsp; ∂f₂/∂x₂ ]]</code> &nbsp; (requires <code>det(J) ≠ 0</code>)<br><br>
<strong>2. Prof. Muka's Canonical Iteration (Sec. 10.0):</strong><br>
Step A — Solve linear system: &nbsp; <code>J(X<sub>n</sub>) Y(X<sub>n</sub>) = F(X<sub>n</sub>)</code><br>
Step B — Update iterate: &nbsp; <code>X<sub>n+1</sub> = X<sub>n</sub> − Y(X<sub>n</sub>)</code> &nbsp; (equivalently <code>X<sub>n</sub> − J<sup>−1</sup>(X<sub>n</sub>)F(X<sub>n</sub>)</code>)<br><br>
<strong>3. 2×2 Linear Solver Shortcut (<code>J = [[a, b], [c, d]]</code>, <code>F = [f₁, f₂]<sup>T</sup></code>, <code>det = ad − bc</code>):</strong><br>
<code>y₁ = (d·f₁ − b·f₂) / det</code>, &nbsp;&nbsp; <code>y₂ = (−c·f₁ + a·f₂) / det</code></div>
<p><strong>Symbols:</strong> <code>X<sub>n</sub> = [x₁<sup>(n)</sup>, x₂<sup>(n)</sup>]<sup>T</sup></code> = current iterate; <code>F(X<sub>n</sub>)</code> = residual vector; <code>Y(X<sub>n</sub>) = [y₁, y₂]<sup>T</sup></code> = correction vector subtracted from <code>X<sub>n</sub></code>.</p>`
    },
    {
      h: 'Step-by-Step Solving Recipe (Pure Math)',
      html: `<ol class="steps">
  <li><strong>Rewrite BOTH equations as <code>f₁ = 0</code> and <code>f₂ = 0</code>:</strong> Move every RHS constant to the left (e.g. <code>= 12</code> → <code>− 12 = 0</code>). Set calculator to <strong>RAD</strong> mode if trig appears.</li>
  <li><strong>Compute all 4 partial derivatives and assemble <code>J(X)</code>:</strong> Row 1 = partials of <code>f₁</code> w.r.t. <code>x₁, x₂</code>; Row 2 = partials of <code>f₂</code> w.r.t. <code>x₁, x₂</code>. Never transpose!</li>
  <li><strong>Iteration 1 (<code>n = 0</code> at <code>X₀</code>):</strong> Evaluate <code>F(X₀)</code> and <code>J(X₀)</code>. Check <code>det = ad − bc ≠ 0</code>. Solve <code>J(X₀)Y(X₀) = F(X₀)</code> by direct substitution (if a 0 entry appears) or the 2×2 shortcut.</li>
  <li><strong>Subtract to get <code>X₁</code>:</strong> <code>X₁ = X₀ − Y(X₀)</code> (watch double negatives!).</li>
  <li><strong>Iteration 2 (<code>n = 1</code> at <code>X₁</code>):</strong> Re-evaluate BOTH <code>F(X₁)</code> and <code>J(X₁)</code> at <code>X₁</code>, solve <code>J(X₁)Y(X₁) = F(X₁)</code>, compute <code>X₂ = X₁ − Y(X₁)</code>, and report to <strong>5 s.f. symmetric rounding</strong>.</li>
</ol>
<div class="warn"><span class="tag w">Three Slide/Note Typos in Sec. 10.0 &amp; 3 - System of Nonlinear Equation.pdf</span>
<ul>
  <li><strong>Sec. 10.0 problem statement:</strong> Prints <code>− 5x₂²</code> (accidental square), whereas the solution AND Feb 2026 Q5 use <code>− 5x₂</code>.</li>
  <li><strong>Slide p. 5:</strong> Misprints bottom-right entry of <code>J(x)</code> as <code>df₂/dx₁</code> instead of <code>df₂/dx₂</code> (p. 6 correctly uses <code>df₂/dx₂ = x₁x₂ − 5</code>).</li>
  <li><strong>Slide p. 9–10:</strong> Prints <code>4(44/25)²</code> instead of <code>4(2/5)²</code> in <code>F(X₁)</code> and stray minus signs on <code>X₁ = (−2/5, −44/25)</code>, though the actual evaluated numbers <code>884/625</code> and <code>(0.49589, 1.9834)</code> use the correct positive values!</li>
</ul></div>`
    },
    {
      h: 'Worked example 1 (Exam Q3 / Feb 2026 Q5 / Lecture Note Sec. 10.0): complete 2-iteration trace',
      html: `<p><strong>Problem (Feb 2026 Exam Q5 — 21⅔ Marks):</strong> Compute <code>X₁</code> and <code>X₂</code> using Newton-Raphson's method for the nonlinear system with initial guess <code>X₀ = (0, 0)<sup>T</sup></code>:</p>
<p><code>f₁(x₁, x₂) = 4x₁² − 20x₁ + (1/4)x₂² + 8 = 0</code><br>
<code>f₂(x₁, x₂) = (1/2)x₁x₂² + 2x₁ − 5x₂ + 8 = 0</code></p>
<p><strong>Step 1 — Symbolic Jacobian <code>J(X)</code>:</strong></p>
<ul>
  <li><code>∂f₁/∂x₁ = 8x₁ − 20</code>, &nbsp; <code>∂f₁/∂x₂ = (1/2)x₂</code></li>
  <li><code>∂f₂/∂x₁ = (1/2)x₂² + 2</code>, &nbsp; <code>∂f₂/∂x₂ = x₁x₂ − 5</code></li>
</ul>
<div class="diagram">J(x₁, x₂) = ┌   8x₁ − 20       (1/2)x₂   ┐
            └ (1/2)x₂² + 2     x₁x₂ − 5  ┘</div>
<p><strong>Step 2 — Iteration 1 (<code>n = 0</code>, at <code>X₀ = [0, 0]<sup>T</sup></code>):</strong></p>
<ul>
  <li><code>F(X₀) = [8, 8]<sup>T</sup></code>.</li>
  <li><code>J(X₀) = [[−20, 0], [2, −5]]</code> (lower triangular — super easy to solve!).</li>
  <li>Solve <code>J(X₀)Y(X₀) = F(X₀)</code>:
    <br>Row 1: <code>−20y₁ = 8 ⇒ y₁ = −2/5 = −0.40000</code>.
    <br>Row 2: <code>2(−0.4) − 5y₂ = 8 ⇒ −5y₂ = 8.8 ⇒ y₂ = −44/25 = −1.7600</code>.</li>
  <li>Update <code>X₁ = X₀ − Y(X₀) = [0, 0]<sup>T</sup> − [−0.4, −1.76]<sup>T</sup> = <strong>[0.40000, 1.7600]<sup>T</sup></strong></code> (exact fractions <code>[2/5, 44/25]<sup>T</sup></code>).</li>
</ul>
<p><strong>Step 3 — Iteration 2 (<code>n = 1</code>, at <code>X₁ = [0.40000, 1.7600]<sup>T</sup></code>):</strong></p>
<ul>
  <li>Evaluate <code>F(X₁)</code>:
    <br><code>f₁(0.4, 1.76) = 4(0.16) − 20(0.4) + 0.25(3.0976) + 8 = 0.64 − 8 + 0.7744 + 8 = <strong>1.4144</strong></code> (<code>884/625</code>)
    <br><code>f₂(0.4, 1.76) = 0.5(0.4)(3.0976) + 2(0.4) − 5(1.76) + 8 = 0.61952 + 0.8 − 8.8 + 8 = <strong>0.61952</strong></code> (<code>1936/3125</code>)</li>
  <li>Evaluate <code>J(X₁)</code>:
    <br><code>J₁₁ = 8(0.4) − 20 = −16.800</code> (<code>−84/5</code>), &nbsp; <code>J₁₂ = 0.5(1.76) = 0.88000</code> (<code>22/25</code>)
    <br><code>J₂₁ = 0.5(3.0976) + 2 = 3.5488</code> (<code>2218/625</code>), &nbsp; <code>J₂₂ = (0.4)(1.76) − 5 = −4.2960</code> (<code>−537/125</code>)</li>
  <li>Compute determinant: <code>det(J(X₁)) = (−16.8)(−4.296) − (0.88)(3.5488) = 72.1728 − 3.122944 = <strong>69.049856</strong></code> (<code>69.050</code>).</li>
  <li>Solve <code>J(X₁)Y(X₁) = F(X₁)</code> via 2×2 shortcut:
    <br><code>y₁ = [(−4.296)(1.4144) − (0.88)(0.61952)] / 69.049856 = (−6.0762624 − 0.5451776) / 69.049856 = −6.62144 / 69.049856 = <strong>−0.095894</strong></code>
    <br><code>y₂ = [−(3.5488)(1.4144) + (−16.8)(0.61952)] / 69.049856 = (−5.0194227 − 10.407936) / 69.049856 = −15.427359 / 69.049856 = <strong>−0.22342</strong></code></li>
  <li>Update <code>X₂ = X₁ − Y(X₁)</code>:
    <br><code>x₁<sup>(2)</sup> = 0.40000 − (−0.0958936) = <strong>0.49589</strong></code>
    <br><code>x₂<sup>(2)</sup> = 1.7600 − (−0.2234235) = <strong>1.9834</strong></code></li>
</ul>
<div class="ok"><strong>Summary check:</strong> Exact root is <code>(0.5, 2.0)</code>! One more step gives <code>X₃ = (0.49999, 1.9999)</code> — textbook quadratic convergence verified in Python!</div>`
    },
    {
      h: 'Worked example 2 (CA 2 Jan 2026 & Lecture Note Sec. 10.0 Ex. 1): transcendental 2×2 nonlinear system',
      html: `<p><strong>Problem (CA 2 Q3, Q14, Q15 &amp; Lecture Note Sec. 10.0 Ex. 1):</strong> Given the system with initial guess <code>X₀ = (0, 0)<sup>T</sup></code> (use radians):</p>
<p><code>f₁(x₁, x₂) = sin(πx₁x₂) − 2x₂ − x₁ = 0</code><br>
<code>f₂(x₁, x₂) = ((4π − 1) / (4π))(e<sup>2x₁</sup> − e) + 4ex₂² − 2ex₁ = 0</code></p>
<p>(a) Derive <code>J(X)</code>; (b) evaluate <code>J(X₀)</code> and <code>F(X₀)</code>; (c) compute <code>X₁</code> and <code>X₂</code> to 5 s.f.</p>
<ol class="steps">
  <li><strong>Symbolic Jacobian <code>J(X)</code> (using chain rule on <code>sin(πx₁x₂)</code> and <code>e<sup>2x₁</sup></code>):</strong>
    <ul>
      <li><code>∂f₁/∂x₁ = πx₂ cos(πx₁x₂) − 1</code>, &nbsp; <code>∂f₁/∂x₂ = πx₁ cos(πx₁x₂) − 2</code></li>
      <li><code>∂f₂/∂x₁ = 2 · ((4π − 1) / (4π)) e<sup>2x₁</sup> − 2e = ((4π − 1) / (2π)) e<sup>2x₁</sup> − 2e</code>, &nbsp; <code>∂f₂/∂x₂ = 8ex₂</code></li>
    </ul>
    <p>(Matches CA 2 Q3 option d!)</p>
  </li>
  <li><strong>Evaluate at <code>X₀ = (0, 0)<sup>T</sup></code>:</strong>
    <ul>
      <li><code>f₁(0, 0) = sin(0) − 0 − 0 = 0</code>.</li>
      <li><code>f₂(0, 0) = ((4π − 1)/(4π))(1 − e) + 0 − 0 = 0.92042253 × (−1.7182818) = <strong>−1.5815</strong></code> (matches CA 2 Q15 option a!).</li>
      <li><code>J(X₀) = [[−1, −2], [(4π − 1)/(2π) − 2e, 0]] = [[−1.0000, −2.0000], [−3.5957, 0]]</code> (matches CA 2 Q14 option d!).</li>
    </ul>
  </li>
  <li><strong>Iteration 1 (<code>X₁</code>):</strong>
    <br>Solve <code>J(X₀)Y(X₀) = F(X₀)</code>:
    <br>Row 2 immediately gives <code>−3.5957186 y₁ = −1.5815453 ⇒ y₁ = <strong>0.43984</strong></code>.
    <br>Row 1 gives <code>−y₁ − 2y₂ = 0 ⇒ y₂ = −y₁/2 = <strong>−0.21992</strong></code>.
    <br>Update: <code>X₁ = [0, 0]<sup>T</sup> − [0.43984, −0.21992]<sup>T</sup> = <strong>[−0.43984, 0.21992]<sup>T</sup></strong></code>.</li>
  <li><strong>Iteration 2 (<code>X₂</code>):</strong>
    <br>At <code>X₁ = (−0.43984, 0.21992)</code> (radians: <code>πx₁x₂ = −0.30389</code>, <code>sin = −0.29923</code>, <code>cos = 0.95418</code>):
    <br><code>F(X₁) = [−0.29923, 0.79703]<sup>T</sup></code>, &nbsp; <code>J(X₁) = [[−0.34076, −3.3185], [−4.6728, 4.7824]]</code>, &nbsp; <code>det = −17.136</code>.
    <br>Solving <code>J(X₁)Y(X₁) = F(X₁)</code> gives <code>Y(X₁) = [−0.070838, 0.097445]<sup>T</sup></code>.
    <br>Update: <code>X₂ = X₁ − Y(X₁) = <strong>[−0.36900, 0.12248]<sup>T</sup></strong></code>.</li>
</ol>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Transposing <code>J(X)</code>:</strong> Row 1 MUST be partials of <code>f₁</code> (<code>∂f₁/∂x₁, ∂f₁/∂x₂</code>); Row 2 MUST be partials of <code>f₂</code>.</li>
  <li><strong>Forgetting to move RHS constants to LHS:</strong> For <code>x₁(1 − x₁) + 4x₂ = 12</code>, <code>f₁(0, 0) = −12</code> (NOT <code>+12</code>!).</li>
  <li><strong>Sign error on update:</strong> Solving <code>J·Y = +F</code> requires <strong>subtracting</strong> <code>X<sub>n+1</sub> = X<sub>n</sub> − Y</code> (watch double negatives!).</li>
  <li><strong>Reusing <code>J(X₀)</code> at iteration 2:</strong> You MUST recompute BOTH <code>F(X₁)</code> and <code>J(X₁)</code> at <code>X₁</code>.</li>
  <li><strong>Chain/product rule slips:</strong> <code>∂/∂x₁[sin(πx₁x₂)] = πx₂ cos(πx₁x₂)</code> (in <strong>RAD</strong> mode!); <code>∂/∂x₂[(1/2)x₁x₂²] = x₁x₂</code>.</li>
</ul>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<ul>
  <li><strong>Optional Exam Q3 (skip if doing Q1, Q2, Q4, Q5):</strong> Compute <code>X₁, X₂</code> from <code>X₀</code> and evaluate <code>J(X)</code> at a given point.</li>
  <li><strong>Full-mark layout:</strong> Rewrite as <code>f₁ = 0, f₂ = 0</code>, list all 4 partials, state <code>J(X<sub>n</sub>)Y(X<sub>n</sub>) = F(X<sub>n</sub>)</code> and <code>X<sub>n+1</sub> = X<sub>n</sub> − Y(X<sub>n</sub>)</code>, and show every numerical vector/matrix clearly.</li>
  <li><strong>Calculator sanity check &amp; 5 s.f.:</strong> Verify <code>det(J) ≠ 0</code> and check that <code>|F(X₂)|</code> shrinks toward zero; report final components to <strong>5 s.f. symmetric rounding</strong>.</li>
</ul>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'Why does Prof. Muka rewrite X_{n+1} = X_n − J⁻¹(X_n)F(X_n) as solving J(X_n)Y(X_n) = F(X_n) followed by X_{n+1} = X_n − Y(X_n)?',
      a: `<p>Computing the explicit matrix inverse <code>J<sup>−1</sup>(X<sub>n</sub>)</code> is computationally expensive (roughly 3× the arithmetic operations of solving a linear system for general <code>d × d</code> matrices) and introduces more round-off error, especially when <code>J</code> is nearly singular. Defining <code>Y(X<sub>n</sub>) = J<sup>−1</sup>(X<sub>n</sub>)F(X<sub>n</sub>)</code> converts the matrix inversion into solving the linear system <code>J(X<sub>n</sub>)Y(X<sub>n</sub>) = F(X<sub>n</sub>)</code> directly by substitution or elimination, which is faster, cleaner, and numerically more stable.</p>`
    },
    {
      kind: 'Understanding',
      q: 'What condition must the Jacobian matrix J(X_n) satisfy at every iteration of Newton\'s method, and what happens geometrically if this condition fails?',
      a: `<p>The Jacobian <code>J(X<sub>n</sub>)</code> must be <strong>nonsingular</strong> (invertible), meaning its determinant is nonzero: <code>det(J(X<sub>n</sub>)) ≠ 0</code>. Geometrically, in 2D, the two rows of <code>J(X<sub>n</sub>)</code> are the normal gradient vectors of the tangent planes to <code>f₁ = 0</code> and <code>f₂ = 0</code>. If <code>det(J) = 0</code>, the two tangent lines/planes are parallel (or one surface is flat), so they have no unique intersection point and the linear system <code>J(X<sub>n</sub>)Y = F(X<sub>n</sub>)</code> fails — the exact multivariate analogue of hitting <code>f'(x<sub>n</sub>) = 0</code> in 1D Newton-Raphson.</p>`
    },
    {
      kind: 'Application',
      q: '(CA1 Option B Q4 & Q6 / Lecture Note Sec. 10.0 Ex. 2) For x₁(1 − x₁) + 4x₂ = 12 and (x₁ − 2)² + (2x₂ − 3)² = 25 with X₀ = (0, 0)^T, find J(X), J(X₀), X₁, and X₂ to 5 s.f.',
      a: `<p>Rewrite as <code>f₁ = x₁ − x₁² + 4x₂ − 12 = 0</code> and <code>f₂ = (x₁ − 2)² + (2x₂ − 3)² − 25 = 0</code>.</p>
<ul>
  <li><strong>Symbolic Jacobian:</strong> <code>∂f₁/∂x₁ = 1 − 2x₁</code>, <code>∂f₁/∂x₂ = 4</code>, <code>∂f₂/∂x₁ = 2(x₁ − 2) = 2x₁ − 4</code>, <code>∂f₂/∂x₂ = 4(2x₂ − 3) = 8x₂ − 12</code>. So <code>J(X) = [[1 − 2x₁, 4], [2x₁ − 4, 8x₂ − 12]]</code>.</li>
  <li><strong>At <code>X₀ = (0, 0)</code>:</strong> <code>J(X₀) = [[1, 4], [−4, −12]]</code> (<code>det = −12 − (−16) = 4</code>), <code>F(X₀) = [−12, 4 + 9 − 25]<sup>T</sup> = [−12, −12]<sup>T</sup></code>.</li>
  <li><strong><code>X₁</code>:</strong> <code>y₁ = [(−12)(−12) − 4(−12)] / 4 = 192/4 = 48</code>; <code>y₂ = [−(−4)(−12) + 1(−12)] / 4 = −60/4 = −15</code>. Thus <code>X₁ = [0, 0]<sup>T</sup> − [48, −15]<sup>T</sup> = <strong>[−48.000, 15.000]<sup>T</sup></strong></code>.</li>
  <li><strong><code>X₂</code>:</strong> At <code>(−48, 15)</code>: <code>F(X₁) = [−2304.0, 3204.0]<sup>T</sup></code>, <code>J(X₁) = [[97, 4], [−100, 108]]</code> (<code>det = 10876</code>), <code>Y(X₁) = [−24.057, 7.3913]<sup>T</sup></code> → <code>X₂ = <strong>[−23.943, 7.6087]<sup>T</sup></strong></code>.</li>
</ul>`
    },
    {
      kind: 'Application',
      q: 'Check by direct substitution whether (0.5, 2.0) is an exact root of Feb 2026 Q5: 4x₁² − 20x₁ + (1/4)x₂² + 8 = 0 and (1/2)x₁x₂² + 2x₁ − 5x₂ + 8 = 0, and compute the exact Jacobian J(0.5, 2.0).',
      a: `<p>Substitute <code>x₁ = 0.5, x₂ = 2.0</code>:</p>
<ul>
  <li><code>f₁(0.5, 2.0) = 4(0.25) − 20(0.5) + 0.25(4) + 8 = 1 − 10 + 1 + 8 = 0</code> ✓</li>
  <li><code>f₂(0.5, 2.0) = 0.5(0.5)(4) + 2(0.5) − 5(2) + 8 = 1 + 1 − 10 + 8 = 0</code> ✓</li>
</ul>
<p>So <code>(0.5, 2.0)</code> is indeed an exact root! Evaluating <code>J(0.5, 2.0) = [[8(0.5) − 20, 0.5(2)], [0.5(4) + 2, (0.5)(2) − 5]] = <strong>[[−16, 1], [4, −4]]</strong></code>, with <code>det(J) = (−16)(−4) − (1)(4) = 60 ≠ 0</code> — confirming it is a simple root where Newton's method achieves quadratic convergence.</p>`
    },
    {
      kind: 'Exam style',
      marks: 8,
      q: 'Compute one Newton-Raphson iteration X₁ for the system x₁² + x₂² = 5 and x₁ − x₂ = 1 starting from X₀ = (1, 1)^T. Report to 5 s.f.',
      a: `<p>Rewrite in homogeneous form: <code>f₁(x₁, x₂) = x₁² + x₂² − 5 = 0</code>, <code>f₂(x₁, x₂) = x₁ − x₂ − 1 = 0</code>.</p>
<ul>
  <li><strong>Jacobian:</strong> <code>J(x₁, x₂) = [[2x₁, 2x₂], [1, −1]]</code>.</li>
  <li><strong>At <code>X₀ = (1, 1)<sup>T</sup></code>:</strong> <code>F(X₀) = [1 + 1 − 5, 1 − 1 − 1]<sup>T</sup> = [−3, −1]<sup>T</sup></code>; <code>J(X₀) = [[2, 2], [1, −1]]</code>, <code>det = 2(−1) − 2(1) = −4 ≠ 0</code>.</li>
  <li><strong>Solve <code>J(X₀)Y(X₀) = F(X₀)</code>:</strong> <code>2y₁ + 2y₂ = −3</code> and <code>y₁ − y₂ = −1</code>. Divide eq. 1 by 2: <code>y₁ + y₂ = −1.5</code>. Adding the two equations: <code>2y₁ = −2.5 ⇒ y₁ = −1.2500</code>; then <code>y₂ = y₁ + 1 = −0.25000</code>.</li>
  <li><strong>Update:</strong> <code>X₁ = [1, 1]<sup>T</sup> − [−1.25, −0.25]<sup>T</sup> = <strong>[2.2500, 1.2500]<sup>T</sup></strong></code> (note exact root is <code>(2, 1)</code> — one iteration already moves right next to it!).</li>
</ul>`
    },
    {
      kind: 'Tricky',
      q: 'In CA1 Option B Q6, why was "(e) None of the above" the right answer for J(X) of x₁(1−x₁) + 4x₂ = 12, (x₁−2)² + (2x₂−3)² = 25 even though option (d) contained all four correct partial derivatives?',
      a: `<p>Option (d) printed <code>[[1 − 2x₁, 2x₁ − 4], [4, 8x₂ − 12]]</code> — that is the <strong>transpose <code>J(X)<sup>T</sup></code></strong>! The partial derivative <code>∂f₁/∂x₂ = 4</code> belongs in Row 1, Column 2, and <code>∂f₂/∂x₁ = 2x₁ − 4</code> belongs in Row 2, Column 1. Because option (d) swapped the off-diagonal entries, it was NOT <code>J(X)</code>, making <code>(e) None of the above</code> the only mathematically correct choice. Always verify row = function index, column = variable index!</p>`
    }
  ]
},
{
  id: 'N4',
  title: 'Iterative methods for linear systems: diagonal dominance, Jacobi & Gauss-Seidel formulas and tables',
  short: 'Jacobi & Gauss-Seidel',
  meta: 'Taught Topic 5 · Lecture Note Sec. 3.3–3.4 · Exam Q4(a)–(b) Focus',
  difficulty: 2,
  exam: 'Q4(a)–(b) Formulas & Solve',
  sections: [
    {
      kind: 'idea',
      html: `<strong>Exam Q4(a) &amp; Q4(b) Focus:</strong> Memorize the exact general formulas for <strong>Jacobi</strong> and <strong>Gauss-Seidel</strong> (<code>Q4a</code>), then solve a 3×3 linear system iteratively using <strong>Jacobi's method</strong> (<code>Q4b</code>) to 5 s.f.`
    },
    {
      kind: 'def',
      h: 'Exact Formulas & Rules to Memorize',
      html: `<p>For the <code>n × n</code> linear system <code>Ax = B</code> with nonzero diagonals <code>a<sub>ii</sub> ≠ 0</code> (<code>i = 1, 2, …, n</code>; iteration index <code>k = 0, 1, 2, …</code>):</p>
<div class="callout"><strong>1. Jacobi's Iterative Formula (Eq. 3.42 — MEMORIZE VERBATIM FOR Q4a!):</strong><br>
<code>x<sub>i</sub><sup>(k+1)</sup> = (1 / a<sub>ii</sub>) · ( b<sub>i</sub> − ∑<sub>j=1, j≠i</sub><sup>n</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k)</sup> )</code>, &nbsp; <code>i = 1, 2, …, n; &nbsp; k = 0, 1, 2, …</code><br>
<em>Uses ONLY old values <code>x<sub>j</sub><sup>(k)</sup></code> from the previous iteration.</em><br><br>
<strong>2. Gauss-Seidel's Iterative Formula (Eq. 3.46 — MEMORIZE VERBATIM FOR Q4a!):</strong><br>
<code>x<sub>i</sub><sup>(k+1)</sup> = (1 / a<sub>ii</sub>) · ( b<sub>i</sub> − ∑<sub>j=1</sub><sup>i−1</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k+1)</sup> − ∑<sub>j=i+1</sub><sup>n</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k)</sup> )</code>, &nbsp; <code>i = 1, 2, …, n; &nbsp; k = 0, 1, 2, …</code><br>
<em>Plugs in brand-new values <code>x₁<sup>(k+1)</sup>, …, x<sub>i−1</sub><sup>(k+1)</sup></code> immediately within the same iteration.</em></div>
<p><strong>Strict Diagonal Dominance (<code>|a<sub>ii</sub>| &gt; ∑<sub>j≠i</sub> |a<sub>ij</sub>|</code>):</strong> Guarantees Jacobi/GS settles to the answer. If a question says <em>"do not swap rows"</em>, just plug and chug!</p>`
    },
    {
      h: 'Step-by-Step Solving Recipe (Pure Math)',
      html: `<ol class="steps">
  <li><strong>Check Strict Diagonal Dominance (<code>|a<sub>ii</sub>| &gt; ∑<sub>j≠i</sub> |a<sub>ij</sub>|</code>):</strong> If a row fails AND swapping is NOT forbidden, reorder the rows so the largest-magnitude coefficient in each equation sits on the diagonal. If told <em>"do not swap rows"</em>, keep the given order and iterate anyway!</li>
  <li><strong>Isolate each diagonal variable (<code>x₁, x₂, x₃</code>):</strong> Move the other terms to the RHS and divide every term by <code>a<sub>ii</sub></code> (watch negative diagonals: <code>−3x₃ = 6 − x₁ + 2x₂ ⇒ x₃ = (x₁ − 2x₂ − 6) / 3</code>).</li>
  <li><strong>Write Row <code>k = 0</code> = <code>X<sup>(0)</sup></code></strong> (usually <code>(0, 0, 0)<sup>T</sup></code> unless another starting vector is given).</li>
  <li><strong>Fill each iteration row <code>k + 1</code> carefully:</strong>
    <ul>
      <li><strong>Jacobi (<code>Q4b</code>):</strong> Plug ONLY numbers from the <strong>previous row <code>k</code></strong> into all three equations — never plug a freshly computed <code>x₁<sup>(k+1)</sup></code> into <code>x₂<sup>(k+1)</sup></code>!</li>
      <li><strong>Gauss-Seidel:</strong> Compute <code>x₁<sup>(k+1)</sup></code> from row <code>k</code>; plug the NEW <code>x₁<sup>(k+1)</sup></code> into <code>x₂<sup>(k+1)</sup></code>; plug BOTH NEW <code>x₁<sup>(k+1)</sup>, x₂<sup>(k+1)</sup></code> into <code>x₃<sup>(k+1)</sup></code>.</li>
    </ul>
  </li>
  <li><strong>Keep full digits internally on your calculator</strong>, report every table entry to <strong>5 s.f. symmetric rounding</strong>, and if asked for relative error compute <code>E<sub>r</sub>(x<sub>i</sub>) = |x<sub>i</sub> − x<sub>i</sub>*| / |x<sub>i</sub>|</code>.</li>
</ol>
<div class="diagram">JACOBI (Iter k+1):                     GAUSS-SEIDEL (Iter k+1):
  x₁^(k+1) uses (x₂^(k),  x₃^(k))       x₁^(k+1) uses (x₂^(k),   x₃^(k))
  x₂^(k+1) uses (x₁^(k),  x₃^(k))       x₂^(k+1) uses (x₁^(k+1), x₃^(k))   ← NEW x₁!
  x₃^(k+1) uses (x₁^(k),  x₂^(k))       x₃^(k+1) uses (x₁^(k+1), x₂^(k+1)) ← NEW x₁, x₂!</div>`
    },
    {
      h: 'Worked example 1 (convergent SDD system — Lecture Note Sec. 3.3.2 Ex. 2): Jacobi vs Gauss-Seidel side-by-side',
      html: `<p><strong>Problem (Lecture Note Sec. 3.3.2 Class Ex. 2):</strong> Approximate the solution of the system using 3 iterations of (a) Jacobi's method and (b) Gauss-Seidel's method with <code>X<sup>(0)</sup> = (0, 0, 0)<sup>T</sup></code> (exact solution <code>(3, 2, 1)<sup>T</sup></code>; report to 5 s.f.):</p>
<p><code>8x₁ − 3x₂ + 2x₃ = 20</code><br>
<code>4x₁ + 11x₂ − x₃ = 33</code><br>
<code>6x₁ + 3x₂ + 12x₃ = 35</code></p>
<p><strong>Step 1 — Check Strict Diagonal Dominance:</strong></p>
<ul>
  <li>Row 1: <code>|8| &gt; |−3| + |2| = 5</code> ✓</li>
  <li>Row 2: <code>|11| &gt; |4| + |−1| = 5</code> ✓</li>
  <li>Row 3: <code>|12| &gt; |6| + |3| = 9</code> ✓ → Strictly diagonally dominant! Both methods are guaranteed to converge.</li>
</ul>
<p><strong>Step 2 — Isolate each diagonal unknown:</strong></p>
<p><code>x₁ = (20 + 3x₂ − 2x₃) / 8</code>, &nbsp; <code>x₂ = (33 − 4x₁ + x₃) / 11</code>, &nbsp; <code>x₃ = (35 − 6x₁ − 3x₂) / 12</code>.</p>
<p><strong>(a) Jacobi Iteration Table (uses ONLY previous row <code>k</code>):</strong></p>
<div class="tablewrap"><table>
  <thead><tr><th>Iter <code>k</code></th><th><code>x₁<sup>(k)</sup></code></th><th><code>x₂<sup>(k)</sup></code></th><th><code>x₃<sup>(k)</sup></code></th></tr></thead>
  <tbody>
    <tr><td>0</td><td>0.0000</td><td>0.0000</td><td>0.0000</td></tr>
    <tr><td>1</td><td><code>(20 + 0 − 0)/8 = <strong>2.5000</strong></code></td><td><code>(33 − 0 + 0)/11 = <strong>3.0000</strong></code></td><td><code>(35 − 0 − 0)/12 = <strong>2.9167</strong></code></td></tr>
    <tr><td>2</td><td><code>(20 + 3(3) − 2(2.9167))/8 = <strong>2.8958</strong></code></td><td><code>(33 − 4(2.5) + 2.9167)/11 = <strong>2.3561</strong></code></td><td><code>(35 − 6(2.5) − 3(3))/12 = <strong>0.91667</strong></code></td></tr>
    <tr><td>3</td><td><code>(20 + 3(2.3561) − 2(0.91667))/8 = <strong>3.1544</strong></code></td><td><code>(33 − 4(2.8958) + 0.91667)/11 = <strong>2.0303</strong></code></td><td><code>(35 − 6(2.8958) − 3(2.3561))/12 = <strong>0.87973</strong></code></td></tr>
  </tbody>
</table></div>
<p><strong>(b) Gauss-Seidel Iteration Table (uses newest values immediately!):</strong></p>
<div class="tablewrap"><table>
  <thead><tr><th>Iter <code>k</code></th><th><code>x₁<sup>(k)</sup></code></th><th><code>x₂<sup>(k)</sup></code></th><th><code>x₃<sup>(k)</sup></code></th></tr></thead>
  <tbody>
    <tr><td>0</td><td>0.0000</td><td>0.0000</td><td>0.0000</td></tr>
    <tr><td>1</td><td><code>(20 + 0 − 0)/8 = <strong>2.5000</strong></code></td><td><code>(33 − 4(2.5) + 0)/11 = <strong>2.0909</strong></code></td><td><code>(35 − 6(2.5) − 3(2.0909))/12 = <strong>1.1439</strong></code></td></tr>
    <tr><td>2</td><td><code>(20 + 3(2.0909) − 2(1.1439))/8 = <strong>2.9981</strong></code></td><td><code>(33 − 4(2.9981) + 1.1439)/11 = <strong>2.0138</strong></code></td><td><code>(35 − 6(2.9981) − 3(2.0138))/12 = <strong>0.91417</strong></code></td></tr>
    <tr><td>3</td><td><code>(20 + 3(2.0138) − 2(0.91417))/8 = <strong>3.0266</strong></code></td><td><code>(33 − 4(3.0266) + 0.91417)/11 = <strong>1.9825</strong></code></td><td><code>(35 − 6(3.0266) − 3(1.9825))/12 = <strong>0.90773</strong></code></td></tr>
  </tbody>
</table></div>
<p>Compare errors at <code>k = 3</code> vs exact <code>(3, 2, 1)</code>: Jacobi <code>E<sub>a</sub> = (0.15436, 0.030303, 0.12027)</code> vs Gauss-Seidel <code>E<sub>a</sub> = (0.026623, 0.017484, 0.092274)</code> — Gauss-Seidel is already ~6× closer on <code>x₁</code>!</p>`
    },
    {
      h: 'Worked example 2 (exam & CA level): Tutorial Q3–Q4 / CA 1 2026 (no row swap!) + Feb 2025 Q3(c) with relative errors',
      html: `<p><strong>Part A (Tutorial Q3 &amp; Q4 / CA 1 2025/2026 Q1–7, Q16–20):</strong> Solve <code>2x₁ + 2x₂ + 4x₃ = 2</code>, <code>−x₁ + 3x₂ + 4x₃ = 4</code>, <code>x₁ − 2x₂ − 3x₃ = 6</code> with <code>X<sup>(0)</sup> = (0, 0, 0)<sup>T</sup></code>, <strong>do not swap rows</strong>, 3 iterations.</p>
<p>Isolate each diagonal variable (watch the minus sign on <code>−3x₃</code>! Dividing <code>6 − x₁ + 2x₂</code> by <code>−3</code> gives <code>(x₁ − 2x₂ − 6)/3</code>!):</p>
<p><code>x₁ = (2 − 2x₂ − 4x₃) / 2 = 1 − x₂ − 2x₃</code>; &nbsp; <code>x₂ = (4 + x₁ − 4x₃) / 3</code>; &nbsp; <code>x₃ = (6 − x₁ + 2x₂) / (−3) = (x₁ − 2x₂ − 6) / 3</code>.</p>
<div class="tablewrap"><table>
  <thead><tr><th>Iter <code>k</code></th><th>Jacobi <code>(x₁, x₂, x₃)</code> (5 s.f.)</th><th>Gauss-Seidel <code>(x₁, x₂, x₃)</code> (5 s.f.)</th></tr></thead>
  <tbody>
    <tr><td>0</td><td><code>(0, 0, 0)</code></td><td><code>(0, 0, 0)</code></td></tr>
    <tr><td>1</td><td><code>(<strong>1.0000</strong>, <strong>1.3333</strong>, <strong>−2.0000</strong>)</code></td><td><code>(<strong>1.0000</strong>, <strong>1.6667</strong>, <strong>−2.7778</strong>)</code></td></tr>
    <tr><td>2</td><td><code>(<strong>3.6667</strong>, <strong>4.3333</strong>, <strong>−2.5556</strong>)</code></td><td><code>(<strong>4.8889</strong>, <strong>6.6667</strong>, <strong>−4.8148</strong>)</code></td></tr>
    <tr><td>3</td><td><code>(<strong>1.7778</strong>, <strong>5.9630</strong>, <strong>−3.6667</strong>)</code></td><td><code>(<strong>3.9630</strong>, <strong>9.0741</strong>, <strong>−6.7284</strong>)</code></td></tr>
  </tbody>
</table></div>
<p>Notice the values are growing (diverging!) because the matrix is NOT diagonally dominant (Row 1 has <code>|2| &lt; |2| + |4| = 6</code>) — yet you MUST still compute the exact requested iterations cleanly when told not to swap rows!</p>
<p><strong>Part B (Feb 2025 Past Exam Q3c):</strong> Apply 2 iterations of Gauss-Seidel to <code>4x₁ + 3x₂ = 24</code>, <code>3x₁ + 4x₂ − x₃ = 30</code>, <code>−x₂ + 4x₃ = −24</code> starting from <code>X<sup>(0)</sup> = (1, 1, 1)<sup>T</sup></code>, and compute the <strong>relative error</strong> of each component given exact solution <code>(3, 4, −5)<sup>T</sup></code>.</p>
<p>Equations: <code>x₁ = (24 − 3x₂) / 4</code>; &nbsp; <code>x₂ = (30 − 3x₁ + x₃) / 4</code>; &nbsp; <code>x₃ = (−24 + x₂) / 4</code>.</p>
<ul>
  <li><strong>Iter 1:</strong>
    <br><code>x₁<sup>(1)</sup> = (24 − 3(1)) / 4 = 21/4 = <strong>5.2500</strong></code>
    <br><code>x₂<sup>(1)</sup> = (30 − 3(5.25) + 1) / 4 = 15.25/4 = <strong>3.8125</strong></code>
    <br><code>x₃<sup>(1)</sup> = (−24 + 3.8125) / 4 = −20.1875/4 = <strong>−5.0469</strong></code> (exact <code>−5.046875</code>)</li>
  <li><strong>Iter 2:</strong>
    <br><code>x₁<sup>(2)</sup> = (24 − 3(3.8125)) / 4 = 12.5625/4 = <strong>3.1406</strong></code> (exact <code>3.140625</code>)
    <br><code>x₂<sup>(2)</sup> = (30 − 3(3.140625) + (−5.046875)) / 4 = 15.53125/4 = <strong>3.8828</strong></code> (exact <code>3.8828125</code>)
    <br><code>x₃<sup>(2)</sup> = (−24 + 3.8828125) / 4 = −20.1171875/4 = <strong>−5.0293</strong></code> (exact <code>−5.029296875</code>)</li>
  <li><strong>Relative Errors at <code>k = 2</code> vs exact <code>(3, 4, −5)</code>:</strong>
    <br><code>E<sub>r</sub>(x₁) = |3 − 3.140625| / |3| = 0.140625 / 3 = <strong>0.046875</strong></code>
    <br><code>E<sub>r</sub>(x₂) = |4 − 3.8828125| / |4| = 0.1171875 / 4 = <strong>0.029297</strong></code>
    <br><code>E<sub>r</sub>(x₃) = |−5 − (−5.029296875)| / |−5| = 0.029296875 / 5 = <strong>0.0058594</strong></code>.</li>
</ul>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Mixing up Q4(a) indices &amp; superscripts:</strong> Jacobi has ONE sum with <code>j ≠ i</code> and <code>x<sub>j</sub><sup>(k)</sup></code>; Gauss-Seidel has TWO sums — <code>j = 1..i−1</code> uses <code>(k+1)</code>, <code>j = i+1..n</code> uses <code>(k)</code>!</li>
  <li><strong>Accidentally doing Gauss-Seidel when Q4(b) asks for Jacobi:</strong> Draw a line between rows in your table and ONLY read inputs from row <code>k</code> above the line!</li>
  <li><strong>Sign flip on negative diagonal <code>a<sub>ii</sub></code>:</strong> For <code>x₁ − 2x₂ − 3x₃ = 6</code>, write <code>−3x₃ = 6 − x₁ + 2x₂</code> first, then divide by <code>−3</code> → <code>(x₁ − 2x₂ − 6) / 3</code>.</li>
  <li><strong>Ignoring "Do not swap rows":</strong> Always follow the prompt — only reorder rows if diagonal dominance fails AND swapping is allowed.</li>
  <li><strong>Dropping absolute value in <code>E<sub>r</sub></code>:</strong> When exact <code>x₃ = −5</code>, divide by <code>|−5| = +5</code> so <code>E<sub>r</sub> ≥ 0</code>.</li>
</ul>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<ul>
  <li><strong>Exam Q4(a):</strong> Write the exact component-wise formulas for BOTH Jacobi and Gauss-Seidel (include <code>a<sub>ii</sub> ≠ 0</code>, <code>i = 1, 2, …, n</code>, <code>k = 0, 1, 2, …</code>).</li>
  <li><strong>Exam Q4(b):</strong> Solve the 3×3 system via <strong>Jacobi's method</strong> — check diagonal dominance (obey any "do not swap" note), isolate <code>x₁, x₂, x₃</code>, and show every substitution cleanly in a table.</li>
  <li><strong>Calculator sanity check &amp; 5 s.f.:</strong> Plug your final vector back into <code>Ax</code> to verify it approaches <code>B</code> (if SDD); report all values to <strong>5 s.f. symmetric rounding</strong>.</li>
</ul>`
    }
  ],
  qa: [
    {
      kind: 'Exam style',
      marks: 5,
      q: '(Exam Q4a / CA1 Q14) Write down the general component-wise iterative formulas for (a) Jacobi\'s method and (b) Gauss-Seidel\'s method for solving Ax = B, stating the necessary condition on the diagonal elements and the key operational difference.',
      a: `<p>Assuming <code>a<sub>ii</sub> ≠ 0</code> for all <code>i = 1, 2, …, n</code>, with <code>k = 0, 1, 2, …</code>:</p>
<ul>
  <li><strong>(a) Jacobi's method:</strong> <code>x<sub>i</sub><sup>(k+1)</sup> = (1/a<sub>ii</sub>) [ b<sub>i</sub> − ∑<sub>j=1, j≠i</sub><sup>n</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k)</sup> ]</code>.</li>
  <li><strong>(b) Gauss-Seidel's method:</strong> <code>x<sub>i</sub><sup>(k+1)</sup> = (1/a<sub>ii</sub>) [ b<sub>i</sub> − ∑<sub>j=1</sub><sup>i−1</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k+1)</sup> − ∑<sub>j=i+1</sub><sup>n</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k)</sup> ]</code>.</li>
</ul>
<p><strong>Operational difference:</strong> Jacobi holds all newly computed values aside until a full cycle is finished (using strictly <code>x<sub>j</sub><sup>(k)</sup></code> for all <code>j ≠ i</code>), whereas Gauss-Seidel immediately substitutes newly computed components <code>x₁<sup>(k+1)</sup>, …, x<sub>i−1</sub><sup>(k+1)</sup></code> into the remaining equations within the same iteration.</p>`
    },
    {
      kind: 'Understanding',
      q: 'What is strict diagonal dominance, and is it a necessary or a sufficient condition for Jacobi and Gauss-Seidel to converge?',
      a: `<p>A square matrix <code>A = (a<sub>ij</sub>)</code> is <strong>strictly diagonally dominant</strong> if <code>|a<sub>ii</sub>| &gt; ∑<sub>j=1, j≠i</sub><sup>n</sup> |a<sub>ij</sub>|</code> for every row <code>i = 1, …, n</code>. It is a <strong>sufficient</strong> condition (if it holds, BOTH Jacobi and Gauss-Seidel are guaranteed to converge for any starting vector <code>X<sup>(0)</sup></code> because <code>‖Q<sub>J</sub>‖<sub>∞</sub> &lt; 1</code>), but it is <strong>NOT necessary</strong>: a non-diagonally-dominant system can still converge as long as its iteration matrix satisfies the true necessary-and-sufficient condition <code>ρ(Q) &lt; 1</code> (spectral radius strictly less than 1).</p>`
    },
    {
      kind: 'Application',
      q: '(CA1 2024 L2) Construct the 3×3 Hilbert matrix A = [a_ij] where a_ij = 1 / (i + j − 1), and compute X^(1) and x₂^(2) using Jacobi\'s method with B = (2, −5, −11)^T and X^(0) = (0, 0, 0)^T.',
      a: `<p>Construct <code>A</code> for <code>i, j ∈ {1, 2, 3}</code>: Row 1 = <code>[1, 1/2, 1/3]</code>, Row 2 = <code>[1/2, 1/3, 1/4]</code>, Row 3 = <code>[1/3, 1/4, 1/5]</code>.</p>
<ul>
  <li><strong>Isolated Jacobi equations:</strong> <code>x₁ = 2 − (1/2)x₂ − (1/3)x₃</code>; <code>x₂ = 3(−5 − (1/2)x₁ − (1/4)x₃)</code>; <code>x₃ = 5(−11 − (1/3)x₁ − (1/4)x₂)</code>.</li>
  <li><strong>Iter 1 (from 0):</strong> <code>x₁<sup>(1)</sup> = 2.0000</code>, <code>x₂<sup>(1)</sup> = 3(−5) = −15.000</code>, <code>x₃<sup>(1)</sup> = 5(−11) = −55.000</code>.</li>
  <li><strong>Iter 2 (for <code>x₂<sup>(2)</sup></code>):</strong> <code>x₂<sup>(2)</sup> = 3(−5 − (1/2)(2) − (1/4)(−55)) = 3(−6 + 55/4) = 3(31/4) = 93/4 = <strong>23.250</strong></code> (matches CA1 2024 Q2 option a!).</li>
</ul>`
    },
    {
      kind: 'Application',
      q: '(CA1 2024 L3) Perform 2 iterations of Gauss-Seidel on 6x₁ + 2x₂ + x₃ = −11, 3x₂ + x₃ = 2, x₁ + 2x₂ + 5x₃ = −5 starting from X^(0) = (0,0,0)^T, and compute the absolute error vector Eₐ against exact X = (−2, 1, −1)^T.',
      a: `<p>Check SDD: <code>|6| &gt; 3</code>, <code>|3| &gt; 1</code>, <code>|5| &gt; 3</code> ✓. Equations: <code>x₁ = (−11 − 2x₂ − x₃)/6</code>; <code>x₂ = (2 − x₃)/3</code>; <code>x₃ = (−5 − x₁ − 2x₂)/5</code>.</p>
<ul>
  <li><strong>Iter 1:</strong> <code>x₁<sup>(1)</sup> = −11/6 = −1.8333</code>; <code>x₂<sup>(1)</sup> = (2 − 0)/3 = 0.66667</code>; <code>x₃<sup>(1)</sup> = (−5 − (−11/6) − 2(2/3))/5 = (−9/2)/5 = −0.90000</code>.</li>
  <li><strong>Iter 2:</strong> <code>x₁<sup>(2)</sup> = (−11 − 2(0.66667) − (−0.9))/6 = −11.4333/6 = <strong>−1.9056</strong></code>; <code>x₂<sup>(2)</sup> = (2 − (−0.9))/3 = 2.9/3 = <strong>0.96667</strong></code>; <code>x₃<sup>(2)</sup> = (−5 − (−1.90556) − 2(0.96667))/5 = −5.02778/5 = <strong>−1.0056</strong></code>.</li>
  <li><strong>Absolute Error vs <code>(−2, 1, −1)<sup>T</sup></code>:</strong> <code>E<sub>a</sub> = (<strong>0.094444</strong>, <strong>0.033333</strong>, <strong>0.0055556</strong>)<sup>T</sup></code> (matching CA1 2024 Q17 option a!).</li>
</ul>`
    },
    {
      kind: 'Application',
      q: '(CA1 Option B) Perform 3 iterations of Jacobi\'s method on x₁ − x₃ = 0.2, −(1/2)x₁ + x₂ − (1/4)x₃ = −1.425, x₁ − (1/2)x₂ + x₃ = 2 starting from (0,0,0)^T.',
      a: `<p>Isolate diagonals: <code>x₁ = 0.2 + x₃</code>; <code>x₂ = −1.425 + 0.5x₁ + 0.25x₃</code>; <code>x₃ = 2 − x₁ + 0.5x₂</code>.</p>
<ul>
  <li><strong>Iter 1:</strong> <code>(<strong>0.20000</strong>, <strong>−1.4250</strong>, <strong>2.0000</strong>)</code>.</li>
  <li><strong>Iter 2:</strong> <code>x₁ = 0.2 + 2 = <strong>2.2000</strong></code>; <code>x₂ = −1.425 + 0.5(0.2) + 0.25(2) = <strong>−0.82500</strong></code>; <code>x₃ = 2 − 0.2 + 0.5(−1.425) = <strong>1.0875</strong></code>.</li>
  <li><strong>Iter 3:</strong> <code>x₁ = 0.2 + 1.0875 = <strong>1.2875</strong></code>; <code>x₂ = −1.425 + 0.5(2.2) + 0.25(1.0875) = <strong>−0.053125</strong></code>; <code>x₃ = 2 − 2.2 + 0.5(−0.825) = <strong>−0.61250</strong></code>.</li>
</ul>`
    },
    {
      kind: 'Tricky',
      q: 'Why does rearranging the rows of 4x₁ + 11x₂ − x₃ = 33, 6x₁ + 3x₂ + 12x₃ = 35, 8x₁ − 3x₂ + 2x₃ = 20 turn a diverging Jacobi iteration into a rapidly converging one?',
      a: `<p>In the given row order, the diagonal entries are <code>4, 3, 2</code>, which are SMALLER than the off-diagonals in every row (Row 1: <code>4 &lt; 12</code>; Row 2: <code>3 &lt; 18</code>; Row 3: <code>2 &lt; 11</code>), so dividing by small diagonals magnifies every error and makes <code>ρ(Q<sub>J</sub>) &gt; 1</code> (divergence). Reordering the equations so each row's largest-magnitude coefficient sits on the diagonal (putting Row 3 first, Row 1 second, Row 2 third gives diagonals <code>8, 11, 12</code>) makes the matrix <strong>strictly diagonally dominant</strong> (<code>8 &gt; 5, 11 &gt; 5, 12 &gt; 9</code>) without changing the underlying linear system at all — forcing <code>‖Q<sub>J</sub>‖<sub>∞</sub> &lt; 1</code> and guaranteeing convergence to <code>(3, 2, 1)<sup>T</sup></code>.</p>`
    }
  ]
}
]);
