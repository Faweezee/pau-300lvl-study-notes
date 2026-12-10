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
}
]);
