/* 70-sen317-05-cheatsheet.js */
addTopics('sen317', [
{
  id:'N0',
  title:'START HERE — Pure Math Exam Recipes (Zero Fluff, Q1 + Q4 + Q5 + Q2)',
  short:'★ Exam Recipes',
  meta:'2026/2027 Confirmed Blueprint · 5 s.f. Symmetric Rounding · Formula-First Cheat Sheet',
  difficulty:1,
  exam:'Read THIS first — every mechanical step needed for 55+/65',
  sections:[
    {kind:'idea', html:`No stories, no analogies, no extra theory. Below are the <strong>exact formulas and step-by-step calculator recipes</strong> for <strong>Compulsory Q1 (25 marks)</strong> plus the three cleanest optional questions (<strong>Q4, Q5, Q2 — 20 marks each</strong>). Master these 9 recipes and you can safely skip Q3.`},

    {kind:'def', h:'Global Rule — 5 s.f. Symmetric Rounding & Errors (Applies to EVERY Question)', html:`<ul>
<li><strong>5 significant figures:</strong> Count from the <strong>first non-zero digit</strong> (<code>0.0045612</code> = 5 s.f., <code>0.06700</code> = 4 s.f.).</li>
<li><strong>Symmetric rounding (round-half-to-even):</strong> If the dropped tail is <em>less than</em> <code>5000…</code> keep the 5th digit; if <em>greater than</em> <code>5000…</code> round up; if <em>EXACTLY</em> <code>5000…</code> → <strong>keep if EVEN, add 1 if ODD</strong> (<code>0.067005 → 0.06700</code>; <code>27.355 → 27.36</code>; <code>27.365 → 27.36</code>).</li>
<li><strong>Calculator habit:</strong> Keep <strong>7–8 digits</strong> (or use <code>ANS</code>) in intermediate steps; round final reported values to <strong>5 s.f.</strong></li>
<li><strong>Error formulas:</strong> <code>E<sub>a</sub> = |x − x*|</code> (Absolute Error) · <code>E<sub>r</sub> = |x − x*| / |x|</code> (Relative Error, <code>x ≠ 0</code>).</li>
</ul>`},

    {h:'Compulsory Q1 (25 Marks) — Recipes #1 & #2', html:`<h4>Recipe #1 — Exponential Curve Fitting <code>y = ab<sup>x</sup></code> (Q1a · Tab N5)</h4>
<ol class="steps">
<li>Take <code>log<sub>10</sub></code> of both sides: <code>Y = A + Bx</code> where <code>Y = log<sub>10</sub>(y)</code>, <code>A = log<sub>10</sub>(a)</code>, <code>B = log<sub>10</sub>(b)</code>.</li>
<li>Build a 5-column table: <code>x</code>, <code>y</code>, <code>Y = log<sub>10</sub>(y)</code>, <code>x²</code>, <code>xY</code>, then sum each column (<code>n</code> = number of points).</li>
<li>Plug sums into the 2×2 normal equations and solve for <code>A</code> and <code>B</code>:
  <div class="diagram">n·A + (∑x)·B = ∑Y
(∑x)·A + (∑x²)·B = ∑xY</div></li>
<li><strong>DO NOT FORGET TO CONVERT BACK:</strong> <code>a = 10<sup>A</sup></code> and <code>b = 10<sup>B</sup></code> → write <code>y = a · b<sup>x</sup></code>.</li>
<li>Plug the requested <code>x</code> value into <code>a · b<sup>x</sup></code> and round to <strong>5 s.f.</strong></li>
</ol>

<h4>Recipe #2 — Newton Divided Difference Degree 2 (Q1b · Tab N6)</h4>
<ol class="steps">
<li>List the 3 points <code>(x₀, f₀), (x₁, f₁), (x₂, f₂)</code> (compute <code>f<sub>i</sub> = f(x<sub>i</sub>)</code> if a function is given).</li>
<li>Compute the 3 divided differences:
  <div class="diagram">f[x₀, x₁] = (f₁ − f₀) / (x₁ − x₀)
f[x₁, x₂] = (f₂ − f₁) / (x₂ − x₁)
f[x₀, x₁, x₂] = (f[x₁, x₂] − f[x₀, x₁]) / (x₂ − x₀)   ← WATCH: (x₂ − x₀), NOT (x₂ − x₁)!</div></li>
<li>Write the polynomial from the top diagonal:
  <code>P₂(x) = f₀ + f[x₀, x₁](x − x₀) + f[x₀, x₁, x₂](x − x₀)(x − x₁)</code>.</li>
<li>Plug the requested <code>x</code> into <code>P₂(x)</code> directly (no need to expand unless asked!) and round to <strong>5 s.f.</strong></li>
</ol>`},

    {h:'Optional Q4 (20 Marks) — Recipes #3 & #4', html:`<h4>Recipe #3 — Jacobi &amp; Gauss-Seidel Iterative Schemes (Q4a–b · Tab N4)</h4>
<ol class="steps">
<li><strong>Q4(a) — Memorize the 2 exact general formulas:</strong>
  <div class="diagram">Jacobi (uses ONLY old x^(k) values):
  x_i^(k+1) = (1 / a_ii) · [ b_i − ∑_{j ≠ i} a_ij · x_j^(k) ]

Gauss-Seidel (uses NEW x^(k+1) values immediately for j &lt; i):
  x_i^(k+1) = (1 / a_ii) · [ b_i − ∑_{j=1}^{i−1} a_ij · x_j^(k+1) − ∑_{j=i+1}^{n} a_ij · x_j^(k) ]</div></li>
<li><strong>Diagonal dominance check (1 line):</strong> In each row, check <code>|a<sub>ii</sub>| &gt; ∑<sub>j≠i</sub> |a<sub>ij</sub>|</code>. Swap rows if needed — <em>unless the question explicitly says do not swap!</em></li>
<li><strong>Q4(b) — Run Jacobi:</strong> Isolate <code>x₁</code> from Eq 1, <code>x₂</code> from Eq 2, <code>x₃</code> from Eq 3. Plug <code>X<sup>(0)</sup></code> into all 3 equations to get <code>X<sup>(1)</sup></code>; plug <code>X<sup>(1)</sup></code> into all 3 to get <code>X<sup>(2)</sup></code>, etc.</li>
</ol>

<h4>Recipe #4 — Lagrange Interpolation Degree ≤ 2 (Q4c · Tab N6)</h4>
<ol class="steps">
<li>For 3 points <code>(x₀, y₀), (x₁, y₁), (x₂, y₂)</code>, write the three basis polynomials (each skips its own index in numerator &amp; denominator):
  <div class="diagram">L₀(x) = [(x − x₁)(x − x₂)] / [(x₀ − x₁)(x₀ − x₂)]
L₁(x) = [(x − x₀)(x − x₂)] / [(x₁ − x₀)(x₁ − x₂)]
L₂(x) = [(x − x₀)(x − x₁)] / [(x₂ − x₀)(x₂ − x₁)]</div></li>
<li><strong>10-second self-check:</strong> At any target <code>x</code>, <strong><code>L₀(x) + L₁(x) + L₂(x) MUST equal 1.0000</code></strong>!</li>
<li>Form <code>P₂(x) = y₀L₀(x) + y₁L₁(x) + y₂L₂(x)</code> and evaluate / simplify as requested.</li>
</ol>`},

    {h:'Optional Q5 (20 Marks) — Recipes #5, #6 & #7', html:`<h4>Recipe #5 — 3-Point Numerical Differentiation (Q5a · Tab N7)</h4>
<div class="diagram">Midpoint 3-pt:  f'(x₀) ≈ [ f(x₀ + h) − f(x₀ − h) ] / (2h)            ← Always more accurate!
Endpoint 3-pt:  f'(x₀) ≈ [ −3f(x₀) + 4f(x₀ + h) − f(x₀ + 2h) ] / (2h)  ← Flip h → −h at right end!</div>
<p><em>Check:</em> Always divide by <strong><code>2h</code></strong> (NOT <code>h</code>). Midpoint beats Endpoint because error bound is <code>h²/6</code> vs <code>h²/3</code>.</p>

<h4>Recipe #6 — Trapezoidal &amp; Simpson's 1/3 Rule + Relative Error (Q5b · Tab N8)</h4>
<div class="diagram">Trapezoidal:    I_T = (h/2) · [ f(x₀) + 2·∑_{i=1}^{n−1} f(x_i) + f(x_n) ]   (if n not given: n=1, h=b−a)
Simpson's 1/3:  I_S = (h/3) · [ f(x₀) + 4·∑_{odd} f(x_i) + 2·∑_{even} f(x_i) + f(x_n) ]  (if n not given: n=2, h=(b−a)/2)</div>
<p><em>Check:</em> Put calculator in <strong>RAD mode</strong> for <code>sin/cos</code>! Then compute <code>E<sub>r</sub> = |I<sub>exact</sub> − I<sub>approx</sub>| / |I<sub>exact</sub>|</code>.</p>

<h4>Recipe #7 — Regula Falsi Root-Finding (Q5c · Tab N2)</h4>
<ol class="steps">
<li>Verify opposite signs: <code>f(a)·f(b) &lt; 0</code>.</li>
<li>Compute next root estimate using <strong>MINUS signs</strong> (ignore the lecture note's plus-sign typo!):
  <div class="diagram">x_{n+1} = [ a_n·f(b_n) − b_n·f(a_n) ] / [ f(b_n) − f(a_n) ]</div></li>
<li><strong>Instant sanity check:</strong> <code>x<sub>n+1</sub></code> MUST lie strictly inside <code>(a<sub>n</sub>, b<sub>n</sub>)</code>.</li>
<li>Evaluate <code>f(x<sub>n+1</sub>)</code>: replace whichever endpoint (<code>a<sub>n</sub></code> or <code>b<sub>n</sub></code>) has the <strong>same sign</strong> as <code>f(x<sub>n+1</sub>)</code>, and repeat.</li>
</ol>`},

    {h:'Optional Q2 (20 Marks) — Recipes #8 & #9', html:`<h4>Recipe #8 — Euler's Method + Absolute Error (Q2a · Tab N9)</h4>
<ol class="steps">
<li>Write <code>y<sub>n+1</sub> = y<sub>n</sub> + h · f(x<sub>n</sub>, y<sub>n</sub>)</code> and <code>x<sub>n+1</sub> = x<sub>n</sub> + h</code>.</li>
<li>Step forward from <code>(x₀, y₀)</code> to <code>y₁, y₂, …</code> keeping 7–8 digits internally.</li>
<li>Compute <code>E<sub>a</sub> = |y<sub>exact</sub> − y<sub>approx</sub>|</code> at the requested point.</li>
</ol>

<h4>Recipe #9 — Runge-Kutta via Compact Butcher's Tableau (Q2b · Tab N9)</h4>
<ol class="steps">
<li><strong>Decode Prof. Muka's compact tableau:</strong> Count the weights <code>b<sub>j</sub></code> below the line = number of stages <code>s</code>. If the top row <code>0 | 0 … 0</code> is missing, prepend it — so <strong><code>Y₁ = f(x<sub>n</sub>, y<sub>n</sub>)</code> ALWAYS!</strong></li>
<li>Compute each stage in order: <code>Y<sub>r</sub> = f(x<sub>n</sub> + c<sub>r</sub>h,\; y<sub>n</sub> + h ∑ a<sub>rj</sub>Y<sub>j</sub>)</code>.</li>
<li>Update: <code>y<sub>n+1</sub> = y<sub>n</sub> + h ∑ b<sub>j</sub>Y<sub>j</sub></code>.</li>
<li><em>Common 2-stage tableaux:</em> <strong>Heun</strong> (<code>1|1</code> over <code>1/2, 1/2</code>): <code>Y₂ = f(x<sub>n</sub>+h, y<sub>n</sub>+hY₁)</code>, <code>y<sub>n+1</sub> = y<sub>n</sub> + (h/2)(Y₁+Y₂)</code>. <strong>Midpoint</strong> (<code>1/2|1/2</code> over <code>0, 1</code>): <code>Y₂ = f(x<sub>n</sub>+h/2, y<sub>n</sub>+(h/2)Y₁)</code>, <code>y<sub>n+1</sub> = y<sub>n</sub> + hY₂</code>. <strong>RK4:</strong> <code>(h/6)(Y₁ + 2Y₂ + 2Y₃ + Y₄)</code> (watch note typo: it is <strong>2Y₃</strong>!).</li>
</ol>`},

    {kind:'exam', h:'In the exam', html:`<p><strong>Your 55+/65 Strategy:</strong> Answer <strong>Compulsory Q1 (25m)</strong> + the <strong>2 cleanest questions from Q4, Q5, Q2 (20m each)</strong>. Switch your calculator to <strong>RAD mode</strong> before starting, keep 7–8 digits internally, box every final answer to <strong>5 s.f. symmetric rounding</strong>, and run the 10-second sanity checks (<code>a = 10<sup>A</sup></code>, <code>∑L<sub>k</sub> = 1</code>, <code>x<sub>n+1</sub> ∈ (a,b)</code>, divide by <code>2h</code>).</p>`}
  ],
  qa:[
    {kind:'Understanding', q:'Round 0.067005 to 4 s.f., 27.355 to 4 s.f., and 27.365 to 4 s.f. using Prof. Muka\'s symmetric rounding rule.', a:`<p>All three are exact half-unit ties (<code>5</code> with nothing after): round to the <strong>even</strong> digit. <code>0.067005 → <strong>0.06700</strong></code> (4th s.f. <code>0</code> is even, stays 0); <code>27.355 → <strong>27.36</strong></code> (<code>5</code> is odd, rounds up to 6); <code>27.365 → <strong>27.36</strong></code> (<code>6</code> is even, stays 6).</p>`},
    {kind:'Application', q:'In Exponential Curve Fitting y = ab^x, after solving the normal equations you get A = 0.23140 and B = 0.051200. What are a and b to 5 s.f.?', a:`<p>Never stop at <code>A</code> and <code>B</code>! Since <code>A = log<sub>10</sub>(a)</code> and <code>B = log<sub>10</sub>(b)</code>, back-transform using base 10: <code>a = 10<sup>0.23140</sup> = <strong>1.7037</strong></code> and <code>b = 10<sup>0.051200</sup> = <strong>1.1251</strong></code>, so <code>y = 1.7037 (1.1251)<sup>x</sup></code>.</p>`},
    {kind:'Understanding', q:'What is the #1 denominator mistake students make in Newton\'s 2nd divided difference f[x₀, x₁, x₂]?', a:`<p>Dividing by <code>(x₂ − x₁)</code> instead of <code><strong>(x₂ − x₀)</strong></code>! Always divide by <em>last node minus first node</em>: <code>f[x₀, x₁, x₂] = (f[x₁, x₂] − f[x₀, x₁]) / (x₂ − x₀)</code>.</p>`},
    {kind:'Understanding', q:'What is the ONLY difference between Jacobi and Gauss-Seidel when updating x₁, x₂, x₃?', a:`<p>In <strong>Jacobi</strong>, you compute all of <code>x₁<sup>(k+1)</sup>, x₂<sup>(k+1)</sup>, x₃<sup>(k+1)</sup></code> using strictly the <em>old</em> iteration's values <code>x<sup>(k)</sup></code>. In <strong>Gauss-Seidel</strong>, as soon as you compute <code>x₁<sup>(k+1)</sup></code>, you immediately plug that <em>new</em> value into the <code>x₂</code> equation, and plug both new <code>x₁<sup>(k+1)</sup>, x₂<sup>(k+1)</sup></code> into the <code>x₃</code> equation.</p>`},
    {kind:'Tricky', q:'What two quick checks catch 90% of calculator errors in Q4(c) Lagrange and Q5(c) Regula Falsi?', a:`<p>In <strong>Lagrange (Q4c)</strong>, verify <code>L₀(x) + L₁(x) + L₂(x) = 1</code> at your evaluation point. In <strong>Regula Falsi (Q5c)</strong>, verify that (1) your formula uses <strong>MINUS signs</strong> <code>[af(b) − bf(a)] / [f(b) − f(a)]</code> and (2) the resulting <code>x<sub>n+1</sub></code> lies strictly inside <code>(a<sub>n</sub>, b<sub>n</sub>)</code>.</p>`},
    {kind:'Application', q:'Decode Prof. Muka\'s compact Butcher Tableau: row "1 | 1" over "| 1/2  1/2" into explicit RK equations.', a:`<p>Count 2 weights (<code>1/2, 1/2</code>) below the line ⇒ 2-stage method (Heun's RK2). Prepend the omitted Row 1 (<code>0 | 0  0</code>): <code>Y₁ = f(x<sub>n</sub>, y<sub>n</sub>)</code>, <code>Y₂ = f(x<sub>n</sub> + h, y<sub>n</sub> + hY₁)</code>, and <code>y<sub>n+1</sub> = y<sub>n</sub> + (h/2)(Y₁ + Y₂)</code>.</p>`}
  ]
}
]);

