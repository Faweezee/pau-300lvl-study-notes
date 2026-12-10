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
