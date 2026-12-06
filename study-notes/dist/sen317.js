/* 70-sen317-10-topics-a.js */
addTopics('sen317', [
  {
    id: 'N1',
    short: 'Errors & Rounding',
    title: 'Numerical Errors, IEEE-754 & 5 s.f. Rounding',
    meta: '1 - NUMERICAL ERROR.pdf/pptx · Lecture Note Sec. 1.0–1.13',
    difficulty: 2, exam: 'Core 2026/2027 exam topic',
    sections: [
      {
        kind: 'idea',
        html: `Computers store real numbers in a finite number of bits, so almost every calculation carries a small approximation error. In PAU-SEN 317, you must measure that error (absolute, relative, percentage), distinguish rounding from chopping, convert IEEE-754 floating-point numbers, and report every final exam answer to <strong>5 significant figures using symmetric rounding</strong>.`
      },
      {
        h: 'Why it exists',
        html: `<p>Exact analytical methods fail on most real-world engineering equations (like <code>x − cos x = 0</code> or non-elementary integrals like <code>∫ e<sup>−x²</sup> dx</code>). Numerical analysis replaces impossible exact formulas with finite, step-by-step arithmetic algorithms — but finite arithmetic introduces two unavoidable error families: <strong>round-off error</strong> (from finite storage) and <strong>truncation error</strong> (from cutting off an infinite series or process early).</p>
<p><strong>Analogy:</strong> Imagine measuring a room with a ruler that only shows centimetres. Even if you use the ruler perfectly, you can never record millimetres — that is <em>round-off error</em>. If you estimate the area of a curved bay window by pretending it is a flat rectangle, that simplification is <em>truncation error</em>.</p>`
      },
      {
        h: 'Core definitions & formulas',
        html: `<div class="def"><span class="tag d">Definition — Lecture Note Sec. 1.4</span><strong>Absolute error</strong> is the magnitude of the difference between the exact value <code>p</code> and its approximation <code>p*</code>: <code>E<sub>a</sub> = |p − p*|</code>.</div>
<div class="def"><span class="tag d">Definition — Lecture Note Sec. 1.4</span><strong>Relative error</strong> measures the error as a fraction of the exact value (for <code>p ≠ 0</code>): <code>E<sub>r</sub> = |p − p*| / |p|</code>. Multiplying by 100% gives the <strong>percentage error</strong> <code>E<sub>p</sub> = E<sub>r</sub> × 100%</code>.</div>
<div class="def"><span class="tag d">Definition — Numerical Error Slides</span><strong>Chopping (truncating) to k digits</strong> discards every digit after the <code>k</code>-th significant digit without changing the <code>k</code>-th digit. <strong>Symmetric rounding (round-half-up) to k digits</strong> adds 1 to the <code>k</code>-th digit if the <code>(k+1)</code>-th digit is <code>≥ 5</code>, and leaves it unchanged if <code>&lt; 5</code>.</div>
<table>
  <thead><tr><th>Error Type</th><th>Cause</th><th>Classic Example</th></tr></thead>
  <tbody>
    <tr><td><strong>Inherent / Data Error</strong></td><td>Inaccurate measurements or physical constants in input data</td><td>Using <code>g = 9.8</code> instead of <code>9.80665</code></td></tr>
    <tr><td><strong>Round-off Error</strong></td><td>Finite precision (chopping or rounding) in floating-point arithmetic</td><td>Storing <code>1/3</code> as <code>0.33333</code></td></tr>
    <tr><td><strong>Truncation Error</strong></td><td>Terminating an infinite series or limiting process after finitely many steps</td><td>Approximating <code>sin x ≈ x − x³/6</code></td></tr>
    <tr><td><strong>Subtractive Cancellation</strong></td><td>Subtracting two nearly equal numbers wipes out leading significant digits</td><td><code>√(x² + 1) − x</code> for large <code>x</code></td></tr>
  </tbody>
</table>
<p><strong>IEEE-754 Double Precision (64-bit)</strong> (Numerical Error handout): 1 sign bit <code>s</code>, 11-bit biased exponent <code>c</code> (bias = 1023), and 52-bit mantissa/fraction <code>f</code>. Its decimal value is:</p>
<div class="formula">x = (−1)<sup>s</sup> × 2<sup>(c − 1023)</sup> × (1 + f)</div>`
      },
      {
        h: 'Worked examples (Python-verified)',
        html: `<div class="ex"><span class="tag x">Worked Example 1 — 5 s.f. Symmetric Rounding vs Chopping (Lecture Note Sec. 1.13 &amp; CA1)</span>
<p><strong>Problem:</strong> Compute <code>√3 + √6 + √7</code> to 5 significant figures using symmetric rounding. Also round <code>0.067005</code> to 4 s.f. and chop <code>4.095325</code> to 3 decimal places.</p>
<p><strong>Solution:</strong></p>
<ol>
  <li><code>√3 = 1.7320508…</code>, <code>√6 = 2.4494897…</code>, <code>√7 = 2.6457513…</code>.</li>
  <li>Sum: <code>1.7320508 + 2.4494897 + 2.6457513 = 6.8272918…</code>.</li>
  <li>To 5 s.f. (symmetric rounding): the 5th digit is <code>2</code> and the 6th digit is <code>9 ≥ 5</code>, so round up → <strong><code>6.8273</code></strong>.</li>
  <li><code>0.067005</code> to 4 s.f.: leading zeros are NOT significant. The first 4 significant digits are <code>6, 7, 0, 0</code>; the 5th digit is <code>5 ≥ 5</code>, so symmetric rounding rounds up → <strong><code>0.06701</code></strong>.</li>
  <li><code>4.095325</code> chopped to 3 d.p.: drop everything after the 3rd decimal digit → <strong><code>4.095</code></strong>.</li>
</ol></div>
<div class="ex"><span class="tag x">Worked Example 2 — IEEE-754 Double Precision Decoding (Numerical Error Handout)</span>
<p><strong>Problem:</strong> Decode the 64-bit IEEE-754 floating-point number with sign <code>s = 0</code>, exponent bits <code>10000000011<sub>2</sub></code>, and fraction bits <code>1011100100010000…0<sub>2</sub></code>.</p>
<p><strong>Solution:</strong></p>
<ol>
  <li>Sign: <code>(−1)<sup>0</sup> = +1</code>.</li>
  <li>Biased exponent: <code>c = 2<sup>10</sup> + 2<sup>1</sup> + 2<sup>0</sup> = 1024 + 2 + 1 = 1027</code>. True exponent: <code>c − 1023 = 4</code>.</li>
  <li>Mantissa fraction: <code>f = 2<sup>−1</sup> + 2<sup>−3</sup> + 2<sup>−4</sup> + 2<sup>−5</sup> + 2<sup>−8</sup> + 2<sup>−12</sup> = 0.5 + 0.125 + 0.0625 + 0.03125 + 0.00390625 + 0.000244140625 = 0.722900390625</code>.</li>
  <li>Value: <code>+1 × 2<sup>4</sup> × (1 + 0.722900390625) = 16 × 1.722900390625 = <strong>27.56640625</strong></code> (to 5 s.f.: <code>27.566</code>).</li>
</ol></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Counting leading zeros as significant figures:</strong> In <code>0.067005</code>, the first two zeros are placeholders, NOT significant digits. Trailing zeros after a decimal point (e.g. <code>1.2000</code>) ARE significant.</li>
  <li><strong>Confusing 5 d.p. with 5 s.f.:</strong> <code>0.0041234</code> has 5 s.f. (7 d.p.), whereas <code>123.45</code> has 5 s.f. (2 d.p.). Prof. Muka's 2026/2027 exam rule is <strong>5 significant figures (5 s.f.) using symmetric rounding</strong>.</li>
  <li><strong>Rounding too early in intermediate steps:</strong> Keep full calculator precision (at least 7–8 digits) during intermediate work and round to 5 s.f. at each reported iteration/final answer.</li>
  <li><strong>Dividing by <code>p*</code> instead of <code>p</code> in relative error:</strong> Always use <code>|p − p*| / |p|</code> when the exact value <code>p</code> is given.</li>
</ul>
<p><strong>Connections:</strong> Error analysis underpins every remaining topic in PAU-SEN 317: Exam Q2 asks for the absolute error of Euler's method, Exam Q5 asks for absolute/relative error of 3-point differentiation and Trapezoidal/Simpson's integration, and every single numerical answer on the paper is graded to 5 s.f.</p>`
      },
      {
        h: 'In the exam',
        kind: 'exam',
        html: `<p>Prof. Muka tests errors both directly (defining absolute/relative error, rounding/chopping MCQs in CA1) and embedded inside larger questions (e.g. <em>"compute the absolute error using the exact value"</em> in Q2 and Q5(a), and <em>"compute the relative error"</em> in Q5(b)). Always write the formula <code>E<sub>a</sub> = |p − p*|</code> or <code>E<sub>r</sub> = |p − p*| / |p|</code> before substituting numbers, and state final answers to <strong>5 s.f. with symmetric rounding</strong>.</p>`
      }
    ],
    qa: [
      {
        type: 'Understanding',
        q: 'Distinguish between round-off error and truncation error with one example of each.',
        a: '<strong>Round-off error</strong> comes from representing numbers with a finite number of digits (e.g. storing <code>1/3</code> as <code>0.33333</code>). <strong>Truncation error</strong> comes from terminating an infinite mathematical process or Taylor series after a finite number of steps (e.g. approximating <code>e<sup>x</sup></code> by <code>1 + x + x²/2</code>).'
      },
      {
        type: 'Definition',
        q: 'Define absolute error and relative error for an approximation p* of an exact value p.',
        a: 'Absolute error: <code>E<sub>a</sub> = |p − p*|</code>. Relative error (for <code>p ≠ 0</code>): <code>E<sub>r</sub> = |p − p*| / |p|</code>.'
      },
      {
        type: 'Application',
        q: 'Round 0.067005 to 4 significant figures using symmetric rounding, and chop 4.095325 to 3 decimal places.',
        a: 'For <code>0.067005</code>, the first four significant digits are <code>6, 7, 0, 0</code>; the next digit is <code>5</code>, so symmetric rounding rounds up to <strong><code>0.06701</code></strong>. Chopping <code>4.095325</code> to 3 d.p. drops everything after the third decimal place, giving <strong><code>4.095</code></strong>.'
      },
      {
        type: 'Application',
        q: 'If p = 0.62161 and p* = 0.62140, compute both the absolute error and the relative error to 5 s.f.',
        a: '<code>E<sub>a</sub> = |0.62161 − 0.62140| = 0.00021000</code> (or <code>2.1000 × 10<sup>−4</sup></code>). <code>E<sub>r</sub> = 0.00021 / 0.62161 = 0.00033783</code> (or <code>0.033783%</code>).'
      },
      {
        type: 'Understanding',
        q: 'Why does subtracting two nearly equal floating-point numbers cause severe loss of accuracy?',
        a: 'This is <strong>subtractive cancellation</strong>: the leading identical digits cancel out, leaving only the noisy trailing digits (which carry earlier round-off errors) to be shifted up as the new leading digits — dramatically amplifying relative error.'
      },
      {
        type: 'Exam style',
        q: 'In IEEE-754 64-bit double precision, how many bits are allocated to the sign, exponent, and mantissa, and what is the exponent bias?',
        a: '1 bit for the sign <code>s</code>, 11 bits for the biased exponent <code>c</code> (with bias <strong>1023</strong>), and 52 bits for the mantissa/fraction <code>f</code>, representing <code>(−1)<sup>s</sup> × 2<sup>c−1023</sup> × (1 + f)</code>.'
      }
    ]
  },
  {
    id: 'N2',
    short: '1D Root Finding',
    title: '1D Non-linear Equations (Bisection, Regula-Falsi, Newton-Raphson)',
    meta: 'Lecture Note Sec. 2.0–2.12 · Tutorial Q1–Q2 · pq EXAM Q3(a)',
    difficulty: 2, exam: 'Core 2026/2027 exam topic',
    sections: [
      {
        kind: 'idea',
        html: `To solve <code>f(x) = 0</code> when algebra cannot isolate <code>x</code>, bracketing methods (<strong>Bisection</strong> and <strong>Regula-Falsi</strong>) trap the root between two points of opposite sign and shrink the bracket, while open methods (<strong>Newton-Raphson</strong>) slide down the tangent line for much faster quadratic convergence.`
      },
      {
        h: 'Why it exists',
        html: `<p>Polynomials of degree 5+ and transcendental equations like <code>x³ + 4x² − 10 = 0</code> or <code>e<sup>−x</sup> − x = 0</code> have no simple closed-form formula. Iterative root-finders start with a bracket <code>[a, b]</code> or initial guess <code>x<sub>0</sub></code> and generate a sequence <code>x<sub>1</sub>, x<sub>2</sub>, …</code> converging to the root <code>α</code>.</p>
<p><strong>Analogy:</strong> Finding a specific page in a thick book. <strong>Bisection</strong> always opens the book dead-centre and throws away the wrong half (guaranteed to work, steady pace). <strong>Regula-Falsi</strong> estimates roughly how far into the book the page should be based on how close the page numbers are. <strong>Newton-Raphson</strong> uses the local slope to jump almost straight to the target in a few tries — unless the slope is flat and sends you flying off the page.</p>`
      },
      {
        h: 'The three methods side by side',
        html: `<div class="def"><span class="tag d">Intermediate Value Theorem — Lecture Note Sec. 2.1</span>If <code>f</code> is continuous on <code>[a, b]</code> and <code>f(a) · f(b) &lt; 0</code> (opposite signs), then there is at least one root <code>c ∈ (a, b)</code> such that <code>f(c) = 0</code>.</div>
<table>
  <thead><tr><th>Method</th><th>Iteration Formula</th><th>Requires</th><th>Convergence</th><th>Main Risk</th></tr></thead>
  <tbody>
    <tr><td><strong>Bisection</strong></td><td><code>c = (a + b) / 2</code></td><td>Bracket <code>[a, b]</code> with <code>f(a)f(b) &lt; 0</code></td><td>Linear (halves interval each step)</td><td>Slow, needs many steps</td></tr>
    <tr><td><strong>Regula-Falsi (False Position)</strong></td><td><code>c = (a·f(b) − b·f(a)) / (f(b) − f(a))</code></td><td>Bracket <code>[a, b]</code> with <code>f(a)f(b) &lt; 0</code></td><td>Superlinear / linear (faster than Bisection)</td><td>One endpoint can stay fixed (stagnation)</td></tr>
    <tr><td><strong>Newton-Raphson</strong></td><td><code>x<sub>n+1</sub> = x<sub>n</sub> − f(x<sub>n</sub>) / f'(x<sub>n</sub>)</code></td><td>Initial guess <code>x<sub>0</sub></code> and derivative <code>f'(x)</code></td><td>Quadratic (doubles correct digits per step)</td><td>Diverges if <code>f'(x<sub>n</sub>) ≈ 0</code> or poor <code>x<sub>0</sub></code></td></tr>
  </tbody>
</table>
<p><strong>Bracket update rule (Bisection &amp; Regula-Falsi):</strong> Compute <code>f(c)</code>. If <code>f(c) = 0</code>, stop. If <code>f(a) · f(c) &lt; 0</code>, the root lies in <code>[a, c]</code> so set <code>b = c</code>; otherwise set <code>a = c</code>.</p>`
      },
      {
        h: 'Worked example — Regula-Falsi (pq EXAM Q3a, Python-verified)',
        html: `<div class="ex"><span class="tag x">Worked Example — Regula-Falsi on f(x) = x³ + 4x² − 10 on [1, 2]</span>
<p><strong>Problem:</strong> Use the Regula-Falsi method to approximate the root of <code>f(x) = x³ + 4x² − 10 = 0</code> in <code>[1, 2]</code> for 4 iterations (5 s.f.).</p>
<p><strong>Check bracket:</strong> <code>f(1) = 1 + 4 − 10 = −5 &lt; 0</code> and <code>f(2) = 8 + 16 − 10 = +14 &gt; 0</code>. Since <code>f(1)·f(2) &lt; 0</code>, a root exists in <code>[1, 2]</code>.</p>
<p>Formula: <code>c = (a·f(b) − b·f(a)) / (f(b) − f(a))</code>.</p>
<table>
  <thead><tr><th>Iter</th><th>a</th><th>b</th><th>f(a)</th><th>f(b)</th><th>c (5 s.f.)</th><th>f(c) (5 s.f.)</th><th>New Bracket</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>1.0000</td><td>2.0000</td><td>−5.0000</td><td>14.000</td><td><strong>1.2632</strong></td><td>−1.6023</td><td>[1.2632, 2]</td></tr>
    <tr><td>2</td><td>1.2632</td><td>2.0000</td><td>−1.6023</td><td>14.000</td><td><strong>1.3388</strong></td><td>−0.43036</td><td>[1.3388, 2]</td></tr>
    <tr><td>3</td><td>1.3388</td><td>2.0000</td><td>−0.43036</td><td>14.000</td><td><strong>1.3585</strong></td><td>−0.11001</td><td>[1.3585, 2]</td></tr>
    <tr><td>4</td><td>1.3585</td><td>2.0000</td><td>−0.11001</td><td>14.000</td><td><strong>1.3635</strong></td><td>−0.027762</td><td>[1.3635, 2]</td></tr>
  </tbody>
</table>
<p>Notice how <code>b = 2</code> stayed fixed because the curve is concave up — classic Regula-Falsi one-sided convergence toward the true root <code>1.3652</code>.</p></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Forgetting radians mode:</strong> For trig equations like <code>x − cos x = 0</code> or <code>sin x</code>, calculators MUST be in <strong>RAD</strong> mode, never DEG.</li>
  <li><strong>Swapping signs in Regula-Falsi:</strong> Write <code>(a·f(b) − b·f(a)) / (f(b) − f(a))</code> carefully — the numerator pairs <code>a</code> with <code>f(b)</code> and <code>b</code> with <code>f(a)</code>.</li>
  <li><strong>Wrong bracket replacement:</strong> Always test the sign of <code>f(a)·f(c)</code>. Never blindly replace <code>a</code> or <code>b</code>.</li>
  <li><strong>Missing derivative in Newton-Raphson:</strong> Differentiate <code>f(x)</code> carefully before starting; if <code>f'(x<sub>n</sub>) = 0</code>, the method breaks down.</li>
</ul>
<p><strong>Connections:</strong> Newton-Raphson in 1D (<code>x<sub>n+1</sub> = x<sub>n</sub> − f(x<sub>n</sub>)/f'(x<sub>n</sub>)</code>) generalizes directly to <strong>N3</strong> (Systems of Non-linear Equations), where the scalar derivative <code>f'(x)</code> becomes the 2×2 Jacobian matrix <code>J(X)</code>.</p>`
      },
      {
        h: 'In the exam',
        kind: 'exam',
        html: `<p>Regula-Falsi is specifically targeted in <strong>Exam Q5(c)</strong> (e.g. 3 iterations on a given interval <code>[a, b]</code>). Past papers have also asked for an executable Bisection algorithm (<code>pq exam (2) Q1a</code>) and 2 iterations of Newton-Raphson with error calculation (<code>pq exam (2) Q1b</code>). Always show: (1) sign-change verification <code>f(a)f(b) &lt; 0</code>, (2) the formula, and (3) a neat iteration table to 5 s.f.</p>`
      }
    ],
    qa: [
      {
        type: 'Understanding',
        q: 'State the necessary condition for an interval [a, b] to be used in Bisection or Regula-Falsi.',
        a: 'The function <code>f(x)</code> must be continuous on <code>[a, b]</code> and satisfy <code>f(a) · f(b) &lt; 0</code> (i.e., <code>f(a)</code> and <code>f(b)</code> have opposite signs), guaranteeing at least one root in <code>(a, b)</code> by the Intermediate Value Theorem.'
      },
      {
        type: 'Definition',
        q: 'Write down the Regula-Falsi subdivision formula and explain how it differs geometrically from Bisection.',
        a: '<code>c = (a·f(b) − b·f(a)) / (f(b) − f(a))</code>. Geometrically, Bisection always takes the midpoint of <code>[a, b]</code>, whereas Regula-Falsi draws the secant (straight line) joining <code>(a, f(a))</code> and <code>(b, f(b))</code> and takes its x-intercept <code>c</code>.'
      },
      {
        type: 'Application',
        q: 'For f(x) = x³ + 4x² − 10 on [1, 2], compute the first two iterates c₁ and c₂ using Regula-Falsi to 5 s.f.',
        a: '<code>f(1) = −5</code>, <code>f(2) = 14</code>. <code>c₁ = (1(14) − 2(−5)) / (14 − (−5)) = 24 / 19 = <strong>1.2632</strong></code>, with <code>f(c₁) = −1.6023 &lt; 0</code>, so new bracket is <code>[1.2632, 2]</code>. Then <code>c₂ = (1.2632(14) − 2(−1.6023)) / (14 − (−1.6023)) = <strong>1.3388</strong></code>.'
      },
      {
        type: 'Understanding',
        q: 'Why can Newton-Raphson converge much faster than Bisection, and when can it fail?',
        a: 'Newton-Raphson has <strong>quadratic convergence</strong> near a simple root (roughly doubling the number of accurate digits each step), whereas Bisection has only linear convergence. However, Newton-Raphson can fail or diverge if <code>f\'(x<sub>n</sub>) = 0</code> (horizontal tangent), if <code>x<sub>0</sub></code> is too far from the root, or if iterates oscillate.'
      },
      {
        type: 'Application',
        q: 'Perform 1 iteration of Newton-Raphson for f(x) = x³ − 2x − 5 starting at x₀ = 2.0.',
        a: '<code>f\'(x) = 3x² − 2</code>. At <code>x₀ = 2</code>: <code>f(2) = 8 − 4 − 5 = −1</code> and <code>f\'(2) = 12 − 2 = 10</code>. Thus <code>x₁ = 2 − (−1)/10 = <strong>2.1000</strong></code>.'
      },
      {
        type: 'Exam style',
        q: 'Write the core steps of an executable Bisection algorithm on [a, b] with tolerance TOL and max iterations N.',
        a: '1. Check <code>f(a)·f(b) &lt; 0</code>; if not, stop (no guaranteed root). 2. For <code>i = 1</code> to <code>N</code>: compute <code>c = (a + b)/2</code> and <code>fc = f(c)</code>. 3. If <code>fc == 0</code> or <code>(b − a)/2 &lt; TOL</code>, output <code>c</code> and stop. 4. If <code>f(a)·fc &lt; 0</code>, set <code>b = c</code>; else set <code>a = c</code>. 5. If loop ends without converging, report max iterations exceeded.'
      }
    ]
  },
  {
    id: 'N3',
    short: 'Nonlinear Systems',
    title: 'Systems of Non-linear Equations (Jacobian & Newton\'s Method)',
    meta: '3 - System of Nonlinear Equation.pdf · Lecture Note Sec. 10.0 · pq EXAM Q5',
    difficulty: 3, exam: 'Core 2026/2027 exam topic',
    sections: [
      {
        kind: 'idea',
        html: `When two or more non-linear equations must be solved simultaneously (<code>f₁(x, y) = 0, f₂(x, y) = 0</code>), Newton's method replaces the 1D derivative with the <strong>Jacobian matrix</strong> <code>J(X)</code> of partial derivatives and updates <code>X<sup>(k+1)</sup> = X<sup>(k)</sup> − J(X<sup>(k)</sup>)<sup>−1</sup> F(X<sup>(k)</sup>)</code>.`
      },
      {
        h: 'Why it exists',
        html: `<p>In physics, robotics, and circuit analysis, unknowns are coupled non-linearly — for instance, finding where a circle <code>x² + y² = 4</code> intersects an exponential curve <code>e<sup>x</sup> + y = 1</code>. You cannot bracket a 2D root with a simple interval, so we linearize both equations around our current guess <code>(x<sub>k</sub>, y<sub>k</sub>)</code> using first-order partial derivatives.</p>
<p><strong>Analogy:</strong> Standing on a hilly terrain trying to reach sea level along two intersecting trails simultaneously. At your current spot, you approximate both curved surfaces by flat tangent planes (the Jacobian), find where both flat planes hit zero, step there, and repeat.</p>`
      },
      {
        h: 'The Jacobian & Newton update algorithm',
        html: `<div class="def"><span class="tag d">Definition — 3 - System of Nonlinear Equation.pdf</span>For a 2-variable system <code>F(X) = [f₁(x, y), f₂(x, y)]<sup>T</sup> = 0</code>, the <strong>Jacobian matrix</strong> is the 2×2 matrix of first-order partial derivatives:
<div class="formula">J(x, y) = [ ∂f₁/∂x &nbsp;&nbsp; ∂f₁/∂y ; &nbsp; ∂f₂/∂x &nbsp;&nbsp; ∂f₂/∂y ]</div></div>
<p><strong>2×2 Matrix Inverse Shortcut (exam lifesaver):</strong> If <code>J = [a &nbsp; b ; c &nbsp; d]</code> and <code>det(J) = ad − bc ≠ 0</code>, then:</p>
<div class="formula">J<sup>−1</sup> = (1 / (ad − bc)) · [ d &nbsp;&nbsp; −b ; &nbsp; −c &nbsp;&nbsp; a ]</div>
<p><strong>Step-by-step Newton's Method for Systems:</strong></p>
<ol>
  <li>Rewrite both equations in standard zero form: <code>f₁(x, y) = 0</code> and <code>f₂(x, y) = 0</code>.</li>
  <li>Derive the general Jacobian matrix <code>J(x, y)</code> symbolically.</li>
  <li>At iteration <code>k</code>, evaluate <code>F(X<sup>(k)</sup>)</code> and <code>J(X<sup>(k)</sup>)</code>.</li>
  <li>Compute <code>ΔX = −J(X<sup>(k)</sup>)<sup>−1</sup> F(X<sup>(k)</sup>)</code> (equivalently solve <code>J(X<sup>(k)</sup>) ΔX = −F(X<sup>(k)</sup>)</code>).</li>
  <li>Update <code>X<sup>(k+1)</sup> = X<sup>(k)</sup> + ΔX</code>. Repeat as required.</li>
</ol>`
      },
      {
        h: 'Worked example — Lecture Handout System (Python-verified)',
        html: `<div class="ex"><span class="tag x">Worked Example — x² + y² = 4 and e<sup>x</sup> + y = 1, X<sup>(0)</sup> = (1, −1.7)</span>
<p><strong>Step 1 (Zero form):</strong> <code>f₁(x, y) = x² + y² − 4 = 0</code>, &nbsp; <code>f₂(x, y) = e<sup>x</sup> + y − 1 = 0</code>.</p>
<p><strong>Step 2 (Jacobian):</strong></p>
<div class="formula">J(x, y) = [ 2x &nbsp;&nbsp; 2y ; &nbsp; e<sup>x</sup> &nbsp;&nbsp; 1 ]</div>
<p><strong>Iteration 1 at <code>(1, −1.7)</code>:</strong></p>
<ul>
  <li><code>f₁(1, −1.7) = 1 + 2.89 − 4 = −0.11000</code>; &nbsp; <code>f₂(1, −1.7) = e<sup>1</sup> − 1.7 − 1 = 2.71828 − 2.7 = +0.018282</code>.</li>
  <li><code>J(1, −1.7) = [ 2 &nbsp; −3.4 ; &nbsp; 2.71828 &nbsp; 1 ]</code>.</li>
  <li><code>det(J) = (2)(1) − (−3.4)(2.71828) = 2 + 9.24216 = 11.24216</code>.</li>
  <li>Solve <code>J · ΔX = −F = [ +0.11000, −0.018282 ]<sup>T</sup></code>:
    <br><code>Δx = (1(0.11000) + 3.4(−0.018282)) / 11.24216 = 0.047842 / 11.24216 = <strong>+0.0042556</strong></code>
    <br><code>Δy = (−2.71828(0.11000) + 2(−0.018282)) / 11.24216 = −0.33557 / 11.24216 = <strong>−0.029850</strong></code></li>
  <li><strong><code>X<sup>(1)</sup> = (1 + 0.0042556, −1.7 − 0.029850) = (1.0043, −1.7298)</code></strong>.</li>
</ul>
<p><strong>Iteration 2 at <code>(1.0043, −1.7298)</code>:</strong></p>
<ul>
  <li><code>Δx = −0.000086823</code>, <code>Δy = +0.00021237</code> → <strong><code>X<sup>(2)</sup> = (1.0042, −1.7296)</code></strong> (converged to 5 s.f.!).</li>
</ul></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Transposing the Jacobian:</strong> Row 1 is the partial derivatives of <code>f₁</code> (<code>∂f₁/∂x, ∂f₁/∂y</code>); Row 2 is <code>f₂</code>. Putting <code>∂f₂/∂x</code> in row 1 col 2 is a classic trap (even tested in CA2 MCQs!).</li>
  <li><strong>Forgetting the minus sign in <code>X<sup>(k+1)</sup> = X<sup>(k)</sup> − J<sup>−1</sup>F</code>:</strong> Either solve <code>J ΔX = −F</code> and ADD <code>ΔX</code>, or compute <code>J<sup>−1</sup>F</code> and SUBTRACT it. Never double-negate!</li>
  <li><strong>Forgetting to move constants to the LHS:</strong> In <code>x² + y² = 4</code>, <code>f₁</code> is <code>x² + y² − 4</code>, NOT <code>x² + y²</code>.</li>
  <li><strong>Singular Jacobian (<code>det(J) = 0</code>):</strong> If the determinant is zero at your guess, <code>J<sup>−1</sup></code> does not exist and you must pick a different starting guess.</li>
</ul>
<p><strong>Connections:</strong> Direct multidimensional extension of <strong>N2</strong> (1D Newton-Raphson); each Newton step solves a small linear system <code>J ΔX = −F</code>.</p>`
      },
      {
        h: 'In the exam',
        kind: 'exam',
        html: `<p><strong>Exam Q3</strong> is dedicated to Systems of Non-linear Equations: <strong>Q3(a)</strong> asks you to compute <code>X<sup>(1)</sup></code> and <code>X<sup>(2)</sup></code> using Newton's method for a 2-variable system, and <strong>Q3(b)</strong> asks for the Jacobian matrix <code>J(X)</code> evaluated at a specific point. Always write the general symbolic <code>J(x, y)</code> first — it earns method marks even before you plug in numbers.</p>`
      }
    ],
    qa: [
      {
        type: 'Definition',
        q: 'Write the general 2×2 Jacobian matrix J(x, y) for f₁(x, y) = 0 and f₂(x, y) = 0.',
        a: '<code>J(x, y) = [ ∂f₁/∂x &nbsp; ∂f₁/∂y ; &nbsp; ∂f₂/∂x &nbsp; ∂f₂/∂y ]</code>. Row 1 contains partial derivatives of <code>f₁</code>; Row 2 contains partial derivatives of <code>f₂</code>.'
      },
      {
        type: 'Application',
        q: 'Compute the Jacobian matrix J(x, y) for f₁ = x² − 10x + y² + 8 and f₂ = xy² + x − 10y + 8, and evaluate J(0, 0).',
        a: '<code>∂f₁/∂x = 2x − 10</code>, <code>∂f₁/∂y = 2y</code>, <code>∂f₂/∂x = y² + 1</code>, <code>∂f₂/∂y = 2xy − 10</code>. At <code>(0, 0)</code>: <code>J(0, 0) = [ −10 &nbsp; 0 ; &nbsp; 1 &nbsp; −10 ]</code>.'
      },
      {
        type: 'Application',
        q: 'Using J(0, 0) from the previous question, compute X⁽¹⁾ for the system x² − 10x + y² + 8 = 0, xy² + x − 10y + 8 = 0 starting at X⁽⁰⁾ = (0, 0).',
        a: '<code>F(0, 0) = [8, 8]<sup>T</sup></code>. Solve <code>[−10 &nbsp; 0 ; 1 &nbsp; −10] [Δx, Δy]<sup>T</sup> = [−8, −8]<sup>T</sup></code>: from row 1, <code>−10Δx = −8 ⇒ Δx = 0.80000</code>. From row 2, <code>0.8 − 10Δy = −8 ⇒ Δy = 0.88000</code>. Thus <strong><code>X<sup>(1)</sup> = (0.80000, 0.88000)</code></strong>.'
      },
      {
        type: 'Understanding',
        q: 'What condition must J(X⁽ᵏ⁾) satisfy for Newton\'s method for systems to take a step, and what happens if it fails?',
        a: '<code>J(X<sup>(k)</sup>)</code> must be <strong>non-singular</strong> (i.e. <code>det(J) ≠ 0</code>) so that <code>J<sup>−1</sup></code> exists. If <code>det(J) = 0</code>, the linear system has no unique solution and the method breaks down (choose a different initial guess).'
      },
      {
        type: 'Understanding',
        q: 'Why is solving J(X⁽ᵏ⁾) ΔX = −F(X⁽ᵏ⁾) equivalent to computing X⁽ᵏ⁺¹⁾ = X⁽ᵏ⁾ − J(X⁽ᵏ⁾)⁻¹ F(X⁽ᵏ⁾)?',
        a: 'Multiplying both sides of <code>J ΔX = −F</code> on the left by <code>J<sup>−1</sup></code> gives <code>ΔX = −J<sup>−1</sup>F</code>, so <code>X<sup>(k+1)</sup> = X<sup>(k)</sup> + ΔX = X<sup>(k)</sup> − J<sup>−1</sup>F</code>. For 2×2 systems, using the 2×2 inverse shortcut is fast and clean.'
      },
      {
        type: 'Exam style',
        q: 'What is the most common mistake students make when forming J(x, y) on an exam?',
        a: 'Transposing the off-diagonal entries (putting <code>∂f₂/∂x</code> in row 1 col 2 instead of <code>∂f₁/∂y</code>) or forgetting to move right-hand-side constants to the left-hand side when computing <code>F(X)</code>.'
      }
    ]
  }
]);

