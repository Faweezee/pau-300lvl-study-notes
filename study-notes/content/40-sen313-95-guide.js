setGuide('sen313', `
<h3 class="nb">Exam Date, Structure &amp; Syllabus Scope (Updated 3 Dec)</h3>
<p><strong>PAU-SEN 313 / CSC 312 Compiler Construction I (3 Units).</strong> Exam date: <strong>Saturday 12 December 2026, 11:30 am – 2:30 pm</strong> (<strong>3 hours</strong>). Total weight: <strong>65 marks (65% of final course grade)</strong>.</p>
<div class="callout">
  <strong>Selection Rule (Course Outline <code>0.1</code> — 4 Questions Total, 65 Marks):</strong>
  <ul>
    <li><strong>Question 1 — COMPULSORY (20 marks):</strong> Applied C or Java program — lexical scanner DFA (stripping <code>//</code> comments &amp; <code>#include</code> headers, accepting states, tokenisation) and/or full end-to-end LL(1) grammar transformation, tables &amp; trace.</li>
    <li><strong>Choose TWO of Questions 2, 3, and 4 (15 marks each = 30 marks):</strong> Finite Automata (NFA, Thompson, Powerset, Minimisation), CFGs/Ambiguity, Shift-Reduce &amp; Operator Precedence.</li>
    <li><strong>Choose ONE of Questions 5 and 6 (15 marks):</strong> LL(1) full construction/trace, Ambiguity/Left-Recursion fixes, LR/SLR/CLR/LALR tables &amp; traces, or Kobo Semantic/Resolver/Interpreter analysis.</li>
  </ul>
  <p><em>Note on past-paper wording:</em> Both 2024/25 and 2025/26 exam papers printed "Answer Question ONE (1) and any other three questions", while Course Outline <code>0.1</code> specifies the 2-of-(Q2–Q4) + 1-of-(Q5–Q6) split. Read the cover sheet instructions carefully in the hall and follow whatever is printed on the actual paper!</p>
</div>
<div class="warn"><span class="tag w">Syllabus Exclusion — Dec 3 Portal Update</span><strong><code>(old) Lesson 11.pptx</code> (Intermediate Code Generation: Three-Address Code, Quadruples, Triples, Indirect Triples) was REMOVED from the portal on 3 Dec and is EXCLUDED from the examinable syllabus!</strong> Only the high-level definition of Three-Address Code from <strong>Lesson 01 (Slides 30 &amp; 42)</strong> remains in scope. Your examinable scope is strictly <strong>Lessons 01–10 + CA1 Scanner, CA2 Parser, CA3 Resolver &amp; Interpreter Code Slides + Kobo Language Specification (v0.3)</strong>.</div>

<h3 class="nb">What Francis Okocha-Ojeah &amp; Taiwo Amoo Reward (Marking-Scheme Rules)</h3>
<ul>
  <li><strong>No raw Rust from scratch — ONLY explain &amp; trace Kobo:</strong> Francis confirmed you will <em>not</em> be asked to write Rust code from scratch, but you WILL be asked questions <strong>about</strong> the Kobo compiler you built (e.g., why <code>peek_next()</code> is needed on <code>5.</code>, why <code>assignment()</code> parses with <code>or()</code> first and returns <code>Ok(other)</code>, why <code>synchronise()</code> advances before checking and sets <code>depth = 0</code>, how <code>declare → init → define</code> handles <code>var a = a + 1;</code>, why Kobo has no closures, and exact Section 5.1 error strings + exit codes).</li>
  <li><strong>"A table or diagram with no working earns nothing" (Lessons 03, 04, 09):</strong> Always show intermediate steps: NFA tables &amp; ε-closures before subset DFA; explicit reachability check + group-destination working tables + repeating <code>(k)-Equivalence == (k−1)-Equivalence</code> for DFA minimisation; every unit/<code>ε</code> step in derivations; augmented numbered grammar + every item set with <code>"reached from"</code> (checking ALL built states!) + <code>FOLLOW</code> / lookaheads before LR tables.</li>
  <li><strong>Check your Appendix carefully:</strong> PAU past papers include a 2-page Appendix with <code>FIRST</code>, <code>FOLLOW</code>, <code>LEADING</code>, <code>TRAILING</code>, and Operator-Precedence rules — BOTH past papers accidentally truncated <code>ε</code> after <code>Follow(B) = First(β) except</code>! Always exclude <code>ε</code> from <code>FOLLOW</code>.</li>
</ul>

<h3 class="nb">Topic-by-Topic Exam Likelihood (Based on Past Papers &amp; LMS Tests)</h3>
<p><em>These patterns come strictly from analysing the 2024/25 &amp; 2025/26 papers, Course Outline 0.1, and LMS Tests 1–2 — not knowledge of the unseen exam.</em></p>
<div class="tablewrap"><table>
<thead><tr><th>Topics</th><th>Likelihood</th><th>Typical Marks</th><th>Core High-Yield Skills</th></tr></thead>
<tbody>
<tr><td><strong>C1–C2</strong> Pipeline, Tokens, Regex &amp; Q1 Scanner DFA</td><td>Guaranteed (Q1)</td><td>15–20</td><td>Draw single-start scanner DFA stripping <code>//</code> &amp; <code>#include</code>, list accepting states, itemise tokens, regex overlap traps</td></tr>
<tr><td><strong>C3–C4</strong> Thompson NFA, Subset DFA &amp; Minimisation</td><td>Very High (Q2–Q3)</td><td>7–12</td><td><code>ε-closure(move(S,a))</code> BFS queue + trap <code>∅</code>; unreachable-first + <code>k-Equivalence</code> table; complementation trap</td></tr>
<tr><td><strong>C5–C6</strong> CFGs, Ambiguity, Left-Rec/Factoring &amp; LL(1)</td><td>Guaranteed (Q4–Q6)</td><td>15–30</td><td>Write CFGs, draw 2 parse trees for ambiguity, remove LR/factor, <code>FIRST/FOLLOW</code>, <code>M[A,a]</code>, reversed-push stack trace</td></tr>
<tr><td><strong>C7</strong> Shift-Reduce &amp; Operator Precedence</td><td>Very High (Q2–Q4)</td><td>6–11</td><td>Identify handles (rightmost derivation check), <code>LEADING/TRAILING</code> (1 NT deep!), 5 relation rules, <code>N</code>-equivalence trace</td></tr>
<tr><td><strong>C8</strong> LR(0), SLR(1), CLR(1) &amp; LALR(1)</td><td>Very High (Q2 / Q6)</td><td>12–15</td><td>Canonical collection (dedup + <code>"reached from"</code>), SLR pointer conflict, CLR <code>FIRST(βa)</code>, LALR merge, <code>GOTO[new_top, LHS]</code></td></tr>
<tr><td><strong>C9</strong> Scope, Types, Attributes &amp; Kobo CA1–CA3 Code</td><td>High (2026/27 New)</td><td>10–15</td><td>Symbol-table stack, lexical vs dynamic scope, formal type rules, S-attributed vs inherited, Kobo error strings &amp; exit codes</td></tr>
<tr><td><strong>C10</strong> Kobo Code Knowledge &amp; Kahoot Prep</td><td>Confirmed Format!</td><td>5–15</td><td>Predict <code>--tokens</code>, <code>--ast</code>, opening-line string errors, <code>Error at '='</code>, call counts (<code>primary()</code>/<code>factor()</code>), <code>var a=a+1</code>, lexical scope &amp; <code>return</code> unwinding</td></tr>
</tbody></table></div>

<h3 class="nb">Recommended 3-Hour (180-Minute) Exam Time Plan</h3>
<div class="tablewrap"><table>
<thead><tr><th>Window</th><th>Duration</th><th>Task</th></tr></thead>
<tbody>
<tr><td><strong>0:00 – 0:08</strong></td><td>8 mins</td><td>Read the ENTIRE paper carefully. Confirm the exact selection rule on page 1. Choose your strongest 3 elective questions immediately (prefer deterministic table questions like LL(1), Operator Precedence, Subset/Minimisation, or CLR(1) where full marks are guaranteed!).</td></tr>
<tr><td><strong>0:08 – 0:53</strong></td><td>45 mins</td><td><strong>Question 1 (Compulsory, 20 marks):</strong> Draw the DFA cleanly with clear accepting double circles + comment/preprocessor strip loops, list every accepting state &amp; token type, and itemise tokens line by line (re-counting strings as 1 token!).</td></tr>
<tr><td><strong>0:53 – 1:31</strong></td><td>38 mins</td><td><strong>Elective #1 (15 marks)</strong> — show every table, closure, and working line.</td></tr>
<tr><td><strong>1:31 – 2:09</strong></td><td>38 mins</td><td><strong>Elective #2 (15 marks)</strong> — verify shift-reduce traces upwards as rightmost derivations; verify LL(1) matches spell the input.</td></tr>
<tr><td><strong>2:09 – 2:47</strong></td><td>38 mins</td><td><strong>Elective #3 (15 marks)</strong> — double-check every LR <code>goto</code> against ALL built states and verify <code>GOTO[new_top, LHS]</code>.</td></tr>
<tr><td><strong>2:47 – 3:00</strong></td><td>13 mins</td><td><strong>Final Audit:</strong> Check Q1 token count, check no <code>ε</code> snuck into any <code>FOLLOW</code> set, check every DFA minimisation ends with a repeating <code>k-Equivalence</code> line, and check every sub-part (i, ii, iii…) was answered.</td></tr>
</tbody></table></div>

<h3 class="nb">Kobo Quick-Reference Table: Constants, Exit Codes &amp; Closed Section 5.1 Error Catalogue</h3>
<div class="tablewrap"><table>
<thead><tr><th>Item / Rule</th><th>Exact Kobo Spec / Official Code-Slide Value</th></tr></thead>
<tbody>
<tr><td><strong>Exit Codes (Spec Sec 5)</strong></td><td><code>0</code> = ran to completion (or clean <code>--tokens</code>/<code>--ast</code>) · <code>65</code> = any scan or parse error (zero stdout, stderr only, never executed) · <code>70</code> = runtime error (stderr, after prior stdout)</td></tr>
<tr><td><strong>Key Limits &amp; Structures</strong></td><td>34 token types (12 keywords own types) · <code>MAX_NESTING = 250</code> (parser depth guard) · <code>MAX_FRAMES = 500</code> (interpreter call stack guard) · <code>Resolver</code>: flat <code>Vec&lt;Local&gt;</code> · <code>Environment</code>: <code>scopes: Vec&lt;HashMap&gt;</code> + <code>frames: Vec&lt;usize&gt;</code> (NO closures!)</td></tr>
<tr><td><strong>Truthiness &amp; Values</strong></td><td>ONLY <code>false</code> &amp; <code>nil</code> are falsey; <strong><code>0</code> &amp; <code>""</code> are truthy</strong> · <code>-0</code> prints <code>-0</code>, <code>-0 == 0</code> is <code>true</code>, <code>1 / -0</code> is <code>Division by zero.</code> · <code>and</code>/<code>or</code> short-circuit and return an <strong>operand</strong></td></tr>
<tr><td><strong>4 Error Formats</strong></td><td>Scan: <code>[line N] Error: &lt;msg&gt;</code> · Parse: <code>[line N] Error at '&lt;lex&gt;': &lt;msg&gt;</code> · Parse EOF: <code>[line N] Error at end: &lt;msg&gt;</code> · Runtime: <code>[line N] Runtime error: &lt;msg&gt;</code></td></tr>
<tr><td><strong>Scan Errors (2 total)</strong></td><td><code>Character is not part of any token.</code> · <code>String is never closed.</code> (reported at <em>opening</em> line!)</td></tr>
<tr><td><strong>Parse Errors (20 total)</strong></td><td><code>Expect expression.</code> · <code>Expect ')' after expression.</code> · <code>Expect variable name.</code> · <code>Cannot assign to this expression.</code> · <code>Expect ';' after value.</code> · <code>Expect ';' after expression.</code> · <code>Expect ';' after variable declaration.</code> · <code>Expect '}' after block.</code> · <code>Expect '(' after 'if'.</code> · <code>Expect ')' after if condition.</code> · <code>Expect '(' after 'while'.</code> · <code>Expect ')' after while condition.</code> · <code>Too deeply nested.</code> · <code>Expect function name.</code> · <code>Expect '(' after function name.</code> · <code>Expect parameter name.</code> · <code>Expect ')' after parameters.</code> · <code>Expect '{' before function body.</code> · <code>Expect ')' after arguments.</code> · <code>Expect ';' after return value.</code></td></tr>
<tr><td><strong>Runtime Errors (8 total)</strong></td><td><code>Operands must be numbers.</code> · <code>Operands must be two numbers or two strings.</code> · <code>Operand must be a number.</code> · <code>Division by zero.</code> · <code>Variable '&lt;name&gt;' is not defined.</code> · <code>This value is not a function.</code> · <code>Expected &lt;M&gt; arguments but got &lt;N&gt;.</code> · <code>Stack overflow.</code></td></tr>
</tbody></table></div>

<h3 class="nb">Last-Day High-Value Traps Checklist (12 Mistakes That Cost Easy Marks)</h3>
<ol>
  <li><strong><code>var 1x = 2;</code> in Kobo is a PARSE error (not scan!):</strong> Scanner emits <code>NUMBER '1'</code> + <code>IDENTIFIER 'x'</code>; parser throws <code>Error at '1': Expect variable name.</code></li>
  <li><strong>Incomplete DFA complementation fails:</strong> ALWAYS add an explicit trap state <code>T</code> before flipping accepting and non-accepting states.</li>
  <li><strong>DFA minimisation order:</strong> Delete unreachable states <em>first</em>; compare <em>destination groups</em> (not raw rows!); stop only when <code>k-Equivalence == (k−1)-Equivalence</code>.</li>
  <li><strong>Minimal DFA count for "ends in <code>w</code>" / "contains <code>w</code>":</strong> Length <code>k</code> pattern needs <code>k + 1</code> states (<code>(a|b)*abb</code> → <strong>4</strong>; contains <code>abab</code> → <strong>5</strong>).</li>
  <li><strong>Ambiguity proof:</strong> Always draw <strong>two distinct parse trees</strong> (or two distinct leftmost derivations) for ONE string — never compare 1 leftmost with 1 rightmost!</li>
  <li><strong><code>ε</code> NEVER enters <code>FOLLOW</code>; <code>$</code> NEVER enters <code>FIRST</code>.</strong> Check nullable LL(1) collisions: <code>FIRST(A) ∩ FOLLOW(A) ≠ ∅</code> fails LL(1)!</li>
  <li><strong><code>LEADING</code> / <code>TRAILING</code> look ONE non-terminal deep:</strong> <code>+ ∈ LEADING(E)</code>, <code>not ∈ TRAILING(N)</code> → <code>not &gt; and</code>!</li>
  <li><strong>LR <code>goto(I, X)</code> ALWAYS runs <code>closure()</code></strong> after moving the dot (e.g. <code>goto(I₀, '(')</code> has <strong>7</strong> items in the expression grammar!), and deduplicates against EVERY state built so far.</li>
  <li><strong>LR reduce pops <code>|RHS|</code> pairs and pushes <code>GOTO[new_top, LHS]</code></strong> — NEVER look up <code>GOTO</code> using the popped state!</li>
  <li><strong>LALR merging</strong> can NEVER create a Shift-Reduce conflict, ONLY a Reduce-Reduce conflict.</li>
  <li><strong>Kobo <code>synchronise()</code></strong> resets <code>self.depth = 0</code> and advances <code>self.current += 1</code> <em>before</em> checking <code>;</code> and the 6 keywords (<code>fun, var, if, while, print, return</code>).</li>
  <li><strong>Kobo CA3 Resolver reports ZERO errors</strong> and uses <code>declare (initialised: false) → resolve initialiser → define (initialised: true)</code> so <code>var a = a + 1;</code> sees the outer/earlier <code>a</code>.</li>
</ol>
`);
