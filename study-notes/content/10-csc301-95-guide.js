setGuide('csc301', `
<h3 class="nb">Format and marks</h3>
<p><strong>CSC 301 — Data Structures, first semester.</strong> The timetable lists <strong>Mon 7 Dec 2026, 12:00–2:00 pm</strong>. The most recent paper in the folder (2025/2026, <em>Exam.pdf</em>) is a <strong>3-hour, 65-mark</strong> paper: Section A, answer ONE of two questions (20 marks each); Section B, answer any THREE of four questions (15 marks each). The 2024/2025 paper was different again: Question 1 compulsory (35 marks) plus any TWO of Questions 2–4 (15 marks each) = 65 marks. Treat the structure as <strong>65 marks, roughly 2–3 hours</strong> and check the timetable/instruction page on the day. The safe strategy is the same either way: one compulsory/choice long question on fundamentals, then three shorter questions on trees, graphs and algorithms.</p>
<div class="warn"><span class="tag w">Slide issue</span> The course meta gives a 2-hour slot while both scanned papers say 3 hours. The date/time is from the current timetable; the paper length is from the past papers. Do not assume the paper will be shorter — practise to the 3-hour pace, and if you get 2 hours you simply write faster.</div>

<h3 class="nb">What the markers reward</h3>
<ul>
<li><strong>Traceable working, not just the final answer.</strong> Every CA and exam question is a trace: show the array/indices/pointers after each operation, or the tree after each insertion. A bare answer earns little; the table earns the marks.</li>
<li><strong>The lecturer's terminology.</strong> Say <em>overflow/underflow</em>, <em>front/rear</em>, <em>balance factor</em>, <em>LL/RR/LR/RL rotation</em>, <em>preorder/inorder/postorder</em>, <em>adjacency matrix/incidence matrix/adjacency list</em>, <em>radius/diameter/eccentricity</em>, <em>spanning tree</em>.</li>
<li><strong>Why, not only what.</strong> Explain why a circular queue needs <code>count</code>, why a BST insert is O(h), why Kruskal rejects an edge, why an AVL rotation restores height.</li>
<li><strong>Definitions and conditions.</strong> Full marks for a definition include the conditions: e.g. "a binary search tree is a binary tree in which every key in the left subtree is less than the root and every key in the right subtree is greater, recursively".</li>
<li><strong>Complexity statements.</strong> Add the O(·) for each operation; it is a cheap extra mark.</li>
<li><strong>Flag inconsistencies.</strong> If a paper's traversals cannot all describe one tree (as in 2024/25 Q1(d)), say so and reconstruct from the consistent pair. Markers reward the observation.</li>
</ul>

<h3 class="nb">Topic-by-topic likelihood (from the papers, not knowledge of this year's paper)</h3>
<div class="tablewrap"><table><thead><tr><th>Topic</th><th>Likelihood</th><th>Typical question</th><th>Must be able to do</th></tr></thead><tbody>
<tr><td>Arrays, searching (linear/binary)</td><td><strong>Very high</strong></td><td>Trace binary search; compare with linear</td><td>mid = (low+high)/2, count comparisons, state the sorted-array precondition</td></tr>
<tr><td>Linked lists (singly, doubly, circular)</td><td><strong>Very high</strong></td><td>Insert/delete at beginning/middle/end; draw pointers; compare types</td><td>Every pointer update, including head/tail and circular closure; O(1) vs O(n)</td></tr>
<tr><td>Stacks</td><td><strong>Very high</strong></td><td>Push/pop/peek algorithm; postfix evaluation; undo/redo; stack permutations</td><td>top = −1 convention, overflow/underflow, trace output order</td></tr>
<tr><td>Queues (linear, circular)</td><td><strong>Very high</strong></td><td>Trace front/rear/count; enqueue/dequeue pseudocode; compare with linear</td><td>Wrap with mod, full vs empty, drift problem</td></tr>
<tr><td>Recursion</td><td>High</td><td>Trace recursive calls; factorial/Fibonacci/power; stack frames</td><td>Call tree, base case, return values, why stack depth matters</td></tr>
<tr><td>Trees: terminology and traversals</td><td><strong>Very high</strong></td><td>Preorder/inorder/postorder of a drawn tree; reconstruct a tree</td><td>All three orders, height/depth/degree/leaf counts, reconstruction from two orders</td></tr>
<tr><td>BST</td><td><strong>Very high</strong></td><td>Build a BST; insert/delete; search; compare with AVL</td><td>BST property, deletion cases, O(h) and the skewed-tree worst case</td></tr>
<tr><td>AVL</td><td><strong>Very high</strong></td><td>Insert a sequence; name every rotation; final preorder</td><td>Balance factor, LL/RR/LR/RL, four insertion cases, deletion at a high level</td></tr>
<tr><td>Graphs: representations and traversal</td><td><strong>High</strong></td><td>Adjacency/incidence matrix/list; BFS/DFS order</td><td>Directed vs undirected conventions, queue vs stack, visited set</td></tr>
<tr><td>Graphs: shortest paths, MST, TSP</td><td><strong>High</strong></td><td>Dijkstra/Floyd–Warshall; radius/diameter; Kruskal/Prim; nearest-neighbour vs brute force</td><td>Distance table, eccentricity, sorted edges + cycle test, route cost includes the return leg</td></tr>
<tr><td>Heaps / priority queues</td><td>Medium (background)</td><td>Heap insert/extract; heapify; priority scheduling</td><td>Array indices 2i+1/2i+2, sift up/down, O(log n)</td></tr>
<tr><td>Hash tables</td><td>Medium (background)</td><td>Linear probing, double hashing, collisions</td><td>h(k), probe sequences, load factor, why the table can fill</td></tr>
<tr><td>Sorting</td><td>Medium (background)</td><td>Bubble/selection/insertion passes; merge/quick overview</td><td>Array after each pass, stability, best/worst complexity</td></tr>
<tr><td>B-trees</td><td>Low (background)</td><td>Order, split, why disk-friendly</td><td>Max/min keys per node, split on overflow, height</td></tr>
</tbody></table></div>
<p><strong>Scope warning from the class:</strong> the lecturer stopped at BFS/graphs. Heaps, hash tables, sorting and B-trees were listed in the outline but no slides were uploaded, and the class did not reach them. They are included in the notes as textbook background (tagged <em>Outside slides</em>) so you are not stranded if a question appears — but spend most of your revision on the topics that were actually taught: arrays/search, linked lists, stacks, queues, recursion, trees/BST/AVL, graphs.</p>

<h3 class="nb">Recommended time plan (3-hour paper, 65 marks)</h3>
<div class="tablewrap"><table><thead><tr><th>Minutes</th><th>Task</th></tr></thead><tbody>
<tr><td>0–10</td><td>Read the whole paper. Mark the questions you will answer. Choose the long question you can trace most confidently, not the one with the shortest wording.</td></tr>
<tr><td>10–55</td><td><strong>Long question</strong> (20 or 35 marks). Do the sub-parts in order; leave a blank space and move on if a trace stalls.</td></tr>
<tr><td>55–100</td><td><strong>Second question</strong> (15 marks).</td></tr>
<tr><td>100–145</td><td><strong>Third question</strong> (15 marks).</td></tr>
<tr><td>145–170</td><td><strong>Fourth question</strong> if the paper requires it / finish loose parts.</td></tr>
<tr><td>170–180</td><td>Check every trace against the question: did you include the return to A? Did you count from index 0? Did you write the final table, not just intermediate steps? Check marks add up.</td></tr>
</tbody></table></div>
<p><strong>Rule of thumb:</strong> 1 mark ≈ 2 minutes of writing, but a trace question is faster than an essay. Never spend more than 8 minutes on a 3-mark sub-part.</p>

<h3 class="nb">Last-day cheat sheet (re-read these, then close the book)</h3>
<ol>
<li><strong>Binary search:</strong> requires a sorted array; <code>mid = (low+high)/2</code> (floor); discard the half that cannot contain the key; O(log n).</li>
<li><strong>Linked-list insertion order:</strong> for a singly list, <code>new.next = prev.next; prev.next = new</code> — never lose the rest of the list. For a doubly list, four pointers; for circular, close the ring.</li>
<li><strong>Stack:</strong> LIFO; <code>top = −1</code> empty; push <code>arr[++top] = x</code>; pop <code>arr[top--]</code>; overflow when <code>top == N−1</code>; underflow when <code>top == −1</code>.</li>
<li><strong>Queue:</strong> FIFO; linear queue drifts and wastes slots; circular queue wraps with <code>% N</code>; keep <code>count</code> so full and empty are distinguishable; all operations O(1).</li>
<li><strong>Recursion:</strong> base case first, then smaller subproblem; each call gets a stack frame; depth O(n) worst case; Fibonacci naive is O(2ⁿ), memoised O(n).</li>
<li><strong>Tree formulas:</strong> a binary tree of height h has at most 2<sup>h+1</sup>−1 nodes; a full level h has 2<sup>h</sup> nodes; a binary tree with n nodes has n−1 edges; height ≥ ⌊log₂ n⌋.</li>
<li><strong>Traversals:</strong> pre = N L R; in = L N R; post = L R N. Inorder of a BST is sorted. Reconstruction needs the root split (pre+in or post+in); pre+post alone is not unique for a general binary tree.</li>
<li><strong>BST:</strong> left &lt; node &lt; right, recursively; search/insert/delete O(h); h = log n balanced, h = n−1 skewed. Deletion: leaf → remove; one child → splice; two children → replace with inorder successor (or predecessor), then delete that node.</li>
<li><strong>AVL:</strong> BF = height(left) − height(right), allowed −1, 0, +1. BF +2 with left child BF ≥ 0 → LL (right rotation); +2 with left child BF &lt; 0 → LR (left then right); −2 with right child BF ≤ 0 → RR (left rotation); −2 with right child BF &gt; 0 → RL (right then left).</li>
<li><strong>Graph representations:</strong> adjacency matrix O(V²) memory, O(1) edge test; adjacency list O(V+E) memory, O(deg) neighbour scan; incidence matrix V×E with −1 tail/+1 head (2 for a self-loop, if you state that convention).</li>
<li><strong>BFS vs DFS:</strong> BFS uses a queue, visits level by level, gives shortest path in an unweighted graph; DFS uses a stack/recursion, goes deep, used for cycles/topological sort. Both O(V+E).</li>
<li><strong>Dijkstra:</strong> non-negative weights, repeatedly finalise the smallest tentative distance; O((V+E) log V) with a heap, O(V²) with a matrix. Floyd–Warshall: all pairs, O(V³), handles negative edges but not negative cycles.</li>
<li><strong>Eccentricity/radius/diameter:</strong> e(v) = max shortest distance from v; radius = min e(v); diameter = max e(v); centre = vertices with e(v) = radius. Use the <em>shortest-path</em> matrix, not the direct edge table.</li>
<li><strong>MST:</strong> Kruskal sorts edges and takes the cheapest non-cycle edge (union–find), O(E log E); Prim grows one tree from a start vertex, O(E log V) with a heap. A spanning tree on V vertices has exactly V−1 edges. Ties are allowed and give different but equally minimum trees.</li>
<li><strong>TSP:</strong> nearest neighbour is greedy and not optimal; repetitive NN tries every start and keeps the best; brute force is (n−1)! tours and is optimal. Always add the return edge to the home city.</li>
<li><strong>Hash tables:</strong> load factor α = n/m; linear probing clusters; double hashing uses <code>(h1(k) + i·h2(k)) mod m</code> and needs h2(k) coprime to m; a step of 0 or a short cycle makes insertion impossible.</li>
<li><strong>Sorting:</strong> bubble/selection/insertion O(n²); merge O(n log n) stable but O(n) extra; quick average O(n log n), worst O(n²); heap O(n log n) in place. Know the array after each pass.</li>
<li><strong>B-tree of order m:</strong> every node has at most m children and m−1 keys; the root has at least 2 children (unless it is a leaf); every other internal node has at least ⌈m/2⌉ children; all leaves at the same depth; overflow splits a node and pushes the middle key up.</li>
</ol>

<h3 class="nb">Common traps (the marks that disappear)</h3>
<ul>
<li><strong>Binary search on an unsorted array.</strong> The precondition is sorted order; say it explicitly.</li>
<li><strong>Off-by-one in mid/low/high.</strong> Use <code>low = mid + 1</code> and <code>high = mid − 1</code>; using <code>mid</code> again can loop forever. State whether indices are 0- or 1-based.</li>
<li><strong>Losing the tail in a linked list.</strong> Draw before/after and show the order of assignments; <code>prev.next = new</code> must come after <code>new.next = prev.next</code>.</li>
<li><strong>Circular queue full test.</strong> <code>front == rear</code> alone is ambiguous; use <code>count</code> or leave one slot empty. Say which convention you use.</li>
<li><strong>Postfix evaluation order.</strong> Pop the <em>right</em> operand first: for <code>a b −</code>, result is <code>a − b</code>, not <code>b − a</code>. Push intermediate results back.</li>
<li><strong>Tree height convention.</strong> Leaf height 0 (empty −1) versus leaf height 1 changes every BF by a constant but not the rotation decision. State your convention; do not mix them.</li>
<li><strong>Rotation names.</strong> LL is fixed by a <em>right</em> rotation; RR by a <em>left</em> rotation; LR is left-then-right; RL is right-then-left. Name the case and the rotation separately so the marker sees both.</li>
<li><strong>BST deletion with two children.</strong> Replace with the inorder successor (smallest in the right subtree), not an arbitrary leaf; then delete the successor from its old position.</li>
<li><strong>Inorder is not "sorted" for a general binary tree.</strong> Only a BST guarantees that; do not use it to check a random tree.</li>
<li><strong>Incidence matrix signs.</strong> Choose −1 tail/+1 head (or the reverse) and keep it consistent; a self-loop is 2 in one row (or 0) — state the convention.</li>
<li><strong>Direct edge ≠ shortest path.</strong> The diameter question is the classic trap: the direct Edo–Borno edge is 8, but the shortest path is 6.2. Always run the shortest-path algorithm before taking max/min.</li>
<li><strong>Forgetting the return leg</strong> in a TSP route. A–B–C–E–F–G is not a tour until you add G–A.</li>
<li><strong>Kruskal cycle test.</strong> An edge whose endpoints are already in the same component is rejected even if it is cheap; count V−1 accepted edges and stop.</li>
<li><strong>Double hashing with h2 = 0.</strong> The probe never moves; if the home slot is full the insertion loops forever. Check the step before probing.</li>
<li><strong>Sorting stability.</strong> Selection sort is not stable; insertion and merge are. If the question says "stable", do not choose selection.</li>
<li><strong>Pseudocode that is really C++.</strong> The question asks for pseudocode; use indentation, <code>IF/THEN/ELSE</code>, <code>FOR/TO</code>, <code>WHILE</code>, and named operations. A wall of unindented code loses readability marks.</li>
</ul>

<h3 class="nb">Answer template for the long question</h3>
<ol>
<li><strong>State the data structures and why</strong> (one short paragraph or a table). Map each requirement to a structure.</li>
<li><strong>Define the node/record types</strong> (fields and pointers).</li>
<li><strong>Give the operations in pseudocode</strong>, each with its precondition and complexity.</li>
<li><strong>Trace one small example</strong> if the question gives data (insert 3 events, register 2 participants, check in 1).</li>
<li><strong>State the report/display traversal</strong> (inorder for sorted output, heap extract for priority).</li>
</ol>
<p>For a trace question: draw the table with one row per operation and columns for every state variable (front, rear, count, array, top, pointer, balance factor). For a tree question: draw the tree after every insertion and list the rotation at the exact step it happens. For a graph question: list the edges, then the matrix/list, then the algorithm table with the chosen edge/vertex and the running total.</p>

<h3 class="nb">Final reminder</h3>
<p>Predictions here come from the pattern of the CA tests and the two past papers — they are not knowledge of the real exam. The highest-value revision is <strong>tracing</strong>: binary search, linked-list pointer surgery, stack/queue indices, BST/AVL insertions, and graph shortest paths/MST. If you can reproduce those traces from a blank page, you can answer most of the paper.</p>
`);