/* 70-sen317-10-topics-a.js */
addTopics('sen317', [
{
  id: 'N1',
  title: 'Numerical analysis fundamentals, sources of error, chopping vs 5 s.f. symmetric rounding & error propagation',
  short: 'Errors & Rounding',
  meta: 'Taught Topics 1 & 2 · Lecture Note Sec. 1.0–1.13 · Numerical Error Slides',
  difficulty: 1,
  exam: 'Global 5 s.f. rule + Q2 & Q5 errors',
  sections: [
    {
      kind: 'idea',
      html: `<strong>Global Exam Rule (Q1–Q5) + Q2 &amp; Q5 Errors:</strong> Report every final answer to <strong>5 significant figures (5 s.f.) using symmetric rounding</strong>, and compute Absolute Error (<code>E<sub>a</sub></code>), Relative Error (<code>E<sub>r</sub></code>), Percentage Error (<code>E<sub>p</sub></code>), chopping arithmetic, and multivariable error propagation cleanly.`
    },
    {
      kind: 'def',
      h: 'Exact Formulas & Rules to Memorize',
      html: `<div class="callout"><strong>Error Formulas (Sec. 1.6 – 1.7 — exact value <code>x</code>, approximation <code>x*</code>):</strong><br>
<strong>Absolute Error:</strong> &nbsp; <code>E<sub>a</sub> = |x − x*|</code><br>
<strong>Relative Error:</strong> &nbsp; <code>E<sub>r</sub> = |x − x*| / |x|</code> &nbsp; (requires <code>x ≠ 0</code>; denominator is ALWAYS exact <code>|x|</code>)<br>
<strong>Percentage Relative Error:</strong> &nbsp; <code>E<sub>p</sub> = E<sub>r</sub> × 100%</code></div>
<p><strong>Significant Figures (Sec. 1.2):</strong> Count from the first nonzero digit. Leading zeros are NOT significant (<code>0.00207</code> = 3 s.f.); zeros between nonzero digits and trailing zeros after a decimal point ARE significant (<code>0.00200</code> = 3 s.f.).</p>
<p><strong>k-Digit Symmetric Rounding (Round-Half-to-Even, Sec. 1.5):</strong> Inspect the tail after the <code>k</code>-th digit <code>d<sub>k</sub></code>: <code>&lt; 5</code> → keep <code>d<sub>k</sub></code>; <code>&gt; 5</code> (or <code>5</code> followed by any nonzero digit) → add 1; <strong>exact <code>5</code> tie</strong> → keep <code>d<sub>k</sub></code> if <strong>EVEN</strong>, add 1 if <strong>ODD</strong> (<code>27.355 → 27.36</code>, <code>27.365 → 27.36</code>, <code>0.067005 → 0.06700</code> to 4 s.f.).</p>
<p><strong>k-Digit Chopping &amp; Error Bounds (Sec. 1.5):</strong> Drop all digits past <code>d<sub>k</sub></code> (and chop every intermediate arithmetic result: <code>x ⊕ y = fl(fl(x) + fl(y))</code>). Worst-case relative bounds: Chopping <code>E<sub>r</sub> ≤ b<sup>1−k</sup></code> (<code>10<sup>1−k</sup></code>); Rounding <code>E<sub>r</sub> ≤ (1/2) b<sup>1−k</sup></code> (<code>0.5 × 10<sup>1−k</sup></code> — half as big!).</p>
<p><strong>Error Propagation (Sec. 1.10 – 1.13):</strong></p>
<ul>
  <li><strong>Add / Subtract:</strong> <code>E<sub>a</sub>(x* ± y*) ≤ E<sub>a</sub>(x*) + E<sub>a</sub>(y*)</code> (absolute errors add; watch cancellation when <code>x ≈ y</code>).</li>
  <li><strong>Multiply / Divide:</strong> <code>E<sub>r</sub>(x* · y*) ≤ E<sub>r</sub>(x*) + E<sub>r</sub>(y*)</code> &nbsp; and &nbsp; <code>E<sub>r</sub>(x* / y*) ≤ E<sub>r</sub>(x*) + E<sub>r</sub>(y*)</code> (relative errors add).</li>
  <li><strong>Multivariable <code>W(u, v, y)</code>:</strong> <code>ΔW<sub>max</sub> = |∂W/∂u|Δu + |∂W/∂v|Δv + |∂W/∂y|Δy</code>, &nbsp; <code>E<sub>r</sub> = ΔW<sub>max</sub> / |W|</code>.</li>
</ul>
<p><strong>Taylor Truncation Bound (Sec. 1.9):</strong> <code>|E<sub>T</sub>(x)| ≤ M<sub>n</sub> |x − x₀|<sup>n</sup> / n!</code> where <code>M<sub>n</sub> = max |f<sup>(n)</sup>(ξ)|</code> (use <strong>radians</strong> for trig).</p>
<p><strong>Three Error Sources (Sec. 1.4, 1.8, 1.9):</strong> <strong>Inherent</strong> (in initial input/model data), <strong>Truncation</strong> (stopping an infinite process early), <strong>Round-off</strong> (finite digits via chopping/rounding).</p>`
    },
    {
      h: 'Step-by-Step Solving Recipe (Pure Math)',
      html: `<ol class="steps">
  <li><strong>Round to 5 s.f. (symmetric rounding):</strong> Start at the first nonzero digit; if the discarded tail is <code>&lt; 5</code> keep, <code>&gt; 5</code> round up, <strong>exact <code>5</code></strong> round to the nearest <strong>even</strong> digit (<code>0.067005 → 0.06700</code> to 4 s.f. — CA1 Q11!).</li>
  <li><strong><code>k</code>-digit chopping arithmetic:</strong> Chop each operand to <code>k</code> s.f., compute, then <strong>chop the result back to <code>k</code> s.f.</strong> (<code>0.71428 + 0.33333 = 1.04761 → 1.0476</code>).</li>
  <li><strong>Compute <code>E<sub>a</sub>, E<sub>r</sub>, E<sub>p</sub></code>:</strong> Keep exact <code>x</code> in calculator <code>ANS</code>; compute <code>E<sub>a</sub> = |x − x*|</code>, divide by <code>|x|</code> for <code>E<sub>r</sub></code>, multiply by <code>100</code> for <code>E<sub>p</sub></code>.</li>
  <li><strong>Multivariable error propagation <code>W(u, v, y)</code>:</strong> Evaluate nominal <code>W</code> and all first partials at the point, take <strong>absolute values</strong> of every partial, sum <code>ΔW<sub>max</sub> = ∑|∂W/∂x<sub>i</sub>|Δx<sub>i</sub></code>, and divide by <code>|W|</code> for <code>E<sub>r</sub></code>.</li>
</ol>
<div class="warn"><span class="tag w">Slide Typos (Sec. 1.4 &amp; 1.13)</span> <strong>Sec. 1.4</strong> prints <code>π = 3.142857…</code> (that is <code>22/7</code>!) — always use calculator <code>π = 3.14159…</code> (<code>3.1415</code> chopped, <code>3.1416</code> rounded). <strong>Sec. 1.13</strong> misprints 4 d.p. max error as <code>5×10<sup>−4</sup></code> (true: <code>0.00005</code>) and divides bounds individually instead of <code>0.00010 / 0.2436 = 0.00041051</code>.</div>`
    },
    {
      h: 'Worked example 1 (simple): 5-digit chopping vs symmetric rounding of π, plus 5-digit floating-point addition (CA1 Trap!)',
      html: `<p><strong>Part A (Lecture Note Sec. 1.13):</strong> Approximate <code>π = 4 tan<sup>−1</sup>(1) = 3.1415926535…</code> to 5 significant digits by (i) chopping and (ii) rounding, and find the absolute, relative, and percentage relative errors for each.</p>
<ol class="steps">
  <li><strong>5-digit Chopping:</strong> Keep the first 5 significant digits and discard the rest → <code>x*<sub>chop</sub> = 3.1415</code>.
    <br><code>E<sub>a</sub> = |3.1415926535… − 3.1415| = 0.000092654 = 9.2654 × 10<sup>−5</sup></code>
    <br><code>E<sub>r</sub> = 0.00009265359 / 3.14159265359 = 0.000029493 = 2.9493 × 10<sup>−5</sup></code>
    <br><code>E<sub>p</sub> = E<sub>r</sub> × 100% = <strong>0.0029493%</strong></code>.</li>
  <li><strong>5-digit Symmetric Rounding:</strong> The 6th significant digit is <code>9 &gt; 5</code>, so add 1 to the 5th digit → <code>x*<sub>round</sub> = 3.1416</code>.
    <br><code>E<sub>a</sub> = |3.1415926535… − 3.1416| = 0.0000073464 = 7.3464 × 10<sup>−6</sup></code>
    <br><code>E<sub>r</sub> = 0.00000734641 / 3.14159265359 = 0.0000023384 = 2.3384 × 10<sup>−6</sup></code>
    <br><code>E<sub>p</sub> = E<sub>r</sub> × 100% = <strong>0.00023384%</strong></code>.</li>
</ol>
<p>Notice that rounding is over <strong>12× more accurate</strong> than chopping on <code>π</code>!</p>
<p><strong>Part B (2025/2026 CA 1 Option B Q7 &amp; Q18 — Real Exam Trap!):</strong> Suppose <code>x = 5/7</code> and <code>y = 1/3</code>. Use <strong>five-digit chopping</strong> arithmetic to compute <code>x + y</code>, and find the absolute error <code>E<sub>a</sub></code> and relative error <code>E<sub>r</sub></code>.</p>
<ol class="steps">
  <li><strong>Exact sum:</strong> <code>x + y = 5/7 + 1/3 = 22/21 = 1.0476190476…</code></li>
  <li><strong>Chop each operand to 5 s.f.:</strong>
    <br><code>fl(5/7) = fl(0.7142857…) = 0.71428</code> (leading zero is NOT significant; 5 digits are <code>7,1,4,2,8</code>)
    <br><code>fl(1/3) = fl(0.3333333…) = 0.33333</code></li>
  <li><strong>Add AND chop the result to 5 s.f. (THE TRAP!):</strong>
    <br>Raw sum: <code>0.71428 + 0.33333 = 1.04761</code> — count the significant digits: <code>1, 0, 4, 7, 6, 1</code> = <strong>6 significant digits!</strong>
    <br>In 5-digit chopping arithmetic, every intermediate result MUST also be chopped back to 5 s.f.: <code>fl(fl(x) + fl(y)) = <strong>1.0476</strong></code>!</li>
  <li><strong>Errors (true machine 5-digit chopping <code>1.0476</code>):</strong>
    <br><code>E<sub>a</sub> = |22/21 − 1.0476| = |1.0476190476 − 1.0476| = <strong>1.9048 × 10<sup>−5</sup></strong></code> (≈ <code>0.190 × 10<sup>−4</sup></code>, matching CA1 Q18 option b!)
    <br><code>E<sub>r</sub> = (1.90476 × 10<sup>−5</sup>) / (22/21) = <strong>1.8182 × 10<sup>−5</sup></strong></code> (≈ <code>0.182 × 10<sup>−4</sup></code>, matching CA1 Q7 option c!).</li>
</ol>
<div class="ok"><strong>Why students failed CA1 Q7 &amp; Q18:</strong> Students forgot to chop <code>1.04761</code> down to 5 s.f. (<code>1.0476</code>), computed <code>E<sub>a</sub> = 9.0476 × 10<sup>−6</sup></code> and <code>E<sub>r</sub> = 8.6364 × 10<sup>−6</sup></code>, saw neither in options (a)–(d), and wrongly ticked <em>"(e) None of the above"</em>! In <code>k</code>-digit floating-point arithmetic, <code>x ⊕ y = fl(fl(x) + fl(y))</code> — you MUST chop after the addition too!</div>`
    },
    {
      h: 'Worked example 2 (exam level): multivariable error propagation & Taylor truncation bound (Lecture Note Sec. 1.13 Ex. 5 & 6)',
      html: `<p><strong>Part A (Error Propagation — Sec. 1.13 Ex. 5):</strong> If <code>W = 7uv² / y³</code>, and the maximum error in each of <code>u, v, y</code> is <code>0.001</code>, compute the maximum absolute error <code>ΔW<sub>max</sub></code> and relative error <code>E<sub>r</sub></code> at <code>u = v = y = 1</code>.</p>
<ol class="steps">
  <li><strong>Evaluate nominal value:</strong> <code>W(1, 1, 1) = 7(1)(1)² / (1)³ = 7.0000</code>.</li>
  <li><strong>Compute all three first-order partial derivatives:</strong>
    <ul>
      <li><code>∂W/∂u = 7v² / y³</code> → at <code>(1, 1, 1)</code>: <code>7</code></li>
      <li><code>∂W/∂v = 14uv / y³</code> → at <code>(1, 1, 1)</code>: <code>14</code></li>
      <li><code>∂W/∂y = −21uv² / y⁴</code> → at <code>(1, 1, 1)</code>: <code>−21</code></li>
    </ul>
  </li>
  <li><strong>Maximum absolute error (take absolute values of every partial derivative!):</strong>
    <br><code>ΔW<sub>max</sub> = |∂W/∂u|Δu + |∂W/∂v|Δv + |∂W/∂y|Δy</code>
    <br><code>ΔW<sub>max</sub> = |7|(0.001) + |14|(0.001) + |−21|(0.001) = (7 + 14 + 21)(0.001) = <strong>0.042000</strong></code>.</li>
  <li><strong>Maximum relative error:</strong>
    <br><code>E<sub>r</sub> = ΔW<sub>max</sub> / |W| = 0.042 / 7 = <strong>0.0060000</strong></code> (or <strong><code>0.60000%</code></strong>).
    <br><em>Quick shortcut check using logarithmic differentiation:</em> <code>E<sub>r</sub>(W) ≤ E<sub>r</sub>(u) + 2E<sub>r</sub>(v) + 3E<sub>r</sub>(y) = 0.001 + 2(0.001) + 3(0.001) = 0.006</code> ✓.</li>
</ol>
<p><strong>Part B (Taylor Series Truncation — Sec. 1.13 Ex. 6):</strong> Give the Taylor expansion of <code>sin x</code> about <code>x = 0</code>, and estimate <code>sin 34°</code> to an accuracy of <code>0.001</code> (use radians).</p>
<ol class="steps">
  <li><strong>Taylor (Maclaurin) series:</strong> <code>sin x = x − x³/3! + x⁵/5! − x⁷/7! + …</code></li>
  <li><strong>Convert degrees to radians:</strong> <code>x = 34° × (π / 180°) = 0.59341195 rad</code> (<code>0.59341</code> to 5 s.f.).</li>
  <li><strong>Check alternating series truncation bound (first omitted term):</strong>
    <ul>
      <li>1 term (<code>x</code>): next term magnitude = <code>|x³/6| = 0.593412³/6 = 0.034827 &gt; 0.001</code> (not accurate enough).</li>
      <li>2 terms (<code>x − x³/6</code>): next term magnitude = <code>|x⁵/120| = 0.593412⁵/120 = 0.00061321 &lt; 0.001</code> ✓ (already within <code>0.001</code>!).</li>
      <li>3 terms (<code>x − x³/6 + x⁵/120</code>): next term magnitude = <code>|x⁷/5040| = 5.14 × 10<sup>−6</sup> ≪ 0.001</code>.</li>
    </ul>
  </li>
  <li><strong>Compute value:</strong>
    <ul>
      <li>2 terms: <code>0.593412 − 0.034827 = 0.55858</code> (exact <code>sin 34° = 0.55919</code>; <code>E<sub>a</sub> = 0.000608 &lt; 0.001</code> ✓).</li>
      <li>3 terms: <code>0.593412 − 0.034827 + 0.000613 = <strong>0.55920</strong></code> (<code>E<sub>a</sub> = 5.12 × 10<sup>−6</sup></code>, accurate to 4 d.p.!).</li>
    </ul>
  </li>
</ol>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Counting leading zeros as significant figures:</strong> <code>0.00207</code> has <strong>3 s.f.</strong> (<code>2, 0, 7</code>); <code>0.00200</code> also has <strong>3 s.f.</strong> (trailing zeros after a decimal point count).</li>
  <li><strong>Confusing 5 s.f. with 5 d.p.:</strong> <code>0.0045612</code> is 5 s.f. (7 d.p.); <code>123.46</code> is 5 s.f. (2 d.p.).</li>
  <li><strong>Dividing by <code>x*</code> instead of <code>|x|</code> in <code>E<sub>r</sub></code>:</strong> Always divide by the exact magnitude <code>|x|</code> (never <code>x*</code>, and never negative!).</li>
  <li><strong>Forgetting absolute value bars in <code>ΔW<sub>max</sub></code>:</strong> Take <code>|−21| = +21</code> so partial errors add up to the worst case instead of cancelling.</li>
  <li><strong>Forgetting to chop intermediate results or use radians:</strong> In <code>k</code>-digit chopping, chop the sum too (<code>1.04761 → 1.0476</code>); in Taylor trig series, always convert degrees to <strong>radians</strong>.</li>
</ul>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<ul>
  <li><strong>Where tested:</strong> Global precision rule across <strong>Q1–Q5</strong>, explicit <code>E<sub>a</sub></code> in <strong>Q2(a)(ii)</strong> &amp; <strong>Q5(a)</strong>, explicit <code>E<sub>r</sub></code> in <strong>Q5(b)(ii)</strong>, and exact definitions of <code>E<sub>a</sub>, E<sub>r</sub></code> (state <code>x ≠ 0</code>!).</li>
  <li><strong>Calculator sanity check:</strong> Keep 7–8 digits or use <code>ANS</code> internally so intermediate rounding never drifts your 5th digit; check <code>E<sub>a</sub>, E<sub>r</sub> ≥ 0</code>.</li>
  <li><strong>5 s.f. rule:</strong> Report every final numerical value to <strong>5 significant figures using symmetric rounding</strong> (exact <code>5</code> rounds to even).</li>
</ul>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'Distinguish clearly between inherent error, truncation error, and round-off error, giving one concrete example of each.',
      a: `<p><strong>Inherent error</strong> is already present in the problem statement before any numerical method begins — for instance, using a measured temperature <code>T = 25.3 °C</code> whose sensor has ±0.1 °C uncertainty, or assuming air resistance is zero in a projectile equation. <strong>Truncation error</strong> arises from replacing an infinite mathematical process with a finite approximation — for example, approximating <code>sin x</code> by its first two Taylor terms <code>x − x³/6</code>, or approximating an integral with Simpson's rule. <strong>Round-off error</strong> occurs because a computer or calculator can only store a finite number of digits — for example, storing <code>π</code> as <code>3.1416</code> (rounding) or <code>1/3</code> as <code>0.33333</code> (chopping).</p>`
    },
    {
      kind: 'Understanding',
      q: 'Why do digital computers prefer symmetric rounding over chopping, and what is the mathematical proof from Lecture Note Sec. 1.5?',
      a: `<p>For a normalized base-<code>b</code> floating-point number with <code>k</code> mantissa digits, chopping produces a relative representation error bounded by <code>|x − fl(x)| / |x| ≤ b<sup>1−k</sup></code>, whereas rounding produces <code>|x − fl(x)| / |x| ≤ (1/2) b<sup>1−k</sup></code>. Thus rounding cuts the worst-case relative error bound exactly in <strong>half</strong>. Furthermore, chopping is biased (always moving magnitudes toward zero, so errors accumulate in one direction over millions of additions), whereas symmetric rounding (round-half-to-even) rounds half-way ties up half the time and down half the time, preventing systematic statistical drift.</p>`
    },
    {
      kind: 'Application',
      q: 'Round each of the following to 4 significant figures using Prof. Muka\'s symmetric rounding rule (Sec. 1.5): (a) 57.0076, (b) 3.48645, (c) 0.067005, (d) 4.36225, (e) 27.355, (f) 27.365.',
      a: `<p>Count from the first nonzero digit and inspect the discarded tail after the 4th s.f.:</p>
<ul>
  <li>(a) <code>57.0076</code> → 5th digit is <code>7 &gt; 5</code> → <strong><code>57.01</code></strong>.</li>
  <li>(b) <code>3.48645</code> → discarded tail is <code>45 &lt; 50</code> (less than half a unit) → <strong><code>3.486</code></strong>.</li>
  <li>(c) <code>0.067005</code> → 4 s.f. are <code>6, 7, 0, 0</code>; 4th digit is <code>0</code> (even) and tail is exact <code>5</code> → <strong><code>0.06700</code></strong> (note: under naive round-half-up this would be <code>0.06701</code>, which was marked wrong in CA1 Q11!).</li>
  <li>(d) <code>4.36225</code> → discarded tail is <code>25 &lt; 50</code> → <strong><code>4.362</code></strong>.</li>
  <li>(e) <code>27.355</code> → 4th digit is <code>5</code> (odd) and tail is exact <code>5</code> → round up to even → <strong><code>27.36</code></strong>.</li>
  <li>(f) <code>27.365</code> → 4th digit is <code>6</code> (even) and tail is exact <code>5</code> → leave unchanged → <strong><code>27.36</code></strong>.</li>
</ul>`
    },
    {
      kind: 'Application',
      q: 'Compute √135 − √103 to 4 significant figures and to 5 significant figures, and explain why subtracting 4-s.f. rounded roots risks losing accuracy.',
      a: `<p>Exact values: <code>√135 = 11.61895004…</code> and <code>√103 = 10.14889157…</code>. Subtracting at full precision gives <code>11.61895004 − 10.14889157 = 1.47005847…</code>. Rounding at the end yields <strong><code>1.470</code></strong> (4 s.f.) and <strong><code>1.4701</code></strong> (5 s.f.). If instead you rounded each root to 4 s.f. first (<code>11.62 − 10.15 = 1.47</code>), you immediately lose one full significant digit because the leading digit <code>1</code> cancelled out — a mild example of <strong>loss of significance (catastrophic cancellation)</strong>. In exact algebra you can avoid cancellation by rationalizing: <code>√135 − √103 = (135 − 103) / (√135 + √103) = 32 / (11.619 + 10.149) = 32 / 21.768 = 1.4700</code>.</p>`
    },
    {
      kind: 'Exam style',
      marks: 4,
      q: '(Feb 2025 Exam Q3a) Define: (i) Absolute Error; (ii) Relative Error. Then evaluate both when exact x = 2/3 is approximated by x* = 0.6667 (report to 5 s.f.).',
      a: `<p>(i) <strong>Absolute Error (E<sub>a</sub>):</strong> If <code>x</code> is the exact (true) value and <code>x*</code> is its approximate value, the absolute error is the magnitude of their difference: <code>E<sub>a</sub> = |x − x*|</code>. (1 mark)</p>
<p>(ii) <strong>Relative Error (E<sub>r</sub>):</strong> The ratio of the absolute error to the magnitude of the exact value: <code>E<sub>r</sub> = |x − x*| / |x|</code>, provided <code>x ≠ 0</code> (and <code>x</code> is not close to zero). (1 mark)</p>
<p><strong>Evaluation for <code>x = 2/3 = 0.66666667…</code>, <code>x* = 0.6667</code>:</strong></p>
<ul>
  <li><code>E<sub>a</sub> = |2/3 − 0.6667| = 0.000033333… = <strong>3.3333 × 10<sup>−5</sup></strong></code>. (1 mark)</li>
  <li><code>E<sub>r</sub> = (3.3333333 × 10<sup>−5</sup>) / (2/3) = 0.000050000 = <strong>5.0000 × 10<sup>−5</sup></strong></code> (or <code>0.0050000%</code>). (1 mark)</li>
</ul>`
    },
    {
      kind: 'Tricky',
      q: 'What is the difference between overflow and underflow in IEEE-754 double precision, and why does overflow halt a program while underflow usually does not?',
      a: `<p>In 64-bit IEEE-754 double precision, normalized magnitudes lie between <code>2<sup>−1022</sup> ≈ 2.225 × 10<sup>−308</sup></code> (with <code>c = 1, f = 0</code>) and <code>2<sup>1023</sup>(2 − 2<sup>−52</sup>) ≈ 1.798 × 10<sup>308</sup></code> (with <code>c = 2046, f = 1 − 2<sup>−52</sup></code>). <strong>Underflow</strong> happens when a nonzero magnitude falls below <code>2<sup>−1022</sup></code>; because the value is already virtually indistinguishable from zero, computers normally replace it with <code>0</code> (or a subnormal number) and allow execution to continue. <strong>Overflow</strong> happens when a magnitude exceeds <code>2<sup>1023</sup>(2 − 2<sup>−52</sup>)</code>; there is no finite floating-point number close to it (any replacement would create an unbounded error), so execution halts (or produces <code>±Infinity</code>, which quickly corrupts subsequent operations into <code>NaN</code>).</p>`
    }
  ]
},
{
  id: 'N2',
  title: 'Root-finding for nonlinear equations: Bolzano IVT, Bisection, Regula-Falsi & Newton-Raphson',
  short: 'Nonlinear Roots',
  meta: 'Taught Topic 3 · Lecture Note Sec. 2.0–2.12 · Exam Q5(c) Focus',
  difficulty: 2,
  exam: 'Q5(c) Regula-Falsi',
  sections: [
    {
      kind: 'idea',
      html: `<strong>Exam Q5(c) Focus (Regula-Falsi) + Bisection &amp; Newton-Raphson:</strong> Solve <code>f(x) = 0</code> iteratively to 5 s.f. — master <strong>Regula-Falsi</strong> first for <strong>Q5(c)</strong>, plus compact recipes for Bisection and Newton-Raphson.`
    },
    {
      kind: 'def',
      h: 'Exact Formulas & Rules to Memorize',
      html: `<p><strong>Bolzano's Theorem / IVT (Sec. 2.5.1):</strong> If <code>f(x)</code> is continuous on <code>[a, b]</code> and <code>f(a)·f(b) &lt; 0</code> (opposite signs), at least one real root <code>α ∈ (a, b)</code> exists.</p>
<div class="callout"><strong>1. Regula-Falsi (Exam Q5c — MEMORIZE EXACT MINUS SIGNS!):</strong><br>
<code>x<sub>n+1</sub> = [ a<sub>n</sub>·f(b<sub>n</sub>) − b<sub>n</sub>·f(a<sub>n</sub>) ] / [ f(b<sub>n</sub>) − f(a<sub>n</sub>) ]</code><br>
<em>Bracket update (same as Bisection):</em> if <code>f(a<sub>n</sub>)·f(x<sub>n+1</sub>) &lt; 0</code> → <code>[a<sub>n</sub>, x<sub>n+1</sub>]</code>; else if <code>f(x<sub>n+1</sub>)·f(b<sub>n</sub>) &lt; 0</code> → <code>[x<sub>n+1</sub>, b<sub>n</sub>]</code>.<br><br>
<strong>2. Bisection Method (Sec. 2.7):</strong> &nbsp; <code>m<sub>i+1</sub> = (a<sub>i</sub> + b<sub>i</sub>) / 2</code> &nbsp; | &nbsp; Error bound: <code>|E<sub>n</sub>| ≤ (b₀ − a₀) / 2<sup>n</sup></code> (linear, <code>p = 1, C = 1/2</code>).<br><br>
<strong>3. Newton-Raphson (Sec. 2.12):</strong> &nbsp; <code>x<sub>n+1</sub> = x<sub>n</sub> − f(x<sub>n</sub>) / f'(x<sub>n</sub>)</code>, &nbsp; <code>f'(x<sub>n</sub>) ≠ 0</code> (quadratic <code>p = 2</code> at simple roots; linear at multiple roots).</div>
<p><strong>Symbols:</strong> <code>[a<sub>n</sub>, b<sub>n</sub>]</code> = bracket with opposite signs; <code>x<sub>n+1</sub></code> = new iterate; <code>E<sub>n</sub> = α − x<sub>n</sub></code> = error. <strong>Key derivatives:</strong> <code>d/dx(10<sup>x</sup>) = 10<sup>x</sup> ln(10)</code>; <code>d/dx(log<sub>10</sub> x) = 1 / (x ln 10)</code>.</p>`
    },
    {
      h: 'Step-by-Step Solving Recipe (Pure Math)',
      html: `<h4>Primary Recipe: Regula-Falsi (Exam Q5c)</h4>
<ol class="steps">
  <li><strong>Rewrite as <code>f(x) = 0</code>:</strong> Move every RHS term to the left (e.g. <code>2x − log<sub>10</sub>x = 7</code> → <code>f(x) = 2x − log<sub>10</sub>x − 7 = 0</code>). Put calculator in <strong>RAD</strong> mode if trig appears.</li>
  <li><strong>Verify Bolzano / IVT on <code>[a₀, b₀]</code>:</strong> Evaluate <code>f(a₀)</code> and <code>f(b₀)</code>; explicitly write <code>f(a₀)·f(b₀) &lt; 0 ⇒ root ∈ (a₀, b₀)</code>.</li>
  <li><strong>Compute <code>x<sub>n+1</sub></code> with MINUS signs:</strong> <code>x<sub>n+1</sub> = [a<sub>n</sub>·f(b<sub>n</sub>) − b<sub>n</sub>·f(a<sub>n</sub>)] / [f(b<sub>n</sub>) − f(a<sub>n</sub>)]</code>. Sanity check: <code>x<sub>n+1</sub></code> MUST lie strictly inside <code>(a<sub>n</sub>, b<sub>n</sub>)</code>!</li>
  <li><strong>Evaluate <code>f(x<sub>n+1</sub>)</code> and update the bracket:</strong> Replace whichever endpoint (<code>a<sub>n</sub></code> or <code>b<sub>n</sub></code>) has the <strong>same sign</strong> as <code>f(x<sub>n+1</sub>)</code> so the new endpoints keep opposite signs.</li>
  <li><strong>Repeat in a neat table</strong> (<code>n, a<sub>n</sub>, b<sub>n</sub>, f(a<sub>n</sub>), f(b<sub>n</sub>), x<sub>n+1</sub>, f(x<sub>n+1</sub>), Next Bracket</code>) for the requested iterations; keep full digits internally and report to <strong>5 s.f.</strong></li>
</ol>
<div class="warn"><span class="tag w">Critical Slide Typo in Sec. 2.11!</span> Prof. Muka's Lecture Note Sec. 2.11 mislabels the Regula-Falsi algorithm as "Bisection" AND misprints PLUS signs: <code>(a f(b) + b f(a)) / (f(a) + f(b))</code>! Using PLUS signs with signed <code>f(a), f(b)</code> is WRONG. Always use MINUS signs: <strong><code>(a<sub>n</sub>f(b<sub>n</sub>) − b<sub>n</sub>f(a<sub>n</sub>)) / (f(b<sub>n</sub>) − f(a<sub>n</sub>))</code></strong> (confirmed in CA1 Q9 &amp; Q12)!</div>
<h4>Quick Recipes: Bisection &amp; Newton-Raphson</h4>
<ul>
  <li><strong>Bisection:</strong> Same Steps 1, 2, 4 as Regula-Falsi, except Step 3 is simply <code>m = (a + b) / 2</code>. (If asked for the 9-step executable algorithm from Feb 2025 Q1a: 1. Start → 2. Define <code>f(x)</code> → 3. Enter <code>[a, b]</code> &amp; <code>ε</code> → 4. If <code>f(a)f(b) &lt; 0</code> go to 5 else error &amp; stop → 5. <code>x = (a+b)/2</code> → 6. If <code>f(a)f(x) &lt; 0</code> set <code>b = x</code> else set <code>a = x</code> → 7. If <code>|a − b| &lt; ε</code> go to 8 else go to 5 → 8. Print <code>x</code> → 9. Stop.)</li>
  <li><strong>Newton-Raphson:</strong> Rewrite <code>f(x) = 0</code> → differentiate <code>f'(x)</code> → starting from <code>x₀</code>, compute <code>f(x<sub>n</sub>)</code>, <code>f'(x<sub>n</sub>)</code>, and <code>x<sub>n+1</sub> = x<sub>n</sub> − f(x<sub>n</sub>)/f'(x<sub>n</sub>)</code> in a table (fails if <code>f'(x<sub>n</sub>) = 0</code>).</li>
</ul>`
    },
    {
      h: 'Worked example 1 (exam Q5c prototype — Feb 2026 Q3a): Regula-Falsi on x^x + 2x − 6 = 0 in [1, 2]',
      html: `<p><strong>Problem (Feb 2026 Past Exam Q3a — 10⅔ marks):</strong> Using the Regula-Falsi method, approximate the root of the nonlinear equation <code>f(x) = x<sup>x</sup> + 2x − 6 = 0</code>, given that the root lies in <code>[1, 2]</code>. Perform <strong>three (3) iterations</strong> (5 s.f. symmetric rounding).</p>
<p><strong>Step 0 — Verify Bolzano / IVT sign change:</strong></p>
<ul>
  <li><code>f(1) = 1¹ + 2(1) − 6 = 1 + 2 − 6 = −3.0000 &lt; 0</code></li>
  <li><code>f(2) = 2² + 2(2) − 6 = 4 + 4 − 6 = +2.0000 &gt; 0</code></li>
  <li>Since <code>f(1)·f(2) = (−3)(2) = −6 &lt; 0</code> and <code>f</code> is continuous on <code>[1, 2]</code>, a root <code>α ∈ (1, 2)</code> is guaranteed ✓.</li>
</ul>
<p><strong>Iteration 1 (<code>n = 0</code>):</strong> <code>a₀ = 1, b₀ = 2, f(a₀) = −3, f(b₀) = 2</code>.</p>
<p><code>x₁ = [1(2) − 2(−3)] / [2 − (−3)] = (2 + 6) / 5 = 8 / 5 = <strong>1.6000</strong></code>.</p>
<p>Evaluate <code>f(1.6) = (1.6)<sup>1.6</sup> + 2(1.6) − 6 = 2.1212507 + 3.2 − 6 = −0.67875 &lt; 0</code>.</p>
<p>Sign check: <code>f(1.6) &lt; 0</code> and <code>f(2) &gt; 0</code> → <code>f(1.6)·f(2) &lt; 0</code>, so replace <code>a</code>: new bracket is <code>[1.6000, 2.0000]</code>.</p>
<p><strong>Iteration 2 (<code>n = 1</code>):</strong> <code>a₁ = 1.6000, b₁ = 2, f(a₁) = −0.67875, f(b₁) = 2</code>.</p>
<p><code>x₂ = [1.6(2) − 2(−0.67875)] / [2 − (−0.67875)] = (3.2 + 1.35750) / 2.67875 = 4.55750 / 2.67875 = <strong>1.7014</strong></code> (exact <code>1.7013538</code>).</p>
<p>Evaluate <code>f(x₂) = (1.7013538)<sup>1.7013538</sup> + 2(1.7013538) − 6 = 2.46980 + 3.40271 − 6 = −0.12749 &lt; 0</code>.</p>
<p>Sign check: <code>f(x₂) &lt; 0</code> and <code>f(2) &gt; 0</code> → new bracket is <code>[1.7014, 2.0000]</code>.</p>
<p><strong>Iteration 3 (<code>n = 2</code>):</strong> <code>a₂ = 1.7013538, b₂ = 2, f(a₂) = −0.12749, f(b₂) = 2</code>.</p>
<p><code>x₃ = [1.7013538(2) − 2(−0.12749)] / [2 − (−0.12749)] = 3.65769 / 2.12749 = <strong>1.7192</strong></code> (exact <code>1.7192488</code>; <code>f(x₃) = −0.022832</code>).</p>
<div class="tablewrap"><table>
  <thead><tr><th>Iter <code>n</code></th><th><code>a<sub>n</sub></code></th><th><code>b<sub>n</sub></code></th><th><code>f(a<sub>n</sub>)</code></th><th><code>f(b<sub>n</sub>)</code></th><th><code>x<sub>n+1</sub></code> (5 s.f.)</th><th><code>f(x<sub>n+1</sub>)</code></th><th>Next Bracket</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>1.0000</td><td>2.0000</td><td>−3.0000</td><td>2.0000</td><td><strong>1.6000</strong></td><td>−0.67875</td><td>[1.6000, 2.0000]</td></tr>
    <tr><td>2</td><td>1.6000</td><td>2.0000</td><td>−0.67875</td><td>2.0000</td><td><strong>1.7014</strong></td><td>−0.12749</td><td>[1.7014, 2.0000]</td></tr>
    <tr><td>3</td><td>1.7014</td><td>2.0000</td><td>−0.12749</td><td>2.0000</td><td><strong>1.7192</strong></td><td>−0.022832</td><td>[1.7192, 2.0000]</td></tr>
  </tbody>
</table></div>
<div class="warn"><span class="tag w">Step-by-step rounding check</span> If you substitute the rounded <code>x₂ = 1.7014</code> into <code>f(x₂)</code> (giving <code>−0.12722</code>), you get <code>x₃ = 1.7193</code> (differs by 1 in the 5th s.f. vs <code>1.7192</code> from full-precision intermediates). Both are acceptable when intermediate steps are clearly shown; keeping full calculator precision internally gives <strong><code>1.7192</code></strong>. Notice also how endpoint <code>b = 2</code> stays stuck throughout — classic Regula-Falsi behavior on a convex curve!</div>`
    },
    {
      h: 'Worked example 2 (exam level): Newton-Raphson on 10^x + x − 4 = 0 (CA1 & Tutorial Q2d) AND Bisection on 3x − e^x = 0 (CA1)',
      html: `<p><strong>Part A — Newton-Raphson (CA1 Option B Q10, Q14, Q19 &amp; Tutorial Q2d):</strong> Find the approximate root of <code>f(x) = 10<sup>x</sup> + x − 4 = 0</code> with <code>x₀ = 0.5</code> (3 iterations).</p>
<p><strong>Crucial derivative step:</strong> Remember the exponential differentiation rule <code>d/dx (a<sup>x</sup>) = a<sup>x</sup> ln(a)</code>! So:</p>
<p><code>f'(x) = 10<sup>x</sup> ln(10) + 1</code> (where <code>ln(10) ≈ 2.3025851</code>).</p>
<div class="tablewrap"><table>
  <thead><tr><th>Iter <code>n</code></th><th><code>x<sub>n</sub></code></th><th><code>f(x<sub>n</sub>) = 10<sup>x<sub>n</sub></sup> + x<sub>n</sub> − 4</code></th><th><code>f'(x<sub>n</sub>) = 10<sup>x<sub>n</sub></sup> ln(10) + 1</code></th><th><code>x<sub>n+1</sub> = x<sub>n</sub> − f / f'</code></th></tr></thead>
  <tbody>
    <tr><td>0</td><td>0.50000</td><td>−0.33772</td><td><strong>8.2814</strong> (8.281413)</td><td><strong>0.54078</strong> (0.540781)</td></tr>
    <tr><td>1</td><td>0.54078</td><td>+0.014388</td><td>8.9983</td><td><strong>0.53918</strong> (0.539184)</td></tr>
    <tr><td>2</td><td>0.53918</td><td>+2.3516 × 10<sup>−5</sup></td><td>8.9689</td><td><strong>0.53918</strong> (0.539182)</td></tr>
  </tbody>
</table></div>
<p>Look at that quadratic convergence: <code>|f(x<sub>n</sub>)|</code> plunges from <code>3.4 × 10<sup>−1</sup></code> → <code>1.4 × 10<sup>−2</sup></code> → <code>2.4 × 10<sup>−5</sup></code> → <code>6.3 × 10<sup>−11</sup></code> in just 3 iterations!</p>
<p><strong>Part B — Bisection vs Regula-Falsi on <code>f(x) = 3x − e<sup>x</sup> = 0</code> in <code>[1, 2]</code> (CA1 Option B Q13 &amp; Q15):</strong></p>
<p>Check signs: <code>f(1) = 3 − e = +0.28172 &gt; 0</code>, <code>f(2) = 6 − e² = −1.3891 &lt; 0</code> → opposite signs ✓.</p>
<ul>
  <li><strong>Bisection:</strong>
    <ul>
      <li><code>m₁ = (1 + 2)/2 = 1.5000</code>, <code>f(1.5) = 4.5 − e<sup>1.5</sup> = +0.018311 &gt; 0</code>. Since <code>f(1.5) &gt; 0</code> and <code>f(2) &lt; 0</code>, new bracket is <code>[1.5, 2]</code>.</li>
      <li><code>m₂ = (1.5 + 2)/2 = <strong>1.7500</strong></code>, <code>f(1.75) = −0.50460 &lt; 0</code> → new bracket <code>[1.5, 1.75]</code>.</li>
      <li><code>m₃ = 1.6250</code> (<code>f = −0.20342</code>) → <code>[1.5, 1.625]</code>; <code>m₄ = 1.5625</code> (<code>f = −0.083233</code>).</li>
    </ul>
  </li>
  <li><strong>Regula-Falsi (first iterate <code>x₁</code>):</strong>
    <br><code>x₁ = [1(−1.389056) − 2(0.281718)] / [−1.389056 − 0.281718] = (−1.952492) / (−1.670774) = <strong>1.1686</strong></code> (<code>1.168615</code> to 6 d.p., matching CA1 Q13 option a!).</li>
</ul>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Sec. 2.11 Regula-Falsi PLUS-sign typo:</strong> NEVER use <code>+</code> signs! Always write <code>(a·f(b) − b·f(a)) / (f(b) − f(a))</code> and check <code>a<sub>n</sub> &lt; x<sub>n+1</sub> &lt; b<sub>n</sub></code>.</li>
  <li><strong>Replacing the wrong endpoint:</strong> Keep the two endpoints whose <code>f</code> values have <strong>opposite signs</strong>!</li>
  <li><strong>Forgetting <code>ln(10)</code> in derivatives:</strong> <code>d/dx(10<sup>x</sup>) = 10<sup>x</sup> ln(10)</code> and <code>d/dx(log<sub>10</sub> x) = 1 / (x ln 10)</code>.</li>
  <li><strong>Not rewriting as <code>f(x) = 0</code> first:</strong> Move RHS constants to LHS before evaluating <code>f(a), f(b)</code>.</li>
  <li><strong>DEG mode on calculator:</strong> Trig root problems (<code>sin x, cos x, tan x</code>) are ALWAYS in <strong>radians</strong>.</li>
</ul>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<ul>
  <li><strong>Exam Q5(c) = Regula-Falsi:</strong> Rewrite as <code>f(x) = 0</code>, show <code>f(a)·f(b) &lt; 0</code> (Bolzano/IVT), state the minus-sign formula, and present iterations in a clean table.</li>
  <li><strong>Calculator sanity check:</strong> Verify every <code>x<sub>n+1</sub></code> stays strictly inside <code>(a<sub>n</sub>, b<sub>n</sub>)</code>, check <code>|f(x<sub>n+1</sub>)|</code> shrinks, and keep calculator in <strong>RAD</strong> mode for trig.</li>
  <li><strong>5 s.f. rule:</strong> Keep full precision internally (<code>ANS</code>) and report every final iterate to <strong>5 s.f. symmetric rounding</strong>.</li>
</ul>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'State Bolzano\'s Theorem (IVT) and explain why f(a)·f(b) < 0 is sufficient to guarantee a root in (a, b) but NOT necessary for a root to exist.',
      a: `<p><strong>Bolzano's Theorem:</strong> If <code>f(x)</code> is continuous on <code>[a, b]</code> and <code>f(a)·f(b) &lt; 0</code> (opposite signs), then there exists at least one real root <code>α ∈ (a, b)</code> such that <code>f(α) = 0</code>. It is <em>sufficient</em> because a continuous curve cannot pass from negative to positive without crossing the x-axis. It is <em>not necessary</em> because <code>f(x)</code> can have an even number of roots in <code>(a, b)</code> — or an even-multiplicity root that touches the x-axis without crossing, like <code>f(x) = x²</code> on <code>[−1, 1]</code> where <code>f(−1) = 1 &gt; 0</code> and <code>f(1) = 1 &gt; 0</code> — so <code>f(a)·f(b) &gt; 0</code> even though a root exists at <code>x = 0</code>.</p>`
    },
    {
      kind: 'Understanding',
      q: 'Compare the convergence speed and reliability of Bisection, Regula-Falsi, and Newton-Raphson.',
      a: `<p><strong>Bisection</strong> is unconditionally reliable whenever <code>f</code> is continuous and <code>f(a)f(b) &lt; 0</code>, but converges only linearly with factor <code>1/2</code> per step (<code>~3.3</code> iterations per decimal digit). <strong>Regula-Falsi</strong> preserves the guaranteed bracket while using secant interpolation to weight toward the smaller function value; it usually converges faster than Bisection, though on strongly convex/concave curves one endpoint can remain fixed, slowing it to linear convergence. <strong>Newton-Raphson</strong> achieves quadratic convergence (<code>p = 2</code>, roughly doubling accurate digits every iteration) near simple roots, but requires computing <code>f'(x)</code> and is NOT guaranteed to converge — it fails if <code>f'(x<sub>n</sub>) = 0</code>, slows to linear at multiple roots, and can diverge from a poor starting guess <code>x₀</code>.</p>`
    },
    {
      kind: 'Application',
      q: 'How many Bisection iterations are required to guarantee an error of at most 10⁻⁴ starting from the bracket [1, 2]?',
      a: `<p>After <code>n</code> iterations, the Bisection error bound is <code>|E<sub>n</sub>| ≤ (b₀ − a₀) / 2<sup>n</sup> = (2 − 1) / 2<sup>n</sup> = 1 / 2<sup>n</sup></code>. We require <code>1 / 2<sup>n</sup> ≤ 10<sup>−4</sup></code>, which means <code>2<sup>n</sup> ≥ 10,000</code>. Taking logarithms: <code>n ≥ log₁₀(10,000) / log₁₀(2) = 4 / 0.30103 = 13.288</code>. Since <code>n</code> must be an integer, at least <strong><code>n = 14</code> iterations</strong> are required (check: <code>2<sup>13</sup> = 8192 &lt; 10000</code>, <code>2<sup>14</sup> = 16384 ≥ 10000</code> ✓).</p>`
    },
    {
      kind: 'Application',
      q: 'Apply 2 iterations of Regula-Falsi to 2x − log₁₀(x) = 7 on [3.5, 4] (Lecture Note Sec. 2.11 Ex. 2) to 5 s.f.',
      a: `<p>Rewrite as <code>f(x) = 2x − log<sub>10</sub>(x) − 7 = 0</code>. Endpoint check: <code>f(3.5) = 7 − 0.54407 − 7 = −0.54407 &lt; 0</code>, <code>f(4) = 8 − 0.60206 − 7 = +0.39794 &gt; 0</code> (opposite signs ✓).</p>
<ul>
  <li><strong>Iter 1:</strong> <code>x₁ = [3.5(0.39794) − 4(−0.54407)] / [0.39794 − (−0.54407)] = 3.56907 / 0.94201 = <strong>3.7888</strong></code>. Then <code>f(3.7888) = −0.00093751 &lt; 0</code> → new bracket <code>[3.7888, 4]</code>.</li>
  <li><strong>Iter 2:</strong> <code>x₂ = [3.7888(0.39794) − 4(−0.00093751)] / [0.39794 + 0.00093751] = <strong>3.7893</strong></code> (<code>f(x₂) = −1.5259 × 10<sup>−6</sup></code> — already accurate to 5 s.f. in just 2 steps!).</li>
</ul>`
    },
    {
      kind: 'Exam style',
      marks: 6,
      q: '(Feb 2025 Exam Q1b & CA1 2024 L1) Perform 2 iterations of Newton-Raphson on F(x) = x⁵ − 4.5x⁴ + 4.55x³ + 2.675x² − 3.3x − 1.4375 starting at x₀ = −0.51. Given exact root α = −0.5, compute Eₐ at x₁ and Eᵣ at x₂.',
      a: `<p><strong>Derivative:</strong> <code>F'(x) = 5x⁴ − 18x³ + 13.65x² + 5.35x − 3.3</code>.</p>
<ul>
  <li><strong>Iteration 1 (<code>x₀ = −0.51</code>):</strong> <code>F(−0.51) = −0.0012311</code>, <code>F'(−0.51) = 0.24784</code>.
    <br><code>x₁ = −0.51 − (−0.0012311 / 0.24784) = <strong>−0.50503</strong></code> (<code>−0.5050327</code>).
    <br><code>E<sub>a</sub>(x₁) = |−0.5 − (−0.5050327)| = <strong>0.0050327</strong></code> (<code>0.005033</code> to 6 d.p.).</li>
  <li><strong>Iteration 2 (<code>x₁ = −0.5050327</code>):</strong> <code>F(x₁) = −0.00030978</code>, <code>F'(x₁) = 0.12352</code>.
    <br><code>x₂ = −0.5050327 − (−0.00030978 / 0.12352) = <strong>−0.50252</strong></code> (<code>−0.5025246</code>).
    <br><code>E<sub>r</sub>(x₂) = |−0.5 − (−0.5025246)| / |−0.5| = 0.0025246 / 0.5 = <strong>0.0050493</strong></code> (<code>0.00505</code> to 5 d.p.).</li>
</ul>
<p><em>Insight:</em> Notice the error roughly halves each step (<code>0.01 → 0.00503 → 0.00252</code>) instead of squaring! That is because <code>α = −0.5</code> is a <strong>double root</strong> (<code>F(−0.5) = F'(−0.5) = 0</code>), reducing Newton-Raphson to linear convergence.</p>`
    },
    {
      kind: 'Tricky',
      q: 'Why does Bisection fail on f(x) = tan x on [1, 2] even though f(1) = +1.5574 > 0 and f(2) = −2.1850 < 0 have opposite signs?',
      a: `<p>Bolzano's Theorem requires <strong>continuity</strong> on the entire closed interval <code>[a, b]</code>, not just opposite signs at the endpoints! On <code>[1, 2]</code>, <code>tan x</code> has a vertical asymptote (infinite discontinuity) at <code>x = π/2 ≈ 1.5708</code> where the sign jumps from <code>+∞</code> to <code>−∞</code> without ever passing through zero. Bisection blindly chases the sign change and converges to the singularity <code>π/2</code>, which is NOT a root (<code>f(π/2)</code> is undefined)!</p>`
    }
  ]
}
]);

