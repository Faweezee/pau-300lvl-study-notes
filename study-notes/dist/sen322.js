/* 50-sen322-10-topics-a.js */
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

/* 50-sen322-11-topics-b.js */
addTopics('sen322', [
  {
    id: 'I3',
    title: 'Tech Entrepreneurship, Opportunity Spotting vs Seeking & Treacy-Wiersema',
    short: 'Entrepreneurship',
    meta: 'Deck 3 · Opportunity Recognition · Exam Q1(c) & Q5',
    difficulty: 2,
    exam: 'High — Q1(c) & Q5 (20 mks)',
    sections: [
      {
        kind: 'idea',
        html: `<strong>Technology entrepreneurship</strong> identifies high-potential market problems and builds scalable tech ventures around them. Opportunities arise through <strong>Opportunity Spotting</strong> (noticing visible gaps, regulations, or pain points in daily life) or <strong>Opportunity Seeking</strong> (systematic research, trend analysis, and user discovery), and winning firms dominate one of <strong>Treacy &amp; Wiersema's three Value Disciplines</strong>.`
      },
      {
        h: 'Why it exists',
        html: `<p>Building a startup with limited capital (like Ada in Exam Q5) requires choosing the single most sustainable opportunity — one that fits the founder's technical skills, rides an unstoppable market/regulatory wave, and avoids burning capital on infrastructure-heavy ideas.</p>`
      },
      {
        h: 'An everyday analogy',
        html: `<p><strong>Opportunity spotting</strong> is noticing a long queue outside a bakery and opening a fast checkout kiosk next door; <strong>opportunity seeking</strong> is systematically surveying 10 neighbourhoods to find which one lacks a bakery altogether.</p>`
      },
      {
        kind: 'def',
        h: 'Opportunity Spotting vs Seeking & Treacy-Wiersema Value Disciplines (Deck 3)',
        html: `<ul>
  <li><strong>Opportunity Spotting (Alertness / Reactive):</strong> Recognizing an immediate, visible market gap, regulatory mandate, or customer frustration encountered in everyday life (e.g., noticing a new government law requiring digital receipts for sales).</li>
  <li><strong>Opportunity Seeking (Deliberate / Proactive):</strong> Actively and systematically hunting for opportunities through market research, customer interviews, industry trend scanning, and problem-tree analysis (e.g., surveying SMEs to design an offline-first inventory SaaS).</li>
  <li><strong>Methods for Identifying Opportunities (Exam Q1c):</strong> Observing trends (economic, regulatory, technological), solving customer pain points, finding marketplace gaps, customer interviews/surveys, and analyzing competitor weaknesses.</li>
  <li><strong>Treacy &amp; Wiersema's 3 Value Disciplines:</strong> A company must be <em>good</em> at all three, but <strong>world-class at ONE</strong>:
    <ol>
      <li><strong>Operational Excellence:</strong> Best total cost, speed, and hassle-free reliability (e.g. Amazon, Walmart).</li>
      <li><strong>Product Leadership:</strong> Best cutting-edge product / continuous innovation (e.g. Apple, Nvidia).</li>
      <li><strong>Customer Intimacy:</strong> Best tailored total solution and deep customer relationships (e.g. Ritz-Carlton, enterprise B2B SaaS).</li>
    </ol>
  </li>
</ul>`
      },
      {
        h: 'Worked example — Ada\'s Three Opportunities in Lagos (Exam Q5)',
        html: `<div class="ex"><span class="tag x">Worked Example — Ada (Tech Skills, Limited Capital, Lagos)</span>
<ol>
  <li><strong>Digital Receipt Compliance App (for new gov regulation):</strong> <em>Opportunity Spotting</em> (triggered by an explicit external regulatory shock). High sustainability &amp; urgent legal demand; low capital needed.</li>
  <li><strong>Lightweight Offline-First SME Inventory App:</strong> <em>Opportunity Seeking / Spotting</em> (addressing widespread SME inventory struggles + high data costs via SMS/offline sync). Strong recurring SaaS revenue and sticky retention.</li>
  <li><strong>Data-Lite / Compressed Mobile Commerce Tool:</strong> <em>Opportunity Seeking</em> (requires deliberate engineering research into low-bandwidth UX). Good niche, but harder to monetize directly compared to B2B compliance/inventory.</li>
</ol>
<p><strong>Best Recommendation:</strong> Combine (1) &amp; (2) — start with an <strong>offline-first Digital Receipt + Basic Inventory SaaS</strong>: the government regulation drives immediate customer acquisition with near-zero marketing spend, while offline-first design solves Nigeria's high mobile data costs within Ada's limited capital.</p></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Forgetting founder constraints when recommending:</strong> Always tie your recommendation back to Ada's <em>strong technical skills + limited capital</em> and the Nigerian market context (data costs, SME cashflow).</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p><strong>Exam Q5 (20 mks)</strong> tested classifying 3 opportunities as spotting vs seeking, evaluating sustainability, recommending 1 with justification, and naming 2 other IT opportunity categories (e.g., FinTech/payments, HealthTech/telemedicine, EdTech, Cybersecurity, Cloud/SaaS, AgriTech).</p>`
      }
    ],
    qa: [
      { kind: 'Definition', q: 'Distinguish between Opportunity Spotting and Opportunity Seeking.', a: '<p><strong>Opportunity spotting</strong> is noticing visible market gaps, pain points, or regulatory shifts as they arise in daily life. <strong>Opportunity seeking</strong> is a deliberate, systematic search using market research, customer discovery, and trend analysis.</p>' },
      { kind: 'Definition', q: 'Name Treacy & Wiersema\'s three Value Disciplines and state the core strategic rule.', a: '<p>1. <strong>Operational Excellence</strong>, 2. <strong>Product Leadership</strong>, 3. <strong>Customer Intimacy</strong>. Rule: meet industry standards on all three, but choose <em>one</em> to dominate.</p>' },
      { kind: 'Application', q: 'Suggest two methods Brighter Ideas could use to identify real opportunities in the Nigerian tech sector (Exam Q1c).', a: '<p>1. <strong>Customer discovery / pain-point interviews</strong> with target users (e.g. Lagos commuters or rural clinic nurses) before writing code. 2. <strong>Monitoring regulatory &amp; economic trends</strong> (e.g. CBN fintech rules, digital tax receipts, energy/data costs) to spot urgent unmet demand.</p>' },
      { kind: 'Exam style', marks: 3, q: 'Name two major categories of entrepreneurial opportunities in IT today (beyond SME inventory/receipts) with one example each (Exam Q5d).', a: '<p>1. <strong>FinTech &amp; Digital Payments</strong> (e.g., cross-border SME payment rails like Paystack/Flutterwave). 2. <strong>HealthTech / Telemedicine</strong> (e.g., mobile consultation and e-pharmacy platforms for underserved clinics). (Also valid: EdTech, Cybersecurity, AgriTech, AI-as-a-Service.)</p>' },
      { kind: 'Understanding', q: 'Why does a new government regulation often create a high-sustainability startup opportunity?', a: '<p>Because compliance is mandatory rather than optional — creating immediate, predictable B2B demand and lowering customer acquisition cost.</p>' },
      { kind: 'Tricky', q: 'Why shouldn\'t a small startup try to lead simultaneously in Operational Excellence, Product Leadership, AND Customer Intimacy?', a: '<p>Each discipline requires conflicting operating models and investments; trying to win all three spreads limited resources thin and leaves the startup mediocre at everything.</p>' }
    ]
  },
  {
    id: 'I4',
    title: 'Business Leadership, 4 Innovation Types, Profitability vs Market Share & Ansoff',
    short: 'Leadership & Types',
    meta: 'Deck 4 · Innovation Strategy & Leadership · Exam Q1(d) & Q2',
    difficulty: 2,
    exam: 'Guaranteed Q1(d) & Q2 (20 mks)',
    sections: [
      {
        kind: 'idea',
        html: `Effective <strong>business leadership</strong> aligns innovation with strategy, allocates resources wisely, and fosters psychological safety for experimentation. In SEN 322, innovation is classified into <strong>four exact types</strong> — <strong>Sustaining, Incremental, Disruptive, and Radical</strong> — and leaders must balance <strong>profitability vs market share</strong> and growth options using the <strong>Ansoff Matrix</strong>.`
      },
      {
        h: 'Why it exists',
        html: `<p>When a competitor attacks your market (like Agritech Solutions in Exam Q2), a CEO with limited resources cannot chase every type of innovation at once. Choosing the wrong innovation type (e.g. betting the company on Radical R&amp;D when cash is tight) can bankrupt the firm.</p>`
      },
      {
        h: 'An everyday analogy',
        html: `<p>Upgrading a transport fleet: <strong>Sustaining</strong> = keeping existing buses reliable; <strong>Incremental</strong> = adding AC and USB ports to current buses; <strong>Disruptive</strong> = launching a cheap ride-hailing app that starts with budget commuters and overtakes taxis; <strong>Radical</strong> = inventing an autonomous flying taxi from scratch.</p>`
      },
      {
        kind: 'def',
        h: 'The 4 Exact Innovation Types in SEN 322 (Deck 4 · Exam Q2a = 9 mks)',
        html: `<div class="warn"><span class="tag w">Exam Alert — Exact Course Taxonomy</span>Deck 4 and Exam Q2(a) use <strong>Sustaining, Incremental, Disruptive, and Radical</strong>. Do NOT substitute "Architectural" when Q2(a) asks for the <em>three types other than sustaining</em>!</div>
<div class="tablewrap"><table><thead><tr><th>Type</th><th>Definition (Deck 4)</th><th>Risk / Cost</th><th>Agritech Solutions Example (Exam Q2a)</th></tr></thead><tbody>
  <tr><td><strong>Sustaining</strong></td><td>Maintaining and improving performance of an existing product for current customers to defend current position</td><td>Low</td><td>Regular bug fixes and accuracy updates to existing crop-price &amp; weather alerts</td></tr>
  <tr><td><strong>Incremental</strong></td><td>Small, continuous feature/UX upgrades to an existing product using current capabilities</td><td>Low–Medium</td><td>Adding local-language voice alerts, SMS fallback, or crop-disease photo tips to the existing app</td></tr>
  <tr><td><strong>Disruptive</strong></td><td>Simpler, cheaper, or more accessible solution starting in an underserved niche that eventually displaces incumbents</td><td>Medium–High</td><td>A zero-data USSD/WhatsApp farmer marketplace &amp; micro-credit platform for low-income farmers without smartphones</td></tr>
  <tr><td><strong>Radical</strong></td><td>Breakthrough new technology + new business model creating an entirely new market</td><td>Very High</td><td>Deploying autonomous IoT soil-sensor drones + satellite AI yield forecasting across Nigerian farms</td></tr>
</tbody></table></div>`
      },
      {
        h: 'Business Leadership Roles, Profitability vs Market Share & Ansoff Matrix',
        html: `<ul>
  <li><strong>Key Roles of Business Leadership (Exam Q1d &amp; Q2b):</strong> (1) Setting clear strategic vision &amp; aligning innovation with business goals; (2) Resource allocation &amp; risk management (funding highest-ROI bets); (3) Building an innovation culture (psychological safety to experiment and learn from failure); (4) Cross-functional alignment &amp; empowering innovation champions.</li>
  <li><strong>Profitability vs Market Share (Exam Q2d):</strong> When a competitor is actively poaching your 50,000-farmer base, <strong>defending/retaining market share</strong> (customer retention) is often the urgent short-term priority — because losing your user base destroys long-term profitability and cooperative network effects.</li>
  <li><strong>Ansoff Growth Matrix:</strong> <em>Market Penetration</em> (existing product, existing market — lowest risk), <em>Product Development</em> (new product, existing market), <em>Market Development</em> (existing product, new market), <em>Diversification</em> (new product, new market — highest risk).</li>
</ul>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Recommending Radical innovation when the scenario says "limited resources for risky projects":</strong> In Exam Q2(c), Agritech has limited resources + strong cooperative relationships → recommend <strong>Incremental innovation</strong> (fast, low-risk feature upgrades leveraging cooperative trust) rather than capital-intensive Radical R&amp;D!</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p><strong>Exam Q2 (20 mks)</strong> tested all four parts directly: (a) 3 types other than sustaining + Agritech examples (9 mks), (b) 2 ways CEO guides innovation (4 mks), (c) best option given limited resources (3 mks), (d) most important business goal right now (4 mks).</p>`
      }
    ],
    qa: [
      { kind: 'Exam style', marks: 9, q: 'Name the three types of innovation (other than Sustaining) taught in SEN 322 and briefly distinguish them.', a: '<p>1. <strong>Incremental:</strong> small, low-risk feature/efficiency improvements to an existing product. 2. <strong>Disruptive:</strong> simpler, cheaper, more accessible solution targeting underserved users that grows to overturn incumbents. 3. <strong>Radical:</strong> breakthrough technology creating an entirely new market (high risk/cost).</p>' },
      { kind: 'Application', q: 'Why should Agritech Solutions (50,000 farmers, limited resources, new competitor) choose Incremental over Radical innovation (Exam Q2c)?', a: '<p>Agritech has limited capital for risky R&amp;D, but already owns a skilled tech team and strong cooperative relationships. Incremental innovation lets them quickly add high-value features (voice alerts, cooperative bulk-selling tools) at low risk to stop farmer churn immediately.</p>' },
      { kind: 'Exam style', marks: 4, q: 'Discuss two ways a CEO can guide a company through innovation (Exam Q2b).', a: '<p>1. <strong>Strategic alignment &amp; disciplined resource allocation:</strong> focusing engineers on high-impact bets that fit the firm\'s cash runway. 2. <strong>Fostering a safe culture of experimentation:</strong> empowering innovation champions to run rapid user pilots without fear of punishment for failed tests.</p>' },
      { kind: 'Definition', q: 'List the four quadrants of the Ansoff Matrix from lowest to highest risk.', a: '<p>1. <strong>Market Penetration</strong> (existing product, existing market — lowest risk); 2. <strong>Product Development</strong> (new product, existing market) and <strong>Market Development</strong> (existing product, new market); 3. <strong>Diversification</strong> (new product, new market — highest risk).</p>' },
      { kind: 'Understanding', q: 'In Exam Q2(d), why is defending market share / customer retention Agritech\'s most urgent business goal?', a: '<p>Competitors are actively poaching Agritech\'s 50,000 farmers. Without defending market share and cooperative loyalty now, Agritech loses the network scale required for future monetization and profitability.</p>' },
      { kind: 'Tricky', q: 'How does Disruptive innovation differ from Sustaining innovation?', a: '<p><strong>Sustaining</strong> improves existing products for mainstream high-margin customers. <strong>Disruptive</strong> enters at the low end or an underserved niche with a cheaper/simpler offering and steadily improves until it displaces incumbents.</p>' }
    ]
  }
]);

