/* 10-csc301-10-topics-a.js */
addTopics('csc301', [
{
  id:'D1', title:'What a data structure is, and the problem-solving strategies behind them', short:'Fundamentals',
  meta:'Week 1 · Lecture 1', difficulty:1, exam:'Q1 / definitions',
  sections:[
    {kind:'idea', html:`A <strong>data structure</strong> is not just "where the data sits". It is a way of organising data <em>together with the operations the organisation makes cheap</em>. Choosing the structure is therefore part of designing the algorithm, not an afterthought.`},
    {h:'Why it exists', html:`<p>Every program does three things with data: it stores it, finds it, and changes it. The same 1,000 numbers can be kept in a plain array, a linked list, a balanced tree or a hash table. Each choice makes some operations fast and others slow. An <strong>efficient algorithm</strong> for a real problem usually depends on an <strong>efficient data structure</strong>: a good algorithm on the wrong structure can still be unusably slow. This is why the course starts here before teaching any single structure.</p>`},
    {h:'An everyday analogy', html:`<p>Think of a kitchen. A spice rack is perfect when you know exactly which jar you want (fast lookup by label). A fridge is better for things you take in and out constantly (fast insert/remove at the front). A pantry shelf is fine for bulky items you rarely touch. No single cupboard is "best": the right cupboard depends on how you will use the ingredient. A data structure is a cupboard for data, and the operations are how you reach in.</p>`},
    {kind:'def', h:'Definition (Lecture 1)', html:`<p><strong>Data structure:</strong> "The different ways data can be stored, along with the specific operations that can be performed on that data, are known as data structures."</p><p><strong>Algorithm:</strong> "A precise, step-by-step procedure for solving a problem or performing a computation."</p><p><strong>Efficiency:</strong> "How well an algorithm uses time and memory as the size of its input grows." <strong>Time complexity</strong> describes how running time scales with input size; <strong>space complexity</strong> describes how much extra memory the algorithm needs as input size grows.</p>`},
    {h:'How it works: the categories and the vocabulary', html:`<p>Data structures are first split by <em>shape</em>:</p>
<ul>
<li><strong>Linear structures</strong> arrange elements one after another. Except for the first and last, every element has exactly one predecessor and one successor: arrays, linked lists, stacks and queues.</li>
<li><strong>Non-linear structures</strong> arrange elements hierarchically or as a network rather than in a single line: trees, heaps, graphs and hash tables (which are usually drawn as buckets).</li>
</ul>
<p>A second split is by <em>size behaviour</em>:</p>
<ul>
<li><strong>Static</strong> structures have a fixed capacity decided when they are created (a raw C++ array, <code>std::array</code>).</li>
<li><strong>Dynamic</strong> structures can grow and shrink at run time (a linked list, <code>std::vector</code>, a tree).</li>
</ul>
<p>Third, distinguish an <strong>abstract data type (ADT)</strong> from its <strong>implementation</strong>. A stack ADT says only: push, pop, peek, isEmpty, LIFO behaviour. It does not say whether the data lives in an array or in linked nodes. The same ADT can have several implementations with different costs. Examiners reward this distinction because it shows you understand <em>what</em> a structure promises versus <em>how</em> it keeps the promise.</p>
<h4>The recurring problem-solving strategies</h4>
<ol class="steps">
<li><strong>Brute force:</strong> try every possibility. Correct but often exponential; useful as a baseline (e.g. checking all subsets).</li>
<li><strong>Divide and conquer:</strong> split the problem into independent smaller problems, solve them recursively, combine the answers. Binary search, merge sort and quicksort are examples.</li>
<li><strong>Greedy:</strong> repeatedly take the locally best choice, hoping it is globally best. Kruskal's minimum spanning tree is greedy; it is correct only when the problem has the right structure.</li>
<li><strong>Dynamic programming:</strong> solve overlapping sub-problems once, store the result, reuse it. Bottom-up DP fills a table; top-down DP with a cache is <strong>memoisation</strong>.</li>
<li><strong>Backtracking:</strong> build a solution step by step; when a partial solution cannot work, undo the last choice (<em>backtrack</em>) and try another. A stack or recursion holds the choices.</li>
<li><strong>Recursion:</strong> a function solves a smaller copy of its own problem, with a base case to stop.</li>
</ol>`},
    {h:'Worked example 1 (simple): choosing a structure', html:`<p>A phone has to store 5,000 contacts and answer "find the number for Ada" thousands of times a day. It rarely adds or deletes a contact.</p>
<p><strong>Option A — unsorted array.</strong> Finding Ada is a linear search: in the worst case 5,000 comparisons. Adding a contact is fast (put it at the end), but lookups dominate, so this is a poor choice.</p>
<p><strong>Option B — sorted array + binary search.</strong> A lookup takes at most ⌈log₂ 5000⌉ = 13 comparisons. Excellent for searching, but inserting a new contact may shift up to 5,000 elements. If inserts are rare, this is a good trade.</p>
<p><strong>Option C — balanced search tree.</strong> Search, insert and delete are all about O(log n) ≈ 13 comparisons. This is the best all-round choice when the contact list changes often.</p>
<p><strong>Option D — hash table.</strong> Average lookup, insert and delete are O(1), but the data is not kept in sorted order, so "list contacts alphabetically" becomes expensive. The right answer therefore depends on which operations matter most.</p>
<div class="ok"><strong>Model sentence:</strong> "Because lookups dominate and inserts are rare, a sorted array with binary search gives O(log n) search at the cost of O(n) insertion; a balanced tree would be preferable only if inserts and deletes were frequent."</div>`},
    {h:'Worked example 2 (exam level): counting the cost of a loop', html:`<p>Analyse the running time of the following C++ fragment.</p>
<pre><code>int total = 0;
for (int i = 0; i &lt; n; i++) {
    for (int j = 0; j &lt; n; j++) {
        total += i * j;
    }
}
for (int k = 0; k &lt; n; k++) total += k;</code></pre>
<p><strong>Step 1 — inner loop.</strong> The inner statement runs once for each pair (i, j), and there are n choices for i and n for j, so it runs n² times.</p>
<p><strong>Step 2 — second loop.</strong> The final loop runs n times.</p>
<p><strong>Step 3 — add.</strong> Total operations = n² + n. The n² term dominates as n grows, so the time complexity is <strong>O(n²)</strong>. The extra n is not discarded because it is wrong; it is discarded because Big-O describes an upper bound up to a constant factor, and n² grows faster.</p>
<p><strong>Step 4 — space.</strong> Only three integer variables are used regardless of n, so extra space is <strong>O(1)</strong>.</p>
<div class="warn"><span class="tag w">Common trap</span> "O(n² + n)" is technically true but not the simplified answer. In an exam, write the exact count first, then simplify: O(n² + n) = O(n²).</div>`},
    {h:'Common mistakes and traps', html:`<ul>
<li><strong>Confusing a data structure with an algorithm.</strong> A linked list is a structure; reversing it is an algorithm. "Binary search" is an algorithm that needs a sorted array.</li>
<li><strong>Thinking O(1) means "instant".</strong> It means the cost does not grow with input size. A hash lookup is O(1) <em>on average</em>, but a bad hash can make it O(n).</li>
<li><strong>Ignoring the operations.</strong> An array is O(1) to index but O(n) to insert in the middle. Always state which operation you are costing.</li>
<li><strong>Calling a vector "static".</strong> <code>std::vector</code> is dynamic; <code>std::array</code> and a raw array are static.</li>
<li><strong>Using a structure because it is famous.</strong> The exam rewards justification against the actual operation mix, not a name-drop.</li>
</ul>`},
    {h:'How it connects', html:`<p>This topic supplies the vocabulary used in every later topic. Arrays (D2) are the first linear structure; linked lists (D3) show the cost of pointer-based storage; stacks (D4) and queues (D5) are restricted linear structures; recursion (D6) explains the call stack; trees (D7–D9) are non-linear; graphs (D10) are the most general network. The strategy list also explains later algorithms: binary search is divide-and-conquer, Kruskal is greedy, memoised Fibonacci is dynamic programming, and maze solving is backtracking.</p>`},
    {kind:'exam', h:'In the exam', html:`<p>Definitions of <em>data structure</em>, <em>algorithm</em>, <em>time complexity</em> and <em>space complexity</em> are easy marks. Expect a "compare two structures for this scenario" question (phone contacts, event registration, queue of passengers) where the marks are for naming the operations and their complexities, then choosing. A complexity trace ("count the operations in this nested loop") is also common. A full-mark answer names the structure, states the cost of each relevant operation, and justifies the choice against the scenario.</p>`}
  ],
  qa:[
    {kind:'Understanding', q:'What is the difference between a data structure and an abstract data type (ADT)?', a:`<p>A data structure is a concrete way of storing data <em>and</em> the operations on it: for example, an array of integers with index access. An ADT is a specification of <em>what</em> operations are available and what they mean, without saying how they are implemented: for example, a Stack ADT with push, pop, peek, isEmpty. The ADT is the contract; the data structure is one implementation of that contract (array-based stack or linked-list stack).</p>`},
    {kind:'Understanding', q:'Explain the difference between time complexity and space complexity, with one example of each.', a:`<p>Time complexity measures how the number of basic operations grows with input size n; space complexity measures how much extra memory the algorithm needs as n grows. Example: binary search on a sorted array takes O(log n) time but only O(1) extra space because it keeps three indices (begin, mid, end). Merge sort takes O(n log n) time and O(n) extra space because it needs a temporary array to merge.</p>`},
    {kind:'Application', q:'A hospital records 50,000 patient files. Staff mostly search by patient ID, occasionally add a new patient, and never need the files in sorted order. Which structure would you choose and why?', a:`<p>A hash table keyed by patient ID. Search, insertion and deletion are O(1) on average, which matches the dominant operation (search by ID), and sorted order is not required. A sorted array would give O(log n) search but O(n) insertion; a balanced tree would give O(log n) for all three but is more complex than necessary. If the hash function is poor or the table becomes too full, performance degrades, so the load factor must be controlled by rehashing.</p>`},
    {kind:'Application', q:'Classify each of these as linear or non-linear, and static or dynamic: (a) a raw C++ array of 10 marks; (b) a singly linked list; (c) a binary tree; (d) std::vector.', a:`<p>(a) Linear, static: elements are in a line and the capacity is fixed at 10. (b) Linear, dynamic: each node points to the next and nodes are allocated as needed. (c) Non-linear, dynamic: a hierarchy, not a single line, and nodes can be added. (d) Linear, dynamic: it behaves like a resizable array, growing when capacity is exceeded.</p>`},
    {kind:'Exam style', marks:6, q:'A campus event app must (i) list events in date order, (ii) find an event by its unique code quickly, and (iii) allow a student to undo the last registration. Name a suitable data structure for each requirement and justify it.', a:`<p>(i) <strong>Sorted array or balanced search tree</strong> keyed by date: a sorted array gives O(log n) search and easy in-order listing, while a balanced tree gives O(log n) insertion as well. (ii) <strong>Hash table</strong> keyed by event code: average O(1) lookup, which is the dominant operation. (iii) <strong>Stack</strong>: registrations are pushed and undo pops the most recent one, which is exactly LIFO behaviour. Each answer earns marks for the named structure plus the operation/cost justification.</p>`},
    {kind:'Tricky', q:'A student says "an O(1) operation is always faster than an O(n) operation". Give a counter-example.', a:`<p>Big-O hides constants. A hash lookup that is O(1) may still take, say, 100 ns because of hashing and cache misses, while a linear scan of a tiny array of 3 elements (O(n)) may take a few nanoseconds. Big-O compares growth as n becomes large, not absolute speed at small n. The statement becomes reliable only for sufficiently large n and when the constants are comparable.</p>`}
  ]
},
{
  id:'D2', title:'Arrays, vectors and searching: linear search versus binary search', short:'Arrays & search',
  meta:'Week 1 · Lecture 1', difficulty:2, exam:'Q5 / CA Q1',
  sections:[
    {kind:'idea', html:`An <strong>array</strong> stores elements in <em>contiguous</em> memory, so the computer can jump straight to element i by arithmetic: address = base + i × size. That single fact gives O(1) index access and makes binary search possible on a sorted array.`},
    {h:'Why it exists', html:`<p>Programs constantly need to store a collection and retrieve items by position. Because array elements sit next to each other, the CPU can compute an address directly instead of walking a chain of pointers. This makes arrays the fastest general-purpose container for <em>index-based</em> access and the natural structure for searching algorithms that rely on random access, especially binary search.</p>`},
    {h:'An everyday analogy', html:`<p>An array is a row of numbered lockers. If you know the locker number, you walk straight to it: you do not open lockers 1, 2, 3 … first. Binary search is like a hotel receptionist who knows the guest list is alphabetical: instead of reading every name, they open the middle of the book, decide whether the guest is before or after that page, and repeat. Linear search is reading every name from the first page.</p>`},
    {kind:'def', h:'Definitions (Lecture 1)', html:`<p><strong>Array:</strong> a collection of elements of the same type stored in contiguous memory locations and accessed by an index.</p><p><strong>Static array:</strong> an array whose size is fixed when it is created (raw array or <code>std::array</code>). <strong>Dynamic array / vector:</strong> a resizable array (<code>std::vector</code>) that allocates a larger block and copies when it runs out of capacity.</p><p><strong>Linear search:</strong> "the simplest search algorithm … checks each item in the set of elements until it matches the searched element, up to the end of the data collection."</p><p><strong>Binary search:</strong> "locates specific items by comparing the middlemost items in the data collection … it keeps looking for an item until it finds it or the size of the sub-arrays reaches zero." It requires the items to be in sorted order and uses the divide-and-conquer principle.</p>`},
    {h:'How it works: arrays, vectors and the two searches', html:`<h4>Array costs</h4>
<div class="tablewrap"><table><thead><tr><th>Operation</th><th>Cost</th><th>Why</th></tr></thead><tbody>
<tr><td>Access a[i]</td><td>O(1)</td><td>Address arithmetic: base + i × element size.</td></tr>
<tr><td>Search (unsorted)</td><td>O(n)</td><td>Must inspect elements one by one.</td></tr>
<tr><td>Insert/delete at end</td><td>O(1) amortised (vector)</td><td>Write at the next free slot; occasional resize copies n elements.</td></tr>
<tr><td>Insert/delete in middle</td><td>O(n)</td><td>All later elements must shift one place.</td></tr>
</tbody></table></div>
<p><code>std::array&lt;int, 10&gt;</code> is a fixed-size wrapper around a C array: no heap allocation, size known at compile time. <code>std::vector&lt;int&gt;</code> owns a heap block, keeps a <em>size</em> and a <em>capacity</em>, and when size reaches capacity it allocates a bigger block (usually double), copies the elements, and frees the old block. That is why <code>push_back</code> is amortised O(1): resizing is expensive but happens rarely.</p>
<h4>Linear search</h4>
<ol class="steps">
<li>Start at index 0.</li>
<li>Compare the current element with the key. If equal, return the index.</li>
<li>Otherwise move to the next index.</li>
<li>If you pass the last element without a match, return −1 (not found).</li>
</ol>
<p>It works on unsorted data, which is its main advantage. Worst case: n comparisons (key absent or last). Best case: 1. Average for a successful search: (n+1)/2.</p>
<h4>Binary search (iterative)</h4>
<pre><code>int binarySearch(const vector&lt;int&gt;&amp; a, int key) {
    int begin = 0, end = (int)a.size() - 1;
    while (begin &lt;= end) {
        int mid = (begin + end) / 2;      // integer division
        if (a[mid] == key) return mid;    // found
        else if (a[mid] &lt; key) begin = mid + 1;  // discard left half
        else end = mid - 1;               // discard right half
    }
    return -1;                            // not found
}</code></pre>
<p><strong>Why it works:</strong> the array is sorted, so if <code>a[mid] &lt; key</code>, every element at or before mid is also smaller than key; none of them can be the answer, so the whole left half is discarded by setting <code>begin = mid + 1</code>. The mirror argument discards the right half when <code>a[mid] &gt; key</code>. Each iteration at least halves the remaining range, so after k iterations at most n/2ᵏ elements remain. The loop stops when the range is empty (<code>begin &gt; end</code>), which is why "not found" is detected without a special case.</p>
<p><strong>Trace vocabulary:</strong> at the <em>start</em> of an iteration, begin and end are the current inclusive bounds; mid is computed from them. After the comparison, exactly one bound moves. When the search stops unsuccessfully, begin has passed end by one (begin = end + 1).</p>`},
    {h:'Worked example 1 (simple): the lecturer\'s binary-search example', html:`<p>Search the sorted array <code>[1, 3, 5, 7, 9, 11]</code> for key 7.</p>
<div class="tablewrap"><table><thead><tr><th>Iteration</th><th>begin</th><th>end</th><th>mid = (begin+end)/2</th><th>a[mid]</th><th>Decision</th></tr></thead><tbody>
<tr><td>1</td><td>0</td><td>5</td><td>2</td><td>5</td><td>5 &lt; 7 → begin = 3</td></tr>
<tr><td>2</td><td>3</td><td>5</td><td>4</td><td>9</td><td>9 &gt; 7 → end = 3</td></tr>
<tr><td>3</td><td>3</td><td>3</td><td>3</td><td>7</td><td>equal → found at index 3</td></tr>
</tbody></table></div>
<p>Three comparisons instead of a linear search's four (1, 3, 5, then 7). The advantage grows quickly: for 1,000 elements binary search needs at most 10 comparisons, linear search up to 1,000.</p>`},
    {h:'Worked example 2 (exam level): a full CA-style trace', html:`<p>Search the array below for K = 40. Initially begin = 0 and end = 10. Mid uses integer division.</p>
<div class="tablewrap"><table><thead><tr><th>Index</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead><tbody><tr><td>Value</td><td>3</td><td>8</td><td>12</td><td>19</td><td>24</td><td>31</td><td>37</td><td>42</td><td>56</td><td>63</td><td>71</td></tr></tbody></table></div>
<div class="tablewrap"><table><thead><tr><th>Iteration</th><th>begin</th><th>end</th><th>mid</th><th>a[mid]</th><th>Compare</th><th>New bound</th></tr></thead><tbody>
<tr><td>1</td><td>0</td><td>10</td><td>5</td><td>31</td><td>31 &lt; 40</td><td>begin = 6</td></tr>
<tr><td>2</td><td>6</td><td>10</td><td>8</td><td>56</td><td>56 &gt; 40</td><td>end = 7</td></tr>
<tr><td>3</td><td>6</td><td>7</td><td>6</td><td>37</td><td>37 &lt; 40</td><td>begin = 7</td></tr>
<tr><td>4</td><td>7</td><td>7</td><td>7</td><td>42</td><td>42 &gt; 40</td><td>end = 6</td></tr>
<tr><td>stop</td><td>7</td><td>6</td><td>—</td><td>—</td><td>begin &gt; end</td><td>not found</td></tr>
</tbody></table></div>
<p>Answers: second-iteration mid = 8; third-iteration begin = 6, end = 7; fourth-iteration element compared = 42; final begin = 7, end = 6. A linear search would inspect all 11 elements because 40 is absent, so it makes 11 comparisons.</p>
<div class="warn"><span class="tag w">Exam habit</span> Write the bounds <em>at the start</em> of each iteration. Students lose marks by writing the bounds after the update and then reporting the wrong "third iteration" values.</div>`},
    {h:'Common mistakes and traps', html:`<ul>
<li><strong>Using binary search on unsorted data.</strong> It silently returns the wrong answer because discarding a half assumes sorted order.</li>
<li><strong>Wrong loop condition.</strong> <code>begin &lt; end</code> skips the final one-element range; the correct condition is <code>begin &lt;= end</code>.</li>
<li><strong>Overflow in mid.</strong> In C++, <code>(begin + end) / 2</code> can overflow for huge indices; the safe form is <code>begin + (end - begin) / 2</code>. For exam traces with small indices it makes no difference.</li>
<li><strong>Off-by-one when moving a bound.</strong> It must be <code>begin = mid + 1</code> and <code>end = mid - 1</code>; using mid itself causes an infinite loop.</li>
<li><strong>Confusing the number of comparisons with the number of elements.</strong> Binary search on n elements takes about log₂ n comparisons, not n/2.</li>
<li><strong>Saying vector insertion is always O(1).</strong> Only <code>push_back</code> is amortised O(1); insertion in the middle is O(n).</li>
</ul>`},
    {h:'How it connects', html:`<p>Arrays are the base for binary search (this topic), heaps (D11, where a heap is stored in an array), hash tables (D12, buckets are arrays), and the adjacency matrix for graphs (D10). The sorted-array idea also underpins the "discard half" reasoning used in binary search trees (D8) and in the divide-and-conquer sorts (D13). Vectors are the default container for almost every C++ implementation later in the course.</p>`},
    {kind:'exam', h:'In the exam', html:`<p>Expect a trace question with a fixed array and key: show begin, end, mid and the compared element for every iteration, then the stopping bounds. Also expect a complexity comparison: linear O(n) versus binary O(log n), with the sorting precondition and the O(n log n) cost of sorting first. For code, be ready to write the iterative binary search or explain why the loop condition is <code>begin &lt;= end</code>. Full marks come from a table with every intermediate value, not just the final index.</p>`}
  ],
  qa:[
    {kind:'Understanding', q:'Why must the array be sorted before binary search, while linear search does not need sorting?', a:`<p>Binary search discards an entire half after one comparison because sorted order guarantees that every element in that half is on the same side of the key. If the array is unsorted, a value larger than the key may still appear in the discarded half, so the answer can be lost. Linear search never discards anything: it inspects every element, so order is irrelevant.</p>`},
    {kind:'Understanding', q:'Explain why binary search is O(log n) and not O(n/2).', a:`<p>Each iteration halves the number of candidate elements: after 1 iteration at most n/2 remain, after 2 at most n/4, and after k at most n/2ᵏ. The search ends when n/2ᵏ &lt; 1, i.e. k &gt; log₂ n. So the number of iterations is about log₂ n. O(n/2) would still grow linearly; halving repeatedly grows logarithmically.</p>`},
    {kind:'Application', q:'Trace binary search for key 29 in [4, 9, 15, 22, 27, 33, 40, 48, 51, 66, 78].', a:`<p>Iteration 1: begin 0, end 10, mid 5, a[5] = 33 &gt; 29 → end = 4.<br>Iteration 2: begin 0, end 4, mid 2, a[2] = 15 &lt; 29 → begin = 3.<br>Iteration 3: begin 3, end 4, mid 3, a[3] = 22 &lt; 29 → begin = 4.<br>Iteration 4: begin 4, end 4, mid 4, a[4] = 27 &lt; 29 → begin = 5.<br>Stop: begin 5 &gt; end 4, so 29 is not in the array. A linear search would make 11 comparisons.</p>`},
    {kind:'Application', q:'A vector has size 5 and capacity 8. What happens on each of the next four push_back calls?', a:`<p>The first three push_back calls use the free slots: size becomes 6, 7, 8; capacity stays 8. The fourth call finds size == capacity (8 == 8), so the vector allocates a new block (typically 16), copies the 8 old elements, frees the old block, then writes the new element: size 9, capacity 16. The copy is O(n), but because capacity doubles, the average cost per push_back over a long sequence is O(1) amortised.</p>`},
    {kind:'Exam style', marks:5, q:'Explain the working principle of binary search by searching for 7 in [1, 3, 5, 7, 9, 11], showing low, high and mid at each step. (4 marks) State one computational implication of using binary search on an unsorted array. (1 mark)', a:`<p>Step 1: low = 0, high = 5, mid = 2, a[2] = 5 &lt; 7, so low = 3. Step 2: low = 3, high = 5, mid = 4, a[4] = 9 &gt; 7, so high = 3. Step 3: low = 3, high = 3, mid = 3, a[3] = 7, found at index 3. Implication: on an unsorted array the halving logic is invalid because the discarded half may contain the key, so the result is not reliable; the array must first be sorted, which costs O(n log n) for comparison sorts.</p>`},
    {kind:'Tricky', q:'If binary search is O(log n), why can sorting the array first make a single search slower than linear search?', a:`<p>Sorting costs O(n log n), which is larger than the O(n) cost of one linear search. Sorting first pays off only when many searches will be made: after one O(n log n) sort, each of m searches costs O(log n), so the total is O(n log n + m log n) instead of O(mn). For a single search, linear search is cheaper.</p>`}
  ]
},
{
  id:'D3', title:'Linked lists: singly, doubly and circular, with pointer rewiring', short:'Linked lists',
  meta:'Week 1 · Lecture 2', difficulty:3, exam:'Q3 / CA Q3–Q4',
  sections:[
    {kind:'idea', html:`A <strong>linked list</strong> stores each element in its own node together with a <em>pointer</em> to the next node. Nothing needs to sit next to anything else in memory, so inserting or deleting a node is a matter of changing a few pointers, not shifting a whole array.`},
    {h:'Why it exists', html:`<p>Arrays are fast to index but expensive to change in the middle: inserting one element shifts every later element. They also need one contiguous block, which becomes hard to find as data grows. A linked list solves both problems: nodes can live anywhere in memory, and insertion/deletion at a known position is O(1) because only pointers change. The price is that you lose O(1) random access: to reach the i-th node you must follow i links, which is O(n).</p>`},
    {h:'An everyday analogy', html:`<p>A treasure hunt: each clue is written on a card, and the card also tells you where the next clue is hidden. The cards do not need to be in the same room. To reach clue 5 you must follow clues 1–4, but to insert a new clue between 2 and 3 you only rewrite clue 2 to point to the new card and the new card to point to clue 3. A doubly linked list is a hunt where each card also points back to the previous clue; a circular list makes the last card point back to the first.</p>`},
    {kind:'def', h:'Definitions (Lecture 2)', html:`<p><strong>Node:</strong> a small object holding a data field and one or more link fields, e.g. <code>struct Node { int data; Node* next; };</code>.</p><p><strong>Singly linked list:</strong> each node points only to its successor; the last node's next is <code>nullptr</code>. Navigation is forward only.</p><p><strong>Doubly linked list:</strong> each node has <code>next</code> and <code>prev</code> pointers, so navigation works in both directions.</p><p><strong>Circular linked list:</strong> the last node points back to the first (and in a doubly circular list the first node's <code>prev</code> points to the last), so there is no <code>nullptr</code> terminator.</p><p><strong>Head:</strong> a pointer to the first node. Losing the head loses the whole list, because every other node is reachable only through it.</p>`},
    {h:'How it works: the operations and the pointer order', html:`<h4>Traversal</h4>
<pre><code>void printList(Node* head) {
    for (Node* cur = head; cur != nullptr; cur = cur-&gt;next)
        cout &lt;&lt; cur-&gt;data &lt;&lt; " -&gt; ";
    cout &lt;&lt; "NULL";
}</code></pre>
<p>The loop variable is a <em>copy</em> of the head pointer, so traversal does not destroy the list. For a circular list the stopping condition cannot be <code>cur != nullptr</code>; you stop when <code>cur</code> returns to <code>head</code>.</p>
<h4>Insert at the beginning (singly)</h4>
<ol class="steps">
<li>Create the new node.</li>
<li>Set <code>newNode-&gt;next = head</code>.</li>
<li>Set <code>head = newNode</code>.</li>
</ol>
<p><strong>Order matters:</strong> if you set <code>head = newNode</code> first, you lose the old head and the rest of the list. O(1).</p>
<h4>Insert after a given node p</h4>
<ol class="steps">
<li><code>newNode-&gt;next = p-&gt;next</code> (new node points to what followed p).</li>
<li><code>p-&gt;next = newNode</code> (p now points to the new node).</li>
</ol>
<p>Again the order matters: if you overwrite <code>p-&gt;next</code> first, you lose the rest of the list before the new node can point to it. O(1) once p is known.</p>
<h4>Delete a node after p</h4>
<ol class="steps">
<li>Let <code>victim = p-&gt;next</code>.</li>
<li><code>p-&gt;next = victim-&gt;next</code> (skip the victim).</li>
<li><code>delete victim</code> (free the memory).</li>
</ol>
<p>If you skip step 3 the node is no longer reachable but its memory is still allocated: a <strong>memory leak</strong>. In C++ every <code>new</code> needs a matching <code>delete</code>.</p>
<h4>Doubly linked insertion and deletion</h4>
<p>For a doubly linked list, each change to a <code>next</code> pointer needs a matching <code>prev</code> update. Inserting node x before node p:</p>
<pre><code>x-&gt;next = p;
x-&gt;prev = p-&gt;prev;
p-&gt;prev-&gt;next = x;
p-&gt;prev = x;</code></pre>
<p>For a doubly <em>circular</em> list, <code>head-&gt;prev</code> is the tail and <code>tail-&gt;next</code> is the head. Inserting at the beginning therefore also changes the old tail's <code>next</code> and the new node's <code>prev</code>; inserting at the end changes the old tail's <code>next</code>, the new node's <code>prev</code>, the new node's <code>next</code> (to head), and <code>head-&gt;prev</code> (to the new node).</p>
<h4>Linked list versus array</h4>
<div class="tablewrap"><table><thead><tr><th>Operation</th><th>Array</th><th>Linked list</th></tr></thead><tbody>
<tr><td>Access i-th element</td><td>O(1)</td><td>O(n)</td></tr>
<tr><td>Insert/delete at known node</td><td>O(n) (shift)</td><td>O(1) (rewire)</td></tr>
<tr><td>Search</td><td>O(n) unsorted, O(log n) sorted</td><td>O(n)</td></tr>
<tr><td>Memory overhead</td><td>None per element</td><td>One/two pointers per node</td></tr>
<tr><td>Cache behaviour</td><td>Excellent (contiguous)</td><td>Poor (scattered)</td></tr>
</tbody></table></div>`},
    {h:'Worked example 1 (simple): build a list by insertion', html:`<p>Start with an empty singly linked list and insert 5 at the beginning, then 10 at the end, then 15 after 5.</p>
<ol class="steps">
<li>Insert 5 at beginning: <code>5 -&gt; NULL</code>; head points to 5.</li>
<li>Insert 10 at end: walk to the last node (5), set <code>5-&gt;next = 10</code>, <code>10-&gt;next = NULL</code>: <code>5 -&gt; 10 -&gt; NULL</code>.</li>
<li>Insert 15 after 5: <code>15-&gt;next = 5-&gt;next</code> (which is 10), then <code>5-&gt;next = 15</code>: <code>5 -&gt; 15 -&gt; 10 -&gt; NULL</code>.</li>
</ol>
<p>Each insertion changed at most two pointers. No element was shifted.</p>`},
    {h:'Worked example 2 (exam level): trace a CA pointer fragment', html:`<p>The list before the fragment is <code>head -&gt; 12 -&gt; 25 -&gt; 7 -&gt; 40 -&gt; 18 -&gt; NULL</code>. Trace:</p>
<pre><code>Node* p = head;              // p points to 12
Node* q = head-&gt;next-&gt;next;  // q points to 7
p-&gt;next = q-&gt;next;           // 12.next becomes 40 (skips 25)
q-&gt;next = head;              // 7.next becomes 12
head = q;                    // head becomes 7</code></pre>
<p><strong>Step by step.</strong> Before any change: 12→25→7→40→18. <code>p</code> is the node 12, <code>q</code> is the node 7.</p>
<p>Line 3 sets the node 12's next to <code>q-&gt;next</code>, which is the node 40. The link 12→25 is overwritten by 12→40. <strong>Node 25 is now unreachable from head</strong> because nothing points to it and it was never deleted: a leak.</p>
<p>Line 4 sets 7's next to the old head, node 12. Line 5 moves head to node 7.</p>
<p>Final list: <code>head(7) -&gt; 12 -&gt; 40 -&gt; 18 -&gt; NULL</code>. Answers: head-&gt;data = 7; printList prints <code>7 -&gt; 12 -&gt; 40 -&gt; 18 -&gt; NULL</code>; the leaked node holds 25.</p>
<div class="warn"><span class="tag w">Exam habit</span> Redraw the list after <em>every</em> line, crossing out the old arrow. Most lost marks come from updating two pointers in the wrong order and losing the rest of the list.</div>`},
    {h:'Common mistakes and traps', html:`<ul>
<li><strong>Losing the head.</strong> If you move <code>head</code> before saving the old head, you can never reach the rest of the list. Save it in a temporary pointer first.</li>
<li><strong>Wrong pointer order.</strong> For insertion, point the new node at the successor <em>before</em> overwriting the predecessor's next. For deletion, save the victim before skipping it.</li>
<li><strong>Forgetting <code>delete</code>.</strong> Unlinking is not deleting; the memory stays allocated. Conversely, never <code>delete</code> a node that is still linked.</li>
<li><strong>Using <code>nullptr</code> as the stop condition on a circular list.</strong> It never becomes null; stop when you return to head.</li>
<li><strong>Not updating the tail pointer.</strong> If the class keeps a <code>tail</code>, inserting or deleting at the end must update it, or the next append writes through a stale pointer.</li>
<li><strong>Assuming O(1) insertion anywhere.</strong> It is O(1) only when you already hold the node. Finding position i is O(i).</li>
</ul>`},
    {h:'How it connects', html:`<p>Linked lists are the pointer-based alternative to arrays (D2) and the implementation base for linked stacks (D4) and linked queues (D5). The same node-and-pointer reasoning appears in trees (D7), where each node has two child pointers instead of one next pointer, and in graph adjacency lists (D10). The "save before you overwrite" discipline is also the heart of the AVL rotations in D9, where three pointers are rewired in a precise order.</p>`},
    {kind:'exam', h:'In the exam', html:`<p>Two question shapes dominate. First, a <em>trace</em>: a five-node list and a short pointer fragment; you must give the new head, the printed list, and the leaked value. Second, a <em>construction</em>: start from an empty list and perform insertions/deletions at the beginning, middle and end, describing the pointer changes and drawing the list after each step. For doubly circular lists, the examiner specifically asks for <code>head-&gt;prev</code> (the tail) and backward traversals, so practise those chains. A full-mark comparison of singly and doubly lists covers structure, navigation, insertion and deletion, with the extra pointer cost of the doubly list.</p>`}
  ],
  qa:[
    {kind:'Understanding', q:'Why does a singly linked list give O(1) insertion after a known node but O(n) insertion at position i?', a:`<p>Once you hold a pointer to the node before the insertion point, inserting only rewires two pointers, which is constant work: O(1). But to reach position i you must follow i links from the head, because nodes are not contiguous and cannot be addressed by arithmetic. That traversal is O(i), hence O(n) in the worst case. The same distinction applies to deletion.</p>`},
    {kind:'Understanding', q:'What is the difference between a doubly linked list and a doubly circular linked list?', a:`<p>A doubly linked list has <code>next</code> and <code>prev</code> pointers, with the first node's prev and the last node's next set to <code>nullptr</code>. A doubly circular list connects the ends: the last node's next points to the head and the head's prev points to the last node, so there is no null terminator and backward traversal from the head starts at the tail. Circular lists suit round-robin scheduling and playlists that repeat.</p>`},
    {kind:'Application', q:'The list is 9 → 17 → 3 → 21 → 11. Run: p = head-&gt;next; q = p-&gt;next; head-&gt;next = q-&gt;next; q-&gt;next = head; head = q. Give the final list and the leaked node.', a:`<p>p points to 17, q points to 3. <code>head-&gt;next = q-&gt;next</code> makes 9 point to 21 (skipping 17). <code>q-&gt;next = head</code> makes 3 point to 9. <code>head = q</code> makes 3 the head. Final list: 3 → 9 → 21 → 11 → NULL. Node 17 is unreachable and was never deleted, so 17 leaks.</p>`},
    {kind:'Application', q:'A doubly circular list holds 6, 12, 18, 24 with head at 6. Insert 30 at the end, then delete the head. What are the list, the new head, and the backward traversal from head-&gt;prev?', a:`<p>After inserting 30 at the end: 6, 12, 18, 24, 30, head still 6; the old tail 24 now points to 30 and 30 points to head 6. Deleting the head 6 makes 12 the new head; the tail 30 points to 12 and 12's prev is 30. Forward list: 12, 18, 24, 30. Backward traversal from head-&gt;prev (30): 30, 24, 18, 12.</p>`},
    {kind:'Exam style', marks:7.5, q:'Differentiate between singly linked lists and doubly linked lists under: (i) structure including sub-types, (ii) navigation, (iii) insertion, (iv) deletion.', a:`<p>(i) Structure: a singly linked node has data and one next pointer; sub-types are singly linear (last next = null) and singly circular (last next = head). A doubly linked node has data, next and prev; sub-types are doubly linear (ends null) and doubly circular (last next = head, head prev = last). (ii) Navigation: singly lists move forward only; doubly lists move both ways, so backward traversal is O(n) from the tail or O(1) step back from a known node. (iii) Insertion: singly needs the predecessor and two pointer changes; doubly needs both neighbours and four pointer changes (or two if inserting at an end with a tail pointer), but can insert before a node without searching for its predecessor. (iv) Deletion: singly needs the predecessor to bypass the victim; doubly can delete a node given only that node, because its prev and next are available, at the cost of extra memory per node.</p>`},
    {kind:'Tricky', q:'A student deletes a node by writing p-&gt;next = p-&gt;next-&gt;next but does not call delete. Is the list still correct? Is the program correct?', a:`<p>The logical list is correct: the victim is no longer reachable, so traversal and printing skip it. The program is not correct in a resource sense: the victim's memory is still allocated and can never be freed because the pointer to it was overwritten. That is a memory leak. In a long-running program the leak accumulates and can exhaust memory. The fix is to save the victim first: <code>Node* victim = p-&gt;next; p-&gt;next = victim-&gt;next; delete victim;</code>.</p>`}
  ]
}
]);

