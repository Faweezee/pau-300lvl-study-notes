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
