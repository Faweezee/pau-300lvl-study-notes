/* 40-sen313-10-topics-a.js */
addTopics('sen313', [
  {
    id: 'C1',
    title: 'What a compiler is, its six phases & the M+N split',
    short: 'Compiler phases',
    meta: 'Week 1 · Lesson 01 · Kobo Compiler Overview',
    difficulty: 1,
    exam: 'Core Q1 / theory foundation',
    sections: [
      {
        kind: 'idea',
        html: `A <strong>compiler</strong> is a translator that reads a program in a <em>source language</em> and produces an equivalent program in a <em>target language</em> (usually machine code or bytecode), reporting errors along the way. Splitting a compiler into a language-specific <strong>front end</strong> and a machine-specific <strong>back end</strong> around one Intermediate Representation (IR) turns an <code>M × N</code> engineering nightmare into <code>M + N</code>.`
      },
      {
        h: 'Why it exists',
        html: `<p>CPUs execute binary machine instructions, not human-readable statements like <code>var tax = base + rate * 2;</code>. A compiler bridges that gap while catching lexical, syntax, and semantic errors <em>before</em> the program ever runs.</p>
<p><strong>The M × N vs M + N argument (Lesson 01 &amp; Lesson 11):</strong> Without a shared IR, supporting <code>M</code> languages on <code>N</code> CPU architectures requires writing <code>M × N</code> monolithic compilers. With one shared IR (like LLVM IR or GCC GIMPLE), you write <code>M</code> front ends (source → IR) and <code>N</code> back ends (IR → target) = <code>M + N</code> components.</p>`
      },
      {
        h: 'An everyday analogy',
        html: `<p>A <strong>compiler</strong> is like translating an entire novel into Yoruba once — afterwards anyone can read the translated book at full speed. An <strong>interpreter</strong> is a live interpreter at a conference translating each sentence on the spot every time it is spoken (slower to run, but starts immediately with clearer line-by-line error reporting). A <strong>hybrid (bytecode + JIT)</strong> like Java/JVM translates into a compact shorthand first, then compiles the busiest ("hot") pages to native speed while running.</p>`
      },
      {
        kind: 'def',
        h: 'Core definitions & the six compiler phases (Lesson 01)',
        html: `<div class="tablewrap"><table><thead><tr><th>Phase</th><th>Part</th><th>Input → Output</th><th>Errors caught</th></tr></thead><tbody>
  <tr><td><strong>1. Lexical Analysis (Scanner)</strong></td><td>Front end</td><td>Raw characters → Token stream</td><td>Illegal characters (<code>@</code>, <code>#</code>), unterminated strings</td></tr>
  <tr><td><strong>2. Syntax Analysis (Parser)</strong></td><td>Front end</td><td>Tokens → Parse tree / AST</td><td>Missing semicolons, mismatched parens, invalid grammar</td></tr>
  <tr><td><strong>3. Semantic Analysis</strong></td><td>Front end</td><td>AST → Annotated AST + Symbol Table</td><td>Type mismatches, undeclared variables, bad arity</td></tr>
  <tr><td><strong>4. Intermediate Code Generation</strong></td><td>Middle</td><td>Annotated AST → IR (e.g. TAC / Bytecode)</td><td>— (flattens expressions &amp; control flow)</td></tr>
  <tr><td><strong>5. Code Optimization</strong></td><td>Middle</td><td>IR → Better IR (faster / smaller)</td><td>— (constant folding, dead code elimination)</td></tr>
  <tr><td><strong>6. Target Code Generation</strong></td><td>Back end</td><td>IR → Assembly / Machine code</td><td>— (instruction selection, register allocation)</td></tr>
</tbody></table></div>
<p><strong>Supporting structures shared across phases:</strong> the <strong>Symbol Table</strong> (records identifiers, types, scopes, storage) and the <strong>Error Handler</strong>.</p>`
      },
      {
        h: 'Worked example — Tracing position = initial + rate * 60 through all 6 phases',
        html: `<div class="ex"><span class="tag x">Worked Example — Classic 6-Phase Trace (Lesson 01 &amp; Lesson 11)</span>
<ol>
  <li><strong>Lexical Analysis:</strong> <code>&lt;id, 1&gt; &lt;=&gt; &lt;id, 2&gt; &lt;+&gt; &lt;id, 3&gt; &lt;*&gt; &lt;60&gt;</code> (where 1=<code>position</code>, 2=<code>initial</code>, 3=<code>rate</code>).</li>
  <li><strong>Syntax Analysis:</strong> Builds AST with <code>=</code> at root, <code>+</code> on RHS, and <code>*</code> sitting <em>lower</em> than <code>+</code> because <code>*</code> has higher precedence.</li>
  <li><strong>Semantic Analysis:</strong> Notices <code>rate</code> is float while <code>60</code> is int → inserts <code>inttofloat(60)</code> coercion node.</li>
  <li><strong>Intermediate Code (TAC):</strong> <code>t1 = inttofloat(60)</code>; <code>t2 = id3 * t1</code>; <code>t3 = id2 + t2</code>; <code>id1 = t3</code>.</li>
  <li><strong>Optimization:</strong> Folds constant <code>inttofloat(60)</code> to <code>60.0</code> and eliminates <code>t3</code>: <code>t1 = id3 * 60.0</code>; <code>id1 = id2 + t1</code>.</li>
  <li><strong>Code Generation:</strong> Emits target registers/instructions (<code>LDF R2, id3</code>; <code>MULF R2, R2, #60.0</code>; <code>LDF R1, id2</code>; <code>ADDF R1, R1, R2</code>; <code>STF id1, R1</code>).</li>
</ol></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Confusing logical errors with compiler errors:</strong> A program that computes <code>a - b</code> when you meant <code>a + b</code> is valid in every compiler phase — it is a <em>logical/runtime</em> bug, not lexical/syntax/semantic.</li>
  <li><strong>Thinking a compiler produces machine code directly from source:</strong> The full language processing chain is <code>Source → Preprocessor → Compiler → Assembler → Linker/Loader → Executable</code>.</li>
</ul>
<p><strong>Connections:</strong> Every subsequent topic zooms into one station of this pipeline: <strong>C2</strong> (Lexical), <strong>C3–C4</strong> (Syntax), <strong>C5</strong> (Semantic &amp; Kobo Resolver), and <strong>C6</strong> (IR, Optimization &amp; Bytecode VM).</p>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p>Expect questions asking you to: (1) list and trace the six phases on a short assignment statement, (2) classify errors into lexical vs syntax vs semantic vs logical, (3) explain why front-end/back-end separation gives <code>M + N</code> instead of <code>M × N</code>, and (4) compare compilers, interpreters, and JIT hybrids.</p>`
      }
    ],
    qa: [
      { kind: 'Understanding', q: 'Why does separating a compiler into front end and back end around a single IR save engineering effort?', a: '<p>Supporting <code>M</code> languages on <code>N</code> hardware targets directly requires <code>M × N</code> compilers. With one shared IR, you only build <code>M</code> front ends and <code>N</code> back ends — <code>M + N</code> components total.</p>' },
      { kind: 'Exam style', marks: 6, q: 'List the six phases of a compiler in order and state what each consumes and produces.', a: '<p>1. <strong>Lexical analysis:</strong> chars → tokens. 2. <strong>Syntax analysis:</strong> tokens → AST/parse tree. 3. <strong>Semantic analysis:</strong> AST → annotated AST. 4. <strong>Intermediate code generation:</strong> annotated AST → IR (e.g. TAC). 5. <strong>Optimization:</strong> IR → improved IR. 6. <strong>Code generation:</strong> IR → target assembly/machine code.</p>' },
      { kind: 'Application', q: 'Classify each bug: (a) <code>var x = #5;</code> (b) <code>var x = 5 + ;</code> (c) <code>var x = "hi" * 3;</code> (d) computing area as <code>l + w</code> instead of <code>l * w</code>.', a: '<p>(a) <strong>Lexical</strong> (<code>#</code> is an illegal character in Kobo). (b) <strong>Syntax</strong> (missing right operand before <code>;</code>). (c) <strong>Semantic</strong> (type mismatch: cannot multiply string by number). (d) <strong>Logical</strong> (valid code, wrong programmer formula).</p>' },
      { kind: 'Understanding', q: 'How do a compiler, an interpreter, and a hybrid (bytecode + JIT) differ?', a: '<p>A <strong>compiler</strong> translates the whole program ahead of time for fast execution. An <strong>interpreter</strong> executes source directly without emitting a target file (slower, immediate start). A <strong>hybrid</strong> (like Java/JVM) compiles to portable bytecode and uses JIT to compile hot paths to native code at runtime.</p>' },
      { kind: 'Application', q: 'Why are the Symbol Table and Error Handler drawn alongside all six phases rather than as Phase 7?', a: '<p>Because every phase reads/updates identifier metadata in the symbol table (lexer inserts names, semantic attaches types, codegen attaches offsets) and any phase may need to report errors cleanly.</p>' },
      { kind: 'Tricky', q: 'What is the role of the preprocessor, assembler, linker, and loader around a C compiler?', a: '<p><strong>Preprocessor</strong> strips comments and expands <code>#include</code>/macros; <strong>Compiler</strong> emits assembly; <strong>Assembler</strong> turns assembly into relocatable object code; <strong>Linker</strong> resolves external symbols across object files/libraries; <strong>Loader</strong> loads the executable into RAM to run.</p>' }
    ]
  },
  {
    id: 'C2',
    title: 'Lexical analysis, Regular Expressions, NFA/DFA & Kobo Scanner',
    short: 'Lexer & Automata',
    meta: 'Weeks 2–4 · Lessons 02–04 · CA1 Kobo Scanner · EXAM Q1–Q3',
    difficulty: 3,
    exam: 'Guaranteed Q1 (20 mks) + Q2/Q3',
    sections: [
      {
        kind: 'idea',
        html: `The <strong>scanner (lexer)</strong> turns raw source characters into a stream of <strong>tokens</strong> using <strong>longest-match (maximal munch)</strong> and <strong>keyword priority</strong>. Under the hood, token patterns are written as <strong>Regular Expressions</strong>, converted to an <strong>ε-NFA</strong> (Thompson's construction), determinized into a <strong>DFA</strong> (Powerset/Subset construction), and shrunk via <strong>DFA minimization</strong>.`
      },
      {
        h: 'Why it exists',
        html: `<p>Reading raw characters inside the parser would tangle whitespace skipping, comment stripping, and number/identifier matching with grammar rules. Separating the lexer keeps the parser clean, fast, and independent of character encoding.</p>
<p><strong>Analogy:</strong> Reading the sentence <code>"thecatsat"</code> by grouping letters into words (tokens) before checking English grammar. Notice that <code>"while"</code> is a single keyword token, NOT <code>"whi"</code> + <code>"le"</code>, because of maximal munch.</p>`
      },
      {
        kind: 'def',
        h: 'Core definitions (Lessons 02–04)',
        html: `<ul>
  <li><strong>Token:</strong> The category name sent to the parser (e.g. <code>IDENTIFIER</code>, <code>NUMBER</code>, <code>WHILE</code>, <code>LESS_EQUAL</code>).</li>
  <li><strong>Pattern:</strong> The rule (usually a Regular Expression) describing which strings belong to a token (e.g. <code>[a-zA-Z_][a-zA-Z0-9_]*</code>).</li>
  <li><strong>Lexeme:</strong> The actual sequence of characters in source code matched by a pattern (e.g. <code>rate</code>, <code>12.75</code>, <code>&lt;=</code>).</li>
  <li><strong>Maximal Munch (Longest Match):</strong> Always consume the longest prefix that matches a valid token (so <code>&lt;=</code> is <code>LESS_EQUAL</code>, not <code>LESS</code> + <code>EQUAL</code>; <code>while1</code> is <code>IDENTIFIER</code>, not <code>WHILE</code> + <code>NUMBER</code>).</li>
  <li><strong>NFA vs DFA:</strong> An <strong>NFA</strong> allows multiple transitions on the same symbol and ε-transitions (easy to build from a regex); a <strong>DFA</strong> has at most one transition per (state, symbol) and no ε-moves (fast <code>O(n)</code> table-driven scanning).</li>
  <li><strong>ε-closure(S):</strong> The set of all NFA states reachable from states in <code>S</code> using zero or more ε-transitions.</li>
</ul>`
      },
      {
        h: 'How the lexical pipeline & Kobo Scanner work',
        html: `<ol class="steps">
  <li><strong>Regex → ε-NFA (Thompson's construction):</strong> Build small machines for literals, concatenation, union (<code>|</code>), and Kleene star (<code>*</code>) glued with ε-edges.</li>
  <li><strong>ε-NFA → DFA (Powerset / Subset construction):</strong> Start state is <code>D₀ = ε-closure({q₀})</code>. For each unmarked DFA state <code>D</code> and input symbol <code>a</code>, compute <code>U = ε-closure(move(D, a))</code>. Any DFA state containing an NFA accepting state is accepting.</li>
  <li><strong>DFA Minimization (Partition Refinement):</strong> Split states into <code>P₀ = {Accepting, Non-accepting}</code>. Repeatedly split any group whose states transition into <em>different</em> groups on some input symbol, until no group splits further. Merge each final group into one state.</li>
  <li><strong>Kobo Scanner (CA1):</strong> Uses a hand-written character loop (<code>start</code>, <code>current</code>, <code>line</code>), skips whitespace and <code>//</code> line comments, handles two-char operators via <code>match('=')</code>, recognizes keywords via a <strong>hash-table lookup</strong> after scanning an identifier (instead of separate DFA paths per keyword), and appends <code>EOF</code> at the end.</li>
</ol>`
      },
      {
        h: 'Worked example — EXAM.pdf Q2(b) Subset Construction & Q3(a) DFA Minimization (Python-verified)',
        html: `<div class="ex"><span class="tag x">Worked Example 1 — Powerset Construction (EXAM.pdf Q2b)</span>
<p>Given ε-NFA with start <code>q₀</code>, accept <code>q₃</code>, and transitions: <code>q₀ —ε→ {q₁, q₂}</code>, <code>q₀ —1→ q₃</code>, <code>q₁ —0→ q₃</code>, <code>q₂ —0→ q₀</code>, <code>q₂ —1→ q₁</code>, <code>q₃ —1→ q₂</code>.</p>
<p>Start state: <code>ε-closure({q₀}) = {q₀, q₁, q₂}</code>. Reachable DFA states (<code>*</code> = accepting, contains <code>q₃</code>):</p>
<div class="tablewrap"><table><thead><tr><th>DFA State</th><th>On 0</th><th>On 1</th></tr></thead><tbody>
  <tr><td><code>{0,1,2}</code> (start)</td><td><code>{0,1,2,3}*</code></td><td><code>{1,3}*</code></td></tr>
  <tr><td><code>{0,1,2,3}*</code></td><td><code>{0,1,2,3}*</code></td><td><code>{1,2,3}*</code></td></tr>
  <tr><td><code>{1,3}*</code></td><td><code>{3}*</code></td><td><code>{2}</code></td></tr>
  <tr><td><code>{1,2,3}*</code></td><td><code>{0,1,2,3}*</code></td><td><code>{1,2}</code></td></tr>
  <tr><td><code>{3}*</code></td><td><code>∅</code></td><td><code>{2}</code></td></tr>
  <tr><td><code>{2}</code></td><td><code>{0,1,2}</code></td><td><code>{1}</code></td></tr>
  <tr><td><code>{1,2}</code></td><td><code>{0,1,2,3}*</code></td><td><code>{1}</code></td></tr>
  <tr><td><code>{1}</code></td><td><code>{3}*</code></td><td><code>∅</code></td></tr>
  <tr><td><code>∅</code> (dead)</td><td><code>∅</code></td><td><code>∅</code></td></tr>
</tbody></table></div></div>
<div class="ex"><span class="tag x">Worked Example 2 — DFA Minimization (EXAM.pdf Q3a)</span>
<p>5-state DFA (accept <code>{q₄}</code>): <code>q₀:(a→q₁,b→q₂)</code>, <code>q₁:(a→q₁,b→q₃)</code>, <code>q₂:(a→q₁,b→q₂)</code>, <code>q₃:(a→q₁,b→q₄)</code>, <code>q₄:(a→q₁,b→q₂)</code>.</p>
<ul>
  <li><code>P₀ = { {q₀, q₁, q₂, q₃}, {q₄} }</code>.</li>
  <li>On <code>b</code>: <code>q₃ → q₄</code> (accepting), while <code>q₀, q₁, q₂</code> stay in non-accepting → <code>P₁ = { {q₀, q₁, q₂}, {q₃}, {q₄} }</code>.</li>
  <li>On <code>b</code>: <code>q₁ → q₃</code>, while <code>q₀, q₂ → q₂</code> → <code>P₂ = { {q₀, q₂}, {q₁}, {q₃}, {q₄} }</code>.</li>
  <li>Check <code>{q₀, q₂}</code>: both go to <code>q₁</code> on <code>a</code> and to <code>{q₀, q₂}</code> on <code>b</code> → indistinguishable!</li>
  <li><strong>Minimized DFA has 4 states:</strong> <code>{q₀, q₂}</code> (start), <code>{q₁}</code>, <code>{q₃}</code>, <code>{q₄}</code> (accept).</li>
</ul></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Forgetting ε-closure after <code>move(D, a)</code>:</strong> Every subset-construction transition is <code>ε-closure(move(D, a))</code>, not just <code>move(D, a)</code>!</li>
  <li><strong>Missing the dead state <code>∅</code>:</strong> In a complete DFA, if no NFA state has a transition on symbol <code>a</code>, route it to the dead state <code>∅</code> (which self-loops on all symbols).</li>
  <li><strong>Forgetting to strip comments/preprocessor lines in Q1:</strong> In C, <code>//...</code> comments and <code>#include &lt;...&gt;</code> directives are stripped before/during scanning and produce no tokens for the parser.</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p><strong>Compulsory Q1 (20 marks)</strong> in both 2024/25 and 2025/26 exams gave a short C or Java program and asked you to: (1) design the DFA state transition diagram recognizing every token while stripping comments/headers, (2) list accepting states and token types, and (3) itemize all tokens. <strong>Q2/Q3</strong> also test regex → NFA, powerset construction, and DFA minimization.</p>`
      }
    ],
    qa: [
      { kind: 'Definition', q: 'Distinguish between a token, a pattern, and a lexeme using one concrete example.', a: '<p><strong>Token:</strong> <code>NUMBER</code> (category seen by the parser). <strong>Pattern:</strong> <code>[0-9]+(\\.[0-9]+)?</code> (regex rule). <strong>Lexeme:</strong> <code>12.75</code> (exact characters in the source file).</p>' },
      { kind: 'Understanding', q: 'Why does the Kobo scanner identify keywords via a hash-table lookup after scanning an identifier instead of building a separate DFA branch per keyword?', a: '<p>It keeps the scanner small and clean, automatically enforces <strong>maximal munch</strong> (so <code>while1</code> is scanned as one <code>IDENTIFIER</code> rather than <code>WHILE</code> + <code>1</code>), and lets you add new keywords in one line without changing the state machine.</p>' },
      { kind: 'Application', q: 'Tokenize the Kobo line <code>while(x>=10)print x;</code> (including EOF).', a: '<p><code>WHILE</code>, <code>LEFT_PAREN</code>, <code>IDENTIFIER("x")</code>, <code>GREATER_EQUAL</code>, <code>NUMBER(10)</code>, <code>RIGHT_PAREN</code>, <code>PRINT</code>, <code>IDENTIFIER("x")</code>, <code>SEMICOLON</code>, <code>EOF</code> — <strong>10 tokens</strong>.</p>' },
      { kind: 'Application', q: 'In Kobo, does <code>print 5.;</code> fail in the scanner or the parser? Why?', a: '<p>It fails in the <strong>scanner</strong>: Kobo numbers only consume a <code>.</code> if it is followed by a digit (<code>peekNext()</code>). So <code>5</code> is scanned as <code>NUMBER</code>, leaving a bare <code>.</code>, which is not the start of any valid Kobo token (lexical error).</p>' },
      { kind: 'Exam style', marks: 4, q: 'Explain the three steps of DFA minimization by partition refinement.', a: '<p>1. Remove any unreachable states. 2. Split remaining states into <code>P₀ = {Accepting, Non-accepting}</code>. 3. Repeatedly partition any group containing two states whose transitions on some input symbol land in different groups of the current partition, until stable. Merge each equivalence class into one state.</p>' },
      { kind: 'Tricky', q: 'When converting an ε-NFA to a DFA via powerset construction, which DFA states are marked as accepting?', a: '<p>Every reachable DFA state (subset of NFA states) that contains <strong>at least one</strong> accepting state of the original NFA.</p>' }
    ]
  }
]);