/* 10-csc301-11-topics-b.js */
addTopics('csc301', [
{
  id:'D4', title:'Stacks: LIFO, implementations, postfix evaluation and undo/redo', short:'Stacks',
  meta:'Week 2 · Lecture 3', difficulty:2, exam:'Q1c / Q5b / CA Q5–Q6',
  sections:[
    {kind:'idea', html:`A <strong>stack</strong> is a linear structure with one strict rule: insertions and deletions happen only at one end, the <em>top</em>. The last element pushed is the first one popped. That single restriction, <strong>LIFO</strong> (Last In, First Out), is what makes stacks perfect for nested or reversible processes.`},
    {h:'Why it exists', html:`<p>Many processes are naturally nested. Brackets open and close in reverse order. A function call must return to the most recent caller first. Undo must reverse the most recent action first. A general list would let you interfere with the middle and break that nesting. By forbidding access except at the top, the stack <em>enforces</em> the discipline: you cannot accidentally close an outer bracket before an inner one. The restriction is a feature, not a limitation.</p>`},
    {h:'An everyday analogy', html:`<p>A pile of plates in a cafeteria. You add a clean plate on top and take the top plate when you need one; you never pull from the bottom. The last plate placed is the first taken. A stack of exam scripts works the same way: the marker picks the top script first.</p>`},
    {kind:'def', h:'Definitions (Lecture 3)', html:`<p><strong>Stack:</strong> a linear data structure that follows the Last In, First Out (LIFO) principle; insertion (<code>push</code>) and deletion (<code>pop</code>) occur only at the top.</p><p><strong>Push:</strong> add an element to the top. <strong>Pop:</strong> remove and return the top element. <strong>Peek (top):</strong> return the top element without removing it. <strong>isEmpty / isFull:</strong> test whether the stack has no elements / no free capacity.</p><p><strong>Overflow:</strong> pushing onto a full stack. <strong>Underflow:</strong> popping or peeking an empty stack.</p>`},
    {h:'How it works: two implementations', html:`<h4>Array-based stack</h4>
<pre><code>const int MAX_SIZE = 100;
int arr[MAX_SIZE];
int top = -1;                 // empty

bool isEmpty() { return top == -1; }
bool isFull()  { return top == MAX_SIZE - 1; }

void push(int value) {
    if (isFull()) throw std::overflow_error("Stack is full");
    arr[++top] = value;       // move top first, then write
}

int pop() {
    if (isEmpty()) throw std::underflow_error("Stack is empty");
    return arr[top--];        // read first, then move top down
}

int peek() {
    if (isEmpty()) throw std::underflow_error("Stack is empty");
    return arr[top];
}</code></pre>
<p>All four operations are O(1): they touch one array slot and one integer. The stack has a fixed capacity, so a long run of pushes can overflow.</p>
<h4>Linked-list stack</h4>
<pre><code>struct Node { int data; Node* next; };
Node* top = nullptr;

void push(int value) {
    Node* n = new Node{value, top};  // new node points to old top
    top = n;                         // new node becomes the top
}
int pop() {
    if (!top) throw std::underflow_error("Stack is empty");
    int value = top-&gt;data;
    Node* old = top;
    top = top-&gt;next;
    delete old;
    return value;
}</code></pre>
<p>The linked stack grows until memory runs out, so there is no fixed overflow; the cost is one pointer per element and a heap allocation per push. Both implementations give the same O(1) behaviour, which is exactly the ADT/implementation distinction from D1.</p>
<h4>Application 1 — balanced brackets</h4>
<ol class="steps">
<li>Scan the string left to right.</li>
<li>For an opening bracket <code>(</code>, <code>[</code> or <code>{</code>, push it.</li>
<li>For a closing bracket, if the stack is empty the string is invalid; otherwise pop and check that the popped bracket is the matching opener.</li>
<li>At the end the string is valid only if the stack is empty.</li>
</ol>
<p><strong>Why a stack:</strong> the most recently opened bracket must be the next one closed. The stack's top is exactly that bracket.</p>
<h4>Application 2 — postfix evaluation</h4>
<p>In postfix (Reverse Polish) notation the operator comes after its two operands: <code>3 4 +</code> means 3 + 4. Scan left to right:</p>
<ol class="steps">
<li>If the token is a number, push it.</li>
<li>If it is an operator, pop the <strong>right</strong> operand first, then the <strong>left</strong> operand (the stack reverses them), apply the operator as left op right, and push the result.</li>
<li>At the end the single remaining value is the answer.</li>
</ol>
<p><strong>Why it works:</strong> when an operator appears, its two operands are the two most recent values that have not yet been combined, and those are on top of the stack. Popping gives them in reverse order, so naming the first pop "right" is essential. Postfix needs no brackets or precedence rules because the order is encoded by position.</p>
<h4>Application 3 — undo/redo</h4>
<p>Keep two stacks. A new action is pushed on the undo stack and the redo stack is cleared. Undo pops from undo and pushes onto redo. Redo pops from redo and pushes back onto undo. The most recent action is always on top, which is exactly what "undo last" means.</p>
<h4>Application 4 — stack permutations</h4>
<p>If 1, 2, 3, 4, 5 are pushed in order and a pop may occur at any time, not every output order is possible. The forbidden pattern is a "3, 1, 2": if 3 has been popped while 1 and 2 are still below it, then 2 must come out before 1. Recognising this pattern is a standard exam trick.</p>`},
    {h:'Worked example 1 (simple): evaluate a postfix expression', html:`<p>Evaluate <code>5 3 + 8 2 / *</code>.</p>
<div class="tablewrap"><table><thead><tr><th>Token</th><th>Action</th><th>Stack (bottom → top)</th></tr></thead><tbody>
<tr><td>5</td><td>push 5</td><td>5</td></tr>
<tr><td>3</td><td>push 3</td><td>5, 3</td></tr>
<tr><td>+</td><td>pop 3 (right), pop 5 (left), 5+3=8, push 8</td><td>8</td></tr>
<tr><td>8</td><td>push 8</td><td>8, 8</td></tr>
<tr><td>2</td><td>push 2</td><td>8, 8, 2</td></tr>
<tr><td>/</td><td>pop 2 (right), pop 8 (left), 8/2=4, push 4</td><td>8, 4</td></tr>
<tr><td>*</td><td>pop 4 (right), pop 8 (left), 8*4=32, push 32</td><td>32</td></tr>
</tbody></table></div>
<p>Result: 32. The equivalent infix expression is (5 + 3) × (8 / 2) = 8 × 4 = 32.</p>`},
    {h:'Worked example 2 (exam level): CA postfix trace with undo/redo', html:`<p><strong>(a) Postfix.</strong> Evaluate <code>6 4 2 - 3 * + 9 3 / -</code> with integer division. Number the tokens 1–11.</p>
<div class="tablewrap"><table><thead><tr><th>#</th><th>Token</th><th>Action</th><th>Stack after (bottom → top)</th></tr></thead><tbody>
<tr><td>1</td><td>6</td><td>push</td><td>6</td></tr>
<tr><td>2</td><td>4</td><td>push</td><td>6, 4</td></tr>
<tr><td>3</td><td>2</td><td>push</td><td>6, 4, 2</td></tr>
<tr><td>4</td><td>−</td><td>4 − 2 = 2</td><td>6, 2</td></tr>
<tr><td>5</td><td>3</td><td>push</td><td>6, 2, 3</td></tr>
<tr><td>6</td><td>*</td><td>2 × 3 = 6</td><td>6, 6</td></tr>
<tr><td>7</td><td>+</td><td>6 + 6 = 12</td><td>12</td></tr>
<tr><td>8</td><td>9</td><td>push</td><td>12, 9</td></tr>
<tr><td>9</td><td>3</td><td>push</td><td>12, 9, 3</td></tr>
<tr><td>10</td><td>/</td><td>9 ÷ 3 = 3</td><td>12, 3</td></tr>
<tr><td>11</td><td>−</td><td>12 − 3 = 9</td><td>9</td></tr>
</tbody></table></div>
<p>Answers: after token 4 the stack is <code>6, 2</code>; after token 6 it is <code>6, 6</code>; after token 10 it is <code>12, 3</code>; the final result is <strong>9</strong>.</p>
<p><strong>(b) Undo/redo.</strong> Actions in order: type H, type E, bold, type Y, undo, undo, italic, undo, redo, undo. Both stacks start empty.</p>
<div class="tablewrap"><table><thead><tr><th>Step</th><th>Action</th><th>Undo stack (bottom → top)</th><th>Redo stack (bottom → top)</th></tr></thead><tbody>
<tr><td>1</td><td>type H</td><td>H</td><td>—</td></tr>
<tr><td>2</td><td>type E</td><td>H, E</td><td>—</td></tr>
<tr><td>3</td><td>bold</td><td>H, E, B</td><td>—</td></tr>
<tr><td>4</td><td>type Y</td><td>H, E, B, Y</td><td>—</td></tr>
<tr><td>5</td><td>undo</td><td>H, E, B</td><td>Y</td></tr>
<tr><td>6</td><td>undo</td><td>H, E</td><td>Y, B</td></tr>
<tr><td>7</td><td>italic</td><td>H, E, I</td><td>— (cleared)</td></tr>
<tr><td>8</td><td>undo</td><td>H, E</td><td>I</td></tr>
<tr><td>9</td><td>redo</td><td>H, E, I</td><td>—</td></tr>
<tr><td>10</td><td>undo</td><td>H, E</td><td>I</td></tr>
</tbody></table></div>
<p>Final undo stack: <code>H, E</code> (bottom → top). Final redo stack: <code>I</code>.</p>
<div class="warn"><span class="tag w">Exam habit</span> In postfix, always label the first pop <em>right</em> and the second <em>left</em>. For subtraction and division the order changes the answer: 6−2 = 4 but 2−6 = −4.</div>`},
    {h:'Common mistakes and traps', html:`<ul>
<li><strong>Popping operands in the wrong order.</strong> The first pop is the right operand. This is the most common postfix error.</li>
<li><strong>Forgetting the final empty-stack check for brackets.</strong> "(()" has every closing bracket matched but leaves an opener behind, so it is invalid.</li>
<li><strong>Mismatching bracket types.</strong> "([)]" has the right counts but the wrong nesting; the popped opener must match the closing type.</li>
<li><strong>Off-by-one with top.</strong> With <code>top = -1</code> for empty, push must do <code>arr[++top]</code> and pop must do <code>arr[top--]</code>. Reversing these writes out of bounds.</li>
<li><strong>Not checking underflow/overflow.</strong> A pop on an empty stack or a push on a full array stack is undefined or throws; the exam expects the check code.</li>
<li><strong>Clearing the redo stack at the wrong time.</strong> Only a <em>new</em> action clears redo; undo and redo themselves do not.</li>
<li><strong>Assuming all permutations are possible.</strong> A stack restricts output; 4 2 3 1 5 is impossible from pushes 1–5.</li>
</ul>`},
    {h:'How it connects', html:`<p>Stacks are the natural companion to recursion (D6): every function call is a stack frame, which is why recursion can overflow the call stack. They implement depth-first search (D10) and backtracking, expression evaluation (this topic), and the undo feature of the event app in the exam scenario. The array-based stack uses the array ideas from D2; the linked stack uses the node rewiring from D3. Queues (D5) are the mirror image: FIFO instead of LIFO.</p>`},
    {kind:'exam', h:'In the exam', html:`<p>The examiner asks three things: (1) write the array-based <code>push</code> (sometimes pop/peek) given <code>MAX_SIZE</code>, <code>arr</code> and <code>top = -1</code>; (2) trace a stack through a sequence of pushes and pops, showing the contents after each operation and explaining overflow; (3) evaluate a postfix expression with a table of stack states. A full-mark postfix answer shows every token, the operands popped in right-then-left order, and the final result. For code, include the overflow/underflow guards: they are usually worth a mark.</p>`}
  ],
  qa:[
    {kind:'Understanding', q:'Why is a stack called LIFO, and why is that restriction useful?', a:`<p>LIFO means Last In, First Out: the most recently pushed element is the first popped, because insertion and deletion both happen at the top. The restriction is useful because nested processes must unwind in reverse order: the most recent function call returns first, the most recently opened bracket closes first, and undo reverses the most recent action first. Allowing access to the middle would break that discipline.</p>`},
    {kind:'Understanding', q:'Compare an array-based stack and a linked-list stack.', a:`<p>Both give O(1) push, pop, peek and isEmpty. The array stack is simpler and has better cache locality but a fixed capacity, so it can overflow; it also wastes space if the capacity is much larger than the actual use. The linked stack grows on demand and never overflows until heap memory is exhausted, but each node costs an extra pointer and each push allocates memory. The choice depends on whether a safe maximum size is known.</p>`},
    {kind:'Application', q:'Evaluate the postfix expression 30 9 3 - 4 * - 8 2 / +.', a:`<p>30 push; 9 push; 3 push; − gives 9−3 = 6, stack 30, 6; 4 push; * gives 6×4 = 24, stack 30, 24; − gives 30−24 = 6, stack 6; 8 push; 2 push; / gives 8÷2 = 4, stack 6, 4; + gives 6+4 = 10. Result 10.</p>`},
    {kind:'Application', q:'A circular queue is not involved here: an array stack has size 4, top = -1. Trace push 2, push 4, pop, push 6, peek, push 8, push 10, pop, pop.', a:`<p>push 2 → [2], top 0. push 4 → [2,4], top 1. pop → returns 4, [2], top 0. push 6 → [2,6], top 1. peek → outputs 6, stack unchanged. push 8 → [2,6,8], top 2. push 10 → [2,6,8,10], top 3. pop → returns 10, top 2. pop → returns 8, top 1. Final stack: [2,6], top = 1. If a further push were attempted it would succeed (one free slot); a push after that would overflow.</p>`},
    {kind:'Exam style', marks:6, q:'Write a C++ array-based stack push operation given MAX_SIZE (constant), arr[MAX_SIZE], top (initialised to -1) and a constructor. Include the overflow check.', a:`<pre><code>class Stack {
    static const int MAX_SIZE = 100;
    int arr[MAX_SIZE];
    int top;
public:
    Stack() : top(-1) {}
    bool isFull() const { return top == MAX_SIZE - 1; }
    void push(int value) {
        if (isFull())
            throw std::overflow_error("Stack is full");
        arr[++top] = value;   // increment first, then store
    }
};</code></pre><p>Marks: constructor sets top to −1; isFull compares top with MAX_SIZE−1; push checks isFull before writing; <code>++top</code> happens before the store so the first element goes to index 0. O(1) time.</p>`},
    {kind:'Tricky', q:'The values 1,2,3,4,5 are pushed in order with pops allowed between pushes. Why is 4 2 3 1 5 impossible?', a:`<p>To print 4 first, 1,2,3,4 must be pushed and 4 popped; the stack now holds 1,2,3 with 3 on top. The next output is 2, but 2 is below 3, so 3 must be popped first. Therefore after 4, the next possible output is 3, not 2. The order 4 2 3 1 5 violates LIFO and is impossible. The other listed orders can all be produced.</p>`}
  ]
},
{
  id:'D5', title:'Queues, circular queues, deques and priority queues', short:'Queues',
  meta:'Week 2 · Lecture 4', difficulty:2, exam:'Q1a–b / CA Q7–Q8',
  sections:[
    {kind:'idea', html:`A <strong>queue</strong> is a linear structure with two ends: elements enter at the <em>rear</em> and leave at the <em>front</em>. The first element enqueued is the first dequeued, which is <strong>FIFO</strong> (First In, First Out). Queues model fairness and arrival order.`},
    {h:'Why it exists', html:`<p>Many systems must serve requests in arrival order: a printer queue, a ticket line, packets at a router, processes waiting for the CPU, or people checking in at an event. Serving the newest request first (LIFO) would starve the earliest arrivals. The queue enforces fairness by construction. A plain array can imitate a queue, but repeated dequeues leave a trail of dead space at the front; the <strong>circular queue</strong> solves that by wrapping the indices around.`},
    {h:'An everyday analogy', html:`<p>A queue at a bank. The first person to join is the first served. New arrivals join at the back; the teller serves from the front. If the line is moved into a circular hall with numbered positions, the "next" position after the last is position 0 again, so the line can keep moving without ever running out of room at the front.</p>`},
    {kind:'def', h:'Definitions (Lecture 4)', html:`<p><strong>Queue:</strong> a linear data structure that follows the First In, First Out (FIFO) principle; insertion (<code>enqueue</code>) is at the rear and deletion (<code>dequeue</code>) is at the front.</p><p><strong>Circular queue:</strong> a queue implemented in a fixed-size array where the rear and front indices wrap around using modulo arithmetic, <code>rear = (rear + 1) % capacity</code>, so freed slots at the front are reused.</p><p><strong>Deque (double-ended queue):</strong> a queue that allows insertion and deletion at both ends.</p><p><strong>Priority queue:</strong> an abstract data type where each element has a priority and the highest-priority element is served first, regardless of arrival order.</p>`},
    {h:'How it works: linear, circular, deque and priority', html:`<h4>Linear array queue and its drift problem</h4>
<p>Start with <code>front = 0, rear = -1</code>. Enqueue writes at <code>++rear</code>; dequeue reads at <code>front++</code>. After several enqueues and dequeues, <code>rear</code> reaches the last index even though there are free slots at the front, because those slots are never reused. The queue is logically not full but physically cannot accept another item. Shifting all elements left after each dequeue costs O(n); the circular queue avoids both problems.</p>
<h4>Circular queue with a count</h4>
<pre><code>class CircularQueue {
    int arr[5], front, rear, count;
    const int capacity = 5;
public:
    CircularQueue() : front(0), rear(-1), count(0) {}
    bool isEmpty() const { return count == 0; }
    bool isFull()  const { return count == capacity; }

    void enqueue(int value) {
        if (isFull()) throw std::overflow_error("Queue is full");
        rear = (rear + 1) % capacity;
        arr[rear] = value;
        count++;
    }
    int dequeue() {
        if (isEmpty()) throw std::underflow_error("Queue is empty");
        int value = arr[front];
        front = (front + 1) % capacity;
        count--;
        return value;
    }
    int peek() const {
        if (isEmpty()) throw std::underflow_error("Queue is empty");
        return arr[front];
    }
};</code></pre>
<p><strong>Why <code>% capacity</code>:</strong> when rear is at the last index (capacity−1), <code>(rear+1) % capacity</code> is 0, so the next write wraps to the first slot. <strong>Why keep <code>count</code>:</strong> with only front and rear, a full queue and an empty queue can both have <code>front == rear</code>; the count removes the ambiguity. An alternative is to leave one slot empty, but then capacity is effectively one less.</p>
<p><strong>Physical versus logical contents:</strong> after a dequeue, the old value often remains physically in the array. It is no longer logically in the queue, but a question that asks "what is stored in arr[3]?" wants the physical value, not the queue contents.</p>
<h4>Deque and priority queue</h4>
<p>A deque supports <code>push_front</code>, <code>push_back</code>, <code>pop_front</code> and <code>pop_back</code>. C++ provides <code>std::deque</code>. It is useful for a browser history or a sliding-window maximum. A priority queue removes the largest (max-PQ) or smallest (min-PQ) element rather than the oldest. C++ provides <code>std::priority_queue&lt;int&gt;</code> (max by default) and <code>std::priority_queue&lt;int, vector&lt;int&gt;, greater&lt;int&gt;&gt;</code> (min). A heap is the usual efficient implementation (D11).</p>
<h4>Breadth-first search uses a queue</h4>
<p>BFS visits a graph level by level. It enqueues a starting vertex, then repeatedly dequeues a vertex, visits its unvisited neighbours and enqueues them. The queue ensures vertices discovered earlier are processed earlier, which is exactly the level-order guarantee (D10).</p>`},
    {h:'Worked example 1 (simple): circular queue by hand', html:`<p>Capacity 5, <code>front = 0, rear = -1, count = 0</code>. Perform enqueue 1, enqueue 2, dequeue, enqueue 3, enqueue 4, enqueue 5, enqueue 6.</p>
<div class="tablewrap"><table><thead><tr><th>Operation</th><th>front</th><th>rear</th><th>count</th><th>Array slots 0..4</th></tr></thead><tbody>
<tr><td>start</td><td>0</td><td>−1</td><td>0</td><td>— — — — —</td></tr>
<tr><td>enqueue 1</td><td>0</td><td>0</td><td>1</td><td>1 — — — —</td></tr>
<tr><td>enqueue 2</td><td>0</td><td>1</td><td>2</td><td>1 2 — — —</td></tr>
<tr><td>dequeue</td><td>1</td><td>1</td><td>1</td><td>(1) 2 — — —</td></tr>
<tr><td>enqueue 3</td><td>1</td><td>2</td><td>2</td><td>(1) 2 3 — —</td></tr>
<tr><td>enqueue 4</td><td>1</td><td>3</td><td>3</td><td>(1) 2 3 4 —</td></tr>
<tr><td>enqueue 5</td><td>1</td><td>4</td><td>4</td><td>(1) 2 3 4 5</td></tr>
<tr><td>enqueue 6</td><td>1</td><td>0</td><td>5</td><td>6 2 3 4 5</td></tr>
</tbody></table></div>
<p>After enqueue 6, rear wraps from 4 to 0 and the queue is full (count 5). The next enqueue would overflow. The stale value 1 in slot 0 was overwritten by 6, which is safe because 1 had already been dequeued.</p>`},
    {h:'Worked example 2 (exam level): CA circular queue trace', html:`<p>Capacity 5, <code>front = 0, rear = -1, count = 0</code>. Operations: enqueue(10), enqueue(20), enqueue(30), enqueue(40), dequeue(), dequeue(), dequeue(), enqueue(50), enqueue(60), enqueue(70), dequeue(), enqueue(80).</p>
<div class="tablewrap"><table><thead><tr><th>Operation</th><th>front</th><th>rear</th><th>count</th><th>Array 0..4</th></tr></thead><tbody>
<tr><td>enqueue 10</td><td>0</td><td>0</td><td>1</td><td>10 — — — —</td></tr>
<tr><td>enqueue 20</td><td>0</td><td>1</td><td>2</td><td>10 20 — — —</td></tr>
<tr><td>enqueue 30</td><td>0</td><td>2</td><td>3</td><td>10 20 30 — —</td></tr>
<tr><td>enqueue 40</td><td>0</td><td>3</td><td>4</td><td>10 20 30 40 —</td></tr>
<tr><td>dequeue</td><td>1</td><td>3</td><td>3</td><td>(10) 20 30 40 —</td></tr>
<tr><td>dequeue</td><td>2</td><td>3</td><td>2</td><td>(10)(20) 30 40 —</td></tr>
<tr><td>dequeue</td><td>3</td><td>3</td><td>1</td><td>(10)(20)(30) 40 —</td></tr>
<tr><td>enqueue 50</td><td>3</td><td>4</td><td>2</td><td>— — — 40 50</td></tr>
<tr><td>enqueue 60</td><td>3</td><td>0</td><td>3</td><td>60 — — 40 50</td></tr>
<tr><td>enqueue 70</td><td>3</td><td>1</td><td>4</td><td>60 70 — 40 50</td></tr>
<tr><td>dequeue</td><td>4</td><td>1</td><td>3</td><td>60 70 — (40) 50</td></tr>
<tr><td>enqueue 80</td><td>4</td><td>2</td><td>4</td><td>60 70 80 (40) 50</td></tr>
</tbody></table></div>
<p>Final state: front = 4, rear = 2, count = 4. The value physically stored in arr[3] is 40 (stale, already dequeued). <code>peek()</code> returns <code>arr[front] = arr[4] = 50</code>.</p>
<p><strong>Linear-queue comparison.</strong> The same operations on a linear array queue that never shifts or wraps: enqueue 10, 20, 30, 40 fill indices 0–3; the three dequeues move front to 3; enqueue 50 fills index 4; <strong>enqueue 60 fails</strong> because rear has reached index 4. So the first failing operation is enqueue(60), even though only four items are logically queued.</p>
<div class="warn"><span class="tag w">Exam habit</span> Keep a table with front, rear, count and the array. "Stale" cells (shown in brackets) still hold their old value physically; do not erase them when the question asks what is stored in an index.</div>`},
    {h:'Common mistakes and traps', html:`<ul>
<li><strong>Using <code>front == rear</code> to test empty or full.</strong> Both states can satisfy it; use a count or leave one slot empty.</li>
<li><strong>Forgetting the modulo.</strong> Without <code>% capacity</code>, rear runs past the last index and the queue behaves like a linear queue.</li>
<li><strong>Erasing stale values.</strong> A dequeue moves front; it does not clear the slot. Questions about <code>arr[i]</code> want the physical value.</li>
<li><strong>Confusing peek with dequeue.</strong> Peek returns the front value without changing front or count.</li>
<li><strong>Using a queue for undo.</strong> Undo is LIFO (stack), not FIFO. A queue would undo the oldest action first.</li>
<li><strong>Assuming a priority queue is FIFO.</strong> It serves by priority; arrival order matters only among equal priorities.</li>
<li><strong>Calling BFS a stack algorithm.</strong> BFS uses a queue; DFS uses a stack or recursion.</li>
</ul>`},
    {h:'How it connects', html:`<p>Queues mirror stacks (D4): same linear shape, opposite discipline. Circular queues use modular arithmetic and arrays (D2); linked queues use the node pointers of D3. BFS (D10) depends on the queue, and level-order tree traversal (D7) is BFS on a tree. Priority queues connect to heaps (D11) and to CPU scheduling (CSC 308), where a ready queue decides which process runs next. The event check-in scenario in the exam paper is a direct application of FIFO.</p>`},
    {kind:'exam', h:'In the exam', html:`<p>The exam almost always includes a circular-queue trace: capacity 5, start front 0/rear −1/count 0, a sequence of enqueues and dequeues, then ask for front, rear, count, a physical array slot and peek. A second part asks for the first failing operation on a linear queue with the same sequence, which tests whether you understand the drift problem. Code questions ask for enqueue/dequeue with overflow and underflow checks. A full-mark answer shows a state table and explains the modulo wrap explicitly.</p>`}
  ],
  qa:[
    {kind:'Understanding', q:'Why does a circular queue need a count (or a deliberately empty slot)?', a:`<p>With only front and rear, an empty queue (nothing enqueued, front 0, rear −1 or front == rear after wrapping) and a full queue (count == capacity) can look identical when front equals rear. A count makes the state unambiguous: count 0 means empty, count == capacity means full. The alternative is to keep one slot permanently empty so that full is detected when <code>(rear + 1) % capacity == front</code>, but that reduces usable capacity by one.</p>`},
    {kind:'Understanding', q:'What is the difference between a deque and a priority queue?', a:`<p>A deque is a double-ended queue: elements can be added or removed at either end, but order is still positional. A priority queue serves by priority: the highest-priority element leaves first regardless of when it arrived or where it sits. A deque is about <em>where</em>; a priority queue is about <em>which</em>.</p>`},
    {kind:'Application', q:'Capacity 5, front = 0, rear = -1, count = 0. Run enqueue 11,22,33,44,55, dequeue, dequeue, enqueue 66, enqueue 77, dequeue, dequeue, dequeue. Give front, rear, count, arr[2] and peek.', a:`<p>After the five enqueues: front 0, rear 4, count 5, array 11,22,33,44,55. Two dequeues: front 2, rear 4, count 3. Enqueue 66 wraps rear to 0; enqueue 77 sets rear 1; count 5. Three dequeues: front goes 3, 4, then wraps to 0; count 2. Final front 0, rear 1, count 2. arr[2] still physically holds 33 (stale). peek returns arr[0] = 66.</p>`},
    {kind:'Application', q:'Why does the linear-queue version fail earlier than the circular version in the CA trace?', a:`<p>In the linear version, rear only moves right and never reuses slots freed at the front. After enqueue 10,20,30,40 and three dequeues, front is 3 but rear is still 3; enqueue 50 moves rear to 4. The next enqueue would need index 5, which is outside the array, so enqueue 60 fails even though only two items are logically present. The circular version wraps rear to 0 and continues until count reaches capacity.</p>`},
    {kind:'Exam style', marks:6, q:'Explain the key differences between a simple (linear) queue and a circular queue, including how each handles overflow and underflow.', a:`<p>A linear queue stores elements in a fixed array with front and rear moving only right; dequeue advances front and leaves unusable space behind, so overflow can occur while free slots exist at the front. A circular queue wraps both indices with <code>% capacity</code>, reusing freed slots, so overflow occurs only when count == capacity. Underflow is the same in both: dequeue or peek on an empty queue (count 0, or front == rear with a count). A circular queue therefore uses memory efficiently but must distinguish full from empty with a count or an empty slot; a linear queue is simpler but suffers drift.</p>`},
    {kind:'Tricky', q:'A circular queue has capacity 5 and count 5. You dequeue once and enqueue twice. What happens?', a:`<p>After the dequeue, count is 4 and front advances, so there is one free slot. The first enqueue fills it and count returns to 5. The second enqueue finds count == capacity, so it is an overflow and must throw or be rejected; it does not overwrite a live element. This shows why the count check must happen before writing, not after.</p>`}
  ]
},
{
  id:'D6', title:'Recursion: the call stack, recursion trees, memoisation and tail recursion', short:'Recursion',
  meta:'Week 2 · Lecture 5', difficulty:3, exam:'Q2 / CA Q2',
  sections:[
    {kind:'idea', html:`<strong>Recursion</strong> solves a problem by calling the same function on a smaller version of the problem. Two things must always be present: a <strong>base case</strong> that stops the recursion, and a <strong>recursive case</strong> that makes progress toward the base. The computer keeps each unfinished call on the <em>call stack</em>.`},
    {h:'Why it exists', html:`<p>Some problems are defined recursively. A factorial is n × (n−1)!, a tree is a root plus left and right subtrees, and the Tower of Hanoi is "move n−1 disks, move one, move n−1 disks". Writing the recursive definition directly gives short, readable code that mirrors the mathematics. Iteration can do the same work, but for branching structures such as trees and divide-and-conquer algorithms, recursion is often far simpler and less error-prone.</p>`},
    {h:'An everyday analogy', html:`<p>Russian nesting dolls. To count all dolls, you open one, and if there is another doll inside, you repeat the same procedure on it. The smallest doll is the base case: it does not open, so you stop. When you finish the innermost doll, you close the dolls back up in reverse order, exactly as the call stack unwinds.</p>`},
    {kind:'def', h:'Definitions (Lecture 5)', html:`<p><strong>Recursion:</strong> a technique in which a function calls itself with a smaller input, until a base case is reached.</p><p><strong>Base case:</strong> the smallest input for which the answer is known directly and no further call is made. <strong>Recursive case:</strong> the step that expresses the problem in terms of a smaller instance and calls the function.</p><p><strong>Call stack:</strong> the runtime stack of <em>stack frames</em>, one per active function call, holding parameters, local variables and the return address.</p><p><strong>Tail recursion:</strong> a recursive call that is the very last operation in the function, so the current frame has nothing left to do after the call returns.</p>`},
    {h:'How it works: winding, unwinding and the recursion tree', html:`<h4>The call stack</h4>
<p>When <code>factorial(4)</code> runs, it cannot finish until <code>factorial(3)</code> returns, which waits for <code>factorial(2)</code>, and so on. Each call pushes a frame. The calls go <em>down</em> (winding) until the base case, then the results come back <em>up</em> (unwinding), multiplying as they return. The maximum number of frames at once is the recursion depth, which is why recursive code uses O(depth) stack space. Too deep a recursion causes a <strong>stack overflow</strong>.</p>
<pre><code>long factorial(int n) {
    if (n == 0 || n == 1) return 1;   // base case
    return n * factorial(n - 1);      // recursive case
}</code></pre>
<p><strong>Why the base case is essential:</strong> without it, <code>factorial</code> would keep calling with smaller n forever (or until integer underflow), and the stack would grow without bound. The base case is the contract that stops the winding.</p>
<h4>Recursion trees and repeated work</h4>
<p>Naive Fibonacci is defined as <code>fib(n) = fib(n−1) + fib(n−2)</code> with <code>fib(0)=0, fib(1)=1</code>. Drawing the calls as a tree shows why it is slow: <code>fib(2)</code> is recomputed in many branches. The number of calls grows exponentially, roughly O(2ⁿ), even though only n distinct values exist.</p>
<h4>Memoisation</h4>
<p>Store each computed value in an array or map. Before recursing, check whether the value is already known; after computing, store it. Every sub-problem is solved once, so the time drops to O(n) at the cost of O(n) memory. This is top-down dynamic programming.</p>
<h4>Tower of Hanoi</h4>
<p>Move n disks from source A to destination C using auxiliary B:</p>
<ol class="steps">
<li>Move the top n−1 disks from A to B (recursive call).</li>
<li>Move the largest disk from A to C (one move).</li>
<li>Move the n−1 disks from B to C (recursive call).</li>
</ol>
<p>The recurrence is T(n) = 2T(n−1) + 1 with T(1) = 1, which solves to <strong>T(n) = 2ⁿ − 1</strong> moves. The recursion depth is n, so stack space is O(n). It is a beautiful example of exponential work with linear memory.</p>
<h4>Tail recursion</h4>
<p>A normal factorial call is not tail recursive because after <code>factorial(n−1)</code> returns, the current frame must still multiply by n. Rewrite it with an accumulator:</p>
<pre><code>long factTail(int n, long acc = 1) {
    if (n == 0) return acc;          // base case returns the accumulator
    return factTail(n - 1, acc * n); // call is the last operation
}</code></pre>
<p>Now the frame has nothing left to do after the call, so a compiler can perform <em>tail-call optimisation</em>, reusing the same frame and turning the recursion into a loop with O(1) stack space. C++ compilers often do this at optimisation level, but the standard does not guarantee it; when stack depth matters, write the loop explicitly.</p>
<h4>Recursion versus iteration</h4>
<div class="tablewrap"><table><thead><tr><th>Aspect</th><th>Recursion</th><th>Iteration</th></tr></thead><tbody>
<tr><td>Readability for recursive definitions</td><td>High (trees, Hanoi, divide and conquer)</td><td>Often lower</td></tr>
<tr><td>Memory</td><td>O(depth) call stack</td><td>O(1) usually</td></tr>
<tr><td>Speed</td><td>Function-call overhead</td><td>Usually faster</td></tr>
<tr><td>Risk</td><td>Stack overflow, repeated work</td><td>Off-by-one loop errors</td></tr>
<tr><td>Best for</td><td>Branching / self-similar problems</td><td>Simple linear repetition</td></tr>
</tbody></table></div>`},
    {h:'Worked example 1 (simple): factorial by hand', html:`<p>Trace <code>factorial(4)</code>.</p>
<div class="tablewrap"><table><thead><tr><th>Call</th><th>Waits for</th><th>Returns</th></tr></thead><tbody>
<tr><td>factorial(4)</td><td>4 × factorial(3)</td><td>4 × 6 = 24</td></tr>
<tr><td>factorial(3)</td><td>3 × factorial(2)</td><td>3 × 2 = 6</td></tr>
<tr><td>factorial(2)</td><td>2 × factorial(1)</td><td>2 × 1 = 2</td></tr>
<tr><td>factorial(1)</td><td>base case</td><td>1</td></tr>
</tbody></table></div>
<p>Winding pushes four frames; unwinding multiplies 1×2×3×4 = 24. Time O(n), stack space O(n).</p>`},
    {h:'Worked example 2 (exam level): counting Fibonacci calls and memoising', html:`<p><strong>(a) Naive fib(5).</strong> Using <code>fib(n) = fib(n−1) + fib(n−2)</code> with <code>fib(0)=0, fib(1)=1</code>:</p>
<pre><code>fib(5)
├─ fib(4)
│  ├─ fib(3)
│  │  ├─ fib(2)
│  │  │  ├─ fib(1) = 1
│  │  │  └─ fib(0) = 0
│  │  └─ fib(1) = 1
│  └─ fib(2)
│     ├─ fib(1) = 1
│     └─ fib(0) = 0
└─ fib(3)
   ├─ fib(2)
   │  ├─ fib(1) = 1
   │  └─ fib(0) = 0
   └─ fib(1) = 1</code></pre>
<p>Count every node: 1 (fib5) + 2 (fib4, fib3) + 4 + 8 = 15 calls including the first. The value <code>fib(2)</code> is computed three times: under fib(3) of fib(4), under fib(2) of fib(4), and under fib(3) of fib(5). The formula for the call count is <code>2·F(n+1) − 1</code>; for n = 5, F(6) = 8, so 2×8−1 = 15.</p>
<p><strong>(b) Memoised fibM(6).</strong> Each value is computed once and cached. The call sequence visits 6,5,4,3,2,1,0, then hits the cache for the second fib(2), the second fib(3) and the second fib(4): <strong>11 calls in total, of which 3 return early</strong> from the memo check. The result is 8. The memoised version is O(n) time and O(n) space; the naive version is O(2ⁿ) time.</p>
<p><strong>(c) Divide-and-conquer power.</strong> <code>power(2,13)</code>: n=13 → half = power(2,6); n=6 → half = power(2,3); n=3 → half = power(2,1); n=1 → half = power(2,0) = 1, returns 2×1×1 = 2; then 2×2×2 = 8; then 8×8 = 64; then 2×64×64 = 8192. Five calls in total (n = 13, 6, 3, 1, 0), not 13. Each call halves n, so the recursion depth is O(log n).</p>
<div class="warn"><span class="tag w">Exam habit</span> "Calls in total" counts every node of the recursion tree, including the first call and the base-case calls. Do not count only the distinct n values; that is the memoised count.</div>`},
    {h:'Common mistakes and traps', html:`<ul>
<li><strong>Missing or unreachable base case.</strong> The recursion never stops and the stack overflows.</li>
<li><strong>Not making progress.</strong> Calling with the same n (or a larger one) is an infinite recursion even if a base case exists.</li>
<li><strong>Counting distinct values instead of calls.</strong> Naive fib(5) makes 15 calls, not 5 or 6, because sub-problems repeat.</li>
<li><strong>Assuming memoisation is free.</strong> It trades O(n) memory for speed; for very large n the table itself may not fit.</li>
<li><strong>Thinking tail recursion is always optimised in C++.</strong> It is a compiler option, not a language guarantee; use a loop when stack depth is critical.</li>
<li><strong>Forgetting the unwinding order.</strong> A post-order tree traversal prints children before the parent precisely because the work after the recursive calls happens during unwinding.</li>
<li><strong>Using recursion for a simple linear loop.</strong> Summing 1..n recursively uses O(n) stack for no readability gain.</li>
</ul>`},
    {h:'How it connects', html:`<p>Recursion explains the call stack used by every function, and therefore why stacks (D4) are fundamental. Tree traversals (D7), BST search/insert (D8), AVL rebalancing (D9), graph DFS (D10) and divide-and-conquer sorts (D13) are all recursive. Memoisation is the bridge to dynamic programming, and the recursion tree is the standard tool for analysing divide-and-conquer costs. The Tower of Hanoi recurrence is the classic example of solving a recurrence by pattern: T(n) = 2T(n−1) + 1 = 2ⁿ − 1.</p>`},
    {kind:'exam', h:'In the exam', html:`<p>CA questions ask for exact call counts: "fib(5) makes ___ calls", "fib(2) is computed ___ times", "fibM(6) makes ___ calls and ___ return early", "power(2,13) makes ___ calls and half holds ___". Practise drawing the recursion tree and counting nodes, not guessing. Longer questions ask you to write a recursive function (factorial, Fibonacci, Hanoi, sum of a list) with its base case, or to convert it to tail recursion with an accumulator. A full-mark answer states the recurrence, the base case, the time complexity and the stack space.</p>`}
  ],
  qa:[
    {kind:'Understanding', q:'What two properties must every recursive function have, and what happens if either is missing?', a:`<p>A base case that returns without recursing, and a recursive case that calls the function on a strictly smaller input. Without a base case the calls never stop; without progress toward the base case the base is never reached. Either way the call stack grows until it overflows (or the program crashes), because each pending call keeps a frame alive.</p>`},
    {kind:'Understanding', q:'Why is naive Fibonacci O(2ⁿ) when only n different values are involved?', a:`<p>The recursion tree recomputes the same sub-problems many times: fib(n−2) is computed once inside fib(n−1) and again directly, and each of those repeats the pattern. The number of nodes approximately doubles at each level, giving exponential growth. Memoisation removes the repetition by storing each value, reducing the work to O(n).</p>`},
    {kind:'Application', q:'How many calls does naive fib(6) make, and how many times is fib(3) computed?', a:`<p>Using the formula 2·F(n+1) − 1 with F(7) = 13: 2×13 − 1 = 25 calls. Counting nodes in the recursion tree, fib(3) appears 3 times: in the fib(5) subtree it appears twice, and it appears once more as the second child of fib(4) under the top-level fib(6). The key is to count every node, not the number of distinct values.</p>`},
    {kind:'Application', q:'Trace power(2,13) and give the number of calls and the final result.', a:`<p>power(2,13) calls power(2,6); that calls power(2,3); that calls power(2,1); that calls power(2,0)=1. Returns: power(2,1)=2×1×1=2; power(2,3)=2×2×2=8; power(2,6)=8×8=64; power(2,13)=2×64×64=8192. Calls: 13, 6, 3, 1, 0 = 5 calls. Inside the first call, half = 64.</p>`},
    {kind:'Exam style', marks:6, q:'Write a recursive function to compute the sum of the first n positive integers, then rewrite it tail-recursively. State the time and stack space of each.', a:`<pre><code>int sum(int n) {
    if (n == 0) return 0;        // base case
    return n + sum(n - 1);       // recursive case
}
int sumTail(int n, int acc = 0) {
    if (n == 0) return acc;
    return sumTail(n - 1, acc + n);
}</code></pre><p>The first version does n calls and n additions, O(n) time and O(n) stack space. The tail version also does O(n) time but the call is the last operation, so with tail-call optimisation it uses O(1) stack space; without optimisation it still uses O(n) frames. Both are correct; the tail version is the one a compiler can turn into a loop.</p>`},
    {kind:'Tricky', q:'A student memoises Fibonacci with an array initialised to 0, but fib(0)=0 is a valid answer. Why can this break?', a:`<p>If 0 means "not computed yet", then a cached fib(0) = 0 is indistinguishable from an empty slot, so fib(0) may be recomputed (not incorrect, just wasteful) and, worse, a slot that legitimately holds 0 can trigger the wrong branch if the check is written as "if memo[n] != 0 return memo[n]" and n=0. The usual fixes are to initialise the array to −1, use a separate boolean "computed" array, or handle n ≤ 1 before the memo check (as the CA code does). The last approach is why the CA's fibM works despite initialising memo to 0.</p>`}
  ]
}
]);

