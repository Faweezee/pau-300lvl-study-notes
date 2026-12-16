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
