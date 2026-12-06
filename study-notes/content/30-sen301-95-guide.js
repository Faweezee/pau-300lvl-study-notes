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