/* 10-csc301-12-topics-c.js */
addTopics('csc301', [
{
  id:'D7', title:'Trees I: terminology, binary-tree properties and the four traversals', short:'Trees',
  meta:'Week 3 · Lectures 6–7', difficulty:3, exam:'Q2a / Q4a',
  sections:[
    {kind:'idea', html:`A <strong>tree</strong> is a non-linear structure in which nodes are connected by edges with no cycles, so there is exactly one path from the top (the root) to any node. A <strong>binary tree</strong> restricts each node to at most two children. That hierarchy makes searching and organising data much faster than a flat list when the tree stays shallow.`},
    {h:'Why it exists', html:`<p>A linked list is a single chain: to reach the last item you walk every link, O(n). A tree branches, so a well-shaped tree with n nodes has height about log₂ n. Searching, inserting and deleting can then follow one branch per level, O(log n). Trees also model real hierarchies directly: a file system, an org chart, a family tree, or the parse tree of an expression. The branching is the source of both the speed and the natural fit.</p>`},
    {h:'An everyday analogy', html:`<p>A company org chart. The CEO is the root; each manager is a child of the person above; employees with no reports are leaves. To find a person you follow the reporting lines down from the CEO. A balanced org chart (similar number of people under each manager) keeps the chain short; a badly lopsided one turns into a long line, which is exactly the degenerate tree we try to avoid.</p>`},
    {kind:'def', h:'Definitions (Lectures 6–7)', html:`<p><strong>Tree:</strong> a connected acyclic graph with a designated root. <strong>Root:</strong> the top node, with no parent. <strong>Parent/child:</strong> a node directly above/below another. <strong>Sibling:</strong> nodes with the same parent.</p><p><strong>Degree of a node:</strong> the number of children it has. <strong>Leaf (external node):</strong> a node with degree 0. <strong>Internal node:</strong> a node with at least one child.</p><p><strong>Level:</strong> the number of edges from the root (root is level 0). <strong>Height of a node:</strong> the number of edges on the longest path from that node down to a leaf; the <strong>height of the tree</strong> is the height of the root. <strong>Depth</strong> is the distance from the root.</p><p><strong>Binary tree:</strong> a tree in which every node has at most two children, called left and right.</p><p><strong>Complete binary tree:</strong> every level except possibly the last is completely filled, and the last level is filled from left to right with no gaps.</p><p><strong>Perfect binary tree:</strong> every internal node has exactly two children and all leaves are at the same level (so it is also full and complete).</p><p><strong>Full binary tree:</strong> every node has either zero or two children; unlike a perfect tree, the leaves need not all be at the same level.</p><p><strong>Balanced binary tree:</strong> for every node, the heights of the left and right subtrees differ by at most one (the AVL condition; weaker definitions exist).</p>`},
    {h:'How it works: properties and traversals', html:`<h4>Counting properties</h4>
<ul>
<li>At level i there are at most <strong>2ⁱ</strong> nodes (level 0 has 1, level 1 has 2, level 2 has 4).</li>
<li>A binary tree of height h has at most <strong>2⁰ + 2¹ + … + 2ʰ = 2ʰ⁺¹ − 1</strong> nodes (a perfect tree).</li>
<li>A perfect tree with n nodes has height <strong>h = log₂(n+1) − 1</strong>.</li>
<li>A binary tree with n nodes has n−1 edges (every node except the root has exactly one incoming edge).</li>
<li>A non-empty binary tree with n nodes has n+1 empty child slots (<code>nullptr</code>s), which is useful for counting leaves.</li>
</ul>
<h4>The four traversals</h4>
<p>A traversal is a systematic visit of every node exactly once. The first three are defined by where the root is visited relative to its subtrees:</p>
<ul>
<li><strong>In-order (LNR):</strong> traverse left, visit node, traverse right. On a BST this produces the keys in sorted order.</li>
<li><strong>Pre-order (NLR):</strong> visit node, traverse left, traverse right. Useful for copying a tree or serialising it.</li>
<li><strong>Post-order (LRN):</strong> traverse left, traverse right, visit node. Useful for deleting a tree (children before parent) or evaluating an expression tree.</li>
<li><strong>Level-order (BFS):</strong> visit nodes level by level, left to right, using a queue.</li>
</ul>
<p><strong>Why the order matters:</strong> the position of the "visit" determines when the parent is recorded. In post-order the parent is recorded only after both children, so the output unwinds from the leaves upward. In pre-order the parent is recorded before descending, so the output starts at the root.</p>
<h4>Reconstructing a tree</h4>
<p>In-order plus pre-order (or in-order plus post-order) uniquely determines a binary tree, provided all keys are distinct. The pre-order's first element is the root; find it in the in-order sequence; everything to its left is the left subtree and everything to its right is the right subtree; recurse. Pre-order alone or post-order alone is not enough because it does not tell left from right.</p>`},
    {h:'Worked example 1 (simple): traverse a small tree', html:`<div class="diagram">        A
       / \\
      B   C
     / \\   \\
    D   E   F</div>
<div class="tablewrap"><table><thead><tr><th>Traversal</th><th>Order</th><th>Rule</th></tr></thead><tbody>
<tr><td>In-order</td><td>D, B, E, A, C, F</td><td>left, node, right</td></tr>
<tr><td>Pre-order</td><td>A, B, D, E, C, F</td><td>node, left, right</td></tr>
<tr><td>Post-order</td><td>D, E, B, F, C, A</td><td>left, right, node</td></tr>
<tr><td>Level-order</td><td>A, B, C, D, E, F</td><td>queue, level by level</td></tr>
</tbody></table></div>
<p>Height = 2 (edges on the longest path A→B→D). Maximum nodes at height 2 is 2³−1 = 7; this tree has 6, so it is not perfect. It is complete: all levels except the last are full, and the last level (D, E, F) is filled left to right.</p>`},
    {h:'Worked example 2 (exam level): reconstruct and traverse', html:`<p>Given pre-order <code>[8, 3, 1, 6, 4, 7, 10, 14, 13]</code> and in-order <code>[1, 3, 4, 6, 7, 8, 10, 13, 14]</code>, reconstruct the tree and give its post-order and level-order.</p>
<ol class="steps">
<li>Pre-order's first value is 8, so the root is 8. In-order splits into left <code>[1,3,4,6,7]</code> and right <code>[10,13,14]</code>.</li>
<li>Left subtree pre-order is <code>[3,1,6,4,7]</code>: root 3; in-order splits into left <code>[1]</code> and right <code>[4,6,7]</code>.</li>
<li>Right of 3 has pre-order <code>[6,4,7]</code>: root 6; in-order splits into left <code>[4]</code> and right <code>[7]</code>. So 3's right subtree is 6 with children 4 and 7.</li>
<li>Right of 8 has pre-order <code>[10,14,13]</code>: root 10; in-order splits into left empty and right <code>[13,14]</code>.</li>
<li>Right of 10 has pre-order <code>[14,13]</code>: root 14, and in-order <code>[13,14]</code> puts 13 on the left. So 14 has left child 13.</li>
</ol>
<div class="diagram">          8
        /   \\
       3     10
      / \\     \\
     1   6     14
        / \\   /
       4   7 13</div>
<p>Post-order (left, right, node): <strong>1, 4, 7, 6, 3, 13, 14, 10, 8</strong>. Level-order (queue): <strong>8, 3, 10, 1, 6, 14, 4, 7, 13</strong>. Height = 3 (8→3→6→4).</p>
<div class="warn"><span class="tag w">Paper issue in exam 2</span> The 2024/25 paper's traversal data is internally inconsistent: one pre-order omits 11 while the in-order and post-order include it, and another post-order repeats 13 and omits 3. Reconstruction needs three consistent sequences. If you meet this in the exam, state the inconsistency, then reconstruct from the two sequences that are consistent (usually pre-order + in-order) and say which sequence you ignored.</div>`},
    {h:'Common mistakes and traps', html:`<ul>
<li><strong>Confusing height and depth.</strong> Depth counts edges from the root down to a node; height counts edges from a node down to its deepest leaf. The root has depth 0 and height h.</li>
<li><strong>Mixing up pre-order and in-order.</strong> Pre-order visits the node <em>before</em> the children; in-order visits it <em>between</em> them.</li>
<li><strong>Calling any binary tree "complete".</strong> Completeness requires the last level to be filled left to right with no gaps.</li>
<li><strong>Calling a tree "perfect" just because it looks full at the top.</strong> Every internal node must have two children and all leaves must be on the same level.</li>
<li><strong>Forgetting that in-order on a BST is sorted.</strong> This is the fastest way to check a BST construction.</li>
<li><strong>Using a stack for level-order.</strong> Level-order needs a queue; a stack gives a depth-first order.</li>
<li><strong>Assuming pre-order alone reconstructs a tree.</strong> It does not determine left versus right; you need in-order as well.</li>
</ul>`},
    {h:'How it connects', html:`<p>Tree terminology is the vocabulary for BSTs (D8), AVL trees (D9), heaps (D11) and B-trees (D14). Traversals connect to recursion (D6), because in/pre/post-order are recursive by definition, and level-order connects to queues (D5). The height bound log₂ n is the reason balanced trees are fast, which motivates the rotations in D9. Graph traversal (D10) generalises tree traversal from one parent per node to arbitrary edges.</p>`},
    {kind:'exam', h:'In the exam', html:`<p>Exam Q4a asks for short notes and diagrams on complete, perfect and balanced binary trees, each with a definition and a picture. Q2a builds a BST from a sequence and asks for pre-order and post-order. Expect a "reconstruct from traversals" question and a "how many nodes at level i / maximum nodes of height h" calculation. A full-mark definition names the condition precisely (for example, "every level except possibly the last is full, and the last is filled left to right") and the diagram shows a counter-example for the other types.</p>`}
  ],
  qa:[
    {kind:'Understanding', q:'Define height, level and degree, and give the height of a single-node tree.', a:`<p>Level is the number of edges from the root to a node (root = level 0). Height is the number of edges on the longest downward path from a node to a leaf; the height of a tree is the height of its root. Degree is the number of children a node has. A single-node tree has height 0, level 0, and degree 0 (it is a leaf and also the root).</p>`},
    {kind:'Understanding', q:'Why does in-order traversal of a BST produce sorted output?', a:`<p>By the BST ordering property, every key in a node's left subtree is smaller than the node, and every key in its right subtree is larger. In-order visits the entire left subtree first (all smaller keys, sorted by induction), then the node, then the entire right subtree (all larger keys, sorted). Concatenating sorted-smaller + node + sorted-larger gives a fully sorted sequence.</p>`},
    {kind:'Application', q:'A perfect binary tree has height 4. How many nodes does it have, and how many leaves?', a:`<p>A perfect tree of height h has 2ʰ⁺¹ − 1 nodes: 2⁵ − 1 = 31. The number of leaves at the last level is 2ʰ = 2⁴ = 16. Check: levels 0–4 hold 1+2+4+8+16 = 31.</p>`},
    {kind:'Application', q:'Give the in-order, pre-order and post-order of the tree: root 10, left 5 (left 2, right 7), right 15 (left 12, right 20).', a:`<p>In-order: 2, 5, 7, 10, 12, 15, 20 (sorted, as expected for a BST). Pre-order: 10, 5, 2, 7, 15, 12, 20. Post-order: 2, 7, 5, 12, 20, 15, 10. Level-order: 10, 5, 15, 2, 7, 12, 20.</p>`},
    {kind:'Exam style', marks:6, q:'Write short notes with diagrams on (i) complete binary tree, (ii) perfect binary tree, (iii) balanced binary tree.', a:`<p>(i) Complete: all levels except possibly the last are full, and the last level is filled left to right with no gaps. Example: a heap stored in an array. A tree with a missing left child but a right child is not complete. (ii) Perfect: every internal node has exactly two children and all leaves are on the same level; it has 2ʰ⁺¹−1 nodes. (iii) Balanced: for every node the heights of the left and right subtrees differ by at most one; an AVL tree enforces this and therefore has height O(log n). A diagram for each should show a valid example and, for complete/perfect, a near-miss that fails the definition.</p>`},
    {kind:'Tricky', q:'Can a complete binary tree also be a perfect binary tree? Can a perfect tree ever be unbalanced?', a:`<p>Yes: if the last level is completely full, the complete tree is also perfect (every level is full and all leaves are at the bottom). A perfect tree is always balanced because every subtree of a perfect tree is perfect and its left and right heights are equal, so the difference is 0 everywhere. The converse is not true: a balanced tree need not be perfect or complete.</p>`}
  ]
},
{
  id:'D8', title:'Binary search trees: the ordering invariant, search, insert and the three deletion cases', short:'BST',
  meta:'Week 3 · Lectures 6–7', difficulty:3, exam:'Q2 / Q4c',
  sections:[
    {kind:'idea', html:`A <strong>binary search tree (BST)</strong> is a binary tree with one extra rule: for every node, all keys in its left subtree are smaller and all keys in its right subtree are larger. That invariant turns the tree into a decision structure: at each node one comparison tells you which half to ignore.`},
    {h:'Why it exists', html:`<p>A sorted array supports binary search but insertion and deletion are O(n) because elements shift. A BST keeps the "discard half" idea while storing elements as nodes, so insertion and deletion only rewire pointers. If the tree stays reasonably balanced, search, insert and delete are all O(log n). The catch is that a BST does not guarantee balance: inserting sorted data creates a chain and the cost degrades to O(n). That weakness is exactly what AVL trees (D9) fix.</p>`},
    {h:'An everyday analogy', html:`<p>A "twenty questions" game. Each question splits the remaining possibilities roughly in half: "Is the number bigger than 50?" If yes, ignore everything below 50; if no, ignore everything above. A BST stores one such question per node. A badly chosen first question ("Is it exactly 1?") barely splits the possibilities, which is the BST equivalent of an unbalanced tree.</p>`},
    {kind:'def', h:'Definition (Lecture 7)', html:`<p><strong>Binary search tree:</strong> a binary tree in which, for every node, all keys in its left subtree are less than the node's key and all keys in its right subtree are greater than the node's key (duplicates are usually rejected or handled by a fixed rule).</p><p><strong>In-order successor:</strong> the node with the smallest key greater than a given node's key; it is found by going right once, then left as far as possible. It is used in deletion case 3.</p>`},
    {h:'How it works: search, insert, delete', html:`<h4>Search</h4>
<pre><code>Node* search(Node* root, int key) {
    if (root == nullptr || root-&gt;data == key) return root;
    if (key &lt; root-&gt;data) return search(root-&gt;left, key);
    return search(root-&gt;right, key);
}</code></pre>
<p>At each node, one comparison discards one entire subtree. The number of comparisons is the depth of the node, at most the height h. For a balanced tree h ≈ log₂ n; for a chain h = n−1.</p>
<h4>Insert</h4>
<pre><code>Node* insert(Node* root, int key) {
    if (root == nullptr) return new Node{key, nullptr, nullptr};
    if (key &lt; root-&gt;data) root-&gt;left = insert(root-&gt;left, key);
    else if (key &gt; root-&gt;data) root-&gt;right = insert(root-&gt;right, key);
    // equal: ignore (or count duplicates)
    return root;
}</code></pre>
<p><strong>Why it works:</strong> a new key follows exactly the path a search for it would follow, and is attached at the first empty child slot. The shape is therefore determined entirely by the insertion order. The exam version uses a pointer-to-pointer helper, <code>void insert(Node*&amp; node, int data)</code>, which lets the function modify the parent's child pointer directly; the logic is the same.</p>
<h4>Delete: the three cases</h4>
<ol class="steps">
<li><strong>Leaf (no children):</strong> remove it and set the parent's pointer to <code>nullptr</code>.</li>
<li><strong>One child:</strong> bypass the node by linking its parent directly to its only child.</li>
<li><strong>Two children:</strong> replace the node's key with its in-order successor (smallest key in the right subtree), then delete the successor from the right subtree. The successor has no left child, so its deletion is case 1 or 2.</li>
</ol>
<p><strong>Why the successor:</strong> it is the smallest key larger than the deleted key, so putting it in the deleted node's place preserves the BST invariant: everything in the left subtree is still smaller, and everything remaining in the right subtree is still larger. Using the predecessor (largest in the left subtree) is equally valid.</p>
<h4>Cost summary</h4>
<div class="tablewrap"><table><thead><tr><th>Operation</th><th>Balanced BST</th><th>Degenerate BST</th></tr></thead><tbody>
<tr><td>Search</td><td>O(log n)</td><td>O(n)</td></tr>
<tr><td>Insert</td><td>O(log n)</td><td>O(n)</td></tr>
<tr><td>Delete</td><td>O(log n)</td><td>O(n)</td></tr>
<tr><td>In-order traversal</td><td>O(n)</td><td>O(n)</td></tr>
</tbody></table></div>`},
    {h:'Worked example 1 (simple): build and search', html:`<p>Insert 50, 30, 70, 20, 40, 60, 80 in that order.</p>
<div class="diagram">          50
        /    \\
      30      70
     /  \\    /  \\
    20  40  60  80</div>
<p>Search 40: 40 &lt; 50 → go left to 30; 40 &gt; 30 → go right to 40; found in 3 comparisons. Search 65: 65 &gt; 50 → 70; 65 &lt; 70 → 60; 65 &gt; 60 → null; not found in 3 comparisons. In-order: 20, 30, 40, 50, 60, 70, 80 (sorted).</p>`},
    {h:'Worked example 2 (exam level): the paper\'s BST and its deletions', html:`<p><strong>(a) Build a BST from 9, 10, 56, 4, 3, 5, 17, 20, 43, 66, 78, 90, 12.</strong> Follow the comparisons from the root for every key.</p>
<ol class="steps">
<li>9 becomes the root.</li>
<li>10 &gt; 9 → right child of 9. 56 &gt; 9, &gt; 10 → right child of 10.</li>
<li>4 &lt; 9 → left child of 9. 3 &lt; 9, &lt; 4 → left of 4. 5 &lt; 9, &gt; 4 → right of 4.</li>
<li>17 &gt; 9, &gt; 10, &lt; 56 → left child of 56. 20 &gt; 17 → right of 17. 43 &gt; 17, &gt; 20, &lt; 56 → right of 20.</li>
<li>66 &gt; 56 → right of 56. 78 &gt; 66 → right of 66. 90 &gt; 78 → right of 78.</li>
<li>12 &lt; 17 and &gt; 10 → left child of 17.</li>
</ol>
<div class="diagram">            9
          /   \\
         4     10
        / \\      \\
       3   5      56
                /    \\
               17     66
              /  \\      \\
             12   20     78
                    \\      \\
                    43     90</div>
<p>In-order check: 3, 4, 5, 9, 10, 12, 17, 20, 43, 56, 66, 78, 90 — sorted, so the tree is a valid BST.</p>
<p>Pre-order (node, left, right): <strong>9, 4, 3, 5, 10, 56, 17, 12, 20, 43, 66, 78, 90</strong>. Post-order (left, right, node): <strong>3, 5, 4, 12, 43, 20, 17, 90, 78, 66, 56, 10, 9</strong>.</p>
<p><strong>(b) Delete 10, then 38, then 25 from the paper's Figure 2 tree.</strong> The initial tree (in-order 1,5,8,10,12,15,20,22,25,28,30,36,38,40,45,48,50) has 25 at the root, 20 left and 36 right.</p>
<ul>
<li><strong>Delete 10</strong> (node 20's left child): 10 has two children, 5 and 12. Its in-order successor is 12 (right once to 12, no left). Replace 10 by 12 and remove the old 12; 12's left becomes 5, whose children 1 and 8 stay. Result: 20's left subtree becomes 12(5(1,8),15).</li>
<li><strong>Delete 38</strong> (40's left child): 38 is a leaf. Remove it: 40's left becomes null.</li>
<li><strong>Delete 25</strong> (the root): 25 has two children. Its successor is 28 (right to 36, then left to 30, then left to 28). Replace 25 by 28 and delete the old 28 (a leaf). The new root is 28.</li>
</ul>
<p>Final pre-order: <strong>28, 20, 12, 5, 1, 8, 15, 22, 36, 30, 40, 48, 45, 50</strong>. Final in-order: 1, 5, 8, 12, 15, 20, 22, 28, 30, 36, 40, 45, 48, 50.</p>
<div class="ok"><strong>Check every construction with in-order.</strong> If the in-order output is not sorted, at least one key is in the wrong subtree. This one-line check catches more BST errors than any other habit.</div>`},
    {h:'Common mistakes and traps', html:`<ul>
<li><strong>Putting a key in the wrong subtree.</strong> "Greater than the parent" is not enough; it must be greater than every ancestor whose right subtree it enters. Follow the comparisons from the root.</li>
<li><strong>Deleting a two-child node by just removing it.</strong> That disconnects both subtrees. Replace with the in-order successor or predecessor.</li>
<li><strong>Picking the wrong successor.</strong> The successor is the leftmost node of the right subtree, not the right child itself (unless the right child has no left child).</li>
<li><strong>Forgetting to delete the successor after copying its key.</strong> The key is now duplicated; the old node must be removed.</li>
<li><strong>Assuming the tree is balanced.</strong> Inserting 1,2,3,4,5 creates a right chain of height 4, and search becomes O(n).</li>
<li><strong>Confusing "full binary tree" with "complete".</strong> The BST definitions are separate from the shape definitions in D7.</li>
<li><strong>Using a BST when duplicates matter.</strong> Decide in advance whether duplicates go left, right, or are counted; the standard rule rejects them.</li>
</ul>`},
    {h:'How it connects', html:`<p>The BST is the first structure to combine two earlier ideas: binary search's halving (D2) and the node/pointer representation of a linked list (D3). Its weakness, unbalanced height, motivates AVL trees (D9). In-order traversal (D7) is the proof that a BST is correct. BSTs are also the basis for ordered maps and sets in the C++ standard library (usually implemented as red-black trees), and for database indexes (B-trees, D14).</p>`},
    {kind:'exam', h:'In the exam', html:`<p>Q2 typically gives a sequence, asks you to construct the BST "explaining what happens after each insertion", then asks for pre-order and post-order traversals, and finally asks you to implement <code>insert</code> given a class declaration. Q4c gives a fixed tree and asks you to delete three nodes, using the tree after each deletion as the starting point for the next. A full-mark deletion answer names the case (leaf, one child, two children), names the successor, and shows the resulting tree. Always finish with an in-order check.</p>`}
  ],
  qa:[
    {kind:'Understanding', q:'State the BST invariant precisely, and explain why it makes search fast.', a:`<p>For every node, all keys in its left subtree are smaller than the node's key and all keys in its right subtree are larger. A search compares the key with the current node and then follows only one child, discarding the entire other subtree. The number of comparisons is the depth of the search path, which is O(log n) when the tree is balanced.</p>`},
    {kind:'Understanding', q:'Why does a BST built from sorted input become a linked list, and what is the search cost?', a:`<p>Each new key is larger than all previous keys, so it always goes to the right child of the previous node. The result is a right-skewed chain of height n−1. Search, insert and delete then take O(n) because there is only one path and it has n nodes; the halving benefit is lost.</p>`},
    {kind:'Application', q:'Insert 50, 30, 70, 20, 40, 60, 80. Give the pre-order and post-order traversals.', a:`<p>Pre-order (node, left, right): 50, 30, 20, 40, 70, 60, 80. Post-order (left, right, node): 20, 40, 30, 60, 80, 70, 50. In-order is 20, 30, 40, 50, 60, 70, 80, confirming the BST.</p>`},
    {kind:'Application', q:'From the tree in the worked example, delete 20 (which has children 12 and 22, and 12 has children 5 and 15). Describe the result.', a:`<p>20 has two children, so replace it with its in-order successor: go right to 22; 22 has no left child, so 22 is the successor. Put 22 in 20's place. The old 22 node is removed (it was a leaf). The left subtree of the new 22 is 12(5(1,8),15); its right subtree is empty. In-order remains sorted.</p>`},
    {kind:'Exam style', marks:6, q:'Implement the insert method for a BST class. You may add a helper function. The class has a private Node* root and a private helper declaration void insert(Node*&amp; node, int data).', a:`<pre><code>void BST::insert(Node*&amp; node, int data) {
    if (node == nullptr) {
        node = new Node(data);   // attach at the empty slot
        return;
    }
    if (data &lt; node-&gt;data)      insert(node-&gt;left, data);
    else if (data &gt; node-&gt;data) insert(node-&gt;right, data);
    // equal: ignore duplicates
}
void BST::insert(int data) {
    insert(root, data);          // root passed by reference
}</code></pre><p>Marks: correct base case that allocates the node; comparison that chooses left/right; recursion on the correct child; passing the child pointer by reference so the parent link is updated; handling of duplicates. Time O(h), where h is the height.</p>`},
    {kind:'Tricky', q:'A BST has a node with two children. Could you replace it with its in-order predecessor instead of its successor? What changes?', a:`<p>Yes. The predecessor is the largest key in the left subtree (rightmost node there). It is also smaller than every key in the right subtree and larger than every key in the remaining left subtree, so the invariant is preserved. The tree shape may differ from the successor version, but both are valid BSTs. The successor is the conventional choice; either is acceptable if applied consistently and the old node is deleted.</p>`}
  ]
},
{
  id:'D9', title:'AVL trees: balance factors and the four rotations (with deletion cases)', short:'AVL trees',
  meta:'Week 3 · Lecture 8', difficulty:4, exam:'Q4b / Q6',
  sections:[
    {kind:'idea', html:`An <strong>AVL tree</strong> is a binary search tree that keeps itself balanced. After every insertion or deletion it checks each node's <strong>balance factor</strong>, <code>BF = height(left) − height(right)</code>, and if any node reaches +2 or −2 it performs one or two <strong>rotations</strong> to restore the AVL property: every node must have BF in {−1, 0, +1}.`},
    {h:'Why it exists', html:`<p>A plain BST can degenerate into a chain when keys arrive in sorted order, making search O(n). The AVL tree adds a small amount of bookkeeping (a height or balance value per node) and a constant-time local repair after each update. The reward is a guaranteed height of O(log n), so search, insert and delete stay O(log n) in the worst case, not just on average. The rotations are local pointer changes, so the repair does not cost a full rebuild.</p>`},
    {h:'An everyday analogy', html:`<p>A mobile hangs from one point with ornaments on two sides. If one side becomes much heavier, the whole mobile tilts. To rebalance, you move the pivot (rotate) so the heavier side swings up and the lighter side comes down. A double rotation is like first shifting an ornament from the heavy side's inside to its outside, then moving the pivot. The ornaments themselves do not change; only the connections and the pivot move.</p>`},
    {kind:'def', h:'Definitions (Lecture 8)', html:`<p><strong>AVL tree:</strong> a height-balanced binary search tree in which, for every node, the balance factor is −1, 0 or +1.</p><p><strong>Balance factor (BF):</strong> <code>BF(node) = height(left subtree) − height(right subtree)</code>. Positive means left-heavy; negative means right-heavy. Height is measured in <em>edges</em>: a leaf has height 0 and an empty subtree has height −1 (the course convention).</p><p><strong>Critical node:</strong> the lowest node on the insertion/deletion path whose BF becomes +2 or −2; the rotation is applied there.</p><p><strong>Single rotation:</strong> LL (left-left) uses a right rotation; RR (right-right) uses a left rotation. <strong>Double rotation:</strong> LR uses left-then-right; RL uses right-then-left.</p>`},
    {h:'How it works: the four insertion rotations', html:`<h4>Why BF = ±2 means a rotation is needed</h4>
<p>Before the insertion the tree was AVL, so every BF was in {−1,0,+1}. A single insertion can change a subtree height by at most one, so the first BF that goes out of range is exactly ±2. Fixing the lowest such node restores the whole path above it, because the rotation restores the subtree's original height. That is why one repair per insertion is enough.</p>
<h4>LL — left-left (single right rotation)</h4>
<p>The new key went into the <em>left</em> subtree of the <em>left</em> child, so the left side is too tall. Let y be the critical node and x its left child. Rotate right at y:</p>
<pre><code>        y                x
       / \\              / \\
      x   C    ---&gt;    A   y
     / \\                  / \\
    A   B                B   C</code></pre>
<p><code>x-&gt;right</code> (B) becomes <code>y-&gt;left</code>; <code>y</code> becomes <code>x-&gt;right</code>; x becomes the subtree root. B's keys are between A and y, so it belongs on y's left. O(1).</p>
<h4>RR — right-right (single left rotation)</h4>
<p>Mirror image: the key went into the right subtree of the right child. Let x be the critical node and y its right child.</p>
<pre><code>      x                  y
     / \\                / \\
    A   y      ---&gt;    x   C
       / \\            / \\
      B   C          A   B</code></pre>
<h4>LR — left-right (left rotate the left child, then right rotate the critical node)</h4>
<p>The key went into the <em>right</em> subtree of the <em>left</em> child. A single right rotation would leave the tree unbalanced, so first rotate left at the left child (turning the shape into LL), then rotate right at the critical node.</p>
<pre><code>      z              z              x
     / \\            / \\            / \\
    y   D   --&gt;    x   D   --&gt;    y   z
   / \\            / \\            / \\ / \\
  A   x          y   C          A  B C  D
     / \\        / \\
    B   C      A   B</code></pre>
<h4>RL — right-left (right rotate the right child, then left rotate the critical node)</h4>
<p>Mirror of LR: the key went into the left subtree of the right child. Rotate right at the right child, then left at the critical node.</p>
<h4>Deletion cases</h4>
<p>Deletion can also unbalance the tree, and the repair depends on which side shrank and on the balance factor of the <em>opposite</em> child:</p>
<ul>
<li><strong>Deleted from the right subtree:</strong> the node becomes left-heavy (BF = +2). Look at the left child's BF:
  <ul><li><strong>R0</strong>: left child BF = 0 → single right rotation.</li>
  <li><strong>R1</strong>: left child BF = +1 → single right rotation.</li>
  <li><strong>R-1</strong>: left child BF = −1 → left-right double rotation.</li></ul></li>
<li><strong>Deleted from the left subtree:</strong> the node becomes right-heavy (BF = −2). Look at the right child's BF:
  <ul><li><strong>L0</strong>: right child BF = 0 → single left rotation.</li>
  <li><strong>L-1</strong>: right child BF = −1 → single left rotation.</li>
  <li><strong>L1</strong>: right child BF = +1 → right-left double rotation.</li></ul></li>
</ul>
<p><strong>Why the labels look reversed:</strong> R0/R1/R-1 describe a deletion from the <em>right</em> that makes the node left-heavy, so the repair rotates toward the right; the sign tells you whether the left child is straight (0 or +1, single) or bent (−1, double). L0/L-1/L1 are the mirror.</p>
<h4>Height guarantee</h4>
<p>An AVL tree with n nodes has height at most about 1.44 log₂(n+2), so all operations are O(log n). The price is the height/balance field per node and the rotation code; both are small compared with the asymptotic gain.</p>`},
    {h:'Worked example 1 (simple): one LL rotation', html:`<p>Insert 30, 20, 10 into an empty AVL tree.</p>
<ol class="steps">
<li>30 becomes the root; its height is 0 and BF = 0.</li>
<li>20 &lt; 30, so 20 is the left child. BF(30) = height(left 20) − height(empty right) = 0 − (−1) = +1 (allowed).</li>
<li>10 &lt; 30 and &lt; 20, so 10 is 20's left child. BF(20) = +1; BF(30) = height(left 20) − height(empty right) = 1 − (−1) = +2. Critical node 30, case LL.</li>
<li>Rotate right at 30: 20 becomes the root, 10 its left child, 30 its right child. Heights: 10 = 0, 30 = 0, 20 = 1. BF(20) = 0 − 0 = 0. Balanced.</li>
</ol>
<div class="diagram">   30            20
   /     --&gt;    /  \\
  20           10   30
  /
 10</div>`},
    {h:'Worked example 2 (exam level): the paper\'s AVL construction and deletion', html:`<p>Construct an AVL tree from <strong>55, 44, 34, 17, 10, 6, 88, 68, 45, 37, 19, 54</strong>, describing each action, then delete 34.</p>
<div class="tablewrap"><table><thead><tr><th>Insert</th><th>Action</th></tr></thead><tbody>
<tr><td>55, 44, 34</td><td>34 is left-left of 55 (55→44→34). BF(55) = +2 → <strong>LL, rotate right at 55</strong>. Root becomes 44 (left 34, right 55).</td></tr>
<tr><td>17</td><td>17 &lt; 44, &lt; 34 → left of 34. Balanced.</td></tr>
<tr><td>10</td><td>10 → left of 17. BF(34) = +2 (34→17→10) → <strong>LL, rotate right at 34</strong>. 17 becomes 44's left child, with 10 left and 34 right.</td></tr>
<tr><td>6</td><td>6 → left of 10. BF(44) = +2 (left 44→17→10→6, right 44→55) → <strong>LL, rotate right at 44</strong>. 17 becomes the root, with 10(6) left and 44(34,55) right.</td></tr>
<tr><td>88</td><td>88 &gt; 17, &gt; 44, &gt; 55 → right of 55. Balanced.</td></tr>
<tr><td>68</td><td>68 &gt; 55, &lt; 88 → left of 88. BF(55) = −2 (right 55→88→68) → <strong>RL, rotate right at 88 then left at 55</strong>. 68 becomes 55's replacement, with 55 left and 88 right.</td></tr>
<tr><td>45</td><td>45 &gt; 17, &gt; 44, &lt; 68, &lt; 55 → left of 55. BF(44) = −2 (right 44→68→55→45); right child 68 has BF 0 → <strong>RL, rotate right at 68 then left at 44</strong>. 55 becomes 44's replacement: left 44(34,45), right 68(_,88).</td></tr>
<tr><td>37</td><td>37 &lt; 55, &lt; 44, &gt; 34 → right of 34. BF(17) = −2 (right 17→55→44→34→37); right child 55 has BF +1 → <strong>RL, rotate right at 55 then left at 17</strong>. 44 becomes the new root: left 17(10(6),34(_,37)), right 55(45,68(_,88)).</td></tr>
<tr><td>19</td><td>19 &gt; 17, &lt; 34, &lt; 37 → left of 37. BF(34) = −1, balanced.</td></tr>
<tr><td>54</td><td>54 &gt; 44, &gt; 45, &lt; 55 → right of 45. Balanced.</td></tr>
</tbody></table></div>
<p>Final tree (pre-order): <strong>44, 17, 10, 6, 34, 19, 37, 55, 45, 54, 68, 88</strong>. In-order: 6, 10, 17, 19, 34, 37, 44, 45, 54, 55, 68, 88. Height 3 (44→17→10→6), every BF in {−1,0,+1}.</p>
<p><strong>Delete 34.</strong> 34 has two children (19 and 37). Its in-order successor is 37 (right child, no left). Replace 34 by 37 and remove the old 37. Recompute heights: the subtree rooted at 17 has left 10(6) height 2 and right 37(19) height 2, BF 0. No rotation is needed. Final pre-order: <strong>44, 17, 10, 6, 37, 19, 55, 45, 54, 68, 88</strong>.</p>
<div class="warn"><span class="tag w">Exam habit</span> After every insertion, write the BF beside each node on the path from the new leaf to the root. Stop at the <em>lowest</em> ±2. Name the case (LL/RR/LR/RL), show the rotation diagram, then continue. Marks are for the case name and the diagram, not just the final tree.</div>`},
    {h:'Common mistakes and traps', html:`<ul>
<li><strong>Computing BF with the wrong sign.</strong> The course uses height(left) − height(right). Positive = left-heavy. If you reverse it, every case name flips.</li>
<li><strong>Rotating at the root instead of the critical node.</strong> Rotate at the lowest node whose BF is ±2; the nodes above it are repaired automatically.</li>
<li><strong>Using a single rotation for LR/RL.</strong> A bent shape needs two rotations; one rotation leaves it unbalanced.</li>
<li><strong>Forgetting to update heights.</strong> After a rotation, recompute the heights of the two nodes involved, bottom-up.</li>
<li><strong>Mixing up insertion and deletion case names.</strong> Insertion cases are LL/RR/LR/RL; deletion adds R0/R1/R-1 and L0/L1/L-1 based on the opposite child's BF.</li>
<li><strong>Thinking AVL is a different data structure from a BST.</strong> It is a BST plus a balance rule; the ordering invariant and traversals are unchanged.</li>
<li><strong>Assuming AVL is always the fastest.</strong> AVL is more strictly balanced (faster search) but does more rotations on insert/delete than a red-black tree; the right choice depends on the workload.</li>
</ul>`},
    {h:'How it connects', html:`<p>AVL trees repair the weakness of BSTs (D8) using the same node/pointer rewiring as linked lists (D3). The rotations are local pointer changes, and the height bookkeeping is the price of the O(log n) guarantee. Balanced trees underpin ordered maps, database indexes (B-trees, D14) and the priority queue's heap (D11, a different balancing idea). The height bound also explains why tree traversals (D7) are O(n): each node is visited once regardless of shape.</p>`},
    {kind:'exam', h:'In the exam', html:`<p>Q4b compares AVL and BST (structure and insertion). Q6 asks: what are critical nodes; describe the scenarios when deleting from an AVL tree; construct an AVL tree from a sequence "explaining the actions at each step"; and delete a named node. A full-mark construction names each rotation (LL/RR/LR/RL), shows the tree before and after, and gives the final pre-order or in-order. For deletion, state which side shrank, the opposite child's BF, and whether the case is R0/R1/R-1 or L0/L1/L-1.</p>`}
  ],
  qa:[
    {kind:'Understanding', q:'Define the balance factor and state the AVL property.', a:`<p>BF(node) = height(left subtree) − height(right subtree), where the height of an empty subtree is −1 (or 0 depending on convention; the course uses the number of edges so an empty tree has height −1, a leaf 0). The AVL property is that every node's BF is −1, 0 or +1. Positive means left-heavy, negative means right-heavy; ±2 triggers a rotation.</p>`},
    {kind:'Understanding', q:'Why does an AVL insertion need at most one repair (single or double rotation)?', a:`<p>Before the insertion every BF was in range, and one insertion changes subtree heights by at most one. The first node that goes out of range is therefore exactly ±2. Rotating at that lowest critical node restores the height of its subtree to what it was before the insertion, so every ancestor's BF returns to its previous valid value. No further rotation is needed.</p>`},
    {kind:'Application', q:'Insert 30, 20, 10 into an AVL tree. Name the rotation and give the final tree.', a:`<p>After 30 and 20 the tree is 30 with left 20. Inserting 10 makes 20's left 10; BF(30) = +2, case LL. Rotate right at 30: 20 becomes root, 10 its left, 30 its right. Final pre-order: 20, 10, 30; in-order 10, 20, 30; height 2; all BF 0.</p>`},
    {kind:'Application', q:'Insert 10, 20, 30 into an AVL tree. Name the rotation and give the final tree.', a:`<p>After 10 and 20 the tree is 10 with right 20. Inserting 30 makes 20's right 30; BF(10) = −2, case RR. Rotate left at 10: 20 becomes root, 10 its left, 30 its right. Final pre-order: 20, 10, 30. This is the mirror of the LL example.</p>`},
    {kind:'Exam style', marks:6.5, q:'Construct an AVL tree from 55, 44, 34, 17, 10, 6. Describe each rotation.', a:`<p>55,44,34: 34 is LL of 55 → rotate right at 55; root 44 (34,55). Insert 17 (left of 34), 10 (left of 17): BF(34)=+2 → LL rotate right at 34; 17 becomes 44's left child with 10 left and 34 right. Insert 6 (left of 10): BF(44)=+2 (left height 3, right height 1) → LL rotate right at 44; 17 becomes root, with 10(6) left and 44(34,55) right. Final pre-order: 17, 10, 6, 44, 34, 55. Rotations: LL at 55, LL at 34, LL at 44.</p>`},
    {kind:'Tricky', q:'After deleting from an AVL tree, the critical node has BF = +2 and its left child has BF = −1. Which case is it, and what do you do?', a:`<p>This is case R-1: the deletion came from the right, making the node left-heavy, and the left child is right-heavy (bent). A single right rotation would leave the left child's right subtree too tall, so perform a double rotation: first rotate left at the left child, then rotate right at the critical node. The mirror case is L1.</p>`}
  ]
}
]);