/* 70-sen317-11-topics-b.js */
addTopics('sen317', [
  {
    id: 'N4',
    short: 'Jacobi & Gauss-Seidel',
    title: 'Iterative Linear Systems (Jacobi & Gauss-Seidel)',
    meta: 'Lecture Note Sec. 3.3 · Tutorial Q3–Q4 · pq exam (2) Q3(c)',
    difficulty: 2, exam: 'Core 2026/2027 exam topic',
    sections: [
      {
        kind: 'idea',
        html: `Instead of eliminating variables directly, <strong>Jacobi</strong> and <strong>Gauss-Seidel</strong> isolate each diagonal variable <code>x<sub>i</sub></code> in row <code>i</code> and iterate from an initial guess <code>X<sup>(0)</sup></code>. The only difference is timing: Jacobi uses <em>all old</em> values from step <code>k</code>, while Gauss-Seidel plugs in <em>newly computed</em> values immediately — usually converging roughly twice as fast.`
      },
      {
        h: 'Why it exists',
        html: `<p>Direct elimination on huge sparse linear systems (thousands of equations in engineering simulations) fills in memory and accumulates round-off error. Iterative solvers start with a guess like <code>(0, 0, 0)</code> and refine it repeatedly until consecutive iterates agree — using very little memory and naturally correcting any small arithmetic slip on later steps.</p>
<p><strong>Analogy:</strong> Updating a group project schedule. In <strong>Jacobi</strong>, everyone writes their new estimate using yesterday's sheet and only shares it at the end of the day. In <strong>Gauss-Seidel</strong>, as soon as Person 1 finishes their update, Person 2 immediately uses Person 1's fresh number.</p>`
      },
      {
        h: 'Formulas & Diagonal Dominance',
        html: `<div class="def"><span class="tag d">Definition — Lecture Note Sec. 3.3.1</span><strong>Jacobi's Iterative Formula</strong> for <code>Ax = b</code> (with <code>a<sub>ii</sub> ≠ 0</code>):
<div class="formula">x<sub>i</sub><sup>(k+1)</sup> = (1 / a<sub>ii</sub>) · [ b<sub>i</sub> − ∑<sub>j≠i</sub> a<sub>ij</sub> x<sub>j</sub><sup>(k)</sup> ] &nbsp;&nbsp; for i = 1, 2, …, n</div></div>
<div class="def"><span class="tag d">Definition — Lecture Note Sec. 3.3.2</span><strong>Gauss-Seidel Iterative Formula</strong> (uses updated <code>(k+1)</code> values for <code>j &lt; i</code> and old <code>(k)</code> values for <code>j &gt; i</code>):
<div class="formula">x<sub>i</sub><sup>(k+1)</sup> = (1 / a<sub>ii</sub>) · [ b<sub>i</sub> − ∑<sub>j=1</sub><sup>i−1</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k+1)</sup> − ∑<sub>j=i+1</sub><sup>n</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k)</sup> ]</div></div>
<div class="def"><span class="tag d">Sufficient Convergence Condition</span>A matrix <code>A</code> is <strong>strictly diagonally dominant</strong> if for every row <code>i</code>, <code>|a<sub>ii</sub>| &gt; ∑<sub>j≠i</sub> |a<sub>ij</sub>|</code>. Strict diagonal dominance guarantees that BOTH Jacobi and Gauss-Seidel converge for ANY initial guess <code>X<sup>(0)</sup></code>.</div>
<p><strong>Row rearrangement rule:</strong> If a system is not diagonally dominant, swap rows so the largest-magnitude coefficient in each row sits on the main diagonal — <em>unless</em> the exam explicitly says <em>"do not swap rows"</em> (as in Tutorial Q3/Q4).</p>`
      },
      {
        h: 'Worked example — 4×4 System: Jacobi vs Gauss-Seidel (Python-verified)',
        html: `<div class="ex"><span class="tag x">Worked Example — 10x₁ − x₂ + 2x₃ = 6, −x₁ + 11x₂ − x₃ + 3x₄ = 25, 2x₁ − x₂ + 10x₃ − x₄ = −11, 3x₂ − x₃ + 8x₄ = 15</span>
<p><strong>Check diagonal dominance:</strong> Row 1: <code>10 &gt; 1+2=3</code> ✓; Row 2: <code>11 &gt; 1+1+3=5</code> ✓; Row 3: <code>10 &gt; 2+1+1=4</code> ✓; Row 4: <code>8 &gt; 3+1=4</code> ✓. Strictly diagonally dominant → convergence guaranteed! Exact solution: <code>(1, 2, −1, 1)</code>.</p>
<p><strong>Rearranged equations:</strong></p>
<ul>
  <li><code>x₁ = (6 + x₂ − 2x₃) / 10</code></li>
  <li><code>x₂ = (25 + x₁ + x₃ − 3x₄) / 11</code></li>
  <li><code>x₃ = (−11 − 2x₁ + x₂ + x₄) / 10</code></li>
  <li><code>x₄ = (15 − 3x₂ + x₃) / 8</code></li>
</ul>
<p>Starting from <code>X<sup>(0)</sup> = (0, 0, 0, 0)</code> (all values to 5 s.f.):</p>
<table>
  <thead><tr><th>Iter k</th><th>Jacobi (x₁, x₂, x₃, x₄)</th><th>Gauss-Seidel (x₁, x₂, x₃, x₄)</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>(0.60000, 2.2727, −1.1000, 1.8750)</td><td>(0.60000, 2.3273, −0.98727, 0.87886)</td></tr>
    <tr><td>2</td><td>(1.0473, 1.7159, −0.80523, 0.88523)</td><td>(1.0302, 2.0369, −1.0145, 0.98434)</td></tr>
    <tr><td>3</td><td>(0.93264, 2.0533, −1.0493, 1.1309)</td><td>(1.0066, 2.0036, −1.0025, 0.99835)</td></tr>
    <tr><td>4</td><td>(1.0152, 1.9537, −0.96811, 0.97384)</td><td>(1.0009, 2.0003, −1.0003, 0.99985)</td></tr>
  </tbody>
</table>
<p>Look at Iteration 4: Gauss-Seidel is already within <code>0.0009</code> of the exact solution <code>(1, 2, −1, 1)</code>, whereas Jacobi still oscillates around <code>0.05</code> away.</p></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Mixing Jacobi and Gauss-Seidel mid-iteration:</strong> In Jacobi, NEVER substitute <code>x₁<sup>(1)</sup></code> when computing <code>x₂<sup>(1)</sup></code>; in Gauss-Seidel, ALWAYS substitute <code>x₁<sup>(1)</sup></code> immediately when computing <code>x₂<sup>(1)</sup></code>.</li>
  <li><strong>Sign errors when isolating <code>x<sub>i</sub></code>:</strong> Moving <code>−x₂</code> to the RHS makes it <code>+x₂</code>. Double-check every sign before iterating.</li>
  <li><strong>Forgetting to divide by <code>a<sub>ii</sub></code>:</strong> Every isolated variable must be divided by its own diagonal coefficient.</li>
  <li><strong>Note on direct methods:</strong> Gaussian elimination / matrix inversion in the Lecture Note were <strong>NOT taught</strong> in 2026/2027 — focus your exam time on Jacobi and Gauss-Seidel.</li>
</ul>`
      },
      {
        h: 'In the exam',
        kind: 'exam',
        html: `<p><strong>Exam Q4(a)</strong> asks you to write the general component-wise iterative formulas/structures for Jacobi and Gauss-Seidel, and <strong>Exam Q4(b)</strong> asks you to solve a 3×3 or 4×4 linear system using Jacobi's (or Gauss-Seidel's) method for 2–3 iterations (sometimes also computing component-wise relative errors). Memorize the two summation formulas cleanly!</p>`
      }
    ],
    qa: [
      {
        type: 'Definition',
        q: 'Write the general component-wise formulas for Jacobi and Gauss-Seidel for Ax = b.',
        a: '<strong>Jacobi:</strong> <code>x<sub>i</sub><sup>(k+1)</sup> = (1/a<sub>ii</sub>)[b<sub>i</sub> − ∑<sub>j≠i</sub> a<sub>ij</sub> x<sub>j</sub><sup>(k)</sup>]</code>.<br><strong>Gauss-Seidel:</strong> <code>x<sub>i</sub><sup>(k+1)</sup> = (1/a<sub>ii</sub>)[b<sub>i</sub> − ∑<sub>j=1</sub><sup>i−1</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k+1)</sup> − ∑<sub>j=i+1</sub><sup>n</sup> a<sub>ij</sub> x<sub>j</sub><sup>(k)</sup>]</code>.'
      },
      {
        type: 'Understanding',
        q: 'What is the single operational difference between Jacobi and Gauss-Seidel?',
        a: 'Jacobi computes every component of <code>X<sup>(k+1)</sup></code> using strictly the previous iterate <code>X<sup>(k)</sup></code>, whereas Gauss-Seidel immediately uses each newly computed component <code>x<sub>1</sub><sup>(k+1)</sup>, …, x<sub>i−1</sub><sup>(k+1)</sup></code> inside the same iteration.'
      },
      {
        type: 'Understanding',
        q: 'State the sufficient condition that guarantees both Jacobi and Gauss-Seidel will converge for any starting vector.',
        a: '<strong>Strict diagonal dominance:</strong> in every row <code>i</code>, <code>|a<sub>ii</sub>| &gt; ∑<sub>j≠i</sub> |a<sub>ij</sub>|</code>. (It is sufficient, not strictly necessary — some non-dominant systems still converge, though rearranging rows to achieve dominance is best practice.)'
      },
      {
        type: 'Application',
        q: 'Apply 2 iterations of Gauss-Seidel to 4x₁ − x₂ + x₃ = 7, 4x₁ − 8x₂ + x₃ = −21, −2x₁ + x₂ + 5x₃ = 15 starting at X⁽⁰⁾ = (1, 2, 2).',
        a: 'Isolate: <code>x₁ = (7 + x₂ − x₃)/4</code>, <code>x₂ = (21 + 4x₁ + x₃)/8</code>, <code>x₃ = (15 + 2x₁ − x₂)/5</code>.<br><strong>Iter 1:</strong> <code>x₁ = (7+2−2)/4 = 1.7500</code>; <code>x₂ = (21+4(1.75)+2)/8 = 3.7500</code>; <code>x₃ = (15+2(1.75)−3.75)/5 = 2.9500</code>.<br><strong>Iter 2:</strong> <code>x₁ = (7+3.75−2.95)/4 = <strong>1.9500</strong></code>; <code>x₂ = (21+4(1.95)+2.95)/8 = <strong>3.9688</strong></code>; <code>x₃ = (15+2(1.95)−3.9688)/5 = <strong>2.9863</strong></code>.'
      },
      {
        type: 'Application',
        q: 'Given the exact solution (2, 4, 3) for the system above, compute the relative error of x₁⁽²⁾ = 1.9500.',
        a: '<code>E<sub>r</sub>(x₁) = |2 − 1.9500| / |2| = 0.05 / 2 = <strong>0.025000</strong></code> (2.5%).'
      },
      {
        type: 'Exam style',
        q: 'If a linear system has a zero on the main diagonal (aᵢᵢ = 0), can you run Jacobi directly?',
        a: 'No — the formula divides by <code>a<sub>ii</sub></code>. You must first swap rows so that every diagonal entry is non-zero (and ideally strictly diagonally dominant).'
      }
    ]
  },
  {
    id: 'N5',
    short: 'Curve Fitting',
    title: 'Least Squares Curve Fitting (Linear, Degree-2 & Exponential y = abˣ)',
    meta: 'Lecture Note Sec. 4.3 & 4.5 · Tutorial Q5 · pq EXAM Q1(a) · pq exam (2) Q1(c)',
    difficulty: 3, exam: 'Core 2026/2027 exam topic',
    sections: [
      {
        kind: 'idea',
        html: `Real experimental data is noisy, so forcing a curve through every point makes it wiggle wildly. <strong>Least squares</strong> finds the smooth curve (line, parabola, or exponential <code>y = ab<sup>x</sup></code>) that minimizes the sum of squared vertical errors <code>E = ∑ (y<sub>i</sub> − P(x<sub>i</sub>))²</code> by solving the <strong>normal equations</strong>.`
      },
      {
        h: 'Why it exists',
        html: `<p>When you measure 5 or 6 data points in a lab, they rarely lie on an exact line or exponential curve due to measurement noise. Curve fitting finds the single best-fit trend equation so you can predict intermediate or future values (like estimating <code>y</code> at <code>x = 8</code>).</p>
<p><strong>Analogy:</strong> Stretching elastic bands vertically from each data point to a rigid wooden rod. The least-squares line is the exact resting position where the total tension energy (sum of squared distances) is minimized.</p>`
      },
      {
        h: 'The three least-squares models',
        html: `<p><strong>1. Straight Line <code>P₁(x) = a₀ + a₁x</code>:</strong> Normal equations (summed over <code>i = 1…n</code>):</p>
<div class="formula">n·a₀ + (∑x)·a₁ = ∑y &nbsp;&nbsp;|&nbsp;&nbsp; (∑x)·a₀ + (∑x²)·a₁ = ∑xy</div>
<p><strong>2. Degree-2 Polynomial <code>P₂(x) = a₀ + a₁x + a₂x²</code>:</strong> 3×3 normal equations:</p>
<div class="formula">n·a₀ + (∑x)·a₁ + (∑x²)·a₂ = ∑y<br>(∑x)·a₀ + (∑x²)·a₁ + (∑x³)·a₂ = ∑xy<br>(∑x²)·a₀ + (∑x³)·a₁ + (∑x⁴)·a₂ = ∑x²y</div>
<p><strong>3. Exponential Curve <code>y = a·b<sup>x</sup></code> (COMPULSORY Q1(a) PRIORITY!):</strong></p>
<ol>
  <li>Linearize by taking <code>log<sub>10</sub></code> (or <code>ln</code> — both give the exact same <code>a</code> and <code>b</code>!): <code>log<sub>10</sub> y = log<sub>10</sub> a + x · log<sub>10</sub> b</code>.</li>
  <li>Let <code>Y = log<sub>10</sub> y</code>, <code>A = log<sub>10</sub> a</code>, <code>B = log<sub>10</sub> b</code>. Now you have a straight line <code>Y = A + B·x</code>!</li>
  <li>Solve the 2×2 normal equations for <code>A</code> and <code>B</code>: <code>n·A + (∑x)·B = ∑Y</code> and <code>(∑x)·A + (∑x²)·B = ∑xY</code>.</li>
  <li>Back-transform: <strong><code>a = 10<sup>A</sup></code></strong> and <strong><code>b = 10<sup>B</sup></code></strong> (or <code>e<sup>A</sup>, e<sup>B</sup></code> if using <code>ln</code>).</li>
</ol>`
      },
      {
        h: 'Worked examples (Python-verified)',
        html: `<div class="ex"><span class="tag x">Worked Example 1 — Exponential Fit y = abˣ (Tutorial Q5 &amp; Lecture Note Sec. 4.5)</span>
<p><strong>Data:</strong> <code>(x, y) = (2, 2.5), (5, 2.0), (10, 4.0), (14, 1.4), (20, 0.97)</code>. Find <code>a, b</code> and estimate <code>y(8)</code>.</p>
<p><strong>Solution (using <code>Y = log<sub>10</sub> y</code>, <code>n = 5</code>):</strong></p>
<ul>
  <li><code>Y = [0.39794, 0.30103, 0.60206, 0.14613, −0.013228]</code></li>
  <li><code>∑x = 51</code>, <code>∑x² = 725</code>, <code>∑Y = 1.4339</code>, <code>∑xY = 10.104</code>.</li>
  <li>Normal equations: <code>5A + 51B = 1.43393</code> and <code>51A + 725B = 10.1043</code>.</li>
  <li>Solving gives <code>A = 0.51207</code>, <code>B = −0.022085</code>.</li>
  <li>Back-transform: <strong><code>a = 10<sup>0.51207</sup> = 3.2514</code></strong>, <strong><code>b = 10<sup>−0.022085</sup> = 0.95042</code></strong>.</li>
  <li>Equation: <code>y = 3.2514 · (0.95042)<sup>x</sup></code>. At <code>x = 8</code>: <code>y(8) = 3.2514 · (0.95042)<sup>8</sup> = <strong>2.1646</strong></code>.</li>
</ul></div>
<div class="warn"><span class="tag w">Slide issue — Lecture Note Sec. 4.5 &amp; Sec. 4.3 Typos</span>In Lecture Note Sec. 4.5 (the exponential example above), <code>log<sub>10</sub>(2.0)</code> was misprinted as <code>0.310</code> instead of <code>0.30103</code>, shifting the note's answer to <code>a = 3.2814, b = 0.9499</code>. Similarly, in Lecture Note Sec. 4.3 (Degree-2 Least Squares for <code>x = [0, 0.15, 0.31, 0.5, 0.6, 0.75]</code>, <code>y = [1.0, 1.004, 1.031, 1.117, 1.223, 1.422]</code>), the product <code>0.15 × 1.004</code> was misprinted as <code>1.1506</code> instead of <code>0.1506</code>, which makes the note's coefficients <code>(−2.9047, 33.025, −40.324)</code> whereas the true Python-verified values are <strong><code>a₀ = 1.0113, a₁ = −0.32570, a₂ = 1.1473</code></strong> with <code>E = 0.00094525</code>. Always compute your own sums cleanly in the exam!</div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Forgetting to back-transform <code>A</code> and <code>B</code>:</strong> <code>A</code> and <code>B</code> are <code>log<sub>10</sub> a</code> and <code>log<sub>10</sub> b</code> — you MUST compute <code>a = 10<sup>A</sup></code> and <code>b = 10<sup>B</sup></code> (or <code>e<sup>A</sup>, e<sup>B</sup></code> if you used <code>ln</code>).</li>
  <li><strong>Mixing <code>ln</code> and <code>10<sup>x</sup></code>:</strong> If you linearize with <code>log<sub>10</sub></code>, invert with <code>10<sup>x</sup></code>; if you linearize with <code>ln</code>, invert with <code>e<sup>x</sup></code>.</li>
  <li><strong>Confusing Curve Fitting (N5) with Interpolation (N6):</strong> Least squares does NOT have to pass through any data point; interpolation MUST pass through every data point exactly.</li>
</ul>`
      },
      {
        h: 'In the exam',
        kind: 'exam',
        html: `<p><strong>COMPULSORY Exam Q1(a)</strong> tests exponential curve fitting <code>y = ab<sup>x</sup></code>: (i) linearize, build the table of <code>x, x², Y, xY</code>, solve the normal equations, and recover <code>a, b</code>; (ii) estimate <code>y</code> at a given <code>x</code>. Past papers also tested degree-1 straight lines (<code>pq exam (2) Q1c</code>) and degree-2 quadratics (<code>pq EXAM Q1a</code>).</p>`
      }
    ],
    qa: [
      {
        type: 'Understanding',
        q: 'What is the fundamental difference between least-squares curve fitting and polynomial interpolation?',
        a: 'Least-squares curve fitting produces a low-degree trend curve that minimizes the sum of squared residuals <code>∑(y<sub>i</sub> − P(x<sub>i</sub>))²</code> and does not need to pass through the data points (ideal for noisy data). Interpolation constructs a polynomial that passes <em>exactly</em> through every given data point.'
      },
      {
        type: 'Application',
        q: 'Linearize y = a·bˣ using base-10 logarithms and write the two normal equations.',
        a: 'Take <code>log<sub>10</sub></code>: <code>log<sub>10</sub> y = log<sub>10</sub> a + x·log<sub>10</sub> b</code>. Let <code>Y = log<sub>10</sub> y, A = log<sub>10</sub> a, B = log<sub>10</sub> b</code>. Normal equations: <code>nA + (∑x)B = ∑Y</code> and <code>(∑x)A + (∑x²)B = ∑xY</code>. Recover <code>a = 10<sup>A</sup></code> and <code>b = 10<sup>B</sup></code>.'
      },
      {
        type: 'Application',
        q: 'Find the least-squares straight line P₁(x) = a₀ + a₁x for (2, 3), (3, 3.7), (4, 5.2), (5, 5.3) and compute P₁(2.9) (pq exam (2) Q1c).',
        a: '<code>n = 4</code>, <code>∑x = 14</code>, <code>∑x² = 54</code>, <code>∑y = 17.2</code>, <code>∑xy = 64.4</code>. Normal equations: <code>4a₀ + 14a₁ = 17.2</code> and <code>14a₀ + 54a₁ = 64.4</code>. Solving gives <code>a₁ = (4(64.4) − 14(17.2)) / (4(54) − 196) = 16.8 / 20 = <strong>0.84000</strong></code> and <code>a₀ = (17.2 − 14(0.84)) / 4 = <strong>1.3600</strong></code>. So <code>P₁(2.9) = 1.36 + 0.84(2.9) = <strong>3.7960</strong></code>.'
      },
      {
        type: 'Understanding',
        q: 'Does using natural log (ln) instead of common log (log₁₀) change the final values of a and b in y = abˣ?',
        a: 'No! As long as you back-transform consistently (<code>e<sup>A</sup>, e<sup>B</sup></code> for <code>ln</code>; <code>10<sup>A</sup>, 10<sup>B</sup></code> for <code>log<sub>10</sub></code>), you obtain the exact same <code>a</code> and <code>b</code>.'
      },
      {
        type: 'Definition',
        q: 'Write the expression for the total squared error E of a least-squares polynomial P(x) fitted to n data points.',
        a: '<code>E = ∑<sub>i=1</sub><sup>n</sup> [y<sub>i</sub> − P(x<sub>i</sub>)]²</code>. The normal equations are derived by setting <code>∂E/∂a<sub>k</sub> = 0</code> for each coefficient <code>a<sub>k</sub></code>.'
      },
      {
        type: 'Exam style',
        q: 'How would you linearize a power-law curve y = a·xᵇ (Lecture Note Sec. 4.5 Ex. 4)?',
        a: 'Take logs of both sides: <code>log y = log a + b·log x</code>. Set <code>Y = log y</code>, <code>X = log x</code>, <code>A = log a</code>, fit the linear model <code>Y = A + bX</code>, and recover <code>a = 10<sup>A</sup></code> (while <code>b</code> needs no back-transformation).'
      }
    ]
  },
  {
    id: 'N6',
    short: 'Interpolation',
    title: 'Polynomial Interpolation (Newton Divided Difference & Lagrange)',
    meta: 'Lecture Note Sec. 4.6 · pq EXAM Q1(b) & Q3(b) · pq CA2',
    difficulty: 2, exam: 'Core 2026/2027 exam topic',
    sections: [
      {
        kind: 'idea',
        html: `Given <code>n + 1</code> exact data points <code>(x<sub>0</sub>, y<sub>0</sub>), …, (x<sub>n</sub>, y<sub>n</sub>)</code>, there is a <strong>unique</strong> polynomial <code>P<sub>n</sub>(x)</code> of degree <code>≤ n</code> passing through all of them. <strong>Newton's Divided Difference</strong> and <strong>Lagrange</strong> are simply two algebraic ways to write that exact same unique polynomial.`
      },
      {
        h: 'Why it exists',
        html: `<p>When you have a table of exact values (like <code>cos x</code> at <code>0, 0.6, 0.9</code>) and need the value at an unlisted point like <code>0.45</code>, interpolation builds a polynomial that hits every table point dead-on and evaluates it at <code>0.45</code>.</p>
<p><strong>Analogy:</strong> Lagrange builds <code>n+1</code> custom spotlight switches <code>L<sub>k</sub>(x)</code> where switch <code>k</code> equals <code>1</code> at point <code>x<sub>k</sub></code> and <code>0</code> at every other point, then multiplies each switch by <code>y<sub>k</sub></code>. Newton builds the polynomial one floor at a time — if a new data point arrives, Newton just adds one new column to the table without redoing earlier work.</p>`
      },
      {
        h: 'Both formulas side by side',
        html: `<div class="def"><span class="tag d">Newton's Divided Difference — Lecture Note Sec. 4.6.2</span>For degree 2 on <code>(x₀, y₀), (x₁, y₁), (x₂, y₂)</code>:
<div class="formula">P₂(x) = f[x₀] + f[x₀, x₁](x − x₀) + f[x₀, x₁, x₂](x − x₀)(x − x₁)</div>
where <code>f[x<sub>i</sub>] = y<sub>i</sub></code>, &nbsp; <code>f[x<sub>i</sub>, x<sub>i+1</sub>] = (f[x<sub>i+1</sub>] − f[x<sub>i</sub>]) / (x<sub>i+1</sub> − x<sub>i</sub>)</code>, &nbsp; and <code>f[x₀, x₁, x₂] = (f[x₁, x₂] − f[x₀, x₁]) / (x₂ − x₀)</code>.</div>
<div class="def"><span class="tag d">Lagrange Interpolating Polynomial — Lecture Note Sec. 4.6.1</span>For degree <code>n</code>:
<div class="formula">P<sub>n</sub>(x) = ∑<sub>k=0</sub><sup>n</sup> y<sub>k</sub> L<sub>k</sub>(x), &nbsp;&nbsp; where L<sub>k</sub>(x) = ∏<sub>j≠k</sub> (x − x<sub>j</sub>) / (x<sub>k</sub> − x<sub>j</sub>)</div>
For degree 2 (<code>n = 2</code>), there are three basis polynomials <code>L₀(x), L₁(x), L₂(x)</code>, each a quadratic with <code>L<sub>k</sub>(x<sub>k</sub>) = 1</code> and <code>L<sub>k</sub>(x<sub>j</sub>) = 0</code> for <code>j ≠ k</code>.</div>`
      },
      {
        h: 'Worked examples (Python-verified)',
        html: `<div class="ex"><span class="tag x">Worked Example 1 — Newton Divided Difference P₂(x) for cos x (pq EXAM Q3b)</span>
<p><strong>Problem:</strong> Construct Newton's degree-2 polynomial <code>P₂(x)</code> for <code>f(x) = cos x</code> using nodes <code>x₀ = 0, x₁ = 0.6, x₂ = 0.9</code> (radians) and compute <code>P₂(0.45)</code>.</p>
<table>
  <thead><tr><th>xᵢ</th><th>f[xᵢ] = cos xᵢ</th><th>1st DD f[xᵢ, xᵢ₊₁]</th><th>2nd DD f[x₀, x₁, x₂]</th></tr></thead>
  <tbody>
    <tr><td>0.0</td><td>1.0000</td><td></td><td></td></tr>
    <tr><td>0.6</td><td>0.82534</td><td>(0.82534 − 1) / (0.6 − 0) = <strong>−0.29111</strong></td><td></td></tr>
    <tr><td>0.9</td><td>0.62161</td><td>(0.62161 − 0.82534) / (0.9 − 0.6) = <strong>−0.67909</strong></td><td>(−0.67909 − (−0.29111)) / (0.9 − 0) = <strong>−0.43109</strong></td></tr>
  </tbody>
</table>
<p>Read the <strong>top diagonal</strong>: <code>P₂(x) = 1.0000 − 0.29111(x − 0) − 0.43109(x − 0)(x − 0.6)</code>.</p>
<p>At <code>x = 0.45</code>: <code>P₂(0.45) = 1 − 0.29111(0.45) − 0.43109(0.45)(−0.15) = 1 − 0.13100 + 0.029099 = <strong>0.89810</strong></code> (exact <code>cos(0.45) = 0.90045</code>, error <code>0.0023470</code>).</p></div>
<div class="ex"><span class="tag x">Worked Example 2 — Lagrange Degree 2 for f(x) = 1/x at x = 3.0</span>
<p><strong>Nodes:</strong> <code>(2, 0.5), (2.75, 4/11 = 0.36364), (4, 0.25)</code>.</p>
<ul>
  <li><code>L₀(3) = [(3 − 2.75)(3 − 4)] / [(2 − 2.75)(2 − 4)] = (0.25)(−1) / (−0.75)(−2) = −0.25 / 1.5 = −0.16667</code>.</li>
  <li><code>L₁(3) = [(3 − 2)(3 − 4)] / [(2.75 − 2)(2.75 − 4)] = (1)(−1) / (0.75)(−1.25) = −1 / −0.9375 = 1.0667</code>.</li>
  <li><code>L₂(3) = [(3 − 2)(3 − 2.75)] / [(4 − 2)(4 − 2.75)] = (1)(0.25) / (2)(1.25) = 0.25 / 2.5 = 0.10000</code>.</li>
  <li>Check: <code>L₀ + L₁ + L₂ = −0.16667 + 1.0667 + 0.10000 = 1.0000</code> ✓!</li>
  <li><code>P₂(3) = (0.5)(−0.16667) + (4/11)(1.0667) + (0.25)(0.10000) = <strong>0.32955</strong></code> (exact <code>1/3 = 0.33333</code>).</li>
</ul></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Wrong denominator in 2nd+ divided differences:</strong> For <code>f[x₀, x₁, x₂]</code>, divide by <code>x₂ − x₀</code> (the <em>outer</em> endpoints), NOT <code>x₂ − x₁</code>!</li>
  <li><strong>Skipping the <code>∑ L<sub>k</sub>(x) = 1</code> sanity check:</strong> For any <code>x</code>, Lagrange basis weights MUST always sum to 1. Checking this takes 3 seconds and catches arithmetic slips immediately.</li>
  <li><strong>Degree vs number of points:</strong> A degree-2 polynomial needs <strong>3 points</strong> (<code>x₀, x₁, x₂</code>), not 2.</li>
</ul>
<p><strong>Connections:</strong> Differentiating the Lagrange interpolating polynomial gives the 3-point differentiation formulas in <strong>N7</strong>, and integrating it over 1 or 2 subintervals gives the Trapezoidal and Simpson's 1/3 rules in <strong>N7</strong>.</p>`
      },
      {
        h: 'In the exam',
        kind: 'exam',
        html: `<p><strong>COMPULSORY Exam Q1(b)</strong> tests Newton's divided difference polynomial <code>P₂(x)</code> (construct + evaluate at a given <code>x</code>), and <strong>Exam Q4(c)</strong> tests Lagrange interpolation of degree <code>≤ 2</code>. Draw the divided difference table neatly so the top diagonal coefficients are unmistakable.</p>`
      }
    ],
    qa: [
      {
        type: 'Understanding',
        q: 'If you interpolate the same 3 points with Newton\'s Divided Difference and with Lagrange, will you get different polynomials?',
        a: 'No — the interpolating polynomial of degree <code>≤ n</code> through <code>n+1</code> distinct points is <strong>unique</strong>. Both methods yield the exact same polynomial, just written in different algebraic forms.'
      },
      {
        type: 'Understanding',
        q: 'Why is Newton\'s Divided Difference preferred over Lagrange when an extra data point is added later?',
        a: 'In Newton\'s form, adding a new point <code>(x<sub>n+1</sub>, y<sub>n+1</sub>)</code> only adds one extra diagonal term <code>f[x₀,…,x<sub>n+1</sub>]∏(x − x<sub>i</sub>)</code> without recomputing earlier terms. In Lagrange, every basis polynomial <code>L<sub>k</sub>(x)</code> must be rebuilt from scratch.'
      },
      {
        type: 'Application',
        q: 'Given (0.800, 0.71736), (0.850, 0.75128), (0.900, 0.78333) for sin x, compute f[x₀, x₁], f[x₁, x₂], and f[x₀, x₁, x₂] to 5 s.f.',
        a: '<code>f[0.800, 0.850] = (0.75128 − 0.71736) / 0.050 = <strong>0.67840</strong></code>.<br><code>f[0.850, 0.900] = (0.78333 − 0.75128) / 0.050 = <strong>0.64100</strong></code>.<br><code>f[0.800, 0.850, 0.900] = (0.64100 − 0.67840) / (0.900 − 0.800) = −0.03740 / 0.100 = <strong>−0.37400</strong></code>.'
      },
      {
        type: 'Definition',
        q: 'State the defining Kronecker-delta property of Lagrange basis polynomials Lₖ(x).',
        a: '<code>L<sub>k</sub>(x<sub>k</sub>) = 1</code> and <code>L<sub>k</sub>(x<sub>j</sub>) = 0</code> for all <code>j ≠ k</code>. Also, <code>∑<sub>k=0</sub><sup>n</sup> L<sub>k</sub>(x) = 1</code> identically for all <code>x</code>.'
      },
      {
        type: 'Application',
        q: 'Using the divided differences from the sin x question above, write Newton\'s P₂(x).',
        a: '<code>P₂(x) = 0.71736 + 0.67840(x − 0.800) − 0.37400(x − 0.800)(x − 0.850)</code>.'
      },
      {
        type: 'Exam style',
        q: 'How many distinct data points are required to uniquely determine a degree-2 interpolating polynomial?',
        a: '<strong>3 distinct points</strong> <code>(x₀, y₀), (x₁, y₁), (x₂, y₂)</code> (in general, <code>n + 1</code> points for degree <code>n</code>).'
      }
    ]
  }
]);