/* 50-sen322-12-topics-c.js */
addTopics('sen322', [
  {
    id: 'I5',
    title: 'AI Paradigms, Responsible AI (Magnifica Humanitatis), Web 101 & SILST',
    short: 'AI & New Tech',
    meta: 'Deck 5 · Emerging Technologies & Responsible AI',
    difficulty: 2,
    exam: 'Medium — Emerging tech & ethics',
    sections: [
      {
        kind: 'idea',
        html: `Modern software innovation rides waves of emerging technologies — especially <strong>Artificial Intelligence</strong> (Symbolic, Machine Learning, Deep Learning, Generative AI) and modern <strong>Web platforms</strong>. PAU emphasizes <strong>Responsible AI</strong> grounded in human dignity (<em>Magnifica Humanitatis</em>) and practical local impact via <strong>SILST</strong>.`
      },
      {
        h: 'Why it exists',
        html: `<p>Shipping AI or web systems without understanding their capabilities, failure modes (hallucinations, bias, privacy leaks), and ethical guardrails causes real harm to users and destroys organizational trust.</p>`
      },
      {
        h: 'An everyday analogy',
        html: `<p>AI is like electricity: a powerful general-purpose enabler that transforms every industry, but without insulation and circuit breakers (Responsible AI governance), it causes fires.</p>`
      },
      {
        kind: 'def',
        h: 'AI Paradigms, Responsible AI & Web 101 (Deck 5)',
        html: `<ul>
  <li><strong>AI Paradigms:</strong> <em>Symbolic / Rule-based AI</em> (explicit if-then logic), <em>Machine Learning</em> (statistical models learning patterns from data: supervised, unsupervised, reinforcement), <em>Deep Learning</em> (multi-layer neural networks), and <em>Generative AI / LLMs</em> (foundation models generating text, code, images).</li>
  <li><strong>Responsible AI &amp; <em>Magnifica Humanitatis</em>:</strong> Technology must serve and elevate human dignity — enforcing <strong>fairness/non-bias</strong>, <strong>transparency/explainability</strong>, <strong>privacy</strong>, <strong>accountability</strong>, and <strong>human-in-the-loop oversight</strong>.</li>
  <li><strong>Web 101 Evolution:</strong> Web 1.0 (static read-only pages) → Web 2.0 (interactive, social, user-generated platforms, APIs/cloud) → Web 3.0 (semantic/decentralized concepts).</li>
  <li><strong>SILST (School of Science &amp; Technology Innovation context):</strong> Applying emerging technologies responsibly to solve tangible African/Nigerian infrastructure, healthcare, agriculture, and financial-inclusion problems.</li>
</ul>`
      },
      {
        h: 'Worked example — Applying Responsible AI to a Nigerian Voice-Loan Fintech (CA1 Q2 link)',
        html: `<div class="ex"><span class="tag x">Worked Example — Responsible AI in Voice Fintech</span>
<p>When deploying multilingual voice AI for market women's microloans: (1) train on diverse local accents/dialects (Yoruba, Igbo, Hausa, Pidgin) to prevent algorithmic bias; (2) explain loan interest/repayment terms transparently in plain voice; (3) keep human agents available for disputes (human-in-the-loop); (4) protect voice biometrics under NDPA 2023.</p></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Treating AI as infallible:</strong> Always acknowledge data bias, hallucinations, and the need for human accountability.</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p>Be ready to contrast AI paradigms (rule-based vs ML vs GenAI), explain Responsible AI principles anchored in human dignity (<em>Magnifica Humanitatis</em>), and connect emerging tech choices to practical Nigerian deployment constraints.</p>`
      }
    ],
    qa: [
      { kind: 'Definition', q: 'Distinguish between Symbolic AI, Machine Learning, and Generative AI.', a: '<p><strong>Symbolic AI</strong> relies on hand-coded explicit rules. <strong>Machine Learning</strong> learns predictive patterns statistically from data. <strong>Generative AI</strong> uses large foundation models to create new content (text, code, audio, images).</p>' },
      { kind: 'Understanding', q: 'What core principles define Responsible AI under Magnifica Humanitatis?', a: '<p>Putting human dignity first through <strong>fairness</strong> (mitigating bias), <strong>transparency/explainability</strong>, <strong>data privacy</strong>, <strong>safety</strong>, and <strong>human accountability</strong>.</p>' },
      { kind: 'Definition', q: 'Contrast Web 1.0, Web 2.0, and Web 3.0.', a: '<p><strong>Web 1.0:</strong> static, read-only informational sites. <strong>Web 2.0:</strong> dynamic, interactive, social, cloud/API-driven platforms. <strong>Web 3.0:</strong> semantic/decentralized, user-owned data concepts.</p>' },
      { kind: 'Application', q: 'Give two ethical risks of deploying an AI credit-scoring app in Nigeria without Responsible AI checks.', a: '<p>1. <strong>Algorithmic bias</strong> excluding rural or female borrowers underrepresented in historical banking data. 2. <strong>Opaque rejections</strong> where borrowers cannot understand or appeal automated loan denials.</p>' },
      { kind: 'Understanding', q: 'Why is "human-in-the-loop" design vital in high-stakes AI applications (health, finance)?', a: '<p>Because AI models can hallucinate or misclassify edge cases; keeping a qualified human reviewer ensures accountability and prevents irreversible harm.</p>' },
      { kind: 'Tricky', q: 'Can adding Generative AI automatically make a weak product successful?', a: '<p>No — without an important customer need and strong NABC value proposition, bolting AI onto a product is just a "solution looking for a problem".</p>' }
    ]
  },
  {
    id: 'I6',
    title: 'Legal Issues & Business Ethics ("From Idea to Exit" — Nigerian Tech Law)',
    short: 'Legal & Ethics',
    meta: 'Deck 6 · From Idea to Exit PDF · Nigerian Startup Legal Framework',
    difficulty: 2,
    exam: 'Medium–High — IP, CAMA, NDPA, Startup Act',
    sections: [
      {
        kind: 'idea',
        html: `Taking a Nigerian software startup <strong>"From Idea to Exit"</strong> requires protecting Intellectual Property, choosing the right corporate structure, securing data privacy compliance, and respecting consumer protection laws — specifically the <strong>Copyright Act 2022</strong>, <strong>CAMA 2020</strong>, <strong>Nigeria Startup Act 2022</strong>, <strong>NDPA 2023 / GAID 2025</strong>, and <strong>FCCPC DEON 2025</strong>.`
      },
      {
        h: 'Why it exists',
        html: `<p>Investors will walk away during due diligence if a startup does not legally own its source code (IP assignment), has unregistered founders' agreements, or violates Nigerian data-protection law — legal hygiene protects value from day one to exit.</p>`
      },
      {
        h: 'An everyday analogy',
        html: `<p>Building a house on land without a Certificate of Occupancy: no matter how beautiful the house is, nobody will buy it (or invest in it) until legal ownership and permits are clean.</p>`
      },
      {
        kind: 'def',
        h: 'Five Key Nigerian Tech Statutes ("From Idea to Exit" PDF)',
        html: `<div class="tablewrap"><table><thead><tr><th>Statute / Regulation</th><th>What it governs for tech startups</th></tr></thead><tbody>
  <tr><td><strong>Copyright Act 2022</strong></td><td>Protects original software <strong>source code</strong> as literary works automatically upon creation; governs ownership of work-for-hire/contractor code (always get written IP Assignment!)</td></tr>
  <tr><td><strong>CAMA 2020</strong> (Companies and Allied Matters Act)</td><td>Company incorporation via CAC, single-member/small companies, share structures, founders' governance, and director duties</td></tr>
  <tr><td><strong>Nigeria Startup Act 2022</strong></td><td>Creates the <em>Startup Label</em> for qualifying Nigerian tech startups — unlocking tax incentives, Startup Investment Seed Fund access, and regulatory sandboxes</td></tr>
  <tr><td><strong>NDPA 2023 &amp; GAID 2025</strong> (Nigeria Data Protection Act / General Application &amp; Implementation Directive)</td><td>Governs lawful personal-data processing, informed user consent, data-subject rights, breach notification (72 hrs to NDPC), and Data Protection Officers</td></tr>
  <tr><td><strong>FCCPC DEON 2025</strong> (Digital, Electronic, Online or Non-Traditional Consumer Lending Regulations)</td><td>Protects digital consumers against abusive/predatory online lending, hidden fees, and unauthorized contact-list harassment</td></tr>
</tbody></table></div>
<p><strong>IP Toolkit:</strong> <em>Copyright</em> (source code, UI text), <em>Trademark</em> (brand name, logo), <em>Patent</em> (novel technical invention), <em>Trade Secret</em> (confidential algorithms/datasets protected by NDAs).</p>`
      },
      {
        h: 'Worked example — Startup Legal Checklist from Idea to Exit',
        html: `<div class="ex"><span class="tag x">Worked Example — Legal Hygiene for a PAU Student Startup</span>
<ol>
  <li><strong>Idea stage:</strong> Sign a <em>Founders' Agreement</em> (equity split + 4-year vesting) and <em>IP Assignment</em> so the company — not individual freelancers — owns the code (Copyright Act 2022).</li>
  <li><strong>Incorporation:</strong> Register a Private Company Limited by Shares (Ltd) under <strong>CAMA 2020</strong> and apply for the <strong>Nigeria Startup Act 2022</strong> Startup Label.</li>
  <li><strong>Launch:</strong> Publish a clear Privacy Policy, obtain explicit consent, and secure user bank/personal data under <strong>NDPA 2023 / GAID 2025</strong>; if offering loans, comply with <strong>FCCPC DEON 2025</strong>.</li>
  <li><strong>Exit (M&amp;A / IPO):</strong> Clean cap table, registered trademarks, and zero unresolved IP or data-privacy liabilities.</li>
</ol></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Assuming paying a freelance developer automatically transfers copyright:</strong> Always sign an explicit written <em>IP Assignment Agreement</em>.</li>
  <li><strong>Confusing Copyright, Trademark, and Patent:</strong> Code = Copyright; Brand/Logo = Trademark; Novel technical invention = Patent.</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p>Know the exact Nigerian statute names and years (<strong>Copyright Act 2022, CAMA 2020, Startup Act 2022, NDPA 2023 / GAID 2025, FCCPC DEON 2025</strong>) and match each to the right startup lifecycle stage.</p>`
      }
    ],
    qa: [
      { kind: 'Definition', q: 'Which Nigerian law protects software source code, and why must startups still sign IP Assignment agreements?', a: '<p>The <strong>Copyright Act 2022</strong> protects source code as a literary work. Startups still need written IP Assignment agreements so code written by founders or contractors legally belongs to the company rather than the individual author.</p>' },
      { kind: 'Definition', q: 'What are the key benefits of obtaining the Startup Label under the Nigeria Startup Act 2022?', a: '<p>Access to tax reliefs/incentives, the Startup Investment Seed Fund, regulatory sandboxes (CBN/SEC), and expedited IP/government support.</p>' },
      { kind: 'Application', q: 'A student fintech collects BVN and transaction history. Which Nigerian law governs this data, and what must the startup do?', a: '<p><strong>NDPA 2023 (and GAID 2025)</strong>. The startup must obtain informed consent, collect only necessary data (data minimization), encrypt/secure records, respect user deletion/access rights, and notify the NDPC within 72 hours of a serious breach.</p>' },
      { kind: 'Understanding', q: 'What does FCCPC DEON 2025 regulate?', a: '<p>Digital, electronic, and online consumer lending in Nigeria — banning predatory fees, unethical debt-shaming, and unauthorized scraping of borrowers\' phone contact lists.</p>' },
      { kind: 'Definition', q: 'Match Copyright, Trademark, Patent, and Trade Secret to what each protects.', a: '<p><strong>Copyright:</strong> source code &amp; creative works. <strong>Trademark:</strong> brand name &amp; logo. <strong>Patent:</strong> novel, non-obvious technical invention. <strong>Trade Secret:</strong> confidential formulas/algorithms protected by NDAs.</p>' },
      { kind: 'Exam style', marks: 4, q: 'Why is a Founders\' Agreement with equity vesting essential under CAMA 2020 before raising investor funding?', a: '<p>It defines roles, decision-making, and equity vesting schedules so that if a co-founder leaves after 2 months, they do not walk away owning 40% of the company ("dead equity"), which would block investment.</p>' }
    ]
  },
  {
    id: 'I7',
    title: 'Digital & Experiential Marketing (4Cs, Converged Media, Attention Economy & OVP)',
    short: 'Digital Marketing',
    meta: 'Exam Q1(e–f) & Q4 (26 mks total) · Standard Marketing Frameworks',
    difficulty: 2,
    exam: 'Very High — Q1(e–f) & Q4 (20 mks)',
    sections: [
      {
        kind: 'idea',
        html: `Even a brilliant app fails if nobody discovers, trusts, or stays engaged with it. Digital marketing moves users through a structured funnel using the <strong>4Cs of Marketing Communication</strong>, <strong>Converged Media (Paid + Owned + Earned)</strong>, <strong>Attention Economy</strong> design, and a sharp <strong>Online Value Proposition (OVP)</strong>.`
      },
      {
        h: 'Why it exists',
        html: `<div class="ext"><span class="tag">Outside slides — High-Priority Exam Coverage</span>Digital &amp; Experiential Marketing (4Cs, Converged Media, Attention Economy, OVP) was tested for <strong>26 marks</strong> on the Feb 2026 exam (Q1e–f = 6 mks, Q4 = 20 mks) though not present in Decks 1–6; standard digital-marketing frameworks are included here so you are fully exam-ready.</div>
<p>A visually appealing website like <em>The Craft Network</em> (Exam Q4 — only 100 of 1,000 artisans sold anything, 2 min average visit) fails when marketing lacks clear communication, trust signals, and repeat engagement.</p>`
      },
      {
        h: 'An everyday analogy',
        html: `<p>Opening a gorgeous shop down a hidden alley with no signboard (no Paid/Earned media), no price tags or reviews (weak OVP), and nobody greeting shoppers (poor 4Cs) — visitors glance for 2 minutes and walk out empty-handed.</p>`
      },
      {
        kind: 'def',
        h: 'Core Digital Marketing Frameworks (Exam Q1e–f & Q4)',
        html: `<ul>
  <li><strong>Stages of the Digital Marketing Process (Exam Q1e):</strong> (1) <em>Awareness / Reach</em> (SEO, social ads, campus influencers), (2) <em>Engagement / Interest</em> (valuable content, demos, interactive reels), (3) <em>Conversion / Action</em> (clear CTA, easy onboarding/signup), (4) <em>Retention &amp; Advocacy</em> (push reminders, referral rewards, reviews).</li>
  <li><strong>4Cs of Marketing Communication (Exam Q4a):</strong> <strong>Clarity</strong> (crystal-clear message), <strong>Consistency</strong> (unified brand voice across channels), <strong>Credibility</strong> (trust, social proof, verified reviews), and <strong>Competitiveness / Customer-centricity</strong> (distinctive value focused on customer needs &amp; convenience).</li>
  <li><strong>Converged Media Strategy (Exam Q4b):</strong> Combining <strong>Paid Media</strong> (targeted Instagram/Google ads), <strong>Owned Media</strong> (website, blog, email list), and <strong>Earned Media</strong> (customer reviews, artisan stories, press/word-of-mouth) into one unified campaign.</li>
  <li><strong>Attention Economy (Exam Q4c):</strong> Human attention is scarce and fiercely competed for; platforms must hook users within seconds using compelling visuals, storytelling, personalized feeds, and frictionless UX rather than passive catalogues.</li>
  <li><strong>Online Value Proposition — OVP (Exam Q4d):</strong> A clear statement on your digital channel explaining <em>why a visitor should buy from or engage with YOUR platform right now</em> instead of competitors (e.g. verified authentic Nigerian crafts, buyer protection/escrow, fast nationwide delivery).</li>
</ul>`
      },
      {
        h: 'Worked example — Turning Around The Craft Network (Exam Q4)',
        html: `<div class="ex"><span class="tag x">Worked Example — The Craft Network (100/1,000 Artisans Selling, 2-Min Visits)</span>
<ul>
  <li><strong>4Cs Diagnosis:</strong> Strong visual clarity, but weak <em>Credibility</em> (no buyer reviews/escrow) and weak <em>Customer-centricity/Engagement</em> (static listings). Improve by adding verified artisan video stories + buyer-protection badges.</li>
  <li><strong>Converged Media:</strong> Run <em>Paid</em> Instagram Reels featuring top artisans → drive traffic to <em>Owned</em> storytelling product pages → encourage buyers to share unboxing posts (<em>Earned</em> media) for discount codes.</li>
  <li><strong>Attention Economy:</strong> Replace passive grids with 15-second behind-the-scenes craft videos, curated collections, and personalized recommendations to raise dwell time past 2 minutes.</li>
  <li><strong>Stronger OVP:</strong> <em>"Authentic, hand-crafted Nigerian artistry delivered nationwide with 100% escrow buyer protection and direct artisan support."</em></li>
</ul></div>`
      },
      {
        h: 'Common mistakes & how it connects',
        html: `<ul>
  <li><strong>Giving textbook definitions without applying them to The Craft Network or Brighter Ideas:</strong> Always tie each C, media type, and OVP suggestion to the exact scenario facts!</li>
</ul>`
      },
      {
        kind: 'exam',
        h: 'In the exam',
        html: `<p>Know all four frameworks cold: Digital Marketing Funnel (Reach → Engage → Convert → Retain), 4Cs (Clarity, Consistency, Credibility, Competitiveness/Customer focus), Converged Media (Paid + Owned + Earned), Attention Economy, and OVP.</p>`
      }
    ],
    qa: [
      { kind: 'Definition', q: 'What are the three pillars of a Converged Media Strategy?', a: '<p><strong>Paid Media</strong> (sponsored ads, influencer placements), <strong>Owned Media</strong> (website, app, newsletter), and <strong>Earned Media</strong> (organic reviews, user-generated shares, press mentions) working together seamlessly.</p>' },
      { kind: 'Definition', q: 'Define Online Value Proposition (OVP).', a: '<p>A concise, compelling promise communicated on a digital platform explaining the unique value visitors gain by choosing that site/app over competing online or offline alternatives.</p>' },
      { kind: 'Exam style', marks: 4, q: 'Outline the four stages of the digital marketing process with one action Brighter Ideas could take at each stage (Exam Q1e).', a: '<p>1. <strong>Awareness:</strong> run targeted Lagos commuter social ads. 2. <strong>Engagement:</strong> post short demo videos showing real-time bus alerts. 3. <strong>Conversion:</strong> offer 1-click signup with a clear app-store CTA. 4. <strong>Retention/Advocacy:</strong> send helpful daily transit notifications and referral bonuses.</p>' },
      { kind: 'Application', q: 'Propose two digital marketing strategies Brighter Ideas can use to boost customer engagement (Exam Q1f).', a: '<p>1. <strong>Content &amp; community marketing</strong> (WhatsApp/Instagram commuter communities sharing live traffic tips). 2. <strong>Gamified referral &amp; push-notification campaigns</strong> rewarding active users who invite peers.</p>' },
      { kind: 'Understanding', q: 'How does the Attention Economy explain why The Craft Network\'s 2-minute average visit time hurts sales?', a: '<p>With users bombarded by competing apps, 2 minutes is barely enough to skim a homepage before bouncing. Capturing and holding attention via short artisan storytelling videos, social proof, and personalized curation is essential to convert browsers into buyers.</p>' },
      { kind: 'Definition', q: 'List the 4Cs of Marketing Communication.', a: '<p><strong>Clarity</strong>, <strong>Consistency</strong>, <strong>Credibility</strong>, and <strong>Competitiveness / Customer-centricity</strong>.</p>' }
    ]
  }
]);

