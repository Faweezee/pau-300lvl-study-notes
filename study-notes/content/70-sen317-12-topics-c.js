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
      html: `Real experimental data contains noise, so forcing a curve to hit every noisy dot creates wild wiggles; instead, the <strong>Method of Least Squares</strong> finds the unique smooth model minimizing the sum of squared vertical residuals <code>E = ∑(y<sub>i</sub> − ŷ<sub>i</sub>)²</code>, and for an <strong>exponential curve <code>y = ab<sup>x</sup></code></strong> you linearize first via <code>log<sub>10</sub> y = log<sub>10</sub> a + x log<sub>10</sub> b</code>, solve the 2×2 normal equations for <code>A, B</code>, and back-transform <code>a = 10<sup>A</sup>, b = 10<sup>B</sup></code>!`
    },
    {
      h: 'Why it exists',
      html: `<p>When engineers or scientists measure paired data <code>(x<sub>i</sub>, y<sub>i</sub>)</code> — such as heights vs weights, radioactive decay over time, or software latency vs load — plotting the points on graph paper reveals an overall trend rather than an exact mathematical curve. Many smooth hand-drawn curves could pass near the dots, so the graphical fit is subjective and non-unique.</p>
<p>The <strong>Method of Least Squares</strong> produces the <em>unique</em> parameter values that minimize the total squared vertical distance between observed values <code>y<sub>i</sub></code> and model predictions <code>P(x<sub>i</sub>)</code>. Even better, nonlinear laws like <strong>exponential growth/decay <code>y = ab<sup>x</sup></code></strong> and <strong>power laws <code>y = ax<sup>b</sup></code></strong> can be converted into straight lines using base-10 logarithms, letting us solve simple 2×2 linear normal equations!</p>
<div class="ok"><strong>COMPULSORY EXAM ALERT (25 Marks):</strong> In Prof. Muka's confirmed 2026/2027 exam blueprint, <strong>Compulsory Question 1(a)</strong> tests <strong>fitting an exponential curve <code>y = ab<sup>x</sup></code></strong> by least squares (linearize via <code>log<sub>10</sub></code>, estimate <code>a</code> and <code>b</code>) and <strong>estimating <code>y</code> at a given <code>x</code></strong>! Mastering this topic guarantees half of your compulsory 25-mark question on exam day.</div>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Imagine stretching a rigid wooden ruler across a scatter of nails hammered into a wall, with a tiny elastic rubber band connecting each nail vertically to the ruler. The ruler naturally settles at the exact height and tilt that minimizes the total stored elastic energy — and by Hooke's law, elastic energy is proportional to <strong>distance squared</strong>! Squaring the vertical gaps serves two purposes: positive and negative errors never cancel each other out, and large outliers pull much harder than tiny noise. For an exponential curve <code>y = ab<sup>x</sup></code>, taking <code>log<sub>10</sub> y</code> is like printing the graph on semi-log paper so the exponential curve straightens into a line that the ruler can fit cleanly!</p>`
    },
    {
      kind: 'def',
      h: 'Core definitions & normal equations (Lecture Note Sec. 4.1 – 4.5)',
      html: `<p><strong>Approximation Theory (Sec. 4.1):</strong> Encompasses two problems: (1) approximating a known complicated function by a simpler one (like a polynomial), and (2) fitting the best function in a chosen class to discrete experimental data.</p>
<p><strong>Empirical Equation (Sec. 4.2):</strong> An equation <code>y = f(x)</code> expressing the mathematical relationship connecting measured experimental quantities <code>(x<sub>i</sub>, y<sub>i</sub>)</code>.</p>
<p><strong>Three Methods of Curve Fitting (Sec. 4.2 — tested in CA1 2024 Q11!):</strong> (1) The Graphical Method, (2) The Method of Group Averages, and (3) <strong>The Method of Least Squares</strong> (the only one giving a unique set of constants).</p>
<p><strong>Discrete Least Squares Criterion (Sec. 4.3 Eq. 4.1):</strong> Choose parameters <code>a₀, a₁, …, a<sub>n</sub></code> (with <code>n &lt; m − 1</code>) to minimize the total squared residual error <code>E = ∑<sub>i=1</sub><sup>m</sup> [y<sub>i</sub> − P<sub>n</sub>(x<sub>i</sub>)]²</code> by setting <code>∂E/∂a<sub>j</sub> = 0</code> for every <code>j = 0, 1, …, n</code>. This generates <code>n + 1</code> linear <strong>Normal Equations</strong>, which have a unique solution whenever the <code>x<sub>i</sub></code> are distinct.</p>`
    },
    {
      h: 'How it works: all four discrete least-squares models & exact exam recipes',
      html: `<h4>1. Straight Line <code>P₁(x) = a₀ + a₁x</code> (Sec. 4.3 — Feb 2025 Q1c &amp; CA1 2024 Q1, Q6)</h4>
<p>Setting <code>∂E/∂a₀ = 0</code> and <code>∂E/∂a₁ = 0</code> yields the 2×2 normal equations (for <code>m</code> data points):</p>
<div class="callout"><code>m a₀ + (∑ x<sub>i</sub>) a₁ = ∑ y<sub>i</sub></code><br>
<code>(∑ x<sub>i</sub>) a₀ + (∑ x<sub>i</sub>²) a₁ = ∑ x<sub>i</sub>y<sub>i</sub></code><br><br>
<strong>Closed-Form Formulas (MEMORIZE FOR MCQs!):</strong><br>
<code>a₀ = [ (∑ x<sub>i</sub>²)(∑ y<sub>i</sub>) − (∑ x<sub>i</sub>y<sub>i</sub>)(∑ x<sub>i</sub>) ] / [ m(∑ x<sub>i</sub>²) − (∑ x<sub>i</sub>)² ]</code><br>
<code>a₁ = [ m(∑ x<sub>i</sub>y<sub>i</sub>) − (∑ x<sub>i</sub>)(∑ y<sub>i</sub>) ] / [ m(∑ x<sub>i</sub>²) − (∑ x<sub>i</sub>)² ]</code></div>

<h4>2. Degree-2 Parabola <code>P₂(x) = a₀ + a₁x + a₂x²</code> (Sec. 4.3 — Feb 2026 Q1a &amp; CA2 Table 1)</h4>
<p>Setting <code>∂E/∂a₀ = ∂E/∂a₁ = ∂E/∂a₂ = 0</code> yields the 3×3 normal equations:</p>
<div class="callout"><code>m a₀ + (∑ x<sub>i</sub>) a₁ + (∑ x<sub>i</sub>²) a₂ = ∑ y<sub>i</sub></code><br>
<code>(∑ x<sub>i</sub>) a₀ + (∑ x<sub>i</sub>²) a₁ + (∑ x<sub>i</sub>³) a₂ = ∑ y<sub>i</sub>x<sub>i</sub></code><br>
<code>(∑ x<sub>i</sub>²) a₀ + (∑ x<sub>i</sub>³) a₁ + (∑ x<sub>i</sub>⁴) a₂ = ∑ y<sub>i</sub>x<sub>i</sub>²</code></div>

<h4>3. Exponential Curve <code>y = a b<sup>x</sup></code> (Sec. 4.4 — COMPULSORY EXAM Q1a STAR!)</h4>
<p>This is the exact 6-step blueprint you MUST execute cleanly in Exam Q1(a):</p>
<ol class="steps">
  <li><strong>Take base-10 logarithm of both sides (Prof. Muka uses <code>log<sub>10</sub></code>!):</strong>
    <br><code>log<sub>10</sub> y = log<sub>10</sub> a + x log<sub>10</sub> b</code>.</li>
  <li><strong>Define linearized variables and parameters:</strong>
    <br>Let <code>Y = log<sub>10</sub> y</code>, <code>A = log<sub>10</sub> a</code>, and <code>B = log<sub>10</sub> b</code> → linear model <code>Y = A + Bx</code>!
    <br><em>(Note: <code>x</code> is NOT logged! Only <code>y</code> is logged!)</em></li>
  <li><strong>Build the 5-column summation table:</strong> columns <code>x</code>, <code>y</code>, <code>Y = log<sub>10</sub> y</code>, <code>x²</code>, and <code>xY</code>, plus the bottom <strong>Total (<code>∑</code>)</strong> row for <code>∑x</code>, <code>∑Y</code>, <code>∑x²</code>, <code>∑xY</code>. (Keep at least 5–6 s.f. in every table cell!)</li>
  <li><strong>Substitute into the 2×2 normal equations:</strong>
    <div class="callout"><code>n A + (∑ x) B = ∑ Y</code><br>
    <code>(∑ x) A + (∑ x²) B = ∑ xY</code></div>
    Solve simultaneously for <code>B</code> and <code>A</code> (via elimination or Cramer's rule).</li>
  <li><strong>Back-transform to recover <code>a</code> and <code>b</code> (DO NOT STOP AT A AND B!):</strong>
    <div class="callout"><code>a = 10<sup>A</sup></code>, &nbsp;&nbsp; <code>b = 10<sup>B</sup></code> &nbsp;&nbsp; ⇒ &nbsp;&nbsp; <code>y = a · b<sup>x</sup></code></div>
    <em>(Side note: if you used natural log <code>ln</code> instead, you would back-transform with <code>e<sup>A</sup>, e<sup>B</sup></code> and get the identical <code>a, b</code> — but use <code>log<sub>10</sub></code> to match Prof. Muka's marking scheme table verbatim!)</em></li>
  <li><strong>Predict <code>y(x*)</code> at the requested value <code>x*</code>:</strong> Compute <code>y(x*) = a · (b)<sup>x*</sup></code> and round to <strong>5 s.f. symmetric rounding</strong>.</li>
</ol>

<h4>4. Power Curve <code>y = a x<sup>b</sup></code> (Sec. 4.5 — e.g. <code>ρ v<sup>γ</sup> = k ⇒ ρ = k v<sup>−γ</sup></code>)</h4>
<p>Take <code>log<sub>10</sub></code> of both sides: <code>log<sub>10</sub> y = log<sub>10</sub> a + b log<sub>10</sub> x</code> → <code>Y = A + bX</code> where <strong>BOTH</strong> <code>X = log<sub>10</sub> x</code> and <code>Y = log<sub>10</sub> y</code> are logged, <code>A = log<sub>10</sub> a</code>, and slope <code>b</code> needs NO back-transformation! Only back-transform <code>a = 10<sup>A</sup></code>.</p>
<div class="tablewrap"><table>
  <thead><tr><th>Model</th><th>Linearized Form</th><th>Transformed Variables</th><th>Back-Transformation</th></tr></thead>
  <tbody>
    <tr><td>Straight line <code>y = a₀ + a₁x</code></td><td>Already linear</td><td><code>x, y</code></td><td>None</td></tr>
    <tr><td><strong>Exponential <code>y = ab<sup>x</sup></code> (Q1a!)</strong></td><td><code>Y = A + Bx</code></td><td><code>x</code> (raw), <code>Y = log<sub>10</sub> y</code></td><td><code>a = 10<sup>A</sup>, b = 10<sup>B</sup></code></td></tr>
    <tr><td>Power law <code>y = ax<sup>b</sup></code></td><td><code>Y = A + bX</code></td><td><code>X = log<sub>10</sub> x</code>, <code>Y = log<sub>10</sub> y</code></td><td><code>a = 10<sup>A</sup></code> (<code>b</code> directly!)</td></tr>
  </tbody>
</table></div>
<div class="warn"><span class="tag w">Three Major Lecture Note Typos in Sec. 4.3 &amp; 4.5!</span>
<ul>
  <li><strong>Sec. 4.5 Exponential Example (<code>y = ab<sup>x</sup></code>, Tutorial Q5):</strong> For <code>y = 2.0</code>, the note misprints <code>log<sub>10</sub>(2.0) = 0.310</code> instead of <code>0.30103</code> (transposed digits <code>01 → 10</code>!), producing <code>a = 3.2814, b = 0.9499</code> instead of the exact 5 s.f. <strong><code>a = 3.2514, b = 0.95042</code></strong>!</li>
  <li><strong>Sec. 4.3 Quadratic Example (Feb 2026 Q1a &amp; CA2 Table 1):</strong> In row <code>x = 0.15, y = 1.004</code>, the note misprints <code>y<sub>i</sub>x<sub>i</sub> = 1.1506</code> instead of <code>0.1506</code> (+1.0 error!), then prints the column total as <code>3.28901</code>, and then plugs <code>3.82901</code> into equation (2)! That +1.0 error produces <code>P₂(x) = −40.3242x² + 33.025x − 2.90469</code> (used in CA2 MCQs!) instead of the true <strong><code>P₂(x) = 1.0113 − 0.32570x + 1.1473x²</code></strong>.</li>
  <li><strong>Sec. 4.3 Straight Line Example (<code>x = 1..10</code>):</strong> Row <code>x = 7, y = 10.1</code> prints <code>x<sub>i</sub>y<sub>i</sub> = 70.1</code> instead of <code>70.7</code>, though the column sum <code>572.4</code> uses the correct <code>70.7</code>!</li>
</ul></div>`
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
  <li><strong>Stopping at <code>A</code> and <code>B</code> and forgetting to compute <code>a = 10<sup>A</sup>, b = 10<sup>B</sup></code>!</strong> You lose the final accuracy &amp; model marks immediately if you report <code>y = 0.51206 (0.022086)<sup>x</sup></code> instead of back-transforming!</li>
  <li><strong>Mixing up <code>log<sub>10</sub></code> and <code>ln</code>!</strong> If you take <code>ln y</code> in the table, you MUST back-transform with <code>e<sup>A</sup></code> and <code>e<sup>B</sup></code> — NEVER mix <code>ln</code> with <code>10<sup>A</sup></code> or <code>log<sub>10</sub></code> with <code>e<sup>A</sup></code>! Stick to <code>log<sub>10</sub></code> and <code>10<sup>(·)</sup></code> throughout so your table matches Prof. Muka's.</li>
  <li><strong>Taking the log of <code>x</code> for an exponential curve <code>y = ab<sup>x</sup></code>!</strong> Only take <code>log<sub>10</sub> x</code> for a <em>power</em> curve <code>y = ax<sup>b</sup></code>. For <code>y = ab<sup>x</sup></code>, <code>x</code> stays untouched!</li>
  <li><strong>Dropping a negative sign on <code>log<sub>10</sub>(y)</code> when <code>0 &lt; y &lt; 1</code>.</strong> In Tutorial Q5, <code>y = 0.97 &lt; 1</code> gives <code>Y = −0.013228</code> (NEGATIVE!), so <code>xY = −0.26457</code> MUST be subtracted from the sum!</li>
  <li><strong>Confusing <code>∑(x<sub>i</sub>²)</code> with <code>(∑x<sub>i</sub>)²</code>.</strong> In Tutorial Q5, <code>∑x² = 725</code> while <code>(∑x)² = 51² = 2601</code> — totally different numbers!</li>
  <li><strong>Arithmetic slips in the summation table.</strong> Check every product twice (remember Prof. Muka's own <code>0.15 × 1.004 = 1.1506</code> typo in Sec. 4.3!).</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>Curve fitting (<strong>Topic N5</strong>) and polynomial interpolation (<strong>Topic N6</strong>) are the two halves of Approximation Theory (Sec. 4.0) — and together they form <strong>Compulsory Exam Q1 (25 Marks)</strong>! The critical contrast: <em>Least Squares</em> fits a low-degree or exponential trend through many noisy points without necessarily touching any point, whereas <em>Interpolation</em> forces a polynomial to pass <strong>exactly</strong> through every given point. Solving the 2×2 or 3×3 normal equations also uses basic linear system skills connected to <strong>Topic N4</strong>.</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p><strong>Compulsory Exam Q1(a) Checklist (~12–13 Marks):</strong></p>
<ol class="steps">
  <li>Write the exact linearization derivation: <code>y = ab<sup>x</sup> ⇒ log<sub>10</sub> y = log<sub>10</sub> a + x log<sub>10</sub> b ⇒ Y = A + Bx</code>, defining <code>Y, A, B</code> clearly.</li>
  <li>State the 2×2 normal equations <code>nA + B∑x = ∑Y</code> and <code>A∑x + B∑x² = ∑xY</code>.</li>
  <li>Present a clean 5-column table (<code>x, y, Y, x², xY</code>) with a bold bottom Total row.</li>
  <li>Show the algebraic elimination to find <code>A</code> and <code>B</code>, then explicitly write <code>a = 10<sup>A</sup></code> and <code>b = 10<sup>B</sup></code> to <strong>5 s.f. symmetric rounding</strong>, and box the final equation <code>y = a·b<sup>x</sup></code>.</li>
  <li>For Q1(a)(ii), substitute the requested <code>x</code> value into <code>y = a·b<sup>x</sup></code>, sanity-check that the predicted <code>y</code> looks reasonable compared to neighboring table values, and report to <strong>5 s.f.</strong>!</li>
</ol>`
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
      html: `Through any <code>n + 1</code> distinct data points <code>(x₀, y₀), …, (x<sub>n</sub>, y<sub>n</sub>)</code> passes <strong>one unique polynomial <code>P<sub>n</sub>(x)</code> of degree at most <code>n</code></strong> — <strong>Newton's Divided Difference</strong> builds it progressively from a triangular difference table (ideal for adding points), while <strong>Lagrange Interpolation</strong> builds it directly from <code>0/1</code> switch polynomials <code>L<sub>k</sub>(x)</code> (ideal for evaluating at one target <code>x</code>), and BOTH algebraically produce the <em>exact same polynomial</em>!`
    },
    {
      h: 'Why it exists',
      html: `<p>Suppose you only know a function's values at a few tabulated points — say <code>f(0), f(0.6), f(0.9)</code> — and need to estimate <code>f(0.45)</code> or <code>f(0.045)</code> in between, OR you need a simple polynomial surrogate that you can easily differentiate and integrate (which is literally how Topics N7 and N8 derive their differentiation and integration formulas!). By the <strong>Weierstrass Approximation Theorem</strong>, any continuous function on a closed interval <code>[a, b]</code> can be approximated arbitrarily closely by a polynomial.</p>
<div class="ok"><strong>DOUBLE EXAM VALUE:</strong> This topic appears in TWO places on the 2026/2027 exam blueprint:
<ul>
  <li><strong>Compulsory Question 1(b) (~12 Marks):</strong> Construct <strong>Newton's Divided Difference interpolating polynomial <code>P₂(x)</code></strong> of degree 2 and evaluate <code>P₂(x*)</code>!</li>
  <li><strong>Optional Question 4(c):</strong> Construct a <strong>Lagrange interpolating polynomial</strong> of degree ≤ 2!</li>
</ul></div>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Suppose three friends at different street addresses (<code>x₀, x₁, x₂</code>) report three exact heights (<code>y₀, y₁, y₂</code>), and you want the unique smooth parabolic roof passing straight through all three heights:</p>
<ul>
  <li><strong>Lagrange Interpolation (three dimmer switches):</strong> Build three special basis curves <code>L₀(x), L₁(x), L₂(x)</code>. Curve <code>L₀</code> equals <code>1</code> at house 0 and <code>0</code> at houses 1 and 2; <code>L₁</code> equals <code>1</code> at house 1 and <code>0</code> at the others; <code>L₂</code> equals <code>1</code> at house 2 and <code>0</code> at the others. Multiply each switch by its house height and add them up: <code>P₂(x) = y₀L₀(x) + y₁L₁(x) + y₂L₂(x)</code>!</li>
  <li><strong>Newton's Divided Difference (telescoping corrections):</strong> Start with a flat roof at height <code>y₀</code>. Add a tilted line term <code>f[x₀, x₁](x − x₀)</code> so it hits house 1 without disturbing house 0 (since <code>x − x₀ = 0</code> at <code>x₀</code>!). Then add a curved parabola term <code>f[x₀, x₁, x₂](x − x₀)(x − x₁)</code> so it hits house 2 without disturbing houses 0 or 1!</li>
</ul>`
    },
    {
      kind: 'def',
      h: 'Core theorems & formulas (Lecture Note Sec. 4.6.1 – 4.6.4)',
      html: `<p><strong>Weierstrass Approximation Theorem (Sec. 4.6.1):</strong> Suppose <code>f</code> is defined and continuous on <code>[a, b]</code>. For every <code>ε &gt; 0</code>, there exists a polynomial <code>P(x)</code> defined on <code>[a, b]</code> such that <code>|f(x) − P(x)| &lt; ε</code> for all <code>x ∈ [a, b]</code>.</p>
<p><strong>Uniqueness Theorem (Sec. 4.6.2):</strong> If <code>x₀, x₁, …, x<sub>n</sub></code> are <code>n + 1</code> distinct numbers and <code>f</code> is given at these nodes, there exists a <strong>unique</strong> polynomial <code>P<sub>n</sub>(x)</code> of degree at most <code>n</code> such that <code>P<sub>n</sub>(x<sub>k</sub>) = f(x<sub>k</sub>)</code> for all <code>k = 0, 1, …, n</code>.</p>
<p><strong>Lagrange Interpolating Polynomial (Sec. 4.6.2):</strong></p>
<div class="callout"><code>P<sub>n</sub>(x) = ∑<sub>k=0</sub><sup>n</sup> f(x<sub>k</sub>) L<sub>n,k</sub>(x)</code>, &nbsp; where &nbsp; <code>L<sub>n,k</sub>(x) = ∏<sub>j=0, j≠k</sub><sup>n</sup> (x − x<sub>j</sub>) / (x<sub>k</sub> − x<sub>j</sub>)</code><br>
<strong>Degree 2 (3 nodes <code>x₀, x₁, x₂</code> — Exam Q4c!):</strong><br>
<code>L₀(x) = (x − x₁)(x − x₂) / [(x₀ − x₁)(x₀ − x₂)]</code><br>
<code>L₁(x) = (x − x₀)(x − x₂) / [(x₁ − x₀)(x₁ − x₂)]</code><br>
<code>L₂(x) = (x − x₀)(x − x₁) / [(x₂ − x₀)(x₂ − x₁)]</code><br>
<code>P₂(x) = f(x₀)L₀(x) + f(x₁)L₁(x) + f(x₂)L₂(x)</code> &nbsp; (Sanity check: <code>L₀(x) + L₁(x) + L₂(x) ≡ 1</code> ALWAYS!)</div>
<p><strong>Newton's Divided Difference Interpolating Polynomial (Sec. 4.6.4 Eq. 4.3 — COMPULSORY Q1b!):</strong></p>
<div class="callout">Zeroth: &nbsp; <code>f[x<sub>i</sub>] = f(x<sub>i</sub>)</code><br>
First: &nbsp; <code>f[x<sub>i</sub>, x<sub>i+1</sub>] = ( f[x<sub>i+1</sub>] − f[x<sub>i</sub>] ) / ( x<sub>i+1</sub> − x<sub>i</sub> )</code><br>
k-th: &nbsp; <code>f[x<sub>i</sub>, …, x<sub>i+k</sub>] = ( f[x<sub>i+1</sub>, …, x<sub>i+k</sub>] − f[x<sub>i</sub>, …, x<sub>i+k−1</sub>] ) / ( x<sub>i+k</sub> − x<sub>i</sub> )</code><br><br>
<strong>Degree-2 Newton Polynomial (COMPULSORY Q1b!):</strong><br>
<code>P₂(x) = f[x₀] + f[x₀, x₁](x − x₀) + f[x₀, x₁, x₂](x − x₀)(x − x₁)</code></div>
<p><strong>Interpolation Error Formula (Sec. 4.6.3):</strong> <code>f(x) − P<sub>n</sub>(x) = [ f<sup>(n+1)</sup>(ξ(x)) / (n + 1)! ] · (x − x₀)(x − x₁)…(x − x<sub>n</sub>)</code> for some <code>ξ(x)</code> in the smallest interval containing <code>x₀, …, x<sub>n</sub></code> and <code>x</code>.</p>`
    },
    {
      h: 'How it works: divided difference table layout, equal-spacing Newton Forward form & Lagrange tricks',
      html: `<h4>1. Reading the Divided Difference Table (COMPULSORY Q1b!)</h4>
<p>Always draw the table with columns <code>x<sub>i</sub></code>, <code>f[x<sub>i</sub>]</code>, <code>1st DD</code>, <code>2nd DD</code>. The coefficients of <code>P₂(x)</code> are the <strong>TOP DIAGONAL</strong> (starred below):</p>
<div class="diagram">  x_i     f[x_i]           1st Divided Diff                      2nd Divided Diff
─────────────────────────────────────────────────────────────────────────────────────────────────────
  x₀      f[x₀] ★
                           f[x₀,x₁] = (f[x₁]−f[x₀])/(x₁−x₀) ★
  x₁      f[x₁]                                                  f[x₀,x₁,x₂] = (f[x₁,x₂]−f[x₀,x₁])/(x₂−x₀) ★
                           f[x₁,x₂] = (f[x₂]−f[x₁])/(x₂−x₁)
  x₂      f[x₂]

WATCH THE DENOMINATOR IN COLUMN 2: it is (x₂ − x₀), NOT (x₂ − x₁) and NOT (x₁ − x₀)!</div>
<p><strong>Why is the 2nd divided difference denominator <code>(x₂ − x₀)</code>?</strong> In general, for <code>f[x<sub>i</sub>, …, x<sub>i+k</sub>]</code>, you ALWAYS subtract the <strong>outermost nodes</strong> — the LAST node minus the FIRST node inside the bracket: <code>x<sub>i+k</sub> − x<sub>i</sub></code>!</p>

<h4>2. Special Case: Equally Spaced Nodes — Newton Forward Difference Formula (Sec. 4.6.4 Eq. 4.4–4.6)</h4>
<p>When nodes have constant spacing <code>h = x<sub>i+1</sub> − x<sub>i</sub></code>, define <code>s = (x − x₀) / h</code> (so <code>x = x₀ + sh</code>). Then <code>f[x₀, …, x<sub>k</sub>] = Δ<sup>k</sup>f(x₀) / (k! h<sup>k</sup>)</code> (Eq. 4.5), and Newton's formula simplifies to:</p>
<div class="callout"><code>P<sub>n</sub>(x₀ + sh) = f(x₀) + ∑<sub>k=1</sub><sup>n</sup> C(s, k) Δ<sup>k</sup>f(x₀)</code> &nbsp; where &nbsp; <code>C(s, k) = s(s − 1)…(s − k + 1) / k!</code></div>
<p>In exam Q1(b), the general Divided Difference table works for <strong>BOTH equally spaced AND unequally spaced nodes</strong> — so always use Divided Differences unless asked specifically for forward differences!</p>

<h4>3. Two Essential Slide Typos to Watch in Sec. 4.6.2 – 4.6.3</h4>
<div class="warn"><span class="tag w">Slide issues in Sec. 4.6.2 &amp; 4.6.3</span>
<ul>
  <li><strong>Sec. 4.6.3 Error Formula:</strong> Misprints a PLUS sign <code>+ (x − x₀)…(x − x<sub>n</sub>)</code> instead of MULTIPLICATION <code>× (x − x₀)…(x − x<sub>n</sub>)</code>! Remember: at every node <code>x = x<sub>k</sub></code>, the error MUST vanish to zero, which only happens because it is a product!</li>
  <li><strong>Sec. 4.6.2 Worked Example (<code>f(x) = 1/x</code> at <code>2, 2.5, 4</code>):</strong> The printed algebra drops the exponent <code>²</code> on <code>x²</code> in all three basis polynomials (printing <code>x − 6.5x + 10</code> instead of <code>x² − 6.5x + 10</code>, etc.), though the final simplified polynomial <code>P₂(x) = 0.05x² − 0.425x + 1.15</code> IS completely correct!</li>
</ul></div>`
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
  <li><strong>Using the wrong denominator in the 2nd divided difference!</strong> <code>f[x₀, x₁, x₂]</code> MUST divide by <code>(x₂ − x₀)</code> — NOT <code>(x₂ − x₁)</code>! For <code>0, 0.6, 0.9</code>, divide by <code>0.9 − 0 = 0.9</code>!</li>
  <li><strong>Reading the wrong column or diagonal in Newton's table.</strong> Multiply <code>f[x₀, x₁]</code> by <code>(x − x₀)</code> and <code>f[x₀, x₁, x₂]</code> by <code>(x − x₀)(x − x₁)</code> — NEVER include <code>(x − x₂)</code> in a degree-2 polynomial!</li>
  <li><strong>Skipping the <code>L₀ + L₁ + L₂ = 1</code> check in Lagrange!</strong> This 2-second addition catches 99% of sign/denominator errors in Lagrange basis polynomials before you ever touch <code>f(x<sub>k</sub>)</code>.</li>
  <li><strong>Using DEGREE mode for <code>cos x</code>, <code>sin x</code>, or <code>tan x</code>!</strong> Always switch calculator to <strong>RAD</strong> mode first.</li>
  <li><strong>Order of subtraction mismatch in Divided Differences:</strong> Always do <em>bottom minus top</em> in BOTH numerator and denominator: <code>(f[x<sub>i+1</sub>] − f[x<sub>i</sub>]) / (x<sub>i+1</sub> − x<sub>i</sub>)</code>.</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>Lagrange interpolating polynomials are the exact mathematical engine behind the next two topics! Differentiating the 2nd-degree Lagrange polynomial at <code>x₀</code> derives the <strong>3-Point Endpoint &amp; Midpoint Differentiation Formulas (Topic N7)</strong> verbatim (Sec. 5.0 Eq. 5.2–5.8). Integrating the 1st- and 2nd-degree Lagrange polynomials over <code>[a, b]</code> derives the <strong>Trapezoidal Rule and Simpson's 1/3 Rule (Topic N8)</strong> verbatim (Sec. 6.0 Eq. 6.1–6.4)!</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p><strong>Compulsory Q1(b) (Newton <code>P₂(x)</code>):</strong> Draw the full divided difference table cleanly with column headers, circle or label the top diagonal <code>f[x₀], f[x₀, x₁], f[x₀, x₁, x₂]</code>, write the formula <code>P₂(x) = f[x₀] + f[x₀, x₁](x − x₀) + f[x₀, x₁, x₂](x − x₀)(x − x₁)</code>, substitute the numbers, and then evaluate <code>P₂(x*)</code> to <strong>5 s.f. symmetric rounding</strong>. <strong>Optional Q4(c) (Lagrange deg ≤ 2):</strong> Write the symbolic formulas for <code>L₀(x), L₁(x), L₂(x)</code>, simplify or evaluate them, explicitly check <code>L₀ + L₁ + L₂ = 1</code>, and assemble <code>P₂(x) = ∑ f(x<sub>k</sub>)L<sub>k</sub>(x)</code>.</p>`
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