/* 70-sen317-12-topics-c.js */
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

/* 70-sen317-80-defs.js */
addDefs('sen317', [
  { term: 'Numerical Analysis', topic: 'N1', def: 'The branch of mathematics and computer science that designs, analyzes, and implements step-by-step arithmetic algorithms to obtain approximate solutions to continuous mathematical problems.', src: 'Lecture Note Sec. 1.0' },
  { term: 'Absolute Error (Ea)', topic: 'N1', def: 'The magnitude of the difference between the exact value p and its numerical approximation p*: Ea = |p − p*|.', src: 'Lecture Note Sec. 1.4' },
  { term: 'Relative Error (Er)', topic: 'N1', def: 'The absolute error divided by the magnitude of the exact value (p ≠ 0): Er = |p − p*| / |p|. Multiplying by 100% yields the percentage error.', src: 'Lecture Note Sec. 1.4' },
  { term: 'Round-off Error', topic: 'N1', def: 'Error caused by representing real numbers with a finite number of digits or bits in floating-point arithmetic (via chopping or rounding).', src: 'Numerical Error Slides' },
  { term: 'Truncation Error', topic: 'N1', def: 'Error caused by terminating an infinite mathematical process (such as a Taylor series or limiting sum) after a finite number of steps.', src: 'Numerical Error Slides' },
  { term: 'Chopping (Truncation to k digits)', topic: 'N1', def: 'Discarding all digits beyond the k-th significant digit (or decimal place) without altering the k-th digit.', src: 'Numerical Error Slides' },
  { term: 'Symmetric Rounding (Round-Half-Up)', topic: 'N1', def: 'Rounding to k significant figures by adding 1 to the k-th digit if the (k+1)-th digit is ≥ 5, and leaving it unchanged if < 5. Course exam rule: 5 s.f.', src: 'Numerical Error Slides · 2026 Exam Rule' },
  { term: 'Significant Figures (s.f.)', topic: 'N1', def: 'All non-zero digits, any zeros between non-zero digits, and any trailing zeros after a decimal point. Leading zeros (e.g. 0.00 in 0.0045) are NOT significant.', src: 'Lecture Note Sec. 1.3' },
  { term: 'IEEE-754 Double Precision', topic: 'N1', def: '64-bit floating-point format with 1 sign bit s, 11 biased exponent bits c (bias 1023), and 52 fraction bits f: x = (−1)^s × 2^(c−1023) × (1 + f).', src: 'Numerical Error Handout' },
  { term: 'Intermediate Value Theorem (IVT)', topic: 'N2', def: 'If f is continuous on [a, b] and f(a)·f(b) < 0 (opposite signs), then there exists at least one root c ∈ (a, b) with f(c) = 0.', src: 'Lecture Note Sec. 2.1' },
  { term: 'Bisection Method', topic: 'N2', def: 'Bracketing root-finding method that repeatedly halves [a, b] at c = (a+b)/2 and keeps the subinterval where f changes sign. Guaranteed linear convergence.', src: 'Lecture Note Sec. 2.9' },
  { term: 'Regula-Falsi (False Position)', topic: 'N2', def: 'Bracketing method that replaces the midpoint with the x-intercept of the secant line through (a, f(a)) and (b, f(b)): c = (a·f(b) − b·f(a)) / (f(b) − f(a)).', src: 'Lecture Note Sec. 2.11' },
  { term: 'Newton-Raphson Method (1D)', topic: 'N2', def: 'Open root-finding method using tangent lines: x_{n+1} = x_n − f(x_n)/f\'(x_n). Achieves quadratic convergence near simple roots when f\'(x_n) ≠ 0.', src: 'Lecture Note Sec. 2.12' },
  { term: 'Jacobian Matrix J(X)', topic: 'N3', def: 'The matrix of first-order partial derivatives of a vector function F(X): entry (i, j) is ∂f_i / ∂x_j. Used to linearize nonlinear systems in Newton\'s method.', src: '3 - System of Nonlinear Equation.pdf' },
  { term: 'Newton\'s Method for Nonlinear Systems', topic: 'N3', def: 'Multivariate iterative solver X^(k+1) = X^(k) − J(X^(k))^(−1) F(X^(k)), requiring J(X^(k)) to be non-singular (det(J) ≠ 0) at every step.', src: '3 - System of Nonlinear Equation.pdf' },
  { term: 'Jacobi Iterative Method', topic: 'N4', def: 'Linear system solver x_i^(k+1) = (1/a_ii)[b_i − ∑_{j≠i} a_ij x_j^(k)] that computes all new components strictly from the previous iterate X^(k).', src: 'Lecture Note Sec. 3.3.1' },
  { term: 'Gauss-Seidel Iterative Method', topic: 'N4', def: 'Linear system solver that immediately substitutes newly computed components x_1^(k+1)…x_{i−1}^(k+1) inside the same iteration; typically converges ~2× faster than Jacobi.', src: 'Lecture Note Sec. 3.3.2' },
  { term: 'Strict Diagonal Dominance', topic: 'N4', def: 'Condition |a_ii| > ∑_{j≠i} |a_ij| for every row i. Sufficient to guarantee convergence of both Jacobi and Gauss-Seidel for any starting guess X^(0).', src: 'Lecture Note Sec. 3.3' },
  { term: 'Method of Least Squares', topic: 'N5', def: 'Curve-fitting technique that finds model parameters minimizing the sum of squared vertical residuals E = ∑ (y_i − P(x_i))² by solving the normal equations.', src: 'Lecture Note Sec. 4.3' },
  { term: 'Normal Equations', topic: 'N5', def: 'The linear system obtained by setting ∂E/∂a_k = 0 for every parameter a_k of a least-squares model.', src: 'Lecture Note Sec. 4.3' },
  { term: 'Exponential Linearization (y = ab^x)', topic: 'N5', def: 'Taking logarithms to transform y = ab^x into the linear form Y = A + Bx (where Y = log y, A = log a, B = log b), solving the 2×2 normal equations, then recovering a = 10^A, b = 10^B.', src: 'Lecture Note Sec. 4.5' },
  { term: 'Polynomial Interpolation', topic: 'N6', def: 'Constructing the unique polynomial P_n(x) of degree ≤ n that passes exactly through n+1 given distinct data points (x_0, y_0), …, (x_n, y_n).', src: 'Lecture Note Sec. 4.6' },
  { term: 'Divided Difference f[x_i, …, x_{i+k}]', topic: 'N6', def: 'Recursive slope ratios used as coefficients in Newton\'s interpolating polynomial: f[x_0, …, x_k] = (f[x_1, …, x_k] − f[x_0, …, x_{k−1}]) / (x_k − x_0).', src: 'Lecture Note Sec. 4.6.2' },
  { term: 'Lagrange Basis Polynomial L_k(x)', topic: 'N6', def: 'Degree-n polynomial ∏_{j≠k} (x − x_j)/(x_k − x_j) satisfying L_k(x_k) = 1, L_k(x_j) = 0 for j ≠ k, and ∑ L_k(x) = 1.', src: 'Lecture Note Sec. 4.6.1' },
  { term: 'Three-Point Midpoint Formula', topic: 'N7', def: 'Centered O(h²) derivative estimate f\'(x_0) ≈ [f(x_0 + h) − f(x_0 − h)] / (2h), with truncation error −(h²/6)f\'\'\'(ξ).', src: 'Lecture Note Sec. 5.0' },
  { term: 'Three-Point Endpoint Formula', topic: 'N7', def: 'One-sided O(h²) derivative estimate f\'(x_0) ≈ [−3f(x_0) + 4f(x_0 + h) − f(x_0 + 2h)] / (2h), with truncation error +(h²/3)f\'\'\'(ξ) (replace h with −h at right edge).', src: 'Lecture Note Sec. 5.0' },
  { term: 'Trapezoidal & Simpson\'s 1/3 Rules', topic: 'N7', def: 'Numerical quadrature rules approximating ∫_a^b f(x) dx by linear trapezoids (any n ≥ 1) or quadratic parabolas (even n, weights 1, 4, 2, …, 4, 1; exact for cubics).', src: 'Lecture Note Sec. 6.0' },
  { term: 'Euler\'s Method & Butcher Tableau (RK)', topic: 'N8', def: 'Single-step ODE solvers for y\' = f(t, y): Euler uses one slope y_{n+1} = y_n + h·f(t_n, y_n), while explicit Runge-Kutta combines s intermediate slopes k_i defined by nodes c_i, lower-triangular matrix A, and weights b_i.', src: 'Lecture Note Sec. 7.0' }
]);

