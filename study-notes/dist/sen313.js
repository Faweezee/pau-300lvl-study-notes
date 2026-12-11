/* 40-sen313-10-topics-a.js */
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

/* 40-sen313-11-topics-b.js */
addTopics('sen313', [
{
  id: 'C3',
  title: 'Finite Automata, Thompson\'s NFA Construction, ε-Removal & Subset Construction (NFA → DFA)',
  short: 'NFA & Subset',
  meta: 'Weeks 3–4 · Lesson 03 (Slides 1–51) & Lesson 04 (Slides 1–13, 33–38, 55–57)',
  difficulty: 3,
  exam: 'Q2 / Q3 / Q4 (7–12m)',
  sections: [
    {
      kind: 'idea',
      html: `A regular expression says <em>what</em> a token looks like, not <em>how</em> to recognise it. Scanner generators follow a four-step mechanical pipeline: <strong>Regular Expression → NFA (Thompson's construction) → DFA (Subset construction) → Minimal DFA → Code</strong>. An NFA is effortless to build from a regex by allowing guesses and ε-moves; subset construction eliminates every guess by making each DFA state stand for the <em>set</em> of NFA states reachable at once.`
    },
    {
      h: 'Why it exists',
      html: `<p>Writing a complete deterministic state machine by hand for a complex regular expression—like <code>(a|b)*abb</code> or a whole language's 34 token patterns—is tedious and error-prone past a handful of states. Yet running a Nondeterministic Finite Automaton (NFA) directly at scan time is inefficient: in the worst case you must track a set of up to <code>|Q|</code> active states for every single input character (Lesson 03 Slide 22).</p>
<p>Thompson's construction and the subset (powerset) construction solve both halves of this dilemma cleanly. First, <strong>Thompson's construction</strong> mechanically compiles any regular expression into a small ε-NFA whose state count grows linearly with the expression's length. Second, <strong>subset construction</strong> mechanically compiles that ε-NFA into an equivalent DFA that executes in <strong>O(1) time per character</strong> (one table lookup, zero backtracking). Even though Kobo's CA1 scanner skips straight to hand-written Rust code (Step 4), tools like <code>lex</code> and <code>flex</code> execute all four steps automatically.</p>
<div class="diagram">REGULAR EXPRESSION  ──(Step 1: Thompson)──►  NFA  ──(Step 2: Subset)──►  DFA  ──(Step 3: Minimise)──►  MINIMAL DFA  ──(Step 4)──►  CODE</div>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Imagine exploring a hedge maze where corridors branch without signposts and some tunnels are teleporters (ε-transitions) that move you instantly without taking a step.</p>
<ul>
  <li><strong>NFA — Reading 1 (Crystal Ball / Lucky Guess, Lesson 03 Slide 16):</strong> You magically guess the right turn at every fork so you land on an exit. Great for proving a path exists, impossible to wire into silicon.</li>
  <li><strong>NFA — Reading 2 (Many Worlds / Cloning, Lesson 03 Slide 16):</strong> At every fork or teleporter, you clone yourself so one copy walks every possible corridor simultaneously. If <em>any</em> clone stands on an exit when the input finishes, the string is accepted.</li>
  <li><strong>Subset Construction → DFA:</strong> Instead of spawning clones live at runtime, you draw a <em>new map</em> ahead of time where each room on the new map is labelled with the <em>entire set of old rooms</em> your clones could occupy together (e.g., room <code>{0, 1, 4}</code>). Now a single runner walks the new map with zero cloning and zero guessing!</li>
</ul>`
    },
    {
      kind: 'def',
      h: 'Definitions (Lesson 03 Slides 6, 12, 23, 29, 38 & Lesson 04 Slides 4, 33)',
      html: `<p><strong>Deterministic Finite Automaton (DFA) (Lesson 03 Slide 6):</strong> A 5-tuple <code>M = (Q, Σ, δ, q₀, F)</code> where <code>Q</code> is a finite set of states, <code>Σ</code> is the finite input alphabet, <code>δ : Q × Σ → Q</code> is the transition function (at most one outgoing edge per symbol, no ε-moves; a <em>total/complete</em> DFA has exactly one outgoing edge for every <code>(q, a)</code> pair, using a trap state if needed), <code>q₀ ∈ Q</code> is the initial state, and <code>F ⊆ Q</code> is the set of accepting/final states.</p>
<p><strong>Nondeterministic Finite Automaton (NFA) (Lesson 03 Slide 12):</strong> A 5-tuple <code>M = (Q, Σ, δ, q₀, F)</code> whose transition function is <code>δ : Q × (Σ ∪ {ε}) → 2<sup>Q</sup></code> (or <code>Q × Σ → 2<sup>Q</sup></code> without ε-moves), where <code>2<sup>Q</sup></code> is the power set of <code>Q</code>. Multiple outgoing edges may share the same symbol, an edge may be labelled <code>ε</code> (taken without consuming input), and a missing edge simply yields <code>∅</code> (no trap state needed!).</p>
<p><strong>ε-closure(q) (Lesson 03 Slide 29):</strong> The set of all NFA states reachable from <code>q</code> on ε-transitions alone: (1) <code>q ∈ ε-closure(q)</code> always; (2) if there is an ε-transition from <code>q</code> to <code>p</code>, then <code>p ∈ ε-closure(q)</code> and everything in <code>ε-closure(p)</code> is in <code>ε-closure(q)</code>. Extended to a set <code>S</code>: <code>ε-closure(S) = ⋃<sub>q∈S</sub> ε-closure(q)</code>.</p>
<p><strong>ε-Removal Formula (Lesson 03 Slide 38, 42):</strong> To convert an ε-NFA to an ε-free NFA keeping the exact same state set <code>Q</code>: for each <code>q ∈ Q</code> and <code>a ∈ Σ</code>, <code>δ'(q, a) = ε-closure(δ(ε-closure(q), a))</code>. State <code>q</code> accepts in the new NFA iff <code>ε-closure(q) ∩ F ≠ ∅</code>.</p>
<p><strong>Subset (Powerset) Construction (Lesson 04 Slide 33):</strong> The DFA start state is <code>D₀ = ε-closure({q₀})</code>. For each DFA state (subset) <code>S</code> and symbol <code>a ∈ Σ</code>: <code>δ<sub>D</sub>(S, a) = ε-closure(⋃<sub>q∈S</sub> δ(q, a))</code>. Repeat until no new subset appears. A DFA state <code>S</code> is accepting iff <code>S ∩ F ≠ ∅</code>; <code>∅</code> becomes the DFA trap state.</p>`
    },
    {
      h: 'How it works: NFA vs DFA trade-offs, Thompson\'s rules, ε-removal & subset construction',
      html: `<h4>1. NFA vs DFA Comparison (Lesson 03 Slide 22)</h4>
<div class="tablewrap"><table>
<thead><tr><th>Property</th><th>NFA</th><th>DFA</th></tr></thead>
<tbody>
<tr><td><strong>Size (state count)</strong></td><td>Linear — roughly the size of the regular expression</td><td>Can be exponentially larger (up to <code>2<sup>|Q|</sup></code> subsets in the worst case)</td></tr>
<tr><td><strong>Run cost per character</strong></td><td>Must track a set of states (up to <code>O(|Q|)</code> work per char)</td><td><strong>O(1)</strong> — one table lookup per character, zero backtracking</td></tr>
<tr><td><strong>Written by hand</strong></td><td>Easy and natural (no trap state needed)</td><td>Painful past a few states (total transitions + trap states)</td></tr>
<tr><td><strong>Scanner generator output</strong></td><td>Never (only an intermediate step)</td><td>Always (after minimisation)</td></tr>
</tbody></table></div>

<h4>2. Thompson's Construction Rules (Lesson 03 Slides 23–24, 47–50)</h4>
<p><strong>Crucial Invariant (Slide 23):</strong> Every Thompson fragment has <strong>exactly one initial state <code>i</code></strong> and <strong>exactly one final state <code>f</code></strong> (with no edges entering <code>i</code> and no edges leaving <code>f</code>). That invariant guarantees combining fragments can never accidentally create unintended shortcuts!</p>
<div class="diagram">1. Base symbol a (2 states):            (i) ──a──► ((f))
2. Base empty string ε (2 states):      (i) ──ε──► ((f))
3. Concatenation A B (+0 new states):   (iA)──[ A ]──(fA) ──ε──► (iB)──[ B ]──((fB))
   (Note: some texts merge fA=iB; Lesson 03 slides join fA ──ε──► iB in drills!)

4. Alternation A | B (+2 new states):        ┌──ε──► (iA)──[ A ]──(fA) ──ε──┐
                                        (i) ─┤                               ├──► ((f))
                                             └──ε──► (iB)──[ B ]──(fB) ──ε──┘

5. Kleene star A* (+2 new states):                  ┌───────ε────────┐
                                                    ▼                │
                                        (i) ──ε──► (iA)──[ A ]──(fA) ┴──ε──► ((f))
                                         │                                     ▲
                                         └──────────────────ε──────────────────┘

6. Positive closure A+ (+2 new states): SAME as A*, WITHOUT the skip edge i ──ε──► f!</div>
<p><strong>State-Count Check Formula (Lesson 03 Slide 47–48):</strong> Using the slide convention (each base symbol = 2 states, <code>|</code> adds 2, <code>*</code> or <code>+</code> adds 2, concatenation joins with an ε-edge adding 0): for <code>(a|b)*abb</code>: <code>a|b</code> = 2 + 2 + 2 = 6 states; <code>(a|b)*</code> = 6 + 2 = 8 states; <code>(a|b)*abb</code> = 8 + 2 + 2 + 2 = <strong>14 states</strong>! Always check your state count before finishing an exam drawing.</p>

<h4>3. Removing ε-Transitions (ε-NFA → ε-free NFA, Lesson 03 Slides 38–44)</h4>
<ol class="steps">
  <li>Build the ε-NFA's transition table with one column per symbol in <code>Σ</code> plus one column for <code>ε</code>.</li>
  <li>Compute <code>ε-closure(q)</code> for every state <code>q</code> (always including <code>q</code> itself; chase arrows in the <em>directed</em> direction only!).</li>
  <li>Compute each new entry by the three-step sandwich: <strong>close first → move on <code>a</code> → close last</strong>:<br>
  <code>δ'(q, a) = ε-closure( ⋃<sub>p ∈ ε-closure(q)</sub> δ(p, a) )</code>.</li>
  <li>Mark every state <code>q</code> whose <code>ε-closure(q)</code> contains an old accepting state as accepting in the new NFA, and draw the diagram.</li>
</ol>

<h4>4. Subset Construction (ε-NFA → DFA, Lesson 04 Slides 4, 33)</h4>
<ol class="steps">
  <li>Draw the NFA's transition table (with an <code>ε</code> column if it has ε-moves) and compute <code>ε-closure(q)</code> for every NFA state.</li>
  <li>Create the DFA start state <code>D₀ = ε-closure({q₀})</code>.</li>
  <li>For every unprocessed DFA state <code>S</code> and every symbol <code>a ∈ Σ</code>:
    <ul>
      <li>Take the union of transitions on <code>a</code> from all NFA states in <code>S</code>: <code>M = ⋃<sub>q∈S</sub> δ(q, a)</code>.</li>
      <li>Take the ε-closure of that union: <code>δ<sub>D</sub>(S, a) = ε-closure(M)</code>.</li>
      <li>If this subset has never appeared as a row yet, queue it as a new DFA state. If <code>M = ∅</code>, <code>∅</code> becomes the trap state (and gets its own row with <code>∅ → ∅</code> on all symbols!).</li>
    </ul>
  </li>
  <li>Stop only when <strong>every</strong> subset appearing in any cell has its own row. Mark every subset containing at least one NFA accepting state with <code>*</code>.</li>
</ol>`
    },
    {
      h: 'Worked example 1 (simple): ε-removal AND subset construction on a*b*c* (Lesson 03 Drill 3 & Lesson 04 Drill 1)',
      html: `<p>Consider the 3-state ε-NFA recognising <code>a*b*c*</code>: <code>q₀</code> (start) loops on <code>a</code> and has <code>q₀ —ε→ q₁</code>; <code>q₁</code> loops on <code>b</code> and has <code>q₁ —ε→ q₂</code>; <code>q₂</code> (accept) loops on <code>c</code>.</p>
<p><strong>Step 1 — ε-NFA Transition Table &amp; ε-Closures:</strong></p>
<div class="tablewrap"><table>
<thead><tr><th>State</th><th><code>a</code></th><th><code>b</code></th><th><code>c</code></th><th><code>ε</code></th><th><code>ε-closure</code></th></tr></thead>
<tbody>
<tr><td><code>→ q₀</code></td><td><code>{q₀}</code></td><td><code>∅</code></td><td><code>∅</code></td><td><code>{q₁}</code></td><td><code>{q₀, q₁, q₂}</code></td></tr>
<tr><td><code>q₁</code></td><td><code>∅</code></td><td><code>{q₁}</code></td><td><code>∅</code></td><td><code>{q₂}</code></td><td><code>{q₁, q₂}</code></td></tr>
<tr><td><code>* q₂</code></td><td><code>∅</code></td><td><code>∅</code></td><td><code>{q₂}</code></td><td><code>∅</code></td><td><code>{q₂}</code></td></tr>
</tbody></table></div>

<p><strong>Step 2A — If asked for ε-free NFA (Lesson 03 Slide 42–43):</strong><br>
<code>δ'(q₀, a) = ε-closure(δ({q₀,q₁,q₂}, a)) = ε-closure({q₀}) = {q₀, q₁, q₂}</code>;<br>
<code>δ'(q₀, b) = ε-closure({q₁}) = {q₁, q₂}</code>; <code>δ'(q₀, c) = ε-closure({q₂}) = {q₂}</code>.<br>
Because <code>q₂ ∈ ε-closure(q₀)</code> and <code>q₂ ∈ ε-closure(q₁)</code>, <strong>all three states <code>q₀, q₁, q₂</code> become accepting!</strong></p>

<p><strong>Step 2B — If asked for equivalent DFA via Subset Construction (Lesson 04 Slide 35–37):</strong><br>
Start state is <code>ε-closure({q₀}) = {q₀, q₁, q₂}</code>:</p>
<div class="tablewrap"><table>
<thead><tr><th>DFA State</th><th><code>a</code></th><th><code>b</code></th><th><code>c</code></th><th>Accepting? (contains <code>q₂</code>)</th></tr></thead>
<tbody>
<tr><td><code>→ * {q₀, q₁, q₂}</code></td><td><code>{q₀, q₁, q₂}</code></td><td><code>{q₁, q₂}</code></td><td><code>{q₂}</code></td><td>Yes</td></tr>
<tr><td><code>* {q₁, q₂}</code></td><td><code>∅</code></td><td><code>{q₁, q₂}</code></td><td><code>{q₂}</code></td><td>Yes</td></tr>
<tr><td><code>* {q₂}</code></td><td><code>∅</code></td><td><code>∅</code></td><td><code>{q₂}</code></td><td>Yes</td></tr>
<tr><td><code>∅</code> (trap)</td><td><code>∅</code></td><td><code>∅</code></td><td><code>∅</code></td><td>No</td></tr>
</tbody></table></div>
<p>Notice how reading <code>a</code> after <code>b</code> falls cleanly into trap state <code>∅</code> and rejects, matching <code>a*b*c*</code> with zero nondeterminism.</p>`
    },
    {
      h: 'Worked example 2 (exam level): 2025/26 Exam Q2(b) full 9-state powerset construction (Python-verified)',
      html: `<p>Convert the ε-NFA from 2025/26 Exam Q2(b) over <code>Σ = {0, 1}</code> to a DFA showing all reachable states (do not simplify):<br>
Start <code>q₀</code>, Accept <code>{q₃}</code>; transitions: <code>q₀ —ε→ {q₁, q₂}</code>, <code>q₀ —1→ {q₃}</code>; <code>q₁ —0→ {q₃}</code>; <code>q₂ —0→ {q₀}</code>, <code>q₂ —1→ {q₁}</code>; <code>q₃ —1→ {q₂}</code>.</p>

<p><strong>Step 1 — ε-Closures:</strong> <code>ε-closure(q₀) = {q₀, q₁, q₂}</code>; <code>ε-closure(q₁) = {q₁}</code>; <code>ε-closure(q₂) = {q₂}</code>; <code>ε-closure(q₃) = {q₃}</code>.</p>
<p><strong>Step 2 — Work through EVERY newly discovered subset systematically (BFS queue so none is dropped!):</strong></p>
<div class="tablewrap"><table>
<thead><tr><th>DFA State</th><th>Move on <code>0</code> → ε-closure</th><th>Move on <code>1</code> → ε-closure</th></tr></thead>
<tbody>
<tr><td><code>→ {q₀, q₁, q₂}</code></td><td><code>δ(q₁,0)∪δ(q₂,0) = {q₃,q₀}</code> → <code><strong>{q₀, q₁, q₂, q₃}</strong></code></td><td><code>δ(q₀,1)∪δ(q₂,1) = {q₃,q₁}</code> → <code><strong>{q₁, q₃}</strong></code></td></tr>
<tr><td><code>* {q₀, q₁, q₂, q₃}</code></td><td><code>{q₀,q₃}</code> → <code>{q₀, q₁, q₂, q₃}</code></td><td><code>{q₃,q₁,q₂}</code> → <code><strong>{q₁, q₂, q₃}</strong></code></td></tr>
<tr><td><code>* {q₁, q₃}</code></td><td><code>{q₃}</code> → <code><strong>{q₃}</strong></code></td><td><code>{q₂}</code> → <code><strong>{q₂}</strong></code></td></tr>
<tr><td><code>* {q₁, q₂, q₃}</code></td><td><code>{q₃,q₀}</code> → <code>{q₀, q₁, q₂, q₃}</code></td><td><code>{q₁,q₂}</code> → <code><strong>{q₁, q₂}</strong></code></td></tr>
<tr><td><code>* {q₃}</code></td><td><code>∅</code> → <code><strong>∅</strong></code></td><td><code>{q₂}</code> → <code>{q₂}</code></td></tr>
<tr><td><code>{q₂}</code></td><td><code>{q₀}</code> → <code>{q₀, q₁, q₂}</code></td><td><code>{q₁}</code> → <code><strong>{q₁}</strong></code></td></tr>
<tr><td><code>{q₁, q₂}</code></td><td><code>{q₃,q₀}</code> → <code>{q₀, q₁, q₂, q₃}</code></td><td><code>{q₁}</code> → <code>{q₁}</code></td></tr>
<tr><td><code>∅</code> (trap)</td><td><code>∅</code> → <code>∅</code></td><td><code>∅</code> → <code>∅</code></td></tr>
<tr><td><code>{q₁}</code></td><td><code>{q₃}</code> → <code>{q₃}</code></td><td><code>∅</code> → <code>∅</code></td></tr>
</tbody></table></div>
<div class="ok"><strong>Check:</strong> All <strong>9 reachable states</strong> (including <code>∅</code>) have rows, and every target in both columns already has a row. Accepting states (containing <code>q₃</code>): <code>{q₀,q₁,q₂,q₃}</code>, <code>{q₁,q₃}</code>, <code>{q₁,q₂,q₃}</code>, and <code>{q₃}</code>. Notice how easy it would be to drop <code>{q₁}</code> or <code>∅</code> if you did not scan newly generated subsets row by row!</div>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Stopping subset construction early before expanding every newly discovered set.</strong> Lesson 04 Slide 56 explicitly warns this is the #1 mistake: in Drill 4, <code>{p,r,s}</code> and <code>{p,s}</code> are only discovered late from rows E and G. Always keep a checklist/queue until ZERO new subsets appear.</li>
  <li><strong>Forgetting the ε-closure AFTER moving on a symbol.</strong> In <code>{q₂}</code> on <code>0</code> above, <code>δ(q₂, 0) = {q₀}</code>, NOT the final answer—you MUST apply <code>ε-closure({q₀}) = {q₀, q₁, q₂}</code>!</li>
  <li><strong>Forgetting that <code>q ∈ ε-closure(q)</code> or following ε-edges backwards.</strong> ε-arrows are strictly directed (Lesson 03 Slide 30).</li>
  <li><strong>Omitting the trap state <code>∅</code> in a DFA table.</strong> An NFA needs no trap state, but a total DFA requires an outgoing edge for every symbol from every state; <code>∅</code> is a real DFA state that loops to itself on every symbol.</li>
  <li><strong>Leaving the skip edge in Thompson's <code>r+</code>.</strong> Lesson 03 Slide 49–50: <code>r+</code> keeps the backward loop ε-edge (repeat) and <strong>removes</strong> the forward skip ε-edge (zero times).</li>
  <li><strong>Writing "a correct final diagram with no working".</strong> Lesson 03 Slide 32 &amp; Lesson 04 Slide 32 warn verbatim: <em>"Show the tables. A correct final diagram with no working shows nothing: the working is the answer."</em></li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>C3 takes the regular expressions defined in <strong>C2</strong> and compiles them mechanically into a deterministic machine (DFA). However, subset construction frequently produces redundant states (for instance, Lesson 04 Drill 4 yields 8 DFA states where all 4 accepting states <code>E, F, G, H</code> are equivalent!). Topic <strong>C4</strong> finishes the lexical pipeline by minimising that DFA to its unique smallest form, and explains exactly where finite automata reach their theoretical limit (counting nested brackets → CFGs in <strong>C5</strong>).</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p>Very high frequency in Q2, Q3, and Q4 (both past papers and all three LMS tests): (1) drawing a compact NFA with a specified number of states (e.g. <code>a*b(b∪ab)*a</code>, ends in <code>00</code> in 3 states, contains <code>0101</code> in 5 states, <code>{ε}</code> in 1 state); (2) Thompson's construction with every ε-edge drawn and state count checked; (3) computing ε-closures and running ε-removal; and (4) full powerset/subset construction from an ε-NFA to a DFA showing the transition table, every reachable subset, start arrow <code>→</code>, accepting stars <code>*</code>, and trap state <code>∅</code>.</p>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'Explain the two mental models for running an NFA ("crystal ball" vs "many worlds") from Lesson 03, and explain how the second model leads directly to subset construction.',
      a: `<p>In Reading 1 (<strong>crystal ball / lucky guess</strong>), we imagine the NFA always guesses the edge that leads to acceptance; this is helpful for reasoning about what language an NFA accepts, but cannot be implemented in hardware or software. In Reading 2 (<strong>many worlds / every state at once</strong>), the NFA simultaneously tracks the set of all states reachable after each input symbol (closing under ε-edges before and after each symbol) and accepts if any state in the final set is accepting. <strong>Subset construction</strong> simply precomputes every reachable set of NFA states offline and turns each distinct set into a single state of a deterministic finite automaton (DFA).</p>`
    },
    {
      kind: 'Understanding',
      q: 'Why does Thompson\'s construction enforce the invariant that every sub-NFA fragment has exactly one start state and one final state?',
      a: `<p>Because each combining operator (concatenation <code>AB</code>, alternation <code>A|B</code>, Kleene star <code>A*</code>, positive closure <code>A+</code>) wires fragments together strictly by attaching ε-edges to their single entry state <code>i</code> and single exit state <code>f</code>. With no edges entering <code>i</code> from inside and no edges leaving <code>f</code>, looping back in <code>A*</code> or merging branches in <code>A|B</code> can never accidentally leak into an unrelated sub-expression or create unintended paths.</p>`
    },
    {
      kind: 'Application',
      q: 'An NFA has ε-transitions 1→2, 2→3, 3→1, 3→4, and 5→1 (and no others). Compute ε-closure(3) and ε-closure(5).',
      a: `<p>Start at <code>3</code>: <code>3</code> is always in its own closure. Following outgoing ε-arrows: <code>3→1</code>, <code>1→2</code>, <code>2→3</code> (already seen), and <code>3→4</code>. Notice <code>5→1</code> points <em>into</em> 1, NOT out of it, so <code>5</code> is unreachable from <code>3</code>! Thus <code><strong>ε-closure(3) = {1, 2, 3, 4}</strong></code>. Starting from <code>5</code>: <code>5→1</code> enters the cycle and reaches <code>1, 2, 3, 4</code> as well, giving <code><strong>ε-closure(5) = {1, 2, 3, 4, 5}</strong></code>.</p>`
    },
    {
      kind: 'Application',
      q: 'Apply subset construction to the 3-state ε-NFA from 2025 Exam Q4(a): start state 1, accepting state 2; transitions 1 —ε→ 2, 1 —a→ 3, 2 —a→ 1, 3 —a→ 2, 3 —b→ {2, 3}.',
      a: `<p>First compute ε-closures: <code>ε-closure(1) = {1, 2}</code>, <code>ε-closure(2) = {2}</code>, <code>ε-closure(3) = {3}</code>.<br>
Start DFA state: <code><strong>{1, 2}*</strong></code> (accepts since <code>2 ∈ {1,2}</code>).<br>
• From <code>{1, 2}*</code>: on <code>a</code> → <code>ε-closure({3} ∪ {1}) = {1, 2, 3}*</code>; on <code>b</code> → <code>∅</code>.<br>
• From <code>{1, 2, 3}*</code>: on <code>a</code> → <code>ε-closure({3} ∪ {1} ∪ {2}) = {1, 2, 3}*</code>; on <code>b</code> → <code>ε-closure({2, 3}) = {2, 3}*</code>.<br>
• From <code>{2, 3}*</code>: on <code>a</code> → <code>ε-closure({1} ∪ {2}) = {1, 2}*</code>; on <code>b</code> → <code>ε-closure({2, 3}) = {2, 3}*</code>.<br>
• From <code>∅</code> (trap): on <code>a</code> → <code>∅</code>; on <code>b</code> → <code>∅</code>.<br>
Result: <strong>4 reachable DFA states</strong> (<code>{1,2}*</code>, <code>{1,2,3}*</code>, <code>{2,3}*</code>, and trap <code>∅</code>).</p>`
    },
    {
      kind: 'Exam style',
      marks: 5,
      q: 'Use Thompson\'s construction to build the ε-NFA for cc(cat|cow)+, stating the exact number of states and explaining the difference between the + fragment and a * fragment.',
      a: `<p>Build bottom-up (Lesson 03 Slides 49–50):<br>
1. Chain <code>cc</code>: states <code>0 —c→ 1 —c→ 2</code> (3 states).<br>
2. Word <code>cow</code>: <code>5 —c→ 6 —o→ 7 —w→ 8</code> (4 states); word <code>cat</code>: <code>9 —c→ 10 —a→ 11 —t→ 12</code> (4 states).<br>
3. Alternation <code>cat|cow</code>: add start <code>4</code> (<code>4 —ε→ 5</code>, <code>4 —ε→ 9</code>) and accept <code>13</code> (<code>8 —ε→ 13</code>, <code>12 —ε→ 13</code>) (+2 states → 10 states).<br>
4. Positive closure <code>(cat|cow)+</code>: add outer start <code>3</code> (<code>3 —ε→ 4</code>) and outer accept <code>14</code> (<code>13 —ε→ 14</code>) plus the backward loop <code>13 —ε→ 4</code> (+2 states → 12 states), with <strong>NO skip edge from 3 to 14</strong>.<br>
5. Concatenate <code>cc</code> to <code>(cat|cow)+</code> via <code>2 —ε→ 3</code>. Total: <strong>15 states</strong> (0..14).<br>
<em>Difference from <code>*</code>:</em> An <code>r*</code> fragment includes a forward ε-edge <code>3 —ε→ 14</code> allowing zero repetitions (which would wrongly accept bare <code>cc</code>); <code>r+</code> omits that skip edge so at least one <code>cat</code> or <code>cow</code> must be read.</p>`
    },
    {
      kind: 'Tricky',
      q: 'An NFA accepts strings over {a, b} ending in aa or bb (start 0 loops on a,b; branch 0 —a→ 1 —a→ 2*; branch 0 —b→ 3 —b→ 4*). In subset construction, why can the subset {0, 1, 3} NEVER be a reachable state of the DFA?',
      a: `<p>State <code>1</code> is entered <em>only</em> by reading an <code>a</code> on the immediately preceding step, whereas state <code>3</code> is entered <em>only</em> by reading a <code>b</code> on the immediately preceding step (and neither <code>1</code> nor <code>3</code> has a self-loop). Because the last symbol read cannot simultaneously be both <code>a</code> and <code>b</code>, no input string can ever leave the NFA in both <code>1</code> and <code>3</code> at the same instant—so <code>{0, 1, 3}</code> is unreachable in the powerset DFA (LMS Retest 1 Q7).</p>`
    }
  ]
},
{
  id: 'C4',
  title: 'DFA Minimisation, the Complementation Trap & Limits of Regular Languages',
  short: 'DFA Min & Limits',
  meta: 'Week 4 · Lesson 04 (Slides 14–29, 39–54, 58–63) + Lesson 03/05 Bridge',
  difficulty: 3,
  exam: 'Q3 / Q4 & LMS Traps',
  sections: [
    {
      kind: 'idea',
      html: `<strong>DFA minimisation</strong> collapses any DFA into the unique smallest equivalent DFA by first deleting all <strong>unreachable states</strong> and then iteratively splitting equivalence partitions (<code>0-Equivalence, 1-Equivalence, …</code>) until two consecutive partitions are identical. Two states are mergeable iff they agree on acceptance for every suffix string—even when their raw transition-table rows look different!`
    },
    {
      h: 'Why it exists',
      html: `<p>Subset construction (C3) produces a correct DFA, but it is rarely small: Lesson 04 Drill 4 produces 8 reachable subsets even though 4 of them do the exact same job, and real scanner DFAs built from dozens of token patterns can easily explode to thousands of states. As Lesson 04 Slide 14 explains, a transition table too large to fit cleanly in CPU cache makes the scanner slow. Minimisation guarantees the smallest possible transition table without changing the accepted language by a single string.</p>
<p>Equally important, understanding <em>what DFAs can and cannot do</em> tells us two critical design truths: (1) how to negate a DFA cleanly (<strong>complementation</strong> — and why flipping states on an <em>incomplete</em> DFA silently fails!), and (2) why DFAs can never parse balanced parentheses or nested blocks, forcing compilers to move up to Context-Free Grammars in Topic C5.</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Suppose a hotel has six receptionists (states) handling phone inquiries. You want to know which receptionists behave identically so you can merge redundant desks. First, fire any receptionist whose office has no phone line connected to the switchboard (<strong>remove unreachable states first!</strong>). Next, separate the remaining staff into two rooms: those who say "Yes, confirmed" right now (accepting) and those who say "Not yet" (non-accepting) — that is <strong>0-Equivalence</strong>. Then test every receptionist in the same room with each possible customer question (<code>0</code> or <code>1</code>): if receptionist A transfers you to Room 1 while receptionist D transfers you to Room 2, they cannot stay in the same room, so split them (<strong>1-Equivalence</strong>). Keep repeating until an entire round causes zero splits: whoever still shares a room is genuinely interchangeable.</p>`
    },
    {
      kind: 'def',
      h: 'Definitions (Lesson 04 Slides 15–16, 46 & Lesson 03 Slides 9–11 & Lesson 05 Slide 3)',
      html: `<p><strong>Equivalent States (Lesson 04 Slide 15):</strong> Two states <code>A</code> and <code>B</code> are <em>equivalent</em> if for every input string <code>X ∈ Σ*</code>, either both <code>δ(A, X) ∈ F</code> and <code>δ(B, X) ∈ F</code>, or neither is in <code>F</code>.</p>
<p><strong>k-Equivalence (Lesson 04 Slide 15):</strong> States <code>A</code> and <code>B</code> are <strong>0-equivalent</strong> if they agree on acceptance for the empty string (both accepting, or both non-accepting); they are <strong>k-equivalent</strong> if they are <code>(k−1)</code>-equivalent and for every single symbol <code>a ∈ Σ</code>, <code>δ(A, a)</code> and <code>δ(B, a)</code> lie in the same <code>(k−1)</code>-equivalence group.</p>
<p><strong>Unreachable State (Lesson 04 Slide 46):</strong> A state <code>q</code> such that there is no path from the start state <code>q₀</code> to <code>q</code> on any string in <code>Σ*</code>. Must be deleted <em>before</em> partition refinement begins (Lesson 04 Slide 16: "People skip step 2: the checks cannot see an unreachable state").</p>
<p><strong>DFA Complementation Rule (Lesson 03 Slides 9–11):</strong> Given a <strong>complete</strong> DFA <code>M = (Q, Σ, δ, q₀, F)</code> recognising language <code>L</code>, flipping accepting and non-accepting states gives <code>M̄ = (Q, Σ, δ, q₀, Q − F)</code> recognising <code>Σ* − L</code>. <em>Condition:</em> Flipping ONLY works on a <strong>complete (total) DFA</strong> where every state has an explicit edge for every symbol (including any trap state!).</p>
<p><strong>Why DFAs Cannot Count Unbounded Nesting (Lesson 05 Slide 3):</strong> A DFA has a fixed, finite number of states <code>k</code>. To check arbitrarily deep balanced brackets like <code>(((1+2)))</code>, the machine must count open brackets; past depth <code>k</code> it must reuse a state (pigeonhole principle) and can no longer distinguish 40 open brackets from 41. Therefore balanced brackets are <em>not</em> a regular language.</p>`
    },
    {
      h: 'How it works: Francis\'s exact 6-step minimisation protocol & the complementation trap',
      html: `<h4>1. The Partition-Refinement Protocol (Lesson 04 Slides 16, 19)</h4>
<p>Francis Okocha-Ojeah explicitly warns against eyeballing states that "look similar" or only comparing raw rows of the transition table. Follow these six steps in exact order every time:</p>
<ol class="steps">
  <li><strong>Draw the full transition table</strong> (one row per state, one column per symbol in <code>Σ</code>; mark start with <code>→</code> and accepting with <code>*</code>).</li>
  <li><strong>Remove unreachable states FIRST:</strong> Trace BFS/DFS out from the start state <code>q₀</code>. Any state never visited is deleted immediately (along with its outgoing edges and table row).</li>
  <li><strong>Write 0-Equivalence:</strong> Partition the remaining reachable states into two groups: <strong>non-accepting states first</strong>, then <strong>accepting states</strong>: <code>{Q − F}  {F}</code>.</li>
  <li><strong>Refine to k-Equivalence (explicit group-destination table):</strong> For every group with ≥ 2 states, build a working table showing for each state <code>s</code> and each symbol <code>a ∈ Σ</code> both the target state <em>and the exact group that target lives in</em> (e.g., <code>C, in {A,C,E,F}</code>). States whose vector of destination groups matches stay together; any state whose destination group differs on <em>even one symbol</em> splits off (states matching each other stay together in their own new group).</li>
  <li><strong>Stopping rule:</strong> Write each <code>k-Equivalence</code> on its own line. Stop ONLY when a full check splits nothing — i.e., <strong><code>k-Equivalence == (k−1)-Equivalence</code></strong> — and <em>show that final confirming check</em>!</li>
  <li><strong>Build the minimised table &amp; diagram:</strong> Each final group becomes one merged state (the group containing <code>q₀</code> is the new start state; every group of old accepting states is accepting). Read each transition from any representative state in the group.</li>
</ol>

<h4>2. Why Comparing Raw Rows Fails — Lesson 04's "Harder Case" (Slides 26–29)</h4>
<p>Consider the 6-state DFA (start <code>A</code>, accepting <code>{B, D}</code>; all reachable):</p>
<div class="tablewrap"><table>
<thead><tr><th>State</th><th><code>0</code></th><th><code>1</code></th><th>Observation</th></tr></thead>
<tbody>
<tr><td><code>→ A</code></td><td><code>C</code></td><td><code>A</code></td><td>Raw row is <code>(C, A)</code></td></tr>
<tr><td><code>* B</code></td><td><code>E</code></td><td><code>D</code></td><td>Accepting</td></tr>
<tr><td><code>C</code></td><td><code>B</code></td><td><code>D</code></td><td>Raw row matches <code>E</code></td></tr>
<tr><td><code>* D</code></td><td><code>F</code></td><td><code>C</code></td><td>Accepting</td></tr>
<tr><td><code>E</code></td><td><code>B</code></td><td><code>D</code></td><td>Raw row matches <code>C</code></td></tr>
<tr><td><code>F</code></td><td><code>E</code></td><td><code>A</code></td><td>Raw row is <code>(E, A)</code> ≠ <code>(C, A)</code>!</td></tr>
</tbody></table></div>
<p>Look at <code>A</code> and <code>F</code>: on <code>0</code>, <code>A → C</code> while <code>F → E</code>. A student who only merges identical raw rows misses that <code>A</code> and <code>F</code> merge! Watch what the partition method sees:</p>
<ul>
  <li><strong>0-Equivalence:</strong> <code>{A, C, E, F}  {B, D}</code></li>
  <li><strong>1-Equivalence check:</strong>
    <ul>
      <li><code>A</code>: <code>0 → C ∈ {A,C,E,F}</code>, <code>1 → A ∈ {A,C,E,F}</code>. <code>F</code>: <code>0 → E ∈ {A,C,E,F}</code>, <code>1 → A ∈ {A,C,E,F}</code> (<strong>same groups as A!</strong>).</li>
      <li><code>C</code>: <code>0 → B ∈ {B,D}</code>, <code>1 → D ∈ {B,D}</code> (differs from A). <code>E</code>: <code>0 → B ∈ {B,D}</code>, <code>1 → D ∈ {B,D}</code> (<strong>same groups as C!</strong>).</li>
      <li><code>B</code>: <code>0 → E ∈ {A,C,E,F}</code>, <code>1 → D ∈ {B,D}</code>. <code>D</code>: <code>0 → F ∈ {A,C,E,F}</code>, <code>1 → C ∈ {A,C,E,F}</code> (<strong>differs from B on 1!</strong>).</li>
    </ul>
    Result → <strong>1-Equivalence:</strong> <code>{A, F}  {C, E}  {B}  {D}</code>.
  </li>
  <li><strong>2-Equivalence check:</strong>
    <ul>
      <li><code>A</code>: <code>0 → C ∈ {C,E}</code>, <code>1 → A ∈ {A,F}</code>; <code>F</code>: <code>0 → E ∈ {C,E}</code>, <code>1 → A ∈ {A,F}</code> → stay together!</li>
      <li><code>C</code>: <code>0 → B ∈ {B}</code>, <code>1 → D ∈ {D}</code>; <code>E</code>: <code>0 → B ∈ {B}</code>, <code>1 → D ∈ {D}</code> → stay together!</li>
    </ul>
    Result → <strong>2-Equivalence:</strong> <code>{A, F}  {C, E}  {B}  {D}</code> (repeats 1-Equivalence → <strong>STOP</strong>).
  </li>
</ul>
<p>Six states become <strong>4 states</strong>: <code>{A,F}</code>, <code>{C,E}</code>, <code>{B}</code>, <code>{D}</code>. Because <code>C</code> and <code>E</code> are equivalent, <code>A</code> and <code>F</code> are equivalent too!</p>

<h4>3. The Incomplete-DFA Complementation Trap (Lesson 03 Slide 11 &amp; LMS Test 1 Q14)</h4>
<p>Suppose someone draws an <em>incomplete</em> 2-state DFA for <code>ab*</code> over <code>{a, b}</code>: <code>q₀ —a→ q₁*</code>, <code>q₁* —b→ q₁*</code> (missing edges: <code>q₀</code> has no edge on <code>b</code>; <code>q₁</code> has no edge on <code>a</code> — missing edges mean implicit rejection). A student tries to build the complement <code>Σ* − L(ab*)</code> by simply flipping <code>q₀</code> to accepting and <code>q₁</code> to non-accepting:</p>
<div class="bad"><strong>Trap:</strong> On input <code>"b"</code> (which IS in the complement of <code>ab*</code>!), the swapped machine starts in <code>q₀*</code>, sees <code>b</code>, finds <strong>no outgoing edge</strong>, and <strong>crashes/rejects</strong>! Similarly <code>"aa"</code> and <code>"aba"</code> crash and reject instead of accepting.</div>
<div class="ok"><strong>Correct method:</strong> First <strong>complete</strong> the DFA by adding an explicit non-accepting trap state <code>T</code> (<code>q₀ —b→ T</code>, <code>q₁ —a→ T</code>, <code>T —a,b→ T</code>). THEN flip accepting and non-accepting states so <code>q₀*</code> and <code>T*</code> accept while <code>q₁</code> rejects! Now <code>b</code> goes to <code>T*</code> and rightly accepts.</div>`
    },
    {
      h: 'Worked example 1 (simple): minimising a DFA with an unreachable state (Lesson 04 Drill 3, Slides 46–54)',
      html: `<p>Minimise the 7-state DFA over <code>{0, 1}</code> with start state <code>A</code>, accepting states <code>{B, C, G}</code>, and transitions: <code>A: (B,C)</code>, <code>B: (D,E)</code>, <code>C: (E,D)</code>, <code>D: (G,G)</code>, <code>E: (G,G)</code>, <code>F: (A,G)</code>, <code>G: (G,G)</code>.</p>
<ol class="steps">
  <li><strong>Step 1 — Reachability from <code>A</code>:</strong> <code>A → {B, C} → {D, E} → {G} → {G}</code>. State <code>F</code> has zero incoming edges from any reachable state! <strong>Delete <code>F</code> immediately.</strong> Remaining 6 states: <code>{A, B, C, D, E, G}</code>.</li>
  <li><strong>Step 2 — 0-Equivalence:</strong> <code>{A, D, E}  {B, C, G}</code> (non-accepting first, then accepting).</li>
  <li><strong>Step 3 — 1-Equivalence working table:</strong>
  <div class="tablewrap"><table>
  <thead><tr><th>State</th><th>On <code>0</code></th><th>On <code>1</code></th><th>Decision</th></tr></thead>
  <tbody>
  <tr><td><code>A</code></td><td><code>B ∈ {B,C,G}</code></td><td><code>C ∈ {B,C,G}</code></td><td>reference</td></tr>
  <tr><td><code>D</code></td><td><code>G ∈ {B,C,G}</code></td><td><code>G ∈ {B,C,G}</code></td><td>same groups as A</td></tr>
  <tr><td><code>E</code></td><td><code>G ∈ {B,C,G}</code></td><td><code>G ∈ {B,C,G}</code></td><td>same groups as A</td></tr>
  <tr><td><code>B</code></td><td><code>D ∈ {A,D,E}</code></td><td><code>E ∈ {A,D,E}</code></td><td>reference</td></tr>
  <tr><td><code>C</code></td><td><code>E ∈ {A,D,E}</code></td><td><code>D ∈ {A,D,E}</code></td><td>same groups as B</td></tr>
  <tr><td><code>G</code></td><td><code>G ∈ {B,C,G}</code></td><td><code>G ∈ {B,C,G}</code></td><td><strong>differs from B → splits!</strong></td></tr>
  </tbody></table></div>
  <strong>1-Equivalence:</strong> <code>{A, D, E}  {B, C}  {G}</code>.</li>
  <li><strong>Step 4 — 2-Equivalence working table:</strong> Now <code>{B,C}</code> and <code>{G}</code> are separate!
  <ul>
    <li><code>A</code> goes to <code>({B,C}, {B,C})</code>; <code>D</code> and <code>E</code> go to <code>({G}, {G})</code> → <strong>A splits from {D, E}!</strong></li>
    <li><code>B</code> and <code>C</code> both go to <code>({A,D,E}, {A,D,E})</code> → stay together.</li>
  </ul>
  <strong>2-Equivalence:</strong> <code>{A}  {D, E}  {B, C}  {G}</code>.</li>
  <li><strong>Step 5 — 3-Equivalence confirming check:</strong> <code>D, E</code> both map to <code>({G}, {G})</code>; <code>B, C</code> both map to <code>({D,E}, {D,E})</code>. Nothing splits! <strong>3-Equivalence = 2-Equivalence → STOP.</strong></li>
</ol>
<div class="ok"><strong>Minimised DFA (7 → 4 states):</strong> <code>→ {A} —0|1→ *{B,C} —0|1→ {D,E} —0|1→ *{G}</code> (with <code>{G}</code> looping on <code>0|1</code>). Language: every string except <code>ε</code> and the four strings of length 2.</div>`
    },
    {
      h: 'Worked example 2 (exam level): 2025/26 Exam Q3(a) & minimal state count for (a|b)*abb (Python-verified)',
      html: `<p>Minimise the 5-state DFA from 2025/26 Exam Q3(a) over <code>{a, b}</code> (which recognises <code>(a|b)*abb</code>): start <code>q₀</code>, accept <code>{q₄}</code>.</p>
<div class="tablewrap"><table>
<thead><tr><th>State</th><th><code>a</code></th><th><code>b</code></th></tr></thead>
<tbody>
<tr><td><code>→ q₀</code></td><td><code>q₁</code></td><td><code>q₂</code></td></tr>
<tr><td><code>q₁</code></td><td><code>q₁</code></td><td><code>q₃</code></td></tr>
<tr><td><code>q₂</code></td><td><code>q₁</code></td><td><code>q₂</code></td></tr>
<tr><td><code>q₃</code></td><td><code>q₁</code></td><td><code>q₄</code></td></tr>
<tr><td><code>* q₄</code></td><td><code>q₁</code></td><td><code>q₂</code></td></tr>
</tbody></table></div>
<ol class="steps">
  <li><strong>Reachability:</strong> <code>q₀ → q₁, q₂</code>; <code>q₁ → q₃</code>; <code>q₃ → q₄</code>. All 5 states are reachable.</li>
  <li><strong>0-Equivalence:</strong> <code>{q₀, q₁, q₂, q₃}  {q₄}</code>.</li>
  <li><strong>1-Equivalence:</strong> On <code>b</code>, <code>q₃ → q₄ ∈ {q₄}</code> whereas <code>q₀, q₁, q₂</code> all go to <code>{q₀,q₁,q₂,q₃}</code> (on <code>a</code>, all four go to <code>q₁ ∈ {q₀,q₁,q₂,q₃}</code>). So <code>q₃</code> splits off:<br>
  <strong>1-Equivalence:</strong> <code>{q₀, q₁, q₂}  {q₃}  {q₄}</code>.</li>
  <li><strong>2-Equivalence:</strong> Check <code>{q₀, q₁, q₂}</code>:
    <ul>
      <li><code>q₀</code>: <code>a → q₁ ∈ {q₀,q₁,q₂}</code>, <code>b → q₂ ∈ {q₀,q₁,q₂}</code></li>
      <li><code>q₁</code>: <code>a → q₁ ∈ {q₀,q₁,q₂}</code>, <code>b → q₃ ∈ {q₃}</code> — <strong>differs from q₀!</strong></li>
      <li><code>q₂</code>: <code>a → q₁ ∈ {q₀,q₁,q₂}</code>, <code>b → q₂ ∈ {q₀,q₁,q₂}</code> — same groups as <code>q₀</code>!</li>
    </ul>
    <strong>2-Equivalence:</strong> <code>{q₀, q₂}  {q₁}  {q₃}  {q₄}</code>.</li>
  <li><strong>3-Equivalence (confirming check):</strong> Check <code>{q₀, q₂}</code>: both map <code>a → q₁ ∈ {q₁}</code> and <code>b → q₂ ∈ {q₀,q₂}</code>. Repeats 2-Equivalence → <strong>STOP!</strong></li>
</ol>
<div class="ok"><strong>Minimised DFA for <code>(a|b)*abb</code> = 4 states</strong> (remember LMS Test 1 Q20!):
<div class="tablewrap"><table>
<thead><tr><th>State (meaning: suffix matched so far)</th><th><code>a</code></th><th><code>b</code></th></tr></thead>
<tbody>
<tr><td><code>→ {q₀, q₂}</code> (neither <code>a</code>, <code>ab</code>, nor <code>abb</code>)</td><td><code>{q₁}</code></td><td><code>{q₀, q₂}</code></td></tr>
<tr><td><code>{q₁}</code> (ends in <code>a</code>)</td><td><code>{q₁}</code></td><td><code>{q₃}</code></td></tr>
<tr><td><code>{q₃}</code> (ends in <code>ab</code>)</td><td><code>{q₁}</code></td><td><code>{q₄}</code></td></tr>
<tr><td><code>* {q₄}</code> (ends in <code>abb</code>)</td><td><code>{q₁}</code></td><td><code>{q₀, q₂}</code></td></tr>
</tbody></table></div>
<em>Intuition check for minimal state counts:</em> Recognizing "ends in <code>w</code>" or "contains <code>w</code>" of length <code>k</code> needs <strong><code>k + 1</code> states</strong> (tracking <code>0, 1, 2, …, k</code> matched prefix characters): ends in <code>abb</code> (len 3) → <code>3 + 1 = 4</code> states; contains <code>abab</code> (len 4, LMS Retest 1 Q5) → <code>4 + 1 = 5</code> states; contains <code>aabb</code> (len 4, Lesson 03 Slide 10) → <code>4 + 1 = 5</code> states!</div>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Skipping unreachable-state deletion before partitioning.</strong> In Lesson 04 Drill 5, skipping Step 2 leaves unreachable state <code>E</code> in its own final group, yielding 3 states instead of the true minimal 2 states!</li>
  <li><strong>Only merging states with identical raw transition rows.</strong> In Lesson 04's harder case (Slides 26–29), <code>A</code> and <code>F</code> have different raw rows (<code>C,A</code> vs <code>E,A</code>) yet still merge because <code>C</code> and <code>E</code> are equivalent!</li>
  <li><strong>Stopping as soon as one split happens instead of showing the repeating final check.</strong> Francis's marking scheme explicitly checks for the final line where <code>k-Equivalence == (k−1)-Equivalence</code>.</li>
  <li><strong>Flipping accepting states on an incomplete DFA to take the complement.</strong> Always add the explicit trap state <code>T</code> first so every <code>(state, symbol)</code> has a defined transition, <em>then</em> flip <code>F</code> and <code>Q − F</code>!</li>
  <li><strong>Off-by-one when estimating minimal DFA state counts for substring/suffix patterns.</strong> "Ends in <code>abb</code>" needs <code>4</code> states (matched lengths <code>0, 1, 2, 3</code>), NOT <code>5</code>! Counting <code>0</code> (no progress yet) plus each character of the pattern gives <code>len + 1</code>.</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>C4 closes the lexical analysis block (Weeks 2–4, Lessons 02–04 + CA1). A minimised DFA is the optimal recognition engine for regular languages—fast, memory-compact, and unique up to state renaming. Yet its finiteness is also its hard ceiling: because a DFA has a fixed number of states, it cannot verify arbitrarily nested parentheses, blocks, or recursive expressions. Topic <strong>C5</strong> crosses that boundary into <strong>Context-Free Grammars (CFGs)</strong>, the formalism behind Phase 2 (Syntax Analysis).</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p>Expect a dedicated minimisation question (e.g. Exam Q3(a) or LMS Tests 1 &amp; Retest 1) plus conceptual questions on complementation and minimal state counts. Full marks require ALL six artefacts: (1) original transition table; (2) explicit reachability check naming and deleting any unreachable states; (3) <code>0-Equivalence</code>; (4) every intermediate <code>k-Equivalence</code> working table showing destination states AND destination groups; (5) the confirming repeating pass; and (6) the final minimised transition table and diagram.</p>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'Why must unreachable states be removed BEFORE running the k-equivalence partition refinement algorithm rather than after?',
      a: `<p>Partition refinement only tests whether pairs of states are distinguishable by future input strings—it never tests whether a state can be reached from the start state <code>q₀</code>. If an unreachable state happens to be distinguishable from every reachable state (for example, state <code>E</code> in Lesson 04 Drill 5 loops to itself on <code>1</code> while reachable states do not), partition refinement will keep it forever as an extra singleton group, producing a non-minimal DFA containing dead states.</p>`
    },
    {
      kind: 'Understanding',
      q: 'Why does flipping accepting and non-accepting states fail to produce the complement of an incomplete DFA? Give a concrete counterexample.',
      a: `<p>In an incomplete DFA, missing edges implicitly mean "reject immediately". Flipping accepting and non-accepting states does <em>not</em> add the missing edges, so any string that previously fell off a missing edge STILL falls off that missing edge and is STILL rejected—even though it belongs to the complement language! Counterexample (LMS Test 1 Q14): the incomplete 2-state DFA for <code>ab*</code> (<code>q₀ —a→ q₁*</code>, <code>q₁* —b→ q₁*</code>) has no <code>b</code>-edge out of <code>q₀</code>. After swapping <code>q₀</code> and <code>q₁</code>, input <code>"b"</code> is in the complement of <code>ab*</code> yet crashes and rejects at <code>q₀</code>. Completing the DFA with an explicit trap state <code>T</code> before flipping fixes the problem completely.</p>`
    },
    {
      kind: 'Application',
      q: 'Minimise the 5-state DFA from Lesson 04 Slides 17–25 (start A, accept E): A:(B,C), B:(B,D), C:(B,C), D:(B,E), E:(B,C) on inputs (0, 1). Show every k-equivalence.',
      a: `<p><strong>Step 1 (Reachability):</strong> <code>A → B,C</code>; <code>B → D</code>; <code>D → E</code>. All 5 states are reachable.<br>
<strong>0-Equivalence:</strong> <code>{A, B, C, D}  {E}</code>.<br>
<strong>1-Equivalence:</strong> On <code>(0,1)</code>, <code>A, B, C</code> all map to <code>({A,B,C,D}, {A,B,C,D})</code>, whereas <code>D</code> maps to <code>({A,B,C,D}, {E})</code> → <code>D</code> splits off: <code>{A, B, C}  {D}  {E}</code>.<br>
<strong>2-Equivalence:</strong> Check <code>{A, B, C}</code>: <code>A</code> and <code>C</code> map to <code>({A,B,C}, {A,B,C})</code>, whereas <code>B</code> maps on <code>1</code> to <code>D ∈ {D}</code> → <code>B</code> splits off: <code>{A, C}  {B}  {D}  {E}</code>.<br>
<strong>3-Equivalence (confirming):</strong> <code>A</code> and <code>C</code> both map to <code>(B ∈ {B}, C ∈ {A,C})</code> → nothing splits, repeats 2-Equivalence → <strong>STOP</strong>.<br>
Result: <strong>4 states</strong> (<code>{A,C}</code> start, <code>{B}</code>, <code>{D}</code>, <code>{E}*</code>), accepting all binary strings ending in <code>011</code>.</p>`
    },
    {
      kind: 'Application',
      q: 'Why can two states with completely different rows in the original DFA transition table still end up merged in the minimal DFA?',
      a: `<p>Because equivalence depends on whether their transitions lead to <em>equivalent</em> states (the same partition group), not literally the same state name! In Lesson 04's harder case (Slides 26–29), state <code>A</code> has row <code>(0→C, 1→A)</code> and state <code>F</code> has row <code>(0→E, 1→A)</code>. Their raw rows differ on input <code>0</code> (<code>C</code> vs <code>E</code>), yet <code>C</code> and <code>E</code> themselves turn out to be equivalent—so from <code>A</code> and <code>F</code>, reading <code>0</code> lands in the exact same equivalence class <code>{C, E}</code>, making <code>A</code> and <code>F</code> completely indistinguishable.</p>`
    },
    {
      kind: 'Exam style',
      marks: 5,
      q: 'Construct a complete DFA over {a, b} that accepts all strings NOT containing the substring aabb, explaining your construction step by step.',
      a: `<p><strong>Step 1 (Lesson 03 Slides 9–11):</strong> First build the complete 5-state DFA that <em>does</em> contain <code>aabb</code>, where each state tracks the longest prefix of <code>aabb</code> just matched: <code>A</code> (none), <code>B</code> (<code>a</code>), <code>C</code> (<code>aa</code>), <code>D</code> (<code>aab</code>), <code>E*</code> (full <code>aabb</code> found).<br>
Transitions: <code>A: (a→B, b→A)</code>; <code>B: (a→C, b→A)</code>; <code>C: (a→C, b→D)</code> (reading another <code>a</code> keeps <code>aa</code>!); <code>D: (a→B, b→E)</code> (an <code>a</code> after <code>aab</code> restarts at <code>B</code>!); <code>E: (a→E, b→E)</code>.<br>
<strong>Step 2 (Verify completeness):</strong> Every state has outgoing edges on both <code>a</code> and <code>b</code>.<br>
<strong>Step 3 (Complement):</strong> Flip accepting and non-accepting states: now <code><strong>{A, B, C, D}</strong></code> are accepting and <code><strong>E</strong></code> is the sole non-accepting trap state.</p>`
    },
    {
      kind: 'Tricky',
      q: 'Explain formally why no regular expression and no DFA can ever recognise the language of balanced parentheses in arithmetic expressions such as (((1+2))).',
      a: `<p>A DFA has a fixed, finite number of states, say <code>k</code> (Lesson 05 Slide 3). To verify that every opening <code>(</code> has a matching closing <code>)</code>, the machine must remember how many unmatched opening parentheses are currently open. If given a prefix of <code>k + 1</code> opening parentheses <code>(((…(</code>, the pigeonhole principle forces the DFA to visit some state <code>q</code> at least twice—say after <code>i</code> and <code>j</code> opening brackets (<code>i &lt; j</code>). From that point on, the DFA behaves identically on both prefixes: appending <code>i</code> closing brackets leads to the same accepting state for both, falsely accepting the unbalanced string <code>(<sup>j</sup>)<sup>i</sup></code>. Thus balanced brackets require unbounded memory (a stack) and belong to Context-Free Languages, not Regular Languages.</p>`
    }
  ]
}
]);

