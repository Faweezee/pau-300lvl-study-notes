/* 30-sen301-10-topics-a.js */
addTopics('sen301', [
  {
    id: 'S1',
    title: 'Systems Thinking, IT vs IS & the SDLC (Waterfall, Prototyping, Agile)',
    short: 'Systems & SDLC',
    meta: 'Weeks 1–2 · Lectures 1–2 · Exam Q1 & Q2',
    difficulty: 2,
    exam: 'Guaranteed Section A (Q1/Q2)',
    sections: [
      {
        kind: 'idea',
        html: `An <strong>Information System (IS)</strong> is a socio-technical system of people, processes, data, and technology — NOT just hardware/software (IT). Building one reliably requires <strong>systems thinking</strong> (boundary, environment, inputs/outputs, control, feedback, emergent properties) guided by an iterative <strong>Software Development Life Cycle (SDLC)</strong>.`
      },
      {
        h: 'Why it exists',
        html: `<p>Software projects fail most often when teams jump straight into coding or pick a database/framework before understanding the business problem. Separating <strong>analysis</strong> (what the system must do) from <strong>logical design</strong> (how objects collaborate) and <strong>physical design</strong> (specific technology) prevents expensive rework and unstable object models.</p>`
      },
      {
        h: 'An everyday analogy',
        html: `<p>Confusing <strong>IT</strong> with <strong>IS</strong> is like confusing bricks and plumbing (IT) with a working hospital (IS). Buying faster servers does not fix a broken patient-intake workflow — you must redesign the whole system (people, rules, records, and software) together.</p>`
      },
      {
        kind: 'def',
        h: 'Core definitions (Lectures 1–2)',
        html: `<ul>
  <li><strong>System Characteristics:</strong> <em>Boundary</em> (what is inside vs outside system control), <em>Environment</em> (external actors/systems outside the boundary), <em>Input/Output</em> (data/events entering and leaving), <em>Control</em> (rules/validations enforcing correctness), <em>Feedback</em> (monitoring outputs to adjust behaviour), and <em>Emergent Properties</em> (system-wide capabilities like real-time analytics that no single part has alone).</li>
  <li><strong>IT vs IS:</strong> <strong>IT</strong> = hardware, software, networks, databases. <strong>IS</strong> = IT + people + business processes + organizational data working together toward business goals.</li>
  <li><strong>SDLC Phases:</strong> Planning → Analysis → Design (Logical then Physical) → Implementation → Testing/Verification → Deployment &amp; Maintenance.</li>
  <li><strong>Coupling &amp; Cohesion:</strong> Aim for <strong>low coupling</strong> (minimal inter-module dependencies) and <strong>high cohesion</strong> (each class/module has one clear, focused responsibility).</li>
</ul>`
      },
      {
        h: 'Comparing SDLC Methodologies (Exam Q2b)',
        html: `<div class="tablewrap"><table><thead><tr><th>Methodology</th><th>How it works</th><th>Best fit</th><th>Risk for unclear, reliability-critical systems</th></tr></thead><tbody>
  <tr><td><strong>Waterfall</strong></td><td>Strict sequential phases; sign-off before next phase</td><td>Stable, well-understood requirements</td><td>High risk — unclear requirements freeze errors until late testing</td></tr>
  <tr><td><strong>Throwaway Prototyping</strong></td><td>Build quick, disposable mockups during analysis to clarify requirements, then discard and build cleanly</td><td>Unclear requirements where reliability matters</td><td>Great for clarifying requirements early without shipping hacky code</td></tr>
  <tr><td><strong>Agile (Iterative/Incremental)</strong></td><td>Short time-boxed sprints delivering working increments with continuous stakeholder feedback</td><td>Evolving requirements, rapid value delivery</td><td>Strong adaptability, but reliability-critical systems still need disciplined architecture &amp; verification</td></tr>
</tbody></table></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Early commitment to technology (Exam Q2c):</strong> Choosing a specific vendor/database during analysis forces physical constraints into the domain model, undermining object-model stability whenever tech changes.</li>
  <li><strong>Treating Agile as "no design":</strong> Agile still uses iterative OOAD refinement — classes, attributes, and behaviours evolve across sprints.</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p><strong>Exam Q1 (17 mks)</strong> tested systems characteristics during computerization, IT vs IS confusion, and why OO beats process-centred modelling. <strong>Exam Q2 (16 mks)</strong> tested iterative SDLC refinement, comparing Waterfall vs Throwaway Prototyping vs Agile, and why early tech commitment hurts quality.</p>`
      }
    ],
    qa: [
      { kind: 'Understanding', q: 'Distinguish between Information Technology (IT) and an Information System (IS).', a: '<p><strong>IT</strong> refers strictly to technical infrastructure (hardware, software, networks, databases). An <strong>IS</strong> is the complete socio-technical system combining IT, people, business procedures, and organizational data to achieve business goals.</p>' },
      { kind: 'Application', q: 'How does computerizing a manual system change its boundary, control, feedback, and emergent properties?', a: '<p>The <strong>boundary</strong> expands to automate tasks formerly done by clerks; <strong>control</strong> shifts from manual checks to automated validation rules; <strong>feedback</strong> becomes near-real-time (dashboards, alerts); and new <strong>emergent properties</strong> appear (audit trails, instant cross-branch reporting) that no paper ledger had.</p>' },
      { kind: 'Exam style', marks: 6, q: 'Why is Throwaway Prototyping often safer than Waterfall for a reliability-critical system with unclear requirements?', a: '<p>Waterfall locks in misunderstood requirements early and discovers defects too late. Throwaway Prototyping lets stakeholders validate screens and workflows cheaply during analysis, then <em>discards</em> the quick-and-dirty prototype so the production system is engineered cleanly for high reliability.</p>' },
      { kind: 'Understanding', q: 'Why does early commitment to a specific technology undermine object-model stability?', a: '<p>Binding analysis to a specific database, UI framework, or vendor couples domain classes to physical implementation details. When requirements or technology change, the entire domain model must be rewritten instead of just the physical layer.</p>' },
      { kind: 'Definition', q: 'Define coupling and cohesion and state the OO design goal.', a: '<p><strong>Coupling</strong> is the degree of interdependence between modules/classes; <strong>cohesion</strong> is how closely related the responsibilities inside a single module/class are. The OO goal is <strong>low coupling and high cohesion</strong>.</p>' },
      { kind: 'Tricky', q: 'How does iterative refinement in the SDLC help refine classes, attributes, and behaviours?', a: '<p>Each iteration revisits analysis and design with fresh stakeholder feedback: initial coarse domain nouns become cohesive classes, missing attributes/constraints emerge, and responsibilities are redistributed to reduce coupling.</p>' }
    ]
  },
  {
    id: 'S2',
    title: 'Object-Oriented Analysis & UML (Notation vs Methodology)',
    short: 'OO & UML',
    meta: 'Week 2–3 · Lectures 2–3 · Exam Q1(c) & Q3',
    difficulty: 2,
    exam: 'High — Section A (Q1c & Q3)',
    sections: [
      {
        kind: 'idea',
        html: `<strong>Object-Oriented Analysis and Design (OOAD)</strong> models a system around real-world <strong>objects</strong> that bundle state (attributes) and behaviour (methods) together — making models far more resilient to change than structured process-centred methods. <strong>UML</strong> is the standardized <em>visual notation</em> for drawing those models, NOT a development methodology.`
      },
      {
        h: 'Why it exists',
        html: `<p>Structured/process-centred methods (DFDs, separate data and procedures) scatter business logic across functions: changing one data structure ripples through dozens of procedures. OOAD localizes data and the operations on it inside cohesive classes so real-world concepts map 1-to-1 to software entities.</p>`
      },
      {
        h: 'An everyday analogy',
        html: `<p><strong>UML vs Methodology:</strong> Musical staff notation (UML) lets any musician read and write a symphony, but it does not tell you <em>how</em> to compose a song or in what order to rehearse (Methodology — e.g. Unified Process, Scrum, Agile). You need both!</p>`
      },
      {
        kind: 'def',
        h: 'Core OO principles & UML basics (Lectures 2–3)',
        html: `<ul>
  <li><strong>Class &amp; Object:</strong> A <em>class</em> is a blueprint defining attributes and operations; an <em>object</em> is a runtime instance with unique identity, state, and behaviour.</li>
  <li><strong>Encapsulation:</strong> Bundling data and methods while hiding internal representation behind a controlled public interface (protects invariants).</li>
  <li><strong>Abstraction:</strong> Exposing only the essential features relevant to a given perspective while suppressing irrelevant detail.</li>
  <li><strong>Inheritance (Generalization):</strong> A subclass inherits attributes and operations from a superclass (<code>is-a</code> relationship) and may extend or override them.</li>
  <li><strong>Polymorphism:</strong> Different subclasses respond to the same message/operation in their own specialized way (e.g., <code>Payment.process()</code> behaving differently for <code>CardPayment</code> vs <code>BankTransfer</code>).</li>
  <li><strong>UML (Unified Modeling Language):</strong> A standard visual <em>notation</em> (14 diagram types grouped into Structural and Behavioural) — it defines diagram syntax/semantics, NOT project lifecycle steps.</li>
</ul>`
      },
      {
        h: 'How UML diagrams bridge Analysis to Logical Design (Exam Q3b–c)',
        html: `<ol class="steps">
  <li><strong>Use-Case Diagrams</strong> capture the system boundary, external actors, and high-level user goals.</li>
  <li><strong>Use-Case Narratives (Descriptions)</strong> spell out main/alternate flows, preconditions, and postconditions — exposing candidate domain nouns (classes/attributes) and verbs (operations).</li>
  <li><strong>Class Diagrams</strong> formalize those nouns and verbs into a cohesive logical design with multiplicities, associations, and interfaces.</li>
</ol>
<p><strong>Risk of UML without systems thinking (Exam Q3c):</strong> Drawing pretty UML diagrams in isolation produces fragmented, inconsistent models ("diagram-driven development") that miss cross-cutting business goals, external environment constraints, and feedback loops.</p>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Calling UML a methodology:</strong> Always state explicitly that UML is a <strong>notation</strong> (language), whereas UP/Agile/Waterfall are <strong>methodologies</strong> (processes).</li>
  <li><strong>Overusing inheritance instead of composition:</strong> Use inheritance only for true <code>is-a</code> subtypes; use composition/aggregation for <code>has-a</code> parts.</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p><strong>Exam Q3 (16 mks)</strong> directly tested: (a) why UML is a notation rather than a methodology, (b) how use-case diagrams, narratives, and class diagrams bridge analysis to logical design, and (c) risks of using UML without systems thinking.</p>`
      }
    ],
    qa: [
      { kind: 'Exam style', marks: 5, q: 'Why is UML described as a notation rather than a methodology, and what does this imply for OOAD practice?', a: '<p>UML defines a standardized visual vocabulary (symbols and rules for diagrams), NOT a step-by-step process or lifecycle. Therefore, teams must pair UML with a methodology (such as Unified Process or Agile) to decide <em>which</em> diagrams to draw, <em>when</em> to refine them, and <em>who</em> validates them.</p>' },
      { kind: 'Understanding', q: 'Why is OO modelling more natural and resilient than structured process-centred modelling?', a: '<p>Business processes change frequently, while core domain entities (Customer, Order, Account) stay relatively stable. OO aligns software directly with domain entities and encapsulates their data + behaviour together, isolating change.</p>' },
      { kind: 'Definition', q: 'Explain encapsulation, abstraction, inheritance, and polymorphism concisely.', a: '<p><strong>Encapsulation:</strong> hiding internal data behind a controlled interface. <strong>Abstraction:</strong> exposing essential features while hiding detail. <strong>Inheritance:</strong> subclass reusing/specializing a superclass (<code>is-a</code>). <strong>Polymorphism:</strong> one interface, multiple concrete implementations.</p>' },
      { kind: 'Application', q: 'How do use-case diagrams, use-case narratives, and class diagrams work together from analysis to logical design?', a: '<p>Use-case diagrams scope actors and goals; use-case narratives detail step-by-step interactions (revealing domain nouns and verbs); class diagrams turn those nouns/verbs into classes, attributes, operations, and relationships.</p>' },
      { kind: 'Exam style', marks: 5, q: 'What are the risks of drawing UML diagrams without systems thinking on a large project?', a: '<p>Teams optimize local diagrams while missing the overall system boundary, stakeholder goals, external interfaces, and emergent interactions — creating inconsistent diagrams, duplicated classes, and software that passes syntax checks but fails the business.</p>' },
      { kind: 'Tricky', q: 'Is "Car has an Engine" inheritance or composition? Why?', a: '<p><strong>Composition</strong> (strong <code>has-a</code>): an Engine is a part of a Car, not a subtype of Car.</p>' }
    ]
  },
  {
    id: 'S3',
    title: 'Requirements Elicitation, Functional vs Non-Functional & Interviews',
    short: 'Requirements',
    meta: 'Week 3 · Lecture 3 · Exam Q5 & Q6',
    difficulty: 2,
    exam: 'Guaranteed Section B (Q5/Q6)',
    sections: [
      {
        kind: 'idea',
        html: `<strong>Requirements analysis</strong> discovers and classifies what a system must do (<strong>functional requirements</strong>) and how well it must perform (<strong>non-functional requirements</strong>) using elicitation techniques such as <strong>top-down</strong> and <strong>bottom-up interviews</strong>, questionnaires, observation, and document analysis.`
      },
      {
        h: 'Why it exists',
        html: `<p>Building the wrong system perfectly is still a total failure. Clear, testable requirements in a Software Requirements Specification (SRS) give stakeholders and developers a shared contract before design begins.</p>`
      },
      {
        h: 'An everyday analogy',
        html: `<p>Ordering a custom suit: <strong>functional requirements</strong> are the features ("two pockets, zip fly, dark blue wool"); <strong>non-functional requirements</strong> are the quality constraints ("ready by Friday, tear-resistant stitching, breathable in 35 °C heat").</p>`
      },
      {
        kind: 'def',
        h: 'Functional vs Non-Functional Requirements & Prioritisation',
        html: `<ul>
  <li><strong>Functional Requirements (FR):</strong> Specific behaviours, services, or business rules the system must perform (e.g., <em>"The system shall verify that a customer has no overdue videos before allowing a new rental"</em>).</li>
  <li><strong>Non-Functional Requirements (NFR):</strong> Quality attributes and constraints on how the system operates — <strong>Performance</strong> (response time), <strong>Security</strong> (authentication/access control), <strong>Reliability/Availability</strong>, <strong>Usability</strong>, <strong>Maintainability</strong>, <strong>Compliance/Auditability</strong>.</li>
  <li><strong>MoSCoW Prioritisation:</strong> <strong>M</strong>ust have, <strong>S</strong>hould have, <strong>C</strong>ould have, <strong>W</strong>on't have (this release).</li>
</ul>`
      },
      {
        h: 'Top-Down vs Bottom-Up Interviewing (Exam Q5)',
        html: `<div class="ext"><span class="tag">Outside slides — Exam Q5 Detail</span>Top-down vs bottom-up interviewing was tested for 16 marks in Exam Q5 (2025/26) though not covered in detail in the summary slide decks; standard systems-analysis definitions are provided here.</div>
<div class="tablewrap"><table><thead><tr><th>Dimension</th><th>Top-Down Interview (Funnel)</th><th>Bottom-Up Interview (Pyramid)</th></tr></thead><tbody>
  <tr><td><strong>Flow</strong></td><td>Starts with broad, open-ended strategic questions and narrows down to specific technical details</td><td>Starts with specific, concrete operational facts/incidents and generalizes upward to root causes &amp; policy</td></tr>
  <tr><td><strong>Best interviewees</strong></td><td>Executives, managers, policy owners</td><td>Front-line staff, engineers, incident responders</td></tr>
  <tr><td><strong>When to use (5 instances)</strong></td><td>(1) Defining project scope/vision; (2) Exploring unfamiliar problem domains; (3) Aligning business goals across departments; (4) Clarifying high-level governance/SLAs; (5) Setting strategic recovery priorities</td><td>(1) Post-incident root-cause analysis (logs/timelines); (2) Uncovering hidden operational bottlenecks; (3) Interviewing hesitant/defensive staff (easy factual openers); (4) Verifying exact edge-case rules; (5) Reconciling conflicting team reports</td></tr>
</tbody></table></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Writing vague NFRs:</strong> Never write "the system shall be fast"; write measurable criteria ("search returns results in &lt; 2 seconds for 95% of queries").</li>
  <li><strong>Forgetting implicit NFRs in scenario questions (like AVS Video Store Q6):</strong> Even when a scenario lists mostly functional rules, identify the implied NFRs (data integrity on overdue checks, security/authorization for manager-only actions, daily report timeliness/availability, auditability of damage charges).</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p><strong>Exam Q5 (16 mks)</strong> tested Top-Down vs Bottom-Up interviews (differences + 5 instances each), and <strong>Exam Q6 (16 mks)</strong> gave the AVS Video Store paragraph and asked you to categorize every requirement into Functional vs Non-Functional!</p>`
      }
    ],
    qa: [
      { kind: 'Definition', q: 'Distinguish between functional and non-functional requirements with one example of each.', a: '<p><strong>Functional:</strong> what the system does (e.g., "Allow a customer with a valid AVS card to rent a video for 3 days"). <strong>Non-functional:</strong> how well/under what constraints it operates (e.g., "Only authorized store managers may remove damaged videos from the database").</p>' },
      { kind: 'Exam style', marks: 6, q: 'Explain the difference between top-down and bottom-up interview approaches.', a: '<p><strong>Top-down (funnel)</strong> begins with broad, high-level open questions (goals, strategy) and narrows to specifics — ideal for executives and scoping. <strong>Bottom-up (pyramid)</strong> begins with concrete, specific factual questions (exact events, logs, daily tasks) and builds up to general patterns — ideal for technical staff and incident investigation.</p>' },
      { kind: 'Application', q: 'Give three scenarios where a bottom-up interview is better than a top-down interview.', a: '<p>1. Investigating conflicting outage recovery timelines from engineers. 2. Capturing exact edge-case validation rules from front-line clerks. 3. Helping a reluctant interviewee warm up with easy factual questions before discussing broader failures.</p>' },
      { kind: 'Application', q: 'In the AVS Video Store scenario, classify: (a) "Customers rent videos for 3 days" and (b) "Only the store manager can remove damaged videos".', a: '<p>(a) <strong>Functional requirement</strong> (core rental business rule). (b) <strong>Non-functional requirement — Security / Access Control</strong> (role-based authorization constraint).</p>' },
      { kind: 'Understanding', q: 'What does MoSCoW stand for in requirements prioritisation?', a: '<p><strong>M</strong>ust have, <strong>S</strong>hould have, <strong>C</strong>ould have, <strong>W</strong>on\'t have (for the current release).</p>' },
      { kind: 'Tricky', q: 'Why must every requirement have testable acceptance criteria?', a: '<p>Without measurable, testable criteria, neither the developer nor the client can objectively verify whether the requirement has been satisfied during acceptance testing.</p>' }
    ]
  },
  {
    id: 'S4',
    title: 'Use-Case Modelling (Actors, Boundary, Include, Extend & Depends On)',
    short: 'Use Cases',
    meta: 'Week 4 · Lecture 4 & Lab -1 · Exam Q4',
    difficulty: 2,
    exam: 'Very High — Section B (Q4)',
    sections: [
      {
        kind: 'idea',
        html: `A <strong>use-case diagram</strong> captures external <strong>actors</strong> and the observable goals (<strong>use cases</strong>) they achieve with the system inside its <strong>system boundary</strong>. Use cases are NOT individual functional requirements — they are goal-oriented containers that organize, contextualize, and validate functional requirements.`
      },
      {
        h: 'Why it exists',
        html: `<p>Flat lists of 200 "The system shall…" bullets obscure who uses what and why. Use-case modelling provides a clean functional decomposition organized around user value while staying fully consistent with OOAD (because use-case narratives later drive domain object/class discovery).</p>`
      },
      {
        h: 'An everyday analogy',
        html: `<p>A bank branch's service menu: Customers and Tellers (actors) sit <em>outside</em> the counter (system boundary), and each named service ("Withdraw Cash", "Open Account") is a use case inside the boundary.</p>`
      },
      {
        kind: 'def',
        h: 'Use-Case Relationships (Exam Q4b)',
        html: `<div class="tablewrap"><table><thead><tr><th>Relationship</th><th>Arrow Direction &amp; Style</th><th>Meaning</th><th>Impact on Reuse / Complexity</th></tr></thead><tbody>
  <tr><td><strong><code>&lt;&lt;include&gt;&gt;</code> (uses)</strong></td><td>Dashed arrow from <strong>Base → Included</strong></td><td><strong>Mandatory</strong> shared behaviour always executed as part of the base use case (e.g., <em>Place Order</em> <code>&lt;&lt;include&gt;&gt;</code> <em>Make Payment</em>)</td><td>Eliminates duplication by factoring common steps into one reusable sub-use-case</td></tr>
  <tr><td><strong><code>&lt;&lt;extend&gt;&gt;</code></strong></td><td>Dashed arrow from <strong>Extension → Base</strong></td><td><strong>Optional / conditional</strong> behaviour inserted at an extension point (e.g., <em>Apply Promo Code</em> <code>&lt;&lt;extend&gt;&gt;</code> <em>Place Order</em>)</td><td>Keeps the base flow clean and simple while isolating optional/exceptional variants</td></tr>
  <tr><td><strong><code>depends on</code></strong> <span class="tag">Outside slides</span></td><td>Dashed dependency arrow (<strong>Dependent → Prerequisite</strong>)</td><td>Precondition/sequencing dependency: one use case requires another to have succeeded earlier (e.g., <em>Track Delivery</em> depends on <em>Place Order</em>)</td><td>Guides <strong>development sequencing</strong> and sprint ordering (build prerequisites first)</td></tr>
  <tr><td><strong>Generalization</strong></td><td>Solid line with hollow triangle (Child → Parent)</td><td>Specialized actor or use case inheriting from a general one (e.g., <em>Admin</em> inherits from <em>Registered User</em>)</td><td>Avoids repeating shared actor associations</td></tr>
</tbody></table></div>`
      },
      {
        h: 'Why Use Cases are NOT Functional Requirements yet remain essential (Exam Q4c)',
        html: `<p>A use case describes an <em>end-to-end interaction scenario</em> (who, goal, trigger, main/alternate flows), whereas a <strong>functional requirement</strong> is an atomic, verifiable capability ("The system shall calculate 7.5% VAT"). Use cases remain essential in OOAD because they: (1) group related FRs into coherent user goals, (2) uncover missing edge cases and alternate flows, (3) give non-technical stakeholders a readable way to validate completeness, and (4) anchor end-to-end acceptance tests.</p>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Reversing the <code>&lt;&lt;extend&gt;&gt;</code> arrow:</strong> <code>&lt;&lt;include&gt;&gt;</code> points <em>from</em> base <em>to</em> included; <code>&lt;&lt;extend&gt;&gt;</code> points <em>from</em> extension <em>to</em> base!</li>
  <li><strong>Putting actors inside the system boundary:</strong> Actors are ALWAYS external (stick figures outside the rectangle); even external payment gateways/banks are secondary actors outside the boundary.</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p><strong>Exam Q4 (16 mks)</strong> asked three deep analytical essays: (a) how use-case modelling supports functional decomposition while staying OO-consistent, (b) critical analysis of <code>include</code>, <code>extend</code>, and <code>depends on</code> (reuse, complexity, sequencing), and (c) why use cases aren't functional requirements yet are essential for defining/validating them.</p>`
      }
    ],
    qa: [
      { kind: 'Understanding', q: 'Which direction do the dashed arrows point for <<include>> vs <<extend>>?', a: '<p><strong><code>&lt;&lt;include&gt;&gt;</code>:</strong> Base → Included (base unconditionally calls included). <strong><code>&lt;&lt;extend&gt;&gt;</code>:</strong> Extension → Base (extension optionally injects itself into base at an extension point).</p>' },
      { kind: 'Exam style', marks: 6, q: 'How do <<include>>, <<extend>>, and depends on each influence reuse, complexity management, and development sequencing?', a: '<p><strong><code>&lt;&lt;include&gt;&gt;</code></strong> drives <em>reuse</em> by extracting mandatory shared steps once. <strong><code>&lt;&lt;extend&gt;&gt;</code></strong> manages <em>complexity</em> by keeping optional/exceptional paths out of the main flow. <strong><code>depends on</code></strong> drives <em>development sequencing</em> by identifying which prerequisite use cases must be built and tested first.</p>' },
      { kind: 'Understanding', q: 'Why are use cases NOT functional requirements, yet still essential in OOAD?', a: '<p>Use cases are goal-driven interaction stories rather than atomic "shall" specifications; however, they organize functional requirements around user value, expose missing alternate flows, and enable stakeholder validation and acceptance testing.</p>' },
      { kind: 'Application', q: 'In FoodExpress, should "Apply Promo Code" be <<include>> or <<extend>> with respect to "Place Order"?', a: '<p><strong><code>&lt;&lt;extend&gt;&gt;</code></strong> (arrow from <em>Apply Promo Code</em> → <em>Place Order</em>), because applying a promo code is optional, whereas <em>Make Payment</em> is mandatory (<code>&lt;&lt;include&gt;&gt;</code>).</p>' },
      { kind: 'Definition', q: 'What is the difference between a primary actor and a secondary actor?', a: '<p>A <strong>primary actor</strong> initiates a use case to achieve a goal (drawn on the left, e.g. Customer). A <strong>secondary actor</strong> is an external system/person invoked by the system to fulfill that goal (drawn on the right, e.g. Bank Payment Gateway).</p>' },
      { kind: 'Tricky', q: 'How does use-case modelling remain consistent with OO philosophy even though it performs functional decomposition?', a: '<p>It decomposes by <em>external user goals</em> rather than internal procedural code, and its narratives identify domain entities and interactions that directly become cohesive classes and methods during OO design.</p>' }
    ]
  }
]);

