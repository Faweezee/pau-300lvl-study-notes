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
      html: `<strong>Numerical analysis</strong> replaces unsolved continuous calculus and algebra problems with finite, step-by-step arithmetic algorithms — and because every computer or calculator only holds a finite number of digits, <strong>quantifying and controlling error</strong> is not an afterthought; it is half the subject.`
    },
    {
      h: 'Why it exists',
      html: `<p>In engineering, physics, and software engineering, most real-world equations cannot be solved in closed form. You cannot isolate <code>x</code> algebraically in <code>x<sup>x</sup> + 2x − 6 = 0</code> or <code>3x − e<sup>x</sup> = 0</code>; you cannot find an elementary antiderivative for <code>e<sup>−x²</sup></code>; and almost no nonlinear ordinary differential equation has a neat textbook formula. Even when an exact formula exists (like Cramer's rule for a 500×500 linear system), evaluating it exactly would take longer than the age of the universe.</p>
<p><strong>Numerical methods</strong> solve these continuous problems approximately using only the four basic operations (<code>+</code>, <code>−</code>, <code>×</code>, <code>÷</code>) repeated systematically in a finite number of steps. The moment we switch from exact real numbers to finite-precision approximations and truncated infinite processes, errors enter the calculation. If you do not measure those errors — or if you round carelessly mid-way — errors compound silently until your final answer is garbage. In PAU-SEN 317, Prof. Muka enforces a <strong>global precision rule</strong> across the entire exam: <em>all numerical approximations must be given to 5 significant figures (5 s.f.) using symmetric rounding unless stated otherwise</em>, and explicit <strong>Absolute Error (E<sub>a</sub>)</strong> and <strong>Relative Error (E<sub>r</sub>)</strong> calculations carry dedicated marks in Q2 and Q5.</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Imagine measuring a wooden plank with a carpenter's tape marked only in millimetres, then cutting 10 identical shelves from your measurement. Three distinct errors can happen:</p>
<ul>
  <li><strong>Inherent error:</strong> the blueprint itself was measured slightly off before you ever picked up the saw (error already present in the input data).</li>
  <li><strong>Truncation error:</strong> instead of following a smooth curved arch, you approximate the curve with three straight cuts (stopping an infinite/smooth mathematical process after finitely many steps).</li>
  <li><strong>Round-off error:</strong> your tape only reads to the nearest millimetre, so <code>42.68 mm</code> gets recorded as <code>43 mm</code> (rounding) or <code>42 mm</code> (chopping).</li>
</ul>
<p>And when you multiply length by width to get area, the small errors in both measurements combine and grow — that is <strong>error propagation</strong>. Whether a 1 mm mistake is serious depends on scale: being 1 mm off on a 10 m bridge beam is tiny (small <em>relative</em> error), while being 1 mm off on a 2 mm watch gear ruins the watch (huge <em>relative</em> error).</p>`
    },
    {
      kind: 'def',
      h: 'Core definitions (Lecture Note Sec. 1.0 – 1.9)',
      html: `<p><strong>Numerical analysis (Sec. 1.0):</strong> "A branch of Mathematics and Computer Science that creates, analyzes and implements algorithms for solving Mathematical problems numerically."</p>
<p><strong>Algorithm (Sec. 1.0):</strong> "A step-by-step procedure that produces a desired result in a finite number of steps."</p>
<p><strong>Numerical method (Sec. 1.0):</strong> "An algorithm for finding one or more numerical values."</p>
<p><strong>Significant figures (Sec. 1.2):</strong> Any of the digits <code>1, 2, 3, …</code>; zeros <em>between</em> nonzero digits are significant; zeros to the <em>left</em> of the first nonzero digit are NOT significant; trailing zeros to the <em>right of the decimal point</em> ARE significant. Trailing zeros in an integer with no decimal point (e.g. <code>5600 kg</code>) are ambiguous unless written in scientific notation (<code>5.6 × 10³</code> = 2 s.f., <code>5.60 × 10³</code> = 3 s.f., <code>5.600 × 10³</code> = 4 s.f.).</p>
<p><strong>Absolute Error (Sec. 1.6):</strong> If <code>x</code> is the exact (true) value and <code>x*</code> is its approximation, then <code>E<sub>a</sub> = |x − x*|</code>.</p>
<p><strong>Relative Error (Sec. 1.7):</strong> <code>E<sub>r</sub> = |x − x*| / |x|</code>, provided <code>x ≠ 0</code> (and <code>x</code> is not close to zero).</p>
<p><strong>Percentage Relative Error (Sec. 1.7):</strong> <code>E<sub>p</sub> = E<sub>r</sub> × 100% = (|x − x*| / |x|) × 100%</code>.</p>
<p><strong>Inherent Error (Sec. 1.8):</strong> Error already present in the statement of the problem before its solution, arising from mathematical modelling assumptions or physical measurement errors in the initial data.</p>
<p><strong>Truncation Error (Sec. 1.9):</strong> Error caused by using an approximate formula that terminates an infinite mathematical process (such as a Taylor series) after a finite number of terms.</p>
<p><strong>Round-off Error (Sec. 1.4, 1.7):</strong> Error arising because computing devices represent real (and irrational) numbers with only a finite number of digits via chopping or rounding.</p>`
    },
    {
      h: 'How it works: computer floating-point numbers, chopping vs symmetric rounding & error bounds',
      html: `<h4>1. Computer words and IEEE-754 floating-point format (Sec. 1.3)</h4>
<p>Computers store real numbers in a fixed-size unit called a <strong>computer word</strong> (typical word lengths: 16, 32, or 64 bits). A floating-point word is split into three fields: <strong>sign bit (s)</strong>, <strong>exponent / characteristic (c)</strong>, and <strong>mantissa / fraction (f)</strong>.</p>
<div class="tablewrap"><table>
  <thead><tr><th>IEEE-754 Format</th><th>Total Bits</th><th>Sign (s)</th><th>Exponent (c)</th><th>Mantissa (f)</th><th>Bias</th><th>Decimal Range &amp; Precision</th></tr></thead>
  <tbody>
    <tr><td><strong>Single Precision</strong></td><td>32 bits</td><td>1 bit</td><td>8 bits</td><td>23 bits</td><td>127</td><td>±(2 − 2<sup>−23</sup>) × 2<sup>127</sup> ≈ ±10<sup>38.53</sup> (~7 decimal digits)</td></tr>
    <tr><td><strong>Double Precision</strong></td><td>64 bits</td><td>1 bit</td><td>11 bits (0..2047)</td><td>52 bits</td><td>1023</td><td>±(2 − 2<sup>−52</sup>) × 2<sup>1023</sup> ≈ ±10<sup>308.25</sup> (16–17 decimal digits)</td></tr>
  </tbody>
</table></div>
<p>Every normalized 64-bit IEEE-754 double-precision machine number evaluates as:</p>
<div class="callout"><strong>IEEE-754 Double-Precision Formula:</strong> &nbsp; <code>x = (−1)<sup>s</sup> × 2<sup>c − 1023</sup> × (1 + f)</code></div>
<p>For normalized double precision, the smallest positive normalized number has <code>s = 0, c = 1, f = 0</code> → <code>2<sup>−1022</sup></code>; any smaller magnitude causes <strong>underflow</strong> (normally set to zero and computation continues). The largest finite number has <code>s = 0, c = 2046, f = 1 − 2<sup>−52</sup></code> → <code>2<sup>1023</sup>(2 − 2<sup>−52</sup>)</code>; any larger magnitude causes <strong>overflow</strong> (execution halts!).</p>
<div class="diagram">64-bit IEEE-754 Double-Precision Word Layout (Sec. 1.3 Example):
┌─┬───────────┬────────────────────────────────────────────────────┐
│0│10000000011│1011100100010000000000000000000000000000000000000000│
└─┴───────────┴────────────────────────────────────────────────────┘
 s   c (11b)                        f (52 bits)
=0   = 1027       = 2⁻¹ + 2⁻³ + 2⁻⁴ + 2⁻⁵ + 2⁻⁸ + 2⁻¹² = 0.722900390625
Value = (+1) × 2^(1027 − 1023) × (1 + 0.722900390625) = 16 × 1.722900390625 = 27.56640625</div>
<p>In general base <code>b</code>, a normalized floating-point number is written <code>x = ±0.d₁d₂…d<sub>k</sub>d<sub>k+1</sub>… × b<sup>e</sup></code> where <code>1/b ≤ mantissa &lt; 1</code> (so <code>d₁ ≠ 0</code>). Notice that in base 10, normalizing moves the decimal point immediately before the first nonzero digit: e.g. <code>27.5664 = 0.275664 × 10²</code>.</p>

<h4>2. Chopping vs Symmetric Rounding — and the exact relative error bounds (Sec. 1.5)</h4>
<p>To represent <code>x = ±0.d₁d₂…d<sub>k</sub>d<sub>k+1</sub>… × b<sup>e</sup></code> with a <code>k</code>-digit mantissa <code>fl(x)</code>:</p>
<ol class="steps">
  <li><strong>k-digit Chopping:</strong> Simply discard all digits <code>d<sub>k+1</sub>d<sub>k+2</sub>…</code> without changing <code>d<sub>k</sub></code>: <code>fl(x) = ±0.d₁d₂…d<sub>k</sub> × b<sup>e</sup></code>.</li>
  <li><strong>k-digit Symmetric Rounding:</strong> Choose the nearest <code>k</code>-digit normalized floating-point number to <code>x</code>:
    <ul>
      <li>If the discarded tail is <em>less than</em> half a unit in the <code>k</code>-th place (<code>d<sub>k+1</sub> &lt; 5</code>), leave <code>d<sub>k</sub></code> unchanged.</li>
      <li>If the discarded tail is <em>greater than</em> half a unit in the <code>k</code>-th place (<code>d<sub>k+1</sub> &gt; 5</code>, or <code>d<sub>k+1</sub> = 5</code> followed by any nonzero digit), increase <code>d<sub>k</sub></code> by 1.</li>
      <li><strong>Exact-half tie rule (Lecture Note Sec. 1.5 — "round-half-to-even"):</strong> If the discarded part is <em>exactly</em> half a unit in the <code>k</code>-th place (<code>d<sub>k+1</sub> = 5</code> and all following digits are zero), <em>leave <code>d<sub>k</sub></code> unaltered if it is EVEN, and increase <code>d<sub>k</sub></code> by 1 if it is ODD</em>. Example from Sec. 1.5 (to 4 s.f.): <code>27.355 → 27.36</code> (5 is odd, round up), whereas <code>27.365 → 27.36</code> (6 is even, leave unchanged)!</li>
    </ul>
  </li>
</ol>
<div class="warn"><span class="tag w">Exam &amp; CA1 Proof!</span> Students often assume "5 always rounds up" (round-half-up). In Prof. Muka's <strong>Lecture Note Sec. 1.5</strong> and <strong>2025/2026 CA 1 Q11</strong> ("Round off <code>0.067005</code> to four significant figures"), a student who selected <code>(c) 0.06701</code> was marked <strong>WRONG</strong>! Because the 4th significant digit of <code>0.067005</code> is <code>0</code> (which is <strong>even</strong>) and the discarded tail is an exact <code>5</code>, Prof. Muka's symmetric rounding (round-half-to-even) rule gives <strong><code>0.06700</code></strong> (option a). Note that whenever the discarded tail is strictly above <code>5</code> (e.g. <code>0.067006 → 0.06701</code> or <code>π = 3.1415926… → 3.1416</code>), both round-half-up and round-half-to-even produce the exact same result!</div>
<p><strong>Why computers prefer rounding over chopping (Sec. 1.5 Eq. 1.3):</strong> For a <code>k</code>-digit normalized base-<code>b</code> representation, the worst-case relative representation error is:</p>
<div class="callout"><strong>Machine Representation Relative Error Bounds (Eq. 1.3):</strong><br>
Chopping: &nbsp; <code>|x − fl(x)| / |x| ≤ b<sup>1 − k</sup></code> &nbsp; (in base 10: <code>10<sup>1 − k</sup></code>)<br>
Rounding: &nbsp; <code>|x − fl(x)| / |x| ≤ (1/2) b<sup>1 − k</sup></code> &nbsp; (in base 10: <code>0.5 × 10<sup>1 − k</sup></code>)<br>
Rounding cuts the worst-case relative error bound exactly in <strong>half</strong>!</div>
<p><strong>Accuracy definitions (Sec. 1.7 Eq. 1.5–1.6):</strong></p>
<ul>
  <li>Correct to <code>k</code> <strong>decimal places</strong>: <code>|x − x<sup>(k)</sup>| ≤ (1/2) × 10<sup>−k</sup></code>.</li>
  <li>Correct to <code>k</code> <strong>significant figures</strong>: <code>|x − x<sup>(k)</sup>| / |x| ≤ (1/2) × 10<sup>1 − k</sup></code> (note: Lecture Note Eq. 1.6 prints <code>(1/2) × 10<sup>−k</sup></code>, which is the stricter Burden &amp; Faires threshold used when saying <code>k</code> significant digits are guaranteed; know the lecture note wording!).</li>
</ul>

<h4>3. Truncation Error &amp; Taylor's Theorem (Sec. 1.9)</h4>
<p>Expanding a smooth function <code>f(x)</code> about <code>x₀</code> and stopping after <code>n</code> terms gives the degree-<code>(n − 1)</code> Taylor polynomial <code>p<sub>n−1</sub>(x)</code> plus the <strong>Lagrange remainder (truncation error)</strong>:</p>
<div class="callout"><code>f(x) = f(x₀) + (x − x₀)f'(x₀) + ((x − x₀)² / 2!) f''(x₀) + … + ((x − x₀)<sup>n−1</sup> / (n − 1)!) f<sup>(n−1)</sup>(x₀) + E<sub>T</sub>(x)</code><br>
<code>E<sub>T</sub>(x) = ((x − x₀)<sup>n</sup> / n!) f<sup>(n)</sup>(ξ)</code>, &nbsp; <code>|E<sub>T</sub>(x)| ≤ M<sub>n</sub> |x − x₀|<sup>n</sup> / n!</code> where <code>M<sub>n</sub> = max<sub>a ≤ ξ ≤ x</sub> |f<sup>(n)</sup>(ξ)|</code>.</div>
<p>If <code>h = x − x₀</code>, then <code>E<sub>T</sub>(x) = O(h<sup>n</sup>)</code> ("order <code>h<sup>n</sup></code>"). Halving the step size <code>h</code> cuts an <code>O(h)</code> error by 2, an <code>O(h²)</code> error by 4, and an <code>O(h⁴)</code> error by 16!</p>

<h4>4. Error Propagation in Arithmetic Operations (Sec. 1.10 – 1.13)</h4>
<p>Let <code>x = x* + ε<sub>x</sub></code> and <code>y = y* + ε<sub>y</sub></code>. Substituting into the four operations yields the three golden propagation rules:</p>
<div class="tablewrap"><table>
  <thead><tr><th>Operation</th><th>Error Bound Rule (Sec. 1.10–1.13)</th><th>Key Condition / Danger</th></tr></thead>
  <tbody>
    <tr><td><strong>Addition / Subtraction</strong> <code>x* ± y*</code></td><td><code>E<sub>a</sub>(x* ± y*) ≤ E<sub>a</sub>(x*) + E<sub>a</sub>(y*)</code></td><td>Absolute errors add. <strong>Catastrophic cancellation:</strong> subtracting two nearly equal numbers (<code>x ≈ y</code>) keeps <code>E<sub>a</sub></code> the same while shrinking <code>|x − y|</code>, blowing up <code>E<sub>r</sub></code>!</td></tr>
    <tr><td><strong>Multiplication</strong> <code>x* · y*</code></td><td><code>E<sub>r</sub>(x* · y*) ≤ E<sub>r</sub>(x*) + E<sub>r</sub>(y*)</code></td><td>Provided <code>E<sub>r</sub>(x*)E<sub>r</sub>(y*) ≪ 1</code> (second-order term negligible). Relative errors add!</td></tr>
    <tr><td><strong>Division</strong> <code>x* / y*</code></td><td><code>E<sub>r</sub>(x* / y*) ≤ E<sub>r</sub>(x*) + E<sub>r</sub>(y*)</code></td><td>Relative errors add; blows up if divisor <code>y ≈ 0</code>.</td></tr>
    <tr><td><strong>General multivariable</strong> <code>W(u, v, y)</code></td><td><code>ΔW<sub>max</sub> ≈ |∂W/∂u|Δu + |∂W/∂v|Δv + |∂W/∂y|Δy</code></td><td>From total differential (Sec. 1.13 Ex. 5); relative error <code>E<sub>r</sub> = ΔW<sub>max</sub> / |W|</code>.</td></tr>
  </tbody>
</table></div>
<div class="warn"><span class="tag w">Slide issues in Sec. 1.4 &amp; Sec. 1.13</span>
<ul>
  <li><strong>Sec. 1.4:</strong> The lecture note prints <code>π = 3.142857142857…</code> — that is the fraction <code>22/7</code>, NOT <code>π = 3.1415926535…</code>! Always use the calculator's <code>π</code> key (<code>3.14159…</code>), as Sec. 1.13's own example correctly does (<code>3.1415</code> chopped, <code>3.1416</code> rounded).</li>
  <li><strong>Sec. 1.13 (1/6 + 1/13 example):</strong> The note prints the max error for 4 decimal places as <code>(1/2)×10<sup>1−4</sup> = 5×10<sup>−4</sup></code>, but 4 decimal places has max error <code>(1/2)×10<sup>−4</sup> = 0.00005</code> (which the note then actually uses on the very next line!). It also divides each <code>0.00005</code> by <code>0.1667</code> and <code>0.0769</code> individually (giving <code>0.00095014</code>) instead of dividing the combined bound <code>0.00010</code> by <code>0.2436</code> (true max bound <code>0.00041051</code>).</li>
</ul></div>`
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
  <li><strong>Counting leading zeros as significant figures.</strong> In <code>0.00207</code>, the three zeros on the left only locate the decimal point; it has <strong>3 s.f.</strong> (<code>2, 0, 7</code>), NOT 5 or 6. Meanwhile, <code>0.00200</code> ALSO has <strong>3 s.f.</strong> (trailing zeros after a decimal point ARE significant).</li>
  <li><strong>Confusing 5 significant figures (5 s.f.) with 5 decimal places (5 d.p.).</strong> <code>0.0045612</code> is 5 s.f. (7 d.p.); <code>123.46</code> is 5 s.f. (2 d.p.). Always check which one the exam asks — PAU-SEN 317's 2026 global rule is <strong>5 significant figures</strong>!</li>
  <li><strong>Dividing by <code>x*</code> instead of <code>|x|</code> in Relative Error.</strong> <code>E<sub>r</sub> = |x − x*| / |x|</code> — the exact value <code>|x|</code> goes in the denominator, NOT the approximation <code>x*</code> (tested directly in CA1 Q13!).</li>
  <li><strong>Forgetting absolute value bars in <code>ΔW<sub>max</sub></code>.</strong> When <code>∂W/∂y = −21</code>, you MUST take <code>|−21| = +21</code> so errors add up to the worst case rather than cancelling!</li>
  <li><strong>Using degree mode in Taylor series or trig functions.</strong> Taylor expansions like <code>sin x = x − x³/6 + …</code> ONLY hold when <code>x</code> is in <strong>radians</strong>.</li>
  <li><strong>Forgetting to chop the result of an arithmetic operation</strong> in <code>k</code>-digit floating-point arithmetic (<code>0.71428 + 0.33333 = 1.04761 → 1.0476</code>).</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>Topic N1 is the foundation beneath every other topic in PAU-SEN 317. The <strong>5 s.f. symmetric rounding rule</strong> governs every final answer in Q1–Q5. <strong>Absolute error <code>E<sub>a</sub></code></strong> is explicitly examined in <strong>Q2(a)(ii)</strong> (Euler's method in N9) and <strong>Q5(a)</strong> (3-point differentiation in N7). <strong>Relative error <code>E<sub>r</sub></code></strong> is explicitly examined in <strong>Q5(b)(ii)</strong> (Trapezoidal/Simpson's integration in N8) and Gauss-Seidel (N4). <strong>Taylor series truncation error <code>O(h<sup>n</sup>)</code></strong> directly derives Newton-Raphson (N2), 3-point differentiation (N7), Simpson's rule (N8), and Euler/Runge-Kutta methods (N9).</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p>Expect <strong>definitions</strong> of Absolute Error and Relative Error (as in Feb 2025 Q3a — write both the verbal sentence AND the exact symbolic formula including the condition <code>x ≠ 0</code> for <code>E<sub>r</sub></code>). In every computational question (Q1–Q5), keep <strong>7–8 digits internally</strong> on your calculator (or use the calculator's <code>ANS</code>/memory keys) and round cleanly to <strong>5 s.f. using symmetric rounding</strong> when reporting final values so intermediate round-off does not drift your 5th digit. Whenever computing <code>E<sub>a</sub></code> or <code>E<sub>r</sub></code> in Q2 or Q5, write the formula first, substitute exact and approximate values, and state the final error to 5 s.f.</p>`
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
      html: `To solve <code>f(x) = 0</code> when algebra fails, you either <strong>trap the root inside a shrinking bracket</strong> using sign changes (<strong>Bisection</strong> and <strong>Regula-Falsi</strong> — guaranteed never to lose the root) or <strong>shoot along the tangent line</strong> from a good starting guess (<strong>Newton-Raphson</strong> — blazingly fast quadratic convergence, but can fail if <code>f'(x<sub>n</sub>) = 0</code>).`
    },
    {
      h: 'Why it exists',
      html: `<p>High-school algebra gives you the quadratic formula for degree-2 polynomials, and messy radicals for degrees 3 and 4. By the Abel–Ruffini theorem, <em>no general algebraic formula exists</em> for polynomials of degree 5 or higher (like Feb 2025 Q1b: <code>x⁵ − 4.5x⁴ + 4.55x³ + 2.675x² − 3.3x − 1.4375 = 0</code>), nor for transcendental equations mixing powers, exponentials, logarithms, and trig functions (like Feb 2026 Q3a: <code>x<sup>x</sup> + 2x − 6 = 0</code>, or CA1: <code>3x − e<sup>x</sup> = 0</code> and <code>10<sup>x</sup> + x − 4 = 0</code>).</p>
<p>Numerical root-finders replace algebraic rearrangement with an <strong>iterative sequence</strong> <code>{x<sub>n</sub>}</code> that starts from an initial bracket <code>[a, b]</code> or initial guess <code>x₀</code> and converges to the true root <code>α</code> (<code>lim<sub>n→∞</sub> x<sub>n</sub> = α</code>). In PAU-SEN 317, <strong>Regula-Falsi is explicitly mapped to Exam Q5(c)</strong>, while Bisection algorithms and Newton-Raphson appear heavily in CAs, tutorials, and Feb 2025 Q1(a)–(b).</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Suppose a buried pipe leaks somewhere along a 100 m straight road, and the soil is dry at the left end (negative sign) and wet at the right end (positive sign). You want the exact transition point where wetness hits zero:</p>
<ul>
  <li><strong>Bisection:</strong> Always dig at the exact midpoint (50 m). If it's dry, the leak is in [50, 100]; if wet, in [0, 50]. Slow and unimaginative, but 100% guaranteed to trap the leak!</li>
  <li><strong>Regula-Falsi (False Position):</strong> Notice the left end is slightly dry (−1) while the right end is flooded (+9). Instead of blindly checking the midpoint, draw a straight string from (0, −1) to (100, +9) and dig where the string crosses zero (at 10 m — much closer to the smaller value!). Keep whichever side still brackets a sign change.</li>
  <li><strong>Newton-Raphson:</strong> Stand at one spot, measure the soil moisture <em>and</em> the slope of moisture right under your feet, assume the slope continues in a straight tangent line, and jump directly to where that tangent hits zero. Usually lands right on the leak in 2–3 jumps — unless you accidentally stand on a flat hilltop (slope = 0), which fires you off to infinity!</li>
</ul>`
    },
    {
      kind: 'def',
      h: 'Core definitions & theorems (Lecture Note Sec. 2.1 – 2.12)',
      html: `<p><strong>Iteration Error (Sec. 2.2 Eq. 2.2):</strong> If <code>{x<sub>n</sub>}</code> approximates root <code>α</code> of <code>f(x) = 0</code>, the error at the <code>n</code>-th iteration is <code>E<sub>n</sub> = α − x<sub>n</sub></code>, and <code>h<sub>n</sub> = x<sub>n+1</sub> − x<sub>n</sub> = ε<sub>n</sub> − ε<sub>n+1</sub></code> approximates <code>E<sub>n</sub></code>.</p>
<p><strong>Convergence (Sec. 2.3 Eq. 2.4):</strong> An iterative process converges iff <code>lim<sub>n→∞</sub> |E<sub>n</sub>| = 0</code>.</p>
<p><strong>Order of Convergence (Sec. 2.4 Eq. 2.5–2.6):</strong> A convergent sequence has order of convergence <code>p ≥ 1</code> with asymptotic error constant <code>C &gt; 0</code> if <code>lim<sub>n→∞</sub> |E<sub>n+1</sub>| / |E<sub>n</sub>|<sup>p</sup> = C</code> (or <code>|E<sub>n+1</sub>| ≤ k|E<sub>n</sub>|<sup>p</sup></code>). When <code>p = 1</code>, convergence is <strong>linear</strong> (e.g. Bisection, with <code>C = 1/2</code>). When <code>p = 2</code>, convergence is <strong>quadratic</strong> (e.g. Newton-Raphson near a simple root — correct digits roughly double every iteration!).</p>
<p><strong>Bolzano's Theorem / Intermediate Value Theorem (Sec. 2.5.1):</strong> If <code>f(x)</code> is continuous on the closed interval <code>[a, b]</code> and <code>f(a)</code> and <code>f(b)</code> have opposite signs (i.e., <code>f(a)·f(b) &lt; 0</code>), then there exists at least one real root <code>α ∈ (a, b)</code> such that <code>f(α) = 0</code>.</p>`
    },
    {
      h: 'How it works: the three methods, derivations, algorithms & convergence comparison',
      html: `<h4>1. Bisection Method (Sec. 2.7 – 2.9)</h4>
<p><strong>Precondition:</strong> <code>f</code> continuous on <code>[a₀, b₀]</code> and <code>f(a₀)·f(b₀) &lt; 0</code>.</p>
<p>At each iteration <code>i = 0, 1, 2, …</code>, compute the midpoint:</p>
<div class="callout"><strong>Bisection Formula:</strong> &nbsp; <code>m<sub>i+1</sub> = (a<sub>i</sub> + b<sub>i</sub>) / 2</code><br>
If <code>f(a<sub>i</sub>)·f(m<sub>i+1</sub>) &lt; 0</code>, set <code>b<sub>i+1</sub> = m<sub>i+1</sub></code> (keep left half <code>[a<sub>i</sub>, m<sub>i+1</sub>]</code>).<br>
Else if <code>f(m<sub>i+1</sub>)·f(b<sub>i</sub>) &lt; 0</code>, set <code>a<sub>i+1</sub> = m<sub>i+1</sub></code> (keep right half <code>[m<sub>i+1</sub>, b<sub>i</sub>]</code>).<br>
If <code>f(m<sub>i+1</sub>) = 0</code>, stop — exact root found!</div>
<p><strong>Convergence proof (Sec. 2.8):</strong> Because the interval halves every step, <code>|E<sub>n</sub>| ≤ b<sub>n</sub> − a<sub>n</sub> = (b₀ − a₀) / 2<sup>n</sup></code>, so <code>lim<sub>n→∞</sub> |E<sub>n+1</sub>| / |E<sub>n</sub>| = 1/2</code> → <strong>linear convergence (p = 1, C = 1/2)</strong>. Advantages: guaranteed convergence, no derivatives needed, simple to program. Limitations: slow, cannot find complex roots or even-multiplicity roots that merely touch the x-axis without crossing, and fails at discontinuities (like <code>tan x</code> at <code>π/2</code>).</p>
<p><strong>Prof. Muka's Executable Bisection Algorithm (Sec. 2.9 — asked verbatim in Feb 2025 Q1a!):</strong></p>
<pre><code>Step 1: Start the program
Step 2: Define the function f(x)
Step 3: Enter the interval [a, b] in which the root lies (and tolerance ε)
Step 4: If f(a) * f(b) &lt; 0 then go to Step 5, else output error and go to Step 9
Step 5: Calculate x = (a + b) / 2
Step 6: If f(a) * f(x) &lt; 0, set b = x; otherwise if f(x) * f(b) &lt; 0, set a = x
Step 7: If |a - b| &lt; ε (or |f(x)| = 0), go to Step 8, else go to Step 5
Step 8: Print the value of x (the required root)
Step 9: Stop the program</code></pre>

<h4>2. Regula-Falsi / Method of False Position (Sec. 2.10 – 2.11 — Exam Q5c Star!)</h4>
<p><strong>Derivation (straight secant chord through <code>(a<sub>n</sub>, f(a<sub>n</sub>))</code> and <code>(b<sub>n</sub>, f(b<sub>n</sub>))</code>):</strong></p>
<p>The line joining <code>(a<sub>n</sub>, f(a<sub>n</sub>))</code> and <code>(b<sub>n</sub>, f(b<sub>n</sub>))</code> has equation <code>(y − f(a<sub>n</sub>)) / (x − a<sub>n</sub>) = (f(b<sub>n</sub>) − f(a<sub>n</sub>)) / (b<sub>n</sub> − a<sub>n</sub>)</code>. Setting <code>y = 0</code> and solving for <code>x = x<sub>n+1</sub></code> yields:</p>
<div class="callout"><strong>Regula-Falsi Subdivision Formula (MEMORIZE EXACT SIGNS!):</strong><br>
<code>x<sub>n+1</sub> = [ a<sub>n</sub>·f(b<sub>n</sub>) − b<sub>n</sub>·f(a<sub>n</sub>) ] / [ f(b<sub>n</sub>) − f(a<sub>n</sub>) ]</code> &nbsp; (equivalently <code>a<sub>n</sub> − f(a<sub>n</sub>)(b<sub>n</sub> − a<sub>n</sub>)/(f(b<sub>n</sub>) − f(a<sub>n</sub>))</code>)<br>
<strong>Bracket update (identical to Bisection!):</strong> If <code>f(a<sub>n</sub>)·f(x<sub>n+1</sub>) &lt; 0</code> → new bracket <code>[a<sub>n</sub>, x<sub>n+1</sub>]</code>; else if <code>f(x<sub>n+1</sub>)·f(b<sub>n</sub>) &lt; 0</code> → new bracket <code>[x<sub>n+1</sub>, b<sub>n</sub>]</code>.</div>
<div class="diagram">Regula-Falsi Geometry (f(a) &lt; 0, f(b) &gt; 0):
      y
      │                  • (b, f(b))
      │                 /
      │                /  secant chord
──────┼───────×───────*──────────────── x
      │      α       x₁  (where chord hits y = 0)
      │      /
      │   • (a, f(a))
      Notice: x₁ is weighted closer to whichever endpoint has smaller |f|!</div>
<div class="warn"><span class="tag w">Critical Slide Typo in Sec. 2.11!</span> Prof. Muka's Lecture Note Sec. 2.11 accidentally titles the Regula-Falsi algorithm "2.11 Algorithm for the Bisection Method", and Step 5 misprints PLUS signs: <code>x = (a f(b) + b f(a)) / (f(a) + f(b))</code>! Using PLUS signs with signed <code>f(a), f(b)</code> gives completely wrong numbers (it only works if you wrap both in absolute values: <code>(a|f(b)| + b|f(a)|) / (|f(a)| + |f(b)|)</code>). In CA 1 Q9 &amp; Option B Q12, Prof. Muka confirmed the true formula is <strong><code>(a<sub>n</sub>f(b<sub>n</sub>) − b<sub>n</sub>f(a<sub>n</sub>)) / (f(b<sub>n</sub>) − f(a<sub>n</sub>))</code></strong> with MINUS signs!</div>

<h4>3. Newton-Raphson Method (Sec. 2.12)</h4>
<p><strong>Derivation from Taylor's Theorem:</strong> Expand <code>f(x<sub>n+1</sub>)</code> around <code>x<sub>n</sub></code> and drop second- and higher-order terms:</p>
<p><code>0 = f(x<sub>n+1</sub>) ≈ f(x<sub>n</sub>) + (x<sub>n+1</sub> − x<sub>n</sub>) f'(x<sub>n</sub>)</code>. Rearranging for <code>x<sub>n+1</sub></code> gives:</p>
<div class="callout"><strong>Newton-Raphson Formula (Eq. 2.8):</strong> &nbsp; <code>x<sub>n+1</sub> = x<sub>n</sub> − f(x<sub>n</sub>) / f'(x<sub>n</sub>)</code>, &nbsp; <code>n = 0, 1, 2, …</code> &nbsp; (requires <code>f'(x<sub>n</sub>) ≠ 0</code>)</div>
<p><strong>When Newton-Raphson slows down or fails:</strong> (1) <code>f'(x<sub>n</sub>) = 0</code> (horizontal tangent — division by zero); (2) near a <strong>multiple root</strong> where <code>f(α) = f'(α) = 0</code>, convergence drops from quadratic (<code>p = 2</code>) down to linear (<code>p = 1</code>) — you will see this exact phenomenon in Feb 2025 Q1b!; (3) poor initial guess <code>x₀</code> can diverge or jump to a different root.</p>
<div class="ext"><span class="tag">Outside slides</span> <strong>Fixed-Point Iteration (<code>x = g(x)</code>):</strong> Rewriting <code>f(x) = 0</code> as <code>x = g(x)</code> and iterating <code>x<sub>n+1</sub> = g(x<sub>n</sub>)</code> converges locally when <code>|g'(α)| &lt; 1</code>. Both Newton-Raphson (<code>g(x) = x − f(x)/f'(x)</code>, where <code>g'(α) = 0</code> for simple roots!) and Jacobi/Gauss-Seidel (Topic N4, Eq. 3.41) are special cases of fixed-point iteration.</div>

<h4>Method Comparison Summary</h4>
<div class="tablewrap"><table>
  <thead><tr><th>Method</th><th>Type</th><th>Formula</th><th>Needs <code>f'(x)</code>?</th><th>Convergence</th><th>Guaranteed?</th></tr></thead>
  <tbody>
    <tr><td><strong>Bisection</strong></td><td>Bracketing</td><td><code>m = (a + b) / 2</code></td><td>No</td><td>Linear (<code>p = 1, C = 0.5</code>)</td><td>Yes (if <code>f(a)f(b) &lt; 0</code>)</td></tr>
    <tr><td><strong>Regula-Falsi</strong></td><td>Bracketing</td><td><code>(a f(b) − b f(a)) / (f(b) − f(a))</code></td><td>No</td><td>Usually faster than Bisection (can stall on one side if curved)</td><td>Yes (if <code>f(a)f(b) &lt; 0</code>)</td></tr>
    <tr><td><strong>Newton-Raphson</strong></td><td>Open</td><td><code>x<sub>n</sub> − f(x<sub>n</sub>) / f'(x<sub>n</sub>)</code></td><td>Yes</td><td>Quadratic (<code>p = 2</code>) at simple roots</td><td>No (fails if <code>f'(x<sub>n</sub>) = 0</code> or bad <code>x₀</code>)</td></tr>
  </tbody>
</table></div>`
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
  <li><strong>Forgetting <code>ln(10)</code> when differentiating <code>10<sup>x</sup></code> or <code>log<sub>10</sub>(x)</code>.</strong> <code>d/dx(10<sup>x</sup>) = 10<sup>x</sup> ln(10)</code> (NOT <code>10<sup>x</sup></code>!), and <code>d/dx(log<sub>10</sub> x) = 1 / (x ln 10)</code> (NOT <code>1/x</code>!). This single mistake ruins Tutorial Q2(c), Q2(d), Q2(f) and CA1 Q10/Q14/Q19.</li>
  <li><strong>Sign error in Regula-Falsi.</strong> Always write <code>(a·f(b) − b·f(a)) / (f(b) − f(a))</code> with MINUS signs, and immediately sanity-check that your computed <code>x<sub>n+1</sub></code> lies strictly inside <code>(a<sub>n</sub>, b<sub>n</sub>)</code>! If <code>x<sub>n+1</sub></code> lands outside <code>[a<sub>n</sub>, b<sub>n</sub>]</code>, you flipped a sign!</li>
  <li><strong>Replacing the wrong endpoint.</strong> Keep the two endpoints whose <code>f</code> values have <strong>opposite signs</strong>! Never replace <code>a</code> if <code>f(a)</code> and <code>f(x<sub>n+1</sub>)</code> have opposite signs.</li>
  <li><strong>Calculator in DEGREE mode for <code>sin x</code>, <code>cos x</code>, <code>tan x</code>.</strong> Equations like <code>x tan x + 1 = 0</code> or <code>x² − 4 sin x = 0</code> are ALWAYS in <strong>radians</strong>.</li>
  <li><strong>Not rewriting the equation into <code>f(x) = 0</code> form first.</strong> For <code>2x − log<sub>10</sub> x = 7</code>, you MUST move <code>7</code> to the left so <code>f(x) = 2x − log<sub>10</sub> x − 7 = 0</code> before evaluating <code>f(a)</code> and <code>f(b)</code>.</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>1D Newton-Raphson (<code>x<sub>n+1</sub> = x<sub>n</sub> − f(x<sub>n</sub>)/f'(x<sub>n</sub>)</code>) generalizes directly into <strong>Topic N3</strong> (Newton's method for <em>systems</em> of nonlinear equations), where <code>f'(x)</code> becomes the Jacobian matrix <code>J(X)</code> and dividing by <code>f'(x)</code> becomes multiplying by <code>J<sup>−1</sup>(X)</code>. The fixed-point perspective connects directly to <strong>Topic N4</strong> (Jacobi and Gauss-Seidel iterative linear solvers). And in Feb 2026 Q1(b), Prof. Muka even chained <strong>Topic N5</strong> (fitted polynomial <code>P₂(x)</code>) straight into <strong>Bisection</strong>!</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p><strong>Exam Q5(c) specifically targets Regula-Falsi.</strong> A full-mark Q5(c) solution MUST: (1) rewrite the equation in <code>f(x) = 0</code> form; (2) explicitly compute <code>f(a)</code> and <code>f(b)</code> and state <code>f(a)·f(b) &lt; 0</code> by Bolzano's/IVT theorem; (3) state the exact formula <code>x<sub>n+1</sub> = (a<sub>n</sub>f(b<sub>n</sub>) − b<sub>n</sub>f(a<sub>n</sub>)) / (f(b<sub>n</sub>) − f(a<sub>n</sub>))</code>; (4) show every iteration clearly in a neat table with <code>a<sub>n</sub>, b<sub>n</sub>, f(a<sub>n</sub>), f(b<sub>n</sub>), x<sub>n+1</sub>, f(x<sub>n+1</sub>)</code> and the sign decision; and (5) report final values to <strong>5 s.f. symmetric rounding</strong>. Also be ready to write the 9-step executable Bisection algorithm from memory if asked.</p>`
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
