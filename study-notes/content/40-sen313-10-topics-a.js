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
