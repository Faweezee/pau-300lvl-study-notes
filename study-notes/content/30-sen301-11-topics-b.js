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