/* 50-sen322-80-defs.js */
addDefs('sen322', [
  { term: 'Creativity', def: '<p>The ability to generate original, novel, and potentially useful ideas.</p>', src: 'Deck 1' },
  { term: 'Innovation', def: '<p>The systematic process of turning a creative idea into an adopted product, service, or business model that creates measurable customer value.</p>', src: 'Deck 1 & 2' },
  { term: 'Divergent vs Convergent Thinking', def: '<p>Divergent thinking expands outward to generate many unconstrained ideas; convergent thinking narrows inward to evaluate and select the most viable ones.</p>', src: 'Deck 1' },
  { term: 'SCAMPER', def: '<p>Ideation checklist: Substitute, Combine, Adapt, Modify, Put to another use, Eliminate, Reverse.</p>', src: 'Deck 1' },
  { term: 'Carlson & Wilmot\'s 5 Disciplines of Innovation', def: '<p>1. Important Customer/Market Needs; 2. Value Creation (NABC &amp; forums); 3. Innovation Champions; 4. Innovation Teams; 5. Organizational Alignment.</p>', src: 'Deck 2' },
  { term: 'NABC Value Proposition', def: '<p>Quantitative framework covering <strong>N</strong>eed, <strong>A</strong>pproach, <strong>B</strong>enefits per cost, and <strong>C</strong>ompetition — distilled into a crisp one-sentence value proposition.</p>', src: 'Deck 2' },
  { term: 'Value-Creation Forum ("Watering Hole")', def: '<p>Structured peer-review session where innovation teams pitch and stress-test their NABC value propositions iteratively.</p>', src: 'Deck 2' },
  { term: 'Opportunity Spotting', def: '<p>Alertness-driven recognition of visible market gaps, customer frustrations, or regulatory shifts encountered in daily life.</p>', src: 'Deck 3' },
  { term: 'Opportunity Seeking', def: '<p>Deliberate, systematic search for venture opportunities via market research, user interviews, and trend analysis.</p>', src: 'Deck 3' },
  { term: 'Treacy & Wiersema Value Disciplines', def: '<p>Three strategic paths — Operational Excellence, Product Leadership, Customer Intimacy — where a firm meets standards on all three and dominates ONE.</p>', src: 'Deck 3' },
  { term: 'Sustaining Innovation', def: '<p>Improving existing products for current mainstream customers to defend current market position.</p>', src: 'Deck 4' },
  { term: 'Incremental Innovation', def: '<p>Small, continuous, low-risk feature or efficiency upgrades to an existing product using current capabilities.</p>', src: 'Deck 4' },
  { term: 'Disruptive Innovation', def: '<p>A simpler, cheaper, more accessible solution starting in an underserved niche that steadily improves until it displaces incumbents.</p>', src: 'Deck 4' },
  { term: 'Radical Innovation', def: '<p>Breakthrough technology + new business model creating an entirely new market (high risk and capital intensity).</p>', src: 'Deck 4' },
  { term: 'Ansoff Growth Matrix', def: '<p>2×2 growth framework mapping Market Penetration, Product Development, Market Development, and Diversification by product/market novelty and risk.</p>', src: 'Deck 4' },
  { term: 'AI Paradigms', def: '<p>Progression from Symbolic (rule-based) AI to Machine Learning, Deep Learning, and Generative AI / LLMs.</p>', src: 'Deck 5' },
  { term: 'Responsible AI (Magnifica Humanitatis)', def: '<p>Designing and governing AI to uphold human dignity through fairness, transparency, privacy, safety, and human-in-the-loop accountability.</p>', src: 'Deck 5' },
  { term: 'Copyright Act 2022 (Nigeria)', def: '<p>Protects original software source code as literary works; startups still require written IP Assignment agreements from founders and contractors.</p>', src: 'Deck 6 · Idea to Exit' },
  { term: 'CAMA 2020', def: '<p>Nigeria\'s Companies and Allied Matters Act governing CAC incorporation, share structures, small companies, and corporate governance.</p>', src: 'Deck 6 · Idea to Exit' },
  { term: 'Nigeria Startup Act 2022', def: '<p>Provides qualifying labelled Nigerian tech startups with tax incentives, Startup Investment Seed Fund access, and regulatory sandboxes.</p>', src: 'Deck 6 · Idea to Exit' },
  { term: 'NDPA 2023 & GAID 2025', def: '<p>Nigeria Data Protection Act and implementation directive mandating lawful processing, informed consent, data security, and 72-hour breach reporting to NDPC.</p>', src: 'Deck 6 · Idea to Exit' },
  { term: 'FCCPC DEON 2025', def: '<p>Regulations governing digital/online consumer lending in Nigeria, prohibiting predatory fees and contact-list harassment.</p>', src: 'Deck 6 · Idea to Exit' },
  { term: '4Cs of Marketing Communication', def: '<p>Clarity, Consistency, Credibility, and Competitiveness / Customer-centricity across marketing touchpoints.</p>', src: 'Exam Q4 (Outside slides)' },
  { term: 'Converged Media Strategy', def: '<p>Integrating Paid Media (ads), Owned Media (website/app), and Earned Media (reviews/word-of-mouth) into one unified campaign.</p>', src: 'Exam Q4 (Outside slides)' },
  { term: 'Attention Economy', def: '<p>The economic reality that human attention is scarce; digital products must hook and sustain engagement rapidly through storytelling and frictionless UX.</p>', src: 'Exam Q4 (Outside slides)' },
  { term: 'Online Value Proposition (OVP)', def: '<p>A clear digital statement explaining why visitors should choose and stay with a specific online platform over competing alternatives.</p>', src: 'Exam Q4 (Outside slides)' }
]);

