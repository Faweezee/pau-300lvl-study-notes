addTopics('sen301', [
{
  id:'S9',
  title:'Sequence Diagrams & State Machine Diagrams (ShopEasy Labs 1.5, Nov 17 Lab & Lab 1.6)',
  short:'Sequence & State',
  meta:'Weeks 9–10 · Labs 1.5, Nov 17 Exercise & Lab 1.6',
  difficulty:3,
  exam:'High · Dynamic Object Behaviour',
  sections:[
    {kind:'idea', html:`Two dynamic UML diagrams zoom inside your classes: a <strong>Sequence Diagram</strong> tracks <em>multiple collaborating objects</em> exchanging time-ordered messages across one scenario (top-to-bottom), while a <strong>State Machine Diagram</strong> tracks the complete lifecycle of <em>one single object</em> (like <code>Order</code>) transitioning across states via <code>event [guard] / action</code>.`},
    {h:'Why it exists', html:`<p>Class diagrams are static — they cannot show which object calls which method first, when an object is dynamically created mid-scenario, or which state transitions are illegal (e.g., forbidding cancelling an order after it has shipped). Sequence and State Machine diagrams lock down dynamic correctness and keep operations consistent with the Class Diagram.</p>`},
    {h:'An everyday analogy', html:`<p>A <strong>Sequence Diagram</strong> is a stage play script showing every line spoken between actors in chronological order down the page. A <strong>State Machine Diagram</strong> is a single character's mood/status tracker (<code>Pending → Paid → Shipped → Delivered</code>) showing what exact events change their status.</p>`},
    {kind:'def', h:'Part A — UML Sequence Diagram Notation & Rules (Lab 1.5 & Nov 17 Lab)', html:`<ul>
  <li><strong>Lifeline (<code>:ClassName</code> or <code>obj : ClassName</code>):</strong> Box at top with a vertical dashed line; <strong>time strictly flows top to bottom</strong>. An object created mid-scenario (like <code>:Order</code>) starts <em>lower down</em> on the page at the height of its <code>«create»</code> message!</li>
  <li><strong>Activation Bar (Execution Specification):</strong> Narrow vertical rectangle on a lifeline showing when that object is actively executing.</li>
  <li><strong>Message Types:</strong>
    <ul>
      <li><strong>Synchronous Message:</strong> Solid line + <strong>filled triangle arrowhead</strong> (caller waits for reply).</li>
      <li><strong>Asynchronous Message:</strong> Solid line + <strong>open/stick arrowhead</strong> (caller does not wait).</li>
      <li><strong>Reply / Return Message:</strong> <strong>Dashed</strong> line + open arrowhead returning a value (e.g. <code>total</code>, <code>authorizationResult</code>).</li>
      <li><strong>Create Message (<code>«create»</code>):</strong> Dashed/create arrow pointing directly to the newly spawned lifeline's header box.</li>
      <li><strong>Self-Message:</strong> Arrow looping back onto the same lifeline; <strong>Destruction</strong> = large <code>X</code> at bottom of lifeline.</li>
    </ul>
  </li>
  <li><strong>Combined Fragments:</strong> <strong><code>opt</code></strong> (optional — <em>1 operand</em> with guard, e.g. <code>[couponCode is not empty]</code>); <strong><code>alt</code></strong> (alternative if/else — <em>2 or more operands</em> separated by a dashed line, e.g. <code>[payment approved]</code> vs <code>[payment declined]</code>); <strong><code>loop</code></strong> (repeated execution, e.g. checking stock for each cart item).</li>
  <li><strong>Consistency Golden Rule (Lab 1.5):</strong> Every message sent to a lifeline MUST exist as an operation on that receiving class in the Class Diagram! And never draw the internal steps of an external system (like <code>:PaymentGateway</code>) — show only the messages it receives and returns.</li>
</ul>`},
    {h:'Worked example 1 (exam level): ShopEasy SD01 — Place Order Sequence (Nov 17 Lab Checklist)', html:`<p><strong>Participants (left to right):</strong> <code>Customer</code> (Actor), <code>:CheckoutPage</code>, <code>:OrderController</code>, <code>:Order</code> (created mid-scenario!), <code>:PaymentService</code>, <code>:PaymentGateway</code> (external).</p>
<ol class="steps">
  <li><code>Customer → :CheckoutPage</code>: <code>confirmOrder()</code> [Sync]</li>
  <li><code>:CheckoutPage → :OrderController</code>: <code>placeOrder(cartId, couponCode)</code> [Sync]</li>
  <li><code>:OrderController → :Order</code>: <code>«create» Order(items)</code> [Create — spawns <code>:Order</code> lifeline lower down!]</li>
  <li>Inside <strong><code>opt [couponCode is not empty]</code></strong>: <code>:OrderController → :Order</code>: <code>applyCoupon(code)</code> [Sync]</li>
  <li><code>:OrderController → :Order</code>: <code>calculateTotal()</code> [Sync] → Reply (dashed): <code>total</code></li>
  <li><code>:OrderController → :PaymentService</code>: <code>pay(order, paymentDetails)</code> [Sync]</li>
  <li><code>:PaymentService → :PaymentGateway</code>: <code>authorize(amount, paymentDetails)</code> [Sync] → Reply (dashed): <code>authorizationResult</code></li>
  <li>Inside <strong><code>alt</code></strong> fragment (2 operands):
    <ul>
      <li><strong><code>[payment approved]</code>:</strong> <code>:PaymentService --→ :OrderController</code> (<code>paymentApproved</code>) → <code>:OrderController → :Order</code> (<code>setStatusOrder(PAID)</code>) → replies <code>confirmation(orderId)</code> and <code>show order confirmation</code> back to <code>Customer</code>.</li>
      <li><strong><code>[payment declined]</code>:</strong> <code>:PaymentService --→ :OrderController</code> (<code>paymentDeclined</code>) → replies <code>error(reason)</code> and <code>show "payment failed, try again"</code> back to <code>Customer</code>.</li>
    </ul>
  </li>
</ol>`},
    {h:'Part B — UML State Machine Diagrams & ShopEasy SM01 — Order Lifecycle (Lab 1.6)', html:`<p>A <strong>State Machine Diagram</strong> models the lifecycle of <strong>one single class</strong> whose behaviour depends on its state (e.g., <code>Order</code>, matching the <code>OrderStatus</code> enum in Lab 1.3).</p>
<ul>
  <li><strong>Transition Syntax:</strong> <strong><code>event [guard] / action</code></strong> (e.g., <code>cancel() [not shipped] / issueRefund()</code>).</li>
  <li><strong>Internal State Activities:</strong> <code>entry / action</code> (runs once on entering state), <code>do / activity</code> (ongoing while in state), <code>exit / action</code> (runs once on leaving).</li>
  <li><strong>Composite State:</strong> A state containing nested sub-states with its own initial pseudostate.</li>
</ul>
<p><strong>Worked Example — ShopEasy <code>SM01 - Order Lifecycle</code> (Lab 1.6):</strong></p>
<ul>
  <li><code>●</code> → <strong><code>Pending</code></strong> (<code>entry / reserveStock()</code>).</li>
  <li><code>Pending</code> —(<code>paymentApproved</code>)→ <strong><code>Paid</code></strong> (<code>entry / sendReceipt()</code>).</li>
  <li><code>Paid</code> —(<code>dispatch</code>)→ <strong><code>Shipped</code> (Composite State)</strong> containing nested <code>● → InTransit —(arriveAtLocalHub)→ OutForDelivery</code>.</li>
  <li><code>Shipped</code> —(<code>confirmDelivery</code>)→ <strong><code>Delivered</code></strong> → <code>◉</code>.</li>
  <li><strong>Cancellation Business Rule Enforced by Structure:</strong> <code>Pending</code> —(<code>cancel() / releaseStock()</code>)→ <strong><code>Cancelled</code></strong> → <code>◉</code>; AND <code>Paid</code> —(<code>cancel() [not shipped] / issueRefund()</code>)→ <strong><code>Cancelled</code></strong> → <code>◉</code> (corresponding directly to <em>Process Refund</em> in Lab 1.1!). Because there is <strong>NO transition from <code>Shipped</code> to <code>Cancelled</code></strong>, the diagram structurally enforces the rule that shipped orders cannot be cancelled!</li>
</ul>`},
    {h:'Common mistakes and traps (Labs 1.5 & 1.6)', html:`<ul>
  <li><strong>Sequence mistakes:</strong> Drawing messages going upwards/out of time order; using <code>opt</code> where <code>alt</code> is needed (<code>opt</code> = 1 operand, <code>alt</code> = 2+); sending messages that don't exist as operations on the receiving class; showing internal steps of external systems like <code>PaymentGateway</code>.</li>
  <li><strong>State Machine mistakes:</strong> Naming states as verbs/actions ("Ship order") instead of conditions/participles ("Shipped"); drawing one state machine for the <em>whole system</em> instead of <em>one class</em>; leaving off the initial pseudostate ●; creating two outgoing transitions on the same event with overlapping guards.</li>
</ul>`},
    {h:'How it connects', html:`<p>Sequence messages validate Class Diagram operations (<strong>S8</strong>); State Machine states match Class Diagram enumerations (<code>OrderStatus</code>) and Use Case extensions (<code>Process Refund</code> in <strong>S6</strong>).</p>`},
    {kind:'exam', h:'In the exam', html:`<p>Know: (1) all Sequence arrow styles (Sync, Async, Reply, Create) and why <code>:Order</code> starts lower; (2) <code>opt</code> vs <code>alt</code> vs <code>loop</code>; (3) Sequence–Class consistency rule; (4) State Machine transition syntax <code>event [guard] / action</code>, entry/do/exit, composite states; and (5) how State Machine differs from Activity Diagram (single object waiting on events vs multi-actor workflow).</p>`}
  ],
  qa:[
    {kind:'Understanding', q:'In ShopEasy SD01, why does the :Order lifeline start lower down the page than :OrderController and :CheckoutPage?', a:`<p>Because time flows strictly downward in a sequence diagram, and the <code>:Order</code> instance does not exist at the start of the scenario — it is dynamically instantiated mid-scenario by the <code>«create» Order(items)</code> message from <code>:OrderController</code>.</p>`},
    {kind:'Definition', q:'Distinguish opt, alt, and loop combined fragments in a Sequence Diagram.', a:`<p><strong><code>opt</code></strong> has <em>one</em> operand that runs only if its guard is true (if without else, e.g. <code>[couponCode is not empty]</code>). <strong><code>alt</code></strong> has <em>two or more</em> mutually exclusive operands separated by a dashed line (if/else, e.g. <code>[payment approved]</code> vs <code>[payment declined]</code>). <strong><code>loop</code></strong> repeats its enclosed messages while a condition holds.</p>`},
    {kind:'Understanding', q:'Why must you never show the internal processing steps of :PaymentGateway in a Sequence Diagram?', a:`<p>Because <code>PaymentGateway</code> is an external third-party system outside your application's boundary; your model should show only the boundary messages sent to it (<code>authorize</code>) and the replies received back (<code>authorizationResult</code>).</p>`},
    {kind:'Application', q:'In ShopEasy SM01 (Order Lifecycle), how does the diagram enforce the rule that shipped orders cannot be cancelled, and which transition corresponds to Process Refund?', a:`<p>There is intentionally <strong>no outgoing <code>cancel()</code> transition from <code>Shipped</code></strong> (only from <code>Pending</code> and <code>Paid</code>). The transition <code>Paid —(cancel() [not shipped] / issueRefund())→ Cancelled</code> corresponds to the <em>Process Refund</em> use case in Lab 1.1.</p>`},
    {kind:'Definition', q:'Explain the three parts of a State Machine transition label and the three internal state activities.', a:`<p>Transition syntax: <code>event [guard] / action</code> (trigger event, boolean guard condition, effect executed on firing). Internal activities: <code>entry /</code> (runs once on entering state), <code>do /</code> (ongoing while in state), <code>exit /</code> (runs once on leaving state).</p>`},
    {kind:'Understanding', q:'How do you decide whether to draw an Activity Diagram or a State Machine Diagram?', a:`<p>Draw an <strong>Activity Diagram</strong> to model a multi-actor workflow/use case where steps flow automatically upon completion. Draw a <strong>State Machine Diagram</strong> to model the lifecycle of a <em>single class/object</em> whose behaviour depends on its current status and changes upon external events.</p>`}
  ]
},
{
  id:'S10',
  title:'Architectural & Physical UML: Component, Deployment & Package Diagrams (ShopEasy Labs 1.7–1.9)',
  short:'Architecture UML',
  meta:'Weeks 10–11 · Labs 1.7, 1.8 & 1.9',
  difficulty:2,
  exam:'Medium–High · Architecture & Layering',
  sections:[
    {kind:'idea', html:`At architectural scale, UML provides three complementary structural views: <strong>Component Diagrams</strong> split software into replaceable modules wired strictly via <em>provided (ball ○)</em> and <em>required (socket ☾)</em> interfaces; <strong>Deployment Diagrams</strong> map physical <em>artifacts</em> (<code>.war</code>, <code>.jar</code>, DB schemas) onto hardware <em>devices</em> and <em>execution environments</em>; and <strong>Package Diagrams</strong> organize domain classes and architectural <code>«layer»</code>s with strictly <strong>cycle-free dependencies</strong>.`},
    {h:'Why it exists', html:`<p>Real systems contain hundreds of classes running across browsers, web servers, databases, and external APIs. These three diagrams enforce modularity, isolate third-party changes (like swapping a payment provider), prevent circular compilation dependencies, and map software cleanly onto physical infrastructure.</p>`},
    {h:'An everyday analogy', html:`<p><strong>Package Diagram</strong> = organizing an office into clean departments with one-way reporting lines (no circular bosses). <strong>Component Diagram</strong> = modular home-theatre units plugged together via standard HDMI plugs and sockets (swap the DVD player without rewiring the TV!). <strong>Deployment Diagram</strong> = the building floor plan showing which physical room/rack holds each machine and what cables connect them.</p>`},
    {kind:'def', h:'1. Component Diagram (Lab 1.7 — ShopEasy CMP01)', html:`<p>A <strong>component</strong> is a replaceable, deployable unit of software (NOT a single class!). Components connect ONLY through explicit interfaces — never raw lines:</p>
<ul>
  <li><strong>Provided Interface (Ball / Lollipop ○):</strong> Services a component <em>offers</em> to others (belongs on the <strong>provider</strong>!).</li>
  <li><strong>Required Interface (Socket ☾):</strong> Services a component <em>needs</em> from another (belongs on the <strong>consumer</strong>!).</li>
  <li><strong>ShopEasy <code>CMP01</code> Architecture:</strong> <code>Web Storefront</code> requires <code>IProductCatalog</code> (provided by <code>Catalogue Service</code>) and <code>IOrder</code> (provided by <code>Order Service</code>); <code>Order Service</code> requires <code>IPayment</code> (provided by <code>Payment Service</code>); <code>Payment Service</code> requires <code>IGatewayAPI</code> (provided by <code>Payment Gateway «external system»</code>).</li>
  <li><strong>Architectural Payoff:</strong> <code>Web Storefront</code> depends only on <code>IOrder</code>, so <code>Order Service</code> can be completely rewritten without touching the storefront. Only <code>Payment Service</code> talks to the external gateway — swapping payment providers affects ONLY that single component!</li>
</ul>`},
    {h:'2. Deployment Diagram (Lab 1.8 — ShopEasy DD01)', html:`<p>Models the physical topology: <strong>Nodes</strong> (3D boxes), nested <strong>Execution Environments</strong>, deployed <strong>Artifacts</strong> (deployable files like <code>.war</code>, <code>.jar</code>, DB schemas — NOT abstract components!), and protocol-labelled <strong>Communication Paths</strong>.</p>
<div class="tablewrap"><table><thead><tr><th>«device» / External Node</th><th>Nested «executionEnvironment»</th><th>Deployed «artifact»(s)</th><th>Communication Paths</th></tr></thead><tbody>
  <tr><td><code>Customer PC / Phone «device»</code></td><td><code>Web Browser</code></td><td>(HTML/JS client)</td><td>—<code>«HTTPS»</code>→ Web Server</td></tr>
  <tr><td><code>Web Server «device»</code></td><td><code>Application Runtime</code></td><td><code>shop-web.war</code>, <code>order-svc.jar</code>, <code>payment-svc.jar</code></td><td>—<code>«JDBC»</code>→ DB Server; —<code>«HTTPS»</code>→ Payment Gateway</td></tr>
  <tr><td><code>Database Server «device»</code></td><td><code>MySQL</code></td><td><code>shopdb</code> (schema)</td><td>Only accessed by Web Server (never directly by Customer!)</td></tr>
  <tr><td><code>Payment Gateway «external system»</code></td><td>(external)</td><td>(external)</td><td>Accessed only by Web Server via <code>«HTTPS»</code></td></tr>
</tbody></table></div>`},
    {h:'3. Package Diagram — Domain Packages & Layered Architecture (Lab 1.9 — ShopEasy PKG01 & PKG02)', html:`<p>Groups classes that are about the same concept and tend to change together, with dashed <code>«import»</code> dependencies that MUST remain <strong>completely free of cycles</strong>.</p>
<h4>Part A — Domain Package Diagram (<code>PKG01 - shopeasy.domain</code>)</h4>
<ul>
  <li>Four nested packages: <code>ordering</code> (<code>Order, OrderItem, OrderStatus, Coupon, Refund</code>), <code>customers</code> (<code>User, Customer, Administrator, Cart, CartItem</code>), <code>catalogue</code> (<code>Product</code>), <code>payments</code> (<code>Payment, CardPayment, BankTransferPayment</code>).</li>
  <li><strong>Cycle-Free Dependencies:</strong> <code>ordering → customers</code>, <code>ordering → catalogue</code>, <code>ordering → payments</code>, and <code>customers → catalogue</code>. Notice <code>catalogue</code> depends on <em>nothing</em> (freely reusable!), and NO arrow points back into <code>ordering</code> — choosing that <code>Order</code> knows its <code>Customer</code> (not vice versa) breaks potential cycles!</li>
</ul>
<h4>Part B — 5-Layer Architecture (<code>PKG02 - Layered Architecture</code>) &amp; 4 Layering Rules</h4>
<p>Five <code>«layer»</code> packages: <strong>Presentation</strong> (nested <code>pages</code> &amp; <code>controllers</code>) → <strong>Application</strong> (services) → <strong>Domain</strong> (the 4 domain packages) ← <strong>Persistence</strong> (repositories) &amp; <strong>Integration</strong> (gateway adapters).</p>
<ol class="steps">
  <li>Each layer uses only layers below it; <strong>nothing depends on Presentation</strong>.</li>
  <li><code>Presentation → Application</code>, and <code>Application → Domain, Persistence, Integration</code>.</li>
  <li><strong>Domain depends on NO other layer</strong> — so business rules can be unit-tested without a web page or database!</li>
  <li><code>Persistence → Domain</code> and <code>Integration → Domain</code> (pointing up into Domain because they store/send domain objects like <code>Order</code> and <code>Payment</code>). Thus changing a web page never touches Domain, and replacing MySQL touches only Persistence!</li>
</ol>`},
    {h:'Common mistakes and traps (Labs 1.7–1.9)', html:`<ul>
  <li><strong>Component mistakes:</strong> Drawing individual classes instead of deployable components; connecting components with raw lines instead of ball-and-socket interfaces; putting the ball ○ on the consumer instead of the provider.</li>
  <li><strong>Deployment mistakes:</strong> Placing logical components on nodes instead of deployable <em>artifacts</em> (<code>.jar/.war</code>); leaving communication paths unlabelled (always add <code>«HTTPS»</code>, <code>«JDBC»</code>); connecting Customer directly to Database Server.</li>
  <li><strong>Package mistakes:</strong> Making one package per UML diagram type ("Use Cases", "Classes") instead of grouping by domain cohesion; creating a <strong>dependency cycle</strong> (A → B → A); letting <code>Domain</code> depend on <code>Presentation</code>; putting the same class in two packages (each class belongs to <em>exactly one</em> package!).</li>
</ul>`},
    {h:'How it connects', html:`<p>Everything in Labs 1.1–1.9 forms one unified trace: Use Cases (<strong>S6</strong>) → Activity/Sequence/State (<strong>S7, S9</strong>) → Domain Classes (<strong>S8</strong>) → Domain &amp; Layer Packages → Deployable Components → Physical Artifacts on Nodes (<strong>S10</strong>).</p>`},
    {kind:'exam', h:'In the exam', html:`<p>Be ready to: (1) distinguish Component (logical modules + ball/socket interfaces) vs Deployment (physical devices + execution environments + artifacts + protocols) vs Package (namespaces + cycle-free layering); (2) explain how to break a package cycle (e.g., if <code>Payment</code> needed to reference <code>Order</code>, extract a shared interface or pass an <code>orderId</code> string!); and (3) state why <code>Domain</code> depends on no other layer.</p>`}
  ],
  qa:[
    {kind:'Definition', q:'In a UML Component Diagram, which component owns the ball (lollipop) and which owns the socket, and why avoid direct lines?', a:`<p>The <strong>ball ○ (provided interface)</strong> belongs to the <em>provider</em> component offering the service; the <strong>socket ☾ (required interface)</strong> belongs to the <em>consumer</em> component needing it. Connecting strictly through interfaces decouples components so a provider's implementation can be rewritten or swapped without changing consumers.</p>`},
    {kind:'Understanding', q:'Explain the exact difference between a Component Diagram and a Deployment Diagram (Lab 1.7 vs Lab 1.8).', a:`<p>A <strong>Component Diagram</strong> models logical replaceable software modules and their provided/required interfaces independent of hardware. A <strong>Deployment Diagram</strong> models physical <code>«device»</code> nodes, nested <code>«executionEnvironment»</code> runtimes, concrete deployed <code>«artifact»</code> files (<code>.war/.jar</code>/DB schema), and protocol-labelled network communication paths (<code>«HTTPS»</code>, <code>«JDBC»</code>).</p>`},
    {kind:'Application', q:'In ShopEasy PKG02 (Layered Architecture), why must the Domain layer depend on NO other layer?', a:`<p>So core business rules (<code>Order, Payment, Product</code>) remain completely isolated from UI frameworks and database engines — allowing domain logic to be tested without a web server or MySQL, and ensuring UI or database swaps never break business logic.</p>`},
    {kind:'Exam style', marks:4, q:'Suppose Payment needed to know which Order it pays for in ShopEasy PKG01. What problem would that create, and how would you fix it? (Lab 1.9)', a:`<p>Because <code>ordering</code> already depends on <code>payments</code>, adding <code>payments → ordering</code> creates a <strong>circular dependency (cycle)</strong> — making neither package testable or deployable independently. <strong>Fix:</strong> store a plain primitive <code>orderId : String</code> in <code>Payment</code> (removing the class reference to <code>Order</code>), or introduce an interface/event decoupling the two packages.</p>`},
    {kind:'Understanding', q:'Why is grouping packages by diagram type (e.g., "Use Cases", "Classes") a package-diagram anti-pattern?', a:`<p>Packages should group classes by high domain cohesion ("things about the same concept that change together", like <code>ordering</code>, <code>customers</code>, <code>catalogue</code>, <code>payments</code>) or architectural <code>«layer»</code>, and every class must belong to exactly one package.</p>`},
    {kind:'Application', q:'If ShopEasy adds a second Web Server behind a Load Balancer (Lab 1.8), what changes on the Deployment Diagram?', a:`<p>Add a <code>Load Balancer «device»</code> node between <code>Customer PC/Phone</code> (via <code>«HTTPS»</code>) and two <code>Web Server «device»</code> nodes (each hosting <code>Application Runtime</code> with the <code>.war/.jar</code> artifacts), both connecting over <code>«JDBC»</code> to the shared <code>Database Server</code>.</p>`}
  ]
}
]);