/* 10-csc301-13-topics-d.js */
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

/* 10-csc301-14-topics-e.js */
addTopics('csc301', [
{
  id:'D12', title:'Hash tables: hash functions, chaining, open addressing and rehashing', short:'Hash tables (extra)',
  meta:'Textbook topic · Lecture 10 slides were graphs', difficulty:3, exam:'Not in this semester\'s scope',
  sections:[
    {kind:'idea', html:`A <strong>hash table</strong> stores each key at an index computed from the key itself. A hash function turns a key into a bucket number, so a search does not have to compare against every stored item: it jumps almost directly to the one bucket where the key must be. The average cost of insert, search and delete is O(1), provided the table is not too full and the hash function spreads keys evenly.`},
    {h:'Why it exists', html:`<p>Array indexing is O(1), but only when the key is already a small integer in range. Real keys are names, matriculation numbers, file paths or 64-bit identifiers. A balanced search tree gives O(log n); a sorted array gives O(log n) search but O(n) insertion. A hash table gives <em>expected</em> O(1) for all three operations by sacrificing order: it can tell you whether a key is present and what value belongs to it, but it cannot efficiently list keys in sorted order or answer range queries.</p>
<div class="ext"><span class="tag">Outside slides</span> The course outline lists Lecture 10 as Hash Tables, but the uploaded Lecture 10 deck is actually a graph deck. This topic therefore comes from CLRS Chapter 11 and Goodrich Chapter 10. The student's confirmed scope says hashing is not in this semester's exam; it is included as background and for later courses.</div>`},
    {h:'An everyday analogy', html:`<p>A hotel with numbered rooms. The receptionist does not walk down every corridor to find a guest; a rule maps the guest's name to a room number. If two guests hash to the same room, the hotel must have a plan: either keep a list of guests assigned to that room (chaining), or walk to the next free room (open addressing). If the hotel is nearly full, almost every new guest collides, so the manager opens a larger hotel and rehouses everyone (rehashing).</p>`},
    {kind:'def', h:'Definitions (CLRS §11.1–11.4)', html:`<p><strong>Hash table:</strong> a data structure that implements a dictionary by mapping keys to slots of an array T[0..m−1] through a hash function h.</p><p><strong>Hash function:</strong> a deterministic function h: U → {0,1,…,m−1} that maps a key from the universe U to a slot index. A good hash function is fast to compute and distributes keys approximately uniformly.</p><p><strong>Collision:</strong> two distinct keys k₁ ≠ k₂ with h(k₁) = h(k₂). Collisions are unavoidable when |U| &gt; m (pigeonhole principle).</p><p><strong>Load factor:</strong> α = n/m, where n is the number of stored keys and m is the number of slots. Chaining performs well for α around 1; open addressing requires α &lt; 1 and is usually kept below about 0.7.</p><p><strong>Separate chaining:</strong> each slot T[j] heads a linked list of all keys that hash to j.</p><p><strong>Open addressing:</strong> all keys are stored in the table itself. On a collision the algorithm probes a sequence of alternative slots until an empty one is found.</p><p><strong>Linear probing:</strong> probe sequence h(k), h(k)+1, h(k)+2, … (mod m). <strong>Quadratic probing:</strong> h(k)+c₁i+c₂i² (mod m). <strong>Double hashing:</strong> h(k)+i·h₂(k) (mod m), where h₂(k) is a second hash function relatively prime to m.</p><p><strong>Rehashing:</strong> allocate a larger table (typically about twice the size) and reinsert every key using the new modulus.</p>`},
    {h:'How it works', html:`<h4>1. Choose a hash function</h4>
<p>The <strong>division method</strong> is <code>h(k) = k mod m</code>. Choose m prime and not close to a power of 2, so that patterns in the keys do not align with the modulus. For example, with m = 11, keys 22 and 33 collide only because both are multiples of 11; with m = 10, every key ending in the same digit collides, which is much worse for real data.</p>
<p>The <strong>multiplication method</strong> is <code>h(k) = ⌊m · frac(kA)⌋</code> with 0 &lt; A &lt; 1, often A ≈ (√5−1)/2 ≈ 0.618. It uses the fractional part of kA, so the distribution depends less on m; m is often a power of 2 because the fractional part can be extracted with bit operations.</p>
<h4>2. Resolve collisions by chaining</h4>
<ol class="steps">
<li>Compute j = h(k).</li>
<li>Insert k at the head of the list T[j] (O(1)).</li>
<li>Search: scan T[h(k)] comparing keys. The cost is 1 + the length of that chain.</li>
<li>Delete: unlink the node from its chain after a search.</li>
</ol>
<p>With simple uniform hashing, the expected chain length is α = n/m. An unsuccessful search examines about α nodes; a successful search examines about 1 + α/2. If n is proportional to m, both are O(1). Worst case, all n keys collide and the table degenerates to one linked list, O(n).</p>
<h4>3. Resolve collisions by open addressing</h4>
<p>There are no lists; every slot holds one key or is empty. Insert probes until it finds an empty slot; search probes until it finds the key or an empty slot; delete cannot simply empty a slot, because that would break later probe sequences. Instead mark the slot <strong>DELETED</strong> (a tombstone), and reuse tombstones on insertion. With linear probing, occupied runs create <strong>primary clustering</strong>: a long run attracts even more collisions, so the average probe length grows quickly as α approaches 1. Quadratic probing reduces primary clustering but can fail to reach every slot unless m is prime and the constants are chosen carefully. Double hashing gives the most uniform probe sequences because the step size depends on the key.</p>
<h4>4. Resize when the table gets full</h4>
<p>When α exceeds a threshold (for example 0.75 with open addressing), allocate a new table of about 2m slots, recompute h for every key with the new modulus, and reinsert. Rehashing costs O(n) once, but it is amortised over the insertions that caused it, so the amortised cost per insertion stays O(1).</p>`},
    {h:'Worked example 1 (simple): separate chaining', html:`<p>Let m = 7 and h(k) = k mod 7. Insert, in order: 50, 700, 76, 85, 92, 73, 101. Insert at the head of each chain.</p>
<div class="tablewrap"><table><thead><tr><th>Key</th><th>k mod 7</th><th>Slot</th><th>Chain after insertion (head first)</th></tr></thead><tbody>
<tr><td>50</td><td>1</td><td>1</td><td>T[1]: 50</td></tr>
<tr><td>700</td><td>0</td><td>0</td><td>T[0]: 700</td></tr>
<tr><td>76</td><td>6</td><td>6</td><td>T[6]: 76</td></tr>
<tr><td>85</td><td>1</td><td>1</td><td>T[1]: 85 → 50</td></tr>
<tr><td>92</td><td>1</td><td>1</td><td>T[1]: 92 → 85 → 50</td></tr>
<tr><td>73</td><td>3</td><td>3</td><td>T[3]: 73</td></tr>
<tr><td>101</td><td>3</td><td>3</td><td>T[3]: 101 → 73</td></tr>
</tbody></table></div>
<p>Final table: T[0] 700; T[1] 92→85→50; T[2] empty; T[3] 101→73; T[4] empty; T[5] empty; T[6] 76. Load factor α = 7/7 = 1.</p>
<p><strong>Search 85:</strong> h(85) = 1; scan T[1]: 92 ≠ 85, 85 = 85 → found after 2 comparisons. <strong>Search 101:</strong> h(101) = 3; compare 101 with the head 101 → found in 1 comparison. <strong>Unsuccessful search for 20:</strong> h(20) = 6; scan T[6] = [76], reach the end → 1 comparison, then conclude absent.</p>`},
    {h:'Worked example 2 (exam level): linear probing and deletion', html:`<p>Let m = 11 and h(k) = k mod 11. Insert: 10, 22, 31, 4, 15, 28, 17, 88, 59 using linear probing.</p>
<div class="tablewrap"><table><thead><tr><th>Key</th><th>h(k)</th><th>Probe sequence</th><th>Placed at</th></tr></thead><tbody>
<tr><td>10</td><td>10</td><td>10</td><td>10</td></tr>
<tr><td>22</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>31</td><td>9</td><td>9</td><td>9</td></tr>
<tr><td>4</td><td>4</td><td>4</td><td>4</td></tr>
<tr><td>15</td><td>4</td><td>4 (full), 5</td><td>5</td></tr>
<tr><td>28</td><td>6</td><td>6</td><td>6</td></tr>
<tr><td>17</td><td>6</td><td>6 (full), 7</td><td>7</td></tr>
<tr><td>88</td><td>0</td><td>0 (full), 1</td><td>1</td></tr>
<tr><td>59</td><td>4</td><td>4, 5, 6, 7 (full), 8</td><td>8</td></tr>
</tbody></table></div>
<p>Final array: index 0:22, 1:88, 2:empty, 3:empty, 4:4, 5:15, 6:28, 7:17, 8:59, 9:31, 10:10. n = 9, α = 9/11 ≈ 0.82, which is already high enough that clustering is visible: 59 needed five probes.</p>
<p><strong>Search 28:</strong> start 6, find 28 immediately (1 probe). <strong>Search 59:</strong> start 4, probe 4 (4), 5 (15), 6 (28), 7 (17), 8 (59) → 5 probes. <strong>Search 50:</strong> start 6, probe 6, 7, 8, 9, 10, 0, 1, 2 (empty) → stop and report absent after 9 probes. This is why an unsuccessful search is expensive at a high load factor.</p>
<p><strong>Deletion.</strong> Delete 15. If we simply set index 5 to empty, a later search for 59 would start at 4, see index 4 (4), then index 5 empty and wrongly conclude that 59 is absent, even though 59 is at 8. Set index 5 to DELETED instead, and let searches continue past it; insertion may reuse the tombstone.</p>
<div class="warn"><span class="tag w">Exam habit</span> Always show the probe sequence, not only the final table. Markers award method marks for the sequence; a final table alone cannot show that you understand clustering or tombstones.</div>`},
    {h:'Common mistakes and traps', html:`<ul>
<li><strong>Using a power of 2 as the modulus with the division method.</strong> h(k) = k mod 2^p uses only the low p bits, so keys that differ only in higher bits collide. Prefer a prime modulus.</li>
<li><strong>Forgetting that α must be below 1 for open addressing.</strong> Once the table is full, an unsuccessful search can loop forever. Keep a free slot and rehash before that happens.</li>
<li><strong>Deleting by setting a slot to empty in open addressing.</strong> This breaks probe chains. Use a DELETED tombstone, or reinsert the following cluster.</li>
<li><strong>Saying a hash table is O(1) in the worst case.</strong> The worst case is Θ(n) when all keys collide. O(1) is the expected/average case under a good hash function.</li>
<li><strong>Assuming a hash table preserves order.</strong> It does not support sorted iteration or range queries efficiently; use a balanced tree for those.</li>
<li><strong>Using a hash table with a mutable key.</strong> If a field used in the hash changes after insertion, the key can no longer be found. Keys should be immutable, or the table must be rebuilt.</li>
<li><strong>Confusing the number of keys with the table size.</strong> α = n/m uses both; doubling m without rehashing does not reduce the number of keys, and changing m changes every h(k).</li>
</ul>`},
    {h:'How it connects', html:`<p>Hash tables are the dictionary counterpart of the array (D2): the array gives O(1) access by a dense integer index, while hashing extends O(1) access to arbitrary keys. Chaining reuses linked lists (D3); open addressing reuses the array and the idea of a probe sequence. Balanced trees (D9) give O(log n) <em>worst-case</em> operations and keep keys sorted, so the choice between a tree and a hash table is a trade-off between worst-case guarantees, ordering and average speed. Heaps (D11) and hash tables are both used inside graph algorithms: Dijkstra needs a priority queue, while visited sets and memo tables are often hash sets. Compilers use hash tables for symbol tables, databases use them for indexes and join buckets, and Python's <code>dict</code> and C++'s <code>unordered_map</code> are hash tables.</p>`},
    {kind:'exam', h:'In the exam', html:`<div class="warn"><span class="tag w">Scope note</span> The class stopped at graphs; hashing is excluded from this semester's CSC 301 exam according to the student's confirmed scope. Treat this topic as background for later courses and for the 2024/25 paper's double-hashing question, which is included in Past Questions with its paper error flagged. If a question appears, expect: define collision and load factor; insert a list of keys into a table by chaining or linear probing and show the final table; compute the number of probes for a successful and unsuccessful search; explain why deletion needs tombstones; and compare chaining with open addressing.</div>`}
  ],
  qa:[
    {kind:'Understanding', q:'Why is a hash table O(1) on average but O(n) in the worst case?', a:`<p>With a good hash function, the n keys are spread over m slots, so the expected number of keys per slot is α = n/m. If m is proportional to n, α is a constant, and a search examines O(1) slots on average. In the worst case every key hashes to the same slot. Chaining then stores all n keys in one list, and a search is Θ(n); open addressing probes a long cluster, also Θ(n). The O(1) claim is therefore probabilistic, not a guarantee for every input.</p>`},
    {kind:'Understanding', q:'What is the difference between separate chaining and open addressing?', a:`<p>Chaining keeps a list per slot and stores colliding keys outside the table; the load factor may exceed 1, deletion is straightforward, but each node costs extra memory for a pointer. Open addressing stores every key inside the table; it probes alternative slots, so α must stay below 1, deletion needs tombstones, and cache locality is better because the probes stay in one array. Chaining is simpler to reason about; open addressing uses less memory per key and is often faster in practice when the load factor is controlled.</p>`},
    {kind:'Application', q:'With m = 7 and h(k) = k mod 7, insert 50, 700, 76, 85, 92, 73, 101 by chaining. Give the final table and the number of comparisons to find 85.', a:`<p>T[0]: 700; T[1]: 92 → 85 → 50; T[2]: empty; T[3]: 101 → 73; T[4]: empty; T[5]: empty; T[6]: 76. To find 85, compute h(85) = 1 and scan the chain: compare 92 (no), then 85 (yes), so 2 comparisons.</p>`},
    {kind:'Application', q:'With m = 11 and h(k) = k mod 11, insert 10, 22, 31, 4, 15, 28, 17, 88, 59 using linear probing. Show the final array and the probes used to insert 59.', a:`<p>Array: 0:22, 1:88, 2:empty, 3:empty, 4:4, 5:15, 6:28, 7:17, 8:59, 9:31, 10:10. Insert 59: h(59) = 4; probe 4 (occupied by 4), 5 (15), 6 (28), 7 (17), 8 (empty) → place at 8. Five probes. α = 9/11 ≈ 0.82.</p>`},
    {kind:'Exam style', marks:6, q:'A hash table has m = 10 slots and uses h(k) = k mod 10 with separate chaining. Insert 12, 22, 32, 5, 15, 25, 35. Draw the table, compute the load factor, and state the worst-case search cost.', a:`<p>h values: 12→2, 22→2, 32→2, 5→5, 15→5, 25→5, 35→5. Table: T[2]: 32→22→12 (head first); T[5]: 35→25→15→5; all other slots empty. n = 7, m = 10, α = 0.7. Average unsuccessful search: about α = 0.7 comparisons, so O(1). Worst case: all seven keys could have hashed to one slot, giving a chain of length 7 and Θ(n) search; here the longest chain has length 4, so the worst search in this table is 4 comparisons.</p>`},
    {kind:'Tricky', q:'A hash table with open addressing and linear probing has 9 of 10 slots occupied. A search for an absent key can take 10 probes. Explain why, and how rehashing fixes it.', a:`<p>At α = 0.9, occupied slots form long runs. An unsuccessful search must probe the entire run from h(k) until it reaches an empty slot; if only one slot is empty, that can be almost the whole table. Rehashing allocates a larger table (say 20 slots), recomputes h(k) = k mod 20 for every key, and reinserts them. The load factor drops to 0.45, so runs are short and the expected number of probes falls sharply. The O(n) rehash cost is amortised over many insertions.</p>`}
  ]
},
{
  id:'D13', title:'Sorting: bubble, selection, insertion, merge and quick sort', short:'Sorting (extra)',
  meta:'Textbook topic · no sorting slides uploaded', difficulty:3, exam:'Asked in the 2024/25 paper',
  sections:[
    {kind:'idea', html:`<strong>Sorting</strong> rearranges a collection into a defined order, usually ascending. The five classic algorithms differ in one central idea: bubble sort repeatedly swaps adjacent out-of-order pairs; selection sort repeatedly picks the minimum and puts it in place; insertion sort grows a sorted prefix by inserting one key at a time; merge sort divides the array, sorts the halves and merges them; quick sort partitions around a pivot and recurses. Their running times range from Θ(n²) to Θ(n log n), and their stability and memory use differ.`},
    {h:'Why it exists', html:`<p>Sorted data enables binary search (D2) in O(log n), efficient duplicate detection, range queries, and the merge step in external sorting. Many algorithms assume sorted input: Kruskal's MST sorts edges by weight (D10), Dijkstra extracts the minimum from a priority queue (D11), and databases sort before joining. The choice of algorithm matters: insertion sort is excellent for small or nearly sorted arrays, merge sort gives a guaranteed O(n log n) and is stable, and quick sort is usually the fastest in practice but has a quadratic worst case. Understanding the trade-offs is more important than memorising five code listings.</p>
<div class="ext"><span class="tag">Outside slides</span> The course outline lists Lecture 11 as sorting, but no sorting slide deck was uploaded. This topic is built from CLRS Chapters 2 and 7 and Goodrich Chapter 11. The 2024/25 exam nevertheless asked for a bubble-sort walkthrough and a selection/insertion walkthrough, so treat it as examinable background even though the current scope note says sorting is excluded.</div>`},
    {h:'An everyday analogy', html:`<p>Sorting a hand of playing cards. <strong>Insertion sort</strong>: pick up cards one at a time and slide each into its correct place among the cards already held. <strong>Selection sort</strong>: scan the whole hand for the smallest card, put it first, then scan the rest for the next smallest. <strong>Bubble sort</strong>: compare neighbouring cards and swap them if they are out of order, repeating passes until no swaps occur. <strong>Merge sort</strong>: split the deck into two halves, sort each half, then merge the two sorted piles. <strong>Quick sort</strong>: choose a pivot card, put smaller cards to its left and larger cards to its right, then sort each side.</p>`},
    {kind:'def', h:'Definitions and properties (CLRS §2.1–2.3, §7)', html:`<p><strong>Comparison sort:</strong> a sorting algorithm that learns about the input only by comparing pairs of elements. Every comparison sort needs Ω(n log n) comparisons in the worst case.</p><p><strong>In-place:</strong> the algorithm uses O(1) extra memory beyond the input (or O(log n) for recursion stack in quick sort). Merge sort is not in-place because it needs an auxiliary array.</p><p><strong>Stable:</strong> equal keys keep their original relative order. Stability matters when sorting records by one field after they have already been sorted by another.</p><p><strong>Adaptive:</strong> the running time improves when the input is already partly sorted. Insertion sort and bubble sort with an early-exit flag are adaptive; selection sort is not.</p><p><strong>Bubble sort:</strong> repeatedly compare adjacent elements and swap if they are out of order; after pass i the largest i elements are in their final positions.</p><p><strong>Selection sort:</strong> for i = 0 to n−2, find the minimum of A[i..n−1] and swap it into A[i].</p><p><strong>Insertion sort:</strong> for i = 1 to n−1, insert A[i] into the sorted prefix A[0..i−1] by shifting larger elements right.</p><p><strong>Merge sort:</strong> divide the array in half, recursively sort both halves, then merge two sorted halves in linear time.</p><p><strong>Quick sort:</strong> choose a pivot, partition the array so that elements ≤ pivot are on the left and elements &gt; pivot are on the right, then recursively sort both sides.</p>
<div class="tablewrap"><table><thead><tr><th>Algorithm</th><th>Best</th><th>Average</th><th>Worst</th><th>Extra space</th><th>Stable</th><th>In-place</th></tr></thead><tbody>
<tr><td>Bubble</td><td>Θ(n)</td><td>Θ(n²)</td><td>Θ(n²)</td><td>O(1)</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Selection</td><td>Θ(n²)</td><td>Θ(n²)</td><td>Θ(n²)</td><td>O(1)</td><td>No</td><td>Yes</td></tr>
<tr><td>Insertion</td><td>Θ(n)</td><td>Θ(n²)</td><td>Θ(n²)</td><td>O(1)</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Merge</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n)</td><td>Yes</td><td>No</td></tr>
<tr><td>Quick</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n²)</td><td>O(log n)</td><td>No</td><td>Yes</td></tr>
</tbody></table></div>
<p><strong>Why the Ω(n log n) lower bound?</strong> A comparison has two outcomes. To distinguish all n! possible input orders, a comparison tree must have at least n! leaves, so its height is at least log₂(n!) = Θ(n log n). No comparison sort can beat this in the worst case.</p>`},
    {h:'How it works', html:`<h4>Bubble sort</h4>
<pre><code>for i = 0 to n-2
    swapped = false
    for j = 0 to n-2-i
        if A[j] &gt; A[j+1]
            swap(A[j], A[j+1]); swapped = true
    if not swapped: break</code></pre>
<p>Each pass compares adjacent pairs and moves the largest remaining element to the end, like a bubble rising. With the early-exit flag, an already sorted array takes one pass and Θ(n) comparisons; without it, even a sorted array takes Θ(n²).</p>
<h4>Selection sort</h4>
<pre><code>for i = 0 to n-2
    min = i
    for j = i+1 to n-1
        if A[j] &lt; A[min]: min = j
    swap(A[i], A[min])</code></pre>
<p>Exactly n−1 swaps, which is the minimum possible, but always Θ(n²) comparisons. It is useful when writes are expensive, for example in flash memory.</p>
<h4>Insertion sort</h4>
<pre><code>for i = 1 to n-1
    key = A[i]; j = i - 1
    while j &gt;= 0 and A[j] &gt; key
        A[j+1] = A[j]; j--
    A[j+1] = key</code></pre>
<p>The prefix A[0..i−1] is always sorted. Each insertion shifts larger elements right and drops the key into the gap. The number of shifts is the number of inversions, so the cost is Θ(n + inversions): Θ(n) for nearly sorted data, Θ(n²) for reverse-sorted data. This is why insertion sort is the standard base case in hybrid sorts such as Timsort and introsort.</p>
<h4>Merge sort</h4>
<ol class="steps">
<li>If the subarray has 0 or 1 elements, it is sorted.</li>
<li>Split it at the middle.</li>
<li>Recursively sort the left and right halves.</li>
<li>Merge: compare the front elements of the two sorted halves, copy the smaller one to the output, and advance that half. When one half is exhausted, copy the rest of the other.</li>
</ol>
<p>The recurrence is T(n) = 2T(n/2) + Θ(n), which solves to Θ(n log n) by the master theorem. The merge is stable if ties are broken in favour of the left half.</p>
<h4>Quick sort</h4>
<ol class="steps">
<li>Choose a pivot (first, last, middle or random element).</li>
<li>Partition: move every element ≤ pivot to its left and every element &gt; pivot to its right.</li>
<li>Recursively sort the left and right partitions.</li>
</ol>
<p>If the pivot splits the array roughly in half, T(n) = 2T(n/2) + Θ(n) = Θ(n log n). If the pivot is always the smallest or largest element (for example the first element of an already sorted array), the partitions have sizes 0 and n−1, giving T(n) = T(n−1) + Θ(n) = Θ(n²). Randomising the pivot makes the expected time Θ(n log n) and makes the bad case very unlikely.</p>`},
    {h:'Worked example 1 (simple): bubble sort', html:`<p>Sort <code>[29, 10, 14, 37, 13]</code> ascending with bubble sort, showing the array after each pass.</p>
<div class="tablewrap"><table><thead><tr><th>Pass</th><th>Comparisons and swaps</th><th>Array after pass</th></tr></thead><tbody>
<tr><td>1</td><td>29&gt;10 swap; 29&gt;14 swap; 29&lt;37 no; 37&gt;13 swap</td><td>[10, 14, 29, 13, 37]</td></tr>
<tr><td>2</td><td>10&lt;14 no; 14&lt;29 no; 29&gt;13 swap; 37 fixed</td><td>[10, 14, 13, 29, 37]</td></tr>
<tr><td>3</td><td>10&lt;14 no; 14&gt;13 swap; 29, 37 fixed</td><td>[10, 13, 14, 29, 37]</td></tr>
<tr><td>4</td><td>10&lt;13 no; no swaps → stop early</td><td>[10, 13, 14, 29, 37]</td></tr>
</tbody></table></div>
<p>The largest element moves to the end on every pass: 37 after pass 1, 29 after pass 2, 14 after pass 3. The early-exit flag saves pass 5. Total comparisons: 4 + 3 + 2 + 1 = 10.</p>`},
    {h:'Worked example 2 (exam level): the 2024/25 list', html:`<p>The 2024/25 paper asks for a step-by-step sort of <code>[7, 90, 15, 11, 52, 32, 27, 56, 33, 39, 21, 21]</code> using bubble sort, then selection and insertion sort.</p>
<p><strong>Bubble sort, after each full pass.</strong></p>
<div class="tablewrap"><table><thead><tr><th>Pass</th><th>Array after the pass</th></tr></thead><tbody>
<tr><td>1</td><td>[7, 15, 11, 52, 32, 27, 56, 33, 39, 21, 21, <strong>90</strong>]</td></tr>
<tr><td>2</td><td>[7, 11, 15, 32, 27, 52, 33, 39, 21, 21, <strong>56, 90</strong>]</td></tr>
<tr><td>3</td><td>[7, 11, 15, 27, 32, 33, 39, 21, 21, <strong>52, 56, 90</strong>]</td></tr>
<tr><td>4</td><td>[7, 11, 15, 27, 32, 33, 21, 21, <strong>39, 52, 56, 90</strong>]</td></tr>
<tr><td>5</td><td>[7, 11, 15, 27, 32, 21, 21, <strong>33, 39, 52, 56, 90</strong>]</td></tr>
<tr><td>6</td><td>[7, 11, 15, 27, 21, 21, <strong>32, 33, 39, 52, 56, 90</strong>]</td></tr>
<tr><td>7</td><td>[7, 11, 15, <strong>21, 21, 27, 32, 33, 39, 52, 56, 90</strong>]</td></tr>
<tr><td>8</td><td>no swaps → already sorted; stop</td></tr>
</tbody></table></div>
<p><strong>Selection sort.</strong> After each pass, the sorted prefix grows: pass 1 selects 7 (no swap); pass 2 selects 11 at index 3 and swaps with 90; pass 3 selects 15 at index 2 (no swap); pass 4 selects 21 at index 10 and swaps with 90; pass 5 selects the other 21 at index 11 and swaps with 52; then 27, 32, 33, 39, 52, 56 fall into place. Final array: <code>[7, 11, 15, 21, 21, 27, 32, 33, 39, 52, 56, 90]</code>. Selection sort always makes 11 passes and 66 comparisons, whatever the input order.</p>
<p><strong>Insertion sort.</strong> The sorted prefix grows as: [7]; insert 90 → [7,90]; insert 15 → [7,15,90]; insert 11 → [7,11,15,90]; insert 52 → [7,11,15,52,90]; insert 32 → [7,11,15,32,52,90]; insert 27 → [7,11,15,27,32,52,90]; insert 56 → [7,11,15,27,32,52,56,90]; insert 33 → [7,11,15,27,32,33,52,56,90]; insert 39 → [7,11,15,27,32,33,39,52,56,90]; insert 21 → [7,11,15,21,27,32,33,39,52,56,90]; insert the second 21 → [7,11,15,21,21,27,32,33,39,52,56,90]. The equal 21s keep their original order, which shows stability.</p>
<p><strong>Merge sort and quick sort</strong> both produce the same sorted array. Merge sort splits into halves, sorts each half recursively and merges; quick sort with the middle element as pivot partitions into smaller, equal and larger groups. For 12 elements both perform about n log₂ n ≈ 12 × 3.6 ≈ 43 comparisons, far fewer than bubble sort's 66 in the worst case, and much fewer than selection sort's fixed 66.</p>`},
    {h:'Common mistakes and traps', html:`<ul>
<li><strong>Calling bubble sort O(n log n).</strong> It is Θ(n²) in the average and worst cases; the early-exit flag only improves the best case to Θ(n).</li>
<li><strong>Saying selection sort is stable.</strong> A long-distance swap can move an equal key past another; selection sort is not stable in general.</li>
<li><strong>Forgetting the merge array in merge sort.</strong> Merge sort is not in-place; it needs Θ(n) auxiliary space.</li>
<li><strong>Claiming quick sort is always O(n log n).</strong> Its worst case is Θ(n²) on already sorted input with a first/last pivot; randomising or using median-of-three avoids the common bad cases.</li>
<li><strong>Confusing stability with in-place.</strong> Insertion sort is both stable and in-place; merge sort is stable but not in-place; quick sort is in-place but not stable.</li>
<li><strong>Breaking stability by using &lt; instead of ≤ in merge.</strong> On a tie, take from the left half; taking from the right reverses equal keys.</li>
<li><strong>Sorting by the wrong key or direction.</strong> Read the question: ascending vs descending, and whether records must keep the original order of equal keys.</li>
</ul>`},
    {h:'How it connects', html:`<p>Sorting is the natural sequel to searching (D2): binary search needs sorted input, and sorting plus binary search gives O(n log n) preprocessing and O(log n) queries. Merge sort uses recursion (D6) and the divide-and-conquer pattern shared with quick sort and binary search. Kruskal's MST (D10) sorts edges by weight; Dijkstra (D11) repeatedly extracts the minimum; hash tables (D12) sacrifice order for speed, while sorting restores order at a cost. Stability matters when sorting records by several fields, and the Ω(n log n) lower bound explains why hash tables, not comparison sorts, are used when only membership matters.</p>`},
    {kind:'exam', h:'In the exam', html:`<p>The 2024/25 paper asked for a bubble-sort walkthrough and a selection/insertion walkthrough on the same 12-element list. The current scope note says sorting is excluded this semester, but the method is easy marks if it appears. For full marks: show the array after every pass, state the comparison and swap counts, give the final sorted array, and quote the complexity. For a comparison question, use a table with best/average/worst, space and stability, and justify each entry in one sentence. Do not simply write the code; the marker wants the trace.</p>
<div class="ext"><span class="tag">Outside slides</span> The current lecturer's slides stop at graphs, so a sorting question would be based on the textbook or the previous paper. Learn the traces rather than memorising implementations.</div>`}
  ],
  qa:[
    {kind:'Understanding', q:'Why is insertion sort fast on nearly sorted data but slow on reverse-sorted data?', a:`<p>Insertion sort's work is proportional to the number of inversions: each shift fixes one pair that is out of order. A nearly sorted array has few inversions, so each new key moves only a short distance and the total is close to Θ(n). A reverse-sorted array has n(n−1)/2 inversions, so every key must travel to the front, giving Θ(n²).</p>`},
    {kind:'Understanding', q:'Why can no comparison sort run faster than Ω(n log n) in the worst case?', a:`<p>A comparison sort's decisions form a binary tree. Each leaf corresponds to one possible permutation of the input, and there are n! permutations, so the tree needs at least n! leaves. A binary tree with L leaves has height at least log₂ L, so some input needs at least log₂(n!) comparisons. By Stirling's approximation log₂(n!) = Θ(n log n). No comparison-based algorithm can avoid this bound; radix and counting sort beat it only by not using comparisons.</p>`},
    {kind:'Application', q:'Trace selection sort on [5, 3, 8, 1, 4] and give the array after each pass.', a:`<p>Pass 1: minimum 1 at index 3, swap with 5 → [1, 3, 8, 5, 4]. Pass 2: minimum of [3,8,5,4] is 3 at index 1, no swap → [1,3,8,5,4]. Pass 3: minimum of [8,5,4] is 4 at index 4, swap with 8 → [1,3,4,5,8]. Pass 4: minimum of [5,8] is 5, no swap → [1,3,4,5,8]. Four passes, sorted.</p>`},
    {kind:'Application', q:'Trace merge sort on [38, 27, 43, 3, 9, 82, 10]. Show the split and the merges.', a:`<p>Split: [38,27,43] and [3,9,82,10]. Left splits into [38] and [27,43]; [27,43] splits into [27] and [43], merged to [27,43]; merge [38] with [27,43] → [27,38,43]. Right splits into [3,9] and [82,10]; [3,9] is already sorted; [82,10] splits into [82] and [10], merged to [10,82]; merge [3,9] with [10,82] → [3,9,10,82]. Final merge [27,38,43] with [3,9,10,82] → [3,9,10,27,38,43,82].</p>`},
    {kind:'Exam style', marks:6, q:'Sort [7, 90, 15, 11, 52, 32, 27, 56, 33, 39, 21, 21] with bubble sort, showing each pass, and state the worst-case complexity and stability.', a:`<p>Pass 1: [7,15,11,52,32,27,56,33,39,21,21,90]. Pass 2: [7,11,15,32,27,52,33,39,21,21,56,90]. Pass 3: [7,11,15,27,32,33,39,21,21,52,56,90]. Pass 4: [7,11,15,27,32,33,21,21,39,52,56,90]. Pass 5: [7,11,15,27,32,21,21,33,39,52,56,90]. Pass 6: [7,11,15,27,21,21,32,33,39,52,56,90]. Pass 7: [7,11,15,21,21,27,32,33,39,52,56,90]. Pass 8: no swaps, stop. Bubble sort is stable because it only swaps strictly out-of-order adjacent pairs; equal 21s keep their order. Worst case Θ(n²); best case Θ(n) with the early-exit flag.</p>`},
    {kind:'Tricky', q:'Quick sort with the first element as pivot is O(n²) on an already sorted array. Why, and what is the simple fix?', a:`<p>If the array is already sorted and the first element is the pivot, the pivot is the smallest element. Partitioning puts nothing on the left and n−1 elements on the right, so the recurrence is T(n) = T(n−1) + Θ(n), which sums to Θ(n²). The recursion also goes n levels deep. The fix is to choose a random pivot, or the median of the first, middle and last elements, so that the expected split is balanced and the expected time is Θ(n log n) even on sorted input.</p>`}
  ]
},
{
  id:'D14', title:'B-trees: multiway search, splitting and disk-based indexing', short:'B-trees (extra)',
  meta:'Textbook topic · Lecture 7 mentions B-Trees*', difficulty:4, exam:'Not in this semester\'s scope',
  sections:[
    {kind:'idea', html:`A <strong>B-tree</strong> is a balanced multiway search tree designed for storage on disk. Each node holds many sorted keys and has many children, so the tree is very shallow: a B-tree with millions of keys may be only three or four levels deep. That matters because each level costs one disk read, and disk reads are thousands of times slower than memory accesses.`},
    {h:'Why it exists', html:`<p>Binary search trees store one key per node and have height O(log₂ n). For n = 1,000,000 that is about 20 levels, and on disk that could mean 20 disk reads per search. A B-tree stores up to 2t−1 keys per node, so its height is O(log_t n). With t = 100, a million keys fit in about 3 levels. The wide nodes match the block size of the storage device: one node is read in one disk I/O. B-trees are the index structure behind databases (MySQL InnoDB, PostgreSQL) and file systems (NTFS, ext4, Btrfs).</p>
<div class="ext"><span class="tag">Outside slides</span> Lecture 7 lists "Introduction to B-Trees*" but the uploaded slides stop at AVL trees. This topic is written from CLRS Chapter 18 and Goodrich Chapter 15. The student's scope note says B-trees are not in this semester's exam; they are included because the outline names them and because they complete the balanced-tree story.</div>`},
    {h:'An everyday analogy', html:`<p>A filing cabinet. Each drawer (node) holds a sorted row of folders (keys) and has dividers that point to smaller drawers. To find a folder, you open one drawer, compare the label with the dividers, and go down exactly one branch. Because each drawer holds many folders, you reach the right one in a few steps instead of walking through a binary decision at every folder. When a drawer is full, you split it and promote the middle folder to the drawer above.</p>`},
    {kind:'def', h:'Definitions (CLRS §18.1)', html:`<p><strong>B-tree of minimum degree t (t ≥ 2):</strong> a rooted tree satisfying:</p>
<ol>
<li>Every node has at most 2t−1 keys and therefore at most 2t children.</li>
<li>Every node other than the root has at least t−1 keys and therefore at least t children. The root has at least 1 key unless the tree is empty.</li>
<li>All leaves have the same depth (the tree is perfectly balanced).</li>
<li>The keys in every node are stored in nondecreasing order. If a node has keys k₁ &lt; k₂ &lt; … &lt; kₙ and children c₀, c₁, …, cₙ, then all keys in c₀ are &lt; k₁, all keys in c₁ lie between k₁ and k₂, …, and all keys in cₙ are &gt; kₙ.</li>
</ol>
<p><strong>Order m convention:</strong> some texts define the order m as the maximum number of children, so a node holds at most m−1 keys and at least ⌈m/2⌉−1 keys. Always state which convention you use. This page uses minimum degree t.</p><p><strong>B+ tree:</strong> a variant in which all keys are duplicated in the leaves, internal nodes store only separator keys, and the leaves are linked left-to-right to support range scans. Databases usually use B+ trees rather than plain B-trees.</p><p><strong>Height:</strong> a B-tree with n keys and minimum degree t has height at most log_t((n+1)/2), so search, insert and delete are O(log_t n) node accesses, each one disk I/O.</p>`},
    {h:'How it works', html:`<h4>Search</h4>
<ol class="steps">
<li>Start at the root. Scan its sorted keys for the smallest key ≥ the target.</li>
<li>If the target equals that key, return the node and position.</li>
<li>Otherwise descend into the child immediately to the left of that key (or the last child if the target is larger than all keys).</li>
<li>Repeat until the key is found or a leaf is reached, in which case the key is absent.</li>
</ol>
<p>Within a node, a linear scan costs O(t); a binary search costs O(log t). The number of nodes visited is the height, O(log_t n).</p>
<h4>Insertion (preemptive split)</h4>
<ol class="steps">
<li>Search down to the leaf where the key belongs, but before descending into a child, check whether that child is full (2t−1 keys).</li>
<li>If it is full, split it around its median key: the median moves up into the parent, the left t−1 keys stay in the original node, and the right t−1 keys go into a new node. The parent gains one key and one child.</li>
<li>If the root is full, create a new empty root above it, split the old root, and then continue. This is the only way the tree grows in height.</li>
<li>Insert the key into the appropriate leaf, keeping its keys sorted.</li>
</ol>
<p><strong>Why split before descending?</strong> A full node cannot accept another key, and splitting it on the way down guarantees that the parent always has room for the promoted median. It also means the algorithm never has to backtrack up the tree.</p>
<h4>Deletion (overview)</h4>
<p>Deletion is the mirror image: before descending into a child, ensure that it has at least t keys (more than the minimum t−1). If it has only t−1, either <strong>borrow</strong> a key from a sibling through the parent, or <strong>merge</strong> the child with a sibling and pull the separating parent key down. Merging can make the parent underfull, so the fix propagates upward; if the root loses its last key, the tree shrinks in height. The full algorithm has six cases; exams usually ask for the idea and one example, not all six.</p>
<h4>Why B-trees are shallow</h4>
<p>If each node holds up to 2t−1 keys, the number of keys grows exponentially with height. A tree of height h has at least 2·t^(h−1) − 1 keys (for h ≥ 1), so h ≤ log_t((n+1)/2). With t = 100 and n = 10⁹, h ≤ 5. That is why B-trees dominate disk indexing.</p>`},
    {h:'Worked example 1 (simple): insert into a B-tree with t = 3', html:`<p>Minimum degree t = 3: each node holds at most 2t−1 = 5 keys and at least t−1 = 2 keys (root excepted). Insert 10, 20, 30, 40, 50, 60, 70, 80, 90.</p>
<div class="tablewrap"><table><thead><tr><th>Insert</th><th>Action</th><th>Tree after insertion</th></tr></thead><tbody>
<tr><td>10, 20, 30, 40, 50</td><td>All fit in the root; no split yet</td><td>[10, 20, 30, 40, 50]</td></tr>
<tr><td>60</td><td>Root is full (5 keys), so split around the median 30: new root [30], left [10,20], right [40,50]; insert 60 into the right leaf</td><td>[30] → [10,20] | [40,50,60]</td></tr>
<tr><td>70</td><td>Right leaf has room (3 keys)</td><td>[30] → [10,20] | [40,50,60,70]</td></tr>
<tr><td>80</td><td>Right leaf has room (4 keys)</td><td>[30] → [10,20] | [40,50,60,70,80]</td></tr>
<tr><td>90</td><td>Right leaf is full (5 keys), so split around 60: promote 60 to the root; left [40,50], right [70,80]; insert 90 into the right leaf</td><td>[30,60] → [10,20] | [40,50] | [70,80,90]</td></tr>
</tbody></table></div>
<p>Final tree: root [30, 60]; children [10, 20], [40, 50], [70, 80, 90]. Every leaf is at depth 1; the root has 2 keys and 3 children; every non-root node has at least 2 keys. All B-tree properties hold.</p>`},
    {h:'Worked example 2 (exam level): insert 1–12 with t = 3', html:`<p>Insert 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 into an empty B-tree with t = 3 (max 5 keys, min 2 keys).</p>
<div class="tablewrap"><table><thead><tr><th>Insert</th><th>What happens</th><th>Tree</th></tr></thead><tbody>
<tr><td>1–5</td><td>Root fills to 5 keys</td><td>[1,2,3,4,5]</td></tr>
<tr><td>6</td><td>Root full → split around 3; insert 6 in right leaf</td><td>[3] → [1,2] | [4,5,6]</td></tr>
<tr><td>7</td><td>Right leaf has room</td><td>[3] → [1,2] | [4,5,6,7]</td></tr>
<tr><td>8</td><td>Right leaf has room</td><td>[3] → [1,2] | [4,5,6,7,8]</td></tr>
<tr><td>9</td><td>Right leaf full → split around 6; promote 6</td><td>[3,6] → [1,2] | [4,5] | [7,8,9]</td></tr>
<tr><td>10</td><td>Rightmost leaf has room</td><td>[3,6] → [1,2] | [4,5] | [7,8,9,10]</td></tr>
<tr><td>11</td><td>Rightmost leaf has room</td><td>[3,6] → [1,2] | [4,5] | [7,8,9,10,11]</td></tr>
<tr><td>12</td><td>Rightmost leaf full → split around 9; promote 9</td><td>[3,6,9] → [1,2] | [4,5] | [7,8] | [10,11,12]</td></tr>
</tbody></table></div>
<p>Final tree: root [3, 6, 9] with four leaf children [1,2], [4,5], [7,8], [10,11,12]. Root has 3 keys and 4 children; each leaf has 2 or 3 keys; all leaves at depth 1. Search for 11: at the root, 11 &gt; 9, so go to the last child [10,11,12]; scan and find 11. Two node accesses.</p>
<div class="warn"><span class="tag w">Convention warning</span> If your lecturer defines order m as the maximum number of children, then "order 5" means at most 4 keys per node, and the split arithmetic differs. State your convention in the exam. The safest approach is to use the CLRS minimum-degree definition, which is unambiguous: t = 3 means 2t−1 = 5 keys maximum.</div>`},
    {h:'Common mistakes and traps', html:`<ul>
<li><strong>Splitting after insertion instead of before.</strong> Both can work if implemented consistently, but the preemptive split is the standard and avoids backtracking. Do not mix the two.</li>
<li><strong>Putting the median in the wrong place.</strong> The median moves <em>up</em> to the parent; the smaller keys stay left and the larger keys go right. A common error is leaving the median in a child.</li>
<li><strong>Forgetting that all leaves must be at the same depth.</strong> B-trees grow only at the root, so the tree stays perfectly balanced. Inserting at the bottom and never splitting the root breaks the invariant.</li>
<li><strong>Using the wrong minimum.</strong> Every non-root node needs at least t−1 keys; the root may have as few as 1. A node with fewer than t−1 keys (except the root) is underfull and must borrow or merge.</li>
<li><strong>Confusing B-tree with binary tree.</strong> A B-tree node can have dozens or hundreds of children; it is not limited to two.</li>
<li><strong>Ignoring disk I/O.</strong> The point of a B-tree is to minimise node accesses, not comparisons. A binary search inside a node is cheap compared with reading another node from disk.</li>
<li><strong>Assuming B+ tree and B-tree are identical.</strong> In a B+ tree, internal nodes only route searches and all keys appear in the linked leaves; range scans are efficient. A plain B-tree stores each key once, in either an internal node or a leaf.</li>
</ul>`},
    {h:'How it connects', html:`<p>B-trees generalise the binary search tree (D8) and the AVL tree (D9) from two children to many. AVL trees keep height O(log₂ n) with rotations; B-trees keep height O(log_t n) by allowing fat nodes, which is the right trade-off when a node is a disk block. The sorted keys inside a node reuse binary search (D2), and insertion reuses the search path. B+ trees are the default index in relational databases, so this topic connects directly to CSC 308 (file systems, I/O) and to any course on databases. The same split-and-promote idea appears in 2-3 trees and red-black trees.</p>`},
    {kind:'exam', h:'In the exam', html:`<div class="warn"><span class="tag w">Scope note</span> The class stopped at graphs; B-trees are excluded from this semester's CSC 301 exam according to the student's confirmed scope. The outline marks the topic with an asterisk, which usually means "introduction only". If a question appears, expect: define a B-tree and state its properties; insert a sequence into a B-tree of stated minimum degree and show every split; search for a key and count node accesses; explain why B-trees are used for disk indexing; and compare B-trees with AVL trees. Show the tree after every split, not only the final tree.</div>`}
  ],
  qa:[
    {kind:'Understanding', q:'Why is a B-tree shallower than a binary search tree?', a:`<p>A binary tree node has at most 2 children, so height grows as log₂ n. A B-tree node has up to 2t children, so height grows as log_t n. Since log_t n = log₂ n / log₂ t, a larger t reduces the height by that factor. With t = 100, a million keys need about 3 levels instead of about 20. Each level is one disk read, so the saving is substantial.</p>`},
    {kind:'Understanding', q:'State the B-tree properties for minimum degree t.', a:`<p>(1) Every node has at most 2t−1 keys and at most 2t children. (2) Every non-root node has at least t−1 keys and at least t children; the root has at least 1 key unless the tree is empty. (3) All leaves are at the same depth. (4) Keys in each node are sorted, and the keys in each child lie in the interval between the separating keys of the parent. These properties guarantee O(log_t n) height and O(t) work per node.</p>`},
    {kind:'Application', q:'With t = 3, insert 10, 20, 30, 40, 50, 60 into an empty B-tree. Show the tree after each split.', a:`<p>After 10–50 the root is [10,20,30,40,50]. Inserting 60 finds the root full; split around the median 30, making the new root [30], with left child [10,20] and right child [40,50]; 60 goes into the right child → [40,50,60]. Final tree: [30] → [10,20] | [40,50,60]. One split, height increases from 0 to 1.</p>`},
    {kind:'Application', q:'In the t = 3 tree [3,6,9] → [1,2] | [4,5] | [7,8] | [10,11,12], trace a search for 5 and for 8.', a:`<p>Search 5: at the root, 5 &gt; 3 and 5 &lt; 6, so descend to the second child [4,5]; scan and find 5. Two node accesses. Search 8: 8 &gt; 6 and 8 &lt; 9, so descend to the third child [7,8]; find 8. Two node accesses. Search 13: 13 &gt; 9, descend to the last child [10,11,12]; 13 is larger than every key and the node is a leaf, so 13 is absent. Two node accesses.</p>`},
    {kind:'Exam style', marks:6, q:'Explain insertion into a B-tree of minimum degree t, including why the split is done before descending. Then insert 1–9 into an empty tree with t = 3.', a:`<p>Search down to the target leaf. Before descending into a child, if that child has 2t−1 keys, split it: promote its median to the parent, keep the lower t−1 keys in the original node, and put the upper t−1 keys in a new sibling. If the root is full, create a new root above it and split. Splitting before descending guarantees the parent has room for the promoted key, so no backtracking is needed. For t = 3: after 1–5 the root is [1,2,3,4,5]; insert 6 → split around 3 → [3] → [1,2] | [4,5,6]; insert 7, 8 → right leaf [4,5,6,7,8]; insert 9 → split around 6 → [3,6] → [1,2] | [4,5] | [7,8,9]. Final height 1, all leaves at depth 1.</p>`},
    {kind:'Tricky', q:'A B-tree node is full with 2t−1 keys. Why can we not simply insert the new key and then split, without checking on the way down?', a:`<p>We can, if the implementation records the path and propagates the split upward. But that requires backtracking: after inserting, the node has 2t keys, we split it, promote the median, and then the parent may also overflow, so the split can cascade to the root. The preemptive top-down approach avoids this by splitting any full node before descending into it. Both are correct; the top-down version is simpler to implement without recursion and is the version described in CLRS. The invariant in both cases is that a node never exceeds 2t−1 keys once the operation is complete.</p>`}
  ]
}
]);

