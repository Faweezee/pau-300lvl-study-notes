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
      html: `When you only have a discrete table of <code>(x<sub>i</sub>, f(x<sub>i</sub>))</code> values (or a complicated formula), you estimate <code>f'(x₀)</code> by differentiating an interpolating polynomial through nearby points: the <strong>3-Point Midpoint Formula</strong> <code>[f(x₀+h) − f(x₀−h)] / (2h)</code> has error <code>−(h²/6)f'''(ξ)</code>, making it <strong>twice as accurate</strong> as the <strong>3-Point Endpoint Formula</strong> <code>[−3f(x₀) + 4f(x₀+h) − f(x₀+2h)] / (2h)</code> whose error is <code>+(h²/3)f'''(ξ)</code>!`
    },
    {
      h: 'Why it exists',
      html: `<p>Calculus defines the derivative as the limit <code>f'(x₀) = lim<sub>h→0</sub> [f(x₀ + h) − f(x₀)] / h</code>. In real engineering and computing, however, you frequently do NOT have a closed-form formula for <code>f(x)</code> — you only have sensor readings sampled at discrete steps <code>x₀, x₀ + h, x₀ + 2h, …</code> (for instance, GPS position every 0.05 s from which you need instantaneous velocity, or tabulated temperature readings from which you need heat flux). Even when <code>f(x)</code> is known symbolically, evaluating finite-difference formulas lets computer programs compute derivatives automatically.</p>
<p>In PAU-SEN 317, <strong>Numerical Differentiation is Exam Q5(a)</strong> (and was tested in Feb 2026 Q2a–b, Feb 2025 Q1d, and CA 2 Q8–Q9). Prof. Muka consistently tests BOTH 3-point formulas on a 5-point table, asks for the absolute error <code>E<sub>a</sub></code> (or relative error <code>E<sub>r</sub></code>) against the exact derivative, and asks you to <strong>state and justify which formula gives the better approximation</strong>!</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Suppose you want to estimate a car's exact speedometer reading at 12:00:00 from distance markers logged every second:</p>
<ul>
  <li><strong>2-Point Forward Difference:</strong> Only look at 12:00:00 and 12:00:01. If the car is accelerating, the average speed over the <em>next</em> second is skewed slightly high (<code>O(h)</code> error).</li>
  <li><strong>3-Point Midpoint Formula:</strong> Look symmetrically 1 second <em>before</em> (11:59:59) and 1 second <em>after</em> (12:00:01) and divide by 2 seconds! Because the car was slightly slower before noon and slightly faster after noon, the linear acceleration bias cancels out symmetrically — giving a sharp <code>O(h²)</code> estimate!</li>
  <li><strong>3-Point Endpoint Formula:</strong> What if the car just started at 12:00:00 so you have NO data before noon? Then you must look purely forward at 12:00:00, 12:00:01, and 12:00:02, fitting a curved parabola through those three points to extrapolate the curvature back to the edge. It also achieves <code>O(h²)</code>, but because it leans entirely to one side, its error constant is <strong>twice as large</strong> (<code>h²/3</code> vs <code>h²/6</code>)!</li>
</ul>`
    },
    {
      kind: 'def',
      h: 'Exact differentiation formulas & truncation errors (Lecture Note Sec. 5.0 Eq. 5.1 – 5.8)',
      html: `<div class="callout"><strong>1. Two-Point Forward / Backward Difference (Order <code>O(h)</code>):</strong><br>
<code>f'(x₀) = [ f(x₀ + h) − f(x₀) ] / h − (h / 2) f''(ξ)</code><br>
(Forward difference when <code>h &gt; 0</code>; backward difference when <code>h &lt; 0</code>.)<br><br>
<strong>2. Three-Point Endpoint Formula (Eq. 5.1 &amp; 5.7 — Order <code>O(h²)</code> — EXAM Q5a!):</strong><br>
<em>Forward (left edge, <code>h &gt; 0</code>):</em> &nbsp; <code>f'(x₀) = [ −3f(x₀) + 4f(x₀ + h) − f(x₀ + 2h) ] / (2h) + (h² / 3) f'''(ξ)</code><br>
<em>Backward (right edge, replace <code>h</code> with <code>−h</code>):</em> &nbsp; <code>f'(x₀) = [ 3f(x₀) − 4f(x₀ − h) + f(x₀ − 2h) ] / (2h) + (h² / 3) f'''(ξ)</code><br><br>
<strong>3. Three-Point Midpoint Formula (Eq. 5.8 — Order <code>O(h²)</code> — EXAM Q5a!):</strong><br>
<code>f'(x₀) = [ f(x₀ + h) − f(x₀ − h) ] / (2h) − (h² / 6) f'''(ξ)</code></div>
<p><strong>Key structural insight:</strong> Notice that the Three-Point Midpoint formula is derived from the 3-node Lagrange polynomial at <code>(x₀ − h, x₀, x₀ + h)</code>, yet the center point <code>f(x₀)</code> has weight <code>0</code> and drops out completely! Because <code>|−h²/6| = (1/2) · |h²/3|</code>, the <strong>midpoint formula requires fewer function evaluations AND has half the truncation error bound</strong> of the endpoint formula whenever interior neighbors on both sides are available.</p>`
    },
    {
      h: 'How it works: derivation from Lagrange polynomials, choosing the right formula & step-size trade-off',
      html: `<h4>1. Where the formulas come from (Sec. 5.0 Derivation)</h4>
<p>Given <code>n + 1</code> nodes <code>x₀, …, x<sub>n</sub></code>, write the Lagrange interpolating polynomial plus its error term:</p>
<p><code>f(x) = ∑<sub>j=0</sub><sup>n</sup> f(x<sub>j</sub>) L<sub>j</sub>(x) + [ (x − x₀)…(x − x<sub>n</sub>) / (n + 1)! ] f<sup>(n+1)</sup>(ξ(x))</code>.</p>
<p>When you differentiate both sides with respect to <code>x</code>, the product rule creates a nasty term containing the unknown derivative <code>D<sub>x</sub>[f<sup>(n+1)</sup>(ξ(x))]</code> multiplied by <code>(x − x₀)…(x − x<sub>n</sub>)</code>. <strong>Why do we evaluate strictly at one of the nodes <code>x = x<sub>k</sub></code>?</strong> Because at <code>x = x<sub>k</sub></code>, the factor <code>(x<sub>k</sub> − x<sub>k</sub>) = 0</code> kills that uncomputable derivative term completely! Evaluating <code>P'₂(x)</code> at <code>x₀</code> for nodes <code>(x₀, x₀ + h, x₀ + 2h)</code> directly produces weights <code>(−3, +4, −1) / (2h)</code> and remainder <code>+(h²/3) f'''(ξ)</code>; evaluating at the center node <code>x₀</code> for nodes <code>(x₀ − h, x₀, x₀ + h)</code> produces weights <code>(−1, 0, +1) / (2h)</code> and remainder <code>−(h²/6) f'''(ξ)</code>.</p>

<h4>2. Which formula to pick at every point in a table</h4>
<div class="diagram">Table nodes:   x₀        x₁        x₂        x₃        x₄
               ▲         ▲         ▲         ▲         ▲
               │         └─────────┴─────────┘         │
     Left edge ONLY:        Interior points:       Right edge ONLY:
     Forward 3-pt      Midpoint 3-pt is BEST!      Backward 3-pt
     (-3,+4,-1)/(2h)   (use x_i+h and x_i-h)       (+3,-4,+1)/(2h)
                       (Endpoint also works if     (same formula with -h)
                        2 steps exist on 1 side)</div>

<h4>3. Why can you NOT just make <code>h</code> arbitrarily tiny (e.g., <code>h = 10<sup>−12</sup></code>)?</h4>
<p>Truncation error shrinks like <code>O(h²)</code> as <code>h → 0</code>, <strong>but</strong> round-off error in <code>f(x₀ + h) − f(x₀ − h)</code> gets divided by <code>2h</code>, so round-off error grows like <code>ε / h</code>! As <code>h</code> becomes too small, catastrophic cancellation between nearly equal function values destroys accuracy — making numerical differentiation an inherently <em>unstable</em> (ill-conditioned) operation compared to integration.</p>
<div class="warn"><span class="tag w">Four Lecture Note Typos in Sec. 5.0!</span>
<ul>
  <li><strong>Eq. 5.7 (Endpoint error term):</strong> Prints <code>+ (h/3) f'''(ξ)</code> (missing the square!), whereas Eq. 5.1 right above it has the true <code>+ (h²/3) f'''(ξ)</code>.</li>
  <li><strong><code>ln x</code> Example (Table 1):</strong> Prints "the exact value of <code>f'(1.8)</code> is <code>1/1.8 = 0.5</code>" — should be <code>1/1.8 = 0.55556</code>!</li>
  <li><strong><code>x e<sup>x</sup></code> Example (at <code>x = 2.0</code>):</strong> Table misprints <code>f(2.2) = 19.885030</code> instead of the true <code>2.2 e<sup>2.2</sup> = 19.855030</code> (+0.03 typo!), even though the worked calculations <code>22.032310</code> and <code>22.414163</code> below it actually used the TRUE <code>19.855030</code>!</li>
  <li><strong>Exercises 1 &amp; 3:</strong> Exercise 1 misprints the last <code>x</code> value as <code>10</code> instead of <code>1.0</code>, and Exercise 3 (for <code>cos x</code>) mislabels the second column header as <code>sin x</code> instead of <code>cos x</code>!</li>
</ul></div>`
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
  <li><strong>Dividing by <code>h</code> instead of <code>2h</code>!</strong> BOTH the 3-point midpoint and 3-point endpoint formulas have <strong><code>2h</code></strong> in the denominator! Dividing by <code>h</code> doubles your answer (a classic distractor in CA2 Q8 &amp; Q9: <code>1.2428 = 2 × 0.6214</code>!).</li>
  <li><strong>Sign errors in the endpoint weights <code>(−3, +4, −1)</code> vs <code>(+3, −4, +1)</code>.</strong> Sanity check: the sum of weights MUST equal <strong>zero</strong> (<code>−3 + 4 − 1 = 0</code>), because the derivative of a constant function is zero! And when moving backward (<code>h &lt; 0</code>), dividing by <code>2(−h) = −2h</code> flips all three signs to <code>(+3, −4, +1) / (2|h|)</code>.</li>
  <li><strong>Reading the wrong <code>h</code> from the table.</strong> Check consecutive <code>x</code> spacing! In the <code>sin x</code> table, spacing is <code>0.050</code>, so <code>2h = 0.100</code> (not <code>0.050</code>!).</li>
  <li><strong>Forgetting to include the minus sign on decreasing functions</strong> like <code>cos x</code> on <code>[0.8, 1.0]</code> (where <code>f'(x) = −sin x &lt; 0</code>).</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>Every formula in Topic N7 is derived directly by differentiating a <strong>Lagrange interpolating polynomial (Topic N6)</strong>. Evaluating <code>E<sub>a</sub></code> and <code>E<sub>r</sub></code> applies <strong>Topic N1</strong>. Together with Numerical Integration (<strong>Topic N8</strong>) and Regula-Falsi (<strong>Topic N2</strong>), this topic makes up <strong>Optional Exam Q5</strong> — one of the fastest, lowest-risk optional questions on the entire paper!</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p><strong>Exam Q5(a) Full-Mark Checklist:</strong> (1) Identify <code>x₀</code> and <code>h</code> clearly from the table; (2) write the exact formula for BOTH 3-point midpoint and 3-point endpoint before substituting; (3) show the exact numerator arithmetic and division by <code>2h</code>; (4) compute <code>E<sub>a</sub> = |exact − approx|</code> (and <code>E<sub>r</sub></code> if asked) to <strong>5 s.f. symmetric rounding</strong>; and (5) always write a clear concluding sentence stating that the <strong>midpoint formula gives the better approximation</strong> because its error term <code>−(h²/6)f'''(ξ)</code> is half that of the endpoint formula <code>+(h²/3)f'''(ξ)</code>.</p>`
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
      html: `To approximate a definite integral <code>∫<sub>a</sub><sup>b</sup> f(x) dx</code> without finding an antiderivative, <strong>Newton-Cotes quadrature</strong> integrates a Lagrange polynomial through equally spaced nodes: the <strong>Trapezoidal Rule</strong> connects endpoints with straight lines (<code>O(h³)</code> single / <code>O(h²)</code> composite; exact for degree ≤ 1), while <strong>Simpson's 1/3 Rule</strong> fits parabolas across pairs of subintervals (requires <strong>even <code>n</code></strong>; <code>O(h⁵)</code> single / <code>O(h⁴)</code> composite; exact for degree ≤ 3 — a free extra order of precision!).`
    },
    {
      h: 'Why it exists',
      html: `<p>The Fundamental Theorem of Calculus lets you evaluate <code>∫<sub>a</sub><sup>b</sup> f(x) dx = F(b) − F(a)</code> <em>only</em> when you can find an elementary antiderivative <code>F(x)</code>. Many crucial integrals in probability, physics, and engineering — like the Gaussian bell curve <code>∫ e<sup>−x²</sup> dx</code> or elliptic integrals — have <strong>no closed-form elementary antiderivative</strong>, and experimental datasets only supply tabulated values <code>(x<sub>i</sub>, f(x<sub>i</sub>))</code> without any formula at all!</p>
<p><strong>Numerical quadrature</strong> approximates any definite integral as a weighted sum <code>∑<sub>i=0</sub><sup>n</sup> a<sub>i</sub> f(x<sub>i</sub>)</code>. Unlike numerical differentiation (which amplifies noise), integration <em>smooths out</em> errors and is remarkably stable. In PAU-SEN 317, <strong>Exam Q5(b)</strong> directly tests evaluating an integral using the <strong>Trapezoidal rule and/or Simpson's 1/3 rule</strong> and computing the <strong>Relative Error <code>E<sub>r</sub></code></strong> (or Absolute Error <code>E<sub>a</sub></code>), exactly as seen in Feb 2026 Q2(c), Feb 2025 Q3(b), and CA 2 Q10 &amp; Q12!</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Suppose you want to measure the area of a curved garden plot bounded by a winding fence between <code>x = a</code> and <code>x = b</code>:</p>
<ul>
  <li><strong>Trapezoidal Rule:</strong> Hammer fence posts along the curve and stretch straight ropes between adjacent posts, slicing the garden into flat-topped trapezoids. Easy for any number of strips <code>n</code>, but straight ropes cut corners on curved arcs (leaving noticeable gaps on humps and dips).</li>
  <li><strong>Simpson's 1/3 Rule:</strong> Take posts in threes (pairs of strips, so total strips <code>n</code> MUST be even!) and bend a flexible parabolic arch over each trio of posts. The smooth parabolic roof hugs the curved fence so tightly that even a cubic S-curve's overshoot on one half cancels its undershoot on the other half — giving exact area for all polynomials up to degree 3!</li>
</ul>`
    },
    {
      kind: 'def',
      h: 'Exact quadrature formulas & error terms (Lecture Note Sec. 6.0 Eq. 6.1 – 6.7)',
      html: `<p><strong>General Interpolatory Quadrature (Sec. 6.0):</strong> Integrating the Lagrange polynomial <code>P<sub>n</sub>(x) = ∑<sub>i=0</sub><sup>n</sup> f(x<sub>i</sub>) L<sub>i</sub>(x)</code> over <code>[a, b]</code> yields <code>∫<sub>a</sub><sup>b</sup> f(x) dx ≈ ∑<sub>i=0</sub><sup>n</sup> a<sub>i</sub> f(x<sub>i</sub>)</code> where weights <code>a<sub>i</sub> = ∫<sub>a</sub><sup>b</sup> L<sub>i</sub>(x) dx</code>.</p>
<div class="callout"><strong>1. Basic Trapezoidal Rule (<code>n = 1, h = b − a</code> — Eq. 6.3):</strong><br>
<code>∫<sub>a</sub><sup>b</sup> f(x) dx = (h / 2) [ f(a) + f(b) ] − (h³ / 12) f''(ξ)</code><br>
<strong>Composite Trapezoidal Rule (any integer <code>n ≥ 1</code>, <code>h = (b − a) / n</code>, <code>x<sub>i</sub> = a + ih</code>):</strong><br>
<code>I<sub>T</sub> = (h / 2) [ f(x₀) + 2 f(x₁) + 2 f(x₂) + … + 2 f(x<sub>n−1</sub>) + f(x<sub>n</sub>) ]</code>, &nbsp; error <code>−[(b − a) / 12] h² f''(ξ)</code><br><br>
<strong>2. Basic Simpson's 1/3 Rule (<code>n = 2</code> subintervals, 3 nodes, <code>h = (b − a) / 2</code>):</strong><br>
<code>∫<sub>a</sub><sup>b</sup> f(x) dx = (h / 3) [ f(x₀) + 4 f(x₁) + f(x₂) ] − (h⁵ / 90) f<sup>(4)</sup>(ξ)</code> &nbsp; (where <code>x₁ = (a + b)/2</code>)<br>
<strong>Composite Simpson's 1/3 Rule (EVEN <code>n ≥ 2</code>, <code>h = (b − a) / n</code>):</strong><br>
<code>I<sub>S</sub> = (h / 3) [ f(x₀) + 4∑<sub>i odd</sub> f(x<sub>i</sub>) + 2∑<sub>i even, 2..n−2</sub> f(x<sub>i</sub>) + f(x<sub>n</sub>) ]</code>, &nbsp; error <code>−[(b − a) / 180] h⁴ f<sup>(4)</sup>(ξ)</code></div>
<p><strong>Degree of Precision (Exactness):</strong> The Trapezoidal rule is exact for all polynomials of degree <code>≤ 1</code> (<code>f'' ≡ 0</code>). Simpson's 1/3 rule is exact for all polynomials of degree <code>≤ 3</code> (<code>f<sup>(4)</sup> ≡ 0</code>) — even though it was built from a degree-2 parabola!</p>`
    },
    {
      h: 'How it works: why Simpson\'s gets cubic exactness for free, single vs composite exam convention & comparison',
      html: `<h4>1. Why does Simpson's rule have an <code>O(h⁵)</code> error with <code>f<sup>(4)</sup></code> instead of <code>f'''</code>? (Sec. 6.0 Eq. 6.5–6.7)</h4>
<p>If you integrate the degree-2 Lagrange error term directly, <code>(x − x₀)(x − x₁)(x − x₂)</code> changes sign at the midpoint <code>x₁</code>, so the weighted mean value theorem cannot be applied cleanly. Instead, Prof. Muka expands <code>f(x)</code> in a <strong>3rd-degree Taylor polynomial about the midpoint <code>x₁</code></strong>: because <code>[x₀, x₂] = [x₁ − h, x₁ + h]</code> is symmetric around <code>x₁</code>, every odd power <code>(x − x₁)</code> and <code>(x − x₁)³</code> integrates to <strong>EXACTLY ZERO</strong>! Replacing <code>f''(x₁)</code> with the centered second difference <code>[f(x₀) − 2f(x₁) + f(x₂)]/h² − (h²/12)f<sup>(4)</sup>(ξ₂)</code> yields the famous weights <code>(1, 4, 1)</code> AND the error term <code>−(h⁵/90) f<sup>(4)</sup>(ξ)</code>!</p>

<h4>2. CRITICAL PAU-SEN 317 Exam Convention: When no <code>n</code> is specified!</h4>
<p>Look carefully at Feb 2026 Q2(c), Feb 2025 Q3(b), and CA 2 Q10 &amp; Q12: Prof. Muka often writes simply <em>"Compute <code>∫₀² sin x dx</code> using Trapezoidal rule / Simpson's rule"</em> <strong>WITHOUT stating <code>n</code></strong>! In Prof. Muka's lecture note and marking schemes:</p>
<ul>
  <li><strong>Basic Trapezoidal (no <code>n</code> given):</strong> Use <strong><code>n = 1</code></strong>, so <code>h = b − a</code> (e.g., on <code>[0, 2]</code>, <code>h = 2</code>, <code>I<sub>T</sub> = (2/2)[f(0) + f(2)]</code> — confirmed by CA2 Q10 option c: <code>0.909297</code>!).</li>
  <li><strong>Basic Simpson's 1/3 (no <code>n</code> given):</strong> Use <strong><code>n = 2</code></strong> (the minimum even number of subintervals, 3 nodes), so <code>h = (b − a) / 2</code> (e.g., on <code>[0, 2]</code>, <code>h = 1</code>, <code>I<sub>S</sub> = (1/3)[f(0) + 4f(1) + f(2)]</code> — confirmed by CA2 Q12 option b: <code>1.4250605</code> and Lecture Note Sec. 6.0 Examples!).</li>
  <li><strong>Composite rules (when <code>n</code> or <code>h</code> IS specified, e.g., <code>n = 4</code> or <code>h = 0.5</code>):</strong> Use the composite pattern: Trapezoidal weights <code>1, 2, 2, …, 2, 1</code>; Simpson's 1/3 weights <code>1, 4, 2, 4, …, 4, 1</code> (verify <code>n</code> is even!).</li>
</ul>

<h4>Trapezoidal vs Simpson's 1/3 Side-by-Side</h4>
<div class="tablewrap"><table>
  <thead><tr><th>Property</th><th>Trapezoidal Rule</th><th>Simpson's 1/3 Rule</th></tr></thead>
  <tbody>
    <tr><td>Interpolating degree</td><td>Degree 1 (straight line)</td><td>Degree 2 (parabola)</td></tr>
    <tr><td>Subinterval count <code>n</code></td><td>Any integer <code>n ≥ 1</code> (default <code>n = 1</code>)</td><td>Must be <strong>EVEN</strong> <code>n ≥ 2</code> (default <code>n = 2</code>)</td></tr>
    <tr><td>Weight pattern</td><td><code>(h/2) · [1, 2, 2, …, 2, 1]</code></td><td><code>(h/3) · [1, 4, 2, 4, …, 2, 4, 1]</code></td></tr>
    <tr><td>Single-rule error</td><td><code>−(h³/12) f''(ξ)</code></td><td><code>−(h⁵/90) f<sup>(4)</sup>(ξ)</code></td></tr>
    <tr><td>Composite error order</td><td><code>O(h²)</code> (halving <code>h</code> cuts error by 4×)</td><td><code>O(h⁴)</code> (halving <code>h</code> cuts error by 16×!)</td></tr>
    <tr><td>Exact for polynomials up to</td><td>Degree 1 (linear)</td><td>Degree 3 (cubic!)</td></tr>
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
  <li><strong>Using <code>h = b − a</code> in Simpson's rule instead of <code>h = (b − a) / 2</code>!</strong> On <code>[0, 2]</code>, basic Trapezoidal uses <code>h = 2</code>, whereas basic Simpson's 1/3 uses <strong><code>h = 1</code></strong> (two subintervals: <code>[0, 1]</code> and <code>[1, 2]</code>)!</li>
  <li><strong>Calculator in DEGREE mode for <code>∫₀² sin x dx</code> or <code>∫₀² cos x dx</code>!</strong> In degree mode, <code>sin(2°) = 0.0349</code> instead of <code>sin(2 rad) = 0.90930</code> — total disaster!</li>
  <li><strong>Applying Simpson's 1/3 rule with an ODD number of subintervals <code>n</code></strong> (e.g., <code>n = 3</code>). Simpson's 1/3 rule REQUIRES <code>n</code> to be EVEN (so there are an ODD number <code>n + 1</code> of nodes!).</li>
  <li><strong>Mixing up the composite Simpson's alternating interior weights <code>4, 2, 4, …, 2, 4</code>.</strong> Odd indices (<code>i = 1, 3, 5, …</code>) get weight <strong>4</strong>; interior even indices (<code>i = 2, 4, …</code>) get weight <strong>2</strong>; endpoints (<code>i = 0, n</code>) get weight <strong>1</strong>.</li>
  <li><strong>Reporting <code>E<sub>a</sub></code> when Q5(b)(ii) explicitly asks for Relative Error <code>E<sub>r</sub></code>!</strong> Always compute <code>E<sub>r</sub> = |I<sub>exact</sub> − I<sub>approx</sub>| / |I<sub>exact</sub>|</code> when relative error is requested.</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>Numerical quadrature is built by integrating <strong>Lagrange interpolating polynomials (Topic N6)</strong>. Error comparisons rely on <strong>Absolute and Relative Error (Topic N1)</strong>. And integrating <code>y' = f(x, y)</code> over one step <code>[x<sub>n</sub>, x<sub>n+1</sub>]</code> with the Trapezoidal rule and Simpson's rule leads directly to <strong>Heun's method and Classical RK4 (Topic N9)</strong> — in fact, when <code>f(x, y) = f(x)</code> depends only on <code>x</code>, Heun's 2-stage RK reduces literally to the Trapezoidal rule, and Classical RK4 reduces literally to Simpson's 1/3 rule!</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p><strong>Exam Q5(b) Full-Mark Checklist:</strong> (1) Check RADIAN mode immediately if <code>sin</code> or <code>cos</code> appears; (2) state <code>a, b, n, h</code> explicitly (remember: if <code>n</code> is not specified, basic Trapezoidal uses <code>n = 1, h = b − a</code> and basic Simpson's uses <code>n = 2, h = (b − a)/2</code>); (3) write the formula before plugging in values; (4) compute the exact integral analytically to get <code>I<sub>exact</sub></code>; and (5) compute <code>E<sub>r</sub> = |I<sub>exact</sub> − I<sub>approx</sub>| / |I<sub>exact</sub>|</code> (and <code>E<sub>a</sub></code> if asked) to <strong>5 s.f. symmetric rounding</strong>.</p>`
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
      html: `To solve an Initial Value Problem <code>y' = f(x, y), y(x₀) = y₀</code> on discrete grid points <code>x<sub>n</sub> = x₀ + nh</code>, <strong>Euler's Method</strong> steps forward along one slope <code>y<sub>n+1</sub> = y<sub>n</sub> + h f(x<sub>n</sub>, y<sub>n</sub>)</code> (order 1), while an <strong>s-stage Runge-Kutta Method (RKM)</strong> evaluates <code>s</code> trial slopes <code>Y₁, …, Y<sub>s</sub></code> encoded compactly in a <strong>Butcher Tableau</strong> and takes a weighted average — achieving higher accuracy without computing messy higher derivatives!`
    },
    {
      h: 'Why it exists',
      html: `<p>Almost every dynamical law in physics, biology, economics, and engineering is an Ordinary Differential Equation (ODE): Newton's second law <code>y'' = F/m</code>, RLC circuits, chemical kinetics, and epidemic spread. As Prof. Muka emphasizes in Sec. 7.0, the <em>only</em> general class of ODE systems guaranteed to have analytical closed-form solutions are linear constant-coefficient systems <code>y' = Ay + d(x)</code>. Most nonlinear IVPs (like <code>y' = y² − y</code> or <code>y' = (y + x)/(y − x)</code>) or higher-order nonlinear systems must be marched forward step-by-step numerically.</p>
<p>In PAU-SEN 317 (2026/2027), Prof. Muka taught <strong>One-Step IVP Methods (Euler &amp; Runge-Kutta)</strong> and skipped Linear Multistep Methods (Adams, BDF). In the exam blueprint, <strong>Optional Exam Q2</strong> tests: (a)(i) solving an IVP using <strong>Euler's method</strong>, (a)(ii) computing the <strong>absolute error <code>E<sub>a</sub></code></strong> from the exact solution, and (b) solving the same ODE using a <strong>Runge-Kutta method</strong> (often specified via a <strong>compact Butcher Tableau</strong> — plus reducing 2nd-order ODEs to 1st-order systems as in Feb 2026 Q4a &amp; CA2 Q13)!</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Imagine steering a small boat across a river whose current direction <code>f(x, y)</code> changes smoothly from place to place, trying to trace the exact path starting from dock <code>(x₀, y₀)</code>:</p>
<ul>
  <li><strong>Euler's Method:</strong> Measure the water current right at your starting dock, lock your rudder to that exact angle, and sail straight for step <code>h</code>. Because the current actually curves as you move, you drift off-course — and every future step starts from your already-drifted position!</li>
  <li><strong>2-Stage Runge-Kutta (Heun / Midpoint / Ralston):</strong> First check the current at your start (<code>Y₁</code>), take a quick <em>scout peek</em> halfway or all the way across the step to measure the current ahead (<code>Y₂</code>), then steer using a smart weighted blend of both currents!</li>
  <li><strong>Classical 4-Stage RK4:</strong> Send four scouts — at the start (<code>Y₁</code>), twice at the midpoint (<code>Y₂, Y₃</code>), and at the far edge (<code>Y₄</code>) — and steer by the Simpson-weighted average <code>(Y₁ + 2Y₂ + 2Y₃ + Y₄)/6</code>. It tracks the river curve to <code>O(h⁴)</code> accuracy!</li>
</ul>`
    },
    {
      kind: 'def',
      h: 'Fundamental ODE theory definitions (Lecture Note Sec. 7.0, Defs 1 – 8)',
      html: `<p><strong>Discretization (Eq. 7.12):</strong> Replace continuous interval <code>[a, b]</code> by discrete grid <code>x<sub>n</sub> = a + nh</code>, <code>n = 0, 1, …, N = (b − a)/h</code>, where <code>h</code> is the <strong>step length</strong>, seeking <code>y<sub>n</sub> ≈ y(x<sub>n</sub>)</code>.</p>
<p><strong>Lipschitz Condition &amp; Unique Solution (Def 1, Eq. 7.15):</strong> <code>f(x, y)</code> satisfies a Lipschitz condition of order 1 w.r.t. <code>y</code> if there exists finite <code>L</code> such that <code>‖f(x, y) − f(x, z)‖<sub>∞</sub> ≤ L ‖y − z‖<sub>∞</sub></code>. Continuity + Lipschitz guarantees a <strong>unique solution</strong> to the IVP.</p>
<p><strong>General One-Step Method (Eq. 7.17):</strong> <code>y<sub>n+1</sub> = y<sub>n</sub> + h φ(x<sub>n</sub>, y<sub>n</sub>; h)</code>, where <code>φ</code> is the <strong>increment function</strong>.</p>
<ul>
  <li><strong>Consistency (Def 2):</strong> Consistent iff <code>φ(x, y; 0) = f(x, y)</code> (for RKMs, equivalent to <code>∑<sub>j=1</sub><sup>s</sup> b<sub>j</sub> = 1</code>; ensures order <code>p ≥ 1</code>).</li>
  <li><strong>Local Truncation Error (lte, Def 3):</strong> <code>t<sub>n+1</sub> = y(x<sub>n+1</sub>) − y(x<sub>n</sub>) − h φ(x<sub>n</sub>, y(x<sub>n</sub>); h)</code>.</li>
  <li><strong>Order <code>p</code> (Def 4):</strong> Largest integer <code>p</code> such that <code>t<sub>n+1</sub> = O(h<sup>p+1</sup>)</code> (i.e. <code>|t<sub>n+1</sub>| ≤ C h<sup>p+1</sup></code>).</li>
  <li><strong>Global Error (Def 5):</strong> <code>e<sub>n+1</sub> = y<sub>n+1</sub> − y(x<sub>n+1</sub>)</code> (magnitude <code>E<sub>a</sub> = |y(x<sub>n+1</sub>) − y<sub>n+1</sub>|</code>).</li>
  <li><strong>Convergence (Def 6):</strong> <code>lim<sub>h→0, n→∞</sub> e<sub>n</sub> = 0</code> (with <code>x<sub>n</sub> = x</code> fixed).</li>
  <li><strong>Absolute Stability &amp; A-Stability (Def 8):</strong> Applying the method to test problem <code>y' = λy</code> yields <code>y<sub>n+1</sub> = μ(z) y<sub>n</sub></code> where <code>z = λh</code> and <code>μ(z)</code> is the <strong>stability function</strong>. The method is <strong>absolutely stable</strong> at <code>z</code> iff <code>|μ(z)| &lt; 1</code>, and <strong>A-stable</strong> if the stability region contains the entire left half of the complex plane (<code>Re(z) &lt; 0</code> — essential for <em>stiff</em> ODEs!).</li>
</ul>`
    },
    {
      h: 'How it works: Euler, Implicit Euler, Decoding Prof. Muka\'s Compact Butcher Tableaux & Reducing 2nd-Order ODEs',
      html: `<h4>1. Explicit Euler vs Implicit Euler (Sec. 7.0 Eq. 7.29 – 7.33)</h4>
<div class="callout"><strong>Explicit Euler's Method (Exam Q2a — Order <code>p = 1</code>):</strong> &nbsp; <code>y<sub>n+1</sub> = y<sub>n</sub> + h f(x<sub>n</sub>, y<sub>n</sub>)</code><br>
Stability function: <code>μ(z) = 1 + z</code> → real stability interval <code>z ∈ (−2, 0)</code> (small — unsuitable for stiff systems!).<br><br>
<strong>Implicit (Backward) Euler's Method (Eq. 7.32):</strong> &nbsp; <code>y<sub>n+1</sub> = y<sub>n</sub> + h f(x<sub>n+1</sub>, y<sub>n+1</sub>)</code><br>
Stability function: <code>μ(z) = 1 / (1 − z)</code> → real stability interval <code>(−∞, 0)</code> (<strong>A-stable</strong> — handles stiff systems!).</div>

<h4>2. General s-Stage Runge-Kutta Method &amp; Classification (Sec. 7.0)</h4>
<div class="callout"><code>y<sub>n+1</sub> = y<sub>n</sub> + h ∑<sub>j=1</sub><sup>s</sup> b<sub>j</sub> Y<sub>j</sub></code>, &nbsp; with consistency constraint <code>∑<sub>j=1</sub><sup>s</sup> b<sub>j</sub> = 1</code><br>
<code>Y<sub>r</sub> = f( x<sub>n</sub> + c<sub>r</sub> h , &nbsp; y<sub>n</sub> + h ∑<sub>j=1</sub><sup>s</sup> a<sub>rj</sub> Y<sub>j</sub> )</code>, &nbsp; where row-sum rule <code>c<sub>r</sub> = ∑<sub>j=1</sub><sup>s</sup> a<sub>rj</sub></code> (<code>r = 1, …, s</code>).</div>
<p><strong>Three Categories of RKMs (by matrix <code>A = [a<sub>rj</sub>]</code>):</strong></p>
<ul>
  <li><strong>Explicit:</strong> <code>a<sub>rj</sub> = 0</code> for all <code>j ≥ r</code> (strictly lower triangular — zeros on and above the diagonal!).</li>
  <li><strong>Semi-Implicit (DIRK):</strong> <code>a<sub>rj</sub> = 0</code> for all <code>j &gt; r</code> (lower triangular — nonzeros allowed on diagonal!).</li>
  <li><strong>Implicit:</strong> <code>a<sub>rj</sub> ≠ 0</code> for at least one <code>j &gt; r</code> (entries above diagonal!).</li>
</ul>

<h4>3. DECODING PROF. MUKA'S COMPACT BUTCHER TABLEAU (CRITICAL EXAM SKILL!)</h4>
<p>In full textbooks, an explicit 2-stage Butcher Tableau has <code>s = 2</code> rows above the horizontal bar (starting with <code>c₁ = 0 | 0  0</code>) and 1 row of weights <code>b₁  b₂</code> below the bar. <strong>HOWEVER, in Tutorial Q6, Feb 2026 Q4(b), and CA 2 Q1, Prof. Muka uses a COMPACT notation that OMITS the all-zero top row <code>0 | 0  0</code> AND omits trailing upper-right zeros!</strong> Always count the number of weights <code>b<sub>j</sub></code> below the horizontal line to know the true number of stages <code>s</code>!</p>
<div class="diagram">PROF. MUKA'S COMPACT TABLEAU (Tut Q6 / Feb 26 Q4b)        FULL EQUIVALENT 2-STAGE TABLEAU (HEUN'S RK2)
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

