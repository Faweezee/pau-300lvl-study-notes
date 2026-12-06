addTopics('sen317', [
  {
    id: 'N7',
    short: 'Diff & Integration',
    title: 'Numerical Differentiation (3-Point) & Integration (Trapezoidal, Simpson\'s)',
    meta: 'Lecture Note Sec. 5.0 & 6.0 · pq EXAM Q2 · pq exam (2) Q1(d) & Q3(b)',
    difficulty: 2, exam: 'Core 2026/2027 exam topic',
    sections: [
      {
        kind: 'idea',
        html: `When you only have tabulated values of <code>f(x)</code> (or an integral with no elementary antiderivative), <strong>3-point formulas</strong> estimate <code>f'(x₀)</code> with <code>O(h²)</code> accuracy, while the <strong>Trapezoidal rule</strong> (straight lines) and <strong>Simpson's 1/3 rule</strong> (parabolas) approximate <code>∫<sub>a</sub><sup>b</sup> f(x) dx</code>.`
      },
      {
        h: 'Why it exists',
        html: `<p>Sensors log discrete data points every <code>h</code> seconds, and many integrals like <code>∫ e<sup>−x²</sup> dx</code> cannot be integrated in closed form. Replacing the unknown function with a local interpolating polynomial lets us differentiate or integrate it using only arithmetic on the table entries.</p>
<p><strong>Analogy:</strong> Measuring a car's instantaneous speed from GPS pings every 5 seconds. The <strong>midpoint formula</strong> looks at both the ping before and the ping after (balanced, twice as accurate); the <strong>endpoint formula</strong> can only look forward (or backward) at the start or end of the trip.</p>`
      },
      {
        h: 'Differentiation & Integration formulas',
        html: `<p><strong>1. Three-Point Numerical Differentiation (step size <code>h</code>):</strong></p>
<div class="formula"><strong>3-Point Midpoint:</strong> &nbsp; f'(x₀) ≈ [ f(x₀ + h) − f(x₀ − h) ] / (2h) &nbsp;&nbsp; (Error: −(h²/6) f'''(ξ))<br><strong>3-Point Endpoint:</strong> &nbsp; f'(x₀) ≈ [ −3f(x₀) + 4f(x₀ + h) − f(x₀ + 2h) ] / (2h) &nbsp;&nbsp; (Error: +(h²/3) f'''(ξ))</div>
<p><em>Note:</em> To use the 3-point endpoint formula at the <strong>right</strong> edge of a table, simply replace <code>h</code> by <code>−h</code>! Notice the midpoint error constant is <code>h²/6</code> — <strong>half as large</strong> as the endpoint's <code>h²/3</code>, so midpoint is always more accurate when interior points are available.</p>
<p><strong>2. Numerical Integration on <code>[a, b]</code>:</strong></p>
<table>
  <thead><tr><th>Rule</th><th>Basic (Single) Formula</th><th>Composite Formula (<code>n</code> subintervals, <code>h = (b−a)/n</code>)</th><th>Requirement</th></tr></thead>
  <tbody>
    <tr><td><strong>Trapezoidal</strong></td><td><code>(h/2)[f(a) + f(b)]</code> where <code>h = b − a</code></td><td><code>(h/2)[f(x₀) + 2∑<sub>i=1</sub><sup>n−1</sup> f(x<sub>i</sub>) + f(x<sub>n</sub>)]</code></td><td>Any integer <code>n ≥ 1</code></td></tr>
    <tr><td><strong>Simpson's 1/3</strong></td><td><code>(h/3)[f(a) + 4f((a+b)/2) + f(b)]</code> where <code>h = (b−a)/2</code></td><td><code>(h/3)[f(x₀) + 4∑<sub>odd</sub> f(x<sub>i</sub>) + 2∑<sub>even</sub> f(x<sub>i</sub>) + f(x<sub>n</sub>)]</code></td><td><strong><code>n</code> MUST be even</strong></td></tr>
  </tbody>
</table>`
      },
      {
        h: 'Worked examples (Python-verified)',
        html: `<div class="ex"><span class="tag x">Worked Example 1 — 3-Point Midpoint vs Endpoint (pq EXAM Q2a–b &amp; pq exam (2) Q1d)</span>
<p><strong>Table for <code>f(x) = sin x</code> (<code>h = 0.050</code>):</strong> <code>f(0.850) = 0.75128</code>, <code>f(0.900) = 0.78333</code>, <code>f(0.950) = 0.81342</code>, <code>f(1.000) = 0.84147</code>. Exact <code>f'(0.900) = cos(0.900) = 0.62161</code>.</p>
<ol>
  <li><strong>Midpoint formula:</strong> <code>f'(0.900) ≈ (0.81342 − 0.75128) / (2 × 0.050) = 0.06214 / 0.100 = <strong>0.62140</strong></code>.<br>Absolute error: <code>|0.62161 − 0.62140| = <strong>0.00021000</strong></code> (using exact <code>cos(0.9)</code>: <code>0.00020997</code>).</li>
  <li><strong>Forward Endpoint formula:</strong> <code>f'(0.900) ≈ (−3(0.78333) + 4(0.81342) − 0.84147) / 0.100 = 0.06222 / 0.100 = <strong>0.62220</strong></code>.<br>Absolute error: <code>|0.62161 − 0.62220| = <strong>0.00059003</strong></code>.</li>
  <li><strong>Conclusion:</strong> The <strong>midpoint formula</strong> gives the better approximation (smaller error, matching theory <code>h²/6</code> vs <code>h²/3</code>).</li>
</ol></div>
<div class="ex"><span class="tag x">Worked Example 2 — Trapezoidal &amp; Simpson's 1/3 on ∫₀² eˣ dx (pq EXAM Q2c / pq exam (2) Q3b)</span>
<p>Exact value: <code>e² − e⁰ = 7.389056 − 1 = <strong>6.3891</strong></code>.</p>
<ol>
  <li><strong>Basic Trapezoidal (<code>n = 1, h = 2</code>):</strong> <code>I<sub>T</sub> = (2/2)[e⁰ + e²] = 1 + 7.389056 = <strong>8.3891</strong></code>. Relative error: <code>|6.3891 − 8.3891| / 6.3891 = <strong>0.31304</strong></code> (31.3%).</li>
  <li><strong>Basic Simpson's 1/3 (<code>n = 2, h = 1</code>):</strong> <code>I<sub>S</sub> = (1/3)[e⁰ + 4e¹ + e²] = (1/3)[1 + 4(2.71828) + 7.38906] = 19.26218 / 3 = <strong>6.4207</strong></code>. Absolute error: <code>|6.3891 − 6.4207| = <strong>0.031672</strong></code> (dramatically tighter!).</li>
</ol></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Dividing by <code>h</code> instead of <code>2h</code>:</strong> Both 3-point differentiation formulas divide by <strong><code>2h</code></strong>!</li>
  <li><strong>Using the wrong <code>h</code> in basic Simpson's rule:</strong> On <code>[a, b]</code>, basic Simpson's uses <code>h = (b − a) / 2</code> (two subintervals), NOT <code>b − a</code>.</li>
  <li><strong>Applying Simpson's 1/3 to odd <code>n</code>:</strong> Composite Simpson's 1/3 requires an <strong>even</strong> number of subintervals (odd number of points).</li>
  <li><strong>Forgetting weights <code>4, 2, 4, …</code>:</strong> In composite Simpson's 1/3, interior odd indices get weight <code>4</code> and interior even indices get weight <code>2</code>; endpoints always get weight <code>1</code>.</li>
</ul>`
      },
      {
        h: 'In the exam',
        kind: 'exam',
        html: `<p><strong>Exam Q5(a)</strong> asks for both the 3-point midpoint and 3-point endpoint approximations to <code>f'(x₀)</code> plus absolute errors and a comparison of which is better. <strong>Exam Q5(b)</strong> asks for Trapezoidal and/or Simpson's 1/3 integration plus relative error. Always write the exact formula first!</p>`
      }
    ],
    qa: [
      {
        type: 'Definition',
        q: 'Write both the 3-point midpoint and 3-point forward endpoint formulas for f\'(x₀).',
        a: 'Midpoint: <code>f\'(x₀) ≈ [f(x₀ + h) − f(x₀ − h)] / (2h)</code>.<br>Forward endpoint: <code>f\'(x₀) ≈ [−3f(x₀) + 4f(x₀ + h) − f(x₀ + 2h)] / (2h)</code>.'
      },
      {
        type: 'Understanding',
        q: 'Why does the 3-point midpoint formula generally beat the 3-point endpoint formula at the same step size h?',
        a: 'The midpoint error term is <code>−(h²/6)f\'\'\'(ξ)</code> whereas the endpoint error term is <code>+(h²/3)f\'\'\'(ξ)</code> — the midpoint error bound is <strong>half</strong> as large, and it only requires two function evaluations instead of three.'
      },
      {
        type: 'Application',
        q: 'Approximate ∫₀¹ 1/(1 + x) dx using Composite Trapezoidal and Composite Simpson\'s 1/3 with n = 4 (h = 0.25) to 5 s.f.',
        a: 'Nodes <code>x = 0, 0.25, 0.5, 0.75, 1</code> give <code>f = 1, 0.8, 0.66667, 0.57143, 0.5</code>.<br><strong>Trapezoidal:</strong> <code>(0.25/2)[1 + 2(0.8 + 0.66667 + 0.57143) + 0.5] = <strong>0.69702</strong></code>.<br><strong>Simpson\'s 1/3:</strong> <code>(0.25/3)[1 + 4(0.8 + 0.57143) + 2(0.66667) + 0.5] = <strong>0.69325</strong></code> (exact <code>ln 2 = 0.69315</code>).'
      },
      {
        type: 'Application',
        q: 'Compute ∫₀² x² dx by the basic Trapezoidal rule (n = 1) and find its relative error.',
        a: '<code>h = 2</code>: <code>I<sub>T</sub> = (2/2)[0² + 2²] = <strong>4.0000</strong></code>. Exact value is <code>8/3 = 2.6667</code>. Relative error: <code>|2.6667 − 4| / 2.6667 = <strong>0.50000</strong></code> (50%).'
      },
      {
        type: 'Understanding',
        q: 'What is the highest polynomial degree that Simpson\'s 1/3 rule integrates EXACTLY?',
        a: '<strong>Degree 3 (cubics)!</strong> Even though Simpson\'s 1/3 is derived from a degree-2 parabola, its error term involves <code>f<sup>(4)</sup>(ξ)</code>, which is zero for any cubic polynomial.'
      },
      {
        type: 'Exam style',
        q: 'How do you apply the 3-point endpoint formula at the LAST point of a table (x = xₙ)?',
        a: 'Replace <code>h</code> by <code>−h</code> to get the backward 3-point endpoint formula: <code>f\'(x<sub>n</sub>) ≈ [3f(x<sub>n</sub>) − 4f(x<sub>n</sub> − h) + f(x<sub>n</sub> − 2h)] / (2h)</code>.'
      }
    ]
  },
  {
    id: 'N8',
    short: 'ODEs: Euler & RK',
    title: 'IVPs in ODEs (Euler, Explicit Runge-Kutta & Butcher Tableaux)',
    meta: 'Lecture Note Sec. 7.0 · Tutorial Q6 · pq EXAM Q4 · pq exam (2) Q2 & Q4',
    difficulty: 3, exam: 'Core 2026/2027 exam topic',
    sections: [
      {
        kind: 'idea',
        html: `To solve an Initial Value Problem <code>y' = f(t, y), y(t₀) = y₀</code> numerically, <strong>Euler's method</strong> marches forward using one slope at the start of each step, while <strong>Runge-Kutta (RK) methods</strong> sample multiple intermediate slopes and combine them using the weights in a <strong>Butcher Tableau</strong> for much higher accuracy.`
      },
      {
        h: 'Why it exists',
        html: `<p>Most differential equations describing population growth, circuits, or orbital motion cannot be integrated analytically. Stepping from <code>t<sub>n</sub></code> to <code>t<sub>n+1</sub> = t<sub>n</sub> + h</code> lets a computer trace the solution curve point by point.</p>
<p><strong>Analogy:</strong> Driving along a winding road in fog. <strong>Euler's method</strong> checks the steering direction at the start of each 100 m stretch and drives straight — drifting off the bend. <strong>Runge-Kutta (Heun / RK4)</strong> sends a scout ahead to check the road direction partway and at the end of the stretch, then averages those directions before moving.</p>`
      },
      {
        h: 'Euler, Butcher Tableaux & 2nd-Order Reduction',
        html: `<div class="def"><span class="tag d">Euler's Method — Lecture Note Sec. 7.1</span>Given <code>y' = f(t, y), y(t₀) = y₀</code> with step size <code>h</code>:
<div class="formula">y<sub>n+1</sub> = y<sub>n</sub> + h · f(t<sub>n</sub>, y<sub>n</sub>), &nbsp;&nbsp; t<sub>n+1</sub> = t<sub>n</sub> + h</div></div>
<div class="def"><span class="tag d">Explicit Runge-Kutta &amp; Butcher Tableau — Lecture Note Sec. 7.2 &amp; Tutorial Q6</span>An <code>s</code>-stage explicit RK method is encoded in a Butcher Tableau with nodes <code>c<sub>i</sub></code> (left), strictly lower-triangular coupling coefficients <code>a<sub>ij</sub></code> (middle), and weights <code>b<sub>i</sub></code> (bottom):
<div class="formula">k<sub>i</sub> = f( t<sub>n</sub> + c<sub>i</sub>h, &nbsp; y<sub>n</sub> + h ∑<sub>j=1</sub><sup>i−1</sup> a<sub>ij</sub> k<sub>j</sub> )<br>y<sub>n+1</sub> = y<sub>n</sub> + h ∑<sub>i=1</sub><sup>s</sup> b<sub>i</sub> k<sub>i</sub></div></div>
<p><strong>Classic 2-stage Heun Tableau (Tutorial Q6 &amp; pq EXAM Q4b):</strong> <code>c = [0, 1]</code>, <code>a₂₁ = 1</code>, <code>b = [1/2, 1/2]</code> (often written compactly omitting the first zero row: <code>1 | 1</code> over <code>| 1/2  1/2</code>):</p>
<div class="formula">k₁ = f(t<sub>n</sub>, y<sub>n</sub>), &nbsp; k₂ = f(t<sub>n</sub> + h, y<sub>n</sub> + h k₁), &nbsp; y<sub>n+1</sub> = y<sub>n</sub> + (h/2)(k₁ + k₂)</div>
<p><strong>Classic 4-stage RK4:</strong> <code>k₁ = f(t<sub>n</sub>, y<sub>n</sub>)</code>, <code>k₂ = f(t<sub>n</sub>+h/2, y<sub>n</sub>+(h/2)k₁)</code>, <code>k₃ = f(t<sub>n</sub>+h/2, y<sub>n</sub>+(h/2)k₂)</code>, <code>k₄ = f(t<sub>n</sub>+h, y<sub>n</sub>+hk₃)</code>, and <code>y<sub>n+1</sub> = y<sub>n</sub> + (h/6)(k₁ + 2k₂ + 2k₃ + k₄)</code>.</p>
<p><strong>Reducing a 2nd-Order ODE to a 1st-Order System (pq EXAM Q4a &amp; pq CA2 Q13):</strong> Given <code>y'' + p(t)y' + q(t)y = g(t)</code>, set <code>u₁ = y</code> and <code>u₂ = y'</code>. Then:</p>
<div class="formula">u₁' = u₂<br>u₂' = g(t) − p(t)u₂ − q(t)u₁</div>`
      },
      {
        h: 'Worked examples (Python-verified)',
        html: `<div class="ex"><span class="tag x">Worked Example 1 — Euler vs Heun (Tutorial Q6) vs RK4 on y' = y − t² + 1, y(0) = 0.5, h = 0.2</span>
<p>Exact solution: <code>y(t) = (t + 1)² − 0.5 e<sup>t</sup></code>.</p>
<p><strong>Heun (2-stage Butcher Tableau <code>1|1 ; |1/2 1/2</code>):</strong></p>
<ul>
  <li><strong>Step 1 (<code>t₀ = 0, y₀ = 0.5</code>):</strong> <code>k₁ = 0.5 − 0 + 1 = 1.5000</code>; <code>k₂ = f(0.2, 0.5 + 0.2(1.5)) = f(0.2, 0.8) = 0.8 − 0.04 + 1 = 1.7600</code>.<br><code>y₁ = 0.5 + (0.2/2)(1.5 + 1.76) = <strong>0.82600</strong></code> (Exact = <code>0.82930</code>, Error = <code>0.0032986</code>).</li>
  <li><strong>Step 2 (<code>t₁ = 0.2, y₁ = 0.82600</code>):</strong> <code>k₁ = 0.826 − 0.04 + 1 = 1.7860</code>; <code>k₂ = f(0.4, 0.826 + 0.2(1.786)) = f(0.4, 1.1832) = 1.1832 − 0.16 + 1 = 2.0232</code>.<br><code>y₂ = 0.826 + 0.1(1.786 + 2.0232) = <strong>1.2069</strong></code> (Exact = <code>1.2141</code>, Error = <code>0.0071677</code>).</li>
</ul>
<table>
  <thead><tr><th>t</th><th>Euler (h=0.2)</th><th>Heun RK2</th><th>RK4</th><th>Exact</th></tr></thead>
  <tbody>
    <tr><td>0.2</td><td>0.80000</td><td>0.82600</td><td>0.82929</td><td>0.82930</td></tr>
    <tr><td>0.4</td><td>1.1520</td><td>1.2069</td><td>1.2141</td><td>1.2141</td></tr>
  </tbody>
</table></div>
<div class="warn"><span class="tag w">Slide issue — pq EXAM Q4(b) Missing Step Size h</span>On the Feb 2026 past exam (<code>pq EXAM.pdf</code> Q4b: <code>y' = y + x, y(0) = −1, 0 ≤ x ≤ 1</code> using the Heun Butcher tableau), the step size <code>h</code> was omitted from the printed question! Note that the exact solution is linear (<code>y(x) = −x − 1</code>), so for any step size (e.g. <code>h = 0.1</code>), both <code>k₁ = −1</code> and <code>k₂ = −1</code> at every step, giving the exact values <code>y₁ = −1.1000, y₂ = −1.2000, …</code>. In the exam, state your chosen <code>h</code> clearly if one is missing.</div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Forgetting whether <code>h</code> is inside <code>k<sub>i</sub></code> or outside:</strong> In Prof. Muka's Butcher convention, <code>k<sub>i</sub> = f(t<sub>n</sub> + c<sub>i</sub>h, y<sub>n</sub> + h ∑ a<sub>ij</sub>k<sub>j</sub>)</code> (so <code>h</code> multiplies the sum in <code>y<sub>n+1</sub> = y<sub>n</sub> + h ∑ b<sub>i</sub>k<sub>i</sub></code>). Don't multiply by <code>h</code> twice!</li>
  <li><strong>Missing the implicit first row of a compact Butcher Tableau:</strong> In explicit RK, <code>c₁ = 0</code> and row 1 of <code>A</code> is all zeros, so <code>k₁ = f(t<sub>n</sub>, y<sub>n</sub>)</code> always.</li>
  <li><strong>Note on untaught ODE topics:</strong> Linear Multistep Methods (Adams-Bashforth/Moulton, BDF) and PDE classification in the Lecture Note were <strong>NOT taught</strong> in 2026/2027.</li>
</ul>`
      },
      {
        h: 'In the exam',
        kind: 'exam',
        html: `<p><strong>Exam Q2</strong> tests: <strong>(a)</strong> Euler's method + absolute error against a given exact value, and <strong>(b)</strong> solving the same ODE using a Runge-Kutta method (often specified via a Butcher Tableau). Also be ready to reduce a 2nd-order ODE to a 1st-order system and recast a Butcher Tableau into explicit <code>k₁, k₂, …</code> equations.</p>`
      }
    ],
    qa: [
      {
        type: 'Definition',
        q: 'Write Euler\'s iterative formula for the IVP y\' = f(t, y), y(t₀) = y₀ with step size h.',
        a: '<code>y<sub>n+1</sub> = y<sub>n</sub> + h · f(t<sub>n</sub>, y<sub>n</sub>)</code> with <code>t<sub>n+1</sub> = t<sub>n</sub> + h</code>.'
      },
      {
        type: 'Application',
        q: 'Recast the Butcher Tableau c = [0, 1/3, 2/3], a₂₁ = 1/3, a₃₁ = 0, a₃₂ = 2/3, b = [1/4, 0, 3/4] into explicit RK formulas (pq exam (2) Q4a).',
        a: '<code>k₁ = f(t<sub>n</sub>, y<sub>n</sub>)</code>;<br><code>k₂ = f(t<sub>n</sub> + (1/3)h, y<sub>n</sub> + (1/3)h k₁)</code>;<br><code>k₃ = f(t<sub>n</sub> + (2/3)h, y<sub>n</sub> + (2/3)h k₂)</code>;<br><code>y<sub>n+1</sub> = y<sub>n</sub> + h( (1/4)k₁ + (3/4)k₃ )</code>.'
      },
      {
        type: 'Application',
        q: 'Reduce the second-order IVP y\'\' − 2y\' + y = t·eᵗ − t, y(0) = 0, y\'(0) = 0 to a system of first-order ODEs (pq EXAM Q4a).',
        a: 'Let <code>u₁ = y</code> and <code>u₂ = y\'</code>. Then:<br><code>u₁\' = u₂</code>, &nbsp; <code>u₁(0) = 0</code>;<br><code>u₂\' = 2u₂ − u₁ + t·e<sup>t</sup> − t</code>, &nbsp; <code>u₂(0) = 0</code>.'
      },
      {
        type: 'Application',
        q: 'Compute y₁ and y₂ for y\' = y − t² + 1, y(0) = 0.5, h = 0.2 using Euler\'s method, and find the absolute error at t = 0.2 (exact y(0.2) = 0.82930).',
        a: '<code>y₁ = 0.5 + 0.2(0.5 − 0 + 1) = <strong>0.80000</strong></code>.<br><code>y₂ = 0.8 + 0.2(0.8 − 0.04 + 1) = <strong>1.1520</strong></code>.<br>Absolute error at <code>t = 0.2</code>: <code>|0.82930 − 0.80000| = <strong>0.029300</strong></code>.'
      },
      {
        type: 'Understanding',
        q: 'How can you tell from a Butcher Tableau whether a Runge-Kutta method is explicit or implicit?',
        a: 'In an <strong>explicit</strong> RK method, the coefficient matrix <code>A</code> is <em>strictly lower triangular</em> (all entries on and above the main diagonal are zero), so each <code>k<sub>i</sub></code> depends only on previously computed <code>k<sub>1</sub>, …, k<sub>i−1</sub></code>. If any entry on or above the diagonal is non-zero, it is implicit.'
      },
      {
        type: 'Exam style',
        q: 'What sanity check should the row sums of A and the sum of weights b satisfy in a consistent Butcher Tableau?',
        a: 'Each row sum of <code>A</code> equals its node: <code>∑<sub>j</sub> a<sub>ij</sub> = c<sub>i</sub></code>, and the bottom weights sum to 1: <code>∑<sub>i</sub> b<sub>i</sub> = 1</code>.'
      }
    ]
  }
]);
