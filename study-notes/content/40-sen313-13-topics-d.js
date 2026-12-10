addTopics('sen313', [
{
  id: 'C7',
  title: 'Bottom-Up Parsing I: Shift-Reduce Parsing, Handles & Operator-Precedence Parsing',
  short: 'Shift-Reduce & OpPrec',
  meta: 'Week 8 · Lesson 08 (Slides 1–42)',
  difficulty: 3,
  exam: 'Q2(c) / Q3(c) (6–11m)',
  sections: [
    {
      kind: 'idea',
      html: `A <strong>bottom-up (shift-reduce) parser</strong> builds the parse tree from the leaves upward to the start symbol, tracing a <strong>rightmost derivation in reverse</strong>. Because it waits until an entire right-hand side (a <strong>handle</strong>) sits on top of its record stack before reducing, it handles left recursion effortlessly. <strong>Operator-precedence parsing</strong> is the simplest shift-reduce decision method: it compares the topmost <em>terminal</em> on the stack with the next input token using <code>&lt;</code>, <code>=</code>, and <code>&gt;</code> relations derived from <strong>LEADING</strong> and <strong>TRAILING</strong> sets.`
    },
    {
      h: 'Why it exists',
      html: `<p>Top-down LL(1) parsers must predict which production to apply <em>before</em> seeing its body—that is why left recursion crashes them and shared prefixes stall them. Bottom-up parsers flip the strategy completely: they keep shifting tokens onto a stack until a complete production body is sitting right in front of them, then reduce it to its non-terminal (Lesson 08 Slide 3).</p>
<p>That single shift in direction lets bottom-up parsers handle natural left-recursive grammars like <code>E → E + T | T</code> directly with zero grammar rewrites—and preserves left-associativity for free! The ONLY hard question in every bottom-up parser (Operator Precedence, LR(0), SLR, CLR, LALR) is deciding <em>when to shift vs when to reduce</em> (and by which rule). Lesson 08 establishes the shift-reduce framework and solves expression parsing with Operator Precedence; Lesson 09 (Topic C8) upgrades the decision table to the full LR family.</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Compare building a LEGO castle from the roof down versus from loose bricks up. A <strong>top-down LL(1)</strong> builder holds a checklist of big parts still missing ("need a wall, need a tower") — its stack is a <strong>prediction</strong> starting with <code>$ S</code> and ending at <code>$</code>. A <strong>bottom-up shift-reduce</strong> builder scoops individual bricks onto the workbench (<code>shift</code>) and snaps completed sub-assemblies together whenever they form a recognisable piece (<code>reduce</code>) — its stack is a <strong>record of what has already been seen</strong>, starting empty <code>$</code> and ending with the finished castle <code>$ S</code>!</p>`
    },
    {
      kind: 'def',
      h: 'Definitions (Lesson 08 Slides 4–6, 12, 16, 18–20, 23–24)',
      html: `<p><strong>Handle (Lesson 08 Slide 4):</strong> "A substring that matches the right-hand side of a production and whose reduction is a step of a rightmost derivation, read backwards." <em>Crucial warning (Slide 31–35):</em> Not every RHS sitting on top of the stack is the handle! On stack <code>$ ( L , S</code> with <code>)</code> next, both <code>S</code> (<code>L → S</code>) and <code>L , S</code> (<code>L → L , S</code>) match RHSs—reducing <code>S</code> produces <code>$ ( L , L</code> which gets stuck, so ONLY <code>L , S</code> is the handle.</p>
<p><strong>Shift-Reduce Actions (Slide 5):</strong> (1) <strong>SHIFT</strong> — push next input token onto the stack; (2) <strong>REDUCE</strong> — pop the handle on top of the stack and push its LHS non-terminal; (3) <strong>ACCEPT</strong> — stack is <code>$ S</code> and input is <code>$</code>; (4) <strong>ERROR</strong> — neither shift nor reduce is legal.</p>
<p><strong>Shift-Reduce vs Reduce-Reduce Conflicts (Slide 12–13):</strong> A <strong>shift-reduce conflict</strong> occurs when the parser can legally both reduce a completed RHS on top of the stack AND shift the next input token (e.g. dangling else on <code>i i S</code> with <code>e</code> next; <code>yacc</code>/<code>bison</code> default to shift, binding <code>else</code> to nearest <code>if</code>). A <strong>reduce-reduce conflict</strong> occurs when two different productions can reduce the top of the stack (e.g. <code>A → x</code> and <code>B → x</code> on stack <code>x</code>) — almost always a serious grammar bug!</p>
<p><strong>Operator Grammar (Slide 16):</strong> A CFG qualifies for operator-precedence parsing iff it obeys two strict conditions: (1) <strong>no <code>ε</code>-production anywhere</strong>, and (2) <strong>no two adjacent non-terminals</strong> on any right-hand side (e.g. <code>E → E A E</code> fails until you substitute <code>A</code>'s operators into <code>E</code>).</p>
<p><strong>LEADING(A) (Slide 18):</strong> The set of terminals that can be the <em>first terminal</em> in any string derived from <code>A</code> (at most one non-terminal deep):<br>
1. If <code>A → α a β</code> where <code>α</code> is either empty or a single non-terminal, add <code>a</code> to <code>LEADING(A)</code>.<br>
2. If <code>A → B α</code> (first symbol is a non-terminal), add all of <code>LEADING(B)</code> to <code>LEADING(A)</code>.</p>
<p><strong>TRAILING(A) (Slide 19):</strong> Mirror image from the right — the set of terminals that can be the <em>last terminal</em> in any string derived from <code>A</code>:<br>
1. If <code>A → α a β</code> where <code>β</code> is either empty or a single non-terminal, add <code>a</code> to <code>TRAILING(A)</code>.<br>
2. If <code>A → α B</code> (last symbol is a non-terminal), add all of <code>TRAILING(B)</code> to <code>TRAILING(A)</code>.</p>
<p><strong>Precedence Relations <code>&lt;</code>, <code>=</code>, <code>&gt;</code> (Slide 20):</strong> Between topmost stack terminal <code>a</code> and next input token <code>b</code>: <code>a &lt; b</code> ("<code>a</code> yields precedence to <code>b</code>" → <strong>shift</strong>); <code>a = b</code> ("equal precedence / same handle, e.g. <code>( = )</code>" → <strong>shift</strong>); <code>a &gt; b</code> ("<code>a</code> takes precedence over <code>b</code> / ends a handle" → <strong>reduce</strong>). <em>Note:</em> These relations are NOT symmetric or transitive in general (e.g. <code>+ &gt; +</code> for left-associativity!).</p>`
    },
    {
      h: 'How it works: Rightmost-derivation check, the 5 operator-precedence rules, N-equivalence & limits',
      html: `<h4>1. The Golden Self-Check for Every Shift-Reduce Trace (Lesson 08 Slides 7–8)</h4>
<p>Write down every reduction made during your shift-reduce trace in order, then <strong>read them from the LAST reduction up to the FIRST</strong>. Starting from the start symbol <code>S</code>, applying each production to the <em>rightmost non-terminal</em> MUST produce the exact input string! If it does not unwind into a rightmost derivation, your trace has a wrong handle.</p>
<div class="tablewrap"><table>
<thead><tr><th>LL(1) Top-Down Stack (C6)</th><th>Shift-Reduce Bottom-Up Stack (C7)</th></tr></thead>
<tbody>
<tr><td>Starts as <code>$ S</code>, ends as <code>$</code></td><td>Starts as <code>$</code>, ends as <code>$ S</code></td></tr>
<tr><td>Holds what is still <strong>expected</strong> (a prediction)</td><td>Holds what has already been <strong>seen</strong> (a record)</td></tr>
<tr><td>Builds a <strong>leftmost</strong> derivation top-down</td><td>Builds a <strong>rightmost</strong> derivation in reverse</td></tr>
<tr><td>Chokes on left recursion (<code>E → E + T</code>)</td><td>Handles left recursion directly at zero cost!</td></tr>
</tbody></table></div>

<h4>2. How to Make a Non-Operator Grammar Qualify (Slides 16–17)</h4>
<ul>
  <li><strong>Adjacent non-terminals</strong> (e.g. <code>E → E A E | id</code>, <code>A → + | *</code>): substitute <code>A</code> directly into <code>E</code> → <code>E → E + E | E * E | id</code>. Operator precedence tolerates the resulting ambiguity because the relation table resolves precedence/associativity!</li>
  <li><strong><code>ε</code>-productions</strong> (e.g. <code>S → a S b S | b S a S | ε</code>): expand every nullable non-terminal in every combination of present/absent (giving 8 rules: <code>aSbS | bSaS | aSb | abS | ab | bSa | baS | ba</code>) for the same language minus <code>ε</code>.</li>
</ul>

<h4>3. The Five Operator-Precedence Relation Rules (Lesson 08 Slide 20)</h4>
<ol class="steps">
  <li><strong>Rule 1 ($ rule):</strong> For start symbol <code>S</code>: set <code>$ &lt; a</code> for every <code>a ∈ LEADING(S)</code>, and <code>b &gt; $</code> for every <code>b ∈ TRAILING(S)</code>.</li>
  <li><strong>Rule 2 (a) — adjacent terminals <code>xᵢ xᵢ₊₁</code>:</strong> set <code>xᵢ = xᵢ₊₁</code>.</li>
  <li><strong>Rule 3 (b) — terminal, non-terminal, terminal <code>xᵢ B xᵢ₊₂</code>:</strong> set <code>xᵢ = xᵢ₊₂</code> (e.g. <code>F → ( E )</code> gives <code>( = )</code>!).</li>
  <li><strong>Rule 4 (c) — terminal then non-terminal <code>xᵢ B</code>:</strong> set <code>xᵢ &lt; a</code> for every <code>a ∈ LEADING(B)</code>.</li>
  <li><strong>Rule 5 (d) — non-terminal then terminal <code>B xᵢ₊₁</code>:</strong> set <code>b &gt; xᵢ₊₁</code> for every <code>b ∈ TRAILING(B)</code>.</li>
</ol>

<h4>4. The Operator-Precedence Driver &amp; "N-Equivalence" (Slides 23–25)</h4>
<p>At every step, find <code>a</code> = the <strong>topmost TERMINAL on the stack</strong> (looking <em>past</em> any non-terminal sitting on top!), and <code>b</code> = current lookahead token:</p>
<ul>
  <li>If <code>a &lt; b</code> or <code>a = b</code>: <strong>SHIFT</strong> <code>b</code> onto the stack.</li>
  <li>If <code>a &gt; b</code>: <strong>REDUCE</strong> — scan backward down the stack until finding the nearest stack terminal <code>t</code> such that <code>t &lt; (most recently popped terminal)</code>; everything above <code>t</code> is the handle!</li>
  <li><strong>CRITICAL CONCEPT — "Operator precedence sees <code>N</code>, not <code>E</code>, <code>T</code>, or <code>F</code>" (Slide 24–25):</strong> Because precedence relations only compare terminals, the parser treats EVERY non-terminal as an interchangeable skeleton placeholder <code>N</code>. When the stack holds <code>$ F + F * F</code> and lookahead is <code>$</code>, <code>F * F</code> has the shape <code>N * N</code> matching <code>T → T * F</code>, so it reduces directly to <code>T</code> even though the left operand on the stack was literally <code>F</code> instead of <code>T</code>! That blindness to non-terminal names is why operator precedence is strictly weaker than LR parsing (C8).</li>
</ul>

<h4>5. Prefix Operators &amp; Where Operator Precedence Breaks Down (Lesson 08 Slide 26 &amp; LMS Test 2 Q19)</h4>
<ul>
  <li><strong>Distinct prefix operator <code>not</code> works cleanly:</strong> For <code>A → A and N | N</code>, <code>N → not N | id</code>: <code>LEADING(N) = {not, id}</code>, <code>TRAILING(N) = {not, id}</code>. Rule (c) on <code>not N</code> gives <code>not &lt; not</code> (right-associative: <code>not (not x)</code>!), and Rule (d) on <code>A and N</code> gives <code>TRAILING(A) &gt; and</code> → since <code>not ∈ TRAILING(N) ⊆ TRAILING(A)</code>, we get <strong><code>not &gt; and</code></strong>! (This exact cell was LMS Test 2 Q19!)</li>
  <li><strong>Unary minus breaks plain operator precedence:</strong> Because <code>-</code> is used as BOTH a prefix unary operator AND an infix binary operator, a plain terminal-pair table cannot tell whether anything stands to the left of <code>-</code>, causing relation conflicts (which is why 2025 Exam Q3(a) with <code>E → E - E | -E</code> must either distinguish unary <code>u-</code> or warn about the conflict!).</li>
</ul>`
    },
    {
      h: 'Worked example 1 (simple): shift-reduce trace on ( a , ( a ) ) with handle verification (Lesson 08 Drill 3)',
      html: `<p>Grammar: <code>S → ( L ) | a</code>, <code>L → L , S | S</code>. Input: <code>( a , ( a ) )</code>.</p>
<div class="tablewrap"><table>
<thead><tr><th>Row</th><th>Stack</th><th>Remaining Input</th><th>Action</th><th>Handle</th></tr></thead>
<tbody>
<tr><td>1</td><td><code>$</code></td><td><code>( a , ( a ) ) $</code></td><td>shift <code>(</code></td><td></td></tr>
<tr><td>2</td><td><code>$ (</code></td><td><code>a , ( a ) ) $</code></td><td>shift <code>a</code></td><td></td></tr>
<tr><td>3</td><td><code>$ ( a</code></td><td><code>, ( a ) ) $</code></td><td>reduce <code>S → a</code></td><td><code>a</code></td></tr>
<tr><td>4</td><td><code>$ ( S</code></td><td><code>, ( a ) ) $</code></td><td>reduce <code>L → S</code></td><td><code>S</code></td></tr>
<tr><td>5</td><td><code>$ ( L</code></td><td><code>, ( a ) ) $</code></td><td>shift <code>,</code></td><td></td></tr>
<tr><td>6</td><td><code>$ ( L ,</code></td><td><code>( a ) ) $</code></td><td>shift <code>(</code></td><td></td></tr>
<tr><td>7</td><td><code>$ ( L , (</code></td><td><code>a ) ) $</code></td><td>shift <code>a</code></td><td></td></tr>
<tr><td>8</td><td><code>$ ( L , ( a</code></td><td><code>) ) $</code></td><td>reduce <code>S → a</code></td><td><code>a</code></td></tr>
<tr><td>9</td><td><code>$ ( L , ( S</code></td><td><code>) ) $</code></td><td>reduce <code>L → S</code></td><td><code>S</code></td></tr>
<tr><td>10</td><td><code>$ ( L , ( L</code></td><td><code>) ) $</code></td><td>shift <code>)</code></td><td></td></tr>
<tr><td>11</td><td><code>$ ( L , ( L )</code></td><td><code>) $</code></td><td>reduce <code>S → ( L )</code></td><td><code>( L )</code></td></tr>
<tr><td>12</td><td><code>$ ( L , S</code></td><td><code>) $</code></td><td>reduce <code>L → L , S</code></td><td><code>L , S</code></td></tr>
<tr><td>13</td><td><code>$ ( L</code></td><td><code>) $</code></td><td>shift <code>)</code></td><td></td></tr>
<tr><td>14</td><td><code>$ ( L )</code></td><td><code>$</code></td><td>reduce <code>S → ( L )</code></td><td><code>( L )</code></td></tr>
<tr><td>15</td><td><code>$ S</code></td><td><code>$</code></td><td><strong>ACCEPT</strong></td><td></td></tr>
</tbody></table></div>
<p><strong>Verification (read reductions 14 → 3 upwards as a rightmost derivation):</strong><br>
<code>S ⇒ ( L ) ⇒ ( L , S ) ⇒ ( L , ( L ) ) ⇒ ( L , ( S ) ) ⇒ ( L , ( a ) ) ⇒ ( S , ( a ) ) ⇒ ( a , ( a ) )</code> ✓ Exact match! (15 rows: 7 shifts, 7 reduces, 1 accept.)</p>`
    },
    {
      h: 'Worked example 2 (exam level): 2025/26 Exam Q2(c) full Operator-Precedence table & trace of (id + id) * id (Python-verified)',
      html: `<p>Grammar: <code>E → E + T | T</code>, <code>T → T * F | F</code>, <code>F → ( E ) | id</code>.</p>
<p><strong>Step 1 — Operator Grammar Check:</strong> Zero <code>ε</code>-productions and zero adjacent non-terminals → <strong>Qualifies!</strong></p>
<p><strong>Step 2 — LEADING and TRAILING Sets (work bottom-up from <code>F → T → E</code>):</strong></p>
<div class="tablewrap"><table>
<thead><tr><th>NT</th><th><code>LEADING</code></th><th><code>TRAILING</code></th></tr></thead>
<tbody>
<tr><td><code>F</code></td><td><code>{(, id}</code></td><td><code>{), id}</code></td></tr>
<tr><td><code>T</code></td><td><code>{*, (, id}</code></td><td><code>{*, ), id}</code></td></tr>
<tr><td><code>E</code></td><td><code>{+, *, (, id}</code></td><td><code>{+, *, ), id}</code></td></tr>
</tbody></table></div>

<p><strong>Step 3 — Precedence Relation Table (29 filled cells, zero conflicts; Row = stack top terminal, Col = next input):</strong></p>
<div class="tablewrap"><table>
<thead><tr><th></th><th><code>id</code></th><th><code>+</code></th><th><code>*</code></th><th><code>(</code></th><th><code>)</code></th><th><code>$</code></th></tr></thead>
<tbody>
<tr><td><code>id</code></td><td></td><td><code>&gt;</code></td><td><code>&gt;</code></td><td></td><td><code>&gt;</code></td><td><code>&gt;</code></td></tr>
<tr><td><code>+</code></td><td><code>&lt;</code></td><td><code>&gt;</code></td><td><code>&lt;</code></td><td><code>&lt;</code></td><td><code>&gt;</code></td><td><code>&gt;</code></td></tr>
<tr><td><code>*</code></td><td><code>&lt;</code></td><td><code>&gt;</code></td><td><code>&gt;</code></td><td><code>&lt;</code></td><td><code>&gt;</code></td><td><code>&gt;</code></td></tr>
<tr><td><code>(</code></td><td><code>&lt;</code></td><td><code>&lt;</code></td><td><code>&lt;</code></td><td><code>&lt;</code></td><td><code>=</code></td><td></td></tr>
<tr><td><code>)</code></td><td></td><td><code>&gt;</code></td><td><code>&gt;</code></td><td></td><td><code>&gt;</code></td><td><code>&gt;</code></td></tr>
<tr><td><code>$</code></td><td><code>&lt;</code></td><td><code>&lt;</code></td><td><code>&lt;</code></td><td><code>&lt;</code></td><td></td><td></td></tr>
</tbody></table></div>
<p><em>Rule breakdown:</em> <code>$ rule</code> fills row <code>$</code> (<code>&lt; LEADING(E)</code>) and col <code>$</code> (<code>TRAILING(E) &gt;</code>); Rule (b) on <code>( E )</code> gives <code>( = )</code>; Rule (c) on <code>+ T</code>, <code>* F</code>, <code>( E</code> gives <code>+ &lt; {*, (, id}</code>, <code>* &lt; {(, id}</code>, <code>( &lt; {+, *, (, id}</code>; Rule (d) on <code>E +</code>, <code>T *</code>, <code>E )</code> gives <code>{+, *, ), id} &gt; +</code>, <code>{*, ), id} &gt; *</code>, <code>{+, *, ), id} &gt; )</code>.</p>

<p><strong>Step 4 — Operator-Precedence Parse Trace of <code>( id + id ) * id $</code> (Python-verified, 14 steps):</strong></p>
<div class="tablewrap"><table>
<thead><tr><th>Step</th><th>Stack</th><th>Input</th><th>Top Terminal vs Lookahead → Action</th></tr></thead>
<tbody>
<tr><td>1</td><td><code>$</code></td><td><code>( id + id ) * id $</code></td><td><code>$ &lt; (</code> → shift <code>(</code></td></tr>
<tr><td>2</td><td><code>$ (</code></td><td><code>id + id ) * id $</code></td><td><code>( &lt; id</code> → shift <code>id</code></td></tr>
<tr><td>3</td><td><code>$ ( id</code></td><td><code>+ id ) * id $</code></td><td><code>id &gt; +</code> → reduce <code>F → id</code></td></tr>
<tr><td>4</td><td><code>$ ( F</code></td><td><code>+ id ) * id $</code></td><td><code>( &lt; +</code> (look past <code>F</code>!) → shift <code>+</code></td></tr>
<tr><td>5</td><td><code>$ ( F +</code></td><td><code>id ) * id $</code></td><td><code>+ &lt; id</code> → shift <code>id</code></td></tr>
<tr><td>6</td><td><code>$ ( F + id</code></td><td><code>) * id $</code></td><td><code>id &gt; )</code> → reduce <code>F → id</code></td></tr>
<tr><td>7</td><td><code>$ ( F + F</code></td><td><code>) * id $</code></td><td><code>+ &gt; )</code> → reduce <code>E → E + T</code> (<code>N+N</code>!)</td></tr>
<tr><td>8</td><td><code>$ ( E</code></td><td><code>) * id $</code></td><td><code>( = )</code> → shift <code>)</code></td></tr>
<tr><td>9</td><td><code>$ ( E )</code></td><td><code>* id $</code></td><td><code>) &gt; *</code> → reduce <code>F → ( E )</code></td></tr>
<tr><td>10</td><td><code>$ F</code></td><td><code>* id $</code></td><td><code>$ &lt; *</code> → shift <code>*</code></td></tr>
<tr><td>11</td><td><code>$ F *</code></td><td><code>id $</code></td><td><code>* &lt; id</code> → shift <code>id</code></td></tr>
<tr><td>12</td><td><code>$ F * id</code></td><td><code>$</code></td><td><code>id &gt; $</code> → reduce <code>F → id</code></td></tr>
<tr><td>13</td><td><code>$ F * F</code></td><td><code>$</code></td><td><code>* &gt; $</code> → reduce <code>T → T * F</code> (<code>N*N</code>!)</td></tr>
<tr><td>14</td><td><code>$ T</code> (≡ <code>$ E</code>)</td><td><code>$</code></td><td><code>$</code> vs <code>$</code> → <strong>ACCEPT</strong></td></tr>
</tbody></table></div>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Computing <code>FIRST</code> instead of <code>LEADING</code> (or forgetting the terminal one non-terminal deep!).</strong> In <code>E → E + T</code>, <code>FIRST(E)</code> does NOT contain <code>+</code>, but <code>LEADING(E)</code> <strong>DOES</strong> contain <code>+</code> because <code>+</code> sits immediately after a single leading non-terminal <code>E</code>! Same for <code>TRAILING(E)</code> containing <code>+</code> and <code>*</code>!</li>
  <li><strong>Missing <code>not &gt; and</code> in boolean operator precedence (LMS Test 2 Q19).</strong> In <code>A → A and N | N</code>, <code>N → not N | id</code>, <code>not</code> sits immediately before the single trailing non-terminal <code>N</code>, so <code>not ∈ TRAILING(N) ⊆ TRAILING(A)</code>, and Rule (d) on <code>A and</code> sets <code>TRAILING(A) &gt; and</code> → <code>not &gt; and</code>!</li>
  <li><strong>Comparing the top <em>non-terminal</em> instead of the top <em>terminal</em> on the stack.</strong> On <code>$ ( F</code> with <code>+</code> next, look past <code>F</code> to compare <code>(</code> against <code>+</code>!</li>
  <li><strong>Reducing <code>E + T</code> when lookahead is <code>*</code>.</strong> On <code>$ E + T</code> with <code>* id $</code> remaining, <code>+ &lt; *</code> forces a <strong>shift</strong> of <code>*</code> so multiplication binds tighter than addition.</li>
  <li><strong>Eliminating left recursion before shift-reduce or operator-precedence parsing.</strong> NEVER! Bottom-up parsers WANT left recursion (<code>E → E + T</code>); eliminating it would ruin operator grammar structure or flip associativity!</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>C7 introduces bottom-up shift-reduce parsing and solves expression grammars via operator precedence. Yet operator precedence has two glaring limitations: it rejects grammars with <code>ε</code>-productions or adjacent non-terminals (like most real statement grammars!), and it ignores non-terminal names (<code>N</code>-equivalence), so it can accept invalid reductions and breaks on unary minus. Topic <strong>C8</strong> solves every one of those limits with the <strong>LR family</strong> (<code>LR(0)</code>, <code>SLR(1)</code>, <code>CLR(1)</code>, <code>LALR(1)</code>), which uses a DFA of dotted grammar items to track the exact state of the entire stack!</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p>Both past papers feature major questions from C7: 2025/26 Exam Q2(c) (8 mks: LEADING/TRAILING, precedence table, trace <code>(id+id)*id</code>) and Q3(c) (6 mks: shift-reduce trace of <code>(ε)ε</code>); 2025 Exam Q3(a) (11 mks: operator precedence for <code>E → E A E | (E) | -E | id</code>) and Q4(c) (7.5 mks: shift-reduce trace of <code>id - id x id</code>). Always verify: (1) operator-grammar qualification; (2) every element of LEADING/TRAILING (don't miss the terminal one NT deep!); (3) Rule (b) for brackets <code>( = )</code>; and (4) check every shift-reduce trace by reading reductions upwards as a rightmost derivation.</p>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'Why does left recursion crash a top-down recursive-descent parser yet cost a bottom-up shift-reduce parser nothing?',
      a: `<p>A top-down parser predicts rules before reading input: on <code>L → L , n | n</code>, function <code>L()</code> immediately calls <code>L()</code> again without consuming a single token, looping forever until the stack overflows. A bottom-up shift-reduce parser never predicts <code>L</code>: it shifts <code>n</code>, reduces <code>n</code> to <code>L</code>, shifts <code>,</code> and <code>n</code>, and only reduces by <code>L → L , n</code> <em>after</em> the entire sequence <code>L , n</code> is already sitting on the stack (Lesson 08 Slide 30). Thus left recursion actually keeps the bottom-up stack tiny and preserves left-associativity automatically.</p>`
    },
    {
      kind: 'Understanding',
      q: 'What does Lesson 08 mean by saying "Operator precedence sees N, not E, T, or F", and why can plain operator precedence not handle unary minus?',
      a: `<p>Because an operator-precedence table records relations solely between <strong>terminals</strong>, the parser ignores the distinct names of non-terminals on the stack and treats every non-terminal as one generic placeholder <code>N</code>. When reducing <code>$ F + F * F</code> on lookahead <code>$</code>, it matches the skeleton <code>N * N</code> to <code>T → T * F</code> without checking that the left child was <code>T</code> rather than <code>F</code>. Plain operator precedence breaks on unary minus because the single terminal <code>-</code> acts as both a prefix operator (no left operand) and an infix binary operator (two operands): looking only at adjacent terminal pairs cannot tell which role <code>-</code> is playing.</p>`
    },
    {
      kind: 'Application',
      q: 'For the boolean operator grammar A → A and N | N, N → not N | id: compute LEADING and TRAILING for A and N, and determine the exact table cell for (not, and) and (not, not).',
      a: `<p>Work bottom-up:<br>
• <strong><code>N</code>:</strong> <code>LEADING(N) = {not, id}</code>; <code>TRAILING(N) = {not, id}</code> (<code>not</code> is immediately before single trailing non-terminal <code>N</code> in <code>N → not N</code>!).<br>
• <strong><code>A</code>:</strong> <code>LEADING(A) = {and} ∪ LEADING(N) = {and, not, id}</code>; <code>TRAILING(A) = {and} ∪ TRAILING(N) = {and, not, id}</code>.<br>
Now apply the rules:<br>
• <strong><code>(not, and)</code>:</strong> Rule (d) on <code>A and</code> sets <code>TRAILING(A) &gt; and</code>. Since <code>not ∈ TRAILING(A)</code>, we get <strong><code>not &gt; and</code></strong> (reduce <code>not</code> before shifting <code>and</code>, so <code>not</code> binds tighter than <code>and</code>!).<br>
• <strong><code>(not, not)</code>:</strong> Rule (c) on <code>not N</code> sets <code>not &lt; LEADING(N)</code>. Since <code>not ∈ LEADING(N)</code>, we get <strong><code>not &lt; not</code></strong> (shift the second <code>not</code> so <code>not not id</code> groups right-associatively as <code>not (not id)</code>!).</p>`
    },
    {
      kind: 'Application',
      q: 'Consider the grammar S → a A b e, A → A b c | b, B → d (adapted from LMS Test 2 Q17). While parsing a b b c d e, the stack holds $ a A b c and remaining input is d e $. What are the candidate RHS suffixes, and which one is the handle?',
      a: `<p>Looking at the top of stack <code>$ a A b c</code>, the suffix <code>A b c</code> matches the RHS of <code>A → A b c</code> (and no shorter suffix like <code>c</code> or <code>b c</code> is a production RHS). Reducing <code>A b c</code> → <code>A</code> leaves <code>$ a A</code>, after which shifting <code>b</code>/<code>e</code> (or continuing the derivation) proceeds cleanly toward <code>S</code>. Thus the handle is <strong><code>A b c</code></strong>. (Always check that the reduction actually reverses a step of a valid rightmost derivation of the whole string!)</p>`
    },
    {
      kind: 'Exam style',
      marks: 6,
      q: 'Using S → ( L ) | a, L → L , S | S: (i) identify the two RHSs ending the stack $ ( L , S when lookahead is ); (ii) explain which is the handle and what goes wrong if the wrong one is reduced; (iii) build LEADING(S), LEADING(L), TRAILING(S), TRAILING(L) and verify ( = ) and , > ).',
      a: `<p><strong>(i) Two candidate RHS suffixes (2 mks):</strong> <code>S</code> (matching <code>L → S</code>) and <code>L , S</code> (matching <code>L → L , S</code>).<br>
<strong>(ii) Handle &amp; failure mode (2 mks):</strong> The handle is <strong><code>L , S</code></strong>. Reducing <code>L , S</code> to <code>L</code> gives <code>$ ( L</code>, which then shifts <code>)</code> and reduces <code>( L )</code> to <code>S</code>. Reducing <code>S</code> alone by <code>L → S</code> leaves <code>$ ( L , L</code>; no production in the grammar can ever reduce <code>L , L</code>, so the parser gets permanently stuck.<br>
<strong>(iii) LEADING/TRAILING &amp; relations (2 mks):</strong> <code>LEADING(S) = {a, (}</code>, <code>TRAILING(S) = {a, )}</code>; <code>LEADING(L) = {,, a, (}</code>, <code>TRAILING(L) = {,, a, )}</code>. Rule (b) on <code>S → ( L )</code> gives <strong><code>( = )</code></strong>; Rule (d) on <code>S → ( L )</code> gives <code>TRAILING(L) &gt; )</code>, and since <code>, ∈ TRAILING(L)</code>, we get <strong><code>, &gt; )</code></strong>.</p>`
    },
    {
      kind: 'Tricky',
      q: 'Explain why a shift-reduce parser for the ambiguous grammar E → E + E | id hits a conflict on stack $ E + E with lookahead + id $, and classify the conflict.',
      a: `<p>The stack ends in <code>E + E</code>, which is a complete RHS for <code>E → E + E</code>, so the parser can legally <strong>reduce</strong> <code>E + E → E</code> (grouping left-associatively as <code>(E + E) + id</code>). Simultaneously, the next input token is <code>+</code>, which can legally be <strong>shifted</strong> onto the stack to build the right operand first (grouping right-associatively as <code>E + (E + id)</code>). Because both a shift and a reduce are valid on lookahead <code>+</code> and no associativity rule has been specified, this is a <strong>shift-reduce conflict</strong> caused by grammar ambiguity (LMS Test 2 Q26).</p>`
    }
  ]
},
{
  id: 'C8',
  title: 'Bottom-Up Parsing II: LR(0), SLR(1), CLR(1) & LALR(1) Item Sets, Tables, Conflicts & Stack Traces',
  short: 'LR / SLR / CLR / LALR',
  meta: 'Week 9 · Lesson 09 (Slides 1–55)',
  difficulty: 4,
  exam: 'Q2 / Q6 (12–15m)',
  sections: [
    {
      kind: 'idea',
      html: `All four <strong>LR parsers</strong> — <code>LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)</code> — run the <em>exact same</em> stack-of-states shift-reduce driver loop and differ in <strong>only one rule: which columns receive a reduce action</strong>! <strong>LR(0)</strong> puts reduces under every terminal; <strong>SLR(1)</strong> restricts reduces to global <code>FOLLOW(LHS)</code>; <strong>CLR(1)</strong> attaches an exact context-specific lookahead <code>FIRST(β a)</code> to every item; and <strong>LALR(1)</strong> merges CLR(1) states that share the same item core, shrinking state count back to LR(0) size at the rare risk of introducing a reduce-reduce conflict.`
    },
    {
      h: 'Why it exists',
      html: `<p>Operator precedence (C7) cannot handle <code>ε</code>-productions, adjacent non-terminals, or statement grammars, and top-down LL(1) (C6) cannot handle left recursion or shared prefixes. The <strong>LR</strong> family ("<strong>L</strong>eft-to-right scan, <strong>R</strong>ightmost derivation in reverse") overcomes ALL of those restrictions: it parses virtually every practical programming-language grammar in deterministic <strong>O(n)</strong> linear time using a finite automaton whose states summarise the <em>entire</em> valid prefix currently sitting on the parse stack.</p>
<p>Parser generators like <code>yacc</code> and <code>bison</code> construct <strong>LALR(1)</strong> tables automatically. Even when you hand-write recursive descent (like Kobo's CA2 parser), understanding LR(0), SLR(1), CLR(1), and LALR(1) lets you read generator conflict diagnostics and distinguish a genuine grammar ambiguity from a parser method that is simply too weak (like SLR failing on the unambiguous pointer-assignment grammar!).</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Imagine a smart GPS tracking every valid road you could currently be driving on. An <strong>LR(0) item</strong> like <code>S → C · C</code> is a live pin on a map saying "you have already driven past the first <code>C</code>, and you now expect another <code>C</code>." Because you might simultaneously be partway down several overlapping routes, a <strong>state (item set)</strong> is the bundle of all active pins (<code>closure</code>). Every token or reduced phrase you pass drives you along a <code>goto</code> arrow to the next bundle of pins! The four LR levels differ only in how carefully the GPS checks the road sign ahead before declaring "you have arrived" (reducing): <strong>LR(0)</strong> never looks at the sign; <strong>SLR</strong> checks a city-wide list of signs that can follow that road anywhere in the country (<code>FOLLOW</code>); <strong>CLR</strong> checks the exact sign valid at <em>this</em> intersection; <strong>LALR</strong> merges identical intersections to save map memory.</p>`
    },
    {
      kind: 'def',
      h: 'Definitions (Lesson 09 Slides 4–9, 15, 22–26, 29)',
      html: `<p><strong>Augmented Grammar (Slide 5):</strong> Adding a brand-new start production <code>(0) S' → S</code> and numbering original productions <code>(1), (2), …</code> so the parser has one unique accepting condition: reaching <code>S' → S ·</code> with <code>$</code> next. Production <code>(0)</code> is NEVER reduced.</p>
<p><strong>LR(0) Item (Slide 6):</strong> A grammar production with a dot <code>·</code> placed somewhere in its right-hand side (e.g. <code>C → c · C</code> means <code>c</code> has been seen and <code>C</code> is expected next; <code>C → c C ·</code> is a <strong>complete item</strong> ready to reduce). Note: an <code>ε</code>-production <code>A → ε</code> has only ONE item: <code>A → ·</code> (immediately complete!).</p>
<p><strong>closure(I) — LR(0) (Slide 7):</strong> Start with all items in <code>I</code>. Whenever an item has the dot immediately before a non-terminal <code>B</code> (<code>A → α · B β</code>), add <code>B → · γ</code> for every production of <code>B</code>. Repeat until nothing new appears.</p>
<p><strong>goto(I, X) (Slide 8):</strong> Take every item in <code>I</code> whose dot is immediately before symbol <code>X</code> (terminal or non-terminal), advance the dot one step past <code>X</code>, and take the <code>closure</code> of the resulting kernel items.</p>
<p><strong>Canonical Collection of LR(0) Items (Slide 9):</strong> The complete set of item sets (states <code>I₀, I₁, …</code>) generated by starting with <code>I₀ = closure({S' → · S})</code> and repeatedly applying <code>goto(I, X)</code> for every grammar symbol <code>X</code> following a dot until no new set appears. <em>Francis's strict rule (Slide 9 &amp; 35):</em> Always compare every newly computed set against <strong>EVERY</strong> state already built (including rows below and the current state itself!) to avoid duplicate states and record every source in <code>"reached from"</code>.</p>
<p><strong>LR(1) Item &amp; Closure (Slides 22–23):</strong> A pair <code>[A → α · β, a]</code> combining an LR(0) item with a single lookahead terminal (or <code>$</code>). Start with <code>[S' → · S, $]</code>. Whenever <code>[A → α · B β, a]</code> is in the set, for every production <code>B → γ</code> and every terminal <code>b ∈ FIRST(β a)</code>, add <code>[B → · γ, b]</code>. (If <code>β</code> is empty or nullable, <code>a</code> propagates into <code>b</code>!)</p>
<p><strong>LALR(1) Core Merging (Slide 26):</strong> The <strong>core</strong> of an LR(1) state is its set of LR(0) items ignoring lookaheads. LALR(1) merges all CLR(1) states that share the exact same core and takes the <strong>union</strong> of their lookaheads.</p>`
    },
    {
      h: 'How it works: Comparing all four LR methods, pointer-grammar SLR failure & the universal driver',
      html: `<h4>1. The Four LR Methods Side-by-Side (Lesson 09 Slides 11–29)</h4>
<div class="tablewrap"><table>
<thead><tr><th>Method</th><th>Item Sets Built</th><th>Where Reduce <code>A → α</code> (rule <code>n</code>) Goes</th><th>States on <code>S→CC</code></th><th>Strength &amp; Weakness</th></tr></thead>
<tbody>
<tr><td><strong>LR(0)</strong></td><td>Canonical LR(0)</td><td><strong>Every</strong> terminal column (including <code>$</code>) in the row</td><td>7</td><td>Weakest; conflicts whenever a state mixes any shift + complete item or 2 complete items.</td></tr>
<tr><td><strong>SLR(1)</strong></td><td>Same LR(0) states!</td><td>Only under terminals in global <strong><code>FOLLOW(A)</code></strong></td><td>7</td><td>Resolves simple conflicts, but <code>FOLLOW(A)</code> ignores state context → fails on pointer grammar.</td></tr>
<tr><td><strong>CLR(1)</strong></td><td>Canonical LR(1)</td><td>Only under each item's exact lookahead <code>a</code> in <code>[A → α ·, a]</code></td><td>10</td><td>Most powerful 1-token LR parser; largest state table (can blow up on real languages).</td></tr>
<tr><td><strong>LALR(1)</strong></td><td>CLR(1) merged by core</td><td>Union of merged items' lookaheads</td><td>7</td><td>Same state count as LR(0)/SLR; nearly CLR power; used by <code>yacc</code>/<code>bison</code>. Merging can <strong>never</strong> create an SR conflict, but <em>can</em> create an RR conflict!</td></tr>
</tbody></table></div>
<p><strong>Table Rules Common to ALL Four Methods (Slide 17):</strong> (1) If <code>goto(Iᵢ, a) = Iⱼ</code> for terminal <code>a</code> → <code>ACTION[i, a] = sⱼ</code> (shift to state <code>j</code>). (2) If <code>goto(Iᵢ, A) = Iⱼ</code> for non-terminal <code>A</code> → <code>GOTO[i, A] = j</code>. (3) If <code>S' → S ·</code> (or <code>[S' → S ·, $]</code>) is in <code>Iᵢ</code> → <code>ACTION[i, $] = acc</code>. (4) Reduce rule differs per table above. Any cell with ≥ 2 entries = conflict!</p>

<h4>2. The Universal LR Parsing Driver (Lesson 09 Slide 13)</h4>
<p>Every LR parser runs this exact loop on a stack holding alternating <code>state, symbol, state, …</code> (starting with <code>0</code>):</p>
<ol class="steps">
  <li>Let <code>s</code> = state on top of stack, <code>a</code> = next input token. Look up <code>ACTION[s, a]</code>:</li>
  <li><strong><code>shift j</code> (<code>sⱼ</code>):</strong> Push token <code>a</code>, then push state <code>j</code>; advance input pointer.</li>
  <li><strong><code>reduce A → β</code> (<code>rₙ</code>):</strong> Pop <code>|β|</code> symbols AND their <code>|β|</code> paired states (i.e., <code>2 × |β|</code> entries, or <code>|β|</code> states if writing a state-only stack!). Let <code>t</code> be the state <em>now</em> exposed on top. Push <code>A</code>, then push <strong><code>GOTO[t, A]</code></strong>! <em>(Input pointer does NOT move!)</em></li>
  <li><strong><code>accept</code>:</strong> Halt and accept.</li>
  <li><strong>Blank cell:</strong> Syntax error.</li>
</ol>

<h4>3. Classic Failure #1 — Unambiguous Grammar that is CLR(1)/LALR(1) but NOT SLR(1) (Lesson 09 Slides 20 &amp; 30)</h4>
<p>The famous Dragon Book <strong>pointer-assignment grammar</strong>: <code>(1) S → L = R</code>, <code>(2) S → R</code>, <code>(3) L → * R</code>, <code>(4) L → id</code>, <code>(5) R → L</code>.<br>
In LR(0) state <code>I₂ = goto(I₀, L) = { S → L · = R,  R → L · }</code>:<br>
• On terminal <code>=</code>, item <code>S → L · = R</code> demands <strong>shift <code>=</code></strong>.<br>
• Meanwhile, <code>FOLLOW(R) = {$, =}</code> (because <code>L → * R</code> puts <code>FOLLOW(L)</code> into <code>FOLLOW(R)</code>, and <code>S → L = R</code> puts <code>=</code> into <code>FOLLOW(L)</code>!).<br>
• Therefore <strong>SLR(1)</strong> blindly places <code>r5 (R → L)</code> under <code>=</code> too → <strong>Shift-Reduce Conflict in <code>ACTION[2, =]</code>!</strong><br>
• <strong>Why CLR(1) &amp; LALR(1) succeed cleanly:</strong> In LR(1), state <code>I₂</code> is <code>{ [S → L · = R, $],  [R → L ·, $] }</code>. Because this <code>R</code> came from <code>S → · R</code> (at the top level), ONLY <code>$</code>—never <code>=</code>—can follow it! Thus <code>r5</code> goes strictly under <code>$</code>, shift stays under <code>=</code>, and the conflict vanishes! (States: LR(0)=10, SLR=10 [1 conflict], CLR=14 [0], LALR=10 [0]. Exact same mechanism in LMS Test 2 Q21 with <code>:=</code> and <code>^</code>!)</p>

<h4>4. Classic Failure #2 — Grammar that is CLR(1) but NOT LALR(1) (Lesson 09 Drill 7, Slides 52–53)</h4>
<p>Grammar: <code>S → a A d | b B d | a B e | b A e</code>, <code>A → c</code>, <code>B → c</code>.<br>
• In CLR(1) (14 states): after reading <code>a c</code>, state <code>I₆ = { [A → c ·, d],  [B → c ·, e] }</code> (zero conflict: reduce <code>A</code> on <code>d</code>, <code>B</code> on <code>e</code>). After reading <code>b c</code>, state <code>I₉ = { [A → c ·, e],  [B → c ·, d] }</code> (zero conflict: swapped!).<br>
• Both states share the EXACT same LR(0) core <code>{ A → c ·,  B → c · }</code>! When <strong>LALR(1) merges <code>I₆ + I₉ → I₆₉</code></strong> (13 states), the unioned lookaheads become <code>{ [A → c ·, d/e],  [B → c ·, d/e] }</code> → <strong>Reduce-Reduce conflicts on BOTH <code>d</code> and <code>e</code>!</strong><br>
• <em>Why merging can NEVER create a Shift-Reduce conflict:</em> Shift actions depend solely on the LR(0) core (symbols right after a dot), which is identical in both merged states; if a merged state has a shift on <code>x</code> and a reduce on <code>x</code>, whichever original state contributed lookahead <code>x</code> to the reduce ALREADY had that exact same shift on <code>x</code> (so CLR(1) itself already had the SR conflict!).</p>`
    },
    {
      h: 'Worked example 1 (simple): LR(0) vs SLR(1) & stack trace on E → T + E | T, T → id (Lesson 09 Drills 1–3)',
      html: `<p>Augment &amp; number: <code>(0) E' → E</code>, <code>(1) E → T + E</code>, <code>(2) E → T</code>, <code>(3) T → id</code>. Compute <code>FOLLOW(E) = {$}</code>, <code>FOLLOW(T) = {+, $}</code>.</p>
<p><strong>Canonical LR(0) Collection (6 states):</strong></p>
<div class="tablewrap"><table>
<thead><tr><th>State</th><th>Items</th><th>Reached from</th></tr></thead>
<tbody>
<tr><td><code>I₀</code></td><td><code>E' → · E</code> · <code>E → · T + E</code> · <code>E → · T</code> · <code>T → · id</code></td><td>start</td></tr>
<tr><td><code>I₁</code></td><td><code>E' → E ·</code></td><td><code>I₀</code> on <code>E</code></td></tr>
<tr><td><code>I₂</code></td><td><code>E → T · + E</code> · <code>E → T ·</code></td><td><code>I₀, I₄</code> on <code>T</code></td></tr>
<tr><td><code>I₃</code></td><td><code>T → id ·</code></td><td><code>I₀, I₄</code> on <code>id</code></td></tr>
<tr><td><code>I₄</code></td><td><code>E → T + · E</code> · <code>E → · T + E</code> · <code>E → · T</code> · <code>T → · id</code></td><td><code>I₂</code> on <code>+</code></td></tr>
<tr><td><code>I₅</code></td><td><code>E → T + E ·</code></td><td><code>I₄</code> on <code>E</code></td></tr>
</tbody></table></div>
<p><strong>Why LR(0) fails while SLR(1) succeeds:</strong> State <code>I₂</code> mixes shift item <code>E → T · + E</code> with complete item <code>E → T ·</code>. LR(0) writes <code>r2</code> under every column, colliding with <code>s4</code> in <code>ACTION[2, +]</code> (SR conflict!). SLR(1) restricts <code>r2</code> strictly to <code>FOLLOW(E) = {$}</code>, leaving <code>ACTION[2, +] = s4</code> and <code>ACTION[2, $] = r2</code> → <strong>Zero conflicts (SLR(1))!</strong></p>

<p><strong>SLR(1) Parse Trace on <code>id + id $</code> (8 rows):</strong></p>
<div class="tablewrap"><table>
<thead><tr><th>Step</th><th>Stack</th><th>Input</th><th>Action &amp; GOTO used</th></tr></thead>
<tbody>
<tr><td>1</td><td><code>0</code></td><td><code>id + id $</code></td><td><code>s3</code> (shift <code>id</code>, push <code>3</code>)</td></tr>
<tr><td>2</td><td><code>0 id 3</code></td><td><code>+ id $</code></td><td><code>r3 (T → id)</code>; pop <code>id 3</code>, top=<code>0</code>, <code>GOTO[0,T]=2</code></td></tr>
<tr><td>3</td><td><code>0 T 2</code></td><td><code>+ id $</code></td><td><code>s4</code> (shift <code>+</code>, push <code>4</code>)</td></tr>
<tr><td>4</td><td><code>0 T 2 + 4</code></td><td><code>id $</code></td><td><code>s3</code> (shift <code>id</code>, push <code>3</code>)</td></tr>
<tr><td>5</td><td><code>0 T 2 + 4 id 3</code></td><td><code>$</code></td><td><code>r3 (T → id)</code>; pop <code>id 3</code>, top=<code>4</code>, <code>GOTO[4,T]=2</code></td></tr>
<tr><td>6</td><td><code>0 T 2 + 4 T 2</code></td><td><code>$</code></td><td><code>r2 (E → T)</code>; pop <code>T 2</code>, top=<code>4</code>, <code>GOTO[4,E]=5</code></td></tr>
<tr><td>7</td><td><code>0 T 2 + 4 E 5</code></td><td><code>$</code></td><td><code>r1 (E → T + E)</code>; pop 3 pairs, top=<code>0</code>, <code>GOTO[0,E]=1</code></td></tr>
<tr><td>8</td><td><code>0 E 1</code></td><td><code>$</code></td><td><strong>ACCEPT</strong></td></tr>
</tbody></table></div>`
    },
    {
      h: 'Worked example 2 (exam level): 2025 Exam Q2(a) & Lesson 09 Running Grammar — Full CLR(1) & LALR(1) on S → C C, C → c C | d',
      html: `<p>Augment &amp; number: <code>(0) S' → S</code>, <code>(1) S → C C</code>, <code>(2) C → c C</code>, <code>(3) C → d</code>. (Notice: <code>FIRST(C) = {c, d}</code>.)</p>
<p><strong>1. Complete Canonical LR(1) Collection (10 states <code>I₀…I₉</code> — exact Lesson 09 Slide 24):</strong></p>
<div class="tablewrap"><table>
<thead><tr><th>State</th><th>LR(1) Items <code>[item, lookahead]</code></th><th>Reached from</th></tr></thead>
<tbody>
<tr><td><code>I₀</code></td><td><code>S' → · S, $</code> · <code>S → · C C, $</code> · <code>C → · c C, c/d</code> · <code>C → · d, c/d</code></td><td>start (<code>FIRST(C$)={c,d}</code>)</td></tr>
<tr><td><code>I₁</code></td><td><code>S' → S ·, $</code></td><td><code>I₀</code> on <code>S</code></td></tr>
<tr><td><code>I₂</code></td><td><code>S → C · C, $</code> · <code>C → · c C, $</code> · <code>C → · d, $</code></td><td><code>I₀</code> on <code>C</code> (<code>FIRST($)={$}</code>)</td></tr>
<tr><td><code>I₃</code></td><td><code>C → c · C, c/d</code> · <code>C → · c C, c/d</code> · <code>C → · d, c/d</code></td><td><code>I₀, I₃</code> on <code>c</code></td></tr>
<tr><td><code>I₄</code></td><td><code>C → d ·, c/d</code></td><td><code>I₀, I₃</code> on <code>d</code></td></tr>
<tr><td><code>I₅</code></td><td><code>S → C C ·, $</code></td><td><code>I₂</code> on <code>C</code></td></tr>
<tr><td><code>I₆</code></td><td><code>C → c · C, $</code> · <code>C → · c C, $</code> · <code>C → · d, $</code></td><td><code>I₂, I₆</code> on <code>c</code></td></tr>
<tr><td><code>I₇</code></td><td><code>C → d ·, $</code></td><td><code>I₂, I₆</code> on <code>d</code></td></tr>
<tr><td><code>I₈</code></td><td><code>C → c C ·, c/d</code></td><td><code>I₃</code> on <code>C</code></td></tr>
<tr><td><code>I₉</code></td><td><code>C → c C ·, $</code></td><td><code>I₆</code> on <code>C</code></td></tr>
</tbody></table></div>

<p><strong>2. CLR(1) Parsing Table (10 rows, zero conflicts):</strong></p>
<div class="tablewrap"><table>
<thead><tr><th>State</th><th><code>c</code></th><th><code>d</code></th><th><code>$</code></th><th><code>S</code></th><th><code>C</code></th></tr></thead>
<tbody>
<tr><td>0</td><td><code>s3</code></td><td><code>s4</code></td><td></td><td><code>1</code></td><td><code>2</code></td></tr>
<tr><td>1</td><td></td><td></td><td><code>acc</code></td><td></td><td></td></tr>
<tr><td>2</td><td><code>s6</code></td><td><code>s7</code></td><td></td><td></td><td><code>5</code></td></tr>
<tr><td>3</td><td><code>s3</code></td><td><code>s4</code></td><td></td><td></td><td><code>8</code></td></tr>
<tr><td>4</td><td><code>r3</code></td><td><code>r3</code></td><td></td><td></td><td></td></tr>
<tr><td>5</td><td></td><td></td><td><code>r1</code></td><td></td><td></td></tr>
<tr><td>6</td><td><code>s6</code></td><td><code>s7</code></td><td></td><td></td><td><code>9</code></td></tr>
<tr><td>7</td><td></td><td></td><td><code>r3</code></td><td></td><td></td></tr>
<tr><td>8</td><td><code>r2</code></td><td><code>r2</code></td><td></td><td></td><td></td></tr>
<tr><td>9</td><td></td><td></td><td><code>r2</code></td><td></td><td></td></tr>
</tbody></table></div>
<p><strong>3. Merging to LALR(1) (10 → 7 states, Lesson 09 Slides 26–27):</strong> Notice three pairs share identical cores and differ ONLY in lookahead: <code>I₃ + I₆ → I₃₆</code> (lookahead <code>c/d/$</code>), <code>I₄ + I₇ → I₄₇</code> (<code>c/d/$</code>), and <code>I₈ + I₉ → I₈₉</code> (<code>c/d/$</code>). Redirecting all transitions to the merged names gives a 7-row table identical in structure to the 7-row SLR(1) table!</p>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Forgetting to take <code>closure()</code> inside <code>goto(I, X)</code> (LMS Test 2 Q15!).</strong> When advancing the dot past <code>(</code> in <code>F → · ( E )</code>, you don't stop at <code>F → ( · E )</code>! Because the dot now precedes <code>E</code>, <code>closure</code> expands <code>E</code>'s rules, which puts dots before <code>T</code>, which expands <code>T</code>'s rules, which puts dots before <code>F</code>, which expands <code>F</code>'s rules—giving <strong>7 items</strong> total, not 1 or 2!</li>
  <li><strong>Creating duplicate LR(0) states instead of checking ALL existing states (LMS Test 2 Q10!).</strong> Before numbering a newly computed <code>goto(I, X)</code>, ALWAYS compare its exact set of items against EVERY state <code>I₀…Iₖ</code> already constructed—including the current state itself (self-loops like <code>goto(I₃, c) = I₃</code>) and states created earlier by another row!</li>
  <li><strong>Forgetting to pop <code>|RHS|</code> states and push <code>GOTO[new_top, LHS]</code> on reduce (LMS Test 2 Q28!).</strong> On state stack <code>0 4 8 6 3</code> reducing by <code>T → F</code> (length 1): pop <strong>1</strong> state (<code>3</code>) leaving <code>6</code> on top, then look up <strong><code>GOTO[6, T]</code></strong> (NOT <code>GOTO[3, T]</code>!) and push that state!</li>
  <li><strong>Leaving out working in LR questions.</strong> Francis explicitly writes: <em>"A table with no working earns nothing."</em> Always write out the augmented numbered grammar, every item set with <code>"reached from"</code>, <code>FOLLOW</code> sets (for SLR), and then the table.</li>
  <li><strong>Confusing <code>FOLLOW(A)</code> with LR(1) lookahead <code>FIRST(β a)</code>.</strong> In <code>[S → · C C, $]</code>, the first <code>C</code> has <code>β = C</code> and <code>a = $</code>, so its lookahead is <code>FIRST(C $) = {c, d}</code> (NOT <code>{c, d, $}</code> because <code>C</code> is NOT nullable!).</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>C8 completes the entire Syntax Analysis block (Weeks 5–9, Lessons 05–09 + CA2). Whether a compiler builds its AST top-down via recursive descent (C6) or bottom-up via LALR(1)/CLR(1) tables (C8), the output of Phase 2 is a structurally valid syntax tree—where variable names are still bare strings and operators have not been type-checked. Topic <strong>C9</strong> enters Phase 3 (<strong>Semantic Analysis</strong>) and Execution (Kobo's CA3 <strong>Resolver &amp; Interpreter</strong>), giving every name its scope and every operation its meaning.</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p>High-value 12–15 mark questions (2025 Exam Q2(a) = 12 mks CLR(1) on <code>S→CC, C→cC|d</code>; 2025 Exam Q6(a) = 15 mks SLR(1) + trace on regex grammar; plus ~10 of 30 questions in LMS Test 2!). Always show: (1) augmented numbered grammar <code>(0) S' → S</code>; (2) full canonical collection with <code>closure</code>, <code>goto</code>, and <code>"reached from"</code> (checked against every state); (3) exact <code>FOLLOW</code> sets for SLR or <code>FIRST(βa)</code> lookaheads for CLR; (4) complete ACTION/GOTO table flagging any SR or RR conflicts; and (5) a clean stack-input-action trace verifying every <code>GOTO[new_top, LHS]</code> lookup.</p>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'What is the exact structural hierarchy among LR(0), SLR(1), LALR(1), and CLR(1), and what single rule distinguishes their parsing tables?',
      a: `<p>Every grammar in a smaller class is strictly contained in the next: <code><strong>LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)</strong></code>. All four methods use the exact same shift, GOTO, and accept rules and run the exact same parsing driver loop; they differ <strong>solely in which terminal columns receive a reduce action</strong> for a complete item <code>A → α ·</code>: LR(0) puts it under <em>every</em> terminal; SLR(1) puts it under global <code>FOLLOW(A)</code>; CLR(1) puts it only under that item's context-specific lookahead <code>a</code>; and LALR(1) merges CLR(1) states with identical cores and puts reduces under the union of their lookaheads.</p>`
    },
    {
      kind: 'Understanding',
      q: 'Why can merging CLR(1) states into LALR(1) states introduce a Reduce-Reduce conflict, yet NEVER introduce a Shift-Reduce conflict?',
      a: `<p>Suppose merging two CLR(1) states <code>I</code> and <code>J</code> (which share the exact same LR(0) core) created a Shift-Reduce conflict on terminal <code>a</code>: a shift item <code>A → α · a β</code> and a reduce item <code>[B → γ ·, a]</code>. Because <code>I</code> and <code>J</code> have the exact same core, BOTH <code>I</code> and <code>J</code> already contained the shift item <code>A → α · a β</code>! And since lookahead <code>a</code> came from the union of their lookaheads, at least one of <code>I</code> or <code>J</code> ALREADY contained <code>[B → γ ·, a]</code>—meaning CLR(1) itself already had that Shift-Reduce conflict! By contrast, a <strong>Reduce-Reduce conflict</strong> CAN be newly created if <code>I</code> had <code>[A → c ·, d], [B → c ·, e]</code> and <code>J</code> had <code>[A → c ·, e], [B → c ·, d]</code>: neither state conflicted alone, yet their union puts both reduces under both <code>d</code> and <code>e</code> (Lesson 09 Drill 7).</p>`
    },
    {
      kind: 'Application',
      q: 'In the expression grammar E\' → E, E → E + T | T, T → T * F | F, F → ( E ) | id, compute goto(I0, \'(\') in full and count its exact number of LR(0) items.',
      a: `<p>First, in <code>I₀ = closure({E' → · E})</code>, the only item with the dot before <code>(</code> is <code>F → · ( E )</code>.<br>
Move the dot past <code>(</code> to get kernel item: <code>1. F → ( · E )</code>.<br>
Now take <code>closure</code> (do NOT stop early!):<br>
• Dot before <code>E</code> adds: <code>2. E → · E + T</code>, <code>3. E → · T</code>.<br>
• Dot before <code>T</code> adds: <code>4. T → · T * F</code>, <code>5. T → · F</code>.<br>
• Dot before <code>F</code> adds: <code>6. F → · ( E )</code>, <code>7. F → · id</code>.<br>
Nothing new appears! Exact count = <strong>7 items</strong> (LMS Test 2 Q15).</p>`
    },
    {
      kind: 'Application',
      q: 'An SLR(1) parser for E → E+T | T, T → T*F | F, F → (E) | id has state stack 0 4 8 6 3 (top on the right) and lookahead \')\', where state 3 reduces by T → F (length 1) and GOTO[6, T] = 9, GOTO[3, T] = 2. What is the exact state stack after this reduce?',
      a: `<p>Production <code>T → F</code> has RHS length <code>|β| = 1</code>, so pop <strong>1</strong> state (<code>3</code>) from the top of the stack, leaving <code>0 4 8 6</code> with state <strong><code>6</code></strong> now exposed on top. Next look up <code>GOTO[new_top, LHS] = GOTO[6, T] = <strong>9</strong></code> and push <code>9</code> onto the stack. The new state stack is <code><strong>0 4 8 6 9</strong></code> (top state = <strong>9</strong>, LMS Test 2 Q28). Notice the input pointer does NOT advance on a reduce!</p>`
    },
    {
      kind: 'Exam style',
      marks: 6,
      q: 'Consider S → A a | b A c | d c | b d a, A → d (Lesson 09 Drill 6). (i) Compute FOLLOW(A); (ii) show the two LR(0) states where SLR(1) suffers shift-reduce conflicts; (iii) show the corresponding CLR(1) items proving the grammar IS LR(1).',
      a: `<p><strong>(i) FOLLOW(A) (1 mk):</strong> From <code>S → A a</code> and <code>S → b A c</code>, <code>FOLLOW(A) = {a, c}</code>.<br>
<strong>(ii) Two SLR(1) conflict states (2.5 mks):</strong><br>
• After reading <code>d</code> (<code>I₄ = goto(I₀, d)</code>): items are <code>S → d · c</code> and <code>A → d ·</code>. Since <code>c ∈ FOLLOW(A)</code>, SLR puts both shift <code>c</code> and reduce <code>A → d</code> in column <code>c</code> → <strong>SR conflict</strong>.<br>
• After reading <code>b d</code> (<code>I₇ = goto(goto(I₀, b), d)</code>): items are <code>S → b d · a</code> and <code>A → d ·</code>. Since <code>a ∈ FOLLOW(A)</code>, SLR puts both shift <code>a</code> and reduce <code>A → d</code> in column <code>a</code> → <strong>SR conflict</strong>.<br>
<strong>(iii) CLR(1) resolution (2.5 mks):</strong><br>
• In LR(1), <code>I₄ = { [S → d · c, $],  [A → d ·, a] }</code>: reduce goes ONLY under <code>a</code> while shift stays under <code>c</code> (disjoint!).<br>
• <code>I₇ = { [S → b d · a, $],  [A → d ·, c] }</code>: reduce goes ONLY under <code>c</code> while shift stays under <code>a</code> (disjoint!).<br>
Zero conflicts → NOT SLR(1), YES <strong>LR(1)</strong> (11 states in both LR(0) and LR(1)!).</p>`
    },
    {
      kind: 'Tricky',
      q: 'Compare the three grammars from Lesson 09 Drill 5: (a) S → Aa | Bb, A → x, B → x; (b) S → Aa | Ba, A → x, B → x; (c) S → iS | iSeS | a. All three fail LR(0). Which one is rescued by SLR(1), and why can NO LR parser rescue the other two?',
      a: `<p><strong>(a) Rescued by SLR(1):</strong> State <code>I₄ = {A → x ·, B → x ·}</code> has a reduce-reduce conflict in LR(0), but <code>FOLLOW(A) = {a}</code> and <code>FOLLOW(B) = {b}</code> are disjoint, so SLR(1) puts <code>A → x</code> under <code>a</code> and <code>B → x</code> under <code>b</code> — zero conflicts, unambiguous.<br>
<strong>(b) Fails ALL LR(k):</strong> Here <code>FOLLOW(A) = FOLLOW(B) = {a}</code>, and even with infinite lookahead, string <code>x a</code> has <strong>two parse trees</strong> (via <code>A</code> or via <code>B</code>) — the grammar is <em>ambiguous</em>.<br>
<strong>(c) Fails ALL LR(k):</strong> State <code>I₄ = {S → iS ·, S → iS · eS}</code> has a shift-reduce conflict on <code>e ∈ FOLLOW(S)</code> because dangling-else is <em>ambiguous</em> (<code>i i a e a</code> has two trees). No ambiguous grammar can ever be LR(k) for any <code>k</code> without either rewriting the grammar or applying an external disambiguation rule (such as preferring shift).</p>`
    }
  ]
}
]);