<h4>All 5 Standard Explicit RK Methods in PAU-SEN 317</h4>
<div class="tablewrap"><table>
  <thead><tr><th>Method (Note Label)</th><th>Stages <code>s</code></th><th>Nodes <code>c</code> &amp; Matrix <code>A</code></th><th>Weights <code>b</code></th><th>Update Formula</th></tr></thead>
  <tbody>
    <tr><td><strong>Heun's RK2</strong> (Tut Q6, Feb 26 Q4b)</td><td>2</td><td><code>c = [0, 1]</code>, <code>a₂₁ = 1</code></td><td><code>[1/2, 1/2]</code></td><td><code>y<sub>n+1</sub> = y<sub>n</sub> + (h/2)(Y₁ + Y₂)</code></td></tr>
    <tr><td><strong>Ralston's RK2</strong> (Note <code>(*)</code>, CA2 Q1, Feb 25 Q4b)</td><td>2</td><td><code>c = [0, 2/3]</code>, <code>a₂₁ = 2/3</code></td><td><code>[1/4, 3/4]</code></td><td><code>y<sub>n+1</sub> = y<sub>n</sub> + (h/4)(Y₁ + 3Y₂)</code></td></tr>
    <tr><td><strong>Midpoint RK2</strong> (Note <code>(**)</code>, Student CA2)</td><td>2</td><td><code>c = [0, 1/2]</code>, <code>a₂₁ = 1/2</code></td><td><code>[0, 1]</code></td><td><code>y<sub>n+1</sub> = y<sub>n</sub> + h Y₂</code>, <code>Y₂ = f(x<sub>n</sub> + h/2, y<sub>n</sub> + (h/2)Y₁)</code></td></tr>
    <tr><td><strong>Kutta 3-Stage RK3</strong> (Note <code>(*1)</code>)</td><td>3</td><td><code>c = [0, 1/2, 1]</code>, <code>a₂₁=1/2, a₃₁=−1, a₃₂=2</code></td><td><code>[1/6, 4/6, 1/6]</code></td><td><code>y<sub>n+1</sub> = y<sub>n</sub> + (h/6)(Y₁ + 4Y₂ + Y₃)</code></td></tr>
    <tr><td><strong>Classical RK4</strong> (Note <code>(*2)</code>, Order 4)</td><td>4</td><td><code>c = [0, 1/2, 1/2, 1]</code>, <code>a₂₁=1/2, a₃₂=1/2, a₄₃=1</code></td><td><code>[1/6, 2/6, 2/6, 1/6]</code></td><td><code>y<sub>n+1</sub> = y<sub>n</sub> + (h/6)(Y₁ + 2Y₂ + 2Y₃ + Y₄)</code></td></tr>
  </tbody>