/* 70-sen317-11-topics-b.js */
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

/* 70-sen317-12-topics-c.js */
addTopics('sen317', [
{
  id: 'N5',
  title: 'Curve fitting & method of least squares: linear, quadratic, exponential y = ab^x & power y = ax^b',
  short: 'Least Squares & y=ab^x',
  meta: 'Taught Topic 6A · Lecture Note Sec. 4.1–4.5 · COMPULSORY EXAM Q1(a) FOCUS!',
  difficulty: 2,
  exam: 'COMPULSORY Q1(a)!',
  sections: [
    {
      kind: 'idea',
      html: `<strong>Solves Compulsory Exam Q1(a) (~12–13 marks):</strong> fit an <strong>exponential curve <code>y = ab<sup>x</sup></code></strong> to data by least squares (linearize with <code>log<sub>10</sub></code>, solve the 2×2 normal equations, back-transform <code>a = 10<sup>A</sup>, b = 10<sup>B</sup></code>) and estimate <code>y</code> at a given <code>x*</code>.`
    },
    {
      kind: 'def',
      h: 'Exact Formulas to Memorize',
      html: `<div class="callout"><strong>PRIMARY — Exponential Fit <code>y = ab<sup>x</sup></code> (Compulsory Q1a):</strong><br>
Linearize: <code>log<sub>10</sub> y = log<sub>10</sub> a + x log<sub>10</sub> b</code> &nbsp;⇒&nbsp; <code>Y = A + Bx</code><br>
Symbols: <code>Y = log<sub>10</sub> y</code> (log <code>y</code> ONLY, NOT <code>x</code>), <code>A = log<sub>10</sub> a</code>, <code>B = log<sub>10</sub> b</code>, <code>n</code> = number of data pairs.<br>
<strong>2×2 Normal Equations:</strong><br>
<code>n A + (∑ x) B = ∑ Y</code><br>
<code>(∑ x) A + (∑ x²) B = ∑ xY</code><br>
<strong>Closed Form:</strong> <code>B = [n(∑ xY) − (∑ x)(∑ Y)] / [n(∑ x²) − (∑ x)²]</code>, &nbsp; <code>A = [∑ Y − B(∑ x)] / n</code><br>
<strong>Back-Transform:</strong> <code>a = 10<sup>A</sup></code>, &nbsp; <code>b = 10<sup>B</sup></code> &nbsp;⇒&nbsp; <code>y = a · b<sup>x</sup></code></div>
<p><strong>Reference (other least-squares forms):</strong></p>
<ul>
  <li><strong>Linear <code>y = a₀ + a₁x</code>:</strong> <code>m a₀ + (∑x)a₁ = ∑y</code>; <code>(∑x)a₀ + (∑x²)a₁ = ∑xy</code> → <code>a₁ = [m∑xy − (∑x)(∑y)] / [m∑x² − (∑x)²]</code>, <code>a₀ = [∑y − a₁∑x]/m</code>.</li>
  <li><strong>Quadratic <code>P₂(x) = a₀ + a₁x + a₂x²</code>:</strong> 3×3 normal eqs with rows <code>[m, ∑x, ∑x² | ∑y]</code>, <code>[∑x, ∑x², ∑x³ | ∑xy]</code>, <code>[∑x², ∑x³, ∑x⁴ | ∑x²y]</code>.</li>
  <li><strong>Power <code>y = ax<sup>b</sup></code>:</strong> log BOTH sides → <code>Y = A + bX</code> (<code>X = log<sub>10</sub> x, Y = log<sub>10</sub> y, A = log<sub>10</sub> a</code>); solve 2×2 for <code>A, b</code>; back-transform ONLY <code>a = 10<sup>A</sup></code> (<code>b</code> stays as-is).</li>
</ul>`
    },
    {
      h: 'Step-by-Step Solving Recipe (Pure Math)',
      html: `<ol class="steps">
  <li><strong>Write the linearization:</strong> State <code>y = ab<sup>x</sup> ⇒ log<sub>10</sub> y = log<sub>10</sub> a + x log<sub>10</sub> b ⇒ Y = A + Bx</code>, with <code>Y = log<sub>10</sub> y</code>, <code>A = log<sub>10</sub> a</code>, <code>B = log<sub>10</sub> b</code>.</li>
  <li><strong>Build the 5-column table:</strong> Columns <code>x | y | Y = log<sub>10</sub> y | x² | xY</code>. Keep 5–6 s.f. per cell (watch negative <code>Y</code> when <code>0 &lt; y &lt; 1</code>), then sum bottom row for <code>∑x, ∑Y, ∑x², ∑xY</code>.</li>
  <li><strong>Plug sums into the 2×2 normal equations:</strong> Write <code>nA + (∑x)B = ∑Y</code> and <code>(∑x)A + (∑x²)B = ∑xY</code>.</li>
  <li><strong>Solve for <code>B</code> then <code>A</code>:</strong> Punch <code>D = n(∑x²) − (∑x)²</code>, then <code>B = [n(∑xY) − (∑x)(∑Y)] / D</code>, then <code>A = [∑Y − B(∑x)] / n</code>.</li>
  <li><strong>Back-transform to <code>a</code> and <code>b</code>:</strong> Punch <code>a = 10<sup>A</sup></code> and <code>b = 10<sup>B</sup></code> (5 s.f. symmetric rounding) and write <code>y = a · b<sup>x</sup></code>.</li>
  <li><strong>Predict <code>y(x*)</code>:</strong> Punch <code>a × (b)<sup>x*</sup></code> and round final answer to <strong>5 s.f.</strong></li>
</ol>`
    },
    {
      h: 'Worked example 1 (COMPULSORY EXAM Q1a Prototype #1 — Tutorial Q5 / Sec. 4.5): fit y = ab^x and predict y(8)',
      html: `<p><strong>Problem (Tutorial Q5 &amp; Lecture Note Sec. 4.5):</strong> Find the best values of <code>a</code> and <code>b</code> in the law <code>y = ab<sup>x</sup></code> by the method of least squares for the table below, and hence estimate <code>y</code> when <code>x = 8</code> (5 s.f. symmetric rounding).</p>
<p><strong>Step 1 — Linearize:</strong> <code>log<sub>10</sub> y = log<sub>10</sub> a + x log<sub>10</sub> b ⇒ Y = A + Bx</code>, where <code>Y = log<sub>10</sub> y</code>, <code>A = log<sub>10</sub> a</code>, <code>B = log<sub>10</sub> b</code>, and <code>n = 5</code>.</p>
<p><strong>Step 2 — Complete Summation Table (Python-verified, 5 s.f. display; full precision summed):</strong></p>
<div class="tablewrap"><table>
  <thead><tr><th><code>x</code></th><th><code>y</code></th><th><code>Y = log<sub>10</sub> y</code></th><th><code>x²</code></th><th><code>xY</code></th></tr></thead>
  <tbody>
    <tr><td>2</td><td>2.5</td><td>0.39794</td><td>4</td><td>0.79588</td></tr>
    <tr><td>5</td><td>2.0</td><td>0.30103</td><td>25</td><td>1.5051</td></tr>
    <tr><td>10</td><td>4.0</td><td>0.60206</td><td>100</td><td>6.0206</td></tr>
    <tr><td>14</td><td>1.4</td><td>0.14613</td><td>196</td><td>2.0458</td></tr>
    <tr><td>20</td><td>0.97</td><td>−0.013228</td><td>400</td><td>−0.26457</td></tr>
    <tr><td><strong>∑x = 51</strong></td><td>—</td><td><strong>∑Y = 1.4339</strong> (1.43393)</td><td><strong>∑x² = 725</strong></td><td><strong>∑xY = 10.103</strong> (10.10287)</td></tr>
  </tbody>
</table></div>
<p><strong>Step 3 — Solve the 2×2 Normal Equations:</strong></p>
<ul>
  <li><code>5A + 51B = 1.43393</code> &nbsp; (1)</li>
  <li><code>51A + 725B = 10.10287</code> &nbsp; (2)</li>
  <li>Multiply (1) by 51: <code>255A + 2601B = 73.13043</code>; multiply (2) by 5: <code>255A + 3625B = 50.51435</code>.</li>
  <li>Subtract: <code>−1024B = 22.61608 ⇒ B = −22.61608 / 1024 = <strong>−0.022086</strong></code>.</li>
  <li>Back-substitute into (1): <code>5A = 1.43393 − 51(−0.0220860) = 2.56032 ⇒ A = <strong>0.51206</strong></code>.</li>
</ul>
<p><strong>Step 4 — Back-Transform to <code>a</code> and <code>b</code>:</strong></p>
<ul>
  <li><code>a = 10<sup>A</sup> = 10<sup>0.512063</sup> = <strong>3.2514</strong></code></li>
  <li><code>b = 10<sup>B</sup> = 10<sup>−0.0220860</sup> = <strong>0.95042</strong></code></li>
  <li><strong>Fitted Exponential Curve:</strong> <code><strong>y = 3.2514 (0.95042)<sup>x</sup></strong></code>.</li>
</ul>
<p><strong>Step 5 — Predict <code>y(8)</code>:</strong></p>
<p><code>y(8) = 3.2514 × (0.95042)<sup>8</sup> = 3.2514 × 0.66575 = <strong>2.1646</strong></code> (both full-precision and 5 s.f. table arithmetic give <code>2.1646</code>!).</p>`
    },
    {
      h: 'Worked example 2 (COMPULSORY EXAM Q1a Prototype #2 — Sec. 4.5 Ex. 3): decaying exponential y = ab^x & prediction at x = 3.5',
      html: `<p><strong>Problem (Lecture Note Sec. 4.5 Exercise 3):</strong> Fit a curve of the form <code>y = ab<sup>x</sup></code> to the data below and estimate <code>y</code> at <code>x = 3.5</code> (5 s.f. symmetric rounding).</p>
<div class="tablewrap"><table>
  <thead><tr><th><code>x</code></th><th><code>y</code></th><th><code>Y = log<sub>10</sub> y</code></th><th><code>x²</code></th><th><code>xY</code></th></tr></thead>
  <tbody>
    <tr><td>1</td><td>151</td><td>2.17898</td><td>1</td><td>2.17898</td></tr>
    <tr><td>2</td><td>100</td><td>2.00000</td><td>4</td><td>4.00000</td></tr>
    <tr><td>3</td><td>61</td><td>1.78533</td><td>9</td><td>5.35599</td></tr>
    <tr><td>4</td><td>50</td><td>1.69897</td><td>16</td><td>6.79588</td></tr>
    <tr><td>5</td><td>20</td><td>1.30103</td><td>25</td><td>6.50515</td></tr>
    <tr><td>6</td><td>8</td><td>0.90309</td><td>36</td><td>5.41854</td></tr>
    <tr><td><strong>∑x = 21</strong></td><td>—</td><td><strong>∑Y = 9.8674</strong> (9.86740)</td><td><strong>∑x² = 91</strong></td><td><strong>∑xY = 30.255</strong> (30.25454)</td></tr>
  </tbody>
</table></div>
<ol class="steps">
  <li><strong>Normal equations (<code>n = 6</code>):</strong>
    <br><code>6A + 21B = 9.86740</code> &nbsp; (1)
    <br><code>21A + 91B = 30.25454</code> &nbsp; (2)</li>
  <li><strong>Solve directly via closed-form formula:</strong>
    <br>Denominator: <code>n(∑x²) − (∑x)² = 6(91) − 21² = 546 − 441 = 105</code>.
    <br><code>B = [6(30.25454) − 21(9.86740)] / 105 = (181.52724 − 207.21540) / 105 = −25.68816 / 105 = <strong>−0.24465</strong></code>.
    <br><code>A = [9.86740 − 21(−0.244649)] / 6 = 15.00503 / 6 = <strong>2.5008</strong></code>.</li>
  <li><strong>Back-transform:</strong>
    <br><code>a = 10<sup>2.50084</sup> = <strong>316.84</strong></code>, &nbsp; <code>b = 10<sup>−0.244649</sup> = <strong>0.56931</strong></code>.
    <br>Fitted model: <code><strong>y = 316.84 (0.56931)<sup>x</sup></strong></code>.</li>
  <li><strong>Estimate at <code>x = 3.5</code>:</strong>
    <br><code>y(3.5) = 316.84 × (0.56931)<sup>3.5</sup> = 316.84 × 0.139228 = <strong>44.113</strong></code> (sensibly right between <code>y(3) = 61</code> and <code>y(4) = 50</code>, tracking the smooth decay!).</li>
</ol>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Stopping at <code>A, B</code>:</strong> You MUST back-transform <code>a = 10<sup>A</sup>, b = 10<sup>B</sup></code> before reporting <code>y = ab<sup>x</sup></code>.</li>
  <li><strong>Mixing <code>log<sub>10</sub></code> and <code>ln</code>:</strong> Stick to <code>log<sub>10</sub></code> and <code>10<sup>(·)</sup></code> throughout to match Prof. Muka's rubric.</li>
  <li><strong>Logging <code>x</code> in <code>y = ab<sup>x</sup></code>:</strong> Only log <code>y</code>! (Logging both <code>x</code> and <code>y</code> is ONLY for power curve <code>y = ax<sup>b</sup></code>.)</li>
  <li><strong>Sign &amp; sum errors:</strong> Watch negative <code>Y = log<sub>10</sub> y</code> when <code>0 &lt; y &lt; 1</code>, and never confuse <code>∑(x²)</code> with <code>(∑x)²</code>.</li>
</ul>
<div class="warn"><span class="tag w">Verified Lecture Note Typos (Sec. 4.3 &amp; 4.5)</span>
<ul>
  <li><strong>Sec. 4.5 Ex. (Tut Q5):</strong> Misprints <code>log<sub>10</sub>(2.0) = 0.310</code> instead of <code>0.30103</code> → gives <code>a = 3.2814, b = 0.9499</code> instead of true <strong><code>a = 3.2514, b = 0.95042</code></strong>.</li>
  <li><strong>Sec. 4.3 Quadratic (Feb 2026 Q1a / CA2 Table 1):</strong> Misprints <code>0.15 × 1.004 = 1.1506</code> instead of <code>0.1506</code> (+1.0 error), yielding <code>−40.3242x² + 33.025x − 2.90469</code> instead of true <strong><code>1.0113 − 0.32570x + 1.1473x²</code></strong>.</li>
  <li><strong>Sec. 4.3 Straight Line:</strong> Row <code>x = 7, y = 10.1</code> prints <code>xy = 70.1</code> instead of <code>70.7</code> (sum <code>572.4</code> used the correct <code>70.7</code>).</li>
</ul></div>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p><strong>Compulsory Q1(a) (~12–13 marks):</strong> Show linearization <code>Y = A + Bx</code>, state the 2×2 normal equations, draw the 5-column table (<code>x, y, Y, x², xY</code>) with totals, solve for <code>A, B</code>, back-transform <code>a = 10<sup>A</sup>, b = 10<sup>B</sup></code>, and compute <code>y(x*)</code>.<br>
<strong>Calculator sanity check:</strong> Plug one table <code>x</code> back into <code>a·b<sup>x</sup></code> — it should land near that row's <code>y</code>, and <code>y(x*)</code> should sit sensibly between neighboring table values.<br>
<strong>Rounding rule:</strong> Keep 6+ digits in intermediate sums and round <code>a, b, y(x*)</code> to <strong>5 s.f. symmetric rounding</strong>.</p>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'What is the fundamental difference between least-squares curve fitting and polynomial interpolation, and when should you use each?',
      a: `<p><strong>Polynomial interpolation</strong> constructs a polynomial of degree <code>n</code> that passes <em>exactly</em> through all <code>n + 1</code> given data points (zero residual at every node); it is ideal when data values come from an exact mathematical table or high-precision formula (e.g. <code>sin x</code> or <code>√(1 + x)</code>). <strong>Least-squares curve fitting</strong> fits a simpler low-degree curve (e.g. straight line, parabola, or exponential <code>y = ab<sup>x</sup></code>) with far fewer parameters than data points, minimizing the sum of squared vertical errors <code>E = ∑(y<sub>i</sub> − P(x<sub>i</sub>))²</code>; it is essential for noisy experimental measurements where forcing an exact pass through every dot would amplify noise into wild oscillations.</p>`
    },
    {
      kind: 'Understanding',
      q: 'List the three methods of curve fitting given in Lecture Note Sec. 4.2, and explain why the Method of Least Squares is preferred.',
      a: `<p>The three methods of curve fitting in Sec. 4.2 are: (1) <strong>The Graphical Method</strong>, (2) <strong>The Method of Group Averages</strong>, and (3) <strong>The Method of Least Squares</strong>. The Method of Least Squares is preferred because it is completely objective and yields a <strong>unique</strong> set of optimal constants for the fitting curve (provided the <code>x<sub>i</sub></code> are distinct), whereas graphical fitting varies from person to person and group averages depend arbitrarily on how you partition the data.</p>`
    },
    {
      kind: 'Application',
      q: '(Feb 2025 Exam Q1c) Use the method of least squares to find the best-fit straight line P₁(x) = a₀ + a₁x for (2, 3), (3, 3.7), (4, 5.2), (5, 5.3) and compute P₁(2.9) to 5 s.f.',
      a: `<p>With <code>m = 4</code>: <code>∑x = 2 + 3 + 4 + 5 = 14</code>, <code>∑y = 3 + 3.7 + 5.2 + 5.3 = 17.2</code>, <code>∑x² = 4 + 9 + 16 + 25 = 54</code>, <code>∑xy = 6 + 11.1 + 20.8 + 26.5 = 64.4</code>.</p>
<ul>
  <li>Denominator: <code>m(∑x²) − (∑x)² = 4(54) − 14² = 216 − 196 = 20</code>.</li>
  <li><code>a₁ = [4(64.4) − 14(17.2)] / 20 = (257.6 − 240.8) / 20 = 16.8 / 20 = <strong>0.84000</strong></code>.</li>
  <li><code>a₀ = [54(17.2) − 64.4(14)] / 20 = (928.8 − 901.6) / 20 = 27.2 / 20 = <strong>1.3600</strong></code>.</li>
  <li>Line: <code>P₁(x) = 1.3600 + 0.84000x</code>. At <code>x = 2.9</code>: <code>P₁(2.9) = 1.36 + 0.84(2.9) = <strong>3.7960</strong></code>.</li>
</ul>`
    },
    {
      kind: 'Application',
      q: '(Lecture Note Sec. 4.5 Ex. 4) Explain how to linearize the thermodynamic gas law ρ·v^γ = k and solve for k and γ using the data v = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0], ρ = [1.62, 1.00, 0.75, 0.62, 0.52, 0.46].',
      a: `<p>Rewrite <code>ρ·v<sup>γ</sup> = k</code> as <code>ρ = k · v<sup>−γ</sup></code> (a power law with <code>y = ρ, x = v, a = k, b = −γ</code>). Take <code>log<sub>10</sub></code> of both sides: <code>log<sub>10</sub> ρ = log<sub>10</sub> k − γ log<sub>10</sub> v</code>, i.e., <code>Y = A + bX</code> where <code>Y = log<sub>10</sub> ρ, X = log<sub>10</sub> v, A = log<sub>10</sub> k, b = −γ</code>. Solving the 2×2 normal equations in Python (<code>n = 6</code>) gives <code>A = −0.00089013</code> and <code>b = −0.70297</code>. Back-transforming gives <code>k = 10<sup>A</sup> = <strong>0.99795</strong></code> and <code>γ = −b = <strong>0.70297</strong></code>, so <code><strong>ρ·v<sup>0.70297</sup> = 0.99795</strong></code>.</p>`
    },
    {
      kind: 'Exam style',
      marks: 10,
      q: '(Feb 2026 Q1a) State the 3×3 normal equations for fitting P₂(x) = a₀ + a₁x + a₂x² to (0, 1.0), (0.15, 1.004), (0.31, 1.031), (0.5, 1.117), (0.6, 1.223), (0.75, 1.422), give the true 5 s.f. solution and P₂(0.2), and explain why Prof. Muka\'s lecture note obtained a different polynomial.',
      a: `<p>With <code>m = 6</code>, the exact Python-verified sums are: <code>∑x = 2.3100</code>, <code>∑x² = 1.2911</code>, <code>∑x³ = 0.79604</code>, <code>∑x⁴ = 0.51825</code>, <code>∑y = 6.7970</code>, <code>∑xy = 2.8290</code>, <code>∑x²y = 1.6411</code>.</p>
<p><strong>True Normal Equations:</strong> <code>6a₀ + 2.31a₁ + 1.2911a₂ = 6.797</code>; <code>2.31a₀ + 1.2911a₁ + 0.796041a₂ = 2.82901</code>; <code>1.2911a₀ + 0.796041a₁ + 0.518248a₂ = 1.64107</code>.</p>
<p><strong>True Solution:</strong> <code>a₀ = 1.0113, a₁ = −0.32570, a₂ = 1.1473</code> → <code>P₂(x) = 1.0113 − 0.32570x + 1.1473x²</code>, giving <code>P₂(0.2) = <strong>0.99209</strong></code> and tiny residual <code>E = 0.00094525</code>. Prof. Muka's lecture note accidentally misprinted <code>0.15 × 1.004 = 0.1506</code> as <code>1.1506</code> (+1.0 error in <code>∑xy</code> → <code>3.82901</code>), producing the erroneous coefficients <code>(−2.9047, 33.025, −40.324)</code>.</p>`
    },
    {
      kind: 'Tricky',
      q: 'If you linearize y = ab^x using natural logarithms (ln) instead of base-10 logarithms (log₁₀), will you get different values of a and b?',
      a: `<p><strong>No — you get the EXACT same values of <code>a</code> and <code>b</code>!</strong> Because <code>ln(y) = ln(10) · log<sub>10</sub>(y)</code>, switching from <code>log<sub>10</sub></code> to <code>ln</code> simply multiplies every <code>Y<sub>i</sub></code> (and thus both right-hand sides of the normal equations) by the constant factor <code>ln(10) ≈ 2.302585</code>. Therefore <code>A<sub>ln</sub> = A<sub>10</sub> · ln(10)</code> and <code>B<sub>ln</sub> = B<sub>10</sub> · ln(10)</code>, and when you back-transform via <code>e<sup>A<sub>ln</sub></sup> = (e<sup>ln 10</sup>)<sup>A<sub>10</sub></sup> = 10<sup>A<sub>10</sub></sup> = a</code> (and identically for <code>b</code>), the scaling factor cancels completely! Still, use <code>log<sub>10</sub></code> in the exam so every intermediate number matches Prof. Muka's rubric.</p>`
    }
  ]
},
{
  id: 'N6',
  title: 'Polynomial interpolation: Newton\'s divided difference P₂(x) & Lagrange interpolating polynomials',
  short: 'Newton & Lagrange',
  meta: 'Taught Topic 6B–C · Lecture Note Sec. 4.6.1–4.6.4 · COMPULSORY Q1(b) + Q4(c)!',
  difficulty: 2,
  exam: 'COMPULSORY Q1(b) + Q4(c)',
  sections: [
    {
      kind: 'idea',
      html: `<strong>Solves Compulsory Exam Q1(b) (~12 marks) &amp; Optional Q4(c):</strong> construct the unique degree-2 interpolating polynomial <code>P₂(x)</code> through 3 nodes using <strong>Newton's Divided Difference</strong> (Q1b) or <strong>Lagrange Interpolation</strong> (Q4c), and evaluate <code>P₂(x*)</code>.`
    },
    {
      kind: 'def',
      h: 'Exact Formulas to Memorize',
      html: `<div class="callout"><strong>1. Newton's Divided Difference <code>P₂(x)</code> (Compulsory Q1b — works for equal OR unequal spacing!):</strong><br>
<code>f[x<sub>i</sub>] = f(x<sub>i</sub>)</code> &nbsp; (zeroth DD = raw function value)<br>
<code>f[x<sub>i</sub>, x<sub>i+1</sub>] = ( f[x<sub>i+1</sub>] − f[x<sub>i</sub>] ) / ( x<sub>i+1</sub> − x<sub>i</sub> )</code> &nbsp; (1st DD)<br>
<code>f[x₀, x₁, x₂] = ( f[x₁, x₂] − f[x₀, x₁] ) / ( x₂ − x₀ )</code> &nbsp; (2nd DD — divide by OUTERMOST <code>x₂ − x₀</code>!)<br>
<code><strong>P₂(x) = f[x₀] + f[x₀, x₁](x − x₀) + f[x₀, x₁, x₂](x − x₀)(x − x₁)</strong></code></div>
<div class="callout"><strong>2. Lagrange Degree-2 Polynomial <code>P₂(x)</code> (Optional Q4c):</strong><br>
<code>L₀(x) = (x − x₁)(x − x₂) / [(x₀ − x₁)(x₀ − x₂)]</code><br>
<code>L₁(x) = (x − x₀)(x − x₂) / [(x₁ − x₀)(x₁ − x₂)]</code><br>
<code>L₂(x) = (x − x₀)(x − x₁) / [(x₂ − x₀)(x₂ − x₁)]</code><br>
<code><strong>P₂(x) = f(x₀)L₀(x) + f(x₁)L₁(x) + f(x₂)L₂(x)</strong></code> &nbsp; (Mandatory check: <code>L₀ + L₁ + L₂ = 1</code>)</div>
<p><strong>Interpolation Error Formula (if asked):</strong> <code>f(x) − P<sub>n</sub>(x) = [f<sup>(n+1)</sup>(ξ) / (n + 1)!] · (x − x₀)(x − x₁)…(x − x<sub>n</sub>)</code>. For trig functions (<code>sin, cos, tan</code>), set calculator to <strong>RAD</strong> mode!</p>`
    },
    {
      h: 'Step-by-Step Solving Recipe (Pure Math)',
      html: `<div class="diagram">  x_i     f[x_i]           1st Divided Diff                      2nd Divided Diff
─────────────────────────────────────────────────────────────────────────────────────────────────────
  x₀      f[x₀] ★
                           f[x₀,x₁] = (f[x₁]−f[x₀])/(x₁−x₀) ★
  x₁      f[x₁]                                                  f[x₀,x₁,x₂] = (f[x₁,x₂]−f[x₀,x₁])/(x₂−x₀) ★
                           f[x₁,x₂] = (f[x₂]−f[x₁])/(x₂−x₁)
  x₂      f[x₂]
★ = Top diagonal goes straight into P₂(x). Denominator of 2nd DD is ALWAYS (x₂ − x₀)!</div>
<ol class="steps">
  <li><strong>Evaluate <code>f(x₀), f(x₁), f(x₂)</code>:</strong> Switch to <strong>RAD</strong> if trig appears; keep 6–7 digits internally.</li>
  <li><strong>For Newton (Q1b) — fill the 4-column table:</strong> Compute <code>f[x₀, x₁]</code> and <code>f[x₁, x₂]</code> (bottom minus top), then <code>f[x₀, x₁, x₂] = (f[x₁, x₂] − f[x₀, x₁]) / (x₂ − x₀)</code>.</li>
  <li><strong>Assemble Newton <code>P₂(x)</code> from the top diagonal (★):</strong> Write <code>f[x₀] + f[x₀, x₁](x − x₀) + f[x₀, x₁, x₂](x − x₀)(x − x₁)</code> (no need to expand unless asked!).</li>
  <li><strong>For Lagrange (Q4c) — compute <code>L₀, L₁, L₂</code>:</strong> In each <code>L<sub>k</sub></code>, numerator omits <code>(x − x<sub>k</sub>)</code> and denominator replaces <code>x</code> with <code>x<sub>k</sub></code>. Check <code>L₀(x*) + L₁(x*) + L₂(x*) = 1</code> BEFORE multiplying by <code>f(x<sub>k</sub>)</code>!</li>
  <li><strong>Evaluate <code>P₂(x*)</code>:</strong> Substitute <code>x = x*</code> and round to <strong>5 s.f. symmetric rounding</strong>.</li>
</ol>`
    },
    {
      h: 'Worked example 1 (COMPULSORY EXAM Q1b Prototype — Feb 2026 Q3b): Newton Divided Difference P₂(x) for f(x) = √(1 + x)',
      html: `<p><strong>Problem (Feb 2026 Past Exam Q3b — 11 Marks):</strong> (i) Construct Newton's interpolating polynomial <code>P₂(x)</code> of degree 2 for <code>f(x) = √(1 + x)</code> using nodes <code>x₀ = 0, x₁ = 0.6, x₂ = 0.9</code>. (ii) Compute <code>P₂(0.045)</code> (and compare with exact <code>√1.045</code>; report to 5 s.f.).</p>
<p><strong>Step 1 — Evaluate <code>f(x<sub>i</sub>) = √(1 + x<sub>i</sub>)</code> (keep full precision internally):</strong></p>
<ul>
  <li><code>f(0) = √1.0 = 1.0000</code></li>
  <li><code>f(0.6) = √1.6 = 1.2649111</code> (<code>1.2649</code>)</li>
  <li><code>f(0.9) = √1.9 = 1.3784049</code> (<code>1.3784</code>)</li>
</ul>
<p><strong>Step 2 — Construct the Divided Difference Table:</strong></p>
<div class="tablewrap"><table>
  <thead><tr><th><code>x<sub>i</sub></code></th><th><code>f[x<sub>i</sub>]</code></th><th>1st Divided Diff <code>f[x<sub>i</sub>, x<sub>i+1</sub>]</code></th><th>2nd Divided Diff <code>f[x₀, x₁, x₂]</code></th></tr></thead>
  <tbody>
    <tr><td><code>0.0</code></td><td><strong><code>1.0000</code></strong> ★</td><td></td><td></td></tr>
    <tr><td></td><td></td><td><code>(1.2649111 − 1) / (0.6 − 0) = <strong>0.44152</strong></code> ★</td><td></td></tr>
    <tr><td><code>0.6</code></td><td><code>1.2649</code></td><td></td><td><code>(0.3783127 − 0.4415184) / (0.9 − 0) = <strong>−0.070229</strong></code> ★</td></tr>
    <tr><td></td><td></td><td><code>(1.3784049 − 1.2649111) / (0.9 − 0.6) = 0.37831</code></td><td></td></tr>
    <tr><td><code>0.9</code></td><td><code>1.3784</code></td><td></td><td></td></tr>
  </tbody>
</table></div>
<p><strong>Step 3 — Assemble <code>P₂(x)</code> from the Top Diagonal (★):</strong></p>
<div class="callout"><code>P₂(x) = 1.0000 + 0.44152(x − 0) − 0.070229(x − 0)(x − 0.6)</code><br>
<code>P₂(x) = <strong>1.0000 + 0.44152x − 0.070229x(x − 0.6)</strong></code><br>
<em>(Expanded standard form if desired: <code>1.0000 + 0.48366x − 0.070229x²</code> — leaving it in Newton nested form is cleaner and less prone to algebra slips!)</em></div>
<p><strong>Step 4 — Evaluate <code>P₂(0.045)</code>:</strong></p>
<p><code>P₂(0.045) = 1.0000 + 0.441518(0.045) − 0.0702286(0.045)(0.045 − 0.6)</code><br>
<code>= 1.0000 + 0.0198683 − 0.0702286(0.045)(−0.555) = 1.0198683 + 0.0017540 = <strong>1.0216</strong></code> (exact <code>√1.045 = 1.0223</code>; <code>E<sub>a</sub> = 0.00063013</code>).</p>
<p><em>Check at <code>x = 0.45</code> too:</em> <code>P₂(0.45) = 1 + 0.441518(0.45) − 0.0702286(0.45)(−0.15) = <strong>1.2034</strong></code> (exact <code>1.2042</code>).</p>`
    },
    {
      h: 'Worked example 2 (Exam Q4c Prototype — Lecture Note Sec. 4.6.2): Lagrange degree-1 & degree-2 for f(x) = cos x',
      html: `<p><strong>Problem (Lecture Note Sec. 4.6.2 Exercise):</strong> Given <code>f(x) = cos x</code> (RADIANS!) with nodes <code>x₀ = 0, x₁ = 0.6, x₂ = 0.9</code>, construct the Lagrange interpolating polynomials of degree (i) 1 and (ii) 2 to approximate <code>f(0.45)</code> to 5 s.f., and verify the partition-of-unity check.</p>
<p><strong>Step 0 — Node values (RADIAN mode!):</strong> <code>f(0) = cos(0) = 1.0000</code>, <code>f(0.6) = cos(0.6) = 0.82534</code>, <code>f(0.9) = cos(0.9) = 0.62161</code>.</p>
<p><strong>(i) Degree-1 Lagrange Polynomial (using <code>x₀ = 0, x₁ = 0.6</code>, which bracket <code>0.45</code>):</strong></p>
<ul>
  <li><code>L₀(x) = (x − 0.6) / (0 − 0.6) = (0.6 − x) / 0.6</code> → at <code>x = 0.45</code>: <code>L₀(0.45) = 0.15 / 0.6 = <strong>0.25000</strong></code>.</li>
  <li><code>L₁(x) = (x − 0) / (0.6 − 0) = x / 0.6</code> → at <code>x = 0.45</code>: <code>L₁(0.45) = 0.45 / 0.6 = <strong>0.75000</strong></code>.</li>
  <li>Sum check: <code>0.25 + 0.75 = 1.0000</code> ✓.</li>
  <li><code>P₁(0.45) = 1.0000(0.25) + 0.825336(0.75) = 0.25 + 0.619002 = <strong>0.86900</strong></code>.</li>
</ul>
<p><strong>(ii) Degree-2 Lagrange Polynomial (using all three nodes <code>x₀ = 0, x₁ = 0.6, x₂ = 0.9</code>):</strong></p>
<ul>
  <li><code>L₀(x) = (x − 0.6)(x − 0.9) / [(0 − 0.6)(0 − 0.9)] = (x − 0.6)(x − 0.9) / 0.54</code>
    <br>At <code>x = 0.45</code>: <code>L₀(0.45) = (−0.15)(−0.45) / 0.54 = 0.0675 / 0.54 = <strong>0.12500</strong></code>.</li>
  <li><code>L₁(x) = (x − 0)(x − 0.9) / [(0.6 − 0)(0.6 − 0.9)] = x(x − 0.9) / (−0.18)</code>
    <br>At <code>x = 0.45</code>: <code>L₁(0.45) = (0.45)(−0.45) / (−0.18) = −0.2025 / −0.18 = <strong>1.1250</strong></code>.</li>
  <li><code>L₂(x) = (x − 0)(x − 0.6) / [(0.9 − 0)(0.9 − 0.6)] = x(x − 0.6) / 0.27</code>
    <br>At <code>x = 0.45</code>: <code>L₂(0.45) = (0.45)(−0.15) / 0.27 = −0.0675 / 0.27 = <strong>−0.25000</strong></code>.</li>
  <li><strong>Mandatory Sum Check:</strong> <code>L₀ + L₁ + L₂ = 0.125 + 1.125 − 0.250 = <strong>1.0000</strong></code> ✓ (guarantees all three basis values are algebraically error-free!).</li>
  <li><strong>Combine:</strong> <code>P₂(0.45) = (1.0000)(0.125) + (0.825336)(1.125) + (0.621610)(−0.25) = 0.12500 + 0.92850 − 0.15540 = <strong>0.89810</strong></code>.</li>
  <li>Compare with exact <code>cos(0.45) = 0.90045</code>: error plunges from <code>0.03145</code> (degree 1) down to <code><strong>0.0023470</strong></code> (degree 2) — more than 13× more accurate!</li>
</ul>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Wrong 2nd DD denominator:</strong> <code>f[x₀, x₁, x₂]</code> MUST divide by <code>(x₂ − x₀)</code> — NOT <code>(x₂ − x₁)</code>!</li>
  <li><strong>Extra factor in Newton <code>P₂(x)</code>:</strong> Multiply <code>f[x₀, x₁, x₂]</code> by <code>(x − x₀)(x − x₁)</code> only — NEVER include <code>(x − x₂)</code>.</li>
  <li><strong>Skipping <code>L₀ + L₁ + L₂ = 1</code> in Lagrange:</strong> Always sum your basis values first — catches sign/denominator errors instantly.</li>
  <li><strong>DEG mode on trig:</strong> Switch calculator to <strong>RAD</strong> before evaluating <code>cos x</code>, <code>sin x</code>, or <code>tan x</code>.</li>
  <li><strong>Subtraction order mismatch:</strong> Always do <em>bottom minus top</em> in both numerator and denominator of every divided difference.</li>
</ul>
<div class="warn"><span class="tag w">Verified Lecture Note Typos (Sec. 4.6.2 &amp; 4.6.3)</span>
<ul>
  <li><strong>Sec. 4.6.3 Error Formula:</strong> Misprints <code>+ (x − x₀)…(x − x<sub>n</sub>)</code> instead of multiplication <code>× (x − x₀)…(x − x<sub>n</sub>)</code>.</li>
  <li><strong>Sec. 4.6.2 <code>f(x) = 1/x</code> Ex.:</strong> Drops exponent <code>²</code> in intermediate lines (<code>x − 6.5x + 10</code> instead of <code>x² − 6.5x + 10</code>); final <code>P₂(x) = 0.05x² − 0.425x + 1.15</code> is correct.</li>
</ul></div>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p><strong>Compulsory Q1(b) (Newton <code>P₂</code>) &amp; Optional Q4(c) (Lagrange <code>P₂</code>):</strong> Draw the divided difference table with starred top diagonal for Q1(b); write symbolic <code>L₀, L₁, L₂</code> and verify <code>L₀ + L₁ + L₂ = 1</code> for Q4(c).<br>
<strong>Calculator sanity check:</strong> Plug <code>x = x₀, x₁, x₂</code> into your <code>P₂(x)</code> — it MUST reproduce <code>f(x₀), f(x₁), f(x₂)</code> exactly!<br>
<strong>Rounding rule:</strong> Keep 6–7 digits inside the table and report final <code>P₂(x*)</code> to <strong>5 s.f. symmetric rounding</strong>.</p>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'If you interpolate the same 3 points with Newton\'s Divided Difference method and with Lagrange\'s method, do you get different polynomials? When is each form preferable?',
      a: `<p>By the <strong>Uniqueness Theorem</strong>, both methods produce the <strong>exact same</strong> degree-≤2 polynomial — if you expanded both into <code>c₀ + c₁x + c₂x²</code>, every coefficient would be identical! <strong>Newton's form</strong> is preferable when you might add an extra data point <code>(x₃, y₃)</code> later (you simply append one diagonal to the table and add one term without recomputing earlier terms) or when evaluating at many <code>x</code> values. <strong>Lagrange's form</strong> is preferable when evaluating at one target <code>x</code> across multiple different functions sharing the same nodes (as in Lecture Note Sec. 4.6.2 Ex., where <code>L₀(0.45)=0.125, L₁(0.45)=1.125, L₂(0.45)=−0.25</code> are computed ONCE and reused for <code>cos x, √(1+x), ln(x+1), tan x</code>!).</p>`
    },
    {
      kind: 'Understanding',
      q: 'Prove why L₀(x) + L₁(x) + L₂(x) = 1 identically for ANY three distinct nodes x₀, x₁, x₂.',
      a: `<p>Consider the constant function <code>f(x) = 1</code> for all <code>x</code>. Its values at the three nodes are <code>f(x₀) = f(x₁) = f(x₂) = 1</code>, so its degree-≤2 Lagrange interpolating polynomial is <code>P₂(x) = 1·L₀(x) + 1·L₁(x) + 1·L₂(x) = L₀(x) + L₁(x) + L₂(x)</code>. On the other hand, the constant polynomial <code>Q(x) ≡ 1</code> also has degree <code>0 ≤ 2</code> and satisfies <code>Q(x<sub>k</sub>) = 1</code> at all three nodes. By the <strong>Uniqueness Theorem</strong>, <code>P₂(x) ≡ Q(x) ≡ 1</code> for every real number <code>x</code>!</p>`
    },
    {
      kind: 'Exam style',
      marks: 7,
      q: '(CA 2 Jan 2026 Table 2 & Q18–Q20) Using the first three points of sin x: (0.800, 0.71736), (0.850, 0.75128), (0.900, 0.78333), compute f[x₀, x₁], f[x₁, x₂], f[x₀, x₁, x₂], construct Newton\'s P₂(x), and evaluate P₂(0.875) to 5 s.f.',
      a: `<p><strong>1st Divided Differences:</strong></p>
<ul>
  <li><code>f[x₀, x₁] = (0.75128 − 0.71736) / (0.850 − 0.800) = 0.03392 / 0.050 = <strong>0.67840</strong></code> (CA2 Q18 option d!).</li>
  <li><code>f[x₁, x₂] = (0.78333 − 0.75128) / (0.900 − 0.850) = 0.03205 / 0.050 = <strong>0.64100</strong></code> (CA2 Q19 option a!).</li>
</ul>
<p><strong>2nd Divided Difference:</strong></p>
<ul>
  <li><code>f[x₀, x₁, x₂] = (0.64100 − 0.67840) / (0.900 − 0.800) = −0.03740 / 0.100 = <strong>−0.37400</strong></code> (CA2 Q20 option e, None of the above!).</li>
</ul>
<p><strong>Newton Polynomial:</strong> <code>P₂(x) = 0.71736 + 0.67840(x − 0.800) − 0.37400(x − 0.800)(x − 0.850)</code>.</p>
<p><strong>Evaluate at <code>x = 0.875</code>:</strong> <code>P₂(0.875) = 0.71736 + 0.67840(0.075) − 0.37400(0.075)(0.025) = 0.71736 + 0.050880 − 0.00070125 = <strong>0.76754</strong></code> (exact <code>sin(0.875) = 0.76754</code> — exact to all 5 s.f.!).</p>`
    },
    {
      kind: 'Application',
      q: '(Lecture Note Sec. 4.6.2) Construct the degree-2 Lagrange polynomial for f(x) = 1/x at nodes x₀ = 2, x₁ = 2.5, x₂ = 4, and use it to approximate 1/3.',
      a: `<p>Node values: <code>f(2) = 0.5, f(2.5) = 0.4, f(4) = 0.25</code>.</p>
<ul>
  <li><code>L₀(x) = (x − 2.5)(x − 4) / [(−0.5)(−2)] = x² − 6.5x + 10</code> → <code>L₀(3) = (0.5)(−1) / 1 = −0.50000</code>.</li>
  <li><code>L₁(x) = (x − 2)(x − 4) / [(0.5)(−1.5)] = (−4/3)(x² − 6x + 8)</code> → <code>L₁(3) = (1)(−1) / (−0.75) = +1.3333</code>.</li>
  <li><code>L₂(x) = (x − 2)(x − 2.5) / [(2)(1.5)] = (1/3)(x² − 4.5x + 5)</code> → <code>L₂(3) = (1)(0.5) / 3 = +0.16667</code>.</li>
  <li>Check: <code>−0.5 + 4/3 + 1/6 = 1</code> ✓.</li>
  <li>Expanded: <code>P₂(x) = 0.05x² − 0.425x + 1.15</code>. At <code>x = 3</code>: <code>P₂(3) = 0.5(−0.5) + 0.4(4/3) + 0.25(1/6) = <strong>0.32500</strong></code> (exact <code>1/3 = 0.33333</code>; <code>E<sub>a</sub> = 0.0083333</code>).</li>
</ul>`
    },
    {
      kind: 'Application',
      q: '(Lecture Note Sec. 4.5 Divided Difference Ex.) If f(x) = x² + 3x, what is f[x₀, x₁, x₂] and what is f[x₀, x₁, x₂, x₃] for ANY distinct nodes?',
      a: `<p>A fundamental property of divided differences is that the <code>k</code>-th divided difference of a polynomial of degree <code>n</code> is constant when <code>k = n</code> (specifically equal to its leading coefficient <code>a<sub>n</sub></code>) and <strong>identically zero</strong> for all <code>k &gt; n</code>! Since <code>f(x) = 1·x² + 3x</code> has degree 2 with leading coefficient <code>1</code>: <strong><code>f[x₀, x₁, x₂] = 1</code></strong> for ANY three distinct nodes, and <strong><code>f[x₀, x₁, x₂, x₃] = 0</code></strong> for ANY four distinct nodes! That is why Lecture Note Exercise 6 (<code>Δ²<sub>3,5</sub>f(1) + 10 Δ³<sub>1,4,7</sub>f(6)</code>) evaluates instantly to <code>1 + 10(0) = 1</code>!</p>`
    },
    {
      kind: 'Tricky',
      q: 'Why does using a very high-degree interpolating polynomial (say degree 15 on 16 equally spaced points) often give WORSE approximations than a quadratic or cubic?',
      a: `<p>Although the Weierstrass theorem guarantees <em>some</em> polynomial approximates any continuous function well, high-degree interpolation on equally spaced nodes suffers from <strong>Runge's phenomenon</strong>: the factor <code>(x − x₀)(x − x₁)…(x − x<sub>n</sub>)</code> in the error formula grows huge near the ends of the interval, causing violent oscillations between nodes, and round-off errors in high-order divided differences blow up rapidly. In practice (and in Exam Q1b &amp; Q4c), low-degree local interpolation (<code>P₂(x)</code> using 3 nearby nodes) is far more accurate and stable.</p>`
    }
  ]
}
]);

