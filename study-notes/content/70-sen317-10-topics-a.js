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
