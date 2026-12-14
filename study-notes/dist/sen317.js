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
      html: `To solve a system of coupled nonlinear equations <code>F(X) = 0</code>, Newton's method replaces every curved equation with its <strong>tangent plane</strong> using the <strong>Jacobian matrix <code>J(X)</code></strong> of first-order partial derivatives, solves the resulting <em>linear</em> system <code>J(X<sub>n</sub>)Y(X<sub>n</sub>) = F(X<sub>n</sub>)</code> for the correction vector <code>Y(X<sub>n</sub>)</code>, and updates <code>X<sub>n+1</sub> = X<sub>n</sub> − Y(X<sub>n</sub>)</code>.`
    },
    {
      h: 'Why it exists',
      html: `<p>In single-variable problems (Topic N2), we solved one equation <code>f(x) = 0</code> for one unknown <code>x</code>. Real engineering and scientific models almost always couple multiple variables nonlinearly: finding where a circle intersects a parabola, balancing nonlinear chemical equilibrium concentrations, solving robotics inverse kinematics, or computing steady-state voltages in a nonlinear circuit.</p>
<p>You cannot simply "solve the first equation for <code>x₂</code> and substitute" when equations involve products like <code>(1/2)x₁x₂²</code> or transcendental couplings like <code>sin(πx₁x₂) − 2x₂ − x₁ = 0</code>. Multivariate Newton's method generalizes 1D Newton-Raphson (<code>x<sub>n+1</sub> = x<sub>n</sub> − f(x<sub>n</sub>)/f'(x<sub>n</sub>)</code>) to any dimension <code>d</code>, preserving <strong>quadratic convergence</strong> near simple roots. In PAU-SEN 317, this single topic is the entire <strong>Optional Exam Q3</strong> (computing <code>X₁, X₂</code> and evaluating <code>J(X)</code> at a given point), and it was heavily tested in Feb 2026 Q5, CA 2 (Q3, Q14, Q15), and CA 1 Option B (Q4, Q6).</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Picture standing on a foggy mountain landscape trying to find the exact spot <code>(x₁, x₂)</code> where two winding ground-level contours cross simultaneously: elevation <code>f₁(x₁, x₂) = 0</code> (sea level) AND temperature <code>f₂(x₁, x₂) = 0</code> (freezing point). You cannot see the whole map from where you stand at <code>X₀</code>, so you measure:</p>
<ul>
  <li>How far off zero you currently are in both readings: the residual vector <code>F(X₀) = [f₁(X₀), f₂(X₀)]<sup>T</sup></code>.</li>
  <li>How steeply each reading changes if you step East (<code>∂/∂x₁</code>) or North (<code>∂/∂x₂</code>): that 2×2 slope grid is the <strong>Jacobian matrix <code>J(X₀)</code></strong>.</li>
</ul>
<p>Assuming both surfaces stay locally flat planes, you compute the exact step <code>−Y(X₀)</code> where both flat planes hit zero simultaneously, walk to <code>X₁ = X₀ − Y(X₀)</code>, re-measure the true slopes, and repeat. Because smooth curved surfaces look very flat near the intersection, two or three steps usually put you right on top of the root!</p>`
    },
    {
      kind: 'def',
      h: 'Core definitions & equations (Lecture Note Sec. 10.0, Eq. 10.1 – 10.3)',
      html: `<p><strong>System of Nonlinear Equations (Eq. 10.1):</strong> <code>F(X) = 0</code>, where <code>X = [x₁, x₂, …, x<sub>d</sub>]<sup>T</sup> ∈ ℝ<sup>d</sup></code> and <code>F(X) = [f₁(X), f₂(X), …, f<sub>d</sub>(X)]<sup>T</sup> ∈ ℝ<sup>d</sup></code>. When <code>d = 1</code>, this reduces to <code>f(x) = 0</code>.</p>
<p><strong>Jacobian Matrix <code>J(X)</code> (Eq. 10.3):</strong> The <code>d × d</code> matrix of all first-order partial derivatives whose <code>(i, j)</code> entry is <code>∂f<sub>i</sub> / ∂x<sub>j</sub></code> (Row <code>i</code> differentiates function <code>f<sub>i</sub></code> across all variables; Column <code>j</code> differentiates all functions with respect to <code>x<sub>j</sub></code>):</p>
<div class="diagram">          ┌ ∂f₁/∂x₁   ∂f₁/∂x₂  …  ∂f₁/∂x_d ┐
J(X)  =   │ ∂f₂/∂x₁   ∂f₂/∂x₂  …  ∂f₂/∂x_d │
          │    ⋮         ⋮      ⋱     ⋮    │
          └ ∂f_d/∂x₁  ∂f_d/∂x₂ …  ∂f_d/∂x_d ┘</div>
<p><strong>Modified Newton-Raphson Method for Systems (Eq. 10.2):</strong></p>
<p><code>X<sub>n+1</sub> = X<sub>n</sub> − J<sup>−1</sup>(X<sub>n</sub>) F(X<sub>n</sub>)</code>, &nbsp; <code>n = 0, 1, 2, …</code> (requires <code>J(X<sub>n</sub>)</code> to be nonsingular, i.e., <code>det(J(X<sub>n</sub>)) ≠ 0</code>).</p>`
    },
    {
      h: 'How it works: Prof. Muka\'s 3-step solve-without-inverting procedure & 2×2 shortcut',
      html: `<p>Notice how Prof. Muka avoids explicitly inverting <code>J(X<sub>n</sub>)</code> in Lecture Note Sec. 10.0 (equations (a), (b), (c)):</p>
<div class="callout"><strong>Prof. Muka's Canonical Iteration Form (Sec. 10.0):</strong><br>
Define the correction vector &nbsp; <code>Y(X<sub>n</sub>) = J<sup>−1</sup>(X<sub>n</sub>) F(X<sub>n</sub>)</code> &nbsp; (a)<br>
1. <strong>Solve the linear system:</strong> &nbsp; <code>J(X<sub>n</sub>) Y(X<sub>n</sub>) = F(X<sub>n</sub>)</code> &nbsp; (c)<br>
2. <strong>Update the iterate:</strong> &nbsp; <code>X<sub>n+1</sub> = X<sub>n</sub> − Y(X<sub>n</sub>)</code> &nbsp; (b)</div>
<p><strong>Why solve <code>J(X<sub>n</sub>)Y = F(X<sub>n</sub>)</code> instead of inverting <code>J</code>?</strong> For large systems (<code>d ≥ 3</code>), solving a linear system is far cheaper and numerically more accurate than computing <code>J<sup>−1</sup></code>. For the <strong>2×2 exam case</strong> (<code>d = 2</code>), solving directly by elimination/substitution OR using the 2×2 inverse formula takes under 30 seconds!</p>
<h4>Step-by-step recipe for Exam Q3 (2×2 Nonlinear System)</h4>
<ol class="steps">
  <li><strong>Rewrite BOTH equations in homogeneous form <code>f₁(x₁, x₂) = 0</code> and <code>f₂(x₁, x₂) = 0</code>:</strong> Move every constant or right-hand-side term to the left! For example, <code>x₁(1 − x₁) + 4x₂ = 12</code> MUST become <code>f₁ = x₁ − x₁² + 4x₂ − 12 = 0</code> (otherwise <code>F(X)</code> will have the wrong sign!).</li>
  <li><strong>Derive the symbolic 2×2 Jacobian <code>J(X)</code>:</strong>
    <div class="diagram">J(x₁, x₂) = ┌ ∂f₁/∂x₁   ∂f₁/∂x₂ ┐   ← Row 1 is ALWAYS f₁!
            └ ∂f₂/∂x₁   ∂f₂/∂x₂ ┘   ← Row 2 is ALWAYS f₂!</div>
    Double-check that you did NOT transpose rows and columns (Prof. Muka specifically puts the transposed matrix as a trap distractor in MCQs like CA1 Option B Q6 and CA2 Q3!).</li>
  <li><strong>At iteration <code>n = 0</code> (using <code>X₀</code>):</strong>
    <ul>
      <li>Evaluate <code>F(X₀) = [f₁(X₀), f₂(X₀)]<sup>T</sup></code>.</li>
      <li>Evaluate <code>J(X₀) = [[a, b], [c, d]]</code> and check <code>det = ad − bc ≠ 0</code>.</li>
      <li>Solve <code>J(X₀) Y(X₀) = F(X₀)</code> using either direct substitution (super fast when an entry is 0!) or the 2×2 inverse shortcut:
        <div class="callout">If <code>J = [[a, b], [c, d]]</code> and <code>F = [f₁, f₂]<sup>T</sup></code>, then <code>det = ad − bc</code> and:<br>
        <code>y₁ = (d·f₁ − b·f₂) / (ad − bc)</code>, &nbsp;&nbsp; <code>y₂ = (−c·f₁ + a·f₂) / (ad − bc)</code>.</div>
      </li>
      <li>Update: <code>X₁ = X₀ − Y(X₀)</code> (SUBTRACT <code>Y</code>! Watch the sign!).</li>
    </ul>
  </li>
  <li><strong>At iteration <code>n = 1</code> (using <code>X₁</code>):</strong> Re-evaluate BOTH <code>F(X₁)</code> and <code>J(X₁)</code> at the new point <code>X₁</code>, solve <code>J(X₁) Y(X₁) = F(X₁)</code>, and update <code>X₂ = X₁ − Y(X₁)</code>. Report to <strong>5 s.f. symmetric rounding</strong>.</li>
</ol>
<div class="warn"><span class="tag w">Three Slide/Note Typos in Sec. 10.0 &amp; 3 - System of Nonlinear Equation.pdf</span>
<ul>
  <li><strong>Lecture Note Sec. 10.0 problem statement:</strong> Prints <code>(1/2)x₁x₂² + 2x₁ − 5x₂² + 8 = 0</code> (with an accidental square on <code>5x₂²</code>), whereas the very next line in the solution AND Feb 2026 Exam Q5 correctly use <code>− 5x₂</code>.</li>
  <li><strong>Slide p. 5:</strong> Prints the bottom-right entry of <code>J(x)</code> as <code>df₂/dx₁</code> instead of <code>df₂/dx₂</code> (the actual partial derivatives on p. 6 correctly use <code>df₂/dx₂ = x₁x₂ − 5</code>).</li>
  <li><strong>Slide p. 9–10:</strong> In <code>F(X₁)</code>, prints <code>4(44/25)²</code> instead of <code>4(2/5)²</code> (though the evaluated fraction <code>884/625</code> is computed from the correct <code>2/5</code>!), and on p. 10 writes <code>X₂ = (−2/5, −44/25) − Y₁</code> with stray minus signs on <code>X₁</code> (though the final sum <code>(0.49589, 1.9834)</code> correctly uses <code>+2/5, +44/25</code>!).</li>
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
  <li><strong>Transposing the Jacobian matrix!</strong> Row 1 MUST contain the partial derivatives of <code>f₁</code> (<code>∂f₁/∂x₁, ∂f₁/∂x₂</code>), and Row 2 those of <code>f₂</code> (<code>∂f₂/∂x₁, ∂f₂/∂x₂</code>). Putting <code>∂f₂/∂x₁</code> in Row 1 Column 2 is the #1 MCQ trap in Prof. Muka's CAs!</li>
  <li><strong>Forgetting to move RHS constants to the LHS before evaluating <code>F(X)</code>.</strong> In <code>x₁(1 − x₁) + 4x₂ = 12</code>, <code>f₁(0, 0) = −12</code> (NOT <code>+12</code>!).</li>
  <li><strong>Sign error between <code>J·Y = F</code> vs <code>J·ΔX = −F</code>.</strong> Prof. Muka defines <code>J(X<sub>n</sub>) Y(X<sub>n</sub>) = +F(X<sub>n</sub>)</code> and then <strong>subtracts</strong> <code>X<sub>n+1</sub> = X<sub>n</sub> − Y(X<sub>n</sub>)</code>. If you prefer solving <code>J·ΔX = −F</code>, you MUST <strong>add</strong> <code>X<sub>n+1</sub> = X<sub>n</sub> + ΔX</code>. Never mix the two!</li>
  <li><strong>Forgetting to recompute <code>J(X₁)</code> at iteration 2.</strong> Standard Newton's method updates <em>both</em> <code>F(X<sub>n</sub>)</code> and <code>J(X<sub>n</sub>)</code> at every step — do not reuse <code>J(X₀)</code> at <code>n = 1</code>!</li>
  <li><strong>Missing the chain rule / product rule in partial derivatives.</strong> When differentiating <code>sin(πx₁x₂)</code> with respect to <code>x₁</code>, treat <code>πx₂</code> as a constant factor: derivative is <code>πx₂ cos(πx₁x₂)</code>. When differentiating <code>(1/2)x₁x₂²</code> w.r.t. <code>x₂</code>, the <code>2</code> cancels <code>1/2</code> leaving <code>x₁x₂</code>.</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>Multivariate Newton's method is the direct <code>d</code>-dimensional generalization of 1D Newton-Raphson (<strong>Topic N2</strong>): when <code>d = 1</code>, <code>J(X)</code> is the 1×1 scalar <code>[f'(x)]</code> and <code>X<sub>n+1</sub> = X<sub>n</sub> − J<sup>−1</sup>F</code> collapses straight back to <code>x<sub>n+1</sub> = x<sub>n</sub> − f(x<sub>n</sub>)/f'(x<sub>n</sub>)</code>. Every iteration of Newton's method produces a linear system <code>J(X<sub>n</sub>) Y = F(X<sub>n</sub>)</code>, linking to linear system solvers (<strong>Topic N4</strong>). The Jacobian matrix <code>∂f/∂y</code> also reappears in <strong>Topic N9</strong> when linearizing nonlinear ODE systems (Eq. 7.2) to analyze stability!</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p><strong>Exam Q3 is dedicated exclusively to 2×2 Nonlinear Systems:</strong> (a) compute <code>X₁</code> and <code>X₂</code> using Newton's method from a given <code>X₀</code>, and (b) compute the Jacobian matrix <code>J(X)</code> at a specified point. To guarantee full marks: (1) rewrite both equations as <code>f₁ = 0, f₂ = 0</code>; (2) write out each of the four partial derivatives individually before assembling <code>J(X)</code>; (3) explicitly state Prof. Muka's scheme <code>J(X<sub>n</sub>)Y(X<sub>n</sub>) = F(X<sub>n</sub>)</code> and <code>X<sub>n+1</sub> = X<sub>n</sub> − Y(X<sub>n</sub>)</code>; (4) show the numerical entries of <code>F(X₀), J(X₀), Y(X₀), X₁, F(X₁), J(X₁), Y(X₁), X₂</code> clearly; and (5) round final components cleanly to <strong>5 s.f. symmetric rounding</strong>. Note: if you are fast and accurate with partial derivatives and the 2×2 inverse shortcut, Q3 is one of the fastest optional questions on the entire paper!</p>`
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
      html: `Instead of doing expensive direct elimination on a large linear system <code>Ax = B</code>, <strong>Jacobi</strong> and <strong>Gauss-Seidel</strong> isolate each diagonal variable <code>x<sub>i</sub></code> in its own equation and iterate from an initial guess <code>X<sup>(0)</sup></code>: <strong>Jacobi</strong> computes the entire new vector from old values only, while <strong>Gauss-Seidel</strong> plugs in every newly computed component immediately (usually converging twice as fast!).`
    },
    {
      h: 'Why it exists',
      html: `<p>Direct linear solvers like Gaussian elimination take <code>O(n³)</code> operations and fill sparse matrices with non-zeros, consuming massive memory when <code>n</code> reaches tens of thousands (e.g., finite-difference grids, power-grid flows, or Google PageRank). <strong>Iterative methods</strong> start from an initial approximation <code>X<sup>(0)</sup></code> (often the zero vector <code>(0, 0, …, 0)<sup>T</sup></code>) and refine it step by step using only matrix-vector arithmetic, which preserves sparsity and requires far less memory per step. They can also polish an inaccurate solution obtained from a direct method.</p>
<p>In PAU-SEN 317 (2026/2027 syllabus), Prof. Muka <strong>skipped all direct methods</strong> (Sec. 3.1–3.2: Gaussian elimination, Cramer's rule, matrix inversion) and focused exclusively on <strong>Jacobi and Gauss-Seidel</strong> (Sec. 3.3–3.4). In the confirmed exam blueprint, <strong>Exam Q4(a)</strong> asks you to write down the exact general formulas/structures of Jacobi and Gauss-Seidel, and <strong>Exam Q4(b)</strong> asks you to solve a 3×3 linear system iteratively using Jacobi's method!</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Suppose three friends — Ada (<code>x₁</code>), Bola (<code>x₂</code>), and Chidi (<code>x₃</code>) — each have a rule for adjusting their thermostat based on the other two rooms' temperatures:</p>
<ul>
  <li><strong>Jacobi (synchronized snapshot):</strong> At the top of every minute, all three read the <em>old</em> temperatures posted on the hallway board, compute their new settings independently in parallel, and only update the board together once all three are done.</li>
  <li><strong>Gauss-Seidel (live update):</strong> Ada computes her new temperature and writes it on the board immediately. Bola reads Ada's <em>brand-new</em> value (plus Chidi's old value) and updates immediately. Chidi reads both Ada's and Bola's <em>brand-new</em> values! Because fresh information propagates immediately, Gauss-Seidel usually reaches equilibrium in roughly half the rounds.</li>
</ul>
<p>And what is <strong>strict diagonal dominance</strong>? It means each person's own room setting carries more weight than the combined influence of their neighbours — guaranteeing the adjustments dampen down smoothly to a unique answer rather than oscillating wildly out of control!</p>`
    },
    {
      kind: 'def',
      h: 'Exact Prof. Muka formulas & convergence definitions (Lecture Note Sec. 3.3 – 3.4)',
      html: `<p>Consider the <code>n × n</code> linear system <code>Ax = B</code> with nonzero diagonal entries <code>a<sub>ii</sub> ≠ 0</code> for all <code>i = 1, 2, …, n</code>. Solving the <code>i</code>-th equation for <code>x<sub>i</sub></code> yields the fixed-point form <code>x<sub>i</sub> = (1/a<sub>ii</sub>)(b<sub>i</sub> − ∑<sub>j=1, j≠i</sub><sup>n</sup> a<sub>ij</sub> x<sub>j</sub>)</code> (Eq. 3.41).</p>
<div class="callout"><strong>1. Jacobi's Iterative Formula (Eq. 3.42 — MEMORIZE VERBATIM FOR Q4a!):</strong><br>
<code>x<sub>i</sub><sup>(k+1)</sup> = (1 / a<sub>ii</sub>) · ( b<sub>i</sub> − ∑<sub>j=1, j≠i</sub><sup>n</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k)</sup> )</code>, &nbsp; <code>i = 1, 2, …, n; &nbsp; k = 0, 1, 2, …</code><br><br>
<strong>2. Gauss-Seidel's Iterative Formula (Eq. 3.46 — MEMORIZE VERBATIM FOR Q4a!):</strong><br>
<code>x<sub>i</sub><sup>(k+1)</sup> = (1 / a<sub>ii</sub>) · ( b<sub>i</sub> − ∑<sub>j=1</sub><sup>i−1</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k+1)</sup> − ∑<sub>j=i+1</sub><sup>n</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k)</sup> )</code>, &nbsp; <code>i = 1, 2, …, n; &nbsp; k = 0, 1, 2, …</code></div>
<p><strong>Matrix Splitting <code>A = D + L + U</code>:</strong> Split coefficient matrix <code>A</code> into its diagonal matrix <code>D</code>, strictly lower-triangular matrix <code>L</code>, and strictly upper-triangular matrix <code>U</code>:</p>
<ul>
  <li><strong>Jacobi matrix form (Eq. 3.45):</strong> <code>X<sup>(k+1)</sup> = −D<sup>−1</sup>(L + U) X<sup>(k)</sup> + D<sup>−1</sup> B = Q<sub>J</sub> X<sup>(k)</sup> + C<sub>J</sub></code>.</li>
  <li><strong>Gauss-Seidel matrix form (Eq. 3.50):</strong> <code>X<sup>(k+1)</sup> = −(D + L)<sup>−1</sup> U X<sup>(k)</sup> + (D + L)<sup>−1</sup> B = Q<sub>GS</sub> X<sup>(k)</sup> + C<sub>GS</sub></code>.</li>
</ul>
<p><strong>Stationary Iterative Convergence Theorem (Sec. 3.4 Theorem 1):</strong> A stationary iterative method <code>X<sup>(k+1)</sup> = Q X<sup>(k)</sup> + C</code> converges for an arbitrary initial guess <code>X<sup>(0)</sup></code> <strong>if and only if</strong> the spectral radius <code>ρ(Q) &lt; 1</code> (where <code>ρ(Q) = max<sub>i</sub> |λ<sub>i</sub>(Q)|</code>). A practical sufficient condition is <code>‖Q‖ &lt; 1</code> for any consistent matrix norm.</p>
<p><strong>Strict Diagonal Dominance (Sec. 3.4 Eq. 3.61):</strong> Matrix <code>A = (a<sub>ij</sub>)</code> is <strong>strictly diagonally dominant</strong> if for every row <code>i = 1, 2, …, n</code>:</p>
<div class="callout"><code>|a<sub>ii</sub>| &gt; ∑<sub>j=1, j≠i</sub><sup>n</sup> |a<sub>ij</sub>|</code> &nbsp; (i.e., magnitude of diagonal entry strictly exceeds the sum of magnitudes of all other entries in that row).</div>
<p>Strict diagonal dominance implies <code>‖Q<sub>J</sub>‖<sub>∞</sub> = max<sub>i</sub> (∑<sub>j≠i</sub> |a<sub>ij</sub>| / |a<sub>ii</sub>|) &lt; 1</code>, which <strong>guarantees convergence of BOTH Jacobi and Gauss-Seidel</strong> for any starting vector <code>X<sup>(0)</sup></code>!</p>`
    },
    {
      h: 'How it works: checking diagonal dominance, row rearrangement & comparing Jacobi vs Gauss-Seidel',
      html: `<h4>1. The Row Rearrangement Rule (and when NOT to swap!)</h4>
<p>Before iterating, check every row for strict diagonal dominance <code>|a<sub>ii</sub>| &gt; ∑<sub>j≠i</sub> |a<sub>ij</sub>|</code>:</p>
<ul>
  <li><strong>If the system is NOT diagonally dominant, can you reorder the equations?</strong> Swapping two entire rows (equations) does NOT change the solution of <code>Ax = B</code>, and often turns a diverging system into a strictly diagonally dominant one! Example from Lecture Note Sec. 3.3.2 Ex. 1:
    <br>Original: <code>x₁ + 9x₂ − 2x₃ = 36</code>; <code>2x₁ − x₂ + 8x₃ = 121</code>; <code>6x₁ + x₂ + x₃ = 107</code> (diagonals 1, −1, 1 — diverges!).
    <br>Rearranged (put Row 3 first, Row 1 second, Row 2 third):
    <br>Row 1: <code><strong>6</strong>x₁ + x₂ + x₃ = 107</code> (<code>|6| &gt; |1| + |1| = 2</code> ✓)
    <br>Row 2: <code>x₁ + <strong>9</strong>x₂ − 2x₃ = 36</code> (<code>|9| &gt; |1| + |−2| = 3</code> ✓)
    <br>Row 3: <code>2x₁ − x₂ + <strong>8</strong>x₃ = 121</code> (<code>|8| &gt; |2| + |−1| = 3</code> ✓) → converges rapidly to <code>(15, 5, 12)</code>!</li>
  <li><strong>CRITICAL EXAM EXCEPTION:</strong> If the exam or CA explicitly writes <em>"Do not swap any of the rows"</em> (like <strong>CA 1 2025/2026</strong> and <strong>Tutorial Q3–Q4</strong>!), OBEY THE INSTRUCTION! Perform the exact requested iterations on the equations in their given order even if the numbers diverge!</li>
</ul>

<h4>2. Visual Data-Flow Difference: Jacobi vs Gauss-Seidel (3×3 System)</h4>
<div class="diagram">Given isolated equations:
  x₁ = (b₁ − a₁₂ x₂ − a₁₃ x₃) / a₁₁
  x₂ = (b₂ − a₂₁ x₁ − a₂₃ x₃) / a₂₂
  x₃ = (b₃ − a₃₁ x₁ − a₃₂ x₂) / a₃₃

JACOBI (Iteration k+1):                   GAUSS-SEIDEL (Iteration k+1):
  x₁^(k+1) uses (x₂^(k),  x₃^(k))           x₁^(k+1) uses (x₂^(k),   x₃^(k))
  x₂^(k+1) uses (x₁^(k),  x₃^(k))           x₂^(k+1) uses (x₁^(k+1), x₃^(k))   ← NEW x₁!
  x₃^(k+1) uses (x₁^(k),  x₂^(k))           x₃^(k+1) uses (x₁^(k+1), x₂^(k+1)) ← NEW x₁, x₂!</div>
<p><strong>Speed comparison (Sec. 3.3.2):</strong> When Gauss-Seidel converges, it typically converges roughly <strong>twice as fast</strong> as Jacobi. However, as Prof. Muka explicitly warns in Sec. 3.3.2, <em>"occasions arise where Gauss-Seidel diverges while Jacobi converges"</em> (and vice versa) when a matrix is NOT strictly diagonally dominant — so strict diagonal dominance is a <em>sufficient</em> condition, not a necessary one.</p>`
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
  <li><strong>Mixing up the summation indices in Q4(a) formulas!</strong> In <strong>Jacobi</strong>, there is ONE sum: <code>∑<sub>j=1, j≠i</sub><sup>n</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k)</sup></code> (do NOT omit <code>j ≠ i</code>!). In <strong>Gauss-Seidel</strong>, there are TWO sums: <code>∑<sub>j=1</sub><sup>i−1</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k+1)</sup></code> (new iterate!) and <code>∑<sub>j=i+1</sub><sup>n</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k)</sup></code> (old iterate!). CA1 Q14 literally tests whether you notice the superscripts <code>(k+1)</code> vs <code>(k)</code> being swapped in option (c)!</li>
  <li><strong>Accidentally doing Gauss-Seidel when Q4(b) asks for Jacobi!</strong> Under exam stress it is very easy to plug your freshly computed <code>x₁<sup>(1)</sup></code> into <code>x₂<sup>(1)</sup></code>. For Jacobi, draw a bold horizontal line between iterations and ONLY read inputs from the row ABOVE the line!</li>
  <li><strong>Sign flip when moving terms to the RHS or dividing by a negative diagonal <code>a<sub>ii</sub></code>.</strong> For <code>x₁ − 2x₂ − 3x₃ = 6</code>, write <code>−3x₃ = 6 − x₁ + 2x₂</code> first, then divide every term by <code>−3</code> to get <code>x₃ = (−6 + x₁ − 2x₂)/3</code>.</li>
  <li><strong>Swapping rows when told "Do not swap rows", OR forgetting to swap rows when diagonal dominance fails and no restriction is given.</strong> Always read the prompt carefully!</li>
  <li><strong>Forgetting the absolute value on negative exact solutions in <code>E<sub>r</sub></code>.</strong> In Feb 2025 Q3(c), <code>x₃ = −5</code>, so <code>|x₃| = +5</code> — relative error is ALWAYS non-negative!</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>Jacobi and Gauss-Seidel are multivariate <strong>fixed-point iterations</strong> (linking back to Topic N2). Computing component-wise <code>E<sub>a</sub></code> and <code>E<sub>r</sub></code> directly reinforces <strong>Topic N1</strong>. Together with <strong>Lagrange Interpolation (Topic N6)</strong>, Jacobi and Gauss-Seidel form <strong>Optional Exam Q4</strong> — one of the most mechanical, high-scoring optional questions on the exam paper.</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p><strong>Exam Q4(a) &amp; Q4(b) blueprint:</strong></p>
<ul>
  <li><strong>Q4(a):</strong> Write the exact component-wise summation formulas for BOTH Jacobi and Gauss-Seidel (include the index ranges <code>i = 1, 2, …, n</code>, <code>k = 0, 1, 2, …</code>, and state <code>a<sub>ii</sub> ≠ 0</code>). Bonus safety: also note the matrix forms <code>X<sup>(k+1)</sup> = −D<sup>−1</sup>(L+U)X<sup>(k)</sup> + D<sup>−1</sup>B</code> and <code>X<sup>(k+1)</sup> = −(D+L)<sup>−1</sup>UX<sup>(k)</sup> + (D+L)<sup>−1</sup>B</code>.</li>
  <li><strong>Q4(b):</strong> Solve the given 3×3 system using Jacobi's method for the requested number of iterations. Check strict diagonal dominance first (rearrange rows only if needed AND not forbidden), write the three isolated equations clearly, show every substitution in a clean table, and round all reported values to <strong>5 s.f. symmetric rounding</strong>.</li>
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