/* 30-sen301-11-topics-b.js */
addTopics('sen301', [
  {
    id: 'S5',
    title: 'Activity Diagrams (Workflows, Decisions, Forks/Joins & Swimlanes)',
    short: 'Activity Diagrams',
    meta: 'Week 5 · Lecture 5 & Lab -2',
    difficulty: 2,
    exam: 'High — Workflow modelling',
    sections: [
      {
        kind: 'idea',
        html: `An <strong>activity diagram</strong> models the step-by-step control and object flow of a business process or use case — showing sequential actions, guarded <strong>decision/merge</strong> branches, concurrent <strong>fork/join</strong> bars, and <strong>swimlanes (partitions)</strong> assigning responsibility to roles or systems.`
      },
      {
        h: 'Why it exists',
        html: `<p>Use cases state <em>what</em> goal an actor wants; activity diagrams show <em>how</em> the workflow unfolds, including parallel tasks (e.g., kitchen preparing food while a rider is dispatched) and error branches.</p>`
      },
      {
        h: 'An everyday analogy',
        html: `<p>A kitchen choreography chart with lanes for Cashier, Chef, and Delivery Rider: one order splits (fork) into "Cook meal" and "Assign rider", then synchronizes (join) at the pickup counter before handing off.</p>`
      },
      {
        kind: 'def',
        h: 'Core UML Activity Diagram Notation (Lab -2)',
        html: `<ul>
  <li><strong>Initial Node:</strong> Solid black circle (where execution starts).</li>
  <li><strong>Activity Final Node:</strong> Bullseye (solid circle inside a ring) — terminates the entire activity. <em>Flow Final</em> (circle with an X) ends only one parallel branch.</li>
  <li><strong>Action Node:</strong> Rounded rectangle containing a verb phrase (e.g., <code>Validate Payment</code>).</li>
  <li><strong>Decision / Merge Node:</strong> Diamond. A <em>decision</em> has 1 incoming and ≥ 2 outgoing edges labelled with mutually exclusive <strong>guard conditions</strong> in brackets (<code>[valid]</code>, <code>[invalid]</code>); a <em>merge</em> recombines alternative paths.</li>
  <li><strong>Fork / Join Bar:</strong> Thick black horizontal or vertical bar. A <em>fork</em> splits 1 flow into ≥ 2 concurrent flows; a <em>join</em> waits until ALL incoming concurrent flows finish before continuing.</li>
  <li><strong>Swimlanes (Partitions):</strong> Vertical or horizontal columns grouping actions by actor, department, or subsystem.</li>
</ul>`
      },
      {
        h: 'Worked example — Online Order Processing with Fork/Join & Guards',
        html: `<div class="ex"><span class="tag x">Worked Example — Order Workflow</span>
<ol>
  <li><code>Initial ●</code> → <code>Receive Order</code> → <code>Verify Payment</code> → <code>Decision ◇</code>:</li>
  <li><code>[payment failed]</code> → <code>Notify Customer</code> → <code>Activity Final ◉</code>.</li>
  <li><code>[payment approved]</code> → <code>Fork Bar ▬</code> splitting into two parallel branches:
    <ul>
      <li>Branch A (Kitchen lane): <code>Prepare Order</code></li>
      <li>Branch B (Logistics lane): <code>Assign Rider</code></li>
    </ul>
  </li>
  <li>Both branches meet at <code>Join Bar ▬</code> → <code>Dispatch &amp; Deliver</code> → <code>Confirm Receipt</code> → <code>Activity Final ◉</code>.</li>
</ol></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Confusing Merge (diamond) with Join (bar):</strong> A merge continues when <em>either</em> alternative branch arrives; a join blocks until <em>every</em> parallel branch arrives.</li>
  <li><strong>Omitting guard brackets <code>[condition]</code>:</strong> Every branch leaving a decision diamond must have a clear, mutually exclusive guard condition.</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p>When asked to draw or explain an activity diagram, always include: initial node, rounded action boxes, guarded decision diamonds, fork/join bars if parallelism exists, swimlanes if multiple roles act, and the bullseye final node.</p>`
      }
    ],
    qa: [
      { kind: 'Understanding', q: 'What is the difference between a Merge node (diamond) and a Join node (thick bar)?', a: '<p>A <strong>merge</strong> reunites mutually exclusive alternative branches (execution continues as soon as one path reaches it). A <strong>join</strong> synchronizes concurrent branches created by a fork (execution waits until ALL incoming branches complete).</p>' },
      { kind: 'Definition', q: 'What is the purpose of swimlanes (activity partitions) in an activity diagram?', a: '<p>Swimlanes visually group actions by the actor, role, department, or system component responsible for performing them, making handoffs explicit.</p>' },
      { kind: 'Application', q: 'How do you distinguish an Activity Final node from a Flow Final node?', a: '<p>An <strong>Activity Final</strong> (bullseye) terminates the entire activity immediately. A <strong>Flow Final</strong> (circle with X) ends only that single token/branch without stopping other concurrent branches.</p>' },
      { kind: 'Exam style', marks: 5, q: 'Trace an activity diagram for user login followed by an admin-only action.', a: '<p>Initial ● → <code>Enter Credentials</code> → <code>Authenticate</code> → Decision <code>[valid?]</code>: <code>[no]</code> → <code>Show Login Error</code> → Final ◉; <code>[yes]</code> → Decision <code>[isAdmin?]</code>: <code>[no]</code> → <code>Show Access Denied</code> → Final ◉; <code>[yes]</code> → <code>Execute Admin Action</code> → Final ◉.</p>' },
      { kind: 'Understanding', q: 'How does an activity diagram differ from a use-case diagram?', a: '<p>A use-case diagram shows high-level user goals and system scope (<em>what</em>); an activity diagram models the internal step-by-step control flow, decisions, and concurrency (<em>how</em>).</p>' },
      { kind: 'Tricky', q: 'Why must guard conditions on outgoing edges of a decision node be mutually exclusive and complete?', a: '<p>If two guards can be true simultaneously, the flow becomes non-deterministic; if no guard is true, the workflow deadlocks.</p>' }
    ]
  },
  {
    id: 'S6',
    title: 'Class Diagrams & Object Diagrams (Relationships & Multiplicity)',
    short: 'Class & Object',
    meta: 'Week 6 · Lecture 6 & Labs -3, -4',
    difficulty: 3,
    exam: 'Very High — Core static structure',
    sections: [
      {
        kind: 'idea',
        html: `A <strong>class diagram</strong> is the central static blueprint of an OO system: it shows classes (name, attributes, operations), visibility (<code>+ - # ~</code>), multiplicities, and relationships (association, aggregation, composition, generalization, realization, dependency). An <strong>object diagram</strong> is a concrete runtime snapshot of specific instances at one instant in time.`
      },
      {
        h: 'Why it exists',
        html: `<p>Before writing code, developers need a single unambiguous structural contract showing what data each class owns, which operations it exposes, and how instances link together — class diagrams map almost 1-to-1 to OO source code.</p>`
      },
      {
        h: 'An everyday analogy',
        html: `<p>A <strong>class diagram</strong> is an architectural blueprint of a house type; an <strong>object diagram</strong> is a photograph of one specific furnished house at 3:00 pm showing exact furniture values.</p>`
      },
      {
        kind: 'def',
        h: 'Exact UML Class Diagram Notation (Labs -3 & -4)',
        html: `<p><strong>Three Class Compartments:</strong> (1) Class Name (italic if abstract), (2) Attributes (<code>visibility name : Type</code>), (3) Operations (<code>visibility name(params) : ReturnType</code>). Visibility symbols: <code>+</code> public, <code>−</code> private, <code>#</code> protected, <code>~</code> package.</p>
<div class="tablewrap"><table><thead><tr><th>Relationship</th><th>Exact UML Line &amp; Arrow</th><th>Meaning &amp; Example</th></tr></thead><tbody>
  <tr><td><strong>Association</strong></td><td>Plain solid line (optional open arrowhead for navigability)</td><td>Structural link ("knows/uses"): <code>Customer 1 ——— 0..* Order</code></td></tr>
  <tr><td><strong>Aggregation</strong></td><td>Solid line with <strong>hollow diamond ◇</strong> on the <em>whole</em> side</td><td>Weak whole-part (part can outlive whole): <code>Library ◇——— Book</code></td></tr>
  <tr><td><strong>Composition</strong></td><td>Solid line with <strong>filled diamond ◆</strong> on the <em>whole</em> side</td><td>Strong whole-part (deleting whole destroys parts): <code>Order ◆——— 1..* OrderLine</code></td></tr>
  <tr><td><strong>Generalization (Inheritance)</strong></td><td>Solid line with <strong>hollow closed triangle △</strong> pointing to superclass</td><td><code>is-a</code> subtype: <code>SavingsAccount ———△ Account</code></td></tr>
  <tr><td><strong>Realization</strong></td><td><strong>Dashed</strong> line with <strong>hollow closed triangle △</strong> pointing to interface</td><td>Class implements interface: <code>CardPayment - - -△ &lt;&lt;interface&gt;&gt; IPayment</code></td></tr>
  <tr><td><strong>Dependency</strong></td><td><strong>Dashed</strong> line with open arrowhead</td><td>Temporary usage (e.g. parameter/local var): <code>OrderService - - -&gt; ReceiptPrinter</code></td></tr>
</tbody></table></div>
<p><strong>Object Diagram notation (Lab -4):</strong> Instance names are <u>underlined</u> in the form <code><u>order101 : Order</u></code> with concrete attribute values (<code>total = 15000</code>, <code>status = "PAID"</code>) connected by plain solid <em>links</em> (no multiplicities).</p>`
      },
      {
        h: 'Worked example — University Enrollment Class Diagram',
        html: `<div class="ex"><span class="tag x">Worked Example — Student, Course, Enrollment</span>
<ul>
  <li><code>Student</code> (<code>-matricNo: String</code>, <code>-name: String</code>; <code>+register(c: Course)</code>)</li>
  <li><code>Course</code> (<code>-code: String</code>, <code>-units: int</code>)</li>
  <li><code>Enrollment</code> (association class / linking class with <code>-semester: String</code>, <code>-grade: char</code>)</li>
  <li>Multiplicity: <code>Student 1 ——— 0..* Enrollment * ——— 1 Course</code> (a student can have many enrollments; each enrollment links exactly 1 student to 1 course).</li>
</ul></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Putting the diamond on the wrong end:</strong> The hollow (aggregation) or filled (composition) diamond ALWAYS sits on the <strong>WHOLE</strong> class, never the part!</li>
  <li><strong>Forgetting to underline object names:</strong> In an object diagram, <code><u>s1 : Student</u></code> MUST be underlined; plain <code>Student</code> is a class.</li>
  <li><strong>Mixing up Generalization and Realization:</strong> Class-to-class inheritance uses a <em>solid</em> line + hollow triangle; class-to-interface uses a <em>dashed</em> line + hollow triangle.</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p>Know all six relationship arrow styles cold, always label multiplicities (<code>1</code>, <code>0..1</code>, <code>0..*</code>, <code>1..*</code>), include visibility markers (<code>+</code>, <code>−</code>), and remember how class diagrams evolve directly from use-case narratives (Exam Q3b).</p>`
      }
    ],
    qa: [
      { kind: 'Definition', q: 'Distinguish between Aggregation and Composition in UML, including their exact symbols.', a: '<p>Both represent whole-part (<code>has-a</code>) relationships with the diamond on the <em>whole</em> side. <strong>Aggregation</strong> (hollow diamond ◇) is weak ownership where parts can exist independently (e.g. Department ◇— Professor). <strong>Composition</strong> (filled diamond ◆) is strong lifecycle ownership where deleting the whole destroys the parts (e.g. Order ◆— OrderLine).</p>' },
      { kind: 'Understanding', q: 'How does UML distinguish Generalization (inheritance) from Realization (interface implementation)?', a: '<p><strong>Generalization</strong> uses a <em>solid</em> line with a hollow closed triangle pointing to the superclass. <strong>Realization</strong> uses a <em>dashed</em> line with a hollow closed triangle pointing to the <code>&lt;&lt;interface&gt;&gt;</code>.</p>' },
      { kind: 'Application', q: 'How do you visually distinguish a Class Diagram from an Object Diagram?', a: '<p>An object diagram shows concrete runtime instances with <u>underlined</u> headers (<code><u>o1 : Order</u></code>), actual attribute values (<code>total = 5000</code>), no operations compartment, and plain links without multiplicities.</p>' },
      { kind: 'Definition', q: 'What do the four UML visibility prefixes +, −, #, and ~ mean?', a: '<p><code>+</code> = public, <code>−</code> = private, <code>#</code> = protected (visible to subclasses), <code>~</code> = package-private.</p>' },
      { kind: 'Exam style', marks: 5, q: 'Explain multiplicity 1..* vs 0..1 on an association between Customer and BankAccount.', a: '<p><code>Customer 1 ——— 1..* BankAccount</code> means every customer owns at least one account (1 or more), and each account belongs to exactly one customer. Changing to <code>0..1</code> on Customer would mean an account can optionally have at most one customer.</p>' },
      { kind: 'Tricky', q: 'Why would you introduce an Association Class like Enrollment between Student and Course?', a: '<p>When a many-to-many relationship itself has attributes that belong to neither class alone — such as <code>grade</code> or <code>dateEnrolled</code>, which belong to a specific (Student, Course) pair.</p>' }
    ]
  }
]);

