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