/* 70-sen317-90-past.js */
addPast('sen317', [
  {
    paper: 'Past Exam — February 2026 (pq EXAM.pdf)',
    note: '2 Hours · Q1 Compulsory (25 mks) + Any 2 of Q2–Q5 · Verified to 5 s.f. (symmetric rounding)',
    items: [
      {
        label: 'Q1',
        q: '(a) Fit the least-squares polynomial P₂(x) = a₀ + a₁x + a₂x² to (x, y) = (0, 1.0), (0.15, 1.004), (0.31, 1.031), (0.5, 1.117), (0.6, 1.223), (0.75, 1.422) and compute E. (b) Construct Newton\'s divided difference polynomial for (1.0, 0.7651977), (1.3, 0.6200860), (1.6, 0.4554022), (1.9, 0.2818186), (2.2, 0.1103623) and evaluate P₄(1.5).',
        a: `<p><strong>(a) Degree-2 Least Squares (n = 6):</strong></p>
<ul>
  <li>Exact sums: <code>∑x = 2.3100</code>, <code>∑x² = 1.2911</code>, <code>∑x³ = 0.79604</code>, <code>∑x⁴ = 0.51825</code>, <code>∑y = 6.7970</code>, <code>∑xy = 2.8290</code>, <code>∑x²y = 1.6411</code>.</li>
  <li>Normal equations: <code>6a₀ + 2.31a₁ + 1.2911a₂ = 6.7970</code>; <code>2.31a₀ + 1.2911a₁ + 0.79604a₂ = 2.8290</code>; <code>1.2911a₀ + 0.79604a₁ + 0.51825a₂ = 1.6411</code>.</li>
  <li>Python-verified solution: <strong><code>a₀ = 1.0113, a₁ = −0.32570, a₂ = 1.1473</code></strong>, so <code>P₂(x) = 1.0113 − 0.32570x + 1.1473x²</code> and <strong><code>E = 0.00094525</code></strong>.</li>
</ul>
<div class="warn"><span class="tag w">Slide issue</span>Lecture Note Sec. 4.3 misprinted <code>0.15 × 1.004</code> as <code>1.1506</code> (+1.0 error in <code>∑xy</code>), producing <code>(−2.9047, 33.025, −40.324)</code>. Always compute sums accurately in the exam!</div>
<p><strong>(b) Newton Divided Difference Table (top diagonal):</strong></p>
<ul>
  <li><code>f[x₀] = 0.76520</code>; <code>f[x₀, x₁] = −0.48371</code>; <code>f[x₀, x₁, x₂] = −0.10873</code>; <code>f[x₀,…,x₃] = 0.065878</code>; <code>f[x₀,…,x₄] = 0.0018251</code>.</li>
  <li><code>P₄(1.5) = 0.76520 − 0.48371(0.5) − 0.10873(0.5)(0.2) + 0.065878(0.5)(0.2)(−0.1) + 0.0018251(0.5)(0.2)(−0.1)(−0.4) = <strong>0.51182</strong></code>.</li>
</ul>`
      },
      {
        label: 'Q2',
        q: '(a)–(b) Using the table for f(x) = sin x at x = 0.800 (0.71736), 0.850 (0.75128), 0.900 (0.78333), 0.950 (0.81342), 1.000 (0.84147) with h = 0.050, estimate f\'(0.900) using (i) 3-point midpoint and (ii) 3-point forward endpoint formulas. Compute absolute errors (exact cos 0.900 = 0.62161) and state which is better. (c) Approximate ∫₀² x² dx using Trapezoidal rule (n = 1) and find relative error.',
        a: `<p><strong>(a) 3-Point Midpoint:</strong> <code>f'(0.900) ≈ (0.81342 − 0.75128) / (2 × 0.050) = <strong>0.62140</strong></code>. Absolute error: <code>|0.62161 − 0.62140| = <strong>0.00020997</strong></code> (or <code>0.00021000</code> using rounded 0.62161).</p>
<p><strong>(b) 3-Point Forward Endpoint:</strong> <code>f'(0.900) ≈ (−3(0.78333) + 4(0.81342) − 0.84147) / 0.100 = <strong>0.62220</strong></code>. Absolute error: <code>|0.62161 − 0.62220| = <strong>0.00059003</strong></code>.</p>
<p><strong>Comparison:</strong> The <strong>midpoint formula</strong> is better (error is less than half of endpoint error, matching <code>h²/6</code> vs <code>h²/3</code>).</p>
<p><strong>(c) Basic Trapezoidal on ∫₀² x² dx (n = 1, h = 2):</strong> <code>I<sub>T</sub> = (2/2)[0² + 2²] = <strong>4.0000</strong></code>. Exact value: <code>[x³/3]₀² = 8/3 = 2.6667</code>. Relative error: <code>|2.6667 − 4| / 2.6667 = <strong>0.50000</strong></code> (50%).</p>`
      },
      {
        label: 'Q3',
        q: '(a) Use Regula-Falsi to approximate the root of f(x) = x³ + 4x² − 10 = 0 in [1, 2] (3 iterations). (b) Construct Newton\'s degree-2 polynomial P₂(x) for f(x) = cos x at x₀ = 0, x₁ = 0.6, x₂ = 0.9 and compute P₂(0.45).',
        a: `<p><strong>(a) Regula-Falsi on [1, 2]:</strong> <code>f(1) = −5, f(2) = 14</code> (opposite signs ✓).</p>
<ul>
  <li><strong>Iter 1:</strong> <code>c₁ = (1(14) − 2(−5)) / (14 − (−5)) = <strong>1.2632</strong></code>, <code>f(c₁) = −1.6023 &lt; 0</code> → bracket <code>[1.2632, 2]</code>.</li>
  <li><strong>Iter 2:</strong> <code>c₂ = (1.2632(14) − 2(−1.6023)) / (14 + 1.6023) = <strong>1.3388</strong></code>, <code>f(c₂) = −0.43036 &lt; 0</code> → bracket <code>[1.3388, 2]</code>.</li>
  <li><strong>Iter 3:</strong> <code>c₃ = (1.3388(14) − 2(−0.43036)) / (14 + 0.43036) = <strong>1.3585</strong></code>, <code>f(c₃) = −0.11001</code>.</li>
</ul>
<p><strong>(b) Newton P₂(x) for cos x (radians):</strong> <code>cos(0) = 1.0000</code>, <code>cos(0.6) = 0.82534</code>, <code>cos(0.9) = 0.62161</code>.</p>
<ul>
  <li><code>f[0, 0.6] = (0.82534 − 1)/0.6 = −0.29111</code>; <code>f[0.6, 0.9] = (0.62161 − 0.82534)/0.3 = −0.67909</code>; <code>f[0, 0.6, 0.9] = (−0.67909 + 0.29111)/0.9 = −0.43109</code>.</li>
  <li><code>P₂(x) = 1.0000 − 0.29111x − 0.43109x(x − 0.6)</code>.</li>
  <li><code>P₂(0.45) = 1 − 0.29111(0.45) − 0.43109(0.45)(−0.15) = <strong>0.89810</strong></code> (exact <code>0.90045</code>).</li>
</ul>`
      },
      {
        label: 'Q4',
        q: '(a) Reduce y\'\' − 2y\' + y = t·eᵗ − t, y(0) = 0, y\'(0) = 0 to a system of first-order ODEs. (b) Use the Runge-Kutta method with Butcher Tableau (1 | 1 over | 1/2  1/2) to integrate y\' = y + x, y(0) = −1 on 0 ≤ x ≤ 1.',
        a: `<p><strong>(a) First-Order System Reduction:</strong> Set <code>u₁ = y</code> and <code>u₂ = y'</code>. Then:</p>
<ul>
  <li><code>u₁' = u₂</code>, &nbsp; <code>u₁(0) = 0</code></li>
  <li><code>u₂' = 2u₂ − u₁ + t·e<sup>t</sup> − t</code>, &nbsp; <code>u₂(0) = 0</code></li>
</ul>
<div class="warn"><span class="tag w">Slide issue</span>The printed exam paper omitted the step size <code>h</code> for Q4(b). Always state your chosen <code>h</code> explicitly (e.g. <code>h = 0.1</code>).</div>
<p><strong>(b) Heun's 2-Stage RK (<code>h = 0.1</code>):</strong> <code>k₁ = f(x<sub>n</sub>, y<sub>n</sub>) = y<sub>n</sub> + x<sub>n</sub></code>, <code>k₂ = f(x<sub>n</sub> + h, y<sub>n</sub> + h k₁)</code>, <code>y<sub>n+1</sub> = y<sub>n</sub> + (h/2)(k₁ + k₂)</code>.</p>
<ul>
  <li>Step 1 (<code>x₀ = 0, y₀ = −1</code>): <code>k₁ = −1.0000</code>, <code>k₂ = (−1 − 0.1) + 0.1 = −1.0000</code> → <strong><code>y₁ = −1.1000</code></strong>.</li>
  <li>Step 2 (<code>x₁ = 0.1, y₁ = −1.1</code>): <code>k₁ = −1.0000</code>, <code>k₂ = −1.0000</code> → <strong><code>y₂ = −1.2000</code></strong>.</li>
  <li>Because the exact solution is linear (<code>y(x) = −x − 1</code>), Heun's method is exact at every step: <code>y<sub>n</sub> = −1 − 0.1n</code>, reaching <code>y(1) = −2.0000</code>.</li>
</ul>`
      },
      {
        label: 'Q5',
        q: 'Compute X⁽¹⁾ and X⁽²⁾ using Newton-Raphson\'s method for the nonlinear system x² − 10x + y² + 8 = 0, xy² + x − 10y + 8 = 0 with initial guess X⁽⁰⁾ = (0, 0).',
        a: `<p><strong>Functions &amp; Jacobian:</strong> <code>f₁ = x² − 10x + y² + 8</code>, <code>f₂ = xy² + x − 10y + 8</code>.</p>
<div class="formula">J(x, y) = [ 2x − 10 &nbsp;&nbsp; 2y ; &nbsp; y² + 1 &nbsp;&nbsp; 2xy − 10 ]</div>
<p><strong>Iteration 1 at <code>(0, 0)</code>:</strong> <code>F(0, 0) = [8, 8]<sup>T</sup></code>, <code>J(0, 0) = [−10 &nbsp; 0 ; 1 &nbsp; −10]</code>.</p>
<ul>
  <li>Solve <code>J ΔX = −F</code>: <code>−10Δx = −8 ⇒ Δx = 0.80000</code>; <code>0.8 − 10Δy = −8 ⇒ Δy = 0.88000</code>.</li>
  <li><strong><code>X<sup>(1)</sup> = (0.80000, 0.88000)</code></strong>.</li>
</ul>
<p><strong>Iteration 2 at <code>(0.80000, 0.88000)</code>:</strong></p>
<ul>
  <li><code>f₁ = 0.64 − 8 + 0.7744 + 8 = 1.4144</code>; <code>f₂ = 0.8(0.7744) + 0.8 − 8.8 + 8 = 0.61952</code>.</li>
  <li><code>J = [−8.4000 &nbsp; 1.7600 ; 1.7744 &nbsp; −8.5920]</code>, <code>det(J) = 69.050</code>.</li>
  <li>Solving gives <code>Δx = 0.19179, Δy = 0.11171</code> → <strong><code>X<sup>(2)</sup> = (0.99179, 0.99171)</code></strong> (converging rapidly to the exact root <code>(1, 1)</code>).</li>
</ul>`
      }
    ]
  },
  {
    paper: 'Past Exam — February 2025 (pq exam (2).pdf, Taught Questions)',
    note: 'Untaught Q2(b) PDE classification and Q5 Faddeev-Leverrier/Gaussian Elimination excluded per 2026/2027 syllabus',
    items: [
      {
        label: 'Q1(a),(c)',
        q: '(a) Write down an executable Bisection algorithm. (c) Use the method of least squares to find the best-fit straight line P₁(x) = a₀ + a₁x for (2, 3), (3, 3.7), (4, 5.2), (5, 5.3) and compute P₁(2.9).',
        a: `<p><strong>(a) Executable Bisection Algorithm:</strong></p>
<ol>
  <li>Input <code>a, b, TOL, N<sub>max</sub></code>. Compute <code>fa = f(a)</code>, <code>fb = f(b)</code>.</li>
  <li>If <code>fa · fb ≥ 0</code>, stop (interval does not bracket a root).</li>
  <li>For <code>i = 1</code> to <code>N<sub>max</sub></code>: set <code>c = (a + b) / 2</code>, <code>fc = f(c)</code>.</li>
  <li>If <code>fc == 0</code> or <code>(b − a) / 2 &lt; TOL</code>, output <code>c</code> and stop.</li>
  <li>If <code>fa · fc &lt; 0</code>, set <code>b = c</code>, <code>fb = fc</code>; else set <code>a = c</code>, <code>fa = fc</code>.</li>
  <li>Output failure message if <code>N<sub>max</sub></code> reached.</li>
</ol>
<p><strong>(c) Least-Squares Straight Line (n = 4):</strong> <code>∑x = 14, ∑x² = 54, ∑y = 17.2, ∑xy = 64.4</code>.</p>
<ul>
  <li><code>4a₀ + 14a₁ = 17.2</code> and <code>14a₀ + 54a₁ = 64.4</code> → <strong><code>a₁ = 0.84000, a₀ = 1.3600</code></strong>.</li>
  <li><code>P₁(x) = 1.3600 + 0.84000x</code>; at <code>x = 2.9</code>: <code>P₁(2.9) = 1.36 + 0.84(2.9) = <strong>3.7960</strong></code>.</li>
</ul>`
      },
      {
        label: 'Q3(a)–(c)',
        q: '(a) Define Absolute Error and Relative Error. (b) Evaluate ∫₀² eˣ dx using (i) Trapezoidal rule and (ii) Simpson\'s 1/3 rule. (c) Apply 2 iterations of Gauss-Seidel to 4x₁ − x₂ + x₃ = 7, 4x₁ − 8x₂ + x₃ = −21, −2x₁ + x₂ + 5x₃ = 15 with X⁽⁰⁾ = (1, 2, 2) and compute relative errors (exact (2, 4, 3)).',
        a: `<p><strong>(a)</strong> Absolute error: <code>E<sub>a</sub> = |p − p*|</code>. Relative error: <code>E<sub>r</sub> = |p − p*| / |p|</code> (<code>p ≠ 0</code>).</p>
<p><strong>(b) ∫₀² eˣ dx (exact <code>e² − 1 = 6.3891</code>):</strong></p>
<ul>
  <li>Trapezoidal (<code>n = 1, h = 2</code>): <code>(2/2)(e⁰ + e²) = <strong>8.3891</strong></code>.</li>
  <li>Simpson's 1/3 (<code>n = 2, h = 1</code>): <code>(1/3)(e⁰ + 4e¹ + e²) = <strong>6.4207</strong></code> (abs error <code>0.031672</code>).</li>
</ul>
<p><strong>(c) Gauss-Seidel (2 iterations):</strong> <code>x₁ = (7 + x₂ − x₃)/4</code>, <code>x₂ = (21 + 4x₁ + x₃)/8</code>, <code>x₃ = (15 + 2x₁ − x₂)/5</code>.</p>
<ul>
  <li>Iter 1: <code>(1.7500, 3.7500, 2.9500)</code>.</li>
  <li>Iter 2: <strong><code>(1.9500, 3.9688, 2.9863)</code></strong>.</li>
  <li>Relative errors vs <code>(2, 4, 3)</code>: <code>E<sub>r</sub>(x₁) = 0.025000</code>, <code>E<sub>r</sub>(x₂) = 0.0078125</code>, <code>E<sub>r</sub>(x₃) = 0.0045833</code>.</li>
</ul>`
      },
      {
        label: 'Q4(a)',
        q: 'Recast the Butcher Tableau c = [0, 1/3, 2/3], a₂₁ = 1/3, a₃₁ = 0, a₃₂ = 2/3, b = [1/4, 0, 3/4] into standard explicit Runge-Kutta form.',
        a: `<p>Since <code>A</code> is strictly lower triangular, this is an explicit 3-stage RK method:</p>
<ul>
  <li><code>k₁ = f(t<sub>n</sub>, y<sub>n</sub>)</code></li>
  <li><code>k₂ = f(t<sub>n</sub> + (1/3)h, y<sub>n</sub> + (1/3)h·k₁)</code></li>
  <li><code>k₃ = f(t<sub>n</sub> + (2/3)h, y<sub>n</sub> + (2/3)h·k₂)</code></li>
  <li><code>y<sub>n+1</sub> = y<sub>n</sub> + h · [ (1/4)k₁ + (3/4)k₃ ]</code></li>
</ul>
<p>Check: row sums of <code>A</code> match <code>c</code> (<code>0, 1/3, 2/3</code>) and weights sum to <code>1/4 + 0 + 3/4 = 1</code> ✓.</p>`
      }
    ]
  },
  {
    paper: '2026/2027 Tutorial Sheet — Key Exam Targets (0.2 - CSC317_QUESTIONS)',
    note: 'Directly mirrors Compulsory Q1(a) and Optional Q2(b)',
    items: [
      {
        label: 'Tut Q5',
        q: 'Find the best values of a and b in y = a·bˣ by the method of least squares for (x, y) = (2, 2.5), (5, 2.0), (10, 4.0), (14, 1.4), (20, 0.97), and estimate y when x = 8.',
        a: `<p>Linearize with <code>Y = log<sub>10</sub> y</code>, <code>A = log<sub>10</sub> a</code>, <code>B = log<sub>10</sub> b</code> (<code>n = 5</code>):</p>
<ul>
  <li><code>∑x = 51</code>, <code>∑x² = 725</code>, <code>∑Y = 1.4339</code>, <code>∑xY = 10.104</code>.</li>
  <li>Solve <code>5A + 51B = 1.43393</code> and <code>51A + 725B = 10.1043</code> → <code>A = 0.51207</code>, <code>B = −0.022085</code>.</li>
  <li>Back-transform: <strong><code>a = 10<sup>A</sup> = 3.2514</code></strong>, <strong><code>b = 10<sup>B</sup> = 0.95042</code></strong>.</li>
  <li>Model: <code>y = 3.2514 · (0.95042)<sup>x</sup></code>. At <code>x = 8</code>: <strong><code>y(8) = 2.1646</code></strong>.</li>
</ul>`
      },
      {
        label: 'Tut Q6',
        q: 'Use the 2-stage Runge-Kutta method with Butcher Tableau (1 | 1 over | 1/2  1/2) to compute y₁ and y₂ for y\' = y − t² + 1, y(0) = 0.5 with h = 0.2.',
        a: `<p>This is Heun's 2-stage method: <code>k₁ = f(t<sub>n</sub>, y<sub>n</sub>)</code>, <code>k₂ = f(t<sub>n</sub> + h, y<sub>n</sub> + h k₁)</code>, <code>y<sub>n+1</sub> = y<sub>n</sub> + (h/2)(k₁ + k₂)</code>.</p>
<ul>
  <li><strong>Step 1 (<code>t = 0 → 0.2</code>):</strong> <code>k₁ = 1.5000</code>, <code>k₂ = f(0.2, 0.8) = 1.7600</code> → <strong><code>y₁ = 0.82600</code></strong> (exact <code>0.82930</code>, abs error <code>0.0032986</code>).</li>
  <li><strong>Step 2 (<code>t = 0.2 → 0.4</code>):</strong> <code>k₁ = 1.7860</code>, <code>k₂ = f(0.4, 1.1832) = 2.0232</code> → <strong><code>y₂ = 1.2069</code></strong> (exact <code>1.2141</code>, abs error <code>0.0071677</code>).</li>
</ul>`
      }
    ]
  }
]);

