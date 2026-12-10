addTopics('sen313', [
{
  id: 'C1',
  title: 'Compiler Architecture, Phases, Front-End/Back-End Split & Error Classification',
  short: 'Pipeline & Errors',
  meta: 'Week 1 · Lesson 01 (Slides 1–50)',
  difficulty: 1,
  exam: 'Q1 / Theory & Error Phases',
  sections: [
    {
      kind: 'idea',
      html: `A <strong>compiler</strong> is a program that reads a program in a source language and writes an equivalent program in a target language, refusing to translate whenever it detects errors. Rather than doing everything in one tangled leap, compilation is split into <strong>six well-defined phases</strong> divided at an intermediate representation (IR) seam into a source-dependent <strong>front end (analysis)</strong> and a target-dependent <strong>back end (synthesis)</strong>, all sharing a <strong>symbol table</strong> and an <strong>error handler</strong>.`
    },
    {
      h: 'Why it exists',
      html: `<p>Human programmers write code with names like <code>while</code>, <code>int</code>, and <code>rate</code>, as in Lesson 01 Slide 11 (<code>while (k &lt; length) { if (a[k] &gt; 0) { nPos++; } k++; }</code>). Yet nothing in the CPU silicon understands the word <code>while</code>: hardware only executes raw binary instructions operating on registers and memory addresses. Programming languages exist as notations for describing computations for both people and machines, so a translator is essential before any high-level program can execute.</p>
<p>Breaking that translator into modular phases solves two engineering problems at once. First, it separates concerns: scanning characters, checking grammar, checking types, and choosing CPU registers are completely different mathematical problems (finite automata, context-free grammars, type systems, graph colouring). Second, splitting the pipeline at an Intermediate Representation (IR) lets one compiler ecosystem support <em>m</em> source languages on <em>n</em> target architectures with only <strong>m + n</strong> components instead of <strong>m × n</strong> separate monolithic compilers.</p>
<p>Beyond building language tools, Lesson 01 Slide 36 stresses four practical reasons software engineers study compilers: you stop guessing what the machine does with your code; the exact same machinery powers linters, code formatters, SQL query planners, JSON/XML parsers, and spreadsheet formulas; formal theory (automata, grammars, graphs) becomes executable code rather than decoration; and you build a real, working language implementation (<strong>Kobo</strong>) from an empty Rust starter project.</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Think of translating an engineering manual from French into Japanese, versus hiring a live interpreter at a conference.</p>
<ul>
  <li>A <strong>compiler</strong> is a book translator who reads the entire French manual offline, flags grammatical or factual errors before publishing, drafts a structured outline (IR), polishes it to remove repetition (optimisation), and prints a complete Japanese book. Readers afterwards read fast in Japanese with zero translation overhead.</li>
  <li>An <strong>interpreter</strong> is a simultaneous interpreter in a booth: they listen to one sentence at a time and act on it immediately on live input, producing no translated book. They give clearer immediate feedback when a sentence breaks ("you lost me right here on sentence 4"), but every time the speech is repeated, the translation work happens all over again.</li>
  <li>A <strong>hybrid / JIT system</strong> (like Java's <code>javac</code> + JVM) is a translator who converts French into concise shorthand notes (bytecode) ahead of time, then a reader executes the notes—and whenever a particular chapter is read 1,000 times ("hot" code), translates just that chapter into fluent native Japanese on the fly.</li>
</ul>`
    },
    {
      kind: 'def',
      h: 'Definitions (Lesson 01, Slides 12–35)',
      html: `<p><strong>Compiler (Slide 12, 14–15):</strong> "A compiler is a program that reads a program and writes another program. It reads the source language and writes the target language. It also reports the errors it finds along the way." It reads and analyses the entire program offline before anything runs, trading compilation overhead now for execution performance later. "A vital part of the job is refusing to translate. A compiler that silently accepts a broken program is worse than no compiler."</p>
<p><strong>Interpreter (Slide 16):</strong> "An interpreter does not produce a target program. It walks the source and performs the operations directly, on the input you give it."</p>
<p><strong>Hybrid / JIT (Slide 18):</strong> A source file (e.g., <code>.java</code>) is translated by a front-end compiler (<code>javac</code>) into an intermediate form (<code>.class</code> bytecode); the runtime (JVM) then either interprets the bytecode directly or compiles parts that turn out to be hot into native code while the program runs—that runtime compiler is a <strong>Just-In-Time (JIT) compiler</strong>.</p>
<p><strong>Analysis vs Synthesis (Slide 22, 41):</strong> Mapping a source program to an equivalent target program has two halves: <strong>Analysis (Front End)</strong> maps source → intermediate representation (lexical, syntax, semantic analysis; source-language-specific, machine-independent) and <strong>Synthesis (Back End)</strong> maps intermediate representation → target code (optimisation, code generation; target-machine-specific, source-language-independent).</p>
<p><strong>Symbol Table (Slide 26):</strong> "One record per name, holding what every later phase needs to know — its type, its scope, how much storage it needs, where that storage is." Written by the front end as names are discovered; read by semantic analysis to check types and by code generation to find storage. Lookups far outnumber insertions, so it must be fast.</p>
<p><strong>Three-Address Code (Slide 30, 42):</strong> A low-level intermediate representation of assembly-like instructions with at most one operator per instruction and at most three operands (compiler-generated temporary names like <code>t1, t2, t3</code>, no registers, no machine addresses).</p>
<p><strong>Four Error Categories (Slide 35):</strong> <strong>Lexical</strong> (a character that begins no token, e.g. <code>@</code> in the middle of a name); <strong>Syntactic</strong> (tokens the grammar forbids in that order, e.g. missing semicolon or bracket); <strong>Semantic</strong> (correct shape, impossible meaning, e.g. adding a string to a number); <strong>Logical</strong> (a program that is legal and wrong, e.g. wrong loop condition—the compiler cannot catch it).</p>`
    },
    {
      h: 'How it works: toolchain, the six phases, and Kobo\'s architecture',
      html: `<h4>1. Compiler vs Interpreter vs Hybrid</h4>
<div class="tablewrap"><table>
<thead><tr><th>Dimension</th><th>Compiler (C, C++, Rust, Go, COBOL)</th><th>Interpreter (Python*, Ruby, PHP, Shells, Lisp, PostScript)</th><th>Hybrid / JIT (Java, C#, JS, Python bytecode)</th></tr></thead>
<tbody>
<tr><td><strong>Output</strong></td><td>Standalone target program (native machine code / assembly)</td><td>No target program; produces program output directly from source + input</td><td>Intermediate form (e.g. <code>.class</code> bytecode) run by a VM / runtime</td></tr>
<tr><td><strong>Execution speed</strong></td><td>Usually faster (analysis done once in advance)</td><td>Usually slower (analysis repeats on every run)</td><td>Starts slower (interpreting), speeds up as JIT compiles hot paths</td></tr>
<tr><td><strong>When errors appear</strong></td><td>Before the program ever runs</td><td>Only when execution reaches the offending line</td><td>Syntax/static errors at bytecode compile time; runtime errors during VM run</td></tr>
<tr><td><strong>Error messages</strong></td><td>Worse at runtime (running machine code no longer looks like source)</td><td>Better (runs statement by statement and knows exact source location)</td><td>VM preserves line tables / stack traces</td></tr>
</tbody></table></div>
<p><em>Note from Slide 18:</em> Java, C#, JavaScript, and Python all compile to an intermediate form first; C, C++, Rust, and Go go straight to native code. A JIT explains why a Java program starts slowly and then speeds up.</p>

<h4>2. The External Language-Processing System (Lesson 01, Slide 20)</h4>
<p>A compiler is not the only translator between source text and a running process:</p>
<div class="diagram">source program
      │
      ▼
┌──────────────┐  gathers source files (#include), expands macros (#define)
│ PREPROCESSOR │
└──────┬───────┘
       ▼  modified source program
┌──────────────┐  produces assembly language  ◄── THIS COURSE (SEN 313)
│   COMPILER   │
└──────┬───────┘
       ▼  assembly program
┌──────────────┐  produces relocatable machine code
│  ASSEMBLER   │
└──────┬───────┘
       ▼  relocatable object files + libraries
┌──────────────┐  joins separately compiled pieces, resolves addresses,
│LINKER/LOADER │  pulls in libraries, loads executable into memory
└──────┬───────┘
       ▼
executable the machine can run</div>

<h4>3. The Six Phases of a Compiler (Lesson 01, Slides 21–32)</h4>
<p>Slide 21 explicitly warns: <em>"This diagram is the map for the whole semester, and you should be able to draw it from memory."</em></p>
<div class="diagram">character stream
       │
       ▼
  ┌─────────────────────────┐  tokens        ┌───────────────────┐
  │ 1. LEXICAL ANALYSIS     │◄──────────────►│                   │
  └────────────┬────────────┘                │   SYMBOL TABLE    │
               ▼                             │ (front end fills; │
  ┌─────────────────────────┐  syntax tree   │  every phase      │
  │ 2. SYNTAX ANALYSIS      │◄──────────────►│  reads it)        │
  └────────────┬────────────┘                │                   │
               ▼                             └───────────────────┘
  ┌─────────────────────────┐  annotated tree
  │ 3. SEMANTIC ANALYSIS    │◄──────────────►┌───────────────────┐
  └────────────┬────────────┘                │                   │
 ══════════════╪═════════════ IR SEAM ══════ │   ERROR HANDLER   │
               ▼ (Front End ↑ / Back End ↓)  │ (every phase must │
  ┌─────────────────────────┐  three-address │  be able to       │
  │ 4. INTERMEDIATE CODE GEN│  code          │  refuse)          │
  └────────────┬────────────┘                └───────────────────┘
               ▼
  ┌─────────────────────────┐  better IR
  │ 5. CODE OPTIMISATION    │
  └────────────┬────────────┘
               ▼
  ┌─────────────────────────┐  target code
  │ 6. CODE GENERATION      │
  └────────────┬────────────┘
               ▼
          target code</div>

<h4>4. The m + n Front-End / Back-End Split (Slide 22)</h4>
<p>Suppose you want to compile <strong>m</strong> source languages (say C, Rust, Swift, Go → m = 4) onto <strong>n</strong> target CPU architectures (x86-64, ARM64, RISC-V → n = 3):</p>
<ul>
  <li><strong>Without a shared IR:</strong> You need a dedicated compiler for every (language, machine) pair: <code>m × n = 4 × 3 = 12</code> complete compilers.</li>
  <li><strong>With a shared IR seam:</strong> You write <code>m</code> front ends (each translating its source language into the shared IR) and <code>n</code> back ends (each optimising and translating the shared IR to its target CPU): <code>m + n = 4 + 3 = 7</code> components. Adding a 5th language requires only 1 new front end (not 3 full compilers); supporting a 4th CPU requires only 1 new back end (not 4 full compilers).</li>
</ul>

<h4>5. How Kobo (CA1–CA3) Maps onto the Six Phases</h4>
<p>Slides 6, 29, 31, 32, and 47 highlight crucial differences between a full native compiler and the <strong>Kobo</strong> implementation you build across CA1–CA3:</p>
<div class="tablewrap"><table>
<thead><tr><th>Kobo Stage (Slide 6)</th><th>Built In</th><th>What It Does</th><th>Difference from Full 6-Phase Compiler</th></tr></thead>
<tbody>
<tr><td><strong>Scanner</strong></td><td>CA1</td><td>Cuts source text into tokens (<code>--tokens</code>)</td><td>Matches Phase 1 (Lexical Analysis) directly.</td></tr>
<tr><td><strong>Parser</strong></td><td>CA2</td><td>Turns tokens into an Abstract Syntax Tree (<code>--ast</code>)</td><td>Matches Phase 2 (Syntax Analysis) via recursive descent.</td></tr>
<tr><td><strong>Resolver</strong></td><td>CA3</td><td>Ties every local name to its lexical <code>depth</code> and <code>slot</code></td><td>Lightweight static name-binding pass; reports <strong>no errors</strong>.</td></tr>
<tr><td><strong>Interpreter</strong></td><td>CA3</td><td>Walks the AST and executes the program directly</td><td><strong>No static type-checking pass</strong> (checks types at run time, Slide 29); <strong>no optimisation pass</strong> (Slide 31); <strong>no target code generation / registers</strong> (Slide 32); <strong>no closures</strong> (Slide 47 / Spec Sec 4.3).</td></tr>
</tbody></table></div>

<h4>6. Optimisation Objectives (Slide 31 &amp; Review Q5, Slide 40)</h4>
<p>Code optimisation means making the target program <em>better</em>, never literally <em>optimal</em> (finding the mathematically optimal program for arbitrary code is unsolvable). Besides <strong>faster execution</strong>, the two other standard optimisation objectives named in Lesson 01 Slide 40/43 are: <strong>shorter code</strong> (smaller memory footprint) and <strong>code that consumes less power</strong> (critical for mobile/embedded devices).</p>`
    },
    {
      h: 'Worked example 1 (simple): tracing position = initial + rate * 60 through all six phases',
      html: `<p>Lesson 01 Slides 23–32 trace one classic statement all the way down the pipeline: <code>position = initial + rate * 60</code> (where <code>position</code>, <code>initial</code>, and <code>rate</code> are floats and <code>60</code> is an integer literal).</p>
<ol class="steps">
  <li><strong>Lexical Analysis (Slide 24–25):</strong> Cuts the character stream into tokens and inserts identifiers into the symbol table:<br>
  <code>&lt;id, 1&gt; &lt;=&gt; &lt;id, 2&gt; &lt;+&gt; &lt;id, 3&gt; &lt;*&gt; &lt;number, 60&gt;</code><br>
  Symbol table rows: <code>1: position</code>, <code>2: initial</code>, <code>3: rate</code> (each initially "identifier · type to be determined").</li>
  <li><strong>Syntax Analysis (Slide 28):</strong> Parses tokens into a syntax tree respecting operator precedence (<code>*</code> sits below <code>+</code>, so <code>rate * 60</code> is evaluated before adding <code>initial</code>):
  <div class="diagram">        =
       / \\
  &lt;id,1&gt;  +
         / \\
    &lt;id,2&gt;  *
           / \\
      &lt;id,3&gt;  60</div></li>
  <li><strong>Semantic Analysis (Slide 29):</strong> Checks types against the symbol table. Sees <code>rate</code> is <code>float</code> and <code>60</code> is <code>int</code>; <code>float * int</code> is not directly defined, so it mutates the tree into an <strong>annotated tree</strong> by inserting an explicit coercion node <code>inttofloat(60)</code>.</li>
  <li><strong>Intermediate Code Generation (Slide 30):</strong> Linearises the annotated tree into <strong>three-address code</strong> (≤ 1 operator per line, compiler temporaries <code>t1..t3</code>):
  <pre><code>t1 = inttofloat(60)
t2 = id3 * t1
t3 = id2 + t2
id1 = t3</code></pre></li>
  <li><strong>Code Optimisation (Slide 31):</strong> Folds the constant conversion <code>inttofloat(60)</code> to <code>60.0</code> at compile time (constant folding) and eliminates redundant temporaries <code>t2</code> and <code>t3</code> (4 instructions → 2):
  <pre><code>t1 = id3 * 60.0
id1 = id2 + t1</code></pre></li>
  <li><strong>Code Generation (Slide 32):</strong> Selects machine instructions and allocates registers (<code>R1, R2</code>; <code>#60.0</code> denotes an immediate float constant):
  <pre><code>LDF  R2, id3
MULF R2, R2, #60.0
LDF  R1, id2
ADDF R1, R1, R2
STF  id1, R1</code></pre></li>
</ol>`
    },
    {
      h: 'Worked example 2 (exam level): symbol-table byte sizing, token counting & error-phase diagnosis',
      html: `<h4>Part A — Symbol Table Record Layout (Lesson 01, Slide 27)</h4>
<p>Given two C declarations: Line 1: <code>int count;</code> and Line 2: <code>char x[] = "TAIWO AMOO";</code>, construct the symbol table entries.</p>
<div class="tablewrap"><table>
<thead><tr><th>Name</th><th>Type</th><th>Size (bytes)</th><th>Dimension</th><th>Declared</th><th>Used</th><th>Address</th></tr></thead>
<tbody>
<tr><td><code>count</code></td><td><code>int</code></td><td>4</td><td>0</td><td>line 1</td><td>--</td><td>--</td></tr>
<tr><td><code>x</code></td><td><code>char</code></td><td><strong>11</strong></td><td>1</td><td>line 2</td><td>--</td><td>--</td></tr>
</tbody></table></div>
<p><strong>Why Size(x) = 11 and not 10:</strong> <code>"TAIWO AMOO"</code> has 5 + 1 (space) + 4 = 10 visible characters, <em>plus</em> the hidden NUL terminator byte (<code>\\0</code>) that terminates every C string, giving <code>10 + 1 = 11</code> bytes. Dimension is <code>1</code> because <code>x[]</code> is a 1-D array, while scalar <code>count</code> has dimension <code>0</code>.</p>

<h4>Part B — Token Counting a Post-Preprocessor C Program (Slides 33–34)</h4>
<p>Count every token in:</p>
<pre><code>int main()
{
    int x,a=2,b=3,c=5;
    x = a+b*c;
    printf("The value of x is %d",x);
    return 0;
}</code></pre>
<ul>
  <li>Line 1: <code>int</code>, <code>main</code>, <code>(</code>, <code>)</code> → <strong>4</strong></li>
  <li>Line 2: <code>{</code> → <strong>1</strong></li>
  <li>Line 3: <code>int</code>, <code>x</code>, <code>,</code>, <code>a</code>, <code>=</code>, <code>2</code>, <code>,</code>, <code>b</code>, <code>=</code>, <code>3</code>, <code>,</code>, <code>c</code>, <code>=</code>, <code>5</code>, <code>;</code> → <strong>15</strong></li>
  <li>Line 4: <code>x</code>, <code>=</code>, <code>a</code>, <code>+</code>, <code>b</code>, <code>*</code>, <code>c</code>, <code>;</code> → <strong>8</strong></li>
  <li>Line 5: <code>printf</code>, <code>(</code>, <code>"The value of x is %d"</code>, <code>,</code>, <code>x</code>, <code>)</code>, <code>;</code> → <strong>7</strong> (the entire string literal counts as <strong>1</strong> token regardless of words inside it!)</li>
  <li>Line 6: <code>return</code>, <code>0</code>, <code>;</code> → <strong>3</strong></li>
  <li>Line 7: <code>}</code> → <strong>1</strong></li>
</ul>
<div class="ok"><strong>Total:</strong> 4 + 1 + 15 + 8 + 7 + 3 + 1 = <strong>39 tokens</strong>. Whitespace and newlines are separators, never tokens.</div>

<h4>Part C — The Classic Phase-Classification Trap (Slides 48–49)</h4>
<p>Consider the broken Kobo/Lox snippet on Slides 48–49:</p>
<pre><code>1  // break it on purpose
2  print "this line is fine";
3  print 2 + ;
4  var 123bad = "no";</code></pre>
<p><strong>Output:</strong><br>
<code>[line 3] Error at ';': Expect expression.</code><br>
<code>[line 4] Error at '123': Expect variable name.</code><br>
<code>exit code 65</code> (nothing executes—not even line 2!).</p>
<p><strong>Why BOTH line 3 AND line 4 are SYNTAX errors (not lexical!):</strong> On line 3, every individual token (<code>print</code>, <code>2</code>, <code>+</code>, <code>;</code>) is lexically valid; the order violates the grammar. On line 4, students overwhelmingly misclassify <code>123bad</code> as a lexical error! In Kobo (and Lox), the scanner happily cuts <code>123</code> as a valid <code>NUMBER</code> token and <code>bad</code> as a valid <code>IDENTIFIER</code> token. It is the <strong>parser (syntax analysis)</strong> that expects an <code>IDENTIFIER</code> after <code>var</code> and rejects <code>123</code>! Compare that with <code>print 3 @ 4;</code> (lexical error: <code>@</code> starts no token) and <code>print "a" - 1;</code> (semantic/runtime error: legal tokens and legal tree, illegal operand types).</p>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Calling <code>var 123bad = "no";</code> or <code>var 1x = 2;</code> a lexical error in Kobo.</strong> Because Kobo has no whitespace requirement between tokens, the scanner splits <code>1x</code> into <code>NUMBER '1'</code> + <code>IDENTIFIER 'x'</code>. The <strong>parser</strong> rejects <code>1</code> with <code>Expect variable name.</code> (Exit 65). (Contrast with Java/C exam Q1 where an invalid identifier pattern may be flagged in a DFA!)</li>
  <li><strong>Counting words inside a string literal as separate tokens.</strong> <code>"The value of x is %d"</code> is ONE token, no matter how many spaces or words it contains.</li>
  <li><strong>Forgetting the NUL byte in C string symbol-table size.</strong> <code>char x[] = "TAIWO AMOO";</code> takes 11 bytes, not 10.</li>
  <li><strong>Thinking "optimisation" produces the mathematically optimal program.</strong> Slide 31 explicitly notes finding the optimal program is unsolvable; optimisation produces a <em>better</em> (faster, smaller, lower-power) equivalent program.</li>
  <li><strong>Confusing AST with Parse Tree (Concrete Syntax Tree).</strong> Slide 39/43: the <strong>AST</strong> keeps the meaning and drops syntactic noise (chain rules like <code>E → T → F</code> and punctuation); the <strong>parse tree / CST</strong> records every grammar production fired.</li>
  <li><strong>Assuming Kobo executes line 2 before failing on line 3's syntax error.</strong> In Kobo, a scan or parse error prevents the entire program from running (exit 65, zero stdout). Only a <em>runtime</em> error (exit 70) prints earlier lines before aborting.</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>Topic C1 is the roadmap for the entire course. Phase 1 (Lexical Analysis) expands into Topics <strong>C2–C4</strong> (Tokens, Regular Expressions, NFAs, Subset Construction, DFA Minimisation, and Kobo's CA1 Scanner). Phase 2 (Syntax Analysis) expands into Topics <strong>C5–C8</strong> (CFGs, Ambiguity, Left Recursion/Factoring, LL(1), CA2 Parser, Shift-Reduce, Operator Precedence, and LR/SLR/CLR/LALR). Phase 3 (Semantic Analysis &amp; Symbol Table) expands into Topic <strong>C9</strong> (Scope, Types, Attributes, and Kobo's CA3 Resolver &amp; Interpreter). Note that Phases 4–6 (TAC/Quadruples, Optimisation, Code Generation — old Lesson 11) were removed from the Dec 3 portal syllabus, so only the high-level definitions from Lesson 01 remain examinable.</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p>Expect short-answer and MCQ-style subparts testing: (1) drawing and labelling all six compiler phases plus the symbol table and error handler; (2) the <strong>m + n vs m × n</strong> IR argument; (3) comparing compiler, interpreter, and hybrid/JIT (especially why Java starts slow and speeds up); (4) classifying a one-line Kobo/C program as Lexical, Syntactic, Semantic/Runtime, or Logical—with Kobo exit codes (<code>0</code>, <code>65</code>, <code>70</code>); (5) tracing <code>position = initial + rate * 60</code> through the six phases; and (6) counting tokens accurately (remembering comments/whitespace produce 0 tokens, and a string literal is 1 token).</p>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'Why does splitting a compiler into a front end and a back end separated by an Intermediate Representation (IR) save engineering effort?',
      a: `<p>The front end performs <strong>analysis</strong> (lexical, syntax, semantic analysis → IR) and depends only on the source language, knowing nothing about the target CPU. The back end performs <strong>synthesis</strong> (optimisation and code generation from IR → target code) and depends only on the target machine, knowing nothing about the source language. To support <em>m</em> languages across <em>n</em> target machines without an IR requires <code>m × n</code> separate compilers; with a shared IR it requires only <code>m + n</code> independent components (<em>m</em> front ends plus <em>n</em> back ends).</p>`
    },
    {
      kind: 'Understanding',
      q: 'What are the exact differences between a compiler, an interpreter, and a hybrid/JIT implementation, and why does a Java program start slowly then speed up?',
      a: `<p>A <strong>compiler</strong> analyses and translates the entire source program offline into a target executable before running it (faster runtime, errors caught upfront, harder runtime diagnostics). An <strong>interpreter</strong> executes source statements directly against input without generating target code (slower because analysis repeats every run, errors surface only when reached, clearer source-level error messages). A <strong>hybrid</strong> system like Java compiles <code>.java</code> into intermediate <code>.class</code> bytecode via <code>javac</code>; the JVM initially interprets that bytecode (slow startup) and uses a <strong>JIT compiler</strong> to compile hot, frequently executed paths into native machine code while running, causing execution to speed up.</p>`
    },
    {
      kind: 'Application',
      q: 'Classify the error in each of these Kobo lines by phase (Lexical, Syntactic, Semantic/Runtime, or Logical) and state the Kobo exit code: (a) print 3 @ 4; (b) var 1x = 2; (c) print "a" - 1; (d) var sum = 2 - 3; // meant to add.',
      a: `<p><strong>(a) Lexical error (exit 65):</strong> <code>@</code> begins no token in Kobo, so the scanner reports <code>[line 1] Error: Character is not part of any token.</code><br><strong>(b) Syntactic error (exit 65):</strong> The scanner legally splits <code>1x</code> into <code>NUMBER '1'</code> and <code>IDENTIFIER 'x'</code>; the parser expects an identifier after <code>var</code> and reports <code>[line 1] Error at '1': Expect variable name.</code><br><strong>(c) Semantic / Runtime error (exit 70):</strong> Tokens and syntax tree are both valid, but Kobo checks types at runtime and rejects subtracting a number from a string (<code>[line 1] Runtime error: Operands must be numbers.</code>).<br><strong>(d) Logical error (exit 0):</strong> The program is lexically, syntactically, and semantically valid; the compiler cannot know the programmer's intent.</p>`
    },
    {
      kind: 'Application',
      q: 'How do Kobo\'s four CA stages (Scanner, Parser, Resolver, Interpreter) differ from the classical six-phase native compiler shown in Lesson 01?',
      a: `<p>Kobo's <strong>Scanner (CA1)</strong> corresponds directly to Phase 1 (Lexical Analysis) and its <strong>Parser (CA2)</strong> corresponds to Phase 2 (Syntax Analysis), producing an AST. However, Kobo diverges sharply after parsing: its <strong>Resolver (CA3)</strong> only resolves lexical local variable bindings (recording <code>depth</code> and <code>slot</code>) and reports zero errors; Kobo has <strong>no static type-checking pass</strong> (types are checked at runtime by the interpreter), <strong>no code optimisation phase</strong> (the interpreter walks the AST as built), and <strong>no target code generation or register allocation</strong> (it interprets the tree instead of emitting machine instructions).</p>`
    },
    {
      kind: 'Exam style',
      marks: 6,
      q: 'Trace the statement position = initial + rate * 60 through all six compiler phases, assuming position, initial, and rate are floating-point variables.',
      a: `<p><strong>1. Lexical Analysis:</strong> Emits <code>&lt;id,1&gt; &lt;=&gt; &lt;id,2&gt; &lt;+&gt; &lt;id,3&gt; &lt;*&gt; &lt;number,60&gt;</code> and inserts <code>position</code>, <code>initial</code>, <code>rate</code> into symbol table rows 1–3.<br><strong>2. Syntax Analysis:</strong> Builds a syntax tree with <code>=</code> at root, <code>&lt;id,1&gt;</code> on left, and <code>+</code> on right whose right child is <code>&lt;id,3&gt; * 60</code> (capturing higher precedence of <code>*</code>).<br><strong>3. Semantic Analysis:</strong> Detects <code>float * int</code> mismatch and inserts an explicit <code>inttofloat</code> conversion node above <code>60</code> to produce an annotated tree.<br><strong>4. Intermediate Code Gen (TAC):</strong> <code>t1 = inttofloat(60)</code>; <code>t2 = id3 * t1</code>; <code>t3 = id2 + t2</code>; <code>id1 = t3</code>.<br><strong>5. Code Optimisation:</strong> Constant-folds <code>inttofloat(60)</code> to <code>60.0</code> and eliminates extra temporaries: <code>t1 = id3 * 60.0</code>; <code>id1 = id2 + t1</code>.<br><strong>6. Code Generation:</strong> Emits register-allocated assembly: <code>LDF R2, id3</code>; <code>MULF R2, R2, #60.0</code>; <code>LDF R1, id2</code>; <code>ADDF R1, R1, R2</code>; <code>STF id1, R1</code>.</p>`
    },
    {
      kind: 'Tricky',
      q: 'A student writes a Kobo program whose line 1 is print "hello"; and whose line 2 is print 2 + ;. Does "hello" appear on standard output before the error is printed? What if line 2 were instead print 1 / 0;?',
      a: `<p>For <code>print 2 + ;</code>, <strong>nothing appears on standard output</strong>. Line 2 is a <em>syntax error</em> (caught during parsing, before execution ever begins); Kobo prints <code>[line 2] Error at ';': Expect expression.</code> to standard error and exits with code <strong>65</strong> without running line 1. By contrast, if line 2 is <code>print 1 / 0;</code>, the whole program scans and parses cleanly, execution starts, line 1 prints <code>hello</code> to stdout, and then line 2 triggers a <em>runtime error</em> (<code>[line 2] Runtime error: Division by zero.</code> to stderr) and halts immediately with exit code <strong>70</strong>.</p>`
    }
  ]
},
{
  id: 'C2',
  title: 'Lexical Analysis, Tokens/Patterns/Lexemes, Regular Definitions & Kobo CA1 Scanner Code',
  short: 'Lexical & CA1',
  meta: 'Week 2 · Lesson 02 + CA1 Scanner Slides + Spec Sec 1 & 5.1',
  difficulty: 2,
  exam: 'Q1 Compulsory (20m) & Kobo Code',
  sections: [
    {
      kind: 'idea',
      html: `The <strong>scanner (lexical analyser)</strong> is the only phase that ever sees raw source characters. It discards whitespace and comments, groups characters into <strong>lexemes</strong> matching formal <strong>patterns</strong> (regular expressions/definitions), settles every boundary ambiguity by <strong>Longest Match</strong> and <strong>Keyword-beats-Identifier</strong>, and emits a stream of <strong>(token-name, attribute)</strong> pairs stamped with exact line numbers.`
    },
    {
      h: 'Why it exists',
      html: `<p>Parsers work on grammatical structure—statements, expressions, blocks—not raw ASCII bytes. Mixing whitespace skipping, comment stripping, multi-character operator recognition (<code>&lt;=</code> vs <code>&lt;</code>), and line-number tracking into a grammar would make the grammar massive, unreadable, and slow. Isolating lexical analysis as Phase 1 lets the parser treat every keyword, identifier, number, and operator as a single atomic symbol.</p>
<p>Lesson 02 Slide 5 also clarifies historical terminology: <strong>scanning</strong> originally meant grouping characters into chunks (<code>hello</code> is 5 letters belonging together), while <strong>lexing</strong> meant attaching a category/meaning (<code>IDENTIFIER</code>, row for <code>hello</code>). Since the 1980s, virtually every compiler—including Kobo—does both in a single pass; this course says <strong>scanner</strong> to mean both halves, and textbooks say <strong>lexer</strong> for the exact same stage.</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Imagine reading a handwritten receipt to enter it into an accounting spreadsheet. Before adding up subtotals (parsing), your eyes first sweep left-to-right across the ink, ignoring margins and margin doodles (whitespace and comments), grouping adjacent digits with a decimal point into a single price like <code>12.75</code> (a lexeme of token <code>NUMBER</code>), recognising printed headings like <code>TOTAL</code> (keywords), and tagging each item with its line number. If you see an illegible ink blot (<code>@</code>), you circle the line immediately without trying to balance the receipt.</p>`
    },
    {
      kind: 'def',
      h: 'Definitions (Lesson 02, Slides 4–23 & Spec Sec 1)',
      html: `<p><strong>Token (Slide 4, 7):</strong> "The category, plus an optional attribute. It is what the parser reads" — e.g., <code>NUMBER</code>, <code>IDENTIFIER</code>, <code>WHILE</code>. Emitted as a pair <code>(token-name, attribute-value)</code>. Keywords like <code>WHILE</code> need no attribute; <code>IDENTIFIER</code> carries its name/symbol-table pointer; <code>NUMBER</code> carries its numeric value. Kobo carries the category, exact lexeme, and line number on every token.</p>
<p><strong>Pattern (Slide 4):</strong> "The rule that says which pieces of text belong to that category" — e.g. <code>digit+ ( . digit+ )?</code>.</p>
<p><strong>Lexeme (Slide 4):</strong> "An actual run of characters in the source that matches the pattern" — e.g. <code>12.75</code>, <code>rate</code>, <code>while</code>. <em>Rule of thumb: One pattern, one token, many lexemes.</em></p>
<p><strong>Alphabet Σ, String, Length, ε, Language (Slide 12):</strong> An <strong>alphabet Σ</strong> is a finite set of symbols (e.g. <code>{a, b}</code> or ASCII). A <strong>string</strong> is a finite sequence of symbols from Σ. Its <strong>length |s|</strong> is the count of symbols; the <strong>empty string ε</strong> has <code>|ε| = 0</code>. A <strong>language</strong> is any set of strings over Σ.</p>
<p><strong>Regular Expression (Slide 14):</strong> <em>Basis:</em> <code>ε</code> denotes <code>{ε}</code>; any symbol <code>a ∈ Σ</code> denotes <code>{a}</code>. <em>Induction:</em> if <code>r</code> and <code>s</code> are REs, so are <code>r | s</code> (union), <code>r s</code> (concatenation), <code>r*</code> (Kleene closure, zero or more), and <code>(r)</code> (grouping). Precedence (tightest to loosest): <code>*</code> &gt; concatenation &gt; <code>|</code>. So <code>a|bc*</code> means <code>a | (b(c*))</code>.</p>
<p><strong>Regular Definition (Slide 19):</strong> A sequence of named regular expressions where each name is defined only in terms of symbols in Σ and <em>earlier</em> names (no recursion!).</p>
<p><strong>Two Disambiguation Rules (Slide 23):</strong> (1) <strong>Longest Match (Maximal Munch):</strong> consume the longest prefix matching any valid pattern (<code>printer</code> → one <code>IDENTIFIER</code>, not <code>PRINT</code> + <code>er</code>; <code>&gt;=</code> → one <code>GREATER_EQUAL</code>, not <code>GREATER</code> + <code>EQUAL</code>). (2) <strong>Keyword Beats Identifier:</strong> read the entire identifier word first, then look it up in a keyword table (<code>while</code> → <code>WHILE</code>; <code>whilst</code> → <code>IDENTIFIER</code>).</p>`
    },
    {
      h: 'How it works: Regular definitions, Kobo\'s 34 tokens & CA1 Scanner internals',
      html: `<h4>1. Regular Expression Shorthands &amp; Operations (Lesson 02, Slides 13–15)</h4>
<div class="tablewrap"><table>
<thead><tr><th>Notation</th><th>Meaning</th><th>Longhand / Notes</th></tr></thead>
<tbody>
<tr><td><code>L | D</code></td><td>Union (everything in either)</td><td>Some books write <code>+</code> for union; in PAU SEN 313, <code>|</code> is union and <code>+</code> is <em>always</em> positive closure!</td></tr>
<tr><td><code>L D</code></td><td>Concatenation (one from L then one from D)</td><td>Binds looser than <code>*</code>, tighter than <code>|</code>.</td></tr>
<tr><td><code>r*</code></td><td>Kleene closure (zero or more)</td><td>Includes <code>ε</code>. Binds tightest.</td></tr>
<tr><td><code>r+</code></td><td>Positive closure (one or more)</td><td><code>r r*</code> — excludes <code>ε</code> unless <code>ε ∈ L(r)</code>.</td></tr>
<tr><td><code>r?</code></td><td>Zero or one (optional)</td><td><code>r | ε</code></td></tr>
<tr><td><code>[abc]</code>, <code>[a-z]</code></td><td>Character class / range</td><td><code>a | b | c</code>, <code>a | b | … | z</code></td></tr>
<tr><td><code>[^a]</code></td><td>Complement class</td><td>Any symbol in <code>Σ − {a}</code></td></tr>
<tr><td><code>L²</code></td><td>Exponent (exactly two)</td><td><code>L L</code></td></tr>
</tbody></table></div>

<h4>2. Kobo's Regular Definitions &amp; 34 Token Types (Lesson 02 Slides 8, 20; Spec Sec 1.2–1.5)</h4>
<pre><code>digit      -&gt; [0-9]
letter     -&gt; [A-Za-z_]
number     -&gt; digit+ ( . digit+ )?
identifier -&gt; letter ( letter | digit )*
string     -&gt; " [^"]* "
comment    -&gt; // [^\n]*
whitespace -&gt; ( ' ' | \t | \r | \n )+</code></pre>
<div class="tablewrap"><table>
<thead><tr><th>Group (Total = 34)</th><th>Token Type Names (printed by <code>--tokens</code>)</th><th>Source Lexemes</th></tr></thead>
<tbody>
<tr><td><strong>Punctuation (6)</strong></td><td><code>LPAREN RPAREN LBRACE RBRACE COMMA SEMICOLON</code></td><td><code>( ) { } , ;</code></td></tr>
<tr><td><strong>Arithmetic (4)</strong></td><td><code>PLUS MINUS STAR SLASH</code></td><td><code>+ - * /</code></td></tr>
<tr><td><strong>Equality &amp; Comp (6)</strong></td><td><code>BANG_EQUAL EQUAL_EQUAL GREATER GREATER_EQUAL LESS LESS_EQUAL</code></td><td><code>!= == &gt; &gt;= &lt; &lt;=</code></td></tr>
<tr><td><strong>Negation &amp; Assign (2)</strong></td><td><code>BANG EQUAL</code></td><td><code>! =</code></td></tr>
<tr><td><strong>Literals (3)</strong></td><td><code>IDENTIFIER STRING NUMBER</code></td><td>names, <code>"…"</code>, numbers</td></tr>
<tr><td><strong>Keywords (12)</strong></td><td><code>AND ELSE FALSE FUN IF NIL OR PRINT RETURN TRUE VAR WHILE</code></td><td><code>and else false fun if nil or print return true var while</code></td></tr>
<tr><td><strong>End (1)</strong></td><td><code>EOF</code></td><td><code>''</code> (empty lexeme)</td></tr>
</tbody></table></div>
<p><strong>Why each keyword gets its own token type (Slide 9 &amp; Spec Sec 1.2):</strong> Instead of one coarse <code>KEYWORD</code> type with an attribute, Kobo gives each of the 12 keywords its own enum variant. In CA2, <code>statement_inner()</code> decides what statement to parse by checking <em>one</em> token kind (seeing <code>WHILE</code> is the entire decision), instead of asking two questions ("is it a KEYWORD, and if so, which word?").</p>

<h4>3. Kobo CA1 Scanner Code Architecture (CA1 Slides 4–30)</h4>
<p>In <code>src/scanner.rs</code>, the scanner stores <strong>6 fields</strong> (4 state + 2 output) and scans with <strong>two cursors</strong> (<code>start</code> and <code>current</code>) over <code>src: Vec&lt;char&gt;</code>:</p>
<pre><code>struct Scanner {
    src:     Vec&lt;char&gt;,   // whole file as chars (1-char indexing)
    start:   usize,       // index where current lexeme began
    current: usize,       // index of next unread char
    line:    usize,       // current line number (1-based)
    tokens:  Vec&lt;Token&gt;,  // accumulated tokens
    errors:  Vec&lt;String&gt;, // accumulated error messages
}</code></pre>
<p>At the start of every loop iteration in <code>run()</code>, <code>self.start = self.current;</code> resets the lexeme anchor so the matched lexeme is always simply <code>self.src[self.start..self.current]</code>. No separate string buffer is needed!</p>
<ul>
  <li><strong>Helper functions (CA1 Slides 6–8):</strong> <code>at_end()</code> checks <code>current &gt;= src.len()</code>; <code>advance()</code> returns <code>src[current]</code> and increments <code>current</code>; <code>peek()</code> returns <code>src[current]</code> or <code>'\\0'</code> without moving; <code>peek_next()</code> returns <code>src[current + 1]</code> or <code>'\\0'</code> without moving; <code>matches(c)</code> conditionally consumes <code>c</code> (used for 1-char lookahead on <code>!= == &gt;= &lt;= //</code>); <code>add(kind)</code> pushes a <code>Token</code> with <code>src[start..current]</code> and <code>self.line</code>; <code>error(line, msg)</code> pushes <code>[line N] Error: msg</code> and lets scanning continue so <em>every</em> lexical error in the file is collected!</li>
  <li><strong>Why 2-character lookahead (<code>peek()</code> + <code>peek_next()</code>) is mandatory for numbers (CA1 Slides 17–19, Spec 1.4):</strong> Kobo's number pattern is <code>digit+ ( . digit+ )?</code> and Kobo has <strong>no <code>DOT</code> token</strong>. In <code>number()</code>:
  <pre><code>if self.peek() == '.' &amp;&amp; self.peek_next().is_ascii_digit() {
    self.advance(); // consume '.'
    while self.peek().is_ascii_digit() { self.advance(); }
}</code></pre>
  Without <code>peek_next()</code>, seeing <code>5.</code> or <code>5.foo</code> would greedily consume the dot into state 2 (a non-accepting state!). With <code>peek_next()</code>, <code>5.</code> emits <code>NUMBER '5'</code> and leaves <code>.</code> for the next pass, which immediately triggers <code>[line 1] Error: Character is not part of any token.</code> Similarly, <code>.5</code> fails immediately on <code>.</code>, and <code>1e308</code> scans as <code>NUMBER '1'</code> followed by <code>IDENTIFIER 'e308'</code> (Kobo has no exponent notation!).</li>
  <li><strong>Why the comment loop does NOT consume <code>'\\n'</code> (CA1 Slide 14):</strong> On <code>//</code>, the scanner runs <code>while !self.at_end() &amp;&amp; self.peek() != '\\n' { self.advance(); }</code>. Stopping <em>before</em> the newline lets the next iteration of <code>scan_token()</code> hit the <code>'\\n' =&gt; self.line += 1</code> arm so line numbers stay accurate!</li>
  <li><strong>Multi-line strings vs unterminated strings (CA1 Slides 20–23, Spec 1.5 &amp; 6.1):</strong> <code>string()</code> saves <code>let opened = self.line;</code> before its loop, increments <code>self.line</code> on every embedded <code>'\\n'</code>, and has <strong>no escape sequences</strong> (<code>\\n</code> inside source quotes is literally two characters: backslash + <code>n</code>). If closed cleanly, <code>add(TokenType::Str)</code> stamps the token with the <strong>closing line</strong> (and keeps the surrounding quotes in the lexeme; <code>--tokens</code> escapes real newlines as <code>\\n</code> so every token prints on one line). If <code>at_end()</code> is reached first, it calls <code>self.error(opened, "String is never closed.")</code> at the <strong>opening line</strong> and adds no token.</li>
  <li><strong>The EOF line-number rule (CA1 Slides 9 &amp; 27, Spec 6.1):</strong> After the main loop ends, <code>run()</code> sets:
  <pre><code>self.line = match self.tokens.last() {
    Some(last) =&gt; last.line,
    None =&gt; 1,
};
self.add(TokenType::Eof);</code></pre>
  Thus <code>EOF</code> carries the line of the <strong>last real token</strong> (ignoring trailing blank lines or trailing comments left by an editor), or <strong>line 1</strong> if the file has no tokens at all (empty or comments-only).</li>
  <li><strong>The ONLY two scan errors (Spec Sec 5.1, CA1 Slide 26):</strong>
    <ol>
      <li><code>[line N] Error: Character is not part of any token.</code></li>
      <li><code>[line N] Error: String is never closed.</code></li>
    </ol>
    Both go to <strong>stderr</strong>, exit code <strong>65</strong>. If scanning finds any error, <code>--tokens</code> prints nothing to stdout and the compiler stops without parsing!</li>
</ul>
<div class="ext"><span class="tag">Outside slides</span> Classic compiler textbooks (Aho et al., Dragon Book Ch. 3.2) also describe <strong>input buffering with sentinel pairs</strong> (two half-buffers terminated by an <code>EOF</code> sentinel) to minimise OS read syscalls and avoid two boundary checks per character. Kobo loads the whole file into <code>Vec&lt;char&gt;</code> in memory and checks <code>at_end()</code> instead, which is simpler for small source files.</div>`
    },
    {
      h: 'Worked example 1 (simple): tracing Kobo\'s scanner on n >= 12 and multi-line strings',
      html: `<p><strong>Part A — Trace from CA1 Slide 30 on <code>n &gt;= 12</code> (7 chars, indices 0..6):</strong></p>
<div class="tablewrap"><table>
<thead><tr><th>Pass</th><th><code>start</code></th><th><code>scan_token</code> reads</th><th>Action &amp; Token Emitted</th><th><code>current</code> after</th></tr></thead>
<tbody>
<tr><td>1</td><td>0</td><td><code>'n'</code></td><td>Letter → <code>identifier()</code> peeks <code>' '</code>, stops; lookup fails → <code>IDENTIFIER 'n'</code></td><td>1</td></tr>
<tr><td>2</td><td>1</td><td><code>' '</code></td><td>Whitespace arm <code>{}</code> → ignored</td><td>2</td></tr>
<tr><td>3</td><td>2</td><td><code>'&gt;'</code></td><td><code>matches('=')</code> consumes <code>'='</code> (longest match) → <code>GREATER_EQUAL '&gt;='</code></td><td>4</td></tr>
<tr><td>4</td><td>4</td><td><code>' '</code></td><td>Whitespace arm <code>{}</code> → ignored</td><td>5</td></tr>
<tr><td>5</td><td>5</td><td><code>'1'</code></td><td>Digit → <code>number()</code> consumes <code>'2'</code>, <code>peek()</code> is <code>'\\0'</code> → <code>NUMBER '12'</code></td><td>7</td></tr>
<tr><td>end</td><td>7</td><td>—</td><td><code>at_end()</code> true; <code>run()</code> sets line to last token's line (1) → <code>EOF ''</code></td><td>7</td></tr>
</tbody></table></div>

<p><strong>Part B — Multi-line string &amp; EOF rule (Lesson 02 Slides 22, 34–36):</strong></p>
<pre><code>1  // count up
2  var s = "one
3  two";
4  // trailing comment
5</code></pre>
<p>Exact <code>kobo --tokens</code> output:</p>
<pre><code>[line 2] VAR 'var'
[line 2] IDENTIFIER 's'
[line 2] EQUAL '='
[line 3] STRING '"one\ntwo"'
[line 3] SEMICOLON ';'
[line 3] EOF ''</code></pre>
<p>Notice three exam-critical facts: (1) line 1 comment emits nothing; (2) the string opened on line 2 and closed on line 3 is stamped <code>[line 3]</code> with its embedded newline rendered as <code>\\n</code>; (3) <code>EOF</code> carries <code>[line 3]</code> (line of last real token <code>;</code>), NOT line 4 or 5!</p>`
    },
    {
      h: 'Worked example 2 (exam level): tricky regular definitions & designing a Q1 multi-token scanner DFA',
      html: `<h4>Part A — Tricky Regular Expressions &amp; Regular Definitions (Lesson 02 Drills 2–3 &amp; Past Exams)</h4>
<ol class="steps">
  <li><strong>Every <code>a</code> is immediately followed by a <code>b</code> over <code>{a, b}</code> (Lesson 02 Slide 29):</strong> Think about what <em>can</em> appear—either a standalone <code>b</code> or an inseparable pair <code>ab</code>: <code>(b | ab)*</code>. Test: <code>ε</code> ✓, <code>b</code> ✓, <code>abbab</code> ✓, <code>a</code> ✗, <code>aab</code> ✗. (Same pattern for LMS Test 2 Q13 "every 1 followed by 0": <code>(0 | 10)*</code>.)</li>
  <li><strong>Identifier that may NOT end in an underscore (Lesson 02 Slide 31, with <code>letter → [A-Za-z]</code>, <code>digit → [0-9]</code>):</strong><br>
  <code>id → ( letter | _ ) ( letter | digit | _ )* ( letter | digit ) | letter</code><br>
  <em>Why the second alternative <code>| letter</code> is essential:</em> without it, a 1-character identifier like <code>n</code> would fail because the first branch forces length ≥ 2! (And <code>_</code> alone is rightly excluded because it ends in <code>_</code>.)</li>
  <li><strong>Strings over <code>{a, b}</code> with EXACTLY ONE occurrence of substring <code>aaa</code> (2025 Exam Q2(b)):</strong><br>
  A naive attempt like <code>(a|b)* aaa (a|b)*</code> fails because it allows <code>aaaa</code> (which contains <em>two</em> overlapping occurrences of <code>aaa</code>!) and <code>aaabaaa</code>. Every run of <code>a</code>s before <code>aaa</code> must have length ≤ 2 and be separated from <code>aaa</code> by a <code>b</code>; every run after <code>aaa</code> must start with <code>b</code> and have ≤ 2 <code>a</code>s:<br>
  <code>(b | ab | aab)* aaa (b | ba | baa)*</code><br>
  Verify: <code>aaa</code> ✓, <code>aabaaabaa</code> ✓, <code>aaaa</code> ✗ (prefix cannot end in <code>a</code>), <code>aaabaaa</code> ✗ (suffix has no <code>aaa</code>).</li>
  <li><strong>Strings over <code>{0, 1}</code> with EXACTLY TWO <code>1</code>s (LMS Test 1 Q10):</strong> <code>0* 1 0* 1 0*</code> (NOT <code>(0|1)*1(0|1)*1(0|1)*</code>, which means <em>at least</em> two 1s!).</li>
</ol>

<h4>Part B — Designing a Whole-Scanner DFA (CA1 Slide 29 &amp; Exam Q1 Strategy)</h4>
<p>In Exam Q1 (20 marks), you are given a short C or Java program and asked to draw the single scanner DFA recognising every token while stripping comments and preprocessor directives. Structure it cleanly from start state <code>q₀</code> with one branch per disjoint starting character class:</p>
<div class="diagram">                    ┌── space, \t, \r, \n ──┐ (loop on q0, no token)
                    ▼                       │
                ┌───────┐                   │
      start ───►│  q0   ├───────────────────┘
                └───┬───┘
       ┌────────────┼────────────┬──────────────┬─────────────┬──────────────┐
       │ /          │ #          │ letter / _   │ digit       │ "            │ ( ) { } , ; = &amp;
       ▼            ▼            ▼              ▼             ▼              ▼
    ┌─────┐      ┌─────┐     ┌───────┐      ┌───────┐     ┌───────┐      ┌────────┐
    │q_sl*│      │q_pre│     │ q_id* │◄─┐   │q_num* │◄─┐  │ q_str │◄─┐   │q_punct*│
    │SLASH│      └──┬──┘     │ID/KW  │  │   │NUMBER │  │  └───┬───┘  │   │/q_op*  │
    └──┬──┘         │ ≠\n    └───┬───┘  │   └───┬───┘  │      │ ≠"   │   └────────┘
       │ /          └──┘         └──────┘       └──────┘      └──────┘
       ▼            │ \n       [A-Za-z0-9_]     [0-9]         │ "
    ┌──────┐        └──► q0 (stripped!)                       ▼
    │q_comm│◄─┐                                           ┌────────┐
    └──┬───┘  │ ≠\n                                       │q_str_f*│
       └──────┘                                           │STRING  │
       │ \n                                               └────────┘
       └──► q0 (comment stripped, no token emitted!)</div>
<p>Always list every accepting state (<code>*</code>) and the exact token category it emits (plus the keyword table lookup on <code>q_id*</code>) — that directly answers Exam Q1(a)(ii) and (iii) for full marks!</p>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Matching keywords while reading characters.</strong> If you match <code>print</code> as soon as you read <code>t</code>, then <code>printer</code> wrongly scans as <code>PRINT</code> + <code>IDENTIFIER 'er'</code>. Always scan the full identifier first (Longest Match), then look up the word in the keyword table.</li>
  <li><strong>Reporting an unterminated string at the end of the file.</strong> A closed multi-line string is stamped with its <em>closing</em> line, but an <em>unterminated</em> string MUST be reported at the line where it <strong>opened</strong> (<code>opened</code>), because it has no closing line!</li>
  <li><strong>Thinking <code>\\n</code> in a Kobo string is a newline escape.</strong> Spec Sec 1.5: Kobo has <em>no escape sequences</em>; <code>"a\\nb"</code> contains 4 characters (<code>a</code>, <code>\\</code>, <code>n</code>, <code>b</code>). Only <code>--tokens</code>/<code>--ast</code> printing renders real multi-line newlines as <code>\\n</code>.</li>
  <li><strong>Forgetting <code>ε</code> in "at most k" regexes.</strong> "Strings of length at most 2" is <code>ε | (a|b) | (a|b)(a|b)</code> — leaving out <code>ε</code> misses the length-0 string!</li>
  <li><strong>Allowing <code>5.</code> or <code>.5</code> or <code>1e5</code> as Kobo numbers.</strong> In Kobo, <code>digit+ ( . digit+ )?</code> demands digits on both sides of <code>.</code> and forbids exponents. <code>5.</code> scans <code>5</code> then errors on <code>.</code>; <code>1e5</code> scans <code>1</code> then <code>IDENTIFIER 'e5'</code>.</li>
  <li><strong>Stamping <code>EOF</code> on the last blank line of the file.</strong> <code>EOF</code> takes the line of the <em>last real token</em> (or <code>1</code> if no tokens exist), so trailing newlines never change token line numbers.</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>Regular expressions from C2 are purely descriptive—they specify <em>what</em> a token looks like, not <em>how</em> a computer recognises it. Topics <strong>C3 and C4</strong> complete the mechanical compiler-generator pipeline from Lesson 03 Slide 3: <code>Regex → Thompson NFA → Subset-Construction DFA → Minimal DFA → Code</code>. Meanwhile, the 34 token types emitted by Kobo's CA1 scanner become the terminal alphabet <code>T</code> consumed by Kobo's CA2 recursive-descent parser in <strong>C5–C6</strong>.</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p><strong>Question 1 (Compulsory, 20 marks)</strong> in both past papers tests lexical DFA design + tokenisation of a C or Java program (stripping <code>//</code> comments and <code>#include</code> headers, listing accepting states, and itemising tokens). You should also expect short questions on: (1) defining <em>token</em>, <em>pattern</em>, and <em>lexeme</em> with examples; (2) writing tricky regexes / regular definitions (e.g. exact counts, "every a followed by b", "exactly one aaa", "identifier not ending in _"); (3) counting Kobo tokens (watch carefully whether the question says <em>including</em> or <em>excluding</em> <code>EOF</code>!); and (4) explaining Kobo CA1 scanner design choices (<code>peek_next()</code> on <code>5.</code>, keyword table lookup, comment loop leaving <code>\\n</code>, multi-line vs unterminated string lines, and the exact two Section 5.1 scan errors).</p>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'Distinguish carefully between a token, a pattern, and a lexeme, giving one concrete Kobo example for each.',
      a: `<p>A <strong>token</strong> is the abstract lexical category (plus optional attribute) read by the parser, e.g. <code>NUMBER</code> or <code>IDENTIFIER</code>. A <strong>pattern</strong> is the formal rule—typically a regular expression or regular definition—describing all strings belonging to that category, e.g. <code>digit+ ( . digit+ )?</code>. A <strong>lexeme</strong> is the actual concrete sequence of characters in the source file that matched the pattern, e.g. <code>12.75</code>. In short: one pattern defines one token category, which matches many possible lexemes.</p>`
    },
    {
      kind: 'Understanding',
      q: 'Why does Kobo give each of its 12 keywords its own token type (WHILE, VAR, PRINT, etc.) instead of a single KEYWORD token type with the word as an attribute?',
      a: `<p>This choice directly simplifies the recursive-descent parser (Spec Sec 1.2, Lesson 02 Slide 9). In <code>statement_inner()</code> and <code>declaration()</code>, the parser chooses which grammar rule to enter by inspecting a single <code>TokenType</code>—seeing <code>TokenType::While</code> immediately dispatches to <code>while_statement()</code>. With a single <code>KEYWORD</code> type, the parser would have to ask two questions at every branch: first check that the token is a keyword, and then compare its string attribute.</p>`
    },
    {
      kind: 'Application',
      q: 'Trace what Kobo\'s CA1 scanner does on (a) 5.foo, (b) 1e308, and (c) var _a2 = 07; and state the exact tokens or errors emitted.',
      a: `<p><strong>(a) <code>5.foo</code>:</strong> <code>scan_token()</code> reads <code>5</code> and calls <code>number()</code>. <code>peek()</code> sees <code>'.'</code>, but <code>peek_next()</code> sees <code>'f'</code> (not a digit), so <code>number()</code> stops and emits <code>NUMBER '5'</code>. On the next pass, <code>'.'</code> hits the wildcard error arm and records <code>[line 1] Error: Character is not part of any token.</code> Scanning continues and scans <code>IDENTIFIER 'foo'</code>, then exits <strong>65</strong> with no stdout.<br><strong>(b) <code>1e308</code>:</strong> Kobo has no exponent notation, so it scans cleanly as <code>NUMBER '1'</code> followed by <code>IDENTIFIER 'e308'</code> (plus <code>EOF</code>). Any syntax error happens later in the parser.<br><strong>(c) <code>var _a2 = 07;</code>:</strong> Scans cleanly with 6 tokens (excluding EOF): <code>VAR 'var'</code>, <code>IDENTIFIER '_a2'</code>, <code>EQUAL '='</code>, <code>NUMBER '07'</code> (Kobo's <code>digit+</code> allows leading zeros!), <code>SEMICOLON ';'</code>, plus <code>EOF ''</code>.</p>`
    },
    {
      kind: 'Application',
      q: 'Write a regular definition for (i) a signed floating-point number with optional fraction and optional exponent, and (ii) strings over {a, b} containing at most two symbols.',
      a: `<p><strong>(i)</strong> First name the building blocks: <code>digit -&gt; [0-9]</code>. Then:<br><code>number -&gt; ( + | - )? digit+ ( . digit+ )? ( ( E | e ) ( + | - )? digit+ )?</code><br>Notice how every optional group is wrapped cleanly with <code>?</code> and the dot/exponent each require at least one digit.<br><strong>(ii)</strong> "At most two" includes lengths 0, 1, and 2: <code>ε | (a | b) | (a | b)(a | b)</code> (equivalently <code>(a | b)? (a | b)?</code>). Omitting <code>ε</code> is a classic mistake because the empty string has length 0 ≤ 2.</p>`
    },
    {
      kind: 'Exam style',
      marks: 5,
      q: 'Explain three specific design details of Kobo\'s src/scanner.rs: (i) why the comment loop checks peek() != \'\\n\' instead of consuming \'\\n\'; (ii) why string() saves let opened = self.line; before its loop; and (iii) how run() assigns the line number of EOF.',
      a: `<p><strong>(i) Comment loop (1.5 mks):</strong> Stopping at <code>peek() != '\\n'</code> leaves the newline character in the input stream so the next call to <code>scan_token()</code> executes the <code>'\\n' =&gt; self.line += 1</code> arm, keeping all subsequent line numbers accurate.<br><strong>(ii) Saving <code>opened</code> in <code>string()</code> (2 mks):</strong> Kobo strings may span multiple lines, incrementing <code>self.line</code> on every embedded newline. If the string closes normally, <code>add(TokenType::Str)</code> stamps it with its closing line. If <code>at_end()</code> is reached before a closing quote, there is no closing line, so the scanner reports <code>[line N] Error: String is never closed.</code> using <code>opened</code> (the line where the string started).<br><strong>(iii) EOF line number (1.5 mks):</strong> After the main loop finishes, <code>run()</code> inspects <code>self.tokens.last()</code>: if a real token exists, <code>EOF</code> takes <code>last.line</code>; if no tokens exist (empty or comments-only file), <code>EOF</code> takes line <code>1</code>. This ensures trailing editor newlines never shift line numbers.</p>`
    },
    {
      kind: 'Tricky',
      q: 'Which of these strings matches the regular expression (ab|b)*a: (i) abab, (ii) bbab, (iii) aab, (iv) abba, (v) baa? Explain why each rejected string fails.',
      a: `<p>The only matching string is <strong>(iv) <code>abba</code></strong>: it decomposes cleanly as <code>(ab)(b)a</code>.<br>Why the others fail: <code>abab</code> and <code>bbab</code> end in <code>b</code> instead of <code>a</code>; <code>aab</code> both ends in <code>b</code> and starts with <code>aa</code> (every <code>a</code> inside <code>(ab|b)*</code> must immediately be followed by <code>b</code>); <code>baa</code> would require the prefix before the final <code>a</code> to be <code>ba</code>, which cannot be formed from <code>{ab, b}*</code> because the first <code>a</code> is not followed by a <code>b</code>.</p>`
    }
  ]
}
]);