</table></div>

<h4>4. Reducing a 2nd-Order ODE to a System of First-Order ODEs (Feb 2026 Q4a, Feb 2025 Q2a, CA2 Q13)</h4>
<p>Given <code>y'' + p y' + q y = g(x)</code> with <code>y(x₀) = α, y'(x₀) = β</code>:</p>
<ol class="steps">
  <li>Define two state variables: <code>y₁ = y</code> and <code>y₂ = y'</code> (so <code>y₁' = y₂</code> and <code>y₂' = y''</code>).</li>
  <li>Isolate <code>y''</code> from the ODE and substitute <code>y = y₁, y' = y₂</code>: <code>y₂' = −q y₁ − p y₂ + g(x)</code>.</li>
  <li>Write in component OR matrix form with initial conditions <code>y₁(x₀) = α, y₂(x₀) = β</code>:
    <div class="diagram">┌ y₁' ┐   ┌  0    1 ┐ ┌ y₁ ┐   ┌   0  ┐
│     │ = │         │ │    │ + │      │
└ y₂' ┘   └ −q   −p ┘ └ y₂ ┘   └ g(x) ┘</div>
    Example (CA 2 Q13): <code>y'' − 5y' + 101y = 16e<sup>−5x</sup> + sin x</code> ⇒ <code>y₁' = y₂</code>, <code>y₂' = −101y₁ + 5y₂ + 16e<sup>−5x</sup> + sin x</code> (Matrix row 2 is <code>[−101, +5]</code> — watch the signs when moving terms across <code>=</code>!).</li>