/* 10-csc301-80-defs.js */
addDefs('csc301', [
{term:'Algorithm', def:'A precise, step-by-step procedure for solving a problem or performing a computation.', src:'Lecture 1, slide 5'},
{term:'Data structure', def:'The different ways data can be stored, along with the specific operations that can be performed on that data.', src:'Lecture 1, slide 6'},
{term:'Time complexity', def:'How the running time of an algorithm scales with the size of the input.', src:'Lecture 1, slide 5'},
{term:'Space complexity', def:'How much extra memory an algorithm needs as the input size grows.', src:'Lecture 1, slide 5'},
{term:'Linear data structure', def:'A structure in which elements are arranged sequentially, one after another, so that each element other than the first and last has exactly one predecessor and one successor. Examples: arrays, linked lists, stacks and queues.', src:'Lecture 1, slide 8'},
{term:'Non-linear data structure', def:'A structure in which elements are arranged hierarchically or in a network rather than in a single sequence. Examples: trees, heaps and graphs.', src:'Lecture 1, slide 8'},
{term:'Static vs dynamic structure', def:'A static structure (e.g. a plain C++ array) has a fixed size decided at compile time. A dynamic structure (e.g. a linked list or std::vector) can grow and shrink as the program runs.', src:'Lecture 1, slide 8'},
{term:'Divide and conquer', def:'A problem-solving strategy that breaks a problem into smaller sub-problems, solves each sub-problem, then combines their solutions to solve the original problem. Examples: merge sort, quick sort, binary search.', src:'Lecture 1, slide 10'},
{term:'Greedy algorithm', def:'An algorithm that makes the locally optimal choice at each step, in the hope that these choices lead to a globally optimal solution. It works well when the problem has the greedy-choice property. Examples: Huffman coding, Dijkstra’s algorithm.', src:'Lecture 1, slide 11'},
{term:'Dynamic programming', def:'A strategy that solves complex problems by breaking them into simpler overlapping subproblems and storing (memoising) their solutions to avoid redundant recomputation. Example: the Fibonacci sequence.', src:'Lecture 1, slide 12'},
{term:'Backtracking', def:'A strategy that tries candidate solutions one step at a time and backtracks as soon as a choice is found to be infeasible. Example: N-Queens, Sudoku.', src:'Lecture 1, slide 13'},
{term:'Brute force', def:'A strategy that tries every possible solution until a valid one is found. It is inefficient for large inputs but often the simplest to implement. Example: checking every subset in the subset-sum problem.', src:'Lecture 1, slide 14'},
{term:'Recursion', def:'A technique where a function calls itself to solve smaller instances of the same problem until a base case is reached. Examples: factorial, Fibonacci, Tower of Hanoi.', src:'Lecture 1, slide 15'},
{term:'Memoisation', def:'Storing the results of expensive function calls and reusing them whenever the same inputs occur again, avoiding redundant work. It turns a slow recursive solution into a fast one.', src:'Lecture 1, slide 16'},
{term:'Array', def:'A collection of elements of the same type stored in contiguous memory, accessed by an index. A plain C++ array has a fixed size decided at compile time.', src:'Lecture 1, slide 22'},
{term:'std::vector', def:'C++’s resizable array from the &lt;vector&gt; header. Unlike a raw array, it manages its own memory, knows its size, and can grow dynamically.', src:'Lecture 1, slide 23'},
{term:'Linear search', def:'The simplest search algorithm: start at the first element and compare each element with the target until a match is found or the end is reached. It works on unsorted data and runs in O(n).', src:'Lecture 1, slides 24–26'},
{term:'Binary search', def:'A search algorithm that repeatedly compares the target with the middle element of a sorted array, then discards the half that cannot contain the target. It runs in O(log n) and requires the data to be sorted.', src:'Lecture 1, slides 27–30'},
{term:'Linked list', def:'A linear data structure made of nodes, where each node stores a value and a pointer to the next node. Unlike an array, it does not need contiguous memory.', src:'Lecture 2, slide 2'},
{term:'Node', def:'The basic building block of a linked list: a structure containing a data field and one or more pointer fields (next, and for a doubly linked list, prev).', src:'Lecture 2, slide 3'},
{term:'Head', def:'A pointer to the first node of a linked list. If head is nullptr, the list is empty.', src:'Lecture 2, slide 4'},
{term:'Singly linked list', def:'A linked list in which each node has one next pointer, so traversal is possible in one direction only. The list ends when a node’s next pointer is NULL.', src:'Lecture 2, slide 5'},
{term:'Doubly linked list', def:'A linked list in which each node has both a next and a prev pointer, so the list can be traversed in both directions.', src:'Lecture 2, slide 6'},
{term:'Circular linked list', def:'A linked list in which the last node points back to the head instead of NULL. There is no NULL at the end, so traversal must stop when it returns to head.', src:'Lecture 2, slide 7'},
{term:'Stack', def:'A linear data structure in which elements are added and removed at only one end, called the top. The most recently added element is always the first one removed: the LIFO (Last In, First Out) principle.', src:'Lecture 3, slide 5'},
{term:'Push', def:'The stack operation that places an element on top of the stack. O(1).', src:'Lecture 3, slide 7'},
{term:'Pop', def:'The stack operation that removes and returns the top element. O(1).', src:'Lecture 3, slide 7'},
{term:'Peek', def:'The stack (or queue) operation that returns the top (or front) element without removing it. O(1).', src:'Lecture 3, slide 7'},
{term:'Stack overflow / underflow', def:'Overflow is pushing onto a full, fixed-size stack. Underflow is popping from an empty stack.', src:'Lecture 3, slides 9–10'},
{term:'Queue', def:'A linear data structure that stores elements in the order they arrive: new elements join at one end (the rear) and are removed from the other end (the front). It follows the FIFO (First-In, First-Out) principle.', src:'Lecture 4, slide 4'},
{term:'Enqueue', def:'The queue operation that adds a new element at the rear of the queue. O(1).', src:'Lecture 4, slide 10'},
{term:'Dequeue', def:'The queue operation that removes and returns the element at the front of the queue. O(1).', src:'Lecture 4, slide 10'},
{term:'Front and rear', def:'Front (head) is the position of the next element to be removed — the oldest element. Rear (tail) is the position where the next new element will be added — the newest element.', src:'Lecture 4, slide 7'},
{term:'Queue overflow / underflow', def:'Overflow is trying to enqueue into a queue that is already full (fixed-capacity queues only). Underflow is trying to dequeue from, or peek at, an empty queue.', src:'Lecture 4, slide 7'},
{term:'Circular queue', def:'An array-based queue (ring buffer) in which front and rear wrap around to the start of the array using modulo arithmetic. It reuses freed slots instead of drifting to the right like a linear array queue.', src:'Lecture 4, slide 28'},
{term:'Deque', def:'A double-ended queue: a linear structure that allows insertion and removal at both the front and the rear, in O(1).', src:'Lecture 4, slide 31'},
{term:'Priority queue', def:'A queue in which the element that leaves first is the one with the highest (or lowest) priority, not necessarily the one that arrived first. A heap is the standard implementation.', src:'Lecture 4, slide 33'},
{term:'Base case', def:'The case in a recursive definition that is answered directly, with no further recursive calls. It stops the recursion.', src:'Lecture 5, slide 6'},
{term:'Recursive case', def:'The case in a recursive definition that calls the function on a smaller input, moving the problem closer to the base case.', src:'Lecture 5, slide 6'},
{term:'Call stack', def:'The run-time stack of function calls. Each call pushes a stack frame containing its parameters, local variables and return address; the frame is popped when the call returns.', src:'Lecture 5, slide 10'},
{term:'Tail recursion', def:'A recursive function in which the recursive call is the last operation, so the current frame has nothing left to do after the call returns. Some compilers can optimise it into a loop.', src:'Lecture 5, slide 24'},
{term:'Tree', def:'A hierarchical data structure consisting of a collection of nodes, where each node stores a value and a list of references to its children. It is drawn upside down, with the root at the top and the leaves at the bottom.', src:'Lecture 6, slide 3'},
{term:'Root', def:'The topmost node of a tree, or the node which does not have any parent node.', src:'Lecture 6, slide 4'},
{term:'Parent and child', def:'The parent of a node is its immediate predecessor on the path to the root. A child is the immediate successor of a node.', src:'Lecture 6, slide 4'},
{term:'Leaf', def:'A node that has no children. Its degree is 0.', src:'Lecture 6, slide 4'},
{term:'Degree of a node', def:'The total count of subtrees attached to that node. The degree of a leaf node is 0.', src:'Lecture 6, slide 4'},
{term:'Sibling', def:'Children of the same parent node.', src:'Lecture 6, slide 5'},
{term:'Height of a tree', def:'The length of the longest path from the root to a leaf node.', src:'Lecture 6, slide 5'},
{term:'Binary tree', def:'A tree in which every node has at most two children, usually called the left child and the right child.', src:'Lecture 6, slide 10'},
{term:'Complete binary tree', def:'A binary tree in which all levels are completely filled except possibly the last level, and the last level is filled from left to right.', src:'Lecture 6, slide 11'},
{term:'Perfect binary tree', def:'A binary tree in which all internal nodes have exactly two children and all leaf nodes are at the same level.', src:'Lecture 6, slide 12'},
{term:'Degenerate binary tree', def:'A binary tree in which every internal node has only one child, so the tree is effectively a linked list (left-skewed or right-skewed).', src:'Lecture 6, slide 13'},
{term:'Balanced binary tree', def:'A binary tree in which the height of the left and right subtrees of any node differs by at most 1.', src:'Lecture 6, slide 14'},
{term:'Tree traversal', def:'The process of visiting every node of a tree exactly once. The three depth-first orders are inorder (LNR), preorder (NLR) and postorder (LRN); level-order visits nodes level by level.', src:'Lecture 6, slide 15'},
{term:'Inorder traversal', def:'Left-Node-Right: visit all nodes in the left subtree, then the root, then all nodes in the right subtree. On a BST it produces the keys in ascending order.', src:'Lecture 6, slide 16'},
{term:'Preorder traversal', def:'Node-Left-Right: visit the root, then all nodes in the left subtree, then all nodes in the right subtree.', src:'Lecture 7, slide 2'},
{term:'Postorder traversal', def:'Left-Right-Node: visit all nodes in the left subtree, then all nodes in the right subtree, then the root.', src:'Lecture 7, slide 14'},
{term:'Binary search tree (BST)', def:'A binary tree governed by the BST property: every node in the left subtree has a value less than the parent, and every node in the right subtree has a value greater than the parent.', src:'Lecture 7, slide 28'},
{term:'BST insertion', def:'A new key in a BST is always inserted at a leaf. Start at the root; if the key is smaller go left, otherwise go right, until an empty child position is found.', src:'Lecture 7, slide 38'},
{term:'BST deletion, case 1', def:'The node to be deleted is a leaf: replace it with NULL and free its memory.', src:'Lecture 7.2, slide 10'},
{term:'BST deletion, case 2', def:'The node to be deleted has only one child: replace the node with its child, then delete the old node.', src:'Lecture 7.2, slide 11'},
{term:'BST deletion, case 3', def:'The node to be deleted has two children: find its inorder successor, replace the node with the successor, then delete the successor from its original position.', src:'Lecture 7.2, slide 12'},
{term:'AVL tree', def:'A balanced binary search tree, named after Adelson-Velsky and Landis, in which the balance factor of every node is −1, 0 or 1.', src:'Lecture 7, slide 20'},
{term:'Balance factor', def:'Balance Factor(k) = height(left(k)) − height(right(k)). The tree is balanced if every node’s balance factor is between −1 and 1; otherwise it is unbalanced and needs rotation.', src:'Lecture 7, slide 21'},
{term:'Critical node', def:'A node whose balance factor is either −2 or 2 (more than 1 or less than −1). It is the node at which a rotation is applied.', src:'Lecture 7, slide 25'},
{term:'Right (RR) rotation', def:'A single right rotation is performed when the inserted node is in the left subtree of the left subtree of the critical node: the critical node’s balance factor is greater than 1 and its left child’s balance factor is greater than 0.', src:'Lecture 7, slides 24–25'},
{term:'Left (LL) rotation', def:'A single left rotation is performed when the inserted node is in the right subtree of the right subtree of the critical node: the critical node’s balance factor is less than −1 and its right child’s balance factor is less than 0.', src:'Lecture 7, slides 24–25'},
{term:'Left-Right (LR) rotation', def:'Performed when the inserted node is in the right subtree of the left subtree of the critical node: a left rotation on the left child, followed by a right rotation on the original node.', src:'Lecture 7, slide 26'},
{term:'Right-Left (RL) rotation', def:'Performed when the inserted node is in the left subtree of the right subtree of the critical node: a right rotation on the right child, followed by a left rotation on the original node.', src:'Lecture 7, slide 26'},
{term:'Graph', def:'A pictorial and mathematical representation of a set of objects where some pairs of objects are connected by links. Formally an ordered pair G = (V, E): V is the vertex set and E is the edge set.', src:'Lecture 10, slide 2'},
{term:'Vertex and edge', def:'The interconnected objects in a graph are vertices (nodes); the links that connect them are edges (arcs or lines).', src:'Lecture 10, slide 2'},
{term:'Neighbours and degree', def:'Two nodes connected by an edge are neighbours. The degree of a node is the number of other nodes it is connected to (the number of edges incident with it).', src:'Lecture 10, slides 3–4'},
{term:'Path and simple path', def:'A path is a sequence of vertices in which each vertex is adjacent to the next. A path that does not repeat vertices is a simple path.', src:'Lecture 10, slide 4'},
{term:'Cycle (circuit)', def:'A closed path: a path that starts and ends at the same node and visits no node more than once.', src:'Lecture 10, slides 3–4'},
{term:'Directed graph', def:'A graph in which the edges are directed by arrows, so an edge u→v does not imply v→u.', src:'Lecture 10, slide 8'},
{term:'Undirected graph', def:'A graph whose edges are not directed: (u,v) is the same edge as (v,u).', src:'Lecture 10, slide 8'},
{term:'Weighted graph', def:'A graph whose edges have been labelled with weights or numbers. The length of a path is the sum of the weights of its edges.', src:'Lecture 10, slide 9'},
{term:'Adjacency matrix', def:'A V×V table in which entry (i,j) is 1 (or the edge weight) if there is an edge from vertex i to vertex j, and 0 (or ∞) otherwise. Edge lookup is O(1); space is Θ(V²).', src:'Lecture 8, representation slides'},
{term:'Adjacency list', def:'An array of lists in which each vertex stores its neighbours. Space is Θ(V+E); iterating a vertex’s neighbours is O(degree).', src:'Lecture 8, representation slides'},
{term:'Breadth-first search (BFS)', def:'A graph traversal that visits all vertices at distance 1 from the start, then all at distance 2, and so on, using a queue. It finds shortest paths in an unweighted graph and runs in O(V+E).', src:'Lecture 8 / Lecture 4 (BFS preview)'},
{term:'Depth-first search (DFS)', def:'A graph traversal that follows one path as deep as possible before backtracking, using a stack or recursion. It runs in O(V+E) and underpins cycle detection and topological sorting.', src:'Lecture 8'},
{term:'Connected graph', def:'An undirected graph in which there is a path between every pair of vertices. A directed graph is strongly connected if such a path exists in both directions for every pair.', src:'Lecture 8 (graph terminology)'},
{term:'Spanning tree', def:'A subgraph that connects all vertices of a connected graph with exactly V−1 edges and no cycle. A minimum spanning tree (MST) is a spanning tree of minimum total edge weight.', src:'Lecture 1 (real-world MST) and 2024/25 paper'},
{term:'Eccentricity, radius and diameter', def:'The eccentricity of a vertex is its greatest distance to any other vertex. The radius is the minimum eccentricity; the diameter is the maximum eccentricity (the longest shortest path).', src:'2024/25 exam, Question 1(b)'},
{term:'Kruskal’s algorithm', def:'A greedy minimum-spanning-tree algorithm: sort all edges by increasing weight, then add each edge that does not create a cycle (checked with union-find) until V−1 edges are chosen.', src:'2024/25 exam, Question 1(b) (outside the uploaded slides)'}
]);