/* 50-sen322-90-past.js */
addPast('sen322', [
  {
    paper: 'CSC/SEN 322 — February 2026 First Semester Examination (pq EXAM.pdf)',
    note: '2 Hours · Answer Q1 (Compulsory, 25 mks) + Any 2 of Q2–Q5 (20 mks each) = 65 marks · Rubric: 0.5 named concept + 0.5 scenario link',
    items: [
      {
        label: 'Q1 (Compulsory, 25 marks) — Brighter Ideas Startup Turnaround',
        marks: 25,
        q: `<p>Brighter Ideas (Nigerian startup) generated 15 app ideas (Lagos bus tracker, rural health record, etc.), launched only 1 event-reminder app with 500 downloads in 6 months. (a) Why creativity alone is insufficient, with a real-world example (3 mks). (b) Apply Carlson &amp; Wilmot's 5 Disciplines of Innovation (10 mks). (c) Two methods for identifying Nigerian tech opportunities (4 mks). (d) Two key roles of business leadership (2 mks). (e) Stages of digital marketing process + action each (4 mks). (f) Two digital marketing strategies to boost engagement (2 mks).</p>`,
        a: `<p><strong>(a) Creativity Alone Fails (3 mks):</strong> Creativity generates novel whiteboard ideas, but commercial success requires validated customer pain, execution, business model, and adoption. <em>Example:</em> <strong>Google Glass</strong> (or Segway) was highly creative yet failed commercially due to weak everyday customer value and price/privacy friction — just like Brighter Ideas' 14 unlaunched ideas and 500-download reminder app.</p>
<p><strong>(b) Carlson &amp; Wilmot's 5 Disciplines Applied to Brighter Ideas (10 mks — 2 mks each):</strong></p>
<ol>
  <li><strong>Important Customer &amp; Market Needs:</strong> Stop building trivial reminder apps; validate urgent pains like Lagos commuter bus delays or rural clinic record gaps with real users first.</li>
  <li><strong>Value Creation (NABC &amp; Watering Holes):</strong> Require every proposed app to pass a quantitative NABC review forum before writing production code.</li>
  <li><strong>Innovation Champions:</strong> Assign one accountable champion per selected idea so projects don't stall on the whiteboard.</li>
  <li><strong>Innovation Teams:</strong> Pair developers with UX designers and business/marketing leads in small cross-functional teams.</li>
  <li><strong>Organizational Alignment:</strong> Leadership commits dedicated sprint budgets, milestones, and launch incentives to the top 1–2 validated bets instead of scattering effort across 15 ideas.</li>
</ol>
<p><strong>(c) Two Opportunity-Identification Methods (4 mks):</strong> (1) <em>Customer discovery interviews/surveys</em> with Lagos commuters and rural nurses to uncover willingness-to-pay; (2) <em>Trend &amp; regulatory scanning</em> (monitoring CBN/health-tech digitization mandates and mobile-data constraints).</p>
<p><strong>(d) Two Leadership Roles (2 mks):</strong> (1) Setting strategic focus &amp; allocating resources to highest-value projects; (2) Fostering an accountable, experimentation-friendly culture aligned with company goals.</p>
<p><strong>(e) Digital Marketing Process Stages (4 mks):</strong> <em>Awareness</em> (targeted Lagos commuter Instagram/X ads) → <em>Engagement</em> (short bus-tracking demo reels) → <em>Conversion</em> (1-tap Play Store install &amp; zero-friction signup) → <em>Retention/Advocacy</em> (daily commute alerts &amp; referral rewards).</p>
<p><strong>(f) Two Engagement Strategies (2 mks):</strong> (1) Community/content marketing (WhatsApp/Instagram commuter groups); (2) Gamified referral campaigns &amp; personalized push notifications.</p>`
      },
      {
        label: 'Q2 (20 marks) — Agritech Solutions Innovation Strategy',
        marks: 20,
        q: `<p>Agritech Solutions serves 50,000 Nigerian farmers (crop prices &amp; weather alerts), faces a new feature-rich competitor, has a skilled team + cooperative ties, but limited resources for risky projects. (a) Three innovation types other than sustaining + practical examples (9 mks). (b) Two ways CEO guides innovation (4 mks). (c) Recommend best option (3 mks). (d) Most important business goal right now (4 mks).</p>`,
        a: `<p><strong>(a) Three Innovation Types Other Than Sustaining (9 mks — 3 mks each):</strong></p>
<ul>
  <li><strong>Incremental Innovation:</strong> Low-risk upgrades to the current app — e.g., adding Yoruba/Hausa/Igbo voice alerts, SMS fallback, or cooperative bulk-pricing dashboards.</li>
  <li><strong>Disruptive Innovation:</strong> Simpler, cheaper access for underserved farmers — e.g., a zero-data USSD/WhatsApp farmer marketplace &amp; micro-credit tool for non-smartphone farmers.</li>
  <li><strong>Radical Innovation:</strong> Breakthrough tech creating a new market — e.g., autonomous IoT soil-sensor drones + satellite AI yield prediction.</li>
</ul>
<p><strong>(b) Two CEO Leadership Actions (4 mks):</strong> (1) Align the skilled tech team around clear retention KPIs and allocate scarce funds strictly to high-ROI features; (2) Leverage cooperative relationships to co-design and pilot updates quickly with farmers.</p>
<p><strong>(c) Best Recommendation (3 mks):</strong> <strong>Incremental Innovation</strong> — Agritech has limited capital for risky Radical R&amp;D, so rapidly shipping cooperative-informed feature upgrades (voice alerts, input group-buying) stops churn fast at low financial risk.</p>
<p><strong>(d) Most Important Business Goal Right Now (4 mks):</strong> <strong>Defending Market Share / Customer Retention</strong> — farmers are actively switching to the competitor; retaining the 50,000-farmer base and cooperative network is essential to preserve long-term profitability.</p>`
      },
      {
        label: 'Q3 (20 marks) — BudgetBuddy Quantitative NABC & Adoption',
        marks: 20,
        q: `<p>PAU students launching BudgetBuddy (survey of 200 students: 70% struggle to track spending, 60% never used budgeting app, want to save ≥ ₦75,000/semester; Mint/YNAB lack Naira/local bank APIs; 20-student pilot cut untracked expenses by 25%). (a) Quantitative NABC + one-sentence value proposition (10 mks). (b) Two adoption challenges (4 mks). (c) Two testing/refining methods (4 mks). (d) Why a clear value proposition is critical (2 mks).</p>`,
        a: `<p><strong>(a) Quantitative NABC (10 mks):</strong></p>
<ul>
  <li><strong>Need:</strong> 70% of 200 surveyed PAU students struggle to track spending, 60% have never used a budgeting app, and students want to save ≥ ₦75,000/semester.</li>
  <li><strong>Approach:</strong> Mobile budgeting app with automated expense tracking, spending reminders, and direct Nigerian bank API / Naira integration.</li>
  <li><strong>Benefits per Cost:</strong> 20-student 1-month pilot cut untracked spending by <strong>25%</strong>, moving students directly toward ₦75,000/semester savings at student-friendly/freemium cost.</li>
  <li><strong>Competition:</strong> Foreign apps (Mint, YNAB) lack Naira and Nigerian bank APIs; notebooks/Excel are manual and lack automated alerts.</li>
  <li><strong>One-Sentence Value Proposition:</strong> <em>"For Nigerian university students struggling to control semester spending, BudgetBuddy is a Naira-native mobile budgeting app integrated with local bank APIs that reduces untracked expenses by 25% to help save ₦75,000+ per semester — unlike Mint, YNAB, or manual spreadsheets."</em></li>
</ul>
<p><strong>(b) Two Adoption Challenges (4 mks):</strong> (1) Data-privacy/security hesitation linking personal bank accounts; (2) Habit inertia &amp; mobile data costs causing students to abandon manual logging.</p>
<p><strong>(c) Two Testing/Refining Methods (4 mks):</strong> (1) Expanded multi-campus usability testing &amp; cohort retention tracking; (2) A/B testing reminder cadence and onboarding flows paired with user feedback surveys.</p>
<p><strong>(d) Importance of Clear Value Proposition (2 mks):</strong> Differentiates the app instantly from competitors, focuses engineering on what users actually value, and persuades students to switch.</p>`
      },
      {
        label: 'Q4 (20 marks) — The Craft Network Digital Marketing (4Cs, Converged Media, Attention Economy, OVP)',
        marks: 20,
        q: `<p>The Craft Network connects Nigerian artisans to buyers; visually appealing website, but only 100/1,000 artisans made a sale and avg visit is 2 minutes. (a) 4Cs analysis + 2 improvements (8 mks). (b) Converged Media Strategy (4 mks). (c) Attention Economy (4 mks). (d) Define OVP + 2 improvements (4 mks).</p>`,
        a: `<p><strong>(a) 4Cs Analysis &amp; 2 Improvements (8 mks):</strong> <em>Clarity</em> (site looks clean, but product stories/pricing value aren't compelling enough to convert), <em>Consistency</em> (needs unified brand messaging across web &amp; social), <em>Credibility</em> (weak trust — 90% of artisans have zero sales/reviews), <em>Competitiveness/Customer focus</em> (2-min bounce shows poor buyer engagement). <strong>2 Improvements:</strong> (1) Add verified buyer reviews + escrow payment protection to build credibility; (2) Add artisan storytelling videos &amp; clear shipping/return guarantees.</p>
<p><strong>(b) Converged Media Strategy (4 mks):</strong> Combine <em>Paid</em> targeted Instagram/TikTok craft ads, <em>Owned</em> storytelling product pages &amp; email lookbooks, and <em>Earned</em> customer unboxing shares/influencer reviews to drive qualified traffic that converts.</p>
<p><strong>(c) Attention Economy (4 mks):</strong> Users' attention is scarce; passive catalogues lose shoppers in 2 minutes. Short behind-the-scenes artisan reels, curated "gift-ready" collections, and personalized feeds hook attention and lengthen dwell time toward checkout.</p>
<p><strong>(d) OVP Definition &amp; 2 Improvements (4 mks):</strong> <strong>OVP</strong> = the unique promise explaining why buyers should shop on your online platform instead of alternatives. <strong>2 Improvements:</strong> (1) Prominently feature "100% Authentic Nigerian Handcraft + Escrow Buyer Protection" above the fold; (2) Offer fast nationwide tracked delivery + artisan spotlight badges.</p>`
      },
      {
        label: 'Q5 (20 marks) — Ada\'s Tech Opportunities in Lagos',
        marks: 20,
        q: `<p>Ada (CS graduate in Lagos, strong tech skills, limited capital) observes: SMEs struggle with inventory, new gov regulation requires digital receipts, mobile data costs are high. (a) 3 opportunities classified as spotting vs seeking (6 mks). (b) Sustainability &amp; long-term potential of each (6 mks). (c) Recommend 1 with justification (5 mks). (d) 2 other IT opportunity categories + examples (3 mks).</p>`,
        a: `<p><strong>(a) 3 Opportunities Classified (6 mks):</strong> (1) <em>Digital Receipt Compliance App</em> — <strong>Opportunity Spotting</strong> (triggered by new government regulation); (2) <em>Offline-First SME Inventory Manager</em> — <strong>Opportunity Spotting / Seeking</strong> (addresses observed SME pain + deliberate offline engineering); (3) <em>Data-Lite Compressed Mobile Commerce Platform</em> — <strong>Opportunity Seeking</strong> (requires systematic research into low-bandwidth architectures).</p>
<p><strong>(b) Sustainability &amp; Long-Term Potential (6 mks):</strong> (1) <em>Digital Receipts:</em> very high immediate demand driven by legal compliance, expandable into accounting/tax SaaS; (2) <em>Offline Inventory:</em> sticky recurring B2B SaaS revenue as SMEs grow; (3) <em>Data-Lite Platform:</em> useful niche, but harder to monetize directly and vulnerable if telco data prices drop.</p>
<p><strong>(c) Recommendation (5 mks):</strong> <strong>Offline-First Digital Receipt &amp; Basic Inventory App</strong> — rides the mandatory government regulation for low-cost customer acquisition, directly accommodates high mobile data costs via offline sync, and matches Ada's strong technical skills + limited capital.</p>
<p><strong>(d) 2 Other IT Opportunity Categories (3 mks):</strong> (1) <strong>FinTech / Payments</strong> (e.g., SME invoicing &amp; micro-payments); (2) <strong>HealthTech / Telemedicine</strong> (e.g., remote clinic booking &amp; digital pharmacy delivery).</p>`
      }
    ]
  },
  {
    paper: 'CSC/SEN 322 — CA 1 (Nov 2025, pq CA1.pdf & CA 1 Marking Guide.pdf)',
    note: '45 mins · Answer all questions · Strict 0.5 concept + 0.5 application marking guide',
    items: [
      {
        label: 'CA1 Q1 — Why Organizations Must Continuously Innovate',
        marks: 10,
        q: `<p>Critically discuss why organizations must continuously innovate instead of relying on past products or achievements.</p>`,
        a: `<p>Markets, customer expectations, regulations, and technologies evolve continuously. Relying on past hits invites <strong>disruptive entrants</strong> (e.g., Kodak inventing the digital camera yet clinging to film; Nokia ignoring smartphone ecosystems). Continuous innovation defends market share, protects long-term profitability, adapts to shifting customer needs, and attracts top talent.</p>`
      },
      {
        label: 'CA1 Q2 — Lagos Voice-Command Microloan Fintech Trust & Adoption',
        marks: 15,
        q: `<p>A Lagos fintech launches a multilingual voice-command microloan app for market women; interest is high, yet users default to traditional moneylenders because they "trust" humans more. Analyze how the startup can systematically refine and implement innovation strategies to increase trust, adoption, and long-term value.</p>`,
        a: `<p>Apply <strong>Carlson &amp; Wilmot's 5 Disciplines</strong> + <strong>NABC</strong> systematically: (1) <em>Important Needs:</em> interview market women to uncover specific trust barriers (fear of hidden fees, desire for human reassurance); (2) <em>Value Creation (NABC):</em> prove lower interest rates and transparent repayment schedules in local languages (Yoruba, Igbo, Hausa, Pidgin); (3) <em>Hybrid Human-in-the-Loop Agents (Incremental/Responsible AI):</em> deploy trusted community market ambassadors alongside the voice app so users get human onboarding + dispute resolution; (4) <em>Regulatory &amp; Legal Trust:</em> display CBN/NDPA 2023/FCCPC DEON 2025 compliance badges transparently; (5) <em>Iterative Pilots &amp; Word-of-Mouth:</em> run small market-association pilots so satisfied women become earned-media advocates.</p>`
      }
    ]
  }
]);

