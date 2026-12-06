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
