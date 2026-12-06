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
