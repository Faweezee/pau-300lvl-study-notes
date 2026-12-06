addPast('sen313', [
  {
    paper: 'PAU-CSC 312 / SEN 313 — 2025/2026 First Semester Exam (EXAM.pdf)',
    note: '3 Hours · Answer Q1 (Compulsory, 20 mks) + Any 3 of Q2–Q6 (15 mks each) = 65 marks',
    items: [
      {
        label: 'Q1 (Compulsory, 20 marks) — C sqrt program DFA & Tokenization',
        marks: 20,
        q: `<p>(a) Given the C program calculating <code>sqrt(n)</code> (with <code>//</code> comment, <code>#include &lt;stdio.h&gt;</code>, <code>#include &lt;math.h&gt;</code>, <code>int main()</code>, <code>double n, result;</code>, <code>printf</code>, <code>scanf("%lf", &amp;n);</code>, <code>result = sqrt(n);</code>, <code>return 0;</code>): (i) Design the state transition diagram for the "Deterministic Finite Automata (NFA)" recognizing every token (8 mks); (ii) Show how it strips comments and preprocessor headers (3 mks); (iii) List each accepting state and its token type (3 mks). (b) Itemize all tokens in the C program (6 mks).</p>`,
        a: `<div class="warn"><span class="tag w">Slide issue — Paper Typo</span>Q1(a)(i) prints "Deterministic Finite Automata (NFA)" — DFA and NFA are distinct! Design a <strong>DFA</strong> (single deterministic transition per character class) and note the typo briefly.</div>
<p><strong>(a)(i)–(iii) DFA Design &amp; Accepting States (from start state <code>q₀</code>):</strong></p>
<ul>
  <li><strong>Comments &amp; Preprocessor Stripping:</strong> On <code>/</code> → <code>q_slash</code>; on second <code>/</code> → <code>q_comm</code> (loops on any char <code>≠ '\\n'</code>, returns to <code>q₀</code> on <code>'\\n'</code> without emitting a token). On <code>#</code> → <code>q_pre</code> (loops on any char <code>≠ '\\n'</code>, returns to <code>q₀</code> on <code>'\\n'</code> without emitting a token). Whitespace loops back to <code>q₀</code>.</li>
  <li><strong>Accepting States:</strong> <code>q_id*</code> (letters/<code>_</code> followed by letters/digits/<code>_</code> → lookup table separates <strong>KEYWORD</strong> <code>int, double, return</code> from <strong>IDENTIFIER</strong> <code>main, n, result, printf, scanf, sqrt</code>); <code>q_num*</code> (digits → <strong>INT_LITERAL</strong> <code>0</code>); <code>q_str*</code> (<code>"</code> … <code>"</code> → <strong>STRING_LITERAL</strong>); <code>q_op*</code> (<code>=</code>, <code>&amp;</code> → <strong>OPERATOR</strong>); <code>q_delim*</code> (<code>( ) { } , ;</code> → <strong>DELIMITER/PUNCTUATOR</strong>).</li>
</ul>
<p><strong>(b) Itemized Tokens (comments &amp; <code>#include</code> lines stripped):</strong></p>
<p><code>&lt;KEYWORD, int&gt; &lt;ID, main&gt; &lt;LPAREN&gt; &lt;RPAREN&gt; &lt;LBRACE&gt; &lt;KEYWORD, double&gt; &lt;ID, n&gt; &lt;COMMA&gt; &lt;ID, result&gt; &lt;SEMI&gt; &lt;ID, printf&gt; &lt;LPAREN&gt; &lt;STRING, "Enter a number..."&gt; &lt;RPAREN&gt; &lt;SEMI&gt; &lt;ID, scanf&gt; &lt;LPAREN&gt; &lt;STRING, "%lf"&gt; &lt;COMMA&gt; &lt;AMP&gt; &lt;ID, n&gt; &lt;RPAREN&gt; &lt;SEMI&gt; &lt;ID, result&gt; &lt;ASSIGN&gt; &lt;ID, sqrt&gt; &lt;LPAREN&gt; &lt;ID, n&gt; &lt;RPAREN&gt; &lt;SEMI&gt; &lt;ID, printf&gt; &lt;LPAREN&gt; &lt;STRING, "Square root of %.2lf = %.2lf\\n"&gt; &lt;COMMA&gt; &lt;ID, n&gt; &lt;COMMA&gt; &lt;ID, result&gt; &lt;RPAREN&gt; &lt;SEMI&gt; &lt;KEYWORD, return&gt; &lt;NUM, 0&gt; &lt;SEMI&gt; &lt;RBRACE&gt;</code>.</p>`
      },
      {
        label: 'Q2 (15 marks) — NFA, Powerset Construction & Operator Precedence',
        marks: 15,
        q: `<p>(a) Draw an NFA for <code>a*b(b ∪ ab)*a</code> over <code>{a, b}</code> (3 mks). (b) Convert the given 4-state ε-NFA (<code>q₀ —ε→ q₁, q₂; q₀ —1→ q₃; q₁ —0→ q₃; q₂ —0→ q₀, —1→ q₁; q₃ —1→ q₂</code>; accept <code>q₃</code>) to a DFA via powerset construction (4 mks). (c) For <code>E→E+T|T, T→T*F|F, F→(E)|id</code>: compute LEADING/TRAILING, precedence table, and parse <code>(id+id)*id</code> (8 mks).</p>`,
        a: `<p><strong>(a) Minimal NFA for <code>a*b(b ∪ ab)*a</code> (4 states):</strong> <code>s₀</code> (start) has self-loop on <code>a</code>, edge <code>b → s₁</code>; <code>s₁</code> has self-loop on <code>b</code>, edge <code>a → s₂</code>, edge <code>a → s₃</code> (accept); <code>s₂</code> has edge <code>b → s₁</code>. (Every path reads <code>a*b</code>, loops on <code>b</code> or <code>ab</code>, and finishes with <code>a</code>.)</p>
<p><strong>(b) Reachable Powerset DFA (Python-verified, 9 states incl. <code>∅</code>; <code>*</code> = accepting):</strong></p>
<ul>
  <li>Start <code>{0,1,2}</code>: <code>0 → {0,1,2,3}*</code>, <code>1 → {1,3}*</code>.</li>
  <li><code>{0,1,2,3}*</code>: <code>0 → {0,1,2,3}*</code>, <code>1 → {1,2,3}*</code>.</li>
  <li><code>{1,3}*</code>: <code>0 → {3}*</code>, <code>1 → {2}</code>.</li>
  <li><code>{1,2,3}*</code>: <code>0 → {0,1,2,3}*</code>, <code>1 → {1,2}</code>.</li>
  <li><code>{3}*</code>: <code>0 → ∅</code>, <code>1 → {2}</code>; <code>{2}</code>: <code>0 → {0,1,2}</code>, <code>1 → {1}</code>; <code>{1,2}</code>: <code>0 → {0,1,2,3}*</code>, <code>1 → {1}</code>; <code>{1}</code>: <code>0 → {3}*</code>, <code>1 → ∅</code>; <code>∅</code> loops to <code>∅</code>.</li>
</ul>
<p><strong>(c) Operator Precedence:</strong> <code>LEADING(E)={+,*,(,id}</code>, <code>LEADING(T)={*,(,id}</code>, <code>LEADING(F)={(,id}</code>; <code>TRAILING(E)={+,*,),id}</code>, <code>TRAILING(T)={*,),id}</code>, <code>TRAILING(F)={),id}</code>. Key relations: <code>id ⋗ +,*,),$</code>; <code>+ ⋖ *,(,id</code> and <code>+ ⋗ +,),$</code>; <code>* ⋗ +,*,),$</code> and <code>* ⋖ (,id</code>; <code>( ≐ )</code>. Parsing <code>(id+id)*id$</code> reduces inner <code>id</code>s, then <code>E+E</code>, then <code>(E)</code>, shifts <code>*</code> and <code>id</code>, reduces <code>id</code>, reduces <code>E*E</code> → <strong>ACCEPT</strong>.</p>`
      },
      {
        label: 'Q3 (15 marks) — DFA Minimization, Derivations & Shift-Reduce',
        marks: 15,
        q: `<p>(a) Minimize the 5-state DFA <code>q₀..q₄</code> (accept <code>q₄</code>) (3 mks). (b) For <code>S→AA, A→AAA|a|bA|Ab</code>: (i) strings derivable in ≤ 4 steps, (ii) 4 distinct derivations for <code>babbab</code>, (iii) derivation of <code>bᵐabⁿabᵖ</code> (6 mks). (c) Shift-reduce parse <code>(ε)ε</code> for <code>S'→S, S→(S)S|ε</code> (6 mks).</p>`,
        a: `<p><strong>(a) Minimized DFA (Python-verified):</strong> Partition refinement yields <code>P₀ = {{0,1,2,3}, {4}}</code> → <code>P₁ = {{0,1,2}, {3}, {4}}</code> → <code>P₂ = {{0,2}, {1}, {3}, {4}}</code>. Merging <code>q₀</code> and <code>q₂</code> gives a 4-state optimal DFA.</p>
<p><strong>(b) Grammar <code>S→AA, A→AAA|a|bA|Ab</code>:</strong></p>
<ul>
  <li>(i) In ≤ 4 steps: step 1 <code>S⇒AA</code>; step 2–3 produce <code>aa</code> (3 steps); adding one <code>bA</code> or <code>Ab</code> gives <code>baa, aba, aab</code> (4 steps).</li>
  <li>(ii) <code>babbab = (bab)(bab)</code>: vary the order in which the first <code>A</code> vs second <code>A</code> expands <code>bA</code>, <code>Ab</code>, and <code>a</code> (4 distinct derivations easily obtained by choosing left vs right <code>A</code> and <code>bA</code>-first vs <code>Ab</code>-first).</li>
  <li>(iii) <code>S ⇒ AA ⇒* bᵐA · A ⇒* bᵐa · A ⇒* bᵐa · bⁿA ⇒* bᵐabⁿ · Abᵖ ⇒ bᵐabⁿabᵖ</code> (using <code>A→bA</code> m times, <code>A→a</code>, then <code>A→bA</code> n times, <code>A→Ab</code> p times, <code>A→a</code>).</li>
</ul>
<div class="warn"><span class="tag w">Slide issue — Paper Notation</span>Q3(c) writes the input as <code>(ε)ε</code>. Since <code>ε</code> is the empty string, the actual terminal input is <code>()</code>, and the parser reduces <code>ε → S</code> both inside the parentheses and after <code>)</code>.</div>
<p><strong>(c) Shift-Reduce Trace on <code>()$</code>:</strong> 1. Shift <code>(</code> → Stack <code>$(</code>, Input <code>)$</code>. 2. Reduce <code>ε → S</code> → Stack <code>$(S</code>. 3. Shift <code>)</code> → Stack <code>$(S)</code>, Input <code>$</code>. 4. Reduce <code>ε → S</code> → Stack <code>$(S)S</code>. 5. Reduce <code>(S)S → S</code> → Stack <code>$S</code>, Input <code>$</code> → <strong>ACCEPT</strong>.</p>`
      },
      {
        label: 'Q4 (15 marks) — CFGs, Dangling-Else Ambiguity & LL(1) Table',
        marks: 15,
        q: `<p>(a) Write CFGs for: (i) <code>{w∈{0,1}* | ≥ three 1s}</code>, (ii) even-length palindromes over <code>{0,1}</code>, (iii) odd-length strings over <code>{0,1}</code> with middle symbol <code>0</code>, (iv) <code>{aⁱbʲcᵏ | i=j or i=k}</code> (4 mks). (b) Show <code>E → if E then E | if E then E else E | id</code> is ambiguous (3 mks). (c) Build LL(1) table for <code>S→AA, A→aA|b</code> (8 mks).</p>`,
        a: `<p><strong>(a) Four CFGs:</strong></p>
<ul>
  <li>(i) <code>S → X1X1X1X</code>, <code>X → 0X | 1X | ε</code>.</li>
  <li>(ii) <code>S → 0S0 | 1S1 | ε</code>.</li>
  <li>(iii) <code>S → 0S0 | 0S1 | 1S0 | 1S1 | 0</code>.</li>
  <li>(iv) <code>S → XY | Z</code>; <code>X → aXb | ε</code>; <code>Y → cY | ε</code>; <code>Z → aZc | B</code>; <code>B → bB | ε</code>.</li>
</ul>
<p><strong>(b) Ambiguity proof:</strong> String <code>if id then if id then id else id</code> has two distinct leftmost derivations (and parse trees): one attaching <code>else id</code> to the inner <code>if</code>, and one attaching it to the outer <code>if</code>.</p>
<p><strong>(c) LL(1) Table for <code>S→AA, A→aA|b</code>:</strong> <code>FIRST(S) = FIRST(A) = {a, b}</code>; <code>FOLLOW(S) = {$}</code>; <code>FOLLOW(A) = {a, b, $}</code>. Table: <code>M[S, a] = S→AA</code>, <code>M[S, b] = S→AA</code>, <code>M[A, a] = A→aA</code>, <code>M[A, b] = A→b</code>. Zero conflicts → <strong>LL(1)</strong>!</p>`
      },
      {
        label: 'Q5 (15 marks) — Classic Expression Grammar LL(1) Full Trace',
        marks: 15,
        q: `<p>For <code>E→TE', E'→+TE'|ε, T→FT', T'→*FT'|ε, F→(E)|id</code>: (i) Compute FIRST &amp; FOLLOW (5 mks); (ii) Build LL(1) parsing table (6.5 mks); (iii) Trace <code>id + id * id</code> (3.5 mks).</p>`,
        a: `<div class="warn"><span class="tag w">Slide issue — Appendix Typo</span>Page 6 Appendix prints <code>Follow(B) = First(β) except</code> (omitting <code>ε</code>). Remember: ALWAYS exclude <code>ε</code> from FOLLOW!</div>
<p><strong>(i) FIRST &amp; FOLLOW:</strong> <code>FIRST(E)=FIRST(T)=FIRST(F)={(, id}</code>, <code>FIRST(E')={+, ε}</code>, <code>FIRST(T')={*, ε}</code>. <code>FOLLOW(E)=FOLLOW(E')={), $}</code>, <code>FOLLOW(T)=FOLLOW(T')={+, ), $}</code>, <code>FOLLOW(F)={*, +, ), $}</code>.</p>
<p><strong>(ii) LL(1) Table:</strong> <code>E→TE'</code> on <code>id, (</code>; <code>E'→+TE'</code> on <code>+</code> and <code>E'→ε</code> on <code>), $</code>; <code>T→FT'</code> on <code>id, (</code>; <code>T'→*FT'</code> on <code>*</code> and <code>T'→ε</code> on <code>+, ), $</code>; <code>F→id</code> on <code>id</code> and <code>F→(E)</code> on <code>(</code>.</p>
<p><strong>(iii) Trace on <code>id + id * id$</code>:</strong> Expand <code>E→TE'→FT'E'→id T'E'</code>, match <code>id</code>; on <code>+</code> apply <code>T'→ε</code>, <code>E'→+TE'</code>, match <code>+</code>; expand <code>T→FT'→id T'</code>, match <code>id</code>; on <code>*</code> apply <code>T'→*FT'</code>, match <code>*</code>, expand <code>F→id</code>, match <code>id</code>; on <code>$</code> apply <code>T'→ε</code>, <code>E'→ε</code> → <strong>ACCEPT</strong>.</p>`
      },
      {
        label: 'Q6 (15 marks) — Ambiguity of Negation/Subtraction & Fixing Left Recursion for LL(1)',
        marks: 15,
        q: `<p>(a) For <code>S→E, E→E-E|--E|int</code>: draw all parse trees for <code>int - - - int - int</code> and state if ambiguous (4 mks). (b) For <code>E→FH, H→*E|ε, F→F!|G, G→n|(E)</code>: (i) why not LL(1)? (ii) fix it; (iii) FIRST &amp; FOLLOW; (iv) LL(1) table (11 mks).</p>`,
        a: `<p><strong>(a) Ambiguity:</strong> <code>int - - - int - int</code> can be parsed as <code>(int - (--int)) - int</code> OR <code>int - ((--int) - int)</code> (two distinct parse trees because binary <code>E - E</code> has no associativity enforced) → <strong>Ambiguous</strong>.</p>
<p><strong>(b)(i) Why not LL(1):</strong> Production <code>F → F! | G</code> has <strong>direct left recursion</strong>.</p>
<p><strong>(b)(ii) Fixed LL(1) Grammar:</strong> <code>E → FH</code>, <code>H → *E | ε</code>, <code>F → GF'</code>, <code>F' → !F' | ε</code>, <code>G → n | (E)</code>.</p>
<p><strong>(b)(iii) FIRST &amp; FOLLOW:</strong> <code>FIRST(E)=FIRST(F)=FIRST(G)={n, (}</code>, <code>FIRST(H)={*, ε}</code>, <code>FIRST(F')={!, ε}</code>. <code>FOLLOW(E)=FOLLOW(H)={), $}</code>, <code>FOLLOW(F)=FOLLOW(F')={*, ), $}</code>, <code>FOLLOW(G)={!, *, ), $}</code>.</p>
<p><strong>(b)(iv) LL(1) Table:</strong> <code>E→FH</code> on <code>n,(</code>; <code>H→*E</code> on <code>*</code> and <code>H→ε</code> on <code>),$</code>; <code>F→GF'</code> on <code>n,(</code>; <code>F'→!F'</code> on <code>!</code> and <code>F'→ε</code> on <code>*,),$</code>; <code>G→n</code> on <code>n</code> and <code>G→(E)</code> on <code>(</code>. Zero conflicts!</p>`
      }
    ]
  },
  {
    paper: 'CSC 312 — February 2025 First Semester Exam (exam_2.pdf, Key Questions)',
    note: '3 Hours · Answer Q1 (Compulsory) + Any 3 others',
    items: [
      {
        label: 'Q1 (20 marks) — Java Figure 1 LL(1) Parse of Line 5 & Lexical DFA',
        marks: 20,
        q: `<p>(a) Eliminate left recursion from <code>E→E+T|T, T→T*F|F, F→(E)|id</code>, build LL(1) table, and check whether line 5 (<code>double z = x * y + 5.;</code>) is valid (12 mks). (b) Design a DFA for the Java program stripping <code>//</code> comments and rejecting <code>@invalidVariable</code> and <code>123invalidIdentifier</code> (8 mks).</p>`,
        a: `<p><strong>(a) LL(1) Analysis of Line 5:</strong> After eliminating left recursion to <code>E→TE', E'→+TE'|ε, T→FT', T'→*FT'|ε, F→(E)|id</code>, the expression <code>x * y + 5.</code> (as <code>id * id + id</code>) is parsed by the LL(1) table. Note that in Java <code>5.</code> is a valid double literal (whereas in Kobo a trailing dot without a digit fails in the scanner!), and the full declaration <code>double z = ...;</code> requires the expression grammar to be embedded inside an assignment/declaration rule — against the bare expression grammar alone, <code>double z =</code> fails at the very first token.</p>
<p><strong>(b) Java DFA:</strong> Identifiers match <code>[a-zA-Z_$][a-zA-Z0-9_$]*</code>; numbers match digits with optional decimal; <code>//</code> enters a comment-strip state returning to start on <code>'\\n'</code>. Invalid tokens: <code>@invalidVariable</code> fails immediately at start state (<code>@</code> is not a valid token start); <code>123invalidIdentifier</code> scans <code>123</code> as an integer and then either flags a lexical error or splits illegally before <code>invalidIdentifier</code>.</p>`
      },
      {
        label: 'Q2(a)–(b) (15 marks) — CLR(1) Parsing Table for S→CC, C→cC|d & Regex for Exactly One aaa',
        marks: 15,
        q: `<p>(a) For <code>S→CC, C→cC|d</code>: construct augmented grammar, LR(1) items, and CLR(1) parsing table (12 mks). (b) Write a regex over <code>{a, b}</code> for all strings with <strong>exactly one</strong> occurrence of substring <code>aaa</code> (3 mks).</p>`,
        a: `<p><strong>(a) CLR(1) for <code>S'→S, S→CC, C→cC|d</code>:</strong> Produces 10 states <code>I₀…I₉</code> (see Topic C4 Worked Example 2): <code>I₀</code> shifts <code>c→I₃, d→I₄</code>, GOTO <code>S→I₁, C→I₂</code>; <code>I₁</code> accepts on <code>$</code>; <code>I₂</code> shifts <code>c→I₆, d→I₇</code>, GOTO <code>C→I₅</code>; <code>I₃</code> loops on <code>c→I₃</code>, <code>d→I₄</code>, GOTO <code>C→I₈</code>; <code>I₄</code> reduces <code>C→d</code> on <code>c, d</code>; <code>I₅</code> reduces <code>S→CC</code> on <code>$</code>; <code>I₆</code> loops on <code>c→I₆</code>, <code>d→I₇</code>, GOTO <code>C→I₉</code>; <code>I₇</code> reduces <code>C→d</code> on <code>$</code>; <code>I₈</code> reduces <code>C→cC</code> on <code>c, d</code>; <code>I₉</code> reduces <code>C→cC</code> on <code>$</code>. Zero conflicts!</p>
<p><strong>(b) Regex for exactly one <code>aaa</code> (careful — no <code>aaaa</code>!):</strong> Every run of <code>a</code>'s before and after the single <code>aaa</code> must have length ≤ 2, separated from <code>aaa</code> by at least one <code>b</code> if non-empty:<br><code>(ε | b | ab | aab)* · aaa · (ε | b | ba | baa)*</code> — more precisely: <code>((b | ab | aab)*) aaa ((b | ba | baa)*)</code> (note: if the prefix ends with <code>a</code>, it would create <code>aaaa</code> = two overlapping <code>aaa</code>s, so any preceding block must end in <code>b</code>, and any following block must start with <code>b</code>!).</p>`
      }
    ]
  }
]);
