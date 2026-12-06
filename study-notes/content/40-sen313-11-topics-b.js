addTopics('sen313', [
  {
    id: 'C3',
    title: 'Context-Free Grammars, Ambiguity, Recursive Descent & LL(1) Parsing',
    short: 'Top-Down & LL(1)',
    meta: 'Weeks 5–7 · Lessons 05–07 · CA2 Kobo Parser · EXAM Q4–Q6',
    difficulty: 3,
    exam: 'Very High — Q4, Q5 & Q6',
    sections: [
      {
        kind: 'idea',
        html: `A <strong>Context-Free Grammar (CFG)</strong> defines valid nested syntax (which regexes cannot handle). <strong>Top-down parsing</strong> (Recursive Descent and table-driven <strong>LL(1)</strong>) builds the parse tree from the start symbol down to the tokens — provided the grammar is <strong>unambiguous</strong>, free of <strong>left recursion</strong>, and <strong>left-factored</strong>.`
      },
      {
        h: 'Why it exists',
        html: `<p>Regular expressions cannot match arbitrarily nested parentheses <code>(((a)))</code> or nested <code>if/while</code> blocks because finite automata have no stack. CFGs add recursion, and LL(1) parsing lets the parser predict the exact production to apply by peeking at just <strong>1 lookahead token</strong>.</p>
<p><strong>Analogy:</strong> Building a house from the blueprint (start symbol <code>S</code>) downwards: before placing a wall, you peek at the next brick arriving on the conveyor belt (1 lookahead token) to know which room rule to expand.</p>`
      },
      {
        kind: 'def',
        h: 'Core definitions & grammar transformations (Lessons 05–07)',
        html: `<ul>
  <li><strong>Ambiguous Grammar:</strong> A CFG that produces <strong>two or more distinct parse trees</strong> (equivalently, ≥ 2 distinct leftmost derivations, or ≥ 2 distinct rightmost derivations) for the same input string. <em>Note:</em> Showing one leftmost and one rightmost derivation does NOT prove ambiguity!</li>
  <li><strong>Eliminating Direct Left Recursion:</strong> Replace <code>A → Aα | β</code> with <code>A → βA'</code> and <code>A' → αA' | ε</code>. (Required because top-down recursive descent loops infinitely on left recursion!)</li>
  <li><strong>Left Factoring:</strong> Replace <code>A → αβ₁ | αβ₂</code> with <code>A → αA'</code> and <code>A' → β₁ | β₂</code> so 1-token lookahead can distinguish the branches.</li>
  <li><strong>FIRST(X):</strong> The set of terminals that can begin strings derived from <code>X</code> (plus <code>ε</code> if <code>X ⇒* ε</code>).</li>
  <li><strong>FOLLOW(A):</strong> The set of terminals (and <code>$</code>) that can appear immediately to the right of non-terminal <code>A</code> in some sentential form. Always start with <code>$ ∈ FOLLOW(S)</code>.</li>
  <li><strong>LL(1) Table Rule:</strong> For each production <code>A → α</code>: add <code>A → α</code> to <code>M[A, a]</code> for every terminal <code>a ∈ FIRST(α)</code>. If <code>ε ∈ FIRST(α)</code>, also add <code>A → α</code> to <code>M[A, b]</code> for every <code>b ∈ FOLLOW(A)</code>. A grammar is LL(1) iff every table cell has <strong>at most one</strong> entry.</li>
</ul>`
      },
      {
        h: 'How Kobo Recursive Descent encodes precedence & associativity (CA2)',
        html: `<p>In Kobo's recursive-descent parser, each precedence level is its own method — <strong>lower precedence sits higher in the call chain (closer to the root), and higher precedence sits deeper (closer to the leaves)</strong>:</p>
<div class="formula">expression → assignment → equality (==, !=) → comparison (&lt;, &lt;=, &gt;, &gt;=) → term (+, -) → factor (*, /) → unary (!, -) → primary (lit, id, (expr))</div>
<p>Left-associative binary operators (<code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>) use a <code>while</code> loop (e.g. <code>while (match(PLUS, MINUS))</code>) so <code>a - b - c</code> groups as <code>(a - b) - c</code>. Right-associative operators (assignment <code>a = b = c</code> and unary <code>--x</code>) use right-recursion.</p>`
      },
      {
        h: 'Worked example — Classic Expression Grammar LL(1) (EXAM.pdf Q5)',
        html: `<div class="ex"><span class="tag x">Worked Example — E → TE', E' → +TE'|ε, T → FT', T' → *FT'|ε, F → (E)|id</span>
<p><strong>1. FIRST &amp; FOLLOW sets:</strong></p>
<div class="tablewrap"><table><thead><tr><th>Non-terminal</th><th>FIRST</th><th>FOLLOW</th></tr></thead><tbody>
  <tr><td><code>E</code></td><td><code>{ (, id }</code></td><td><code>{ ), $ }</code></td></tr>
  <tr><td><code>E'</code></td><td><code>{ +, ε }</code></td><td><code>{ ), $ }</code></td></tr>
  <tr><td><code>T</code></td><td><code>{ (, id }</code></td><td><code>{ +, ), $ }</code></td></tr>
  <tr><td><code>T'</code></td><td><code>{ *, ε }</code></td><td><code>{ +, ), $ }</code></td></tr>
  <tr><td><code>F</code></td><td><code>{ (, id }</code></td><td><code>{ *, +, ), $ }</code></td></tr>
</tbody></table></div>
<p><strong>2. LL(1) Parsing Table (no conflicts → LL(1)!):</strong></p>
<div class="tablewrap"><table><thead><tr><th>NT</th><th>id</th><th>+</th><th>*</th><th>(</th><th>)</th><th>$</th></tr></thead><tbody>
  <tr><td><code>E</code></td><td><code>E→TE'</code></td><td></td><td></td><td><code>E→TE'</code></td><td></td><td></td></tr>
  <tr><td><code>E'</code></td><td></td><td><code>E'→+TE'</code></td><td></td><td></td><td><code>E'→ε</code></td><td><code>E'→ε</code></td></tr>
  <tr><td><code>T</code></td><td><code>T→FT'</code></td><td></td><td></td><td><code>T→FT'</code></td><td></td><td></td></tr>
  <tr><td><code>T'</code></td><td></td><td><code>T'→ε</code></td><td><code>T'→*FT'</code></td><td></td><td><code>T'→ε</code></td><td><code>T'→ε</code></td></tr>
  <tr><td><code>F</code></td><td><code>F→id</code></td><td></td><td></td><td><code>F→(E)</code></td><td></td><td></td></tr>
</tbody></table></div>
<p><strong>3. Trace on <code>id + id * id$</code>:</strong> Stack starts <code>$E</code> (top on right). Expands <code>E→TE'→FT'E'→id T'E'</code>, matches <code>id</code>, pops <code>T'→ε</code> on <code>+</code>, expands <code>E'→+TE'</code>, matches <code>+</code>, expands <code>T→FT'→id T'</code>, matches <code>id</code>, sees <code>*</code> so expands <code>T'→*FT'</code>, matches <code>*</code> and <code>id</code>, pops <code>T'→ε</code> and <code>E'→ε</code> on <code>$</code> → <strong>ACCEPT</strong>.</p></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Putting <code>ε</code> in FOLLOW sets:</strong> <code>ε</code> can NEVER appear in any <code>FOLLOW(A)</code> set — only terminals and <code>$</code>!</li>
  <li><strong>Pushing RHS in the wrong order on an LL(1) stack:</strong> For <code>E → TE'</code>, push <code>E'</code> first, then <code>T</code>, so <code>T</code> is on top of the stack.</li>
  <li><strong>Confusing ambiguity proof:</strong> Always give two distinct <em>leftmost</em> derivations (or two distinct parse trees) for the same string.</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p><strong>EXAM.pdf Q4, Q5, and Q6</strong> are almost entirely LL(1) and CFGs: writing CFGs for languages, proving ambiguity (dangling-else or unary/binary minus), eliminating left recursion (<code>F → F! | G</code>), computing <code>FIRST</code>/<code>FOLLOW</code>, building the LL(1) table, and tracing an input string. Remember: <em>one conflict in the table means the grammar is NOT LL(1)</em>.</p>`
      }
    ],
    qa: [
      { kind: 'Understanding', q: 'How do you prove a context-free grammar is ambiguous?', a: '<p>Exhibit a single string in the language that has <strong>at least two distinct parse trees</strong> (or equivalently, at least two distinct leftmost derivations, or two distinct rightmost derivations). Giving one leftmost and one rightmost derivation proves nothing.</p>' },
      { kind: 'Application', q: 'Why is <code>F → F! | G</code> not LL(1), and how do you fix it?', a: '<p>It has <strong>direct left recursion</strong> (<code>F</code> starts with <code>F</code>), which causes infinite recursion in top-down parsing. Fix: <code>F → G F\'</code> and <code>F\' → ! F\' | ε</code>.</p>' },
      { kind: 'Application', q: 'Prove that <code>E → if E then E | if E then E else E | id</code> is ambiguous (EXAM Q4b).', a: '<p>The string <code>if id then if id then id else id</code> has two parse trees: (1) <code>else</code> attaches to the <em>inner</em> <code>if</code>: <code>if id then (if id then id else id)</code>; (2) <code>else</code> attaches to the <em>outer</em> <code>if</code>: <code>if id then (if id then id) else id</code>.</p>' },
      { kind: 'Definition', q: 'What are the three rules for computing FOLLOW(B)?', a: '<p>1. Put <code>$</code> in <code>FOLLOW(S)</code> for start symbol <code>S</code>. 2. For <code>A → αBβ</code>, add everything in <code>FIRST(β) − {ε}</code> to <code>FOLLOW(B)</code>. 3. For <code>A → αB</code>, or <code>A → αBβ</code> where <code>ε ∈ FIRST(β)</code>, add all of <code>FOLLOW(A)</code> to <code>FOLLOW(B)</code>.</p>' },
      { kind: 'Understanding', q: 'In Kobo\'s recursive-descent parser, why does <code>factor()</code> sit deeper in the call hierarchy than <code>term()</code>?', a: '<p>Because <code>*</code> and <code>/</code> have <em>higher precedence</em> than <code>+</code> and <code>-</code>: calling <code>factor()</code> inside <code>term()</code> puts multiplication/division nodes lower in the AST so they evaluate first.</p>' },
      { kind: 'Tricky', q: 'Can ε ever belong to FOLLOW(A)?', a: '<p><strong>Never.</strong> <code>FOLLOW(A)</code> contains only terminals and the end-of-input marker <code>$</code>. When copying from <code>FIRST(β)</code>, always exclude <code>ε</code>.</p>' }
    ]
  },
  {
    id: 'C4',
    title: 'Bottom-Up Parsing: Shift-Reduce, Operator Precedence & LR(1)/CLR(1)',
    short: 'Bottom-Up & LR',
    meta: 'Weeks 8–9 · Lessons 08–09 · EXAM Q2(c), Q3(c) · exam_2 Q2(a)',
    difficulty: 3,
    exam: 'High — Q2(c), Q3(c) & CLR(1)',
    sections: [
      {
        kind: 'idea',
        html: `<strong>Bottom-up parsers</strong> start from the input tokens and work <em>upward</em> to the start symbol <code>S</code> by repeatedly <strong>shifting</strong> tokens onto a stack and <strong>reducing</strong> handles (RHS of a production) back to their LHS — tracing a <strong>rightmost derivation in reverse</strong>. The family spans Operator Precedence, LR(0), SLR(1), LALR(1), and CLR(1).`
      },
      {
        h: 'Why it exists',
        html: `<p>Many natural programming-language grammars have left recursion or common prefixes that break LL(1). Bottom-up (LR) parsers handle left recursion effortlessly and recognize a strictly larger class of grammars than LL(1) — which is why parser generators like Yacc/Bison use LALR(1).</p>
<p><strong>Analogy:</strong> Assembling a jigsaw puzzle from the pieces on the table (tokens) into small clusters (handles), then combining clusters into the full picture (<code>S</code>), rather than starting from the box lid.</p>`
      },
      {
        kind: 'def',
        h: 'Shift-Reduce, Operator Precedence & LR Hierarchy (Lessons 08–09)',
        html: `<ul>
  <li><strong>Four Shift-Reduce Actions:</strong> <strong>Shift</strong> (push next input token onto stack), <strong>Reduce</strong> (replace handle <code>β</code> on top of stack with <code>A</code> for <code>A → β</code>), <strong>Accept</strong> (stack has <code>$S</code> and input is <code>$</code>), <strong>Error</strong>.</li>
  <li><strong>Conflicts:</strong> <strong>Shift/Reduce conflict</strong> (unsure whether to shift next token or reduce top of stack); <strong>Reduce/Reduce conflict</strong> (two different productions match the stack top).</li>
  <li><strong>Operator Grammar:</strong> A CFG with no <code>ε</code>-productions and no two adjacent non-terminals on any RHS.</li>
  <li><strong>LEADING(A):</strong> First <em>terminal</em> that can appear in any string derived from <code>A</code> (if <code>A → γaδ</code> where <code>γ</code> is empty or a single non-terminal, <code>a ∈ LEADING(A)</code>; if <code>A → B…</code>, add <code>LEADING(B)</code>).</li>
  <li><strong>TRAILING(A):</strong> Last <em>terminal</em> that can appear in any string derived from <code>A</code> (mirror rule at the right end of RHS).</li>
  <li><strong>Precedence Relations:</strong> <code>a ⋖ b</code> (shift), <code>a ≐ b</code> (same handle, shift), <code>a ⋗ b</code> (reduce handle bounded by matching <code>⋖</code>).</li>
  <li><strong>LR Power Hierarchy:</strong> <code>LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)</code>. LR(0) uses no lookahead; SLR(1) puts reductions only on <code>FOLLOW(A)</code>; CLR(1) carries exact per-item lookaheads <code>[A → α•β, a]</code>; LALR(1) merges CLR(1) states with identical LR(0) cores.</li>
</ul>`
      },
      {
        h: 'Worked example 1 — Operator Precedence Parsing (EXAM.pdf Q2c)',
        html: `<div class="ex"><span class="tag x">Worked Example — E → E+T | T, T → T*F | F, F → (E) | id</span>
<p><strong>1. LEADING &amp; TRAILING sets:</strong></p>
<ul>
  <li><code>LEADING(F) = { (, id }</code>; <code>LEADING(T) = { *, (, id }</code>; <code>LEADING(E) = { +, *, (, id }</code>.</li>
  <li><code>TRAILING(F) = { ), id }</code>; <code>TRAILING(T) = { *, ), id }</code>; <code>TRAILING(E) = { +, *, ), id }</code>.</li>
</ul>
<p><strong>2. Precedence Relation Table:</strong> Rules: for <code>…aB…</code> put <code>a ⋖ LEADING(B)</code>; for <code>…Ba…</code> put <code>TRAILING(B) ⋗ a</code>; for <code>…aBb…</code> put <code>a ≐ b</code>; plus <code>$ ⋖ LEADING(E)</code> and <code>TRAILING(E) ⋗ $</code>:</p>
<div class="tablewrap"><table><thead><tr><th></th><th>id</th><th>+</th><th>*</th><th>(</th><th>)</th><th>$</th></tr></thead><tbody>
  <tr><td><code>id</code></td><td></td><td><code>⋗</code></td><td><code>⋗</code></td><td></td><td><code>⋗</code></td><td><code>⋗</code></td></tr>
  <tr><td><code>+</code></td><td><code>⋖</code></td><td><code>⋗</code></td><td><code>⋖</code></td><td><code>⋖</code></td><td><code>⋗</code></td><td><code>⋗</code></td></tr>
  <tr><td><code>*</code></td><td><code>⋖</code></td><td><code>⋗</code></td><td><code>⋗</code></td><td><code>⋖</code></td><td><code>⋗</code></td><td><code>⋗</code></td></tr>
  <tr><td><code>(</code></td><td><code>⋖</code></td><td><code>⋖</code></td><td><code>⋖</code></td><td><code>⋖</code></td><td><code>≐</code></td><td></td></tr>
  <tr><td><code>)</code></td><td></td><td><code>⋗</code></td><td><code>⋗</code></td><td></td><td><code>⋗</code></td><td><code>⋗</code></td></tr>
  <tr><td><code>$</code></td><td><code>⋖</code></td><td><code>⋖</code></td><td><code>⋖</code></td><td><code>⋖</code></td><td></td><td>Accept</td></tr>
</tbody></table></div>
<p><strong>3. Parsing <code>(id+id)*id$</code>:</strong> Shift <code>(</code>, shift <code>id</code>, since <code>id ⋗ +</code> reduce <code>id</code>; shift <code>+</code>, shift <code>id</code>, since <code>id ⋗ )</code> reduce <code>id</code>, since <code>+ ⋗ )</code> reduce <code>E+E</code>; shift <code>)</code> (<code>( ≐ )</code>), since <code>) ⋗ *</code> reduce <code>(E)</code>; shift <code>*</code>, shift <code>id</code>, since <code>id ⋗ $</code> reduce <code>id</code>, since <code>* ⋗ $</code> reduce <code>E*E</code> → stack <code>$E</code>, input <code>$</code> → <strong>ACCEPT</strong>.</p></div>`
      },
      {
        h: 'Worked example 2 — CLR(1) Items for S → CC, C → cC | d (exam_2.pdf Q2a)',
        html: `<div class="ex"><span class="tag x">Worked Example — Augmented S' → S, S → CC, C → cC | d</span>
<ul>
  <li><code>I₀ = closure({ [S' → •S, $] })</code> = <code>[S' → •S, $]</code>, <code>[S → •CC, $]</code>, <code>[C → •cC, c/d]</code>, <code>[C → •d, c/d]</code> (since <code>FIRST(C$) = {c, d}</code>).</li>
  <li><code>I₁ = GOTO(I₀, S) = { [S' → S•, $] }</code> (Accept on <code>$</code>).</li>
  <li><code>I₂ = GOTO(I₀, C) = { [S → C•C, $], [C → •cC, $], [C → •d, $] }</code>.</li>
  <li><code>I₃ = GOTO(I₀, c) = { [C → c•C, c/d], [C → •cC, c/d], [C → •d, c/d] }</code> (loops to <code>I₃</code> on <code>c</code>, goes to <code>I₄</code> on <code>d</code>, <code>I₈</code> on <code>C</code>).</li>
  <li><code>I₄ = GOTO(I₀, d) = { [C → d•, c/d] }</code> (Reduce <code>C → d</code> only on <code>c, d</code>).</li>
  <li><code>I₅ = GOTO(I₂, C) = { [S → CC•, $] }</code>; <code>I₆ = GOTO(I₂, c)</code> (lookahead <code>$</code>); <code>I₇ = GOTO(I₂, d) = { [C → d•, $] }</code>; <code>I₈ = GOTO(I₃, C) = { [C → cC•, c/d] }</code>; <code>I₉ = GOTO(I₆, C) = { [C → cC•, $] }</code>.</li>
</ul>
<p><strong>10 CLR(1) states total</strong> (merging <code>{I₃,I₆}</code>, <code>{I₄,I₇}</code>, <code>{I₈,I₉}</code> would shrink this to 7 LALR(1) states).</p></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Mixing up <code>⋖</code> and <code>⋗</code> in Operator Precedence:</strong> Remember <code>+ ⋖ *</code> (because <code>*</code> binds tighter, so shift <code>*</code> before reducing <code>+</code>), while <code>* ⋗ +</code> (reduce <code>*</code> before shifting <code>+</code>).</li>
  <li><strong>Forgetting the augmented start production <code>S' → S</code>:</strong> Always augment the grammar first in LR(0)/SLR(1)/CLR(1) so there is a unique accept item <code>[S' → S•, $]</code>.</li>
  <li><strong>Computing CLR(1) closure lookahead wrongly:</strong> For <code>[A → α•Bβ, a]</code>, the lookahead for newly added <code>B → •γ</code> items is <code>FIRST(βa)</code> — NOT <code>FOLLOW(B)</code>!</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p>Operator Precedence (<code>LEADING</code>/<code>TRAILING</code> + table + parse trace) appeared for <strong>8–11 marks</strong> in both 2024/25 and 2025/26 exams! Shift-Reduce parsing (Q3c, 6 marks) and CLR(1) table construction (<code>exam_2</code> Q2a, 12 marks) are also major high-mark questions.</p>`
      }
    ],
    qa: [
      { kind: 'Understanding', q: 'What derivation order does a bottom-up (shift-reduce / LR) parser trace?', a: '<p>A <strong>rightmost derivation in reverse</strong> (whereas top-down LL parsers trace a leftmost derivation forward).</p>' },
      { kind: 'Definition', q: 'What is a handle in shift-reduce parsing?', a: '<p>A substring on top of the stack that matches the RHS of a production <code>A → β</code> AND whose reduction to <code>A</code> represents one step along the reverse of a valid rightmost derivation.</p>' },
      { kind: 'Application', q: 'In Operator Precedence parsing for E → E+T|T, T → T*F|F, F → (E)|id, why is <code>+ ⋖ *</code> while <code>* ⋗ +</code>?', a: '<p>Because <code>*</code> has higher precedence than <code>+</code>: when <code>+</code> is on the stack and <code>*</code> arrives, we must <strong>shift</strong> (<code>⋖</code>) so multiplication completes first; when <code>*</code> is on the stack and <code>+</code> arrives, we <strong>reduce</strong> (<code>⋗</code>) the multiplication first.</p>' },
      { kind: 'Understanding', q: 'Order LR(0), SLR(1), LALR(1), and CLR(1) from least powerful to most powerful and explain why LALR(1) is used in practice.', a: '<p><code>LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)</code>. LALR(1) merges CLR(1) states that share the same LR(0) core, giving almost the full power of CLR(1) with the tiny table size of SLR(1).</p>' },
      { kind: 'Exam style', marks: 4, q: 'What is the difference between a shift/reduce conflict and a reduce/reduce conflict?', a: '<p>A <strong>shift/reduce conflict</strong> occurs when a state cannot decide whether to shift the next input token or reduce a completed production on the stack (e.g. dangling-else). A <strong>reduce/reduce conflict</strong> occurs when two different completed productions could both be reduced on the same lookahead.</p>' },
      { kind: 'Tricky', q: 'In CLR(1) closure, if a state contains <code>[A → α•Bβ, a]</code>, what lookahead is attached to <code>B → •γ</code>?', a: '<p>Every terminal in <strong><code>FIRST(βa)</code></strong> (so if <code>β ⇒* ε</code>, the lookahead includes <code>a</code>).</p>' }
    ]
  }
]);
