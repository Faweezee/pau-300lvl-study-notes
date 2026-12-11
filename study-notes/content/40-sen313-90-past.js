addPast('sen313', [
  {
    paper: 'PAU-CSC 312 / SEN 313 — 2025/2026 First Semester Exam (EXAM.pdf)',
    note: '3 Hours · 65 Marks · Printed instructions: Answer Q1 (Compulsory, 20 mks) + Any 3 of Q2–Q6 (15 mks each). Appendix provided (contains FOLLOW typo missing ε).',
    items: [
      {
        label: 'Q1 (Compulsory, 20 marks) — C sqrt(n) Scanner DFA & Full Tokenization',
        marks: 20,
        q: `<p><strong>(a)</strong> Go through the C source code below (calculating the square root of a number):<br>
<code>// C Program to calculate the square root of a number</code><br>
<code>#include &lt;stdio.h&gt;</code><br>
<code>#include &lt;math.h&gt;</code><br>
<code>int main() { double n, result; printf("Enter a number to calculate its square root\\n"); scanf("%lf", &amp;n); result = sqrt(n); printf("Square root of %.2lf = %.2lf\\n", n, result); return 0; }</code><br>
(i) Design the state transition diagram for the "Deterministic Finite Automata (NFA)" that recognizes every token in the C source program above (8 mks).<br>
(ii) Show that your transition diagram strips or doesn't accept comments and pre-processor headers in the source program (3 mks).<br>
(iii) Write each accepting state in your state transition diagram and the corresponding type of token it accepts (3 mks).<br>
<strong>(b)</strong> Itemize the tokens in the source code (6 mks).</p>`,
        a: `<div class="warn"><span class="tag w">Paper Issues Flagged</span>(1) Q1(a)(i) prints "Deterministic Finite Automata (NFA)" — DFA and NFA are distinct; design a <strong>DFA</strong> (deterministic single transition per disjoint character class) and note the typo briefly. (2) In Q1(b)'s reprinted snippet on page 2, the final closing brace <code>}</code> was accidentally dropped by the typist; include <code>&lt;RBRACE, }&gt;</code> with a brief parenthetical note if itemising from Q1(a) or omit with a note if itemising Q1(b) verbatim.</div>
<p><strong>(a)(i)–(ii) Unified Scanner DFA (Start State <code>q₀</code>) &amp; Comment/Preprocessor Stripping:</strong></p>
<div class="diagram">                 ┌─ space, \t, \r, \n ─┐ (ignored)
                 ▼                     │
  start ───► ( q0 ) ───────────────────┘
               │
  ┌────────────┼──────────────┬──────────────┬──────────────┬───────────────┬───────────────┐
  │ /          │ #            │ [A-Za-z_]    │ [0-9]        │ "             │ =, &amp;          │ ( ) { } , ;
  ▼            ▼              ▼              ▼              ▼               ▼               ▼
(q_sl)       (q_pre)       ((q_id))◄─┐    ((q_num))◄─┐   (q_str)◄─┐     ((q_op))        ((q_delim))
  │ /          │ ≠\n          │      │       │       │      │ ≠"  │     OPERATOR        DELIMITER
  ▼            └─┘            └──────┘       └───────┘      └─────┘
(q_comm)◄─┐    │ \n         [A-Za-z0-9_]     [0-9]          │ "
  │ ≠\n   │    └──► q0                                      ▼
  └───────┘    (stripped:                               ((q_str_end))
  │ \n          no token!)                              STRING_LITERAL
  └──► q0 (comment stripped: no token!)</div>
<p><strong>How stripping works (3 mks):</strong> Both <code>q_comm</code> (reached via <code>//</code>) and <code>q_pre</code> (reached via <code>#</code>) are <em>non-accepting</em> states that loop on every character <code>≠ '\\n'</code> and transition directly back to start state <code>q₀</code> upon reading <code>'\\n'</code> (or EOF) without emitting any token. Whitespace likewise loops on non-accepting <code>q₀</code>.</p>
<p><strong>(a)(iii) Accepting States &amp; Token Categories (3 mks):</strong></p>
<ul>
  <li><code>q_id</code>: <strong>KEYWORD</strong> (if lexeme matches C keyword table: <code>int, double, return</code>) or <strong>IDENTIFIER</strong> (otherwise: <code>main, n, result, printf, scanf, sqrt</code>).</li>
  <li><code>q_num</code>: <strong>INT_LITERAL / NUMBER</strong> (<code>0</code>).</li>
  <li><code>q_str_end</code>: <strong>STRING_LITERAL</strong> (<code>"Enter a number...\\n"</code>, <code>"%lf"</code>, <code>"Square root of %.2lf = %.2lf\\n"</code>).</li>
  <li><code>q_op</code>: <strong>OPERATOR</strong> (<code>=</code> assignment, <code>&amp;</code> address-of).</li>
  <li><code>q_delim</code>: <strong>DELIMITER / PUNCTUATOR</strong> (<code>( ) { } , ;</code>).</li>
</ul>
<p><strong>(b) Itemized Token Stream (6 mks — comment and both <code>#include</code> lines stripped; 42 tokens total incl. closing <code>}</code>):</strong></p>
<div class="tablewrap"><table>
<thead><tr><th>Source Line</th><th>Tokens Emitted</th><th>Count</th></tr></thead>
<tbody>
<tr><td><code>int main()</code></td><td><code>&lt;KEYWORD, int&gt; &lt;ID, main&gt; &lt;LPAREN, (&gt; &lt;RPAREN, )&gt;</code></td><td>4</td></tr>
<tr><td><code>{</code></td><td><code>&lt;LBRACE, {&gt;</code></td><td>1</td></tr>
<tr><td><code>double n, result;</code></td><td><code>&lt;KEYWORD, double&gt; &lt;ID, n&gt; &lt;COMMA, ,&gt; &lt;ID, result&gt; &lt;SEMI, ;&gt;</code></td><td>5</td></tr>
<tr><td><code>printf("Enter...\\n");</code></td><td><code>&lt;ID, printf&gt; &lt;LPAREN, (&gt; &lt;STRING, "Enter a number to calculate its square root\\n"&gt; &lt;RPAREN, )&gt; &lt;SEMI, ;&gt;</code></td><td>5</td></tr>
<tr><td><code>scanf("%lf", &amp;n);</code></td><td><code>&lt;ID, scanf&gt; &lt;LPAREN, (&gt; &lt;STRING, "%lf"&gt; &lt;COMMA, ,&gt; &lt;OP, &amp;&gt; &lt;ID, n&gt; &lt;RPAREN, )&gt; &lt;SEMI, ;&gt;</code></td><td>8</td></tr>
<tr><td><code>result = sqrt(n);</code></td><td><code>&lt;ID, result&gt; &lt;OP, =&gt; &lt;ID, sqrt&gt; &lt;LPAREN, (&gt; &lt;ID, n&gt; &lt;RPAREN, )&gt; &lt;SEMI, ;&gt;</code></td><td>7</td></tr>
<tr><td><code>printf("Square...\\n", n, result);</code></td><td><code>&lt;ID, printf&gt; &lt;LPAREN, (&gt; &lt;STRING, "Square root of %.2lf = %.2lf\\n"&gt; &lt;COMMA, ,&gt; &lt;ID, n&gt; &lt;COMMA, ,&gt; &lt;ID, result&gt; &lt;RPAREN, )&gt; &lt;SEMI, ;&gt;</code></td><td>9</td></tr>
<tr><td><code>return 0;</code></td><td><code>&lt;KEYWORD, return&gt; &lt;NUM, 0&gt; &lt;SEMI, ;&gt;</code></td><td>3</td></tr>
<tr><td><code>}</code> (present in Q1(a))</td><td><code>&lt;RBRACE, }&gt;</code> (omitted in Q1(b) print → 41 without, 42 with)</td><td>1</td></tr>
</tbody></table></div>`
      },
      {
        label: 'Q2 (15 marks) — Compact NFA, 9-State Powerset DFA & Operator Precedence on (id+id)*id',
        marks: 15,
        q: `<p><strong>(a)</strong> Draw the state diagram of an NFA <code>M</code> recognising <code>a* b (b ∪ ab)* a</code> over <code>Σ = {a, b}</code>. Avoid unnecessary states (3 mks).<br>
<strong>(b)</strong> Build a DFA equivalent to the given 4-state ε-NFA (start <code>q₀</code>, accept <code>q₃</code>; <code>q₀ —ε→ q₁, q₂</code>, <code>q₀ —1→ q₃</code>, <code>q₁ —0→ q₃</code>, <code>q₂ —0→ q₀</code>, <code>q₂ —1→ q₁</code>, <code>q₃ —1→ q₂</code>) using powerset construction; show only reachable states and do not simplify (4 mks).<br>
<strong>(c)</strong> For <code>E → E+T | T, T → T*F | F, F → (E) | id</code>: (i) construct LEADING &amp; TRAILING, (ii) compute precedence relation table, (iii) parse <code>(id+id)*id</code> using operator-precedence parsing (8 mks).</p>`,
        a: `<p><strong>(a) Compact 4-State NFA for <code>a* b (b ∪ ab)* a</code> (3 mks):</strong></p>
<div class="diagram">          ┌─ a ─┐            ┌─ b ─┐
          ▼     │            ▼     │
start ─► (s0) ──┴── b ──► (s1) ────┴── a ──► ((s3))
                           │ ▲
                         a │ │ b
                           ▼ │
                          (s2)</div>
<p>State <code>s₀</code> consumes <code>a*</code> then moves on <code>b</code> to <code>s₁</code>; <code>s₁</code> loops on <code>b</code> or cycles <code>s₁ —a→ s₂ —b→ s₁</code> for <code>(b ∪ ab)*</code>, and nondeterministically takes <code>a → s₃</code> (accept) for the final <code>a</code>.</p>

<p><strong>(b) Reachable Powerset DFA — 9 States Including <code>∅</code> (Python-verified, 4 mks):</strong><br>
Closures: <code>ε-cl(q₀) = {q₀,q₁,q₂}</code>; <code>ε-cl(q₁) = {q₁}</code>; <code>ε-cl(q₂) = {q₂}</code>; <code>ε-cl(q₃) = {q₃}</code>.</p>
<div class="tablewrap"><table>
<thead><tr><th>DFA State</th><th>On <code>0</code></th><th>On <code>1</code></th></tr></thead>
<tbody>
<tr><td><code>→ {q₀, q₁, q₂}</code></td><td><code>{q₀, q₁, q₂, q₃}</code></td><td><code>{q₁, q₃}</code></td></tr>
<tr><td><code>* {q₀, q₁, q₂, q₃}</code></td><td><code>{q₀, q₁, q₂, q₃}</code></td><td><code>{q₁, q₂, q₃}</code></td></tr>
<tr><td><code>* {q₁, q₃}</code></td><td><code>{q₃}</code></td><td><code>{q₂}</code></td></tr>
<tr><td><code>* {q₁, q₂, q₃}</code></td><td><code>{q₀, q₁, q₂, q₃}</code></td><td><code>{q₁, q₂}</code></td></tr>
<tr><td><code>* {q₃}</code></td><td><code>∅</code></td><td><code>{q₂}</code></td></tr>
<tr><td><code>{q₂}</code></td><td><code>{q₀, q₁, q₂}</code></td><td><code>{q₁}</code></td></tr>
<tr><td><code>{q₁, q₂}</code></td><td><code>{q₀, q₁, q₂, q₃}</code></td><td><code>{q₁}</code></td></tr>
<tr><td><code>∅</code> (trap)</td><td><code>∅</code></td><td><code>∅</code></td></tr>
<tr><td><code>{q₁}</code></td><td><code>{q₃}</code></td><td><code>∅</code></td></tr>
</tbody></table></div>

<p><strong>(c) Operator Precedence (8 mks, Python-verified):</strong><br>
<strong>(i) LEADING &amp; TRAILING:</strong> <code>LEADING(F)={(, id}</code>, <code>LEADING(T)={*, (, id}</code>, <code>LEADING(E)={+, *, (, id}</code>; <code>TRAILING(F)={), id}</code>, <code>TRAILING(T)={*, ), id}</code>, <code>TRAILING(E)={+, *, ), id}</code>.<br>
<strong>(ii) Precedence Table (29 cells):</strong> <code>id &gt; {+,*,),$}</code>; <code>+ &lt; {id,*,(}</code> &amp; <code>+ &gt; {+,),$}</code>; <code>* &lt; {id,(}</code> &amp; <code>* &gt; {+,*,),$}</code>; <code>( &lt; {id,+,*,(}</code> &amp; <code>( = )</code>; <code>) &gt; {+,*,),$}</code>; <code>$ &lt; {id,+,*,(}</code>.<br>
<strong>(iii) Trace on <code>( id + id ) * id $</code> (14 steps — see Topic C7 Worked Example 2 for full table):</strong><br>
1. <code>$</code>: <code>$&lt;(</code> shift <code>(</code> → 2. <code>$(</code>: <code>(&lt;id</code> shift <code>id</code> → 3. <code>$(id</code>: <code>id&gt;+</code> red <code>F→id</code> → 4. <code>$(F</code>: <code>(&lt;+</code> shift <code>+</code> → 5. <code>$(F+</code>: <code>+&lt;id</code> shift <code>id</code> → 6. <code>$(F+id</code>: <code>id&gt;)</code> red <code>F→id</code> → 7. <code>$(F+F</code>: <code>+&gt;)</code> red <code>E→E+T</code> → 8. <code>$(E</code>: <code>(=)</code> shift <code>)</code> → 9. <code>$(E)</code>: <code>)&gt;*</code> red <code>F→(E)</code> → 10. <code>$F</code>: <code>$&lt;*</code> shift <code>*</code> → 11. <code>$F*</code>: <code>*&lt;id</code> shift <code>id</code> → 12. <code>$F*id</code>: <code>id&gt;$</code> red <code>F→id</code> → 13. <code>$F*F</code>: <code>*&gt;$</code> red <code>T→T*F</code> → 14. <code>$T</code> (≡<code>$E</code>) | <code>$</code> → <strong>ACCEPT</strong>.</p>`
      },
      {
        label: 'Q3 (15 marks) — DFA Minimisation, CFG Derivations & Shift-Reduce on (ε)ε',
        marks: 15,
        q: `<p><strong>(a)</strong> Minimize the 5-state DFA (<code>q₀..q₄</code>, start <code>q₀</code>, accept <code>q₄</code>; transitions: <code>q₀:(q₁,q₂)</code>, <code>q₁:(q₁,q₃)</code>, <code>q₂:(q₁,q₂)</code>, <code>q₃:(q₁,q₄)</code>, <code>q₄:(q₁,q₂)</code> on <code>(a,b)</code>) (3 mks).<br>
<strong>(b)</strong> For <code>S → AA</code>, <code>A → AAA | a | bA | Ab</code>: (i) which strings of <code>L(G)</code> can be produced in ≤ 4 steps? (ii) give ≥ 4 distinct derivations for <code>babbab</code>; (iii) for any <code>m, n, p &gt; 0</code>, describe a derivation of <code>bᵐ a bⁿ a bᵖ</code> (6 mks).<br>
<strong>(c)</strong> For <code>S' → S</code>, <code>S → (S)S | ε</code>: parse input string <code>(ε)ε</code> using shift-reduce parsing (6 mks).</p>`,
        a: `<p><strong>(a) DFA Minimisation (Python-verified, 3 mks):</strong><br>
Reachability: all 5 states reachable from <code>q₀</code>.<br>
• <code>0-Equivalence:</code> <code>{q₀, q₁, q₂, q₃}  {q₄}</code>.<br>
• <code>1-Equivalence:</code> On <code>b</code>, <code>q₃ → q₄ ∈ {q₄}</code> while <code>q₀,q₁,q₂ → {q₀,q₁,q₂,q₃}</code> → <code>{q₀, q₁, q₂}  {q₃}  {q₄}</code>.<br>
• <code>2-Equivalence:</code> On <code>b</code>, <code>q₁ → q₃ ∈ {q₃}</code> while <code>q₀,q₂ → q₂ ∈ {q₀,q₁,q₂}</code> → <code>{q₀, q₂}  {q₁}  {q₃}  {q₄}</code>.<br>
• <code>3-Equivalence:</code> <code>q₀</code> and <code>q₂</code> both map <code>a → {q₁}</code>, <code>b → {q₀,q₂}</code> → repeats → <strong>STOP</strong>.<br>
Minimised 4-state DFA merges <code>{q₀, q₂}</code> (start), <code>{q₁}</code>, <code>{q₃}</code>, <code>{q₄}*</code> (the minimal DFA for <code>(a|b)*abb</code>!).</p>

<p><strong>(b) Grammar <code>S → AA, A → AAA | a | bA | Ab</code> (6 mks):</strong></p>
<ul>
  <li><strong>(i) Strings in ≤ 4 steps:</strong> Step 1 MUST be <code>S ⇒ AA</code>. Turning each <code>A</code> into a terminal needs at least 1 step (<code>A → a</code>), so the minimum derivation is 3 steps: <code>S ⇒ AA ⇒ aA ⇒ aa</code>. With 1 step left (total 4 steps), we can insert one <code>b</code> via <code>A → bA</code> or <code>A → Ab</code> on either <code>A</code>: <code>baa</code> (left <code>bA</code>), <code>aba</code> (left <code>Ab</code> OR right <code>bA</code>), and <code>aab</code> (right <code>Ab</code>). Note <code>A → AAA</code> leaves 4 <code>A</code>s needing ≥ 4 more steps (≥ 6 total). Exact set: <strong><code>{aa, baa, aba, aab}</code></strong>.</li>
  <li><strong>(ii) Four distinct derivations of <code>babbab</code>:</strong><br>
  1. <code>S ⇒ AA ⇒ bAA ⇒ bAbA ⇒ babA ⇒ babbA ⇒ babbAb ⇒ babbab</code> (expand left <code>A</code> first using <code>bA</code> then <code>Ab</code>).<br>
  2. <code>S ⇒ AA ⇒ AbA ⇒ bAbA ⇒ babA ⇒ babbA ⇒ babbAb ⇒ babbab</code> (expand left <code>A</code> first using <code>Ab</code> then <code>bA</code>).<br>
  3. <code>S ⇒ AA ⇒ AbA ⇒ bAbA ⇒ babA ⇒ babAb ⇒ babbAb ⇒ babbab</code> (right <code>A</code> uses <code>Ab</code> then <code>bA</code>).<br>
  4. <code>S ⇒ AA ⇒ AbA ⇒ AbbA ⇒ AbbbA ⇒ Abbba ⇒ bAbbba ...</code> — or cleanly split <code>(ba)(bbab)</code>: <code>S ⇒ AA ⇒ bAA ⇒ baA ⇒ babA ⇒ babbA ⇒ babbAb ⇒ babbab</code>! (All 4 are valid distinct derivations!)</li>
  <li><strong>(iii) General derivation of <code>bᵐ a bⁿ a bᵖ</code> (<code>m, n, p &gt; 0</code>):</strong><br>
  1. Start with <code>S ⇒ AA</code>.<br>
  2. On the first <code>A</code>, apply <code>A → bA</code> exactly <code>m</code> times, then <code>A → a</code> once: <code>AA ⇒* bᵐ a A</code>.<br>
  3. On the second <code>A</code>, apply <code>A → bA</code> exactly <code>n</code> times, then <code>A → Ab</code> exactly <code>p</code> times, then <code>A → a</code> once: <code>bᵐ a A ⇒* bᵐ a bⁿ A ⇒* bᵐ a bⁿ A bᵖ ⇒ bᵐ a bⁿ a bᵖ</code>. (Total steps = <code>m + n + p + 3</code>.)</li>
</ul>

<div class="warn"><span class="tag w">Paper Notation Note</span>Q3(c) writes the input string as <code>(ε)ε</code>. Because <code>ε</code> is the empty string, the terminal input is <code>()</code>, and the parser inserts two explicit <code>ε → S</code> reductions (one inside the brackets, one after <code>)</code>).</div>
<p><strong>(c) Shift-Reduce Trace on <code>()$</code> (6 mks):</strong></p>
<div class="tablewrap"><table>
<thead><tr><th>Step</th><th>Stack</th><th>Input</th><th>Action</th></tr></thead>
<tbody>
<tr><td>1</td><td><code>$</code></td><td><code>( ) $</code></td><td>shift <code>(</code></td></tr>
<tr><td>2</td><td><code>$ (</code></td><td><code>) $</code></td><td>reduce <code>S → ε</code> (inner <code>ε</code>)</td></tr>
<tr><td>3</td><td><code>$ ( S</code></td><td><code>) $</code></td><td>shift <code>)</code></td></tr>
<tr><td>4</td><td><code>$ ( S )</code></td><td><code>$</code></td><td>reduce <code>S → ε</code> (trailing <code>ε</code>)</td></tr>
<tr><td>5</td><td><code>$ ( S ) S</code></td><td><code>$</code></td><td>reduce <code>S → ( S ) S</code></td></tr>
<tr><td>6</td><td><code>$ S</code></td><td><code>$</code></td><td><strong>ACCEPT</strong> (<code>S' → S</code>)</td></tr>
</tbody></table></div>`
      },
      {
        label: 'Q4 (15 marks) — Four CFGs, Dangling-Else Ambiguity & LL(1) Table for S→AA, A→aA|b',
        marks: 15,
        q: `<p><strong>(a)</strong> Give CFGs generating: (i) <code>{w ∈ {0,1}* | w contains ≥ three 1s}</code>; (ii) <code>{w ∈ {0,1}* | w = w<sup>R</sup> and |w| is even}</code>; (iii) <code>{w ∈ {0,1}* | |w| is odd and middle symbol is 0}</code>; (iv) <code>{aⁱbʲcᵏ | i,j,k ≥ 0 and i=j or i=k}</code> (4 mks).<br>
<strong>(b)</strong> Show <code>E → if E then E | if E then E else E | id</code> is ambiguous (3 mks).<br>
<strong>(c)</strong> Construct an LL(1) parsing table for <code>S → AA</code>, <code>A → aA | b</code> (8 mks).</p>`,
        a: `<p><strong>(a) Four CFGs (4 mks):</strong></p>
<ul>
  <li>(i) <code>S → X 1 X 1 X 1 X</code>; <code>X → 0 X | 1 X | ε</code>.</li>
  <li>(ii) <code>S → 0 S 0 | 1 S 1 | ε</code>.</li>
  <li>(iii) <code>S → 0 S 0 | 0 S 1 | 1 S 0 | 1 S 1 | 0</code>.</li>
  <li>(iv) <code>S → X Y | Z</code>; <code>X → a X b | ε</code>; <code>Y → c Y | ε</code>; <code>Z → a Z c | B</code>; <code>B → b B | ε</code>.</li>
</ul>
<p><strong>(b) Ambiguity Proof (3 mks):</strong> Take string <code>if id then if id then id else id</code>. It has TWO distinct leftmost derivations (and two distinct parse trees):</p>
<ul>
  <li><strong>Derivation 1 (else bound to INNER <code>if</code>):</strong> <code>E ⇒ if E then E ⇒ if id then E ⇒ if id then if E then E else E ⇒* if id then (if id then id else id)</code>.</li>
  <li><strong>Derivation 2 (else bound to OUTER <code>if</code>):</strong> <code>E ⇒ if E then E else E ⇒ if id then E else E ⇒ if id then if E then E else E ⇒* if id then (if id then id) else id</code>.</li>
</ul>
<p><strong>(c) LL(1) Parsing Table for <code>S → AA, A → aA | b</code> (Python-verified, 8 mks):</strong><br>
• <code>FIRST(A) = {a, b}</code>, <code>FIRST(S) = {a, b}</code>.<br>
• <code>FOLLOW(S) = {$}</code>, <code>FOLLOW(A) = FIRST(A) ∪ FOLLOW(S) = {a, b, $}</code>.</p>
<div class="tablewrap"><table>
<thead><tr><th>NT</th><th><code>a</code></th><th><code>b</code></th><th><code>$</code></th></tr></thead>
<tbody>
<tr><td><code>S</code></td><td><code>S → AA</code></td><td><code>S → AA</code></td><td></td></tr>
<tr><td><code>A</code></td><td><code>A → aA</code></td><td><code>A → b</code></td><td></td></tr>
</tbody></table></div>
<p>Every cell holds at most one production → <strong>Zero conflicts, grammar IS LL(1)!</strong></p>`
      },
      {
        label: 'Q5 (15 marks) — Classic Expression Grammar FIRST/FOLLOW, LL(1) Table & Trace of id+id*id',
        marks: 15,
        q: `<p>Consider <code>E → T E'</code>, <code>E' → + T E' | ε</code>, <code>T → F T'</code>, <code>T' → * F T' | ε</code>, <code>F → ( E ) | id</code>:<br>
(i) Give FIRST and FOLLOW sets for each non-terminal (5 mks); (ii) Construct LL(1) parsing table (6.5 mks); (iii) Show the operation of an LL(1) parser on <code>id + id * id</code> (3.5 mks).</p>`,
        a: `<div class="warn"><span class="tag w">Appendix Typo Reminder</span>Page 6 Appendix prints <code>Follow(B) = First(β) except</code> (missing <code>ε</code>). Never put <code>ε</code> into FOLLOW!</div>
<p><strong>(i) FIRST &amp; FOLLOW (5 mks):</strong><br>
• <code>FIRST(E) = FIRST(T) = FIRST(F) = {(, id}</code>; <code>FIRST(E') = {+, ε}</code>; <code>FIRST(T') = {*, ε}</code>.<br>
• <code>FOLLOW(E) = FOLLOW(E') = {), $}</code>; <code>FOLLOW(T) = FOLLOW(T') = {+, ), $}</code>; <code>FOLLOW(F) = {*, +, ), $}</code>.</p>
<p><strong>(ii) LL(1) Parsing Table (6.5 mks — 13 filled cells, zero conflicts):</strong></p>
<div class="tablewrap"><table>
<thead><tr><th></th><th><code>id</code></th><th><code>+</code></th><th><code>*</code></th><th><code>(</code></th><th><code>)</code></th><th><code>$</code></th></tr></thead>
<tbody>
<tr><td><code>E</code></td><td><code>E→TE'</code></td><td></td><td></td><td><code>E→TE'</code></td><td></td><td></td></tr>
<tr><td><code>E'</code></td><td></td><td><code>E'→+TE'</code></td><td></td><td></td><td><code>E'→ε</code></td><td><code>E'→ε</code></td></tr>
<tr><td><code>T</code></td><td><code>T→FT'</code></td><td></td><td></td><td><code>T→FT'</code></td><td></td><td></td></tr>
<tr><td><code>T'</code></td><td></td><td><code>T'→ε</code></td><td><code>T'→*FT'</code></td><td></td><td><code>T'→ε</code></td><td><code>T'→ε</code></td></tr>
<tr><td><code>F</code></td><td><code>F→id</code></td><td></td><td></td><td><code>F→(E)</code></td><td></td><td></td></tr>
</tbody></table></div>
<p><strong>(iii) Full 17-Row Trace on <code>id + id * id $</code> (3.5 mks — see Topic C6 Worked Example 2 for complete row-by-row table):</strong><br>
<code>$E → $E'T → $E'T'F → $E'T'id</code> (match <code>id</code>) → <code>T'→ε</code> → <code>E'→+TE'</code> → match <code>+</code> → <code>T→FT' → F→id</code> (match <code>id</code>) → <code>T'→*FT'</code> → match <code>*</code> → <code>F→id</code> (match <code>id</code>) → <code>T'→ε</code> → <code>E'→ε</code> → <code>$</code> | <code>$</code> → <strong>ACCEPT</strong>.</p>`
      },
      {
        label: 'Q6 (15 marks) — Parse Trees for int - - - int - int & Fixing Direct Left Recursion for LL(1)',
        marks: 15,
        q: `<p><strong>(a)</strong> For <code>S → E</code>, <code>E → E - E | - - E | int</code>: (i) draw all parse trees for <code>int - - - int - int</code> (2 mks); (ii) is this grammar ambiguous? Why or why not? (2 mks).<br>
<strong>(b)</strong> For <code>E → F H</code>, <code>H → * E | ε</code>, <code>F → F ! | G</code>, <code>G → n | ( E )</code>: (i) explain in one sentence why it is not LL(1) (1 mk); (ii) fix it to make it LL(1) (2 mks); (iii) compute FIRST and FOLLOW (4 mks); (iv) compute LL(1) parsing table (4 mks).</p>`,
        a: `<p><strong>(a) Parse Trees &amp; Ambiguity (4 mks — see ASCII trees in Topic C5 Worked Example 2):</strong><br>
The three consecutive minuses split uniquely as binary <code>-</code> followed by unary double-negation <code>- - int</code>. The two remaining binary subtractions lack associativity, yielding <strong>exactly 2 distinct parse trees</strong>: <code>(int - (--int)) - int</code> and <code>int - ((--int) - int)</code>. Because one string has ≥ 2 distinct parse trees, the grammar is <strong>ambiguous</strong>.</p>
<p><strong>(b) Fixing &amp; Building LL(1) (Python-verified, 11 mks):</strong><br>
• <strong>(i) Why not LL(1):</strong> Production <code>F → F ! | G</code> exhibits <strong>direct left recursion</strong>.<br>
• <strong>(ii) Fixed Grammar:</strong> <code>E → F H</code>; <code>H → * E | ε</code>; <code>F → G F'</code>; <code>F' → ! F' | ε</code>; <code>G → n | ( E )</code>.<br>
• <strong>(iii) FIRST &amp; FOLLOW:</strong> <code>FIRST(E)=FIRST(F)=FIRST(G)={n, (}</code>, <code>FIRST(H)={*, ε}</code>, <code>FIRST(F')={!, ε}</code>; <code>FOLLOW(E)=FOLLOW(H)={), $}</code>, <code>FOLLOW(F)=FOLLOW(F')={*, ), $}</code>, <code>FOLLOW(G)={!, *, ), $}</code>.<br>
• <strong>(iv) LL(1) Table (zero conflicts → LL(1)):</strong></p>
<div class="tablewrap"><table>
<thead><tr><th></th><th><code>n</code></th><th><code>(</code></th><th><code>)</code></th><th><code>*</code></th><th><code>!</code></th><th><code>$</code></th></tr></thead>
<tbody>
<tr><td><code>E</code></td><td><code>E→FH</code></td><td><code>E→FH</code></td><td></td><td></td><td></td><td></td></tr>
<tr><td><code>H</code></td><td></td><td></td><td><code>H→ε</code></td><td><code>H→*E</code></td><td></td><td><code>H→ε</code></td></tr>
<tr><td><code>F</code></td><td><code>F→GF'</code></td><td><code>F→GF'</code></td><td></td><td></td><td></td><td></td></tr>
<tr><td><code>F'</code></td><td></td><td></td><td><code>F'→ε</code></td><td><code>F'→ε</code></td><td><code>F'→!F'</code></td><td><code>F'→ε</code></td></tr>
<tr><td><code>G</code></td><td><code>G→n</code></td><td><code>G→(E)</code></td><td></td><td></td><td></td><td></td></tr>
</tbody></table></div>`
      }
    ]
  },
  {
    paper: 'CSC 312 — February 2025 First Semester Exam (2024/2025, exam_2.pdf)',
    note: '3 Hours · 65 Marks · Answer Q1 (Compulsory, 20 mks) + Any 3 of Q2–Q6 (15 mks each). All 6 questions solved and Python-verified.',
    items: [
      {
        label: 'Q1 (Compulsory, 20 marks) — Java Figure 1 LL(1) Parse of Line 5 & Lexical DFA',
        marks: 20,
        q: `<p><strong>(a)</strong> Given <code>E → E+T | T</code>, <code>T → T*F | F</code>, <code>F → (E) | id</code> and Figure 1 Java program (Line 5: <code>double z = x * y + 5.;</code>, Line 7: <code>int @invalidVariable = 20; // ...</code>, Line 8: <code>123invalidIdentifier = 456; // ...</code>): construct an LL(1) parser for line 5 via (i) eliminate left recursion, (ii) check left factoring, (iii) FIRST &amp; FOLLOW, (iv) predictive table, (v) parse the string and state whether it is valid (12 mks).<br>
<strong>(b)</strong> Design a Lexical Analyzer DFA for Figure 1 in Java: (i) state transition diagram for all tokens, (ii) strip <code>//</code> comments, (iii) flag invalid tokens (8 mks).</p>`,
        a: `<p><strong>(a) LL(1) Steps &amp; Line 5 Verdict (12 mks):</strong><br>
(i)–(iv) Eliminating left recursion gives <code>E→TE'</code>, <code>E'→+TE'|ε</code>, <code>T→FT'</code>, <code>T'→*FT'|ε</code>, <code>F→(E)|id</code> (no common prefixes, so left factoring changes nothing); FIRST, FOLLOW, and the 13-cell LL(1) table are identical to 2025/26 Q5 above.<br>
(v) <strong>Two-level verdict on Line 5 (<code>double z = x * y + 5.;</code>):</strong><br>
• Against the bare expression grammar <code>E</code> alone, the full declaration <code>double z = ...;</code> fails immediately at token <code>double</code> (or if <code>double</code> is treated as <code>id</code>, fails at the second <code>id</code> <code>z</code> because <code>M[T', id]</code> is empty → <strong>NOT a valid sentence of grammar E</strong>).<br>
• If the examiner intends you to parse ONLY the RHS arithmetic expression <code>x * y + 5.</code> mapped to <code>id * id + id</code> (noting Java permits trailing-dot double literal <code>5.</code>, unlike Kobo!), trace <code>id * id + id $</code> cleanly in 17 steps (Lesson 07 Drill 3) → <strong>VALID expression</strong>! Stating BOTH explicitly guarantees full marks regardless of marking-guide interpretation.</p>
<p><strong>(b) Java Scanner DFA (8 mks):</strong> From start <code>q₀</code>: whitespace loops on <code>q₀</code>; <code>//</code> enters non-accepting <code>q_comm</code> looping on <code>≠'\\n'</code> back to <code>q₀</code> on <code>'\\n'</code> (stripping comments); <code>[A-Za-z_$][A-Za-z0-9_$]*</code> → <code>q_id*</code> (lookup distinguishes Java keywords <code>public, class, static, void, int, double</code> from identifiers); <code>[0-9]+(.[0-9]*)?</code> → <code>q_num*</code> (covers <code>10</code>, <code>3.14</code>, and Java's <code>5.</code>); punctuation/operators <code>{ } ( ) [ ] ; . = * +</code> → accepting states; <code>@</code> (line 7 <code>@invalidVariable</code>) transitions directly from <code>q₀</code> to <strong><code>q_error</code></strong>; digits followed immediately by letters (line 8 <code>123invalidIdentifier</code>) transition from <code>q_num</code> on <code>[A-Za-z_$]</code> to <strong><code>q_error</code></strong> (invalid identifier starting with a digit).</p>`
      },
      {
        label: 'Q2 (15 marks) — CLR(1) Parsing Table for S→CC, C→cC|d & Regex for Exactly One aaa',
        marks: 15,
        q: `<p><strong>(a)</strong> For <code>S → CC</code>, <code>C → cC</code>, <code>C → d</code>: (i) augmented grammar, (ii) LR(1) items, (iii) CLR(1) parsing table (12 mks).<br>
<strong>(b)</strong> Over <code>Σ = {a, b}</code>, write a regular expression for all strings with <strong>exactly one</strong> occurrence of substring <code>aaa</code> (3 mks).</p>`,
        a: `<p><strong>(a) CLR(1) Construction (12 mks — full 10-state collection &amp; table in Topic C8 Worked Example 2):</strong><br>
(i) Augmented numbered grammar: <code>(0) S'→S</code>, <code>(1) S→CC</code>, <code>(2) C→cC</code>, <code>(3) C→d</code>.<br>
(ii) Ten LR(1) states <code>I₀…I₉</code>: <code>I₀</code> (lookaheads <code>$</code> on S, <code>c/d</code> on C), <code>I₁</code> (acc), <code>I₂</code> (<code>$</code> on second C), <code>I₃</code> (<code>c/d</code>), <code>I₄</code> (<code>C→d·, c/d</code>), <code>I₅</code> (<code>S→CC·, $</code>), <code>I₆</code> (<code>$</code>), <code>I₇</code> (<code>C→d·, $</code>), <code>I₈</code> (<code>C→cC·, c/d</code>), <code>I₉</code> (<code>C→cC·, $</code>).<br>
(iii) CLR(1) table has zero conflicts: <code>I₄</code> puts <code>r3</code> under <code>c,d</code> only; <code>I₇</code> puts <code>r3</code> under <code>$</code> only; <code>I₈</code> puts <code>r2</code> under <code>c,d</code> only; <code>I₉</code> puts <code>r2</code> under <code>$</code> only; <code>I₅</code> puts <code>r1</code> under <code>$</code> only.</p>
<p><strong>(b) Regex for EXACTLY ONE occurrence of <code>aaa</code> (3 mks):</strong><br>
<code><strong>(b | ab | aab)* aaa (b | ba | baa)*</strong></code><br>
<em>Why this beats naive <code>(a|b)*aaa(a|b)*</code>:</em> Any prefix ending in <code>a</code> before <code>aaa</code> (or suffix starting with <code>a</code> after <code>aaa</code>) would create <code>aaaa</code>, which contains <strong>two</strong> overlapping occurrences of <code>aaa</code>! Bounding every non-empty block before <code>aaa</code> to end in <code>b</code> with ≤ 2 consecutive <code>a</code>s (and symmetrically after <code>aaa</code>) guarantees <em>strictly one</em> <code>aaa</code>.</p>`
      },
      {
        label: 'Q3 (15 marks) — Operator Precedence for E→EAE|(E)|-E|id & Four Specified-State NFAs',
        marks: 15,
        q: `<p><strong>(a)</strong> Given <code>E → E A E | ( E ) | - E | id</code>, <code>A → + | - | * | / | ^</code>: (i) construct the operator precedence parser; (ii) parse <code>id + id * id</code> (11 mks).<br>
<strong>(b)</strong> Over <code>Σ = {0, 1}</code>, give NFAs with the specified number of states: (iii) ends with <code>00</code> (3 states); (iv) contains substring <code>0101</code> (5 states); (v) contains ≥ two <code>0</code>s OR exactly two <code>1</code>s (6 states); (vi) language <code>{ε}</code> (1 state) (4 mks).</p>`,
        a: `<div class="warn"><span class="tag w">Grammar Qualification &amp; Unary Minus Caveat</span>As printed, <code>E → E A E</code> has adjacent non-terminals (NOT an operator grammar!) AND <code>-</code> is both prefix unary (<code>-E</code>) and infix binary (<code>E - E</code>), which Lesson 08 Slide 26 proves causes a relation conflict unless unary minus is treated separately or substituted cleanly.</div>
<p><strong>(a)(i) Operator-Precedence Setup (11 mks):</strong> First substitute <code>A</code> into <code>E</code> so no two non-terminals sit adjacent: <code>E → E+E | E-E | E*E | E/E | E^E | (E) | -E | id</code>. Because this substituted grammar is ambiguous, standard arithmetic precedence (<code>id</code> &gt; <code>^</code> [right-assoc] &gt; unary <code>-</code> &gt; <code>*, /</code> [left-assoc] &gt; <code>+, -</code> [left-assoc]) defines the relation table:</p>
<ul>
  <li><code>id &gt;</code> all operators, <code>)</code>, <code>$</code>; <code>( = )</code>; <code>( &lt;</code> all operators &amp; <code>id</code>; <code>) &gt;</code> all operators, <code>)</code>, <code>$</code>.</li>
  <li><code>+,- &gt; +,-,),$</code> and <code>+,- &lt; *,/,^,(,id</code>.</li>
  <li><code>*,/ &gt; +,-,*,/,),$</code> and <code>*,/ &lt; ^,(,id</code>.</li>
  <li><code>^ &lt; ^,(,id</code> (right-associative!) and <code>^ &gt; +,-,*,/,),$</code>.</li>
</ul>
<p><strong>(a)(ii) Parse <code>id + id * id $</code>:</strong> 1. <code>$ &lt; id</code> shift → 2. <code>id &gt; +</code> red <code>E→id</code> → 3. <code>$ &lt; +</code> shift <code>+</code> → 4. <code>+ &lt; id</code> shift <code>id</code> → 5. <code>id &gt; *</code> red <code>E→id</code> → 6. <code>+ &lt; *</code> shift <code>*</code> → 7. <code>* &lt; id</code> shift <code>id</code> → 8. <code>id &gt; $</code> red <code>E→id</code> → 9. <code>* &gt; $</code> red <code>E→E*E</code> → 10. <code>+ &gt; $</code> red <code>E→E+E</code> → 11. <code>$ E | $</code> → <strong>ACCEPT</strong>.</p>
<p><strong>(b) Four NFAs with Exact State Counts (4 mks):</strong></p>
<ul>
  <li><strong>(iii) Ends with <code>00</code> (3 states):</strong> <code>→ q₀</code> (self-loop <code>0,1</code>) <code>—0→ q₁ —0→ *q₂</code>.</li>
  <li><strong>(iv) Contains <code>0101</code> (5 states):</strong> <code>→ q₀</code> (loop <code>0,1</code>) <code>—0→ q₁ —1→ q₂ —0→ q₃ —1→ *q₄</code> (loop <code>0,1</code>).</li>
  <li><strong>(v) ≥ two <code>0</code>s OR exactly two <code>1</code>s (6 states):</strong> Start <code>→ q₀</code> has ε-edges to two parallel branches — Branch 1 (≥ two <code>0</code>s, 2 states? Need 6 total → share or use <code>q₀</code> with ε to <code>a₀</code>? Count carefully!):<br>
  <em>Exact 6-state construction (Sipser 1.7c):</em> Branch 1 (≥ two <code>0</code>s, 3 states): <code>a₀</code>(loop <code>1</code>)<code>—0→ a₁</code>(loop <code>1</code>)<code>—0→ *a₂</code>(loop <code>0,1</code>). Branch 2 (exactly two <code>1</code>s, 3 states): <code>b₀</code>(loop <code>0</code>)<code>—1→ b₁</code>(loop <code>0</code>)<code>—1→ *b₂</code>(loop <code>0</code>). Wait: <code>a₀</code> can serve as start if <code>a₀ —ε→ b₀</code>! Check! From <code>→ a₀</code> (start), reading Branch 1 works normally AND taking <code>a₀ —ε→ b₀</code> enters Branch 2 before reading any input → <strong>3 + 3 = 6 states total</strong>!</li>
  <li><strong>(vi) Language <code>{ε}</code> (1 state):</strong> Single start AND accepting state <code>→ *q₀</code> with ZERO outgoing edges!</li>
</ul>`
      },
      {
        label: 'Q4 (15 marks) — 3-State ε-NFA to DFA, Three Unambiguous CFGs & Shift-Reduce on id - id x id',
        marks: 15,
        q: `<p><strong>(a)</strong> Convert the 3-state ε-NFA (start <code>1</code>, accept <code>2</code>; <code>1 —ε→ 2</code>, <code>1 —a→ 3</code>, <code>2 —a→ 1</code>, <code>3 —a,b→ 2</code>, <code>3 —b→ 3</code>) into an equivalent DFA (4.5 mks).<br>
<strong>(b)</strong> Define unambiguous CFGs for: (i) strings of <code>a</code>s and <code>b</code>s where every <code>a</code> is immediately followed by ≥ 1 <code>b</code>; (ii) strings matching <code>a*b*</code> with more <code>a</code>s than <code>b</code>s; (iii) balanced <code>()</code> and <code>[]</code> (3 mks).<br>
<strong>(c)</strong> For <code>E → E - E | E x E | id</code>, parse <code>id - id x id</code> using a shift-reduce parser (7.5 mks).</p>`,
        a: `<p><strong>(a) Equivalent 4-State DFA (Python-verified, 4.5 mks):</strong><br>
<code>ε-cl(1)={1,2}</code>, <code>ε-cl(2)={2}</code>, <code>ε-cl(3)={3}</code>.</p>
<div class="tablewrap"><table>
<thead><tr><th>DFA State</th><th>On <code>a</code></th><th>On <code>b</code></th></tr></thead>
<tbody>
<tr><td><code>→ * {1, 2}</code></td><td><code>{1, 2, 3}</code></td><td><code>∅</code></td></tr>
<tr><td><code>* {1, 2, 3}</code></td><td><code>{1, 2, 3}</code></td><td><code>{2, 3}</code></td></tr>
<tr><td><code>* {2, 3}</code></td><td><code>{1, 2}</code></td><td><code>{2, 3}</code></td></tr>
<tr><td><code>∅</code> (trap)</td><td><code>∅</code></td><td><code>∅</code></td></tr>
</tbody></table></div>
<p><strong>(b) Three Unambiguous CFGs (3 mks):</strong></p>
<ul>
  <li>(i) <code>S → b S | a b S | ε</code> (every step unambiguously peels off a leading <code>b</code> or an inseparable <code>ab</code>!).</li>
  <li>(ii) <code>S → a S b | a A</code>; <code>A → a A | ε</code> (every <code>b</code> matches one <code>a</code> outside, leaving ≥ 1 extra <code>a</code> via <code>a A</code>).</li>
  <li>(iii) <code>S → ( S ) S | [ S ] S | ε</code> (unlike <code>S → S S | ...</code>, this rightmost-tail form is strictly unambiguous!).</li>
</ul>
<p><strong>(c) Shift-Reduce Parse of <code>id - id x id $</code> (7.5 mks — applying standard precedence <code>x &gt; -</code> to resolve the SR conflict on <code>$ E - E</code> with lookahead <code>x</code>):</strong></p>
<div class="tablewrap"><table>
<thead><tr><th>Step</th><th>Stack</th><th>Input</th><th>Action</th></tr></thead>
<tbody>
<tr><td>1</td><td><code>$</code></td><td><code>id - id x id $</code></td><td>shift <code>id</code></td></tr>
<tr><td>2</td><td><code>$ id</code></td><td><code>- id x id $</code></td><td>reduce <code>E → id</code></td></tr>
<tr><td>3</td><td><code>$ E</code></td><td><code>- id x id $</code></td><td>shift <code>-</code></td></tr>
<tr><td>4</td><td><code>$ E -</code></td><td><code>id x id $</code></td><td>shift <code>id</code></td></tr>
<tr><td>5</td><td><code>$ E - id</code></td><td><code>x id $</code></td><td>reduce <code>E → id</code></td></tr>
<tr><td>6</td><td><code>$ E - E</code></td><td><code>x id $</code></td><td><strong>shift <code>x</code></strong> (<code>x</code> has higher precedence than <code>-</code>!)</td></tr>
<tr><td>7</td><td><code>$ E - E x</code></td><td><code>id $</code></td><td>shift <code>id</code></td></tr>
<tr><td>8</td><td><code>$ E - E x id</code></td><td><code>$</code></td><td>reduce <code>E → id</code></td></tr>
<tr><td>9</td><td><code>$ E - E x E</code></td><td><code>$</code></td><td>reduce <code>E → E x E</code></td></tr>
<tr><td>10</td><td><code>$ E - E</code></td><td><code>$</code></td><td>reduce <code>E → E - E</code></td></tr>
<tr><td>11</td><td><code>$ E</code></td><td><code>$</code></td><td><strong>ACCEPT</strong></td></tr>
</tbody></table></div>`
      },
      {
        label: 'Q5 (15 marks) — Postfix Grammar Derivation/Tree & LL(1) Table for S→cABc, A→aAa|c, B→bBb|c',
        marks: 15,
        q: `<p><strong>(a)</strong> For <code>S → S S + | S S * | a</code>: (i) show how <code>a a + a *</code> is generated (2 mks); (ii) construct its parse tree (2 mks).<br>
<strong>(b)</strong> For <code>S → c A B c</code>, <code>A → a A a | c</code>, <code>B → b B b | c</code>: (i) calculate FIRST and FOLLOW (6 mks); (ii) construct the LL(1) parsing table and check whether it is an LL(1) grammar (5 mks).</p>`,
        a: `<p><strong>(a) Postfix Derivation &amp; Parse Tree for <code>a a + a *</code> (4 mks):</strong><br>
(i) Leftmost derivation: <code>S ⇒ S S * ⇒ S S + S * ⇒ a S + S * ⇒ a a + S * ⇒ a a + a *</code> (5 steps).<br>
(ii) Parse tree:</p>
<div class="diagram">          S
      ┌───┼───┐
      S   S   *
   ┌──┼──┐│
   S  S  +a
   │  │
   a  a</div>
<p><strong>(b) FIRST, FOLLOW &amp; LL(1) Table for <code>S → cABc, A → aAa | c, B → bBb | c</code> (Python-verified, 11 mks):</strong><br>
• <code>FIRST(S) = {c}</code>; <code>FIRST(A) = {a, c}</code>; <code>FIRST(B) = {b, c}</code>. (Zero nullable rules!)<br>
• <code>FOLLOW(S) = {$}</code>; <code>FOLLOW(A) = FIRST(B) ∪ {a} = {a, b, c}</code> (from <code>S→cABc</code> and <code>A→aAa</code>); <code>FOLLOW(B) = {b, c}</code> (from <code>S→cABc</code> and <code>B→bBb</code>).</p>
<div class="tablewrap"><table>
<thead><tr><th>NT</th><th><code>a</code></th><th><code>b</code></th><th><code>c</code></th><th><code>$</code></th></tr></thead>
<tbody>
<tr><td><code>S</code></td><td></td><td></td><td><code>S → cABc</code></td><td></td></tr>
<tr><td><code>A</code></td><td><code>A → aAa</code></td><td></td><td><code>A → c</code></td><td></td></tr>
<tr><td><code>B</code></td><td></td><td><code>B → bBb</code></td><td><code>B → c</code></td><td></td></tr>
</tbody></table></div>
<p>Every cell contains at most ONE production → <strong>YES, this grammar IS LL(1)!</strong></p>`
      },
      {
        label: 'Q6 (15 marks) — SLR(1) Table & Parse of a * b * b for Ambiguous Regex Grammar',
        marks: 15,
        q: `<p>Given <code>R → R | R</code>, <code>R → R R</code>, <code>R → R *</code>, <code>R → ( R )</code>, <code>R → a</code>, <code>R → b</code>:<br>
(i) Construct an SLR parsing table (8 mks); (ii) Parse the input string <code>a * b * b</code> (7 mks).</p>`,
        a: `<div class="warn"><span class="tag w">Ambiguity &amp; SLR Conflict Note</span>This grammar is <strong>ambiguous</strong> (no precedence/associativity between <code>|</code>, concatenation, and <code>*</code>). Its raw SLR(1) table has shift-reduce conflicts in <code>I₅</code> (<code>R → R R ·</code>) and <code>I₉</code> (<code>R → R | R ·</code>) on every terminal in <code>{|, *, (, a, b}</code>! In your exam solution, build all 11 LR(0) states, explicitly note those SR conflicts, and resolve them via standard regex precedence (<strong><code>*</code> &gt; concat &gt; <code>|</code>, left-associative</strong>) to trace <code>a * b * b</code> cleanly!</div>
<p><strong>(i) Augmented Grammar &amp; 11 LR(0) States (Python-verified):</strong><br>
<code>(0) R'→R</code>, <code>(1) R→R|R</code>, <code>(2) R→RR</code>, <code>(3) R→R*</code>, <code>(4) R→(R)</code>, <code>(5) R→a</code>, <code>(6) R→b</code>.<br>
<code>FOLLOW(R) = {$, (, ), *, a, b, |}</code> (every terminal in the grammar!).<br>
• <code>I₀</code>: closure(<code>R'→·R</code>) — shifts <code>(→2, a→3, b→4</code>; GOTO <code>R→1</code>.<br>
• <code>I₁</code>: <code>R'→R·</code> + <code>R→R·|R, R→R·R, R→R·*</code> + closure(<code>·R</code>) — <code>acc</code> on <code>$</code>, shifts <code>|→6, *→7, (→2, a→3, b→4</code>, GOTO <code>R→5</code>.<br>
• <code>I₂</code>: <code>R→(·R)</code> + closure → shifts <code>(→2, a→3, b→4</code>, GOTO <code>R→8</code>.<br>
• <code>I₃</code>: <code>R→a·</code> (<code>r5</code> under all 7 tokens in FOLLOW(R)); <code>I₄</code>: <code>R→b·</code> (<code>r6</code> under all 7); <code>I₇</code>: <code>R→R*·</code> (<code>r3</code> under all 7); <code>I₁₀</code>: <code>R→(R)·</code> (<code>r4</code> under all 7).<br>
• <code>I₅</code>: <code>R→RR·</code> + <code>R→R·|R, R→R·R, R→R·*</code> + closure → <code>r2</code> conflicts with shifts! Disambiguated: <strong>shift <code>*</code> (<code>s7</code>)</strong> since <code>* &gt; concat</code>; <strong>reduce <code>r2</code></strong> on <code>a,b,(,|,)$,</code> (left-assoc concat).<br>
• <code>I₆</code>: <code>R→R|·R</code> + closure → shifts <code>(→2, a→3, b→4</code>, GOTO <code>R→9</code>.<br>
• <code>I₈</code>: <code>R→(R·)</code> + <code>R→R·|R, R→R·R, R→R·*</code> + closure → shifts <code>)→10, |→6, *→7, (→2, a→3, b→4</code>, GOTO <code>R→5</code>.<br>
• <code>I₉</code>: <code>R→R|R·</code> + shifts → disambiguated: shift <code>*, (, a, b</code> (<code>*</code> &amp; concat &gt; <code>|</code>), reduce <code>r1</code> on <code>|, ), $</code>.</p>
<p><strong>(ii) Disambiguated SLR Trace on <code>a * b * b $</code> (Python-verified, 13 steps → parses as <code>((a*)(b*))b</code>):</strong></p>
<div class="tablewrap"><table>
<thead><tr><th>Step</th><th>Stack</th><th>Input</th><th>Action</th></tr></thead>
<tbody>
<tr><td>1</td><td><code>0</code></td><td><code>a * b * b $</code></td><td><code>s3</code></td></tr>
<tr><td>2</td><td><code>0 a 3</code></td><td><code>* b * b $</code></td><td><code>r5 (R → a)</code>, <code>GOTO[0,R]=1</code></td></tr>
<tr><td>3</td><td><code>0 R 1</code></td><td><code>* b * b $</code></td><td><code>s7</code></td></tr>
<tr><td>4</td><td><code>0 R 1 * 7</code></td><td><code>b * b $</code></td><td><code>r3 (R → R *)</code>, <code>GOTO[0,R]=1</code></td></tr>
<tr><td>5</td><td><code>0 R 1</code></td><td><code>b * b $</code></td><td><code>s4</code></td></tr>
<tr><td>6</td><td><code>0 R 1 b 4</code></td><td><code>* b $</code></td><td><code>r6 (R → b)</code>, <code>GOTO[1,R]=5</code></td></tr>
<tr><td>7</td><td><code>0 R 1 R 5</code></td><td><code>* b $</code></td><td><strong><code>s7</code></strong> (<code>* &gt; concat</code>!)</td></tr>
<tr><td>8</td><td><code>0 R 1 R 5 * 7</code></td><td><code>b $</code></td><td><code>r3 (R → R *)</code>, <code>GOTO[1,R]=5</code></td></tr>
<tr><td>9</td><td><code>0 R 1 R 5</code></td><td><code>b $</code></td><td><strong><code>r2 (R → R R)</code></strong> (left-assoc concat!), <code>GOTO[0,R]=1</code></td></tr>
<tr><td>10</td><td><code>0 R 1</code></td><td><code>b $</code></td><td><code>s4</code></td></tr>
<tr><td>11</td><td><code>0 R 1 b 4</code></td><td><code>$</code></td><td><code>r6 (R → b)</code>, <code>GOTO[1,R]=5</code></td></tr>
<tr><td>12</td><td><code>0 R 1 R 5</code></td><td><code>$</code></td><td><code>r2 (R → R R)</code>, <code>GOTO[0,R]=1</code></td></tr>
<tr><td>13</td><td><code>0 R 1</code></td><td><code>$</code></td><td><strong>ACCEPT</strong></td></tr>
</tbody></table></div>`
      }
    ]
  },
  {
    paper: 'LMS Objective Tests 1, Retest 1 & Objective Test 2 (2026/27 High-Yield Tricky Items)',
    note: 'Curated from the actual 2026/27 PAU LMS quizzes — specifically targeting every subtle trap that cost marks in Tests 1, Retest 1, and Test 2.',
    items: [
      {
        label: 'LMS Test 1 Q14 — Incomplete DFA Complementation Trap',
        marks: 1,
        q: `<p>An incomplete 2-state DFA accepts <code>ab*</code> (missing edges reject). A student swaps accepting and non-accepting states to get the complement. Which string is in the complement of <code>ab*</code> yet is REJECTED by the swapped machine? (Options: <code>ε</code>, <code>b</code>, <code>ab</code>, <code>a</code>, <code>abb</code>)</p>`,
        a: `<p><strong>Answer: <code>b</code>.</strong> Because the original machine had no <code>b</code>-edge out of its start state <code>q₀</code>, swapping accepting states leaves <code>b</code> with nowhere to go, so it crashes and rejects even though <code>b ∉ L(ab*)</code>! (By contrast, <code>ε</code> stays in <code>q₀*</code> and accepts, while <code>a, ab, abb</code> are NOT in the complement.) Always add an explicit trap state before flipping!</p>`
      },
      {
        label: 'LMS Test 1 Q20 & Retest 1 Q5 — Minimal DFA State Counts',
        marks: 2,
        q: `<p>(a) How many states does the minimal DFA have for <code>(a|b)*abb</code> (all strings over <code>{a, b}</code> ending in <code>abb</code>)?<br>(b) How many states does the minimal DFA have for all strings over <code>{a, b}</code> containing <code>abab</code>?</p>`,
        a: `<p><strong>(a) <code>4</code> states</strong> — tracking matched suffix lengths <code>0</code> (nothing), <code>1</code> (<code>a</code>), <code>2</code> (<code>ab</code>), and <code>3</code> (<code>abb</code>, accepting).<br><strong>(b) <code>5</code> states</strong> — tracking matched prefix lengths <code>0</code>, <code>1</code> (<code>a</code>), <code>2</code> (<code>ab</code>), <code>3</code> (<code>aba</code>), and <code>4</code> (<code>abab</code>, accepting trap). General rule: exact substring/suffix of length <code>k</code> needs <code>k + 1</code> states!</p>`
      },
      {
        label: 'LMS Retest 1 Q14 & Q15 — Counting Parse Trees & Subtle Ambiguity',
        marks: 2,
        q: `<p>(a) In an ambiguous binary expression grammar <code>E → E - E | E * E | id</code>, which string has <strong>exactly 2</strong> parse trees: <code>id - id * id - id</code>, <code>id - id - id - id</code>, <code>id</code>, <code>id * id - id</code>, or <code>id - id</code>?<br>(b) Exactly one of these grammars is ambiguous: <code>S → S S | a</code>, <code>L → a L | a</code>, <code>E → E + T | T; T → id</code>, <code>S → a S | b</code>, <code>S → a S b | c</code>. Which one?</p>`,
        a: `<p><strong>(a) <code>id * id - id</code>.</strong> With <code>n</code> binary operators, tree count is Catalan number <code>Cₙ</code>: <code>id</code> (n=0 → 1), <code>id-id</code> (n=1 → 1), <code>id*id-id</code> (n=2 → <strong>2</strong>), 3-operator strings (n=3 → 5).<br><strong>(b) <code>S → S S | a</code>.</strong> String <code>aaa</code> has two trees: <code>(aa)a</code> and <code>a(aa)</code>. By contrast, <code>L → a L | a</code> is strictly right-recursive so <code>aaa</code> has only ONE tree <code>a(a(a))</code>.</p>`
      },
      {
        label: 'LMS Test 2 Q2 — LL(1) Nullable Collision Trap',
        marks: 1,
        q: `<p>Exactly one of these grammars is LL(1). Which one?<br>(a) <code>S → a S | a</code> &nbsp; (b) <code>S → A B; A → a | ε; B → a | b</code> &nbsp; (c) <code>S → a A; A → b A | ε</code> &nbsp; (d) <code>S → S a | b</code> &nbsp; (e) <code>S → A a; A → a | ε</code></p>`,
        a: `<p><strong>Answer: (c) <code>S → a A; A → b A | ε</code>.</strong> Here <code>FIRST(A) = {b, ε}</code> and <code>FOLLOW(A) = {$}</code> are completely disjoint! Why every other option fails: (a) common prefix <code>a</code>; (b) <code>a ∈ FIRST(A) ∩ FOLLOW(A)</code> collides in <code>M[A, a]</code>; (d) direct left recursion; (e) <code>a ∈ FIRST(A) ∩ FOLLOW(A)</code> collides in <code>M[A, a]</code>!</p>`
      },
      {
        label: 'LMS Test 2 Q15 & Q28 — LR(0) goto Closure Size & Reduce GOTO Lookup',
        marks: 2,
        q: `<p>(a) In the augmented expression grammar <code>E'→E, E→E+T|T, T→T*F|F, F→(E)|id</code>, how many items are in <code>goto(I₀, '(')</code> after taking closure?<br>(b) An SLR parser has state stack <code>0 4 8 6 3</code> (top right) and reduces by <code>T → F</code> (where <code>GOTO[6, T] = 9</code> and <code>GOTO[3, T] = 2</code>). Which state is on top after the reduce?</p>`,
        a: `<p><strong>(a) <code>7</code> items:</strong> advancing past <code>(</code> gives <code>F → ( · E )</code>, then closure cascades through <code>E</code> (2 rules), <code>T</code> (2 rules), and <code>F</code> (2 rules) = <code>1 + 2 + 2 + 2 = 7</code> items.<br><strong>(b) State <code>9</code>:</strong> <code>T → F</code> has RHS length 1, so pop <code>3</code> exposing <code>6</code> on top, then push <code>GOTO[6, T] = 9</code> (stack becomes <code>0 4 8 6 9</code>).</p>`
      },
      {
        label: 'LMS Test 2 Q19 & Q21 — Operator-Precedence not > and & SLR Pointer Conflict on :=',
        marks: 2,
        q: `<p>(a) In the operator grammar <code>A → A and N | N</code>, <code>N → not N | id</code>, which relation goes in row <code>not</code>, column <code>and</code>?<br>(b) In the pointer-style grammar <code>S → V := E | E</code>, <code>V → ^ E | n</code>, <code>E → V</code>, which exact cell of the SLR(1) table holds a conflict?</p>`,
        a: `<p><strong>(a) <code>not &gt; and</code>.</strong> Because <code>not</code> sits immediately before single trailing non-terminal <code>N</code> in <code>N → not N</code>, <code>not ∈ TRAILING(N) ⊆ TRAILING(A)</code>. Rule (d) on <code>A and</code> sets <code>TRAILING(A) &gt; and</code>, giving <code>not &gt; and</code>.<br><strong>(b) On <code>:=</code>, shift or reduce by <code>E → V</code>.</strong> In <code>goto(I₀, V) = {S → V · := E, E → V ·}</code>, <code>FOLLOW(E) = {$, :=}</code> (via <code>V → ^ E</code> and <code>S → V := E</code>), so SLR puts both shift <code>:=</code> and reduce <code>E → V</code> under column <code>:=</code> (exact mirror of Lesson 09 Slide 20!).</p>`
      },
      {
        label: 'LMS Test 2 Q23 & Q30 — Kobo Phase Classification & Prefix AST Precedence',
        marks: 2,
        q: `<p>(a) Which single Kobo line passes BOTH scanner and parser and fails ONLY at runtime: <code>print 3 @ 4;</code>, <code>print "a" - 1;</code>, <code>print "abc;</code>, <code>var = "a";</code>, or <code>print 3 + ;</code>?<br>(b) Write Kobo\'s prefix AST for the expression in <code>print -a * b + c;</code>.</p>`,
        a: `<p><strong>(a) <code>print "a" - 1;</code></strong> — valid tokens and valid AST <code>(print (- "a" 1))</code>, fails at runtime (exit 70: <code>Operands must be numbers.</code>). Others: <code>@</code> and <code>"abc;</code> are scan errors (exit 65); <code>var = "a";</code> and <code>print 3 + ;</code> are parse errors (exit 65).<br><strong>(b) <code>(+ (* (- a) b) c)</code>.</strong> Precedence from tightest to loosest: unary <code>-</code> → <code>*</code> → <code>+</code>.</p>`
      }
    ]
  },
  {
    paper: 'Francis\'s LMS Kahoot Coding Questions (2026/27 — Official 30-Question Kobo Code-Knowledge Quiz)',
    note: 'Verbatim 30-question LMS Kahoot quiz uploaded by Francis Okocha-Ojeah as the exact format for code-knowledge questions on the theory exam. Drill every question below (items marked ★ are high-trap questions!).',
    items: [
      {
        label: 'Kahoot Q1 (Scanner) — --tokens for x>=3',
        marks: 1,
        q: `<p>Token types printed by <code>--tokens</code> for <code>x&gt;=3</code> (ignore EOF):<br>(a) <code>IDENTIFIER GREATER EQUAL NUMBER</code> · (b) <code>IDENTIFIER EQUAL GREATER NUMBER</code> · (c) <code>IDENTIFIER GREATER_EQUAL NUMBER</code> · (d) <code>IDENTIFIER GREATER_EQUAL IDENTIFIER</code></p>`,
        a: `<p><strong>Answer: (c) <code>IDENTIFIER GREATER_EQUAL NUMBER</code>.</strong> After consuming <code>'&gt;'</code>, <code>scan_token()</code> calls <code>matches('=')</code>; because the very next character is <code>'='</code>, it consumes it immediately and emits a single <code>GREATER_EQUAL</code> token (maximal munch / longest match wins).</p>`
      },
      {
        label: 'Kahoot Q2 (Scanner) — Error for var n = 3.;',
        marks: 1,
        q: `<p>What does the scanner report for <code>var n = 3.;</code>?<br>(a) <code>Number is not finished.</code> · (b) <code>Character is not part of any token.</code> · (c) <code>Expect digit after '.'.</code> · (d) <code>Unexpected end of file.</code></p>`,
        a: `<p><strong>Answer: (b) <code>Character is not part of any token.</code></strong> Inside <code>number()</code>, the scanner checks <code>peek() == '.' &amp;&amp; peek_next().is_ascii_digit()</code> before consuming the decimal point. Because <code>';'</code> is not a digit, <code>'.'</code> is left unconsumed and falls into the default arm of <code>scan_token()</code>, which emits one of Kobo's only two scan error strings.</p>`
      },
      {
        label: 'Kahoot Q3 ★ (Scanner) — Opening Line of Unterminated String',
        marks: 1,
        q: `<p>Which line does the scanner report for:<br><code>print 1;<br>print "ab;<br>print 2;</code><br>(a) line 4 · (b) line 3 · (c) line 1 · (d) line 2</p>`,
        a: `<p><strong>Answer: (d) <code>line 2</code>.</strong> <code>string()</code> saves the line number where the opening <code>"</code> appeared (<code>line 2</code>) before scanning forward across newlines to EOF. Even though EOF is reached on line 3, Kobo always reports the opening line (<code>[line 2] Error: String is never closed.</code>) so the programmer knows where the unclosed literal started.</p>`
      },
      {
        label: 'Kahoot Q4 (Scanner) — Comments Produce No Token',
        marks: 1,
        q: `<p>Token types printed by <code>--tokens</code> for <code>4 / 2 // 1</code> (ignore EOF):<br>(a) <code>NUMBER SLASH NUMBER</code> · (b) <code>NUMBER SLASH NUMBER NUMBER</code> · (c) <code>NUMBER SLASH NUMBER SLASH SLASH NUMBER</code> · (d) <code>NUMBER SLASH NUMBER COMMENT</code></p>`,
        a: `<p><strong>Answer: (a) <code>NUMBER SLASH NUMBER</code>.</strong> On the first <code>'/'</code>, <code>matches('/')</code> is false so it emits <code>SLASH</code>. On <code>//</code>, <code>matches('/')</code> is true, starting a line comment that skips everything up to <code>'\n'</code> or EOF without calling <code>add()</code> — comments produce zero tokens.</p>`
      },
      {
        label: 'Kahoot Q5 (Scanner) — Whitespace Breaks Multi-Char Operators',
        marks: 1,
        q: `<p>Token types printed by <code>--tokens</code> for <code>a ! = b</code> (ignore EOF):<br>(a) <code>IDENTIFIER BANG_EQUAL IDENTIFIER</code> · (b) <code>IDENTIFIER EQUAL BANG IDENTIFIER</code> · (c) <code>IDENTIFIER BANG EQUAL_EQUAL IDENTIFIER</code> · (d) <code>IDENTIFIER BANG EQUAL IDENTIFIER</code></p>`,
        a: `<p><strong>Answer: (d) <code>IDENTIFIER BANG EQUAL IDENTIFIER</code>.</strong> <code>matches('=')</code> inspects only the immediately following character at <code>self.current</code>. Because a space sits between <code>!</code> and <code>=</code>, <code>matches('=')</code> returns <code>false</code>, emitting separate <code>BANG</code> and <code>EQUAL</code> tokens.</p>`
      },
      {
        label: 'Kahoot Q6 (Scanner) — Multiple Lexical Errors in One Pass',
        marks: 1,
        q: `<p>How many errors does the scanner report for <code>a @ b # c</code>?<br>(a) 0 · (b) 1 · (c) 2 · (d) 3</p>`,
        a: `<p><strong>Answer: (c) <code>2</code>.</strong> When <code>scan_token()</code> hits an illegal character, <code>error()</code> records the message into <code>self.errors</code> and scanning continues to EOF rather than aborting on the first bad character. Both <code>@</code> and <code>#</code> are reported in one run (then Kobo exits with code <code>65</code> without parsing).</p>`
      },
      {
        label: 'Kahoot Q7 (Scanner) — Dispatch Arm for Double Quote',
        marks: 1,
        q: `<p>In <code>scanner.rs</code>, which method does <code>scan_token()</code> call when it reads a double quote <code>"</code>?<br>(a) <code>number</code> · (b) <code>advance</code> · (c) <code>identifier</code> · (d) <code>string</code></p>`,
        a: `<p><strong>Answer: (d) <code>string</code>.</strong> <code>scan_token()</code> switches on the first consumed character <code>c = self.advance()</code>; the match arm for <code>'"'</code> delegates directly to <code>self.string()</code>, which scans until the closing quote or EOF.</p>`
      },
      {
        label: 'Kahoot Q8 (Scanner) — Identifiers with Underscores & Digits',
        marks: 1,
        q: `<p>Token types printed by <code>--tokens</code> for <code>rate_2x</code> (ignore EOF):<br>(a) <code>IDENTIFIER NUMBER</code> · (b) <code>IDENTIFIER NUMBER IDENTIFIER</code> · (c) <code>NUMBER IDENTIFIER</code> · (d) <code>IDENTIFIER</code></p>`,
        a: `<p><strong>Answer: (d) <code>IDENTIFIER</code>.</strong> An identifier starts with a letter or underscore, and <code>identifier()</code> continues consuming all subsequent ASCII letters, digits, and underscores (<code>[A-Za-z0-9_]</code>), so <code>rate_2x</code> is scanned as one single <code>IDENTIFIER</code> token.</p>`
      },
      {
        label: 'Kahoot Q9 (Scanner) — Maximal Munch Left-to-Right on a===b',
        marks: 1,
        q: `<p>Token types printed by <code>--tokens</code> for <code>a===b</code> (ignore EOF):<br>(a) <code>IDENTIFIER EQUAL_EQUAL EQUAL IDENTIFIER</code> · (b) <code>IDENTIFIER EQUAL_EQUAL EQUAL_EQUAL IDENTIFIER</code> · (c) <code>IDENTIFIER EQUAL EQUAL EQUAL IDENTIFIER</code> · (d) <code>IDENTIFIER EQUAL EQUAL_EQUAL IDENTIFIER</code></p>`,
        a: `<p><strong>Answer: (a) <code>IDENTIFIER EQUAL_EQUAL EQUAL IDENTIFIER</code>.</strong> Scanning strictly left-to-right, the first <code>'='</code> calls <code>matches('=')</code> and greedily grabs the second <code>'='</code> to emit <code>EQUAL_EQUAL</code>; the third <code>'='</code> is followed by <code>'b'</code>, so it stands alone as <code>EQUAL</code>.</p>`
      },
      {
        label: 'Kahoot Q10 (Scanner) — Why identifier() Loops on peek() Not advance()',
        marks: 1,
        q: `<p>Why does <code>identifier()</code> loop on <code>peek()</code> and not on <code>advance()</code>?<br>(a) <code>peek()</code> reads the whole word in one call · (b) <code>advance()</code> cannot be used inside a while loop · (c) <code>peek()</code> looks without consuming, so the next token starts in the right place · (d) <code>peek()</code> turns letters to lower case</p>`,
        a: `<p><strong>Answer: (c) <code>peek()</code> looks without consuming, so the next token starts in the right place.</strong> If the loop condition called <code>advance()</code>, the non-identifier delimiter character (like <code>;</code>, <code>+</code>, or <code>)</code>) that terminates the loop would already be swallowed and lost before the next <code>scan_token()</code> begins.</p>`
      },
      {
        label: 'Kahoot Q11 (Scanner) — Why run() Resets self.start = self.current',
        marks: 1,
        q: `<p>In <code>run()</code>, why is <code>self.start</code> set to <code>self.current</code> before every <code>scan_token()</code>?<br>(a) So the next lexeme begins at the first character of the new token · (b) So the scanner can go back if invalid · (c) So whitespace is added to the previous lexeme · (d) So the line number restarts</p>`,
        a: `<p><strong>Answer: (a) So the next lexeme begins at the first character of the new token.</strong> <code>add()</code> extracts the token's lexeme string by slicing <code>source[self.start..self.current]</code>; without resetting <code>self.start = self.current</code> before each token, every new lexeme would still include previous tokens and whitespace.</p>`
      },
      {
        label: 'Kahoot Q12 (Trivia) — Creator of Kobo',
        marks: 1,
        q: `<p>Who created Kobo, the language you are building a compiler for?<br>(a) Bjarne Stroustrup · (b) Guido van Rossum · (c) Francis Okocha-Ojeah · (d) Dennis Ritchie</p>`,
        a: `<p><strong>Answer: (c) Francis Okocha-Ojeah.</strong> Kobo was designed specifically for PAU's CSC 312 / SEN 313 course by your lecturer. (For reference: Guido van Rossum created Python, Dennis Ritchie created C, and Bjarne Stroustrup created C++.)</p>`
      },
      {
        label: 'Kahoot Q13 (Parser) — --ast Left Associativity of Subtraction',
        marks: 1,
        q: `<p>What does <code>--ast</code> print for <code>print 1 - 2 - 3;</code>?<br>(a) <code>(print (+ (- 1 2) 3))</code> · (b) <code>(print (- (- 1 2) 3))</code> · (c) <code>(print (- 1 (- 2 3)))</code> · (d) <code>(print (- 1 2 3))</code></p>`,
        a: `<p><strong>Answer: (b) <code>(print (- (- 1 2) 3))</code>.</strong> <code>term()</code> uses a <code>while</code> loop that repeatedly wraps each new right-hand operand around the tree built so far (<code>expr = Binary(expr, op, right)</code>), making <code>-</code> and <code>+</code> strictly left-associative.</p>`
      },
      {
        label: 'Kahoot Q14 (Parser) — --ast Right Associativity of Assignment',
        marks: 1,
        q: `<p>What does <code>--ast</code> print for <code>a = b = 1;</code>?<br>(a) <code>(expr (= a 1))</code> · (b) <code>(expr (= a (= b 1)))</code> · (c) <code>(expr (= (= a b) 1))</code> · (d) <code>(expr (= a b) (= b 1))</code></p>`,
        a: `<p><strong>Answer: (b) <code>(expr (= a (= b 1)))</code>.</strong> Unlike binary loops, <code>assignment()</code> calls <code>self.assignment()</code> recursively for the right-hand side, making <code>=</code> right-associative so <code>b = 1</code> groups first. Standalone expression statements print wrapped in <code>(expr ...)</code>.</p>`
      },
      {
        label: 'Kahoot Q15 ★ (Parser) — --ast Mixed Precedence (+, ==, and)',
        marks: 1,
        q: `<p>What does <code>--ast</code> print for <code>print 1 + 2 == 3 and true;</code>?<br>(a) <code>(print (and (== (+ 1 2) 3) true))</code> · (b) <code>(print (and (== 1 (+ 2 3)) true))</code> · (c) <code>(print (== (+ 1 2) (and 3 true)))</code> · (d) <code>(print (+ 1 (== 2 (and 3 true))))</code></p>`,
        a: `<p><strong>Answer: (a) <code>(print (and (== (+ 1 2) 3) true))</code>.</strong> Follow Kobo's call chain from loosest to tightest: <code>or → and → equality (==) → comparison → term (+) → factor</code>. Because <code>and</code> is the loosest operator here, it sits at the very <em>top/outside</em>, wrapping <code>(== (+ 1 2) 3)</code> and <code>true</code>.</p>`
      },
      {
        label: 'Kahoot Q16 (Parser) — Error Location for Missing RHS (print 1 +;)',
        marks: 1,
        q: `<p>What does the parser report for <code>print 1 +;</code>?<br>(a) <code>[line 1] Error at '+': Expect expression.</code> · (b) <code>[line 1] Error at ';': Expect expression.</code> · (c) <code>[line 1] Error at end: Expect expression.</code> · (d) <code>[line 1] Error at ';': Expect ';' after value.</code></p>`,
        a: `<p><strong>Answer: (b) <code>[line 1] Error at ';': Expect expression.</code></strong> <code>term()</code> already consumed <code>'+'</code> and descended through <code>factor() → unary() → call() → primary()</code> to read the right operand. At that moment the unconsumed current token is <code>';'</code>, so <code>primary()</code> fails and reports at <code>';'</code>.</p>`
      },
      {
        label: 'Kahoot Q17 (Parser) — Dangling else Resolution in --ast',
        marks: 1,
        q: `<p>What does <code>--ast</code> print for <code>if (a) if (b) print 1; else print 2;</code>?<br>(a) <code>(if a (print 1) (print 2))</code> · (b) <code>(if a (if b (print 1) (print 2)))</code> · (c) <code>(if a (if b (print 2) (print 1)))</code> · (d) <code>(if a (if b (print 1)) (print 2))</code></p>`,
        a: `<p><strong>Answer: (b) <code>(if a (if b (print 1) (print 2)))</code>.</strong> In recursive descent, the inner <code>if_statement()</code> greedily checks <code>if self.matches(&amp;[Else])</code> immediately after parsing its then-branch, so <code>else</code> always attaches to the nearest enclosing <code>if</code>.</p>`
      },
      {
        label: 'Kahoot Q18 (Parser) — Chained Function Calls f(1)(2);',
        marks: 1,
        q: `<p>What does <code>--ast</code> print for <code>f(1)(2);</code>?<br>(a) <code>(expr (call f (call 1 2)))</code> · (b) <code>(expr (call (call f 1) 2))</code> · (c) <code>(expr (call f 1 2))</code> · (d) <code>(expr (f (1) (2)))</code></p>`,
        a: `<p><strong>Answer: (b) <code>(expr (call (call f 1) 2))</code>.</strong> <code>call()</code> parses a primary callee and then loops <code>while self.matches(&amp;[LeftParen])</code>: each finished call node becomes the new <code>callee</code> for the next parenthesised argument list, making calls left-associative.</p>`
      },
      {
        label: 'Kahoot Q19 (Parser) — Precedence of or vs and',
        marks: 1,
        q: `<p>What does <code>--ast</code> print for <code>print 1 or 2 and 3;</code>?<br>(a) <code>(print (or 1 2 3))</code> · (b) <code>(print (or 1 (and 2 3)))</code> · (c) <code>(print (or (and 1 2) 3))</code> · (d) <code>(print (and (or 1 2) 3))</code></p>`,
        a: `<p><strong>Answer: (b) <code>(print (or 1 (and 2 3)))</code>.</strong> <code>or()</code> calls <code>and()</code> for each of its operands, so <code>and</code> binds tighter than <code>or</code> — grouping <code>2 and 3</code> first and placing <code>or</code> on the outside.</p>`
      },
      {
        label: 'Kahoot Q20 ★ (Parser) — Offending Token on Invalid Assignment 1 = 2;',
        marks: 1,
        q: `<p>What does the parser report for <code>1 = 2;</code>?<br>(a) <code>[line 1] Error at '1': Cannot assign to this expression.</code> · (b) <code>[line 1] Error at '=': Expect expression.</code> · (c) <code>[line 1] Error at '2': Expect ';' after expression.</code> · (d) <code>[line 1] Error at '=': Cannot assign to this expression.</code></p>`,
        a: `<p><strong>Answer: (d) <code>[line 1] Error at '=': Cannot assign to this expression.</code></strong> Because Kobo uses 1-token lookahead, <code>assignment()</code> parses the left side via <code>or()</code> first, consumes and saves the <code>'='</code> token, parses the right side, and only then inspects the LHS node — reporting the error at the saved <code>'='</code> token, NOT at <code>'1'</code>.</p>`
      },
      {
        label: 'Kahoot Q21 ★ (Parser) — Braceless if Statement AST (No Synthetic Block)',
        marks: 1,
        q: `<p>Does the parser accept <code>if (x) print "y";</code> (no braces)?<br>(a) Yes: <code>(print "y")</code> · (b) Yes: <code>(if x (block (print "y")))</code> · (c) No: <code>Expect '{' after condition.</code> · (d) Yes: <code>(if x (print "y"))</code></p>`,
        a: `<p><strong>Answer: (d) Yes: <code>(if x (print "y"))</code>.</strong> <code>if_statement()</code> parses its body by calling <code>self.statement()</code>, and a braced <code>{ ... }</code> block is just one kind of statement. Because no braces were written, no <code>Stmt::Block</code> node is created — only <code>(print "y")</code> directly inside <code>(if x ...)</code>.</p>`
      },
      {
        label: 'Kahoot Q22 (Parser) — Deep Nesting Guard (MAX_NESTING = 250)',
        marks: 1,
        q: `<p><code>300 (</code> then <code>1</code>, then <code>300 )</code> and <code>;</code> as one program. What does Kobo report, and what is the exit code?<br>(a) <code>Too deeply nested.</code> Exit code 65 · (b) <code>Too deeply nested.</code> Exit code 70 · (c) Nothing: prints 1. Exit code 0 · (d) <code>Stack overflow.</code> Exit code 70</p>`,
        a: `<p><strong>Answer: (a) <code>Too deeply nested.</code> Exit code <code>65</code>.</strong> <code>parser.rs</code> tracks nesting depth across recursive calls and aborts once depth exceeds <code>MAX_NESTING = 250</code> so the Rust host stack cannot overflow. Because this happens during parsing (before execution), the exit code is <code>65</code> (not <code>70</code>).</p>`
      },
      {
        label: 'Kahoot Q23 ★ (Parser) — Counting Calls to primary()',
        marks: 1,
        q: `<p>How many times is <code>primary()</code> called for <code>print (1 + 2) * 3;</code>?<br>(a) 3 · (b) 4 · (c) 2 · (d) 7</p>`,
        a: `<p><strong>Answer: (b) <code>4</code>.</strong> Count <strong><code>#atoms + #parenthesised groups</code></strong>: (1) once for the <code>(1 + 2)</code> group itself when <code>primary()</code> matches <code>'('</code> and calls <code>expression()</code>; (2) once for <code>1</code>; (3) once for <code>2</code>; and (4) once for <code>3</code> after <code>'*'</code>. Total = <code>4</code>.</p>`
      },
      {
        label: 'Kahoot Q24 ★ (Parser) — Counting Calls to factor()',
        marks: 1,
        q: `<p>How many times is <code>factor()</code> called while parsing <code>print 1 + 2 * 3;</code>?<br>(a) 2 · (b) 5 · (c) 1 · (d) 3</p>`,
        a: `<p><strong>Answer: (a) <code>2</code>.</strong> <code>term()</code> calls <code>factor()</code> once for the left operand of <code>+</code> (<code>1</code>) and once for the right operand (<code>2 * 3</code>). Inside that second call, <code>factor()</code> consumes <code>*</code> and <code>3</code> inside its own <code>while</code> loop by calling <code>unary()</code> — it does <em>not</em> recursively call <code>factor()</code>!</p>`
      },
      {
        label: 'Kahoot Q25 (Parser) — Difference Between check() and matches()',
        marks: 1,
        q: `<p>What is the difference between <code>check()</code> and <code>matches()</code> in the parser?<br>(a) <code>matches()</code> compares lexemes, <code>check()</code> compares types · (b) They are the same · (c) <code>check()</code> reports an error when wrong · (d) <code>check()</code> only looks at the token; <code>matches()</code> also consumes it on a match</p>`,
        a: `<p><strong>Answer: (d) <code>check()</code> only looks at the token; <code>matches()</code> also consumes it on a match.</strong> Parser loops need to inspect upcoming tokens without eating them (e.g., checking for <code>}</code> or <code>)</code>). <code>matches()</code> simply calls <code>check()</code> and increments <code>self.current += 1</code> only when the type matches.</p>`
      },
      {
        label: 'Kahoot Q26 ★ (Resolver) — Shadowing Initialiser var a=a+1;',
        marks: 1,
        q: `<p>What is the output of:<br><code>var a=1; { var a=a+1; print a; } print a;</code><br>(a) <code>Error: a is not defined</code> · (b) <code>2</code> then <code>1</code> · (c) <code>2</code> then <code>2</code> · (d) <code>1</code> then <code>1</code></p>`,
        a: `<p><strong>Answer: (b) <code>2</code> then <code>1</code> (exit code <code>0</code>).</strong> In Kobo's <code>resolver.rs</code>, <code>declare("a")</code> pushes a local with <code>initialised: false</code> before resolving <code>a + 1</code>, and <code>lookup()</code> ignores un-initialised locals. Therefore <code>a + 1</code> resolves to the outer global <code>a</code> (<code>1</code>), binding inner <code>a</code> to <code>2</code>, printing <code>2</code>, popping the block, and printing outer <code>1</code>.</p>`
      },
      {
        label: 'Kahoot Q27 (Interpreter) — Function Arity Check',
        marks: 1,
        q: `<p>What does the runtime say for <code>fun f(a,b){} f(1);</code>?<br>(a) <code>This value is not a function.</code> · (b) <code>Expected 2 arguments but got 1.</code> · (c) <code>Variable 'b' is not defined.</code> · (d) <code>Expected 1 arguments but got 2.</code></p>`,
        a: `<p><strong>Answer: (b) <code>Expected 2 arguments but got 1.</code></strong> Inside <code>interpreter.rs</code>, <code>call()</code> compares the argument vector length against <code>func.params.len()</code> <em>before</em> pushing a new call frame, reporting a runtime error (exit code <code>70</code>) with the exact Section 5.1 wording.</p>`
      },
      {
        label: 'Kahoot Q28 (Interpreter) — Infinite Recursion & MAX_FRAMES',
        marks: 1,
        q: `<p>What does the runtime say for <code>fun f(n){ return f(n+1); } f(0);</code>?<br>(a) <code>Operand must be a number.</code> · (b) <code>Division by zero.</code> · (c) <code>Stack overflow.</code> · (d) <code>Out of memory.</code></p>`,
        a: `<p><strong>Answer: (c) <code>Stack overflow.</code></strong> Before pushing a new frame, <code>call()</code> checks <code>env.frame_depth() &gt;= MAX_FRAMES</code> (<code>500</code>) and cleanly returns <code>RuntimeError("Stack overflow.")</code> with exit code <code>70</code> instead of letting the host Rust call stack crash.</p>`
      },
      {
        label: 'Kahoot Q29 ★ (Resolver/Interpreter) — Lexical Scope vs Dynamic Scope',
        marks: 1,
        q: `<p>What is the output of:<br><code>var a="g"; fun s(){ print a; } { var a="l"; s(); }</code><br>(a) <code>l</code> · (b) <code>g</code> · (c) <code>Error: a is not defined</code> · (d) <code>nil</code></p>`,
        a: `<p><strong>Answer: (b) <code>g</code>.</strong> Kobo uses <strong>lexical (static) scoping</strong>: <code>s()</code> was declared at the top level, so <code>resolve()</code> statically resolves <code>a</code> inside <code>s()</code> to <code>Resolved::Global</code> before execution starts. Even when called from inside a block with local <code>var a = "l"</code>, <code>s()</code> reads global <code>"g"</code>.</p>`
      },
      {
        label: 'Kahoot Q30 ★ (Interpreter) — Return Unwinding Nested Blocks & Loops',
        marks: 1,
        q: `<p>What is the output of:<br><code>fun f(){ if(true){ var i=0; while(true){ i=i+1; if(i&gt;2){ return i; } } } } print f();</code><br>(a) <code>2</code> · (b) <code>1 2 3</code> · (c) <code>nil</code> · (d) <code>3</code></p>`,
        a: `<p><strong>Answer: (d) <code>3</code>.</strong> Nothing is printed inside the loop! Tracing <code>i</code>: <code>0 → 1</code> (<code>1&gt;2</code> false) → <code>2</code> (<code>2&gt;2</code> false) → <code>3</code> (<code>3&gt;2</code> true). Executing <code>return i;</code> yields <code>Err(Flow::Return(3))</code>, unwinding out of the inner <code>if</code>, <code>while</code>, outer <code>if</code>, and <code>f()</code> at once via <code>?</code> so <code>print f();</code> outputs <code>3</code>.</p>`
      }
    ]
  }
]);
