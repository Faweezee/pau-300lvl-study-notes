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
