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
