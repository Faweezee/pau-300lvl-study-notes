addTopics('csc301', [
{
  id:'D10', title:'Graphs: terminology, representations, BFS and DFS', short:'Graphs',
  meta:'Week 4 · Lectures 8–10', difficulty:3, exam:'Q1b / Q3',
  sections:[
    {kind:'idea', html:`A <strong>graph</strong> is a set of vertices joined by edges: <code>G = (V, E)</code>. Unlike a tree, a graph may have cycles, multiple paths between two vertices, and no single root. Graphs model arbitrary relationships: roads, friendships, dependencies, network links and state transitions.`},
    {h:'Why it exists', html:`<p>Trees force a hierarchy: one parent per node and no cycles. Many real relationships are not hierarchical. Two cities may be connected by several roads; a web page links to many others and is linked back; a task may depend on several prerequisites. A graph removes the tree restrictions and lets us ask the general questions: what is reachable, what is the shortest route, what is the cheapest way to connect everything, and in what order should tasks run? The representation and traversal choices then determine whether those questions are answered efficiently.</p>`},
    {h:'An everyday analogy', html:`<p>A map of Nigerian cities. The cities are vertices; the roads are edges; the distances are weights. A directed graph is a one-way street; an undirected graph is a two-way road. A path is a route from one city to another; a cycle is a round trip that returns to the start. BFS is like rippling water outward from your city, visiting everything one road away, then two roads away. DFS is like following one road as far as it goes before backtracking to try another.</p>`},
    {kind:'def', h:'Definitions (Lecture 8)', html:`<p><strong>Graph:</strong> a pair G = (V, E) where V is a set of vertices (nodes) and E is a set of edges connecting pairs of vertices.</p><p><strong>Undirected graph:</strong> edges have no direction; (u,v) is the same edge as (v,u). <strong>Directed graph (digraph):</strong> edges are ordered pairs; u→v does not imply v→u.</p><p><strong>Weighted graph:</strong> each edge has a numerical weight (cost, distance, time). <strong>Unweighted graph:</strong> every edge counts as one step.</p><p><strong>Degree:</strong> the number of edges incident to a vertex (in a digraph, in-degree counts incoming edges and out-degree outgoing edges). <strong>Loop:</strong> an edge from a vertex to itself.</p><p><strong>Path:</strong> a sequence of vertices connected by edges. <strong>Simple path:</strong> no vertex repeated. <strong>Cycle (circuit):</strong> a path that starts and ends at the same vertex. <strong>Connected graph:</strong> there is a path between every pair of vertices (for a digraph, strongly connected if the path exists in both directions).</p><p><strong>Adjacency matrix:</strong> a V×V table where entry (i,j) is 1 (or the weight) if there is an edge from i to j. <strong>Adjacency list:</strong> an array of lists, where each vertex stores its neighbours.</p>`},
    {h:'How it works: representations, BFS and DFS', html:`<h4>Adjacency matrix</h4>
<p>For n vertices, a 2-D array <code>adj[n][n]</code>. Undirected edges are stored symmetrically: <code>adj[u][v] = adj[v][u] = 1</code>. A weighted graph stores the weight instead of 1, and a missing edge stores 0 or ∞. Space is Θ(n²), but checking whether an edge exists is O(1). This is good for dense graphs (many edges) and for algorithms that repeatedly test edges, such as Floyd–Warshall.</p>
<h4>Adjacency list</h4>
<pre><code>vector&lt;vector&lt;int&gt;&gt; adj(n);
void addEdge(int u, int v) {
    adj[u].push_back(v);
    adj[v].push_back(u);   // omit for a directed graph
}</code></pre>
<p>Each edge is stored once in an undirected list (twice if both directions are stored). Space is Θ(V + E), and iterating a vertex's neighbours is O(degree). This is the standard choice for sparse graphs and for BFS/DFS. Checking a specific edge takes O(degree), not O(1).</p>
<h4>Breadth-first search (BFS)</h4>
<ol class="steps">
<li>Mark the start vertex visited and enqueue it; set its distance to 0.</li>
<li>While the queue is not empty, dequeue the front vertex u.</li>
<li>For each unvisited neighbour v of u: mark v visited, set distance[v] = distance[u] + 1, set parent[v] = u, and enqueue v.</li>
</ol>
<p><strong>Why a queue:</strong> vertices are processed in the order they are discovered, so all vertices at distance d are processed before any at distance d+1. That is exactly level order. <strong>Why mark on enqueue, not on dequeue:</strong> if you wait until dequeue, the same vertex can be enqueued several times by different neighbours, wasting work and potentially corrupting distances. BFS runs in O(V + E) with an adjacency list and finds shortest paths in an <em>unweighted</em> graph.</p>
<h4>Depth-first search (DFS)</h4>
<ol class="steps">
<li>Mark the current vertex visited.</li>
<li>For each unvisited neighbour, recurse (or push onto an explicit stack).</li>
<li>When no unvisited neighbour remains, return (backtrack) to the previous vertex.</li>
</ol>
<p><strong>Why a stack:</strong> the most recently discovered vertex is explored next, so DFS goes as deep as possible before backing up. It runs in O(V + E) and is the basis for cycle detection, topological sorting and finding connected components. The recursion depth can reach V, so an explicit stack avoids overflow on large graphs.</p>
<h4>Graph metrics (from the 2024/25 paper)</h4>
<p>The <strong>distance</strong> between two vertices is the length of a shortest path. The <strong>eccentricity</strong> of a vertex is its greatest distance to any other vertex. The <strong>radius</strong> is the minimum eccentricity; the <strong>diameter</strong> is the maximum eccentricity (the longest shortest path). These are computed from all-pairs shortest paths, for example with Dijkstra from each vertex (non-negative weights) or Floyd–Warshall.</p>
<div class="ext"><span class="tag">Outside slides</span> Kruskal's minimum spanning tree algorithm is tested in the 2024/25 paper but is not in the uploaded graph deck. It sorts all edges by weight, then adds each edge that does not create a cycle (using a union-find structure) until V−1 edges are chosen. It is greedy and produces a minimum total connection cost. Learn the method from the past-question answer even though the slides stop at BFS/DFS.</div>`},
    {h:'Worked example 1 (simple): build both representations', html:`<p>Undirected graph: A–B, A–C, B–D, B–E, C–F, E–F.</p>
<div class="diagram">    A
   / \\
  B   C
 / \\   \\
D   E - F</div>
<p><strong>Adjacency matrix</strong> (rows/columns A–F):</p>
<div class="tablewrap"><table><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr></thead><tbody>
<tr><th>A</th><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td></tr>
<tr><th>B</th><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
<tr><th>C</th><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr>
<tr><th>D</th><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><th>E</th><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td></tr>
<tr><th>F</th><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td></tr>
</tbody></table></div>
<p><strong>Adjacency list:</strong> A: B, C; B: A, D, E; C: A, F; D: B; E: B, F; F: C, E.</p>
<p>Degrees: A 2, B 3, C 2, D 1, E 2, F 2. Sum of degrees = 12 = 2 × 6 edges, which checks the handshake lemma.</p>`},
    {h:'Worked example 2 (exam level): BFS and DFS traces', html:`<p>Using the same graph with neighbours in alphabetical order, start at A.</p>
<p><strong>BFS from A.</strong> Queue and visited set:</p>
<div class="tablewrap"><table><thead><tr><th>Step</th><th>Dequeue</th><th>Enqueue (new)</th><th>Queue after</th><th>Visited order</th></tr></thead><tbody>
<tr><td>1</td><td>—</td><td>A</td><td>A</td><td>A</td></tr>
<tr><td>2</td><td>A</td><td>B, C</td><td>B, C</td><td>A, B, C</td></tr>
<tr><td>3</td><td>B</td><td>D, E</td><td>C, D, E</td><td>A, B, C, D, E</td></tr>
<tr><td>4</td><td>C</td><td>F</td><td>D, E, F</td><td>A, B, C, D, E, F</td></tr>
<tr><td>5–7</td><td>D, E, F</td><td>none new</td><td>empty</td><td>done</td></tr>
</tbody></table></div>
<p>BFS order: <strong>A, B, C, D, E, F</strong>. Distances from A: A 0, B 1, C 1, D 2, E 2, F 2. The parent tree is A→B, A→C, B→D, B→E, C→F.</p>
<p><strong>DFS from A (recursive, alphabetical).</strong> A visits B; B visits D; D backtracks; B visits E; E visits F; F visits C; C's neighbours A and F are visited, so backtrack all the way. DFS order: <strong>A, B, D, E, F, C</strong>. The discovery and finish times would show C finishing last among its branch.</p>
<div class="warn"><span class="tag w">Exam habit</span> State your neighbour order. BFS/DFS output is not unique; the marker needs to see that your order follows a consistent rule (alphabetical, or the order in the adjacency list). Also mark vertices when they are enqueued/pushed, not when they are removed.</div>`},
    {h:'Common mistakes and traps', html:`<ul>
<li><strong>Forgetting the visited array.</strong> A cycle causes infinite revisiting (or an infinite loop in DFS).</li>
<li><strong>Marking late.</strong> In BFS/DFS, mark a vertex when you first discover it, not when you process it, or it can enter the queue/stack multiple times.</li>
<li><strong>Using BFS for weighted shortest paths.</strong> BFS minimises the number of edges; with weights it does not minimise cost. Use Dijkstra (non-negative weights) or Bellman–Ford.</li>
<li><strong>Confusing in-degree and out-degree.</strong> In a digraph, sum of in-degrees = sum of out-degrees = |E|; in an undirected graph, sum of degrees = 2|E|.</li>
<li><strong>Storing an undirected edge only one way.</strong> The matrix must be symmetric and the list must contain both directions.</li>
<li><strong>Using a matrix for a huge sparse graph.</strong> Θ(V²) memory can be prohibitive; an adjacency list is Θ(V+E).</li>
<li><strong>Assuming a connected graph.</strong> A traversal from one start visits only its component; loop over all vertices to cover a disconnected graph.</li>
</ul>`},
    {h:'How it connects', html:`<p>Graphs generalise trees (D7–D9): a tree is a connected acyclic graph. BFS uses a queue (D5) and is the same algorithm as level-order tree traversal; DFS uses a stack or recursion (D4, D6). Adjacency lists reuse arrays of vectors (D2) and linked nodes (D3). The graph questions in the 2024/25 paper (radius, diameter, Kruskal) apply these ideas to a weighted network; Kruskal also previews greedy algorithms, and Dijkstra previews priority queues (D11).</p>`},
    {kind:'exam', h:'In the exam', html:`<p>Expect: define graph terms; given a diagram, write its adjacency matrix, incidence matrix or adjacency list; trace BFS/DFS and give the visit order; state the time and space complexity of each representation. The 2024/25 paper also asks for radius/diameter and Kruskal's minimum connection cost on a weighted state matrix. For full marks, show the matrix with rows and columns labelled, the queue/stack contents at each step, and the final order. For Kruskal, list the edges in increasing weight order and say which are accepted or rejected and why.</p>`}
  ],
  qa:[
    {kind:'Understanding', q:'What is the difference between a tree and a graph?', a:`<p>A tree is a connected acyclic graph with a designated root and exactly one path between any two vertices; it has V−1 edges. A graph may contain cycles, may be disconnected, may have multiple paths between vertices, and has no root unless one is chosen. Every tree is a graph, but not every graph is a tree.</p>`},
    {kind:'Understanding', q:'Compare adjacency matrix and adjacency list for space and edge lookup.', a:`<p>Matrix: Θ(V²) space regardless of the number of edges; edge lookup O(1); good for dense graphs and repeated edge tests. List: Θ(V+E) space; iterating a vertex's neighbours is O(degree), but testing a specific edge is O(degree) in the worst case; good for sparse graphs and traversals. BFS/DFS are O(V+E) with a list but O(V²) with a matrix.</p>`},
    {kind:'Application', q:'For the graph in the worked example, give the BFS order and distances from C.', a:`<p>Start C (distance 0). Neighbours A and F are distance 1. From A, B is distance 2; from F, E is distance 2. From B, D is distance 3. Order: C, A, F, B, E, D. Distances: C 0, A 1, F 1, B 2, E 2, D 3.</p>`},
    {kind:'Application', q:'A directed graph has edges 1→2, 1→3, 2→4, 3→4, 4→5. Give a topological order and explain how DFS finds it.', a:`<p>One valid order is 1, 3, 2, 4, 5 (others exist). DFS from 1 visits 2, then 4, then 5; 5 finishes first, then 4, then 2; back at 1, visit 3, whose only neighbour 4 is already visited, so 3 finishes; 1 finishes last. Reverse the finish order to get the topological order. A topological order exists because the graph is a DAG (no cycle).</p>`},
    {kind:'Exam style', marks:6, q:'For a directed graph with vertices a,b,c,d,e and edges a→b, b→c, b→d, c→e, d→e, e→a, write the adjacency matrix and adjacency list, and state whether the graph is strongly connected.', a:`<p>Matrix rows a–e: a: [0,1,0,0,0]; b: [0,0,1,1,0]; c: [0,0,0,0,1]; d: [0,0,0,0,1]; e: [1,0,0,0,0]. List: a: b; b: c, d; c: e; d: e; e: a. Every vertex can reach every other: a→b→c→e→a is a cycle through a,b,c,e, and d is reached from b and reaches e, so the graph is strongly connected. A DFS from any start reaches all five vertices and the reverse graph also does.</p>`},
    {kind:'Tricky', q:'BFS finds shortest paths in an unweighted graph. Why can it fail on a weighted graph even if all weights are positive?', a:`<p>BFS minimises the <em>number of edges</em>, not the sum of weights. A path with two edges of weight 1 costs 2, while a direct edge of weight 10 costs 10; BFS prefers the direct edge because it is one hop, even though it is more expensive. Dijkstra's algorithm uses a priority queue to always expand the cheapest known distance, so it handles positive weights correctly.</p>`}
  ]
},
{
  id:'D11', title:'Heaps and priority queues: heapify, build-heap and heap sort', short:'Heaps (extra)',
  meta:'Textbook topic · not covered in class', difficulty:3, exam:'Not in this semester\'s scope',
  sections:[
    {kind:'idea', html:`A <strong>heap</strong> is a complete binary tree stored in an array with one ordering rule: in a max-heap every parent is ≥ its children; in a min-heap every parent is ≤ its children. The rule is local (parent vs child), not a full sort, which is why finding the maximum is O(1) and repairing the heap after a change is O(log n).`},
    {h:'Why it exists', html:`<p>A sorted array gives O(1) maximum but O(n) insertion. An unsorted array gives O(1) insertion but O(n) maximum. A heap gives O(log n) insertion and O(log n) extraction of the maximum, with O(1) peek. That balance is exactly what a priority queue needs: tasks arrive continuously, and the most urgent one must be removed next. Heaps also sort in place in O(n log n) without the O(n) extra memory of merge sort.</p>
<div class="ext"><span class="tag">Outside slides</span> This topic is in the course outline (Lecture 9) but the class stopped at graphs; the student's scope note says heaps, hash tables, sorting and B-trees are excluded from this semester's exam. It is included here for completeness and for later courses, and is written from CLRS Chapter 6 and Goodrich Chapter 9.</div>`},
    {h:'An everyday analogy', html:`<p>A tournament bracket where the winner of each mini-match sits above the two losers. The overall winner is at the top, but the rest are not fully ranked: the second-best player is somewhere just below, not necessarily in a fixed position. To find the next winner you only need to repair the path from the top, not re-run the whole tournament.</p>`},
    {kind:'def', h:'Definitions (CLRS §6.1)', html:`<p><strong>Max-heap property:</strong> for every node i other than the root, <code>A[parent(i)] ≥ A[i]</code>. <strong>Min-heap property:</strong> <code>A[parent(i)] ≤ A[i]</code>.</p><p><strong>Heap as an array:</strong> for a node at index i (0-based), parent = ⌊(i−1)/2⌋, left = 2i+1, right = 2i+2. The complete-tree shape guarantees these indices exist without gaps.</p><p><strong>Heapify (sift down):</strong> restore the heap property at a node whose subtrees are already heaps by swapping it with the larger child and recursing.</p><p><strong>Build-heap:</strong> turn an arbitrary array into a heap by heapifying nodes from the last parent down to the root; it runs in O(n), not O(n log n).</p>`},
    {h:'How it works: insert, extract, build and sort', html:`<h4>Insert (bubble up)</h4>
<ol class="steps">
<li>Append the new value at the end of the array (the next leaf, keeping the tree complete).</li>
<li>Compare it with its parent. If it violates the heap property, swap.</li>
<li>Repeat from the parent's position until the root or until the parent is larger (max-heap).</li>
</ol>
<p>The new value rises at most the height of the tree, O(log n).</p>
<h4>Extract the maximum</h4>
<ol class="steps">
<li>The maximum is <code>A[0]</code>; save it.</li>
<li>Move the last element to the root and shrink the heap size by one.</li>
<li>Heapify down from the root: swap with the larger child while the property is violated.</li>
</ol>
<p>Both operations touch one root-to-leaf path, O(log n).</p>
<h4>Heapify down</h4>
<pre><code>void heapify(vector&lt;int&gt;&amp; a, int n, int i) {
    int largest = i, l = 2*i + 1, r = 2*i + 2;
    if (l &lt; n &amp;&amp; a[l] &gt; a[largest]) largest = l;
    if (r &lt; n &amp;&amp; a[r] &gt; a[largest]) largest = r;
    if (largest != i) {
        swap(a[i], a[largest]);
        heapify(a, n, largest);
    }
}</code></pre>
<h4>Build-heap in O(n)</h4>
<p>Call heapify on indices n/2−1 down to 0. Most nodes are near the bottom and have height 0 or 1, so the total work is a sum that converges to O(n). A common wrong answer is O(n log n); that is the cost of n separate insertions, not of build-heap.</p>
<h4>Heap sort</h4>
<ol class="steps">
<li>Build a max-heap from the array: O(n).</li>
<li>Repeat n−1 times: swap the root (maximum) with the last element of the heap, shrink the heap, and heapify the new root.</li>
</ol>
<p>Each extraction is O(log n), so the total is O(n log n). It sorts in place (O(1) extra space) but is not stable, and its cache behaviour is worse than quicksort's in practice.</p>
<h4>Priority queue ADT</h4>
<p>A priority queue supports insert and extract-min/extract-max. A heap is the standard implementation. C++ <code>std::priority_queue&lt;int&gt;</code> is a max-heap by default; <code>priority_queue&lt;int, vector&lt;int&gt;, greater&lt;int&gt;&gt;</code> is a min-heap. Dijkstra's algorithm, Huffman coding, event simulation and CPU scheduling all use priority queues.</p>`},
    {h:'Worked example 1 (simple): insert into a max-heap', html:`<p>Start with the max-heap <code>[50, 30, 40, 10, 20, 35, 25]</code> and insert 60.</p>
<ol class="steps">
<li>Append 60 at index 7: <code>[50,30,40,10,20,35,25,60]</code>.</li>
<li>Parent of index 7 is (7−1)/2 = 3, value 10. 60 &gt; 10 → swap: <code>[50,30,40,60,20,35,25,10]</code>, now at index 3.</li>
<li>Parent of index 3 is 1, value 30. 60 &gt; 30 → swap: <code>[50,60,40,30,20,35,25,10]</code>, now at index 1.</li>
<li>Parent of index 1 is 0, value 50. 60 &gt; 50 → swap: <code>[60,50,40,30,20,35,25,10]</code>, now at the root.</li>
</ol>
<p>Final heap: <code>[60,50,40,30,20,35,25,10]</code>. Three swaps, which is the height of the tree.</p>`},
    {h:'Worked example 2 (exam level): build-heap and heap sort', html:`<p>Build a max-heap from <code>[3, 9, 2, 1, 4, 5]</code>.</p>
<p>Indices 0–5. Last parent is index 5/2−1 = 2 (value 2).</p>
<ol class="steps">
<li>Heapify index 2: children are 5 (index 5) only; 5 &gt; 2 → swap. Array <code>[3,9,5,1,4,2]</code>.</li>
<li>Heapify index 1 (value 9): children 1 (index 3) and 4 (index 4); largest is 9, no swap.</li>
<li>Heapify index 0 (value 3): children 9 and 5; largest 9 at index 1 → swap. Array <code>[9,3,5,1,4,2]</code>. Continue at index 1 (value 3): children 1 and 4; largest 4 at index 4 → swap. Array <code>[9,4,5,1,3,2]</code>.</li>
</ol>
<p>Final heap: <code>[9,4,5,1,3,2]</code>. Check: 9 ≥ 4,5; 4 ≥ 1,3; 5 ≥ 2. Valid max-heap.</p>
<p><strong>Heap sort.</strong> Swap root 9 with last 2 → <code>[2,4,5,1,3 | 9]</code>; heapify the first five: <code>[5,4,2,1,3 | 9]</code>. Swap 5 with 3 → <code>[3,4,2,1 | 5,9]</code>; heapify: <code>[4,3,2,1 | 5,9]</code>. Swap 4 with 1 → <code>[1,3,2 | 4,5,9]</code>; heapify: <code>[3,1,2 | 4,5,9]</code>. Swap 3 with 2 → <code>[2,1 | 3,4,5,9]</code>; heapify: <code>[2,1 | ...]</code>; swap 2 with 1 → <code>[1,2,3,4,5,9]</code>. Sorted.</p>`},
    {h:'Common mistakes and traps', html:`<ul>
<li><strong>Using 1-based indices with a 0-based array.</strong> Parent is (i−1)/2, not i/2; children are 2i+1 and 2i+2.</li>
<li><strong>Saying build-heap is O(n log n).</strong> Bottom-up build-heap is O(n); n insertions would be O(n log n).</li>
<li><strong>Heapifying the wrong direction.</strong> Insert bubbles up; extract and build heapify down.</li>
<li><strong>Swapping with the smaller child in a max-heap.</strong> Swap with the larger child, or the property still fails below.</li>
<li><strong>Forgetting to shrink the heap in heap sort.</strong> The sorted tail must be excluded from heapify, or the maximum is pulled back into the heap.</li>
<li><strong>Thinking a heap is fully sorted.</strong> Only the root is guaranteed to be the extreme; the rest is partially ordered.</li>
<li><strong>Using a heap when you need sorted iteration.</strong> A heap gives repeated extraction, not sorted random access.</li>
</ul>`},
    {h:'How it connects', html:`<p>Heaps complete the array-based structures (D2) and the tree ideas (D7): a heap is a complete binary tree stored without pointers. They implement the priority queue introduced in D5 and are the data structure behind Dijkstra's algorithm (D10) and CPU scheduling (CSC 308). Heap sort is one of the comparison sorts in D13, and its O(n log n) bound is the same as merge sort but with O(1) extra space. The heapify idea also appears in tournament trees and in the "find k largest" interview problem.</p>`},
    {kind:'exam', h:'In the exam', html:`<div class="warn"><span class="tag w">Scope note</span> The class stopped at graphs; heaps are excluded from this semester's CSC 301 exam according to the student's confirmed scope. Treat this topic as background for later courses. If a question does appear, expect: insert into a max-heap and show the swaps; build a heap from an array and show each heapify; state the complexity of build-heap, insert, extract and heap sort; and explain why a heap is not a sorted array.</div>`}
  ],
  qa:[
    {kind:'Understanding', q:'Why can a heap be stored in an array with no pointers?', a:`<p>Because it is a <em>complete</em> binary tree: every level except the last is full and the last is filled left to right. That shape has no gaps, so the nodes can be numbered level by level and the parent/child relationships become arithmetic: parent (i−1)/2, children 2i+1 and 2i+2. No explicit links are needed.</p>`},
    {kind:'Understanding', q:'Why is build-heap O(n) while inserting n elements one by one is O(n log n)?', a:`<p>Build-heap heapifies from the bottom up. A node at height h does O(h) work, and there are about n/2^(h+1) nodes at that height, so the total is Σ h·n/2^(h+1), which converges to O(n). Inserting one by one makes every new element climb from the bottom, and most of them are near the bottom but still pay up to log n; the total is O(n log n).</p>`},
    {kind:'Application', q:'Insert 5 into the max-heap [60,50,40,30,20,35,25,10]. Show the result.', a:`<p>Append 5 at index 8: [60,50,40,30,20,35,25,10,5]. Parent is index 3 (value 30); 5 &lt; 30, so no swap. The heap is unchanged except for the new leaf: [60,50,40,30,20,35,25,10,5]. Inserting a small value can be O(1) if it does not violate the property.</p>`},
    {kind:'Application', q:'Extract the maximum from [60,50,40,30,20,35,25,10]. Show the array after the extraction and the heapify.', a:`<p>Save 60. Move the last element 10 to the root: [10,50,40,30,20,35,25]. Heapify: children of 10 are 50 and 40; swap with 50 → [50,10,40,30,20,35,25]; at index 1, children 30 and 20; swap with 30 → [50,30,40,10,20,35,25]. The extracted maximum is 60 and the new heap is [50,30,40,10,20,35,25].</p>`},
    {kind:'Exam style', marks:6, q:'Explain the heap property, then build a max-heap from [4, 10, 3, 5, 1] showing every swap, and state the complexity.', a:`<p>Max-heap property: every parent is ≥ its children. Last parent index 5/2−1 = 1 (value 10); heapify index 1: children 5 and 1, largest 10, no swap. Heapify index 0 (value 4): children 10 and 3, largest 10 at index 1 → swap → [10,4,3,5,1]. Continue at index 1 (value 4): children 5 and 1, largest 5 at index 3 → swap → [10,5,3,4,1]. Final heap [10,5,3,4,1]. Build-heap is O(n) because it heapifies bottom-up; the two swaps here are typical of a small array.</p>`},
    {kind:'Tricky', q:'A max-heap contains [9,4,5,1,3,2]. Where is the second-largest element, and why can you not say it is at a fixed index?', a:`<p>The second-largest must be a child of the root, so it is either the left child (index 1, value 4) or the right child (index 2, value 5). Here it is 5 at index 2. In general it is one of the two children, but which one depends on the history of insertions and swaps; the heap property does not order siblings. This is why a heap gives O(1) maximum but not O(1) second maximum.</p>`}
  ]
}
]);
