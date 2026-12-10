addTopics('sen301', [
{
  id:'S7',
  title:'Activity Diagrams (Petri-Net Semantics, Decisions/Merges, Forks/Joins, Swimlanes & ShopEasy Lab 1.2)',
  short:'Activity Diagrams',
  meta:'Week 7–8 · Lecture 7 & Lab 1.2',
  difficulty:2,
  exam:'High · Dynamic Workflow Modelling',
  sections:[
    {kind:'idea', html:`While a use-case diagram shows <em>what</em> goal an actor achieves, a <strong>UML Activity Diagram</strong> uses <strong>Petri-net token semantics</strong> to visualize <em>how</em> the operational workflow unfolds — modelling sequential actions, guarded <strong>decisions &amp; merges</strong>, concurrent <strong>forks &amp; joins</strong>, <strong>swimlanes</strong> (who owns each step), and <strong>object flows</strong>.`},
    {h:'Why it exists', html:`<p>Textual use-case narratives get tangled quickly when business logic includes branching (coupon vs no coupon; payment approved vs declined), retries, and parallel tasks (updating inventory while emailing a receipt). Activity diagrams make branching, concurrency, and cross-role handoffs immediately obvious.</p>`},
    {h:'An everyday analogy', html:`<p>A hospital ER choreography board split into three columns (Nurse, Doctor, Lab): when a patient arrives, work <strong>forks</strong> so the Nurse draws blood while the Clerk verifies insurance, then <strong>joins</strong> before the Doctor reviews both results together.</p>`},
    {kind:'def', h:'Exact UML Activity Diagram Elements (Lecture 7 & Lab 1.2)', html:`<div class="tablewrap"><table><thead><tr><th>Element</th><th>Symbol</th><th>Exact Semantics</th></tr></thead><tbody>
  <tr><td><strong>Initial Node</strong></td><td>Solid black circle (●)</td><td>Marks the starting point of the activity workflow</td></tr>
  <tr><td><strong>Action Node</strong></td><td>Rounded rectangle</td><td>An indivisible step/unit of executable behaviour (verb phrase, e.g. <code>Calculate total</code>)</td></tr>
  <tr><td><strong>Control Flow</strong></td><td>Solid arrow</td><td>Execution sequence; may cross swimlane borders when responsibility hands off</td></tr>
  <tr><td><strong>Decision Node</strong></td><td>Diamond (◇) — 1 in, ≥ 2 out</td><td>Branches control into <strong>mutually exclusive, non-overlapping</strong> paths labelled with bracketed guards (<code>[has coupon]</code>, <code>[no coupon]</code>)</td></tr>
  <tr><td><strong>Merge Node</strong></td><td>Diamond (◇) — ≥ 2 in, 1 out</td><td>Recombines alternative paths back into a single flow (continues as soon as <em>either</em> path arrives — does NOT wait!)</td></tr>
  <tr><td><strong>Fork Node</strong></td><td>Thick black bar (▬) — 1 in, ≥ 2 out</td><td>Splits one control flow into multiple <strong>parallel / concurrent</strong> execution paths</td></tr>
  <tr><td><strong>Join Node</strong></td><td>Thick black bar (▬) — ≥ 2 in, 1 out</td><td><strong>Synchronizes</strong> concurrent flows — blocks until <em>every</em> incoming parallel branch finishes</td></tr>
  <tr><td><strong>Activity Final Node</strong></td><td>Bullseye (◉)</td><td>Terminates the <strong>entire</strong> activity immediately</td></tr>
  <tr><td><strong>Flow Final Node</strong></td><td>Circle with X (⊗)</td><td>Terminates <strong>only that single branch/path</strong> without stopping other active flows</td></tr>
  <tr><td><strong>Swimlanes (Partitions)</strong></td><td>Vertical or horizontal lanes</td><td>Assigns each action to the actor, subsystem, or class responsible for executing it</td></tr>
  <tr><td><strong>Object Flow</strong></td><td>Dashed arrow + <code>:Class [State]</code></td><td>Shows physical or logical objects passed between actions and their state transitions (e.g. <code>:Campaign [Active] → :Campaign [Completed]</code>)</td></tr>
</tbody></table></div>`},
    {h:'Worked example 1 (exam level): ShopEasy AD01 — Place Order and Pay (Lab 1.2)', html:`<p><strong>Three Vertical Swimlanes:</strong> <code>Customer</code> | <code>E-Commerce System</code> | <code>Payment Gateway</code>.</p>
<ol class="steps">
  <li><strong>Customer lane:</strong> <code>●</code> → <code>Review cart</code> → <code>Enter shipping details</code> → <strong>Decision ◇</strong>:
    <ul>
      <li><code>[has coupon]</code> → <code>Enter coupon code</code> → <strong>Merge ◇</strong></li>
      <li><code>[no coupon]</code> → bypass directly to <strong>Merge ◇</strong></li>
    </ul>
    → <code>Confirm order</code> (control flow crosses into System lane!).</li>
  <li><strong>E-Commerce System lane:</strong> <code>Calculate total</code> → <code>Create order (Pending)</code> → <code>Request payment</code> (crosses into Gateway lane!).</li>
  <li><strong>Payment Gateway lane:</strong> <code>Authorise payment</code> (returns to System lane!).</li>
  <li><strong>E-Commerce System lane:</strong> <strong>Decision ◇</strong>:
    <ul>
      <li><code>[declined]</code> → crosses to Customer lane: <code>See payment failed</code> → <strong>Flow Final ⊗</strong> (ends only the declined path).</li>
      <li><code>[approved]</code> → <strong>Fork Bar ▬</strong> launching two parallel actions side by side: <code>Update stock</code> AND <code>Email receipt</code> → <strong>Join Bar ▬</strong> (waits for BOTH to finish!) → <code>Mark order Paid</code> → <strong>Activity Final ◉</strong>.</li>
    </ul>
  </li>
</ol>`},
    {h:'Worked example 2 (simple): Adding a Retry Loop to Payment Declined (Lab 1.2 Exercise)', html:`<p>To let the customer retry after a declined payment, replace the Flow Final after <code>See payment failed</code> with a Decision ◇: <code>[retry]</code> loops back into a Merge ◇ before <code>Request payment</code> in the System lane; <code>[cancel]</code> terminates at Flow Final ⊗.</p>`},
    {h:'Common mistakes and traps (Lab 1.2 Slide 14)', html:`<ul>
  <li><strong>Missing or overlapping guards on a decision:</strong> E.g., writing both <code>[approved]</code> and <code>[amount &gt; 0]</code> (both could be true simultaneously!). Guards must be mutually exclusive and exhaustive.</li>
  <li><strong>Swapping Decision (diamond) and Fork (bar):</strong> A decision picks <em>one</em> path; a fork starts <em>all</em> paths concurrently.</li>
  <li><strong>Swapping Merge (diamond) and Join (bar):</strong> Merge proceeds when <em>one</em> branch arrives; Join waits until <em>all</em> branches arrive!</li>
  <li><strong>Forgetting the Merge node:</strong> Never point two alternative arrows straight into an action box without a Merge diamond (under Petri-net semantics, an action with two incoming flows waits for BOTH like an implicit join!).</li>
  <li><strong>Putting an action in the wrong swimlane:</strong> E.g. placing <code>Authorise payment</code> in the System lane instead of the Payment Gateway lane.</li>
</ul>`},
    {h:'How it connects', html:`<p>Activity diagrams zoom inside a Use Case (<strong>S6</strong>) to show workflow logic and parallelism, while Sequence Diagrams (<strong>S9</strong>) zoom further into exact method calls between specific objects, and State Machine Diagrams (<strong>S9</strong>) focus on the lifecycle of a single entity like <code>Order</code>.</p>`},
    {kind:'exam', h:'In the exam', html:`<p>Expect questions asking you to: (1) distinguish Activity Final (◉) vs Flow Final (⊗) and Merge (◇) vs Join (▬); (2) explain swimlanes and object flows; (3) spot errors in a flawed activity diagram (missing guards, wrong lane, missing merge); or (4) trace/sketch a workflow like ShopEasy's <em>Place Order and Pay</em> or <em>Cancel Order</em>.</p>`}
  ],
  qa:[
    {kind:'Definition', q:'Explain the difference between a Merge node (diamond) and a Join node (thick bar) in an Activity Diagram.', a:`<p>A <strong>Merge node</strong> recombines mutually exclusive alternative branches — execution continues immediately as soon as <em>one</em> incoming branch arrives. A <strong>Join node</strong> synchronizes parallel branches created by a fork — execution blocks until <em>every</em> incoming branch completes.</p>`},
    {kind:'Definition', q:'Contrast an Activity Final node (bullseye) and a Flow Final node (circle with X), using ShopEasy Lab 1.2.', a:`<p>An <strong>Activity Final node</strong> terminates the entire activity workflow immediately (used after <code>Mark order Paid</code>). A <strong>Flow Final node</strong> terminates only that single execution token/path without stopping other concurrent work (used after <code>See payment failed</code>).</p>`},
    {kind:'Understanding', q:'Why is it a modelling mistake to point two alternative decision branches straight into the next Action node without a Merge diamond?', a:`<p>Under UML's Petri-net token semantics, an action with multiple incoming control flows implicitly acts like a Join (waiting for tokens on ALL incoming edges), which would deadlock alternative branches! Always insert a Merge diamond before the action.</p>`},
    {kind:'Application', q:'In ShopEasy AD01, which actions run in parallel between the Fork and Join bars, and why must they Join before "Mark order Paid"?', a:`<p><code>Update stock</code> and <code>Email receipt</code> run concurrently after payment approval. The Join bar ensures both inventory deduction and receipt dispatch complete before the order is finalized as Paid.</p>`},
    {kind:'Definition', q:'What are Swimlanes and Object Flows in a UML Activity Diagram?', a:`<p><strong>Swimlanes (activity partitions)</strong> divide the diagram into columns/rows showing which actor, department, or subsystem owns each action. <strong>Object flows</strong> (dashed arrows) show data/objects passed between actions along with state changes (e.g. <code>:Campaign [Active] → :Campaign [Completed]</code>).</p>`},
    {kind:'Tricky', q:'Why are the guards [approved] and [amount > 0] invalid on the same Decision diamond?', a:`<p>They are <strong>overlapping (not mutually exclusive)</strong>: an approved $50 payment satisfies both guards simultaneously, making control flow ambiguous.</p>`}
  ]
},
{
  id:'S8',
  title:'Class Diagrams & Object Diagrams (Relationships, Multiplicity, Abstract Classes, Enumerations & ShopEasy Labs 1.3–1.4)',
  short:'Class & Object',
  meta:'Week 8 · Labs 1.3 & 1.4',
  difficulty:3,
  exam:'Very High · Backbone of OO Design',
  sections:[
    {kind:'idea', html:`The <strong>Class Diagram</strong> is the static structural backbone of an OO system — every Object, Sequence, State Machine, and Package diagram reuses its classes. An <strong>Object Diagram</strong> is a concrete runtime snapshot showing specific instances (<u>underlined</u>), actual attribute slot values, and plain links at one instant to verify that the Class Diagram can represent real scenarios.`},
    {h:'Why it exists', html:`<p>Before coding, engineers need an unambiguous blueprint of classes, visibilities, abstract contracts, enumerations, and multiplicities. Object diagrams immediately stress-test that blueprint against concrete numbers (e.g. Ada Obi's ₦27,000 order) to prove no required association or attribute is missing.</p>`},
    {h:'An everyday analogy', html:`<p>A <strong>Class Diagram</strong> is an airline's standard seat-map &amp; ticketing schema (every Flight has 1 Aircraft and 0..* Passengers); an <strong>Object Diagram</strong> is the live manifest for <em>Flight BA075 at 10:15 pm tonight</em> showing actual passenger names, seat numbers, and ticket prices.</p>`},
    {kind:'def', h:'Exact UML Class Diagram Notation & All 6 Relationships (Lab 1.3)', html:`<p><strong>Three Class Compartments:</strong> (1) Class Name (<em>italic</em> if <strong>abstract</strong>; <code>«enumeration»</code> stereotype for fixed value sets like <code>OrderStatus</code> with literals <code>PENDING, PAID, SHIPPED, DELIVERED, CANCELLED</code>); (2) Attributes (<code>visibility name : Type</code> — normally private <code>−</code>); (3) Operations (<code>visibility name(params) : ReturnType</code> — normally public <code>+</code>; <em>italic</em> if abstract).</p>
<div class="tablewrap"><table><thead><tr><th>Relationship</th><th>Exact UML Notation</th><th>Semantics &amp; ShopEasy Lab 1.3 Example</th></tr></thead><tbody>
  <tr><td><strong>Association</strong></td><td>Solid line (optional label &amp; multiplicities on both ends)</td><td>Structural link between independent objects: <code>Customer 1 —places— 0..* Order</code>; <code>OrderItem * —— 1 Product</code></td></tr>
  <tr><td><strong>Aggregation</strong></td><td>Solid line + <strong>hollow diamond ◇</strong> on the <em>whole</em></td><td>Weak whole-part: part can exist independently if whole is deleted (e.g. <code>Department ◇—— Professor</code>)</td></tr>
  <tr><td><strong>Composition</strong></td><td>Solid line + <strong>filled diamond ◆</strong> on the <em>whole</em></td><td>Strong lifecycle ownership: deleting the whole destroys its parts! ShopEasy: <code>Customer 1 ◆— 1 Cart</code>; <code>Cart 1 ◆— 0..* CartItem</code>; <code>Order 1 ◆— 1..* OrderItem</code></td></tr>
  <tr><td><strong>Generalization</strong></td><td>Solid line + <strong>hollow closed triangle △</strong> on the <em>parent</em></td><td>Inheritance ("Is-A"): <code>Customer —△ User</code>, <code>Administrator —△ User</code>; <code>CardPayment —△ Payment</code>, <code>BankTransferPayment —△ Payment</code></td></tr>
  <tr><td><strong>Realization</strong></td><td><strong>Dashed</strong> line + <strong>hollow closed triangle △</strong> on the <em>interface</em></td><td>Class implements an interface contract: <code>PaystackAdapter - -△ «interface» IPayment</code></td></tr>
  <tr><td><strong>Dependency</strong></td><td><strong>Dashed</strong> line + open arrowhead (<code>- - -&gt;</code>)</td><td>Temporary usage / parameter / enum reference: <code>Order - - -&gt; OrderStatus</code></td></tr>
</tbody></table></div>
<p><strong>Key Design Insight from Lab 1.3 (Slide 18):</strong> Why does <code>OrderItem</code> store its own <code>unitPrice</code> even though <code>Product</code> already has a <code>price</code>? <strong>So a later price change on <code>Product</code> never retroactively corrupts historical orders!</strong> And why is <code>OrderItem — Product</code> a plain <em>association</em> (not composition)? Because a <code>Product</code> exists independently in the catalogue even if an order is deleted!</p>`},
    {h:'Worked example 1 (exam level): Complete ShopEasy Class Model (CD01 — Lab 1.3)', html:`<ul>
  <li><strong>Abstract Classes (italic):</strong> <em><code>User</code></em> (generalized by <code>Customer</code>, <code>Administrator</code>); <em><code>Payment</code></em> with abstract operation <em><code>+process() : boolean</code></em> (generalized by <code>CardPayment</code>, <code>BankTransferPayment</code>).</li>
  <li><strong>Enumeration:</strong> <code>«enumeration» OrderStatus { PENDING, PAID, SHIPPED, DELIVERED, CANCELLED }</code> (used by <code>Order</code> via a dashed <strong>Dependency</strong>).</li>
  <li><strong>Compositions (◆ on whole):</strong> <code>Customer 1 ◆— 1 Cart</code> (deleting customer deletes cart); <code>Cart 1 ◆— 0..* CartItem</code>; <code>Order 1 ◆— 1..* OrderItem</code>.</li>
  <li><strong>Associations:</strong> <code>Customer 1 —places— 0..* Order</code>; <code>Order 1 —paid by— 0..1 Payment</code>; <code>Order 0..* —applies— 0..1 Coupon</code>; <code>Order 1 —refunded by— 0..1 Refund</code>; <code>Administrator 1 —manages— 0..* Product</code>; <code>CartItem * —— 1 Product</code>; <code>OrderItem * —— 1 Product</code>.</li>
</ul>`},
    {h:'Worked example 2 (exam level): ShopEasy Object Diagram Snapshot — Ada Obi\'s Order ORD-5001 (Lab 1.4)', html:`<p><strong>Scenario:</strong> Customer Ada Obi (<code>C1001</code>) places <code>ORD-5001</code> for 2 wireless mice (₦7,500 each) + 1 USB keyboard (₦15,000) = ₦30,000 subtotal, applies coupon <code>SAVE10</code> (10% off) → <strong>₦27,000</strong> paid by card (status <code>PAID</code>).</p>
<ul>
  <li><strong>Objects (MUST be <u>underlined</u> with concrete slot values):</strong>
    <ul>
      <li><code><u>ada : Customer</u></code> [<code>userId = "C1001", name = "Ada Obi"</code>]</li>
      <li><code><u>ord5001 : Order</u></code> [<code>orderId = "ORD-5001", total = 27000.00, status = PAID</code>]</li>
      <li><code><u>item1 : OrderItem</u></code> [<code>qty = 2, unitPrice = 7500.00</code>] linked to <code><u>mouse : Product</u></code></li>
      <li><code><u>item2 : OrderItem</u></code> [<code>qty = 1, unitPrice = 15000.00</code>] linked to <code><u>keyboard : Product</u></code></li>
      <li><code><u>pay1 : CardPayment</u></code> [<code>amount = 27000.00, status = APPROVED</code>] and <code><u>save10 : Coupon</u></code> [<code>code = "SAVE10", discount = 10%</code>]</li>
    </ul>
  </li>
  <li><strong>Verification checks (Lab 1.4 Slide 14):</strong> Every link matches an association in <code>CD01</code>; arithmetic checks out (<code>2×7500 + 15000 = 30000 − 10% = 27000</code>); two <code>OrderItem</code>s satisfy <code>1..*</code> multiplicity; and notice <code>pay1</code> is a <strong><code>CardPayment</code></strong> — NOT abstract <code>Payment</code>!</li>
</ul>`},
    {h:'Common mistakes and traps (Labs 1.3 & 1.4)', html:`<ul>
  <li><strong>Putting an abstract class in an Object Diagram (Lab 1.4 Exercise!):</strong> You CANNOT have <code><u>pay1 : Payment</u></code> because <code>Payment</code> is abstract and cannot be instantiated — every runtime object must belong to a concrete subclass (<code>CardPayment</code> or <code>BankTransferPayment</code>)!</li>
  <li><strong>Using composition everywhere:</strong> <code>OrderItem — Product</code> is a plain association (not composition!) because deleting an order must NOT delete the product from the catalogue.</li>
  <li><strong>Reversing multiplicities or arrows:</strong> Read each end aloud: <em>"one Customer places zero or more Orders"</em> (<code>0..*</code> goes on the <code>Order</code> end!). Hollow triangle goes on the <em>parent</em>; diamond goes on the <em>whole</em>.</li>
  <li><strong>Object diagram notation errors:</strong> Forgetting to <u>underline</u> object headers, or drawing multiplicities / generalization arrows on an object diagram (object diagrams show ONLY concrete instances and plain links!).</li>
</ul>`},
    {h:'How it connects', html:`<p>Every message on a Sequence Diagram (<strong>S9</strong>) must exist as an operation on its receiving class here; the <code>OrderStatus</code> enumeration maps directly to the states in the State Machine Diagram (<strong>S9</strong>); and all domain classes here get grouped into packages in the Package Diagram (<strong>S10</strong>).</p>`},
    {kind:'exam', h:'In the exam', html:`<p>Know all 6 relationship arrow styles cold, justify Composition vs Aggregation vs Association (e.g. why <code>Order — OrderItem</code> is composition while <code>OrderItem — Product</code> and <code>Order — Coupon</code> are associations), explain why <code>OrderItem</code> stores <code>unitPrice</code>, and explain why abstract classes cannot appear in Object Diagrams.</p>`}
  ],
  qa:[
    {kind:'Tricky', q:'Can an Object Diagram contain an instance of the abstract class Payment (e.g. pay1 : Payment)? Explain (Lab 1.4).', a:`<p><strong>No!</strong> An object diagram represents concrete runtime instances in memory. Because <code>Payment</code> is an <em>abstract</em> class, it cannot be instantiated — every runtime payment object must be an instance of a concrete subclass such as <code><u>pay1 : CardPayment</u></code> or <code><u>pay2 : BankTransferPayment</u></code>.</p>`},
    {kind:'Application', q:'In ShopEasy, should Coupon – Order be Composition, Aggregation, or Association? Justify (Lab 1.3).', a:`<p><strong>Association</strong> (<code>Order 0..* —applies— 0..1 Coupon</code>). A coupon exists independently in the marketing catalogue before any order uses it, can be applied to many different orders, and is NOT destroyed when an order is deleted — ruling out composition.</p>`},
    {kind:'Understanding', q:'Why does OrderItem store its own unitPrice attribute when Product already has a price attribute?', a:`<p>To preserve historical financial accuracy: if an administrator later updates the price of a Product in the catalogue, existing past OrderItems retain the exact <code>unitPrice</code> that the customer actually paid.</p>`},
    {kind:'Definition', q:'List the exact visual differences between a Class Diagram and an Object Diagram.', a:`<p>A <strong>Class Diagram</strong> shows blueprints (un-underlined class names, attributes + types, operations, multiplicities, generalization/composition arrows). An <strong>Object Diagram</strong> shows a single runtime snapshot (<u>underlined</u> <code>name : Class</code> headers, concrete slot values, no operations compartment, and plain solid links without multiplicities or inheritance arrows).</p>`},
    {kind:'Definition', q:'Compare Aggregation, Composition, Generalization, and Realization symbols in UML.', a:`<p><strong>Aggregation:</strong> solid line + hollow diamond ◇ on whole. <strong>Composition:</strong> solid line + filled diamond ◆ on whole. <strong>Generalization:</strong> solid line + hollow closed triangle △ on superclass. <strong>Realization:</strong> dashed line + hollow closed triangle △ on interface.</p>`},
    {kind:'Application', q:'How are abstract classes, abstract operations, and enumerations represented in a UML Class Diagram?', a:`<p>Abstract class names and abstract operations are written in <em>italics</em>. Enumerations use the <code>«enumeration»</code> stereotype above the class name and list fixed uppercase literals (e.g. <code>PENDING, PAID, SHIPPED, DELIVERED, CANCELLED</code>) in the compartment below.</p>`}
  ]
}
]);