/* 70-sen317-13-topics-d.js */
addTopics('sen317', [
{
  id: 'N7',
  title: 'Numerical differentiation: 2-point differences, 3-point midpoint & 3-point endpoint formulas',
  short: 'Differentiation',
  meta: 'Taught Topic 7 · Lecture Note Sec. 5.0 · Exam Q5(a) Focus',
  difficulty: 2,
  exam: 'Q5(a) 3-Point Formulas',
  sections: [
    {
      kind: 'idea',
      html: `<strong>Solves Optional Exam Q5(a):</strong> estimate <code>f'(x₀)</code> from a discrete table using the <strong>3-Point Midpoint</strong> and <strong>3-Point Endpoint</strong> formulas, compute <code>E<sub>a</sub></code> / <code>E<sub>r</sub></code> against exact <code>f'(x₀)</code>, and state why Midpoint is better.`
    },
    {
      kind: 'def',
      h: 'Exact Formulas to Memorize',
      html: `<div class="callout"><strong>1. Three-Point Midpoint Formula (BEST — Order <code>O(h²)</code> — Q5a!):</strong><br>
<code>f'(x₀) = [ f(x₀ + h) − f(x₀ − h) ] / (2h) − (h² / 6) f'''(ξ)</code><br><br>
<strong>2. Three-Point Endpoint Formula (Order <code>O(h²)</code> — Q5a!):</strong><br>
<em>Forward (<code>h &gt; 0</code>, left edge):</em> &nbsp; <code>f'(x₀) = [ −3f(x₀) + 4f(x₀ + h) − f(x₀ + 2h) ] / (2h) + (h² / 3) f'''(ξ)</code><br>
<em>Backward (<code>h &lt; 0</code>, right edge):</em> &nbsp; <code>f'(x₀) = [ 3f(x₀) − 4f(x₀ − h) + f(x₀ − 2h) ] / (2h) + (h² / 3) f'''(ξ)</code><br><br>
<strong>3. Two-Point Forward / Backward (Order <code>O(h)</code>):</strong><br>
<code>f'(x₀) = [ f(x₀ + h) − f(x₀) ] / h − (h / 2) f''(ξ)</code> &nbsp; (<code>h &gt; 0</code> forward, <code>h &lt; 0</code> backward)</div>
<p><strong>Symbols &amp; Rules:</strong> <code>h</code> = step spacing between adjacent table <code>x</code> values (denominator is <strong><code>2h</code></strong> for BOTH 3-point formulas!); <code>E<sub>a</sub> = |exact − approx|</code>, <code>E<sub>r</sub> = E<sub>a</sub> / |exact|</code>. <strong>Why Midpoint wins:</strong> error <code>|−h²/6|</code> is <strong>half</strong> of Endpoint error <code>|h²/3|</code>. <strong>RAD-MODE RULE:</strong> Always switch calculator to <strong>RAD</strong> when computing exact trig derivatives like <code>cos(0.900)</code> or <code>−sin(0.900)</code>!</p>`
    },
    {
      h: 'Step-by-Step Solving Recipe (Pure Math)',
      html: `<div class="diagram">Table nodes:   x₀        x₁        x₂        x₃        x₄
               ▲         ▲         ▲         ▲         ▲
               │         └─────────┴─────────┘         │
     Left edge ONLY:        Interior points:       Right edge ONLY:
     Forward 3-pt      Midpoint 3-pt is BEST!      Backward 3-pt
     (-3,+4,-1)/(2h)   (use x_i+h and x_i-h)       (+3,-4,+1)/(2h)</div>
<ol class="steps">
  <li><strong>Read <code>x₀, h, 2h</code> from the table:</strong> Subtract two consecutive <code>x</code> values to get <code>h</code>, then compute <code>2h</code> immediately (e.g. <code>h = 0.050 ⇒ 2h = 0.100</code>).</li>
  <li><strong>Check calculator mode:</strong> Put calculator in <strong>RAD</strong> if <code>sin, cos, tan</code> appear.</li>
  <li><strong>Compute 3-Point Midpoint:</strong> Punch <code>(f(x₀ + h) − f(x₀ − h)) / (2h)</code>. (Center value <code>f(x₀)</code> is NOT used!)</li>
  <li><strong>Compute 3-Point Endpoint:</strong> Punch <code>(−3f(x₀) + 4f(x₀ + h) − f(x₀ + 2h)) / (2h)</code> (forward) — or <code>(+3f(x₀) − 4f(x₀ − h) + f(x₀ − 2h)) / (2h)</code> if at the right edge.</li>
  <li><strong>Compute errors &amp; conclude:</strong> Calculate <code>E<sub>a</sub> = |exact − approx|</code> (and <code>E<sub>r</sub> = E<sub>a</sub> / |exact|</code> if asked) to <strong>5 s.f.</strong>, then write 1 sentence concluding <strong>Midpoint is better</strong> because its error is smaller and theoretical bound <code>|−h²/6|</code> is half of <code>|h²/3|</code>.</li>
</ol>`
    },
    {
      h: 'Worked example 1 (EXAM Q5a / Feb 2026 Q2a–b / Feb 2025 Q1d / CA2 Q8–9): f(x) = sin x at x₀ = 0.900',
      html: `<p><strong>Problem (Feb 2026 Q2a–b — 14 Marks):</strong> Using the table for <code>f(x) = sin x</code> with <code>h = 0.050</code> below, estimate <code>f'(0.900)</code> using (i) the three-point midpoint formula and (ii) the three-point endpoint formula. Given exact <code>cos(0.900) = 0.62161</code>, compute the absolute error <code>E<sub>a</sub></code> (and relative error <code>E<sub>r</sub></code>) for each, and state which formula gives a better approximation.</p>
<div class="tablewrap"><table>
  <thead><tr><th><code>x<sub>i</sub></code></th><th>0.800</th><th>0.850</th><th><strong>0.900 (x₀)</strong></th><th>0.950</th><th>1.000</th></tr></thead>
  <tbody><tr><td><code>sin x<sub>i</sub></code></td><td>0.71736</td><td>0.75128</td><td><strong>0.78333</strong></td><td>0.81342</td><td>0.84147</td></tr></tbody>
</table></div>
<p><strong>(i) Three-Point Midpoint Formula (<code>x₀ = 0.900, h = 0.050, 2h = 0.100</code>):</strong></p>
<ul>
  <li>Formula: <code>f'(x₀) ≈ [ f(x₀ + h) − f(x₀ − h) ] / (2h)</code></li>
  <li>Substitute: <code>f'(0.900) ≈ [ f(0.950) − f(0.850) ] / (2 × 0.050) = (0.81342 − 0.75128) / 0.100 = 0.06214 / 0.100 = <strong>0.62140</strong></code>.</li>
  <li>Absolute error: <code>E<sub>a</sub> = |0.62161 − 0.62140| = <strong>0.00021000</strong></code> (<code>2.1000 × 10<sup>−4</sup></code>).</li>
  <li>Relative error: <code>E<sub>r</sub> = 0.00021 / 0.62161 = <strong>0.00033783</strong></code> (<code>0.033783%</code>).</li>
</ul>
<p><strong>(ii) Three-Point Forward Endpoint Formula (<code>h = +0.050</code>, using <code>0.900, 0.950, 1.000</code>):</strong></p>
<ul>
  <li>Formula: <code>f'(x₀) ≈ [ −3f(x₀) + 4f(x₀ + h) − f(x₀ + 2h) ] / (2h)</code></li>
  <li>Substitute: <code>f'(0.900) ≈ [ −3(0.78333) + 4(0.81342) − 0.84147 ] / (2 × 0.050)</code>
    <br><code>= [ −2.34999 + 3.25368 − 0.84147 ] / 0.100 = 0.06222 / 0.100 = <strong>0.62220</strong></code>.</li>
  <li>Absolute error: <code>E<sub>a</sub> = |0.62161 − 0.62220| = <strong>0.00059000</strong></code> (<code>5.9000 × 10<sup>−4</sup></code>).</li>
  <li>Relative error: <code>E<sub>r</sub> = 0.00059 / 0.62161 = <strong>0.00094915</strong></code> (<code>0.094915%</code>).</li>
  <li><em>(Note: Backward endpoint with <code>h = −0.050</code> gives <code>[3(0.78333) − 4(0.75128) + 0.71736] / 0.100 = 0.62230</code>, <code>E<sub>a</sub> = 0.00069000</code> — also worse than midpoint!)</em></li>
</ul>
<div class="ok"><strong>Conclusion (2 full marks!):</strong> The <strong>three-point midpoint formula</strong> gives the better approximation because its absolute error (<code>0.00021</code>) is less than half of the endpoint error (<code>0.00059</code>), confirming the theoretical truncation error bounds <code>|(−h²/6) f'''(ξ)|</code> vs <code>|(h²/3) f'''(ξ)|</code>.</div>`
    },
    {
      h: 'Worked example 2 (Lecture Note Sec. 5.0 Ex. 1 & x e^x example): comparing h = +0.1, −0.1, +0.2 and non-trig tables',
      html: `<p><strong>Part A — Lecture Note <code>f(x) = x e<sup>x</sup></code> at <code>x₀ = 2.0</code> (exact <code>f'(2.0) = (2 + 1)e² = 22.167168</code>):</strong></p>
<p>Corrected true table values: <code>f(1.8) = 10.889365</code>, <code>f(1.9) = 12.703199</code>, <code>f(2.0) = 14.778112</code>, <code>f(2.1) = 17.148957</code>, <code>f(2.2) = 19.855030</code> (note lecture note typo <code>19.885030</code>).</p>
<div class="tablewrap"><table>
  <thead><tr><th>Formula</th><th><code>h</code></th><th>Calculation</th><th>Estimate (5 s.f.)</th><th><code>E<sub>a</sub></code> (5 s.f.)</th><th><code>E<sub>r</sub></code> (5 s.f.)</th></tr></thead>
  <tbody>
    <tr><td>3-pt Forward Endpoint</td><td><code>+0.1</code></td><td><code>[−3(14.778112) + 4(17.148957) − 19.855030] / 0.2</code></td><td><code>22.032</code> (22.0323)</td><td><code>0.13486</code></td><td><code>0.0060837</code></td></tr>
    <tr><td>3-pt Backward Endpoint</td><td><code>−0.1</code></td><td><code>[3(14.778112) − 4(12.703199) + 10.889365] / 0.2</code></td><td><code>22.055</code> (22.0545)</td><td><code>0.11264</code></td><td><code>0.0050815</code></td></tr>
    <tr><td><strong>3-pt Midpoint</strong></td><td><code>0.1</code></td><td><code>(17.148957 − 12.703199) / 0.2</code></td><td><strong><code>22.229</code></strong> (22.2288)</td><td><strong><code>0.061622</code></strong></td><td><strong><code>0.0027799</code></strong></td></tr>
    <tr><td>3-pt Midpoint (2× wider)</td><td><code>0.2</code></td><td><code>(19.855030 − 10.889365) / 0.4</code></td><td><code>22.414</code> (22.4142)</td><td><code>0.24700</code></td><td><code>0.011142</code></td></tr>
  </tbody>
</table></div>
<p><strong>Look at that textbook <code>O(h²)</code> proof in the last two rows:</strong> doubling <code>h</code> from <code>0.1</code> to <code>0.2</code> quadrupled the midpoint error from <code>0.061622</code> to <code>0.24700</code> (ratio = <code>4.008</code> ≈ <code>2² = 4</code>)! And using the misprinted <code>19.885030</code> would have given <code>21.882</code> for forward endpoint and <code>22.489</code> for <code>h = 0.2</code> midpoint.</p>
<p><strong>Part B — Lecture Note Sec. 5.0 Exercise 1 (<code>h = 0.2</code>):</strong> Given <code>(0.2, 0.9798652), (0.4, 0.9177710), (0.6, 0.8080348), (0.8, 0.6386093), (1.0, 0.3843735)</code>, estimate <code>f'(0.4)</code> and <code>f'(0.6)</code>:</p>
<ul>
  <li><strong>At <code>x₀ = 0.4</code> (<code>2h = 0.4</code>):</strong>
    <br>Midpoint: <code>(0.8080348 − 0.9798652) / 0.4 = <strong>−0.42958</strong></code>.
    <br>Forward Endpoint: <code>[−3(0.9177710) + 4(0.8080348) − 0.6386093] / 0.4 = <strong>−0.39946</strong></code>.</li>
  <li><strong>At <code>x₀ = 0.6</code> (<code>2h = 0.4</code>):</strong>
    <br>Midpoint: <code>(0.6386093 − 0.9177710) / 0.4 = <strong>−0.69790</strong></code>.
    <br>Forward Endpoint: <code>[−3(0.8080348) + 4(0.6386093) − 0.3843735] / 0.4 = <strong>−0.63510</strong></code>.</li>
</ul>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Dividing by <code>h</code> instead of <code>2h</code>:</strong> BOTH 3-point formulas divide by <strong><code>2h</code></strong>! Dividing by <code>h</code> doubles your answer.</li>
  <li><strong>Endpoint weight sign errors:</strong> Weights MUST sum to zero: forward <code>(−3, +4, −1)/(2h)</code>, backward <code>(+3, −4, +1)/(2h)</code>.</li>
  <li><strong>Wrong <code>h</code> from table:</strong> Check consecutive <code>x</code> spacing (e.g. <code>0.850 − 0.800 = 0.050 ⇒ 2h = 0.100</code>).</li>
  <li><strong>Dropped minus sign on decreasing functions</strong> (e.g. <code>cos x</code> has <code>f'(x) = −sin x &lt; 0</code>).</li>
</ul>
<div class="warn"><span class="tag w">Verified Lecture Note Typos (Sec. 5.0)</span>
<ul>
  <li><strong>Eq. 5.7:</strong> Prints <code>+(h/3)f'''(ξ)</code> (missing square) — true term is <code>+(h²/3)f'''(ξ)</code> (as in Eq. 5.1).</li>
  <li><strong><code>ln x</code> Table 1:</strong> Prints <code>1/1.8 = 0.5</code> instead of <code>0.55556</code>.</li>
  <li><strong><code>x e<sup>x</sup></code> Table:</strong> Misprints <code>f(2.2) = 19.885030</code> instead of true <code>19.855030</code> (worked answers <code>22.032310</code>, <code>22.414163</code> used true <code>19.855030</code>).</li>
  <li><strong>Ex. 1 &amp; Ex. 3:</strong> Ex. 1 misprints last <code>x</code> as <code>10</code> instead of <code>1.0</code>; Ex. 3 (<code>cos x</code>) mislabels column header as <code>sin x</code>.</li>
</ul></div>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p><strong>Optional Q5(a):</strong> State <code>x₀, h, 2h</code>, write both 3-point formulas before plugging in, compute <code>E<sub>a</sub></code> (and <code>E<sub>r</sub></code> if asked), and conclude that <strong>Midpoint is better</strong> (<code>|−h²/6|</code> vs <code>|h²/3|</code>).<br>
<strong>Calculator sanity check:</strong> Confirm weights sum to <code>0</code>, check <strong>RAD</strong> mode for exact trig derivatives, and verify the sign of <code>f'(x₀)</code> matches whether <code>f(x)</code> is rising or falling.<br>
<strong>Rounding rule:</strong> Report all derivatives and errors to <strong>5 s.f. symmetric rounding</strong>.</p>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'Why is the 3-point midpoint formula generally more accurate than the 3-point endpoint formula, and when are you forced to use the endpoint formula instead?',
      a: `<p>The truncation error of the 3-point midpoint formula is <code>−(h²/6)f'''(ξ)</code>, whereas the truncation error of the 3-point endpoint formula is <code>+(h²/3)f'''(ξ)</code> — exactly <strong>twice as large</strong> in magnitude for the same step size <code>h</code>. Moreover, the midpoint formula only evaluates <code>f</code> at two points instead of three, reducing round-off error. You are forced to use the 3-point endpoint formula at the <strong>leftmost or rightmost boundary</strong> of a tabulated dataset where a neighbor on one side (<code>x₀ − h</code> or <code>x₀ + h</code>) does not exist.</p>`
    },
    {
      kind: 'Understanding',
      q: 'Why does the derivative of the Lagrange interpolation error term simplify cleanly ONLY when evaluated at one of the interpolation nodes x = x_k?',
      a: `<p>Differentiating the interpolation remainder <code>[(x − x₀)…(x − x<sub>n</sub>) / (n + 1)!] f<sup>(n+1)</sup>(ξ(x))</code> via the product rule produces two terms: one containing <code>f<sup>(n+1)</sup>(ξ(x))</code> and a second containing <code>(x − x₀)…(x − x<sub>n</sub>) · D<sub>x</sub>[f<sup>(n+1)</sup>(ξ(x))]</code>. Because the function <code>ξ(x)</code> is unknown, its derivative <code>ξ'(x)</code> cannot be bounded. Evaluating strictly at a node <code>x = x<sub>k</sub></code> sets the polynomial factor <code>(x<sub>k</sub> − x<sub>k</sub>) = 0</code>, eliminating the uncomputable term completely!</p>`
    },
    {
      kind: 'Application',
      q: '(Lecture Note Sec. 5.0 Exercise 3) Estimate f\'(0.900) for f(x) = cos x with h = 0.050 using the table (0.800, 0.69671), (0.850, 0.66000), (0.900, 0.62160), (0.950, 0.58168), (1.000, 0.54030) by both 3-point midpoint and forward endpoint, and compute Eₐ against exact −sin(0.900) = −0.78333.',
      a: `<p>Here <code>x₀ = 0.900, h = 0.050, 2h = 0.100</code>:</p>
<ul>
  <li><strong>Midpoint:</strong> <code>f'(0.900) ≈ (0.58168 − 0.66000) / 0.100 = −0.07832 / 0.100 = <strong>−0.78320</strong></code>. <code>E<sub>a</sub> = |−0.78333 − (−0.78320)| = <strong>0.00013000</strong></code>.</li>
  <li><strong>Forward Endpoint:</strong> <code>f'(0.900) ≈ [−3(0.62160) + 4(0.58168) − 0.54030] / 0.100 = (−1.86480 + 2.32672 − 0.54030) / 0.100 = −0.07838 / 0.100 = <strong>−0.78380</strong></code>. <code>E<sub>a</sub> = |−0.78333 − (−0.78380)| = <strong>0.00047000</strong></code>.</li>
</ul>
<p>Midpoint is again much more accurate (error <code>0.00013</code> vs <code>0.00047</code>).</p>`
    },
    {
      kind: 'Application',
      q: 'Using the 2-point forward difference formula on f(x) = ln x at x₀ = 1.8 with h = 0.1 and h = 0.01 (Sec. 5.0 Table 1), compute the approximations and theoretical error bounds h / (2 · 1.8²).',
      a: `<p>Exact value: <code>f'(1.8) = 1/1.8 = 0.55556</code>; <code>f(1.8) = ln(1.8) = 0.58778666</code>; <code>|f''(ξ)| = 1/ξ² ≤ 1/1.8²</code> on <code>[1.8, 1.8 + h]</code>.</p>
<ul>
  <li><strong><code>h = 0.1</code>:</strong> <code>[ln(1.9) − ln(1.8)] / 0.1 = (0.64185389 − 0.58778666) / 0.1 = <strong>0.54067</strong></code>; actual <code>E<sub>a</sub> = 0.014883</code>; error bound <code>0.1 / (2 × 3.24) = <strong>0.015432</strong></code> ✓.</li>
  <li><strong><code>h = 0.01</code>:</strong> <code>[ln(1.81) − ln(1.8)] / 0.01 = (0.59332685 − 0.58778666) / 0.01 = <strong>0.55402</strong></code>; actual <code>E<sub>a</sub> = 0.0015376</code>; error bound <code>0.01 / 6.48 = <strong>0.0015432</strong></code> ✓ (shrinking <code>h</code> by 10× shrinks the <code>O(h)</code> error by 10×!).</li>
</ul>`
    },
    {
      kind: 'Exam style',
      marks: 6,
      q: 'For the table x = [1.0, 1.2, 1.4], f(x) = [2.7183, 3.3201, 4.0552] (f(x) = eˣ), estimate f\'(1.0) and f\'(1.4) using the appropriate 3-point endpoint formulas (h = 0.2) and compute the relative error of f\'(1.0) (exact e¹ = 2.7183).',
      a: `<p>Here <code>h = 0.2, 2h = 0.4</code>:</p>
<ul>
  <li><strong>Left edge <code>f'(1.0)</code> (Forward 3-pt):</strong> <code>[−3(2.7183) + 4(3.3201) − 4.0552] / 0.4 = (−8.1549 + 13.2804 − 4.0552) / 0.4 = 1.0703 / 0.4 = <strong>2.6758</strong></code>.
    <br>Relative error: <code>E<sub>r</sub> = |2.7183 − 2.67575| / 2.7183 = 0.04255 / 2.7183 = <strong>0.015653</strong></code> (<code>1.5653%</code>).</li>
  <li><strong>Right edge <code>f'(1.4)</code> (Backward 3-pt, replace <code>h</code> with <code>−0.2</code>):</strong> <code>[3(4.0552) − 4(3.3201) + 2.7183] / 0.4 = (12.1656 − 13.2804 + 2.7183) / 0.4 = 1.6035 / 0.4 = <strong>4.0088</strong></code> (exact <code>e<sup>1.4</sup> = 4.0552</code>).</li>
</ul>`
    },
    {
      kind: 'Tricky',
      q: 'Why is the 3-point midpoint formula exact (zero truncation error) for ANY quadratic polynomial f(x) = ax² + bx + c, regardless of how large h is?',
      a: `<p>Because the truncation error of the 3-point midpoint formula is <code>−(h²/6) f'''(ξ)</code>! For any polynomial of degree ≤ 2 (<code>f(x) = ax² + bx + c</code>), the third derivative is identically zero (<code>f'''(x) ≡ 0</code> everywhere), so the truncation error vanishes identically for ANY step size <code>h &gt; 0</code>! The same holds for the 3-point endpoint formula (<code>+(h²/3) f'''(ξ) = 0</code>), because both formulas differentiate the exact degree-2 Lagrange polynomial passing through the three nodes.</p>`
    }
  ]
},
{
  id: 'N8',
  title: 'Numerical integration: Newton-Cotes quadrature, Trapezoidal rule & Simpson\'s 1/3 rule',
  short: 'Integration',
  meta: 'Taught Topic 8 · Lecture Note Sec. 6.0 · Exam Q5(b) Focus',
  difficulty: 2,
  exam: 'Q5(b) Trap / Simpson + Er',
  sections: [
    {
      kind: 'idea',
      html: `<strong>Solves Optional Exam Q5(b):</strong> evaluate a definite integral <code>∫<sub>a</sub><sup>b</sup> f(x) dx</code> using the <strong>Trapezoidal Rule</strong> and/or <strong>Simpson's 1/3 Rule</strong>, compute the exact integral analytically, and find the <strong>Relative Error <code>E<sub>r</sub></code></strong> (and <code>E<sub>a</sub></code>).`
    },
    {
      kind: 'def',
      h: 'Exact Formulas to Memorize',
      html: `<div class="callout"><strong>1. Trapezoidal Rule (any integer <code>n ≥ 1</code>; default when no <code>n</code> given: <code>n = 1, h = b − a</code>):</strong><br>
<em>Basic (<code>n = 1</code>):</em> &nbsp; <code>I<sub>T</sub> = (h / 2) [ f(a) + f(b) ]</code>, &nbsp; error <code>−(h³ / 12) f''(ξ)</code><br>
<em>Composite (<code>h = (b − a)/n</code>):</em> &nbsp; <code>I<sub>T</sub> = (h / 2) [ f(x₀) + 2f(x₁) + 2f(x₂) + … + 2f(x<sub>n−1</sub>) + f(x<sub>n</sub>) ]</code>, &nbsp; error <code>−[(b − a)/12] h² f''(ξ)</code><br><br>
<strong>2. Simpson's 1/3 Rule (MUST have EVEN <code>n ≥ 2</code>; default when no <code>n</code> given: <code>n = 2, h = (b − a)/2</code>):</strong><br>
<em>Basic (<code>n = 2</code>, 3 nodes):</em> &nbsp; <code>I<sub>S</sub> = (h / 3) [ f(x₀) + 4f(x₁) + f(x₂) ]</code>, &nbsp; error <code>−(h⁵ / 90) f<sup>(4)</sup>(ξ)</code> &nbsp; (<code>x₁ = (a + b)/2</code>)<br>
<em>Composite (<code>h = (b − a)/n</code>):</em> &nbsp; <code>I<sub>S</sub> = (h / 3) [ f(x₀) + 4∑<sub>i odd</sub> f(x<sub>i</sub>) + 2∑<sub>i even, 2..n−2</sub> f(x<sub>i</sub>) + f(x<sub>n</sub>) ]</code>, &nbsp; error <code>−[(b − a)/180] h⁴ f<sup>(4)</sup>(ξ)</code></div>
<p><strong>Symbols &amp; Rules:</strong> <code>x<sub>i</sub> = a + ih</code>; <code>E<sub>a</sub> = |I<sub>exact</sub> − I<sub>approx</sub>|</code>; <code>E<sub>r</sub> = E<sub>a</sub> / |I<sub>exact</sub>|</code>. Trapezoidal is exact for degree <code>≤ 1</code>; Simpson's 1/3 is exact for degree <code>≤ 3</code>. <strong>RAD-MODE RULE:</strong> ALWAYS set calculator to <strong>RAD</strong> for <code>sin x</code> or <code>cos x</code>!</p>`
    },
    {
      h: 'Step-by-Step Solving Recipe (Pure Math)',
      html: `<ol class="steps">
  <li><strong>Switch to RAD mode</strong> immediately if <code>sin</code> or <code>cos</code> appears.</li>
  <li><strong>Pick <code>n</code> and compute <code>h = (b − a) / n</code>:</strong> If the question omits <code>n</code>, use Prof. Muka's convention: <strong><code>n = 1, h = b − a</code></strong> for Basic Trapezoidal and <strong><code>n = 2, h = (b − a)/2</code></strong> for Basic Simpson's 1/3!</li>
  <li><strong>List nodes <code>x<sub>i</sub> = a + ih</code> and evaluate <code>f(x<sub>i</sub>)</code>:</strong> Keep 6–7 digits internally for each <code>f(x<sub>i</sub>)</code>.</li>
  <li><strong>Apply the exact weight pattern:</strong> Trapezoidal = <code>(h/2)[1, 2, 2, …, 2, 1]</code>; Simpson's 1/3 = <code>(h/3)[1, 4, 2, 4, …, 4, 1]</code> (verify <code>n</code> is even!).</li>
  <li><strong>Compute exact <code>I<sub>exact</sub></code> &amp; errors:</strong> Integrate analytically, then punch <code>E<sub>a</sub> = |I<sub>exact</sub> − I<sub>approx</sub>|</code> and <code>E<sub>r</sub> = E<sub>a</sub> / |I<sub>exact</sub>|</code> to <strong>5 s.f.</strong></li>
</ol>
<div class="tablewrap"><table>
  <thead><tr><th>Rule</th><th>Default <code>n</code></th><th>Weights</th><th>Composite Error</th><th>Exact up to</th></tr></thead>
  <tbody>
    <tr><td><strong>Trapezoidal</strong></td><td><code>n = 1</code> (any <code>n ≥ 1</code>)</td><td><code>(h/2)[1, 2, …, 2, 1]</code></td><td><code>O(h²)</code></td><td>Degree 1</td></tr>
    <tr><td><strong>Simpson's 1/3</strong></td><td><code>n = 2</code> (<strong>EVEN</strong> <code>n</code>)</td><td><code>(h/3)[1, 4, 2, 4, …, 4, 1]</code></td><td><code>O(h⁴)</code></td><td>Degree 3</td></tr>
  </tbody>
</table></div>`
    },
    {
      h: 'Worked example 1 (EXAM Q5b / Feb 2026 Q2c / Feb 2025 Q3b / CA2 Q10 & Q12): ∫₀² dx/(x+1) and ∫₀² sin x dx with errors',
      html: `<p><strong>Part A — Feb 2026 Q2(c)(i):</strong> Evaluate <code>I = ∫₀² dx / (x + 1)</code> using the Trapezoidal rule (basic, <code>n = 1</code>) and compute exact value, absolute error <code>E<sub>a</sub></code>, and relative error <code>E<sub>r</sub></code> to 5 s.f.</p>
<ol class="steps">
  <li><strong>Setup:</strong> <code>a = 0, b = 2, h = b − a = 2</code>, <code>f(x) = 1 / (x + 1)</code>.
    <br><code>f(0) = 1 / (0 + 1) = 1.0000</code>, &nbsp; <code>f(2) = 1 / (2 + 1) = 1/3 = 0.33333</code>.</li>
  <li><strong>Basic Trapezoidal Formula:</strong>
    <br><code>I<sub>T</sub> = (h / 2)[f(0) + f(2)] = (2 / 2)[1 + 1/3] = 4/3 = <strong>1.3333</strong></code>.</li>
  <li><strong>Exact Value &amp; Errors:</strong>
    <br>Exact: <code>∫₀² dx / (x + 1) = [ln|x + 1|]₀² = ln(3) − ln(1) = ln(3) = <strong>1.0986</strong></code> (<code>1.0986123</code>).
    <br><code>E<sub>a</sub> = |1.0986123 − 1.3333333| = <strong>0.23472</strong></code>.
    <br><code>E<sub>r</sub> = 0.2347210 / 1.0986123 = <strong>0.21365</strong></code> (<code>21.365%</code>).</li>
</ol>
<p><strong>Part B — Feb 2026 Q2(c)(ii) / Feb 2025 Q3(b)(ii) / CA2 Q10 &amp; Q12:</strong> Evaluate <code>I = ∫₀² sin x dx</code> (RADIAN MODE!) using (i) Basic Trapezoidal rule and (ii) Basic Simpson's 1/3 rule, and compute <code>E<sub>a</sub></code> and <code>E<sub>r</sub></code>.</p>
<ul>
  <li><strong>Exact Value:</strong> <code>∫₀² sin x dx = [−cos x]₀² = −cos(2) − (−cos 0) = 1 − cos(2) = 1 − (−0.4161468) = <strong>1.4161</strong></code> (<code>1.4161468</code>).</li>
  <li><strong>(i) Basic Trapezoidal (<code>n = 1, h = 2</code>):</strong>
    <br><code>sin(0) = 0</code>, &nbsp; <code>sin(2) = 0.9092974</code>.
    <br><code>I<sub>T</sub> = (2/2)[0 + 0.9092974] = <strong>0.90930</strong></code> (CA2 Q10 option c!).
    <br><code>E<sub>a</sub> = |1.4161468 − 0.9092974| = <strong>0.50685</strong></code>; &nbsp; <code>E<sub>r</sub> = 0.5068494 / 1.4161468 = <strong>0.35791</strong></code> (<code>35.791%</code>).</li>
  <li><strong>(ii) Basic Simpson's 1/3 (<code>n = 2, h = (2 − 0)/2 = 1</code>, nodes <code>x₀ = 0, x₁ = 1, x₂ = 2</code>):</strong>
    <br><code>sin(0) = 0</code>, &nbsp; <code>sin(1) = 0.8414710</code>, &nbsp; <code>sin(2) = 0.9092974</code>.
    <br><code>I<sub>S</sub> = (1/3)[0 + 4(0.8414710) + 0.9092974] = (1/3)(4.2751814) = <strong>1.4251</strong></code> (<code>1.4250605</code> — CA2 Q12 option b!).
    <br><code>E<sub>a</sub> = |1.4161468 − 1.4250605| = <strong>0.0089136</strong></code>; &nbsp; <code>E<sub>r</sub> = 0.0089136 / 1.4161468 = <strong>0.0062943</strong></code> (<code>0.62943%</code> — <strong>57× more accurate</strong> than Trapezoidal!).</li>
</ul>`
    },
    {
      h: 'Worked example 2 (Composite n = 4 + Feb 2025 Q3bi): ∫₀² eˣ dx with single & composite Trapezoidal and Simpson\'s rules',
      html: `<p><strong>Problem (Feb 2025 Q3bi &amp; Composite Comparison):</strong> Evaluate <code>I = ∫₀² e<sup>x</sup> dx</code> (exact <code>e² − 1 = 6.3890561 → <strong>6.3891</strong></code>) using: (a) Basic Trapezoidal (<code>n = 1</code>), (b) Basic Simpson's 1/3 (<code>n = 2</code>), and (c) Composite Trapezoidal &amp; Composite Simpson's 1/3 with <code>n = 4</code> (<code>h = 0.5</code>).</p>
<div class="tablewrap"><table>
  <thead><tr><th><code>i</code></th><th><code>x<sub>i</sub></code></th><th><code>f(x<sub>i</sub>) = e<sup>x<sub>i</sub></sup></code></th><th>Composite Trap Weight (<code>n = 4</code>)</th><th>Composite Simpson Weight (<code>n = 4</code>)</th></tr></thead>
  <tbody>
    <tr><td>0</td><td>0.0</td><td>1.00000</td><td>1</td><td>1</td></tr>
    <tr><td>1</td><td>0.5</td><td>1.64872</td><td>2</td><td>4</td></tr>
    <tr><td>2</td><td>1.0</td><td>2.71828</td><td>2</td><td>2</td></tr>
    <tr><td>3</td><td>1.5</td><td>4.48169</td><td>2</td><td>4</td></tr>
    <tr><td>4</td><td>2.0</td><td>7.38906</td><td>1</td><td>1</td></tr>
  </tbody>
</table></div>
<ul>
  <li><strong>Basic Trapezoidal (<code>n = 1, h = 2</code>):</strong> <code>(2/2)(1 + 7.38906) = <strong>8.3891</strong></code> → <code>E<sub>a</sub> = 2.0000</code>, <code>E<sub>r</sub> = 0.31304</code> (31.3%).</li>
  <li><strong>Basic Simpson's 1/3 (<code>n = 2, h = 1</code>):</strong> <code>(1/3)(1 + 4(2.71828) + 7.38906) = 19.26218 / 3 = <strong>6.4207</strong></code> → <code>E<sub>a</sub> = 0.031672</code>, <code>E<sub>r</sub> = 0.0049572</code> (0.496%).</li>
  <li><strong>Composite Trapezoidal (<code>n = 4, h = 0.5</code>):</strong>
    <br><code>I<sub>T,4</sub> = (0.5/2)[1 + 2(1.64872 + 2.71828 + 4.48169) + 7.38906] = 0.25(26.08644) = <strong>6.5216</strong></code> → <code>E<sub>a</sub> = 0.13255</code>, <code>E<sub>r</sub> = 0.020747</code> (2.07%).</li>
  <li><strong>Composite Simpson's 1/3 (<code>n = 4, h = 0.5</code>):</strong>
    <br><code>I<sub>S,4</sub> = (0.5/3)[1 + 4(1.64872 + 4.48169) + 2(2.71828) + 7.38906] = (1/6)(38.34726) = <strong>6.3912</strong></code> → <code>E<sub>a</sub> = 0.0021541</code>, <code>E<sub>r</sub> = 0.00033715</code> (0.0337% — halving <code>h</code> from 1 to 0.5 cut Simpson's error by <code>0.031672 / 0.0021541 = 14.7 ≈ 2⁴ = 16×</code>!).</li>
</ul>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Wrong <code>h</code> in Basic Simpson's:</strong> Basic Trapezoidal uses <code>h = b − a</code>, whereas Basic Simpson's 1/3 uses <strong><code>h = (b − a)/2</code></strong>!</li>
  <li><strong>DEG mode on trig integrals:</strong> In degree mode <code>sin(2°) = 0.0349</code> instead of <code>sin(2 rad) = 0.90930</code> — ALWAYS use <strong>RAD</strong>!</li>
  <li><strong>Odd <code>n</code> in Simpson's 1/3:</strong> Simpson's 1/3 REQUIRES <strong>even <code>n</code></strong> (odd number of nodes <code>n + 1</code>).</li>
  <li><strong>Mixing composite Simpson weights:</strong> Odd indices <code>1, 3, 5…</code> get <strong>4</strong>; interior even indices <code>2, 4…</code> get <strong>2</strong>; endpoints get <strong>1</strong>.</li>
  <li><strong>Reporting <code>E<sub>a</sub></code> when <code>E<sub>r</sub></code> is asked:</strong> Always divide by <code>|I<sub>exact</sub>|</code> for Relative Error <code>E<sub>r</sub></code>!</li>
</ul>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p><strong>Optional Q5(b):</strong> State <code>a, b, n, h</code>, write the Trapezoidal / Simpson formula, show exact analytical integration for <code>I<sub>exact</sub></code>, then compute <code>E<sub>r</sub> = |I<sub>exact</sub> − I<sub>approx</sub>| / |I<sub>exact</sub>|</code> (and <code>E<sub>a</sub></code> if asked).<br>
<strong>Calculator sanity check:</strong> Confirm <strong>RAD</strong> mode on trig, and verify <code>I<sub>approx</sub></code> is in the same ballpark as <code>(b − a) × average f(x)</code> (Simpson should sit much closer to <code>I<sub>exact</sub></code> than Trapezoidal!).<br>
<strong>Rounding rule:</strong> Keep 6–7 digits internally and report final values to <strong>5 s.f. symmetric rounding</strong>.</p>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'Why does Simpson\'s 1/3 rule require an EVEN number of subintervals n (and an ODD number of nodes), whereas the Trapezoidal rule works for any n ≥ 1?',
      a: `<p>The Trapezoidal rule fits a straight line over each <strong>single</strong> subinterval <code>[x<sub>i</sub>, x<sub>i+1</sub>]</code> (using 2 nodes), so any number of subintervals <code>n = 1, 2, 3, …</code> can be tiled seamlessly. Simpson's 1/3 rule fits a quadratic parabola over each <strong>pair</strong> of adjacent subintervals <code>[x<sub>2k</sub>, x<sub>2k+2</sub>]</code> (using 3 nodes: left, midpoint, right). To partition <code>[a, b]</code> cleanly into whole pairs of subintervals with no leftover single strip, <code>n</code> must be an <strong>even</strong> positive integer (<code>n = 2, 4, 6, …</code>), giving <code>n + 1</code> (odd) nodes.</p>`
    },
    {
      kind: 'Understanding',
      q: 'Why does Simpson\'s 1/3 rule integrate any cubic polynomial exactly even though it is constructed from quadratic (degree-2) parabolas?',
      a: `<p>By expanding <code>f(x)</code> in a Taylor series around the panel midpoint <code>x₁ = (x₀ + x₂)/2</code>, the cubic term <code>[f'''(x₁)/6](x − x₁)³</code> is an <strong>odd function</strong> symmetric about <code>x₁</code>, so its integral over <code>[x₁ − h, x₁ + h]</code> is identically zero! Consequently, the leading nonzero error term is proportional to the <strong>fourth derivative</strong> <code>−(h⁵/90) f<sup>(4)</sup>(ξ)</code>. Since <code>f<sup>(4)</sup>(x) ≡ 0</code> for every polynomial of degree ≤ 3, Simpson's 1/3 rule has zero truncation error for all cubics!</p>`
    },
    {
      kind: 'Application',
      q: '(Lecture Note Sec. 6.0 Ex.) Verify directly that basic Simpson\'s 1/3 rule gives the exact value of ∫₀² x³ dx, whereas basic Trapezoidal gives a 100% relative error.',
      a: `<p>Exact integral: <code>∫₀² x³ dx = [x⁴/4]₀² = 16/4 = <strong>4.0000</strong></code>.</p>
<ul>
  <li><strong>Basic Simpson's 1/3 (<code>n = 2, h = 1</code>, nodes <code>0, 1, 2</code>):</strong> <code>I<sub>S</sub> = (1/3)[0³ + 4(1³) + 2³] = (1/3)(0 + 4 + 8) = 12/3 = <strong>4.0000</strong></code> → <code>E<sub>a</sub> = 0, E<sub>r</sub> = 0</code> (exact!).</li>
  <li><strong>Basic Trapezoidal (<code>n = 1, h = 2</code>):</strong> <code>I<sub>T</sub> = (2/2)[0³ + 2³] = 1(8) = <strong>8.0000</strong></code> → <code>E<sub>a</sub> = 4.0000</code>, <code>E<sub>r</sub> = 4 / 4 = <strong>1.0000</strong></code> (100% error!).</li>
</ul>`
    },
    {
      kind: 'Application',
      q: '(Lecture Note Sec. 6.0 Exercise) Evaluate ∫₀² cos x dx using basic Simpson\'s 1/3 rule (n = 2, radians) and compute both Eₐ and Eᵣ to 5 s.f.',
      a: `<p>Exact integral: <code>∫₀² cos x dx = [sin x]₀² = sin(2) − sin(0) = <strong>0.90930</strong></code> (<code>0.9092974</code>). With <code>n = 2, h = 1</code>: <code>cos(0) = 1.0000</code>, <code>cos(1) = 0.5403023</code>, <code>cos(2) = −0.4161468</code>.</p>
<ul>
  <li><code>I<sub>S</sub> = (1/3)[1 + 4(0.5403023) + (−0.4161468)] = (1/3)(2.7450624) = <strong>0.91502</strong></code> (<code>0.9150208</code>).</li>
  <li><code>E<sub>a</sub> = |0.9092974 − 0.9150208| = <strong>0.0057234</strong></code>; &nbsp; <code>E<sub>r</sub> = 0.0057234 / 0.9092974 = <strong>0.0062943</strong></code> (<code>0.62943%</code>).</li>
</ul>`
    },
    {
      kind: 'Exam style',
      marks: 6,
      q: 'Evaluate ∫₀² √(1 + x²) dx using (i) Basic Trapezoidal (n = 1) and (ii) Composite Simpson\'s 1/3 (n = 4, h = 0.5). Given exact value 2.9579, compute the relative error of each to 5 s.f.',
      a: `<p>Function values at <code>x = 0, 0.5, 1.0, 1.5, 2.0</code>: <code>f(0) = 1.00000</code>, <code>f(0.5) = √1.25 = 1.11803</code>, <code>f(1.0) = √2 = 1.41421</code>, <code>f(1.5) = √3.25 = 1.80278</code>, <code>f(2.0) = √5 = 2.23607</code>.</p>
<ul>
  <li><strong>(i) Basic Trapezoidal (<code>n = 1, h = 2</code>):</strong> <code>I<sub>T</sub> = (2/2)(1 + 2.23607) = <strong>3.2361</strong></code>. <code>E<sub>r</sub> = |2.95789 − 3.23607| / 2.95789 = <strong>0.094048</strong></code> (9.40%).</li>
  <li><strong>(ii) Composite Simpson's 1/3 (<code>n = 4, h = 0.5</code>):</strong> <code>I<sub>S,4</sub> = (0.5/3)[1 + 4(1.11803 + 1.80278) + 2(1.41421) + 2.23607] = (1/6)(17.74773) = <strong>2.9580</strong></code>. <code>E<sub>r</sub> = |2.95789 − 2.95796| / 2.95789 = <strong>2.3627 × 10<sup>−5</sup></strong></code> (0.00236% — almost 4,000× better!).</li>
</ul>`
    },
    {
      kind: 'Tricky',
      q: 'If Composite Trapezoidal with n = 4 gives an error of 0.016, approximately what error do you expect with n = 16? What about Composite Simpson\'s 1/3?',
      a: `<p>Increasing <code>n</code> from 4 to 16 reduces the step size <code>h</code> by a factor of <strong>4</strong> (<code>h<sub>new</sub> = h/4</code>). Because Composite Trapezoidal has global error <code>O(h²)</code>, its error drops by <code>4² = 16×</code>: <code>0.016 / 16 = <strong>0.0010000</strong></code>. For Composite Simpson's 1/3, the global error is <code>O(h⁴)</code>, so reducing <code>h</code> by a factor of 4 cuts the error by <code>4⁴ = 256×</code>: <code>0.016 / 256 = <strong>0.000062500</strong></code> (<code>6.2500 × 10<sup>−5</sup></code>)!</p>`
    }
  ]
},
{
  id: 'N9',
  title: 'Numerical solution of ODEs: Euler\'s method, Runge-Kutta, Prof. Muka\'s compact Butcher tableaux & 2nd-order reduction',
  short: 'ODEs: Euler & RK',
  meta: 'Taught Topic 9 · Lecture Note Sec. 7.0 + CA 2 · Exam Q2(a)–(b) Focus!',
  difficulty: 3,
  exam: 'Q2(a)–(b) Euler + RK + Ea',
  sections: [
    {
      kind: 'idea',
      html: `<strong>Solves Optional Exam Q2(a)–(b):</strong> solve an IVP <code>y' = f(x, y), y(x₀) = y₀</code> using <strong>Euler's Method + <code>E<sub>a</sub></code></strong> (Q2a), solve with an explicit <strong>Runge-Kutta Method</strong> decoded from a <strong>compact Butcher Tableau</strong> (Q2b), and reduce a <strong>2nd-order ODE</strong> to a 1st-order system.`
    },
    {
      kind: 'def',
      h: 'Exact Formulas to Memorize',
      html: `<div class="callout"><strong>1. Euler's Method (Exam Q2a — Order 1):</strong><br>
<code>y<sub>n+1</sub> = y<sub>n</sub> + h f(x<sub>n</sub>, y<sub>n</sub>)</code>, &nbsp; <code>x<sub>n</sub> = x₀ + nh</code>, &nbsp; <code>E<sub>a</sub> = |y<sub>exact</sub>(x<sub>n</sub>) − y<sub>n</sub>|</code><br><br>
<strong>2. General s-Stage Explicit Runge-Kutta Method (Exam Q2b):</strong><br>
<code>y<sub>n+1</sub> = y<sub>n</sub> + h ∑<sub>j=1</sub><sup>s</sup> b<sub>j</sub> Y<sub>j</sub></code> &nbsp; (consistency check: <code>∑ b<sub>j</sub> = 1</code>)<br>
<code>Y₁ = f(x<sub>n</sub>, y<sub>n</sub>)</code>; &nbsp; <code>Y<sub>r</sub> = f( x<sub>n</sub> + c<sub>r</sub> h , &nbsp; y<sub>n</sub> + h ∑<sub>j=1</sub><sup>r−1</sup> a<sub>rj</sub> Y<sub>j</sub> )</code> &nbsp; (row-sum check: <code>c<sub>r</sub> = ∑ a<sub>rj</sub></code>)<br><br>
<strong>3. 2nd-Order ODE Reduction (<code>y'' + p y' + q y = g(x)</code>, <code>y(x₀) = α, y'(x₀) = β</code>):</strong><br>
Let <code>y₁ = y, y₂ = y'</code> ⇒ <code>y₁' = y₂</code>, &nbsp; <code>y₂' = −q y₁ − p y₂ + g(x)</code>, &nbsp; ICs: <code>y₁(x₀) = α, y₂(x₀) = β</code>.<br>
Matrix form: <code>[y₁', y₂']<sup>T</sup> = [[0, 1], [−q, −p]][y₁, y₂]<sup>T</sup> + [0, g(x)]<sup>T</sup></code></div>
<div class="tablewrap"><table>
  <thead><tr><th>Standard Explicit RK Method</th><th><code>s</code></th><th>Nodes <code>c</code> &amp; Matrix <code>A</code></th><th>Weights <code>b</code></th><th>Update Formula</th></tr></thead>
  <tbody>
    <tr><td><strong>Heun's RK2</strong> (Tut Q6, Feb 26 Q4b)</td><td>2</td><td><code>c = [0, 1]</code>, <code>a₂₁ = 1</code></td><td><code>[1/2, 1/2]</code></td><td><code>y<sub>n+1</sub> = y<sub>n</sub> + (h/2)(Y₁ + Y₂)</code></td></tr>
    <tr><td><strong>Ralston's RK2</strong> (Note <code>(*)</code>, CA2 Q1)</td><td>2</td><td><code>c = [0, 2/3]</code>, <code>a₂₁ = 2/3</code></td><td><code>[1/4, 3/4]</code></td><td><code>y<sub>n+1</sub> = y<sub>n</sub> + (h/4)(Y₁ + 3Y₂)</code></td></tr>
    <tr><td><strong>Midpoint RK2</strong> (Note <code>(**)</code>)</td><td>2</td><td><code>c = [0, 1/2]</code>, <code>a₂₁ = 1/2</code></td><td><code>[0, 1]</code></td><td><code>y<sub>n+1</sub> = y<sub>n</sub> + h Y₂</code></td></tr>
    <tr><td><strong>Kutta RK3</strong> (Note <code>(*1)</code>)</td><td>3</td><td><code>c = [0, 1/2, 1]</code>, <code>a₂₁=1/2, a₃₁=−1, a₃₂=2</code></td><td><code>[1/6, 4/6, 1/6]</code></td><td><code>y<sub>n+1</sub> = y<sub>n</sub> + (h/6)(Y₁ + 4Y₂ + Y₃)</code></td></tr>
    <tr><td><strong>Classical RK4</strong> (Note <code>(*2)</code>)</td><td>4</td><td><code>c = [0, 1/2, 1/2, 1]</code>, <code>a₂₁=1/2, a₃₂=1/2, a₄₃=1</code></td><td><code>[1/6, 2/6, 2/6, 1/6]</code></td><td><code>y<sub>n+1</sub> = y<sub>n</sub> + (h/6)(Y₁ + 2Y₂ + 2Y₃ + Y₄)</code></td></tr>
  </tbody>
</table></div>`
    },
    {
      h: 'Step-by-Step Solving Recipe (Pure Math)',
      html: `<div class="diagram">PROF. MUKA'S COMPACT TABLEAU (Tut Q6 / Feb 26 Q4b)        FULL EQUIVALENT 2-STAGE TABLEAU (HEUN'S RK2)
                                                              0  │  0    0        ← Omitted implicit Row 1!
          1  │  1                                             1  │  1    0        ← Row 2 (c₂ = 1, a₂₁ = 1)
         ────┼────────           ══════════════════►         ────┼─────────
             │ 1/2  1/2  (2 weights ⇒ s = 2 stages!)             │ 1/2  1/2       ← b₁ = 1/2, b₂ = 1/2

DECODED FORMULAS:  Y₁ = f(x_n, y_n),   Y₂ = f(x_n + h, y_n + h·Y₁),   y_{n+1} = y_n + (h/2)(Y₁ + Y₂)

COMPACT TABLEAU #2 (CA 2 Q1 / Feb 25 Q4b)                 FULL EQUIVALENT 2-STAGE TABLEAU (RALSTON'S RK2)
                                                              0  │  0    0
         2/3 │ 2/3                                           2/3 │ 2/3   0
         ────┼────────           ══════════════════►         ────┼─────────
             │ 1/4  3/4                                          │ 1/4  3/4

DECODED FORMULAS:  Y₁ = f(x_n, y_n),   Y₂ = f(x_n + (2/3)h, y_n + (2/3)h·Y₁),   y_{n+1} = y_n + (h/4)(Y₁ + 3Y₂)</div>
<ol class="steps">
  <li><strong>For Euler (Q2a):</strong> Start at <code>(x₀, y₀)</code>. At each step punch <code>f(x<sub>n</sub>, y<sub>n</sub>)</code>, then <code>y<sub>n+1</sub> = y<sub>n</sub> + h·f(x<sub>n</sub>, y<sub>n</sub>)</code>, advance <code>x<sub>n+1</sub> = x<sub>n</sub> + h</code>, and compute <code>E<sub>a</sub> = |y<sub>exact</sub>(x<sub>n+1</sub>) − y<sub>n+1</sub>|</code>.</li>
  <li><strong>Decode Prof. Muka's Compact Butcher Tableau (Q2b):</strong> Count weights <code>b<sub>j</sub></code> below the line to get stage count <code>s</code>! Restore the omitted top row <code>0 | 0 … 0</code> so <code>Y₁ = f(x<sub>n</sub>, y<sub>n</sub>)</code> ALWAYS.</li>
  <li><strong>Write out each stage <code>Y<sub>r</sub></code> &amp; update formula:</strong> Read row <code>r</code> as <code>Y<sub>r</sub> = f(x<sub>n</sub> + c<sub>r</sub> h, y<sub>n</sub> + h ∑ a<sub>rj</sub> Y<sub>j</sub>)</code> and bottom row as <code>y<sub>n+1</sub> = y<sub>n</sub> + h ∑ b<sub>j</sub> Y<sub>j</sub></code>. Check <code>∑ b<sub>j</sub> = 1</code> and <code>c<sub>r</sub> = ∑ a<sub>rj</sub></code>!</li>
  <li><strong>Execute RK step-by-step:</strong> Keep 7–8 digits on your calculator inside <code>Y₁, Y₂, …</code>, compute <code>y<sub>n+1</sub></code>, then advance <code>x<sub>n+1</sub> = x<sub>n</sub> + h</code> and feed the new <code>(x<sub>n+1</sub>, y<sub>n+1</sub>)</code> into the next step.</li>
  <li><strong>For 2nd-order ODE reduction:</strong> Declare <code>y₁ = y, y₂ = y'</code>, isolate <code>y''</code> (flip signs when moving terms to the RHS!), write <code>y₁' = y₂</code> and <code>y₂' = −qy₁ − py₂ + g(x)</code> with initial conditions <code>y₁(x₀), y₂(x₀)</code>.</li>
</ol>`
    },
    {
      h: 'Worked example 1 (EXAM Q2a–b Prototype — Sec. 7.0 & Tutorial Q6): Euler vs Heun\'s 2-Stage RK on y\' = (y + x)/(y − x)',
      html: `<p><strong>Problem (Lecture Note Sec. 7.0 &amp; Tutorial Q6):</strong> Consider the IVP <code>dy/dx = (y + x) / (y − x), y(0) = 1</code> on <code>0 ≤ x ≤ 1</code> with exact solution <code>y(x) = x + √(1 + 2x²)</code> and step size <code>h = 0.1</code>. Compute <code>y₁</code> and <code>y₂</code> (and <code>E<sub>a</sub></code>) using (a) Euler's Method and (b) the 2-stage Runge-Kutta method with compact Butcher Tableau <code>1 | 1 / | 1/2  1/2</code> (5 s.f. symmetric rounding).</p>
<p><strong>Exact reference values:</strong> <code>y(0.1) = 0.1 + √1.02 = <strong>1.1100</strong></code> (<code>1.1099505</code>); <code>y(0.2) = 0.2 + √1.08 = <strong>1.2392</strong></code> (<code>1.2392305</code>).</p>
<p><strong>(a) Euler's Method (<code>y<sub>n+1</sub> = y<sub>n</sub> + h f(x<sub>n</sub>, y<sub>n</sub>)</code>):</strong></p>
<ul>
  <li><strong>Step 1 (<code>x₀ = 0, y₀ = 1 → x₁ = 0.1</code>):</strong>
    <br><code>f(0, 1) = (1 + 0)/(1 − 0) = 1.0000</code> ⇒ <code>y₁ = 1 + 0.1(1) = <strong>1.1000</strong></code>.
    <br><code>E<sub>a</sub>(0.1) = |1.1099505 − 1.1000| = <strong>0.0099505</strong></code>.</li>
  <li><strong>Step 2 (<code>x₁ = 0.1, y₁ = 1.1 → x₂ = 0.2</code>):</strong>
    <br><code>f(0.1, 1.1) = (1.1 + 0.1)/(1.1 − 0.1) = 1.2 / 1.0 = 1.2000</code> ⇒ <code>y₂ = 1.1 + 0.1(1.2) = <strong>1.2200</strong></code>.
    <br><code>E<sub>a</sub>(0.2) = |1.2392305 − 1.2200| = <strong>0.019230</strong></code>.</li>
</ul>
<p><strong>(b) Heun's 2-Stage RK from Compact Tableau <code>1 | 1 / | 1/2  1/2</code>:</strong></p>
<p>Decode tableau (2 weights ⇒ 2 stages, implicit row 1 is <code>0 | 0 0</code>): <code>Y₁ = f(x<sub>n</sub>, y<sub>n</sub>)</code>, <code>Y₂ = f(x<sub>n</sub> + h, y<sub>n</sub> + hY₁)</code>, <code>y<sub>n+1</sub> = y<sub>n</sub> + (h/2)(Y₁ + Y₂)</code>.</p>
<ul>
  <li><strong>Step 1 (<code>x₀ = 0, y₀ = 1 → x₁ = 0.1</code>):</strong>
    <br><code>Y₁ = f(0, 1) = 1.0000</code>.
    <br><code>Y₂ = f(0 + 0.1, 1 + 0.1(1)) = f(0.1, 1.1) = (1.1 + 0.1)/(1.1 − 0.1) = 1.2000</code>.
    <br><code>y₁ = 1 + (0.1/2)(1.0000 + 1.2000) = 1 + 0.05(2.2) = <strong>1.1100</strong></code>.
    <br><code>E<sub>a</sub>(0.1) = |1.1099505 − 1.1100| = <strong>4.9506 × 10<sup>−5</sup></strong></code> (200× smaller than Euler's error!).</li>
  <li><strong>Step 2 (<code>x₁ = 0.1, y₁ = 1.11 → x₂ = 0.2</code>):</strong>
    <br><code>Y₁ = f(0.1, 1.11) = (1.11 + 0.1)/(1.11 − 0.1) = 1.21 / 1.01 = 1.19802</code> (<code>1.1980</code>).
    <br><code>y₁ + hY₁ = 1.11 + 0.1(1.19802) = 1.229802</code>; <code>x₁ + h = 0.2</code>.
    <br><code>Y₂ = f(0.2, 1.229802) = (1.229802 + 0.2)/(1.229802 − 0.2) = 1.429802 / 1.029802 = 1.38842</code> (<code>1.3884</code>).
    <br><code>y₂ = 1.11 + 0.05(1.19802 + 1.38842) = 1.11 + 0.129322 = <strong>1.2393</strong></code>.
    <br><code>E<sub>a</sub>(0.2) = |1.2392305 − 1.239322| = <strong>9.1715 × 10<sup>−5</sup></strong></code> (210× smaller than Euler's error!).</li>
</ul>`
    },
    {
      h: 'Worked example 2 (CA 2 & Lecture Note Sec. 7.0 Ex. 1 & 2): Midpoint RK2 on y\' = y² − y AND 2nd-Order IVP System with Ralston RK2',
      html: `<p><strong>Part A — Midpoint RK2 <code>(**)</code> (CA 2 Take-Home &amp; Lecture Note Ex. 1):</strong> Solve <code>y' = y² − y, y(0) = −1</code> (exact <code>y(x) = 1 / (1 − 2e<sup>x</sup>)</code>) using Midpoint RK2 (<code>Y₁ = f(x<sub>n</sub>, y<sub>n</sub>), y<sub>mid</sub> = y<sub>n</sub> + (h/2)Y₁, Y₂ = f(x<sub>n</sub> + h/2, y<sub>mid</sub>), y<sub>n+1</sub> = y<sub>n</sub> + hY₂</code>) with <code>h = 0.1</code> for <code>y(0.1), y(0.2), y(0.3)</code>.</p>
<div class="tablewrap"><table>
  <thead><tr><th>Step <code>n</code></th><th><code>x<sub>n</sub></code></th><th><code>y<sub>n</sub></code></th><th><code>Y₁ = y<sub>n</sub>² − y<sub>n</sub></code></th><th><code>y<sub>mid</sub> = y<sub>n</sub> + 0.05Y₁</code></th><th><code>Y₂ = y<sub>mid</sub>² − y<sub>mid</sub></code></th><th><code>y<sub>n+1</sub></code> (5 s.f.)</th><th>Exact <code>y(x<sub>n+1</sub>)</code></th><th><code>E<sub>a</sub></code></th></tr></thead>
  <tbody>
    <tr><td>0</td><td>0.0</td><td>−1.0000</td><td>2.0000</td><td>−0.90000</td><td>1.7100</td><td><strong>−0.82900</strong></td><td>−0.82621</td><td>0.0027871</td></tr>
    <tr><td>1</td><td>0.1</td><td>−0.82900</td><td>1.5162</td><td>−0.75319</td><td>1.3205</td><td><strong>−0.69695</strong></td><td>−0.69309</td><td>0.0038579</td></tr>
    <tr><td>2</td><td>0.2</td><td>−0.69695</td><td>1.1827</td><td>−0.63782</td><td>1.0446</td><td><strong>−0.59249</strong></td><td>−0.58833</td><td>0.0041562</td></tr>
  </tbody>
</table></div>
<p><em>(Continuing with <code>h = 0.1</code> gives <code>y(0.4) = −0.50822</code> and <code>y(0.5) = −0.43915</code>. Using <code>h = 0.05</code> as in CA 2 gives <code>y(0.30) = −0.58927</code>, cutting <code>E<sub>a</sub></code> by ~4.5× to <code>0.00093282</code>!)</em></p>
<p><strong>Part B — 2nd-Order IVP System with Ralston RK2 <code>(*)</code> (Lecture Note Sec. 7.0 Ex. 2):</strong> Approximate <code>y'' = 4y − 4x, y(0) = 1, y'(0) = −1</code> at <code>x = 0.1, 0.2</code> using <code>h = 0.1</code> and <code>y<sub>n+1</sub> = y<sub>n</sub> + (h/4)(Y₁ + 3Y₂)</code>.</p>
<ol class="steps">
  <li><strong>Reduce to 1st-order vector system:</strong> Let <code>u₁ = y, u₂ = y'</code> → <code>u₁' = u₂</code>, <code>u₂' = 4u₁ − 4x</code> with <code>(u₁(0), u₂(0)) = (1, −1)</code>. (Exact solution: <code>y(x) = e<sup>−2x</sup> + x</code>!)</li>
  <li><strong>Step 1 (<code>x₀ = 0, u₁ = 1, u₂ = −1</code>, <code>(2/3)h = 1/15</code>):</strong>
    <br>Stage 1: <code>k₁ = (u₂, 4u₁ − 4x) = (−1, 4)</code>.
    <br>Midpoint state: <code>x<sub>m</sub> = 1/15</code>, <code>u₁<sub>m</sub> = 1 + (1/15)(−1) = 14/15</code>, <code>u₂<sub>m</sub> = −1 + (1/15)(4) = −11/15</code>.
    <br>Stage 2: <code>k₂ = (−11/15, 4(14/15) − 4(1/15)) = (−11/15, 52/15)</code>.
    <br>Update: <code>u₁(0.1) = 1 + 0.025(−1 + 3(−11/15)) = 1 − 0.08 = <strong>0.92000</strong></code> (exact <code>0.91873</code>); <code>u₂(0.1) = −1 + 0.025(4 + 52/5) = <strong>−0.64000</strong></code> (exact <code>−0.63746</code>).</li>
  <li><strong>Step 2 (<code>x₁ = 0.1, u₁ = 0.92, u₂ = −0.64</code>):</strong>
    <br>Repeating the vector update gives <code>u₁(0.2) = <strong>0.87240</strong></code> (exact <code>0.87032</code>), <code>u₂(0.2) = <strong>−0.34480</strong></code> (exact <code>−0.34064</code>).</li>
</ol>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Misreading compact Butcher Tableaux:</strong> Always count bottom weights <code>b<sub>j</sub></code> for stages <code>s</code> — NEVER forget the omitted <code>Y₁ = f(x<sub>n</sub>, y<sub>n</sub>)</code>!</li>
  <li><strong>Dropping <code>h</code> in RK:</strong> Multiply by <code>h</code> BOTH inside <code>y<sub>n</sub> + h ∑ a<sub>rj</sub> Y<sub>j</sub></code> AND outside <code>y<sub>n+1</sub> = y<sub>n</sub> + h ∑ b<sub>j</sub> Y<sub>j</sub></code>!</li>
  <li><strong>Wrong <code>x</code> in <code>Y₂</code> &amp; stale <code>x<sub>n</sub></code>:</strong> Use <code>x<sub>n</sub> + c₂h</code> (Heun: <code>+h</code>, Midpoint: <code>+h/2</code>, Ralston: <code>+(2/3)h</code>), and advance <code>x<sub>n+1</sub> = x<sub>n</sub> + h</code> every step.</li>
  <li><strong>Sign flip on 2nd-order reduction:</strong> Moving <code>+py' + qy</code> to RHS gives <code>y₂' = −qy₁ − py₂ + g(x)</code>.</li>
</ul>
<div class="warn"><span class="tag w">Verified Lecture Note Typos (Sec. 7.0)</span>
<ul>
  <li><strong>Euler Table (<code>x = 0.5, h = 0.05</code>):</strong> Prints <code>1.6875555</code> (copied from <code>h = 0.1</code>); true value is <code>1.706570</code>.</li>
  <li><strong>RKM <code>(*1)</code> (RK3):</strong> Missing <code>h</code> on <code>−hY₁</code> in <code>Y₃</code> (tableau <code>−1, 2</code> is correct).</li>
  <li><strong>RKM <code>(*2)</code> (RK4):</strong> Mislabelled "Three-Stage" (is 4-stage) and prints <code>3Y₃</code> instead of <strong><code>2Y₃</code></strong> (tableau <code>1/6, 2/6, 2/6, 1/6</code> is correct).</li>
  <li><strong>RKM <code>(**)</code> Ex. 1 (<code>n = 1</code>):</strong> Drops digit <code>5</code> (prints <code>−0.69691996</code>); true value is <strong><code>−0.69695</code></strong>.</li>
  <li><strong>Feb 2026 Q4(b):</strong> Omitted <code>h</code> — if omitted on exam day, explicitly state your chosen <code>h</code> (e.g. <code>h = 0.1</code>).</li>
</ul></div>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p><strong>Optional Q2(a)–(b):</strong> For Q2(a) write <code>y<sub>n+1</sub> = y<sub>n</sub> + hf(x<sub>n</sub>, y<sub>n</sub>)</code> and show <code>E<sub>a</sub> = |y<sub>exact</sub> − y<sub>n</sub>|</code> at each step; for Q2(b) decode the compact Butcher Tableau into explicit <code>Y₁, Y₂, …</code> and <code>y<sub>n+1</sub></code> BEFORE plugging numbers (and declare <code>y₁ = y, y₂ = y'</code> + ICs if 2nd-order reduction is asked).<br>
<strong>Calculator sanity check:</strong> Confirm <code>∑ b<sub>j</sub> = 1</code> and <code>c<sub>r</sub> = ∑ a<sub>rj</sub></code> on the decoded tableau, and check that RK is closer to <code>y<sub>exact</sub></code> than Euler.<br>
<strong>Rounding rule:</strong> Keep 7–8 digits internally inside stages and report each <code>y<sub>n</sub></code> and <code>E<sub>a</sub></code> to <strong>5 s.f. symmetric rounding</strong>.</p>`
    }
  ],
  qa: [
    {
      kind: 'Exam style',
      marks: 6,
      q: '(Feb 2025 Exam Q4a) Recast both Butcher Tableaux into standard explicit Runge-Kutta form y_{n+1} = y_n + h ∑ b_j Y_j: (i) c = [0, 1/3, 2/3], a₂₁ = 1/3, a₃₁ = 0, a₃₂ = 2/3, b = [1/4, 0, 3/4]; (ii) c = [0, 1/2, 1, 1], a₂₁ = 1/2, a₃₂ = 1, a₄₃ = 1, b = [1/6, 2/3, 0, 1/6].',
      a: `<p><strong>(i) 3-Stage Explicit RKM (Heun's 3rd-order method):</strong></p>
<ul>
  <li><code>Y₁ = f(x<sub>n</sub>, y<sub>n</sub>)</code></li>
  <li><code>Y₂ = f(x<sub>n</sub> + (1/3)h, y<sub>n</sub> + (1/3)h Y₁)</code></li>
  <li><code>Y₃ = f(x<sub>n</sub> + (2/3)h, y<sub>n</sub> + (2/3)h Y₂)</code></li>
  <li><code>y<sub>n+1</sub> = y<sub>n</sub> + (h/4)(Y₁ + 3Y₃)</code> (check: <code>1/4 + 0 + 3/4 = 1</code> ✓).</li>
</ul>
<p><strong>(ii) 4-Stage Explicit RKM:</strong></p>
<ul>
  <li><code>Y₁ = f(x<sub>n</sub>, y<sub>n</sub>)</code>; &nbsp; <code>Y₂ = f(x<sub>n</sub> + (1/2)h, y<sub>n</sub> + (1/2)h Y₁)</code></li>
  <li><code>Y₃ = f(x<sub>n</sub> + h, y<sub>n</sub> + h Y₂)</code>; &nbsp; <code>Y₄ = f(x<sub>n</sub> + h, y<sub>n</sub> + h Y₃)</code></li>
  <li><code>y<sub>n+1</sub> = y<sub>n</sub> + (h/6)(Y₁ + 4Y₂ + Y₄)</code> (check: <code>1/6 + 2/3 + 0 + 1/6 = 1</code> ✓).</li>
</ul>`
    },
    {
      kind: 'Exam style',
      marks: 8,
      q: '(Feb 2025 Exam Q4b) Approximate y\' = e⁻ˣ − 2y, y(0) = 0 using the 2-stage explicit RKM y_{n+1} = y_n + (h/4)(Y₁ + 3Y₂), where Y₂ = f(x_n + (2/3)h, y_n + (2/3)h Y₁). Perform 2 iterations with h = 0.5 (report to 5 s.f.).',
      a: `<p>Here <code>h = 0.5</code>, <code>(2/3)h = 1/3</code>, <code>h/4 = 0.125</code>, exact solution <code>y(x) = e<sup>−x</sup> − e<sup>−2x</sup></code>.</p>
<ul>
  <li><strong>Iteration 1 (<code>x₀ = 0, y₀ = 0 → x₁ = 0.5</code>):</strong>
    <br><code>Y₁ = f(0, 0) = e⁰ − 0 = 1.0000</code>.
    <br><code>Y₂ = f(1/3, 0 + (1/3)(1)) = e<sup>−1/3</sup> − 2(1/3) = 0.7165313 − 0.6666667 = 0.049865</code>.
    <br><code>y₁ = 0 + 0.125(1.0000 + 3(0.0498646)) = 0.125(1.149594) = <strong>0.14370</strong></code> (exact <code>0.23865</code>, <code>E<sub>a</sub> = 0.094952</code>).</li>
  <li><strong>Iteration 2 (<code>x₁ = 0.5, y₁ = 0.143699 → x₂ = 1.0</code>):</strong>
    <br><code>Y₁ = f(0.5, 0.143699) = e<sup>−0.5</sup> − 2(0.143699) = 0.6065307 − 0.2873985 = 0.31913</code>.
    <br><code>x₁ + 1/3 = 5/6</code>, <code>y₁ + (1/3)Y₁ = 0.143699 + 0.106377 = 0.250077</code>.
    <br><code>Y₂ = f(5/6, 0.250077) = e<sup>−5/6</sup> − 2(0.250077) = 0.4345982 − 0.5001533 = −0.065555</code>.
    <br><code>y₂ = 0.143699 + 0.125(0.319132 + 3(−0.0655551)) = 0.143699 + 0.015308 = <strong>0.15901</strong></code> (exact <code>0.23254</code>, <code>E<sub>a</sub> = 0.073537</code>).</li>
</ul>`
    },
    {
      kind: 'Application',
      q: '(Feb 2025 Exam Q2c) Given y\'(x) = x² − 2y, y(0) = 1, obtain the first five approximates using Euler\'s method with h = 0.01 (to 5 s.f.).',
      a: `<p>Formula: <code>y<sub>n+1</sub> = y<sub>n</sub> + 0.01(x<sub>n</sub>² − 2y<sub>n</sub>) = 0.98 y<sub>n</sub> + 0.01 x<sub>n</sub>²</code>.</p>
<ul>
  <li><code>y₁ = y(0.01) = 1 + 0.01(0² − 2(1)) = <strong>0.98000</strong></code></li>
  <li><code>y₂ = y(0.02) = 0.98(0.98) + 0.01(0.01)² = 0.960401 → <strong>0.96040</strong></code></li>
  <li><code>y₃ = y(0.03) = 0.98(0.960401) + 0.01(0.02)² = 0.941197 → <strong>0.94120</strong></code></li>
  <li><code>y₄ = y(0.04) = 0.98(0.941197) + 0.01(0.03)² = 0.922382 → <strong>0.92238</strong></code></li>
  <li><code>y₅ = y(0.05) = 0.98(0.922382) + 0.01(0.04)² = 0.903950 → <strong>0.90395</strong></code> (exact <code>0.90488</code>; <code>E<sub>a</sub> = 0.00092766</code>).</li>
</ul>`
    },
    {
      kind: 'Application',
      q: 'Apply 1 step of Classical 4-Stage RK4 to y\' = y + x, y(0) = 0 with h = 0.1 and compare with exact y(0.1) = e⁰·¹ − 0.1 − 1 = 0.0051709.',
      a: `<p>At <code>x₀ = 0, y₀ = 0, h = 0.1</code>:</p>
<ul>
  <li><code>Y₁ = f(0, 0) = 0.00000</code></li>
  <li><code>Y₂ = f(0.05, 0 + 0.05(0)) = 0.050000</code></li>
  <li><code>Y₃ = f(0.05, 0 + 0.05(0.05)) = 0.052500</code></li>
  <li><code>Y₄ = f(0.1, 0 + 0.1(0.0525)) = 0.10525</code></li>
  <li><code>y₁ = 0 + (0.1/6)[0 + 2(0.05) + 2(0.0525) + 0.10525] = (0.1/6)(0.31025) = <strong>0.0051708</strong></code>!</li>
</ul>
<p>Absolute error is an astonishingly tiny <code>E<sub>a</sub> = 8.4742 × 10<sup>−8</sup></code> after a single step!</p>`
    },
    {
      kind: 'Understanding',
      q: 'What is a stiff ODE, why does Explicit Euler fail on stiff ODEs unless h is tiny, and why does Implicit Euler succeed?',
      a: `<p>A stiff ODE has rapidly decaying transient components corresponding to eigenvalues <code>λ</code> with large negative real parts (e.g., <code>y'' + 101y' + 100y = 0</code> from Feb 2026 Q4a has eigenvalues <code>λ = −1</code> and <code>λ = −100</code>!). Applying Explicit Euler to <code>y' = λy</code> gives stability function <code>μ(z) = 1 + z</code> (<code>z = λh</code>), which requires <code>|1 + λh| &lt; 1 ⇒ h &lt; 2/|λ|</code> (for <code>λ = −100</code>, Euler explodes unless <code>h &lt; 0.02</code>!). Implicit Euler gives <code>μ(z) = 1 / (1 − z)</code>, which satisfies <code>|μ(z)| &lt; 1</code> for the <strong>entire left half-plane <code>Re(z) &lt; 0</code></strong> (it is <strong>A-stable</strong>), so it stays stable for any step size <code>h &gt; 0</code>!</p>`
    },
    {
      kind: 'Tricky',
      q: 'In Feb 2026 Q4(b), Heun\'s 2-stage RK on y\' = y + x, y(0) = −1 gave y₁ = −1.1, y₂ = −1.2, y₃ = −1.3 with ZERO error! Why did a 2nd-order numerical method give the exact analytical solution?',
      a: `<p>Check the exact solution of <code>y' = y + x, y(0) = −1</code>: try <code>y(x) = −x − 1</code>! Then <code>y(0) = −1</code> and <code>y' = −1 = (−x − 1) + x = y + x</code> ✓! Because the exact solution is a <strong>straight line (degree-1 polynomial)</strong>, all derivatives <code>y'', y''', …</code> are identically zero, so its local truncation error <code>O(h³)</code> is literally ZERO — in fact, even 1st-order Euler's method is exact on this particular IVP! (If the initial condition had been <code>y(0) = 0</code>, the exponential term <code>e<sup>x</sup></code> would appear and truncation error would be nonzero.)</p>`
    }
  ]
}
]);

