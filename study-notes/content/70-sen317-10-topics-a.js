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
