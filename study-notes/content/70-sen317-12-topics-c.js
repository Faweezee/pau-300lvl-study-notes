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