/* 70-sen317-80-defs.js */
addDefs('sen317', [
  // N1: Numerical Analysis Fundamentals & Errors
  { term: 'Numerical Analysis', topic: 'N1', def: 'A branch of Mathematics and Computer Science that creates, analyzes, and implements algorithms for solving mathematical problems numerically.', src: 'Lecture Note Sec. 1.0' },
  { term: 'Algorithm', topic: 'N1', def: 'A step-by-step procedure that produces a desired result in a finite number of steps.', src: 'Lecture Note Sec. 1.0' },
  { term: 'Numerical Method', topic: 'N1', def: 'A systematic algorithm for finding one or more numerical values approximating the solution to a mathematical problem.', src: 'Lecture Note Sec. 1.0' },
  { term: 'Significant Figures (s.f.)', topic: 'N1', def: 'Any of the digits 1–9, any zeros between nonzero digits, and any trailing zeros to the right of the decimal point. Leading zeros to the left of the first nonzero digit (e.g. 0.00 in 0.00207) are NOT significant; trailing zeros in an integer without a decimal point are ambiguous unless written in scientific notation.', src: 'Lecture Note Sec. 1.2' },
  { term: 'Computer Word & Word Length', topic: 'N1', def: 'The fundamental unit of data stored in computer memory is a computer word; the fixed number of bits a word holds (e.g. 16, 32, or 64 bits) is the word length.', src: 'Lecture Note Sec. 1.3' },
  { term: 'IEEE-754 Single & Double Precision', topic: 'N1', def: '32-bit single precision uses 1 sign bit, 8 exponent bits, and 23 mantissa bits (±10<sup>38.53</sup>). 64-bit double precision uses 1 sign bit <code>s</code>, 11 biased exponent bits <code>c</code> (characteristic, bias 1023), and 52 fraction bits <code>f</code> (mantissa): <code>x = (−1)<sup>s</sup> · 2<sup>c − 1023</sup> · (1 + f)</code> (±10<sup>308.25</sup>, 16–17 decimal digits).', src: 'Lecture Note Sec. 1.3' },
  { term: 'Normalized Floating-Point Form', topic: 'N1', def: 'A nonzero base-<code>b</code> floating-point representation <code>±0.d₁d₂…d<sub>k</sub> × b<sup>e</sup></code> where <code>d₁ ≠ 0</code> so that <code>1/b ≤ mantissa &lt; 1</code>.', src: 'Lecture Note Sec. 1.3 & 1.5' },
  { term: 'Overflow & Underflow', topic: 'N1', def: 'Overflow occurs when a computed magnitude exceeds the largest representable machine number (<code>2<sup>1023</sup>(2 − 2<sup>−52</sup>)</code> in double precision) and halts execution. Underflow occurs when a nonzero magnitude falls below the smallest normalized positive number (<code>2<sup>−1022</sup></code>); it is normally set to zero and execution continues.', src: 'Lecture Note Sec. 1.3' },
  { term: 'k-Digit Chopping', topic: 'N1', def: 'Obtaining a <code>k</code>-digit floating-point number <code>fl(x)</code> by simply discarding all digits <code>d<sub>k+1</sub>d<sub>k+2</sub>…</code> without modifying <code>d<sub>k</sub></code>. Worst-case relative error bound: <code>|x − fl(x)| / |x| ≤ b<sup>1 − k</sup></code>.', src: 'Lecture Note Sec. 1.5 Eq. 1.2–1.3' },
  { term: 'Symmetric Rounding (Prof. Muka Global Rule)', topic: 'N1', def: 'Choosing the nearest <code>k</code>-digit floating-point number: leave <code>d<sub>k</sub></code> unchanged if the discarded tail is &lt; half a unit, add 1 if &gt; half a unit, and on an exact half-unit tie (<code>500…</code>) leave <code>d<sub>k</sub></code> unchanged if even and increase by 1 if odd (round-half-to-even, e.g. <code>27.355 → 27.36</code>, <code>27.365 → 27.36</code>, <code>0.067005 → 0.06700</code>). Relative error bound: <code>(1/2) b<sup>1 − k</sup></code> (half that of chopping). Exam rule: <strong>5 s.f.</strong>', src: 'Lecture Note Sec. 1.5 · 2026 Exam Rule' },
  { term: 'Absolute Error (Eₐ)', topic: 'N1', def: 'If <code>x</code> is the exact (true) value and <code>x*</code> is its approximate value, then <code>E<sub>a</sub> = |x − x*|</code>.', src: 'Lecture Note Sec. 1.6 Eq. 1.4' },
  { term: 'Relative Error (Eᵣ) & Percentage Error (Eₚ)', topic: 'N1', def: '<code>E<sub>r</sub> = |x − x*| / |x|</code> provided <code>x ≠ 0</code> (and not close to zero). Percentage relative error: <code>E<sub>p</sub> = E<sub>r</sub> × 100%</code>.', src: 'Lecture Note Sec. 1.7' },
  { term: 'Correct to k Decimal Places / k Significant Digits', topic: 'N1', def: 'A number <code>x<sup>(k)</sup></code> is rounded correctly to <code>k</code> decimal places if <code>|x − x<sup>(k)</sup>| ≤ (1/2) × 10<sup>−k</sup></code>, and approximates <code>x</code> to <code>k</code> significant digits if <code>|x − x<sup>(k)</sup>| / |x| ≤ (1/2) × 10<sup>−k</sup></code> (Eq. 1.6; machine-rounding bound is <code>(1/2) × 10<sup>1 − k</sup></code>).', src: 'Lecture Note Sec. 1.7 Eq. 1.5–1.6' },
  { term: 'Inherent Error', topic: 'N1', def: 'Error already present in the statement of a problem before its numerical solution, caused by mathematical modelling assumptions or physical measurement uncertainty in input data.', src: 'Lecture Note Sec. 1.8' },
  { term: 'Truncation Error & Order O(hⁿ)', topic: 'N1', def: 'Error caused by terminating an infinite mathematical process (such as a Taylor series) after finitely many terms: <code>E<sub>T</sub>(x) = f(x) − p<sub>n−1</sub>(x) = [(x − x₀)<sup>n</sup> / n!] f<sup>(n)</sup>(ξ)</code>, bounded by <code>M<sub>n</sub>|h|<sup>n</sup> / n! = O(h<sup>n</sup>)</code>.', src: 'Lecture Note Sec. 1.9 Eq. 1.6–1.8' },
  { term: 'Round-off Error', topic: 'N1', def: 'Error caused because computing devices represent real and irrational numbers using only a finite number of digits or bits via chopping or rounding.', src: 'Lecture Note Sec. 1.4 & 1.7' },
  { term: 'Error Propagation Rules (+, −, ×, ÷)', topic: 'N1', def: 'Addition/Subtraction: <code>E<sub>a</sub>(x* ± y*) ≤ E<sub>a</sub>(x*) + E<sub>a</sub>(y*)</code>. Multiplication &amp; Division: <code>E<sub>r</sub>(x* · y*) ≤ E<sub>r</sub>(x*) + E<sub>r</sub>(y*)</code> and <code>E<sub>r</sub>(x* / y*) ≤ E<sub>r</sub>(x*) + E<sub>r</sub>(y*)</code> (for small relative errors). General multivariable: <code>ΔW<sub>max</sub> ≈ ∑ |∂W/∂u<sub>i</sub>| Δu<sub>i</sub></code>.', src: 'Lecture Note Sec. 1.10–1.13' },

  // N2: Nonlinear Equations
  { term: 'Convergence & Order of Convergence (p)', topic: 'N2', def: 'An iterative sequence <code>{x<sub>n</sub>}</code> with error <code>E<sub>n</sub> = α − x<sub>n</sub></code> converges iff <code>lim<sub>n→∞</sub> |E<sub>n</sub>| = 0</code>. It has order of convergence <code>p ≥ 1</code> with asymptotic error constant <code>C &gt; 0</code> if <code>lim<sub>n→∞</sub> |E<sub>n+1</sub>| / |E<sub>n</sub>|<sup>p</sup> = C</code>. <code>p = 1</code> is linear convergence; <code>p = 2</code> is quadratic convergence.', src: 'Lecture Note Sec. 2.2–2.4 Eq. 2.2–2.6' },
  { term: 'Bolzano\'s Theorem (Intermediate Value Theorem)', topic: 'N2', def: 'If <code>f(x)</code> is continuous on the closed interval <code>[a, b]</code> and <code>f(a)</code> and <code>f(b)</code> have opposite signs (<code>f(a)·f(b) &lt; 0</code>), then there exists at least one real root <code>α ∈ (a, b)</code> such that <code>f(α) = 0</code>.', src: 'Lecture Note Sec. 2.5.1' },
  { term: 'Bisection Method', topic: 'N2', def: 'Bracketing method based on repeated Bolzano sign checks: compute midpoint <code>m<sub>i+1</sub> = (a<sub>i</sub> + b<sub>i</sub>) / 2</code> and keep whichever half-interval brackets a sign change. Error bound <code>|E<sub>n</sub>| ≤ (b₀ − a₀) / 2<sup>n</sup></code>; guaranteed linear convergence (<code>p = 1, C = 1/2</code>).', src: 'Lecture Note Sec. 2.7–2.9' },
  { term: 'Regula-Falsi (Method of False Position)', topic: 'N2', def: 'Bracketing root-finder using the x-intercept of the secant chord joining <code>(a<sub>n</sub>, f(a<sub>n</sub>))</code> and <code>(b<sub>n</sub>, f(b<sub>n</sub>))</code>: <code>x<sub>n+1</sub> = [a<sub>n</sub> f(b<sub>n</sub>) − b<sub>n</sub> f(a<sub>n</sub>)] / [f(b<sub>n</sub>) − f(a<sub>n</sub>)]</code>, updating the bracket to preserve opposite signs.', src: 'Lecture Note Sec. 2.10 · CA1 Q9' },
  { term: 'Newton-Raphson Method (1D)', topic: 'N2', def: 'Open tangent-line root-finder derived from first-order Taylor expansion: <code>x<sub>n+1</sub> = x<sub>n</sub> − f(x<sub>n</sub>) / f\'(x<sub>n</sub>)</code>, <code>n = 0, 1, 2, …</code>. Achieves quadratic convergence (<code>p = 2</code>) near simple roots, but fails if <code>f\'(x<sub>n</sub>) = 0</code> and drops to linear at multiple roots.', src: 'Lecture Note Sec. 2.12 Eq. 2.8' },

  // N3: Nonlinear Systems
  { term: 'Jacobian Matrix J(X)', topic: 'N3', def: 'The <code>d × d</code> matrix of first-order partial derivatives of vector function <code>F(X) = [f₁(X), …, f<sub>d</sub>(X)]<sup>T</sup></code> whose <code>(i, j)</code> entry is <code>∂f<sub>i</sub> / ∂x<sub>j</sub></code> (Row <code>i</code> = function <code>f<sub>i</sub></code>, Column <code>j</code> = variable <code>x<sub>j</sub></code>).', src: 'Lecture Note Sec. 10.0 Eq. 10.3' },
  { term: 'Newton-Raphson Method for Nonlinear Systems', topic: 'N3', def: 'Multivariate root-finder for <code>F(X) = 0</code>: <code>X<sub>n+1</sub> = X<sub>n</sub> − J<sup>−1</sup>(X<sub>n</sub>) F(X<sub>n</sub>)</code>. Equivalently, avoid matrix inversion by solving linear system <code>J(X<sub>n</sub>) Y(X<sub>n</sub>) = F(X<sub>n</sub>)</code> and updating <code>X<sub>n+1</sub> = X<sub>n</sub> − Y(X<sub>n</sub>)</code> (requires <code>det(J(X<sub>n</sub>)) ≠ 0</code>).', src: 'Lecture Note Sec. 10.0 Eq. 10.2' },

  // N4: Iterative Linear Systems
  { term: 'Direct vs Iterative Linear Solvers', topic: 'N4', def: 'Direct methods find the exact solution (up to round-off) in a fixed finite number of operations; iterative methods start from an initial guess <code>X<sup>(0)</sup></code> and successively refine it until convergence — ideal for large sparse linear systems.', src: 'Lecture Note Sec. 3.3.1' },
  { term: 'Jacobi\'s Iterative Method', topic: 'N4', def: 'Component-wise linear solver: <code>x<sub>i</sub><sup>(k+1)</sup> = (1/a<sub>ii</sub>)[b<sub>i</sub> − ∑<sub>j=1, j≠i</sub><sup>n</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k)</sup>]</code> (<code>a<sub>ii</sub> ≠ 0</code>). Matrix form: <code>X<sup>(k+1)</sup> = −D<sup>−1</sup>(L + U)X<sup>(k)</sup> + D<sup>−1</sup>B</code>. Improved components are NOT used until the full cycle completes.', src: 'Lecture Note Sec. 3.3.2 Eq. 3.42 & 3.45' },
  { term: 'Gauss-Seidel\'s Iterative Method', topic: 'N4', def: 'Component-wise linear solver: <code>x<sub>i</sub><sup>(k+1)</sup> = (1/a<sub>ii</sub>)[b<sub>i</sub> − ∑<sub>j=1</sub><sup>i−1</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k+1)</sup> − ∑<sub>j=i+1</sub><sup>n</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k)</sup>]</code>. Matrix form: <code>X<sup>(k+1)</sup> = −(D + L)<sup>−1</sup> U X<sup>(k)</sup> + (D + L)<sup>−1</sup> B</code>. Uses improved values immediately; typically converges ~2× faster than Jacobi.', src: 'Lecture Note Sec. 3.3.2 Eq. 3.46 & 3.50' },
  { term: 'Stationary Iterative Convergence Theorem', topic: 'N4', def: 'A stationary iterative method <code>X<sup>(k+1)</sup> = Q X<sup>(k)</sup> + C</code> converges for any arbitrary initial guess <code>X<sup>(0)</sup></code> if and only if the spectral radius <code>ρ(Q) &lt; 1</code>. A sufficient condition is <code>‖Q‖ &lt; 1</code> for any consistent matrix norm.', src: 'Lecture Note Sec. 3.4 Theorem 1' },
  { term: 'Strict Diagonal Dominance', topic: 'N4', def: 'A matrix <code>A = (a<sub>ij</sub>)</code> is strictly diagonally dominant if <code>|a<sub>ii</sub>| &gt; ∑<sub>j=1, j≠i</sub><sup>n</sup> |a<sub>ij</sub>|</code> for every row <code>i = 1, …, n</code>. This is a sufficient condition guaranteeing convergence of both Jacobi and Gauss-Seidel for any <code>X<sup>(0)</sup></code>.', src: 'Lecture Note Sec. 3.4 Eq. 3.61' },

  // N5: Curve Fitting & Least Squares
  { term: 'Approximation Theory & Empirical Equation', topic: 'N5', def: 'Approximation theory either approximates a complicated function by a simpler one or fits the best function in a class to discrete data. An empirical equation <code>y = f(x)</code> connects measured experimental quantities <code>(x<sub>i</sub>, y<sub>i</sub>)</code>.', src: 'Lecture Note Sec. 4.1–4.2' },
  { term: 'Three Methods of Curve Fitting', topic: 'N5', def: '(1) The Graphical Method, (2) The Method of Group Averages, and (3) The Method of Least Squares (the only one yielding a unique set of constants).', src: 'Lecture Note Sec. 4.2 · CA1 2024 Q11' },
  { term: 'Method of Discrete Least Squares & Normal Equations', topic: 'N5', def: 'Determines polynomial coefficients <code>a₀, …, a<sub>n</sub></code> minimizing total squared residual <code>E = ∑<sub>i=1</sub><sup>m</sup> [y<sub>i</sub> − P<sub>n</sub>(x<sub>i</sub>)]²</code> by setting <code>∂E/∂a<sub>j</sub> = 0</code> (<code>j = 0, …, n</code>), yielding <code>n + 1</code> linear Normal Equations with a unique solution when <code>x<sub>i</sub></code> are distinct.', src: 'Lecture Note Sec. 4.3 Eq. 4.1' },
  { term: 'Linear Least Squares Closed-Form Formulas', topic: 'N5', def: 'For <code>P₁(x) = a₀ + a₁x</code>: <code>a₀ = [(∑x<sub>i</sub>²)(∑y<sub>i</sub>) − (∑x<sub>i</sub>y<sub>i</sub>)(∑x<sub>i</sub>)] / [m(∑x<sub>i</sub>²) − (∑x<sub>i</sub>)²]</code> and <code>a₁ = [m(∑x<sub>i</sub>y<sub>i</sub>) − (∑x<sub>i</sub>)(∑y<sub>i</sub>)] / [m(∑x<sub>i</sub>²) − (∑x<sub>i</sub>)²]</code>.', src: 'Lecture Note Sec. 4.3 · CA1 2024 Q1 & Q6' },
  { term: 'Exponential Curve Linearization (y = abˣ)', topic: 'N5', def: 'Taking <code>log<sub>10</sub></code> of both sides gives <code>log<sub>10</sub> y = log<sub>10</sub> a + x log<sub>10</sub> b</code>, i.e., <code>Y = A + Bx</code> (<code>Y = log<sub>10</sub> y, A = log<sub>10</sub> a, B = log<sub>10</sub> b</code>). Solve <code>nA + B∑x = ∑Y</code> and <code>A∑x + B∑x² = ∑xY</code>, then recover <code>a = 10<sup>A</sup>, b = 10<sup>B</sup></code>.', src: 'Lecture Note Sec. 4.4 · Exam Q1(a)' },
  { term: 'Power Curve Linearization (y = axᵇ)', topic: 'N5', def: 'Taking <code>log<sub>10</sub></code> of both sides gives <code>log<sub>10</sub> y = log<sub>10</sub> a + b log<sub>10</sub> x</code>, i.e., <code>Y = A + bX</code> (<code>X = log<sub>10</sub> x, Y = log<sub>10</sub> y, A = log<sub>10</sub> a</code>). Solve 2×2 normal equations for <code>A</code> and <code>b</code>, then recover <code>a = 10<sup>A</sup></code>.', src: 'Lecture Note Sec. 4.5' },

  // N6: Polynomial Interpolation
  { term: 'Interpolation & Weierstrass Approximation Theorem', topic: 'N6', def: 'Interpolation determines a function passing exactly through given data points. Weierstrass Theorem: for any continuous <code>f</code> on <code>[a, b]</code> and any <code>ε &gt; 0</code>, there exists a polynomial <code>P(x)</code> with <code>|f(x) − P(x)| &lt; ε</code> on all of <code>[a, b]</code>.', src: 'Lecture Note Sec. 4.6 & 4.6.1' },
  { term: 'Lagrange Basis Polynomial L_{n,k}(x) & Polynomial P_n(x)', topic: 'N6', def: '<code>L<sub>n,k</sub>(x) = ∏<sub>j=0, j≠k</sub><sup>n</sup> (x − x<sub>j</sub>) / (x<sub>k</sub> − x<sub>j</sub>)</code> satisfies <code>L<sub>n,k</sub>(x<sub>k</sub>) = 1</code>, <code>L<sub>n,k</sub>(x<sub>i</sub>) = 0</code> (<code>i ≠ k</code>), and <code>∑<sub>k=0</sub><sup>n</sup> L<sub>n,k</sub>(x) ≡ 1</code>. The unique degree-≤n interpolant is <code>P<sub>n</sub>(x) = ∑<sub>k=0</sub><sup>n</sup> f(x<sub>k</sub>) L<sub>n,k</sub>(x)</code>.', src: 'Lecture Note Sec. 4.6.2' },
  { term: 'Polynomial Interpolation Error Formula', topic: 'N6', def: '<code>f(x) − P<sub>n</sub>(x) = [f<sup>(n+1)</sup>(ξ(x)) / (n + 1)!] · (x − x₀)(x − x₁)…(x − x<sub>n</sub>)</code> for some <code>ξ(x)</code> in the smallest interval containing <code>x₀, …, x<sub>n</sub></code> and <code>x</code>.', src: 'Lecture Note Sec. 4.6.3' },
  { term: 'Divided Differences & Newton\'s Divided Difference Formula', topic: 'N6', def: '<code>f[x<sub>i</sub>] = f(x<sub>i</sub>)</code>; <code>f[x<sub>i</sub>, …, x<sub>i+k</sub>] = (f[x<sub>i+1</sub>, …, x<sub>i+k</sub>] − f[x<sub>i</sub>, …, x<sub>i+k−1</sub>]) / (x<sub>i+k</sub> − x<sub>i</sub>)</code>. Newton polynomial: <code>P<sub>n</sub>(x) = f[x₀] + ∑<sub>k=1</sub><sup>n</sup> f[x₀, …, x<sub>k</sub>] ∏<sub>j=0</sub><sup>k−1</sup> (x − x<sub>j</sub>)</code>.', src: 'Lecture Note Sec. 4.6.4 Eq. 4.3 · Exam Q1(b)' },
  { term: 'Newton Forward Difference Formula (Equal Spacing)', topic: 'N6', def: 'For constant spacing <code>h</code> and <code>x = x₀ + sh</code>: <code>P<sub>n</sub>(x₀ + sh) = f(x₀) + ∑<sub>k=1</sub><sup>n</sup> C(s, k) Δ<sup>k</sup>f(x₀)</code>, where <code>f[x₀, …, x<sub>k</sub>] = Δ<sup>k</sup>f(x₀) / (k! h<sup>k</sup>)</code>.', src: 'Lecture Note Sec. 4.6.4 Eq. 4.4–4.6' },

  // N7: Numerical Differentiation
  { term: 'Two-Point Forward / Backward Difference', topic: 'N7', def: 'First-order derivative approximation derived from <code>P₁(x)</code>: <code>f\'(x₀) = [f(x₀ + h) − f(x₀)] / h − (h/2) f\'\'(ξ)</code> (forward for <code>h &gt; 0</code>, backward for <code>h &lt; 0</code>; <code>O(h)</code> error).', src: 'Lecture Note Sec. 5.0' },
  { term: 'Three-Point Endpoint Formula', topic: 'N7', def: 'One-sided <code>O(h²)</code> derivative formula at a boundary: <code>f\'(x₀) = [−3f(x₀) + 4f(x₀ + h) − f(x₀ + 2h)] / (2h) + (h²/3) f\'\'\'(ξ)</code>. Replace <code>h</code> with <code>−h</code> at the right edge: <code>[3f(x₀) − 4f(x₀ − h) + f(x₀ − 2h)] / (2h)</code>.', src: 'Lecture Note Sec. 5.0 Eq. 5.1 & 5.7' },
  { term: 'Three-Point Midpoint Formula', topic: 'N7', def: 'Centered <code>O(h²)</code> derivative formula at an interior point: <code>f\'(x₀) = [f(x₀ + h) − f(x₀ − h)] / (2h) − (h²/6) f\'\'\'(ξ)</code>. Half the truncation error bound of the 3-point endpoint formula.', src: 'Lecture Note Sec. 5.0 Eq. 5.8' },

  // N8: Numerical Integration
  { term: 'Numerical Quadrature (Newton-Cotes)', topic: 'N8', def: 'Approximating a definite integral <code>∫<sub>a</sub><sup>b</sup> f(x) dx</code> by a weighted sum <code>∑<sub>i=0</sub><sup>n</sup> a<sub>i</sub> f(x<sub>i</sub>)</code> where weights <code>a<sub>i</sub> = ∫<sub>a</sub><sup>b</sup> L<sub>i</sub>(x) dx</code> come from integrating Lagrange polynomials over equally spaced nodes.', src: 'Lecture Note Sec. 6.0' },
  { term: 'Trapezoidal Rule (Basic & Composite)', topic: 'N8', def: 'Basic (<code>n = 1, h = b − a</code>): <code>(h/2)[f(a) + f(b)] − (h³/12) f\'\'(ξ)</code>. Composite (any <code>n ≥ 1, h = (b−a)/n</code>): <code>(h/2)[f(x₀) + 2∑<sub>i=1</sub><sup>n−1</sup> f(x<sub>i</sub>) + f(x<sub>n</sub>)]</code>, error <code>−[(b−a)/12] h² f\'\'(ξ)</code>. Exact for degree ≤ 1.', src: 'Lecture Note Sec. 6.0 Eq. 6.3' },
  { term: 'Simpson\'s 1/3 Rule (Basic & Composite)', topic: 'N8', def: 'Basic (<code>n = 2, h = (b−a)/2</code>): <code>(h/3)[f(x₀) + 4f(x₁) + f(x₂)] − (h⁵/90) f<sup>(4)</sup>(ξ)</code>. Composite (<strong>even</strong> <code>n ≥ 2</code>): <code>(h/3)[f(x₀) + 4∑<sub>odd</sub> f(x<sub>i</sub>) + 2∑<sub>even</sub> f(x<sub>i</sub>) + f(x<sub>n</sub>)]</code>, error <code>−[(b−a)/180] h⁴ f<sup>(4)</sup>(ξ)</code>. Exact for polynomials of degree ≤ 3.', src: 'Lecture Note Sec. 6.0 Eq. 6.4–6.7' },

  // N9: ODEs
  { term: 'Autonomous vs Non-Autonomous IVP', topic: 'N9', def: 'A non-autonomous IVP <code>y\' = f(x, y), y(a) = η</code> depends explicitly on <code>x</code>; an autonomous IVP <code>y\' = f(y)</code> does not. Any non-autonomous system can be made autonomous by adding <code>y\'<sub>m+1</sub> = 1, y<sub>m+1</sub>(x₀) = x₀</code>.', src: 'Lecture Note Sec. 7.0 Eq. 7.1, 7.8–7.9' },
  { term: 'Lipschitz Condition (Uniqueness of IVP Solution)', topic: 'N9', def: '<code>f(x, y)</code> satisfies a Lipschitz condition of order 1 w.r.t. <code>y</code> if there exists finite <code>L</code> with <code>‖f(x, y) − f(x, z)‖<sub>∞</sub> ≤ L ‖y − z‖<sub>∞</sub></code>. Together with continuity, this guarantees a unique IVP solution.', src: 'Lecture Note Sec. 7.0 Def. 1 Eq. 7.15' },
  { term: 'Consistency, Local Truncation Error & Order p', topic: 'N9', def: 'One-step method <code>y<sub>n+1</sub> = y<sub>n</sub> + h φ(x<sub>n</sub>, y<sub>n</sub>; h)</code> is consistent iff <code>φ(x, y; 0) = f(x, y)</code> (ensures order <code>p ≥ 1</code>). Local truncation error: <code>t<sub>n+1</sub> = y(x<sub>n+1</sub>) − y(x<sub>n</sub>) − h φ(x<sub>n</sub>, y(x<sub>n</sub>); h)</code>; order is the largest integer <code>p</code> with <code>t<sub>n+1</sub> = O(h<sup>p+1</sup>)</code>.', src: 'Lecture Note Sec. 7.0 Defs. 2–4 Eq. 7.17–7.21' },
  { term: 'Global Error, Convergence & Stability', topic: 'N9', def: 'Global error: <code>e<sub>n+1</sub> = y<sub>n+1</sub> − y(x<sub>n+1</sub>)</code>. Method is convergent iff <code>lim<sub>h→0, n→∞</sub> e<sub>n</sub> = 0</code>. Method is stable if <code>|e<sub>n</sub>| ≤ C|e₀|</code> for bounded <code>C</code> and small <code>h</code>.', src: 'Lecture Note Sec. 7.0 Defs. 5–7 Eq. 7.22–7.24' },
  { term: 'Absolute Stability & A-Stability', topic: 'N9', def: 'Applying a one-step method to test ODE <code>y\' = λy</code> yields <code>y<sub>n+1</sub> = μ(z) y<sub>n</sub></code> (<code>z = λh</code>). Absolutely stable at <code>z</code> iff <code>|μ(z)| &lt; 1</code>. <strong>A-stable</strong> iff the stability region contains the entire left half complex plane <code>Re(z) &lt; 0</code> (desirable for stiff IVPs).', src: 'Lecture Note Sec. 7.0 Def. 8 Eq. 7.25–7.27' },
  { term: 'Explicit Euler & Implicit Euler Methods', topic: 'N9', def: 'Explicit Euler: <code>y<sub>n+1</sub> = y<sub>n</sub> + h f(x<sub>n</sub>, y<sub>n</sub>)</code>, order 1, <code>μ(z) = 1 + z</code>, real stability interval <code>(−2, 0)</code>. Implicit Euler: <code>y<sub>n+1</sub> = y<sub>n</sub> + h f(x<sub>n+1</sub>, y<sub>n+1</sub>)</code>, <code>μ(z) = 1/(1 − z)</code>, interval <code>(−∞, 0)</code> (A-stable).', src: 'Lecture Note Sec. 7.0 Eq. 7.29–7.33' },
  { term: 's-Stage Runge-Kutta Method & Butcher Tableau', topic: 'N9', def: '<code>y<sub>n+1</sub> = y<sub>n</sub> + h ∑<sub>j=1</sub><sup>s</sup> b<sub>j</sub> Y<sub>j</sub></code> (<code>∑ b<sub>j</sub> = 1</code>), with <code>Y<sub>r</sub> = f(x<sub>n</sub> + c<sub>r</sub> h, y<sub>n</sub> + h ∑<sub>j=1</sub><sup>s</sup> a<sub>rj</sub> Y<sub>j</sub>)</code> and <code>c<sub>r</sub> = ∑ a<sub>rj</sub></code>. Encoded in Butcher Tableau <code>[c | A / | b<sup>T</sup>]</code>: Explicit if <code>a<sub>rj</sub> = 0</code> for <code>j ≥ r</code>, Semi-implicit if <code>j &gt; r</code>, Implicit if some <code>a<sub>rj</sub> ≠ 0</code> for <code>j &gt; r</code>.', src: 'Lecture Note Sec. 7.0' }
]);

/* 70-sen317-90-past.js */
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

/* 70-sen317-95-guide.js */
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
