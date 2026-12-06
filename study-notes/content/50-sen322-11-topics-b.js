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