/* 10-csc301-90-past.js */
addPast('csc301', [
{
  paper:'CSC 301 CA Test — Type A (25 marks, 45 minutes)',
  note:'All 25 gaps are answered. The figures are rebuilt in words because the scanned paper shows them as images. Binary-search traces, Fibonacci calls, linked-list pointer traces, postfix stacks, undo/redo stacks and queue states were each re-computed and checked with a program.',
  items:[
    {label:'Q1 — Binary search (5 marks)', marks:5, q:`<p>The sorted array below is searched for K = 40 using binary search, with mid computed by integer division. Initially begin = 0 and end = 10.</p><div class="tablewrap"><table><thead><tr><th>Index</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead><tbody><tr><th>Value</th><td>3</td><td>8</td><td>12</td><td>19</td><td>24</td><td>31</td><td>37</td><td>42</td><td>56</td><td>63</td><td>71</td></tr></tbody></table></div><p>(1) In the second iteration, mid = ___ (2) In the third iteration, begin = ___ and end = ___ (3) The element compared with K in the fourth iteration is ___ (4) When the search stops, begin = ___ and end = ___ (5) A linear search makes ___ comparisons before concluding that 40 is absent.</p>`, a:`<div class="tablewrap"><table><thead><tr><th>Iteration</th><th>begin</th><th>end</th><th>mid = (begin+end)/2</th><th>A[mid]</th><th>Decision</th></tr></thead><tbody><tr><td>1</td><td>0</td><td>10</td><td>5</td><td>31</td><td>31 &lt; 40 → begin = 6</td></tr><tr><td>2</td><td>6</td><td>10</td><td>8</td><td>56</td><td>56 &gt; 40 → end = 7</td></tr><tr><td>3</td><td>6</td><td>7</td><td>6</td><td>37</td><td>37 &lt; 40 → begin = 7</td></tr><tr><td>4</td><td>7</td><td>7</td><td>7</td><td>42</td><td>42 &gt; 40 → end = 6</td></tr></tbody></table></div><p><strong>1.</strong> 8. <strong>2.</strong> begin = 6, end = 7. <strong>3.</strong> 42. <strong>4.</strong> begin = 7, end = 6 (begin &gt; end, so the loop stops). <strong>5.</strong> 11 comparisons: 40 is not in the array, so linear search must compare every one of the 11 elements once.</p>`},
    {label:'Q2 — Naive Fibonacci (2 marks)', marks:2, q:`<p>Consider the naive recursive Fibonacci function.</p><pre><code>int fib(int n) {
    if (n &lt;= 1) return n;
    return fib(n - 1) + fib(n - 2);
}</code></pre><p>(6) The call fib(5) makes ___ calls to fib in total, counting the first call. (7) During fib(5), the value fib(2) is computed ___ times.</p>`, a:`<p>The recursion tree for fib(5) has 15 nodes: fib(5) calls fib(4) and fib(3); fib(4) calls fib(3) and fib(2); and so on. The formula is 2·Fib(n+1) − 1 = 2·8 − 1 = <strong>15</strong> for n = 5.</p><p>fib(2) is computed <strong>3</strong> times: once under the first fib(3), once under fib(4)'s direct fib(2), and once under the second fib(3). Memoisation would reduce this to once.</p>`},
    {label:'Q3 — Singly linked list trace (3 marks)', marks:3, q:`<p>Figure 1 is the singly linked list <code>12 → 25 → 7 → 40 → 18 → NULL</code>, built from <code>struct Node { int data; Node* next; };</code>. The fragment below runs once.</p><pre><code>Node* p = head;
Node* q = head-&gt;next-&gt;next;
p-&gt;next = q-&gt;next;
q-&gt;next = head;
head = q;</code></pre><p>(8) After the fragment runs, head-&gt;data = ___ (9) printList(head) prints ___ (10) The node holding ___ can no longer be reached from head and is leaked.</p>`, a:`<p>Initial: p = node 12, q = node 7 (head-&gt;next-&gt;next). Then p-&gt;next = q-&gt;next makes 12 point to 40, so the sublist becomes 12 → 40 → 18. Then q-&gt;next = head makes 7 point to 12, giving 7 → 12 → 40 → 18. Finally head = q, so head is 7.</p><p><strong>8.</strong> 7. <strong>9.</strong> <code>7-&gt;12-&gt;40-&gt;18-&gt;NULL</code>. <strong>10.</strong> 25: nothing points to it after 12's next is overwritten, and it was never deleted, so its memory leaks.</p>`},
    {label:'Q4 — Doubly circular list operations (3 marks)', marks:3, q:`<p>Figure 2 is the doubly circular linked list <code>5 ⇄ 10 ⇄ 15 ⇄ 20</code> (head = 5, head-&gt;prev = 20, and the tail's next = head). Step 1: insert a new node holding 25 at the beginning. Step 2: delete the node at the end (the tail). The list stays doubly circular after each step.</p><p>(11) Immediately after Step 1, head-&gt;prev-&gt;data = ___ (12) After Step 2, head-&gt;prev-&gt;prev-&gt;data = ___ (13) After Step 2, a backward traversal starting at head-&gt;prev and following prev pointers prints ___</p>`, a:`<p>After Step 1 the order is 25, 5, 10, 15, 20 with head = 25; head-&gt;prev is 20. After Step 2 the tail 20 is removed: 25, 5, 10, 15 with head = 25 and head-&gt;prev = 15.</p><p><strong>11.</strong> 20. <strong>12.</strong> head-&gt;prev = 15, its prev = 10, so <strong>10</strong>. <strong>13.</strong> <code>15, 10, 5, 25</code> (backward from the tail to the head).</p>`},
    {label:'Q5 — Postfix evaluation (4 marks)', marks:4, q:`<p>Evaluate the postfix expression <code>6 4 2 − 3 * + 9 3 / −</code> using a stack. Division is integer division. Number the tokens 1–11. Give the stack (bottom → top) after tokens 4, 6 and 10, and the final result.</p>`, a:`<div class="tablewrap"><table><thead><tr><th>Token</th><th>Action</th><th>Stack after (bottom → top)</th></tr></thead><tbody><tr><td>1: 6</td><td>push</td><td>[6]</td></tr><tr><td>2: 4</td><td>push</td><td>[6, 4]</td></tr><tr><td>3: 2</td><td>push</td><td>[6, 4, 2]</td></tr><tr><td>4: −</td><td>pop 2, 4 → 4−2 = 2; push</td><td><strong>[6, 2]</strong></td></tr><tr><td>5: 3</td><td>push</td><td>[6, 2, 3]</td></tr><tr><td>6: *</td><td>pop 3, 2 → 2×3 = 6; push</td><td><strong>[6, 6]</strong></td></tr><tr><td>7: +</td><td>pop 6, 6 → 12; push</td><td>[12]</td></tr><tr><td>8: 9</td><td>push</td><td>[12, 9]</td></tr><tr><td>9: 3</td><td>push</td><td>[12, 9, 3]</td></tr><tr><td>10: /</td><td>pop 3, 9 → 9/3 = 3; push</td><td><strong>[12, 3]</strong></td></tr><tr><td>11: −</td><td>pop 3, 12 → 12−3 = 9</td><td>final <strong>9</strong></td></tr></tbody></table></div><p><strong>14.</strong> [6, 2]. <strong>15.</strong> [6, 6]. <strong>16.</strong> [12, 3]. <strong>17.</strong> 9.</p>`},
    {label:'Q6 — Undo/redo stacks (2 marks)', marks:2, q:`<p>An editor has an undo stack and a redo stack, both empty. A new action is pushed onto undo and the redo stack is cleared; undo pops undo and pushes onto redo; redo pops redo and pushes back onto undo. The user performs: type “H”, type “E”, bold, type “Y”, undo, undo, italic, undo, redo, undo. Give (18) the final undo stack and (19) the final redo stack, bottom → top.</p>`, a:`<p>Trace: [H] → [H,E] → [H,E,B] → [H,E,B,Y]. Undo Y → undo [H,E,B], redo [Y]. Undo B → undo [H,E], redo [Y,B]. Italic pushes I and clears redo → undo [H,E,I], redo []. Undo I → undo [H,E], redo [I]. Redo I → undo [H,E,I], redo []. Undo I → undo [H,E], redo [I].</p><p><strong>18.</strong> <code>H, E</code>. <strong>19.</strong> <code>I</code>.</p>`},
    {label:'Q7 — Circular queue state (5 marks)', marks:5, q:`<p>A CircularQueue has capacity 5, front = 0, rear = −1, count = 0. enqueue does <code>rear = (rear+1)%capacity; arr[rear] = value; count++</code>; dequeue reads arr[front], then <code>front = (front+1)%capacity; count--</code>. Run: enqueue(10), 20, 30, 40; dequeue ×3; enqueue(50), 60, 70; dequeue; enqueue(80). After the last operation give (20) front (21) rear (22) count (23) arr[3] (24) peek().</p>`, a:`<div class="tablewrap"><table><thead><tr><th>Operation</th><th>front</th><th>rear</th><th>count</th><th>Array after</th></tr></thead><tbody><tr><td>enqueue 10,20,30,40</td><td>0</td><td>3</td><td>4</td><td>[10,20,30,40,_]</td></tr><tr><td>dequeue ×3</td><td>3</td><td>3</td><td>1</td><td>[10,20,30,40,_]</td></tr><tr><td>enqueue 50</td><td>3</td><td>4</td><td>2</td><td>[10,20,30,40,50]</td></tr><tr><td>enqueue 60,70</td><td>3</td><td>1</td><td>4</td><td>[60,70,30,40,50]</td></tr><tr><td>dequeue</td><td>4</td><td>1</td><td>3</td><td>[60,70,30,40,50]</td></tr><tr><td>enqueue 80</td><td>4</td><td>2</td><td>4</td><td>[60,70,80,40,50]</td></tr></tbody></table></div><p><strong>20.</strong> 4. <strong>21.</strong> 2. <strong>22.</strong> 4. <strong>23.</strong> 40 (it was never overwritten). <strong>24.</strong> arr[front] = arr[4] = 50.</p>`},
    {label:'Q8 — Linear queue failure (1 mark)', marks:1, q:`<p>The same operations are applied to a linear array queue of capacity 5 that never shifts elements and never wraps around; front and rear only move right, and enqueue fails once rear has reached index 4. (25) The first operation that fails is ___</p>`, a:`<p>10, 20, 30, 40 occupy indices 0–3. Three dequeues move front to 3 but do not free the rear space. enqueue(50) uses index 4. The very next enqueue would need index 5, which does not exist, so the first failure is <strong>enqueue(60)</strong>. A circular queue avoids this by wrapping rear to 0.</p>`}
  ]
},
{
  paper:'CSC 301 CA Test — Type B (25 marks, 45 minutes)',
  note:'Full answers for all 25 gaps. Note that Q2 is memoised Fibonacci, not naive Fibonacci: the call count and early returns are different from Type A.',
  items:[
    {label:'Q1 — Binary search (5 marks)', marks:5, q:`<p>Search the sorted array for K = 29 using binary search; begin = 0, end = 10 initially.</p><div class="tablewrap"><table><thead><tr><th>Index</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead><tbody><tr><th>Value</th><td>4</td><td>9</td><td>15</td><td>22</td><td>27</td><td>33</td><td>40</td><td>48</td><td>51</td><td>66</td><td>78</td></tr></tbody></table></div><p>(1) second-iteration mid = ___ (2) third-iteration begin = ___ and end = ___ (3) element compared in the fourth iteration = ___ (4) when the search stops, begin = ___ and end = ___ (5) linear search comparisons = ___</p>`, a:`<div class="tablewrap"><table><thead><tr><th>Iteration</th><th>begin</th><th>end</th><th>mid</th><th>A[mid]</th><th>Decision</th></tr></thead><tbody><tr><td>1</td><td>0</td><td>10</td><td>5</td><td>33</td><td>33 &gt; 29 → end = 4</td></tr><tr><td>2</td><td>0</td><td>4</td><td>2</td><td>15</td><td>15 &lt; 29 → begin = 3</td></tr><tr><td>3</td><td>3</td><td>4</td><td>3</td><td>22</td><td>22 &lt; 29 → begin = 4</td></tr><tr><td>4</td><td>4</td><td>4</td><td>4</td><td>27</td><td>27 &lt; 29 → begin = 5, stop</td></tr></tbody></table></div><p><strong>1.</strong> 2. <strong>2.</strong> begin = 3, end = 4. <strong>3.</strong> 27. <strong>4.</strong> begin = 5, end = 4. <strong>5.</strong> 11 comparisons (29 is absent).</p>`},
    {label:'Q2 — Memoised Fibonacci (2 marks)', marks:2, q:`<pre><code>int memo[10] = {0};
int fibM(int n) {
    if (n &lt;= 1) return n;
    if (memo[n] != 0) return memo[n];
    memo[n] = fibM(n - 1) + fibM(n - 2);
    return memo[n];
}</code></pre><p>(6) The call fibM(6) makes ___ calls in total, counting the first. (7) Of those calls, ___ return early at the memo check.</p>`, a:`<p>fibM(6) calls fibM(5) and fibM(4). The first descent computes 5, 4, 3, 2, 1, 0; on the way back, the memo hits prevent recomputation. The call sequence has 11 calls in total (tree: 6 → 5,4; 5 → 4,3; 4 → 3,2; 3 → 2,1; 2 → 1,0, with repeats served from memo). Three calls return early from <code>if (memo[n] != 0)</code>.</p><p><strong>6.</strong> 11. <strong>7.</strong> 3. Without memoisation fib(6) would need 25 calls (2·Fib(7) − 1 = 25), so memoisation removes 14 calls.</p>`},
    {label:'Q3 — Singly linked list trace (3 marks)', marks:3, q:`<p>Figure 1 is <code>31 → 14 → 52 → 8 → 26 → NULL</code>. The fragment runs once.</p><pre><code>Node* p = head-&gt;next;
Node* q = p-&gt;next-&gt;next;
head-&gt;next = q;
p-&gt;next-&gt;next = q-&gt;next;
q-&gt;next = p-&gt;next;</code></pre><p>(8) head-&gt;next-&gt;data = ___ (9) printList(head) prints ___ (10) The leaked node holds ___.</p>`, a:`<p>p = 14, q = 8. head-&gt;next = q makes 31 point to 8. p-&gt;next-&gt;next = q-&gt;next: p-&gt;next is 52, so 52 points to 26 (q-&gt;next = 26). q-&gt;next = p-&gt;next makes 8 point to 52. Final list: 31 → 8 → 52 → 26. Node 14 is bypassed.</p><p><strong>8.</strong> 8. <strong>9.</strong> <code>31-&gt;8-&gt;52-&gt;26-&gt;NULL</code>. <strong>10.</strong> 14.</p>`},
    {label:'Q4 — Doubly circular list operations (3 marks)', marks:3, q:`<p>Figure 2 is the doubly circular list <code>6 ⇄ 12 ⇄ 18 ⇄ 24</code>, head = 6. Step 1: insert 30 at the end. Step 2: delete the node at the beginning (the head).</p><p>(11) Immediately after Step 1, head-&gt;prev-&gt;prev-&gt;data = ___ (12) After Step 2, head-&gt;prev-&gt;prev-&gt;prev-&gt;data = ___ (13) After Step 2, backward traversal from head-&gt;prev prints ___</p>`, a:`<p>After Step 1: 6, 12, 18, 24, 30; head = 6, head-&gt;prev = 30. After Step 2 delete head 6: 12, 18, 24, 30; head = 12, head-&gt;prev = 30.</p><p><strong>11.</strong> 30-&gt;prev = 24. <strong>12.</strong> head-&gt;prev = 30, then 24, then 18 → <strong>18</strong>. <strong>13.</strong> <code>30, 24, 18, 12</code>.</p>`},
    {label:'Q5 — Postfix evaluation (4 marks)', marks:4, q:`<p>Evaluate <code>30 9 3 − 4 * − 8 2 / +</code>. Integer division. Give the stack after tokens 4, 6 and 10, and the final result.</p>`, a:`<div class="tablewrap"><table><thead><tr><th>Token</th><th>Action</th><th>Stack after</th></tr></thead><tbody><tr><td>1: 30</td><td>push</td><td>[30]</td></tr><tr><td>2: 9</td><td>push</td><td>[30, 9]</td></tr><tr><td>3: 3</td><td>push</td><td>[30, 9, 3]</td></tr><tr><td>4: −</td><td>9−3 = 6; push</td><td><strong>[30, 6]</strong></td></tr><tr><td>5: 4</td><td>push</td><td>[30, 6, 4]</td></tr><tr><td>6: *</td><td>6×4 = 24; push</td><td><strong>[30, 24]</strong></td></tr><tr><td>7: −</td><td>30−24 = 6; push</td><td>[6]</td></tr><tr><td>8: 8</td><td>push</td><td>[6, 8]</td></tr><tr><td>9: 2</td><td>push</td><td>[6, 8, 2]</td></tr><tr><td>10: /</td><td>8/2 = 4; push</td><td><strong>[6, 4]</strong></td></tr><tr><td>11: +</td><td>6+4 = 10</td><td>final <strong>10</strong></td></tr></tbody></table></div><p><strong>14.</strong> [30, 6]. <strong>15.</strong> [30, 24]. <strong>16.</strong> [6, 4]. <strong>17.</strong> 10.</p>`},
    {label:'Q6 — Bracket checker (2 marks)', marks:2, q:`<p>A stack-based checker scans <code>( { [ ] } ( ] )</code> from left to right and stops at the first error. Number the brackets 1–8. (18) It stops at bracket ___ (19) The bracket popped from the stack at that point is ___.</p>`, a:`<p>1 ( push; 2 { push; 3 [ push; 4 ] matches [ → pop; 5 } matches { → pop; 6 ( push; 7 ] needs a matching [, but the top of the stack is ( from bracket 6. The checker stops at bracket 7 and pops ( in the failed comparison.</p><p><strong>18.</strong> 7. <strong>19.</strong> <code>(</code> (bracket 6).</p>`},
    {label:'Q7 — Circular queue state (5 marks)', marks:5, q:`<p>CircularQueue capacity 5, front 0, rear −1, count 0. Run: enqueue(11), 22, 33, 44, 55; dequeue, dequeue; enqueue(66), 77; dequeue ×3. Give (20) front (21) rear (22) count (23) arr[2] (24) peek().</p>`, a:`<div class="tablewrap"><table><thead><tr><th>Operation</th><th>front</th><th>rear</th><th>count</th><th>Array</th></tr></thead><tbody><tr><td>enqueue 11–55</td><td>0</td><td>4</td><td>5</td><td>[11,22,33,44,55]</td></tr><tr><td>dequeue ×2</td><td>2</td><td>4</td><td>3</td><td>[11,22,33,44,55]</td></tr><tr><td>enqueue 66</td><td>2</td><td>0</td><td>4</td><td>[66,22,33,44,55]</td></tr><tr><td>enqueue 77</td><td>2</td><td>1</td><td>5</td><td>[66,77,33,44,55]</td></tr><tr><td>dequeue ×3</td><td>0</td><td>1</td><td>2</td><td>[66,77,33,44,55]</td></tr></tbody></table></div><p><strong>20.</strong> 0. <strong>21.</strong> 1. <strong>22.</strong> 2. <strong>23.</strong> 33. <strong>24.</strong> 66.</p>`},
    {label:'Q8 — Linear queue failure (1 mark)', marks:1, q:`<p>The same operations on a linear array queue of capacity 5 that never shifts or wraps; enqueue fails once rear reaches index 4. (25) The first operation that fails is ___.</p>`, a:`<p>11, 22, 33, 44, 55 fill indices 0–4. Two dequeues move front but do not free rear space. The next enqueue, <strong>enqueue(66)</strong>, would need index 5, so it fails immediately. (The later enqueues never run.)</p>`}
  ]
},
{
  paper:'CSC 301 CA Test — Type C (25 marks, 45 minutes)',
  note:'Full answers for all 25 gaps. Q2 is divide-and-conquer power, Q6 is the classic stack-permutation puzzle.',
  items:[
    {label:'Q1 — Binary search (5 marks)', marks:5, q:`<p>Search the sorted array for K = 12 using binary search; begin = 0, end = 10.</p><div class="tablewrap"><table><thead><tr><th>Index</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead><tbody><tr><th>Value</th><td>2</td><td>11</td><td>17</td><td>23</td><td>29</td><td>38</td><td>44</td><td>50</td><td>61</td><td>69</td><td>75</td></tr></tbody></table></div><p>(1) second-iteration mid = ___ (2) third-iteration begin = ___ and end = ___ (3) fourth-iteration element = ___ (4) stop begin = ___ and end = ___ (5) linear comparisons = ___</p>`, a:`<div class="tablewrap"><table><thead><tr><th>Iteration</th><th>begin</th><th>end</th><th>mid</th><th>A[mid]</th><th>Decision</th></tr></thead><tbody><tr><td>1</td><td>0</td><td>10</td><td>5</td><td>38</td><td>38 &gt; 12 → end = 4</td></tr><tr><td>2</td><td>0</td><td>4</td><td>2</td><td>17</td><td>17 &gt; 12 → end = 1</td></tr><tr><td>3</td><td>0</td><td>1</td><td>0</td><td>2</td><td>2 &lt; 12 → begin = 1</td></tr><tr><td>4</td><td>1</td><td>1</td><td>1</td><td>11</td><td>11 &lt; 12 → begin = 2, stop</td></tr></tbody></table></div><p><strong>1.</strong> 2. <strong>2.</strong> begin = 0, end = 1. <strong>3.</strong> 11. <strong>4.</strong> begin = 2, end = 1. <strong>5.</strong> 11 comparisons (12 is absent).</p>`},
    {label:'Q2 — Divide-and-conquer power (2 marks)', marks:2, q:`<pre><code>int power(int x, int n) {
    if (n == 0) return 1;
    int half = power(x, n / 2);
    if (n % 2 == 0) return half * half;
    return x * half * half;
}</code></pre><p>(6) The call power(2, 13) makes ___ calls in total. (7) Inside the first call, half holds ___.</p>`, a:`<p>The recursion halves n: 13 → 6 → 3 → 1 → 0. That is 5 calls including the first. On the way back, half at the top call is power(2,6) = 64, so 2 × 64² = 8192 = 2¹³.</p><p><strong>6.</strong> 5. <strong>7.</strong> 64.</p>`},
    {label:'Q3 — Singly linked list trace (3 marks)', marks:3, q:`<p>Figure 1 is <code>9 → 17 → 3 → 21 → 11 → NULL</code>. The fragment runs once.</p><pre><code>Node* p = head-&gt;next;
Node* q = p-&gt;next;
head-&gt;next = q-&gt;next;
q-&gt;next = head;
head = q;</code></pre><p>(8) head-&gt;next-&gt;next-&gt;data = ___ (9) printList(head) prints ___ (10) The leaked node holds ___.</p>`, a:`<p>p = 17, q = 3. head-&gt;next = q-&gt;next makes 9 point to 21. q-&gt;next = head makes 3 point to 9. head = q makes 3 the head. Final: 3 → 9 → 21 → 11. Node 17 is bypassed.</p><p><strong>8.</strong> head-&gt;next = 9, next-&gt;next = 21 → <strong>21</strong>. <strong>9.</strong> <code>3-&gt;9-&gt;21-&gt;11-&gt;NULL</code>. <strong>10.</strong> 17.</p>`},
    {label:'Q4 — Doubly circular list operations (3 marks)', marks:3, q:`<p>Figure 2 is <code>3 ⇄ 6 ⇄ 9 ⇄ 12</code>, head = 3. Step 1: delete the head. Step 2: insert 15 at the end.</p><p>(11) Immediately after Step 1, head-&gt;prev-&gt;next-&gt;next-&gt;data = ___ (12) After Step 2, head-&gt;prev-&gt;prev-&gt;data = ___ (13) After Step 2, backward traversal from head-&gt;prev prints ___</p>`, a:`<p>After Step 1 delete 3: 6, 9, 12; head = 6, head-&gt;prev = 12. After Step 2 insert 15 at the end: 6, 9, 12, 15; head-&gt;prev = 15.</p><p><strong>11.</strong> head-&gt;prev = 12; 12-&gt;next = 6; 6-&gt;next = 9 → <strong>9</strong>. <strong>12.</strong> head-&gt;prev = 15; its prev = 12 → <strong>12</strong>. <strong>13.</strong> <code>15, 12, 9, 6</code>.</p>`},
    {label:'Q5 — Postfix evaluation (4 marks)', marks:4, q:`<p>Evaluate <code>4 8 2 / 3 * + 6 2 − +</code>. Integer division. Give the stack after tokens 4, 6 and 10, and the final result.</p>`, a:`<div class="tablewrap"><table><thead><tr><th>Token</th><th>Action</th><th>Stack after</th></tr></thead><tbody><tr><td>1: 4</td><td>push</td><td>[4]</td></tr><tr><td>2: 8</td><td>push</td><td>[4, 8]</td></tr><tr><td>3: 2</td><td>push</td><td>[4, 8, 2]</td></tr><tr><td>4: /</td><td>8/2 = 4; push</td><td><strong>[4, 4]</strong></td></tr><tr><td>5: 3</td><td>push</td><td>[4, 4, 3]</td></tr><tr><td>6: *</td><td>4×3 = 12; push</td><td><strong>[4, 12]</strong></td></tr><tr><td>7: +</td><td>4+12 = 16; push</td><td>[16]</td></tr><tr><td>8: 6</td><td>push</td><td>[16, 6]</td></tr><tr><td>9: 2</td><td>push</td><td>[16, 6, 2]</td></tr><tr><td>10: −</td><td>6−2 = 4; push</td><td><strong>[16, 4]</strong></td></tr><tr><td>11: +</td><td>16+4 = 20</td><td>final <strong>20</strong></td></tr></tbody></table></div><p><strong>14.</strong> [4, 4]. <strong>15.</strong> [4, 12]. <strong>16.</strong> [16, 4]. <strong>17.</strong> 20.</p>`},
    {label:'Q6 — Stack permutations (2 marks)', marks:2, q:`<p>Values 1, 2, 3, 4, 5 are pushed in that order; a pop may happen between pushes, and each popped value is printed. Exactly one print order is impossible: (a) 3 2 4 1 5, (b) 2 4 3 5 1, (c) 4 2 3 1 5, (d) 1 3 2 5 4. (18) The impossible order is ___ (19) While producing (b), the greatest number of values on the stack at once is ___.</p>`, a:`<p>(c) is impossible. To print 4 first, push 1,2,3,4 and pop 4; the stack is [1,2,3]. The next output must be 3, not 2, because 3 is above 2. To print 2 next you would have to pop 3 first, which would print 3. So 4 2 3 1 5 cannot occur.</p><p>For (b) 2 4 3 5 1: push1, push2, pop2; push3, push4, pop4, pop3; push5, pop5, pop1. The maximum stack size is 3 (after pushing 3 and 4, before popping 4).</p><p><strong>18.</strong> (c). <strong>19.</strong> 3.</p>`},
    {label:'Q7 — Circular queue state (5 marks)', marks:5, q:`<p>CircularQueue capacity 5, front 0, rear −1, count 0. Run: enqueue(3), 6, 9, 12; dequeue ×3; enqueue(15), 18, 21; dequeue ×2; enqueue(24). Give (20) front (21) rear (22) count (23) arr[4] (24) peek().</p>`, a:`<div class="tablewrap"><table><thead><tr><th>Operation</th><th>front</th><th>rear</th><th>count</th><th>Array</th></tr></thead><tbody><tr><td>enqueue 3,6,9,12</td><td>0</td><td>3</td><td>4</td><td>[3,6,9,12,_]</td></tr><tr><td>dequeue ×3</td><td>3</td><td>3</td><td>1</td><td>[3,6,9,12,_]</td></tr><tr><td>enqueue 15</td><td>3</td><td>4</td><td>2</td><td>[3,6,9,12,15]</td></tr><tr><td>enqueue 18,21</td><td>3</td><td>1</td><td>4</td><td>[18,21,9,12,15]</td></tr><tr><td>dequeue ×2</td><td>0</td><td>1</td><td>2</td><td>[18,21,9,12,15]</td></tr><tr><td>enqueue 24</td><td>0</td><td>2</td><td>3</td><td>[18,21,24,12,15]</td></tr></tbody></table></div><p><strong>20.</strong> 0. <strong>21.</strong> 2. <strong>22.</strong> 3. <strong>23.</strong> 15. <strong>24.</strong> 18.</p>`},
    {label:'Q8 — Linear queue failure (1 mark)', marks:1, q:`<p>The same operations on a linear array queue of capacity 5 that never shifts or wraps; enqueue fails once rear reaches index 4. (25) The first failing operation is ___.</p>`, a:`<p>3, 6, 9, 12 occupy 0–3. Three dequeues do not free the rear. enqueue(15) goes to index 4. The next enqueue, <strong>enqueue(18)</strong>, needs index 5 and fails.</p>`}
  ]
},
{
  paper:'CSC 301 CA Test — Type D (25 marks, 45 minutes)',
  note:'Full answers for all 25 gaps. Q2 is a brute-force subset count; Q7 has been recomputed carefully because the front wraps to index 4 while index 2 still holds an older value.',
  items:[
    {label:'Q1 — Binary search (5 marks)', marks:5, q:`<p>Search the sorted array for K = 73 using binary search; begin = 0, end = 10.</p><div class="tablewrap"><table><thead><tr><th>Index</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead><tbody><tr><th>Value</th><td>5</td><td>13</td><td>18</td><td>26</td><td>34</td><td>41</td><td>47</td><td>53</td><td>60</td><td>72</td><td>85</td></tr></tbody></table></div><p>(1) second-iteration mid = ___ (2) third-iteration begin = ___ and end = ___ (3) fourth-iteration element = ___ (4) stop begin = ___ and end = ___ (5) linear comparisons = ___</p>`, a:`<div class="tablewrap"><table><thead><tr><th>Iteration</th><th>begin</th><th>end</th><th>mid</th><th>A[mid]</th><th>Decision</th></tr></thead><tbody><tr><td>1</td><td>0</td><td>10</td><td>5</td><td>41</td><td>41 &lt; 73 → begin = 6</td></tr><tr><td>2</td><td>6</td><td>10</td><td>8</td><td>60</td><td>60 &lt; 73 → begin = 9</td></tr><tr><td>3</td><td>9</td><td>10</td><td>9</td><td>72</td><td>72 &lt; 73 → begin = 10</td></tr><tr><td>4</td><td>10</td><td>10</td><td>10</td><td>85</td><td>85 &gt; 73 → end = 9, stop</td></tr></tbody></table></div><p><strong>1.</strong> 8. <strong>2.</strong> begin = 9, end = 10. <strong>3.</strong> 85. <strong>4.</strong> begin = 10, end = 9. <strong>5.</strong> 11 comparisons (73 is absent).</p>`},
    {label:'Q2 — Brute-force subset sum (2 marks)', marks:2, q:`<p>A brute-force algorithm solves subset-sum for S = {2, 3, 5, 7, 8} and target T = 10. It checks every subset, including the empty subset, and counts those summing to exactly 10. (6) It checks ___ subsets. (7) ___ subsets sum to exactly 10.</p>`, a:`<p>Each of the 5 elements is either in or out, so there are 2⁵ = <strong>32</strong> subsets. The subsets summing to 10 are {2,8}, {3,7} and {2,3,5}; that is <strong>3</strong> subsets. (The empty set sums to 0, and no singleton equals 10.)</p><p><strong>6.</strong> 32. <strong>7.</strong> 3.</p>`},
    {label:'Q3 — Singly linked list trace (3 marks)', marks:3, q:`<p>Figure 1 is <code>44 → 10 → 36 → 5 → 29 → NULL</code>. The fragment runs once.</p><pre><code>Node* p = head;
Node* q = head-&gt;next;
p-&gt;next = q-&gt;next-&gt;next;
q-&gt;next = p;
head = q;</code></pre><p>(8) head-&gt;next-&gt;next-&gt;data = ___ (9) printList(head) prints ___ (10) The leaked node holds ___.</p>`, a:`<p>p = 44, q = 10. p-&gt;next = q-&gt;next-&gt;next: q-&gt;next = 36, so q-&gt;next-&gt;next = 5; 44 points to 5. q-&gt;next = p makes 10 point to 44. head = q makes 10 the head. Final: 10 → 44 → 5 → 29. Node 36 is bypassed.</p><p><strong>8.</strong> head-&gt;next = 44, next-&gt;next = 5 → <strong>5</strong>. <strong>9.</strong> <code>10-&gt;44-&gt;5-&gt;29-&gt;NULL</code>. <strong>10.</strong> 36.</p>`},
    {label:'Q4 — Doubly circular list operations (3 marks)', marks:3, q:`<p>Figure 2 is <code>8 ⇄ 16 ⇄ 24 ⇄ 32</code>, head = 8. Step 1: delete the tail. Step 2: insert 40 at the beginning.</p><p>(11) Immediately after Step 1, head-&gt;prev-&gt;next-&gt;next-&gt;data = ___ (12) After Step 2, head-&gt;next-&gt;next-&gt;prev-&gt;data = ___ (13) After Step 2, backward traversal from head-&gt;prev prints ___</p>`, a:`<p>After Step 1 delete 32: 8, 16, 24; head = 8, head-&gt;prev = 24. After Step 2 insert 40 at the beginning: 40, 8, 16, 24; head = 40, head-&gt;prev = 24.</p><p><strong>11.</strong> head-&gt;prev = 24; 24-&gt;next = 8; 8-&gt;next = 16 → <strong>16</strong>. <strong>12.</strong> head-&gt;next = 8; next-&gt;next = 16; 16-&gt;prev = 8 → <strong>8</strong>. <strong>13.</strong> <code>24, 16, 8, 40</code>.</p>`},
    {label:'Q5 — Postfix evaluation (4 marks)', marks:4, q:`<p>Evaluate <code>50 9 3 − 2 / + 7 4 * −</code>. Integer division. Give the stack after tokens 4, 6 and 10, and the final result.</p>`, a:`<div class="tablewrap"><table><thead><tr><th>Token</th><th>Action</th><th>Stack after</th></tr></thead><tbody><tr><td>1: 50</td><td>push</td><td>[50]</td></tr><tr><td>2: 9</td><td>push</td><td>[50, 9]</td></tr><tr><td>3: 3</td><td>push</td><td>[50, 9, 3]</td></tr><tr><td>4: −</td><td>9−3 = 6; push</td><td><strong>[50, 6]</strong></td></tr><tr><td>5: 2</td><td>push</td><td>[50, 6, 2]</td></tr><tr><td>6: /</td><td>6/2 = 3; push</td><td><strong>[50, 3]</strong></td></tr><tr><td>7: +</td><td>50+3 = 53; push</td><td>[53]</td></tr><tr><td>8: 7</td><td>push</td><td>[53, 7]</td></tr><tr><td>9: 4</td><td>push</td><td>[53, 7, 4]</td></tr><tr><td>10: *</td><td>7×4 = 28; push</td><td><strong>[53, 28]</strong></td></tr><tr><td>11: −</td><td>53−28 = 25</td><td>final <strong>25</strong></td></tr></tbody></table></div><p><strong>14.</strong> [50, 6]. <strong>15.</strong> [50, 3]. <strong>16.</strong> [53, 28]. <strong>17.</strong> 25.</p>`},
    {label:'Q6 — Undo/redo stacks (2 marks)', marks:2, q:`<p>Undo and redo stacks start empty. Rules: new action → push undo, clear redo; undo → pop undo, push redo; redo → pop redo, push undo. The user does: type “G”, type “O”, underline, undo, type “D”, undo, redo, highlight, undo, undo. Give (18) final undo stack and (19) final redo stack, bottom → top.</p>`, a:`<p>Trace: [G] → [G,O] → [G,O,U]. Undo U → undo [G,O], redo [U]. Type D pushes D and clears redo → undo [G,O,D], redo []. Undo D → undo [G,O], redo [D]. Redo D → undo [G,O,D], redo []. Highlight pushes H and clears redo → undo [G,O,D,H], redo []. Undo H → undo [G,O,D], redo [H]. Undo D → undo [G,O], redo [H,D].</p><p><strong>18.</strong> <code>G, O</code>. <strong>19.</strong> <code>H, D</code>.</p>`},
    {label:'Q7 — Circular queue state (5 marks)', marks:5, q:`<p>CircularQueue capacity 5, front 0, rear −1, count 0. Run: enqueue(2), 4, 6; dequeue; enqueue(8), 10, 12; dequeue ×3; enqueue(14). Give (20) front (21) rear (22) count (23) arr[2] (24) peek().</p>`, a:`<div class="tablewrap"><table><thead><tr><th>Operation</th><th>front</th><th>rear</th><th>count</th><th>Array</th></tr></thead><tbody><tr><td>enqueue 2,4,6</td><td>0</td><td>2</td><td>3</td><td>[2,4,6,_,_]</td></tr><tr><td>dequeue</td><td>1</td><td>2</td><td>2</td><td>[2,4,6,_,_]</td></tr><tr><td>enqueue 8</td><td>1</td><td>3</td><td>3</td><td>[2,4,6,8,_]</td></tr><tr><td>enqueue 10</td><td>1</td><td>4</td><td>4</td><td>[2,4,6,8,10]</td></tr><tr><td>enqueue 12</td><td>1</td><td>0</td><td>5</td><td>[12,4,6,8,10]</td></tr><tr><td>dequeue ×3</td><td>4</td><td>0</td><td>2</td><td>[12,4,6,8,10]</td></tr><tr><td>enqueue 14</td><td>4</td><td>1</td><td>3</td><td>[12,14,6,8,10]</td></tr></tbody></table></div><p><strong>20.</strong> 4. <strong>21.</strong> 1. <strong>22.</strong> 3. <strong>23.</strong> 6 (a stale value left at index 2; index 2 is not the front). <strong>24.</strong> arr[front] = arr[4] = 10, <em>not</em> 12: the front wrapped to index 4 and 12 sits behind it at index 0. This is the trap in the question.</p><div class="warn"><span class="tag w">Common trap</span> A circular queue's logical front is <code>arr[front]</code>, not <code>arr[0]</code>. After the three dequeues, front = 4, so peek() is arr[4] = 10 even though arr[0] = 12. Students who read the newest value (12) lose the mark.</div>`},
    {label:'Q8 — Linear queue failure (1 mark)', marks:1, q:`<p>The same operations on a linear array queue of capacity 5 that never shifts or wraps; enqueue fails once rear reaches index 4. (25) The first failing operation is ___.</p>`, a:`<p>2, 4, 6 occupy 0–2. One dequeue moves front to 1. enqueue(8) → index 3, enqueue(10) → index 4. The next enqueue, <strong>enqueue(12)</strong>, needs index 5 and fails. The later dequeue/enqueue operations never run because the first failure stops the sequence.</p>`}
  ]
}
]);

