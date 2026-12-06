setGuide('sen313', `
<h3 class="nb">Format and marks</h3>
<p><strong>PAU-SEN 313 Compiler Construction, first semester.</strong> Exam date <strong>Sat 12 Dec 2026, 11:30 am – 2:30 pm</strong> (3 hours). Format: <strong>Answer Question 1 (Compulsory, 20 marks) plus ANY THREE of Questions 2–6 (15 marks each) = 65 marks</strong>. An Appendix with <code>FIRST</code>/<code>FOLLOW</code> and Operator Precedence rules is usually provided — watch out for the printed typo in <code>FOLLOW</code> missing <code>ε</code>!</p>

<h3 class="nb">Topic-by-topic exam likelihood</h3>
<div class="tablewrap"><table><thead><tr><th>Topic</th><th>Likelihood</th><th>Typical marks</th><th>Must-know skill</th></tr></thead><tbody>
  <tr><td><strong>C2</strong> Lexical DFA &amp; Tokenization</td><td>Guaranteed (Q1)</td><td>20</td><td>Draw DFA stripping <code>//</code> &amp; <code>#include</code>, list accepting states, itemize tokens</td></tr>
  <tr><td><strong>C2</strong> Regex→NFA, Powerset, Minimization</td><td>Very High</td><td>7–10</td><td><code>ε-closure(move(D, a))</code> table + partition refinement</td></tr>
  <tr><td><strong>C3</strong> CFGs, Ambiguity, Left Recursion &amp; LL(1)</td><td>Very High (Q4–Q6)</td><td>15–30</td><td>Two leftmost derivations, <code>FIRST/FOLLOW</code>, LL(1) table &amp; stack trace</td></tr>
  <tr><td><strong>C4</strong> Operator Precedence &amp; Shift-Reduce / CLR(1)</td><td>High (Q2–Q3)</td><td>8–15</td><td><code>LEADING/TRAILING</code>, <code>⋖ ≐ ⋗</code> table, CLR(1) lookahead <code>FIRST(βa)</code></td></tr>
  <tr><td><strong>C5–C6</strong> Kobo Code, Scoping, TAC &amp; Quadruples</td><td>High (2026/27)</td><td>10–15</td><td>Trace Kobo lexical scope, Resolver rules, TAC/Quadruples vs Triples</td></tr>
</tbody></table></div>

<h3 class="nb">Kobo code-reading rule (Francis's exam note)</h3>
<p>Your lecturer (Francis Okocha-Ojeah) confirmed you will <strong>NOT</strong> be asked to write full compiler code from scratch in the exam — instead, you will be asked questions <strong>about</strong> the Kobo compiler you built in CA1–CA3 (e.g. why keywords use a hash table, why <code>print 5.;</code> fails in the scanner, how recursive descent enforces precedence, how the Resolver catches <code>var a = a;</code>, and what a lexically-scoped Kobo snippet prints).</p>

<h3 class="nb">High-value traps to avoid</h3>
<ul>
  <li><strong>Ambiguity proof:</strong> Never compare one leftmost derivation with one rightmost derivation — always show <strong>two distinct leftmost derivations</strong> (or two parse trees) for the same string.</li>
  <li><strong>FOLLOW sets:</strong> <code>ε</code> NEVER belongs in <code>FOLLOW(A)</code>, even if the exam Appendix accidentally omits the word <code>ε</code> after "except".</li>
  <li><strong>Operator precedence:</strong> <code>+ ⋖ *</code> (shift <code>*</code>) and <code>* ⋗ +</code> (reduce <code>*</code>).</li>
  <li><strong>Quadruples vs Triples:</strong> Quadruples store an explicit <code>result</code> column so the optimizer can freely reorder instructions without breaking row pointers.</li>
</ul>
`);
