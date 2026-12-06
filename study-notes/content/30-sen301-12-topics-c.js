addTopics('sen301', [
  {
    id: 'S7',
    title: 'Sequence Diagrams (Lifelines, Messages & Combined Fragments)',
    short: 'Sequence Diagrams',
    meta: 'Lab -5 · Dynamic Interaction Modelling',
    difficulty: 2,
    exam: 'Medium–High — Dynamic design',
    sections: [
      {
        kind: 'idea',
        html: `A <strong>sequence diagram</strong> shows how specific objects collaborate to execute one scenario over <strong>time</strong> (reading top to bottom): vertical dashed <strong>lifelines</strong> represent participants, horizontal arrows represent <strong>messages</strong> (calls &amp; replies), and rectangular frames (<code>alt</code>, <code>opt</code>, <code>loop</code>) express branching and repetition.`
      },
      {
        h: 'Why it exists',
        html: `<p>Class diagrams show <em>which</em> classes exist, but not the exact order of method calls at runtime. Sequence diagrams verify that your classes actually have the right methods and links to fulfill a use case.</p>`
      },
      {
        h: 'An everyday analogy',
        html: `<p>A movie script or chat transcript with timestamps going down the page: you see exactly who speaks to whom, in what order, and who waits for a reply before acting.</p>`
      },
      {
        kind: 'def',
        h: 'Core UML Sequence Diagram Elements (Lab -5)',
        html: `<ul>
  <li><strong>Lifeline:</strong> Box at top (<code><u>obj : Class</u></code>) with a vertical dashed line extending downward as time progresses.</li>
  <li><strong>Activation Bar (Execution Specification):</strong> Narrow vertical rectangle on a lifeline showing when an object is actively executing a method.</li>
  <li><strong>Synchronous Message:</strong> Solid line with <strong>filled triangle arrowhead</strong> (caller blocks waiting for reply).</li>
  <li><strong>Asynchronous Message:</strong> Solid line with <strong>open/stick arrowhead</strong> (fire-and-forget; caller continues immediately).</li>
  <li><strong>Return (Reply) Message:</strong> <strong>Dashed</strong> line with open arrowhead returning a value to the caller.</li>
  <li><strong>Self-Message:</strong> Arrow looping back onto the same lifeline (calling a helper method on <code>this</code>).</li>
  <li><strong>Combined Fragments:</strong> <code>alt</code> (if/else mutually exclusive guards), <code>opt</code> (optional if), <code>loop</code> (repeated block), <code>par</code> (parallel execution).</li>
</ul>`
      },
      {
        h: 'Worked example — Checkout & Payment Sequence',
        html: `<div class="ex"><span class="tag x">Worked Example — Customer → OrderController → PaymentGateway</span>
<ol>
  <li><code>Customer</code> sends synchronous <code>placeOrder(cart)</code> → <code>OrderController</code>.</li>
  <li><code>OrderController</code> sends synchronous <code>charge(amount)</code> → <code>PaymentGateway</code>.</li>
  <li><code>PaymentGateway</code> returns dashed <code>status</code> → <code>OrderController</code>.</li>
  <li><code>alt</code> fragment:
    <ul>
      <li><code>[status == OK]</code>: <code>OrderController</code> calls self-message <code>createReceipt()</code> and returns <code>confirmation</code> to <code>Customer</code>.</li>
      <li><code>[else]</code>: <code>OrderController</code> returns <code>paymentFailedError</code> to <code>Customer</code>.</li>
    </ul>
  </li>
</ol></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Using solid arrows for return messages:</strong> Return/reply messages MUST be <strong>dashed</strong> lines.</li>
  <li><strong>Ignoring time order:</strong> Higher arrows always happen <em>earlier</em> than lower arrows.</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p>Every synchronous message sent to lifeline <code>B</code> must correspond to an operation on class <code>B</code> in your class diagram — markers check consistency between sequence and class diagrams!</p>`
      }
    ],
    qa: [
      { kind: 'Definition', q: 'Distinguish between a synchronous message, an asynchronous message, and a return message in a sequence diagram.', a: '<p><strong>Synchronous:</strong> solid line + filled arrowhead (caller waits). <strong>Asynchronous:</strong> solid line + open/stick arrowhead (caller does not wait). <strong>Return:</strong> dashed line + open arrowhead returning control/data.</p>' },
      { kind: 'Understanding', q: 'What does an activation bar on a lifeline represent?', a: '<p>The time interval during which that object is actively executing an operation (either directly or waiting for a nested synchronous call it made to return).</p>' },
      { kind: 'Application', q: 'When should you use an <code>alt</code> fragment vs an <code>opt</code> fragment?', a: '<p>Use <strong><code>alt</code></strong> for if/else (two or more mutually exclusive branches separated by a dashed horizontal line). Use <strong><code>opt</code></strong> for a single optional block (if without else).</p>' },
      { kind: 'Understanding', q: 'How do sequence diagrams help validate a class diagram?', a: '<p>Every incoming message on an object\'s lifeline must exist as an operation on its class, and every sender must have a navigable association or reference to the receiver.</p>' },
      { kind: 'Application', q: 'What does a large "X" at the bottom of a lifeline mean?', a: '<p><strong>Object destruction:</strong> the object is deleted/terminated at that point in time (often triggered by a <code>&lt;&lt;destroy&gt;&gt;</code> message).</p>' },
      { kind: 'Tricky', q: 'Which direction does time flow in a UML sequence diagram?', a: '<p>Strictly <strong>top to bottom</strong> along the vertical lifelines (left-to-right order of lifelines has no temporal meaning).</p>' }
    ]
  },
  {
    id: 'S8',
    title: 'State Machine Diagrams (States, Events, Guards & Actions)',
    short: 'State Machines',
    meta: 'Lab -6 · Object Lifecycle Modelling',
    difficulty: 2,
    exam: 'Medium — Lifecycle & state transitions',
    sections: [
      {
        kind: 'idea',
        html: `A <strong>state machine (statechart) diagram</strong> models the complete lifecycle of a <strong>single object</strong> (like an <code>Order</code> or <code>ATMSession</code>): all the stable <strong>states</strong> it can occupy, the <strong>events</strong> that trigger transitions between states, the <strong>guard conditions</strong> that must hold, and the <strong>actions</strong> executed along the way.`
      },
      {
        h: 'Why it exists',
        html: `<p>Complex entities cannot jump arbitrarily between states — a food order cannot be <em>Delivered</em> before it is <em>Paid</em> and <em>Dispatched</em>, and a cancelled order cannot be re-dispatched. State diagrams constrain valid lifecycles and eliminate illegal-state bugs.</p>`
      },
      {
        h: 'An everyday analogy',
        html: `<p>A traffic light or turnstile: a subway turnstile has two states (<code>Locked</code>, <code>Unlocked</code>). Inserting a coin in <code>Locked</code> transitions it to <code>Unlocked</code>; pushing it transitions back to <code>Locked</code>.</p>`
      },
      {
        kind: 'def',
        h: 'Core UML State Machine Notation (Lab -6)',
        html: `<ul>
  <li><strong>State:</strong> Rounded rectangle showing a stable condition of the object; may include internal activities: <code>entry / action</code> (runs on entering), <code>do / activity</code> (ongoing while in state), and <code>exit / action</code> (runs on leaving).</li>
  <li><strong>Transition Label Syntax:</strong> <code>event [guard] / action</code> — all three parts are optional, e.g., <code>pay [amount &gt;= total] / issueReceipt()</code>.</li>
  <li><strong>Initial Pseudostate (●) &amp; Final State (◉):</strong> Marks where the object's lifecycle begins and terminates.</li>
  <li><strong>Composite State:</strong> A state containing nested sub-states to reduce clutter.</li>
</ul>`
      },
      {
        h: 'Worked example — Order Object Lifecycle',
        html: `<div class="ex"><span class="tag x">Worked Example — Order State Machine</span>
<p><code>●</code> → <code>Pending</code> —(<code>paymentApproved / notifyKitchen()</code>)→ <code>Preparing</code> —(<code>mealReady / assignRider()</code>)→ <code>OutForDelivery</code> —(<code>confirmDropoff</code>)→ <code>Delivered</code> → <code>◉</code>.</p>
<p>Alternate transition: <code>Pending</code> —(<code>cancel [beforePayment] / releaseStock()</code>)→ <code>Cancelled</code> → <code>◉</code>.</p></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Confusing Activity Diagrams with State Machine Diagrams:</strong> Activity diagrams model a <em>process/workflow</em> across multiple actors (transitions happen automatically when an action finishes); State Machine diagrams model a <em>single object</em> waiting in states until external <strong>events</strong> arrive!</li>
  <li><strong>Putting verbs as state names:</strong> States should be adjectives/participles (<code>Pending</code>, <code>Paid</code>, <code>Delivered</code>), not imperative actions.</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p>Always label transitions cleanly with <code>event [guard] / action</code>, use adjective state names, and be ready to explain how a state machine differs from an activity diagram.</p>`
      }
    ],
    qa: [
      { kind: 'Definition', q: 'What is the standard UML syntax for a transition label in a state machine diagram?', a: '<p><code>event [guard] / action</code> — where <em>event</em> is the trigger, <em>[guard]</em> is a boolean condition that must be true, and <em>/ action</em> is the effect executed during the transition.</p>' },
      { kind: 'Understanding', q: 'How does a State Machine Diagram differ from an Activity Diagram?', a: '<p>A <strong>state machine</strong> tracks a <em>single object\'s</em> lifecycle, where it rests in states waiting for external events. An <strong>activity diagram</strong> models a <em>workflow</em> across one or more actors, advancing automatically as each action completes.</p>' },
      { kind: 'Definition', q: 'Explain the three internal behaviours inside a state: entry, do, and exit.', a: '<p><strong><code>entry /</code></strong> runs once immediately when entering the state; <strong><code>do /</code></strong> executes continuously while remaining in the state; <strong><code>exit /</code></strong> runs once right before leaving the state.</p>' },
      { kind: 'Application', q: 'Why should an Order object have a state machine in a system like FoodExpress?', a: '<p>To prevent illegal state transitions (e.g. marking an unpaid order as Delivered or cancelling an already-delivered order) and keep customer apps, kitchen monitors, and rider apps synchronized.</p>' },
      { kind: 'Understanding', q: 'What is a composite state?', a: '<p>A state that contains nested sub-states (allowing shared outgoing transitions like <code>cancel</code> to apply to all sub-states without cluttering the diagram).</p>' },
      { kind: 'Tricky', q: 'If an event occurs while an object is in a state, but the transition\'s [guard] evaluates to false, what happens?', a: '<p>The transition does <strong>not</strong> fire, and the object remains in its current state.</p>' }
    ]
  },
  {
    id: 'S9',
    title: 'Component, Deployment & Package Diagrams (Architecture & Packaging)',
    short: 'Architecture UML',
    meta: 'Labs -7, -8, -9 · Architectural & Physical Views',
    difficulty: 2,
    exam: 'Medium — Architecture & physical deployment',
    sections: [
      {
        kind: 'idea',
        html: `Large systems have hundreds of classes, so UML provides three high-level structural diagrams: <strong>Package diagrams</strong> organize classes into namespaces/layers, <strong>Component diagrams</strong> show modular replaceable software parts wired by provided/required interfaces, and <strong>Deployment diagrams</strong> map software artifacts onto physical hardware nodes.`
      },
      {
        h: 'Why it exists',
        html: `<p>Class diagrams are too fine-grained to explain how a system is built, packaged, and hosted on servers. These three diagrams bridge logical OO design to real-world software architecture and DevOps deployment.</p>`
      },
      {
        h: 'An everyday analogy',
        html: `<p><strong>Package diagram</strong> = folders organizing source files; <strong>Component diagram</strong> = stereo modules plugged together via standard audio jacks (interfaces); <strong>Deployment diagram</strong> = the floor plan showing which room/rack each physical server box sits in.</p>`
      },
      {
        kind: 'def',
        h: 'The three architectural diagrams (Labs -7, -8, -9)',
        html: `<div class="tablewrap"><table><thead><tr><th>Diagram</th><th>Core Symbols</th><th>What it models</th></tr></thead><tbody>
  <tr><td><strong>Component Diagram (Lab -7)</strong></td><td>Rectangle with <code>&lt;&lt;component&gt;&gt;</code>; <strong>lollipop ○</strong> (provided interface) &amp; <strong>socket ☾</strong> (required interface)</td><td>Modular, replaceable software subsystems and their interface contracts (e.g., <code>CheckoutService</code> requiring <code>IPayment</code> provided by <code>PaystackAdapter</code>)</td></tr>
  <tr><td><strong>Deployment Diagram (Lab -8)</strong></td><td>3D boxes called <strong>Nodes</strong> (<code>&lt;&lt;device&gt;&gt;</code> or <code>&lt;&lt;executionEnvironment&gt;&gt;</code>), <code>&lt;&lt;artifact&gt;&gt;</code> files inside nodes, communication paths labelled with protocols (<code>HTTPS</code>, <code>TCP/IP</code>)</td><td>Physical hardware/cloud topology and where compiled software artifacts run (e.g., Mobile Device → Web Server → Database Server)</td></tr>
  <tr><td><strong>Package Diagram (Lab -9)</strong></td><td>Folder-tabbed rectangles connected by dashed dependency arrows (<code>&lt;&lt;import&gt;&gt;</code>, <code>&lt;&lt;access&gt;&gt;</code>, <code>&lt;&lt;merge&gt;&gt;</code>)</td><td>Grouping classes into logical namespaces/layers (e.g., <code>UI</code> → <code>Domain</code> → <code>Persistence</code>) and spotting circular dependencies</td></tr>
</tbody></table></div>`
      },
      {
        h: 'Worked example — 3-Tier Web System Deployment',
        html: `<div class="ex"><span class="tag x">Worked Example — Deployment Topology</span>
<ul>
  <li><strong>Node 1 (<code>&lt;&lt;device&gt;&gt; Client Browser</code>):</strong> hosts <code>&lt;&lt;artifact&gt;&gt; spa-bundle.js</code>.</li>
  <li>Communicates via <code>HTTPS</code> with <strong>Node 2 (<code>&lt;&lt;device&gt;&gt; App Server</code> / <code>&lt;&lt;executionEnvironment&gt;&gt; Node.js</code>):</strong> hosts <code>&lt;&lt;artifact&gt;&gt; api-server.jar</code>.</li>
  <li>Communicates via <code>TLS / SQL</code> with <strong>Node 3 (<code>&lt;&lt;device&gt;&gt; Database Server</code>):</strong> hosts <code>&lt;&lt;artifact&gt;&gt; PostgreSQL</code>.</li>
</ul></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Confusing Component and Deployment diagrams:</strong> Component = <em>logical software modules &amp; interfaces</em>; Deployment = <em>physical hardware/runtime nodes &amp; network links</em>.</li>
  <li><strong>Creating cyclic package dependencies:</strong> Avoid <code>Package A - -&gt; Package B - -&gt; Package A</code>; cycles destroy independent buildability and testing.</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p>Know the exact visual metaphor for each: folder tabs (Package), lollipop-and-socket interfaces (Component), and 3D hardware/server boxes with protocol links (Deployment).</p>`
      }
    ],
    qa: [
      { kind: 'Definition', q: 'What do the "lollipop" and "socket" symbols represent in a UML Component Diagram?', a: '<p>The <strong>lollipop (○)</strong> represents a <em>provided interface</em> (services the component offers to others); the <strong>socket (☾)</strong> represents a <em>required interface</em> (services the component needs from another component).</p>' },
      { kind: 'Understanding', q: 'How does a Deployment Diagram differ from a Component Diagram?', a: '<p>A <strong>component diagram</strong> shows logical software modules and their interfaces, independent of hardware. A <strong>deployment diagram</strong> shows physical hardware/execution nodes (3D boxes), network protocols, and which compiled artifacts are deployed onto each node.</p>' },
      { kind: 'Definition', q: 'What are the two types of Nodes in a Deployment Diagram?', a: '<p><strong>Device nodes</strong> (<code>&lt;&lt;device&gt;&gt;</code>, physical hardware like servers or phones) and <strong>Execution Environment nodes</strong> (<code>&lt;&lt;executionEnvironment&gt;&gt;</code>, runtime platforms like JVM, Docker, or OS nested inside a device).</p>' },
      { kind: 'Application', q: 'Why are circular dependencies between packages in a Package Diagram considered a design smell?', a: '<p>If Package A depends on Package B and B depends on A, neither package can be compiled, tested, or reused independently — increasing coupling.</p>' },
      { kind: 'Understanding', q: 'What is the difference between <<import>> and <<access>> in a Package Diagram?', a: '<p><strong><code>&lt;&lt;import&gt;&gt;</code></strong> makes the target package\'s public elements publicly visible to downstream importers (transitive); <strong><code>&lt;&lt;access&gt;&gt;</code></strong> imports them privately for internal use only.</p>' },
      { kind: 'Exam style', marks: 4, q: 'Which UML diagram would you choose to show: (a) how a React frontend talks over HTTPS to an API server and Postgres DB, and (b) how code is grouped into UI, Domain, and Data layers?', a: '<p>(a) <strong>Deployment diagram</strong>. (b) <strong>Package diagram</strong>.</p>' }
    ]
  }
]);