/* 30-sen301-12-topics-c.js */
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

/* 30-sen301-80-defs.js */
addDefs('sen301', [
{term:'Class', def:'<p>A blueprint for objects: it defines attributes (state) and methods (behaviour) that instances will have.</p>', src:'Week 2 slide 2'},
{term:'Object', def:'<p>An instance of a class that carries state and can invoke methods. For example, two <code>Account</code> objects with different balances.</p>', src:'Week 2 slide 2'},
{term:'Encapsulation', def:'<p>Bundling an object\'s data and the methods that operate on that data, exposing only a safe public interface; fields are private and methods are the API.</p>', src:'Week 2 slide 3'},
{term:'Abstraction', def:'<p>Hiding implementation detail and exposing only what is needed. A method named <code>withdraw</code> hides whether the withdrawal is a simple check or a transfer.</p>', src:'Week 2 slide 3'},
{term:'Inheritance', def:'<p>Generalisation: a subclass reuses and extends the behaviour of a base class (<code>is-a</code> relationship).</p>', src:'Week 2 slide 4'},
{term:'Polymorphism', def:'<p>The ability of objects of different classes to respond to the same method call with their own implementation.</p>', src:'Week 2 slide 4'},
{term:'Association', def:'<p>A structural relationship where one class uses or contains another (has-a, weak or strong depending on cardinality).</p>', src:'Week 3 slide 2'},
{term:'Aggregation', def:'<p>A "has-a" relationship where the part can exist independently of the whole.</p>', src:'Week 3 slide 2'},
{term:'Composition', def:'<p>A "has-a" relationship where the whole owns the part and the part cannot exist without it (strong ownership).</p>', src:'Week 3 slide 2'},
{term:'Generalisation', def:'<p>Inheritance: subclass generalises a base class.</p>', src:'Week 3 slide 2'},
{term:'Requirement', def:'<p>A condition or capability needed by a stakeholder, written so that it can later be verified.</p>', src:'Week 3 slide 3'},
{term:'SRS', def:'<p>Software requirements specification: the documented set of requirements for a system, including functional and non-functional requirements.</p>', src:'Week 3 slide 3'},
{term:'Functional requirement', def:'<p>What the system must do: functions and behaviours, e.g. "the system shall authenticate a user".</p>', src:'Week 3 slide 3'},
{term:'Non-functional requirement', def:'<p>Quality constraint on the system: performance, security, usability, reliability, maintainability, scalability.</p>', src:'Week 3 slide 3'},
{term:'Use case', def:'<p>A goal-oriented description of interactions between an actor and the system to achieve a goal.</p>', src:'Week 4 slide 2'},
{term:'Include', def:'<p>A use case relationship meaning the included use case is always inserted into the base use case (e.g. Authenticate in Withdraw).</p>', src:'Week 4 slide 3'},
{term:'Extend', def:'<p>A use case relationship meaning the extending use case only happens when a condition in the base is true.</p>', src:'Week 4 slide 3'},
{term:'MoSCoW', def:'<p>Prioritisation: Must, Should, Could, Won\'t. Used to order requirements and scope a release.</p>', src:'Week 5 slide 2'},
{term:'User story', def:'<p>A short, value-focused statement of a requirement from the user perspective: "As a [role], I want [goal] so that [value]."</p>', src:'Week 5 slide 2'},
{term:'Sequence diagram', def:'<p>An interaction diagram showing objects (lifelines) and messages exchanged over time, usually from a use case or use case scenario.</p>', src:'Week 6 slide 2'},
{term:'State diagram', def:'<p>A diagram showing the states an object can be in, the events that cause transitions, and actions/effects.</p>', src:'Week 6 slide 2'},
{term:'Component diagram', def:'<p>Shows components (software units) and their dependencies/assembly.</p>', src:'Week 7 slide 2'},
{term:'Deployment diagram', def:'<p>Shows the physical/runtime environment: hardware nodes, execution environment nodes, deployment artifacts.</p>', src:'Week 7 slide 2'},
{term:'Design principle', def:'<p>A rule guiding design, e.g. single responsibility, open-closed, dependency inversion, interface segregation, Liskov substitution (SOLID).</p>', src:'Week 8 slide 2'}
]);

