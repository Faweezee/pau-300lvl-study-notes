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
