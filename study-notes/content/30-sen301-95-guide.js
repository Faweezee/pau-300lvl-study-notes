setGuide('sen301', `
<h3 class="nb">Format, marks &amp; exam-day strategy</h3>
<p><strong>SEN 301 Object-Oriented Analysis and Design — First Semester.</strong> Exam date: <strong>Fri 11 Dec 2026 (9:00–11:00 am)</strong>. Time allowed: <strong>2 hours</strong>. Verified structure from 2025/2026 <code>Exam.pdf</code>:</p>
<ul>
  <li><strong>Section A:</strong> Answer <strong>Q1 (Compulsory, 17 marks)</strong> + any <strong>ONE of Q2–Q3 (16 marks)</strong>.</li>
  <li><strong>Section B:</strong> Answer any <strong>TWO of Q4–Q6 (16 marks each)</strong>.</li>
  <li><strong>Total:</strong> 4 questions = <strong>65 marks</strong> → budget <strong>28 minutes per question</strong> and keep <strong>8 minutes</strong> to verify arrow directions, multiplicities, and NFR completeness.</li>
</ul>

<h3 class="nb">Complete topic map (S1–S10) &amp; exam weights</h3>
<div class="tablewrap"><table><thead><tr><th>Topic</th><th>Coverage</th><th>Likelihood</th><th>What wins full marks</th></tr></thead><tbody>
  <tr><td><strong>S1</strong> Complexity &amp; OO Thinking</td><td>Software crisis, Brooks (essential vs accidental), Booch (4 causes, 5 attributes), Gall's Law, Algorithmic vs OO</td><td>Guaranteed (Q1c)</td><td>Contrast stable domain objects (state + behaviour) vs volatile procedural functions/DFDs; drop Brooks/Booch/Gall accurately</td></tr>
  <tr><td><strong>S2</strong> Systems, SDLC, USDP &amp; UML</td><td>6 system characteristics, IT vs IS, Waterfall/Prototyping/Agile, USDP 4 phases × 5 workflows, Macro/Micro, UML notation</td><td>Guaranteed (Q1a/b, Q2, Q3a)</td><td>Hit all 6 system characteristics explicitly; explain IT ≠ IS socio-technically; state UML is a <em>notation, not a methodology</em></td></tr>
  <tr><td><strong>S3</strong> Object Foundation I</td><td>State/Behaviour/Identity, Abstraction, Interface vs Implementation, Parnas Information Hiding, Least Commitment/Astonishment, Meyer Design by Contract</td><td>High</td><td>Distinguish Operation / Signature / Method / Message; define Precondition, Postcondition, Class Invariant</td></tr>
  <tr><td><strong>S4</strong> Object Foundation II</td><td>Encapsulation (<code>RawBankAccount</code> vs <code>BankAccount</code>), UML visibility <code>+ - # ~</code>, Liskov warning, Multiple inheritance/Mixins, Polymorphism, Static vs Dynamic binding</td><td>High</td><td>Explain why private fields protect invariants; contrast Overriding (runtime/dynamic) vs Overloading (compile-time/static)</td></tr>
  <tr><td><strong>S5</strong> Requirements &amp; Analysis</td><td>FR/NFR/Usability, IEEE SRS, Supplementary Spec, 5 Fact-Finding Techniques, Top-Down vs Bottom-Up interviews, Noun-Verb, CRC, AVS Video Store</td><td>Very High (Q5, Q6)</td><td>Extract BOTH explicit FRs ("shall...") AND implied NFRs (security, integrity, timeliness, auditability, usability) from scenarios</td></tr>
  <tr><td><strong>S6</strong> Use-Case Modelling</td><td>Black-box view, Actors, <code>&lt;&lt;include&gt;&gt;</code>, <code>&lt;&lt;extend&gt;&gt;</code>, <code>depends on</code>, Generalization, ShopEasy Lab 1.1</td><td>Very High (Q3b, Q4)</td><td>Explain reuse (<code>include</code>), complexity (<code>extend</code>), sequencing (<code>depends on</code>); explain why use cases ≠ atomic FRs</td></tr>
  <tr><td><strong>S7</strong> Activity Diagrams</td><td>Petri-net tokens, Decision/Merge, Fork/Join, Swimlanes, Activity Final vs Flow Final, ShopEasy <code>AD01</code></td><td>Medium–High</td><td>Distinguish Activity Final (kills entire flow) vs Flow Final (kills one token); label guard conditions <code>[in stock]</code></td></tr>
  <tr><td><strong>S8</strong> Class &amp; Object Diagrams</td><td>6 relationships, multiplicities, Abstract class, <code>&lt;&lt;enumeration&gt;&gt;</code>, <code>OD01</code> Ada Obi snapshot, <code>OrderItem.unitPrice</code></td><td>Very High (Q3b + UML)</td><td>Read multiplicities aloud; diamond on WHOLE; underline <code><u>obj : Class</u></code>; never instantiate abstract <code>Payment</code></td></tr>
  <tr><td><strong>S9</strong> Sequence &amp; State Diagrams</td><td><code>SD01</code> lifelines/<code>&lt;&lt;create&gt;&gt;</code>/<code>opt</code>/<code>alt</code>/<code>loop</code>; <code>SM01</code> composite <code>Shipped</code> state, <code>event [guard] / action</code>, entry actions</td><td>Medium–High</td><td><code>opt</code> = 1 branch vs <code>alt</code> = 2+ branches; states = conditions (not verbs); no <code>Shipped → Cancelled</code> enforces policy</td></tr>
  <tr><td><strong>S10</strong> Component, Deployment &amp; Package</td><td><code>CMP01</code> ball/socket; <code>DD01</code> device/executionEnv/artifact/protocol; <code>PKG01</code> cycle-free &amp; <code>PKG02</code> 5-layer architecture</td><td>Medium</td><td>Ball = provider, socket = consumer; artifacts (<code>.war</code>/<code>.jar</code>) go on nodes; Domain layer depends on NOTHING</td></tr>
</tbody></table></div>

<h3 class="nb">Named theorists &amp; principles quick-reference (easy bonus marks)</h3>
<div class="tablewrap"><table><thead><tr><th>Name</th><th>Exact Contribution to Cite</th><th>Topic</th></tr></thead><tbody>
  <tr><td><strong>Fred Brooks</strong></td><td>Essential complexity (inherent in domain) vs Accidental complexity (from tools/design); "No Silver Bullet"</td><td>S1</td></tr>
  <tr><td><strong>Grady Booch</strong></td><td>4 causes of software complexity; 5 attributes of complex systems; Object = State + Behaviour + Identity; Macro vs Micro process</td><td>S1, S2, S3</td></tr>
  <tr><td><strong>John Gall</strong></td><td>Gall's Law — working complex systems always evolve from working simple systems (justifies iterative OOAD)</td><td>S1, S2</td></tr>
  <tr><td><strong>David Parnas</strong></td><td>Information Hiding — hide design decisions likely to change behind stable interfaces</td><td>S3</td></tr>
  <tr><td><strong>Bertrand Meyer</strong></td><td>Design by Contract — Preconditions (caller duty), Postconditions (supplier duty), Class Invariants</td><td>S3</td></tr>
  <tr><td><strong>Barbara Liskov</strong></td><td>Liskov Substitution Principle / inheritance warning — subclass must honour superclass contract, not inherit just for code reuse</td><td>S4</td></tr>
  <tr><td><strong>Coad &amp; Yourdon</strong></td><td>Foundational OOA/OOD framing — modelling real-world problem-domain objects directly</td><td>S3</td></tr>
  <tr><td><strong>Ivar Jacobson</strong></td><td>Use-case-driven development — black-box user-goal interactions driving analysis, design, and testing</td><td>S6</td></tr>
</tbody></table></div>

<h3 class="nb">UML arrow &amp; notation cheat sheet (zero silly deductions)</h3>
<ul>
  <li><strong>Association:</strong> plain solid line (e.g. <code>OrderItem * ——— 1 Product</code>). <strong>Dependency:</strong> dashed line + open arrow (<code>Order - - -&gt; OrderStatus</code>).</li>
  <li><strong>Aggregation:</strong> hollow diamond ◇ on the <strong>WHOLE</strong> (part can live independently). <strong>Composition:</strong> filled diamond ◆ on the <strong>WHOLE</strong> (deleting whole deletes part, e.g. <code>Customer 1 ◆—— 1 Cart</code>, <code>Order 1 ◆—— 1..* OrderItem</code>).</li>
  <li><strong>Generalization (inheritance):</strong> solid line + hollow triangle △ pointing to the <strong>SUPERCLASS</strong> (<code>CardPayment ———▷ Payment</code>). <strong>Realization (interface):</strong> dashed line + hollow triangle △ pointing to the <strong>INTERFACE</strong>.</li>
  <li><strong>Use-case arrows (most flipped trap!):</strong> <code>&lt;&lt;include&gt;&gt;</code> points <strong>Base → Included</strong> (mandatory). <code>&lt;&lt;extend&gt;&gt;</code> points <strong>Extension → Base</strong> (optional/conditional).</li>
  <li><strong>Sequence diagram arrows:</strong> Synchronous = solid line + filled arrowhead; Asynchronous = solid line + open stick arrowhead; Return/Reply = dashed line; Creation = <code>&lt;&lt;create&gt;&gt;</code> arrow into the lowered lifeline header box.</li>
  <li><strong>Object diagram:</strong> Always underline <code><u>ada : Customer</u></code>; show concrete attribute slots; NEVER draw multiplicities, generalizations, or instances of abstract classes.</li>
  <li><strong>Component vs Deployment:</strong> Component diagram wires components via <strong>ball (provider) + socket (consumer)</strong>. Deployment diagram hosts <strong>artifacts</strong> (<code>.war</code>, <code>.jar</code>, <code>shopdb</code>) inside <code>«executionEnvironment»</code> inside <code>«device»</code> nodes linked by protocol labels (<code>«HTTPS»</code>, <code>«JDBC»</code>).</li>
  <li><strong>Package diagram:</strong> Zero cycles! In <code>PKG02</code>, <code>Presentation → Application → {Domain, Persistence, Integration}</code>, and <code>Persistence / Integration → Domain</code>. <strong>Domain depends on nothing.</strong></li>
</ul>
`);