/* 30-sen301-90-past.js */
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
        a: `<p><strong>(a) Iterative Refinement in OOAD (6 mks):</strong> Real domains are too complex to model perfectly in one pass. Iteration lets analysts start with high-level use cases and coarse domain classes, validate them with stakeholders, and progressively uncover missing attributes, edge-case behaviours, associations, and interfaces — refactoring coupling down and cohesion up across cycles.</p>
<p><strong>(b) Waterfall vs Throwaway Prototyping vs Agile (6 mks):</strong></p>
<ul>
  <li><strong>Waterfall:</strong> Unsuitable here — freezing unclear requirements upfront traps misunderstandings until late testing, making rework astronomically expensive.</li>
  <li><strong>Throwaway Prototyping:</strong> Very strong for the analysis phase — rapid disposable mockups clarify unclear requirements cheaply, then get discarded so the reliability-critical production system is engineered cleanly from scratch.</li>
  <li><strong>Agile:</strong> Strong adaptability through short sprints and continuous feedback, but for reliability-critical systems it must be paired with rigorous architecture, formal verification, and non-functional testing so incremental shortcuts do not erode safety.</li>
</ul>
<p><strong>(c) Risks of Early Technology Commitment (4 mks):</strong> SDLC separates <em>logical design</em> (what the domain needs) from <em>physical design</em> (how a specific stack implements it). Locking in a vendor/database/framework during analysis leaks physical constraints into domain classes, hurting portability, maintainability, and object-model stability whenever technology evolves.</p>`
      },
      {
        label: 'Q3 (Section A, 16 marks) — UML Notation vs Methodology, Analysis→Design Transition & System Thinking',
        marks: 16,
        q: `<p>(a) Explain why UML is described as a notation rather than a methodology and discuss implications for OOAD practice (5 mks). (b) Analyze how use-case diagrams, use-case narratives, and class diagrams collectively support the transition from requirements analysis to logical design (6 mks). (c) Discuss risks of relying on UML diagrams without proper system thinking in large OO projects (5 mks).</p>`,
        a: `<p><strong>(a) UML = Notation, Not Methodology (5 mks):</strong> UML specifies standardized graphical symbols and semantics (what boxes, arrows, and lifelines mean), NOT a lifecycle process (which phases to run, in what order, or how to manage risk). <em>Implication:</em> Teams must pair UML with a methodology (e.g. Unified Process or Agile) to govern when each diagram is created, reviewed, and refined.</p>
<p><strong>(b) From Analysis to Logical Design (6 mks):</strong> (1) <strong>Use-case diagrams</strong> define the system boundary, external actors, and high-level goals. (2) <strong>Use-case narratives</strong> document step-by-step main/alternate flows, preconditions, and business rules — systematically exposing domain nouns (candidate classes/attributes) and verbs (candidate operations). (3) <strong>Class diagrams</strong> formalize those candidates into a cohesive logical model with visibilities, relationships, and multiplicities.</p>
<p><strong>(c) UML Without Systems Thinking (5 mks):</strong> Produces "diagram-driven" silos: inconsistent diagrams across teams, missing system boundaries and external environment constraints, overlooked emergent/non-functional properties (security, scalability), and technically valid UML models that solve the wrong organizational problem.</p>`
      },
      {
        label: 'Q4 (Section B, 16 marks) — Use-Case Decomposition, Include/Extend/Depends On & Validation Role',
        marks: 16,
        q: `<p>(a) Explain how use-case modelling supports functional decomposition while remaining consistent with OO philosophy (5 mks). (b) Critically analyze <code>includes</code> (uses), <code>extends</code>, and <code>depends on</code> relationships regarding reuse, complexity management, and development sequencing (6 mks). (c) Justify why use cases are not functional requirements yet remain essential for defining and validating them during OOAD (5 mks).</p>`,
        a: `<p><strong>(a) Functional Decomposition + OO Consistency (5 mks):</strong> Use cases break a large system into manageable user-goal slices (functional decomposition at the external behaviour level) rather than procedural subroutines. Because each use case's narrative is subsequently realized by collaborating domain objects (class &amp; sequence diagrams), it transitions seamlessly into OO design.</p>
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
    paper: 'SEN 301 — ExpressCare Class Modelling Exercise',
    note: 'End-to-end OOAD exercise bridging use cases, domain classes, and dynamic UML',
    items: [
      {
        label: 'ExpressCare — From Narrative to Use Cases & Class Diagram',
        marks: 15,
        q: `<p>Outline the key actors, use cases (with <code>&lt;&lt;include&gt;&gt;</code>/<code>&lt;&lt;extend&gt;&gt;</code>), and core domain classes with multiplicities for an ExpressCare clinic appointment and billing system.</p>`,
        a: `<p><strong>Actors:</strong> Patient (primary), Receptionist, Doctor, Billing Clerk, External Payment Gateway (secondary).</p>
<p><strong>Key Use Cases:</strong> <em>Book Appointment</em> (<code>&lt;&lt;include&gt;&gt;</code> <em>Verify Patient Record</em>), <em>Conduct Consultation</em> (<code>&lt;&lt;extend&gt;&gt;</code> <em>Issue Prescription</em>), <em>Process Payment</em> (interacts with Payment Gateway).</p>
<p><strong>Core Domain Classes &amp; Multiplicities:</strong> <code>Patient 1 ——— 0..* Appointment * ——— 1 Doctor</code>; <code>Appointment 1 ——— 0..1 Consultation</code>; <code>Consultation 1 ◆——— 0..* PrescriptionItem</code> (composition); <code>Appointment 1 ——— 0..1 Invoice</code>.</p>`
      }
    ]
  }
]);

/* 30-sen301-95-guide.js */
setGuide('sen301', `
<h3 class="nb">Format and marks</h3>
<p><strong>SEN 301 Object-Oriented Analysis and Design, first semester.</strong> Exam date <strong>Fri 11 Dec 2026</strong> (earliest exam!). Time allowed: <strong>2 hours</strong>. Format (from 2025/2026 <code>Exam.pdf</code>): <strong>Section A: Answer Q1 (Compulsory, 17 marks) + any ONE of Q2–Q3 (16 marks)</strong>; <strong>Section B: Answer any TWO of Q4–Q6 (16 marks each)</strong> = <strong>65 marks total</strong>.</p>

<h3 class="nb">Exam pattern &amp; topic weights</h3>
<div class="tablewrap"><table><thead><tr><th>Section / Topic</th><th>Likelihood</th><th>Marks</th><th>What wins full marks</th></tr></thead><tbody>
  <tr><td><strong>S1</strong> Systems Characteristics, IT vs IS, SDLC</td><td>Guaranteed (Q1/Q2)</td><td>16–17</td><td>Name all 6 characteristics (boundary, environment, I/O, control, feedback, emergent properties) and compare Waterfall vs Throwaway Prototyping vs Agile</td></tr>
  <tr><td><strong>S2</strong> OO Advantage &amp; UML Notation vs Methodology</td><td>Very High (Q1c/Q3)</td><td>16</td><td>State explicitly that UML is a <em>notation</em>, not a methodology; trace Use-Case Diagram → Narrative → Class Diagram</td></tr>
  <tr><td><strong>S3</strong> Requirements (FR/NFR) &amp; Interviews</td><td>Very High (Q5/Q6)</td><td>16</td><td>Extract BOTH explicit FRs and implied NFRs (security, integrity, timeliness, auditability) from scenario paragraphs</td></tr>
  <tr><td><strong>S4</strong> Use-Case Modelling (<code>include/extend/depends on</code>)</td><td>Very High (Q4)</td><td>16</td><td>Explain reuse (<code>include</code>), complexity (<code>extend</code>), and sequencing (<code>depends on</code>); explain why use cases ≠ FRs</td></tr>
  <tr><td><strong>S5–S9</strong> Activity, Class, Object, Sequence, State, Component/Deployment/Package</td><td>Medium–High</td><td>10–16</td><td>Use exact UML arrow notation (hollow vs filled diamond on WHOLE, solid vs dashed hollow triangle, dashed return arrows)</td></tr>
</tbody></table></div>

<h3 class="nb">UML arrow quick-reference (zero silly mistakes)</h3>
<ul>
  <li><strong>Association:</strong> plain solid line. <strong>Dependency:</strong> dashed line + open arrow.</li>
  <li><strong>Aggregation:</strong> hollow diamond ◇ on <em>whole</em>. <strong>Composition:</strong> filled diamond ◆ on <em>whole</em>.</li>
  <li><strong>Generalization (inheritance):</strong> solid line + hollow triangle △ → superclass. <strong>Realization (interface):</strong> dashed line + hollow triangle △ → interface.</li>
  <li><strong>Use-case arrows:</strong> <code>&lt;&lt;include&gt;&gt;</code> points Base → Included; <code>&lt;&lt;extend&gt;&gt;</code> points Extension → Base!</li>
  <li><strong>Sequence diagrams:</strong> Synchronous = filled arrowhead; Asynchronous = open arrowhead; Return = dashed line.</li>
</ul>
`);