/* 40-sen313-12-topics-c.js */
addTopics('sen313', [
{
  id: 'C5',
  title: 'Context-Free Grammars, Derivations, Ambiguity, Stratification, Left-Recursion & Left-Factoring',
  short: 'CFGs & Transforms',
  meta: 'Weeks 5–6 · Lessons 05 (Slides 1–49) & 06 (Slides 1–37)',
  difficulty: 3,
  exam: 'Q3 / Q4 / Q6 (10–15m)',
  sections: [
    {
      kind: 'idea',
      html: `A <strong>Context-Free Grammar (CFG)</strong> uses recursive productions <code>A → α</code> to specify arbitrarily nested program structure that DFAs cannot count. To make a grammar mean exactly one thing, we eliminate <strong>ambiguity</strong> by stratifying one non-terminal per precedence level and encoding associativity via left vs right recursion; to make a grammar usable by a predictive top-down parser, we mechanically eliminate <strong>left recursion</strong> and <strong>left-factor</strong> shared prefixes.`
    },
    {
      h: 'Why it exists',
      html: `<p>Once the scanner hands over a stream of tokens (e.g., <code>NUMBER '+' NUMBER '*' NUMBER</code>), the compiler must verify that the tokens form a legal program and recover its hierarchical structure (why <code>2 + 3 * 4</code> equals <code>14</code> and not <code>20</code>). Because expressions, parentheses, <code>if</code> statements, and <code>{ ... }</code> blocks can nest arbitrarily deep, regular expressions fail completely (Lesson 05 Slide 3).</p>
<p>Every regular language is context-free, while the reverse is false (balanced brackets are the classic counterexample). However, writing <em>just any</em> CFG that accepts the right strings is not enough: an <strong>ambiguous</strong> grammar assigns two contradictory meanings to the same program, and a grammar with <strong>left recursion</strong> or <strong>common prefixes</strong> crashes or stalls a top-down predictive parser. Lessons 05 and 06 teach both how to design clean CFGs and how to transform hostile CFGs into top-down-ready grammars without changing their language.</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Think of English sentence structure: "I saw the man with the telescope." Every single word is a valid dictionary token, and the sentence is grammatically legal, yet it has <strong>two parse trees</strong>—either <em>you</em> used the telescope to see him, or <em>he</em> was holding the telescope. That is <strong>ambiguity</strong>. In a programming language, letting <code>2 + 3 * 4</code> or <code>if (a) if (b) s1 else s2</code> have two trees is unacceptable because the machine must pick one meaning. Stratifying precedence levels in a grammar is like putting strict parentheses rules directly into the language blueprint so only one tree can ever be built.</p>`
    },
    {
      kind: 'def',
      h: 'Definitions (Lesson 05 Slides 4, 16–19, 24 & Lesson 06 Slides 7–15)',
      html: `<p><strong>Context-Free Grammar (CFG) (Lesson 05 Slide 4):</strong> A 4-tuple <code>G = (N, T, P, S)</code> (also written <code>(V, Σ, R, S)</code> in past papers) where <code>N</code> is a finite set of <strong>non-terminals</strong> (phrase names like <code>expr</code>, <code>term</code>, <code>E</code>), <code>T</code> is a finite set of <strong>terminals</strong> (the scanner's tokens, disjoint from <code>N</code>), <code>P</code> is a finite set of <strong>productions</strong> <code>A → α</code> with a <em>single non-terminal</em> on the left, and <code>S ∈ N</code> is the <strong>start symbol</strong>. "Context-free" means a production applies wherever its non-terminal appears, regardless of surrounding context—which is also why a CFG cannot check "x was declared before use" (Lesson 10).</p>
<p><strong>Derivation &amp; Parse Tree (Lesson 05 Slides 5, 16–18):</strong> A <strong>derivation</strong> rewrites the start symbol one production at a time (<code>⇒</code>) until only terminals remain. A <strong>leftmost derivation</strong> always rewrites the leftmost non-terminal; a <strong>rightmost derivation</strong> always rewrites the rightmost non-terminal. A <strong>parse tree (concrete syntax tree)</strong> draws the derivation with <code>S</code> at the root, non-terminals as internal nodes, and tokens (or <code>ε</code>) at the leaves read left to right—recording <em>what</em> was expanded while dropping the irrelevant expansion order. Every derivation of a tree takes the exact same number of steps: one step per internal node (including unit rules like <code>E → T</code> and <code>ε</code>-rules!).</p>
<p><strong>Ambiguous Grammar (Lesson 05 Slide 19):</strong> A CFG is <strong>ambiguous</strong> if there exists at least one string <code>w ∈ L(G)</code> with <strong>two or more distinct parse trees</strong> (equivalently: ≥ 2 distinct <em>leftmost</em> derivations, or ≥ 2 distinct <em>rightmost</em> derivations). <em>Warning:</em> Comparing one leftmost derivation with one rightmost derivation of the same tree proves NOTHING!</p>
<p><strong>Left Recursion (Lesson 06 Slide 7):</strong> A grammar is <strong>left recursive</strong> if some non-terminal <code>A</code> can derive a sentential form starting with <code>A</code> itself: <code>A ⇒<sup>+</sup> Aα</code>. If <code>A → Aα</code> in one step, it is <strong>direct</strong>; if through a chain of rules (e.g. <code>S → Aa, A → Sd</code> so <code>S ⇒ Aa ⇒ Sda</code>), it is <strong>indirect</strong>.</p>
<p><strong>Left Factoring (Lesson 06 Slide 15):</strong> Rewriting rules sharing a common prefix <code>A → αβ₁ | αβ₂</code> into <code>A → αA'</code> and <code>A' → β₁ | β₂</code> so a top-down parser consumes the longest shared prefix <code>α</code> before choosing between <code>β₁</code> and <code>β₂</code>.</p>`
    },
    {
      h: 'How it works: CFG recipes, ambiguity, stratification, left-recursion & left-factoring',
      html: `<h4>1. The 11 Core CFG Design Patterns (Lesson 05 Slides 6–12 &amp; Past Exams)</h4>
<div class="tablewrap"><table>
<thead><tr><th>Language Pattern</th><th>Canonical CFG (start symbol <code>S</code>)</th><th>Key Idea</th></tr></thead>
<tbody>
<tr><td><code>a*</code> / <code>(a|b)*</code></td><td><code>S → aS | ε</code> · <code>S → aS | bS | ε</code></td><td>Right-recursive repetition + <code>ε</code> base case.</td></tr>
<tr><td>Contains fixed substring (e.g. <code>000</code>, ≥3 <code>1</code>s)</td><td><code>S → A000A</code> or <code>S → A1A1A1A</code>; <code>A → 0A | 1A | ε</code></td><td>Helper <code>A</code> generates any string (including <code>ε</code>!).</td></tr>
<tr><td>Matched counts <code>aⁿbⁿ</code> / <code>aⁿb²ⁿ</code> (n ≥ 1)</td><td><code>S → aSb | ab</code> · <code>S → aSbb | abb</code></td><td>Grow symmetrically from outside in so counts stay locked.</td></tr>
<tr><td>Even palindromes / odd with middle <code>0</code> / <code>wcwᵀ</code></td><td><code>S → 0S0 | 1S1 | ε</code> · <code>S → 0S0|0S1|1S0|1S1|0</code> · <code>S → aSa|bSb|c</code></td><td>Wrap matching outer symbols; base case sets parity/middle!</td></tr>
<tr><td>Nested counts <code>aⁿbᵐcⁿ</code> / <code>aⁿbᵐcᵐdⁿ</code></td><td><code>S → aSc | aAc, A → bA | b</code> · <code>S → aSd | aAd, A → bAc | bc</code></td><td>Outer rule locks outer pair; inner helper generates middle.</td></tr>
<tr><td>Side-by-side counts <code>aⁿbⁿcᵐdᵐ</code></td><td><code>S → AB, A → aAb | ab, B → cBd | cd</code></td><td>Split independent matched pairs into concatenated helpers.</td></tr>
<tr><td>Merged exponents <code>aᵐ⁺ⁿbᵐcⁿ</code></td><td>Rewrite as <code>aⁿ (aᵐbᵐ) cⁿ</code> → <code>S → aSc | aAc, A → aAb | ab</code></td><td>Split <code>aᵐ⁺ⁿ</code> into outer <code>n</code> matching <code>cⁿ</code> and inner <code>m</code> matching <code>bᵐ</code>!</td></tr>
<tr><td>Disjunction <code>{aⁱbʲcᵏ | i=j or i=k}</code> (Exam Q4a)</td><td><code>S → XY | Z</code>; <code>X → aXb | ε</code>; <code>Y → cY | ε</code>; <code>Z → aZc | B</code>; <code>B → bB | ε</code></td><td>Union of two cases: <code>(aⁱbⁱ)c*</code> OR <code>aⁱ(b*)cⁱ</code>!</td></tr>
<tr><td><code>a*b*</code> with strictly more <code>a</code>s than <code>b</code>s (2025 Q4b)</td><td><code>S → aSb | aA</code>; <code>A → aA | ε</code></td><td>Unambiguous! Match each <code>b</code> with an <code>a</code>, then emit ≥1 extra <code>a</code>.</td></tr>
<tr><td>Balanced <code>()</code> and <code>[]</code> (2025 Q4b)</td><td><code>S → (S)S | [S]S | ε</code></td><td>Unambiguous (unlike <code>S → SS | (S) | [S] | ε</code> which is ambiguous!).</td></tr>
</tbody></table></div>

<h4>2. Fixing Ambiguity: Precedence Stratification &amp; Associativity (Lesson 05 Slides 20–24, 27–31)</h4>
<ul>
  <li><strong>Precedence = one non-terminal per level, lowest precedence at the top:</strong> In <code>E → E + T | T</code>, <code>T → T * F | F</code>, <code>F → (E) | NUMBER</code>, a product <code>T</code> can only sit <em>below</em> a sum <code>E</code> (unless wrapped in brackets via <code>F → (E)</code>). Thus <code>2 + 3 * 4</code> has only ONE parse tree: <code>2 + (3 * 4) = 14</code>.</li>
  <li><strong>Associativity = recursion direction:</strong>
    <ul>
      <li><strong>Left-recursive → Left-associative:</strong> <code>E → E - T | T</code> forces the tree to lean left: <code>8 - 3 - 2 = (8 - 3) - 2 = 3</code>.</li>
      <li><strong>Right-recursive → Right-associative:</strong> <code>E → T - E | T</code> forces the tree to lean right: <code>8 - 3 - 2 = 8 - (3 - 2) = 7</code> (used in Kobo ONLY for <code>unary</code> <code>!!x</code> and <code>assignment</code> <code>a = b = 0</code>!).</li>
    </ul>
  </li>
  <li><strong>The Dangling Else (Lesson 05 Slides 27–31):</strong> For <code>S → i C t S | i C t S e S | a</code>, <code>C → b</code>, a string with <code>n</code> nested <code>if</code>s and <code>1</code> <code>else</code> (e.g. <code>i b t i b t i b t a e a</code> with <code>n = 3</code>) has exactly <strong><code>n</code> distinct parse trees</strong> (the single <code>else</code> can attach to any of the <code>n</code> <code>if</code>s!). Kobo's rule: <strong>the <code>else</code> binds to the nearest unmatched <code>if</code></strong>, which falls out naturally in recursive descent (and in LR shift-reduce via preferring shift).</li>
</ul>

<h4>3. Eliminating Direct &amp; Indirect Left Recursion (Lesson 06 Slides 7–13)</h4>
<p><strong>Direct Left Recursion Formula:</strong> Group all productions of <code>A</code> into left-recursive (<code>Aα₁, …, Aαₘ</code>) and non-left-recursive (<code>β₁, …, βₙ</code>):</p>
<pre><code>BEFORE:  A  -&gt;  A α₁ | A α₂ | ... | A αₘ | β₁ | ... | βₙ
AFTER:   A  -&gt;  β₁ A' | β₂ A' | ... | βₙ A'
         A' -&gt;  α₁ A' | α₂ A' | ... | αₘ A' | ε</code></pre>
<p><strong>CRITICAL COST (Lesson 06 Slides 10, 31–32):</strong> Eliminating left recursion preserves the <em>exact same language (set of strings)</em>, but turns left recursion into <strong>right recursion</strong>! If you naively build one AST node per rule application, <code>100 / 10 / 5</code> flips from <code>(100 / 10) / 5 = 2</code> to <code>100 / (10 / 5) = 50</code> (and <code>10 - 4 - 3</code> flips from <code>3</code> to <code>9</code>!). That is WHY hand-written recursive descent parsers like <strong>Kobo</strong> use EBNF <strong><code>while</code> loops</strong> (<code>term → factor ( ("-" | "+") factor )*</code> with <code>expr = Binary(expr, op, right)</code>) to recover left-associativity while terminating cleanly! Table-driven LL(1) parsers have no loops, so they still require the primed form <code>E'</code>.</p>
<p><strong>Indirect Left Recursion Algorithm (Lesson 06 Slide 11 &amp; Drill 3, Slides 26–28):</strong></p>
<ol class="steps">
  <li>Order the non-terminals <code>A₁, A₂, …, Aₙ</code> (e.g. <code>S</code>, then <code>A</code>).</li>
  <li>For each <code>i = 1..n</code>, substitute earlier non-terminals <code>Aⱼ</code> (<code>j &lt; i</code>) whenever <code>Aᵢ → Aⱼ γ</code> appears. That converts every indirect cycle into <em>direct</em> left recursion on <code>Aᵢ</code>.</li>
  <li>Eliminate the resulting direct left recursion on <code>Aᵢ</code> using the formula above.</li>
</ol>

<h4>4. Multi-Pass Left Factoring (Lesson 06 Slides 14–16, 24–25)</h4>
<p>Whenever two or more alternatives of <code>A</code> begin with the same prefix, factor out the <strong>longest common prefix <code>α</code></strong>: <code>A → αβ₁ | αβ₂ | γ</code> becomes <code>A → αA' | γ</code> and <code>A' → β₁ | β₂</code>. Repeat until NO two alternatives of ANY rule share a starting symbol! For example, <code>A → a b B | a b C | a D</code> takes <strong>two passes</strong>: Pass 1 (prefix <code>a</code>) gives <code>A → a A'</code>, <code>A' → b B | b C | D</code>; Pass 2 (prefix <code>b</code>) gives <code>A' → b A'' | D</code>, <code>A'' → B | C</code>.</p>`
    },
    {
      h: 'Worked example 1 (simple): indirect left recursion + direct left recursion (Lesson 06 Drill 3.1)',
      html: `<p>Eliminate ALL left recursion from: <code>S → A a | b</code>, <code>A → A c | S d | ε</code>.</p>
<ol class="steps">
  <li><strong>Spot both kinds of left recursion:</strong> <code>A → A c</code> is <em>directly</em> left recursive; <code>S → A a</code> and <code>A → S d</code> form an <em>indirect</em> cycle (<code>S ⇒ A a ⇒ S d a</code>).</li>
  <li><strong>Order non-terminals:</strong> <code>S</code> first, <code>A</code> second. Substitute <code>S</code>'s productions (<code>A a | b</code>) into <code>A → S d</code>:<br>
  <code>A → A c | A a d | b d | ε</code><br>
  Now ALL left recursion is direct on <code>A</code>!</li>
  <li><strong>Identify <code>α</code>'s and <code>β</code>'s for <code>A</code>:</strong> Left-recursive suffixes are <code>α₁ = c</code> and <code>α₂ = a d</code>. Non-left-recursive alternatives are <code>β₁ = b d</code> and <code>β₂ = ε</code>!</li>
  <li><strong>Apply direct formula (watch <code>β₂ = ε</code> carefully → <code>ε A' = A'</code>!):</strong>
  <pre><code>S  -&gt; A a | b
A  -&gt; b d A' | A'
A' -&gt; c A' | a d A' | ε</code></pre></li>
</ol>
<div class="ok"><strong>Check:</strong> Can <code>A</code> still derive <code>ε</code>? Yes: <code>A ⇒ A' ⇒ ε</code>. Can <code>S</code> derive <code>b d a</code>? Yes: <code>S ⇒ A a ⇒ b d A' a ⇒ b d a</code>. Zero direct or indirect left recursion remains!</div>`
    },
    {
      h: 'Worked example 2 (exam level): ambiguity proof, tree counting & full derivation (2025/26 Exam Q6a & Lesson 05 Drill 2)',
      html: `<h4>Part A — Counting Parse Trees in a Mixed Unary/Binary Grammar (2025/26 Exam Q6a)</h4>
<p>Given <code>S → E</code>, <code>E → E - E | - - E | int</code>, draw ALL parse trees for <code>int - - - int - int</code> and decide if the grammar is ambiguous.</p>
<p><strong>Careful token match:</strong> Between the first <code>int</code> and second <code>int</code> there are THREE minus signs: <code>- - -</code>. The ONLY valid split using <code>E - E</code> and <code>- - E</code> is binary <code>-</code> followed by double-negation <code>- - E</code> (so the middle operand is <code>- - int</code>; putting <code>- - E</code> on the left is impossible because the string starts with <code>int</code>!). Thus the three operands are <code>int</code>, <code>(--int)</code>, and <code>int</code> connected by TWO binary subtractions. Because <code>E → E - E</code> enforces NO associativity, there are <strong>exactly 2 distinct parse trees</strong>:</p>
<div class="diagram">Tree 1: (int - (--int)) - int          Tree 2: int - ((--int) - int)
           S                                      S
           │                                      │
           E                                      E
        ┌──┼──┐                                ┌──┼──┐
        E  -  E                                E  -  E
     ┌──┼──┐  │                                │  ┌──┼──┐
     E  -  E int                              int E  -  E
     │  ┌──┼──┐                                ┌──┼──┐  │
    int -  -  E                                -  -  E int
              │                                      │
             int                                    int</div>
<div class="ok"><strong>Verdict:</strong> <strong>Ambiguous</strong>, because the single string <code>int - - - int - int</code> has 2 distinct parse trees!</div>

<h4>Part B — Leftmost vs Rightmost Derivation Step Count (Lesson 05 Drill 2: <code>(1 + 2) * 3</code>)</h4>
<p>Using <code>E → E + T | T</code>, <code>T → T * F | F</code>, <code>F → (E) | NUMBER</code>:</p>
<ul>
  <li><strong>Leftmost (11 steps):</strong> <code>E ⇒ T ⇒ T * F ⇒ F * F ⇒ (E) * F ⇒ (E + T) * F ⇒ (T + T) * F ⇒ (F + T) * F ⇒ (1 + T) * F ⇒ (1 + F) * F ⇒ (1 + 2) * F ⇒ (1 + 2) * 3</code>.</li>
  <li><strong>Rightmost (11 steps):</strong> <code>E ⇒ T ⇒ T * F ⇒ T * 3 ⇒ F * 3 ⇒ (E) * 3 ⇒ (E + T) * 3 ⇒ (E + F) * 3 ⇒ (E + 2) * 3 ⇒ (T + 2) * 3 ⇒ (F + 2) * 3 ⇒ (1 + 2) * 3</code>.</li>
</ul>
<p>Notice BOTH derivations take <strong>exactly 11 steps</strong> (one per internal node of the unique parse tree) — NEVER skip unit rules like <code>E ⇒ T</code> or <code>T ⇒ F</code> when counting derivation steps!</p>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Proving ambiguity by showing one leftmost and one rightmost derivation of the same tree.</strong> Lesson 05 Slide 19 explicitly forbids this! You MUST show <strong>two distinct parse trees</strong> (or two distinct leftmost derivations) for ONE string.</li>
  <li><strong>Confusing ambiguous <code>S → S S | a</code> with unambiguous <code>L → a L | a</code> (LMS Retest 1 Q15).</strong> In <code>S → S S | a</code>, the string <code>aaa</code> has TWO parse trees: <code>(aa)a</code> and <code>a(aa)</code>! In <code>L → a L | a</code>, every step peels off one <code>a</code> from the left, so <code>aaa</code> has ONLY ONE tree <code>a(a(a))</code>!</li>
  <li><strong>Forgetting that <code>S → S S + | S S * | a</code> has multi-symbol <code>α</code>'s when removing left recursion!</strong> Lesson 06 Drill 1.3: the leading <code>S</code> is followed by <code>S +</code> and <code>S *</code> (NOT just <code>+</code> and <code>*</code>!), so the result is <code>S → a S'</code>, <code>S' → S + S' | S * S' | ε</code>.</li>
  <li><strong>Forgetting the <code>ε</code> production on <code>A'</code> when removing left recursion</strong> — without <code>A' → ε</code>, the recursion can never terminate and the language becomes empty!</li>
  <li><strong>Stopping left-factoring after one pass.</strong> Always inspect every newly created non-terminal (<code>A'</code>, <code>A''</code>) to verify NO two alternatives still share a leading symbol.</li>
  <li><strong>Thinking left-factoring removes ambiguity.</strong> Lesson 06 Slide 16 &amp; Lesson 07 Slide 21: left-factoring the dangling-else grammar gives <code>S → i E t S S' | a</code>, <code>S' → e S | ε</code>, which STILL has 2 parse trees for <code>i c t i c t a e a</code>!</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>C5 supplies the grammars and structural transformations that feed EVERY parser in the second half of the course. In <strong>C6</strong>, we take left-recursion-free, left-factored grammars and run them through <strong>FIRST/FOLLOW</strong> and <strong>LL(1)</strong> predictive tables as well as Kobo's hand-written CA2 recursive-descent parser. In <strong>C7–C8</strong>, we see why bottom-up shift-reduce and LR parsers handle left-recursive grammars like <code>E → E + T | T</code> directly with zero transformation!</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p>Guaranteed heavily tested across Q3, Q4, Q5, and Q6 (15–30 marks total across any paper): (1) writing CFGs for 3–4 formal languages (Q4(a) in 2025/26, Q4(b) in 2025); (2) proving a grammar ambiguous by drawing two parse trees for one concrete string (Q4(b), Q6(a)); (3) counting derivation steps (remember unit and <code>ε</code> rules!) and finding derivations in ≤ k steps (Q3(b)); (4) eliminating direct/indirect left recursion (Q1(a), Q6(b)) and explaining the associativity flip; and (5) multi-pass left factoring.</p>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'Why can a Context-Free Grammar check balanced parentheses (which a DFA cannot), yet still cannot check whether a variable was declared before it is used?',
      a: `<p>A CFG's productions can recurse symmetrically around a centre (<code>S → ( S ) S | ε</code>), which implicitly uses an unbounded stack to pair every opening bracket with its matching closing bracket. However, a CFG is <strong>context-free</strong> by definition: every rule has a single non-terminal on the left (<code>primary → IDENTIFIER</code>) and applies regardless of what appeared earlier in the file. Verifying that an arbitrary identifier matches an earlier <code>var</code> declaration requires unbounded cross-referencing across distant parts of the program (context-sensitive), which is why compilers check declarations in Semantic Analysis (Lesson 10) instead.</p>`
    },
    {
      kind: 'Understanding',
      q: 'Explain the semantic danger of eliminating left recursion from E → E / T | T, T → num, and explain how Kobo avoids this problem.',
      a: `<p>Eliminating left recursion produces <code>E → T E'</code>, <code>E' → / T E' | ε</code>. While both grammars generate the exact same set of strings (<code>num (/ num)*</code>), the original left-recursive rule builds a left-leaning tree <code>(100 / 10) / 5 = 2</code>, whereas the right-recursive <code>E'</code> rule builds a right-leaning tree <code>100 / (10 / 5) = 50</code> (Lesson 06 Slides 10, 31–32). Because division and subtraction are non-associative, the transformed grammar changes the program's result! Kobo avoids this by writing binary operators with EBNF repetition <code>factor ( ("/" | "*") factor )*</code> implemented as a <code>while</code> loop that wraps the existing left subtree on every iteration: <code>expr = Expr::Binary { left: Box::new(expr), op, right: Box::new(right) }</code>.</p>`
    },
    {
      kind: 'Application',
      q: 'In the ambiguous grammar E → E - E | E * E | id, how many distinct parse trees exist for (a) id - id, (b) id * id - id, and (c) id - id - id - id?',
      a: `<p>For a single binary expression grammar with <code>n</code> binary operators (<code>n + 1</code> operands), the number of distinct parenthesised parse trees is the <strong>Catalan number</strong> <code>C<sub>n</sub> = (2n)! / ((n+1)! n!)</code>:<br>
• <strong>(a) <code>id - id</code></strong> (<code>n = 1</code>): <code>C₁ = <strong>1</strong></code> tree.<br>
• <strong>(b) <code>id * id - id</code></strong> (<code>n = 2</code>): <code>C₂ = <strong>2</strong></code> trees: <code>(id * id) - id</code> and <code>id * (id - id)</code> (this was LMS Retest 1 Q14!).<br>
• <strong>(c) <code>id - id - id - id</code></strong> (<code>n = 3</code>): <code>C₃ = <strong>5</strong></code> trees: <code>((a-b)-c)-d</code>, <code>(a-(b-c))-d</code>, <code>(a-b)-(c-d)</code>, <code>a-((b-c)-d)</code>, <code>a-(b-(c-d))</code>.</p>`
    },
    {
      kind: 'Application',
      q: 'Rewrite the ambiguous boolean grammar S → S and S | S or S | true | false so that it is unambiguous, left-associative, and gives "and" higher precedence than "or".',
      a: `<p>Assign one non-terminal per precedence level, placing lower-precedence <code>or</code> at the top and higher-precedence <code>and</code> below it, both left-recursive (Lesson 05 Slide 44):<br>
<code>S → S or A | A</code><br>
<code>A → A and B | B</code><br>
<code>B → true | false</code><br>
Now <code>false and false or true</code> has only one parse tree: <code>(false and false) or true = true</code>, matching Kobo's <code>logic_or</code> calling <code>logic_and</code>.</p>`
    },
    {
      kind: 'Exam style',
      marks: 5,
      q: 'Left-factor A → a b c | a b d | a e | f completely, showing every pass, and prove that S → a S b S | b S a S | ε is ambiguous using a 4-character string.',
      a: `<p><strong>Part 1 — Multi-pass Left Factoring (2.5 mks):</strong><br>
• Pass 1 (factor prefix <code>a</code> from first three alternatives): <code>A → a B | f</code>; <code>B → b c | b d | e</code>.<br>
• Pass 2 (factor prefix <code>b</code> in <code>B</code>): <code>A → a B | f</code>; <code>B → b C | e</code>; <code>C → c | d</code>.<br>
No two alternatives of any rule now share a first symbol (LMS Test 2 Q29).<br>
<strong>Part 2 — Ambiguity proof on <code>abab</code> (2.5 mks, Lesson 05 Slide 45):</strong><br>
• <em>Tree 1 (two adjacent pairs <code>(ab)(ab)</code>):</em> <code>S ⇒ a S b S ⇒ a ε b S ⇒ a b a S b S ⇒ a b a ε b ε = abab</code>.<br>
• <em>Tree 2 (nested pair <code>a(ba)b</code>):</em> <code>S ⇒ a S b S ⇒ a (b S a S) b S ⇒ a b ε a ε b ε = abab</code>.<br>
Two distinct leftmost derivations (and parse trees) for <code>abab</code> prove the grammar is ambiguous.</p>`
    },
    {
      kind: 'Tricky',
      q: 'Why is S → S S | a ambiguous while L → a L | a is unambiguous, even though both generate the exact same language {a, aa, aaa, …}?',
      a: `<p>In <code>S → S S | a</code>, the rule splits a string of <code>a</code>s at an arbitrary interior boundary: for <code>aaa</code>, the top <code>S → S S</code> can split it as <code>(aa)(a)</code> OR as <code>(a)(aa)</code>, yielding <strong>2 distinct parse trees</strong>. In <code>L → a L | a</code>, every application of <code>L → a L</code> peels off <em>exactly one</em> <code>a</code> from the left end until the final single <code>a</code> uses <code>L → a</code>; thus every string <code>aⁿ</code> has <strong>only one unique parse tree</strong> (LMS Retest 1 Q15).</p>`
    }
  ]
},
{
  id: 'C6',
  title: 'Top-Down Parsing: Recursive Descent, FIRST/FOLLOW, LL(1) Tables, Error Recovery & Kobo CA2 Parser Code',
  short: 'LL(1) & CA2',
  meta: 'Week 7 · Lesson 07 (Slides 1–45) + CA2 Parser Slides (1–78) + Spec Sec 3, 5.1–5.2, 6.1',
  difficulty: 3,
  exam: 'Q1 / Q4 / Q5 / Q6 (15–30m)',
  sections: [
    {
      kind: 'idea',
      html: `An <strong>LL(1)</strong> parser reads tokens <strong>L</strong>eft-to-right, constructs a <strong>L</strong>eftmost derivation, and chooses every production deterministically using <strong>1</strong> token of lookahead. <strong>FIRST</strong> selects which alternative to enter; <strong>FOLLOW</strong> tells when a nullable non-terminal should vanish via <code>A → ε</code>. A grammar is LL(1) iff every cell of its predictive table <code>M[A, a]</code> holds at most one production. Hand-written recursive descent (used in Kobo's CA2 parser, Clang, rustc, and TypeScript) executes the exact same leftmost parse using the host call stack plus <strong>panic-mode synchronisation</strong> and a <code>MAX_NESTING = 250</code> guard.`
    },
    {
      h: 'Why it exists',
      html: `<p>A naive top-down parser without lookahead guesses a production and <strong>backtracks</strong> when a token mismatches (Lesson 07 Slide 7: parsing <code>cad</code> with <code>S → cAd, A → bc | a</code> tries <code>bc</code>, fails on <code>b ≠ a</code>, rewinds, then tries <code>a</code>). Backtracking takes exponential time in the worst case and makes restoring symbol-table or AST side effects a nightmare (Lesson 06 Slide 6).</p>
<p>Computing <code>FIRST</code> and <code>FOLLOW</code> once upfront eliminates guessing completely, turning top-down parsing into a strictly <strong>linear-time O(n)</strong> predictive machine. Furthermore, Lesson 06 Slide 4 explains why real production compilers—<strong>Clang, GCC's C++ front end, Roslyn (C#), TypeScript, and rustc</strong>—choose hand-written recursive descent over generated LR tables: <em>better error messages, cleaner panic-mode error recovery, and straightforward step-through debugging</em> (never answer "just because it is simple" in an exam!).</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Picture assembling flat-pack furniture using an instruction sheet (the grammar). In <strong>recursive descent</strong>, you keep track of sub-assemblies in your head (the call stack): "to build a desk, build the left leg, then the right leg, then attach the top." In a <strong>table-driven LL(1) parser</strong>, you put a sticky-note todo list on a whiteboard (the explicit stack, starting with <code>$ E</code>) and consult a lookup poster (<code>M[A, a]</code>) at every step: look at the top sticky note and the next part in the box (1 token of lookahead), peel off the note, and stick its sub-steps on top in reverse order so the first sub-step sits on top!</p>`
    },
    {
      kind: 'def',
      h: 'Definitions (Lesson 07 Slides 4–16, 23 & CA2 Slides 6–76)',
      html: `<p><strong>LL(1) (Lesson 07 Slide 4):</strong> <strong>L</strong> = scan input Left-to-right (once, no backtracking); <strong>L</strong> = produce a Leftmost derivation; <strong>1</strong> = decide every production using 1 token of lookahead. A grammar is <strong>LL(1)</strong> iff its predictive parsing table <code>M[A, a]</code> contains at most one production in every cell.</p>
<p><strong>Nullable Symbol (Lesson 07 Slide 9):</strong> Any symbol (or string) that can derive the empty string <code>ε</code> in zero or more steps (<code>X ⇒* ε</code>).</p>
<p><strong>FIRST(X) (Lesson 07 Slide 11):</strong> The set of terminals that can begin strings derived from <code>X</code> (plus <code>ε</code> if <code>X ⇒* ε</code>):<br>
1. If <code>X</code> is a terminal: <code>FIRST(X) = {X}</code>.<br>
2. If <code>X → ε</code> is a production: add <code>ε</code> to <code>FIRST(X)</code>.<br>
3. If <code>X → Y₁ Y₂ … Yₖ</code>: add <code>FIRST(Y₁) − {ε}</code>; while each <code>Yᵢ</code> is nullable, continue adding <code>FIRST(Yᵢ₊₁) − {ε}</code>; if <em>all</em> <code>Y₁…Yₖ</code> are nullable, add <code>ε</code> to <code>FIRST(X)</code>.</p>
<p><strong>FOLLOW(A) (Lesson 07 Slide 12):</strong> The set of terminals (and possibly <code>$</code>, <strong>NEVER <code>ε</code></strong>!) that can appear immediately to the right of non-terminal <code>A</code> in some valid sentential form:<br>
1. Put <code>$</code> in <code>FOLLOW(S)</code> for the start symbol <code>S</code>.<br>
2. If <code>B → α A β</code>: add <code>FIRST(β) − {ε}</code> to <code>FOLLOW(A)</code>.<br>
3. If <code>B → α A</code>, OR <code>B → α A β</code> where <code>ε ∈ FIRST(β)</code>: add all of <code>FOLLOW(B)</code> to <code>FOLLOW(A)</code>.</p>
<p><strong>LL(1) Table Construction Rule (Lesson 07 Slide 16):</strong> For every production <code>A → α</code>:<br>
• For each terminal <code>a ∈ FIRST(α)</code>: put <code>A → α</code> in <code>M[A, a]</code>.<br>
• If <code>ε ∈ FIRST(α)</code>: for each terminal/endmarker <code>b ∈ FOLLOW(A)</code>, put <code>A → α</code> in <code>M[A, b]</code>.<br>
Every blank cell represents a syntax error; any cell receiving ≥ 2 entries proves the grammar is <strong>not LL(1)</strong>.</p>
<p><strong>Panic-Mode Synchronisation (CA2 Slides 72–76, Spec Sec 5.2):</strong> After recording a parse error, discard tokens until reaching a statement boundary (just past a <code>;</code>, or right before one of the 6 statement-starting keywords <code>fun, var, if, while, print, return</code>), then resume parsing so one run reports multiple errors without cascading garbage.</p>`
    },
    {
      h: 'How it works: LL(1) driver, the 4 non-LL(1) causes & Kobo CA2 Parser internals',
      html: `<h4>1. The Table-Driven LL(1) Machine (Lesson 07 Slides 5–6)</h4>
<p>Stack bottom on the left, <strong>top on the right</strong>; starts as <code>$ S</code>, input as <code>w $</code>. Repeat:</p>
<ol class="steps">
  <li>Top is <code>$</code> and next input is <code>$</code> → <strong>ACCEPT</strong>.</li>
  <li>Top is a terminal matching next input → <strong>pop terminal, advance input ("match")</strong>.</li>
  <li>Top is a terminal NOT matching next input → <strong>SYNTAX ERROR</strong>.</li>
  <li>Top is non-terminal <code>A</code> and <code>M[A, next] = A → X₁ X₂ … Xₖ</code> → <strong>pop <code>A</code>, push <code>Xₖ … X₂ X₁</code></strong> (last symbol pushed first so <code>X₁</code> sits on top! If <code>A → ε</code>, simply pop <code>A</code> and push nothing).</li>
  <li><code>M[A, next]</code> is empty → <strong>SYNTAX ERROR</strong>.</li>
</ol>
<div class="warn"><span class="tag w">Exam Appendix Typo!</span> Both PAU past papers (2024/25 p.4 and 2025/26 p.6) print <code>Follow(B) = First(β) except</code> with the symbol <code>ε</code> accidentally cut off! Remember: ALWAYS exclude <code>ε</code> from every <code>FOLLOW</code> set!</div>

<h4>2. Four Reasons a Grammar Is NOT LL(1) (Lesson 07 Slide 23)</h4>
<div class="tablewrap"><table>
<thead><tr><th>Cause</th><th>Example</th><th>Can It Be Fixed Mechanically?</th></tr></thead>
<tbody>
<tr><td><strong>1. Left recursion</strong></td><td><code>E → E + T | T</code></td><td>Yes — eliminate left recursion (C5).</td></tr>
<tr><td><strong>2. Common prefix</strong></td><td><code>A → ab | ac</code></td><td>Yes — left factor (C5).</td></tr>
<tr><td><strong>3. Needs k &gt; 1 lookahead</strong></td><td><code>S → aAb | aBc, A → x, B → x</code></td><td>No mechanical fix (even after left-factoring <code>a</code>, <code>M[S1, x]</code> still conflicts on <code>A b</code> vs <code>B c</code>! Lesson 07 Drill 5).</td></tr>
<tr><td><strong>4. Ambiguity</strong></td><td><code>S → A | a, A → a</code> or dangling else</td><td>No mechanical fix — <strong>no ambiguous grammar is LL(k) for ANY k</strong>! Fix the grammar (or pick one rule, e.g. keep <code>S' → e S</code> in <code>M[S', e]</code>).</td></tr>
</tbody></table></div>

<h4>3. Kobo CA2 Parser Code Deep Dive (CA2 Slides 1–77)</h4>
<p>Kobo's parser in <code>src/parser.rs</code> holds <code>tokens: Vec&lt;Token&gt;</code>, <code>current: usize</code>, <code>depth: usize</code>, <code>program: Program</code>, and <code>errors: Vec&lt;String&gt;</code>, and implements <strong>19 recursive-descent functions</strong> returning <code>Parsed&lt;T&gt; = Result&lt;T, ()&gt;</code>:</p>
<ul>
  <li><strong>The 10-Level Expression Ladder (CA2 Slide 30, lowest → highest):</strong> <code>assignment</code> (right-recursive) → <code>or</code> (<code>Logical</code>) → <code>and</code> (<code>Logical</code>) → <code>equality</code> (<code>!= ==</code>) → <code>comparison</code> (<code>&gt; &gt;= &lt; &lt;=</code>) → <code>term</code> (<code>- +</code>) → <code>factor</code> (<code>/ *</code>) → <code>unary</code> (right-recursive <code>! -</code>) → <code>call</code> (<code>while matches(LParen)</code> loop!) → <code>primary</code> (literals, <code>IDENTIFIER</code>, <code>( expression )</code>).
  <br><em>Slide 30 of Lesson 06:</em> Parsing <code>1 + 2 * 3</code> enters <strong>11 functions</strong> (<code>expression → assignment → or → and → equality → comparison → term → factor → unary → call → primary</code>) before consuming the very first token <code>1</code>!</li>
  <li><strong>Why <code>Expr::Logical</code> is separate from <code>Expr::Binary</code> (CA2 Slides 4, 40):</strong> Same three fields (<code>left, op, right</code>), but the interpreter must <strong>short-circuit</strong> <code>and</code>/<code>or</code> without evaluating <code>right</code> when <code>left</code> already decides the result, whereas binary operators evaluate both operands.</li>
  <li><strong>Why <code>assignment()</code> does NOT follow the grammar line-for-line (Lesson 06 Slides 18–19, CA2 Slides 45–46):</strong> <code>assignment → IDENTIFIER "=" assignment | or</code> is <strong>NOT LL(1)</strong> because both <code>a = 1</code> and <code>a + 1</code> start with <code>IDENTIFIER</code> (and invalid targets like <code>f(x) = 1</code> put <code>=</code> arbitrarily far away!). So <code>assignment()</code> parses the left side with <code>self.or()?</code> first, then checks <code>if self.matches(&amp;[TokenType::Equal])</code>. If <code>target</code> is <code>Expr::Variable { name, .. }</code>, it returns <code>Ok(Expr::Assign { ... })</code>; otherwise it calls <code>self.error_at(&amp;equals, "Cannot assign to this expression.")</code> and returns <strong><code>Ok(other)</code></strong> (NOT <code>Err(())</code>!) so the parser does NOT panic-skip and can still report later mistakes cleanly.</li>
  <li><strong>Why <code>call()</code> uses a <code>while</code> loop (CA2 Slides 50–52):</strong> <code>call → primary ( "(" arguments? ")" )*</code> loops on <code>while self.matches(&amp;[TokenType::LParen])</code> so chained calls like <code>f(1)(2)</code> wrap left-associatively into <code>(call (call f 1) 2)</code>. It also stores the closing <code>paren: Token</code> inside <code>Expr::Call</code> so CA3 reports arity/non-function runtime errors on that exact line!</li>
  <li><strong>Why <code>fun_declaration()</code> hoists functions (CA2 Slides 57–60):</strong> It pushes the <code>Function { line, name, params, body }</code> struct into <code>self.program.functions</code> and returns only a lightweight <code>Stmt::Function { index, name, slot: None }</code> referencing its index in the table.</li>
  <li><strong>Why <code>if_statement()</code> / <code>while_statement()</code> call <code>self.statement()?</code>, NOT <code>block()</code> (CA2 Slides 19–27):</strong> Because a block <em>is</em> a statement, accepting any <code>statement()</code> lets both <code>if (x) print 1;</code> and <code>if (x) { print 1; }</code> work uniformly. Also, checking <code>if self.matches(&amp;[TokenType::Else])</code> immediately after parsing <code>then_branch</code> binds any dangling <code>else</code> to the <strong>nearest unmatched <code>if</code></strong>.</li>
  <li><strong>Nesting Guard <code>MAX_NESTING = 250</code> (CA2 Slides 62, 65, 74; Spec Sec 5.2):</strong> Because recursive descent runs on Rust's native call stack, thousands of nested <code>{</code> or <code>(</code> would crash the process with a host stack overflow. <code>statement()</code> increments <code>self.depth</code> before calling <code>statement_inner()</code> and decrements it after; <code>statement_inner()</code> checks <code>if self.depth &gt; MAX_NESTING { self.error("Too deeply nested."); return Err(()); }</code>. (Table-driven LL(1) parsers use a heap-allocated stack and have no such host call-stack limit!)</li>
  <li><strong>Exact <code>synchronise()</code> Mechanics (CA2 Slides 72–76):</strong>
  <pre><code>fn synchronise(&amp;mut self) {
    self.depth = 0;           // 1. reset depth! (Err skipped depth -= 1)
    while !self.at_end() {
        self.current += 1;    // 2. ALWAYS advance FIRST before checking!
        if self.previous().kind == TokenType::Semicolon { return; }
        if matches!(self.peek().kind,
            TokenType::Fun | TokenType::Var | TokenType::If
            | TokenType::While | TokenType::Print | TokenType::Return
        ) { return; }
    }
}</code></pre>
  <em>Two exam-critical invariants:</em> (a) <code>self.depth = 0</code> prevents depth from leaking upward across recovered errors; (b) <code>self.current += 1</code> <strong>MUST execute BEFORE</strong> checking <code>;</code> or the 6 keywords—otherwise an error sitting on a keyword right after <code>;</code> would return immediately without advancing and loop forever!</li>
  <li><strong>Kobo <code>--ast</code> Prefix Format (CA2 Slides 7–8, 53, 70; Spec Sec 6.1):</strong> Parenthesised prefix, one statement per line, exact spacing:
    <ul>
      <li><code>print -a * b + c;</code> → <code>(print (+ (* (- a) b) c))</code> (remember: unary <code>-</code> &gt; <code>*</code> &gt; <code>+</code>! LMS Test 2 Q30!)</li>
      <li><code>print (2 + 3) * 4;</code> → <code>(print (* (group (+ 2 3)) 4))</code> (<code>(group ...)</code> keeps explicit parentheses visible!)</li>
      <li><code>var b;</code> → <code>(var b)</code> (NOT <code>(var b nil)</code> — missing initialiser is <code>None</code>!)</li>
      <li><code>fun add(a, b) { return a + b; }</code> → <code>(fun add (a b) (return (+ a b)))</code></li>
      <li><code>f(1)(2);</code> → <code>(expr (call (call f 1) 2))</code></li>
      <li>Empty block <code>{}</code> → <code>(block)</code>; bare <code>return;</code> → <code>(return)</code>.</li>
    </ul>
  </li>
</ul>`
    },
    {
      h: 'Worked example 1 (simple): FIRST/FOLLOW across nullable chains (Lesson 07 Drill 1.1 & 1.2, Python-verified)',
      html: `<p><strong>Grammar 1 (Nullable chain stopping at non-nullable <code>C</code>):</strong> <code>S → A B C D E</code>, <code>A → a | ε</code>, <code>B → b | ε</code>, <code>C → c</code>, <code>D → d | ε</code>, <code>E → e | ε</code>.</p>
<div class="tablewrap"><table>
<thead><tr><th>Non-terminal</th><th><code>FIRST</code></th><th><code>FOLLOW</code></th><th>Why</th></tr></thead>
<tbody>
<tr><td><code>S</code></td><td><code>{a, b, c}</code></td><td><code>{$}</code></td><td><code>A</code> and <code>B</code> are nullable, so <code>FIRST(S)</code> pulls <code>a</code>, <code>b</code>, AND <code>c</code>; stops at non-nullable <code>C</code> (so <code>ε ∉ FIRST(S)</code>!).</td></tr>
<tr><td><code>A</code></td><td><code>{a, ε}</code></td><td><code>{b, c}</code></td><td>Followed by <code>B C</code>: gets <code>FIRST(B)−{ε} = {b}</code>, and since <code>B</code> is nullable, also <code>FIRST(C) = {c}</code>.</td></tr>
<tr><td><code>B</code></td><td><code>{b, ε}</code></td><td><code>{c}</code></td><td>Followed by non-nullable <code>C</code> → <code>{c}</code>.</td></tr>
<tr><td><code>C</code></td><td><code>{c}</code></td><td><code>{d, e, $}</code></td><td>Followed by nullable <code>D</code>, nullable <code>E</code>, then end of <code>S</code> → <code>{d} ∪ {e} ∪ FOLLOW(S)</code>.</td></tr>
<tr><td><code>D</code></td><td><code>{d, ε}</code></td><td><code>{e, $}</code></td><td>Followed by nullable <code>E</code> → <code>{e} ∪ FOLLOW(S)</code>.</td></tr>
<tr><td><code>E</code></td><td><code>{e, ε}</code></td><td><code>{$}</code></td><td>Ends <code>S</code> → <code>FOLLOW(S)</code>.</td></tr>
</tbody></table></div>

<p><strong>Grammar 2 (Every RHS of <code>S</code> is nullable — Lesson 07 Drill 1.2):</strong> <code>S → A C B | C b B | B a</code>, <code>A → d a | B C</code>, <code>B → g | ε</code>, <code>C → h | ε</code>.<br>
Python-verified sets:<br>
• <code>FIRST(B) = {g, ε}</code>, <code>FIRST(C) = {h, ε}</code>, <code>FIRST(A) = {d, g, h, ε}</code> (since <code>B C</code> is nullable!), <code>FIRST(S) = {a, b, d, g, h, ε}</code> (since <code>A C B</code> is nullable!).<br>
• <code>FOLLOW(S) = {$}</code>, <code>FOLLOW(A) = {g, h, $}</code>, <code>FOLLOW(B) = {a, g, h, $}</code>, <code>FOLLOW(C) = {b, g, h, $}</code>.</p>`
    },
    {
      h: 'Worked example 2 (exam level): full end-to-end LL(1) construction & trace (Lesson 07 Slides 13–19 & 2025/26 Exam Q5)',
      html: `<p>Given the classic expression grammar after left-recursion elimination: <code>E → T E'</code>, <code>E' → + T E' | ε</code>, <code>T → F T'</code>, <code>T' → * F T' | ε</code>, <code>F → (E) | id</code>:</p>
<p><strong>1. FIRST and FOLLOW Sets:</strong></p>
<div class="tablewrap"><table>
<thead><tr><th>NT</th><th><code>FIRST</code></th><th><code>FOLLOW</code></th></tr></thead>
<tbody>
<tr><td><code>E</code></td><td><code>{(, id}</code></td><td><code>{), $}</code></td></tr>
<tr><td><code>E'</code></td><td><code>{+, ε}</code></td><td><code>{), $}</code></td></tr>
<tr><td><code>T</code></td><td><code>{(, id}</code></td><td><code>{+, ), $}</code></td></tr>
<tr><td><code>T'</code></td><td><code>{*, ε}</code></td><td><code>{+, ), $}</code></td></tr>
<tr><td><code>F</code></td><td><code>{(, id}</code></td><td><code>{*, +, ), $}</code></td></tr>
</tbody></table></div>

<p><strong>2. LL(1) Predictive Parsing Table <code>M[A, a]</code> (13 filled cells, zero conflicts → LL(1)!):</strong></p>
<div class="tablewrap"><table>
<thead><tr><th></th><th><code>id</code></th><th><code>+</code></th><th><code>*</code></th><th><code>(</code></th><th><code>)</code></th><th><code>$</code></th></tr></thead>
<tbody>
<tr><td><code>E</code></td><td><code>E → T E'</code></td><td></td><td></td><td><code>E → T E'</code></td><td></td><td></td></tr>
<tr><td><code>E'</code></td><td></td><td><code>E' → + T E'</code></td><td></td><td></td><td><code>E' → ε</code></td><td><code>E' → ε</code></td></tr>
<tr><td><code>T</code></td><td><code>T → F T'</code></td><td></td><td></td><td><code>T → F T'</code></td><td></td><td></td></tr>
<tr><td><code>T'</code></td><td></td><td><code>T' → ε</code></td><td><code>T' → * F T'</code></td><td></td><td><code>T' → ε</code></td><td><code>T' → ε</code></td></tr>
<tr><td><code>F</code></td><td><code>F → id</code></td><td></td><td></td><td><code>F → (E)</code></td><td></td><td></td></tr>
</tbody></table></div>

<p><strong>3. Complete 17-Row Trace on <code>id + id * id $</code> (stack top on the right!):</strong></p>
<div class="tablewrap"><table>
<thead><tr><th>Step</th><th>Stack (top right)</th><th>Remaining Input</th><th>Action</th></tr></thead>
<tbody>
<tr><td>1</td><td><code>$ E</code></td><td><code>id + id * id $</code></td><td><code>E → T E'</code> (push <code>E'</code> then <code>T</code>)</td></tr>
<tr><td>2</td><td><code>$ E' T</code></td><td><code>id + id * id $</code></td><td><code>T → F T'</code></td></tr>
<tr><td>3</td><td><code>$ E' T' F</code></td><td><code>id + id * id $</code></td><td><code>F → id</code></td></tr>
<tr><td>4</td><td><code>$ E' T' id</code></td><td><code>id + id * id $</code></td><td><strong>match <code>id</code></strong></td></tr>
<tr><td>5</td><td><code>$ E' T'</code></td><td><code>+ id * id $</code></td><td><code>T' → ε</code> (since <code>+ ∈ FOLLOW(T')</code>)</td></tr>
<tr><td>6</td><td><code>$ E'</code></td><td><code>+ id * id $</code></td><td><code>E' → + T E'</code></td></tr>
<tr><td>7</td><td><code>$ E' T +</code></td><td><code>+ id * id $</code></td><td><strong>match <code>+</code></strong></td></tr>
<tr><td>8</td><td><code>$ E' T</code></td><td><code>id * id $</code></td><td><code>T → F T'</code></td></tr>
<tr><td>9</td><td><code>$ E' T' F</code></td><td><code>id * id $</code></td><td><code>F → id</code></td></tr>
<tr><td>10</td><td><code>$ E' T' id</code></td><td><code>id * id $</code></td><td><strong>match <code>id</code></strong></td></tr>
<tr><td>11</td><td><code>$ E' T'</code></td><td><code>* id $</code></td><td><code>T' → * F T'</code></td></tr>
<tr><td>12</td><td><code>$ E' T' F *</code></td><td><code>* id $</code></td><td><strong>match <code>*</code></strong></td></tr>
<tr><td>13</td><td><code>$ E' T' F</code></td><td><code>id $</code></td><td><code>F → id</code></td></tr>
<tr><td>14</td><td><code>$ E' T' id</code></td><td><code>id $</code></td><td><strong>match <code>id</code></strong></td></tr>
<tr><td>15</td><td><code>$ E' T'</code></td><td><code>$</code></td><td><code>T' → ε</code></td></tr>
<tr><td>16</td><td><code>$ E'</code></td><td><code>$</code></td><td><code>E' → ε</code></td></tr>
<tr><td>17</td><td><code>$</code></td><td><code>$</code></td><td><strong>ACCEPT</strong></td></tr>
</tbody></table></div>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Putting <code>ε</code> in a <code>FOLLOW</code> set.</strong> NEVER! <code>ε</code> can belong to <code>FIRST</code>, never to <code>FOLLOW</code>; <code>$</code> can belong to <code>FOLLOW</code>, never to <code>FIRST</code>.</li>
  <li><strong>Missing a nullable LL(1) collision (LMS Test 2 Q2!).</strong> In <code>S → A B, A → a | ε, B → a | b</code>, <code>FIRST(A) = {a, ε}</code> and <code>FOLLOW(A) = FIRST(B) = {a, b}</code>. Since <code>a ∈ FIRST(A) ∩ FOLLOW(A)</code>, cell <code>M[A, a]</code> holds BOTH <code>A → a</code> AND <code>A → ε</code> → <strong>NOT LL(1)</strong>! Always verify <code>FIRST(α) ∩ FOLLOW(A) = ∅</code> whenever <code>A</code> is nullable!</li>
  <li><strong>Pushing RHS symbols onto the LL(1) stack in forward order instead of reverse order.</strong> Expanding <code>S → ( L )</code> must push <code>)</code> first, then <code>L</code>, then <code>(</code> so <code>(</code> sits on top: stack becomes <code>$ ) L (</code>!</li>
  <li><strong>Forgetting to reset <code>self.depth = 0</code> or advancing AFTER checking in <code>synchronise()</code>.</strong> Advancing first guarantees forward progress and prevents infinite loops on a statement-starting keyword.</li>
  <li><strong>Mis-ordering Kobo prefix AST precedence (LMS Test 2 Q30).</strong> In <code>print -a * b + c;</code>, unary <code>-</code> binds tighter than <code>*</code> which binds tighter than <code>+</code>, so the AST is <code>(print (+ (* (- a) b) c))</code> — NOT <code>(- (* a (+ b c)))</code>!</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>C6 completes Top-Down Parsing (Lessons 05–07 + CA2). Yet top-down LL(1) has real blind spots: it cannot handle left recursion without rewriting the grammar, and even simple non-ambiguous grammars needing 2 tokens of lookahead or assignment l-values (<code>a = 1</code> vs <code>a + 1</code>) fail LL(1). Topics <strong>C7 and C8</strong> turn the parse upside down—<strong>Bottom-Up Parsing</strong>—where the parser delays choosing a production until it has already seen the <em>entire</em> right-hand side!</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p>LL(1) is the single highest-mark calculation block in PAU exams (Q1(a) in 2025 = 12 mks; Q4(c), Q5, and Q6(b) in 2025/26 = 34 combined mks!). Be fluent in: (1) computing <code>FIRST</code> and <code>FOLLOW</code> with nullable chains; (2) building <code>M[A, a]</code> and citing exact conflicting cells if not LL(1); (3) tracing the <code>STACK | INPUT | ACTION</code> table with reversed RHS pushes; (4) explaining why production compilers use recursive descent (error messages, recovery, debugging); and (5) answering Kobo CA2 design questions (<code>assignment()</code> deferred check + <code>Ok(other)</code>, <code>call()</code> while-loop, <code>synchronise()</code> advance-first + 6 keywords + <code>depth = 0</code>, <code>MAX_NESTING = 250</code>, and exact <code>--ast</code> prefix notation).</p>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'Why do production compilers like Clang, rustc, Roslyn, and TypeScript use hand-written recursive-descent parsers rather than generated LR tables?',
      a: `<p>As Lesson 06 Slide 4 and Slide 21 emphasise, production compilers do <em>not</em> choose recursive descent merely "because it is simple". They choose it for three concrete engineering advantages: (1) far clearer, context-aware <strong>error messages</strong>; (2) finer-grained <strong>error recovery</strong> (like Kobo's panic-mode synchronisation); and (3) direct <strong>debuggability</strong>—an engineer can step through one function per grammar rule in a debugger instead of tracing an opaque generated state table.</p>`
    },
    {
      kind: 'Understanding',
      q: 'Why does Kobo\'s assignment() function parse the left-hand side with self.or()? first instead of checking for IDENTIFIER followed by EQUAL directly?',
      a: `<p>Because <code>assignment → IDENTIFIER "=" assignment | or</code> is <strong>not LL(1)</strong>: both an assignment <code>a = 1</code> and an ordinary expression <code>a + 1</code> begin with <code>IDENTIFIER</code>, and invalid assignment targets like <code>f(x) = 1</code> place <code>=</code> arbitrarily many tokens later (Lesson 06 Slides 18–19). Parsing the left side with <code>self.or()?</code> once—with zero backtracking—handles both cases cleanly: if <code>=</code> does not follow, <code>assignment()</code> simply returns <code>Ok(target)</code>; if <code>=</code> does follow, it recursively parses the right side with <code>self.assignment()?</code> (making assignment right-associative), verifies that <code>target</code> is an <code>Expr::Variable</code>, and if not, calls <code>error_at(&amp;equals, "Cannot assign to this expression.")</code> while returning <code>Ok(other)</code> so parsing continues smoothly.</p>`
    },
    {
      kind: 'Application',
      q: 'Test whether S → A B, A → a | ε, B → a | b is LL(1). If not, pinpoint the exact conflicting table cell and both productions in it.',
      a: `<p>Compute sets:<br>
• <code>FIRST(B) = {a, b}</code>; <code>FIRST(A) = {a, ε}</code>; <code>FIRST(S) = {a, b}</code>.<br>
• <code>FOLLOW(S) = {$}</code>; <code>FOLLOW(B) = {$}</code>; <code>FOLLOW(A) = FIRST(B) = {a, b}</code>.<br>
Now fill row <code>A</code>: production <code>A → a</code> goes into <code>M[A, a]</code>; production <code>A → ε</code> goes into every terminal in <code>FOLLOW(A) = {a, b}</code>, namely <code>M[A, a]</code> and <code>M[A, b]</code>.<br>
<strong>Conflict in cell <code>M[A, a]</code>:</strong> holds BOTH <code>A → a</code> and <code>A → ε</code>! Therefore the grammar is <strong>NOT LL(1)</strong> (LMS Test 2 Q2).</p>`
    },
    {
      kind: 'Application',
      q: 'Write the exact Kobo --ast output for: (a) print -a * b + c; (b) print (1 + 2) * 3; (c) var x; (d) f(1)(2);.',
      a: `<p><strong>(a)</strong> <code>(print (+ (* (- a) b) c))</code> — unary <code>-</code> binds tightest, then <code>*</code>, then <code>+</code>.<br>
<strong>(b)</strong> <code>(print (* (group (+ 1 2)) 3))</code> — explicit brackets are preserved as <code>(group ...)</code>.<br>
<strong>(c)</strong> <code>(var x)</code> — missing initialiser is stored as <code>None</code>, never printed as <code>nil</code>.<br>
<strong>(d)</strong> <code>(expr (call (call f 1) 2))</code> — <code>call()</code>'s <code>while</code> loop wraps chained calls left-associatively inside an expression statement <code>(expr ...)</code>.</p>`
    },
    {
      kind: 'Exam style',
      marks: 6,
      q: 'For S → ( L ) | a, L → S L\', L\' → , S L\' | ε: (i) compute FIRST and FOLLOW (2 mks); (ii) build the LL(1) table (2 mks); (iii) trace ( a , a ) showing stack, input, and action (2 mks).',
      a: `<p><strong>(i) FIRST &amp; FOLLOW (Lesson 07 Slides 40–43):</strong><br>
<code>FIRST(S) = {(, a}</code>, <code>FOLLOW(S) = {,, ), $}</code>; <code>FIRST(L) = {(, a}</code>, <code>FOLLOW(L) = {)}</code>; <code>FIRST(L') = {,, ε}</code>, <code>FOLLOW(L') = {)}</code>.<br>
<strong>(ii) LL(1) Table (no conflicts → LL(1)):</strong><br>
• <code>M[S, (] = S → (L)</code>, <code>M[S, a] = S → a</code>.<br>
• <code>M[L, (] = L → SL'</code>, <code>M[L, a] = L → SL'</code>.<br>
• <code>M[L', ,] = L' → ,SL'</code>, <code>M[L', )] = L' → ε</code>.<br>
<strong>(iii) 12-Row Trace on <code>( a , a ) $</code>:</strong><br>
1. <code>$ S</code> | <code>(a,a)$</code> → <code>S→(L)</code>; 2. <code>$ ) L (</code> → match <code>(</code>; 3. <code>$ ) L</code> → <code>L→SL'</code>; 4. <code>$ ) L' S</code> → <code>S→a</code>; 5. <code>$ ) L' a</code> → match <code>a</code>; 6. <code>$ ) L'</code> | <code>,a)$</code> → <code>L'→,SL'</code>; 7. <code>$ ) L' S ,</code> → match <code>,</code>; 8. <code>$ ) L' S</code> → <code>S→a</code>; 9. <code>$ ) L' a</code> → match <code>a</code>; 10. <code>$ ) L'</code> | <code>)$</code> → <code>L'→ε</code>; 11. <code>$ )</code> → match <code>)</code>; 12. <code>$</code> | <code>$</code> → <strong>ACCEPT</strong>.</p>`
    },
    {
      kind: 'Tricky',
      q: 'In Kobo\'s synchronise(), explain TWO catastrophic bugs that happen if (a) you check the 6 statement keywords BEFORE self.current += 1, and (b) you omit self.depth = 0.',
      a: `<p><strong>(a) Checking before advancing:</strong> Suppose a parse error occurs on a token like <code>var</code> or <code>print</code> (or right after a <code>;</code>). If <code>synchronise()</code> checks <code>peek()</code> before calling <code>self.current += 1</code>, it sees a statement keyword immediately and returns without consuming any token; the top-level loop calls <code>declaration()</code> on the exact same broken token again, causing an <strong>infinite loop</strong>.<br>
<strong>(b) Omitting <code>self.depth = 0</code>:</strong> In <code>statement()</code>, <code>self.depth += 1</code> runs before <code>statement_inner()</code>, and <code>self.depth -= 1</code> runs after. When an error unwinds via <code>?</code>, every pending <code>depth -= 1</code> on the call stack is skipped! Without resetting <code>self.depth = 0</code> inside <code>synchronise()</code>, repeated recovered errors leak nesting depth permanently until valid later statements falsely trigger <code>Too deeply nested.</code></p>`
    }
  ]
}
]);

/* 40-sen313-13-topics-d.js */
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

/* 40-sen313-14-topics-e.js */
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

/* 40-sen313-80-defs.js */
addDefs('sen313', [
  { term: 'Compiler', def: '<p>A program that reads a program in a source language and writes an equivalent (and usually faster or smaller) program in a target language, reporting errors along the way and refusing to translate broken programs.</p>', src: 'Lesson 01, Slides 12 & 14–15' },
  { term: 'Interpreter', def: '<p>A language processor that does not produce a target program; it walks the source program and executes its operations directly on the input, statement by statement.</p>', src: 'Lesson 01, Slide 16' },
  { term: 'Hybrid Translator & JIT Compiler', def: '<p>A system (such as Java\'s <code>javac</code> + JVM) that first compiles source code into an intermediate form (bytecode) and then runs it on a runtime that either interprets the bytecode or Just-In-Time (JIT) compiles hot code into native machine code while running.</p>', src: 'Lesson 01, Slide 18' },
  { term: 'Language-Processing System (External Toolchain)', def: '<p>The four external translators a source program passes through: <strong>Preprocessor</strong> (gathers files, expands macros) → <strong>Compiler</strong> (produces assembly) → <strong>Assembler</strong> (produces relocatable machine code) → <strong>Linker / Loader</strong> (joins pieces, resolves addresses, pulls in libraries, loads into memory).</p>', src: 'Lesson 01, Slide 20' },
  { term: 'Six Phases of a Compiler', def: '<p>1. Lexical Analysis (tokens) → 2. Syntax Analysis (syntax tree) → 3. Semantic Analysis (annotated tree) → 4. Intermediate Code Gen (three-address code) → 5. Code Optimisation (better IR) → 6. Code Generation (target code), all sharing the <strong>Symbol Table</strong> and <strong>Error Handler</strong>.</p>', src: 'Lesson 01, Slide 21' },
  { term: 'Front End (Analysis) vs Back End (Synthesis) — m + n Split', def: '<p>The <strong>Front End (analysis)</strong> maps source → IR (lexical, syntax, semantic analysis; depends on source language, knows nothing about the machine). The <strong>Back End (synthesis)</strong> maps IR → target (optimisation, code gen; depends on target machine, knows nothing about the source language). Supporting <em>m</em> languages on <em>n</em> machines needs <code>m + n</code> components instead of <code>m × n</code>.</p>', src: 'Lesson 01, Slides 22 & 41' },
  { term: 'Three-Address Code (TAC)', def: '<p>A low-level intermediate representation of assembly-like instructions with at most one operator per instruction, at most three operands, compiler-generated temporary names (<code>t1, t2, …</code>), and no machine registers or addresses.</p>', src: 'Lesson 01, Slides 30 & 42' },
  { term: 'Code Optimisation Objectives', def: '<p>Transforming IR to do the same thing with less work — making target code <strong>faster</strong>, <strong>shorter</strong>, or <strong>consuming less power</strong>. "Optimisation" means <em>better</em>, never literally optimal (which is unsolvable).</p>', src: 'Lesson 01, Slides 31 & 40/43' },
  { term: 'Four Error Categories', def: '<p><strong>Lexical:</strong> a character that begins no token (e.g. <code>@</code>). <strong>Syntactic:</strong> tokens in an order forbidden by the grammar (e.g. missing <code>;</code> or <code>var 1x = 2;</code>). <strong>Semantic:</strong> legal tree with impossible meaning (e.g. <code>"a" + 1</code>). <strong>Logical:</strong> legal program that computes the wrong answer (compiler cannot catch it).</p>', src: 'Lesson 01, Slides 35 & 49' },
  { term: 'Lexical Analysis (Scanner / Lexer)', def: '<p>Phase 1 of compilation and the only phase that sees raw source text: strips whitespace and comments, groups characters into lexemes (scanning), attaches token categories and attributes (lexing), stamps line numbers, and emits a token stream.</p>', src: 'Lesson 02, Slides 3 & 5' },
  { term: 'Token', def: '<p>The abstract lexical category plus an optional attribute value — emitted as a pair <code>(token-name, attribute-value)</code> — that the parser reads (e.g., <code>NUMBER</code>, <code>IDENTIFIER</code>, <code>WHILE</code>). Kobo has 34 token types, giving each of its 12 keywords its own token type.</p>', src: 'Lesson 02, Slides 4 & 7–9' },
  { term: 'Pattern', def: '<p>The formal rule (typically a regular expression or regular definition) describing the set of strings belonging to a token category (e.g. <code>digit+ ( . digit+ )?</code>).</p>', src: 'Lesson 02, Slide 4' },
  { term: 'Lexeme', def: '<p>An actual concrete sequence of characters in the source file that matches a token\'s pattern (e.g. <code>12.75</code>, <code>rate</code>, <code>while</code>). <em>One pattern, one token, many lexemes.</em></p>', src: 'Lesson 02, Slide 4' },
  { term: 'Alphabet (Σ), String, Empty String (ε) & Language', def: '<p>An <strong>alphabet Σ</strong> is a finite set of symbols; a <strong>string</strong> is a finite sequence of symbols from Σ with length <code>|s|</code>; the <strong>empty string ε</strong> has <code>|ε| = 0</code>; a <strong>language</strong> is any set of strings over Σ.</p>', src: 'Lesson 02, Slide 12' },
  { term: 'Regular Expression (RE)', def: '<p>Inductively defined notation: <em>basis</em> <code>ε</code> and any <code>a ∈ Σ</code>; <em>induction</em> <code>r | s</code> (union), <code>r s</code> (concatenation), <code>r*</code> (Kleene closure, zero or more), and <code>(r)</code>. Precedence (tightest to loosest): <code>*</code> &gt; concatenation &gt; <code>|</code>. Shorthands: <code>r+ = r r*</code>, <code>r? = r | ε</code>.</p>', src: 'Lesson 02, Slides 14–15' },
  { term: 'Regular Definition', def: '<p>A sequence of named regular expressions (<code>d₁ → r₁, …, dₙ → rₙ</code>) where each name is defined strictly in terms of symbols in Σ and <em>earlier</em> names (no recursion).</p>', src: 'Lesson 02, Slide 19' },
  { term: 'Longest Match (Maximal Munch) & Keyword Priority', def: '<p>The two rules settling every lexical ambiguity: (1) <strong>Longest Match</strong> consumes the longest character prefix matching any valid pattern (<code>printer</code> → one <code>IDENTIFIER</code>; <code>&gt;=</code> → one <code>GREATER_EQUAL</code>); (2) <strong>Keyword Beats Identifier</strong> scans the whole word first, then looks it up in the keyword table.</p>', src: 'Lesson 02, Slide 23' },
  { term: 'Kobo EOF & String Line Rules', def: '<p>A closed multi-line string is stamped with its <strong>closing line</strong> (no escape sequences in Kobo source); an <strong>unterminated string</strong> is reported at its <strong>opening line</strong>. <code>EOF</code> takes the line of the <strong>last real token</strong>, or line <strong>1</strong> if the file has no tokens (empty or comments-only).</p>', src: 'Lesson 02, Slides 22 & 36 · Spec Sec 1.5 & 6.1' },
  { term: 'Finite Automaton & Deterministic Finite Automaton (DFA)', def: '<p>A 5-tuple <code>M = (Q, Σ, δ, q₀, F)</code> of states <code>Q</code>, alphabet <code>Σ</code>, transition function <code>δ : Q × Σ → Q</code> (no ε-moves, at most one edge per symbol; a <em>complete/total</em> DFA has an edge for every <code>(q, a)</code> using a trap state if needed), start state <code>q₀</code>, and accepting states <code>F</code>. Runs in O(1) per character.</p>', src: 'Lesson 03, Slides 4 & 6' },
  { term: 'Trap (Dead) State', def: '<p>A non-accepting DFA state whose outgoing edges on every symbol in <code>Σ</code> loop exclusively back to itself; required to make a DFA total/complete (and mandatory before taking a DFA\'s complement).</p>', src: 'Lesson 03, Slides 8 & 33' },
  { term: 'DFA Complementation Rule', def: '<p>For a <strong>complete (total)</strong> DFA recognising <code>L</code>, swapping accepting and non-accepting states (<code>F → Q − F</code>) yields a DFA recognising <code>Σ* − L</code>. Never valid on an incomplete DFA with missing edges!</p>', src: 'Lesson 03, Slides 9–11' },
  { term: 'Nondeterministic Finite Automaton (NFA)', def: '<p>A 5-tuple <code>M = (Q, Σ, δ, q₀, F)</code> with <code>δ : Q × (Σ ∪ {ε}) → 2<sup>Q</sup></code>: allows multiple edges on the same symbol, ε-transitions without reading input, and empty transition sets <code>∅</code> (no trap state needed). Accepts if <em>at least one</em> reachable path ends in <code>F</code>.</p>', src: 'Lesson 03, Slides 12 & 16–19' },
  { term: 'Thompson\'s Construction', def: '<p>Mechanical algorithm translating any regular expression into an equivalent ε-NFA by combining base fragments (<code>a</code>, <code>ε</code>) with rules for concatenation, alternation (<code>|</code>), Kleene star (<code>*</code>), and positive closure (<code>+</code>, star without the skip ε-edge). Preserves the invariant: every fragment has <strong>one start state and one final state</strong>.</p>', src: 'Lesson 03, Slides 23–24 & 49' },
  { term: 'ε-closure(q)', def: '<p>The set of all NFA states reachable from state <code>q</code> by following zero or more directed ε-transitions alone: <code>q</code> is always in <code>ε-closure(q)</code>.</p>', src: 'Lesson 03, Slide 29' },
  { term: 'ε-Removal (ε-NFA → NFA)', def: '<p>Algorithm eliminating ε-edges while keeping the same states <code>Q</code>: for every <code>q ∈ Q, a ∈ Σ</code>, set <code>δ\'(q, a) = ε-closure(δ(ε-closure(q), a))</code>, and mark <code>q</code> accepting iff <code>ε-closure(q) ∩ F ≠ ∅</code>.</p>', src: 'Lesson 03, Slides 38–43' },
  { term: 'Subset (Powerset) Construction (NFA → DFA)', def: '<p>Mechanical conversion from an (ε-)NFA to an equivalent DFA: each DFA state is a subset of NFA states; start state is <code>ε-closure({q₀})</code>; transitions are <code>δ<sub>D</sub>(S, a) = ε-closure(⋃<sub>q∈S</sub> δ(q, a))</code>; a subset accepts iff it contains an NFA accepting state; <code>∅</code> is the trap state.</p>', src: 'Lesson 04, Slides 3–4 & 33' },
  { term: 'Equivalent States & k-Equivalence', def: '<p>Two DFA states <code>A</code> and <code>B</code> are <strong>equivalent</strong> if for every string <code>X ∈ Σ*</code>, <code>δ(A, X) ∈ F ⇔ δ(B, X) ∈ F</code>. They are <strong>0-equivalent</strong> if both accept or both reject, and <strong>k-equivalent</strong> if they are <code>(k−1)</code>-equivalent and transition into the same <code>(k−1)</code>-group on every symbol.</p>', src: 'Lesson 04, Slide 15' },
  { term: 'DFA Minimisation (Partition Method)', def: '<p>6-step algorithm producing the unique smallest equivalent DFA: (1) draw transition table; (2) <strong>delete unreachable states first</strong>; (3) form 0-Equivalence <code>{Q−F} {F}</code>; (4) iteratively split groups whose states transition to different groups on any symbol; (5) stop when <code>k-Equivalence == (k−1)-Equivalence</code>; (6) collapse each final group into one state.</p>', src: 'Lesson 04, Slides 16 & 19' },
  { term: 'Unreachable State', def: '<p>A DFA state with no directed path from the start state <code>q₀</code>; MUST be removed before partition refinement because equivalence checks cannot detect unreachability.</p>', src: 'Lesson 04, Slides 16 & 46' },
  { term: 'Context-Free Grammar (CFG)', def: '<p>A 4-tuple <code>G = (N, T, P, S)</code> of non-terminals <code>N</code>, terminals <code>T</code>, productions <code>A → α</code> (single non-terminal on LHS), and start symbol <code>S</code>. Expresses unbounded nesting (e.g. balanced brackets) that DFAs cannot count.</p>', src: 'Lesson 05, Slides 3–4' },
  { term: 'Leftmost vs Rightmost Derivation', def: '<p>A <strong>leftmost derivation</strong> replaces the leftmost non-terminal at every step (built top-down by LL parsers); a <strong>rightmost derivation</strong> replaces the rightmost non-terminal at every step (built in reverse by bottom-up LR/shift-reduce parsers).</p>', src: 'Lesson 05, Slides 16–17' },
  { term: 'Parse Tree (CST) vs Abstract Syntax Tree (AST)', def: '<p>A <strong>parse tree (concrete syntax tree)</strong> has <code>S</code> at the root, every applied grammar production as an internal node, and tokens at the leaves. An <strong>Abstract Syntax Tree (AST)</strong> keeps only the semantic operators/constructs and drops syntactic noise such as chain rules (<code>E → T → F</code>) and punctuation.</p>', src: 'Lesson 01 Slide 39 · Lesson 05 Slide 18 · CA2 Slide 2' },
  { term: 'Ambiguous Grammar', def: '<p>A CFG for which at least one string in <code>L(G)</code> has <strong>two or more distinct parse trees</strong> (equivalently ≥ 2 distinct leftmost derivations, or ≥ 2 distinct rightmost derivations). No ambiguous grammar is LL(k) or LR(k) for any <code>k</code>.</p>', src: 'Lesson 05, Slide 19 · Lesson 07, Slide 35' },
  { term: 'Precedence Stratification & Associativity in CFGs', def: '<p>Eliminating expression ambiguity by dedicating <strong>one non-terminal per precedence level</strong> (lowest precedence at top, highest at bottom) and encoding associativity via recursion direction: <strong>left-recursive</strong> (<code>E → E - T | T</code>) → left-associative; <strong>right-recursive</strong> (<code>E → T - E | T</code>) → right-associative.</p>', src: 'Lesson 05, Slides 23–24' },
  { term: 'Dangling Else Ambiguity & Kobo Rule', def: '<p>In <code>if (a) if (b) s1; else s2;</code>, an unstratified <code>if-else</code> grammar allows <code>n</code> parse trees for <code>n</code> nested <code>if</code>s and one <code>else</code>. Kobo\'s rule (and standard compiler practice): an <code>else</code> binds to the <strong>nearest unmatched <code>if</code></strong>.</p>', src: 'Lesson 05, Slides 27–31 · Spec Sec 3.1' },
  { term: 'Recursive Descent Parser', def: '<p>A predictive top-down parser with one function per grammar non-terminal (using the host call stack); used in Kobo (CA2) as well as Clang, GCC C++, Roslyn, TypeScript, and rustc for superior error messages, recovery, and debuggability.</p>', src: 'Lesson 06, Slides 4–6 · CA2' },
  { term: 'Left Recursion (Direct & Indirect) & Elimination', def: '<p>A grammar is left recursive if <code>A ⇒<sup>+</sup> Aα</code> (direct if <code>A → Aα</code>; indirect via intermediate non-terminals). Eliminating direct left recursion rewrites <code>A → Aα | β</code> to <code>A → βA\'</code>, <code>A\' → αA\' | ε</code>. Preserves the language but flips tree associativity from left to right (which is why Kobo uses EBNF <code>while</code> loops instead).</p>', src: 'Lesson 06, Slides 7–13' },
  { term: 'Left Factoring', def: '<p>Rewriting alternatives sharing a longest common prefix <code>A → αβ₁ | αβ₂</code> into <code>A → αA\'</code>, <code>A\' → β₁ | β₂</code> (repeated until no two alternatives share a first symbol) so a top-down parser defers its choice until the distinguishing token arrives. Does NOT remove ambiguity.</p>', src: 'Lesson 06, Slides 15–16' },
  { term: 'FIRST(X) & Nullable Symbol', def: '<p>A symbol <code>X</code> is <strong>nullable</strong> if <code>X ⇒* ε</code>. <code>FIRST(X)</code> is the set of terminals that can begin strings derived from <code>X</code>, plus <code>ε</code> if <code>X</code> is nullable (walking across nullable prefixes in <code>X → Y₁Y₂…Yₖ</code>).</p>', src: 'Lesson 07, Slides 9 & 11' },
  { term: 'FOLLOW(A)', def: '<p>The set of terminals (and <code>$</code> for/from the start symbol — <strong>NEVER <code>ε</code></strong>!) that can appear immediately to the right of non-terminal <code>A</code> in some valid sentential form. Used in LL(1) to decide when to apply <code>A → ε</code>, and in SLR(1) to gate reductions.</p>', src: 'Lesson 07, Slides 10 & 12' },
  { term: 'LL(1) Grammar & Predictive Table', def: '<p><strong>L</strong>eft-to-right scan, <strong>L</strong>eftmost derivation, <strong>1</strong> token lookahead. A CFG is LL(1) iff every cell <code>M[A, a]</code> (filled via <code>FIRST(α)</code>, plus <code>FOLLOW(A)</code> if <code>ε ∈ FIRST(α)</code>) holds at most one production. Four causes of non-LL(1): left recursion, common prefix, <code>k &gt; 1</code> lookahead needed, ambiguity.</p>', src: 'Lesson 07, Slides 4, 16 & 23' },
  { term: 'Panic-Mode Synchronisation & MAX_NESTING', def: '<p>Kobo CA2\'s parse-error recovery: <code>synchronise()</code> resets <code>self.depth = 0</code>, ALWAYS advances <code>self.current += 1</code> <em>first</em> (preventing infinite loops), then skips tokens until just after <code>;</code> or right before <code>fun, var, if, while, print, return</code>. <code>MAX_NESTING = 250</code> caps recursive-descent nesting depth with <code>Too deeply nested.</code></p>', src: 'CA2 Slides 62, 65, 72–76 · Spec Sec 5.2' },
  { term: 'Shift-Reduce Parsing & Handle', def: '<p>Bottom-up parsing using four actions (<code>shift</code>, <code>reduce</code>, <code>accept</code>, <code>error</code>) on a record stack (<code>$</code> → <code>$ S</code>). A <strong>handle</strong> is a substring on top of the stack matching a production RHS whose reduction reverses one step of a valid rightmost derivation.</p>', src: 'Lesson 08, Slides 4–6' },
  { term: 'Shift-Reduce vs Reduce-Reduce Conflict', def: '<p>A <strong>shift-reduce conflict</strong> occurs when a state can both reduce a completed RHS and shift the current lookahead; a <strong>reduce-reduce conflict</strong> occurs when two different productions can reduce on the same lookahead (usually a grammar bug).</p>', src: 'Lesson 08, Slides 12–13' },
  { term: 'Operator Grammar', def: '<p>A CFG qualifying for operator-precedence parsing: (1) <strong>no <code>ε</code>-production</strong> anywhere, and (2) <strong>no two adjacent non-terminals</strong> on any right-hand side.</p>', src: 'Lesson 08, Slide 16' },
  { term: 'LEADING(A) & TRAILING(A)', def: '<p><code>LEADING(A)</code> is the set of terminals that can appear as the <em>first</em> terminal (at most one non-terminal deep) in any string derived from <code>A</code>; <code>TRAILING(A)</code> is the mirror set of <em>last</em> terminals. Used to fill operator-precedence tables (<code>&lt;, =, &gt;</code>).</p>', src: 'Lesson 08, Slides 18–20' },
  { term: 'Operator-Precedence Parsing & N-Equivalence', def: '<p>Bottom-up parser comparing the topmost <em>terminal</em> on the stack <code>a</code> with lookahead <code>b</code>: shift on <code>a &lt; b</code> or <code>a = b</code>; reduce on <code>a &gt; b</code>. Ignores non-terminal names (treats all non-terminals as generic <code>N</code>) and breaks on overloaded unary/binary minus.</p>', src: 'Lesson 08, Slides 23–26' },
  { term: 'Augmented Grammar, LR(0) Item, closure & goto', def: '<p>Adding <code>(0) S\' → S</code> gives a unique accept state. An <strong>LR(0) item</strong> puts a dot <code>·</code> in an RHS showing progress. <code>closure(I)</code> expands every non-terminal immediately after a dot; <code>goto(I, X)</code> advances dots past <code>X</code> and takes <code>closure</code>. All reachable sets form the <strong>Canonical Collection</strong>.</p>', src: 'Lesson 09, Slides 5–9' },
  { term: 'LR(0), SLR(1), CLR(1) & LALR(1) Hierarchy', def: '<p><code>LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)</code>. All run the same state-stack driver and differ only in where reduces go: <strong>LR(0)</strong> under all terminals; <strong>SLR(1)</strong> under global <code>FOLLOW(LHS)</code>; <strong>CLR(1)</strong> under per-item lookahead <code>FIRST(β a)</code>; <strong>LALR(1)</strong> merges identical CLR(1) cores and unions lookaheads (never adds SR conflicts, can add RR conflicts).</p>', src: 'Lesson 09, Slides 11–29' },
  { term: 'Semantic Analysis & Annotated Tree', def: '<p>Phase 3 of compilation: checks context-sensitive rules a CFG cannot express (declaration before use, call arity, operand types) and attaches bindings, types, and implicit conversions onto the syntax tree.</p>', src: 'Lesson 10, Slides 4–5' },
  { term: 'Symbol Table', def: '<p>A scoped record table (name, kind, scope depth, slot, line, type) supporting <code>declare</code>, <code>lookup</code> (innermost-first), and <code>leave / end_scope</code>. Implemented as a flat table (Kobo Resolver <code>Vec&lt;Local&gt;</code>), a stack of maps (Kobo <code>Environment</code>), or a parent-linked chain (for closures).</p>', src: 'Lesson 01 Slide 26 · Lesson 10 Slides 6–7 & 10' },
  { term: 'Lexical (Static) vs Dynamic Scope', def: '<p><strong>Lexical scope</strong> (Kobo) resolves every name purely from its enclosing lexical blocks in the source text; <strong>dynamic scope</strong> resolves names by walking the runtime call stack (seeing callers\' locals).</p>', src: 'Lesson 10, Slide 13' },
  { term: 'Closure vs Flat Call Frame (Kobo)', def: '<p>A <strong>closure</strong> is a function capturing the lexical scope in which it was declared so locals outlive their block. Kobo deliberately has <strong>no closures</strong>: each call pushes a flat frame floor in <code>Environment.frames</code> (capped at <code>MAX_FRAMES = 500</code>) and sees only its own locals plus globals.</p>', src: 'Lesson 01 Slide 47 · Lesson 10 Slide 11 · CA3 Slides 44–51' },
  { term: 'Static/Dynamic × Strong/Weak Typing', def: '<p><strong>Static vs Dynamic</strong> is <em>when</em> types are checked (compile time vs run time). <strong>Strong vs Weak</strong> is <em>whether</em> invalid operations raise an error rather than coercing implicitly. <strong>Kobo is Dynamically Typed and Strongly Typed</strong> (like Python and Ruby).</p>', src: 'Lesson 10, Slides 15–16' },
  { term: 'Synthesised vs Inherited Attributes (S-Attributed)', def: '<p><strong>Synthesised attributes</strong> are computed from children and flow <em>bottom-up</em> (e.g. expression type checking; a grammar with only synthesised attributes is <strong>S-attributed</strong>). <strong>Inherited attributes</strong> come from parent or siblings and flow <em>top-down or sideways</em> (e.g. C\'s <code>int a, b, c;</code>).</p>', src: 'Lesson 10, Slides 19–21' },
  { term: 'Kobo Resolver (declare → init → define) & Zero-Error Rule', def: '<p>Kobo\'s static pass walking each function at <code>depth = 1</code> then the script at <code>depth = 0</code>, recording <code>Local { depth, slot }</code> or <code>Global</code>. Declaring with <code>initialised: false</code> before resolving the initialiser lets <code>var a = a + 1;</code> read the outer/earlier <code>a</code>. Reports <strong>zero errors</strong> and never alters output.</p>', src: 'CA3 Slides 3–11 & 35–43 · Spec Sec 7' },
  { term: 'Kobo Truthiness, Short-Circuit Operands & Exit Codes', def: '<p>Only <code>false</code> and <code>nil</code> are falsey (<code>0</code> and <code>""</code> are truthy). <code>and</code>/<code>or</code> short-circuit and return an <strong>operand</strong> (not a bool). Exit codes: <strong><code>0</code></strong> (clean run), <strong><code>65</code></strong> (scan or parse error, zero stdout), <strong><code>70</code></strong> (runtime error, after prior stdout).</p>', src: 'Spec Sec 2.1, 4.1 & 5 · Lesson 10 Slides 18 & 27–32' }
]);

/* 40-sen313-90-past.js */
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

/* 40-sen313-95-guide.js */
setGuide('sen313', `
<h3 class="nb">Exam Date, Structure &amp; Syllabus Scope (Updated 3 Dec)</h3>
<p><strong>PAU-SEN 313 / CSC 312 Compiler Construction I (3 Units).</strong> Exam date: <strong>Saturday 12 December 2026, 11:30 am – 2:30 pm</strong> (<strong>3 hours</strong>). Total weight: <strong>65 marks (65% of final course grade)</strong>.</p>
<div class="callout">
  <strong>Selection Rule (Course Outline <code>0.1</code> — 4 Questions Total, 65 Marks):</strong>
  <ul>
    <li><strong>Question 1 — COMPULSORY (20 marks):</strong> Applied C or Java program — lexical scanner DFA (stripping <code>//</code> comments &amp; <code>#include</code> headers, accepting states, tokenisation) and/or full end-to-end LL(1) grammar transformation, tables &amp; trace.</li>
    <li><strong>Choose TWO of Questions 2, 3, and 4 (15 marks each = 30 marks):</strong> Finite Automata (NFA, Thompson, Powerset, Minimisation), CFGs/Ambiguity, Shift-Reduce &amp; Operator Precedence.</li>
    <li><strong>Choose ONE of Questions 5 and 6 (15 marks):</strong> LL(1) full construction/trace, Ambiguity/Left-Recursion fixes, LR/SLR/CLR/LALR tables &amp; traces, or Kobo Semantic/Resolver/Interpreter analysis.</li>
  </ul>
  <p><em>Note on past-paper wording:</em> Both 2024/25 and 2025/26 exam papers printed "Answer Question ONE (1) and any other three questions", while Course Outline <code>0.1</code> specifies the 2-of-(Q2–Q4) + 1-of-(Q5–Q6) split. Read the cover sheet instructions carefully in the hall and follow whatever is printed on the actual paper!</p>
</div>
<div class="warn"><span class="tag w">Syllabus Exclusion — Dec 3 Portal Update</span><strong><code>(old) Lesson 11.pptx</code> (Intermediate Code Generation: Three-Address Code, Quadruples, Triples, Indirect Triples) was REMOVED from the portal on 3 Dec and is EXCLUDED from the examinable syllabus!</strong> Only the high-level definition of Three-Address Code from <strong>Lesson 01 (Slides 30 &amp; 42)</strong> remains in scope. Your examinable scope is strictly <strong>Lessons 01–10 + CA1 Scanner, CA2 Parser, CA3 Resolver &amp; Interpreter Code Slides + Kobo Language Specification (v0.3)</strong>.</div>

<h3 class="nb">What Francis Okocha-Ojeah &amp; Taiwo Amoo Reward (Marking-Scheme Rules)</h3>
<ul>
  <li><strong>No raw Rust from scratch — ONLY explain &amp; trace Kobo:</strong> Francis confirmed you will <em>not</em> be asked to write Rust code from scratch, but you WILL be asked questions <strong>about</strong> the Kobo compiler you built (e.g., why <code>peek_next()</code> is needed on <code>5.</code>, why <code>assignment()</code> parses with <code>or()</code> first and returns <code>Ok(other)</code>, why <code>synchronise()</code> advances before checking and sets <code>depth = 0</code>, how <code>declare → init → define</code> handles <code>var a = a + 1;</code>, why Kobo has no closures, and exact Section 5.1 error strings + exit codes).</li>
  <li><strong>"A table or diagram with no working earns nothing" (Lessons 03, 04, 09):</strong> Always show intermediate steps: NFA tables &amp; ε-closures before subset DFA; explicit reachability check + group-destination working tables + repeating <code>(k)-Equivalence == (k−1)-Equivalence</code> for DFA minimisation; every unit/<code>ε</code> step in derivations; augmented numbered grammar + every item set with <code>"reached from"</code> (checking ALL built states!) + <code>FOLLOW</code> / lookaheads before LR tables.</li>
  <li><strong>Check your Appendix carefully:</strong> PAU past papers include a 2-page Appendix with <code>FIRST</code>, <code>FOLLOW</code>, <code>LEADING</code>, <code>TRAILING</code>, and Operator-Precedence rules — BOTH past papers accidentally truncated <code>ε</code> after <code>Follow(B) = First(β) except</code>! Always exclude <code>ε</code> from <code>FOLLOW</code>.</li>
</ul>

<h3 class="nb">Topic-by-Topic Exam Likelihood (Based on Past Papers &amp; LMS Tests)</h3>
<p><em>These patterns come strictly from analysing the 2024/25 &amp; 2025/26 papers, Course Outline 0.1, and LMS Tests 1–2 — not knowledge of the unseen exam.</em></p>
<div class="tablewrap"><table>
<thead><tr><th>Topics</th><th>Likelihood</th><th>Typical Marks</th><th>Core High-Yield Skills</th></tr></thead>
<tbody>
<tr><td><strong>C1–C2</strong> Pipeline, Tokens, Regex &amp; Q1 Scanner DFA</td><td>Guaranteed (Q1)</td><td>15–20</td><td>Draw single-start scanner DFA stripping <code>//</code> &amp; <code>#include</code>, list accepting states, itemise tokens, regex overlap traps</td></tr>
<tr><td><strong>C3–C4</strong> Thompson NFA, Subset DFA &amp; Minimisation</td><td>Very High (Q2–Q3)</td><td>7–12</td><td><code>ε-closure(move(S,a))</code> BFS queue + trap <code>∅</code>; unreachable-first + <code>k-Equivalence</code> table; complementation trap</td></tr>
<tr><td><strong>C5–C6</strong> CFGs, Ambiguity, Left-Rec/Factoring &amp; LL(1)</td><td>Guaranteed (Q4–Q6)</td><td>15–30</td><td>Write CFGs, draw 2 parse trees for ambiguity, remove LR/factor, <code>FIRST/FOLLOW</code>, <code>M[A,a]</code>, reversed-push stack trace</td></tr>
<tr><td><strong>C7</strong> Shift-Reduce &amp; Operator Precedence</td><td>Very High (Q2–Q4)</td><td>6–11</td><td>Identify handles (rightmost derivation check), <code>LEADING/TRAILING</code> (1 NT deep!), 5 relation rules, <code>N</code>-equivalence trace</td></tr>
<tr><td><strong>C8</strong> LR(0), SLR(1), CLR(1) &amp; LALR(1)</td><td>Very High (Q2 / Q6)</td><td>12–15</td><td>Canonical collection (dedup + <code>"reached from"</code>), SLR pointer conflict, CLR <code>FIRST(βa)</code>, LALR merge, <code>GOTO[new_top, LHS]</code></td></tr>
<tr><td><strong>C9</strong> Scope, Types, Attributes &amp; Kobo CA1–CA3 Code</td><td>High (2026/27 New)</td><td>10–15</td><td>Symbol-table stack, lexical vs dynamic scope, formal type rules, S-attributed vs inherited, Kobo error strings &amp; exit codes</td></tr>
<tr><td><strong>C10</strong> Kobo Code Knowledge &amp; Kahoot Prep</td><td>Confirmed Format!</td><td>5–15</td><td>Predict <code>--tokens</code>, <code>--ast</code>, opening-line string errors, <code>Error at '='</code>, call counts (<code>primary()</code>/<code>factor()</code>), <code>var a=a+1</code>, lexical scope &amp; <code>return</code> unwinding</td></tr>
</tbody></table></div>

<h3 class="nb">Recommended 3-Hour (180-Minute) Exam Time Plan</h3>
<div class="tablewrap"><table>
<thead><tr><th>Window</th><th>Duration</th><th>Task</th></tr></thead>
<tbody>
<tr><td><strong>0:00 – 0:08</strong></td><td>8 mins</td><td>Read the ENTIRE paper carefully. Confirm the exact selection rule on page 1. Choose your strongest 3 elective questions immediately (prefer deterministic table questions like LL(1), Operator Precedence, Subset/Minimisation, or CLR(1) where full marks are guaranteed!).</td></tr>
<tr><td><strong>0:08 – 0:53</strong></td><td>45 mins</td><td><strong>Question 1 (Compulsory, 20 marks):</strong> Draw the DFA cleanly with clear accepting double circles + comment/preprocessor strip loops, list every accepting state &amp; token type, and itemise tokens line by line (re-counting strings as 1 token!).</td></tr>
<tr><td><strong>0:53 – 1:31</strong></td><td>38 mins</td><td><strong>Elective #1 (15 marks)</strong> — show every table, closure, and working line.</td></tr>
<tr><td><strong>1:31 – 2:09</strong></td><td>38 mins</td><td><strong>Elective #2 (15 marks)</strong> — verify shift-reduce traces upwards as rightmost derivations; verify LL(1) matches spell the input.</td></tr>
<tr><td><strong>2:09 – 2:47</strong></td><td>38 mins</td><td><strong>Elective #3 (15 marks)</strong> — double-check every LR <code>goto</code> against ALL built states and verify <code>GOTO[new_top, LHS]</code>.</td></tr>
<tr><td><strong>2:47 – 3:00</strong></td><td>13 mins</td><td><strong>Final Audit:</strong> Check Q1 token count, check no <code>ε</code> snuck into any <code>FOLLOW</code> set, check every DFA minimisation ends with a repeating <code>k-Equivalence</code> line, and check every sub-part (i, ii, iii…) was answered.</td></tr>
</tbody></table></div>

<h3 class="nb">Kobo Quick-Reference Table: Constants, Exit Codes &amp; Closed Section 5.1 Error Catalogue</h3>
<div class="tablewrap"><table>
<thead><tr><th>Item / Rule</th><th>Exact Kobo Spec / Official Code-Slide Value</th></tr></thead>
<tbody>
<tr><td><strong>Exit Codes (Spec Sec 5)</strong></td><td><code>0</code> = ran to completion (or clean <code>--tokens</code>/<code>--ast</code>) · <code>65</code> = any scan or parse error (zero stdout, stderr only, never executed) · <code>70</code> = runtime error (stderr, after prior stdout)</td></tr>
<tr><td><strong>Key Limits &amp; Structures</strong></td><td>34 token types (12 keywords own types) · <code>MAX_NESTING = 250</code> (parser depth guard) · <code>MAX_FRAMES = 500</code> (interpreter call stack guard) · <code>Resolver</code>: flat <code>Vec&lt;Local&gt;</code> · <code>Environment</code>: <code>scopes: Vec&lt;HashMap&gt;</code> + <code>frames: Vec&lt;usize&gt;</code> (NO closures!)</td></tr>
<tr><td><strong>Truthiness &amp; Values</strong></td><td>ONLY <code>false</code> &amp; <code>nil</code> are falsey; <strong><code>0</code> &amp; <code>""</code> are truthy</strong> · <code>-0</code> prints <code>-0</code>, <code>-0 == 0</code> is <code>true</code>, <code>1 / -0</code> is <code>Division by zero.</code> · <code>and</code>/<code>or</code> short-circuit and return an <strong>operand</strong></td></tr>
<tr><td><strong>4 Error Formats</strong></td><td>Scan: <code>[line N] Error: &lt;msg&gt;</code> · Parse: <code>[line N] Error at '&lt;lex&gt;': &lt;msg&gt;</code> · Parse EOF: <code>[line N] Error at end: &lt;msg&gt;</code> · Runtime: <code>[line N] Runtime error: &lt;msg&gt;</code></td></tr>
<tr><td><strong>Scan Errors (2 total)</strong></td><td><code>Character is not part of any token.</code> · <code>String is never closed.</code> (reported at <em>opening</em> line!)</td></tr>
<tr><td><strong>Parse Errors (20 total)</strong></td><td><code>Expect expression.</code> · <code>Expect ')' after expression.</code> · <code>Expect variable name.</code> · <code>Cannot assign to this expression.</code> · <code>Expect ';' after value.</code> · <code>Expect ';' after expression.</code> · <code>Expect ';' after variable declaration.</code> · <code>Expect '}' after block.</code> · <code>Expect '(' after 'if'.</code> · <code>Expect ')' after if condition.</code> · <code>Expect '(' after 'while'.</code> · <code>Expect ')' after while condition.</code> · <code>Too deeply nested.</code> · <code>Expect function name.</code> · <code>Expect '(' after function name.</code> · <code>Expect parameter name.</code> · <code>Expect ')' after parameters.</code> · <code>Expect '{' before function body.</code> · <code>Expect ')' after arguments.</code> · <code>Expect ';' after return value.</code></td></tr>
<tr><td><strong>Runtime Errors (8 total)</strong></td><td><code>Operands must be numbers.</code> · <code>Operands must be two numbers or two strings.</code> · <code>Operand must be a number.</code> · <code>Division by zero.</code> · <code>Variable '&lt;name&gt;' is not defined.</code> · <code>This value is not a function.</code> · <code>Expected &lt;M&gt; arguments but got &lt;N&gt;.</code> · <code>Stack overflow.</code></td></tr>
</tbody></table></div>

<h3 class="nb">Last-Day High-Value Traps Checklist (12 Mistakes That Cost Easy Marks)</h3>
<ol>
  <li><strong><code>var 1x = 2;</code> in Kobo is a PARSE error (not scan!):</strong> Scanner emits <code>NUMBER '1'</code> + <code>IDENTIFIER 'x'</code>; parser throws <code>Error at '1': Expect variable name.</code></li>
  <li><strong>Incomplete DFA complementation fails:</strong> ALWAYS add an explicit trap state <code>T</code> before flipping accepting and non-accepting states.</li>
  <li><strong>DFA minimisation order:</strong> Delete unreachable states <em>first</em>; compare <em>destination groups</em> (not raw rows!); stop only when <code>k-Equivalence == (k−1)-Equivalence</code>.</li>
  <li><strong>Minimal DFA count for "ends in <code>w</code>" / "contains <code>w</code>":</strong> Length <code>k</code> pattern needs <code>k + 1</code> states (<code>(a|b)*abb</code> → <strong>4</strong>; contains <code>abab</code> → <strong>5</strong>).</li>
  <li><strong>Ambiguity proof:</strong> Always draw <strong>two distinct parse trees</strong> (or two distinct leftmost derivations) for ONE string — never compare 1 leftmost with 1 rightmost!</li>
  <li><strong><code>ε</code> NEVER enters <code>FOLLOW</code>; <code>$</code> NEVER enters <code>FIRST</code>.</strong> Check nullable LL(1) collisions: <code>FIRST(A) ∩ FOLLOW(A) ≠ ∅</code> fails LL(1)!</li>
  <li><strong><code>LEADING</code> / <code>TRAILING</code> look ONE non-terminal deep:</strong> <code>+ ∈ LEADING(E)</code>, <code>not ∈ TRAILING(N)</code> → <code>not &gt; and</code>!</li>
  <li><strong>LR <code>goto(I, X)</code> ALWAYS runs <code>closure()</code></strong> after moving the dot (e.g. <code>goto(I₀, '(')</code> has <strong>7</strong> items in the expression grammar!), and deduplicates against EVERY state built so far.</li>
  <li><strong>LR reduce pops <code>|RHS|</code> pairs and pushes <code>GOTO[new_top, LHS]</code></strong> — NEVER look up <code>GOTO</code> using the popped state!</li>
  <li><strong>LALR merging</strong> can NEVER create a Shift-Reduce conflict, ONLY a Reduce-Reduce conflict.</li>
  <li><strong>Kobo <code>synchronise()</code></strong> resets <code>self.depth = 0</code> and advances <code>self.current += 1</code> <em>before</em> checking <code>;</code> and the 6 keywords (<code>fun, var, if, while, print, return</code>).</li>
  <li><strong>Kobo CA3 Resolver reports ZERO errors</strong> and uses <code>declare (initialised: false) → resolve initialiser → define (initialised: true)</code> so <code>var a = a + 1;</code> sees the outer/earlier <code>a</code>.</li>
</ol>
`);
