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