/* 50-sen322-95-guide.js */
setGuide('sen322', `
<h3 class="nb">Format and marking rule (CRITICAL!)</h3>
<p><strong>CSC/SEN 322 Software Engineering Innovation &amp; New Technology, first semester.</strong> Time allowed: <strong>2 hours</strong>. Format (Feb 2026): <strong>Answer Q1 (Compulsory, 25 marks) plus ANY TWO of Q2–Q5 (20 marks each) = 65 marks</strong>.</p>
<p><strong>The 0.5 + 0.5 Marking Guide Rule (from <code>CA 1 Marking Guide.pdf</code>):</strong> Markers award <strong>0.5 mark for naming/defining the exact framework concept</strong> and <strong>0.5 mark for explicitly linking it to the scenario's facts/numbers</strong>. Pure textbook definitions with no scenario link lose half the marks!</p>

<h3 class="nb">High-yield frameworks &amp; exam weights</h3>
<div class="tablewrap"><table><thead><tr><th>Framework</th><th>Topic</th><th>Exam weight</th><th>Must-remember detail</th></tr></thead><tbody>
  <tr><td><strong>Carlson &amp; Wilmot's 5 Disciplines</strong></td><td>I2</td><td>10 mks (Q1b)</td><td>Needs → Value Creation (NABC) → Champions → Teams → Organizational Alignment</td></tr>
  <tr><td><strong>Quantitative NABC + 1-Sentence VP</strong></td><td>I2</td><td>10 mks (Q3a)</td><td>Quote EVERY statistic from the prompt + write the 1-sentence VP!</td></tr>
  <tr><td><strong>4 Exact Innovation Types</strong></td><td>I4</td><td>9 mks (Q2a)</td><td><strong>Sustaining, Incremental, Disruptive, Radical</strong> (NOT Architectural!)</td></tr>
  <tr><td><strong>Opportunity Spotting vs Seeking</strong></td><td>I3</td><td>15+ mks (Q1c/Q5)</td><td>Tie recommendation explicitly to founder's skills, limited capital &amp; Nigerian context</td></tr>
  <tr><td><strong>Digital Marketing (4Cs, Converged Media, Attention Economy, OVP)</strong></td><td>I7</td><td>26 mks (Q1e–f/Q4)</td><td>Paid + Owned + Earned media; 4Cs = Clarity, Consistency, Credibility, Competitiveness</td></tr>
  <tr><td><strong>Nigerian Tech Law ("Idea to Exit")</strong></td><td>I6</td><td>Medium–High</td><td>Copyright Act 2022, CAMA 2020, Startup Act 2022, NDPA 2023/GAID 2025, FCCPC DEON 2025</td></tr>
</tbody></table></div>
`);