</ol>
<div class="warn"><span class="tag w">Five Lecture Note Typos in Sec. 7.0!</span>
<ul>
  <li><strong>Euler Table (<code>x = 0.5000, h = 0.05</code>):</strong> Prints <code>1.6875555</code> (accidentally copied from <code>h = 0.1</code>!); the true Python-verified value at <code>h = 0.05</code> is <code>1.706570</code>!</li>
  <li><strong>RKM <code>(*1)</code> (3-stage):</strong> Prints <code>Y₃ = f(x<sub>n</sub> + h, y<sub>n</sub> − Y₁ + 2hY₂)</code> — missing <code>h</code> on <code>−hY₁</code> (the Butcher Tableau right below correctly has <code>−1, 2</code>, meaning <code>y<sub>n</sub> − hY₁ + 2hY₂</code>!).</li>
  <li><strong>RKM <code>(*2)</code> (Classical RK4):</strong> Mislabels heading as "Explicit Three-Stage RKM" (it is <strong>Four-Stage</strong>!) AND prints <code>y<sub>n+1</sub> = y<sub>n</sub> + (h/6)(Y₁ + 2Y₂ + 3Y₃ + Y₄)</code> with <code>3Y₃</code> instead of <strong><code>2Y₃</code></strong> (while the Butcher Tableau right below correctly has <code>1/6, 2/6, 2/6, 1/6</code>!).</li>
  <li><strong>RKM <code>(**)</code> Example 1 (<code>y' = y² − y, h = 0.1</code>, step <code>n = 1</code>):</strong> Computes <code>−0.829 + 0.1(1.320480038…) = −0.69691996…</code> — dropped the digit <code>5</code>! True value is <strong><code>−0.69695200</code></strong> (<code>−0.69695</code> to 5 s.f.).</li>
  <li><strong>Feb 2026 Exam Q4(b):</strong> Printed paper omitted step size <code>h</code> for <code>y' = y + x, 0 ≤ x ≤ 1, y(0) = −1</code>. If a paper ever omits <code>h</code>, explicitly state your choice (e.g., <em>"Taking <code>h = 0.1</code>"</em>) before computing <code>y₁, y₂, y₃</code>!</li>
</ul></div>`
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
  <li><strong>Misreading Prof. Muka's compact Butcher Tableau as a 1-stage method!</strong> Seeing only ONE row above the line (like <code>1 | 1 / | 1/2 1/2</code>) tricks students into forgetting <code>Y₁ = f(x<sub>n</sub>, y<sub>n</sub>)</code>! ALWAYS count the weights <code>b<sub>j</sub></code> below the bar to get the number of stages <code>s</code>!</li>
  <li><strong>Forgetting to multiply by <code>h</code> inside the stage argument <code>y<sub>n</sub> + h ∑ a<sub>rj</sub> Y<sub>j</sub></code> AND outside <code>y<sub>n+1</sub> = y<sub>n</sub> + h ∑ b<sub>j</sub> Y<sub>j</sub></code>!</strong> Leaving out <code>h</code> is the #1 error in RK hand calculations (CA 2 Q1 explicitly tests this trap in options b, c, d!).</li>
  <li><strong>Using the wrong <code>x</code> value in <code>Y₂</code>!</strong> For Heun's method (<code>c₂ = 1</code>), evaluate at <code>x<sub>n</sub> + h</code>; for Midpoint (<code>c₂ = 1/2</code>), evaluate at <code>x<sub>n</sub> + h/2</code>; for Ralston (<code>c₂ = 2/3</code>), evaluate at <code>x<sub>n</sub> + (2/3)h</code>!</li>
  <li><strong>Sign flip when reducing a 2nd-order ODE to a 1st-order system!</strong> In <code>y'' + 101y' + 100y = 0</code>, moving terms to the RHS gives <code>y₂' = −100y₁ − 101y₂</code> (BOTH negative!). In <code>y'' − 5y' + 101y = g(x)</code>, moving to the RHS gives <code>y₂' = −101y₁ + 5y₂ + g(x)</code>!</li>
  <li><strong>Forgetting to update <code>x<sub>n</sub></code> after each step!</strong> At step 2, <code>x₁ = x₀ + h</code> — never leave <code>x = 0</code> inside <code>f(x, y)</code> on step 2!</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>Every ODE solver is built from <strong>Taylor series truncation (Topic N1)</strong> and <strong>quadrature rules (Topic N8)</strong> — Euler corresponds to left-endpoint rectangles, Heun's RK2 to the Trapezoidal rule, Midpoint RK2 to the Midpoint rectangle rule, and Classical RK4 to Simpson's 1/3 rule! Computing <code>E<sub>a</sub> = |y(x<sub>n</sub>) − y<sub>n</sub>|</code> in Q2(a)(ii) directly exercises <strong>Topic N1</strong>, while linearizing nonlinear ODE systems uses the <strong>Jacobian matrix from Topic N3</strong>.</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p><strong>Exam Q2 Full-Mark Checklist:</strong></p>
<ol class="steps">
  <li><strong>Q2(a) Euler + <code>E<sub>a</sub></code>:</strong> Write <code>y<sub>n+1</sub> = y<sub>n</sub> + h f(x<sub>n</sub>, y<sub>n</sub>)</code> cleanly, list <code>x<sub>n</sub>, y<sub>n</sub>, f(x<sub>n</sub>, y<sub>n</sub>), y<sub>n+1</sub></code> at every step, and explicitly write <code>E<sub>a</sub> = |y<sub>exact</sub> − y<sub>approx</sub>|</code> before computing to <strong>5 s.f.</strong>.</li>
  <li><strong>Q2(b) Runge-Kutta:</strong> If a compact Butcher Tableau is given, FIRST write out the full decoded formulas for <code>Y₁, Y₂, …</code> and <code>y<sub>n+1</sub></code> (verifying <code>∑ b<sub>j</sub> = 1</code> and <code>c<sub>r</sub> = ∑ a<sub>rj</sub></code>!). Keep 7–8 digits internally on your calculator while evaluating stages <code>Y<sub>r</sub></code>, then report each <code>y<sub>n</sub></code> cleanly to <strong>5 s.f. symmetric rounding</strong>.</li>
  <li><strong>If 2nd-order reduction is asked:</strong> Clearly declare <code>y₁ = y, y₂ = y'</code>, show both first-order equations AND initial conditions <code>y₁(x₀), y₂(x₀)</code> (plus matrix form if linear).</li>
</ol>`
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