/* 10-csc301-91-past.js */
addPast('csc301', [
{
  paper:'CSC 301 First Semester Examination 2025/2026 (Exam.pdf)',
  note:'3 hours · 65 marks · Section A: answer ONE of two questions (20 marks each); Section B: answer any THREE of four questions (15 marks each). Every question is answered below, so you can see the full paper even though the exam asks you to choose. The scanned paper has no marking guide; answers were derived and every trace, tree and rotation was checked programmatically.',
  items:[
    {label:'Section A, Q1(a) — Linear queue vs circular queue (6 marks)', marks:6, q:`<p>Explain the key differences between a simple (linear) queue and a circular queue, including how each handles overflow and underflow conditions.</p>`, a:`<p><strong>Simple (linear) array queue.</strong> Elements are stored in a fixed array with <code>front</code> and <code>rear</code> indices that only move right. Enqueue puts the item at <code>arr[++rear]</code>; dequeue returns <code>arr[front++]</code>. The problem is <em>drift</em>: after several dequeues, the free slots at the left of the array can never be reused because rear never wraps. The queue reports overflow when <code>rear == capacity-1</code>, even if the logical queue is nearly empty. Underflow is reported when <code>front &gt; rear</code> (no elements).</p><p><strong>Circular queue.</strong> The array is treated as a ring: <code>rear = (rear+1) % capacity</code> and <code>front = (front+1) % capacity</code>. A freed slot at the front is immediately reusable when rear wraps around. A separate <code>count</code> (or one reserved empty slot) distinguishes full from empty: with a count, empty is <code>count == 0</code> and full is <code>count == capacity</code>. Overflow occurs when <code>count == capacity</code>; underflow when <code>count == 0</code>. Because slots are reused, a circular queue can hold capacity items even after many operations, whereas the linear queue wastes the slots behind front.</p><p><strong>Key comparison table.</strong></p><div class="tablewrap"><table><thead><tr><th>Feature</th><th>Linear queue</th><th>Circular queue</th></tr></thead><tbody><tr><td>Index movement</td><td>front and rear only increase</td><td>front and rear wrap with % capacity</td></tr><tr><td>Reuse of freed slots</td><td>No; slots before front are lost</td><td>Yes; the ring reuses them</td></tr><tr><td>Full test</td><td>rear == capacity − 1</td><td>count == capacity (or (rear+1)%capacity == front)</td></tr><tr><td>Empty test</td><td>front &gt; rear</td><td>count == 0 (or front == rear with the reserved-slot rule)</td></tr><tr><td>Overflow</td><td>Can happen while the queue is logically short, because of drift</td><td>Only when the queue genuinely holds capacity elements</td></tr><tr><td>Underflow</td><td>Dequeue/peek on empty</td><td>Dequeue/peek on empty</td></tr><tr><td>Typical use</td><td>Small, short-lived queues or linked-list queue</td><td>Fixed buffers, schedulers, streaming, BFS</td></tr></tbody></table></div>`},
    {label:'Section A, Q1(b) — Circular queue trace (8 marks)', marks:8, q:`<p>Using an array-based circular queue with maximum size 5, start empty and show the state of <code>front</code>, <code>rear</code> and the queue contents after each operation: enqueue 10, enqueue 20, enqueue 30, dequeue, enqueue 40, enqueue 50, enqueue 60 (explain what happens), dequeue twice. Use diagrams or a table.</p>`, a:`<p>Start: <code>front = 0, rear = −1, count = 0</code>, array [_,_,_,_,_].</p><div class="tablewrap"><table><thead><tr><th>Operation</th><th>front</th><th>rear</th><th>count</th><th>Array</th><th>Queue contents (front → rear)</th></tr></thead><tbody><tr><td>enqueue 10</td><td>0</td><td>0</td><td>1</td><td>[10,_,_,_,_]</td><td>10</td></tr><tr><td>enqueue 20</td><td>0</td><td>1</td><td>2</td><td>[10,20,_,_,_]</td><td>10, 20</td></tr><tr><td>enqueue 30</td><td>0</td><td>2</td><td>3</td><td>[10,20,30,_,_]</td><td>10, 20, 30</td></tr><tr><td>dequeue</td><td>1</td><td>2</td><td>2</td><td>[10,20,30,_,_]</td><td>20, 30 (returns 10)</td></tr><tr><td>enqueue 40</td><td>1</td><td>3</td><td>3</td><td>[10,20,30,40,_]</td><td>20, 30, 40</td></tr><tr><td>enqueue 50</td><td>1</td><td>4</td><td>4</td><td>[10,20,30,40,50]</td><td>20, 30, 40, 50</td></tr><tr><td>enqueue 60</td><td>1</td><td>4</td><td>4</td><td>[10,20,30,40,50]</td><td><strong>Overflow</strong>: count = capacity = 5. Rear would wrap to 0, which still holds 10 (logically before front), so the queue is full. No value is stored and count stays 4.</td></tr><tr><td>dequeue</td><td>2</td><td>4</td><td>3</td><td>[10,20,30,40,50]</td><td>30, 40, 50 (returns 20)</td></tr><tr><td>dequeue</td><td>3</td><td>4</td><td>2</td><td>[10,20,30,40,50]</td><td>40, 50 (returns 30)</td></tr></tbody></table></div><p><strong>Final state:</strong> front = 3, rear = 4, count = 2; logical queue <code>[40, 50]</code>. Note that <code>arr[0] = 10</code> and <code>arr[1] = 20</code> are stale; they are not in the logical queue because they lie before front. The 60 that "failed" is not in the array.</p><div class="warn"><span class="tag w">Explaining the overflow</span> The question says “explain what happens”, not just “overflow”. Full marks require saying <em>why</em>: count equals capacity, so every slot is logically occupied; rear+1 would wrap to index 0, which is still in use. A circular queue cannot simply overwrite index 0, because that would discard 10 and break FIFO order.</div>`},
    {label:'Section A, Q1(c) — Array stack: push operation (6 marks)', marks:6, q:`<p>Implement in C++ the operation that adds a new element to an array-based stack, given <code>MAX_SIZE</code> (constant), <code>arr[MAX_SIZE]</code>, <code>top</code> (integer), and a constructor that initialises top to −1.</p>`, a:`<pre><code>class Stack {
private:
    static const int MAX_SIZE = 100;
    int arr[MAX_SIZE];
    int top;
public:
    Stack() { top = -1; }          // empty stack

    void push(int value) {
        if (top &gt;= MAX_SIZE - 1)   // top == MAX_SIZE-1 means full
            throw std::overflow_error("Stack is full");
        arr[++top] = value;        // increment first, then store
    }
};</code></pre><p><strong>Marking points:</strong> (1) check for overflow <em>before</em> writing; (2) increment top; (3) store the value at arr[top]; (4) the constructor sets top = −1; (5) the full condition is <code>top == MAX_SIZE − 1</code>; (6) pushing onto an empty stack makes top 0. A common wrong version writes <code>arr[top++] = value</code>, which stores at the old top (index −1 on the first push) and then increments — out-of-bounds.</p><p><strong>Why pre-increment:</strong> top is the index of the current top element. With top = −1 the stack is empty, so the first element belongs at index 0: <code>arr[++top]</code> makes top 0. Popping does the reverse: read <code>arr[top]</code>, then <code>top--</code>.</p>`},
    {label:'Section A, Q2(a)(i) — Build a BST (9 marks)', marks:9, q:`<p>Using the numbers <strong>9, 10, 56, 4, 3, 5, 17, 20, 43, 66, 78, 90, 12</strong>, construct a binary search tree, explaining what happens after each insertion.</p>`, a:`<p>Rule: start at the root; if the new key is smaller go left, if larger go right, and insert at the first empty child position. Equal keys are not present here.</p><div class="tablewrap"><table><thead><tr><th>Insert</th><th>Path taken</th><th>Placement</th></tr></thead><tbody><tr><td>9</td><td>—</td><td>root</td></tr><tr><td>10</td><td>10 &gt; 9</td><td>right child of 9</td></tr><tr><td>56</td><td>56 &gt; 9, &gt; 10</td><td>right child of 10</td></tr><tr><td>4</td><td>4 &lt; 9</td><td>left child of 9</td></tr><tr><td>3</td><td>&lt; 9, &lt; 4</td><td>left child of 4</td></tr><tr><td>5</td><td>&lt; 9, &lt; 4, &gt; 3</td><td>right child of 4</td></tr><tr><td>17</td><td>&gt; 9, &gt; 10, &lt; 56</td><td>left child of 56</td></tr><tr><td>20</td><td>&gt; 9, &gt; 10, &lt; 56, &gt; 17</td><td>right child of 17</td></tr><tr><td>43</td><td>&gt; 9, &gt; 10, &lt; 56, &gt; 17, &gt; 20</td><td>right child of 20</td></tr><tr><td>66</td><td>&gt; 9, &gt; 10, &gt; 56</td><td>right child of 56</td></tr><tr><td>78</td><td>&gt; 9, &gt; 10, &gt; 56, &gt; 66</td><td>right child of 66</td></tr><tr><td>90</td><td>&gt; 9, &gt; 10, &gt; 56, &gt; 66, &gt; 78</td><td>right child of 78</td></tr><tr><td>12</td><td>&gt; 9, &gt; 10, &lt; 56, &lt; 17</td><td>left child of 17</td></tr></tbody></table></div><div class="diagram">        9
       / \
      4   10
     / \    \
    3   5    56
           /    \
         17      66
        /  \       \
      12    20      78
              \       \
              43       90</div><p>Check: every key in 9's left subtree is &lt; 9; every key in its right subtree is &gt; 9. The same holds recursively at 4, 56, 17 and 66, so the BST property holds.</p>`},
    {label:'Section A, Q2(a)(ii)–(iii) — Pre-order and post-order (5 marks)', marks:5, q:`<p>Write the elements of the BST from Q2(a)(i) in (ii) pre-order and (iii) post-order.</p>`, a:`<p><strong>Pre-order (Node → Left → Right):</strong> 9, 4, 3, 5, 10, 56, 17, 12, 20, 43, 66, 78, 90.</p><p><strong>Post-order (Left → Right → Node):</strong> 3, 5, 4, 12, 43, 20, 17, 90, 78, 66, 56, 10, 9.</p><p><strong>Check with inorder:</strong> inorder (Left → Node → Right) must be sorted: 3, 4, 5, 9, 10, 12, 17, 20, 43, 56, 66, 78, 90. That is ascending, confirming the BST shape is correct.</p>`},
    {label:'Section A, Q2(b) — Implement BST::insert (6 marks)', marks:6, q:`<p>Implement the <code>insert</code> method declared in line 20 of the BST class (Figure 1). You may add a helper function.</p><pre><code>struct Node {
    int data;
    Node* left;
    Node* right;
    Node(int d): data(d), left(nullptr), right(nullptr) {}
};
class BST {
    Node* root;
    void insert(Node*&amp; node, int data);   // helper
public:
    BST();
    void insert(int data);
    Node* getRoot();
    void inorder(Node*); void preorder(Node*); void postorder(Node*);
};</code></pre>`, a:`<pre><code>void BST::insert(Node*&amp; node, int data) {
    if (node == nullptr) {          // empty position found
        node = new Node(data);
        return;
    }
    if (data &lt; node-&gt;data)
        insert(node-&gt;left, data);   // go left
    else if (data &gt; node-&gt;data)
        insert(node-&gt;right, data);  // go right
    // equal keys: do nothing (duplicates not allowed)
}

void BST::insert(int data) {
    insert(root, data);             // root passed by reference
}</code></pre><p><strong>Why <code>Node*&amp;</code> (reference to pointer):</strong> when the recursion reaches a null child, it must modify the actual pointer stored in the parent. Passing <code>Node*</code> by value would only change a local copy, so the new node would never be linked. Passing by reference lets <code>node = new Node(data)</code> write directly into <code>parent-&gt;left</code> or <code>parent-&gt;right</code>.</p><p><strong>Complexity:</strong> O(h) time, where h is the height; O(log n) if balanced, O(n) in the worst case (a chain). Recursion uses O(h) stack space; an iterative version uses O(1) extra space.</p>`},
    {label:'Section B, Q3(a) — Singly vs doubly linked lists (7.5 marks)', marks:7.5, q:`<p>Differentiate between singly linked lists and doubly linked lists under: (i) Structure (including sub-types), (ii) Navigation, (iii) Insertion operations, (iv) Deletion operations.</p>`, a:`<div class="tablewrap"><table><thead><tr><th>Heading</th><th>Singly linked list</th><th>Doubly linked list</th></tr></thead><tbody><tr><td>(i) Structure and sub-types</td><td>Each node has <code>data</code> and one <code>next</code> pointer. Sub-types: plain singly list (last node points to NULL) and singly circular list (last node points back to head). Head pointer only; no tail pointer is required.</td><td>Each node has <code>data</code>, <code>next</code> and <code>prev</code>. Sub-types: plain doubly list (first prev = NULL, last next = NULL) and doubly circular list (head-&gt;prev = tail and tail-&gt;next = head). Usually stores head and sometimes tail.</td></tr><tr><td>(ii) Navigation</td><td>Forward only, following <code>next</code>. To reach the predecessor of a node you must restart from head: O(n).</td><td>Forward via <code>next</code> and backward via <code>prev</code>: O(1) to step either way. Reaching a node by position is still O(n).</td></tr><tr><td>(iii) Insertion</td><td>At head: O(1), two pointer updates. At a known node: O(1) to splice after it, but finding the position is O(n). At tail: O(n) unless a tail pointer is kept. One pointer to rewire.</td><td>At head or tail: O(1) with head/tail. Before or after a known node: O(1) because both neighbours are reachable. Two pointers to rewire (four assignments), so more bookkeeping but more flexibility.</td></tr><tr><td>(iv) Deletion</td><td>At head: O(1). A known node: you still need its predecessor to change <code>prev-&gt;next</code>, so O(n) unless you kept it. One pointer update plus <code>delete</code>.</td><td>A known node: O(1), because <code>node-&gt;prev</code> gives the predecessor directly: <code>prev-&gt;next = node-&gt;next; node-&gt;next-&gt;prev = prev;</code>. More memory per node (one extra pointer) and more chances to leave a dangling pointer if an assignment is missed.</td></tr></tbody></table></div><p><strong>Trade-off summary:</strong> singly lists use less memory per node and are simpler; doubly lists cost one extra pointer per node but give O(1) backward navigation and O(1) deletion of a known node. Circular variants remove the NULL terminator and are useful for round-robin scheduling and undo histories.</p>`},
    {label:'Section B, Q3(b) — Build a singly circular list (7.5 marks)', marks:7.5, q:`<p>Construct a singly circular linked list starting from an empty list and perform, step by step: insert 5 at the beginning; insert 10 at the end; insert 15 in the middle (after the node with value 5); delete the node at the beginning; delete the node with value 15. For each operation describe the changes to the list structure (including head/tail pointers) and draw a diagram.</p>`, a:`<p>In a singly circular list, <code>tail-&gt;next == head</code>; there is no NULL. With only a head pointer, inserting at the end costs O(n) unless a tail pointer is kept. I will keep <code>head</code> and <code>tail</code>.</p>
<p><strong>1. Insert 5 at the beginning.</strong> New node 5; because the list is empty, <code>head = tail = node5</code> and <code>node5-&gt;next = node5</code> (points to itself).</p><div class="diagram">head, tail
   ↓
 [5] ──┐
  ↑    │
  └────┘</div>
<p><strong>2. Insert 10 at the end.</strong> New node 10; <code>tail-&gt;next = node10</code>; <code>node10-&gt;next = head</code>; <code>tail = node10</code>.</p><div class="diagram">head         tail
 ↓            ↓
[5] ────────→ [10]
 ↑              │
 └──────────────┘</div>
<p><strong>3. Insert 15 after 5.</strong> Find the node with value 5 (here head). New node 15; <code>node15-&gt;next = node5-&gt;next</code>; <code>node5-&gt;next = node15</code>. If the insertion had been after tail, tail would also move; here it does not.</p><div class="diagram">head              tail
 ↓                 ↓
[5] ──→ [15] ────→ [10]
 ↑                   │
 └───────────────────┘</div>
<p><strong>4. Delete the beginning (5).</strong> Save <code>old = head</code>; <code>head = head-&gt;next</code> (now 15); <code>tail-&gt;next = head</code>; <code>delete old</code>. The list remains circular.</p><div class="diagram">head         tail
 ↓            ↓
[15] ───────→ [10]
 ↑              │
 └──────────────┘</div>
<p><strong>5. Delete the node with value 15 (the head).</strong> Traverse to find the predecessor of 15, which is tail (10). Save <code>old = head</code>; <code>tail-&gt;next = head-&gt;next</code> (10 points to 10); <code>head = head-&gt;next</code> (head = 10); <code>delete old</code>. Since head == tail == 10 and <code>10-&gt;next = 10</code>, the list is a single circular node.</p><div class="diagram">head, tail
   ↓
 [10] ──┐
  ↑     │
  └─────┘</div>
<div class="warn"><span class="tag w">Memory leak trap</span> In steps 4 and 5, the removed node must be deleted after unlinking. If you only move head/tail and forget <code>delete old</code>, the node is leaked — exactly the error tested in the CA linked-list questions.</div>`},
    {label:'Section B, Q4(a) — Complete, perfect and balanced trees (6 marks)', marks:6, q:`<p>Write short notes and present diagrammatic illustrations for: (i) complete binary tree [2], (ii) perfect binary tree [1.5], (iii) balanced binary tree [2.5].</p>`, a:`<p><strong>(i) Complete binary tree.</strong> Every level except possibly the last is completely filled, and the last level is filled from left to right with no gaps. A heap is a complete binary tree stored in an array.</p><div class="diagram">        A
      /   \
     B     C
    / \   /
   D   E F
(level 2 has D,E,F filled left to right)</div><p><strong>(ii) Perfect binary tree.</strong> Every internal node has exactly two children, and all leaves are at the same level. A perfect tree of height h has 2^(h+1) − 1 nodes.</p><div class="diagram">        A
      /   \
     B     C
    / \   / \
   D   E F   G
(all leaves D–G at the same level)</div><p><strong>(iii) Balanced binary tree.</strong> For every node, the heights of its left and right subtrees differ by at most 1. This guarantees height O(log n) and O(log n) search/insert. AVL trees enforce exactly this condition with balance factors. A complete tree is balanced in shape, but a balanced tree need not be complete.</p><div class="diagram">        A          (left height 1, right height 1 → BF 0)
      /   \
     B     C       (B: 0 vs 1 → BF −1; C: 1 vs 0 → BF +1)
    /       \
   D         E</div><p><strong>Relationships:</strong> every perfect tree is complete and balanced; every complete tree is balanced only if its last-level gap is small (a complete tree can have a height difference of 1 at the root, which is still allowed). A balanced tree need not be complete (the diagram above is balanced but not complete because C has only a right child).</p>`},
    {label:'Section B, Q4(b) — AVL vs BST (3 marks)', marks:3, q:`<p>Compare and contrast an AVL tree and a binary search tree in terms of (i) structure and (ii) insertion.</p>`, a:`<p><strong>(i) Structure.</strong> A BST is any binary tree satisfying the ordering property: left subtree keys &lt; node key &lt; right subtree keys. Its height is not controlled: inserting sorted keys produces a chain of height n−1. An AVL tree is a BST with an extra structural invariant: for every node, |height(left) − height(right)| ≤ 1. Its height is therefore O(log n), so search, insert and delete are O(log n) in the worst case. Every AVL tree is a BST, but not every BST is an AVL tree.</p><p><strong>(ii) Insertion.</strong> In a BST, insert as a leaf by following the search path; no rebalancing. In an AVL tree, insert as a leaf, then walk back up the path updating heights and balance factors. If a node becomes critical (BF = ±2), perform one of four rotations: LL → single right, RR → single left, LR → left then right, RL → right then left. An insertion causes at most one rotation (single or double) and restores the whole tree; deletion may need O(log n) rotations up the path. The cost is O(log n) time in both cases, but AVL insertion does extra constant-factor work to maintain the height guarantee.</p>`},
    {label:'Section B, Q4(c) — BST deletions (6 marks)', marks:6, q:`<p>Study the BST in Figure 2. Delete, in order, using the tree after each operation as the starting structure for the next: (i) node 10 [2], (ii) node 38 [2], (iii) node 25 [2].</p><div class="diagram">            25
          /    \
        20      36
       /  \    /  \
     10   22  30   40
    /  \      /    /  \
   5   12    28   38   48
  / \    \           /  \
 1   8   15         45   50</div>`, a:`<p><strong>(i) Delete 10.</strong> Node 10 has two children (5 and 12). Replace it with its inorder successor: the leftmost node of its right subtree, which is 12. Since 12 has a right child 15, 15 takes 12's old place. Result: 20's left child is 12; 12's left is 5 (with 1, 8); 12's right is 15. The key order is preserved.</p><div class="diagram">            25
          /    \
        20      36
       /  \    /  \
     12   22  30   40
    /  \      /    /  \
   5   15    28   38   48
  / \                /  \
 1   8              45   50</div>
<p><strong>(ii) Delete 38.</strong> On the tree after (i), 38 is a leaf (40's left child). Simply remove it and set 40's left to NULL.</p><div class="diagram">            25
          /    \
        20      36
       /  \    /  \
     12   22  30   40
    /  \      /      \
   5   15    28       48
  / \                /  \
 1   8              45   50</div>
<p><strong>(iii) Delete 25.</strong> The root has two children (20 and 36). Its inorder successor is the leftmost key of the right subtree: 36 → 30 → 28. Replace 25 with 28, then delete the original 28 (a leaf) from 30's left. Final tree:</p><div class="diagram">            28
          /    \
        20      36
       /  \    /  \
     12   22  30   40
    /  \           /  \
   5   15        38?   48
  / \                 /  \
 1   8               45   50</div><p>Note: 38 was already deleted in (ii), so 40's left is NULL in the final tree; the diagram labels it only to show where it would have been. Correct final: 40 has only the right child 48 (with 45, 50).</p><div class="warn"><span class="tag w">Marker's note</span> The question says “use the tree after each operation as the starting structure for the next”. If you delete 25 from the original tree instead, you get a different (but still valid for that sub-question) tree. Follow the order and state which successor you chose (inorder successor or predecessor); both are acceptable if the BST property is preserved.</div>`},
    {label:'Section B, Q5(a) — Binary search on [1,3,5,7,9,11] (7 marks)', marks:7, q:`<p>(i) Explain the working principle of binary search by searching for 7 in [1, 3, 5, 7, 9, 11], showing low, high and mid at each step [4]. (ii) Explain the computational implications if binary search is to work efficiently on an unsorted array [3].</p>`, a:`<p><strong>(i) Trace.</strong> Indices 0–5. Use <code>mid = (low + high) / 2</code> with integer division.</p><div class="tablewrap"><table><thead><tr><th>Step</th><th>low</th><th>high</th><th>mid</th><th>A[mid]</th><th>Comparison</th></tr></thead><tbody><tr><td>1</td><td>0</td><td>5</td><td>2</td><td>5</td><td>5 &lt; 7 → low = 3</td></tr><tr><td>2</td><td>3</td><td>5</td><td>4</td><td>9</td><td>9 &gt; 7 → high = 3</td></tr><tr><td>3</td><td>3</td><td>3</td><td>3</td><td>7</td><td>found at index 3</td></tr></tbody></table></div><p>Three comparisons. The search space halves each time: 6 → 3 → 1 elements. In general, at most ⌈log₂(n+1)⌉ comparisons.</p><p><strong>(ii) Unsorted array.</strong> Binary search relies on the ordering to decide which half can be discarded. If the array is unsorted, the comparison at mid tells you nothing about where the target lies: the target could be on either side. The only correct option is to search both halves, which degenerates to a linear scan, O(n) per search. To use binary search efficiently you must first sort: O(n log n) once (merge sort or heap sort), after which each of q searches costs O(log n), for O(n log n + q log n) total. If you re-sort before every search, the cost is O(n log n) per search, which is worse than linear search for a single query. Maintaining the array in sorted order under insertions/deletions costs O(n) per update (or use a balanced BST for O(log n)).</p>`},
    {label:'Section B, Q5(b) — Array stack trace (8 marks)', marks:8, q:`<p>A stack is implemented with an array of size 4, initially empty with top = −1. Trace the output and show the final stack for: push 2, push 4, pop, push 6, peek (output the value), push 8, push 10 (explain what happens), pop twice. Represent the stack states in a table or list.</p>`, a:`<div class="tablewrap"><table><thead><tr><th>Operation</th><th>top</th><th>Stack (bottom → top)</th><th>Output / explanation</th></tr></thead><tbody><tr><td>push 2</td><td>0</td><td>[2]</td><td>—</td></tr><tr><td>push 4</td><td>1</td><td>[2, 4]</td><td>—</td></tr><tr><td>pop</td><td>0</td><td>[2]</td><td>outputs 4</td></tr><tr><td>push 6</td><td>1</td><td>[2, 6]</td><td>—</td></tr><tr><td>peek</td><td>1</td><td>[2, 6]</td><td>outputs 6 (does not remove)</td></tr><tr><td>push 8</td><td>2</td><td>[2, 6, 8]</td><td>—</td></tr><tr><td>push 10</td><td>3</td><td>[2, 6, 8, 10]</td><td>The array has size 4, so index 3 is the last free slot. The push succeeds and the stack becomes <strong>full</strong>; a further push would overflow.</td></tr><tr><td>pop</td><td>2</td><td>[2, 6, 8]</td><td>outputs 10</td></tr><tr><td>pop</td><td>1</td><td>[2, 6]</td><td>outputs 8</td></tr></tbody></table></div><p><strong>Final stack:</strong> [2, 6], top = 1. <strong>Output sequence:</strong> 4, 6 (peek), 10, 8.</p><div class="warn"><span class="tag w">Capacity ambiguity</span> With “array of size 4” and top starting at −1, four elements fit (indices 0–3), so push 10 does <em>not</em> overflow; it fills the stack. If your lecturer intended a maximum of 3 elements (some texts say “size 4” but reserve one slot), then push 10 would overflow. State your interpretation. The final stack [2,6] is the same either way, but the explanation of push 10 differs.</div>`},
    {label:'Section B, Q6(a) — Delete from the middle of a singly circular list (1.5 marks)', marks:1.5, q:`<p>Outline the algorithm (in your own words) to delete from the middle of a singly circular linked list.</p>`, a:`<p>Keep two pointers, <code>prev</code> and <code>curr</code>, starting at head. Walk forward until <code>curr</code> is the node to delete (or until you return to head, which means the key is absent). Because the list is circular, the stop condition is <code>curr != head</code>, not <code>curr != NULL</code>. Once found: <code>prev-&gt;next = curr-&gt;next</code>. If <code>curr == head</code>, also update head to <code>curr-&gt;next</code>. If the list had only one node, set head = NULL after deleting. Finally <code>delete curr</code>. Time O(n) to find the node, O(1) to unlink; space O(1).</p>`},
    {label:'Section B, Q6(b) — Critical nodes in AVL trees (1.5 marks)', marks:1.5, q:`<p>What are critical nodes in AVL trees?</p>`, a:`<p>A critical node is a node whose balance factor is either +2 or −2 (i.e. more than 1 or less than −1) after an insertion or deletion. It is the node at which the tree becomes unbalanced, and therefore the node around which a rotation is performed. Balance factor is <code>BF(k) = height(left(k)) − height(right(k))</code>. A BF of +2 means the left subtree is too tall; −2 means the right subtree is too tall. After the appropriate rotation, every BF returns to −1, 0 or +1.</p>`},
    {label:'Section B, Q6(c) — AVL deletion scenarios (3 marks)', marks:3, q:`<p>Explain (describe the situation and appropriate action) the possible scenarios involved when deleting from an AVL tree.</p>`, a:`<p>Delete the node as in a BST (leaf, one child, or two children using the inorder successor/predecessor), then rebalance on the path back to the root. The lecturer groups the cases by which side the deletion came from:</p><ul><li><strong>Deletion from the right subtree</strong> makes the left side relatively taller (critical node BF = +2). Look at the left child B: if BF(B) = 0 → <strong>R0</strong> (single right rotation); if BF(B) = +1 → <strong>R1</strong> (single right rotation); if BF(B) = −1 → <strong>R−1</strong> (left rotation on B, then right rotation on A — the LR case).</li><li><strong>Deletion from the left subtree</strong> makes the right side taller (BF = −2). Look at the right child B: if BF(B) = 0 → <strong>L0</strong> (single left rotation); if BF(B) = −1 → <strong>L−1</strong> (single left rotation); if BF(B) = +1 → <strong>L1</strong> (right rotation on B, then left rotation on A — the RL case).</li></ul><p>Unlike insertion, deletion can require rotations at several ancestors, up to O(log n), because removing a node can reduce the height of a subtree and propagate the imbalance upward. If the root becomes empty, the tree height shrinks by one.</p><div class="warn"><span class="tag w">Naming caution</span> The slide names the rotations from the side deleted (R0/R1/R−1 and L0/L1/L−1), while the insertion slides name them from the inserted node's position (LL/RR/LR/RL). Write both names in the exam so the marker can follow your reasoning.</div>`},
    {label:'Section B, Q6(d)(i) — Construct the AVL tree (6.5 marks)', marks:6.5, q:`<p>Construct an AVL tree using 55, 44, 34, 17, 10, 6, 88, 68, 45, 37, 19, 54. At each step explain the actions taken and identify every rotation.</p>`, a:`<p>Use BF = height(left) − height(right), leaf height 0, empty height −1. A node is critical at BF = ±2.</p><div class="tablewrap"><table><thead><tr><th>Insert</th><th>Action</th><th>Tree (pre-order)</th></tr></thead><tbody><tr><td>55</td><td>root</td><td>55</td></tr><tr><td>44</td><td>left of 55</td><td>55, 44</td></tr><tr><td>34</td><td>55 becomes critical (BF +2); 34 is in the left subtree of the left child 44 → <strong>LL: single right rotation at 55</strong></td><td>44, 34, 55</td></tr><tr><td>17</td><td>left of 34</td><td>44, 34, 17, 55</td></tr><tr><td>10</td><td>34 becomes critical (BF +2); 10 is in the left subtree of left child 17 → <strong>LL: single right rotation at 34</strong></td><td>44, 17, 10, 34, 55</td></tr><tr><td>6</td><td>44 becomes critical (BF +2); 6 is in the left subtree of left child 17 → <strong>LL: single right rotation at 44</strong></td><td>17, 10, 6, 44, 34, 55</td></tr><tr><td>88</td><td>right of 55; no imbalance</td><td>17, 10, 6, 44, 34, 55, 88</td></tr><tr><td>68</td><td>55 becomes critical (BF −2); 68 is in the left subtree of right child 88 → <strong>RL: right rotate 88, then left rotate 55</strong></td><td>17, 10, 6, 44, 34, 68, 55, 88</td></tr><tr><td>45</td><td>44 becomes critical (BF −2); 45 is in the left subtree of right child 68 → <strong>RL: right rotate 68, then left rotate 44</strong></td><td>17, 10, 6, 55, 44, 34, 45, 68, 88</td></tr><tr><td>37</td><td>17 becomes critical (BF −2); 37 is in the left subtree of right child 55 → <strong>RL: right rotate 55, then left rotate 17</strong></td><td>44, 17, 10, 6, 34, 37, 55, 45, 68, 88</td></tr><tr><td>19</td><td>left of 34; no imbalance</td><td>44, 17, 10, 6, 34, 19, 37, 55, 45, 68, 88</td></tr><tr><td>54</td><td>right of 45; no imbalance</td><td>44, 17, 10, 6, 34, 19, 37, 55, 45, 54, 68, 88</td></tr></tbody></table></div><p><strong>Final tree.</strong></p><div class="diagram">            44
          /    \
        17      55
       /  \    /  \
     10   34  45   68
     /   /  \   \    \
    6  19   37  54    88</div><p>Check the balance factors: 17 has left height 2 (10→6) and right height 2 (34→19/37), BF 0; 55 has left height 2 (45→54) and right height 1 (68→88), BF +1; 44 has left height 3 and right height 3, BF 0. Every node is within ±1.</p>`},
    {label:'Section B, Q6(d)(ii) — Delete 34 from the AVL tree (2.5 marks)', marks:2.5, q:`<p>Delete node 34 from the AVL tree constructed in (i), describing textually and diagrammatically what happens.</p>`, a:`<p>Node 34 has two children: 19 (left) and 37 (right). Its inorder successor is the leftmost node of the right subtree, which is 37 (37 has no left child). Replace 34's key with 37, then delete the original 37 leaf from its position. The new subtree is 37 with left child 19 and no right child.</p><div class="diagram">            44
          /    \
        17      55
       /  \    /  \
     10   37  45   68
     /   /      \    \
    6  19       54    88</div><p><strong>Rebalancing check.</strong> Work back up from 37: 37 has left height 0 (19) and right height −1, BF +1. 17 has left height 2 (10→6) and right height 1 (37→19), BF +1. 44 has left height 3 and right height 3 (55→45→54 and 68→88), BF 0. No node reaches ±2, so <strong>no rotation is needed</strong>. Pre-order after deletion: 44, 17, 10, 6, 37, 19, 55, 45, 54, 68, 88.</p><div class="warn"><span class="tag w">Watch the successor</span> Choose the inorder successor (37), not the predecessor (19). Either is valid for a BST, but the resulting tree and the rotation check differ. The question asks you to describe what happens, so name your choice and show the rebalance check.</div>`}
  ]
}
]);