/* 70-sen317-95-guide.js */
setGuide('sen317', `
<h3 class="nb">Format and marks</h3>
<p><strong>PAU-SEN 317 Introduction to Numerical Analysis, first semester.</strong> Exam date <strong>Thu 17 Dec 2026, 12:00 – 2:00 pm</strong> (2 hours). Format: <strong>Answer Question 1 (Compulsory, 25 marks) plus ANY TWO of Questions 2–5</strong>. Every numerical answer MUST be reported to <strong>5 significant figures using symmetric rounding</strong> unless the question explicitly specifies otherwise.</p>

<h3 class="nb">Confirmed 2026/2027 exam blueprint</h3>
<div class="tablewrap"><table><thead><tr><th>Question</th><th>Status</th><th>Topics tested</th><th>How to score full marks</th></tr></thead><tbody>
  <tr><td><strong>Q1</strong></td><td>Compulsory (25 mks)</td><td><strong>N5</strong> Exponential Fit (<code>y = ab<sup>x</sup></code>) + <strong>N6</strong> Newton Divided Difference <code>P₂(x)</code></td><td>Linearize with <code>log<sub>10</sub></code>, show the full <code>x, x², Y, xY</code> table, back-transform <code>a = 10<sup>A</sup>, b = 10<sup>B</sup></code>. Draw the divided difference table cleanly and read the top diagonal.</td></tr>
  <tr><td><strong>Q2</strong></td><td>Optional</td><td><strong>N8</strong> Euler + Runge-Kutta (Butcher Tableau) + <strong>N1</strong> Absolute Error</td><td>Keep 7–8 digits internally during <code>k₁, k₂</code> calculations; explicitly write <code>E<sub>a</sub> = |y<sub>exact</sub> − y<sub>approx</sub>|</code> before substituting.</td></tr>
  <tr><td><strong>Q3</strong></td><td>Optional</td><td><strong>N3</strong> 2×2 Nonlinear Systems (Jacobian + Newton's Method)</td><td>Move all constants to LHS first; write symbolic <code>J(x, y)</code> (Row 1 = <code>f₁</code>, Row 2 = <code>f₂</code>); use the 2×2 inverse shortcut cleanly.</td></tr>
  <tr><td><strong>Q4</strong></td><td>Optional</td><td><strong>N4</strong> Jacobi/Gauss-Seidel Formulas &amp; Solve + <strong>N6</strong> Lagrange (deg ≤ 2)</td><td>Memorize both summation formulas; always verify <code>L₀ + L₁ + L₂ = 1</code> before multiplying by <code>y<sub>k</sub></code>.</td></tr>
  <tr><td><strong>Q5</strong></td><td>Optional</td><td><strong>N7</strong> 3-Point Diff + Trap/Simpson + Rel Error + <strong>N2</strong> Regula-Falsi</td><td>Divide by <code>2h</code> in 3-point diff; verify <code>f(a)f(b) &lt; 0</code> in Regula-Falsi; explicitly state midpoint beats endpoint.</td></tr>
</tbody></table></div>

<h3 class="nb">Untaught sections of the lecture note (skip for exam)</h3>
<p><code>0 - CSC317 2026 LECTURE NOTE.docx</code> is a broad manual containing several chapters Prof. Muka did <strong>NOT</strong> teach in 2026/2027. Do not waste revision time on these:</p>
<ul>
  <li><strong>Direct linear solvers:</strong> Gaussian Elimination, LU decomposition, Matrix Inversion (<code>pq exam (2) Q5b</code>, <code>pq CA1 24</code>).</li>
  <li><strong>Continuous least squares:</strong> Integral least squares (Lecture Note Sec. 4.5 continuous exercises).</li>
  <li><strong>Linear Multistep Methods (LMM):</strong> Adams-Bashforth, Adams-Moulton, BDF.</li>
  <li><strong>Partial Differential Equations (PDEs):</strong> Second-order PDE classification by discriminant (<code>pq exam (2) Q2b</code>).</li>
  <li><strong>Eigenvalues &amp; optimization:</strong> Faddeev-Leverrier algorithm (<code>pq exam (2) Q5a</code>), power method, optimization.</li>
</ul>

<h3 class="nb">5-minute pre-exam calculator &amp; rounding checklist</h3>
<ol class="steps">
  <li><strong>Switch calculator to RAD mode</strong> immediately whenever any trig function (<code>sin, cos, tan</code>) appears.</li>
  <li><strong>5 s.f. Symmetric Rounding:</strong> Count from the first non-zero digit. If the 6th significant digit is <code>5–9</code>, round the 5th digit UP. Keep 7–8 digits internally during intermediate steps.</li>
  <li><strong>Fastest optional pair:</strong> For most students, <strong>Q4</strong> (Jacobi + Lagrange) and <strong>Q5</strong> (3-pt diff + Trap/Simp + Regula-Falsi) have the lowest risk of cascading errors, while <strong>Q3</strong> (2×2 Newton) is super fast if you are comfortable with partial derivatives and 2×2 inverses.</li>
</ol>
`);