/* 40-sen313-11-topics-b.js */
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

/* 40-sen313-12-topics-c.js */
addTopics('sen313', [
  {
    id: 'C5',
    title: 'Semantic Analysis, Scoping, Symbol Tables & Kobo Resolver',
    short: 'Semantics & Scope',
    meta: 'Week 10 · Lesson 10 · CA3 Kobo Resolver & Interpreter',
    difficulty: 3,
    exam: 'High — Kobo code & scope trace',
    sections: [
      {
        kind: 'idea',
        html: `A syntactically valid program can still be meaningless (adding a string to a number, calling a variable that was never declared, or returning outside a function). <strong>Semantic analysis</strong> walks the AST bottom-up to resolve names using a <strong>scoped symbol table</strong> and enforce <strong>type rules</strong>.`
      },
      {
        h: 'Why it exists',
        html: `<p>CFGs cannot express context-sensitive rules like "every variable must be declared before use" or "both operands of <code>*</code> must be numbers". Semantic analysis enforces these rules once on the AST before code generation or execution.</p>
<p><strong>Analogy:</strong> A sentence like <em>"The colourless green ideas sleep furiously"</em> passes English grammar (syntax) but fails meaning (semantics). Semantic analysis is the editor who checks that every pronoun refers to a real character and every verb makes sense with its nouns.</p>`
      },
      {
        kind: 'def',
        h: 'Core definitions (Lesson 10 & CA3)',
        html: `<ul>
  <li><strong>Lexical (Static) Scoping:</strong> A variable reference resolves to the nearest enclosing declaration in the <em>source text</em> (compile-time structure), regardless of who called the function. Kobo uses lexical scoping!</li>
  <li><strong>Dynamic Scoping:</strong> A variable reference resolves by walking up the <em>runtime call stack</em> (most recent active caller).</li>
  <li><strong>Scope Stack (Symbol Table):</strong> A stack of maps (one per block/function). Lookup searches innermost-first and stops at the first match; a function call places a floor so a function body cannot see the caller's locals.</li>
  <li><strong>Type Rule (Inference Rule):</strong> Written with premises above a horizontal bar and conclusion below: e.g. <code>E₁ : num, E₂ : num ⊢ E₁ + E₂ : num</code> and <code>E₁ : str, E₂ : str ⊢ E₁ + E₂ : str</code>. The absence of a mixed <code>num + str</code> rule is what causes a type error.</li>
  <li><strong>Static vs Dynamic Typing:</strong> Static typing checks types at compile time (Rust, C, Java); dynamic typing checks values at runtime (Kobo's tree-walk interpreter checks operand types when evaluating <code>+</code> or <code>*</code>).</li>
</ul>`
      },
      {
        h: 'Worked example — Lexical vs Dynamic Scoping Trace (Lesson 10 / Lesson 11 Slide 3)',
        html: `<div class="ex"><span class="tag x">Worked Example — Kobo Scope Trace (Lesson 11 Slide 3)</span>
<pre><code>var n = 1;
fun report() { print n; }
fun run(n) {
  {
    var n = 3;
    report();
    print n;
  }
  print n;
}
run(2);
print n;</code></pre>
<p><strong>Output under Lexical Scoping (Kobo): <code>1, 3, 2, 1</code></strong></p>
<ol>
  <li><code>run(2)</code> binds parameter <code>n = 2</code>, then inner block shadows it with <code>var n = 3</code>.</li>
  <li><code>report()</code> was <em>defined</em> at global top-level where <code>n = 1</code>, so it prints <strong><code>1</code></strong> (NOT <code>3</code>!).</li>
  <li>Next <code>print n</code> inside the inner block sees <strong><code>3</code></strong>.</li>
  <li>Inner block exits → <code>print n</code> inside <code>run</code> sees parameter <strong><code>2</code></strong>.</li>
  <li><code>run</code> exits → top-level <code>print n</code> sees global <strong><code>1</code></strong>.</li>
</ol>
<p><em>Compare:</em> Under <strong>dynamic scoping</strong>, <code>report()</code> would walk the call stack into the inner block and print <code>3, 3, 2, 1</code> instead!</p></div>`
      },
      {
        h: 'How Kobo\'s Resolver works (CA3)',
        html: `<p>In Kobo's tree-walk interpreter (CA3), a dedicated <strong>Resolver</strong> pass walks the AST <em>between</em> parsing and interpreting:</p>
<ul>
  <li>Maintains a stack of scopes (<code>declare(name)</code> marks as <code>false</code> = "not ready yet", <code>define(name)</code> marks as <code>true</code> = "ready") to catch self-initialising bugs like <code>var a = a;</code> inside a local block.</li>
  <li>Records the exact <strong>lexical hop distance</strong> (how many enclosing environments up) for every local variable access so closures always read the same variable even if a new variable of the same name is declared later in an outer block.</li>
  <li>Reports static semantic errors before execution: <code>return</code> outside a function, duplicate variable declaration in the same local scope, or reading a local variable inside its own initializer.</li>
</ul>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Tracing lexical scope like dynamic scope:</strong> Always look at where a function was <em>defined</em> in the source code, never where it was <em>called</em>!</li>
  <li><strong>Bottom-up type annotation:</strong> In <code>1 + 2 * 3</code>, annotate the leaves first (<code>num</code>), then <code>2 * 3 : num</code>, then the root <code>+ : num</code>.</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p>Expect a short Kobo program asking for its exact printed output under lexical vs dynamic scoping, writing formal type rules above/below the bar, or explaining what Kobo's Resolver checks (duplicate local declarations, <code>return</code> outside functions, lexical hop distance).</p>`
      }
    ],
    qa: [
      { kind: 'Understanding', q: 'Why does the Kobo program with global <code>var n = 1</code> and top-level <code>fun report() { print n; }</code> print <code>1</code> even when called inside a block where <code>var n = 3</code>?', a: '<p>Because Kobo uses <strong>lexical (static) scoping</strong>: <code>report</code> resolves <code>n</code> in the environment where <code>report</code> was <em>defined</em> (global scope), not where it was called.</p>' },
      { kind: 'Definition', q: 'What is a symbol table and how does it support nested block scopes?', a: '<p>A symbol table maps identifier names to declaration attributes (type, scope, storage/offset). Nested scopes are implemented as a <strong>stack of tables</strong>: entering a block pushes a new table, lookup searches innermost-to-outermost, and exiting pops the table.</p>' },
      { kind: 'Application', q: 'In Kobo\'s Resolver, why are local variables split into two steps: <code>declare</code> (false) and <code>define</code> (true)?', a: '<p>To catch a local variable reading itself in its own initializer (<code>var a = a;</code>). If <code>a</code> is in the current scope with value <code>false</code> when resolving the RHS, the resolver immediately reports a compile-time error.</p>' },
      { kind: 'Application', q: 'Write the two type inference rules for Kobo\'s <code>+</code> operator.', a: '<p>Rule 1: <code>(E₁ : num, E₂ : num) / (E₁ + E₂ : num)</code>. Rule 2: <code>(E₁ : str, E₂ : str) / (E₁ + E₂ : str)</code>. Any other combination has no matching rule and is rejected as a type error.</p>' },
      { kind: 'Exam style', marks: 4, q: 'List three semantic errors that a parser cannot catch but semantic analysis catches.', a: '<p>1. Using an undeclared variable. 2. Type mismatch (e.g. multiplying a string by a number). 3. Calling a function with the wrong number of arguments, or using <code>return</code> outside any function body.</p>' },
      { kind: 'Tricky', q: 'In what order does type checking annotate an expression AST like <code>1 + 2 * 3</code>?', a: '<p><strong>Bottom-up (post-order):</strong> types of leaf literals/identifiers are determined first, then inner sub-expressions (<code>2 * 3 : num</code>), and finally the root operator (<code>+ : num</code>).</p>' }
    ]
  },
  {
    id: 'C6',
    title: 'Intermediate Code (TAC, Quadruples, Triples), Optimization & Bytecode VM',
    short: 'IR, Opt & Codegen',
    meta: 'Week 11 · Lesson 11 (IR & Kobo Bytecode) · Weeks 12–13 Overview',
    difficulty: 3,
    exam: 'Medium–High — TAC / Quadruples / M+N',
    sections: [
      {
        kind: 'idea',
        html: `<strong>Intermediate Representation (IR)</strong> is the machine-independent seam between the front end and the back end. <strong>Three-Address Code (TAC)</strong> flattens expression trees into instructions with at most one operator and three addresses — stored as <strong>quadruples</strong> (easy to reorder for optimization), <strong>triples</strong>, or stack-based <strong>bytecode</strong> (as in Kobo, JVM, and CPython).`
      },
      {
        h: 'Why it exists',
        html: `<p>Expression trees have unnamed interior nodes and nested structure that are awkward for CPU instruction selection and optimization. Flattening an AST into linear IR (TAC or stack bytecode) makes control flow explicit with labels/jumps and enables target-independent optimizations.</p>
<p><strong>Three IR families (Lesson 11 Slide 5):</strong> <strong>Structural</strong> (AST, DAG — front ends/IDEs), <strong>Linear</strong> (TAC, stack bytecode, LLVM IR — optimization/codegen), and <strong>Hybrid</strong> (Control-Flow Graph of basic blocks — every modern optimizing compiler).</p>`
      },
      {
        kind: 'def',
        h: 'TAC, Quadruples, Triples & Kobo Bytecode (Lesson 11)',
        html: `<ul>
  <li><strong>Three-Address Code (TAC):</strong> Linear instructions of the form <code>x = y op z</code> (at most 1 operator and 3 addresses). An <strong>address</strong> is one of three things: a <em>source name</em>, a <em>constant</em>, or a <em>compiler-generated temporary</em> (<code>t1, t2, …</code>).</li>
  <li><strong>Quadruples <code>(op, arg1, arg2, result)</code>:</strong> Each row names its own result temporary. Moving/reordering instructions during optimization never breaks references — which is why optimizing compilers prefer quadruples!</li>
  <li><strong>Triples <code>(op, arg1, arg2)</code>:</strong> Omit the result field and reference earlier results by their <em>row index</em> (e.g. <code>(0)</code>). Saves space, but moving a row breaks every pointer to it (fixed by <em>indirect triples</em>).</li>
  <li><strong>Stack Bytecode (Kobo, JVM, CPython, WebAssembly):</strong> Operands live implicitly on an evaluation stack (<code>PUSH</code>, <code>ADD</code>, <code>MUL</code>) — no temporary names needed! In Kobo (<code>--disasm</code>), stack bytecode is <em>both</em> the IR and the target executed by the Kobo VM.</li>
</ul>`
      },
      {
        h: 'Worked example — Flattening d = (a + b) * (a - c) to TAC, Quadruples & Triples (Lesson 11)',
        html: `<div class="ex"><span class="tag x">Worked Example — d = (a + b) * (a - c) (Lesson 11 Slides 8–10)</span>
<p><strong>1. Three-Address Code (3 operators → 3 temporaries):</strong></p>
<pre><code>t1 = a + b
t2 = a - c
t3 = t1 * t2
d  = t3</code></pre>
<p><strong>2. Quadruples vs Triples:</strong></p>
<div class="tablewrap"><table><thead><tr><th>#</th><th>Quadruple (op, arg1, arg2, result)</th><th>Triple (op, arg1, arg2)</th></tr></thead><tbody>
  <tr><td>0</td><td><code>(+, a, b, t1)</code></td><td><code>(+, a, b)</code></td></tr>
  <tr><td>1</td><td><code>(-, a, c, t2)</code></td><td><code>(-, a, c)</code></td></tr>
  <tr><td>2</td><td><code>(*, t1, t2, t3)</code></td><td><code>(*, (0), (1))</code></td></tr>
  <tr><td>3</td><td><code>(=, t3, —, d)</code></td><td><code>(=, d, (2))</code></td></tr>
</tbody></table></div>
<p><strong>3. Stack Bytecode equivalent:</strong> <code>LOAD a; LOAD b; ADD; LOAD a; LOAD c; SUB; MUL; STORE d</code> (zero temporaries!).</p></div>`
      },
      {
        h: 'Code Optimization & Target Code Generation',
        html: `<div class="ext"><span class="tag">Outside slides — Weeks 12–13 standard textbook summary</span>The uploaded course folder ends at Lesson 11 (Intermediate Code); Weeks 12–13 (Optimization &amp; Target Code Generation) had no dedicated slide decks in the folder, so the core standard Dragon Book / compiler concepts below are tagged accordingly.</div>
<ul>
  <li><strong>Common Machine-Independent Optimizations:</strong> <strong>Constant folding</strong> (evaluating <code>2 * 3</code> to <code>6</code> at compile time), <strong>Constant propagation</strong>, <strong>Common Subexpression Elimination (CSE)</strong> via expression DAGs, <strong>Dead Code Elimination</strong> (removing unreachable or unused assignments), and <strong>Loop-Invariant Code Motion</strong> (hoisting calculations that don't change inside a loop outside it).</li>
  <li><strong>Basic Blocks &amp; Control-Flow Graph (CFG):</strong> A <em>basic block</em> is a maximal straight-line sequence of TAC with one entry (leader) and one exit (jump/branch). Connecting blocks by possible jumps forms the CFG.</li>
  <li><strong>Target Code Generation tasks:</strong> <strong>Instruction selection</strong> (mapping IR ops to target ISA instructions), <strong>Register allocation</strong> (mapping many temporaries to finite CPU registers via graph colouring/spilling), and <strong>Instruction scheduling</strong>.</li>
</ul>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Putting two operators in one TAC line:</strong> <code>t1 = a + b * c</code> is NOT valid TAC! Every TAC line has at most <em>one</em> operator.</li>
  <li><strong>Forgetting why quadruples beat triples for optimization:</strong> Quadruples cost one extra field (<code>result</code>) per row, but allow free instruction reordering without renumbering pointers.</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p>Be ready to: (1) flatten an expression into TAC (counting 1 temporary per interior operator), (2) write its Quadruple and Triple tables and explain why optimizing compilers prefer quadruples, (3) distinguish Structural, Linear, and Hybrid IRs, and (4) name classic optimizations (constant folding, CSE, dead code elimination).</p>`
      }
    ],
    qa: [
      { kind: 'Definition', q: 'What are the three kinds of addresses allowed in Three-Address Code (TAC)?', a: '<p>1. A <strong>source-program name</strong> (variable), 2. a <strong>constant</strong>, and 3. a <strong>compiler-generated temporary</strong> (<code>t1, t2, …</code>).</p>' },
      { kind: 'Understanding', q: 'Why do optimizing compilers prefer Quadruples over Triples?', a: '<p>In quadruples, each instruction names its own result temporary, so moving or reordering instructions does not break references. In triples, instructions reference each other by row number, so moving a row invalidates every pointer to it.</p>' },
      { kind: 'Application', q: 'Translate <code>x = a * b + a * b</code> into TAC and explain how a DAG / CSE optimizes it.', a: '<p>Raw TAC: <code>t1 = a * b; t2 = a * b; t3 = t1 + t2; x = t3</code>. With Common Subexpression Elimination (DAG), <code>a * b</code> is computed once: <code>t1 = a * b; x = t1 + t1</code>.</p>' },
      { kind: 'Understanding', q: 'Name the three families of IR and give one real-world example of each.', a: '<p><strong>Structural:</strong> AST or DAG. <strong>Linear:</strong> Three-Address Code, LLVM IR, or Kobo/JVM stack bytecode. <strong>Hybrid:</strong> Control-Flow Graph (CFG) of basic blocks.</p>' },
      { kind: 'Exam style', marks: 4, q: 'How does stack-based bytecode (like Kobo, JVM, and WebAssembly) avoid compiler-generated temporary names?', a: '<p>Instead of naming results <code>t1, t2</code>, instructions implicitly pop their operands from the top of an operand stack and push their result back onto the stack.</p>' },
      { kind: 'Application', q: 'What are the three core tasks performed by a target code generator?', a: '<p>1. <strong>Instruction selection</strong> (choosing target ISA instructions), 2. <strong>Register allocation</strong> (assigning values to finite CPU registers), and 3. <strong>Instruction scheduling</strong> (ordering instructions for pipeline efficiency).</p>' }
    ]
  }
]);

