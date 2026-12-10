addPast('sen301', [
  {
    paper: 'SEN 301 — 2025/2026 First Semester Examination (Exam.pdf)',
    note: '2 Hours · Section A: Q1 (Compulsory, 17 mks) + Any 1 of Q2–Q3 (16 mks) · Section B: Any 2 of Q4–Q6 (16 mks each) = 65 marks',
    items: [
      {
        label: 'Q1 (Section A Compulsory, 17 marks) — Systems Characteristics, IT vs IS & OO Advantage',
        marks: 17,
        q: `<p>(a) An organization replaces a manual information system with a computerized OO one. Using systems characteristics (boundary, environment, input/output, control, feedback, emergent properties), analyze how the system changes (7 mks). (b) Explain how confusing IT with IS during planning/analysis negatively affects object identification and requirements in OOAD (5 mks). (c) Justify why object orientation provides a more natural modelling approach than structured, process-centred methodology (5 mks).</p>`,
        a: `<p><strong>(a) Impact of Computerization on Six System Characteristics (7 mks):</strong></p>
<ul>
  <li><strong>Boundary:</strong> Expands as manual clerical tasks (sorting, calculations, ledger updates) move inside the software boundary; interfaces with humans become UI screens/APIs.</li>
  <li><strong>Environment:</strong> External stakeholders remain outside, but now include digital partners (payment gateways, cloud hosts, regulatory APIs).</li>
  <li><strong>Input/Output:</strong> Paper forms and typed reports shift to structured digital inputs (forms, barcodes, webhooks) and automated outputs (dashboards, PDFs, alerts).</li>
  <li><strong>Control:</strong> Manual supervisory checks become automated validation rules, role-based access control, and database constraints enforced on every transaction.</li>
  <li><strong>Feedback:</strong> Slow monthly paper audits become near-real-time telemetry, error logs, and KPI alerts enabling rapid operational correction.</li>
  <li><strong>Emergent Properties:</strong> Capabilities emerge that no manual desk possessed — instant cross-branch search, automated audit trails, concurrent multi-user access, and predictive reporting.</li>
</ul>
<p><strong>(b) Confusing IT with IS (5 mks):</strong> IT is only hardware/software/networks; IS is the socio-technical whole (people, processes, rules, data, IT). Treating an IS project as an IT purchase during analysis causes teams to focus on servers/tools rather than business workflows — producing missed stakeholder requirements, technology-biased classes (e.g. database tables instead of domain objects), and software that staff reject.</p>
<p><strong>(c) Why OO Beats Structured Process-Centred Modelling (5 mks):</strong> Business processes change often, whereas core domain entities (Customer, Invoice, Account) stay stable. OO maps real-world entities directly to cohesive objects bundling state and behaviour (encapsulation), supports reuse via inheritance/polymorphism, and isolates change — whereas structured DFDs separate data from procedures so one schema change ripples across many functions.</p>`
      },
      {
        label: 'Q2 (Section A, 16 marks) — Iterative SDLC, Methodology Comparison & Early Tech Commitment',
        marks: 16,
        q: `<p>(a) Explain how the iterative refinement nature of the SDLC supports OOAD in identifying and refining classes, attributes, and behaviours (6 mks). (b) Compare Waterfall, Throwaway Prototyping, and Agile for a complex, reliability-critical OO system with unclear requirements (6 mks). (c) Using SDLC principles, explain why early commitment to technology decisions undermines system quality and object model stability (4 mks).</p>`,
        a: `<p><strong>(a) Iterative Refinement in OOAD (6 mks):</strong> Real domains are too complex to model perfectly in one pass (Gall's Law). Iteration lets analysts start with high-level use cases and coarse domain classes, validate them with stakeholders, and progressively uncover missing attributes, edge-case behaviours, associations, and interfaces — refactoring coupling down and cohesion up across cycles.</p>
<p><strong>(b) Waterfall vs Throwaway Prototyping vs Agile (6 mks):</strong></p>
<ul>
  <li><strong>Waterfall:</strong> Unsuitable here — freezing unclear requirements upfront traps misunderstandings until late testing, making rework astronomically expensive.</li>
  <li><strong>Throwaway Prototyping:</strong> Very strong for the analysis phase — rapid disposable mockups clarify unclear requirements cheaply, then get discarded so the reliability-critical production system is engineered cleanly from scratch.</li>
  <li><strong>Agile:</strong> Strong adaptability through short sprints and continuous feedback, but for reliability-critical systems it must be paired with rigorous architecture, formal verification, and non-functional testing so incremental shortcuts do not erode safety.</li>
</ul>
<p><strong>(c) Risks of Early Technology Commitment (4 mks):</strong> SDLC separates <em>logical design</em> (what the domain needs) from <em>physical design</em> (how a specific stack implements it). Locking in a vendor/database/framework during analysis violates the Principle of Least Commitment and leaks physical constraints into domain classes, hurting portability, maintainability, and object-model stability whenever technology evolves.</p>`
      },
      {
        label: 'Q3 (Section A, 16 marks) — UML Notation vs Methodology, Analysis→Design Transition & System Thinking',
        marks: 16,
        q: `<p>(a) Explain why UML is described as a notation rather than a methodology and discuss implications for OOAD practice (5 mks). (b) Analyze how use-case diagrams, use-case narratives, and class diagrams collectively support the transition from requirements analysis to logical design (6 mks). (c) Discuss risks of relying on UML diagrams without proper system thinking in large OO projects (5 mks).</p>`,
        a: `<p><strong>(a) UML = Notation, Not Methodology (5 mks):</strong> UML specifies standardized graphical symbols and semantics (what boxes, arrows, and lifelines mean), NOT a lifecycle process (which phases to run, in what order, or how to manage risk). <em>Implication:</em> Teams must pair UML with a methodology (e.g. USDP/RUP or Agile) to govern when each diagram is created, reviewed, and refined.</p>
<p><strong>(b) From Analysis to Logical Design (6 mks):</strong> (1) <strong>Use-case diagrams</strong> define the system boundary, external actors, and high-level goals. (2) <strong>Use-case narratives</strong> document step-by-step main/alternate flows, preconditions, and business rules — systematically exposing domain nouns (candidate classes/attributes) and verbs (candidate operations) via Noun-Verb Analysis. (3) <strong>Class diagrams</strong> formalize those candidates into a cohesive logical model with visibilities, relationships, and multiplicities.</p>
<p><strong>(c) UML Without Systems Thinking (5 mks):</strong> Produces "diagram-driven" silos: inconsistent diagrams across teams, missing system boundaries and external environment constraints, overlooked emergent/non-functional properties (security, scalability), and technically valid UML models that solve the wrong organizational problem.</p>`
      },
      {
        label: 'Q4 (Section B, 16 marks) — Use-Case Decomposition, Include/Extend/Depends On & Validation Role',
        marks: 16,
        q: `<p>(a) Explain how use-case modelling supports functional decomposition while remaining consistent with OO philosophy (5 mks). (b) Critically analyze <code>includes</code> (uses), <code>extends</code>, and <code>depends on</code> relationships regarding reuse, complexity management, and development sequencing (6 mks). (c) Justify why use cases are not functional requirements yet remain essential for defining and validating them during OOAD (5 mks).</p>`,
        a: `<p><strong>(a) Functional Decomposition + OO Consistency (5 mks):</strong> Use cases break a large system into manageable user-goal slices (functional decomposition at the external black-box behaviour level) rather than procedural subroutines. Because each use case's narrative is subsequently realized by collaborating domain objects (class &amp; sequence diagrams), it transitions seamlessly into OO design.</p>
<p><strong>(b) Critical Analysis of Relationships (6 mks):</strong></p>
<ul>
  <li><strong><code>&lt;&lt;include&gt;&gt;</code> (uses):</strong> Mandatory shared sub-behaviour (Base → Included). Maximizes <em>reuse</em> and eliminates duplication, though excessive chaining can fragment simple flows.</li>
  <li><strong><code>&lt;&lt;extend&gt;&gt;</code>:</strong> Optional/conditional behaviour injected at an extension point (Extension → Base). Controls <em>complexity</em> by keeping the happy-path base use case uncluttered.</li>
  <li><strong><code>depends on</code></strong> <span class="tag">Outside slides</span>: Captures prerequisite ordering between use cases (e.g., <em>Track Order</em> depends on <em>Place Order</em>). Directly drives <em>development sequencing</em> and sprint planning.</li>
</ul>
<p><strong>(c) Why Use Cases ≠ Functional Requirements Yet Remain Essential (5 mks):</strong> Functional requirements are atomic, testable "shall" statements; use cases are goal-driven interaction stories bundling multiple FRs with actors, triggers, and alternate paths. They are essential because they provide context, uncover missing edge cases, let non-technical stakeholders validate scope, and serve as blueprints for end-to-end acceptance tests.</p>`
      },
      {
        label: 'Q5 (Section B, 16 marks) — Top-Down vs Bottom-Up Interviewing',
        marks: 16,
        q: `<p>Supporting an organization after a data-processing outage with conflicting recovery reports: (a) Explain the difference between top-down and bottom-up interview approaches (6 marks each). (b) List 5 instances requiring top-down interviews (5 marks). (c) List 5 instances requiring bottom-up interviews (5 marks).</p>`,
        a: `<div class="warn"><span class="tag w">Slide issue — Exam Mark-Sum Discrepancy</span>The question header states <strong>16 marks</strong>, while the printed sub-marks read "6 marks each" (12) + 5 + 5 = <strong>22 marks</strong>. Answer all parts thoroughly regardless!</div>
<div class="ext"><span class="tag">Outside slides</span>Detailed top-down vs bottom-up interview frameworks are drawn from standard systems-analysis literature.</div>
<p><strong>(a) Top-Down (Funnel) vs Bottom-Up (Pyramid) Interviews:</strong> <strong>Top-down</strong> starts with broad, open-ended strategic questions (goals, SLAs, overall impact) and progressively narrows to specific technical details. <strong>Bottom-up</strong> starts with concrete, narrow factual questions (exact timestamps, error logs, specific actions taken) and builds upward to identify systemic patterns and root causes.</p>
<p><strong>(b) 5 Instances for Top-Down Interviews:</strong> (1) Interviewing executives/directors on overall outage business impact and SLA priorities; (2) Defining initial scope of a post-incident review; (3) Exploring an unfamiliar organizational domain before drilling into subsystems; (4) Aligning cross-department recovery policies between IT, security, and business units; (5) Allowing senior stakeholders to voice broad concerns freely before probing details.</p>
<p><strong>(c) 5 Instances for Bottom-Up Interviews:</strong> (1) Reconciling conflicting recovery timelines by verifying exact server logs and operator actions; (2) Performing technical root-cause analysis with front-line engineers; (3) Interviewing defensive or stressed responders (specific factual openers are less threatening); (4) Verifying exact failure edge cases and alert thresholds; (5) Discovering undocumented operational workarounds used by support staff.</p>`
      },
      {
        label: 'Q6 (Section B, 16 marks) — AVS Video Store Functional vs Non-Functional Requirements',
        marks: 16,
        q: `<p>Given the AVS Video Store scenario (cataloguing videos into database, valid AVS card required to rent for 3 days, checking no overdue videos and no unpaid overdue fees before renting, morning manager report of overdue videos, calling customers ≥ 2 days overdue, manager removing damaged videos and optionally charging customer): Categorize the requirements into Functional and Non-Functional requirements (16 marks).</p>`,
        a: `<p><strong>Functional Requirements (FR — what the system must do):</strong></p>
<ol>
  <li><strong>Video Cataloguing:</strong> The system shall allow staff to catalogue and enter each new video into the video database before shelving.</li>
  <li><strong>Customer Card Validation:</strong> The system shall verify that a customer holds a valid AVS customer card before processing any rental.</li>
  <li><strong>3-Day Rental Recording:</strong> The system shall record video rentals with a standard 3-day loan period and compute due dates automatically.</li>
  <li><strong>Overdue Video Blocking:</strong> Before completing a rental, the system shall check for any unreturned overdue videos and block new rentals until all overdue videos are returned and overdue fees are paid.</li>
  <li><strong>Unpaid Fee Blocking:</strong> The system shall also block new rentals if a customer has returned overdue videos but still has an unpaid overdue fee.</li>
  <li><strong>Daily Overdue Report:</strong> The system shall generate and print a morning report listing all overdue videos (flagging those ≥ 2 days overdue so the manager can call customers).</li>
  <li><strong>Damaged Video Removal &amp; Billing:</strong> The system shall allow the store manager to remove returned damaged videos from the database and optionally record a damage charge against the customer.</li>
</ol>
<p><strong>Non-Functional Requirements (NFR — quality constraints implied by the scenario):</strong></p>
<ol>
  <li><strong>Security / Role-Based Access Control:</strong> Sensitive actions (printing overdue reports, removing damaged videos, levying damage charges) must be restricted to authorized <em>Store Managers</em>.</li>
  <li><strong>Data Integrity &amp; Consistency:</strong> Rental eligibility checks (overdue items and unpaid fees) must reflect real-time, accurate database state across all store terminals.</li>
  <li><strong>Availability / Timeliness:</strong> The overdue report must be reliably generated every morning before store opening; checkout checks must respond within seconds.</li>
  <li><strong>Auditability / Traceability:</strong> Removals of damaged inventory and optional customer damage charges must be logged for financial and inventory accountability.</li>
  <li><strong>Usability:</strong> Store clerks and managers should be able to process rentals, returns, and morning reports quickly with minimal training.</li>
</ol>`
      }
    ]
  },
  {
    paper: 'SEN 301 — Class Exercises & Lab Synthesis (ExpressCare Tele-Pharmacy + ShopEasy UML)',
    note: 'Real SEN 301 class exercise (Group 3 ExpressCare Tele-Pharmacy) + ShopEasy 9-diagram cross-check',
    items: [
      {
        label: 'ExpressCare Tele-Pharmacy — Noun-Verb Analysis, CRC Cards & Core Domain Model',
        marks: 15,
        q: `<p>For the ExpressCare Tele-Pharmacy System class exercise (patients upload prescriptions, pharmacists verify drug interactions and stock, invoices are generated and paid, and dispatch riders deliver medication): (a) identify primary and secondary actors and core use cases; (b) produce CRC cards for <code>Prescription</code>, <code>Pharmacist</code>, <code>Invoice</code>, and <code>DispatchRider</code>; and (c) specify core class relationships with multiplicities.</p>`,
        a: `<p><strong>(a) Actors &amp; Core Use Cases:</strong></p>
<ul>
  <li><strong>Primary Actors:</strong> Patient (uploads prescription, pays invoice, tracks delivery), Pharmacist (verifies prescription, dispenses medication), DispatchRider (picks up and delivers medication, records delivery confirmation).</li>
  <li><strong>Secondary Actors:</strong> Payment Gateway (authorizes payment), SMS/Notification Service (alerts patient on dispatch).</li>
  <li><strong>Use Cases:</strong> <em>Upload Prescription</em>, <em>Verify &amp; Approve Prescription</em> (<code>&lt;&lt;include&gt;&gt;</code> <em>Check Inventory &amp; Drug Interactions</em>), <em>Generate &amp; Pay Invoice</em> (<code>&lt;&lt;extend&gt;&gt;</code> <em>Apply Insurance/Discount</em>), <em>Assign &amp; Complete Delivery</em>.</li>
</ul>
<p><strong>(b) Four Core CRC Cards (from Class Exercise Task 2.2):</strong></p>
<ul>
  <li><strong>Prescription:</strong> <em>Responsibilities:</em> store patient reference, prescribed drug items, dosage, upload timestamp, verification status (<code>PENDING</code>/<code>APPROVED</code>/<code>REJECTED</code>). <em>Collaborators:</em> <code>Patient</code>, <code>Pharmacist</code>, <code>PrescriptionItem</code>, <code>Invoice</code>.</li>
  <li><strong>Pharmacist:</strong> <em>Responsibilities:</em> review uploaded prescriptions, verify dosage/interactions, approve or reject prescription, authorize dispensing. <em>Collaborators:</em> <code>Prescription</code>, <code>Medication</code>, <code>Invoice</code>.</li>
  <li><strong>Invoice:</strong> <em>Responsibilities:</em> calculate itemized medication subtotal + delivery fee, track payment status, issue receipt upon approval. <em>Collaborators:</em> <code>Prescription</code>, <code>Payment</code>, <code>Patient</code>.</li>
  <li><strong>DispatchRider:</strong> <em>Responsibilities:</em> accept assigned delivery order, update transit status, capture patient delivery confirmation/OTP. <em>Collaborators:</em> <code>Delivery</code>, <code>Invoice</code>, <code>Patient</code>.</li>
</ul>
<p><strong>(c) Core Relationships &amp; Multiplicities:</strong> <code>Patient 1 ——— 0..* Prescription</code> (association); <code>Prescription 1 ◆——— 1..* PrescriptionItem</code> (composition — items cannot outlive the prescription); <code>PrescriptionItem * ——— 1 Medication</code> (association — medication catalogue exists independently); <code>Pharmacist 1 ——— 0..* Prescription</code> (verifies); <code>Prescription 1 ——— 0..1 Invoice</code>; <code>Invoice 1 ——— 0..1 Delivery</code>; <code>DispatchRider 1 ——— 0..* Delivery</code>.</p>`
      },
      {
        label: 'ShopEasy E-Commerce — End-to-End Cross-Diagram Consistency Check (Labs 1.1–1.9)',
        marks: 16,
        q: `<p>Using the ShopEasy E-Commerce Order &amp; Payment System across all nine UML labs, explain how consistency is enforced across: (a) Class Diagram (<code>CD01</code>) and Object Diagram (<code>OD01</code>); (b) Class Diagram (<code>CD01</code>), Sequence Diagram (<code>SD01</code>), and State Machine Diagram (<code>SM01</code>); and (c) Component (<code>CMP01</code>), Deployment (<code>DD01</code>), and Layered Package (<code>PKG02</code>) diagrams.</p>`,
        a: `<p><strong>(a) Class (<code>CD01</code>) ↔ Object (<code>OD01</code>):</strong> Every instance in <code>OD01</code> (<code><u>ada : Customer</u></code>, <code><u>ord5001 : Order</u></code>, <code><u>item1 : OrderItem</u></code>, <code><u>pay1 : CardPayment</u></code>) must instantiate a <em>concrete</em> class from <code>CD01</code> — abstract <code>Payment</code> can never appear as an object. Every link must correspond to a declared association in <code>CD01</code> (e.g., no direct link from <code>pay1</code> to <code>mouse : Product</code>), and slot counts/totals must obey multiplicities and business math (2×7,500 + 1×15,000 = 30,000; 10% coupon <code>SAVE10</code> → 27,000).</p>
<p><strong>(b) Class (<code>CD01</code>) ↔ Sequence (<code>SD01</code>) ↔ State Machine (<code>SM01</code>):</strong> Every message received by a lifeline in <code>SD01</code> (e.g., <code>calculateTotal()</code>, <code>applyCoupon()</code>, <code>setStatus()</code> on <code>:Order</code>) must exist as a public operation on that class in <code>CD01</code>. Similarly, the top-level states in <code>SM01</code> (<code>Pending</code>, <code>Paid</code>, <code>Shipped</code>, <code>Delivered</code>, <code>Cancelled</code>) must match the literals of <code>&lt;&lt;enumeration&gt;&gt; OrderStatus</code> in <code>CD01</code> (with <code>InTransit</code> and <code>OutForDelivery</code> nested inside composite state <code>Shipped</code>).</p>
<p><strong>(c) Component (<code>CMP01</code>) ↔ Deployment (<code>DD01</code>) ↔ Package (<code>PKG01</code>/<code>PKG02</code>):</strong> Components in <code>CMP01</code> (<code>Web Storefront</code>, <code>Catalogue Service</code>, <code>Order Service</code>, <code>Payment Service</code>) communicate strictly via ball/socket interfaces (<code>IProductCatalog</code>, <code>IOrder</code>, <code>IPayment</code>, <code>IGatewayAPI</code>) and compile into deployable artifacts in <code>DD01</code> (<code>shop-web.war</code>, <code>order-svc.jar</code>, <code>payment-svc.jar</code> inside <code>Application Runtime</code> on <code>Web Server</code>; <code>shopdb</code> inside <code>MySQL</code> on <code>Database Server</code>). In <code>PKG01</code>/<code>PKG02</code>, domain classes are grouped into cycle-free packages inside the <code>Domain</code> layer, which depends on no other layer so business rules stay testable without UI or database.</p>`
      }
    ]
  }
]);
