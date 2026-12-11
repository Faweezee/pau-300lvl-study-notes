addTopics('sen313', [
{
  id: 'C9',
  title: 'Names, Scope, Call Frames, Semantic Analysis, Type Rules & Kobo CA3 Resolver / Interpreter',
  short: 'Scope, Types & CA3',
  meta: 'Week 10 · Lesson 10 (Slides 1–34) + CA3 Code Slides (1–59) + Spec Sec 2, 4, 5, 7',
  difficulty: 3,
  exam: 'Kobo Tracing / Scope & Types',
  sections: [
    {
      kind: 'idea',
      html: `A syntactically valid parse tree can still be meaningless (<code>print "a" + 1;</code>). <strong>Semantic analysis</strong> checks context-sensitive rules a CFG cannot express—matching every variable use to its lexically enclosing declaration via a <strong>symbol table</strong>, checking operator <strong>types</strong>, and flowing <strong>synthesised</strong> and <strong>inherited attributes</strong> across the AST. In <strong>Kobo (CA3)</strong>, the <strong>Resolver</strong> statically stamps each local with its lexical <code>(depth, slot)</code> using <code>declare → resolve initialiser → define</code> (reporting zero errors), while the <strong>Interpreter</strong> enforces dynamic strong typing, operand-returning short-circuit <code>and</code>/<code>or</code>, flat call frames (<code>MAX_FRAMES = 500</code>, no closures), and the closed Section 5.1 error catalogue.`
    },
    {
      h: 'Why it exists',
      html: `<p>Look at <code>print "a" + 1;</code> in Lesson 10 Slide 3: Kobo's scanner emits valid tokens, and <code>kobo --ast</code> prints <code>(print (+ "a" 1))</code> with <strong>exit code 0</strong>. Yet running <code>kobo</code> immediately fails with <code>[line 1] Runtime error: Operands must be two numbers or two strings.</code> (<strong>exit code 70</strong>). Why didn't the parser reject it?</p>
<p>Lesson 10 Slide 4 identifies <strong>three fundamental program rules that NO context-free grammar can enforce</strong> because all three are <em>context-sensitive</em>:</p>
<ol>
  <li><strong>Declaration before use:</strong> <code>primary → IDENTIFIER</code> accepts any name; checking that a <code>var</code> exists somewhere above requires unbounded context.</li>
  <li><strong>Function call arity:</strong> <code>arguments → expression ( "," expression )*</code> accepts any argument count; matching that count against a distant <code>fun</code> declaration requires cross-referencing.</li>
  <li><strong>Operand type compatibility:</strong> <code>"a" + 1</code> is two expressions separated by <code>+</code>; a CFG has no idea what kinds of values those expressions produce.</li>
</ol>
<p>Semantic analysis (and in dynamic languages like Kobo, the Resolver + Runtime Interpreter) bridges that gap: it annotates every name with its declaration, verifies operator rules, and prepares the tree for execution or code generation.</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Think of a building directory and ID badges inside a multi-floor office tower (lexical scopes). If someone shouts "Call Sarah!" on Floor 3, you check the Floor 3 office first (innermost scope); if there is no Sarah on Floor 3, you check Floor 2, then Floor 1, and finally the building lobby (global scope). That is <strong>lexical scoping</strong>—who "Sarah" means depends strictly on <em>which room the instruction is written on the wall of</em>, NEVER on who phoned you from another building (which would be <strong>dynamic scoping</strong>!). When a new employee named Sarah is filling out her own onboarding form (<code>var a = a + 1;</code>), she isn't listed on Floor 3's roster yet (<code>declare</code> → resolve right side → <code>define</code>), so writing "same department as Sarah" naturally refers to the existing Sarah on Floor 2!</p>`
    },
    {
      kind: 'def',
      h: 'Definitions (Lesson 10 Slides 5–21 & Spec Sec 2, 4, 5, 7)',
      html: `<p><strong>Semantic Analysis (Slide 5):</strong> Phase 3 of the front end: takes the syntax tree and produces an <strong>annotated tree</strong>—attaching each name to its declaration, each expression to its type, and each call to its target—while refusing semantically invalid programs.</p>
<p><strong>Symbol Table (Slide 6–7):</strong> The data structure recording one entry per declaration (name, kind, scope depth, frame slot, line, declared type) so every use matches its declaration. Three core operations: <code>declare</code> (add name to current region), <code>lookup</code> (resolve name innermost-first), and <code>leave / end_scope</code> (drop all names of the closing region).</p>
<p><strong>Scope &amp; Shadowing (Slide 8):</strong> The <em>scope</em> of a declaration is the region of program text where its name refers to that declaration. Entering a <code>{ ... }</code> block opens a scope; leaving it destroys its locals. An inner declaration of the same name <strong>shadows</strong> an outer declaration for the rest of the inner block.</p>
<p><strong>Lexical (Static) vs Dynamic Scope (Slide 13):</strong> Under <strong>lexical scoping</strong> (used by Kobo, C, Rust, Java, Python), the program text alone settles which declaration a name refers to (innermost enclosing lexical block → globals). Under <strong>dynamic scoping</strong>, lookup walks the <em>runtime call stack</em>, so a function sees its <em>caller's</em> local variables!</p>
<p><strong>Closure (Slide 11, Spec Sec 4.3):</strong> "A function that carries the scope it was written in out of that scope." <strong>Kobo deliberately has NO closures</strong>: a function body sees ONLY its own parameters/locals and globals—never its caller's locals and never an enclosing block's locals—which allows Kobo to store scopes in a single flat stack (<code>Vec&lt;HashMap&gt;</code>) instead of heap-allocated parent-linked environments.</p>
<p><strong>Type &amp; Type Checking (Slide 14–15):</strong> A <strong>type</strong> is a set of values together with the operations allowed on them. <strong>Static vs Dynamic</strong> asks <em>when</em> checking happens (compile time vs run time); <strong>Strong vs Weak</strong> asks <em>whether</em> invalid combinations are refused or silently coerced behind your back. <strong>Kobo is Dynamically Typed AND Strongly Typed</strong> (like Python &amp; Ruby).</p>
<p><strong>Synthesised vs Inherited Attributes (Slide 19–21):</strong> An <em>attribute</em> is a value attached to a parse-tree node (type, value, symbol-table binding). A <strong>synthesised attribute</strong> is computed from a node's <em>children</em> and flows <strong>bottom-up</strong> (e.g. expression type checking — an <strong>S-attributed</strong> definition, computable in a single bottom-up pass). An <strong>inherited attribute</strong> is computed from a node's <em>parent or siblings</em> and flows <strong>top-down or sideways</strong> (e.g. passing <code>int</code> sideways and down to <code>a, b, c</code> in C's <code>int a, b, c;</code>).</p>`
    },
    {
      h: 'How it works: Symbol tables, type systems, attributes, CA3 Resolver & CA3 Interpreter',
      html: `<h4>1. Three Symbol-Table Implementations (Lesson 10 Slide 10)</h4>
<div class="tablewrap"><table>
<thead><tr><th>Design</th><th>Structure</th><th>Lookup</th><th>Leaving a Scope</th><th>Where Used</th></tr></thead>
<tbody>
<tr><td><strong>One flat table</strong></td><td>Single hash map (or list) tagged with scope numbers</td><td>Scan for name, keep innermost</td><td>Scan/truncate every entry of closing scope</td><td><strong>Kobo's CA3 <code>Resolver</code></strong> uses a flat <code>Vec&lt;Local&gt;</code>!</td></tr>
<tr><td><strong>Stack of tables</strong></td><td>One map per open scope, pushed/popped on block entry/exit</td><td>Search top-down (depth is small)</td><td>One <code>pop()</code> removes the whole scope</td><td><strong>Kobo's CA3 <code>Environment</code></strong> (<code>Vec&lt;HashMap&gt;</code>)!</td></tr>
<tr><td><strong>Chain of tables</strong></td><td>One heap table per scope pointing outward to parent</td><td>Follow parent pointers outward</td><td>Drop reference (GC/RC keeps alive if captured!)</td><td>Languages WITH <strong>closures</strong> (e.g. Lox/JavaScript).</td></tr>
</tbody></table></div>

<h4>2. The Type-System 2×2 Grid &amp; Formal Type Rules (Lesson 10 Slides 15–18)</h4>
<div class="tablewrap"><table>
<thead><tr><th></th><th>STATIC (checked before run)</th><th>DYNAMIC (checked while running)</th></tr></thead>
<tbody>
<tr><td><strong>STRONGLY typed</strong> (no implicit conversion)</td><td>Rust, Haskell — <code>"a" + 1</code> refused by compiler</td><td><strong>Kobo</strong>, Python, Ruby — <code>"a" + 1</code> is a runtime error</td></tr>
<tr><td><strong>WEAKLY typed</strong> (converts behind your back)</td><td>C — <code>"a" + 1</code> compiles (pointer arithmetic!)</td><td>JavaScript, PHP — <code>"a" + 1</code> silently gives <code>"a1"</code></td></tr>
</tbody></table></div>
<p><strong>Formal Type Inference Rule Format (premises above bar, conclusion below — Slide 17):</strong></p>
<div class="diagram">  E1 : num     E2 : num          E1 : str     E2 : str
  ─────────────────────          ─────────────────────
      E1 * E2 : num                  E1 + E2 : str</div>
<p><strong>Kobo's Exact Operator &amp; Truthiness Semantics (Spec Sec 2.1, 2.2, 4.1; Lesson 10 Slide 18):</strong></p>
<ul>
  <li><strong>Truthiness (Sec 2.1):</strong> ONLY <code>false</code> and <code>nil</code> are falsey! <strong><code>0</code> and <code>""</code> are TRUTHY!</strong> (So <code>!0</code> is <code>false</code>, and <code>while (0)</code> loops forever!)</li>
  <li><strong><code>+</code> (overloaded, no coercion):</strong> <code>(num, num) → num</code> OR <code>(str, str) → str</code>; anything else → <code>Operands must be two numbers or two strings.</code></li>
  <li><strong><code>- * /</code> &amp; <code>&lt; &lt;= &gt; &gt;=</code>:</strong> <code>(num, num)</code> ONLY! (Even <code>"a" &lt; "b"</code> is a runtime error: <code>Operands must be numbers.</code>). Division by <code>0</code> or <code>-0</code> → <code>Division by zero.</code> (NOT <code>inf</code> or <code>NaN</code>!).</li>
  <li><strong>Unary <code>-</code>:</strong> <code>num → num</code>; otherwise <code>Operand must be a number.</code> Unary <code>!</code>: any → <code>bool</code> (never fails).</li>
  <li><strong><code>== !=</code>:</strong> any two values → <code>bool</code> (never fails! Different types are never equal: <code>1 == "1"</code> is <code>false</code>; <code>nil == nil</code> is <code>true</code>; <code>-0 == 0</code> is <code>true</code> even though <code>-0</code> prints as <code>-0</code>!).</li>
  <li><strong><code>and</code> / <code>or</code> (short-circuit &amp; return an OPERAND, NOT a bool!):</strong> Left operand evaluated first. <code>or</code> returns <code>left</code> if truthy, else evaluates &amp; returns <code>right</code> (<code>nil or "fallback"</code> → <code>"fallback"</code>). <code>and</code> returns <code>left</code> if falsey, else evaluates &amp; returns <code>right</code> (<code>0 and 1</code> → <code>1</code>; <code>false and 1 / 0</code> → <code>false</code> without dividing!).</li>
</ul>

<h4>3. Kobo CA3 Resolver Code Deep Dive (CA3 Slides 2–12, 35–43; Spec Sec 7)</h4>
<p>The Resolver (<code>src/resolver.rs</code>) runs statically once between Parser and Interpreter, reports <strong>ZERO errors</strong>, and must NEVER change any program output or exit code:</p>
<pre><code>struct Local    { name: String, scope: usize, initialised: bool }
struct Resolver { locals: Vec&lt;Local&gt;, depth: usize }</code></pre>
<ul>
  <li><strong>Why <code>Vec&lt;Local&gt;</code> (flat list) instead of a map per scope (CA3 Slide 5 &amp; Spec 4.2):</strong> Because Kobo permits redeclaring a local variable in the <em>same</em> scope (<code>{ var a = 1; var a = a + 1; }</code>) and duplicate parameter names (<code>fun f(a, a)</code> — last one wins!). While evaluating the second <code>var a = a + 1;</code>, TWO live bindings named <code>a</code> exist in the same scope simultaneously (the old initialised <code>a</code> and the new uninitialised <code>a</code>)!</li>
  <li><strong><code>resolve(program)</code> starts each function at <code>depth: 1</code>, then script at <code>depth: 0</code> (CA3 Slides 8–10):</strong> Each function body gets a <em>fresh</em> <code>Resolver { depth: 1, .. }</code> so it can see ONLY its own parameters/locals and globals (enforcing no closures!). Parameters are declared and defined immediately (no initialiser). Finally the top-level script runs with <code>depth: 0</code> where every <code>var</code> is a global (<code>declare</code> returns immediately, <code>define</code> returns <code>None</code>).</li>
  <li><strong>Why <code>declare → resolve initialiser → define</code> order is critical (CA3 Slides 35–38):</strong>
    <ol>
      <li><code>declare(name)</code> pushes <code>Local { name, scope: self.depth, initialised: false }</code> (unless <code>depth == 0</code>).</li>
      <li><code>self.expression(e)</code> resolves the initialiser: <code>lookup(name)</code> scans <code>self.locals.iter().enumerate().rev()</code> and requires <code><strong>local.name == name &amp;&amp; local.initialised</strong></code>! Thus the new uninitialised binding is skipped, so <code>var a = a + 1;</code> binds the RHS <code>a</code> to the <em>previous</em> outer/earlier <code>a</code> (recording <code>depth = self.depth - local.scope</code>, or <code>Resolved::Global</code> if none matches!).</li>
      <li><code>define(name)</code> finds the newest uninitialised entry with <code>rposition</code>, sets <code>initialised = true</code>, and returns <code>Some(slot)</code>.</li>
    </ol>
  </li>
  <li><strong>Why globals stay <code>Resolved::Global</code> (CA3 Slide 4, Spec Sec 7):</strong> A global may legally be referenced before its declaration executes—that is what allows <strong>recursion</strong> (<code>fib</code> calling <code>fib</code>) and <strong>mutual recursion</strong> (<code>even</code> calling <code>odd</code> before <code>odd</code> is declared!).</li>
  <li><strong><code>end_scope()</code> (CA3 Slides 40–41):</strong> Decrements <code>self.depth -= 1</code>, finds the first entry with <code>l.scope &gt; self.depth</code> via <code>position(...)</code>, truncates <code>self.locals.truncate(keep)</code>, and returns the count of dropped locals to store in <code>Stmt::Block.locals</code>.</li>
</ul>

<h4>4. Kobo CA3 Interpreter &amp; Call Frame Mechanics (CA3 Slides 13–34, 44–55)</h4>
<ul>
  <li><strong><code>Environment</code> (CA3 Slides 13, 44–45):</strong> Holds <code>scopes: Vec&lt;HashMap&lt;String, Value&gt;&gt;</code> and <code>frames: Vec&lt;usize&gt;</code>. <code>push_frame()</code> pushes <code>self.scopes.len()</code> onto <code>frames</code> (recording the floor!) and pushes a fresh scope map for the function's parameters. <code>pop_frame()</code> pops <code>base</code> from <code>frames</code> and calls <code>self.scopes.truncate(base)</code>—cleaning up the parameter scope plus every nested block scope in one shot!</li>
  <li><strong><code>Exec&lt;T&gt; = Result&lt;T, Flow&gt;</code> unwinding (CA3 Slides 14, 30, 33, 52):</strong> Both runtime errors (<code>Flow::Error</code>) and <code>return</code> statements (<code>Flow::Return(Value)</code>) travel upward as <code>Err(Flow)</code> through Rust's <code>?</code> operator! That lets a <code>return</code> buried inside <code>if → block → while → function</code> unwind all four layers at once without manual flags.</li>
  <li><strong>CRITICAL <code>Stmt::Block</code> cleanup order (CA3 Slide 30):</strong>
  <pre><code>env.push_scope();
let result = body.iter().try_for_each(|s| execute(s, env, program));
env.pop_scope();   // MUST come BEFORE result? !!
result?;</code></pre>
  Putting <code>env.pop_scope()</code> BEFORE <code>result?</code> guarantees that even when a <code>return</code> or runtime error exits the block early, the block's scope is NEVER leaked on the stack!</li>
  <li><strong>CRITICAL <code>call()</code> execution order (CA3 Slides 46–51):</strong>
    <ol>
      <li><strong>Arity check FIRST:</strong> <code>if args.len() != f.params.len()</code> → <code>Expected M arguments but got N.</code> (nothing pushed yet!).</li>
      <li><strong>Depth guard SECOND:</strong> <code>if env.frame_depth() &gt;= MAX_FRAMES</code> (<code>MAX_FRAMES = 500</code>) → <code>Stack overflow.</code> (prevents host Rust stack crash exit 134, returning clean exit 70!).</li>
      <li><strong>Frame setup:</strong> <code>env.push_frame()</code>, then bind <code>for (param, value) in f.params.iter().zip(args) { env.declare(param, value); }</code> (later duplicate param overwrites earlier!).</li>
      <li><strong>Body loop:</strong> Start with <code>let mut result = Ok(Value::Nil);</code> (falling off the end returns <code>nil</code>!). Catch <code>Err(Flow::Return(v)) =&gt; { result = Ok(v); break; }</code> and <code>Err(other) =&gt; { result = Err(other); break; }</code>.</li>
      <li><strong>Single <code>env.pop_frame()</code> OUTSIDE the loop</strong>, then return <code>result</code> — all 3 exits (normal end, <code>return</code>, runtime error) share the exact same frame cleanup!</li>
    </ol>
  </li>
</ul>`
    },
    {
      h: 'Worked example 1 (simple): tracing Lexical vs Dynamic Scope & Kobo Resolver (depth, slot) table',
      html: `<h4>Part A — Lexical vs Dynamic Scope (Lesson 10 Slide 13 &amp; CA3 Slide 44)</h4>
<pre><code>var x = "global";
fun show() { print x; }
fun test() {
    var x = "local";
    show();
}
test();</code></pre>
<ul>
  <li>Under <strong>Lexical Scoping (Kobo)</strong>: <code>show</code> was written at top level, so <code>Resolver</code> marks <code>x</code> inside <code>show</code> as <code>Resolved::Global</code>. Even though <code>test</code>'s local <code>x</code> is still sitting on the scope stack when <code>show()</code> runs, <code>show()</code> reads globals directly → prints <strong><code>global</code></strong>!</li>
  <li>Under <strong>Dynamic Scoping</strong>: <code>show()</code> searches the runtime call stack, finds caller <code>test()</code>'s local <code>x</code> first → prints <strong><code>local</code></strong>.</li>
</ul>

<h4>Part B — Hand-Tracing Kobo's Resolver on <code>f(p)</code> (CA3 Slides 3 &amp; 7)</h4>
<pre><code>1  var g = 1;
2  fun f(p) {
3    var a = p + g;
4    {
5      var b = a;
6      print b + g;
7    }
8    print a;
9  }
10 f(2);</code></pre>
<div class="tablewrap"><table>
<thead><tr><th>Line</th><th>Name Used</th><th>Resolver <code>depth</code></th><th>Binding's <code>local.scope</code></th><th>Recorded <code>depth = cur − scope</code></th><th><code>slot</code></th><th><code>locals</code> after line</th></tr></thead>
<tbody>
<tr><td>2</td><td>param <code>p</code> declared/defined</td><td>1</td><td>1</td><td>—</td><td>0</td><td><code>[p@1]</code></td></tr>
<tr><td>3</td><td><code>p</code> in <code>p + g</code></td><td>1</td><td>1</td><td><code>Local { depth: 0, slot: 0 }</code></td><td>0</td><td><code>[p@1, a@1]</code></td></tr>
<tr><td>3</td><td><code>g</code> in <code>p + g</code></td><td>1</td><td>—</td><td><code>Global</code></td><td>—</td><td><code>[p@1, a@1]</code></td></tr>
<tr><td>5</td><td><code>a</code> in <code>var b = a;</code></td><td>2</td><td>1</td><td><code>Local { depth: 1, slot: 1 }</code></td><td>1</td><td><code>[p@1, a@1, b@2]</code></td></tr>
<tr><td>6</td><td><code>b</code> in <code>print b + g;</code></td><td>2</td><td>2</td><td><code>Local { depth: 0, slot: 2 }</code></td><td>2</td><td><code>[p@1, a@1, b@2]</code></td></tr>
<tr><td>6</td><td><code>g</code> in <code>print b + g;</code></td><td>2</td><td>—</td><td><code>Global</code></td><td>—</td><td><code>[p@1, a@1, b@2]</code></td></tr>
<tr><td>7</td><td><code>}</code> calls <code>end_scope()</code></td><td>2 → 1</td><td>—</td><td>drops <code>b</code> (returns <code>locals = 1</code>)</td><td>—</td><td><code>[p@1, a@1]</code></td></tr>
<tr><td>8</td><td><code>a</code> in <code>print a;</code></td><td>1</td><td>1</td><td><code>Local { depth: 0, slot: 1 }</code></td><td>1</td><td><code>[p@1, a@1]</code></td></tr>
<tr><td>10</td><td><code>f</code> in <code>f(2);</code></td><td>0</td><td>—</td><td><code>Global</code></td><td>—</td><td><code>[]</code></td></tr>
</tbody></table></div>`
    },
    {
      h: 'Worked example 2 (exam level): Synthesised vs Inherited Attributes + Closed Error Catalogue & Phase Drills',
      html: `<h4>Part A — Synthesised vs Inherited Attribute Evaluation (Lesson 10 Slides 20–21)</h4>
<ul>
  <li><strong>Synthesised (bottom-up) on <code>1 + 2 * 3</code>:</strong> Leaves <code>1, 2, 3</code> get type <code>num</code> → <code>2 * 3</code> checks children <code>(num, num)</code> and synthesises <code>num</code> → <code>1 + (2*3)</code> checks children <code>(num, num)</code> and synthesises <code>num</code>. Changing <code>1</code> to <code>"a"</code> leaves the top <code>+</code> node with children <code>(str, num)</code>, matching no rule → type error reported at <code>+</code>'s line.</li>
  <li><strong>Inherited (sideways + top-down) on C declaration <code>int a, b, c;</code>:</strong>
  <div class="tablewrap"><table>
  <thead><tr><th>Production</th><th>Semantic Equation</th><th>Flow Direction</th></tr></thead>
  <tbody>
  <tr><td><code>T → int</code></td><td><code>T.type = int</code></td><td>Synthesised (from leaf token)</td></tr>
  <tr><td><code>D → T L</code></td><td><code>L.type = T.type</code></td><td><strong>Inherited sideways</strong> (from sibling <code>T</code>)</td></tr>
  <tr><td><code>L → L₁ , id</code></td><td><code>L₁.type = L.type;  id.type = L.type</code></td><td><strong>Inherited top-down</strong> (from parent <code>L</code>)</td></tr>
  <tr><td><code>L → id</code></td><td><code>id.type = L.type</code></td><td><strong>Inherited top-down</strong> (from parent <code>L</code>)</td></tr>
  </tbody></table></div></li>
</ul>

<h4>Part B — Which of Kobo's 8 Runtime Errors Could a Static Type/Name Checker Catch? (Lesson 10 Slide 22)</h4>
<div class="tablewrap"><table>
<thead><tr><th>Exact Section 5.1 Runtime Error Message</th><th>Catchable Statically?</th><th>Reason</th></tr></thead>
<tbody>
<tr><td><code>Operands must be numbers.</code></td><td><strong>Yes</strong></td><td>Operand types known statically in a typed language.</td></tr>
<tr><td><code>Operands must be two numbers or two strings.</code></td><td><strong>Yes</strong></td><td>Classic static type-checker rule.</td></tr>
<tr><td><code>Operand must be a number.</code></td><td><strong>Yes</strong></td><td>Unary <code>-</code> operand type checked statically.</td></tr>
<tr><td><code>Variable 'x' is not defined.</code></td><td><strong>Yes</strong></td><td>Static resolver walks scopes (needs no types at all!).</td></tr>
<tr><td><code>This value is not a function.</code></td><td><strong>Yes</strong></td><td>Known when callee's static type is not a function type.</td></tr>
<tr><td><code>Expected M arguments but got N.</code></td><td><strong>Yes</strong></td><td>Arity is a static property of the function declaration.</td></tr>
<tr><td><code>Division by zero.</code></td><td><strong>Only for literal 0</strong></td><td><code>a / b</code> with arbitrary variables cannot be decided in general without running.</td></tr>
<tr><td><code>Stack overflow.</code></td><td><strong>No!</strong></td><td>Undecidable in general whether arbitrary recursion terminates (Halting Problem!).</td></tr>
</tbody></table></div>

<h4>Part C — Exact Phase, Exit Code, Stdout &amp; Stderr Drill (Lesson 10 Drills 1–3)</h4>
<ul>
  <li><code>if (false) { print "a" + 1; } print "finished";</code> → Prints <code>finished</code>, <strong>exit 0</strong>! (Dynamic typing never inspects dead branches!)</li>
  <li><code>print "one"; print y;</code> → Prints <code>one</code> to stdout, then <code>[line 2] Runtime error: Variable 'y' is not defined.</code> to stderr, <strong>exit 70</strong>!</li>
  <li><code>print 1 == "1";</code> → Prints <code>false</code>, <strong>exit 0</strong>! (Never an error!)</li>
  <li><code>print !0;</code> → Prints <code>false</code>, <strong>exit 0</strong>! (<code>0</code> is truthy!)</li>
  <li><code>print nil or "fallback";</code> → Prints <code>fallback</code>, <strong>exit 0</strong>! (Returns operand, not bool!)</li>
  <li><code>fun f(a) {} f();</code> → Runtime error on line 2: <code>[line 2] Runtime error: Expected 1 arguments but got 0.</code> (Note exact plural <code>arguments</code> even for <code>1</code>!), <strong>exit 70</strong>!</li>
</ul>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Thinking Kobo rejects redeclaring a local variable (<code>{ var a = 1; var a = 2; }</code>) or duplicate parameters (<code>fun f(a, a)</code>).</strong> Spec Sec 4.2 &amp; 4.3 explicitly make BOTH legal (the later one wins), and there is NO "already declared in this scope" error anywhere in Section 5.1!</li>
  <li><strong>Thinking Kobo's Resolver reports "Variable 'x' is not defined."</strong> FALSE! Lesson 10 Slide 9 &amp; Spec Sec 7: Kobo's resolver reports <strong>ZERO errors</strong>; any name not matching an initialised local is stamped <code>Resolved::Global</code> and checked at runtime by the interpreter (so mutual recursion works!).</li>
  <li><strong>Thinking <code>0</code> or <code>""</code> is falsey in Kobo, or that <code>and</code>/<code>or</code> return booleans.</strong> ONLY <code>false</code> and <code>nil</code> are falsey; <code>0 and 1</code> evaluates to <code>1</code>, and <code>nil or "fallback"</code> evaluates to <code>"fallback"</code>!</li>
  <li><strong>Thinking <code>"a" &lt; "b"</code> compares strings lexicographically in Kobo.</strong> FALSE! Only <code>+</code> and <code>==</code>/<code>!=</code> accept strings; <code>&lt; &lt;= &gt; &gt;=</code> require two <em>numbers</em> and throw <code>Operands must be numbers.</code>!</li>
  <li><strong>Thinking <code>return</code> at top level (outside any function) is an error in Kobo.</strong> Spec Sec 3.1: a top-level <code>return</code> ends the script cleanly with <strong>exit code 0</strong>!</li>
  <li><strong>Confusing <code>"Expected 1 argument"</code> with Kobo's exact Section 5.1 string.</strong> Kobo's <code>format!("Expected {} arguments but got {}.", ...)</code> ALWAYS prints plural <code>arguments</code> — even for <code>Expected 1 arguments but got 0.</code>!</li>
  <li><strong>Putting <code>result?</code> before <code>env.pop_scope()</code> in <code>Stmt::Block</code>.</strong> Returning or erroring out of a block would leak its scope map onto <code>env.scopes</code>!</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>C9 brings the entire PAU-SEN 313 course full circle: tokens from CA1 (<strong>C2</strong>) were parsed into an AST in CA2 (<strong>C6</strong>) using grammar and parsing theory from <strong>C5–C8</strong>; now CA3's Resolver binds every local name to its lexical <code>(depth, slot)</code> and CA3's Interpreter walks that annotated AST to execute real Kobo programs like recursive <code>fib(20) = 6765</code> (making 21,891 frame pushes and pops!). Together, C1–C9 cover 100% of the Dec 3 examinable syllabus (Lessons 01–10 + CA1–CA3 + Kobo Spec v0.3).</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p>Expect Kobo tracing, scope/symbol-table diagrams, type rules, and CA3 architecture questions: (1) drawing the symbol-table stack innermost-first at a marked line; (2) tracing lexical vs dynamic scope and shadowing with <code>var a = a + 1;</code>; (3) explaining <code>declare → initialiser → define</code>, why <code>Resolver</code> uses a flat <code>Vec&lt;Local&gt;</code>, why globals stay <code>Global</code>, and why Kobo has no closures; (4) writing formal type inference rules (premises above bar, conclusion below) and distinguishing synthesised vs inherited attributes; (5) classifying static/dynamic × strong/weak typing; and (6) naming the exact phase, exit code (<code>0</code>/<code>65</code>/<code>70</code>), pre-error stdout, and character-for-character Section 5.1 error message for tricky one-line Kobo snippets.</p>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'Why does Kobo\'s CA3 Resolver separate variable binding into three steps — declare, resolve initialiser, then define — and why does it use a flat Vec<Local> rather than a HashMap per scope?',
      a: `<p>Consider <code>var a = 1; { var a = a + 1; print a; }</code>. By Spec Sec 4.2, the initialiser <code>a + 1</code> must evaluate <em>before</em> the new local <code>a</code> exists, so the RHS <code>a</code> reads the outer <code>1</code> and prints <code>2</code>. Calling <code>declare("a")</code> pushes a <code>Local</code> with <code>initialised: false</code>; resolving <code>a + 1</code> runs <code>lookup("a")</code>, which ignores entries where <code>!local.initialised</code> and therefore finds the outer binding; finally <code>define("a")</code> flips <code>initialised = true</code>. A flat <code>Vec&lt;Local&gt;</code> is required instead of one <code>HashMap</code> per scope because Kobo allows redeclaring a local in the same scope (<code>{ var a = 1; var a = a + 1; }</code>): during the second initialiser, two bindings named <code>a</code> coexist at the exact same scope depth—a single <code>HashMap</code> for that scope would overwrite the initialised outer entry with the uninitialised new one!</p>`
    },
    {
      kind: 'Understanding',
      q: 'Why does Kobo deliberately omit closures, and how does that choice simplify Environment in CA3?',
      a: `<p>A closure is a function that captures the local scope it was written in and keeps those variables alive even after the enclosing block or function has returned (like <code>makeCounter</code> in Lesson 01 Slide 47). Supporting closures forces the runtime to allocate scope tables on the heap linked by parent pointers (a graph/chain of environments managed by garbage collection or reference counting). Because Kobo forbids closures (Spec Sec 4.3), a function body can see ONLY its own parameters/locals and globals—never any enclosing local scope—so every scope strictly obeys LIFO lifetime and lives inside one flat <code>Vec&lt;HashMap&lt;String, Value&gt;&gt;</code> stack with a <code>frames: Vec&lt;usize&gt;</code> floor array.</p>`
    },
    {
      kind: 'Application',
      q: 'Trace what this Kobo program prints, line by line, and state its exit code:\nvar a = 1;\n{ var a = a + 1; print a; var a = a + 1; print a; }\nprint a;\nprint nil or "ok";\nprint 0 and 42;\nprint !0;',
      a: `<p>Line 1 declares global <code>a = 1</code>.<br>
Inside the block: <code>var a = a + 1;</code> resolves RHS <code>a</code> to global <code>1</code>, binds inner <code>a = 2</code> → prints <strong><code>2</code></strong>. Next <code>var a = a + 1;</code> (legal same-scope redeclaration!) resolves RHS <code>a</code> to the initialised local <code>2</code>, binds new local <code>a = 3</code> → prints <strong><code>3</code></strong>. Closing <code>}</code> pops the block scope.<br>
Back at top level: <code>print a;</code> reads untouched global <code>1</code> → prints <strong><code>1</code></strong>.<br>
<code>nil or "ok"</code>: <code>nil</code> is falsey, so <code>or</code> evaluates and returns its right operand → prints <strong><code>ok</code></strong>.<br>
<code>0 and 42</code>: <code>0</code> is truthy in Kobo, so <code>and</code> evaluates and returns its right operand → prints <strong><code>42</code></strong>.<br>
<code>!0</code>: negating truthy <code>0</code> → prints <strong><code>false</code></strong>.<br>
Exit code: <strong><code>0</code></strong>.</p>`
    },
    {
      kind: 'Application',
      q: 'Explain what happens inside CA3\'s interpreter.rs if a return statement executes inside an if inside a block inside a while loop inside a function, and why env.pop_scope() MUST precede result? in Stmt::Block.',
      a: `<p>In CA3, <code>execute()</code> returns <code>Exec&lt;()&gt; = Result&lt;(), Flow&gt;</code> where <code>Flow</code> has two variants: <code>Flow::Return(Value)</code> and <code>Flow::Error(RuntimeError)</code>. Executing <code>return expr;</code> evaluates <code>expr</code> and immediately returns <code>Err(Flow::Return(v))</code>. Every enclosing <code>execute()</code> call (<code>if</code>, <code>block</code>, <code>while</code>) propagates <code>Err</code> upward automatically via Rust's <code>?</code> operator until <code>call()</code>'s loop catches <code>Err(Flow::Return(v))</code>, sets <code>result = Ok(v)</code>, breaks out, and runs the single <code>env.pop_frame()</code> outside the loop. Inside <code>Stmt::Block</code>, running <code>env.pop_scope()</code> <em>before</em> <code>result?</code> ensures that the block's scope map is popped even when unwinding early via <code>Flow::Return</code> or <code>Flow::Error</code>—otherwise early exits would leak stale scope maps onto <code>env.scopes</code>.</p>`
    },
    {
      kind: 'Exam style',
      marks: 6,
      q: 'For each of the following Kobo programs, state (i) which phase rejects it (or "none"), (ii) the exact exit code, and (iii) the exact stdout and/or Section 5.1 stderr output:\n(a) print "hi"; print 1 / -0;\n(b) fun g(a, a) { return a; } print g(10, 20);\n(c) print "a" < "b";',
      a: `<p><strong>(a) <code>print "hi"; print 1 / -0;</code> (2 mks):</strong> Fails at <strong>Runtime</strong>, exit code <strong>70</strong>. First prints <code>hi</code> to stdout, then prints <code>[line 1] Runtime error: Division by zero.</code> to stderr (Spec Sec 2.2: dividing by <code>-0</code> is still division by zero!).<br>
<strong>(b) <code>fun g(a, a) { return a; } print g(10, 20);</code> (2 mks):</strong> <strong>No error</strong>, exit code <strong>0</strong>. Prints <strong><code>20</code></strong> to stdout (Spec Sec 4.3: duplicate parameter names are legal and the last binding wins!).<br>
<strong>(c) <code>print "a" &lt; "b";</code> (2 mks):</strong> Fails at <strong>Runtime</strong>, exit code <strong>70</strong>. Zero stdout; prints <code>[line 1] Runtime error: Operands must be numbers.</code> to stderr (relational operators in Kobo take two numbers only, never strings).</p>`
    },
    {
      kind: 'Tricky',
      q: 'Since a Kobo function body cannot see its caller\'s locals and Kobo has no closures, how can a recursive function like fun fib(n) { ... return fib(n-1) + fib(n-2); } call itself — and what happens if recursion never terminates?',
      a: `<p>Top-level <code>fun fib(n)</code> declares <code>fib</code> in the <strong>global scope</strong>, and the Resolver deliberately leaves every non-local name as <code>Resolved::Global</code> (CA3 Slide 53). Because every function call frame can see its own locals plus the globals, <code>fib</code> looks up <code>fib</code> in globals on each recursive call—nothing in the interpreter special-cases recursion (and the same mechanism allows mutual recursion between <code>even</code> and <code>odd</code>!). If recursion never terminates, <code>call()</code> checks <code>if env.frame_depth() &gt;= MAX_FRAMES</code> (<code>MAX_FRAMES = 500</code>) <em>before</em> calling <code>env.push_frame()</code>, reporting <code>[line N] Runtime error: Stack overflow.</code> with exit code <strong>70</strong> instead of crashing Rust's host call stack with exit code 134.</p>`
    }
  ]
},
{
  id: 'C10',
  title: 'Kobo Code Knowledge & Kahoot Exam Prep (Tracing Scanner, Parser, Resolver & Interpreter)',
  short: 'Kobo Code & Kahoot',
  meta: 'CA1–CA3 Code Slides · Francis\'s 30-Q Kahoot Quiz · Confirmed Code-Knowledge Format',
  difficulty: 3,
  exam: 'Confirmed Code Format (No raw Rust writing — predict outputs, ASTs, errors & call counts)',
  sections: [
    {
      kind: 'idea',
      html: `You will <strong>not</strong> be asked to write Rust code from scratch in the exam, but Francis explicitly confirmed that questions will test your <strong>operational knowledge of the Kobo compiler you built</strong> — using the exact same format as the 30-question LMS Kahoot quiz: predicting <code>--tokens</code> output, <code>--ast</code> prefix trees, exact error messages/lines/tokens, exit codes (<code>0 / 65 / 70</code>), recursive-descent function call counts, and runtime stdout.`
    },
    {
      h: 'Why this section exists (and what the 30-question Kahoot tests)',
      html: `<p>Every Kobo code question in Francis's quiz maps directly onto one of <strong>four concrete compiler files</strong> from CA1–CA3: <code>src/scanner.rs</code> (Q1–Q11), <code>src/parser.rs</code> (Q13–Q25), <code>src/resolver.rs</code> (Q26 &amp; Q29), and <code>src/interpreter.rs</code> (Q27–Q30), plus one course-trivia question (Q12: <strong>Francis Okocha-Ojeah</strong> created Kobo!). Rather than memorising Rust syntax, you only need to master the <strong>exact rules and control-flow invariants</strong> of each file so you can trace any short Kobo snippet on paper in 20 seconds.</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Picture Kobo as a four-station restaurant kitchen: <strong><code>scanner.rs</code></strong> is the ticket clerk chopping raw text left-to-right into clean token slips (never swallowing the next order thanks to <code>peek()</code>); <strong><code>parser.rs</code></strong> is the head chef nesting ingredients into boxes from loosest to tightest precedence (using <code>while</code> loops for flat left-associative chains and recursion for nested/right-associative work); <strong><code>resolver.rs</code></strong> draws the static seating chart <em>before</em> dinner starts (so guests always know which table their name belongs to); and <strong><code>interpreter.rs</code></strong> runs the meal — with <code>Err(Flow::Return)</code> acting like a fire-exit chute that drops straight out of every nested loop and block back to the caller.</p>`
    },
    {
      kind: 'def',
      h: 'Core Kobo Code-Slide Mechanics to Memorise (CA1, CA2 & CA3)',
      html: `<ul>
        <li><strong>Scanner pointer invariant (<code>scanner.rs</code>):</strong> <code>run()</code> sets <code>self.start = self.current</code> before every <code>scan_token()</code> because <code>add()</code> slices <code>source[start..current]</code>. <code>peek()</code> inspects without advancing; <code>advance()</code> consumes; <code>matches(c)</code> consumes <em>only</em> if the very next character equals <code>c</code>.</li>
        <li><strong>Parser helper distinction (<code>parser.rs</code>):</strong> <code>check(kind)</code> only inspects the current token without moving; <code>matches(&amp;[kinds])</code> calls <code>check()</code> and advances <code>self.current += 1</code> on a match.</li>
        <li><strong>Resolver lookup rule (<code>resolver.rs</code>):</strong> Walks <code>self.locals</code> in reverse and matches only when <code>local.name == name &amp;&amp; local.initialised</code>. A local is invisible while its own initialiser is being resolved!</li>
        <li><strong>Interpreter unwinding rule (<code>interpreter.rs</code>):</strong> <code>type Exec&lt;T&gt; = Result&lt;T, Flow&gt;</code>. Both <code>Flow::Return(Value)</code> and <code>Flow::Error(RuntimeError)</code> travel via <code>Err</code> and Rust's <code>?</code> operator, unwinding arbitrarily nested <code>if</code> / <code>while</code> / <code>block</code> frames in one jump.</li>
      </ul>`
    },
    {
      h: 'Part 1 — Tracing scanner.rs (Kahoot Q1–Q11)',
      html: `<p>Keep these <strong>seven scanner rules</strong> in your head whenever you trace <code>--tokens</code> or lexical errors:</p>
<div class="tablewrap"><table>
<thead><tr><th>Scanner Rule</th><th>Exact Behaviour in <code>scanner.rs</code></th><th>Kahoot Proof Example</th></tr></thead>
<tbody>
<tr><td><strong>1. Longest match via <code>matches('=')</code></strong></td><td><code>scan_token()</code> checks the <em>immediately adjacent</em> character with <code>matches('=')</code>, reading strictly left-to-right. Whitespace breaks multi-char tokens!</td><td><code>x&gt;=3</code> → <code>IDENTIFIER GREATER_EQUAL NUMBER</code> (Q1)<br><code>a===b</code> → <code>IDENTIFIER EQUAL_EQUAL EQUAL IDENTIFIER</code> (Q9 — <code>==</code> grabbed first, final <code>=</code> stands alone)<br><code>a ! = b</code> → <code>IDENTIFIER BANG EQUAL IDENTIFIER</code> (Q5 — space stops <code>matches('=')</code>)</td></tr>
<tr><td><strong>2. Trailing dot in <code>number()</code></strong></td><td><code>number()</code> consumes <code>'.'</code> <strong>ONLY if</strong> <code>peek() == '.' &amp;&amp; peek_next().is_ascii_digit()</code>. Otherwise it leaves <code>'.'</code> unconsumed, and the next <code>scan_token()</code> hits the default error arm!</td><td><code>var n = 3.;</code> → <code>3</code> scans as <code>NUMBER</code>, leftover <code>.</code> triggers <strong><code>Character is not part of any token.</code></strong> (Q2!)</td></tr>
<tr><td><strong>3. Unterminated string line number</strong></td><td><code>string()</code> saves <code>let start_line = self.line;</code> <em>when the opening <code>"</code> is read</em>, increments <code>self.line</code> on embedded newlines, and on EOF reports <strong><code>start_line</code></strong> — NOT the EOF line!</td><td>Line 1: <code>print 1;</code> / Line 2: <code>print "ab;</code> / Line 3: <code>print 2;</code> → reports <strong><code>line 2</code></strong> (NOT line 3! Q3 trap!)</td></tr>
<tr><td><strong>4. Comments emit ZERO tokens</strong></td><td>On <code>'/'</code>, if <code>matches('/')</code> is true, skip characters until <code>'\n'</code> or EOF and return without calling <code>add()</code>.</td><td><code>4 / 2 // 1</code> → <code>NUMBER SLASH NUMBER</code> (no <code>COMMENT</code> token! Q4)</td></tr>
<tr><td><strong>5. Scanner never stops on first bad char</strong></td><td><code>error()</code> pushes the error into <code>self.errors</code> and <code>run()</code> continues scanning to EOF so every lexical error is reported in one pass.</td><td><code>a @ b # c</code> → <strong><code>2</code> errors</strong> (one for <code>@</code>, one for <code>#</code>; Q6)</td></tr>
<tr><td><strong>6. Dispatch &amp; Identifiers</strong></td><td><code>'"'</code> arm calls <code>string()</code> (Q7). <code>identifier()</code> loops on <code>while is_ident_cont(peek())</code> (letters, digits, <code>_</code>) — using <code>peek()</code> so the delimiter char stays unconsumed for the next token (Q10).</td><td><code>rate_2x</code> → single <code>IDENTIFIER</code> (Q8)</td></tr>
<tr><td><strong>7. Resetting <code>start</code></strong></td><td><code>run()</code> sets <code>self.start = self.current</code> at the top of every iteration so <code>add()</code> slices only the new token's lexeme (Q11).</td><td>Without reset, every token's lexeme would start back at byte 0 of the previous token.</td></tr>
</tbody></table></div>`
    },
    {
      h: 'Part 2 — Tracing parser.rs: --ast Format, Errors & Call Counting (Kahoot Q13–Q25)',
      html: `<h4>1. The Precedence Ladder (Loosest = Top/Outer of AST → Tightest = Bottom/Inner)</h4>
<p>Every expression climbs this exact chain of methods in <code>parser.rs</code>. <strong>Rule of thumb for <code>--ast</code>:</strong> whichever operator is <em>loosest</em> sits on the <strong>outside</strong> of the parentheses!</p>
<div class="diagram">LOOSEST (outermost in --ast)
  1. assignment   =                  (RIGHT-associative via self-recursion!)
  2. or           or                 (left-associative while loop)
  3. and          and                (left-associative while loop)
  4. equality     ==  !=             (left-associative while loop)
  5. comparison   &lt;  &lt;=  &gt;  &gt;=       (left-associative while loop)
  6. term         +  -               (left-associative while loop)
  7. factor       *  /               (left-associative while loop)
  8. unary        !  -               (RIGHT-associative via self-recursion!)
  9. call         callee(args)...    (left-associative while loop!)
 10. primary      literals, var, (expr)  [group calls expression() -> back to #1!]
TIGHTEST (innermost in --ast)</div>

<h4>2. Exact <code>--ast</code> Prefix Tree Rules (Every Kahoot Pattern)</h4>
<div class="tablewrap"><table>
<thead><tr><th>Kobo Input</th><th>Exact <code>--ast</code> Output</th><th>Why (Method in <code>parser.rs</code>)</th></tr></thead>
<tbody>
<tr><td><code>print 1 - 2 - 3;</code></td><td><code>(print (- (- 1 2) 3))</code></td><td><code>term()</code> uses a <code>while</code> loop wrapping each new operand around the left tree → <strong>left-associative</strong> (Q13).</td></tr>
<tr><td><code>a = b = 1;</code></td><td><code>(expr (= a (= b 1)))</code></td><td><code>assignment()</code> calls <code>assignment()</code> recursively for the RHS → <strong>right-associative</strong>. Expression statements wrap in <code>(expr ...)</code> (Q14).</td></tr>
<tr><td><code>print 1 + 2 == 3 and true;</code></td><td><code>(print (and (== (+ 1 2) 3) true))</code></td><td>Precedence: <code>+</code> (tightest) &gt; <code>==</code> &gt; <code>and</code> (loosest → outermost!). Never nest <code>and</code> inside <code>==</code> (Q15 trap!).</td></tr>
<tr><td><code>print 1 or 2 and 3;</code></td><td><code>(print (or 1 (and 2 3)))</code></td><td><code>or()</code> calls <code>and()</code> for each operand, so <code>and</code> binds tighter than <code>or</code> (Q19).</td></tr>
<tr><td><code>if (a) if (b) print 1; else print 2;</code></td><td><code>(if a (if b (print 1) (print 2)))</code></td><td><code>if_statement()</code> greedily consumes <code>else</code> the moment it sees one → binds to the <strong>nearest <code>if</code></strong> (Q17).</td></tr>
<tr><td><code>if (x) print "y";</code></td><td><code>(if x (print "y"))</code></td><td><strong>NO braces needed &amp; NO <code>(block ...)</code> wrapper!</strong> <code>if_statement()</code> calls <code>statement()</code>, and a <code>{...}</code> block is only one kind of statement (Q21 trap!).</td></tr>
<tr><td><code>f(1)(2);</code></td><td><code>(expr (call (call f 1) 2))</code></td><td><code>call()</code> loops while <code>matches(&amp;[LeftParen])</code>: <code>(call f 1)</code> becomes the callee of <code>(2)</code> (Q18).</td></tr>
</tbody></table></div>

<h4>3. Exact Parse Error Token &amp; Nesting Guard</h4>
<ul>
  <li><strong><code>print 1 +;</code> (Q16):</strong> <code>term()</code> consumes <code>+</code>, calls <code>factor()</code> → <code>unary()</code> → <code>call()</code> → <code>primary()</code>. The current token is now <code>';'</code>, nothing in <code>primary()</code> matches, so it reports <strong><code>[line 1] Error at ';': Expect expression.</code></strong> (at <code>';'</code>, NOT <code>'+'</code>!).</li>
  <li><strong><code>1 = 2;</code> (Q20 trap!):</strong> <code>assignment()</code> parses the LHS via <code>or()</code> first (producing literal <code>1</code>), then sees and consumes <code>'='</code> (saving that <code>equals</code> token), parses RHS, and only <em>then</em> checks whether LHS is <code>Expr::Variable</code>. Because it isn't, it reports <strong>at <code>'='</code></strong> (NOT <code>'1'</code>!): <strong><code>[line 1] Error at '=': Cannot assign to this expression.</code></strong></li>
  <li><strong><code>300 (</code> + <code>1</code> + <code>300 )</code> + <code>;</code> (Q22):</strong> <code>Parser</code> increments <code>self.depth</code> entering nested rules and aborts when <code>self.depth &gt; MAX_NESTING</code> (<code>250</code>) with <strong><code>Too deeply nested.</code></strong> and <strong>Exit code <code>65</code></strong> (parse error, NOT 70!).</li>
</ul>

<h4>4. How to Count Recursive-Descent Calls (Kahoot Q23 &amp; Q24 — Step-by-Step Method!)</h4>
<p>This tripped up tons of people, yet the rule is dead simple once you see the difference between a <strong><code>while</code> loop</strong> and a <strong>function call</strong>:</p>
<ul>
  <li><strong>Rule A — Every binary <code>while</code> loop stays inside ONE call to itself, and calls the NEXT-TIGHTER level once per operand.</strong>
    <br><em>Worked Trace (Q24):</em> How many times is <code>factor()</code> called for <code>print 1 + 2 * 3;</code>?
    <div class="diagram">term() starts:
  1) calls factor() for left operand "1"         &lt;-- factor() call #1 (no * or /, returns 1)
  2) term()'s while-loop sees '+', consumes '+'
  3) calls factor() for right operand "2 * 3"    &lt;-- factor() call #2:
       - calls unary() -&gt; primary() for "2"
       - factor()'s OWN while-loop sees '*', consumes '*'
       - calls unary() -&gt; primary() for "3"  (does NOT call factor() again!)
Total calls to factor() = 2!</div>
  </li>
  <li><strong>Rule B — Every literal/identifier calls <code>primary()</code> ONCE, AND every parenthesised group <code>( ... )</code> ALSO calls <code>primary()</code> ONCE (and then calls <code>expression()</code> which restarts the whole ladder inside!).</strong>
    <br><em>Worked Trace (Q23):</em> How many times is <code>primary()</code> called for <code>print (1 + 2) * 3;</code>?
    <div class="diagram">factor() starts:
  1) left operand "(1 + 2)" -&gt; reaches primary()       &lt;-- primary() call #1 (matches '('!)
       - inside '(', calls expression() -&gt; term():
           - left operand "1" -&gt; primary()             &lt;-- primary() call #2 (matches 1)
           - '+' in term() loop
           - right operand "2" -&gt; primary()            &lt;-- primary() call #3 (matches 2)
       - consumes ')'
  2) factor()'s while-loop sees '*', consumes '*'
  3) right operand "3" -&gt; reaches primary()            &lt;-- primary() call #4 (matches 3)
Total calls to primary() = 4!  (Formula: #literals/vars + #parenthesised groups!)</div>
  </li>
</ul>`
    },
    {
      h: 'Part 3 — Tracing resolver.rs & interpreter.rs (Kahoot Q26–Q30)',
      html: `<div class="tablewrap"><table>
<thead><tr><th>Code Snippet</th><th>Exact Output / Error</th><th>Step-by-Step Code Mechanism</th></tr></thead>
<tbody>
<tr><td><code>var a=1; { var a=a+1; print a; } print a;</code><br>(Q26 trap!)</td><td><strong><code>2</code></strong> then <strong><code>1</code></strong><br>(NO error! Exit 0)</td><td>In <code>resolver.rs</code>, <code>Stmt::Var</code> runs <strong><code>declare("a")</code></strong> (sets <code>initialised: false</code>) → resolves initialiser <code>a + 1</code> → <strong><code>define("a")</code></strong> (sets <code>initialised: true</code>). Because <code>lookup()</code> checks <code>local.name == name &amp;&amp; local.initialised</code>, it <strong>skips</strong> the un-initialised inner <code>a</code> and resolves <code>a</code> to the outer global <code>a</code> (<code>1</code>)! Inner <code>a</code> gets <code>1+1 = 2</code>, prints <code>2</code>, block pops inner scope, outer prints <code>1</code>. <em>(Unlike Nystrom's Lox, Kobo does NOT error here!)</em></td></tr>
<tr><td><code>var a="g"; fun s(){ print a; } { var a="l"; s(); }</code><br>(Q29 trap!)</td><td><strong><code>g</code></strong><br>(Exit 0)</td><td><strong>Lexical (static) scope!</strong> Before execution, <code>resolve()</code> walks <code>s()</code> with a fresh <code>Resolver { depth: 1 }</code> and finds no local <code>a</code>, so it stamps <code>a</code> inside <code>s</code> as <code>Resolved::Global</code>. When <code>s()</code> is later called inside <code>{ var a="l"; s(); }</code>, it ignores the caller's local <code>a="l"</code> and reads global <code>"g"</code>!</td></tr>
<tr><td><code>fun f(){ if(true){ var i=0; while(true){ i=i+1; if(i&gt;2){ return i; } } } } print f();</code><br>(Q30 trap!)</td><td><strong><code>3</code></strong><br>(Exit 0)</td><td>Nothing is printed inside the loop! Trace <code>i</code>: starts at <code>0</code> → iter 1: <code>i=1</code> (<code>1&gt;2</code> false) → iter 2: <code>i=2</code> (<code>2&gt;2</code> false) → iter 3: <code>i=3</code> (<code>3&gt;2</code> true!) → <code>return 3;</code> emits <code>Err(Flow::Return(3))</code>. Rust's <code>?</code> unwinds out of the inner <code>if</code>, <code>while</code>, outer <code>if</code>, and function body all at once to <code>call()</code>, which returns <code>Ok(3)</code> to <code>print f();</code>.</td></tr>
<tr><td><code>fun f(a,b){} f(1);</code><br>(Q27)</td><td><strong><code>Expected 2 arguments but got 1.</code></strong><br>(Exit 70)</td><td><code>call()</code> checks <code>args.len() != params.len()</code> <em>before</em> pushing a frame and returns <code>RuntimeError</code>.</td></tr>
<tr><td><code>fun f(n){ return f(n+1); } f(0);</code><br>(Q28)</td><td><strong><code>Stack overflow.</code></strong><br>(Exit 70)</td><td><code>call()</code> checks <code>env.frame_depth() &gt;= MAX_FRAMES</code> (<code>500</code>) before pushing a frame, stopping infinite recursion cleanly with exit code <code>70</code>.</td></tr>
</tbody></table></div>`
    },
    {
      h: 'Common mistakes and traps (The 9 High-Risk Kahoot Patterns)',
      html: `<ol>
        <li><strong>Reporting the EOF line instead of the opening line for unterminated strings (Q3):</strong> Always report the line where the <em>opening</em> <code>"</code> appeared!</li>
        <li><strong>Putting <code>==</code> outside <code>and</code> in <code>--ast</code> (Q15):</strong> <code>and</code> and <code>or</code> are <em>looser</em> than <code>==</code>/<code>&lt;</code>/<code>+</code>/<code>*</code>, so <code>or</code>/<code>and</code> wrap AROUND comparisons and arithmetic!</li>
        <li><strong>Blaming <code>'1'</code> instead of <code>'='</code> on <code>1 = 2;</code> (Q20):</strong> <code>assignment()</code> only detects invalid LHS <em>after</em> consuming <code>'='</code>, so the error token is <code>'='</code>!</li>
        <li><strong>Adding a phantom <code>(block ...)</code> on braceless <code>if</code> (Q21):</strong> <code>if (x) print "y";</code> produces <code>(if x (print "y"))</code> — <code>(block ...)</code> appears ONLY when <code>{ ... }</code> braces are actually present.</li>
        <li><strong>Forgetting the <code>(expr)</code> group itself in <code>primary()</code> call counts (Q23):</strong> Count <code>#atoms + #parenthesised groups</code>! For <code>(1 + 2) * 3</code>, that's <code>3 + 1 = 4</code> calls to <code>primary()</code>.</li>
        <li><strong>Thinking <code>*</code> causes a recursive call to <code>factor()</code> (Q24):</strong> <code>factor()</code> uses a <code>while</code> loop for <code>*</code> and <code>/</code>! Only the caller above (<code>term()</code>) calls <code>factor()</code> once per <code>+</code>/<code>-</code> operand.</li>
        <li><strong>Thinking <code>var a = a + 1;</code> is an error in Kobo (Q26):</strong> In Kobo, <code>declare</code>→init→<code>define</code> intentionally makes inner <code>a</code> invisible during its own initialiser so <code>a+1</code> reads the outer <code>a</code> with zero errors!</li>
        <li><strong>Confusing dynamic scope with lexical scope (Q29):</strong> A function always looks up free variables in the scope where it was <em>written</em> (top-level global in Kobo), NEVER where it was <em>called</em>.</li>
        <li><strong>Confusing <code>MAX_NESTING = 250</code> (parse, exit 65) with <code>MAX_FRAMES = 500</code> (runtime, exit 70) (Q22 vs Q28):</strong> Deeply nested parentheses/blocks fail in the <em>parser</em> (<code>Too deeply nested.</code>, exit 65); infinite recursion fails at <em>runtime</em> (<code>Stack overflow.</code>, exit 70).</li>
      </ol>`
    },
    {
      h: 'How it connects',
      html: `<p>This topic is the hands-on operational mirror of the entire theory syllabus: Scanner rules (<code>peek/matches</code>, maximal munch, error recovery) directly implement <strong>C2–C4</strong>; Parser precedence, AST construction, and call counting directly implement <strong>C5–C6</strong> (recursive-descent top-down parsing); and Resolver/Interpreter scoping, frames, and <code>Flow::Return</code> directly implement <strong>C9</strong> (lexical scoping, activation records, and runtime semantics). See the <strong>Past questions</strong> tab to drill all 30 original Kahoot questions one by one!</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p>Francis confirmed you will <strong>not</strong> write Rust code from scratch, but expect short, surgical questions testing your mastery of the Kobo codebase in this exact style: (1) Predict <code>--tokens</code> output on tricky inputs (<code>===</code>, <code>! =</code>, <code>3.</code>, <code>//</code>, <code>rate_2x</code>); (2) Predict <code>--ast</code> prefix output for mixed precedence, associativity, braceless <code>if</code>, dangling <code>else</code>, and chained calls; (3) Give the exact error line, offending token, Section 5.1 message, and exit code (<code>65</code> vs <code>70</code>); (4) Count calls to <code>primary()</code>, <code>factor()</code>, or <code>term()</code>; (5) Trace lexical scoping, <code>declare → init → define</code> shadowing, and nested <code>return</code> unwinding; and (6) Explain <em>why</em> helper methods (<code>peek()</code> vs <code>advance()</code>, <code>check()</code> vs <code>matches()</code>, <code>self.start = self.current</code>) are designed that way.</p>`
    }
  ],
  qa: [
    {
      kind: 'Application',
      q: 'What token types does --tokens print (ignoring EOF) for: x !== 4. // 5\nAnd what error (if any) is reported?',
      a: `<p>First, <code>x</code> → <code>IDENTIFIER</code>. Next, <code>!</code> followed immediately by <code>=</code> consumes both via <code>matches('=')</code> → <code>BANG_EQUAL</code>; the second <code>=</code> stands alone → <code>EQUAL</code>. Next, <code>4</code> scans as <code>NUMBER</code>, leaving <code>'.'</code> unconsumed because <code>peek_next()</code> is a space (not a digit!), so <code>'.'</code> hits the default error arm and reports <strong><code>[line 1] Error: Character is not part of any token.</code></strong> (exit code <code>65</code>). Finally <code>// 5</code> is a comment emitting zero tokens. Tokens produced: <code>IDENTIFIER BANG_EQUAL EQUAL NUMBER</code> (with 1 scan error on <code>'.'</code>).</p>`
    },
    {
      kind: 'Application',
      q: 'Which line number and exact message does Kobo report for this 4-line input?\nLine 1: var x = 1;\nLine 2: var s = "hello\nLine 3: world;\nLine 4: print x;',
      a: `<p>Kobo reports <strong><code>[line 2] Error: String is never closed.</code></strong> with exit code <strong><code>65</code></strong>. When <code>string()</code> starts on the opening <code>"</code> at line 2, it saves <code>start_line = 2</code>; even though it scans across newlines through lines 3 and 4 until EOF, it always reports the opening line (<code>line 2</code>), never the EOF line (<code>line 4</code>).</p>`
    },
    {
      kind: 'Application',
      q: 'Write the exact --ast output for:\n(a) print 1 or 2 == 3 + 4 * 5;\n(b) while (a) b = c = 0;',
      a: `<p><strong>(a) <code>(print (or 1 (== 2 (+ 3 (* 4 5)))))</code>.</strong> Climb from tightest to loosest: <code>*</code> wraps <code>4 5</code> → <code>+</code> wraps <code>3</code> and that → <code>==</code> wraps <code>2</code> and that → <code>or</code> is loosest so it sits on the outside inside <code>(print ...)</code>.<br><strong>(b) <code>(while a (expr (= b (= c 0))))</code>.</strong> Just like <code>if_statement()</code>, <code>while_statement()</code> takes any single <code>statement()</code> without adding a synthetic <code>(block ...)</code>, and <code>assignment()</code> is right-associative via self-recursion so <code>c = 0</code> nests inside <code>b = ...</code>.</p>`
    },
    {
      kind: 'Tricky',
      q: 'Count the exact number of times (a) primary() and (b) factor() are called while parsing:\nprint (1 + 2 * 3) + (4 - 5);',
      a: `<p><strong>(a) <code>primary()</code> is called <code>7</code> times:</strong> use the rule <code>#atoms + #parenthesised groups</code> = 5 numeric literals (<code>1, 2, 3, 4, 5</code>) + 2 groups (<code>(1 + 2 * 3)</code> and <code>(4 - 5)</code>) = <strong><code>7</code></strong>.<br><strong>(b) <code>factor()</code> is called <code>6</code> times:</strong> trace every <code>term()</code> operand across all levels: (1) outer <code>term()</code> left operand <code>(1 + 2 * 3)</code> = 1 call; inside that group's <code>term()</code>: operand <code>1</code> = 1 call + operand <code>2 * 3</code> = 1 call (the <code>*</code> stays in <code>factor()</code>'s own <code>while</code> loop!); (2) outer <code>term()</code> right operand <code>(4 - 5)</code> = 1 call; inside that group's <code>term()</code>: operand <code>4</code> = 1 call + operand <code>5</code> = 1 call. Total = <code>1 + 2 + 1 + 2 = 6</code> calls to <code>factor()</code>!</p>`
    },
    {
      kind: 'Understanding',
      q: 'Compare the exact parser error reported for (a) (a) = 5; vs (b) print 2 * ; — specifically which token appears after "Error at ..."?',
      a: `<p><strong>(a) <code>[line 1] Error at '=': Cannot assign to this expression.</code></strong> — <code>assignment()</code> parses <code>(a)</code> as an <code>Expr::Grouping</code> via <code>or()</code> first, consumes <code>'='</code>, and then rejects the target because <code>Expr::Grouping</code> is not <code>Expr::Variable</code>, reporting at the saved <code>'='</code> token.<br><strong>(b) <code>[line 1] Error at ';': Expect expression.</code></strong> — <code>factor()</code> consumes <code>'*'</code> and descends to <code>unary() → call() → primary()</code>; when <code>primary()</code> sees <code>';'</code>, nothing matches so it reports at <code>';'</code>. Both exit with code <strong><code>65</code></strong>.</p>`
    },
    {
      kind: 'Application',
      q: 'Trace the exact stdout of:\nvar x = 10;\n{ var x = x + 5; { var x = x * 2; print x; } print x; }\nprint x;',
      a: `<p>Outputs <strong><code>30</code></strong>, then <strong><code>15</code></strong>, then <strong><code>10</code></strong> (exit code <code>0</code>). At each <code>var x = ...;</code>, Kobo's resolver runs <code>declare("x")</code> (<code>initialised = false</code>) → resolves RHS (skipping the un-initialised inner <code>x</code> and binding to the enclosing <code>x</code>!) → <code>define("x")</code> (<code>initialised = true</code>). So middle <code>x</code> reads global <code>10</code> and becomes <code>15</code>; innermost <code>x</code> reads middle <code>15</code> and becomes <code>30</code>; then each block pops its scope on exit, revealing <code>15</code> and finally global <code>10</code>.</p>`
    },
    {
      kind: 'Application',
      q: 'Trace the exact stdout of:\nvar msg = "outer";\nfun show() { print msg; }\nfun test() { var msg = "inner"; show(); }\ntest();',
      a: `<p>Outputs <strong><code>outer</code></strong> (exit code <code>0</code>). Kobo uses <strong>lexical (static) scoping</strong> and has no closures: when <code>resolve()</code> walks <code>show()</code> before execution, it uses a fresh <code>Resolver { depth: 1 }</code> and stamps <code>msg</code> inside <code>show()</code> as <code>Resolved::Global</code>. Calling <code>show()</code> from inside <code>test()</code> pushes a new call frame whose local <code>msg = "inner"</code> is completely invisible to <code>show()</code>.</p>`
    },
    {
      kind: 'Understanding',
      q: 'Why does parser.rs need BOTH check() and matches(), and why does scanner.rs need BOTH peek() and advance()?',
      a: `<p>In <code>scanner.rs</code>, loops like <code>identifier()</code> must test whether the upcoming character still belongs to the word <em>without consuming</em> the delimiter character that starts the next token — <code>peek()</code> inspects without moving <code>current</code>, whereas <code>advance()</code> consumes it. In <code>parser.rs</code>, rules like <code>block()</code>, <code>arguments</code>, and <code>synchronise()</code> must test for closing delimiters or statement boundaries without eating them — <code>check()</code> inspects the current token's type without advancing, while <code>matches()</code> is simply <code>check()</code> plus <code>current += 1</code> when it matches.</p>`
    },
    {
      kind: 'Tricky',
      q: 'What does Kobo output (and what exit code) for:\nfun g(n) {\n  var i = 0;\n  while (i < 10) {\n    i = i + 1;\n    if (i == 2) return i * 10;\n  }\n  print 999;\n}\nprint g(0);',
      a: `<p>Outputs <strong><code>20</code></strong> only (never prints <code>999</code>!), with exit code <strong><code>0</code></strong>. On iteration 1, <code>i</code> becomes <code>1</code> (<code>1 == 2</code> is false). On iteration 2, <code>i</code> becomes <code>2</code> (<code>2 == 2</code> is true), so <code>return 20;</code> returns <code>Err(Flow::Return(20))</code>, immediately unwinding out of the <code>if</code>, the <code>while</code> loop, and <code>g</code> (skipping <code>print 999;</code> completely!) straight back to <code>call()</code>, which yields <code>20</code> to <code>print g(0);</code>.</p>`
    },
    {
      kind: 'Exam style',
      marks: 4,
      q: 'Explain the exact difference between what triggers "Too deeply nested." vs "Stack overflow." in Kobo, giving the constant, compiler phase, and exit code for each.',
      a: `<p><strong>1. <code>Too deeply nested.</code></strong> is triggered in the <strong>Parser (<code>parser.rs</code>)</strong> when static syntactic nesting (e.g., 300 nested parentheses or blocks) exceeds <strong><code>MAX_NESTING = 250</code></strong>; it aborts before execution with <strong>exit code <code>65</code></strong> (zero stdout).<br><strong>2. <code>Stack overflow.</code></strong> is triggered in the <strong>Interpreter (<code>interpreter.rs</code>)</strong> inside <code>call()</code> when dynamic runtime recursion depth reaches <strong><code>MAX_FRAMES = 500</code></strong> (e.g., <code>fun f(n){ return f(n+1); } f(0);</code>); it aborts at runtime with <strong>exit code <code>70</code></strong> (after any prior stdout). Both exist so Kobo reports a clean spec error before Rust's host OS stack overflows!</p>`
    }
  ]
}
]);
