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
