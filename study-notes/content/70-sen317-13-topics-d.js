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
