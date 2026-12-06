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