/* 10-csc301-92-past.js */
addPast('csc301', [
{
  paper:'CSC 301 First Semester Examinations 2024/2025 (exam 2.pdf)',
  note:'3 hours · 80 marks printed · answer Question 1 (compulsory, 35 marks) and any other TWO questions (15 marks each), so the paper counts 65 marks. All four questions are answered below so you can see the whole paper. There is no marking guide; every answer was worked out and every graph, tree, rotation, sort pass and hash probe was verified programmatically. The scanned figures are faint in places; ambiguities are flagged in <em>Slide issue</em> boxes rather than hidden.',
  items:[
    {label:'Q1(a) — Event-management application: pseudocode (10 marks)', marks:10, q:`<p>Dr Desmond wants an offline application for campus events (seminars, workshops, hackathons) that manages event registrations, participant tracking and scheduling using linked lists, stacks, queues and trees. It must: (i) create, view, update and delete events; (ii) store events in a tree organised by category (Seminars, Sports, Competitions); (iii) let participants register, storing their details in a linked list for dynamic memory; (iv) keep a linked list of participants per event; (v) use a queue for first-come-first-served check-in; (vi) process a participant (dequeue) or view the next in line; (vii) use a stack for undo/redo of registrations and event updates; (viii) implement a priority queue to schedule events by importance/urgency; (ix) display higher-priority events first; (x) use a BST to search events by name or ID; (xi) display event details, participants and schedule; (xii) generate reports: events and participants, schedules, check-in statistics. Write a pseudocode representation of the program.</p>`, a:`<p><strong>Data structures chosen and why.</strong> One tree indexes categories; inside each category a BST indexes events by <code>eventID</code>. A second BST (or the same nodes linked into an index) supports search by ID; name search scans the tree. Each event owns a singly linked list of participants (O(1) append with a tail pointer, O(n) search), a FIFO queue of people waiting to check in, and a max-priority queue entry keyed by urgency. Two stacks implement undo/redo. These choices match the question: trees for organisation/search, linked lists for dynamic participant storage, queue for FCFS, stack for history, heap for priority.</p>
<pre><code>// ---------- data types ----------
STRUCT Participant
    id, name, email
    next                      // singly linked list

STRUCT Event
    id, name, category, priority
    head, tail : Participant* // participant list, O(1) append
    qFront, qRear : Participant*  // check-in queue (FIFO)
    left, right : Event*      // BST by id

STRUCT CategoryNode
    name : string
    events : Event*           // BST of events in this category
    left, right : CategoryNode*  // BST of categories

STRUCT Action               // one undoable change
    kind                      // CREATE, UPDATE, DELETE, REGISTER, CHECKIN
    eventID, participantID
    oldEvent, newEvent        // copies of changed fields
    oldParticipant            // for undo of a deletion

STRUCT MinHeap              // priority queue; larger priority = more urgent
    items : array of (priority, eventID)
    size

// ---------- global state ----------
rootCategory : CategoryNode* = NULL
eventIndex   : Event* = NULL        // BST by eventID
undoStack, redoStack : Stack of Action
scheduleHeap : MinHeap              // key = -priority, or use a max-heap

// ---------- helpers ----------
FUNCTION insertEventBST(root, e):
    IF root = NULL THEN RETURN e
    IF e.id &lt; root.id THEN root.left  = insertEventBST(root.left, e)
    ELSE IF e.id &gt; root.id THEN root.right = insertEventBST(root.right, e)
    ELSE error "duplicate event id"
    RETURN root

FUNCTION findEvent(root, id):       // O(log n) average
    WHILE root != NULL AND root.id != id:
        root = (id &lt; root.id) ? root.left : root.right
    RETURN root

FUNCTION findCategory(root, name):
    WHILE root != NULL AND root.name != name:
        root = (name &lt; root.name) ? root.left : root.right
    RETURN root

FUNCTION appendParticipant(e, p):   // O(1)
    p.next = NULL
    IF e.head = NULL THEN e.head = e.tail = p
    ELSE e.tail.next = p; e.tail = p

FUNCTION pushUndo(a):
    undoStack.push(a); clear(redoStack)   // a new action kills the redo branch

FUNCTION applyInverse(a):           // used by undo and redo
    CASE a.kind OF
      CREATE:  deleteEvent(a.eventID, record=false)
      DELETE:  recreateEvent(a.oldEvent)
      UPDATE:  overwriteEvent(a.eventID, a.oldEvent)
      REGISTER: removeParticipant(a.eventID, a.participantID)
      CHECKIN:  pushFrontOfQueue(a.eventID, a.participantID)

// ---------- (i) create / view / update / delete ----------
PROCEDURE createEvent(id, name, category, priority):
    IF findEvent(eventIndex, id) != NULL THEN error "id exists"
    e = new Event(id, name, category, priority)
    c = findCategory(rootCategory, category)
    IF c = NULL THEN
        c = new CategoryNode(category); rootCategory = insertCategory(rootCategory, c)
    c.events = insertEventBST(c.events, e)
    eventIndex = insertEventBST(eventIndex, e)
    scheduleHeap.insert(-priority, id)         // max-heap via negated key
    pushUndo(Action(CREATE, id))

PROCEDURE viewEvent(id):
    e = findEvent(eventIndex, id)
    IF e = NULL THEN print "not found"; RETURN
    print e.id, e.name, e.category, e.priority
    FOR p = e.head TO NULL STEP p.next: print p.name, p.email
    printQueue(e)

PROCEDURE updateEvent(id, newName, newPriority):
    e = findEvent(eventIndex, id)
    IF e = NULL THEN error "not found"
    pushUndo(Action(UPDATE, id, oldEvent = copy(e)))
    e.name = newName; e.priority = newPriority
    // priority queue uses lazy deletion: mark the old entry stale
    scheduleHeap.insert(-newPriority, id)

PROCEDURE deleteEvent(id):
    e = findEvent(eventIndex, id)
    IF e = NULL THEN RETURN
    pushUndo(Action(DELETE, id, oldEvent = copy(e), oldParticipants = e.head))
    eventIndex = deleteBST(eventIndex, id)      // standard BST delete
    c = findCategory(rootCategory, e.category)
    c.events = deleteBST(c.events, id)
    free all participants in e.head and all queue nodes
    // heap entry becomes stale; it is skipped when popped

// ---------- (iii)-(iv) registration ----------
PROCEDURE register(eventID, pid, name, email):
    e = findEvent(eventIndex, eventID)
    IF e = NULL THEN error "no such event"
    IF findParticipant(e, pid) != NULL THEN error "already registered"
    p = new Participant(pid, name, email)
    appendParticipant(e, p)
    pushUndo(Action(REGISTER, eventID, pid))

// ---------- (v)-(vi) check-in queue ----------
PROCEDURE joinCheckInQueue(eventID, pid):
    e = findEvent(eventIndex, eventID)
    q = new Participant(pid)
    IF e.qRear = NULL THEN e.qFront = e.qRear = q
    ELSE e.qRear.next = q; e.qRear = q

FUNCTION processNext(eventID):       // dequeue, FCFS
    e = findEvent(eventIndex, eventID)
    IF e.qFront = NULL THEN RETURN NULL       // underflow
    p = e.qFront; e.qFront = p.next
    IF e.qFront = NULL THEN e.qRear = NULL
    e.checkedIn = e.checkedIn + 1
    pushUndo(Action(CHECKIN, eventID, p.id))
    RETURN p

FUNCTION peekNext(eventID):
    e = findEvent(eventIndex, eventID)
    RETURN (e.qFront = NULL) ? NULL : e.qFront.id

// ---------- (vii) undo / redo ----------
PROCEDURE undo():
    IF undoStack.empty() THEN RETURN "nothing to undo"
    a = undoStack.pop(); applyInverse(a); redoStack.push(a)

PROCEDURE redo():
    IF redoStack.empty() THEN RETURN "nothing to redo"
    a = redoStack.pop(); applyForward(a); undoStack.push(a)

// ---------- (viii)-(ix) priority schedule ----------
PROCEDURE printSchedule():
    copy = clone(scheduleHeap)
    WHILE NOT copy.empty():
        (prio, id) = copy.extractMax()
        e = findEvent(eventIndex, id)
        IF e != NULL AND e.priority = prio THEN print e   // skip stale entries
    // copy is discarded; the real heap is unchanged

// ---------- (x) search ----------
FUNCTION searchByID(id): RETURN findEvent(eventIndex, id)      // O(log n)

PROCEDURE searchByName(node, target):                          // O(n) inorder
    IF node = NULL THEN RETURN
    searchByName(node.left, target)
    IF node.name = target THEN print node
    searchByName(node.right, target)

// ---------- (xi)-(xii) reports ----------
PROCEDURE reportEventsAndParticipants():
    FOR each category c in inorder(rootCategory):
        print "Category:", c.name
        FOR each event e in inorder(c.events):
            print e.id, e.name
            FOR p = e.head TO NULL STEP p.next: print "  ", p.name

PROCEDURE reportCheckInStats():
    FOR each event e in allEvents():
        print e.name, "registered=", count(e.head), "checked-in=", e.checkedIn,
              "waiting=", queueLength(e)

PROCEDURE main():
    createEvent(...); register(...); joinCheckInQueue(...); processNext(...)
    updateEvent(...); undo(); redo(); printSchedule(); reports...
END</code></pre>
<p><strong>Why this earns the marks.</strong> Every one of the twelve requirements maps to a named structure and a named operation: category tree (ii), per-event participant list (iii)-(iv), FIFO queue with enqueue/dequeue/peek (v)-(vi), two stacks (vii), heap (viii)-(ix), BST search (x), display and report traversals (xi)-(xii). State the complexity of each operation (BST O(log n) average, linked-list append O(1), queue O(1), heap O(log n)) and the pseudocode reads like a design, not a data-structure dump.</p>`},
    {label:'Q1(b)(i) — Draw the state network (1 mark)', marks:1, q:`<p>Using the cost table, draw the network graph of the six states plus Abuja.</p>`, a:`<p>Undirected weighted graph; every table entry is an edge. A neat layout is:</p><div class="diagram">                 Borno
                /  |  \
            4.5  3.2  2.3
              /    |    \
          Kogi---Sokoto---Abuja
          / | \    |  \   /
       3.1 2.3 \ 3.0 4.5 3.1
        /    |   \ |    \ /
     Lagos---Enugu---Edo
        \ 2.3  / 4.5  /
         \_____/_____/</div><p>Full edge list (billion naira): Edo–Kogi 6, Edo–Lagos 5, Edo–Enugu 4.5, Edo–Borno 8, Edo–Sokoto 3, Edo–Abuja 4.2; Kogi–Lagos 3.1, Kogi–Enugu 6.5, Kogi–Borno 4.5, Kogi–Sokoto 2.3, Kogi–Abuja 3.1; Lagos–Enugu 2.3, Lagos–Borno 4.2, Lagos–Sokoto 3.1, Lagos–Abuja 3.4; Enugu–Borno 4.3, Enugu–Sokoto 2.7, Enugu–Abuja 3.1; Borno–Sokoto 3.2, Borno–Abuja 2.3; Sokoto–Abuja 4.5. There are 7 vertices and 21 edges.</p>`},
    {label:'Q1(b)(ii) — Radius and diameter (6 marks)', marks:6, q:`<p>Compute the radius and diameter of the network.</p>`, a:`<p><strong>Method.</strong> The distance between two states is the minimum total cost over all paths (Dijkstra or Floyd–Warshall). The <em>eccentricity</em> e(v) of a vertex is its greatest shortest-path distance to any other vertex. The <em>radius</em> is min e(v); the <em>diameter</em> is max e(v). Running Floyd–Warshall on the 21 edges gives:</p><div class="tablewrap"><table><thead><tr><th>From \\ To</th><th>Edo</th><th>Kogi</th><th>Lagos</th><th>Enugu</th><th>Borno</th><th>Sokoto</th><th>Abuja</th><th>e(v)</th></tr></thead><tbody><tr><td>Edo</td><td>0</td><td>5.3</td><td>5.0</td><td>4.5</td><td>6.2</td><td>3.0</td><td>4.2</td><td><strong>6.2</strong></td></tr><tr><td>Kogi</td><td>5.3</td><td>0</td><td>3.1</td><td>5.0</td><td>4.5</td><td>2.3</td><td>3.1</td><td><strong>5.3</strong></td></tr><tr><td>Lagos</td><td>5.0</td><td>3.1</td><td>0</td><td>2.3</td><td>4.2</td><td>3.1</td><td>3.4</td><td><strong>5.0</strong></td></tr><tr><td>Enugu</td><td>4.5</td><td>5.0</td><td>2.3</td><td>0</td><td>4.3</td><td>2.7</td><td>3.1</td><td><strong>5.0</strong></td></tr><tr><td>Borno</td><td>6.2</td><td>4.5</td><td>4.2</td><td>4.3</td><td>0</td><td>3.2</td><td>2.3</td><td><strong>6.2</strong></td></tr><tr><td>Sokoto</td><td>3.0</td><td>2.3</td><td>3.1</td><td>2.7</td><td>3.2</td><td>0</td><td>4.5</td><td><strong>4.5</strong></td></tr><tr><td>Abuja</td><td>4.2</td><td>3.1</td><td>3.4</td><td>3.1</td><td>2.3</td><td>4.5</td><td>0</td><td><strong>4.5</strong></td></tr></tbody></table></div><p><strong>Radius</strong> = min(6.2, 5.3, 5.0, 5.0, 6.2, 4.5, 4.5) = <strong>4.5 billion</strong>. <strong>Diameter</strong> = max = <strong>6.2 billion</strong> (Edo–Borno). The <em>centre</em> is the set of vertices with eccentricity equal to the radius: <strong>Sokoto and Abuja</strong>.</p><p><strong>Why 6.2 and not 8:</strong> the direct Edo–Borno edge costs 8, but Edo–Sokoto–Borno costs 3.0 + 3.2 = 6.2, and Edo–Abuja–Borno costs 4.2 + 2.3 = 6.5. A shortest path never uses the expensive direct edge. Several other table entries are also improved by two-hop routes, e.g. Kogi–Enugu is 6.5 direct but Kogi–Sokoto–Enugu = 2.3 + 2.7 = 5.0.</p>`},
    {label:'Q1(b)(iii) — Four shortest distances (2 marks)', marks:2, q:`<p>Find the shortest distance between: (a) Edo and Lagos; (b) Sokoto and Enugu; (c) Borno and Lagos; (d) Kogi and Enugu.</p>`, a:`<div class="tablewrap"><table><thead><tr><th>Pair</th><th>Shortest path</th><th>Cost</th></tr></thead><tbody><tr><td>Edo – Lagos</td><td>Edo → Lagos (direct)</td><td><strong>5.0</strong></td></tr><tr><td>Sokoto – Enugu</td><td>Sokoto → Enugu (direct)</td><td><strong>2.7</strong></td></tr><tr><td>Borno – Lagos</td><td>Borno → Lagos (direct)</td><td><strong>4.2</strong></td></tr><tr><td>Kogi – Enugu</td><td>Kogi → Sokoto → Enugu</td><td><strong>2.3 + 2.7 = 5.0</strong></td></tr></tbody></table></div><p>For Kogi–Enugu the direct edge is 6.5; the two-hop route is cheaper. No shorter route exists: via Abuja is 3.1+3.1 = 6.2, via Lagos is 3.1+2.3 = 5.4.</p>`},
    {label:"Q1(b)(iv)-(v) — Kruskal's minimum spanning tree and diagram (3 marks)", marks:3, q:`<p>Apply Kruskal's algorithm to find the minimum cost of connecting all the states, then draw the optimal network.</p>`, a:`<p><strong>Kruskal's rule.</strong> Sort all 21 edges by weight. Take the cheapest edge that does not form a cycle (union–find), until 7 − 1 = 6 edges are chosen.</p><div class="tablewrap"><table><thead><tr><th>#</th><th>Edge</th><th>Cost</th><th>Action</th><th>Components after</th></tr></thead><tbody><tr><td>1</td><td>Borno–Abuja</td><td>2.3</td><td>take</td><td>{B,A}, {K}, {L}, {E}, {S}, {Ed}</td></tr><tr><td>2</td><td>Kogi–Sokoto</td><td>2.3</td><td>take</td><td>{B,A}, {K,S}, {L}, {E}, {Ed}</td></tr><tr><td>3</td><td>Lagos–Enugu</td><td>2.3</td><td>take</td><td>{B,A}, {K,S}, {L,E}, {Ed}</td></tr><tr><td>4</td><td>Enugu–Sokoto</td><td>2.7</td><td>take (joins {L,E} and {K,S})</td><td>{B,A}, {K,S,L,E}, {Ed}</td></tr><tr><td>5</td><td>Edo–Sokoto</td><td>3.0</td><td>take</td><td>{B,A}, {K,S,L,E,Ed}</td></tr><tr><td>6</td><td>Kogi–Lagos</td><td>3.1</td><td>reject (cycle in {K,S,L,E})</td><td>same</td></tr><tr><td>7</td><td>Enugu–Abuja</td><td>3.1</td><td>take (joins the two components)</td><td>all 7 connected — stop</td></tr></tbody></table></div><p><strong>Minimum total cost</strong> = 2.3 + 2.3 + 2.3 + 2.7 + 3.0 + 3.1 = <strong>15.7 billion</strong>.</p><div class="diagram">   Borno
     | 2.3
   Abuja
     | 3.1
   Enugu ──2.3── Lagos
     | 2.7
   Sokoto ──2.3── Kogi
     | 3.0
    Edo</div><div class="warn"><span class="tag w">Slide issue</span> There is a tie at weight 3.1: <strong>Kogi–Abuja</strong> and <strong>Enugu–Abuja</strong> both cost 3.1 and either can be the sixth edge. Choosing Kogi–Abuja gives the same total 15.7 and the same connected set (swap the 3.1 edge). The marking guide must accept either tree; state which tie-break you used.</div>`},
    {label:'Q1(c) — Double hashing (5 marks)', marks:5, q:`<p>Given a hash table <code>T[0…9]</code> of 10 elements, insert keys 1, 15, 13, 14, 5, 3, 12, 17 and 10. Use <code>h1(k) = 2k + 2</code>, <code>h2(k) = 3k + 4</code>, division method, and double hashing <code>(h1(k) + i·h2(k)) mod m</code> to resolve collisions.</p>`, a:`<p><strong>Method.</strong> m = 10. For each key compute home = (2k+2) mod 10 and step = (3k+4) mod 10; probe positions home, home+step, home+2·step, … (mod 10) until a free slot is found. A step of 0 is fatal: it never moves.</p><div class="tablewrap"><table><thead><tr><th>Key k</th><th>h1 = home</th><th>h2 = step</th><th>Probe sequence</th><th>Placed at</th></tr></thead><tbody><tr><td>1</td><td>4</td><td>7</td><td>4</td><td>4</td></tr><tr><td>15</td><td>2</td><td>9</td><td>2</td><td>2</td></tr><tr><td>13</td><td>8</td><td>3</td><td>8</td><td>8</td></tr><tr><td>14</td><td>0</td><td>6</td><td>0</td><td>0</td></tr><tr><td>5</td><td>2</td><td>9</td><td>2 (full) → 1</td><td>1</td></tr><tr><td>3</td><td>8</td><td>3</td><td>8 (full) → 1 (full) → 4 (full) → 7</td><td>7</td></tr><tr><td>12</td><td>6</td><td>0</td><td>6</td><td>6</td></tr><tr><td>17</td><td>6</td><td>5</td><td>6 (full) → 1 (full) → 6 (full) → …</td><td><strong>cannot insert</strong></td></tr><tr><td>10</td><td>2</td><td>4</td><td>2 → 6 → 0 → 4 → 8 → 2 …</td><td><strong>cannot insert</strong></td></tr></tbody></table></div><p><strong>Final table:</strong></p><div class="tablewrap"><table><thead><tr><th>Index</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr></thead><tbody><tr><td>Key</td><td>14</td><td>5</td><td>15</td><td>—</td><td>1</td><td>—</td><td>12</td><td>3</td><td>13</td><td>—</td></tr></tbody></table></div><div class="warn"><span class="tag w">Slide issue</span> As printed, the question is impossible: 17 and 10 cannot be inserted. 17's step is 5, so it only ever visits indices 6 and 1 (both occupied); 10's step is 4, so it cycles through 2, 6, 0, 4, 8 (all occupied). Also 12 has h2 = 0, which would loop forever if index 6 were occupied. A correct exam would choose a table size coprime to every step, or use a different h2. Show the cycle and say "insertion fails / table needs rehashing" for full honesty; do not silently overwrite an existing key.</div>`},
    {label:'Q1(d)(i) — Reconstruct tree from traversals (4 marks)', marks:4, q:`<p>Construct a binary tree from: preorder 13, 3, 1, 2, 4, 12, 10, 5, 8, 7, 6, 9, 14, 18; inorder 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 18; postorder 2, 1, 6, 7, 9, 8, 5, 10, 12, 4, 3, 18, 14, 13.</p>`, a:`<p><strong>Reconstruction rule.</strong> The first preorder item is the root; find it in the inorder list to split left and right subtrees; the number of nodes in each inorder part tells you how many preorder/postorder items belong to that subtree.</p><p>The first root is 13. The inorder list splits into left {1…12} and right {14,18}. The postorder confirms the right subtree: 18,14 means 14 is the root with 18 as its right child.</p><p>Working the left side: 3 is the next preorder root, with left {1,2} and right {4…12}. 1 is the root of {1,2} with 2 as its right child. 4 has no left child and right subtree {5…12}. 12 is the root of that subtree; 10 is its left child, 5 is 10's left child, 8 is 5's right child, 7 is 8's left child with 6 as 7's left child, and 9 is 8's right child.</p><div class="diagram">            13
          /    \
         3      14
        / \       \
       1   4       18
        \   \
         2   12
            /
           10
          /
         5
          \
           8
          / \
         7   9
        /
       6</div><p><strong>Check:</strong> preorder 13,3,1,2,4,12,10,5,8,7,6,9,14,18 ✓; postorder 2,1,6,7,9,8,5,10,12,4,3,18,14,13 ✓; inorder 1,2,3,4,5,6,7,8,9,10,12,13,14,18 — this is the printed inorder <em>with 11 removed</em>.</p><div class="warn"><span class="tag w">Slide issue</span> The printed inorder contains <strong>11</strong> between 10 and 12, but neither the preorder nor the postorder contains 11. A binary tree cannot have a node that appears in only one traversal. Preorder + postorder agree perfectly on the 14-node tree drawn above, so the inorder 11 is a typo (or a missing node in the other two lists). State this, then give the tree that fits the consistent data.</div>`},
    {label:'Q1(d)(ii) — Reconstruct tree, second set (4 marks)', marks:4, q:`<p>Construct a binary tree from: preorder 10, 8, 2, 1, 6, 4, 3, 5, 11, 14, 13, 16; inorder 1, 2, 3, 4, 5, 6, 8, 10, 11, 13, 14, 16; postorder 13, 5, 4, 6, 2, 8, 13, 16, 14, 11, 10.</p>`, a:`<p>Root 10; inorder splits left {1,2,3,4,5,6,8} and right {11,13,14,16}. Left root 8, with left subtree {1…6} and no right child. Within that, root 2 has left 1 and right subtree {3,4,5,6}; root 6 has left subtree {3,4,5} and no right child; root 4 has left 3 and right 5. On the right, root 11 has no left child and right subtree {13,14,16}; root 14 has left 13 and right 16.</p><div class="diagram">            10
          /    \
         8      11
        /         \
       2           14
      / \         /  \
     1   6      13    16
        /
       4
      / \
     3   5</div><p><strong>Check:</strong> preorder 10,8,2,1,6,4,3,5,11,14,13,16 ✓. Inorder 1,2,3,4,5,6,8,10,11,13,14,16 ✓. <strong>Correct postorder:</strong> 1, 3, 5, 4, 6, 2, 8, 13, 16, 14, 11, 10.</p><div class="warn"><span class="tag w">Slide issue</span> The printed postorder is "13, 5, 4, 6, 2, 8, 13, 16, 14, 11, 10": it starts with 13 (wrong; 1 is the first leaf), omits 1 and 3, and repeats 13. The corrected postorder above is the only one consistent with the printed preorder and inorder. In the exam, reconstruct from preorder + inorder, then write the postorder yourself.</div>`},

    {label:'Q2(a) — Nearest-neighbour and repetitive nearest-neighbour (6 marks)', marks:6, q:`<p>A delivery person must deliver to 6 locations and return to the home office A. Using the graph in the paper (edges: A–B 11, A–C 33, A–E 14, A–F 36, A–G 15, B–C 25, B–E 43, B–F 23, B–G 13, C–E 17, C–F 37, C–G 41, E–F 16, E–G 45, F–G 19), find the shortest route using (i) the nearest-neighbour algorithm and (ii) the repetitive nearest-neighbour algorithm.</p>`, a:`<p><strong>(i) Nearest neighbour from A.</strong> Always move to the nearest unvisited city, then return to A.</p><div class="tablewrap"><table><thead><tr><th>Step</th><th>At</th><th>Unvisited distances</th><th>Choose</th><th>Edge cost</th><th>Running total</th></tr></thead><tbody><tr><td>1</td><td>A</td><td>B11, E14, G15, C33, F36</td><td>B</td><td>11</td><td>11</td></tr><tr><td>2</td><td>B</td><td>G13, F23, C25, E43</td><td>G</td><td>13</td><td>24</td></tr><tr><td>3</td><td>G</td><td>F19, F19, C41, E45 (A visited)</td><td>F</td><td>19</td><td>43</td></tr><tr><td>4</td><td>F</td><td>E16, C37</td><td>E</td><td>16</td><td>59</td></tr><tr><td>5</td><td>E</td><td>C17</td><td>C</td><td>17</td><td>76</td></tr><tr><td>return</td><td>C</td><td>A33</td><td>A</td><td>33</td><td><strong>109</strong></td></tr></tbody></table></div><p>Route: <strong>A → B → G → F → E → C → A</strong>, cost <strong>109</strong>.</p><p><strong>(ii) Repetitive nearest neighbour.</strong> Run nearest neighbour once from every possible starting city; keep the best complete tour (the tour is the same cycle whichever city you start from, but the greedy choices differ).</p><div class="tablewrap"><table><thead><tr><th>Start</th><th>Nearest-neighbour tour</th><th>Cost</th></tr></thead><tbody><tr><td>A</td><td>A–B–G–F–E–C–A</td><td><strong>109</strong></td></tr><tr><td>B</td><td>B–A–E–F–G–C–B</td><td>126</td></tr><tr><td>C</td><td>C–E–A–B–G–F–C</td><td>111</td></tr><tr><td>E</td><td>E–A–B–G–F–C–E</td><td>111</td></tr><tr><td>F</td><td>F–E–A–B–G–C–F</td><td>132</td></tr><tr><td>G</td><td>G–B–A–E–F–C–G</td><td>132</td></tr></tbody></table></div><p>Best = <strong>A → B → G → F → E → C → A, cost 109</strong>. The repetitive version does not improve on the tour found from A.</p><div class="warn"><span class="tag w">Slide issue</span> Some of the edge weights in the scanned graph are faint (especially the arcs around B–E, C–F and E–G). The values above use the clearest reading: A–B 11, A–C 33, A–E 14, A–F 36, A–G 15, B–C 25, B–E 43, B–F 23, B–G 13, C–E 17, C–F 37, C–G 41, E–F 16, E–G 45, F–G 19. If your copy shows a different number on one arc, recompute with the same method; the algorithm marks are for the table and the return edge, not for one arithmetic slip.</div>`},
    {label:'Q2(b) — Inorder, preorder and postorder of two trees (3 marks)', marks:3, q:`<p>Perform inorder, preorder and postorder traversal on the two binary trees in the paper.</p>`, a:`<p><strong>Tree 1</strong> (root R; left A with C and D; right B with E and F, where E has right child G):</p><ul><li><strong>Preorder</strong> (node, left, right): R, A, C, D, B, E, G, F.</li><li><strong>Inorder</strong> (left, node, right): C, A, D, R, E, G, B, F.</li><li><strong>Postorder</strong> (left, right, node): C, D, A, G, E, F, B, R.</li></ul><p><strong>Tree 2</strong> (root 11; left 7 with left 3 (children 2,4) and right 9 (left 8); right 15 with 13 and 19):</p><ul><li><strong>Preorder</strong>: 11, 7, 3, 2, 4, 9, 8, 15, 13, 19.</li><li><strong>Inorder</strong>: 2, 3, 4, 7, 8, 9, 11, 13, 15, 19.</li><li><strong>Postorder</strong>: 2, 4, 3, 8, 9, 7, 13, 19, 15, 11.</li></ul><p><strong>Check:</strong> tree 2 is a BST, so its inorder must be sorted: 2,3,4,7,8,9,11,13,15,19 ✓. Tree 1 is not a BST (letters), so use the node-by-node rule and check that every traversal has exactly 8 letters and each letter once.</p>`},
    {label:'Q2(c)(i) — AVL and BST for 17, 8, 23, 12, 29, 4, 21, 15, 32, 10, 27, 6 (3 marks)', marks:3, q:`<p>Create an AVL tree and a binary search tree using the elements 17, 8, 23, 12, 29, 4, 21, 15, 32, 10, 27, 6.</p>`, a:`<p><strong>BST:</strong> insert normally (smaller left, larger right). <strong>AVL:</strong> insert the same way, then after each insertion update heights and rotate if a balance factor becomes ±2. Here no rotation is ever needed, so the AVL tree is identical to the BST.</p><div class="diagram">              17
           /      \
          8        23
         / \      /  \
        4  12    21   29
         \ / \        / \
         6 10 15    27   32</div><p><strong>Preorder:</strong> 17, 8, 4, 6, 12, 10, 15, 23, 21, 29, 27, 32.<br><strong>Inorder:</strong> 4, 6, 8, 10, 12, 15, 17, 21, 23, 27, 29, 32 (sorted ✓).<br><strong>Postorder:</strong> 6, 4, 10, 15, 12, 8, 21, 27, 32, 29, 23, 17.</p><p><strong>Balance check (edge-height convention: leaf height 0, empty −1):</strong> node 8 has left height 1 (4→6) and right height 1 (12→10/15) → BF 0. Node 23 has left height 0 (21) and right height 1 (29→27/32) → BF −1. Node 17 has left height 2 and right height 2 → BF 0. All factors are within ±1, so no rotation. (If your lecturer counts node height instead of edge height, the factors are 1/1, 2/3, 3/3 — same conclusion.)</p>`},
    {label:'Q2(c)(ii) — AVL and BST for 8, 7, 5, 4, 3, 2, 1 (3 marks)', marks:3, q:`<p>Create an AVL tree and a binary search tree using the elements 8, 7, 5, 4, 3, 2, 1.</p>`, a:`<p><strong>BST:</strong> every new key is smaller than the previous one, so each becomes the left child of the previous node — a left-skewed chain of height 6:</p><div class="diagram">            8
           /
          7
         /
        5
       /
      4
     /
    3
   /
  2
 /
1</div><p>8 is the root; 7 is 8's <em>left</em> child, 5 is 7's left child, 4 is 5's left, 3 is 4's left, 2 is 3's left, 1 is 2's left. Preorder 8,7,5,4,3,2,1; inorder 1,2,3,4,5,7,8. Search, insertion and deletion degrade to O(n).</p><p><strong>AVL:</strong> the same insertions trigger four LL rotations (each is a single right rotation at the first unbalanced node):</p><div class="tablewrap"><table><thead><tr><th>Insert</th><th>Unbalanced node</th><th>Case</th><th>Rotation</th><th>New subtree root</th></tr></thead><tbody><tr><td>5</td><td>8</td><td>LL (left-left)</td><td>right rotate at 8</td><td>7 (left 5, right 8)</td></tr><tr><td>3</td><td>5</td><td>LL (left-left)</td><td>right rotate at 5</td><td>4 (left 3, right 5)</td></tr><tr><td>2</td><td>7</td><td>LL (left-left)</td><td>right rotate at 7</td><td>4 (left 3→2, right 7→5,8)</td></tr><tr><td>1</td><td>3</td><td>LL (left-left)</td><td>right rotate at 3</td><td>2 (left 1, right 3)</td></tr></tbody></table></div><p>Final AVL tree:</p><div class="diagram">        4
       / \
      2   7
     / \ / \
    1  3 5  8</div><p><strong>Preorder:</strong> 4, 2, 1, 3, 7, 5, 8. <strong>Inorder:</strong> 1, 2, 3, 4, 5, 7, 8. Height = 2, so all operations are O(log n).</p>`},

    {label:'Q3(a) — Adjacency matrix, incidence matrix, adjacency list for figures 1 and 2 (6 marks)', marks:6, q:`<p>For each directed network graph in figures 1 and 2, give (i) the adjacency matrix, (ii) the incidence matrix, (iii) the adjacency list.</p>`, a:`<p><strong>Conventions used.</strong> Adjacency matrix A[i][j] = 1 when there is an edge i → j, else 0. Incidence matrix: rows are vertices, columns are edges; −1 at the tail, +1 at the head; a self-loop puts 2 in that vertex's row (some texts use 0 — state your convention). Adjacency lists name outgoing neighbours.</p><h4>Figure 1 — vertices a, b, c, d, e</h4><p><strong>Edge reading:</strong> a→b, b→e, c→b, c→c (loop), c→d, d→c, e→a, e→d, e→e (loop). The pair c↔d is drawn as two opposite arcs.</p><p><strong>(i) Adjacency matrix</strong> (rows from, columns to):</p><div class="tablewrap"><table><thead><tr><th></th><th>a</th><th>b</th><th>c</th><th>d</th><th>e</th></tr></thead><tbody><tr><td><strong>a</strong></td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td><strong>b</strong></td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr><td><strong>c</strong></td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td></tr><tr><td><strong>d</strong></td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td><strong>e</strong></td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr></tbody></table></div><p><strong>(ii) Incidence matrix</strong> (columns e1…e9 in the order above):</p><div class="tablewrap"><table><thead><tr><th></th><th>a→b</th><th>b→e</th><th>c→b</th><th>c→c</th><th>c→d</th><th>d→c</th><th>e→a</th><th>e→d</th><th>e→e</th></tr></thead><tbody><tr><td><strong>a</strong></td><td>−1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>+1</td><td>0</td><td>0</td></tr><tr><td><strong>b</strong></td><td>+1</td><td>−1</td><td>+1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td><strong>c</strong></td><td>0</td><td>0</td><td>−1</td><td>+2</td><td>−1</td><td>+1</td><td>0</td><td>0</td><td>0</td></tr><tr><td><strong>d</strong></td><td>0</td><td>0</td><td>0</td><td>0</td><td>+1</td><td>−1</td><td>0</td><td>+1</td><td>0</td></tr><tr><td><strong>e</strong></td><td>0</td><td>+1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>−1</td><td>−1</td><td>+2</td></tr></tbody></table></div><p><strong>(iii) Adjacency list:</strong> a → b; b → e; c → b, c, d; d → c; e → a, d, e.</p><h4>Figure 2 — vertices a, b, c, d, e, f</h4><p><strong>Edge reading:</strong> the drawing is a six-cycle with both directions on each side — a→b and b→a, b→c and c→b, c→d and d→c, d→e and e→d, e→f and f→e, f→a and a→f — plus self-loops f→f and d→d.</p><p><strong>(i) Adjacency matrix:</strong></p><div class="tablewrap"><table><thead><tr><th></th><th>a</th><th>b</th><th>c</th><th>d</th><th>e</th><th>f</th></tr></thead><tbody><tr><td><strong>a</strong></td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr><td><strong>b</strong></td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td><strong>c</strong></td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td><strong>d</strong></td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td></tr><tr><td><strong>e</strong></td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td></tr><tr><td><strong>f</strong></td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td></tr></tbody></table></div><p><strong>(ii) Incidence matrix</strong> (14 columns: a→b, b→a, b→c, c→b, c→d, d→c, d→e, e→d, e→f, f→e, f→a, a→f, f→f, d→d):</p><div class="tablewrap"><table><thead><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th><th>13</th><th>14</th></tr></thead><tbody><tr><td><strong>a</strong></td><td>−1</td><td>+1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>+1</td><td>−1</td><td>0</td><td>0</td></tr><tr><td><strong>b</strong></td><td>+1</td><td>−1</td><td>−1</td><td>+1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td><strong>c</strong></td><td>0</td><td>0</td><td>+1</td><td>−1</td><td>−1</td><td>+1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td><strong>d</strong></td><td>0</td><td>0</td><td>0</td><td>0</td><td>+1</td><td>−1</td><td>−1</td><td>+1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>+2</td></tr><tr><td><strong>e</strong></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>+1</td><td>−1</td><td>−1</td><td>+1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td><strong>f</strong></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>+1</td><td>−1</td><td>−1</td><td>+1</td><td>+2</td><td>0</td></tr></tbody></table></div><p><strong>(iii) Adjacency list:</strong> a → b, f; b → a, c; c → b, d; d → c, e, d; e → d, f; f → e, a, f.</p><div class="warn"><span class="tag w">Slide issue</span> Figure 2 is heavily overwritten and the scan is faint. The reading above treats every side of the hexagon as a pair of opposite arcs and the two clear loops at f and d as self-loops. If your copy shows only the clockwise arcs, remove the reverse edges (b→a, c→b, d→c, e→d, f→e, a→f); the method and layout of each representation stay the same. Always state your edge list before the matrices so the marker can follow your reading.</div>`},
    {label:'Q3(b) — Bubble sort walkthrough (2 marks)', marks:2, q:`<p>Using bubble sort, give a step-by-step walkthrough for 7, 90, 15, 11, 52, 32, 27, 56, 33, 39, 21, 21.</p>`, a:`<p>Bubble sort compares adjacent pairs and swaps when the left is larger, so after pass k the k largest items are fixed at the end. The array after each complete pass is:</p><div class="tablewrap"><table><thead><tr><th>Pass</th><th>Array after the pass</th><th>Swaps</th></tr></thead><tbody><tr><td>start</td><td>7, 90, 15, 11, 52, 32, 27, 56, 33, 39, 21, 21</td><td>—</td></tr><tr><td>1</td><td>7, 15, 11, 52, 32, 27, 56, 33, 39, 21, 21, <strong>90</strong></td><td>10</td></tr><tr><td>2</td><td>7, 11, 15, 32, 27, 52, 33, 39, 21, 21, <strong>56, 90</strong></td><td>7</td></tr><tr><td>3</td><td>7, 11, 15, 27, 32, 33, 39, 21, 21, <strong>52, 56, 90</strong></td><td>5</td></tr><tr><td>4</td><td>7, 11, 15, 27, 32, 33, 21, 21, 39, <strong>52, 56, 90</strong></td><td>2</td></tr><tr><td>5</td><td>7, 11, 15, 27, 32, 21, 21, 33, 39, <strong>52, 56, 90</strong></td><td>2</td></tr><tr><td>6</td><td>7, 11, 15, 27, 21, 21, 32, 33, 39, <strong>52, 56, 90</strong></td><td>2</td></tr><tr><td>7</td><td>7, 11, 15, 21, 21, 27, 32, 33, 39, <strong>52, 56, 90</strong></td><td>2</td></tr><tr><td>8</td><td>7, 11, 15, 21, 21, 27, 32, 33, 39, 52, 56, 90</td><td><strong>0 → stop</strong></td></tr></tbody></table></div><p><strong>First pass in detail:</strong> 7&lt;90 no swap; 90&gt;15 swap → 7,15,90,11,…; 90&gt;11 swap; 90&gt;52 swap; 90&gt;32 swap; 90&gt;27 swap; 90&gt;56 swap; 90&gt;33 swap; 90&gt;39 swap; 90&gt;21 swap; 90&gt;21 swap. So 90 bubbles to the end. The zero-swap pass proves the array is sorted, which is why the algorithm can stop early. Worst/ average O(n²), best O(n) with this early-exit flag, O(1) extra space.</p>`},
    {label:'Q3(c) — Circular-queue enqueue/dequeue and doubly-circular deletion (7 marks)', marks:7, q:`<p>Write an algorithm: (i) to enqueue and dequeue from a circular queue; (ii) to delete a node from a doubly circular linked list at the beginning, middle and end.</p>`, a:`<h4>(i) Circular queue (array, capacity N, count keeps full/empty unambiguous)</h4><pre><code>front = 0; rear = -1; count = 0

ENQUEUE(x):
    IF count = N THEN error "queue overflow"
    rear = (rear + 1) MOD N       // wrap before storing
    arr[rear] = x
    count = count + 1

DEQUEUE():
    IF count = 0 THEN error "queue underflow"
    x = arr[front]
    front = (front + 1) MOD N     // wrap after reading
    count = count - 1
    RETURN x

PEEK():
    IF count = 0 THEN error "queue empty"
    RETURN arr[front]</code></pre><p><strong>Why the wrap and the count:</strong> without <code>MOD N</code>, the queue drifts right and reports overflow while slots on the left are free. With only front and rear, an empty queue and a full queue both have <code>front == rear</code> after wrapping; keeping <code>count</code> (or sacrificing one slot) removes that ambiguity. All three operations are O(1). The queue holds at most N items; when <code>count = N</code>, enqueue must fail rather than overwrite the item at front.</p><h4>(ii) Delete from a doubly circular list (head and tail; every node has prev and next)</h4><pre><code>DELETE_BEGINNING():
    IF head = NULL THEN error "list empty"
    x = head
    IF head = tail THEN           // only one node
        head = tail = NULL
    ELSE
        head = head.next
        head.prev = tail
        tail.next = head
    free x

DELETE_END():
    IF head = NULL THEN error "list empty"
    x = tail
    IF head = tail THEN
        head = tail = NULL
    ELSE
        tail = tail.prev
        tail.next = head
        head.prev = tail
    free x

DELETE_MIDDLE(target):
    IF head = NULL THEN error "list empty"
    IF target = head THEN DELETE_BEGINNING(); RETURN
    IF target = tail THEN DELETE_END(); RETURN
    // target is an interior node; both neighbours exist
    target.prev.next = target.next
    target.next.prev = target.prev
    free target</code></pre><p><strong>Why it works with no NULL checks in the middle:</strong> in a doubly <em>circular</em> list every node always has a non-null next and prev; the head's prev is the tail and the tail's next is the head. That is why deleting an interior node is O(1) — no search for the predecessor. Deleting the only node must set both head and tail to NULL; forgetting this leaves dangling pointers. The <code>target = head</code> and <code>target = tail</code> cases must be handled first because the general two-line splice would make head/tail stale.</p>`},

    {label:'Q4(a) — Brute-force shortest route (5 marks)', marks:5, q:`<p>A delivery person must deliver packages to 6 locations and return to A. Using the brute-force algorithm on the same graph, find the shortest route.</p>`, a:`<p><strong>Brute force</strong> means enumerate every possible order of the 5 non-home cities, close the tour back to A, and keep the minimum. There are 5! = 120 orders, but a tour and its reverse have the same cost, so only 60 distinct cycles need checking. The full enumeration is too long to print; the table shows the best candidates and why the winner is optimal.</p><div class="tablewrap"><table><thead><tr><th>Tour (starting and ending at A)</th><th>Edge sum</th><th>Cost</th></tr></thead><tbody><tr><td><strong>A–B–C–E–F–G–A</strong></td><td>11 + 25 + 17 + 16 + 19 + 15</td><td><strong>103</strong></td></tr><tr><td>A–G–F–E–C–B–A (reverse)</td><td>15 + 19 + 16 + 17 + 25 + 11</td><td><strong>103</strong></td></tr><tr><td>A–B–G–F–E–C–A</td><td>11 + 13 + 19 + 16 + 17 + 33</td><td>109</td></tr><tr><td>A–C–E–F–G–B–A</td><td>33 + 17 + 16 + 19 + 13 + 11</td><td>109</td></tr><tr><td>A–E–C–B–G–F–A</td><td>14 + 17 + 25 + 13 + 19 + 36</td><td>124</td></tr><tr><td>A–B–F–E–C–G–A</td><td>11 + 23 + 16 + 17 + 41 + 15</td><td>123</td></tr></tbody></table></div><p><strong>Shortest route: A → B → C → E → F → G → A, total 103.</strong> Every other permutation was evaluated the same way; none is below 103. Brute force is guaranteed optimal because it examines the whole search space, but it is O(n!) — for 6 cities that is fine, for 20 it is impossible.</p>`},
    {label:'Q4(b) — Selection and insertion sort walkthrough (4 marks)', marks:4, q:`<p>Using selection sort and insertion sort, give a step-by-step walkthrough for 7, 90, 15, 11, 52, 32, 27, 56, 33, 39, 21, 21.</p>`, a:`<p><strong>Selection sort</strong> finds the smallest remaining item and swaps it into position i. After each pass the prefix is final:</p><div class="tablewrap"><table><thead><tr><th>Pass</th><th>Array after the swap</th><th>Selected</th></tr></thead><tbody><tr><td>start</td><td>7, 90, 15, 11, 52, 32, 27, 56, 33, 39, 21, 21</td><td>—</td></tr><tr><td>1</td><td>7, 90, 15, 11, 52, 32, 27, 56, 33, 39, 21, 21</td><td>7 (already first)</td></tr><tr><td>2</td><td>7, 11, 15, 90, 52, 32, 27, 56, 33, 39, 21, 21</td><td>11</td></tr><tr><td>3</td><td>7, 11, 15, 90, 52, 32, 27, 56, 33, 39, 21, 21</td><td>15 (already third)</td></tr><tr><td>4</td><td>7, 11, 15, 21, 52, 32, 27, 56, 33, 39, 90, 21</td><td>21</td></tr><tr><td>5</td><td>7, 11, 15, 21, 21, 32, 27, 56, 33, 39, 90, 52</td><td>21</td></tr><tr><td>6</td><td>7, 11, 15, 21, 21, 27, 32, 56, 33, 39, 90, 52</td><td>27</td></tr><tr><td>7</td><td>7, 11, 15, 21, 21, 27, 32, 56, 33, 39, 90, 52</td><td>32 (already seventh)</td></tr><tr><td>8</td><td>7, 11, 15, 21, 21, 27, 32, 33, 56, 39, 90, 52</td><td>33</td></tr><tr><td>9</td><td>7, 11, 15, 21, 21, 27, 32, 33, 39, 56, 90, 52</td><td>39</td></tr><tr><td>10</td><td>7, 11, 15, 21, 21, 27, 32, 33, 39, 52, 90, 56</td><td>52</td></tr><tr><td>11</td><td>7, 11, 15, 21, 21, 27, 32, 33, 39, 52, 56, 90</td><td>56</td></tr></tbody></table></div><p><strong>Insertion sort</strong> grows a sorted prefix by inserting the next key into its correct place, shifting larger items right:</p><div class="tablewrap"><table><thead><tr><th>i (key)</th><th>Array after inserting</th></tr></thead><tbody><tr><td>start</td><td>7, 90, 15, 11, 52, 32, 27, 56, 33, 39, 21, 21</td></tr><tr><td>1 (90)</td><td>7, 90, 15, 11, 52, 32, 27, 56, 33, 39, 21, 21</td></tr><tr><td>2 (15)</td><td>7, 15, 90, 11, 52, 32, 27, 56, 33, 39, 21, 21</td></tr><tr><td>3 (11)</td><td>7, 11, 15, 90, 52, 32, 27, 56, 33, 39, 21, 21</td></tr><tr><td>4 (52)</td><td>7, 11, 15, 52, 90, 32, 27, 56, 33, 39, 21, 21</td></tr><tr><td>5 (32)</td><td>7, 11, 15, 32, 52, 90, 27, 56, 33, 39, 21, 21</td></tr><tr><td>6 (27)</td><td>7, 11, 15, 27, 32, 52, 90, 56, 33, 39, 21, 21</td></tr><tr><td>7 (56)</td><td>7, 11, 15, 27, 32, 52, 56, 90, 33, 39, 21, 21</td></tr><tr><td>8 (33)</td><td>7, 11, 15, 27, 32, 33, 52, 56, 90, 39, 21, 21</td></tr><tr><td>9 (39)</td><td>7, 11, 15, 27, 32, 33, 39, 52, 56, 90, 21, 21</td></tr><tr><td>10 (21)</td><td>7, 11, 15, 21, 27, 32, 33, 39, 52, 56, 90, 21</td></tr><tr><td>11 (21)</td><td>7, 11, 15, 21, 21, 27, 32, 33, 39, 52, 56, 90</td></tr></tbody></table></div><p>Both are O(n²) comparisons; selection always does ~n²/2 comparisons but at most n−1 swaps, while insertion is O(n) on nearly sorted data. Both are in-place (O(1) extra space) and not stable? Selection is <em>not</em> stable; insertion <em>is</em> stable. The duplicate 21s keep their relative order in insertion sort but may be swapped in selection sort.</p>`},
    {label:'Q4(c) — AVL construction with rotation types (3 marks)', marks:3, q:`<p>Given 30, 20, 40, 10, 25, 35, 50, 5, 15, 27, 45, 60, construct an AVL tree by inserting one by one while maintaining the balance property. Indicate when rotations occur and which type (LL, RR, LR, RL).</p>`, a:`<p>Insert in the given order. After each insertion walk back up the tree; the first node whose balance factor reaches +2 or −2 is repaired. Edge-height convention: leaf 0, empty −1; BF = height(left) − height(right).</p><div class="tablewrap"><table><thead><tr><th>Insert</th><th>Placement</th><th>First unbalanced node</th><th>Rotation</th></tr></thead><tbody><tr><td>30</td><td>root</td><td>—</td><td>none</td></tr><tr><td>20</td><td>left of 30</td><td>—</td><td>none</td></tr><tr><td>40</td><td>right of 30</td><td>—</td><td>none</td></tr><tr><td>10</td><td>left of 20</td><td>30: left height 1, right 1 → 0</td><td>none</td></tr><tr><td>25</td><td>right of 20</td><td>30: left 1, right 1</td><td>none</td></tr><tr><td>35</td><td>left of 40</td><td>30: left 1, right 1</td><td>none</td></tr><tr><td>50</td><td>right of 40</td><td>30: left 1, right 1</td><td>none</td></tr><tr><td>5</td><td>left of 10</td><td>20: left 1, right 0 → +1; 30: left 2, right 2 → 0</td><td>none</td></tr><tr><td>15</td><td>right of 10</td><td>20: left 1, right 1 → 0</td><td>none</td></tr><tr><td>27</td><td>right of 25</td><td>20: left 1, right 1</td><td>none</td></tr><tr><td>45</td><td>left of 50</td><td>40: left 1, right 1</td><td>none</td></tr><tr><td>60</td><td>right of 50</td><td>30: left 2, right 2</td><td>none</td></tr></tbody></table></div><p><strong>No rotation occurs.</strong> The tree is balanced at every step:</p><div class="diagram">              30
           /      \
         20        40
        /  \      /  \
      10    25   35    50
     / \      \       /  \
    5  15     27     45   60</div><p>Node 25 has only a right child 27 and no left child. The final preorder is <strong>30, 20, 10, 5, 15, 25, 27, 40, 35, 50, 45, 60</strong>, which is identical to the plain BST because no restructuring was needed.</p><p><strong>If a rotation had been needed,</strong> the test is: BF +2 means the left subtree is too tall (LL if the left child's BF ≥ 0, LR if it is negative); BF −2 means the right subtree is too tall (RR if the right child's BF ≤ 0, RL if it is positive). LL/RR need one rotation; LR/RL need two.</p>`},
    {label:'Q4(d) — Stack peek, push and pop algorithms (3 marks)', marks:3, q:`<p>Write an algorithm to peek, push and pop from a stack.</p>`, a:`<p>Array implementation with <code>top</code> = index of the top element, initially −1, and capacity N. All three operations are O(1).</p><pre><code>top = -1

PUSH(x):
    IF top = N - 1 THEN error "stack overflow"
    top = top + 1          // move first
    arr[top] = x           // then store

POP():
    IF top = -1 THEN error "stack underflow"
    x = arr[top]
    top = top - 1          // remove by moving the pointer down
    RETURN x

PEEK():
    IF top = -1 THEN error "stack empty"
    RETURN arr[top]        // read without changing top

IS_EMPTY():
    RETURN top = -1

SIZE():
    RETURN top + 1</code></pre><p><strong>Why <code>top = -1</code>:</strong> it marks "no elements" without using a separate count, and the first push writes index 0. <strong>Why check before changing top:</strong> if the array is full, incrementing top would write out of bounds. <strong>Why peek does not decrement:</strong> peek only inspects the top; pop is the one that removes. A common wrong push is <code>arr[top++] = x</code>, which stores at the old top (index −1 on the first call) and then increments — an off-by-one out-of-bounds error. A common wrong pop forgets the underflow check and reads <code>arr[-1]</code>.</p>`}
  ]
}
]);

/* 10-csc301-95-guide.js */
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
