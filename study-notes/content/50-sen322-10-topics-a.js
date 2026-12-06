addTopics('sen322', [
  {
    id: 'I1',
    title: 'Creativity, Divergent/Convergent Thinking & Why Creativity Alone Fails',
    short: 'Creativity',
    meta: 'Deck 1 · Creativity & Idea Generation · Exam Q1(a)',
    difficulty: 1,
    exam: 'Guaranteed Q1(a)',
    sections: [
      {
        kind: 'idea',
        html: `<strong>Creativity</strong> is the ability to generate novel and useful ideas, whereas <strong>innovation</strong> is the disciplined execution that turns those ideas into adopted products that deliver real customer value. Creativity is the spark — without market validation, execution, and value delivery, great ideas die on the whiteboard.`
      },
      {
        h: 'Why it exists',
        html: `<p>Startups like Brighter Ideas (Exam Q1) often confuse brainstorming 15 clever app ideas with building a successful business. Understanding both how to generate ideas (creativity) and why ideas fail without commercial execution is the foundation of software entrepreneurship.</p>`
      },
      {
        h: 'An everyday analogy',
        html: `<p>Creativity is inventing 15 exciting new jollof recipes in your notebook; innovation is testing which recipe customers will actually pay for, sourcing ingredients reliably, and delivering it hot every day.</p>`
      },
      {
        kind: 'def',
        h: 'Core definitions & techniques (Deck 1)',
        html: `<ul>
  <li><strong>Creativity:</strong> Generating original, novel, and potentially useful ideas.</li>
  <li><strong>Divergent Thinking:</strong> Expanding outward to generate as many diverse, unconstrained ideas as possible (quantity over judgement).</li>
  <li><strong>Convergent Thinking:</strong> Narrowing inward to evaluate, filter, and select the most viable ideas against real constraints.</li>
  <li><strong>Ideation Techniques:</strong> Brainstorming (defer judgement), SCAMPER (Substitute, Combine, Adapt, Modify, Put to another use, Eliminate, Reverse), Mind Mapping, Design Thinking (Empathize → Define → Ideate → Prototype → Test).</li>
</ul>`
      },
      {
        h: 'Why creativity alone is NOT sufficient for product success (Exam Q1a)',
        html: `<ul>
  <li><strong>No validated customer pain:</strong> Novel ideas that solve problems nobody pays to fix gain zero traction (e.g., <em>Google Glass</em> or <em>Segway</em> — technically creative, commercially weak because they lacked compelling everyday customer value).</li>
  <li><strong>Missing execution &amp; business model:</strong> Turning a whiteboard sketch into a reliable, scalable product requires engineering, funding, distribution, pricing, and customer trust.</li>
  <li><strong>No iterative feedback:</strong> Without user testing and iteration (NABC / MVP), startups build features users ignore.</li>
</ul>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Giving generic answers without linking to the scenario:</strong> In SEN 322, every mark is split <strong>0.5 for naming the concept + 0.5 for linking it directly to the case study</strong> (e.g. Brighter Ideas' 15 ideas and 500 downloads).</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p><strong>Exam Q1(a)</strong> asks you to explain why creativity alone is not sufficient for product success using a real-world example. Always contrast creativity (idea generation) with innovation (value delivery + adoption) and cite a concrete example like Google Glass, Kodak's digital camera, or Segway.</p>`
      }
    ],
    qa: [
      { kind: 'Definition', q: 'Distinguish between creativity and innovation.', a: '<p><strong>Creativity</strong> is generating novel and useful ideas. <strong>Innovation</strong> is the systematic process of turning an idea into a product, service, or business model that creates measurable customer value and market adoption.</p>' },
      { kind: 'Exam style', marks: 3, q: 'Why is creativity alone insufficient for product success? Give one real-world example.', a: '<p>Creative ideas fail without validated market need, execution, distribution, and sustainable economics. Example: <strong>Google Glass</strong> was highly creative technologically, yet failed commercially due to high price, privacy backlash, and lack of a must-have everyday customer need.</p>' },
      { kind: 'Definition', q: 'Contrast divergent thinking and convergent thinking.', a: '<p><strong>Divergent thinking</strong> generates many varied, unconstrained options without early criticism; <strong>convergent thinking</strong> evaluates, filters, and narrows options down to the strongest feasible solution.</p>' },
      { kind: 'Application', q: 'What does SCAMPER stand for in ideation?', a: '<p><strong>S</strong>ubstitute, <strong>C</strong>ombine, <strong>A</strong>dapt, <strong>M</strong>odify/Magnify, <strong>P</strong>ut to another use, <strong>E</strong>liminate, <strong>R</strong>everse/Rearrange.</p>' },
      { kind: 'Understanding', q: 'Why do organizations like Kodak or Nokia fail despite having creative engineers?', a: '<p>Because they relied on past products and failed to continuously innovate around shifting customer needs and disruptive business models (tested in CA1 Q1).</p>' },
      { kind: 'Tricky', q: 'Is building and testing an MVP part of creativity or innovation?', a: '<p><strong>Innovation</strong> — it tests whether the creative idea actually delivers measurable value and market adoption.</p>' }
    ]
  },
  {
    id: 'I2',
    title: 'Innovation, Carlson & Wilmot\'s 5 Disciplines & Quantitative NABC',
    short: '5 Disciplines & NABC',
    meta: 'Deck 2 · Innovation Frameworks · Exam Q1(b) & Q3(a)',
    difficulty: 2,
    exam: 'Guaranteed Q1(b) (10 mks) & Q3(a) (10 mks)',
    sections: [
      {
        kind: 'idea',
        html: `<strong>Carlson &amp; Wilmot's Five Disciplines of Innovation</strong> turn ad-hoc brainstorming into a repeatable engine for creating customer value. At its heart sits the <strong>NABC Value Proposition</strong> (<strong>N</strong>eed, <strong>A</strong>pproach, <strong>B</strong>enefits per cost, <strong>C</strong>ompetition), which MUST be <em>quantitative</em> and end with a crisp one-sentence value proposition.`
      },
      {
        h: 'Why it exists',
        html: `<p>Most startups fail because they fall in love with their solution before proving an important customer need. Carlson &amp; Wilmot (SRI International) created a five-step discipline that forces teams to verify need, sharpen value propositions iteratively ("watering holes"), appoint champions, and align the whole organization.</p>`
      },
      {
        h: 'An everyday analogy',
        html: `<p>Building a bridge: Discipline 1 checks whether enough commuters actually need to cross that river; Discipline 2 writes the exact engineering &amp; cost-benefit pitch (NABC); Discipline 3 puts one relentless project leader in charge; Discipline 4 brings engineers, builders, and users into one room weekly; Discipline 5 ensures leadership backs the project.</p>`
      },
      {
        kind: 'def',
        h: 'Carlson & Wilmot\'s Five Disciplines of Innovation (Deck 2 · Exam Q1b = 10 mks)',
        html: `<ol class="steps">
  <li><strong>Important Customer &amp; Market Needs:</strong> Focus only on high-value, painful customer problems — not trivial nice-to-haves.</li>
  <li><strong>Value Creation (NABC &amp; Value-Creation Forums):</strong> Craft a compelling, quantitative NABC value proposition and stress-test it repeatedly in rapid feedback forums ("watering holes").</li>
  <li><strong>Innovation Champions:</strong> Assign passionate, accountable leaders who own each promising idea from whiteboard through prototyping to launch.</li>
  <li><strong>Innovation Teams:</strong> Build small, cross-functional teams (engineers, designers, business/marketing) sharing clear milestones and open critique.</li>
  <li><strong>Organizational Alignment:</strong> Align leadership, resources, incentives, and company strategy so winning ideas actually receive budget and go-to-market support.</li>
</ol>`
      },
      {
        h: 'Worked example — Quantitative NABC for BudgetBuddy (Exam Q3a, 10 mks)',
        html: `<div class="ex"><span class="tag x">Worked Example — BudgetBuddy Quantitative NABC (Exam Q3a)</span>
<ul>
  <li><strong>N — Need:</strong> In a survey of 200 PAU students, <strong>70%</strong> struggle to track spending and <strong>60%</strong> have never used a budgeting app; students want to save at least <strong>₦75,000 per semester</strong> but rely on notebooks, Excel, or no tracking.</li>
  <li><strong>A — Approach:</strong> A mobile app tailored for Nigerian university students featuring automated expense tracking, spending reminders, and direct integration with Nigerian bank APIs and Naira accounts.</li>
  <li><strong>B — Benefits per Cost:</strong> In a 1-month pilot with 20 students, users cut untracked expenses by <strong>25%</strong>, helping them progress directly toward their ₦75,000/semester savings goal at minimal/freemium student cost.</li>
  <li><strong>C — Competition:</strong> Foreign apps (Mint, YNAB) do not support Naira or Nigerian bank APIs, while manual notebooks/Excel are tedious and lack automated alerts.</li>
  <li><strong>One-Sentence Value Proposition:</strong> <em>"For Nigerian university students struggling to manage semester budgets, BudgetBuddy is a Naira-native mobile budgeting app integrated with local bank APIs that cuts untracked spending by 25% and helps students save ₦75,000+ per semester — unlike Mint, YNAB, or manual spreadsheets."</em></li>
</ul></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Writing a qualitative NABC when numbers are given:</strong> ALWAYS quote every statistic from the scenario (<code>200 students, 70%, 60%, ₦75,000, 25%</code>) and ALWAYS include the <strong>one-sentence value proposition</strong> when asked!</li>
  <li><strong>Listing the 5 Disciplines without applying them to the scenario:</strong> Each discipline is worth 2 marks in Q1(b) — 1 mark for naming/explaining it + 1 mark for applying it to Brighter Ideas!</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p>These two frameworks alone accounted for <strong>20 marks</strong> on the Feb 2026 exam (Q1b = 10 mks, Q3a = 10 mks) and are central to CA1 Q2! Memorize all 5 Disciplines verbatim and practice writing quantitative NABC + one-sentence pitches.</p>`
      }
    ],
    qa: [
      { kind: 'Exam style', marks: 10, q: 'List Carlson & Wilmot\'s Five Disciplines of Innovation in order.', a: '<p>1. <strong>Important Customer &amp; Market Needs</strong>; 2. <strong>Value Creation</strong> (NABC &amp; value-creation forums); 3. <strong>Innovation Champions</strong>; 4. <strong>Innovation Teams</strong>; 5. <strong>Organizational Alignment</strong>.</p>' },
      { kind: 'Definition', q: 'What does each letter of the NABC framework stand for?', a: '<p><strong>N</strong> = Need (important customer/market pain), <strong>A</strong> = Approach (unique technical/business solution), <strong>B</strong> = Benefits per cost (measurable value delivered vs cost), <strong>C</strong> = Competition (how it beats existing alternatives).</p>' },
      { kind: 'Understanding', q: 'Why is a clear value proposition critical in a competitive tech market (Exam Q3d)?', a: '<p>It instantly differentiates the product from alternatives, communicates tangible benefits to target users, guides product prioritization, and convinces customers (and investors) why switching is worth the effort.</p>' },
      { kind: 'Application', q: 'What are two major adoption challenges a student fintech app like BudgetBuddy faces in Nigeria (Exam Q3b)?', a: '<p>1. <strong>Trust &amp; bank-API security concerns</strong> (students hesitant to link bank accounts). 2. <strong>Data costs / habit inertia</strong> (students defaulting to free notebooks or ignoring spending alerts).</p>' },
      { kind: 'Application', q: 'Propose two methods BudgetBuddy can use to test and refine the app (Exam Q3c).', a: '<p>1. <strong>Usability testing &amp; iterative campus beta pilots</strong> (observing students completing budget flows and tracking retention). 2. <strong>A/B testing &amp; in-app feedback surveys</strong> (comparing reminder formats and bank-sync onboarding to maximize active use).</p>' },
      { kind: 'Tricky', q: 'What is a "watering hole" (Value-Creation Forum) in Carlson & Wilmot\'s second discipline?', a: '<p>A regular, structured review meeting where teams pitch their NABC value proposition to peers and mentors to receive rapid, candid feedback and iterate before committing major resources.</p>' }
    ]
  }
]);