/* 40-sen313-80-defs.js */
addDefs('sen313', [
  { term: 'Compiler', def: '<p>A program that reads a program in a source language and translates it into an equivalent program in a target language (machine code or bytecode), reporting errors along the way.</p>', src: 'Lesson 01' },
  { term: 'Interpreter', def: '<p>A program that executes source code directly statement by statement without generating a standalone target executable.</p>', src: 'Lesson 01' },
  { term: 'Front End vs Back End (M+N Split)', def: '<p>The front end is source-language-specific (lex, parse, semantics → IR); the back end is target-machine-specific (IR → target code). One shared IR reduces M × N compilers to M + N components.</p>', src: 'Lesson 01 & 11' },
  { term: 'Lexical Analysis (Scanner)', def: '<p>Phase 1 of compilation: reads raw source characters, strips whitespace/comments, and emits a stream of tokens.</p>', src: 'Lesson 02' },
  { term: 'Token', def: '<p>The abstract lexical category seen by the parser (e.g., <code>IDENTIFIER</code>, <code>NUMBER</code>, <code>WHILE</code>, <code>LESS_EQUAL</code>).</p>', src: 'Lesson 02' },
  { term: 'Pattern', def: '<p>The formal rule (typically a Regular Expression) describing the set of strings that belong to a token.</p>', src: 'Lesson 02' },
  { term: 'Lexeme', def: '<p>The actual sequence of characters in the source file matched by a token pattern (e.g., <code>rate</code>, <code>12.75</code>).</p>', src: 'Lesson 02' },
  { term: 'Maximal Munch (Longest Match)', def: '<p>Scanning rule that always consumes the longest prefix matching a valid token (e.g., <code>&lt;=</code> as <code>LESS_EQUAL</code>, <code>while1</code> as <code>IDENTIFIER</code>).</p>', src: 'Lesson 02' },
  { term: 'Regular Expression (RE)', def: '<p>Algebraic notation built from characters, union (<code>|</code>), concatenation, and Kleene star (<code>*</code>) defining regular languages for tokens.</p>', src: 'Lesson 02' },
  { term: 'NFA (Nondeterministic Finite Automaton)', def: '<p>Finite state machine allowing multiple transitions on the same symbol and ε-transitions; easy to build from a regex via Thompson\'s construction.</p>', src: 'Lesson 03' },
  { term: 'DFA (Deterministic Finite Automaton)', def: '<p>Finite state machine with no ε-transitions and at most one transition per (state, symbol) pair; runs in linear O(n) time.</p>', src: 'Lesson 03' },
  { term: 'ε-closure(S)', def: '<p>The set of all NFA states reachable from states in S via zero or more ε-transitions.</p>', src: 'Lesson 04' },
  { term: 'Powerset (Subset) Construction', def: '<p>Algorithm converting an ε-NFA to an equivalent DFA where each DFA state is a subset of NFA states and transitions compute <code>ε-closure(move(D, a))</code>.</p>', src: 'Lesson 04' },
  { term: 'DFA Minimization', def: '<p>Partition refinement that merges indistinguishable DFA states (starting from {Accepting, Non-accepting}) to produce the unique smallest equivalent DFA.</p>', src: 'Lesson 04' },
  { term: 'Context-Free Grammar (CFG)', def: '<p>A 4-tuple G = (V, Σ, R, S) of non-terminals, terminals, productions A → α, and start symbol S capable of expressing nested syntax.</p>', src: 'Lesson 05' },
  { term: 'Ambiguous Grammar', def: '<p>A CFG that yields two or more distinct parse trees (or ≥ 2 distinct leftmost/rightmost derivations) for the same string.</p>', src: 'Lesson 05' },
  { term: 'Abstract Syntax Tree (AST)', def: '<p>Compact tree representation of program structure keeping operators/constructs as interior nodes and dropping redundant punctuation/chain rules.</p>', src: 'Lesson 05' },
  { term: 'Left Recursion Elimination', def: '<p>Rewriting <code>A → Aα | β</code> into <code>A → βA\'</code> and <code>A\' → αA\' | ε</code> so top-down parsers do not loop infinitely.</p>', src: 'Lesson 06' },
  { term: 'Left Factoring', def: '<p>Rewriting <code>A → αβ₁ | αβ₂</code> into <code>A → αA\'</code> and <code>A\' → β₁ | β₂</code> to defer branching until the distinguishing token arrives.</p>', src: 'Lesson 06' },
  { term: 'FIRST(X) & FOLLOW(A)', def: '<p><code>FIRST(X)</code> is the set of terminals that can start strings from X (plus ε if nullable). <code>FOLLOW(A)</code> is the set of terminals (and $, never ε) that can immediately follow A.</p>', src: 'Lesson 07' },
  { term: 'LL(1) Grammar', def: '<p>A CFG whose predictive parsing table has at most one production per (Non-terminal, Terminal) cell, parsed Left-to-right producing a Leftmost derivation with 1 lookahead token.</p>', src: 'Lesson 07' },
  { term: 'Recursive Descent Parser', def: '<p>Hand-written top-down parser with one function per grammar non-terminal; used in Kobo\'s CA2 parser with layered precedence methods.</p>', src: 'Lesson 06 · CA2' },
  { term: 'Shift-Reduce Parsing', def: '<p>Bottom-up parsing that shifts tokens onto a stack and reduces handles (RHS → LHS), tracing a rightmost derivation in reverse.</p>', src: 'Lesson 08' },
  { term: 'Handle', def: '<p>A substring on top of the parse stack matching a production RHS whose reduction reverses one step of a valid rightmost derivation.</p>', src: 'Lesson 08' },
  { term: 'LEADING(A) & TRAILING(A)', def: '<p>The first and last <em>terminals</em> that can appear in strings derived from non-terminal A; used to construct Operator Precedence tables (<code>⋖, ≐, ⋗</code>).</p>', src: 'Lesson 08' },
  { term: 'LR(0) / SLR(1) / LALR(1) / CLR(1)', def: '<p>Hierarchy of bottom-up LR parsers (<code>LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)</code>) differing in how lookaheads gate reductions.</p>', src: 'Lesson 09' },
  { term: 'Lexical (Static) vs Dynamic Scoping', def: '<p>Lexical scoping resolves variables by enclosing source blocks (used by Kobo); dynamic scoping walks the runtime call stack.</p>', src: 'Lesson 10' },
  { term: 'Symbol Table', def: '<p>Scoped data structure (stack of maps) recording identifiers and their attributes (type, scope, lexical depth, storage).</p>', src: 'Lesson 10' },
  { term: 'Three-Address Code (TAC)', def: '<p>Linear IR where each instruction has at most one operator and three addresses (source names, constants, or compiler temporaries <code>t1, t2, …</code>).</p>', src: 'Lesson 11' },
  { term: 'Quadruples vs Triples', def: '<p>Quadruples <code>(op, arg1, arg2, result)</code> name their results so instructions can be freely reordered during optimization; Triples <code>(op, arg1, arg2)</code> reference rows by index.</p>', src: 'Lesson 11' }
]);

/* 40-sen313-90-past.js */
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

/* 40-sen313-95-guide.js */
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
