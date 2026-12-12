/* 50-sen322-10-topics-a.js */
addTopics('sen322', [
{
  id: 'I1',
  title: 'Computing Stack, Idea vs Concept, Efficiency vs Effectiveness, Creativity & Brainstorming',
  short: 'Creativity',
  meta: 'Weeks 1–2 · Deck 1 (Slides 1–34) · Notes 2–6 · CA 1 Marking Guide',
  difficulty: 1,
  exam: 'Compulsory Q1(a) & CA 1 Q1',
  sections: [
    {
      kind: 'idea',
      html: `<strong>Creativity</strong> (from Latin <em>creāre</em>, "to cause to exist") is a learnable problem-solving discipline, not an inborn gift reserved for a lucky few. It turns a raw <strong>idea</strong> into an articulated <strong>concept</strong> aimed at greater <strong>effectiveness</strong> and <strong>efficiency</strong>, structured through lateral thinking, deferring judgement during brainstorming, and the 4-step <strong>Personal Creative Process</strong>.`
    },
    {
      h: 'Why it exists',
      html: `<p>Computer Science and Software Engineering students often fall into two opposite traps: either they believe "I am a coder, not a creative person" (the fixed-talent myth), or they treat creativity as daydreaming up 15 clever app ideas that never solve a real problem (like <em>Brighter Ideas</em> in Exam Q1). Deck 1 exists to reframe creativity as a practical, systematic engineering skill directed at solving personal, organizational, and societal problems while raising both <strong>effectiveness</strong> and <strong>efficiency</strong>. It also lays the foundation for ENT 211 and ENT 312 (Venture Creation): before you can innovate or build a startup, you must know how to generate novel, appropriate ideas and anchor them to concrete goals, a realistic toolkit, and non-negotiable core values.</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Think of a master chef developing a signature jollof recipe for a busy university cafeteria. Saying "maybe we can make faster jollof" is a raw <strong>idea</strong>. Writing down the exact spice ratios, parboiling method, and heat schedule so another cook can reproduce it is a <strong>concept</strong>. Cooking tastier food that students actually buy is <strong>effectiveness</strong> (doing the right thing); cooking that same pot using 30% less gas and half the prep time is <strong>efficiency</strong> (doing things right). And the chef did not wake up born knowing the recipe — they developed a creative <em>habit</em> by tasting, questioning assumptions, testing variations without criticizing the first draft, and refining the winners at the end.</p>`
    },
    {
      kind: 'def',
      h: 'Core Definitions, Etymology & Quotations (Deck 1 Slides 2–8; Notes 3–4)',
      html: `<ul>
  <li><strong>Etymology of Creativity (Deck 1 Slide 2):</strong> From the Latin word <em>creāre</em> — "to cause to exist; the ability to make something exist." Simply put: <em>thinking up new things</em>; <em>generation of new ideas</em>.</li>
  <li><strong>Robert J. Sternberg &amp; Todd Lubart (Deck 1 Slide 3):</strong> <em>"The ability to produce work that is both <strong>novel</strong> (i.e., original, unexpected) and <strong>appropriate</strong> (i.e., useful, adaptive concerning task constraints)."</em></li>
  <li><strong>David Tanner (Deck 1 Slide 3):</strong> <em>"Generation of novel and useful ideas."</em></li>
  <li><strong>Idea vs. Concept (Note 3):</strong> An <strong>Idea</strong> is the raw mental spark — <em>"what you come up with."</em> A <strong>Concept</strong> is the structured articulation — <em>"how you transmit and formulate the idea"</em> so others can understand, evaluate, and act on it.</li>
  <li><strong>Efficiency vs. Effectiveness (Deck 1 Slide 4; Note 3):</strong> <strong>Efficiency</strong> is doing things right — optimal utilization of resources (minimizing time, cost, or compute per unit of output). <strong>Effectiveness</strong> is doing the right things — achieving the intended, required outcome or impact. High-yield creative work maximizes the <strong>Reward-to-Effort ratio</strong> (Reward / Effort &gt; 1).</li>
  <li><strong>Albert Einstein on Problem Solving (Deck 1 Slide 4):</strong> <em>"You can never solve a problem on the level on which it was created"</em> — explicitly flagged on Slide 4 as <em>"often attributed to Albert Einstein but not verified."</em></li>
  <li><strong>Albert Einstein on Imagination (Deck 1 Slide 8):</strong> <em>"Imagination is more important than knowledge. For knowledge is limited, whereas imagination embraces the entire world, stimulating progress, giving birth to evolution."</em> <strong>Slide 8 Caveat:</strong> Einstein appears to use "imagination" specifically to refer to his reliance on <em>intuition and thought experiments</em>.</li>
  <li><strong>Franklin D. Roosevelt on Creative Fulfillment (Deck 1 Slide 6):</strong> <em>"Happiness is not in the mere possession of money; it lies in the joy of achievement, in the thrill of creative effort"</em> (widely attributed to Franklin Roosevelt).</li>
</ul>`
    },
    {
      h: 'How it works: Computing Stack, Creative Mindset, Brainstorming & Personal Creative Process',
      html: `<h4>1. The Computing Hierarchy Stack (Note 2)</h4>
<p>In the opening lecture, Dr. Onobhayedo places software engineering creativity inside the physical-to-virtual computing stack so students see exactly <em>where</em> their abstractions sit:</p>
<div class="diagram">  [ Layer 5 ] Data Scientists / AI Engineers  ──► Virtualize infrastructure, model complex data, drive automated intelligence
       ▲
  [ Layer 4 ] Software Engineers              ──► Build logical abstractions &amp; engineer dependable software systems for real problems
       ▲
  [ Layer 3 ] Computer Scientists             ──► Formalize algorithms, memory models (RAM), computability &amp; computational theory
       ▲
  [ Layer 2 ] Electronic Engineers            ──► Design physical circuitry, transistors, logic gates &amp; hardware components
       ▲
  [ Layer 1 ] Physicists                      ──► Define semiconductors, quantum states, voltage &amp; underlying physical laws</div>
<p>Notice the progression: physicists and electronic engineers shape physical matter; computer scientists formalize computation; software engineers and AI/data engineers turn those foundations into real-world user solutions. Innovation happens when you connect technical layers downward to real human problems upward.</p>

<h4>2. Debunking the "Lone Genius" / Fixed-Talent Myth (Deck 1 Slides 5–6)</h4>
<ul>
  <li><strong>Every human being has the potential to be creative:</strong> The human brain is built for pattern recognition and lateral association.</li>
  <li><strong>Myth debunked:</strong> The claim that only a gifted few are "naturally creative" is false — <strong>creativity is a skill that can be learned and developed</strong> through deliberate habits.</li>
  <li><strong>Actualization &amp; non-complacency:</strong> A creative person actively actualizes their potential and <em>does not rest on their laurels</em>. Creativity is deeply human and gives intrinsic fulfillment (Roosevelt quote).</li>
</ul>

<h4>3. The Creative Mindset, Cognitive Compass &amp; Lateral Thinking (Deck 1 Slides 7–8; Note 4)</h4>
<p>A creative person develops a stable disposition (Aristotle's <em>hexis</em> / virtue habitus from Note 4) marked by five behaviours from Slides 7–8:</p>
<ol class="steps">
  <li><strong>Engages intelligence:</strong> Combines analytical rigour with intuitive leaps.</li>
  <li><strong>Enriches themselves through reflection on observations and brainstorming:</strong> Deliberately observes everyday friction and captures ideas (e.g., an idea journal).</li>
  <li><strong>Thinks positively:</strong> Views a negative constraint or failure from different angles and turns it into something positive.</li>
  <li><strong>Habitually generates new ideas:</strong> Treats ideation as a routine discipline, not an emergency once-a-year event.</li>
  <li><strong>Questions conventional wisdom (non-conformist):</strong> Thinks out-of-the-box, occasionally tests apparently illogical means, and uses productive imagination (thought experiments).</li>
</ol>

<div class="grid2">
  <div class="callout">
    <h4>The 2×2 Cognitive Compass (Note 4)</h4>
    <p>Two axes shape how you react to problems: <strong>Optimism vs. Pessimism</strong> (emotional posture toward possibility) and <strong>Idealism vs. Realism</strong> (cognitive posture toward constraints). The creative sweet spot is <strong>Optimistic Realism</strong> (grounded idealism): imagining bold possibilities while respecting technical, economic, and Nigerian market constraints.</p>
  </div>
  <div class="callout">
    <h4>Vertical vs. Lateral Thinking (Edward de Bono · Note 4)</h4>
    <p><strong>Vertical thinking</strong> moves logically step-by-step inside an existing frame ("digging the same hole deeper"). <strong>Lateral thinking</strong> steps sideways to reframe the problem, challenge premises, and make unexpected cross-domain links ("digging a hole in a completely different spot"). Brainstorming is explicitly a <strong>lateral thinking process</strong> (Slide 9).</p>
  </div>
</div>

<h4>4. Brainstorming Rules: Individual vs. Group + Mind Maps (Deck 1 Slides 9–13)</h4>
<p>Brainstorming asks participants to produce ideas that may initially look shocking or crazy so teams break out of stale, established patterns of thinking (Slides 9–10). The golden rule on Slide 11 is absolute: <strong>during brainstorming there must be NO criticism of ideas</strong> — premature judgement and analysis stunt idea generation. Ideas are evaluated <strong>only after the brainstorming session ends</strong>, using conventional analytical criteria.</p>
<div class="tablewrap"><table>
  <thead><tr><th>Dimension</th><th>Individual Brainstorming (Slides 12–13)</th><th>Group Brainstorming (Slides 10–11)</th></tr></thead>
  <tbody>
    <tr><td><strong>Main Strength</strong></td><td>Produces a <strong>wider initial range of ideas</strong>; no worry about other people's egos, hierarchy, or opinions, so thinking is freer.</td><td>Brings the <strong>varied experiences of all team members</strong> into play, increasing the richness and refinement of solutions explored.</td></tr>
    <tr><td><strong>Main Weakness</strong></td><td>Lacks collective group experience, which can lead to <strong>less effective idea development</strong>.</td><td>Vulnerable to groupthink, dominant voices, ego inhibition, or premature criticism if poorly facilitated.</td></tr>
    <tr><td><strong>Key Tool / Best Practice</strong></td><td>Use <strong>Mind Maps</strong> (Slide 13) to branch, arrange, and visually connect ideas silently before meeting.</td><td>Follow individual ideation with group pooling where everyone builds on others' ideas, deferring all evaluation until the end (CA 1 Marking Guide Q1b).</td></tr>
  </tbody>
</table></div>

<h4>5. The 4-Step Personal Creative Process (Deck 1 Slides 14–34; Note 5)</h4>
<p>Slides 14–34 lay out a four-step personal creative engine linking motivation, capability, values, and vision:</p>
<ol class="steps">
  <li><strong>Define Success (Goal Setting — Slides 15, 17):</strong> Write down concretely what success means to you — goals must be <strong>concrete, definite, and time-bound</strong> (Note 5). Recognizes both <strong>intrinsic motivation</strong> (internal drive, mastery, purpose) and <strong>extrinsic motivation</strong> (grades, income, awards).</li>
  <li><strong>Develop the Toolkit (Slides 15, 18–21):</strong> <em>"The greatest asset you have is yourself."</em> Audit what you have versus what you need across Slide 20's exact three-column table:
    <ul>
      <li><strong>Characteristics</strong> (personal attributes and/or behaviours) → acquire via <em>learning new habits and reality checks</em> (Slide 21).</li>
      <li><strong>Skills</strong> (learned competencies) → acquire via <em>training courses, shadowing, and apprenticeship</em> (Slide 21).</li>
      <li><strong>Resources</strong> (time, people, money) → acquire via <em>sharing, partnerships, and leveraging networks</em> (Slide 21).</li>
    </ul>
  </li>
  <li><strong>Define Core Values (Intrinsic Motivation Anchor — Slides 16, 22–32):</strong> Values are <em>"the principles or actions which guide human behaviour"</em> and co-mingle with other members' values to create <strong>organizational culture</strong> (Slide 23). Slide 26–28 narrows your list from <strong>10 values → 5 → 3</strong>, then subjects each to the <strong>7 Core-Value Tests</strong> (Slides 29–32 — inspired by Collins &amp; Porras; you must honestly answer <strong>Yes to all</strong>):
    <ul>
      <li><em>Industry-independence test (Slide 30):</em> Would you build a new organization around this core value regardless of the industry?</li>
      <li><em>100-year endurance test (Slide 30):</em> Would you want your organization to stand for this core value 100 years into the future, regardless of external changes?</li>
      <li><em>Competitive-penalty test (Slide 31):</em> Would you hold it even if at some point it became a competitive disadvantage or the environment penalized you?</li>
      <li><em>Culture-fit boundary test (Slide 31):</em> Do you believe people who consistently breach this core value do not belong in your organization?</li>
      <li><em>Zero-reward / personal integrity tests (Slide 32):</em> Would you personally hold it with no reward? Would you change jobs rather than abandon it? If you woke up rich enough to retire tomorrow, would you still apply it to productive activities?</li>
    </ul>
  </li>
  <li><strong>Articulate the Vision (Slides 16, 33–34):</strong> Picture your future state vividly (Slide 33 prompt: <em>"It is 2026: Where are you? What are you doing? What's happened in the last year? How does it feel? What's going to happen next?"</em>). Clear mental simulation makes the creative journey far easier to navigate.</li>
</ol>
<div class="warn"><span class="tag w">CA 1 Marking Guide Habit (Zero-Vagueness Rule)</span>In <code>CA 1 Marking Guide.pdf</code> (2026/27 Q1c), writing <em>"practise creativity"</em> earns <strong>0 marks</strong> for the practical-habit criterion because it is too vague. Specific habits that earn the full <strong>0.5 mark</strong> include: <em>keeping an idea journal to record everyday problems and solutions</em>, <em>mind-mapping possible solutions regularly</em>, <em>regular brainstorming</em>, <em>reflective observation</em>, <em>questioning assumptions</em>, or <em>generating alternative solutions</em>.</div>`
    },
    {
      h: 'Worked example 1 (simple): Idea vs Concept & Efficiency vs Effectiveness',
      html: `<p><strong>Scenario:</strong> A PAU student notices classmates always queue 40 minutes at the campus cafeteria during lunch break. She thinks, "We should pre-order lunch on our phones." Then she sketches a 3-screen WhatsApp bot workflow showing menu selection, Paystack payment, and a 5-minute pickup QR code. After launch, the bot cuts average wait time from 40 minutes to 6 minutes while reducing the cafeteria's paper-ticket spend by 70%.</p>
<p><strong>Step 1 — Separate Idea from Concept (Note 3):</strong> "We should pre-order lunch on our phones" is the <strong>idea</strong> (the raw spark — what she came up with). The 3-screen WhatsApp bot workflow with payment and pickup QR code is the <strong>concept</strong> (how she formulated and transmitted the idea so developers and cafeteria managers can evaluate it).</p>
<p><strong>Step 2 — Separate Effectiveness from Efficiency (Deck 1 Slide 4; Note 3):</strong> Cutting student lunch wait times from 40 minutes to 6 minutes proves <strong>effectiveness</strong> (achieving the required outcome: eliminating long queues). Cutting paper-ticket expenditure by 70% while handling the same order volume proves <strong>efficiency</strong> (optimal utilization of resources).</p>
<div class="ok"><strong>0.5 + 0.5 Model Sentence:</strong> "The raw pre-ordering thought is an <strong>idea</strong> (0.5), whereas the structured WhatsApp-Paystack-QR workflow is a <strong>concept</strong> because it transmits how the cafeteria can operate it (0.5); solving the 40-minute queue is <strong>effectiveness</strong> (0.5), while cutting paper-ticket costs by 70% is <strong>efficiency</strong> (0.5)."</div>`
    },
    {
      h: 'Worked example 2 (exam level): Fixing a Broken Campus Printing-Centre Brainstorming Session (CA 1 Q1)',
      html: `<p><strong>Scenario (2026/27 CA 1 Q1):</strong> A team exploring ways to reduce queues at the campus printing centre holds a brainstorming session. The leader rejects unusual ideas immediately, lets only the strongest programmer suggest solutions, and insists that creativity is an inborn talent that cannot be developed.</p>
<p><strong>Step 1 — Diagnose two flaws with effects (0.5 problem + 0.5 effect × 2 = 2 marks):</strong></p>
<ul>
  <li><strong>Flaw 1:</strong> Rejecting unusual ideas immediately (0.5). <em>Effect:</em> Premature judgement creates fear, stunts lateral thinking, and kills unconventional suggestions (such as staggered pickup lockers or pre-paid print tokens) that could become practical after refinement (0.5).</li>
  <li><strong>Flaw 2:</strong> Allowing only the strongest programmer to contribute (0.5). <em>Effect:</em> Excludes non-programming perspectives—such as student printing behaviour, file-formatting errors, or counter workflow bottlenecks—narrowing the range and richness of solutions (0.5).</li>
</ul>
<p><strong>Step 2 — Redesign using Individual + Group Brainstorming (0.5 × 4 criteria = 2 marks):</strong></p>
<ol class="steps">
  <li><strong>Individual stage first (0.5):</strong> Every team member privately writes or <strong>mind-maps</strong> causes of printing queues and candidate solutions for 10 minutes.</li>
  <li><strong>Individual contribution (0.5):</strong> Working alone removes ego pressure and dominant voices, yielding a broader initial pool of diverse ideas.</li>
  <li><strong>Group sharing &amp; development (0.5):</strong> Pool all ideas together so programmers, designers, and students build on one another's varied experiences to strengthen solutions.</li>
  <li><strong>Deferred evaluation (0.5):</strong> Prohibit all criticism during generation; only <em>after</em> brainstorming ends, evaluate options against printing-centre constraints (budget, printer speed, student adoption).</li>
</ol>
<p><strong>Step 3 — Rebut the fixed-talent claim + give one specific habit (0.5 + 0.5 = 1 mark):</strong></p>
<div class="ok"><strong>Full-Marks Model Response:</strong> "Creativity is not an inborn gift restricted to a lucky few; every person has creative potential that can be developed as a learned skill (0.5). A concrete habit a student can practise is keeping a daily <strong>idea journal</strong> to observe campus bottlenecks—like printing queues—and mind-mapping at least three alternative solutions each week (0.5)."</div>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Writing vague habits like "practise creativity" or "be more creative":</strong> Explicitly penalized as <strong>0 marks</strong> in <code>CA 1 Marking Guide.pdf</code>. Always name an operational habit (mind-mapping, keeping an idea journal, questioning assumptions, reflective observation).</li>
  <li><strong>Saying "novelty alone = creativity":</strong> Sternberg &amp; Lubart require <em>both</em> <strong>novel</strong> (original, unexpected) AND <strong>appropriate</strong> (useful, adaptive to task constraints). Weird ideas with zero utility fail the definition.</li>
  <li><strong>Evaluating ideas halfway through brainstorming:</strong> Slide 11 and CA 1 Q1b explicitly require deferring criticism and analysis until <em>after</em> the entire idea-generation stage ends.</li>
  <li><strong>Claiming group brainstorming always beats individual brainstorming:</strong> Slide 12 teaches the exact trade-off: <em>individual</em> produces a wider range free of egos, while <em>group</em> develops ideas more richly through varied experiences. The optimal process combines <strong>individual first, then group</strong>.</li>
  <li><strong>Confusing Efficiency with Effectiveness:</strong> Building a blazing-fast, low-memory app that nobody needs is <em>efficient</em> (resource-optimal) but <em>ineffective</em> (misses the intended outcome).</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>Topic I1 is the launchpad for the entire course. In <strong>I2 (Innovation &amp; NABC)</strong>, creativity's raw ideas are put into action through Theodore Levitt's equation (Innovation = Ideas + Action) and Carlson &amp; Wilmot's Five Disciplines—where Step 3's <em>Core Values</em> directly govern Discipline 5 (<em>Organizational Alignment</em>). In <strong>I4 (Opportunities)</strong>, the creative habit of reflective observation powers <em>Opportunity Spotting</em> and <em>Opportunity Seeking</em>. In <strong>I8 (Legal &amp; Ethics)</strong>, Step 3's non-negotiable core values reappear as the <em>"Should we?"</em> ethical compass that prevents startups from crossing into the Danger Zone.</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p>Expect Topic I1 to appear in <strong>CA 1</strong> (brainstorming flaws, individual vs. group process, fixed-talent myth, Personal Creative Process) and in <strong>Compulsory Exam Q1(a)</strong> (why creativity alone is insufficient for product success, worth 3 marks). Memorize verbatim: Latin <em>creāre</em>, Sternberg &amp; Lubart (novel + appropriate), David Tanner (novel + useful), Idea vs. Concept, Efficiency vs. Effectiveness, Mind Maps, the 4 Personal Creative Process steps, the 3 Toolkit columns (Characteristics, Skills, Resources), and the core-value tests. Apply the <strong>0.5 + 0.5 rule</strong> on every sub-question: name the concept/author, then tie it directly to the case study's exact details.</p>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'Distinguish between an Idea and a Concept, and between Efficiency and Effectiveness, using a software engineering example.',
      a: `<p>From Note 3, an <strong>idea</strong> is the raw mental spark ("what you come up with"), whereas a <strong>concept</strong> is the structured model for transmitting and formulating that idea so others can evaluate or build it. For example, thinking "let's automate attendance at PAU" is an idea; specifying a geofenced QR-check-in workflow linked to the course portal is a concept. <strong>Effectiveness</strong> means doing the right thing (achieving the intended outcome—eliminating proxy attendance), while <strong>efficiency</strong> means doing things right (optimal resource use—cutting lecturer roll-call time from 12 minutes to 30 seconds with minimal server cost).</p>`
    },
    {
      kind: 'Understanding',
      q: 'Why do Sternberg & Lubart include BOTH "novel" and "appropriate" in their definition of creativity?',
      a: `<p>Sternberg &amp; Lubart define creativity as the ability to produce work that is both <strong>novel</strong> (original, unexpected) and <strong>appropriate</strong> (useful, adaptive concerning task constraints). If an idea is appropriate without novelty, it is merely routine replication rather than creativity. Conversely, if an idea is novel without appropriateness—like a 3D animated web portal requiring broadband for rural clinics with 2G connectivity—it fails task constraints and solves no real problem. Both dimensions are necessary for engineering creativity.</p>`
    },
    {
      kind: 'Application',
      q: 'A team lead claims "group brainstorming is always better than individual brainstorming, and we should shoot down bad ideas quickly to save time." Critique both claims using Deck 1.',
      a: `<p>First, Deck 1 Slide 12 shows that <strong>individual brainstorming</strong> actually produces a <em>wider initial range of ideas</em> because members think freely without worrying about others' egos or opinions (especially when aided by <strong>Mind Maps</strong>, Slide 13), whereas <strong>group brainstorming</strong> excels at developing and enriching ideas using varied experiences (Slide 10). Therefore, combining individual ideation first and group pooling second beats running group sessions alone. Second, Slide 11 explicitly forbids criticism during brainstorming because premature judgement stunts lateral thinking and kills raw ideas that could become strong after refinement; evaluation must be deferred until after idea generation ends.</p>`
    },
    {
      kind: 'Application',
      q: 'How does the "Develop the Toolkit" step of the Personal Creative Process help a 300-level Software Engineering student prepare for a startup?',
      a: `<p>Step 2 of the Personal Creative Process (Deck 1 Slides 18–21) asserts that <em>"the greatest asset you have is yourself"</em> and audits your current assets against gaps across three exact columns: <strong>Characteristics</strong> (personal attributes/behaviours such as grit or discipline), <strong>Skills</strong> (learned competencies such as UI design, backend APIs, or customer interviewing), and <strong>Resources</strong> (time, people, capital). Once gaps are identified, Slide 21 prescribes concrete acquisition routes: acquiring new <em>skills</em> via training courses, shadowing, or apprenticeship; building new <em>characteristics</em> through deliberate new habits and reality checks; and accessing new <em>resources</em> through sharing and strategic partnerships.</p>`
    },
    {
      kind: 'Exam style',
      marks: 4,
      q: 'Outline the four steps of the Personal Creative Process and explain how the "core value test" distinguishes genuine core values from mere slogans.',
      a: `<p>The four steps (Deck 1 Slides 14–34) are: (1) <strong>Define Success</strong> (concrete, definite, time-bound goals combining intrinsic/extrinsic motivation); (2) <strong>Develop the Toolkit</strong> (auditing Characteristics, Skills, and Resources and filling gaps); (3) <strong>Define Core Values</strong> (narrowing from 10 → 5 → 3 deeply held principles that shape conduct and organizational culture); and (4) <strong>Articulate the Vision</strong> (vividly picturing future state, location, and impact). A slogan fails when convenience changes, whereas a genuine core value passes the <strong>Slides 29–32 Core-Value Tests</strong>: you must honestly answer <em>Yes</em> that you would build a company around it regardless of industry, uphold it 100 years from now, maintain it even at a competitive disadvantage, exclude consistent violators, and live by it even with zero external reward.</p>`
    },
    {
      kind: 'Tricky',
      q: 'What caveat does Deck 1 Slide 8 attach to Albert Einstein\'s quote "Imagination is more important than knowledge," and how does the 2×2 Cognitive Compass prevent imagination from becoming impractical?',
      a: `<p>Deck 1 Slide 8 explicitly adds the caveat that Einstein appears to use <em>"imagination"</em> not to mean groundless fantasy, but specifically his disciplined reliance on <strong>intuition and thought experiments</strong> grounded in scientific curiosity. Similarly, Note 4's <strong>2×2 Cognitive Compass</strong> (Optimism vs. Pessimism on one axis; Idealism vs. Realism on the other) places productive engineering creativity in <strong>Optimistic Realism</strong>—combining bold belief in possibility with rigorous respect for physical, technical, and market constraints rather than ungrounded wishful thinking.</p>`
    }
  ]
},
{
  id: 'I2',
  title: 'Innovation Fundamentals, Carlson & Wilmot\'s 5 Disciplines & SRI Quantitative NABC',
  short: '5 Disciplines & NABC',
  meta: 'Week 3 & Week 10 · Deck 2 (Slides 1–23) · Notes 7–8 · Exam Q1(b) & Q3(a)',
  difficulty: 2,
  exam: 'Guaranteed Q1(b) (10 mks) & Q3(a) (10 mks)',
  sections: [
    {
      kind: 'idea',
      html: `<strong>Innovation</strong> (from Latin <em>innovare</em> / <em>novus</em>) is <strong>Ideas + Action</strong> (Levitt, 1963): turning creative ideas into market offerings that deliver measurable customer value and sustained profit. <strong>Carlson &amp; Wilmot's Five Disciplines</strong> and SRI's <strong>Quantitative NABC</strong> convert ad-hoc creativity into a repeatable, customer-first execution system.`
    },
    {
      h: 'Why it exists',
      html: `<p>Across Nigeria and globally, brilliant prototypes fail every week because teams fall in love with clever technology instead of delivering verified customer value. As Curtis Carlson and William Wilmot (SRI International — pioneers of the <strong>computer mouse</strong> and <strong>HDTV</strong>) emphasize on Deck 2 Slide 11: <em>"Teamwork isn't enough; Creativity isn't enough; A new product idea isn't enough... True innovation is about delivering value to customers."</em> Organizations that rely on spontaneous, ad-hoc flashes of inspiration from "charismatic senior professionals" (Slide 8) stall or die. This topic supplies the two highest-weight exam frameworks in SEN 322—alone worth <strong>20 of 65 marks</strong> on the Feb 2026 paper (Q1b = 10 marks, Q3a = 10 marks) plus CA 1 Q2!</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Building a commercial toll bridge across a flooded river is not about admiring architectural sketches. First you check whether thousands of commuters actually suffer a 2-hour detour daily (<strong>Important Needs</strong>). Next you write a hard-numbers engineering and toll-pricing business case showing time saved per Naira paid versus rival ferries, and stress-test mock-ups repeatedly (<strong>Value Creation &amp; Quantitative NABC</strong>). Then you put one relentless chief engineer in charge of pushing past delays (<strong>Innovation Champion</strong>), assemble civil engineers, surveyors, financiers, and commuter reps from day one (<strong>Innovation Team</strong>), and secure full state-ministry funding and policy backing (<strong>Organizational Alignment</strong>).</p>`
    },
    {
      kind: 'def',
      h: 'Core Innovation Definitions, Benchmarks & Open Models (Deck 2 Slides 1–12)',
      html: `<ul>
  <li><strong>Etymology of Innovation (Deck 2 Slide 1):</strong> From Latin <em>innovare</em> ("to renew, alter"), derived from <em>novus</em> ("new"). Both creativity and innovation involve novelty, and in a chain of causality, <strong>creativity gives birth to innovation</strong>.</li>
  <li><strong>Theodore Levitt (1963) Equation (Deck 2 Slide 2):</strong> <strong>Creativity = Ideas Generation</strong>; <strong>Innovation = Ideas + Action</strong>. <em>"While creativity is the generation of new ideas by approaching problems or existing practices in novel ways, innovation is the process of taking a new idea and turning it into a market offering."</em></li>
  <li><strong>Peter Drucker (Deck 2 Slide 4):</strong> <em>"Innovate or die"</em> — in a period of rapid change, not moving forward is moving backward. <em>"The goal of innovation is positive change, to make someone or something better."</em></li>
  <li><strong>PricewaterhouseCoopers / Cox Review of Creativity in Business (2006) (Deck 2 Slides 5–6):</strong> Top innovators generate <strong>over 75% of revenue from products not in existence five years earlier</strong>. Slide 6 notes the <strong>virtuous circle</strong>: companies need a flourishing creative community, and the creative community thrives by responding to dynamic, ambitious businesses.</li>
  <li><strong>David Sarnoff Paradigm (Carlson &amp; Wilmot, Deck 2 Slide 11):</strong> The first black-and-white television was merely a cool laboratory <em>invention</em>; <strong>David Sarnoff</strong> turned it into an <em>innovation</em> by creating a national <strong>broadcasting network</strong> that delivered continuous programming to audiences, creating customer value and sustained profit.</li>
  <li><strong>Three Open / Collaborative Innovation Models (Deck 2 Slide 9):</strong>
    <ul>
      <li><strong>User-led innovation:</strong> Lead users often know best what they need and how a product/service should be improved (e.g., Eric von Hippel's principle).</li>
      <li><strong>Collective innovation:</strong> Decentralized peer-production commons — e.g., <strong>Wikipedia</strong>, <strong>Linux</strong>.</li>
      <li><strong>Collaborative innovation:</strong> Inviting external solutions from clients, suppliers, or universities — e.g., <strong>InnoCentive</strong>, an online marketplace <em>"where problem seekers find problem solvers."</em></li>
    </ul>
  </li>
</ul>`
    },
    {
      h: 'How it works: Why Structure Innovation, 5 Disciplines & Quantitative NABC',
      html: `<h4>1. Why Organizations Must Continuously &amp; Systematically Innovate (Deck 2 Slides 3–8)</h4>
<p>Slide 3 stresses it is more appropriate to make <strong>innovation</strong> (not creativity alone) a corporate goal, because taking creative ideas through innovation increases a firm's risk profile and requires structured management. Slide 7 lists four external forces making structured innovation mandatory:</p>
<ol class="steps">
  <li><strong>New technological platforms</strong> (mobile, cloud, AI) continually reset customer expectations.</li>
  <li><strong>More articulate and demanding customers</strong> (internal and external) who switch easily and voice complaints publicly.</li>
  <li><strong>Institutional change</strong> (increasing regulatory requirements—such as e-invoicing or data privacy laws).</li>
  <li><strong>New products for new markets</strong> (requiring proactive pipeline creation rather than defending legacy hits).</li>
</ol>
<p>As <em>Innovation Nation</em> (Slide 8) states: <em>"Most ideas do not come as a flash of inspiration to a lone genius inventor; they come from how people create, combine and share their ideas."</em></p>

<h4>2. Preparation: The Two Fundamental Customer Questions (Deck 2 Slide 12)</h4>
<p>Before touching code, SRI's innovation discipline demands answering two bedrock questions: (1) <strong>Who is my customer?</strong> and (2) <strong>What value do I provide to my customer and how do I measure it?</strong></p>

<h4>3. Carlson &amp; Wilmot's Five Disciplines of Innovation (Deck 2 Slides 13–14 · Exam Q1b = 10 Marks)</h4>
<div class="tablewrap"><table>
  <thead><tr><th>#</th><th>Discipline (Exact Slide Name)</th><th>Core Principle (Slides 13–14)</th><th>What Happens When Missing</th></tr></thead>
  <tbody>
    <tr><td><strong>1</strong></td><td><strong>Important Needs</strong></td><td>Start from genuine, high-impact customer needs—not merely "interesting" ideas. Hidden needs often must be drawn out through user research.</td><td>Teams build clever apps nobody wants (e.g., Brighter Ideas' 500-download event reminder; CA1's broadband animations).</td></tr>
    <tr><td><strong>2</strong></td><td><strong>Value Creation</strong></td><td>Ensure customer benefits decisively exceed cost of adoption; validate iteratively via quantitative NABC and peer-review forums ("watering holes").</td><td>Features remain "of interest" rather than delivering measurable value users will pay for or adopt.</td></tr>
    <tr><td><strong>3</strong></td><td><strong>Innovation Champions</strong></td><td>Dedicated person(s) who drive the value-creation process, keep asking tough questions, challenge assumptions, and enthuse others.</td><td>Promising ideas stall on the whiteboard; nobody owns testing, follow-through, or shipping (CA1 Q2; Brighter Ideas' 14 unlaunched ideas).</td></tr>
    <tr><td><strong>4</strong></td><td><strong>Innovation Teams</strong></td><td>Multidisciplinary cross-functional teams (design, engineering, marketing, costing, delivery) involved <em>from the start</em>—never programmers working alone.</td><td>Engineering misses UX, accessibility, pricing, and distribution realities until after launch.</td></tr>
    <tr><td><strong>5</strong></td><td><strong>Organizational Alignment</strong></td><td>Innovations must align with the organization's core vision, core values, competencies, and resource commitments.</td><td>Projects contradict stated values (CA1's high-bandwidth app violating accessibility) or starve without leadership backing.</td></tr>
  </tbody>
</table></div>

<h4>4. SRI's Quantitative NABC Framework &amp; Iteration Rules (Deck 2 Slides 15–23)</h4>
<p>Every innovation process starts with a <strong>Value Proposition</strong> built via <strong>NABC</strong>, ensuring Disciplines 1 (Important Needs) and 2 (Value Creation) are satisfied (Slide 15). Slide 16 sets the strict crafting rules: <em>write down what you know and talk to colleagues; iterate, iterate, iterate; don't fall in love with your first idea; use pictures, simulations, images, and multiple mock-ups; do it fast and repeat often!</em> The ultimate test of a Value Proposition is a compelling, quantitative, memorable answer to: <strong>"Why will we win?"</strong></p>

<div class="diagram">  Qualitative Draft 1 (Weak — Slide 19)         ──►  Quantitative NABC (Persuasive — Slide 19)
  ─────────────────────────────────────────────      ────────────────────────────────────────────────────────────
  N: "The market is growing fast"               ──►  "Our market segment is $2B/yr and growing at 20%/yr"
  A: "We have a clever design"                  ──►  "One-step process replacing two-step process at same quality"
  B: "The ROI is excellent"                     ──►  "Cuts cost 50%, yields 50% annual ROI &amp; $30M Year-3 profit"
  C: "We are better than competitors"           ──►  "Rival Evergreen Corp uses 2-step process; we own IP for 1-step"</div>

<p><strong>Slide 18–21 Classic Illustration (SRI Hands-Free Car Phone Evolution):</strong> Draft 1 (Slide 18) used vague bullets ("cell phone use is increasing", "hands-free are safer"). Draft 2 (Slides 20–21) quantified every quadrant: <strong>Need</strong> = legislation causing \$1B telecom revenue loss in 2005 → \$500M/yr opportunity; <strong>Approach</strong> = downloadable voice-activated overlay at &lt;\$10/phone; <strong>Benefits</strong> = company sales (10% of 500M phones × \$10 = \$500M), 75% headset share, \$50,000 average litigation savings, plus customer quality (99% accuracy across 12 languages, &gt;95% in noisy cars); <strong>Competition</strong> = \$100 built-in car phones (our solution delivers 10% better quality and mobile convenience at one-tenth the price).</p>
<div class="warn"><span class="tag w">Slide Note</span>Deck 2 Slides 2 and 13 contain minor spelling typos ("Theodore LLevitt" and "Calson and Wilmot"). Always write the correct author spellings in your exam script: <strong>Theodore Levitt (1963)</strong> and <strong>Curtis R. Carlson &amp; William W. Wilmot</strong>.</div>`
    },
    {
      h: 'Worked example 1 (simple): Applying Carlson & Wilmot\'s 5 Disciplines to Brighter Ideas (Exam Q1b, 10 marks)',
      html: `<p><strong>Scenario (Feb 2026 Exam Q1):</strong> <em>Brighter Ideas</em> generated 15 mobile app ideas in monthly brainstorms (including a Lagos commuter bus tracker and rural clinic health records), yet only launched one simple event-reminder app achieving just 500 downloads in 6 months.</p>
<p><strong>Marking Allocation (10 marks = 2 marks per discipline: 1m named discipline + explanation, 1m concrete Brighter Ideas link):</strong></p>
<ol class="steps">
  <li><strong>Important Needs (2 mks):</strong> Focus on painful, validated customer problems rather than "interesting" whiteboard ideas. <em>Application:</em> Stop building trivial event-reminder apps; interview Lagos commuters and rural clinic nurses to validate willingness-to-use and prioritize the single highest-pain problem.</li>
  <li><strong>Value Creation (2 mks):</strong> Build a quantitative NABC value proposition and iterate mock-ups in review forums before coding. <em>Application:</em> Require the Lagos bus-tracker or clinic-record pitch to quantify time saved, data cost, and differentiation against existing workarounds before committing developer sprints.</li>
  <li><strong>Innovation Champions (2 mks):</strong> Assign accountable leaders who drive ideas from whiteboard to launch and challenge weak assumptions. <em>Application:</em> Appoint one Innovation Champion for the top selected app so it does not stall among the 14 unlaunched ideas.</li>
  <li><strong>Innovation Teams (2 mks):</strong> Involve cross-functional roles (UX design, marketing, business/costing, engineering) from day one. <em>Application:</em> Pair Brighter Ideas' software developers with UX designers and growth marketers from the outset so adoption and onboarding are designed alongside code—preventing another 500-download flop.</li>
  <li><strong>Organizational Alignment (2 mks):</strong> Align projects with company strategy, core values, and leadership resource allocation. <em>Application:</em> Leadership should cut scattered monthly ideation across 15 projects and commit dedicated budget, KPIs, and sprint milestones to 1–2 strategically aligned flagship products.</li>
</ol>`
    },
    {
      h: 'Worked example 2 (exam level): Quantitative NABC + One-Sentence Value Proposition for BudgetBuddy (Exam Q3a, 10 marks)',
      html: `<p><strong>Scenario (Feb 2026 Exam Q3):</strong> PAU students want to launch <strong>BudgetBuddy</strong>. A survey of <strong>200 students</strong> found <strong>70%</strong> struggle to track spending and <strong>60%</strong> have never used a budgeting app; most rely on notebooks, Excel, or no tracking and want to save at least <strong>₦75,000 per semester</strong>. Foreign apps (Mint, YNAB) lack local payment methods and Naira support. The prototype offers expense tracking, spending reminders, and Nigerian bank API integration. A 1-month pilot with <strong>20 students</strong> reduced untracked expenses by <strong>25%</strong>.</p>
<div class="ok">
  <p><strong>N — Need (2 mks):</strong> Among <strong>200 surveyed PAU students</strong>, <strong>70%</strong> struggle to track spending and <strong>60%</strong> have never used a budgeting app, relying on manual notebooks, Excel, or no tracking while seeking to save at least <strong>₦75,000 per semester</strong>.</p>
  <p><strong>A — Approach (2 mks):</strong> A Naira-native mobile budgeting application specifically engineered for Nigerian university students with automated expense tracking, timely spending reminders, and direct integration with <strong>Nigerian bank APIs</strong> and local payment rails.</p>
  <p><strong>B — Benefits per Cost (2 mks):</strong> Validated in a <strong>1-month pilot with 20 students</strong> where users cut untracked expenses by <strong>25%</strong>—directly accelerating students toward their <strong>₦75,000+ per semester</strong> savings target at a low-data, student-friendly freemium cost.</p>
  <p><strong>C — Competition (2 mks):</strong> Global budgeting apps such as <strong>Mint and YNAB</strong> do not support Nigerian Naira or local bank APIs, while manual notebooks and Excel spreadsheets require tedious manual entry and offer no automated alerts—giving BudgetBuddy a decisive local-integration advantage.</p>
  <p><strong>One-Sentence Value Proposition (2 mks):</strong> <em>"For Nigerian university students struggling to control semester spending, BudgetBuddy is a Naira-native mobile budgeting app integrated with Nigerian bank APIs that reduces untracked expenses by 25% to help save at least ₦75,000 per semester—unlike Mint, YNAB, or manual notebooks and spreadsheets."</em></p>
</div>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Writing a qualitative NABC when numbers are provided:</strong> Deck 2 Slide 19 explicitly warns <em>"Qualitative statements are not persuasive."</em> In Q3(a), omitting any supplied statistic (<code>200</code>, <code>70%</code>, <code>60%</code>, <code>₦75,000</code>, <code>20 students</code>, <code>25%</code>) forfeits easy marks.</li>
  <li><strong>Forgetting the one-sentence Value Proposition:</strong> Exam Q3(a) explicitly requires <em>"Your answer should include a one sentence value proposition."</em> Always put it clearly labelled at the end answering "Why will we win?"</li>
  <li><strong>Confusing Invention with Innovation:</strong> An invention is a new technical artifact (black-and-white TV); an innovation delivers sustained customer value and profit (David Sarnoff's broadcast network).</li>
  <li><strong>Listing the 5 Disciplines without scenario application:</strong> In Q1(b) (10 marks), naming the 5 disciplines alone gets at most half marks; each discipline must be tied to Brighter Ideas' 15 ideas, 500 downloads, and developer-only bottlenecks.</li>
  <li><strong>Unequal attention across NABC letters:</strong> Slide 23 warns <em>"Make sure all four are given equal consideration"</em>—students frequently write long paragraphs on Approach (features) while rushing Need and Competition.</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>Topic I2 operationalizes the ideas generated in <strong>I1 (Creativity)</strong> into disciplined value propositions. Those value propositions then become the venture engine in <strong>I3 (Entrepreneurship)</strong>—where the entrepreneur takes financial risk to scale an innovation—and guide <strong>I4 (Opportunities &amp; Competitive Strategy)</strong>, where Deck 4 Slide 9 tells students to revisit their NABC after choosing a Treacy &amp; Wiersema discipline. Finally, <strong>I7 (Digital Marketing)</strong> translates the product-level NABC into an <strong>Online Value Proposition (OVP)</strong> for digital acquisition.</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p>Topic I2 is the single highest-ROI topic in SEN 322: <strong>Q1(a)</strong> (3 mks: creativity alone fails), <strong>Q1(b)</strong> (10 mks: Carlson &amp; Wilmot's 5 Disciplines), <strong>Q3(a–d)</strong> (20 mks: Quantitative NABC + adoption + testing + value proposition importance), plus <strong>CA 1</strong> (continuous innovation + 5 Disciplines). Memorize verbatim: Latin <em>innovare/novus</em>, Levitt (1963), Drucker ("Innovate or die"), PwC/Cox Review 2006 (&gt;75% revenue from &lt;5-yr products), David Sarnoff, User-led/Collective/Collaborative (InnoCentive), all 5 Disciplines in exact order, and the Quantitative NABC + 1-sentence Value Proposition structure.</p>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'Why does Curtis Carlson & William Wilmot contrast the black-and-white television with David Sarnoff, and what lesson does this teach software engineers?',
      a: `<p>On Deck 2 Slide 11, Carlson &amp; Wilmot explain that the first black-and-white television was merely a cool technical <strong>invention</strong>—it created no widespread customer value on its own. <strong>David Sarnoff</strong> achieved true <strong>innovation</strong> by building a broadcast <em>network</em> that delivered regular programming into households, generating customer value and sustained organizational profit. For software engineers, the lesson is identical: writing clever code or launching a feature-rich prototype is not innovation until you build the complete delivery, distribution, and business system that delivers measurable value to customers.</p>`
    },
    {
      kind: 'Exam style',
      marks: 4,
      q: 'Cite the PwC / Cox Review (2006) benchmark and explain the "virtuous circle" between businesses and the creative community.',
      a: `<p>According to the PricewaterhouseCoopers Innovation Survey cited in the <strong>Cox Review of Creativity in Business (2006)</strong> (Deck 2 Slide 5), top innovators generate <strong>over 75% of their revenue from products that did not exist five years earlier</strong>. Slide 6 explains the resulting <strong>virtuous circle</strong>: for sustained innovation and growth, ambitious businesses must continuously draw on the talents of a flourishing creative community, while the creative community itself flourishes by responding to the real commercial demands of dynamic, ambitious enterprises. Neither thrives in isolation.</p>`
    },
    {
      kind: 'Understanding',
      q: 'Distinguish between User-led Innovation, Collective Innovation, and Collaborative Innovation, giving one example of each from Deck 2.',
      a: `<p>Deck 2 Slide 9 contrasts three open approaches to structuring innovation beyond the "lone genius": (1) <strong>User-led innovation</strong> leverages lead users who know best what they need and how products should be improved (e.g., power users co-designing workflow fixes); (2) <strong>Collective innovation</strong> relies on open, decentralized peer production across a broad community (e.g., <strong>Wikipedia</strong> and the <strong>Linux</strong> kernel); and (3) <strong>Collaborative innovation</strong> occurs when organizations formally invite external solvers—clients, suppliers, or universities—to tackle defined challenges (e.g., <strong>InnoCentive</strong>, an online marketplace "where problem seekers find problem solvers").</p>`
    },
    {
      kind: 'Application',
      q: 'Rewrite this weak qualitative NABC statement into a persuasive quantitative NABC snippet: "Our campus delivery app is super fast, better than dispatch riders, and students really want it."',
      a: `<p>Following Deck 2 Slide 19 ("Be Quantitative!"), every qualitative adjective must be replaced with measurable figures: <strong>Need:</strong> "In a survey of 300 PAU hostel students, 78% lose 45+ minutes walking to buy essentials weekly." <strong>Approach:</strong> "A batched campus runner app routing 5 hostel orders per trip via student couriers at ₦250/delivery." <strong>Benefits per Cost:</strong> "Cuts average delivery time from 50 minutes to 14 minutes and saves students 60% compared to off-campus dispatch fees, achieving a 35% gross margin per batch." <strong>Competition:</strong> "Off-campus logistics riders charge ₦1,200+ and cannot enter hostel blocks, whereas our verified student runners deliver door-to-door inside campus."</p>`
    },
    {
      kind: 'Exam style',
      marks: 4,
      q: 'Using Deck 2 Slide 16 and Exam Q3(c), propose two rigorous methods a student startup like BudgetBuddy can use to test and refine its prototype before full launch.',
      a: `<p>Deck 2 Slide 16 emphasizes <em>"iterate, iterate, iterate; don't fall in love with your first idea; use pictures, simulations, and multiple mock-ups—do it fast and repeat often."</em> Applied to BudgetBuddy: (1) <strong>Expanded multi-cohort usability testing &amp; mock-up iterations (2 mks):</strong> observe 50–100 students across faculties completing onboarding, bank-API linking, and budget setup on clickable mock-ups and beta builds to fix drop-off points and validate whether the 25% expense reduction persists beyond 30 days. (2) <strong>A/B testing &amp; structured Value-Creation Forums (2 mks):</strong> run controlled A/B tests on spending-reminder frequency and Naira-categorization UX while holding weekly feedback forums with pilot students to refine features before scaling.</p>`
    },
    {
      kind: 'Tricky',
      q: 'A software manager argues: "Our animations are technically brilliant and our engineers work hard—why didn\'t students adopt the app?" Diagnose this using BOTH CA 1 Q2 and Carlson & Wilmot.',
      a: `<p>Under <code>CA 1 Marking Guide.pdf</code> Q2a and Carlson &amp; Wilmot (Deck 2 Slides 11–14), technical sophistication is not delivered customer value. First, the team violated <strong>Important Needs</strong> by failing to consult students to verify that animations solved an actual learning problem. Second, they violated <strong>Organizational Alignment</strong> and <strong>Value Creation</strong> if the animations demanded constant high-bandwidth internet that excluded low-data students. Third, having programmers work alone without a dedicated champion violates <strong>Innovation Teams</strong> and <strong>Innovation Champions</strong>, leaving usability, accessibility, and follow-through unaddressed.</p>`
    }
  ]
}
]);

/* 50-sen322-11-topics-b.js */
addTopics('sen322', [
{
  id: 'I3',
  title: 'Entrepreneurship, 8 Venture Forms, Tech vs Tech-Enabled & Equity vs Debt',
  short: 'Entrepreneurship',
  meta: 'Week 4 · Deck 3 (Slides 1–7) · Notes 9–11 · Stanford Online Reading',
  difficulty: 1,
  exam: 'Conceptual Core & Venture Classification',
  sections: [
    {
      kind: 'idea',
      html: `<strong>Entrepreneurship</strong> (from French <em>entreprendre</em>, "to undertake") sits at the top of the risk-reward ladder above creativity and innovation: it means spotting an unmet marketplace opening, applying business sense at the right time, and assuming financial and operational risk to build a sustainable enterprise. In SEN 322, you must distinguish a <strong>Tech Business</strong> (builds tech for business) from a <strong>Tech-Enabled Business</strong> (uses tech to facilitate business), know all <strong>8 Forms of Entrepreneurship</strong>, and compare <strong>Equity vs. Debt financing</strong>.`
    },
    {
      h: 'Why it exists',
      html: `<p>Software engineers frequently confuse three distinct stages of value creation: generating an idea (<strong>Creativity</strong>), turning it into a viable product/service (<strong>Innovation</strong>), and building a financially sustainable company around it (<strong>Entrepreneurship</strong>). SEN 322 explicitly complements <strong>ENT 211</strong> and <strong>ENT 312 (Venture Creation)</strong>: you cannot design the right business model, choose the right funding structure, or survive Nigerian startup realities unless you understand who carries the ultimate risk, what kind of venture you are building, and whether technology is your core product or merely an operational enabler.</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Compare two ways to profit from Lagos traffic and food delivery. A restaurant owner who cooks pepper soup and installs WhatsApp Business plus a dispatch-tracking sheet to take orders faster runs a <strong>Tech-Enabled Business</strong>: if WhatsApp went down tomorrow, the kitchen and food would still exist. A software team that builds the route-optimization and payment-escrow platform used by 400 restaurants across Lagos runs a <strong>Tech Business</strong>: without the software IP, the business itself does not exist. Meanwhile, the developer who invented the routing algorithm took creative risk, the product team took innovation risk, and the founder who quit their job and invested ₦10 million to commercialize it took entrepreneurial risk—and owns the biggest equity upside.</p>`
    },
    {
      kind: 'def',
      h: 'Core Definitions: Entrepreneurship, Intrapreneurship, Tech Business & Financing (Deck 3; Notes 9–11; Stanford)',
      html: `<ul>
  <li><strong>Etymology (Stanford Reading / Note 9):</strong> From French <em>entreprendre</em> — "to undertake" (assuming the venture risk of organizing and operating an enterprise).</li>
  <li><strong>Stanford Online — "What is Entrepreneurship?" (Deck 3 Slide 3, verbatim):</strong> <em>"Entrepreneurship means understanding when you have an opening in the marketplace that no other provider is meeting and having the business sense to know how to go after this new opportunity at the right time."</em></li>
  <li><strong>Intrapreneurship / Corporate Entrepreneurship (Deck 3 Slide 3):</strong> <em>"Entrepreneurial pursuits often involve innovation. Large enterprises may seek to emulate this element by cultivating what's known as 'intrapreneurship'"</em> — empowering employees inside an established firm to launch new products/ventures using corporate resources.</li>
  <li><strong>Tech Entrepreneurship (Deck 3 Slide 5):</strong> <em>"Simply put, creating a tech business! Just as entrepreneurship in general is creating a business."</em> Conceptually distinct from Tech Innovation, yet innovation remains essential to every tech business (<em>"Innovate or die!"</em>).</li>
  <li><strong>Tech Business vs. Tech-Enabled Business (Deck 3 Slide 5, verbatim):</strong>
    <ul>
      <li><strong>Tech Business:</strong> <em>"A tech business is that which would not exist without technology. In tech businesses, you are <strong>building tech for business</strong>."</em> (Examples: Paystack, Flutterwave, Google, OpenAI, Stripe, Moniepoint's core payment rails.)</li>
      <li><strong>Tech-Enabled Business:</strong> A traditional business model where <em>"you are <strong>using tech to facilitate business</strong>"</em> — improving distribution, ordering, or operations (Examples: Domino's Pizza mobile ordering, a Lekki fashion boutique selling via Instagram/WhatsApp, a haulage company using GPS trackers).</li>
    </ul>
  </li>
  <li><strong>Equity vs. Debt Financing (Note 9):</strong>
    <ul>
      <li><strong>Equity Financing:</strong> Raising capital by <em>selling ownership shares</em> in the company (angels, VCs). No fixed monthly interest repayment, but founders dilute ownership and share governance/upside.</li>
      <li><strong>Debt Financing:</strong> Raising capital by <em>borrowing money (loans)</em> that must be repaid with interest on a fixed schedule. Preserves 100% ownership, but creates strict cash-flow obligation and bankruptcy risk if revenues dip.</li>
    </ul>
  </li>
</ul>`
    },
    {
      h: 'How it works: Risk-Reward Hierarchy, 8 Forms of Entrepreneurship & Financing Trade-offs',
      html: `<h4>1. The Risk-Reward Ladder: Creative vs. Innovative vs. Entrepreneur (Deck 3 Slide 2)</h4>
<p>Deck 3 Slide 2 asks two exam-favourite discussion questions: <em>"Who carries the most risk? Who stands to benefit most? The creative, the innovative or the entrepreneur?"</em></p>
<div class="diagram">  STAGE 1: THE CREATIVE            ──►  STAGE 2: THE INNOVATOR            ──►  STAGE 3: THE ENTREPRENEUR
  ─────────────────────────────         ────────────────────────────────       ────────────────────────────────────────
  Role:   Generates novel ideas         Role:   Turns ideas into viable        Role:   Builds &amp; scales a commercial
          (low capital demand)                  offerings inside/outside firm          enterprise around the innovation
  Risk:   LOW (time, ego, pride)        Risk:   MODERATE (project/career risk) Risk:   HIGHEST (capital loss, debt,
                                                                                       legal &amp; reputational liability)
  Reward: Recognition / salary          Reward: Bonuses / royalties / growth   Reward: HIGHEST (equity ownership,
                                                                                       asymmetric wealth, market control)</div>
<p><strong>Key Exam Synthesis:</strong> The <strong>Entrepreneur</strong> carries the <em>most risk</em> (personal capital, investor accountability, operational failure, market rejection) and therefore stands to reap the <em>highest potential reward</em> (asymmetric equity value, wealth creation, and market leadership—as seen in Stripe's \$200m+ acquisition of Paystack).</p>

<h4>2. The Eight Forms of Entrepreneurship (Deck 3 Slide 4; Notes 9–11)</h4>
<p>Deck 3 Slide 4 lists eight exact venture typologies. Know every single name, core objective, capital profile, and Nigerian/global example:</p>
<div class="tablewrap"><table>
  <thead><tr><th>#</th><th>Form (Deck 3 Slide 4)</th><th>Core Goal &amp; Operating Style</th><th>Typical Risk / Scale</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td><strong>1</strong></td><td><strong>Startup Entrepreneurship (Scalable Startup)</strong></td><td>High-growth, tech-driven venture seeking rapid market expansion, disruption, and venture capital (equity) funding.</td><td>Very high risk; massive scale &amp; exit upside.</td><td>Paystack, Flutterwave, PiggyVest, OpenAI.</td></tr>
    <tr><td><strong>2</strong></td><td><strong>Small Business Entrepreneurship</strong></td><td>Owner-managed local enterprise focused on steady cash flow, family livelihood, and survival rather than hyper-growth.</td><td>Moderate risk; local/regional scale; often debt or savings funded.</td><td>Neighbourhood pharmacy, campus printing shop, local restaurant.</td></tr>
    <tr><td><strong>3</strong></td><td><strong>Social Entrepreneurship</strong></td><td>Solves acute societal or environmental problems using financially sustainable commercial models (impact + viability).</td><td>Moderate–High; double bottom line (social impact + revenue).</td><td>LifeBank (blood/oxygen delivery in Nigeria), Wecyclers (Lagos recycling).</td></tr>
    <tr><td><strong>4</strong></td><td><strong>The Innovator or Inventor Entrepreneur</strong></td><td>R&amp;D-heavy founder commercializing deep scientific breakthroughs, proprietary algorithms, or patents.</td><td>Very high technical &amp; R&amp;D risk; creates radical new categories.</td><td>Biotech/chip founders, early AI/robotics spinouts.</td></tr>
    <tr><td><strong>5</strong></td><td><strong>Hustle (Hustler) Entrepreneur</strong></td><td>Bootstrapped founder driven by sheer grit, rapid sales execution, and hands-on persistence starting with tiny capital.</td><td>Low upfront capital risk; high personal effort; grows organically.</td><td>Bootstrapped student SaaS founder selling subscriptions door-to-door to Yaba SMEs.</td></tr>
    <tr><td><strong>6</strong></td><td><strong>Serial Entrepreneur</strong></td><td>Repeatedly conceives, launches, scales, and exits multiple ventures; thrives on early-stage uncertainty and venture creation.</td><td>High portfolio risk mitigated by accumulated founder networks.</td><td>Iyinoluwa Aboyeji (Andela → Flutterwave → Future Africa), Elon Musk.</td></tr>
    <tr><td><strong>7</strong></td><td><strong>Corporate Entrepreneur (Intrapreneurship)</strong></td><td>Innovator operating inside a large corporation to launch new business units or products using corporate capital and distribution.</td><td>Lower personal financial risk; organizational/political risk.</td><td>GTBank's SquadCo fintech unit, AWS inside Amazon, Gmail inside Google.</td></tr>
    <tr><td><strong>8</strong></td><td><strong>Lifestyle Entrepreneur</strong></td><td>Structures a business specifically to support personal freedom, passion, or work-life balance rather than aggressive scaling.</td><td>Low–Moderate risk; intentionally capped growth.</td><td>Independent developer running a profitable niche plugin or tech newsletter from home.</td></tr>
  </tbody>
</table></div>

<h4>3. Tech Business vs. Tech-Enabled Business Decision Test (Deck 3 Slide 5)</h4>
<p>When classifying any company in an exam scenario, apply the <strong>"Unplug the Technology" Test</strong>:</p>
<ul>
  <li>Ask: <em>"If we removed the software/technology completely, would the core product/business still exist in an offline form?"</em></li>
  <li>If <strong>NO</strong> (e.g., an API payment gateway, cloud SaaS, search engine, AI tutor platform) → <strong>Tech Business</strong> (<em>building tech for business</em>).</li>
  <li>If <strong>YES</strong> (e.g., a clothing boutique, bakery, trucking fleet, or clinic that merely uses software/apps to sell or schedule faster) → <strong>Tech-Enabled Business</strong> (<em>using tech to facilitate business</em>).</li>
</ul>

<h4>4. Equity vs. Debt Financing Matrix (Note 9)</h4>
<div class="tablewrap"><table>
  <thead><tr><th>Dimension</th><th>Equity Financing (Selling Shares)</th><th>Debt Financing (Taking Loans)</th></tr></thead>
  <tbody>
    <tr><td><strong>Ownership &amp; Control</strong></td><td>Dilutes founder ownership; investors often take board seats and governance rights.</td><td>Founder keeps 100% equity and full strategic control.</td></tr>
    <tr><td><strong>Repayment Obligation</strong></td><td>No fixed monthly repayment; investors only profit if the company grows, pays dividends, or exits.</td><td>Mandatory principal + interest repayments regardless of whether the startup made sales that month.</td></tr>
    <tr><td><strong>Best Fit in Tech</strong></td><td>Scalable Startups &amp; Deep-Tech Innovators with high upfront R&amp;D risk and delayed cash flow.</td><td>Small Businesses or mature Cash-Cow ventures with predictable monthly cash flow and collateral.</td></tr>
  </tbody>
</table></div>`
    },
    {
      h: 'Worked example 1 (simple): Classifying Nigerian Ventures — Tech vs Tech-Enabled & Form of Entrepreneurship',
      html: `<p><strong>Scenario:</strong> Classify each of the following three Nigerian ventures by (i) Tech Business vs. Tech-Enabled Business and (ii) Form of Entrepreneurship:</p>
<ol>
  <li><strong>Venture A — Mama Put Express:</strong> A Surulere catering kitchen starts taking lunch orders on Instagram and tracking dispatch bikes via Google Maps to increase daily plate sales.</li>
  <li><strong>Venture B — PayRail API:</strong> Three PAU computer science graduates raise \$150,000 in angel equity to build an automated Naira-to-GHS settlement API for West African SaaS startups.</li>
  <li><strong>Venture C — CleanBlood NG:</strong> A founder builds a cold-chain dispatch software platform partnering with Lagos hospitals to eliminate maternal mortality from blood shortages, charging hospitals sustainable delivery fees.</li>
</ol>
<div class="ok">
  <p><strong>Venture A:</strong> <strong>Tech-Enabled Business</strong> (0.5) because it uses Instagram/GPS to facilitate traditional food catering that would still exist offline (0.5); <strong>Small Business Entrepreneurship</strong> (0.5) prioritizing steady local cash flow rather than hyper-growth (0.5).</p>
  <p><strong>Venture B:</strong> <strong>Tech Business</strong> (0.5) because it builds core payment-API technology without which the business would not exist (0.5); <strong>Scalable Startup Entrepreneurship</strong> (0.5) backed by equity financing to pursue rapid regional scale (0.5).</p>
  <p><strong>Venture C:</strong> <strong>Tech-Enabled / Tech-Driven Social Venture</strong> (depending on whether the software network or cold-chain logistics is core — explain clearly!) and unmistakably <strong>Social Entrepreneurship</strong> (0.5) because it targets an acute societal healthcare problem using a commercially sustainable fee model (0.5).</p>
</div>`
    },
    {
      h: 'Worked example 2 (exam level): Choosing Financing & Venture Form Under Capital Constraints',
      html: `<p><strong>Scenario:</strong> Chidi and Zainab (final-year software engineering students in Rivers State) have ₦400,000 in combined savings, strong Python/mobile skills, and no collateral. They want to launch an offline-first e-Waybill compliance SaaS for Port Harcourt haulage operators following a 6-month Ministry of Transport mandate. A local microfinance bank offers them a ₦5 million loan at 36% annual interest due monthly from Month 1; an angel investor offers ₦5 million for 15% equity plus port-industry introductions.</p>
<p><strong>Step 1 — Identify Tech Classification &amp; Venture Form:</strong> Their e-Waybill software platform is a <strong>Tech Business</strong> (building software for haulage compliance—it would not exist without technology). Starting with ₦400,000 savings and gritty direct sales to port operators starts as <strong>Hustle Entrepreneurship</strong> transitioning into a <strong>Scalable Startup</strong> once recurring B2B SaaS subscriptions scale nationwide.</p>
<p><strong>Step 2 — Compare Debt vs. Equity for Their Stage (Note 9):</strong> Taking the ₦5m <strong>debt</strong> at 36% interest with Month-1 repayments is dangerous because software development and B2B pilot onboarding take 3–6 months before steady subscription cash flows arrive—missing payments triggers default. Raising <strong>equity</strong> (15% shares) eliminates fixed monthly interest burden, aligns the angel's incentives with startup survival, and adds strategic port-operator introductions—though they must first protect their IP and sign vesting agreements (Topic I8).</p>
<div class="ok"><strong>0.5 + 0.5 Model Takeaway:</strong> "Because early-stage tech businesses face uncertain initial cash flows, <strong>equity financing</strong> (0.5) beats high-interest <strong>debt financing</strong> for Chidi and Zainab's pre-revenue e-Waybill startup—trading 15% ownership to avoid crippling Month-1 loan repayments while gaining industry distribution (0.5)."</div>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Calling every startup with a website or app a "Tech Business":</strong> A bakery with a mobile ordering app is <strong>Tech-Enabled</strong> (using tech to facilitate business), NOT a Tech Business (building tech for business). Always run the "Unplug the Technology" test.</li>
  <li><strong>Equating Tech Innovation with Tech Entrepreneurship:</strong> Deck 3 Slide 5 explicitly answers <em>"Is it different from Tech Innovation? Conceptually, Yes."</em> Innovation can happen inside a lab or corporate R&amp;D unit without launching a venture; entrepreneurship assumes market and financial risk to build an enterprise around an innovation.</li>
  <li><strong>Saying the Creative or Innovator takes the most risk:</strong> On Deck 3 Slide 2, the <strong>Entrepreneur</strong> carries the highest financial, operational, and reputational risk—and therefore captures the largest potential reward.</li>
  <li><strong>Forgetting Corporate Entrepreneurship (Intrapreneurship):</strong> Students often think entrepreneurship only happens in garages. Stanford (Deck 3 Slide 3) explicitly highlights <em>intrapreneurship</em> inside large enterprises (e.g., a bank launching an internal fintech subsidiary).</li>
  <li><strong>Confusing Equity and Debt consequences:</strong> Debt never dilutes ownership but demands fixed repayments even with zero revenue; Equity dilutes ownership but requires no fixed monthly cash outflow.</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>Topic I3 sits directly between <strong>I2 (Innovation &amp; NABC)</strong> and <strong>I4 (IT Opportunities &amp; Competitive Strategy)</strong>: I2 shows how to create a quantitative value proposition, I3 shows the entrepreneurial risk, venture form, and financing required to turn that value proposition into a company, and I4 shows how entrepreneurs systematically seek or spot IT opportunities and defend them competitively. Furthermore, choosing <em>Equity financing</em> in I3 leads straight into <strong>I8 (Legal &amp; Ethics)</strong>—where cap tables, CAMA 2020 incorporation, vesting schedules, and Nigeria Startup Act 2022 labelling protect founders when investors come on board.</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p>Expect Topic I3 to be tested through direct conceptual dissections (Tech Business vs. Tech-Enabled Business; Creativity vs. Innovation vs. Entrepreneurship risk-reward; Equity vs. Debt; Intrapreneurship) and inside scenario recommendations like Exam Q5 (matching Ada's limited capital to a Hustler/Scalable Tech Business path). Memorize Stanford's verbatim quote on Slide 3, the French root <em>entreprendre</em>, all <strong>8 Forms of Entrepreneurship</strong> on Slide 4, and Slide 5's exact wording: <em>"building tech for business"</em> vs. <em>"using tech to facilitate business."</em></p>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'Quote Stanford Online\'s definition of entrepreneurship (Deck 3 Slide 3) and explain its three essential ingredients.',
      a: `<p>Deck 3 Slide 3 quotes Stanford Online: <em>"Entrepreneurship means understanding when you have an opening in the marketplace that no other provider is meeting and having the business sense to know how to go after this new opportunity at the right time."</em> Its three essential ingredients are: (1) <strong>Market opening</strong>—identifying an unmet customer need no rival is adequately serving; (2) <strong>Business sense</strong>—knowing how to build a sustainable business model, operations, and distribution to capture it; and (3) <strong>Timing</strong>—entering when market readiness, technology, or regulation makes adoption viable rather than too early or too late.</p>`
    },
    {
      kind: 'Understanding',
      q: 'Between the creative, the innovator, and the entrepreneur, who carries the most risk and who stands to benefit the most? Explain clearly.',
      a: `<p>According to Deck 3 Slide 2 and Topic 3 notes, the <strong>entrepreneur</strong> carries the highest risk and also stands to gain the highest potential reward. A <em>creative</em> primarily risks time and ego when generating ideas; an <em>innovator</em> carries moderate operational or career risk developing a product inside an organization; the <em>entrepreneur</em> puts personal savings, investor capital, legal liability, and reputation on the line to build a viable company in an uncertain market. Because they absorb ultimate downside risk, entrepreneurs hold equity ownership and capture asymmetric financial and strategic upside if the venture succeeds.</p>`
    },
    {
      kind: 'Application',
      q: 'Distinguish a Tech Business from a Tech-Enabled Business using Deck 3 Slide 5\'s exact wording, and classify (a) Paystack and (b) a Lagos logistics fleet using GPS tracking.',
      a: `<p>Deck 3 Slide 5 states that a <strong>tech business</strong> <em>"would not exist without technology"</em> because you are <strong>building tech for business</strong>, whereas in a <strong>tech-enabled business</strong> you are <strong>using tech to facilitate business</strong>. (a) <strong>Paystack</strong> is a <em>Tech Business</em>: its core value proposition is payment-gateway software and API infrastructure; without that technology, Paystack ceases to exist. (b) A <strong>Lagos logistics fleet using GPS tracking</strong> is a <em>Tech-Enabled Business</em>: its core business is physical parcel/freight transport, and GPS software simply optimizes fleet efficiency and customer visibility.</p>`
    },
    {
      kind: 'Application',
      q: 'Compare Corporate Entrepreneurship (Intrapreneurship), Social Entrepreneurship, and Hustle Entrepreneurship with one realistic Nigerian example each.',
      a: `<p><strong>Corporate Entrepreneurship (Intrapreneurship)</strong> embeds startup-style innovation inside a large established company using corporate funding and brand distribution (e.g., an internal product team inside a Tier-1 Nigerian bank launching an independent SME payment gateway). <strong>Social Entrepreneurship</strong> tackles urgent societal problems through a commercially self-sustaining business model rather than pure charity (e.g., LifeBank using tech-coordinated cold-chain delivery to supply hospitals with blood and oxygen). <strong>Hustle Entrepreneurship</strong> starts bootstrapped on minimal capital and relies on relentless personal grit and direct sales execution (e.g., a PAU graduate bootstrapping an SME accounting tool by onboarding Yaba traders door-to-door).</p>`
    },
    {
      kind: 'Exam style',
      marks: 4,
      q: 'Explain the difference between Equity Financing and Debt Financing, and advise an early-stage Nigerian software startup with zero revenue which route is safer and why.',
      a: `<p><strong>Equity financing</strong> raises capital by selling ownership shares to investors (angels/VCs) with no fixed monthly repayment obligation, but dilutes founder ownership and shares governance (1 mark). <strong>Debt financing</strong> borrows money (loans) that preserves 100% ownership but requires mandatory principal and interest payments on a fixed schedule regardless of cash flow (1 mark). For a zero-revenue Nigerian software startup, <strong>equity financing</strong> (or bootstrapping until revenue) is far safer (1 mark) because early tech ventures face unpredictable build cycles and slow initial adoption; fixed high-interest Nigerian loan repayments before revenue arrives can quickly force insolvency (1 mark).</p>`
    },
    {
      kind: 'Tricky',
      q: 'If a tech entrepreneur launches a software company, is Tech Entrepreneurship the same thing as Tech Innovation? Explain using Deck 3 Slide 5.',
      a: `<p>Deck 3 Slide 5 explicitly answers: <strong>"Conceptually, Yes [they are different]."</strong> <em>Tech Innovation</em> is the process of creating and delivering a new or improved technological offering that generates customer value—which can occur inside a university lab, an open-source collective, or an established corporation's R&amp;D unit without forming a new firm. <em>Tech Entrepreneurship</em> is specifically creating and scaling a commercial <em>tech business</em> around an opportunity while assuming enterprise risk. However, Slide 5 stresses that the two are inseparable in practice: every tech business must continuously innovate to survive (<em>"Innovate or die!"</em>).</p>`
    }
  ]
},
{
  id: 'I4',
  title: 'IT Opportunities, Seeking vs Spotting, Sustainability & Competitive Strategy',
  short: 'Opportunities & Strategy',
  meta: 'Weeks 5, 7–8 · Deck 4 (Slides 1–9) · Deck 6 (Slides 2–5) · Note 14 · Exam Q1(c) & Q5',
  difficulty: 2,
  exam: 'Very High — Q1(c) (4 mks) & Q5 (20 mks)',
  sections: [
    {
      kind: 'idea',
      html: `IT founders find venture ideas either reactively through <strong>Opportunity Spotting</strong> (noticing visible gaps, pains, or regulations) or proactively through <strong>Opportunity Seeking</strong> (deliberately hunting unexplored markets and anticipating trends) across <strong>6 IT Opportunity Categories</strong>. To survive long-term in Nigeria, founders must filter opportunities for <strong>sustainability</strong> (capital, mobile data, willingness to pay) and commit to excelling in ONE of <strong>Treacy &amp; Wiersema's (1995)</strong> three competitive disciplines.`
    },
    {
      h: 'Why it exists',
      html: `<p>Having coding skills in Lagos is not enough: pursuing the wrong opportunity (such as a capital-heavy hardware venture when you only have ₦400,000, or a broadband-only app in a high-data-cost economy) kills promising startups before product-market fit. Deck 4 establishes the chain from <strong>Opportunity → Long-term Goal → Competitive Advantage</strong> (Deck 4 SmartArt <code>data1.xml</code>): first you classify and expand how you find opportunities, then you zero down on the most sustainable option for your local constraints, protect your intellectual property and brand promise, and pick one clear competitive discipline so rivals cannot easily crush you.</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Imagine two traders watching a busy market square. The first notices a sudden downpour and immediately starts selling umbrellas at the gate—that is <strong>Opportunity Spotting</strong> (reacting sharply to a visible event right in front of them). The second interviews 50 stall owners in the dry season, notices warehouse flooding destroys goods every June, and engineers a raised waterproof storage crate months before the rains arrive—that is <strong>Opportunity Seeking</strong> (proactive investigation and trend anticipation). Both can succeed, provided they pick a strategy they can actually fund and defend.</p>`
    },
    {
      kind: 'def',
      h: 'Opportunity Seeking vs Spotting, 6 IT Categories, Treacy & Wiersema (1995) & IP Protection (Deck 4; Note 14)',
      html: `<ul>
  <li><strong>Opportunity Seeking (Proactive — Deck 4 Slide 3):</strong> <em>"Not waiting for opportunities to fall on your lap."</em> Driven by deliberate habits: innovation &amp; experimentation; leveraging networking and collaboration; identifying unexplored markets/needs; anticipating future trends; setting clear goals; and continuously asking: <em>"What opportunities are your competitors missing? What can we improve on?"</em></li>
  <li><strong>Opportunity Spotting (Reactive — Deck 4 Slide 3):</strong> Recognizing existing opportunities that come your way by cultivating sharp situational awareness of visible pains, market gaps, or sudden regulatory mandates around you.</li>
  <li><strong>The 6 IT Opportunity Categories (Deck 4 Slide 2):</strong> (1) <strong>Societal Challenges by Sectors</strong>, (2) <strong>Personal Challenges</strong>, (3) <strong>Regulation-Induced</strong>, (4) <strong>Tech-Trend Induced</strong> (including Web Evolution), (5) <strong>Deep Tech Challenges</strong>, and (6) <strong>Data-Driven</strong> (and AI Leverage).</li>
  <li><strong>Treacy &amp; Wiersema (1995) Competitive Strategy Rule (Deck 4 Slides 5–8, <em>The Discipline of Market Leaders</em>):</strong> <em>"Meet market expectation in all three below, and <strong>go beyond market expectation (excel) in ONE</strong> of them:"</em>
    <ol>
      <li><strong>Product Leadership (Slide 6):</strong> Developing superior products that keep your business ahead of competition — <em>"not just a good product; finding ways to make your product better than everyone else's."</em></li>
      <li><strong>Cost Effectiveness / Cost Leadership (Slide 7):</strong> Being the category leader for lowest pricing while remaining profitable (forcing competitors to sell at a loss to match). <strong>Built-in Risk:</strong> because low price is your main appeal, <em>if a competitor reduces costs even further, your customer base is immediately threatened</em>.</li>
      <li><strong>Customer Intimacy (Slide 8):</strong> Offering a unique range of customer services enabling <em>personalization of service and customization of products</em> to meet differing customer needs for deep long-term loyalty.</li>
    </ol>
  </li>
  <li><strong>Brand Triad &amp; IP Protection (Note 14; Deck 4 Slide 4):</strong> <strong>Brand Identity</strong> = how the company defines/presents itself; <strong>Brand Image (Elicited)</strong> = how customers actually perceive you; <strong>Brand Equity (Potential)</strong> = accumulated commercial value and trust. Legal protections for innovation (Note 14): <strong>Patents</strong> (inventions), <strong>Trademarks</strong> (brand names/logos), <strong>Branding</strong> (market differentiation), plus <strong>Copyright</strong> (source code under Copyright Act 2022).</li>
</ul>`
    },
    {
      h: 'How it works: All 6 IT Categories, Web Evolution Stack, Sustainability Filter & Competitive Strategy',
      html: `<h4>1. Deep Dive into the 6 Categories of Entrepreneurial Opportunities in IT (Deck 4 Slide 2 &amp; Deck 6 Slides 2–5)</h4>
<div class="tablewrap"><table>
  <thead><tr><th>Category</th><th>What Drives It</th><th>Concrete Nigerian / Global IT Examples</th></tr></thead>
  <tbody>
    <tr><td><strong>1. Societal Challenges by Sectors</strong></td><td>Large-scale infrastructure or service gaps in healthcare, agriculture, education, fintech, transport, energy.</td><td>Rural clinic electronic health records, smallholder agritech marketplaces (Agritech Solutions), Lagos commuter bus trackers, SME payment rails.</td></tr>
    <tr><td><strong>2. Personal Challenges</strong></td><td>Everyday frictions experienced directly by the founder or immediate peer group.</td><td>PAU student budgeting app (BudgetBuddy), campus printing-queue automation, hostel laundry booking.</td></tr>
    <tr><td><strong>3. Regulation-Induced</strong></td><td>New government laws or compliance mandates that make adoption mandatory rather than optional.</td><td>Mandatory digital sales receipts / FIRS e-invoicing apps (Exam Q5), NDPA 2023 privacy-compliance &amp; DPIA tooling, e-Waybill compliance software.</td></tr>
    <tr><td><strong>4. Tech-Trend Induced (Web Evolution)</strong></td><td>Architectural waves opening new software platforms across Interface, Logic, and Data layers (Deck 6 Slide 2).</td><td>Cloud SaaS, mobile-first commerce, API economy, AR/VR/IoT interfaces, AI-native workflow apps.</td></tr>
    <tr><td><strong>5. Deep Tech Challenges</strong></td><td>Hard scientific/engineering bottlenecks at the hardware, energy, and compute frontier.</td><td>Overcoming processor limits (RISC-V, low-power AI accelerators), smart-grid energy management, Edge AI models running locally on cheap phones.</td></tr>
    <tr><td><strong>6. Data-Driven &amp; AI Opportunities</strong></td><td>Turning organizational data into predictive intelligence and AI leverage (Deck 6 Slides 3–5).</td><td>Credit-scoring engines for unbanked traders, enterprise AI adoption tooling, cybersecurity analytics, domain-specific ML/data pipelines.</td></tr>
  </tbody>
</table></div>

<h4>2. Perspective on Web Evolution (Deck 6 Slide 2 Diagram)</h4>
<p>Deck 6 Slide 2 maps four eras of computing across three architectural layers (<strong>Interface</strong>, <strong>Logic</strong>, <strong>Data</strong>) to show where tech-trend opportunities emerge:</p>
<div class="tablewrap"><table>
  <thead><tr><th>Era</th><th>Interface Layer</th><th>Logic Layer</th><th>Data Layer</th></tr></thead>
  <tbody>
    <tr><td><strong>PC Era</strong></td><td>Desktop</td><td>Programs</td><td>Database</td></tr>
    <tr><td><strong>Web 1.0</strong></td><td>Browser</td><td>Website</td><td>Servers</td></tr>
    <tr><td><strong>Web 2.0</strong></td><td>Mobile</td><td>Apps</td><td>Cloud</td></tr>
    <tr><td><strong>Web 3.0</strong></td><td>AR / VR / IoT</td><td>A.I.</td><td>Blockchain</td></tr>
  </tbody>
</table></div>
<p>Deck 6 Slides 3–5 add the <strong>AI Opportunity Lens</strong>: <em>"Mindset: Opportunities with Responsibility!"</em> built on three pillars—<strong>Advancing AI → Leveraging AI → Fostering Responsible AI</strong>. AI leverage is classified along two axes: <strong>Nature of Leverage</strong> (<em>Transformative vs. Innovative</em>) and <strong>Magnitude of Leverage</strong> (<em>Incremental vs. Disruptive</em>). Slide 4 ("Who says there are no jobs?") cites Indeed job demand figures (34,847 math-related jobs / 884 mathematician / 14,442 math-degree jobs) showing booming opportunities for mathematicians/statisticians, algorithm experts, ML/AI/Data/Cybersecurity engineers, usability-layer builders, and enterprise AI adoption accelerators.</p>

<h4>3. Zeroing Down on an Opportunity &amp; Selection for Sustainability (Deck 4 SmartArt)</h4>
<div class="diagram">  [ Opportunity ]  ──►  [ Sustainability Filter ]  ──►  [ Long-Term Goal ]  ──►  [ Competitive Advantage ]
                              │
        ┌─────────────────────┼─────────────────────┬───────────────────────┐
        ▼                     ▼                     ▼                       ▼
  Capital Fit          Infra / Data Reality    Urgent Willingness      Regulatory &amp; Core
  (Low CAPEX when      (Offline-first, SMS,    to Pay (mandatory       Value Alignment
   funds are scarce)    low mobile data cost)   pain vs nice-to-have)   (NDPA, Startup Act)</div>

<h4>4. Competitive Strategy: Treacy &amp; Wiersema (1995) Nuance</h4>
<div class="warn"><span class="tag w">Terminology Watch — Lecturer's Exact Labels</span>In their 1995 book <em>The Discipline of Market Leaders</em>, Treacy &amp; Wiersema call the second discipline "Operational Excellence," but <strong>Dr. Onobhayedo's Deck 4 Slides 5 &amp; 7 explicitly teach it as "Cost Effectiveness / Cost Leadership"</strong> (linking an Indeed Cost Leadership article and emphasizing the price-war vulnerability). In SEN 322 exams, write <strong>Product Leadership, Cost Effectiveness / Cost Leadership, and Customer Intimacy</strong> (you may note "Operational Excellence" in parentheses) and ALWAYS include the core rule: <em>meet market expectations in all three, excel in ONE</em>.</div>`
    },
    {
      h: 'Worked example 1 (simple): Applying Treacy & Wiersema (1995) to a Nigerian SaaS Startup',
      html: `<p><strong>Scenario:</strong> A small Lagos startup builds an inventory and invoicing app for 500 neighborhood pharmacies. It tries simultaneously to offer the lowest price in Nigeria (₦500/month), pioneer cutting-edge AI drug-interaction robotics, and assign a dedicated 24/7 account manager to every pharmacy.</p>
<p><strong>Diagnosis:</strong> This violates Treacy &amp; Wiersema's (1995) rule. Trying to excel in all three disciplines simultaneously spreads tiny engineering and support budgets thin, causing the startup to become mediocre at everything—and if a funded rival undercuts its ₦500 price, its <em>Cost Leadership</em> collapses.</p>
<div class="ok"><strong>0.5 + 0.5 Strategic Fix:</strong> Choose <strong>Customer Intimacy</strong> as the single discipline to excel in (0.5): customize NAFDAC-expiry alerts, batch tracking, and WhatsApp restock workflows specifically for Nigerian community pharmacists (0.5). Simultaneously <em>meet market expectations</em> in <strong>Product Leadership</strong> (clean, bug-free app) and <strong>Cost Effectiveness</strong> (fair Naira subscription pricing) without fighting a suicidal price war.</div>`
    },
    {
      h: 'Worked example 2 (exam level): Ada\'s Tech Venture in Lagos (Feb 2026 Exam Q5, 20 marks)',
      html: `<p><strong>Scenario (Exam Q5):</strong> Ada is a recent CS graduate in Lagos with <strong>strong technical skills</strong> but <strong>limited capital</strong>. She observes: (i) many small businesses struggle with inventory management; (ii) a new government regulation requires digital receipts for sales; (iii) mobile data costs remain high for most users.</p>
<p><strong>(a) Identify 3 opportunities &amp; classify each as Opportunity Spotting vs. Opportunity Seeking (6 marks — 1m opportunity + 1m justified classification × 3):</strong></p>
<ol class="steps">
  <li><strong>Digital Receipt Compliance App (for the new law):</strong> <strong>Opportunity Spotting (Regulation-Induced)</strong> — Ada is reactively recognizing an existing, visible regulatory mandate that immediately forces SMEs to issue digital receipts.</li>
  <li><strong>Lightweight Offline-First SME Inventory Manager:</strong> <strong>Opportunity Spotting</strong> (reacting to an observable SME inventory pain) — or <strong>Opportunity Seeking</strong> if framed as proactively investigating how to combine offline caching/SMS sync to serve low-data SMEs that existing cloud tools overlook. <em>(State the proactive vs. reactive reason clearly!)</em></li>
  <li><strong>Data-Lite Compressed Mobile POS / Sync Middleware for Micro-Retailers:</strong> <strong>Opportunity Seeking</strong> — proactively anticipating how high mobile data costs create an unexplored market gap for ultra-low-bandwidth B2B software architectures that foreign cloud competitors ignore.</li>
</ol>
<p><strong>(b) Evaluate sustainability &amp; long-term success in Nigeria (6 marks — 2m each):</strong></p>
<ul>
  <li><strong>Digital Receipt Compliance App:</strong> <em>High immediate sustainability</em> — legal compliance drives urgent, mandatory B2B demand with low customer acquisition cost, and fits Ada's limited capital (pure software). Long-term risk: basic receipt generation can commoditize unless she expands into bookkeeping/tax analytics.</li>
  <li><strong>Offline-First SME Inventory Manager:</strong> <em>High long-term stickiness &amp; recurring SaaS potential</em> — once a shop's stock history lives in the app, switching costs are high, and offline sync directly addresses Nigeria's high data cost. Short-term challenge: SMEs may resist paying for "nice-to-have" inventory software until shown clear theft/loss savings.</li>
  <li><strong>Data-Lite Sync / Mobile Commerce Platform:</strong> <em>Moderate–Low standalone sustainability</em> — solves a real constraint, but monetizing pure data-compression tools directly among micro-traders is tough, and value erodes if telco data tariffs fall or big platforms add lite modes.</li>
</ul>
<p><strong>(c) Recommend ONE opportunity with resource &amp; market justification (5 marks):</strong></p>
<div class="ok"><strong>Recommended Choice:</strong> An <strong>Offline-First Digital Receipt Compliance App (expandable into Basic Inventory Tracking)</strong>. <em>Resource justification:</em> requires minimal capital (pure mobile/web code matching Ada's strong CS skills and limited savings, zero hardware CAPEX). <em>Market justification:</em> the new government regulation creates mandatory immediate demand and willingness to pay, offline-first local storage with low-data batch syncing overcomes Nigeria's high mobile data cost, and once SMEs adopt it for legal compliance, Ada can seamlessly upsell inventory tracking for long-term recurring SaaS sustainability.</div>
<p><strong>(d) Two other major categories of IT entrepreneurial opportunities today + examples (3 marks — 1.5m each):</strong></p>
<ul>
  <li><strong>Data-Driven / AI Opportunities (Deck 4 Slide 2):</strong> e.g., AI-assisted credit scoring or fraud detection for Nigerian microfinance banks.</li>
  <li><strong>Deep Tech / Tech-Trend Challenges (Deck 4 Slide 2):</strong> e.g., Edge-AI diagnostic tools running on low-end smartphones for rural clinics, or IoT smart-meter software for solar mini-grids. <em>(Also valid from Deck 4 Slide 2: Societal Challenges by Sectors — HealthTech/EdTech/FinTech — and Personal Challenges.)</em></li>
</ul>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Mixing up Seeking and Spotting:</strong> <strong>Seeking = Proactive</strong> (deliberately hunting, experimenting, anticipating trends, asking what rivals miss). <strong>Spotting = Reactive</strong> (cultivating awareness to recognize existing visible pains/mandates that cross your path).</li>
  <li><strong>Ignoring founder constraints in Q5(c):</strong> Recommending an IoT hardware warehouse network or heavy cloud marketplace to Ada—who explicitly has <em>limited capital</em> and operates where <em>mobile data costs are high</em>—loses the scenario-linkage marks.</li>
  <li><strong>Naming sectors instead of Deck 4's IT Opportunity Categories in Q5(d):</strong> While sectors like HealthTech/FinTech are accepted under <em>Societal Challenges by Sectors</em>, explicitly naming Deck 4 Slide 2's exact categories (<em>Societal Challenges by Sectors, Personal Challenges, Regulation-Induced, Tech-Trend Induced, Deep Tech Challenges, Data-Driven</em>) plus concrete examples guarantees full marks.</li>
  <li><strong>Forgetting Cost Leadership's vulnerability:</strong> Deck 4 Slide 7 specifically highlights that a Cost Leader's primary appeal is low price—so a rival who cuts costs further can wipe out its customer base overnight.</li>
  <li><strong>Confusing Brand Identity with Brand Image (Note 14):</strong> Identity is what the firm <em>projects</em>; Image is what customers actually <em>perceive</em> (elicited). A startup can claim "trusted fintech" (Identity) while users view it as "risky/buggy" (Image).</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>Topic I4 turns the entrepreneurial mindset from <strong>I3</strong> into concrete opportunity selection and competitive positioning. Once you pick an opportunity and a Treacy &amp; Wiersema discipline, Deck 4 Slide 9 tells you to loop back and refine your <strong>NABC Value Proposition (I2)</strong>. Next, <strong>I5 (Business Leadership &amp; Growth)</strong> explains how CEOs defend that competitive advantage through the 4 Types of Innovation and Ansoff Matrix, while <strong>I6 (Web, SILST &amp; AI)</strong> dives deeper into the Web Evolution and AI Opportunities introduced on Deck 6 Slides 2–6, and <strong>I8 (Legal &amp; Ethics)</strong> expands Note 14's IP toolkit into full Nigerian statutory law.</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p>Topic I4 powered <strong>Q1(c) (4 marks)</strong> and the entire <strong>Q5 (20 marks)</strong> on the Feb 2026 exam! Memorize: Opportunity Seeking (proactive) vs. Spotting (reactive), all <strong>6 IT Opportunity Categories</strong> (Deck 4 Slide 2), the <strong>Web Evolution 4×3 table</strong> (Deck 6 Slide 2), Nigerian sustainability factors (capital, mobile data, regulatory urgency, willingness to pay), <strong>Treacy &amp; Wiersema (1995)</strong> with Cost Leadership's exact price-war risk, and Note 14's Brand Triad + IP protection tools. Always justify classifications explicitly—markers reward clear proactive/reactive reasoning.</p>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'Contrast Opportunity Seeking and Opportunity Spotting using Deck 4 Slide 3\'s exact habits and mindset.',
      a: `<p><strong>Opportunity Seeking</strong> is <em>proactive</em>: rather than waiting for opportunities to fall in your lap, you deliberately practice innovation and experimentation, leverage networking and collaboration, hunt unexplored markets and latent needs, anticipate future trends, set clear goals, and ask <em>"What opportunities are competitors missing? What can we improve on?"</em> <strong>Opportunity Spotting</strong> is <em>reactive</em>: cultivating situational awareness to recognize existing visible gaps, customer frustrations, or regulatory mandates that come your way. Strong tech founders combine both—staying alert to immediate shocks while systematically researching future gaps.</p>`
    },
    {
      kind: 'Exam style',
      marks: 4,
      q: 'List all six categories of entrepreneurial opportunities in IT taught on Deck 4 Slide 2, and illustrate any two with Nigerian software examples.',
      a: `<p>Deck 4 Slide 2 lists six IT opportunity categories: (1) <strong>Societal Challenges by Sectors</strong>, (2) <strong>Personal Challenges</strong>, (3) <strong>Regulation-Induced</strong>, (4) <strong>Tech-Trend Induced</strong>, (5) <strong>Deep Tech Challenges</strong>, and (6) <strong>Data-Driven</strong> (2 marks). <em>Example 1 (Regulation-Induced):</em> building an automated FIRS digital-receipt compliance app for Lagos SMEs responding to mandatory e-receipt rules (1 mark). <em>Example 2 (Societal Challenges by Sectors):</em> building an offline-capable electronic health record system for rural Nigerian primary health centres (1 mark).</p>`
    },
    {
      kind: 'Understanding',
      q: 'Reproduce the Web Evolution stack (Interface / Logic / Data) from Deck 6 Slide 2 across PC Era, Web 1.0, Web 2.0, and Web 3.0.',
      a: `<p>Deck 6 Slide 2 maps Web evolution across three layers: <strong>PC Era</strong> = Desktop (Interface) / Programs (Logic) / Database (Data); <strong>Web 1.0</strong> = Browser / Website / Servers; <strong>Web 2.0</strong> = Mobile / Apps / Cloud; and <strong>Web 3.0</strong> = AR-VR-IoT (Interface) / A.I. (Logic) / Blockchain (Data). Each shift opens fresh Tech-Trend Induced entrepreneurial opportunities because legacy incumbents built for an earlier layer struggle to adapt.</p>`
    },
    {
      kind: 'Application',
      q: 'Under Treacy & Wiersema (1995), why is competing purely on Cost Leadership risky for a Nigerian fintech startup, and what is the safer strategic rule?',
      a: `<p>Deck 4 Slide 7 explains that a <strong>Cost Leadership</strong> company wins primarily by offering the lowest price while staying profitable. Its critical risk is that because low pricing—rather than superior product features or deep customer loyalty—is its main appeal, <em>any well-funded rival that cuts costs further (or subsidizes zero-fee transfers) immediately threatens its entire customer base</em>. Treacy &amp; Wiersema's safer strategic rule is to <strong>meet market expectations across all three disciplines</strong> (Product Leadership, Cost Effectiveness, Customer Intimacy) and <strong>go beyond expectations in ONE</strong> defensible discipline aligned with the startup's strengths.</p>`
    },
    {
      kind: 'Application',
      q: 'Distinguish Brand Identity, Brand Image, and Brand Equity (Note 14), and explain why a Nigerian startup must also pair branding with legal IP protection.',
      a: `<p>From Note 14, <strong>Brand Identity</strong> is how the startup defines and projects itself (name, logo, promise); <strong>Brand Image (Elicited)</strong> is how customers actually perceive the brand in their minds; and <strong>Brand Equity (Potential)</strong> is the accumulated commercial value, trust, and pricing power earned over time. Because strong branding attracts copycats, Note 14 highlights legal IP protection—<strong>Trademarks</strong> (protecting brand names and logos), <strong>Patents</strong> (protecting novel technical inventions), <strong>Branding</strong> (distinctive market positioning), alongside <strong>Copyright</strong> (protecting source code under Nigeria's Copyright Act 2022)—to defend that equity.</p>`
    },
    {
      kind: 'Tricky',
      q: 'In Exam Q5(a), could "building an offline-first SME inventory app" be classified as Opportunity Spotting OR Opportunity Seeking? How do markers grade borderline classifications?',
      a: `<p>Yes—it depends on how you frame and justify the classification! If you frame it as Ada reacting directly to her visible observation that <em>"many small businesses struggle with inventory management,"</em> it is <strong>Opportunity Spotting</strong> (reactive recognition of a clear existing pain). If you frame it as Ada proactively investigating <em>why</em> existing cloud inventory tools fail in Nigeria and engineering an unexplored offline-first, low-data architecture competitors missed, it is <strong>Opportunity Seeking</strong> (proactive gap analysis). Under the 0.5 + 0.5 marking guide, markers award full credit when your classification matches your stated proactive-vs-reactive reasoning cleanly.</p>`
    }
  ]
}
]);

/* 50-sen322-12-topics-c.js */
addTopics('sen322', [
{
  id: 'I5',
  title: 'Business Leadership, 4 Innovation Types, Market Share vs Profitability & Ansoff',
  short: 'Leadership & Growth',
  meta: 'Week 9 · Deck 6 (Slides 7–12) · Note 13 · IMD / Stanford / Hayes Readings · Exam Q1(d) & Q2',
  difficulty: 2,
  exam: 'Guaranteed Q1(d) (2 mks) & Q2 (20 mks)',
  sections: [
    {
      kind: 'idea',
      html: `<strong>Business leadership</strong> in a tech firm balances defending today's <strong>Cash Cow</strong> and guiding products across <strong>the Chasm</strong> against funding tomorrow's growth. SEN 322 teaches exactly <strong>four types of innovation</strong> — <strong>Sustaining, Incremental, Disruptive, and Radical</strong> — alongside the nuanced debate on <strong>Profitability vs. Market Share</strong> and the <strong>Ansoff 2×2 Product-Market Growth Matrix</strong>.`
    },
    {
      h: 'Why it exists',
      html: `<p>Once a tech startup gets past its first launch and wins real users (like <em>Agritech Solutions</em> with 50,000 farmers in Exam Q2, or <em>PaySwift</em> with 35,000 merchants), the toughest danger is no longer "can we code?"—it is <strong>strategic misallocation</strong>. When a well-funded competitor attacks your core product, should the CEO defend market share or squeeze short-term margins? Should the engineering team make fast incremental improvements, launch a low-end disruptive model, or gamble scarce cash on radical R&amp;D? Topic I5 gives leaders the exact decision frameworks to match innovation type, growth strategy, and business goals to their real resource constraints.</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Picture an established intercity bus operator facing a new rival. Keeping engines serviced so VIP passengers stay happy is <strong>Sustaining Innovation</strong>. Adding USB charging ports and SMS departure alerts to existing buses is <strong>Incremental Innovation</strong>. Launching a stripped-down, low-fare commuter minibus app for budget market traders who previously walked or used danfos—and gradually scaling it upmarket—is <strong>Disruptive Innovation</strong>. Investing billions to invent autonomous electric air-taxis from scratch is <strong>Radical Innovation</strong>. A wise CEO protects the profitable flagship route (the <strong>Cash Cow</strong>) instead of draining all reserves on flying taxis while rivals steal today's passengers.</p>`
    },
    {
      kind: 'def',
      h: 'Core Leadership, Innovation-Type & Market-Share Definitions (Deck 6 Slides 8–12; Note 13; Readings 2–3)',
      html: `<ul>
  <li><strong>Crossing the Chasm (Geoffrey Moore · Note 13):</strong> Bridging the dangerous adoption gap between tech-enthusiast <strong>Early Adopters</strong> and pragmatic <strong>Mainstream Adoption</strong>, where mainstream customers demand reliability, trust, and complete solutions rather than flashy demos.</li>
  <li><strong>Cash Cow (Note 13 &amp; Deck 6 Slide 9):</strong> A stable, high-market-share product that consistently generates strong cash ("gives a lot of money") to sustain operations and fund future innovations.</li>
  <li><strong>Market Share Formula (Adam Hayes, Investopedia — Required Reading 2):</strong><br>
  <code>Market Share (%) = (Company's Total Sales [Revenue or Units] ÷ Total Industry Sales) × 100</code></li>
  <li><strong>The 4 Exact Types of Innovation in SEN 322 (Deck 6 Slide 10 <code>data3.xml</code>; IMD &amp; Stanford Reading 3):</strong>
    <ol>
      <li><strong>Sustaining Innovation:</strong> Enhancing existing products/services to maintain market leadership and satisfy existing high-end, profitable customers.</li>
      <li><strong>Incremental Innovation:</strong> Gradually refining existing products, services, or processes through small, continuous, low-risk improvements (UX, workflow, reliability).</li>
      <li><strong>Disruptive Innovation:</strong> Creating a new market or value network by offering simpler, lower-cost, more accessible solutions—often starting with underserved segments or non-consumers—that steadily improve and challenge incumbents.</li>
      <li><strong>Radical Innovation:</strong> Introducing groundbreaking, R&amp;D-intensive technological breakthroughs that fundamentally redefine industries and create entirely new markets.</li>
    </ol>
  </li>
  <li><strong>Ansoff Product-Market Growth Matrix (Deck 6 Slide 12 <code>data4.xml</code>):</strong> A 2×2 strategic grid mapping four growth paths across <em>Existing vs. New Products</em> and <em>Existing vs. New Markets</em>: <strong>Market Penetration</strong>, <strong>Market Development</strong>, <strong>Product Development</strong>, and <strong>Diversification</strong>.</li>
</ul>`
    },
    {
      h: 'How it works: Leadership Roles, 4 Innovation Types, Market Share Debate & Ansoff Matrix',
      html: `<h4>1. Core Roles of Business Leadership in Tech Innovation (Deck 6 Slide 8; Note 13; Exam Q1d &amp; Q2b)</h4>
<ol class="steps">
  <li><strong>Setting Concrete Goals &amp; Strategic Direction:</strong> Defining clear, measurable priorities (e.g., defending market share vs. expanding margins) aligned with company vision and core values.</li>
  <li><strong>Disciplined Resource Allocation &amp; Risk Management:</strong> Protecting the <strong>Cash Cow</strong> while sizing innovation bets strictly to available capital and runway—refusing reckless R&amp;D when reserves are thin.</li>
  <li><strong>Guiding Products Across the Chasm (Note 13):</strong> Steering engineering from early-adopter novelty toward mainstream reliability, onboarding simplicity, and customer support.</li>
  <li><strong>Championing &amp; Aligning Cross-Functional Teams:</strong> Empowering Innovation Champions, enforcing customer-need discipline over feature obsession, and building psychological safety for rapid, low-cost experimentation.</li>
</ol>

<h4>2. The Four Exact Types of Innovation — Detailed Comparison (Deck 6 Slide 10)</h4>
<div class="warn"><span class="tag w">Critical Exam Alert — Do NOT Write "Architectural"!</span>Raw Deck 6 Slide 10 (<code>data3.xml</code>), the cited IMD reading, and Feb 2026 Exam Q2(a) teach exactly <strong>Sustaining, Incremental, Disruptive, and Radical</strong> innovation. When Q2(a) asks for <em>"three types of innovation (other than sustaining)"</em>, you MUST write <strong>Incremental, Disruptive, and Radical</strong>—do NOT substitute "Architectural" (from Greg Satell's different matrix) and lose marks!</div>
<div class="tablewrap"><table>
  <thead><tr><th>Innovation Type</th><th>Target Market &amp; Value Model</th><th>Risk &amp; Capital</th><th>Agritech Solutions Example (Exam Q2a)</th></tr></thead>
  <tbody>
    <tr><td><strong>Sustaining</strong></td><td>Existing mainstream / high-value paying customers; defends leadership.</td><td>Low–Moderate</td><td>Regular accuracy upgrades and expanded analytics dashboards for existing paying farming cooperatives.</td></tr>
    <tr><td><strong>Incremental</strong></td><td>Existing users &amp; product; small continuous feature, workflow, or UX refinements.</td><td><strong>Lowest</strong></td><td>Adding Yoruba/Hausa/Igbo voice price alerts, offline SMS fallback, or cooperative bulk-input ordering to the current app.</td></tr>
    <tr><td><strong>Disruptive</strong></td><td>Underserved / low-end / non-consumers via a simpler, cheaper, accessible model that climbs upmarket.</td><td>Moderate–High</td><td>Launching a zero-data USSD/feature-phone advisory &amp; micro-credit marketplace for rural farmers without smartphones.</td></tr>
    <tr><td><strong>Radical</strong></td><td>Brand-new industry/market created via breakthrough, R&amp;D-heavy technology.</td><td><strong>Highest</strong></td><td>Deploying autonomous IoT soil-sensor drones plus satellite-AI yield prediction and automated crop insurance.</td></tr>
  </tbody>
</table></div>

<h4>3. Profitability vs. Market Share: Three Perspectives to Synthesize (Deck 6 Slide 9; Reading 2)</h4>
<p>Dr. Onobhayedo structures Deck 6 Slide 9 as a three-stage intellectual progression—quoting all three earns top marks on goal-priority questions like Exam Q2(d):</p>
<ol class="steps">
  <li><strong>Old School View — Buzzell, Gale &amp; Sultan (<em>Harvard Business Review</em>, 1975 — PIMS Study):</strong> Higher market share directly produces higher profitability (ROI) through <em>economies of scale</em>, stronger <em>market/bargaining power</em>, and superior management quality.</li>
  <li><strong>More Modern Empirical Thinking (<code>wealthmanagement.com</code>, Deck 6 Slide 9):</strong> Recent empirical evidence shows a <em>weaker direct correlation</em> between raw market share and profitability. Buying market share through unsustainable price wars or excessive ad spend destroys margins, while differentiated niche players (e.g., Apple capturing the vast majority of smartphone industry profits despite smaller unit share than Android) can outperform high-share rivals.</li>
  <li><strong>Tech Entrepreneurship Synthesis (<code>casystem.com.mx</code>, Deck 6 Slide 9):</strong> Despite modern caveats, <strong>market share continues to be a critical metric in tech entrepreneurship</strong> because it signals six strategic advantages:
    <ul>
      <li><strong>Competitive strength</strong></li>
      <li><strong>Customer preference</strong></li>
      <li><strong>Revenue stability</strong></li>
      <li><strong>Brand recognition</strong></li>
      <li><strong>Ability to invest in innovation</strong></li>
      <li><strong>Long-term growth</strong> — specifically, <em>a stable <strong>Cash Cow</strong> can emerge from a tech product with strong market share</em>, funding future innovations.</li>
    </ul>
  </li>
</ol>

<h4>4. Ansoff Product-Market Growth Matrix (Deck 6 Slide 12 <code>data4.xml</code>)</h4>
<div class="diagram">                         EXISTING PRODUCTS                     NEW PRODUCTS
                 ┌───────────────────────────────────┬───────────────────────────────────┐
  EXISTING       │  1. MARKET PENETRATION            │  3. PRODUCT DEVELOPMENT           │
  MARKETS        │  • Sell more of current product   │  • Build new/next-gen products    │
                 │    to current customers           │    for existing customer base     │
                 │  • Retention, loyalty, UX fixes   │  • Cross-sell, feature expansion  │
                 │  • RISK: LOWEST                   │  • RISK: MODERATE–HIGH            │
                 ├───────────────────────────────────┼───────────────────────────────────┤
  NEW            │  2. MARKET DEVELOPMENT            │  4. DIVERSIFICATION               │
  MARKETS        │  • Take existing product into new │  • Launch brand-new product into  │
                 │    regions, segments, or channels │    a brand-new market             │
                 │  • e.g., Lagos → Abuja / Ghana    │  • Related or unrelated           │
                 │  • RISK: MODERATE                 │  • RISK: HIGHEST                  │
                 └───────────────────────────────────┴───────────────────────────────────┘</div>`
    },
    {
      h: 'Worked example 1 (simple): Mapping a Nigerian POS Startup onto the Ansoff Matrix',
      html: `<p><strong>Scenario:</strong> <em>PaySwift</em> currently runs an Android POS app for 35,000 Lagos corner shops. Evaluate four proposed growth moves using Ansoff's Matrix:</p>
<ul>
  <li><strong>Move A — Fix offline receipts &amp; add loyalty fee rebates for Lagos shops:</strong> Existing product + Existing market = <strong>Market Penetration</strong> (<em>Lowest risk</em> — defends the Cash Cow immediately).</li>
  <li><strong>Move B — Roll out the same Android POS app to corner shops in Kano, Enugu, and Accra:</strong> Existing product + New market = <strong>Market Development</strong> (<em>Moderate risk</em>).</li>
  <li><strong>Move C — Launch an automated inventory-reordering &amp; supplier-credit module for the 35,000 Lagos merchants:</strong> New product + Existing market = <strong>Product Development</strong> (<em>Moderate–High risk</em>).</li>
  <li><strong>Move D — Build an experimental blockchain supply-chain network for agricultural exporters:</strong> New product + New market = <strong>Diversification</strong> (<em>Highest risk</em> — reckless while core merchants are churning!).</li>
</ul>
<div class="ok"><strong>0.5 + 0.5 Model Takeaway:</strong> "When facing active churn among 35,000 merchants with limited cash, PaySwift should execute <strong>Market Penetration</strong> first (0.5)—fixing offline receipts and dispute speed to stop merchant churn and protect its Cash Cow before attempting riskier Product Development or Diversification (0.5)."</div>`
    },
    {
      h: 'Worked example 2 (exam level): Agritech Solutions Competitive Crisis (Feb 2026 Exam Q2, 20 marks)',
      html: `<p><strong>Scenario (Exam Q2):</strong> <em>Agritech Solutions</em> provides crop price updates and weather alerts to <strong>50,000 Nigerian farmers</strong>. A major competitor just launched a similar app with additional features, causing some farmers to switch. Agritech has a <strong>skilled technical team</strong> and <strong>strong relationships with farming cooperatives</strong>, but <strong>limited resources for risky projects</strong>.</p>
<p><strong>(a) Three types of innovation (other than Sustaining) + practical Agritech examples (9 marks — 1.5m definition + 1.5m scenario example × 3):</strong></p>
<ol class="steps">
  <li><strong>Incremental Innovation (3 mks):</strong> Gradual, low-risk refinements to existing products/workflows. <em>Agritech example:</em> Using the skilled dev team to quickly add local-language voice alerts (Hausa/Yoruba/Igbo), offline SMS fallback for low-signal farms, and cooperative bulk-input price comparisons inside the current app.</li>
  <li><strong>Disruptive Innovation (3 mks):</strong> Simpler, cheaper, more accessible solution targeting underserved/non-consumers that later challenges incumbents. <em>Agritech example:</em> Launching a zero-data USSD/WhatsApp farmer-to-buyer marketplace and micro-input credit tool for rural farmers who lack smartphones or cannot afford rivals' data-heavy apps.</li>
  <li><strong>Radical Innovation (3 mks):</strong> R&amp;D-heavy breakthrough technology creating an entirely new market. <em>Agritech example:</em> Deploying autonomous IoT soil-sensor drones combined with satellite-AI yield prediction and parametric crop insurance across Nigerian farm belts.</li>
</ol>
<p><strong>(b) Two ways the CEO can guide Agritech through innovation (4 marks — 2m each):</strong></p>
<ul>
  <li><strong>Strategic Alignment &amp; Disciplined Resource Allocation (2 mks):</strong> Protect the 50,000-farmer <strong>Cash Cow</strong> by forbidding capital-draining risky bets and focusing the skilled technical team strictly on high-ROI retention upgrades aligned with Agritech's limited budget.</li>
  <li><strong>Leveraging Cooperative Networks &amp; Empowering Innovation Teams/Champions (2 mks):</strong> Appoint an Innovation Champion to co-design and pilot rapid feature updates directly with partner farming cooperatives, ensuring changes cross the chasm to mainstream farmer utility rather than blindly copying competitor bloat.</li>
</ul>
<p><strong>(c) Recommend best innovation option with resource &amp; market justification (3 marks):</strong></p>
<div class="ok"><strong>Recommendation:</strong> <strong>Incremental Innovation</strong> (optionally paired with a low-cost USSD Disruptive pilot later). <em>Justification:</em> Agritech explicitly has <strong>limited resources for risky projects</strong>—ruling out capital-intensive Radical R&amp;D—while possessing a <strong>skilled technical team</strong> and <strong>strong cooperative ties</strong>. Incremental upgrades (local-language alerts, SMS fallback, cooperative group-buying tools) can ship rapidly at low risk, directly neutralize the competitor's extra features, and lock in cooperative trust.</div>
<p><strong>(d) Most important business goal right now — Profitability vs. Market Share (4 marks):</strong></p>
<div class="ok"><strong>Priority Goal:</strong> <strong>Protecting and Retaining Market Share (Stopping Farmer Churn)</strong>. <em>Justification:</em> While modern empirical evidence (Deck 6 Slide 9) warns against destroying margins through reckless price wars, Deck 6 Slide 9 stresses that in tech entrepreneurship market share signals <em>competitive strength, customer preference, revenue stability, brand recognition, and the foundation of a stable Cash Cow</em>. Because farmers are actively switching to the new competitor right now, losing the 50,000-farmer base and cooperative network effects would permanently destroy Agritech's long-term profitability and ability to fund future innovation.</div>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Writing "Architectural Innovation" instead of "Incremental Innovation" in Q2(a):</strong> Deck 6 Slide 10 explicitly uses <strong>Sustaining, Incremental, Disruptive, Radical</strong>. When "sustaining" is excluded, the exact remaining three are <em>Incremental, Disruptive, and Radical</em>.</li>
  <li><strong>Recommending Radical Innovation to a resource-constrained firm:</strong> Always check the scenario's capital line ("limited resources for risky projects")—Radical R&amp;D is the highest-risk, most capital-intensive option and is usually a trap recommendation unless the company has deep R&amp;D reserves.</li>
  <li><strong>Citing ONLY the 1975 HBR view on Market Share:</strong> A gold-standard answer cites the <em>evolution</em>: Buzzell et al. (1975) positive link → modern empirical nuance (buying share can hurt margins) → Deck 6 Slide 9's Tech Entrepreneurship synthesis (6 strategic signals + Cash Cow emergence).</li>
  <li><strong>Confusing Market Development with Product Development in Ansoff:</strong> <em>Market Development</em> = Existing product, New market (new region/segment). <em>Product Development</em> = New product, Existing market (new features/modules for current users).</li>
  <li><strong>Confusing Disruptive with Radical Innovation:</strong> Disruptive starts <em>simpler/cheaper/more accessible</em> for underserved segments (e.g., USSD fintech); Radical relies on <em>breakthrough frontier R&amp;D</em> redefining an entire industry (e.g., autonomous drone + satellite AI).</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>Topic I5 bridges strategy and execution across the course. It builds directly on <strong>I4 (Competitive Strategy)</strong>—where Treacy &amp; Wiersema's discipline guides whether you pursue Product Leadership (Radical/Sustaining) or Customer Intimacy (Incremental)—and uses the <strong>Five Disciplines &amp; NABC (I2)</strong> to validate whichever Ansoff growth quadrant leadership chooses. Meanwhile, <strong>I6 (Web, SILST &amp; AI)</strong> unpacks the AI Readiness challenges CEOs face when guiding AI-driven innovation, and <strong>I7 (Digital Marketing)</strong> shows how marketing actually executes <em>Market Penetration</em> and <em>Market Development</em>.</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p>Topic I5 directly governs <strong>Compulsory Q1(d) (2 marks)</strong> and the full <strong>Elective Q2 (20 marks)</strong>! Memorize: the 4 exact Innovation Types (<strong>Sustaining, Incremental, Disruptive, Radical</strong>), Adam Hayes's Market Share formula, the 3-stage Profitability vs. Market Share argument (HBR 1975 → Modern critique → 6 Tech Entrepreneurship signals + Cash Cow), Geoffrey Moore's <em>Crossing the Chasm</em>, and all 4 Ansoff Matrix quadrants with their risk order (Penetration → Market Dev → Product Dev → Diversification).</p>`
    }
  ],
  qa: [
    {
      kind: 'Exam style',
      marks: 6,
      q: 'Distinguish between Incremental, Disruptive, and Radical Innovation (Deck 6 Slide 10 / IMD), giving one Nigerian software example of each.',
      a: `<p><strong>Incremental Innovation</strong> makes small, continuous, low-risk refinements to an existing product's UX, workflows, or reliability—e.g., adding offline receipt printing and faster dispute tickets to an existing Lagos POS app (2 marks). <strong>Disruptive Innovation</strong> creates a new value network by delivering a simpler, lower-cost, more accessible solution to underserved segments or non-consumers before moving upmarket—e.g., launching a zero-hardware USSD payment link for micro-hawkers who cannot afford Android POS terminals (2 marks). <strong>Radical Innovation</strong> deploys groundbreaking, R&amp;D-intensive technology that redefines an industry and creates a new market—e.g., building a satellite-AI and IoT drone platform for automated parametric crop insurance (2 marks).</p>`
    },
    {
      kind: 'Understanding',
      q: 'How does modern empirical evidence challenge Buzzell, Gale & Sultan (HBR, 1975) on Market Share vs. Profitability, and why does Deck 6 Slide 9 say market share still matters in tech entrepreneurship?',
      a: `<p>Buzzell et al. (<em>HBR</em>, 1975) argued from the PIMS study that bigger market share directly drives higher ROI via economies of scale and market power. Modern empirical research (Deck 6 Slide 9) shows a weaker correlation because buying share through heavy discounting or ad burn can destroy margins, whereas niche differentiated firms can earn superior profits with modest unit share. Nevertheless, Deck 6 Slide 9 emphasizes that in tech entrepreneurship market share remains critical because it signals <strong>competitive strength, customer preference, revenue stability, brand recognition, ability to invest in innovation, and long-term growth</strong>—allowing a dominant tech product to evolve into a stable <strong>Cash Cow</strong>.</p>`
    },
    {
      kind: 'Understanding',
      q: 'Explain "Crossing the Chasm" and "Cash Cow" (Note 13) and how a tech CEO manages both simultaneously.',
      a: `<p><strong>Crossing the Chasm</strong> (Geoffrey Moore, cited in Note 13) describes the difficult transition a tech product must make from tech-savvy <em>Early Adopters</em>—who tolerate bugs for novelty—to pragmatic <em>Mainstream Adoption</em>, where everyday customers demand reliability, trust, and clear ROI. A <strong>Cash Cow</strong> (Note 13 &amp; Deck 6 Slide 9) is a mature, high-share product that consistently generates strong cash flow ("gives a lot of money"). A skilled tech CEO protects the Cash Cow's reliability and customer retention so its steady profits fund new innovations and give emerging products the runway needed to cross the chasm.</p>`
    },
    {
      kind: 'Application',
      q: 'A Nigerian EdTech company has 20,000 JAMB-prep subscribers in Lagos. Using Ansoff\'s Matrix, classify: (a) launching WAEC-prep for the same students, (b) marketing the existing JAMB app in Ghana/Sierra Leone, and (c) starting a logistics courier app.',
      a: `<p>(a) Launching WAEC-prep for the same Nigerian student segment is <strong>Product Development</strong> (New product in an Existing market — Moderate–High risk). (b) Taking the existing exam-prep platform into Ghana and Sierra Leone is <strong>Market Development</strong> (Existing product in a New market — Moderate risk). (c) Starting an unrelated logistics courier app is <strong>Diversification</strong> (New product in a New market — Highest risk). The lowest-risk baseline option—<strong>Market Penetration</strong>—would be improving retention and referrals among current Lagos JAMB candidates first.</p>`
    },
    {
      kind: 'Application',
      q: 'A startup generates ₦180 million in annual revenue in a Nigerian digital-invoicing industry worth ₦2.4 billion. Calculate its market share using Adam Hayes\'s formula and explain one strategic limitation of relying on this figure alone.',
      a: `<p>Using Adam Hayes's (Investopedia) formula: <code>Market Share = (₦180,000,000 ÷ ₦2,400,000,000) × 100 = 7.5%</code>. While 7.5% shows meaningful early traction, relying on raw market share alone is risky because it hides <em>profitability and unit economics</em>—as modern empirical studies (Deck 6 Slide 9) warn, a firm could capture 7.5% share by subsidizing free plans at a massive loss, whereas a rival with 4% share in high-margin enterprise accounts could be far healthier financially.</p>`
    },
    {
      kind: 'Tricky',
      q: 'When a competitor launches a 6-month zero-fee promo attacking your 35,000-merchant POS Cash Cow, should you defend market share by matching zero fees? Explain using I4 and I5 together.',
      a: `<p>No—you should prioritize <strong>defending Market Share / merchant retention</strong> (I5: protecting the 35,000-merchant Cash Cow and network stability), but <em>NOT</em> by starting a suicidal price war! Deck 4 Slide 7 (I4) warns that fighting purely on Cost Leadership destroys margins when a well-funded rival undercuts you, and Deck 6 Slide 9 warns that buying share at a loss erodes profitability. Instead, execute <strong>Ansoff Market Penetration + Incremental Innovation</strong>: rapidly fix high-pain friction (offline receipts, faster dispute resolution, reliable support) so merchants stay for superior dependability rather than chasing temporary zero-fee promos.</p>`
    }
  ]
},
{
  id: 'I6',
  title: 'Web 101, Media Capacity (SILST), AI Paradigms & Organizational AI Readiness',
  short: 'Web, SILST & AI',
  meta: 'Weeks 7 & 12 · Deck 6 (Slides 6 & 11) · Note 12 · Onobhayedo (2021 CAIS) & Onobhayedo et al. (2026 JCIS)',
  difficulty: 3,
  exam: 'Lecturer\'s Own Research — High-Yield Distinctions',
  sections: [
    {
      kind: 'idea',
      html: `This topic brings together <strong>Dr. Pius Onobhayedo's own published research</strong> and technical foundations: <strong>Web 101</strong> (Internet vs. WWW, ARPANET, NSFNET, Kleinrock, Berners-Lee), his unified <strong>SILST</strong> media-capacity theory (<strong>Sensibility, Interactivity, and Logistical Support Theory</strong>, <em>CAIS</em> 2021), the architectural divide between deterministic <strong>GOFAI</strong> and non-deterministic <strong>Generative AI/LLMs</strong>, and his <strong>2026 JCIS</strong> paper's <strong>9 Organizational AI Adoption Challenges</strong> and <strong>OAAD</strong> artifact.`
    },
    {
      h: 'Why it exists',
      html: `<p>Every university examiner loves testing frameworks they personally authored or placed on the Required Readings list—and two of the five Required Readings in <code>0 - Innovation and New Technologies.docx</code> are Dr. Onobhayedo's own peer-reviewed papers (2021 <em>CAIS</em> on SILST; 2026 <em>JCIS</em> on Organizational AI Adoption). Practically, software engineers must understand <em>why</em> digital media evolved from static Web 1.0 brochures to interactive Web 2.0/3.0 platforms (SILST), <em>why</em> Generative AI introduces fundamentally different reliability risks than traditional rule-based software (GOFAI vs. LLMs), and <em>why</em> enterprise AI initiatives fail without structured Organizational AI Readiness.</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Compare a printed campus noticeboard to a modern mobile university portal using <strong>SILST</strong>. The printed board shows only static text/posters (limited <strong>Sensibility</strong>), lets nobody comment or reply (zero <strong>Interactivity</strong>), and forces you to walk physically to the faculty hallway to read it (poor <strong>Logistical Support</strong>). A modern mobile portal delivers text, audio, and video (rich Sensibility), instant live chat and polls (high Interactivity), and searchable 24/7 cloud access from anywhere on your phone (high Logistical Support). Similarly, compare a deterministic traffic light timed by explicit rules (<strong>GOFAI</strong>) to an LLM predicting the next plausible sentence from billions of examples (<strong>GenAI</strong>): the traffic light behaves predictably under fixed logic, whereas the LLM is probabilistic and needs guardrails so it never hallucinates dangerous instructions.</p>`
    },
    {
      kind: 'def',
      h: 'Core Definitions: Web 101, SILST (2021), GOFAI vs GenAI & AI Readiness (2026)',
      html: `<ul>
  <li><strong>Internet vs. World Wide Web (Note 12):</strong> The <strong>Internet</strong> is the global <em>network of networks</em> (physical/protocol infrastructure). The <strong>Web (WWW)</strong> is a <em>system for publishing and accessing interlinked documents</em> running on top of the Internet.</li>
  <li><strong>Key Web 101 Pioneers &amp; Protocols (Note 12):</strong> 1960s <strong>ARPANET</strong> (US military/university prelude); <strong>1983 NSFNET</strong> (National Science Foundation backbone—foundation of the modern Internet); <strong>Leonard Kleinrock</strong> (packet switching pioneer); <strong>1989 CERN (Switzerland)</strong> — <strong>Sir Tim Berners-Lee</strong> built the first web server and invented <strong>HTTP</strong>, <strong>HTML</strong>, and <strong>URL/URI</strong>; core email protocols: <strong>SMTP</strong> (sending), <strong>POP3</strong> &amp; <strong>IMAP</strong> (retrieving/syncing).</li>
  <li><strong>SILST — Sensibility, Interactivity, and Logistical Support Theory (Onobhayedo, 2021, <em>CAIS</em> Vol. 48, Art. 36 — Required Reading 4):</strong> A unified framework characterizing digital media capacity across three complementary dimensions—replacing fragmented legacy theories (Media Richness Theory, Social Presence Theory) and vague buzzwords (<em>multimedia, hypermedia, social media, cloud computing</em>):
    <ol>
      <li><strong>Sensibility Support (SST):</strong> Perceptibility across human sensory channels (text, graphics, audio, video, AR/VR).</li>
      <li><strong>Interactivity Support (IST):</strong> Capacity for timely two-way/multi-way feedback, responsiveness, and user participation.</li>
      <li><strong>Logistical Support (LST):</strong> Spatial, temporal, structural, and accessibility mechanisms (hypertextuality, navigation, search, storage, ubiquity, mobile/cloud reach).</li>
    </ol>
  </li>
  <li><strong>GOFAI vs. Generative AI / LLMs (Deck 6 Slide 6):</strong>
    <ul>
      <li><strong>Good Old-Fashioned AI (GOFAI):</strong> <em>Deterministic by construction</em>; handles uncertainty deterministically via <strong>Fuzzy logic</strong> (vagueness / degree of truth), <strong>Non-monotonic logic</strong> (incomplete knowledge—tentative default conclusions adjusted as new data arrives), and <strong>Possibility theory</strong> (graded confidence).</li>
      <li><strong>Generative AI / LLMs:</strong> Heavy data influence (estimating probabilities from massive corpora), Deep Learning algorithms, and <em>non-deterministic by design</em> → therefore requires strict <strong>policy and ethical guardrails</strong>.</li>
    </ul>
  </li>
  <li><strong>Organizational AI Readiness (Onobhayedo, Cardon &amp; Oamen, 2026, <em>JCIS</em> — Required Reading 5):</strong> <em>"The organization's capacity and disposition to deploy and use AI technology tools in ethical, responsible, and accountable ways that add value to the organization."</em></li>
  <li><strong>OAAD (Onobhayedo et al., 2026):</strong> <strong>Organizational AI Adoption Dashboard</strong> — the Design Science Research (DSR) artifact proposed for structured ERP/AI integration, readiness monitoring, and impact assessment.</li>
</ul>`
    },
    {
      h: 'How it works: SILST Mapping of Web History, AI Evolution & the 9 AI Adoption Challenges',
      html: `<h4>1. Web 101 Timeline &amp; Protocol Stack (Note 12)</h4>
<div class="diagram">  1960s: ARPANET (US DoD/Universities) + Leonard Kleinrock (Packet Switching)
     │
  1983:  NSFNET (National Science Foundation backbone — foundation of the Internet)
     │
  1989:  CERN (Switzerland) — Sir Tim Berners-Lee invents WWW: HTTP + HTML + URL/URI
     │   (Alongside Email Protocols: SMTP [send], POP3 [download], IMAP [sync])
     ▼
  Web 1.0 (Static Read-Only)  ──►  Web 2.0 (Social / Mobile / Cloud)  ──►  Web 3.0 (AR/VR/IoT + AI + Blockchain)</div>

<h4>2. How SILST Explains Web Evolution &amp; Digital Media Capacity (Onobhayedo, 2021 CAIS)</h4>
<p>Instead of chasing marketing buzzwords ("multimedia", "hypermedia", "social media", "cloud"), Dr. Onobhayedo's SILST evaluates <em>any</em> digital platform systematically along its three capacity axes:</p>
<div class="tablewrap"><table>
  <thead><tr><th>Web Era</th><th>Sensibility Support (SST)</th><th>Interactivity Support (IST)</th><th>Logistical Support (LST)</th></tr></thead>
  <tbody>
    <tr><td><strong>Web 1.0</strong> (Static Brochureware)</td><td>Basic text &amp; static images.</td><td>Minimal (one-way publishing, basic forms/email).</td><td>Desktop browser hyperlinks (HTML/HTTP/URLs); tethered access.</td></tr>
    <tr><td><strong>Web 2.0</strong> (Interactive / Social / Cloud)</td><td>Rich audio, HD video, livestreams, dynamic UI.</td><td>High two-way &amp; many-to-many (comments, chats, UGC, live feeds).</td><td>Mobile ubiquity, cloud storage, instant search, API ecosystems.</td></tr>
    <tr><td><strong>Web 3.0</strong> (Intelligent / Immersive)</td><td>Immersive AR/VR, spatial &amp; multimodal sensory interfaces.</td><td>Autonomous AI-mediated &amp; IoT context-aware interactivity.</td><td>Decentralized/blockchain verification, edge-to-cloud ubiquity.</td></tr>
  </tbody>
</table></div>
<p><strong>Why SILST matters for Innovation &amp; Marketing:</strong> When diagnosing why a platform like <em>The Craft Network</em> (Exam Q4) only holds visitors for 2 minutes, SILST pinpoints exact design gaps: low <em>Sensibility</em> (flat product photos instead of artisan craft videos), low <em>Interactivity</em> (no live chat, Q&amp;A, or buyer reviews), and poor <em>Logistical Support</em> (clumsy filtering or slow mobile loading).</p>

<h4>3. AI Evolution &amp; Architectural Contrast: GOFAI vs. Generative AI (Deck 6 Slide 6)</h4>
<p>Deck 6 Slide 6 opens with the seriousness of <em>"Cognitive Tasks by Machines — Analogy of what Brain is to Life"</em> and traces the progression: <strong>Good Old-Fashioned AI (GOFAI) → Machine Learning → Deep Learning → Generative AI / LLMs</strong>.</p>
<div class="tablewrap"><table>
  <thead><tr><th>Dimension</th><th>Good Old-Fashioned AI (GOFAI)</th><th>Generative AI / LLMs</th></tr></thead>
  <tbody>
    <tr><td><strong>Core Nature</strong></td><td><strong>Deterministic by construction</strong> (explicit symbolic rules &amp; formal logic).</td><td><strong>Non-deterministic by design</strong> (probabilistic next-token / distribution sampling).</td></tr>
    <tr><td><strong>Handling Uncertainty</strong></td><td>Deterministic uncertainty tools: <strong>Fuzzy logic</strong> (degree of truth/vagueness), <strong>Non-monotonic logic</strong> (tentative default conclusions revised as new facts arrive), and <strong>Possibility theory</strong> (graded confidence).</td><td>Heavy data influence — estimating statistical probabilities via deep learning weights across massive training datasets.</td></tr>
    <tr><td><strong>Key Risk &amp; Governance Need</strong></td><td>Brittle outside coded rules; hard to scale to unstructured open-world tasks.</td><td>Hallucinations, opaque reasoning, dataset copyright/bias risks → demands strict <strong>policy and ethical guardrails</strong> (<em>Magnifica Humanitatis</em>, Topic I8).</td></tr>
  </tbody>
</table></div>

<h4>4. The 9 Organizational AI Adoption Challenges (Onobhayedo, Cardon &amp; Oamen, 2026, <em>JCIS</em>)</h4>
<p>Using Design Science Research (DSR), Dr. Onobhayedo and co-authors identified <strong>nine interlocking barriers</strong> explaining why organizations struggle to adopt AI responsibly—and proposed the <strong>Organizational AI Adoption Dashboard (OAAD)</strong> to govern ERP/AI integration and impact:</p>
<ol class="steps">
  <li><strong>Weak or non-existent AI strategy</strong> (ad-hoc hype projects disconnected from business goals).</li>
  <li><strong>Poor data readiness &amp; privacy concerns</strong> (siloed, unclean data and NDPA/compliance exposure).</li>
  <li><strong>Inadequate integration with legacy stack / ERP</strong> (AI tools bolted on without workflow connectivity).</li>
  <li><strong>Inadequate human knowledge, skills &amp; attitudes</strong> (talent gaps, fear of displacement, low AI literacy).</li>
  <li><strong>Scalable &amp; secure infrastructure deficits</strong> (compute, bandwidth, cloud security gaps—especially acute in emerging markets).</li>
  <li><strong>Ethical governance deficits</strong> (algorithmic bias, opacity/lack of explainability).</li>
  <li><strong>Regulatory framework lag</strong> (rapidly evolving AI/data laws outpacing internal compliance).</li>
  <li><strong>Responsibility &amp; accountability ambiguity</strong> (unclear who owns errors when an AI system harms a user).</li>
  <li><strong>Reliability &amp; hallucination concerns</strong> (non-deterministic LLM errors eroding stakeholder trust).</li>
</ol>`
    },
    {
      h: 'Worked example 1 (simple): Auditing a Nigerian E-Learning Platform Using SILST',
      html: `<p><strong>Scenario:</strong> A Nigerian university uploads plain scanned PDF lecture notes to a basic password-protected web folder. Students complain it is boring, hard to search on mobile phones, and offers no way to ask lecturers questions.</p>
<p><strong>SILST Audit (Onobhayedo, 2021 CAIS):</strong></p>
<ul>
  <li><strong>Sensibility Support (SST):</strong> <em>Weak</em> — static scanned text only; add short voice summaries, annotated diagrams, and low-bitrate explainer clips.</li>
  <li><strong>Interactivity Support (IST):</strong> <em>Zero</em> — one-way PDF upload; add threaded Q&amp;A forums, self-check quizzes, and instant lecturer feedback polls.</li>
  <li><strong>Logistical Support (LST):</strong> <em>Poor</em> — unsearchable PDFs requiring desktop zoom; convert to mobile-responsive hyperlinked HTML with offline caching and full-text search.</li>
</ul>
<div class="ok"><strong>0.5 + 0.5 Model Sentence:</strong> "Under Onobhayedo's <strong>SILST framework</strong> (0.5), converting static PDFs into mobile-cached hyperlinked pages improves <strong>Logistical Support</strong>, adding audio/diagrams upgrades <strong>Sensibility Support</strong>, and embedding Q&amp;A quizzes adds <strong>Interactivity Support</strong> (0.5)."</div>`
    },
    {
      h: 'Worked example 2 (exam level): Diagnosing a Failed Bank AI Chatbot Using GOFAI/GenAI & Onobhayedo et al. (2026)',
      html: `<p><strong>Scenario:</strong> A Lagos commercial bank rushes to deploy a Generative AI customer-support chatbot inside its mobile app without connecting it to the core banking ERP or training support staff. Within two weeks, the bot invents fake loan interest rates, gives contradictory answers to the same customer twice, leaks another customer's account tier from messy training logs, and nobody knows whether IT or Customer Service is liable.</p>
<p><strong>Step 1 — Explain the Architectural Root Cause (Deck 6 Slide 6):</strong> Unlike deterministic <strong>GOFAI</strong> systems (which enforce fixed rules or deterministic fuzzy/non-monotonic logic), <strong>Generative AI / LLMs</strong> are <em>non-deterministic by design</em>—estimating token probabilities from data. Deploying an unguarded LLM on regulated financial quotes without policy guardrails directly explains the contradictory answers and fabricated interest rates.</p>
<p><strong>Step 2 — Map Failures to Onobhayedo et al. (2026) 9 AI Adoption Challenges &amp; OAAD:</strong></p>
<ol class="steps">
  <li><strong>Reliability / hallucination concerns (#9):</strong> Fabricating fake loan rates because probabilistic outputs lack rule-based verification or RAG grounding.</li>
  <li><strong>Inadequate integration with legacy stack / ERP (#3):</strong> Chatbot disconnected from live core-banking rate tables.</li>
  <li><strong>Poor data readiness &amp; privacy concerns (#2):</strong> Unsanitized logs leaking customer tier data (also an NDPA 2023 risk).</li>
  <li><strong>Responsibility &amp; accountability ambiguity (#8) + Human skills/attitudes (#4):</strong> Neither IT nor Customer Service owns chatbot errors, and staff were never trained on human-in-the-loop escalation.</li>
</ol>
<div class="ok"><strong>Prescription (OAAD + AI Readiness):</strong> Pause autonomous rate quoting; implement Onobhayedo et al.'s (2026) <strong>Organizational AI Adoption Dashboard (OAAD)</strong> to track data readiness, integrate live ERP rate APIs, add deterministic rule guardrails for financial numbers, define clear human accountability, and measure Organizational AI Readiness before scaling.</div>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Guessing what SILST stands for:</strong> Never invent a random acronym! <strong>SILST</strong> = <strong>Sensibility, Interactivity, and Logistical Support Theory</strong> (Onobhayedo, 2021, <em>CAIS</em> Vol. 48, Art. 36).</li>
  <li><strong>Equating the Internet with the World Wide Web (Note 12):</strong> The Internet (ARPANET → 1983 NSFNET) is the global network of networks; the Web (Sir Tim Berners-Lee, 1989 CERN: HTTP, HTML, URL/URI) is a document-publishing system running <em>on</em> the Internet. Email (SMTP/POP3/IMAP) uses the Internet without being the Web.</li>
  <li><strong>Claiming GOFAI cannot handle uncertainty at all:</strong> Deck 6 Slide 6 specifically notes GOFAI <em>does</em> handle uncertainty—in <strong>deterministic ways</strong> via <em>fuzzy logic</em>, <em>non-monotonic logic</em>, and <em>possibility theory</em>.</li>
  <li><strong>Assuming LLMs are deterministic like traditional code:</strong> LLMs are <em>non-deterministic by design</em>, which is precisely why Deck 6 Slide 6 stresses mandatory policy and ethical guardrails.</li>
  <li><strong>Treating AI Adoption as purely a coding problem:</strong> Onobhayedo et al. (2026) prove that organizational readiness spans strategy, data privacy, legacy ERP integration, human skills/attitudes, ethics, regulation, and accountability—not just model accuracy.</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>Topic I6 provides the technical and research backbone for both <strong>I7 (Digital Marketing)</strong> and <strong>I8 (Legal &amp; Responsible AI)</strong>. SILST's three media-capacity dimensions explain <em>how</em> digital platforms win in the <em>Attention Economy</em> and execute <em>Converged Media</em> and <em>Experiential Marketing</em> in I7. Meanwhile, Deck 6 Slide 6's non-deterministic GenAI risks and Onobhayedo et al.'s (2026) ethical/regulatory adoption challenges lead straight into <strong>I8's</strong> <em>Magnifica Humanitatis</em> guardrails, NDPA 2023 privacy rules, and <em>Bartz v. Anthropic</em> training-data law.</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p>Because SILST (2021) and Organizational AI Adoption (2026) are <strong>Dr. Onobhayedo's own published papers</strong> listed as Required Readings 4 and 5, knowing them accurately sets you miles apart from students who only skim slides. Memorize: Internet vs. Web, ARPANET / 1983 NSFNET / Kleinrock / Berners-Lee (1989 CERN: HTTP, HTML, URL/URI) / SMTP-POP3-IMAP; <strong>SILST</strong> (Sensibility, Interactivity, Logistical Support); <strong>GOFAI</strong> (deterministic: fuzzy logic, non-monotonic logic, possibility theory) vs. <strong>GenAI/LLMs</strong> (non-deterministic → guardrails); and at least 5–6 of the <strong>9 AI Adoption Challenges + OAAD</strong>.</p>`
    }
  ],
  qa: [
    {
      kind: 'Understanding',
      q: 'Distinguish the Internet from the World Wide Web, and state the exact historical roles of ARPANET, NSFNET (1983), Leonard Kleinrock, and Sir Tim Berners-Lee (Note 12).',
      a: `<p>The <strong>Internet</strong> is the global network of interconnected networks, whereas the <strong>World Wide Web (WWW)</strong> is a system for publishing and accessing hyperlinked documents over the Internet (Note 12). Historically, <strong>ARPANET</strong> (1960s) was the US military/university prelude; <strong>Leonard Kleinrock</strong> pioneered packet switching; <strong>NSFNET (1983)</strong> established the National Science Foundation backbone forming the foundation of the modern Internet; and in <strong>1989 at CERN (Switzerland)</strong>, <strong>Sir Tim Berners-Lee</strong> created the first web server and invented <strong>HTTP, HTML, and URL/URI</strong>. Email protocols (<strong>SMTP, POP3, IMAP</strong>) run on the Internet independently of the Web.</p>`
    },
    {
      kind: 'Exam style',
      marks: 4,
      q: 'Expand SILST (Onobhayedo, 2021, CAIS), explain why the author proposed it, and define each of its three dimensions.',
      a: `<p><strong>SILST</strong> stands for <strong>Sensibility, Interactivity, and Logistical Support Theory</strong> (Onobhayedo, 2021, <em>CAIS</em> Vol. 48, Art. 36) (1 mark). Dr. Onobhayedo proposed it to unify fragmented legacy frameworks (such as Media Richness Theory and Social Presence Theory) and replace imprecise tech buzzwords like "multimedia," "hypermedia," and "social media" with measurable capacity dimensions (1 mark). Its three dimensions are: (1) <strong>Sensibility Support (SST)</strong>—perceptibility across human senses (text, images, audio, video); (2) <strong>Interactivity Support (IST)</strong>—timely two-way/multi-way responsiveness and engagement; and (3) <strong>Logistical Support (LST)</strong>—spatial, temporal, structural, and accessibility mechanisms like hypertext navigation, search, and mobile/cloud ubiquity (2 marks).</p>`
    },
    {
      kind: 'Understanding',
      q: 'How does Good Old-Fashioned AI (GOFAI) handle uncertainty, and why do Generative AI / LLMs pose a fundamentally different governance challenge (Deck 6 Slide 6)?',
      a: `<p>Deck 6 Slide 6 explains that <strong>GOFAI</strong> is <em>deterministic by construction</em>, yet still handles uncertainty deterministically using three formal tools: <strong>fuzzy logic</strong> (vagueness / degree of truth), <strong>non-monotonic logic</strong> (incomplete knowledge via tentative defaults revised when new facts arrive), and <strong>possibility theory</strong> (graded confidence). By contrast, <strong>Generative AI / LLMs</strong> rely on massive training data and deep learning to estimate probabilities, making them <em>non-deterministic by design</em>. Because the same prompt can yield varied or hallucinated outputs, LLMs require strict policy and ethical guardrails rather than relying on deterministic code assumptions.</p>`
    },
    {
      kind: 'Application',
      q: 'Define "Organizational AI Readiness" (Onobhayedo, Cardon & Oamen, 2026) and identify four of their nine AI Adoption Challenges that a Nigerian hospital would face when deploying an AI triage tool.',
      a: `<p>Onobhayedo et al. (2026, <em>JCIS</em>) define <strong>Organizational AI Readiness</strong> as <em>"the organization's capacity and disposition to deploy and use AI technology tools in ethical, responsible, and accountable ways that add value to the organization."</em> Four challenges a Nigerian hospital would face include: (1) <strong>Poor data readiness &amp; privacy concerns</strong> (fragmented paper/EMR patient records and NDPA 2023 health-data compliance); (2) <strong>Inadequate integration with legacy stack/ERP</strong> (disconnect from existing hospital billing/pharmacy software); (3) <strong>Inadequate human knowledge, skills &amp; attitudes</strong> (nurses/doctors lacking AI literacy or distrusting automated triage); and (4) <strong>Responsibility &amp; accountability ambiguity</strong> plus <strong>reliability/hallucination risks</strong> if an AI misclassifies an emergency patient.</p>`
    },
    {
      kind: 'Application',
      q: 'What is the OAAD proposed by Onobhayedo et al. (2026), and how does it help a CEO manage AI adoption?',
      a: `<p>The <strong>OAAD (Organizational AI Adoption Dashboard)</strong> is the Design Science Research artifact proposed in Onobhayedo, Cardon &amp; Oamen (2026) to help enterprises move from ad-hoc AI experiments to structured, accountable integration. It gives leadership a unified view of ERP/legacy-system integration, data readiness, security/infrastructure posture, staff training, ethical/regulatory compliance, and business impact—preventing organizations from deploying unmonitored AI tools that fail or create legal liability.</p>`
    },
    {
      kind: 'Tricky',
      q: 'Using SILST, explain why an artisan marketplace with gorgeous product photos can still suffer a 2-minute average bounce rate.',
      a: `<p>Under Onobhayedo's (2021) <strong>SILST</strong> framework, high visual polish only addresses one narrow slice of <strong>Sensibility Support (SST)</strong>. If the marketplace lacks rich storytelling video (fuller SST), offers no buyer-artisan chat, Q&amp;A, or verified review loops (weak <strong>Interactivity Support — IST</strong>), and suffers slow mobile loading, clunky search filters, or high data usage on Nigerian networks (weak <strong>Logistical Support — LST</strong>), visitors cannot engage meaningfully and bounce within 2 minutes. Upgrading all three SILST dimensions together is required to convert browsers into buyers.</p>`
    }
  ]
}
]);

/* 50-sen322-13-topics-d.js */
addTopics('sen322', [
{
  id: 'I7',
  title: 'Digital Marketing Strategy, 7 Customer Conditions, 4Cs, OVP, Converged Media, AIDA Metrics & Experiential Marketing',
  short: 'Digital Marketing',
  meta: 'Deck 7 (42 Slides: 7 - Marketing.pptx) · Notes 14–15 · Kotler & Levy / Caddel / Simon / Jobber & Fahy / Schmitt · Exam Q1(e–f) & Q4',
  difficulty: 3,
  exam: 'CRITICAL — 26 Marks in Feb 2026 (Q1e–f & Q4) · Newly Uploaded 42-Slide Deck 7',
  sections: [
    {
      kind: 'idea',
      html: `<strong>Marketing is not exclusive to a Department</strong> (Kotler &amp; Levy, 1969) and is <strong>"a build-up to sales"</strong> (Note 14) — engineers and founders must <em>"write with marketing intent"</em> and <strong>think strategically before creating content</strong>. Deck 7's 4-stage Digital Marketing Process — <strong>1. Think → 2. Create → 3. Engage → 4. Optimise</strong> — turns the <strong>7 conditions of the digital customer</strong> (especially the <strong>Attention Economy</strong> and <strong>Herbert Simon's Bounded Rationality</strong>) into measurable conversions using <strong>Model 1 (Jobber &amp; Fahy's 4Cs + OVP)</strong>, <strong>Model 2 (Converged Media + its 3 overlap zones)</strong>, the <strong>AIDA × Paid/Owned/Earned Metrics Matrix</strong>, and <strong>Experiential Marketing</strong>.`
    },
    {
      h: 'Why it exists (and why Deck 7 carries huge exam weight)',
      html: `<p>As Dr. Pius emphasizes, his lecture slides are intentionally bare "talk points" — yet examiners expect you to <strong>explain the underlying theory, theorise across frameworks, and apply every concept rigorously to Nigerian startup cases</strong>. Deck 7 (<em>7 - Marketing.pptx</em>, 42 slides by Anjola Olowokere &amp; Pius Onobhayedo) directly governs <strong>26 out of 65 marks</strong> on the Feb 2026 examination (Compulsory Q1e–f = 6 marks; Elective Q4 = 20 marks)!</p>
<p>A technically brilliant app or visually sleek website — like <em>Brighter Ideas</em> (500 downloads in 6 months) or <em>The Craft Network</em> (only 100 of 1,000 artisans selling; 2-minute average visit) — collapses commercially when builders skip <strong>Think</strong> (understanding customer conditions and crafting a crisp OVP) and jump straight to random posts or ads without <strong>Engage</strong> discipline or <strong>Optimise</strong> measurement.</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Launching a startup website without Deck 7's 4-stage process is like printing flyers before deciding who your buyers are (skipping <strong>Think</strong>), opening a beautiful artisan shop down an unmarked Lekki lane with zero price tags or trust proof (weak <strong>Create</strong> + broken <strong>4Cs / OVP</strong>), shouting on only one street corner (siloed <strong>Engage</strong> instead of <strong>Converged Media</strong>), and never counting how many people walked in versus bought (zero <strong>Optimise</strong>). Winning digital marketing follows <strong>Think → Create → Engage → Optimise</strong> continuously, respecting that every shopper's attention is scarce and cognitively bounded.</p>`
    },
    {
      kind: 'def',
      h: 'Verbatim Definitions & Core Frameworks from Deck 7 (Slides 2–31) & Notes 14–15',
      html: `<ul>
  <li><strong>Marketing (Kotler &amp; Levy, 1969, <em>Journal of Marketing</em> 33(1):10–15 — Deck 7 Slide 2):</strong> <em>"Marketing is that function of the organization that can keep in constant touch with the organisation's consumers, read their needs, develop products that meet these needs, and build a programme of communications to express the organisation's purposes."</em> Key corollary: <strong>"Marketing is not exclusive to a Department"</strong> (every developer, designer, and founder writes with marketing intent).</li>
  <li><strong>Marketing vs. Advertising vs. Sales &amp; Brand Triad (Note 14):</strong> <em>"Marketing is a build-up to sales"</em>; advertising is only one part of marketing. <strong>Brand Identity</strong> = how the company defines itself; <strong>Brand Image (Elicited)</strong> = how customers actually perceive it; <strong>Brand Equity (Potential)</strong> = accumulated commercial value and trust.</li>
  <li><strong>Digital Strategy &amp; Digital Marketing Strategy (Caddel, 2013 — Deck 7 Slide 11):</strong> <em>"A digital strategy is a plan to accomplish something with the benefit of digital tools."</em> Therefore, a <strong>Digital Marketing Strategy</strong> is <em>a plan to accomplish marketing, with the benefit of digital tools, keeping in mind the conditions of the digital customer</em>.</li>
  <li><strong>The 4-Stage Digital Marketing Process (Deck 7 Slides 4–9 — Exam Q1e):</strong>
    <ol>
      <li><strong>1. Think:</strong> Think strategically (understand the 7 conditions of the digital customer; choose models — 4Cs/OVP &amp; Converged Media — <em>before</em> creating content).</li>
      <li><strong>2. Create:</strong> Create valuable digital marketing assets (Web &amp; Mobile design/development, <em>"Content, Content, Content!!!"</em>, Writing for the Web, Multimedia, Landing pages, Blogs, Videos in content repositories).</li>
      <li><strong>3. Engage:</strong> Engage the audience using different digital channels (Website, Search engines, Social media, Email, Affiliates, Mobile engagement, Web PR, Online Reputation Management, CRM).</li>
      <li><strong>4. Optimise:</strong> Analyse, measure performance, and optimise conversions in the digital space (aligning <strong>AIDA</strong> stages and marketing objectives with Paid, Owned, and Earned metrics).</li>
    </ol>
  </li>
  <li><strong>Model 1 — Jobber &amp; Fahy's (2009) 4Cs of Marketing Communication (Deck 7 Slide 21; Note 15 — Exam Q4a = 8 mks):</strong> Useful for developing your OVP:
    <ol>
      <li><strong>Clarity:</strong> <em>"A clear idea and a simple message."</em></li>
      <li><strong>Credibility:</strong> <em>"The idea must be credible in your customer's mind."</em></li>
      <li><strong>Consistency:</strong> <em>"A consistent message to break through the myriad of communications."</em></li>
      <li><strong>Competitiveness:</strong> <em>"The idea needs a competitive edge."</em></li>
    </ol>
  </li>
  <li><strong>Online Value Proposition — OVP (SmartInsights — Deck 7 Slides 22–24 — Exam Q4d):</strong> <em>"An online value proposition is closely tied to your brand positioning which answers questions like: Who are we? What do we offer? Which markets do we serve? What makes us different?"</em> Not merely a focus on selling — <strong>OVP = Brand Adding Value to Customer</strong> across 5 ways (<em>Help me do my job; Help me develop or learn; Help me look good; Entertain me; Help me select and use products</em>) and determines whether customers will <strong>(1) click, (2) return, (3) register, (4) buy</strong>.</li>
  <li><strong>Herbert Simon's Bounded Rationality &amp; Attention Economy (Deck 7 Slides 18–19 — Exam Q4c):</strong> Because digital customers face multiple information sources, <strong>attention — NOT information — is the scarce commodity</strong> (an <em>attention economy</em> demanding an exchange of attention for value or customers are lost). Under <strong>Herbert Simon's Bounded Rationality</strong>, individual rationality is limited by <em>(i) the information they have, (ii) the cognitive limitations of their minds, and (iii) the finite amount of time they have to make a decision</em> — explaining why appearing among the <strong>first set of search results</strong> is decisive.</li>
  <li><strong>Model 2 — Converged Media Strategy (Deck 7 Slides 25–27 — Exam Q4b):</strong> Integrates <strong>Owned Media</strong> (brand/corporate website &amp; value-driven content), <strong>Paid Media</strong> (traditional adverts), and <strong>Earned Media</strong> (organic UGC &amp; press coverage) <em>together with their three overlap zones</em>: <strong>Promoted Content</strong> (Paid + Owned), <strong>Sponsored Customer/User</strong> (Paid + Earned), and <strong>Organically Generated Media around Owned Media</strong> (Owned + Earned).</li>
</ul>`
    },
    {
      h: 'How it works: Deep Theory Behind Every Deck 7 Slide (So You Can Theorise in the Exam)',
      html: `<h4>1. The Seven Conditions of the Digital Customer (Deck 7 Slides 12–20)</h4>
<p>To theorise well for Dr. Pius, never just list a tactic — always tie it back to <em>which condition of the digital customer</em> makes that tactic necessary:</p>
<div class="tablewrap"><table>
  <thead><tr><th>#</th><th>Condition (Deck 7 Slides 12–20)</th><th>Deep Theoretical Meaning &amp; Marketing Implication</th></tr></thead>
  <tbody>
    <tr><td><strong>1</strong></td><td><strong>Empowered to be a Prosumer</strong></td><td>Customers are simultaneously <em>producers and consumers</em> (writing reviews, filming TikTok unboxings, rating artisans). Brands no longer hold a monologue monopoly — bad experiences broadcast instantly, while delighted prosumers become free Earned Media engines.</td></tr>
    <tr><td><strong>2</strong></td><td><strong>Enjoys Device Convergence</strong></td><td><strong>Services, Tools, Devices, and Formats</strong> converge onto single screens (a smartphone is simultaneously a bank, TV, storefront, GPS, and messaging hub). Digital assets must be cross-format and seamless across web and mobile.</td></tr>
    <tr><td><strong>3</strong></td><td><strong>Is Mobile</strong></td><td>On-the-go usage shrinks patience and screen real estate (especially critical in mobile-first, high-data-cost Nigeria). Slow pages or bloated forms trigger immediate abandonment.</td></tr>
    <tr><td><strong>4</strong></td><td><strong>Uses the Web from 3 Dimensions</strong></td><td>(a) <strong>Web of Knowledge</strong> (Slide 14–15: DSS, Big Data, Collective Intelligence, UGC with lowered entry barriers, <strong>Logistical/Organizational Media</strong> that points seekers to relevant info → drives the need for <strong>SEO</strong>); (b) <strong>Web of People</strong> (Slide 16: Social Media heart — networking tools, explicit/strong <strong>social presence awareness</strong>, social graphs like Facebook, Twitter/X, LinkedIn → drives the need for <strong>SMO</strong>); (c) <strong>Web of Services</strong> (Slide 17: <strong>XaaS = Anything as a Service</strong> — Web content as Sales Offerings, Entertainment, Infrastructure, Tools, News).</td></tr>
    <tr><td><strong>5</strong></td><td><strong>Attention Economy &amp; Bounded Rationality</strong></td><td>Information is abundant; <strong>attention is scarce</strong>. Because of <strong>Herbert Simon's Bounded Rationality</strong> (limited info, limited cognitive bandwidth, finite time), users satisfice instead of checking page 5 of Google — forcing brands to trade clear value for attention immediately and rank at the top of search.</td></tr>
    <tr><td><strong>6</strong></td><td><strong>Precision Segmentation</strong></td><td>Unlike mass TV/billboards, digital platforms allow micro-targeting by demographics, behaviour, location (e.g., Lagos BRT corridors or PAU students), and intent — raising ROI when budgets are tight.</td></tr>
    <tr><td><strong>7</strong></td><td><strong>Near-Total Measurability</strong></td><td>Practically every action on the Web can be <strong>tracked, captured, measured, and analysed</strong> — making Stage 4 (<em>Optimise</em>) empirically grounded rather than guesswork.</td></tr>
  </tbody>
</table></div>

<h4>2. Crucial Trap: Jobber &amp; Fahy's (2009) 4Cs vs. Lauterborn's 4Cs</h4>
<div class="warn"><span class="tag w">Exam Trap — Wrong 4Cs!</span>Do <strong>NOT</strong> write Robert Lauterborn's Marketing Mix 4Cs (Customer, Cost, Convenience, Communication)! Deck 7 Slide 21 and <code>note15</code> explicitly teach <strong>Jobber &amp; Fahy's (2009) 4Cs of Marketing Communication</strong>: <strong>Clarity, Credibility, Consistency, Competitiveness</strong> — used directly to shape your <strong>Online Value Proposition (OVP)</strong>.</div>

<h4>3. Model 2: Converged Media Strategy &amp; Its Three Overlap Zones (Deck 7 Slides 25–27)</h4>
<p>Most students only name Paid, Owned, and Earned. Citing the <strong>three overlap zones</strong> from Slides 25 &amp; 27 proves deep mastery of Deck 7:</p>
<div class="tablewrap"><table>
  <thead><tr><th>Converged Media Zone</th><th>What It Is (Deck 7 Slides 25–27)</th><th>Concrete Startup Examples</th></tr></thead>
  <tbody>
    <tr><td><strong>Owned Media</strong></td><td>Brand/corporate content you control directly (basic info, services/values-driven content).</td><td>Company website, landing pages, mobile app, blog, owned WhatsApp/email list.</td></tr>
    <tr><td><strong>Paid Media</strong></td><td>Traditional paid advertisements buying initial reach.</td><td>Display banners, YouTube pre-rolls, paid social ads.</td></tr>
    <tr><td><strong>Earned Media</strong></td><td>Organic third-party buzz you cannot buy directly.</td><td>Organic User-Generated Content (UGC), independent press coverage, viral word-of-mouth.</td></tr>
    <tr><td><strong>Paid + Owned Overlap</strong></td><td><strong>Promoted Content</strong> — paying to amplify your own brand assets.</td><td><strong>Paid search (SEM/PPC)</strong>, <strong>paid discovery on user feeds</strong> (boosted Reels), <strong>promoted tweets</strong>.</td></tr>
    <tr><td><strong>Paid + Earned Overlap</strong></td><td><strong>Sponsored Customer or User</strong> — paying trusted voices to generate social proof.</td><td><strong>Sponsored bloggers / influencers</strong>, <strong>sponsored comments</strong>, <strong>sponsored press</strong>.</td></tr>
    <tr><td><strong>Owned + Earned Overlap</strong></td><td><strong>Media Organically Generated in Relation to Owned Media</strong> — user/engine activity attached to your platform.</td><td><strong>User-requested content/feedback</strong>, <strong>user-shared content (ratings, comments)</strong>, <strong>search engine indexing (SEO)</strong>, <strong>earned discovery on user feeds</strong>.</td></tr>
  </tbody>
</table></div>

<h4>4. Stage 3 (Engage): The 9 Digital Engagement Channels &amp; The Search Ecosystem (Slides 29–31)</h4>
<ul>
  <li><strong>All 9 Official Engage Tactics (Slide 30 — gold for Exam Q1f!):</strong> (1) <strong>Search Engine Marketing (SEM)</strong>, (2) <strong>Online Advertising</strong>, (3) <strong>Email Marketing</strong>, (4) <strong>Affiliate Marketing</strong>, (5) <strong>Social Media Channels</strong>, (6) <strong>Mobile Engagement</strong>, (7) <strong>Web PR</strong>, (8) <strong>Online Reputation Management (ORM)</strong>, (9) <strong>Customer Relationship Management (CRM)</strong>.</li>
  <li><strong>The Search Ecosystem (Slide 31 SmartArt — 3 Varied Interests):</strong>
    <ul>
      <li><strong>Users:</strong> Want the <em>best information</em>; they <em>don't care where it comes from</em>.</li>
      <li><strong>Search Engines:</strong> Gain users by providing <em>relevant information</em>; they <em>need users in order to sell ads</em>.</li>
      <li><strong>SEOs (Marketers/Site Owners):</strong> Want to <em>provide information to users</em>; they <em>need users to grow audience</em>.</li>
    </ul>
    <em>Theoretical synthesis:</em> A site is truly "well optimised" only when SEO aligns with the Search Engine's goal (relevance) and the User's goal (intrinsic OVP value) — gaming keywords without value causes high bounce rates and hurts rankings.</li>
</ul>

<h4>5. Stage 4 (Optimise): Complete AIDA × Marketing Objective × Converged Media Metrics Matrix (Slides 33–41)</h4>
<p>Deck 7 spends <strong>nine slides (Slides 33–41)</strong> mapping exact measurable KPIs to <strong>Marketing Objectives</strong> and <strong>AIDA stages</strong> across Paid, Owned, and Earned media. Knowing 2–3 exact metrics per cell lets you sound like a senior strategist in any case study:</p>
<div class="tablewrap"><table>
  <thead><tr><th>Marketing Objective</th><th>AIDA Stage</th><th>Paid Media (Advertising — Slides 34–36)</th><th>Owned Media (Sites — Slides 37–39)</th><th>Earned Media (Buzz/Engagement — Slides 40–41)</th></tr></thead>
  <tbody>
    <tr><td><strong>Awareness</strong></td><td><strong>Attention</strong></td><td>Visits, unique visitors, time spent, reach, affinity, impressions served vs. seen, ad awareness / memory / recognition.</td><td>Number of visitors, first vs. repeat visitors, origin of visits (online or offline).</td><td>Number of brand mentions on blogs/forums, number of tweets, number of brand searches on search engines, number of fans.</td></tr>
    <tr><td><strong>Image</strong></td><td><strong>Interest</strong></td><td>Unique visitors, time spent per unique visitor, reach, affinity, interaction indicators (clicks, CTR), liking &amp; diagnostic indicators.</td><td>Repeat visitors, avg. length of visit, avg. visits/visitor, avg. page views/visit, most visited pages, <strong>bounce rate</strong>, visitor quality (sociodemographic/economic/influence), visit motivations, purpose achieved, pre-visit opinion, satisfaction, revisit &amp; recommendation intent.</td><td>Brand mentions on blogs/forums, tweets, brand searches, number of fans.</td></tr>
    <tr><td><strong>Image</strong></td><td><strong>Desire</strong></td><td>Clicks, CTR, conversion rate, purchase intent, information request, recommendation &amp; brand image indicators.</td><td>Avg. visits/visitor, page views/visit, most visited pages, <strong>bounce rate</strong>, revisit &amp; recommendation intent, <strong>change of opinion about brand</strong>.</td><td><strong>Measurement of sentiment (positive, neutral, negative) / tonality</strong>; images and associated expression territories.</td></tr>
    <tr><td><strong>Purchase / Repurchase</strong></td><td><strong>Action</strong></td><td>Clicks, CTR, conversion rate, purchase intent, recommendation &amp; brand image indicators.</td><td>CTR, conversion rate, purchase intent, recommendation intent, <strong>purchase during and/or after the visit (on site or in store)</strong>.</td><td><strong>Measurement of sentiment (positive, neutral, negative) / tonality</strong>.</td></tr>
  </tbody>
</table></div>

<h4>6. Slide 42 Debate ("Search Engine vs. AI") &amp; Experiential Marketing (Note 15 / Schmitt's 5 SEMs)</h4>
<ul>
  <li><strong>Search Engine vs. AI Debate (Deck 7 Slide 42 — connects directly to Deck 6 AI!):</strong> Traditional Search Engines act as <em>Logistical Media</em> (Slide 15) pointing bounded-rationality users to ranked links so Owned websites earn clicks. Generative AI / LLM answer engines synthesize direct answers inside the chat ("zero-click" discovery), further compressing scarce attention while raising <em>hallucination / non-determinism</em> (Deck 6 Slide 6) and source-attribution risks. <em>Strategic implication for startups:</em> Brands cannot rely solely on classic keyword SEO — they must build authoritative, credible, structured content and Earned Media reputation so <em>both</em> Search Engines (SEO) and AI assistants (GEO/AEO) cite them accurately!</li>
  <li><div class="ext"><span class="tag">Outside Deck 7 — Syllabus Week 12 &amp; Note 15</span><strong>Experiential Marketing (Bernd Schmitt's 5 SEMs) &amp; Inter-Using Digital + Experiential:</strong> Class Note 15 stresses knowing how to <em>connect / inter-use</em> Digital Marketing and Experiential Marketing across Schmitt's 5 modules: <strong>Sense</strong> (sensory craft Reels + tactile Lagos pop-up booth), <strong>Feel</strong> (emotional founder videos + handwritten thank-you parcel notes), <strong>Think</strong> (interactive online quizzes/calculators), <strong>Act</strong> (AR room previews + 30-day savings streaks), and <strong>Relate</strong> (branded online hashtags + QR-RSVP physical community markets).</div></li>
</ul>`
    },
    {
      h: 'Worked example 1 (exam level): Brighter Ideas Digital Marketing Process & Engagement (Exam Q1e–f, 6 marks)',
      html: `<p><strong>Scenario (Feb 2026 Exam Q1e–f):</strong> <em>Brighter Ideas</em> built 15 ideas, shipped one reminder app (only 500 downloads in 6 months), and is relaunching a validated flagship app (e.g., Lagos BRT commuter bus tracker).</p>
<p><strong>(e) Four Stages of the Digital Marketing Process (Deck 7 Slides 4–5) + One Action Each [4 Marks — 0.5 named stage + 0.5 concrete Brighter Ideas action × 4]:</strong></p>
<ol class="steps">
  <li><strong>1. Think (Strategise — 1 mk):</strong> Analyse the digital conditions of Lagos commuters (mobile-first, high data costs, scarce attention) and craft a sharp 4Cs/OVP promise (<em>"Live BRT wait times in under 50 KB of data"</em>) before designing a single post.</li>
  <li><strong>2. Create (Digital Assets — 1 mk):</strong> Build a lightweight mobile-first landing page, Play Store listing, and 15-second commuter demo Reels showing real-time bus countdowns ("Content, Content, Content!!!").</li>
  <li><strong>3. Engage (Digital Channels — 1 mk):</strong> Deploy targeted Social Media Channels (Instagram/X Lagos traffic threads), Paid/Owned Promoted Content, and scannable QR posters at major BRT terminals to drive installs and route discussions.</li>
  <li><strong>4. Optimise (Analyse &amp; Measure Conversions — 1 mk):</strong> Track Owned/Paid/Earned KPIs across AIDA (Play Store CTR, onboarding bounce rate, repeat daily opens, and app-store review sentiment) to refine alerts and boost retention beyond 500 downloads.</li>
</ol>
<p><strong>(f) Two Digital Marketing Strategies to Increase Customer Engagement (Deck 7 Slide 30) [2 Marks — 0.5 named strategy + 0.5 concrete action × 2]:</strong></p>
<div class="ok">1. <strong>Mobile Engagement &amp; CRM Lifecycle Alerts (1 mk):</strong> Send personalized peak-hour route-delay push/WhatsApp alerts and gamified weekly commuter streaks so users re-open the app daily.<br>2. <strong>Social Media Channels &amp; Online Reputation Management / UGC (1 mk):</strong> Run route-based X/WhatsApp commuter communities where prosumers post live bus updates, earn contributor badges, and receive rapid team responses that build positive Earned sentiment.</div>`
    },
    {
      h: 'Worked example 2 (exam level): Turning Around The Craft Network (Feb 2026 Exam Q4, 20 marks)',
      html: `<p><strong>Scenario (Exam Q4):</strong> <em>The Craft Network</em> connects Nigerian artisans to buyers nationwide. Its website is visually appealing and easy to use, yet <strong>only 100 of 1,000 registered artisans (10%)</strong> have made a sale, and visitors spend an average of just <strong>2 minutes</strong> on the site.</p>
<p><strong>(a) 4Cs of Marketing Communication (Jobber &amp; Fahy, 2009 — Deck 7 Slide 21) + 2 Improvements [8 Marks]:</strong></p>
<ul>
  <li><strong>Clarity (1.5 mks):</strong> Despite a neat UI, a 2-minute stay reveals visitors cannot immediately grasp a simple, compelling message explaining pricing, nationwide delivery timelines, and why buying here beats Instagram vendors.</li>
  <li><strong>Credibility (1.5 mks):</strong> Critical breakdown — 900/1,000 artisans have zero sales, leaving empty profiles without verified reviews, seller ratings, or escrow buyer protection, so bounded-rationality buyers perceive high scam risk.</li>
  <li><strong>Consistency (1.5 mks):</strong> A polished site alone fails to break through communication clutter when individual artisan photos/descriptions are inconsistent and external social channels do not reinforce one unified brand promise.</li>
  <li><strong>Competitiveness (1.5 mks):</strong> Fails to articulate a sharp competitive edge over direct WhatsApp/Instagram artisan buying or physical local markets.</li>
  <li><strong>Two Targeted Improvements (2 mks):</strong> (1) <em>Credibility fix:</em> Introduce escrow payment release on delivery, verified artisan badges, and incentivized buyer photo reviews starting from the 100 active sellers; (2) <em>Clarity &amp; Consistency fix:</em> Enforce standardized listing templates with transparent delivery SLAs, clear return guarantees, and cohesive artisan storytelling across web and social channels.</li>
</ul>
<p><strong>(b) Converged Media Strategy (Deck 7 Slides 25–27) [4 Marks]:</strong></p>
<p>Unify all three media pillars <em>and their overlaps</em>: (1) <strong>Paid Media + Paid/Owned Promoted Content</strong> (1.3m): run targeted Instagram/TikTok paid-feed discovery Reels and Paid Search (SEM) showcasing master artisans crafting bespoke pieces, routing clicks directly to curated collection pages; (2) <strong>Owned Media</strong> (1.3m): upgrade website pages with values-driven maker stories, clear above-the-fold OVP, and WhatsApp/email lookbooks; (3) <strong>Earned Media + Owned/Earned &amp; Paid/Earned Overlaps</strong> (1.4m): turn happy buyers into <em>prosumers</em> posting unboxing videos (<code>#CraftNetworkNG</code>), activate on-site ratings/comments + SEO indexing (Owned+Earned), and partner with sponsored Nigerian interior/fashion bloggers (Paid+Earned) to compound trust.</p>
<p><strong>(c) Attention Economy &amp; Herbert Simon's Bounded Rationality (Deck 7 Slides 18–19) [4 Marks]:</strong></p>
<p>In the <strong>Attention Economy</strong>, attention — not information — is the scarce resource (1.5 mks). Under <strong>Herbert Simon's Bounded Rationality</strong>, shoppers are constrained by limited information, cognitive bandwidth, and finite time — so a passive 1,000-artisan catalogue causes cognitive overload and a <strong>2-minute bounce</strong> (1 mk). To exchange attention for value immediately (1.5 mks), The Craft Network must rank at the top of local gift searches (SEO), hook visitors within 5–10 seconds using short behind-the-scenes craft videos (high SILST Sensibility), offer curated "Top Rated / Gift Finder" filters that cut cognitive effort, and provide frictionless 1-click Paystack/escrow checkout.</p>
<p><strong>(d) Define OVP + Two Ways to Strengthen It (Deck 7 Slides 22–24) [4 Marks]:</strong></p>
<div class="ok"><strong>Definition (SmartInsights / Deck 7 Slide 23, 2 mks):</strong> An <strong>Online Value Proposition (OVP)</strong> is a clear brand-positioning promise answering <em>Who are we? What do we offer? Which markets do we serve? What makes us different?</em> — showing the intrinsic online value (content, products, services, experiences) that determines whether visitors <strong>click, return, register, and buy</strong>.<br><strong>Two OVP Improvements (2 mks):</strong> (1) Display an explicit above-the-fold value promise targeting customer needs (Slide 22 <em>"Help me select and use products"</em>): <em>"100% Verified Nigerian Handcrafts · Escrow Protection · 72-Hour Tracked Nationwide Delivery"</em>; (2) Add online-exclusive value offline markets lack — curated occasion gift guides, verified artisan ratings, and custom-order live chat — then track Owned <em>bounce rate</em>, <em>repeat visits</em>, and <em>conversion rate</em> (Slides 38–39) to optimise continuously.</div>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Forgetting Deck 7's exact 4 stages (<code>Think → Create → Engage → Optimise</code>):</strong> Always lead Q1(e) with <strong>Think, Create, Engage, Optimise</strong> (Deck 7 Slides 4–5), and show how <strong>AIDA</strong> (Attention, Interest, Desire, Action) structures the metrics inside <em>Optimise</em> (Slides 33–41)!</li>
  <li><strong>Writing Lauterborn's 4Cs instead of Jobber &amp; Fahy's (2009) 4Cs:</strong> Always write <strong>Clarity, Credibility, Consistency, Competitiveness</strong> (Deck 7 Slide 21).</li>
  <li><strong>Omitting Herbert Simon's Bounded Rationality in Attention Economy answers:</strong> Citing Simon's three limits (information, cognitive capacity, finite time — Slide 19) instantly elevates an Attention Economy answer from average to first-class theorising!</li>
  <li><strong>Treating Paid, Owned, and Earned as separate silos:</strong> Mentioning the <strong>3 overlap zones</strong> (<em>Promoted Content, Sponsored User, Organically Generated Media around Owned</em> — Slides 25 &amp; 27) shows true mastery of Converged Media.</li>
  <li><strong>Listing vague metrics ("check engagement"):</strong> Cite exact Deck 7 Slides 34–41 metrics — e.g., <em>impressions/reach/CTR</em> (Paid), <em>bounce rate/repeat visitors/conversion rate</em> (Owned), and <em>brand mentions/brand searches/sentiment tonality</em> (Earned).</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>Deck 7 bridges every earlier topic in SEN 322: Stage 1 (<strong>Think</strong>) converts your product-level <strong>Quantitative NABC Value Proposition (I2)</strong> into a digital-channel <strong>OVP</strong>; the <strong>3 Web Dimensions (Knowledge/People/Services)</strong> build directly on <strong>Web 101 &amp; Dr. Onobhayedo's SILST theory (I6)</strong>; <strong>Slide 42's Search vs. AI Debate</strong> links straight back to <strong>GenAI non-determinism &amp; Organizational AI Adoption (I6)</strong>; and Stage 3–4 tracking/personalization (Condition 6–7) must obey <strong>NDPA 2023 data minimization &amp; FCCPC rules (I8)</strong>.</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p>Topic I7 (now backed by all 42 slides of <strong>Deck 7: <code>7 - Marketing.pptx</code></strong>) carried <strong>26 of 65 marks</strong> in Feb 2026 (Q1e–f &amp; Q4) and is prime ground for Dr. Pius's theorising + case-study questions! Lock down: <strong>Kotler &amp; Levy (1969)</strong>; <strong>Caddel (2013)</strong>; <strong>Think → Create → Engage → Optimise</strong>; all <strong>7 Conditions of the Digital Customer</strong> (Prosumer, Device Convergence, Mobile, 3 Web Dimensions [Knowledge/SEO, People/SMO, Services/XaaS], Attention Economy + <strong>Herbert Simon's Bounded Rationality</strong>, Precision Segmentation, Measurability); <strong>Jobber &amp; Fahy (2009) 4Cs</strong>; <strong>OVP</strong> (5 value lenses + 4 actions: click/return/register/buy); <strong>Converged Media + 3 overlap zones</strong>; <strong>9 Slide-30 Engage channels</strong>; <strong>Search Ecosystem</strong>; <strong>AIDA Paid/Owned/Earned Metrics Matrix</strong>; <strong>Search vs. AI Debate</strong>; and <strong>Schmitt's 5 SEMs</strong>.</p>`
    }
  ],
  qa: [
    {
      kind: 'Exam style',
      marks: 4,
      q: 'Outline the four stages of the Digital Marketing Process taught in Deck 7 (Slides 4–9) and explain why "strategic thinking before content creation" is emphasised.',
      a: `<p>Deck 7's four stages are: (1) <strong>Think</strong> (think strategically about digital customer conditions and select models like 4Cs/OVP and Converged Media), (2) <strong>Create</strong> (build valuable digital assets: web/mobile design, web writing, multimedia, landing pages, blogs, videos), (3) <strong>Engage</strong> (activate digital channels — SEM, online ads, email, affiliates, social media, mobile, Web PR, ORM, CRM), and (4) <strong>Optimise</strong> (analyse and measure AIDA metrics across Paid/Owned/Earned media to lift conversions) (2 mks). Strategic thinking must come <em>before</em> content creation because digital tools only amplify whatever strategy sits behind them — creating posts or apps without understanding the customer's scarce attention and intrinsic OVP wastes budget and produces high bounce rates (2 mks).</p>`
    },
    {
      kind: 'Understanding',
      q: 'Explain Herbert Simon\'s Bounded Rationality (Deck 7 Slide 19) and theorise how it connects to the Attention Economy and SEO for a Nigerian startup.',
      a: `<p>Under <strong>Herbert Simon's Bounded Rationality</strong>, human decision-making is bounded by three constraints: (1) the limited <em>information</em> individuals possess, (2) the <em>cognitive limitations</em> of their minds, and (3) the <em>finite time</em> available to decide. Combined with the <strong>Attention Economy</strong> (where information is abundant and attention is the scarce currency), boundedly rational digital shoppers "satisfice" rather than exhaustively comparing 50 websites—they click top results and leave within seconds if value is unclear. Practically (Slide 19), a Nigerian startup must invest in <strong>SEO</strong> to appear among the <em>first set of search results</em> and present an unmistakable OVP above the fold that trades immediate value for scarce attention.</p>`
    },
    {
      kind: 'Application',
      q: 'Explain the Three Dimensions of the Web (Deck 7 Slides 14–17) and show which optimisation discipline (SEO, SMO, or XaaS delivery) each dimension demands.',
      a: `<p>Digital customers use the Web across three dimensions: (1) <strong>Web of Knowledge</strong> — powered by User-Generated Content (lowered entry barriers), collective intelligence, and <em>Logistical/Organizational Media</em> that points information seekers to relevant answers, highlighting the need for <strong>SEO (Search Engine Optimisation)</strong>; (2) <strong>Web of People</strong> — the heart of social media built on networking tools, social graphs, and explicit social presence awareness (Facebook, Twitter/X, LinkedIn), highlighting the need for <strong>SMO (Social Media Optimisation)</strong>; and (3) <strong>Web of Services</strong> — provisioning the Web as a service platform (<strong>XaaS = Anything as a Service</strong>: sales offerings, entertainment, infrastructure, tools, news), demanding reliable, frictionless service execution.</p>`
    },
    {
      kind: 'Exam style',
      marks: 4,
      q: 'Distinguish Jobber & Fahy\'s (2009) 4Cs of Marketing Communication from Lauterborn\'s 4Cs, and state the 4 customer outcomes a strong OVP determines (Deck 7 Slides 21–24).',
      a: `<p><strong>Jobber &amp; Fahy's (2009) 4Cs of Marketing Communication</strong> (Deck 7 Slide 21) are <strong>Clarity</strong> (clear idea, simple message), <strong>Credibility</strong> (believable in the customer's mind), <strong>Consistency</strong> (unified message cutting through communication clutter), and <strong>Competitiveness</strong> (distinct competitive edge)—whereas Lauterborn's 4Cs (Customer, Cost, Convenience, Communication) merely reframe the 4Ps Marketing Mix (2 mks). Used to shape an <strong>Online Value Proposition (OVP)</strong> (Brand Adding Value to Customer across 5 ways: doing a job, learning, looking good, entertainment, selecting/using products), a clear OVP determines whether digital customers will <strong>(1) click, (2) return, (3) register, and (4) buy</strong> (2 mks).</p>`
    },
    {
      kind: 'Application',
      q: 'Beyond listing Paid, Owned, and Earned Media separately, explain the three overlap zones in Deck 7\'s Converged Media Strategy (Slides 25–27) with one startup example each.',
      a: `<p>Deck 7 Slides 25 &amp; 27 identify three high-leverage overlap zones: (1) <strong>Paid + Owned = Promoted Content</strong> (paying to distribute your own brand assets, e.g., Paid Search/PPC, paid feed discovery Reels, or promoted tweets pointing to a startup's landing page); (2) <strong>Paid + Earned = Sponsored Customer/User</strong> (paying trusted third-party voices to generate social proof, e.g., sponsored Nigerian tech bloggers, sponsored press, or creator reviews); and (3) <strong>Owned + Earned = Media Organically Generated in Relation to Owned Media</strong> (user-requested feedback, customer ratings/comments on product pages, search engine indexing, and earned discovery on social feeds).</p>`
    },
    {
      kind: 'Understanding',
      q: 'Describe the three actors in Deck 7\'s Search Ecosystem (Slide 31) and explain why their varied interests define what "good SEO" actually means.',
      a: `<p>Slide 31 maps three actors with distinct incentives: (1) <strong>Users</strong> want the <em>best information</em> and do not care which brand supplies it; (2) <strong>Search Engines</strong> gain users by delivering <em>relevant information</em> because they need user traffic to <em>sell ads</em>; and (3) <strong>SEOs</strong> want to supply information to users because they need users to <em>grow their audience</em>. Because search engines penalise low-value sites to keep users happy, a site is truly well-optimised only when its Owned content genuinely answers user intent (aligning all three interests) rather than stuffing manipulative keywords.</p>`
    },
    {
      kind: 'Exam style',
      marks: 4,
      q: 'A startup wants to optimise its digital funnel across Paid, Owned, and Earned media. Using Deck 7 Slides 33–41, give two exact metrics for each media type and map them to AIDA stages.',
      a: `<p>Following Deck 7 Slides 33–41: (1) <strong>Paid Media</strong> — track <em>impressions seen / reach / ad awareness</em> at <strong>Attention (Awareness)</strong>, and <em>click-through rate (CTR) / conversion rate / purchase intent</em> at <strong>Desire &amp; Action</strong>; (2) <strong>Owned Media (Site)</strong> — track <em>first vs. repeat visitors / origin of visits</em> at <strong>Attention</strong>, <em>bounce rate / average length of visit / satisfaction</em> at <strong>Interest &amp; Desire</strong>, and <em>conversion rate / on-site or in-store purchase</em> at <strong>Action</strong>; (3) <strong>Earned Media</strong> — track <em>brand mentions on blogs/forums / tweets / brand searches / fan count</em> at <strong>Attention &amp; Interest</strong>, and <em>sentiment (positive, neutral, negative) / tonality</em> at <strong>Desire &amp; Action</strong>.</p>`
    },
    {
      kind: 'Tricky',
      q: 'Theorise on Deck 7 Slide 42 ("Search Engine vs. AI") and explain how a Nigerian tech startup should combine Digital Marketing with Schmitt\'s Experiential Marketing (5 SEMs) to stay resilient.',
      a: `<p>Traditional Search Engines operate as <em>Logistical Media</em> (Slide 15) directing bounded-rationality users to ranked Owned websites, whereas Generative AI tools increasingly deliver synthesized zero-click answers directly—compressing attention further and introducing non-deterministic hallucination risks (Deck 6 Slide 6). To stay resilient, startups must build high-Credibility Earned mentions and structured Owned authority so both search engines and AI recommend them, while differentiating through <strong>Experiential Marketing (Schmitt's 5 SEMs: Sense, Feel, Think, Act, Relate)</strong>—for example, pairing digital Reels/AR previews with memorable physical campus pop-ups and personal unboxing experiences that an AI text box can never replicate.</p>`
    }
  ]
},
{
  id: 'I8',
  title: 'Legal Issues, Governance & Responsible AI — "From Idea to Exit"',
  short: 'Legal & Ethics',
  meta: '2026/27 Guest Module · TLP Advisory 46-Slide Deck (5.1 & 5.2) · Deck 6 Slide 6 (Magnifica Humanitatis)',
  difficulty: 3,
  exam: 'NEW 2026/27 Module — High Exam Addition Risk!',
  sections: [
    {
      kind: 'idea',
      html: `<strong>"Every problem at exit was planted at the idea stage. Small choices, made early, grow."</strong> (Odunoluwa Longe, TLP Advisory). Surviving Nigeria's tech startup journey from Idea to Exit demands mastering five core statutes — <strong>Copyright Act 2022</strong>, <strong>CAMA 2020</strong>, <strong>Nigeria Startup Act 2022</strong>, <strong>NDPA 2023 / GAID 2025</strong>, and <strong>FCCPC DEON 2025</strong> — alongside the <strong>"Can we? vs. Should we?" 2×2</strong>, the <strong>6 governance roles</strong>, and <strong><em>Magnifica Humanitatis</em></strong> Responsible AI guardrails.`
    },
    {
      h: 'Why it exists',
      html: `<p>Most legal crises that destroy high-potential startups do not begin in courtrooms—they begin as ordinary engineering and product decisions: skipping a written contract with a freelance coder, collecting BVN and live GPS on a sign-up screen with no DPIA, scraping user contact lists to juice growth, training an AI on pirated books, or hiding a data breach. Because this 46-slide module (delivered 23 October 2026 by <strong>Odunoluwa Longe, Co-founder &amp; Partner, TLP Advisory</strong>) directly anchors <strong>Course Objective 4</strong> (ethical, social, and legal implications) and <strong>Learning Outcome 6</strong> (business ethics and legal issues), and was freshly added for 2026/27 alongside <em>Magnifica Humanitatis</em> on Deck 6 Slide 6, it carries high examination risk!</p>`
    },
    {
      h: 'An everyday analogy',
      html: `<p>Building a tech startup without early legal and ethical hygiene is like constructing a 12-storey Lekki office tower on land with no registered Certificate of Occupancy, no building permit, and exposed electrical wiring plastered behind expensive marble walls. The tower looks impressive while tenants move in, until a \$200m buyer sends structural inspectors and property lawyers into the <strong>Data Room</strong>: they uncover every hidden defect, slash the price—or walk away completely. As Paystack's \$200m+ Stripe acquisition proved: <strong>"Buyers pay for what they can verify."</strong></p>`
    },
    {
      kind: 'def',
      h: 'Core Nigerian Tech Statutes, Statutory Sections & Responsible AI Anchor (Deck 5.1; Deck 6 Slide 6)',
      html: `<ul>
  <li><strong>Copyright Act 2022 (Nigeria — Stage 1, Slides 15–16):</strong> Protects original software <strong>code as a literary work</strong> automatically. Critical sections:
    <ul>
      <li><strong>s. 30(5) — Joint Co-ownership:</strong> Friends building code together at a hackathon with no agreement own it <em>jointly</em>; <strong>either co-owner can license or sell it, binding the other</strong>.</li>
      <li><strong>ss. 28(1) &amp; 30(3) — Paid Freelancer Rule:</strong> Paying a freelancer (e.g., ₦1.2m) does <em>NOT</em> transfer copyright—<strong>the freelancer owns the copyright until assigned in writing</strong>.</li>
      <li><strong>s. 28(1) — Internship / Employment Rule:</strong> Author owns unless an employment/internship contract stipulates otherwise—<em>always read before signing</em>.</li>
    </ul>
  </li>
  <li><strong>CAMA 2020 (Companies and Allied Matters Act — Stage 2, Slide 18):</strong> Governs CAC company incorporation, share structures, reconciled cap tables, annual returns, and corporate governance in Nigeria.</li>
  <li><strong>Nigeria Startup Act 2022 (Stage 2, Slide 18):</strong> Establishes the official <strong>Startup Label</strong> for qualifying Nigerian tech startups, unlocking tax incentives, Startup Investment Seed Fund access, and regulatory sandboxes.</li>
  <li><strong>NDPA 2023 &amp; GAID 2025 (Nigeria Data Protection Act &amp; General Application and Implementation Directive — Stages 2 &amp; 4, Slides 21 &amp; 33):</strong>
    <ul>
      <li><strong>NDPA 2023, s. 24:</strong> <em>Data Minimization</em> — collect only fields strictly needed for a stated purpose (<em>"Every field you collect is a field you must protect"</em>).</li>
      <li><strong>GAID 2025, Art. 28:</strong> Mandatory <strong>DPIA (Data Protection Impact Assessment)</strong> documenting Privacy by Design and Privacy by Default.</li>
      <li><strong>NDPA 2023, s. 40:</strong> <strong>72-hour breach notification clock</strong> to the <strong>NDPC</strong> for breaches likely to risk users' rights (compare <strong>48 hours</strong> to the <strong>NCC</strong> for internet access providers under the <strong>Internet Code of Practice 2026</strong>).</li>
    </ul>
  </li>
  <li><strong>FCCPC DEON Consumer Lending Regulations 2025 (Stage 3, Slide 25):</strong> Regulates Digital, Electronic, Online, and Non-Traditional lending in Nigeria—banning abusive contact-shaming with maximum fines of <strong>₦100m or 1% of turnover</strong>, plus <strong>director bans up to 5 years</strong>.</li>
  <li><strong><em>Magnifica Humanitatis</em> (Pope Leo XIV, May 2026 — Deck 6 Slide 6):</strong> <em>"On Safeguarding the Human Person in the Time of Artificial Intelligence."</em> Contrasts the technocratic <strong>"Tower of Babel"</strong> (reducing human persons to exploitable data and pure optimization) against <strong>"Jerusalem"</strong> (upholding inviolable human dignity, the common good, solidarity, subsidiarity, truth, dignity of work, and recognizing that <strong>technology is never ethically neutral</strong>).</li>
</ul>`
    },
    {
      h: 'How it works: All 5 Startup Stages, Real Precedent Cases, 2×2 Ethics Matrix & 6 Team Roles',
      html: `<h4>1. The Five Startup Stages: Rules, Laws &amp; Takeaway Slogans (Deck 5.1 Slides 10–39, 44)</h4>
<div class="diagram">  STAGE 1: IDEA           ──►  STAGE 2: EARLY        ──►  STAGE 3: SCALE        ──►  STAGE 4: GROWTH       ──►  STAGE 5: LATE / EXIT
  "Who owns this?"             "Build it right"           "Can we? Should we?"       "Everyone's watching"      "The bill arrives"
  ► Write it down              ► Build privacy in         ► Ask "should we?"         ► Bad news travels up      ► A clean house sells
  (Copyright Act 2022,         (CAMA 2020, NSA 2022,      (2×2 Ethics Matrix,        (NDPA s.40 72-hr vs        (Data Room Due Diligence,
   NDAs/CIIPAs, Vesting,        NDPA s.24, GAID Art.28     FCCPC DEON 2025,           NCC 48-hr, Honest nums,    Paystack/Stripe,
   GPL, Snapchat, Bartz)        DPIA, Fidelity Bank)       Soko Loans, Builder.ai)    Uber, Dash, Meta $220m)    Jumia, FTX)</div>

<h4>Stage-by-Stage Complete Breakdown</h4>
<ol class="steps">
  <li><strong>Stage 1 — Idea Stage ("Who owns this?" → <em>Write it down</em> — Slides 10–16):</strong>
    <ul>
      <li><strong>Three Things to Own (Slide 16):</strong> (i) <strong>The Idea</strong> — <em>not protected by copyright on its own</em>; protect via confidentiality, <strong>NDAs</strong>, and <strong>CIIPAs</strong> (Confidential Information &amp; Invention Assignment Agreements). (ii) <strong>The Code</strong> — literary work under <strong>Copyright Act 2022</strong> (s. 30(5) joint co-ownership; ss. 28(1) &amp; 30(3) freelancer owns until written assignment; s. 28(1) internship contract decides; <strong>GPL copyleft open-source</strong> can force you to open-source your own code if distributed!). (iii) <strong>The Data</strong> — needs a valid license or consent; track dataset provenance and license terms.</li>
      <li><strong>Essential Stage-1 Documents:</strong> Written <strong>Founders' Agreement</strong>, <strong>equity vesting</strong> (prevents a co-founder who leaves early from keeping 25% "dead equity"), and <strong>IP Assignment Agreements</strong>.</li>
      <li><strong>Real Cases:</strong> <strong>Snapchat (2011–2014)</strong> paid <strong>\$157.5m</strong> to settle a pushed-out friend's co-founder claim (revealed in its 2017 IPO). <strong><em>Bartz v. Anthropic</em> (2025–2026)</strong> ruled training AI on <em>lawfully bought and scanned books</em> was fair use (June 2025), whereas training on <em>pirated library copies</em> led to a <strong>\$1.5bn settlement</strong> (~$3,000/book, final approval July 2026).</li>
    </ul>
  </li>
  <li><strong>Stage 2 — Early Stage ("Build it right" → <em>Build privacy in</em> — Slides 17–21):</strong>
    <ul>
      <li><strong>Launch Hygiene (Slide 18):</strong> Incorporate with CAC under <strong>CAMA 2020</strong>; reconcile cap table &amp; vesting; obtain <strong>Nigeria Startup Act 2022</strong> Startup Label; hire with written IP assignment contracts.</li>
      <li><strong>Three Pillars of Privacy by Design (Slide 21):</strong> (1) <strong>Collect Less</strong> — only fields needed for a stated purpose (<strong>NDPA 2023, s. 24</strong>; Slide 19 sign-up exercise warns against grabbing BVN, NIN, home address, live location, contact list, or mother's maiden name unnecessarily); (2) <strong>Secure by Default</strong> — encryption &amp; access control from the first commit; (3) <strong>Document It</strong> — conduct a <strong>DPIA</strong> showing privacy by design and default (<strong>GAID 2025, Art. 28</strong>). Golden engineering rule: <em>"Privacy added later means code rewritten later."</em></li>
      <li><strong>Real Case:</strong> <strong>NDPC v. Fidelity Bank (Aug 2024)</strong> — <strong>₦555.8m penalty</strong> by NDPC for insufficient encryption, weak access controls, and no timely breach-notification procedure (Slide 20 notes Fidelity disputed the findings and sought amicable resolution).</li>
    </ul>
  </li>
  <li><strong>Stage 3 — Scale Stage ("Can we? Should we?" → <em>Ask "should we?"</em> — Slides 22–27):</strong>
    <ul>
      <li><strong>The "Can we? (Legal) vs. Should we? (Ethical)" 2×2 Matrix (Slide 27):</strong></li>
    </ul>
  </li>
</ol>
<div class="tablewrap"><table>
  <thead><tr><th></th><th>CAN WE? (Legal) = YES</th><th>CAN WE? (Legal) = NO</th></tr></thead>
  <tbody>
    <tr><td><strong>SHOULD WE? (Ethical) = YES</strong></td><td><strong>Build it</strong> (Legally compliant &amp; ethically sound — green light).</td><td><strong>Get the licence first</strong> (<em>"Right idea, wrong order"</em> — e.g., taking student savings without a fintech/CBN partner licence).</td></tr>
    <tr><td><strong>SHOULD WE? (Ethical) = NO</strong></td><td><strong>The Danger Zone</strong> (Legally grey/unregulated yet abusive — <em>"Where Nigerian loan apps lived before 2025"</em>; regulators eventually catch up!).</td><td><strong>Stop</strong> (Both illegal and unethical — e.g., post-2025 contact shaming, falsifying audited revenue, stealing training data).</td></tr>
  </tbody>
</table></div>
<ul>
  <li><strong>Stage 3 Real Cases:</strong> <strong>Soko Loans (2021)</strong> — <strong>₦10m NITDA fine</strong> for messaging borrowers' contacts and sharing data via in-app trackers. <strong>FCCPC DEON Consumer Lending Regulations 2025</strong> — up to <strong>₦100m or 1% of turnover</strong> + <strong>5-year director ban</strong>. <strong>Builder.ai ("Builder.people", 2023–2025)</strong> — Microsoft-backed "AI" app builder valued at <strong>\$1.5bn</strong> that relied heavily on human engineers and projected <strong>\$220m</strong> revenue vs. <strong>~\$55m</strong> audited revenue → <strong>2025 insolvency</strong>.</li>
</ul>
<ol class="steps" start="4">
  <li><strong>Stage 4 — Growth Stage ("Now everyone's watching" → <em>Bad news travels up, fast</em> — Slides 28–33):</strong>
    <ul>
      <li><strong>Six Stakeholders (Slide 32):</strong> Board, Investors, NDPC, FCCPC, Users, Press.</li>
      <li><strong>Mandatory Breach Clocks (Slide 33):</strong> <strong>72 hours</strong> to notify <strong>NDPC</strong> of a breach likely to risk users' rights (<strong>NDPA 2023, s. 40</strong>); <strong>48 hours</strong> to notify <strong>NCC</strong> for internet access providers (<strong>Internet Code of Practice 2026</strong>).</li>
      <li><strong>Incident Response Order &amp; 3 Governance Rules (Slides 30, 33):</strong> Contain breach → Call lawyer → Tell board → Notify regulator (within 72 hrs) → Tell affected users (NEVER pay hackers for silence!). Rules: (1) <em>Bad news goes up, fast — your board hears it from you first</em>; (2) <em>Report honest numbers — to investors, users, and yourself</em>; (3) <em>Never pay for silence — a cover-up is a personal choice</em>.</li>
      <li><strong>Real Cases:</strong> <strong>Uber (2016–2022)</strong> — attackers stole GitHub credentials &amp; cloud keys taking data on <strong>~57M</strong> riders/drivers; Uber paid <strong>\$100,000</strong> disguised as a "bug bounty" + NDAs → disclosed a year later → <strong>\$148m settlement</strong> (50 US states &amp; DC, 2018) + former CSO criminally convicted (2022). <strong>Dash (Ghana, 2023)</strong> — raised ~\$86m; founder overstated user numbers → fired, company shut down. <strong>Meta / WhatsApp (April 2025)</strong> — <strong>\$220m FCCPC penalty</strong> in Nigeria over privacy policy &amp; data practices (upheld by Tribunal).</li>
    </ul>
  </li>
  <li><strong>Stage 5 — Late Stage / Exit ("The bill arrives" → <em>A clean house sells</em> — Slides 34–39):</strong>
    <ul>
      <li><strong>Data Room Due Diligence:</strong> Acquirer's lawyers read <em>everything you ever signed—and everything you didn't</em>. Clean items (reconciled cap table, signed board minutes, up-to-date CAC annual returns) raise valuation; hidden red flags planted in Stages 1–4 kill deals!</li>
      <li><strong>Real Cases:</strong> <strong>Paystack &amp; Stripe (Oct 2020)</strong> — <strong>\$200m+</strong> acquisition (<em>"Buyers pay for what they can verify"</em>). <strong>Jumia (2019–2020)</strong> — NYSE IPO at \$14.50 hit by short-seller report exposing 2018 sales-agent fraud → <strong>\$5m</strong> investor settlement. <strong>FTX (2022–2024)</strong> — <strong>\$32bn</strong> collapse, fraud conviction (2023), <strong>25-year prison sentence</strong> (2024).</li>
    </ul>
  </li>
</ol>

<h4>2. The Six Startup Roles in Ethical &amp; Legal Risk Governance (Deck 5.1 Slide 41)</h4>
<div class="tablewrap"><table>
  <thead><tr><th>Role</th><th>Primary Mandate (Slide 41)</th><th>Key Legal / Ethical Deliverable</th></tr></thead>
  <tbody>
    <tr><td><strong>1. Founder / CEO</strong></td><td>Vision, fundraising, final calls</td><td>Sets ethical tone, signs founders' agreement &amp; vesting, reports honest numbers &amp; bad news fast to board.</td></tr>
    <tr><td><strong>2. CTO</strong></td><td>Architecture, data, security</td><td>Enforces encryption/access control from commit 1, audits open-source (GPL) licenses, secures cloud/GitHub keys, builds AI guardrails.</td></tr>
    <tr><td><strong>3. Legal Counsel</strong></td><td>Contracts, IP, compliance</td><td>Drafts NDAs/CIIPAs, written freelancer IP assignments, CAC/CAMA filings, Startup Act label, regulatory licences.</td></tr>
    <tr><td><strong>4. Data Protection Officer (DPO)</strong></td><td>NDPA compliance and the DPIA</td><td>Enforces NDPA s. 24 minimization, leads GAID Art. 28 DPIA, manages 72-hr NDPC breach reporting.</td></tr>
    <tr><td><strong>5. Investor</strong></td><td>Money, terms, governance</td><td>Provides board oversight, demands audited metrics and clean due-diligence governance.</td></tr>
    <tr><td><strong>6. Ethics and Risk Lead</strong></td><td><em>Always asks: "Should we?"</em></td><td>Challenges "Danger Zone" growth hacks, enforces <em>Magnifica Humanitatis</em> human-dignity AI guardrails.</td></tr>
  </tbody>
</table></div>`
    },
    {
      h: 'Worked example 1 (simple): "Whose Code Is It?" — Four Copyright Act 2022 Traps (Slide 12 & 15)',
      html: `<p><strong>Scenario:</strong> Answer each Idea-Stage code-ownership question under Nigeria's <strong>Copyright Act 2022</strong>:</p>
<ol>
  <li><strong>A:</strong> You and a friend build an app together at a 48-hour hackathon with no written agreement. → <strong>Both of you, jointly (co-owners).</strong> Under <strong>Copyright Act 2022, s. 30(5)</strong>, either co-owner can license or sell it, binding the other!</li>
  <li><strong>B:</strong> You pay a freelance mobile developer ₦1.2 million to build the app, with no written IP assignment. → <strong>The freelancer owns the copyright</strong> until assigned to you in writing (<strong>Copyright Act 2022, ss. 28(1) &amp; 30(3)</strong>).</li>
  <li><strong>C:</strong> You build the hackathon prototype during your internship at a Lagos fintech. → <strong>It depends on your internship contract.</strong> The author owns unless an agreement states otherwise (<strong>s. 28(1)</strong>)—always read employment/internship IP clauses before signing!</li>
  <li><strong>D:</strong> You embed a GPL-licensed open-source library and distribute your commercial app. → <strong>You may be forced to open-source your own code</strong> because GPL is a copyleft license—the license terms decide.</li>
</ol>
<div class="ok"><strong>0.5 + 0.5 Exam Habit:</strong> Never just write "the freelancer owns it." Write: "Under Nigeria's <strong>Copyright Act 2022, ss. 28(1) &amp; 30(3)</strong> (0.5), paying ₦1.2m does not transfer IP automatically—the freelancer retains software copyright as a literary work until a written IP Assignment Agreement is signed (0.5)."</div>`
    },
    {
      h: 'Worked example 2 (exam level): Due-Diligence Crisis Audit — QuickNaira & StudyGPT (10 marks)',
      html: `<p><strong>Scenario (from Revision Test 5):</strong> During a \$12M acquisition Data Room audit of 3-year-old Lagos startup <em>QuickNaira</em>, lawyers uncover: (1) an agency built the mobile app with no written IP assignment and a departed co-founder still holds 20% unvested equity; (2) sign-up collects BVN, NIN, live GPS, and mother's maiden name with no DPIA; (3) late-repayment scripts shame borrowers' contacts on WhatsApp; (4) <em>StudyGPT</em> was trained on pirated Telegram PDF textbooks and gives unverified financial advice; (5) the CTO paid a hacker \$15,000 in crypto with an NDA after a 40,000-record GitHub-key breach and never told the board or NDPC.</p>
<div class="ok">
  <ol class="steps">
    <li><strong>Red Flag 1 (Stage 1 — Idea):</strong> Violates <strong>Copyright Act 2022, ss. 28(1) &amp; 30(3)</strong> (agency owns mobile code) + missing vesting/founders' agreement (<em>Snapchat</em> \$157.5m precedent). <em>Exit impact:</em> Acquirer refuses to buy unowned IP with 20% dead equity.</li>
    <li><strong>Red Flag 2 (Stage 2 — Early):</strong> Violates <strong>NDPA 2023, s. 24</strong> (data minimization) &amp; <strong>GAID 2025, Art. 28</strong> (mandatory DPIA), risking <em>NDPC v. Fidelity Bank</em> (₦555.8m) / <em>Meta</em> (\$220m) penalties and forced code rewrites.</li>
    <li><strong>Red Flag 3 (Stage 3 — Scale):</strong> Violates <strong>FCCPC DEON Consumer Lending Regulations 2025</strong> (max <strong>₦100m or 1% turnover</strong> + up to <strong>5-year director ban</strong>; <em>Soko Loans</em> ₦10m NITDA precedent). Moved from pre-2025 "Danger Zone" to "Stop."</li>
    <li><strong>Red Flag 4 (Stage 1/3 — Data &amp; AI):</strong> Violates Copyright Act 2022 + <strong><em>Bartz v. Anthropic</em></strong> (\$1.5bn settlement for pirated books vs. fair use for lawfully bought books) and <strong><em>Magnifica Humanitatis</em> / Deck 6 Slide 6</strong> (non-deterministic LLMs without ethical/human guardrails harm students' dignity and financial safety).</li>
    <li><strong>Red Flag 5 (Stage 4 — Growth):</strong> Violates <strong>NDPA 2023, s. 40</strong> (<strong>72-hour</strong> NDPC breach clock) and mirrors <strong><em>Uber 2016</em></strong> (\$100k "bug bounty" cover-up → \$148m settlement + CSO criminal conviction), collapsing the \$12M deal (contrast <em>Paystack/Stripe</em>: "Buyers pay for what they can verify").</li>
  </ol>
</div>`
    },
    {
      h: 'Common mistakes and traps',
      html: `<ul>
  <li><strong>Assuming paying a freelancer transfers copyright automatically:</strong> False under <strong>Copyright Act 2022, ss. 28(1) &amp; 30(3)</strong>! Without a written IP Assignment, the freelancer still owns the app you paid ₦1.2m for.</li>
  <li><strong>Thinking a raw startup idea is protected by copyright:</strong> Ideas alone are NOT copyrighted (Slide 16); protect ideas via confidentiality, NDAs, and CIIPAs, and software <em>code</em> as a literary work under Copyright Act 2022.</li>
  <li><strong>Mixing up the 72-hour NDPC and 48-hour NCC breach clocks:</strong> <strong>72 hours → NDPC</strong> (NDPA 2023, s. 40) for personal-data breaches risking users' rights; <strong>48 hours → NCC</strong> (Internet Code of Practice 2026) specifically for internet access providers.</li>
  <li><strong>Thinking "Legal = Ethical":</strong> The 2×2 matrix proves actions can be <em>Legal = Yes, Ethical = No</em> (<strong>The Danger Zone</strong>, like pre-2025 loan-app shaming)—and regulators inevitably catch up with severe fines.</li>
  <li><strong>Misstating <em>Bartz v. Anthropic</em>:</strong> Distinguish BOTH halves accurately: training on <em>lawfully bought and scanned books</em> = <strong>fair use</strong> (June 2025), whereas using <em>pirated library copies</em> = <strong>\$1.5bn settlement</strong> (~$3,000/book, July 2026).</li>
</ul>`
    },
    {
      h: 'How it connects',
      html: `<p>Topic I8 wraps legal and ethical accountability around the entire course: it formalizes <strong>I1's</strong> core values into the <em>"Should we?"</em> matrix and <em>Magnifica Humanitatis</em>; protects the <strong>I2/I3</strong> venture's equity, cap table, and source code from day one; enforces privacy-by-design on <strong>I4's</strong> data-driven opportunities and <strong>I7's</strong> digital marketing sign-up/growth funnels; and supplies the ethical and legal guardrails demanded by <strong>I6's</strong> non-deterministic Generative AI and Organizational AI Readiness challenges.</p>`
    },
    {
      kind: 'exam',
      h: 'In the exam',
      html: `<p>Although absent from the Feb 2026 exam (since the TLP Advisory lecture was introduced for 2026/27), Topic I8 directly fulfills Course Objective 4 and Learning Outcome 6 and has <strong>high probability of appearing as a 2026/27 exam scenario or compulsory sub-question</strong>! Memorize: the 5 stages + 5 slogans, exact Nigerian statute names/years/sections (<strong>Copyright Act 2022 ss. 28(1), 30(3), 30(5)</strong>; <strong>CAMA 2020</strong>; <strong>Nigeria Startup Act 2022</strong>; <strong>NDPA 2023 ss. 24, 40</strong>; <strong>GAID 2025 Art. 28</strong>; <strong>FCCPC DEON 2025</strong>), the 2×2 Legal/Ethical matrix, all 6 team roles, <em>Magnifica Humanitatis</em>, and the headline figures of all 9 real cases (<em>Snapchat, Bartz v. Anthropic, Fidelity Bank, Soko Loans, Builder.ai, Uber, Dash, Meta/WhatsApp, Paystack/Stripe, Jumia, FTX</em>).</p>`
    }
  ],
  qa: [
    {
      kind: 'Exam style',
      marks: 4,
      q: 'Under Nigeria\'s Copyright Act 2022, explain who owns software code in (a) an unsigned co-founder hackathon and (b) a paid ₦1.2m freelance build with no written assignment, citing exact sections.',
      a: `<p>Software source code is protected as a <strong>literary work</strong> under Nigeria's <strong>Copyright Act 2022</strong>. (a) In an unsigned co-founder hackathon, <strong>both friends own the code jointly as co-owners</strong> under <strong>section 30(5)</strong>—meaning either co-owner can license or sell it and legally bind the other (2 marks). (b) When you pay a freelancer ₦1.2m with no written IP assignment clause, <strong>the freelancer retains full copyright</strong> under <strong>sections 28(1) and 30(3)</strong> until they explicitly assign it to the company in writing (2 marks).</p>`
    },
    {
      kind: 'Understanding',
      q: 'State the three pillars of Privacy by Design (Deck 5.1 Slide 21) with their exact Nigerian statutory references, and explain why "Privacy added later means code rewritten later."',
      a: `<p>Deck 5.1 Slide 21 teaches three pillars: (1) <strong>Collect Less (Data Minimization)</strong>—collect only personal fields strictly required for a stated purpose (<strong>NDPA 2023, s. 24</strong>); (2) <strong>Secure by Default</strong>—build encryption and strict access controls from the very first commit; and (3) <strong>Document It</strong>—complete a <strong>DPIA</strong> demonstrating privacy by design and by default (<strong>GAID 2025, Art. 28</strong>). Bolting privacy onto an already-built app forces painful database migrations, schema stripping, and security re-architecture—and leaves startups exposed to penalties like the <strong>₦555.8m NDPC fine on Fidelity Bank (2024)</strong>.</p>`
    },
    {
      kind: 'Application',
      q: 'Use the "Can we? (Legal) vs. Should we? (Ethical)" 2×2 matrix to analyze pre-2025 vs. post-2025 Nigerian loan apps shaming borrowers\' phone contacts.',
      a: `<p>Before 2025, contact-list shaming sat in <strong>The Danger Zone</strong> (<em>Legal = Yes/grey, Ethical = No</em>): startups exploited regulatory gaps to double collections even though harassing innocent relatives violated user dignity (though NITDA still fined <strong>Soko Loans ₦10m in 2021</strong>). With the <strong>FCCPC DEON Consumer Lending Regulations 2025</strong> (fines up to <strong>₦100m or 1% of turnover</strong> plus up to <strong>5-year director bans</strong>) and NDPA 2023 enforcement, contact shaming moved squarely into the <strong>Stop</strong> quadrant (<em>Legal = No, Ethical = No</em>). The lesson: the Danger Zone is temporary—ethics anticipates where law is heading.</p>`
    },
    {
      kind: 'Understanding',
      q: 'Compare the Uber (2016) breach cover-up with the mandatory breach notification clocks and three Growth-Stage governance rules taught in Deck 5.1 Slides 31 & 33.',
      a: `<p>In 2016, attackers stole GitHub credentials and cloud keys to exfiltrate data on <strong>~57 million Uber riders and drivers</strong>; instead of disclosing it, Uber paid attackers <strong>\$100,000</strong> disguised as a "bug bounty" with NDAs, resulting in a <strong>\$148m settlement</strong> with 50 US states &amp; DC (2018) and the criminal conviction of Uber's former security chief (2022). Deck 5.1 Slide 33 codifies the exact opposite rules for Nigerian startups: obey the <strong>72-hour clock to notify NDPC</strong> (<strong>NDPA 2023, s. 40</strong>) and <strong>48-hour clock to NCC</strong> for internet access providers (<strong>Internet Code of Practice 2026</strong>), let <em>bad news travel up fast</em> so the board hears it first, report honest numbers, and <em>never pay hackers for silence</em>.</p>`
    },
    {
      kind: 'Application',
      q: 'What did Bartz v. Anthropic (2025–2026) decide about AI training datasets, and how does Magnifica Humanitatis complement this legal rule for a student building TutorAI?',
      a: `<p>In <strong><em>Bartz v. Anthropic</em></strong> (Deck 5.1 Slide 14), the court held that training an AI model on <em>lawfully bought and scanned books</em> qualified as <strong>fair use</strong> (June 2025), whereas training on <em>pirated library copies</em> triggered a massive <strong>\$1.5bn settlement</strong> (~$3,000 per book, July 2026)—proving dataset provenance and licensing are essential at Stage 1. Complementing the law, <strong><em>Magnifica Humanitatis</em></strong> (Pope Leo XIV, May 2026 — Deck 6 Slide 6) ensures TutorAI rejects the technocratic "Tower of Babel" mindset and upholds human dignity, truth, and non-neutrality of technology by citing sources honestly, preventing harmful hallucinations, and keeping students' intellectual agency at the centre.</p>`
    },
    {
      kind: 'Tricky',
      q: 'Contrast Paystack/Stripe (2020) with Jumia (2019–2020) and Dash (2023) to explain the Stage-5 slogan "A clean house sells."',
      a: `<p>When Stripe acquired Nigeria's <strong>Paystack for \$200m+ in October 2020</strong>, clean contracts, verifiable IP ownership, reconciled cap tables, and transparent metrics enabled the deal to close smoothly—illustrating <em>"Buyers pay for what they can verify."</em> Conversely, <strong>Dash (Ghana, 2023)</strong> raised ~\$86m but collapsed after internal audits exposed overstated user numbers, while <strong>Jumia</strong> faced a short-seller report after its \$14.50 NYSE IPO exposing 2018 sales-agent fraud and paid a <strong>\$5m</strong> investor settlement. Every shortcut taken in Stages 1–4 surfaces inside the Stage-5 Data Room and either destroys valuation or kills the company outright.</p>`
    }
  ]
}
]);

/* 50-sen322-80-defs.js */
addDefs('sen322', [
  { term: 'Creativity (Etymology)', def: '<p>From the Latin word <em>creāre</em> — "to cause to exist; the ability to make something exist." Thinking up new things; generation of new ideas.</p>', src: 'Deck 1 Slide 2; Deck 2 Slide 1' },
  { term: 'Creativity (Sternberg & Lubart)', def: '<p>"The ability to produce work that is both <strong>novel</strong> (i.e., original, unexpected) and <strong>appropriate</strong> (i.e., useful, adaptive concerning task constraints)."</p>', src: 'Deck 1 Slide 3' },
  { term: 'Creativity (David Tanner)', def: '<p>"Generation of novel and useful ideas."</p>', src: 'Deck 1 Slide 3' },
  { term: 'Idea vs. Concept', def: '<p>An <strong>Idea</strong> is the raw mental spark ("what you come up with"); a <strong>Concept</strong> is the structured, articulated model ("how you transmit and formulate the idea") so others can evaluate and act on it.</p>', src: 'Note 3 (Topic 1)' },
  { term: 'Efficiency vs. Effectiveness', def: '<p><strong>Efficiency</strong> is doing things right (optimal utilization of resources, minimizing cost/time per output). <strong>Effectiveness</strong> is doing the right things (achieving the required outcome or impact). High-yield creativity targets Reward / Effort &gt; 1.</p>', src: 'Deck 1 Slide 4; Note 3' },
  { term: 'Computing Hierarchy Stack', def: '<p>Physical-to-virtual stack: <strong>Physicists</strong> (semiconductors/physical laws) → <strong>Electronic Engineers</strong> (circuitry/transistors) → <strong>Computer Scientists</strong> (algorithms/RAM/computability) → <strong>Software Engineers</strong> (logical abstractions &amp; dependable systems) → <strong>Data Scientists / AI Engineers</strong> (virtualization, modeling &amp; automated intelligence).</p>', src: 'Note 2 (Topic 1)' },
  { term: 'Fixed-Talent ("Lone Genius") Myth', def: '<p>The false belief that only a few individuals are naturally born creative. Every human has creative potential; creativity is a <strong>learnable skill</strong> actualized through concrete habits (idea journaling, mind mapping, questioning assumptions) rather than resting on laurels.</p>', src: 'Deck 1 Slide 5; CA 1 Marking Guide Q1c' },
  { term: '2×2 Cognitive Compass', def: '<p>Axes: <strong>Optimism vs. Pessimism</strong> (emotional posture) and <strong>Idealism vs. Realism</strong> (posture toward constraints). The creative sweet spot is <strong>Optimistic Realism</strong> — imagining bold possibilities while respecting technical and market realities.</p>', src: 'Note 4 (Topic 1)' },
  { term: 'Lateral vs. Vertical Thinking (Edward de Bono)', def: '<p><strong>Vertical thinking</strong> progresses logically step-by-step within an existing frame; <strong>lateral thinking</strong> steps sideways to reframe problems, challenge assumptions, and generate shocking or unconventional connections. Brainstorming is a lateral thinking process.</p>', src: 'Deck 1 Slide 9; Note 4' },
  { term: 'Brainstorming Rules (Individual vs. Group + Mind Maps)', def: '<p>Absolute <strong>deferral of criticism and analysis</strong> during idea generation (evaluate only at the end). <strong>Individual brainstorming</strong> yields a wider initial range free of egos (aided by <strong>Mind Maps</strong>); <strong>group brainstorming</strong> enriches and develops ideas via varied team experiences. Best practice combines individual first, then group.</p>', src: 'Deck 1 Slides 9–13; CA 1 Marking Guide Q1b' },
  { term: 'Personal Creative Process (4 Steps)', def: '<p>1. <strong>Define Success</strong> (concrete, definite, time-bound goals; intrinsic/extrinsic motivation); 2. <strong>Develop the Toolkit</strong> (Characteristics, Skills, Resources); 3. <strong>Define Core Values</strong> (narrow 10 → 5 → 3 and pass the core-value tests); 4. <strong>Articulate the Vision</strong> (vividly picture future state).</p>', src: 'Deck 1 Slides 14–34; Note 5' },
  { term: 'Core-Value Tests', def: '<p>Values are truly "core" only if you honestly answer <em>Yes</em> that you would build a company around them regardless of industry, uphold them 100 years into the future, hold them even at a competitive disadvantage, exclude consistent violators, and live by them even without external reward.</p>', src: 'Deck 1 Slides 29–32' },
  { term: 'Innovation (Etymology)', def: '<p>From Latin <em>innovare</em> ("to renew, alter"), derived from <em>novus</em> ("new"). In a chain of causality, <strong>creativity gives birth to innovation</strong>.</p>', src: 'Deck 2 Slide 1' },
  { term: 'Creativity vs. Innovation (Theodore Levitt, 1963)', def: '<p><strong>Creativity = Ideas Generation</strong>; <strong>Innovation = Ideas + Action</strong>. Innovation is the process of taking a novel idea and turning it into a market offering that delivers customer value.</p>', src: 'Deck 2 Slide 2' },
  { term: 'Peter Drucker on Innovation', def: '<p><strong>"Innovate or die"</strong> — in a period of rapid change, not moving forward is moving backward. "The goal of innovation is positive change, to make someone or something better."</p>', src: 'Deck 2 Slide 4' },
  { term: 'PwC / Cox Review (2006) Benchmark', def: '<p>Top innovators generate <strong>over 75% of their revenue from products not in existence five years earlier</strong>, sustained by a virtuous circle between ambitious businesses and a flourishing creative community.</p>', src: 'Deck 2 Slides 5–6' },
  { term: 'David Sarnoff Paradigm (Invention vs. Innovation)', def: '<p>The first black-and-white TV was merely an interesting laboratory <em>invention</em>; <strong>David Sarnoff</strong> achieved true <em>innovation</em> by creating a national broadcast network delivering programming to audiences, generating customer value and sustained profit.</p>', src: 'Deck 2 Slide 11 (Carlson & Wilmot)' },
  { term: 'User-Led, Collective & Collaborative Innovation', def: '<p><strong>User-led:</strong> lead users drive improvements; <strong>Collective:</strong> decentralized commons peer production (Wikipedia, Linux); <strong>Collaborative:</strong> inviting external problem solvers across organizational boundaries (e.g., <strong>InnoCentive</strong>, "where problem seekers find problem solvers").</p>', src: 'Deck 2 Slide 9' },
  { term: 'Carlson & Wilmot\'s Five Disciplines of Innovation', def: '<p>SRI International model: 1. <strong>Important Needs</strong>; 2. <strong>Value Creation</strong> (NABC &amp; review forums); 3. <strong>Innovation Champions</strong>; 4. <strong>Innovation Teams</strong> (cross-functional from day one); 5. <strong>Organizational Alignment</strong> (vision, values, resources).</p>', src: 'Deck 2 Slides 13–14 (Exam Q1b = 10 mks)' },
  { term: 'SRI Quantitative NABC Framework', def: '<p>Value proposition methodology covering four equal parts with hard numbers: <strong>N</strong>eed (quantified customer pain), <strong>A</strong>pproach (defensible solution), <strong>B</strong>enefits per cost (measurable ROI/impact vs. cost), and <strong>C</strong>ompetition (why we beat alternatives) — distilled into a memorable one-sentence answer to <em>"Why will we win?"</em></p>', src: 'Deck 2 Slides 15–23 (Exam Q3a = 10 mks)' },
  { term: 'Entrepreneurship (Etymology & Stanford Definition)', def: '<p>From French <em>entreprendre</em> ("to undertake"). Stanford Online: <em>"Understanding when you have an opening in the marketplace that no other provider is meeting and having the business sense to know how to go after this new opportunity at the right time."</em></p>', src: 'Deck 3 Slide 3; Note 9; Reading 1' },
  { term: 'Intrapreneurship (Corporate Entrepreneurship)', def: '<p>Large enterprises emulating entrepreneurial innovation internally by empowering employees to build new products or venture units using corporate capital and distribution.</p>', src: 'Deck 3 Slides 3–4' },
  { term: 'Risk-Reward Ladder (Creative vs. Innovator vs. Entrepreneur)', def: '<p>The <strong>Entrepreneur</strong> carries the highest financial, operational, and reputational risk (above the creative and the innovator) and therefore stands to capture the highest potential equity reward.</p>', src: 'Deck 3 Slide 2' },
  { term: 'Eight Forms of Entrepreneurship', def: '<p>1. <strong>Startup (Scalable)</strong>; 2. <strong>Small Business</strong>; 3. <strong>Social</strong>; 4. <strong>Innovator / Inventor</strong>; 5. <strong>Hustle (Hustler)</strong>; 6. <strong>Serial</strong>; 7. <strong>Corporate (Intrapreneurship)</strong>; 8. <strong>Lifestyle</strong>.</p>', src: 'Deck 3 Slide 4; Notes 9–11' },
  { term: 'Tech Business vs. Tech-Enabled Business', def: '<p>A <strong>Tech Business</strong> would not exist without technology — <em>"building tech for business"</em> (e.g., Paystack, OpenAI). A <strong>Tech-Enabled Business</strong> uses software/hardware to optimize a traditional business — <em>"using tech to facilitate business"</em> (e.g., Domino\'s ordering app, GPS fleet tracking).</p>', src: 'Deck 3 Slide 5' },
  { term: 'Equity Financing vs. Debt Financing', def: '<p><strong>Equity financing</strong> sells ownership shares (no fixed monthly repayment, but dilutes control/equity); <strong>Debt financing</strong> borrows loans (preserves 100% ownership, but mandates fixed principal + interest repayments regardless of revenue).</p>', src: 'Note 9 (Topic 3)' },
  { term: 'Opportunity Seeking (Proactive)', def: '<p>Not waiting for opportunities to fall in your lap: deliberately practicing experimentation, networking, exploring unmet markets, anticipating future trends, setting clear goals, and asking <em>"What opportunities are competitors missing?"</em></p>', src: 'Deck 4 Slide 3 (Exam Q5a)' },
  { term: 'Opportunity Spotting (Reactive)', def: '<p>Cultivating situational awareness to recognize existing visible problems, market gaps, or regulatory shifts that cross your path.</p>', src: 'Deck 4 Slide 3 (Exam Q5a)' },
  { term: 'Six IT Entrepreneurial Opportunity Categories', def: '<p>1. <strong>Societal Challenges by Sectors</strong>; 2. <strong>Personal Challenges</strong>; 3. <strong>Regulation-Induced</strong>; 4. <strong>Tech-Trend Induced</strong> (Web Evolution); 5. <strong>Deep Tech Challenges</strong>; 6. <strong>Data-Driven</strong> (and AI Leverage).</p>', src: 'Deck 4 Slide 2; Deck 6 Slides 2–5' },
  { term: 'Web Evolution Stack (Interface / Logic / Data)', def: '<p><strong>PC Era:</strong> Desktop / Programs / Database; <strong>Web 1.0:</strong> Browser / Website / Servers; <strong>Web 2.0:</strong> Mobile / Apps / Cloud; <strong>Web 3.0:</strong> AR-VR-IoT / A.I. / Blockchain.</p>', src: 'Deck 6 Slide 2 Diagram' },
  { term: 'Treacy & Wiersema (1995) Competitive Strategy', def: '<p>From <em>The Discipline of Market Leaders</em>: meet market expectations in all three disciplines and <strong>go beyond expectations (excel) in ONE</strong>: (1) <strong>Product Leadership</strong> (superior, better-than-rivals products), (2) <strong>Cost Effectiveness / Cost Leadership</strong> (lowest profitable price — vulnerable if a rival cuts costs further), (3) <strong>Customer Intimacy</strong> (personalized service &amp; customized products).</p>', src: 'Deck 4 Slides 5–8' },
  { term: 'Brand Identity, Brand Image & Brand Equity', def: '<p><strong>Brand Identity:</strong> how the company defines/presents itself; <strong>Brand Image (Elicited):</strong> how customers actually perceive the brand; <strong>Brand Equity (Potential):</strong> accumulated commercial value and trust.</p>', src: 'Note 14; Deck 4 Slide 4' },
  { term: 'Crossing the Chasm (Geoffrey Moore)', def: '<p>Guiding a technology product across the adoption gap separating tech-enthusiast <strong>Early Adopters</strong> from pragmatic <strong>Mainstream Adoption</strong>, where reliability and trust matter more than novelty.</p>', src: 'Note 13 (Topic 5)' },
  { term: 'Cash Cow', def: '<p>A stable, strong-market-share product that consistently generates substantial cash flow ("gives a lot of money") to sustain the business and finance future innovations.</p>', src: 'Note 13; Deck 6 Slide 9' },
  { term: 'Market Share Formula (Adam Hayes, Investopedia)', def: '<p><code>Market Share (%) = (Company\'s Total Sales [Revenue or Units] ÷ Total Industry Sales) × 100</code>. Measures competitiveness, economies of scale, and customer preference.</p>', src: 'Deck 6 Slide 9; Required Reading 2' },
  { term: 'Profitability vs. Market Share Synthesis', def: '<p><strong>HBR 1975 (Buzzell et al.):</strong> higher share drives higher ROI via scale/power. <strong>Modern view:</strong> weaker direct correlation (buying share via discounts hurts margins). <strong>Tech Entrepreneurship synthesis:</strong> share still signals competitive strength, customer preference, revenue stability, brand recognition, ability to innovate, and long-term growth (Cash Cow).</p>', src: 'Deck 6 Slide 9; Note 13' },
  { term: 'Four Exact Types of Innovation (SEN 322)', def: '<p><strong>1. Sustaining</strong> (improving existing products for current high-end customers); <strong>2. Incremental</strong> (small, low-risk continuous refinements); <strong>3. Disruptive</strong> (simpler, cheaper, accessible model for underserved segments that climbs upmarket); <strong>4. Radical</strong> (breakthrough R&amp;D creating a brand-new market). <em>(NOT Architectural!)</em></p>', src: 'Deck 6 Slide 10 (data3.xml); IMD & Stanford Reading 3; Exam Q2a' },
  { term: 'Ansoff Product-Market Growth Matrix', def: '<p>2×2 growth strategies ordered by risk: <strong>Market Penetration</strong> (Existing product, Existing market — lowest risk), <strong>Market Development</strong> (Existing product, New market — moderate), <strong>Product Development</strong> (New product, Existing market — moderate–high), <strong>Diversification</strong> (New product, New market — highest risk).</p>', src: 'Deck 6 Slide 12 (data4.xml)' },
  { term: 'Internet vs. World Wide Web & Web 101 Milestones', def: '<p><strong>Internet</strong> = network of networks (1960s <strong>ARPANET</strong>; <strong>Leonard Kleinrock</strong> packet switching; <strong>1983 NSFNET</strong> backbone). <strong>Web (WWW)</strong> = document-publishing system invented by <strong>Sir Tim Berners-Lee (1989 CERN)</strong> via <strong>HTTP, HTML, URL/URI</strong>. Email uses <strong>SMTP, POP3, IMAP</strong>.</p>', src: 'Note 12' },
  { term: 'SILST (Onobhayedo, 2021, CAIS Vol. 48 Art. 36)', def: '<p><strong>Sensibility, Interactivity, and Logistical Support Theory</strong> — unified media-capacity framework replacing legacy theories/buzzwords across 3 dimensions: <strong>Sensibility Support (SST)</strong> (sensory perceptibility), <strong>Interactivity Support (IST)</strong> (timely two-way/multi-way engagement), and <strong>Logistical Support (LST)</strong> (navigation, search, storage, mobile/cloud ubiquity).</p>', src: 'Deck 6 Slide 11; Required Reading 4' },
  { term: 'GOFAI vs. Generative AI / LLMs', def: '<p><strong>GOFAI</strong> is <em>deterministic by construction</em>, handling uncertainty deterministically via <strong>fuzzy logic</strong> (vagueness), <strong>non-monotonic logic</strong> (tentative defaults revised with new data), and <strong>possibility theory</strong> (graded confidence). <strong>Generative AI / LLMs</strong> estimate probabilities via deep learning and are <em>non-deterministic by design</em>, demanding policy and ethical guardrails.</p>', src: 'Deck 6 Slide 6' },
  { term: 'Organizational AI Readiness & OAAD (Onobhayedo et al., 2026)', def: '<p><strong>AI Readiness:</strong> "The organization\'s capacity and disposition to deploy and use AI technology tools in ethical, responsible, and accountable ways that add value." Addresses <strong>9 AI Adoption Challenges</strong> (strategy, data/privacy, legacy/ERP integration, skills, infra, ethics, regulation, accountability, hallucinations) via the <strong>Organizational AI Adoption Dashboard (OAAD)</strong>.</p>', src: 'Required Reading 5 (JCIS 2026)' },
  { term: 'Marketing vs. Advertising vs. Sales & AIDA', def: '<p><strong>"Marketing is a build-up to sales"</strong>; advertising is only one component inside marketing. <strong>AIDA</strong> = <strong>Awareness → Interest → Desire → Action</strong> (extended in digital funnels to Conversion &amp; Retention / Chaffey <strong>RACE</strong>: Reach, Act, Convert, Engage).</p>', src: 'Note 14; Exam Q1e (Outside slides)' },
  { term: 'Marketing (Kotler & Levy, 1969)', def: '<p><em>"Marketing is that function of the organization that can keep in constant touch with the organisation\'s consumers, read their needs, develop products that meet these needs, and build a programme of communications to express the organisation\'s purposes."</em> Key principle: <strong>"Marketing is not exclusive to a Department."</strong></p>', src: 'Deck 7 Slide 2 (Journal of Marketing 33(1):10–15)' },
  { term: 'Digital Strategy & Digital Marketing Strategy (Caddel, 2013)', def: '<p><em>"A digital strategy is a plan to accomplish something with the benefit of digital tools"</em> (Caddel, 2013). A <strong>Digital Marketing Strategy</strong> is a plan to accomplish marketing with the benefit of digital tools, keeping in mind the <strong>conditions of the digital customer</strong>.</p>', src: 'Deck 7 Slide 11' },
  { term: 'Digital Marketing Process (Think → Create → Engage → Optimise)', def: '<p>Deck 7\'s four-stage framework: <strong>1. Think</strong> (think strategically about customer conditions &amp; models before content creation); <strong>2. Create</strong> (build valuable digital assets — web/mobile, web writing, multimedia, landing pages); <strong>3. Engage</strong> (activate 9 channels: SEM, online ads, email, affiliates, social, mobile, Web PR, ORM, CRM); <strong>4. Optimise</strong> (analyse &amp; measure AIDA metrics across Paid/Owned/Earned media to lift conversions).</p>', src: 'Deck 7 Slides 4–9, 28–41; Exam Q1e' },
  { term: 'Seven Conditions of the Digital Customer', def: '<p>1. Empowered <strong>prosumer</strong>; 2. <strong>Device convergence</strong> (services, tools, devices, formats); 3. <strong>Mobile</strong>; 4. Uses the Web across <strong>3 dimensions</strong> (Knowledge/SEO, People/SMO, Services/XaaS); 5. Exposed to info overload → <strong>Attention Economy &amp; Bounded Rationality</strong>; 6. <strong>Precision segmentation</strong>; 7. <strong>Near-total measurability</strong>.</p>', src: 'Deck 7 Slides 12–20' },
  { term: 'Three Dimensions of the Web (Knowledge, People, Services) & XaaS', def: '<p><strong>Web of Knowledge:</strong> UGC (lowered entry barrier), collective intelligence, and <em>Logistical/Organizational Media</em> pointing seekers to relevant info (drives <strong>SEO</strong>). <strong>Web of People:</strong> Social media heart with social presence awareness &amp; social graphs (drives <strong>SMO</strong>). <strong>Web of Services:</strong> <strong>XaaS (Anything as a Service)</strong> — sales offerings, entertainment, infrastructure, tools, news.</p>', src: 'Deck 7 Slides 13–17' },
  { term: 'Herbert Simon\'s Bounded Rationality & Attention Economy', def: '<p>Because digital customers face abundant information, <strong>attention — NOT information — is the scarce commodity</strong> (<em>Attention Economy</em>: exchange attention for value or lose the customer). Under <strong>Herbert Simon\'s Bounded Rationality</strong>, human decisions are limited by available <em>information</em>, <em>cognitive limitations</em>, and <em>finite time</em> — making top search-result ranking decisive.</p>', src: 'Deck 7 Slides 18–19; Exam Q4c' },
  { term: '4Cs of Marketing Communication (Jobber & Fahy, 2009)', def: '<p>1. <strong>Clarity</strong> (a clear idea and a simple message); 2. <strong>Credibility</strong> (credible in your customer\'s mind); 3. <strong>Consistency</strong> (a consistent message to break through the myriad of communications); 4. <strong>Competitiveness</strong> (the idea needs a competitive edge). Used to build your OVP. <em>Do not confuse with Lauterborn\'s 4Cs of Marketing Mix!</em></p>', src: 'Deck 7 Slide 21; Note 15; Exam Q4a' },
  { term: 'Online Value Proposition — OVP (SmartInsights / Deck 7)', def: '<p>Closely tied to brand positioning, answering: <em>Who are we? What do we offer? Which markets do we serve? What makes us different?</em> <strong>OVP = Brand Adding Value to Customer</strong> (do my job, develop/learn, look good, entertain me, select/use products) and determines whether customers <strong>click, return, register, and buy</strong>.</p>', src: 'Deck 7 Slides 22–24; Exam Q4d' },
  { term: 'Converged Media Strategy & Three Overlap Zones', def: '<p>Unifies <strong>Owned Media</strong> (brand/corporate website &amp; values-driven content), <strong>Paid Media</strong> (traditional adverts), and <strong>Earned Media</strong> (organic UGC &amp; press) plus 3 overlap zones: <strong>Promoted Content</strong> (Paid+Owned: paid search, paid feed discovery, promoted tweets), <strong>Sponsored Customer/User</strong> (Paid+Earned: sponsored blogger/comments/press), and <strong>Organically Generated Media around Owned</strong> (Owned+Earned: feedback, ratings/comments, search indexing, earned feed discovery).</p>', src: 'Deck 7 Slides 25–27; Exam Q4b' },
  { term: 'The Search Ecosystem (Users, Search Engines, SEOs)', def: '<p>Three actors with varied interests: <strong>Users</strong> (want best info, don\'t care where it comes from); <strong>Search Engines</strong> (gain users via relevant info to sell ads); <strong>SEOs</strong> (provide info to users to grow audience). True optimisation aligns all three.</p>', src: 'Deck 7 Slide 31' },
  { term: 'AIDA × Paid/Owned/Earned Optimisation Metrics', def: '<p>Aligns <strong>Marketing Objectives</strong> (Awareness → Image → Purchase/Repurchase) and <strong>AIDA</strong> (Attention → Interest → Desire → Action) with concrete KPIs: <strong>Paid</strong> (reach, impressions, affinity, CTR, conversion); <strong>Owned</strong> (first vs. repeat visitors, avg. length/page views, <strong>bounce rate</strong>, satisfaction, conversion); <strong>Earned</strong> (blog/forum mentions, tweets, brand searches, fans, <strong>sentiment/tonality [positive/neutral/negative]</strong>).</p>', src: 'Deck 7 Slides 33–41' },
  { term: 'Experiential Marketing — Schmitt\'s 5 SEMs', def: '<p>Bernd Schmitt\'s Strategic Experiential Modules: <strong>Sense</strong> (sensory appeal), <strong>Feel</strong> (emotions), <strong>Think</strong> (cognitive engagement), <strong>Act</strong> (behaviour/lifestyle), and <strong>Relate</strong> (social identity/community) — designed to be inter-used with Digital Marketing.</p>', src: 'Syllabus Week 12; Deck 6 Slide 8; Note 15 (Outside Deck 7)' },
  { term: 'Five Startup Stages & Takeaway Slogans ("From Idea to Exit")', def: '<p>1. <strong>Idea Stage</strong> (<em>Write it down</em>); 2. <strong>Early Stage</strong> (<em>Build privacy in</em>); 3. <strong>Scale Stage</strong> (<em>Ask "should we?"</em>); 4. <strong>Growth Stage</strong> (<em>Bad news travels up, fast</em>); 5. <strong>Late Stage / Exit</strong> (<em>A clean house sells</em>). Core thesis: <em>"Every problem at exit was planted at the idea stage."</em></p>', src: 'Deck 5.1 Slides 5, 44 (TLP Advisory)' },
  { term: 'Copyright Act 2022 (Nigeria — Software Code Rules)', def: '<p>Protects software code as a <strong>literary work</strong>. <strong>s. 30(5):</strong> unsigned hackathon co-builders are joint co-owners (either can license/bind the other); <strong>ss. 28(1) &amp; 30(3):</strong> paid freelancer owns copyright until assigned in writing; <strong>s. 28(1):</strong> author owns unless employment/internship contract says otherwise. Ideas alone need <strong>NDAs/CIIPAs</strong>; <strong>GPL</strong> copyleft can require releasing source code.</p>', src: 'Deck 5.1 Slides 15–16' },
  { term: 'CAMA 2020 & Nigeria Startup Act 2022', def: '<p><strong>CAMA 2020</strong> governs CAC company incorporation, share structures, cap tables, annual returns, and corporate governance. <strong>Nigeria Startup Act 2022</strong> grants qualifying tech startups the <strong>Startup Label</strong> unlocking tax incentives, seed-fund access, and regulatory sandboxes.</p>', src: 'Deck 5.1 Slide 18' },
  { term: 'NDPA 2023 & GAID 2025 (Privacy by Design & Breach Clock)', def: '<p><strong>NDPA 2023, s. 24:</strong> data minimization (collect only what is needed for a stated purpose). <strong>GAID 2025, Art. 28:</strong> mandatory <strong>DPIA</strong> documenting Privacy by Design &amp; Default. <strong>NDPA 2023, s. 40:</strong> <strong>72-hour</strong> breach notification to NDPC (vs. <strong>48 hours</strong> to NCC under Internet Code of Practice 2026 for ISPs). Precedent: <strong>NDPC v. Fidelity Bank (2024) — ₦555.8m penalty</strong>.</p>', src: 'Deck 5.1 Slides 20–21, 33' },
  { term: 'FCCPC DEON Consumer Lending Regulations 2025', def: '<p>Bans abusive digital-lending practices (such as contact-list shaming seen in <strong>Soko Loans</strong>\' 2021 ₦10m NITDA fine) with penalties up to <strong>₦100m or 1% of turnover</strong> plus <strong>director bans up to 5 years</strong>. (Also note FCCPC\'s <strong>\$220m Meta/WhatsApp</strong> privacy penalty upheld April 2025.)</p>', src: 'Deck 5.1 Slides 25, 32' },
  { term: '"Can we? (Legal) vs. Should we? (Ethical)" 2×2 Matrix', def: '<p>Legal Yes + Ethical Yes = <strong>Build it</strong>; Legal No + Ethical Yes = <strong>Get the licence first</strong> (right idea, wrong order); Legal Yes + Ethical No = <strong>The Danger Zone</strong> (where loan apps lived before 2025); Legal No + Ethical No = <strong>Stop</strong>.</p>', src: 'Deck 5.1 Slide 27' },
  { term: 'Six Startup Governance Roles', def: '<p>1. <strong>Founder / CEO</strong> (vision, fundraising, final calls); 2. <strong>CTO</strong> (architecture, data, security); 3. <strong>Legal Counsel</strong> (contracts, IP, compliance); 4. <strong>Data Protection Officer (DPO)</strong> (NDPA &amp; DPIA); 5. <strong>Investor</strong> (money, terms, governance); 6. <strong>Ethics and Risk Lead</strong> (<em>always asks: "Should we?"</em>).</p>', src: 'Deck 5.1 Slide 41' },
  { term: 'Magnifica Humanitatis (Pope Leo XIV, May 2026)', def: '<p><em>"On Safeguarding the Human Person in the Time of Artificial Intelligence"</em> — contrasts the technocratic "Tower of Babel" (reducing people to data/optimization) with "Jerusalem" (inviolable human dignity, common good, solidarity, subsidiarity, truth, dignity of work, and non-neutrality of technology).</p>', src: 'Deck 6 Slide 6' }
]);

/* 50-sen322-90-past.js */
addPast('sen322', [
  {
    paper: 'CSC/SEN 322 — 2025/2026 First Semester Examination (February 2026 · pq EXAM.pdf)',
    note: 'Time allowed: 2 Hours · Total: 65 Marks · Answer QUESTION ONE (Compulsory, 25 Marks) and any other TWO (2) questions (20 Marks each) from Q2–Q5 · Graded on strict 0.5 named concept/author + 0.5 scenario-linked explanation/action.',
    items: [
      {
        label: 'Q1 (Compulsory) — Brighter Ideas Nigerian Startup Turnaround',
        marks: 25,
        q: `<p>A team of software developers at a Nigerian startup, <strong>Brighter Ideas</strong> hold monthly brainstorming sessions. Over the past year, they have generated over 15 ideas for mobile apps, ranging from a bus tracking app for Lagos commuters to a digital health record for rural clinics. However, only one idea, a simple event reminder app, made it to market and it achieved just 500 downloads in six months. The team is frustrated. They believe that their ideas are creative, but most of them never move beyond the whiteboard, and the ones that do struggle to gain traction.</p>
<p>Recently, the company's leadership has decided to rethink its approach. They want to understand how to turn creative ideas into successful products.</p>
<ol type="a">
  <li>As a consultant, critically discuss and explain to the startups' developers why creativity alone is not sufficient for a product success, using a real-world example. <strong>(3 Marks)</strong></li>
  <li>Using Carlson and Wilmot's Five Disciplines of Innovation, describe how they can structure their innovation process, so they do not rely on creativity alone. <strong>(10 Marks)</strong></li>
  <li>Suggest two methods for identifying entrepreneurial opportunities in the Nigerian tech sector and briefly explain how Brighter Ideas could apply them. <strong>(4 Marks)</strong></li>
  <li>Discuss two key roles of business leadership in guiding innovation and ensuring the team is aligned with the company's strategy. <strong>(2 Marks)</strong></li>
  <li>Briefly outline the stages of the digital marketing process and give one example each of an action Brighter Ideas could take at each stage to improve product adoption. <strong>(4 Marks)</strong></li>
  <li>Propose two digital marketing strategies that Brighter Ideas could use to increase customer engagement. <strong>(2 Marks)</strong></li>
</ol>`,
        a: `<p><strong>(a) Why Creativity Alone Is Insufficient + Real-World Example [3 Marks]:</strong></p>
<p>Under <strong>Theodore Levitt (1963)</strong>, <em>Creativity = Ideas Generation</em>, whereas <em>Innovation = Ideas + Action</em> (0.5). Generating 15 whiteboard ideas does not create a successful product because commercial traction requires validating an urgent customer need, building a sustainable business model, executing engineering and distribution, and delivering measurable customer value—as proven by Brighter Ideas' 14 unlaunched ideas and its 500-download event reminder app (1.5). <em>Real-world example (1.0):</em> As <strong>Carlson &amp; Wilmot (Deck 2 Slide 11)</strong> emphasize, the first <strong>black-and-white television</strong> was merely a clever laboratory invention until <strong>David Sarnoff</strong> innovated by building a broadcast network delivering regular programming into homes (likewise, <strong>Google Glass</strong> was highly creative technologically yet failed commercially due to high cost, privacy backlash, and weak everyday customer value).</p>

<p><strong>(b) Carlson &amp; Wilmot's Five Disciplines of Innovation Applied to Brighter Ideas [10 Marks — 2 Marks per Discipline: 1m named discipline + explanation, 1m Brighter Ideas application]:</strong></p>
<ol class="steps">
  <li><strong>Important Needs (2 mks):</strong> Start from high-impact, painful customer needs rather than merely "interesting" whiteboard ideas. <em>Brighter Ideas action:</em> Stop shipping low-priority event reminders; conduct field interviews with Lagos commuters and rural clinic nurses to verify which problem causes acute pain and willingness to adopt before writing code.</li>
  <li><strong>Value Creation (2 mks):</strong> Systematically prove that customer benefits vastly outweigh adoption costs using a <strong>Quantitative NABC Value Proposition</strong> tested iteratively in peer-review forums ("watering holes") with mock-ups. <em>Brighter Ideas action:</em> Require the Lagos bus-tracker or clinic-record pitch to quantify time/cost savings and beat existing workarounds before approving full development sprints.</li>
  <li><strong>Innovation Champions (2 mks):</strong> Appoint passionate, accountable individuals to drive each project, challenge weak assumptions, and push past inertia. <em>Brighter Ideas action:</em> Assign one dedicated Innovation Champion to own the top validated app from prototype to market launch so it does not die on the whiteboard like the previous 14 ideas.</li>
  <li><strong>Innovation Teams (2 mks):</strong> Form cross-functional teams (developers, UX designers, marketers, costing/business leads) involved <em>from day one</em> rather than programmers working in isolation. <em>Brighter Ideas action:</em> Pair Brighter Ideas' software developers with UX researchers and growth marketers from the outset so usability, onboarding, and distribution are designed alongside the code—preventing another 500-download flop.</li>
  <li><strong>Organizational Alignment (2 mks):</strong> Align selected innovations with the company's vision, core values, competencies, and budget. <em>Brighter Ideas action:</em> Leadership must stop scattering effort across 15 monthly brainstorm ideas and commit focused sprint budgets, launch milestones, and incentives behind 1–2 strategically aligned flagship products.</li>
</ol>

<p><strong>(c) Two Methods for Identifying Opportunities in Nigerian Tech + Application [4 Marks — 2 Marks each: 1m method, 1m Brighter Ideas application]:</strong></p>
<ol>
  <li><strong>Opportunity Seeking (Proactive Customer Discovery &amp; Unmet-Need Research — Deck 4 Slide 3) (2 mks):</strong> Deliberately investigating unexplored markets, interviewing users, and asking what competitors miss. <em>Application:</em> Brighter Ideas can shadow Lagos BRT commuters and rural clinic administrators to discover hidden workflow pains (e.g., offline patient-record syncing or live bus-delay alerts) before building.</li>
  <li><strong>Opportunity Spotting (Scanning Regulatory, Economic &amp; Societal Sector Trends — Deck 4 Slides 2–3) (2 mks):</strong> Cultivating situational awareness of visible government mandates, infrastructure gaps, or cost shocks. <em>Application:</em> Brighter Ideas can track Nigerian health-digitization mandates, CBN fintech compliance rules, or high mobile-data costs to spot urgent, mandatory software needs with built-in demand.</li>
</ol>

<p><strong>(d) Two Key Roles of Business Leadership [2 Marks — 0.5 role + 0.5 alignment link × 2]:</strong></p>
<ol>
  <li><strong>Setting Strategic Direction &amp; Resource Allocation (1 mk):</strong> Defining measurable goals (e.g., active-user adoption and retention KPIs) and allocating engineering budget strictly to 1–2 high-potential projects aligned with Brighter Ideas' core strategy instead of 15 unfocused ideas.</li>
  <li><strong>Championing Accountability &amp; Culture of Disciplined Experimentation (1 mk):</strong> Empowering Innovation Champions, enforcing customer-validation gates before coding, and aligning incentives around delivered customer value rather than raw idea counts.</li>
</ol>

<p><strong>(e) Stages of the Digital Marketing Process (Deck 7 Slides 4–5: Think → Create → Engage → Optimise) + One Action Each [4 Marks — 0.5 stage + 0.5 Brighter Ideas action × 4]:</strong></p>
<ol class="steps">
  <li><strong>1. Think — Strategise (1 mk):</strong> Study the digital conditions of Lagos commuters (mobile-first, scarce attention, high data costs) and formulate a crisp 4Cs/OVP promise (<em>"Real-time Lagos BRT arrival countdowns using under 50 KB"</em>) before producing content.</li>
  <li><strong>2. Create — Build Digital Marketing Assets (1 mk):</strong> Design a lightweight mobile landing page, Play Store listing, and 15-second commuter Reels showing live countdowns vs. blind roadside waiting.</li>
  <li><strong>3. Engage — Activate Digital Channels (1 mk):</strong> Deploy targeted Social Media Channels (Lagos traffic X/Instagram threads), Paid/Owned Promoted Content, and scannable QR posters at BRT bus stops to attract commuters.</li>
  <li><strong>4. Optimise — Analyse &amp; Measure Conversions via AIDA (1 mk):</strong> Track Owned/Paid/Earned KPIs across AIDA (ad CTR, Play Store conversion rate, onboarding bounce rate, repeat daily visits, and app-store review sentiment) to refine alerts and break past 500 downloads.</li>
</ol>

<p><strong>(f) Two Digital Marketing Strategies to Boost Customer Engagement (Deck 7 Slide 30) [2 Marks — 0.5 named strategy + 0.5 Brighter Ideas action × 2]:</strong></p>
<ol>
  <li><strong>Social Media Channels &amp; Online Reputation Management / UGC (1 mk):</strong> Run route-based WhatsApp/X commuter communities where prosumers share live traffic alerts, earn contributor badges, and receive rapid team responses that build positive Earned sentiment.</li>
  <li><strong>Mobile Engagement &amp; CRM Lifecycle Notifications (1 mk):</strong> Send personalized peak-hour bus departure reminders and gamified weekly commuter streaks that keep users opening the app every weekday.</li>
</ol>`
      },
      {
        label: 'Q2 (Elective) — Agritech Solutions Innovation Strategy & Goal Priority',
        marks: 20,
        q: `<p><strong>Agritech Solutions</strong> is a Nigerian company known for its mobile platform that provides crop price updates and weather alerts to over 50,000 farmers. Recently, a major competitor launched a similar app with additional features, and some farmers have begun switching platforms. The CEO is worried about losing market share and must decide whether to invest in improving the current app, developing a new product for farmers, or pursuing a bold, innovative solution that could set the company apart. Agritech has a skilled technical team and strong relationships with farming cooperatives, but limited resources for risky projects.</p>
<ol type="a">
  <li>Identify and explain three types of innovation (other than sustaining) that Agritech could pursue and give a practical example for each based on the scenario. <strong>(9 Marks)</strong></li>
  <li>Using your knowledge of business leadership, discuss two ways the CEO can guide the company through innovation. <strong>(4 Marks)</strong></li>
  <li>Recommend the best innovation option for Agritech, justifying your answer with reference to the company's resources and market context. <strong>(3 Marks)</strong></li>
  <li>State and justify the most important business goal Agritech should focus on at this time, considering the competitive landscape and the company's situation. <strong>(4 Marks)</strong></li>
</ol>`,
        a: `<div class="warn"><span class="tag w">Exact Taxonomy Check</span>Deck 6 Slide 10 (<code>data3.xml</code>) &amp; IMD teach <strong>Sustaining, Incremental, Disruptive, and Radical</strong>. Because Q2(a) excludes <em>sustaining</em>, the exact three required types are <strong>Incremental, Disruptive, and Radical</strong> (do NOT write "Architectural").</div>
<p><strong>(a) Three Types of Innovation (Other Than Sustaining) + Practical Agritech Examples [9 Marks — 1.5m definition + 1.5m scenario example × 3]:</strong></p>
<ol class="steps">
  <li><strong>Incremental Innovation (3 mks):</strong> Gradually refining existing products, services, or workflows through small, continuous, low-risk improvements. <em>Agritech example:</em> Adding local-language voice alerts (Hausa, Yoruba, Igbo), offline SMS fallback for low-signal rural farms, and cooperative bulk-input price comparisons to the existing mobile app.</li>
  <li><strong>Disruptive Innovation (3 mks):</strong> Creating a simpler, lower-cost, more accessible solution targeting underserved segments or non-consumers that steadily climbs upmarket to challenge incumbents. <em>Agritech example:</em> Launching a zero-data USSD/feature-phone advisory and direct buyer-matching marketplace for low-income rural farmers who lack smartphones or cannot use data-heavy competitor apps.</li>
  <li><strong>Radical Innovation (3 mks):</strong> Introducing R&amp;D-intensive technological breakthroughs that fundamentally redefine the industry and create a brand-new market. <em>Agritech example:</em> Deploying autonomous IoT soil-sensor drones integrated with satellite-AI yield prediction and automated parametric crop insurance across Nigerian farm belts.</li>
</ol>

<p><strong>(b) Two Ways the CEO Can Guide Agritech Through Innovation [4 Marks — 2m each]:</strong></p>
<ol>
  <li><strong>Protecting the Cash Cow &amp; Disciplined Resource Allocation (2 mks):</strong> Guard the 50,000-farmer core platform (Note 13 <em>Cash Cow</em>) by declining capital-draining high-risk experiments and focusing the skilled technical team strictly on high-ROI upgrades matching Agritech's limited budget.</li>
  <li><strong>Leveraging Cooperative Alignment &amp; Empowering Innovation Champions (2 mks):</strong> Appoint an Innovation Champion to co-design and pilot rapid updates directly with partner farming cooperatives, ensuring features truly cross the chasm to mainstream farmer utility rather than blindly copying competitor feature bloat.</li>
</ol>

<p><strong>(c) Best Innovation Option Recommended [3 Marks]:</strong></p>
<p><strong>Recommendation: Incremental Innovation</strong> (optionally paired with a low-cost USSD Disruptive pilot once churn stabilizes) (1 mk). <em>Justification (2 mks):</em> Agritech explicitly has <strong>limited resources for risky projects</strong>—making capital-heavy Radical R&amp;D financially reckless—while possessing a <strong>skilled technical team</strong> and <strong>strong cooperative relationships</strong>. Incremental upgrades (local-language voice/SMS alerts, cooperative bulk-selling dashboards) ship quickly at low risk, directly neutralize the competitor's extra features, and deepen switching costs via trusted cooperatives.</p>

<p><strong>(d) Most Important Business Goal Right Now: Market Share vs. Profitability [4 Marks]:</strong></p>
<p><strong>Priority Goal: Protecting and Retaining Market Share (Stopping Farmer Churn)</strong> (1 mk). <em>Justification (3 mks):</em> Although modern empirical studies (Deck 6 Slide 9) caution against buying share through destructive price wars, Deck 6 Slide 9 emphasizes that in tech entrepreneurship market share remains vital because it signals <em>competitive strength, customer preference, revenue stability, brand recognition, ability to invest in innovation, and a stable Cash Cow</em>. Because farmers are actively defecting to the rival app right now, losing the 50,000-farmer network and cooperative trust would permanently undermine Agritech's long-term profitability and future innovation capacity.</p>`
      },
      {
        label: 'Q3 (Elective) — BudgetBuddy at PAU: Quantitative NABC, Adoption & Refinement',
        marks: 20,
        q: `<p>A group of students at Pan-Atlantic University want to launch a mobile app called <strong>BudgetBuddy</strong> to help university students manage their finances and budgeting. After talking to their peers and conducting a survey of 200 students, they found that 70% struggle to track their spending and 60% have never used a budgeting app. Most students currently use notebooks, Excel, or do not track their expenses at all, and many said they would like to save at least ₦75,000 per semester if possible. Existing budgeting apps like Mint and YNAB are rarely used because they do not support local payment methods or the Nigerian Naira. The BudgetBuddy prototype includes expense tracking, spending reminders, and integration with Nigerian bank APIs. In a one-month pilot with 20 students, users reduced untracked expenses by 25%.</p>
<ol type="a">
  <li>Apply the NABC framework to develop a compelling value proposition for <strong>BudgetBuddy</strong>, using the data provided. Your answer should include a one sentence value proposition. <strong>(10 Marks)</strong></li>
  <li>Identify two major challenges BudgetBuddy may face in gaining adoption among Nigerian university students. <strong>(4 Marks)</strong></li>
  <li>Propose two methods for testing and refining the app to ensure it meets user needs and stands out from competitors. <strong>(4 Marks)</strong></li>
  <li>Briefly explain why a clear value proposition is critical for the success of a new tech product in a competitive market. <strong>(2 Marks)</strong></li>
</ol>`,
        a: `<p><strong>(a) Quantitative NABC + One-Sentence Value Proposition [10 Marks — 2m per NABC element + 2m for 1-sentence Value Proposition]:</strong></p>
<ul>
  <li><strong>N — Need (2 mks):</strong> In a primary survey of <strong>200 PAU students</strong>, <strong>70%</strong> struggle to track spending and <strong>60%</strong> have never used a budgeting app—relying instead on manual notebooks, Excel, or zero tracking—while aiming to save at least <strong>₦75,000 per semester</strong>.</li>
  <li><strong>A — Approach (2 mks):</strong> A Naira-native mobile budgeting application engineered specifically for Nigerian university students featuring automated expense tracking, timely spending reminders, and direct integration with <strong>Nigerian bank APIs</strong> and local payment rails.</li>
  <li><strong>B — Benefits per Cost (2 mks):</strong> Proven in a <strong>1-month pilot of 20 students</strong> where users cut untracked expenses by <strong>25%</strong>, accelerating progress toward their <strong>₦75,000+ per semester</strong> savings goal at minimal/freemium student cost and low mobile data usage.</li>
  <li><strong>C — Competition (2 mks):</strong> Foreign budgeting apps (<strong>Mint, YNAB</strong>) fail to support the Nigerian Naira or local bank APIs/payment rails, whereas manual notebooks and Excel spreadsheets demand tedious manual logging and lack real-time spending alerts.</li>
  <li><strong>One-Sentence Value Proposition (2 mks):</strong> <em>"For Nigerian university students struggling to track semester finances, BudgetBuddy is a Naira-native mobile budgeting app integrated with Nigerian bank APIs that cuts untracked expenses by 25% to help students save at least ₦75,000 per semester—unlike Mint, YNAB, or manual notebooks and spreadsheets."</em></li>
</ul>

<p><strong>(b) Two Major Adoption Challenges Among Nigerian University Students [4 Marks — 2m each]:</strong></p>
<ol>
  <li><strong>Data-Privacy &amp; Bank-API Trust Anxiety (2 mks):</strong> Students may hesitate to link personal Nigerian bank accounts due to fear of unauthorized debits, data breaches, or unclear NDPA 2023 privacy protections.</li>
  <li><strong>Habit Inertia, Manual Cash Transactions &amp; Mobile Data Costs (2 mks):</strong> Because 60% have never used a budgeting app and campus life involves frequent cash/POS transfers, students may abandon tracking after week one unless auto-categorization is effortless and offline-friendly.</li>
</ol>

<p><strong>(c) Two Methods for Testing &amp; Refining BudgetBuddy [4 Marks — 2m each]:</strong></p>
<ol>
  <li><strong>Expanded Multi-Cohort Usability Testing &amp; Mock-Up Iteration (Deck 2 Slide 16) (2 mks):</strong> Run observed usability tests across 50–100 students from different faculties (not just the initial 20) using rapid mock-ups and 3-month retention tracking to remove onboarding friction in bank-API linking and verify sustained savings.</li>
  <li><strong>A/B Testing &amp; Structured Value-Creation Feedback Forums (2 mks):</strong> A/B test reminder cadence (daily vs. weekly alerts) and Naira-categorization layouts while running bi-weekly campus feedback forums to refine features against real student behaviour.</li>
</ol>

<p><strong>(d) Why a Clear Value Proposition Is Critical in a Competitive Market [2 Marks]:</strong></p>
<p>A clear, quantitative value proposition answers <em>"Why will we win?"</em> (Deck 2 Slide 16): it immediately differentiates the product from entrenched incumbents and manual habits so customers see why switching is worthwhile (1 mk), while aligning engineering, marketing, and investor pitching strictly around measurable customer value rather than feature clutter (1 mk).</p>`
      },
      {
        label: 'Q4 (Elective) — The Craft Network: 4Cs, Converged Media, Attention Economy & OVP',
        marks: 20,
        q: `<p><strong>The Craft Network</strong> is an online platform for connecting local artisans with customers across Nigeria. Their website is visually appealing and easy to use, but only 100 out of 1,000 registered artisans have made a sale. Customers spend an average of 2 minutes on the site.</p>
<ol type="a">
  <li>Using the 4Cs of Marketing Communication, analyze The Craft Network's current marketing approach and identify two areas of improvement. <strong>(8 Marks)</strong></li>
  <li>Explain how the Converged Media Strategy can be used to increase awareness and engagement for The Craft Network. <strong>(4 Marks)</strong></li>
  <li>Discuss how understanding the attention economy can help The Craft Network improve user engagement and sales. <strong>(4 Marks)</strong></li>
  <li>Define the concept of an Online Value Proposition (OVP) and propose two ways The Craft Network could strengthen its OVP to attract and retain more users. <strong>(4 Marks)</strong></li>
</ol>`,
        a: `<p><strong>(a) 4Cs of Marketing Communication Analysis (Jobber &amp; Fahy / Note 15) + 2 Improvements [8 Marks — 1.5m per C + 1m per improvement]:</strong></p>
<ul>
  <li><strong>Clarity (1.5 mks):</strong> Although visually neat, a 2-minute average stay signals visitors do not immediately grasp clear product differentiation, transparent shipping fees, or why these crafts justify buying online.</li>
  <li><strong>Credibility (1.5 mks):</strong> Critical weakness—with 90% (900/1,000) of artisans having zero sales, buyers encounter unverified profiles with no social proof, ratings, or escrow buyer protection, killing purchase confidence.</li>
  <li><strong>Consistency (1.5 mks):</strong> Website aesthetics alone cannot cut through marketing clutter if artisan listings vary wildly in quality and external social channels do not reinforce a unified brand voice and promise.</li>
  <li><strong>Competitiveness (1.5 mks):</strong> Fails to communicate a compelling edge over buying directly from artisans on Instagram/WhatsApp or local craft markets.</li>
  <li><strong>Two Targeted Improvements (2 mks):</strong> (1) <em>Build Credibility:</em> launch verified artisan badges, escrow payment release upon delivery, and photo reviews from the 100 active sellers; (2) <em>Sharpen Clarity &amp; Consistency:</em> standardize listing templates with clear nationwide delivery SLAs, return guarantees, and unified maker storytelling across web and social media.</li>
</ul>

<p><strong>(b) Converged Media Strategy &amp; Its Overlap Zones (Deck 7 Slides 25–27) [4 Marks]:</strong></p>
<p>Coordinate all three pillars <em>and their high-leverage overlaps</em>: (1) <strong>Paid Media + Paid/Owned Promoted Content</strong> (1.3m)—targeted Instagram/TikTok paid-feed discovery Reels and Paid Search (SEM) showcasing artisans crafting pieces, driving high-intent shoppers straight to curated collections; (2) <strong>Owned Media</strong> (1.3m)—story-rich website pages, values-driven maker spotlights, and WhatsApp/email lookbooks; (3) <strong>Earned Media + Owned/Earned &amp; Paid/Earned Overlaps</strong> (1.4m)—prompting prosumer buyers to post unboxing shares (<code>#CraftNetworkNG</code>), activating on-site ratings/comments + SEO indexing (Owned+Earned), and partnering with sponsored Nigerian lifestyle bloggers (Paid+Earned) so social proof compounds trust.</p>

<p><strong>(c) Attention Economy &amp; Herbert Simon's Bounded Rationality (Deck 7 Slides 18–19) [4 Marks]:</strong></p>
<p>In the <strong>Attention Economy</strong>, human attention—not information—is the scarce resource (1.5 mks). Under <strong>Herbert Simon's Bounded Rationality</strong>, shoppers are constrained by limited information, cognitive limits, and finite time—so a passive 1,000-artisan catalogue causes cognitive overload and a <strong>2-minute bounce</strong> (1 mk). To exchange attention for value immediately (1.5 mks), The Craft Network must rank at the top of gift searches (SEO), hook visitors within 5–10 seconds with short behind-the-scenes craft videos (high SILST Sensibility), provide curated "Top Rated / Gift Finder" filters reducing cognitive load, and offer frictionless 1-click Paystack/escrow checkout.</p>

<p><strong>(d) Define OVP + Two Improvements (Deck 7 Slides 22–24) [4 Marks — 2m definition + 1m each improvement]:</strong></p>
<p><strong>Definition (SmartInsights / Deck 7 Slides 22–24, 2 mks):</strong> An <strong>Online Value Proposition (OVP)</strong> is a brand-positioning promise answering <em>Who are we? What do we offer? Which markets do we serve? What makes us different?</em>—showing the intrinsic online value (content, products, services, experiences) that determines whether visitors <strong>click, return, register, and buy</strong>. <strong>Two Improvements (2 mks):</strong> (1) Feature an explicit above-the-fold trust guarantee addressing Slide 22's <em>"Help me select and use products"</em>—<em>"100% Authentic Nigerian Handcrafts · Escrow Buyer Protection · 72-Hour Tracked Nationwide Delivery"</em>; (2) Add online-exclusive features offline stalls lack (verified artisan ratings, occasion gift-finders, custom-order live chat) and track Owned <em>bounce rate</em>, <em>repeat visitors</em>, and <em>conversion rate</em> (Slides 38–39) to optimise continuously.</p>`
      },
      {
        label: 'Q5 (Elective) — Ada\'s Tech Venture in Lagos: Spotting vs Seeking & Sustainability',
        marks: 20,
        q: `<p><strong>Ada</strong> is a recent computer science graduate in Lagos who wants to start a tech business. She is interested in solving real problems and building a sustainable company. Ada has noticed that:</p>
<ul>
  <li>Many small businesses struggle with inventory management</li>
  <li>There is a new government regulation regarding requiring digital receipts for sales.</li>
  <li>Mobile data costs remain high for most users.</li>
</ul>
<p>She has the technical skills but has limited capital.</p>
<ol type="a">
  <li>Identify three tech-based entrepreneurial opportunities Ada could pursue based on her observations, and for each, classify it as either opportunity spotting or opportunity seeking. <strong>(6 Marks)</strong></li>
  <li>For each opportunity, evaluate its sustainability and potential for long-term success in the Nigerian market. <strong>(6 Marks)</strong></li>
  <li>Recommend one opportunity for Ada to pursue, justifying your choice with reference to her resources and the market context. <strong>(5 Marks)</strong></li>
  <li>Briefly discuss two other major categories of entrepreneurial opportunities available in IT today (beyond Ada's scenario), giving one example for each. <strong>(3 Marks)</strong></li>
</ol>`,
        a: `<p><strong>(a) Three Tech Opportunities Classified as Spotting vs. Seeking [6 Marks — 1m opportunity + 1m justified classification × 3]:</strong></p>
<ol class="steps">
  <li><strong>Digital Receipt Compliance App (for SMEs):</strong> <strong>Opportunity Spotting (Regulation-Induced)</strong> — Ada reactively recognizes an immediate, visible legal mandate forcing businesses to issue digital receipts.</li>
  <li><strong>Lightweight Offline-First SME Inventory Management App:</strong> <strong>Opportunity Spotting</strong> (reacting to her visible observation of SMEs struggling with stock tracking) — or <strong>Opportunity Seeking</strong> if explicitly justified as proactively investigating why existing cloud inventory tools fail under Nigerian data costs to design an offline/SMS-sync architecture rivals overlook.</li>
  <li><strong>Data-Lite / Compressed Mobile Commerce &amp; Sync Platform for Micro-Traders:</strong> <strong>Opportunity Seeking</strong> — proactively anticipating how persistent high mobile data costs create an unexplored market niche for ultra-low-bandwidth B2B/B2C software architectures.</li>
</ol>

<p><strong>(b) Sustainability &amp; Long-Term Nigerian Market Evaluation [6 Marks — 2m each]:</strong></p>
<ol>
  <li><strong>Digital Receipt Compliance App (2 mks):</strong> High short-term sustainability because regulatory compliance makes adoption mandatory (low customer acquisition cost) and pure software requires minimal CAPEX. Long-term risk: basic receipt generation may commoditize unless expanded into bookkeeping/tax analytics.</li>
  <li><strong>Offline-First SME Inventory Manager (2 mks):</strong> High long-term stickiness and recurring SaaS revenue once shop stock data lives inside the tool, and offline caching directly respects high mobile data costs. Challenge: cash-strapped SMEs may initially view standalone inventory software as optional unless shown clear theft reduction.</li>
  <li><strong>Data-Lite Mobile Platform (2 mks):</strong> Addresses a genuine local constraint, but faces weaker direct willingness to pay among small traders and risks obsolescence if telecom data tariffs drop or major apps roll out lite versions.</li>
</ol>

<p><strong>(c) Recommended Opportunity with Resource &amp; Market Justification [5 Marks]:</strong></p>
<p><strong>Recommendation: Offline-First Digital Receipt Compliance App (modularly expandable into Basic Inventory Tracking)</strong> (1 mk). <em>Resource Fit (2 mks):</em> Pure mobile/web software requires minimal capital—matching Ada's <strong>limited capital</strong> and <strong>strong computer science skills</strong> with zero hardware CAPEX. <em>Market Fit (2 mks):</em> The government regulation creates urgent, mandatory B2B demand and immediate willingness to pay; offline-first local storage with compressed batch syncing overcomes Nigeria's high mobile data cost; and once SMEs adopt it for compliance, Ada can seamlessly upsell inventory tracking for sticky long-term SaaS sustainability.</p>

<p><strong>(d) Two Other Major Categories of IT Entrepreneurial Opportunities + Examples (Deck 4 Slide 2) [3 Marks — 1.5m each]:</strong></p>
<ol>
  <li><strong>Data-Driven / AI Opportunities (1.5 mks):</strong> Leveraging organizational data and AI models—e.g., alternative AI credit scoring and fraud-detection APIs for Nigerian microfinance banks.</li>
  <li><strong>Deep Tech Challenges (or Societal Challenges by Sectors — HealthTech/EdTech/Energy) (1.5 mks):</strong> Solving hard engineering/sector gaps—e.g., Edge-AI diagnostic apps running offline on low-end smartphones for rural clinics, or IoT smart-grid monitoring software for Nigerian solar mini-grids.</li>
</ol>`
      }
    ]
  },
  {
    paper: 'CSC/SEN 322 — 2026/2027 Continuous Assessment 1 & Official Marking Guide (CA 1 Marking Guide.pdf)',
    note: 'Time allowed: 45 Minutes · Total: 10 Marks · Answer ALL questions · Official lecturer marking guide showing the exact 0.5 + 0.5 scoring split and the Zero-Vagueness Rule.',
    items: [
      {
        label: 'CA1 (2026/27) Q1 — Campus Printing Centre Brainstorming & Creative Habits',
        marks: 5,
        q: `<p>A team is exploring ways to reduce queues at the campus printing centre. During its first brainstorming session, the leader rejects unusual ideas immediately, allows only the strongest programmer to suggest solutions, and insists that creativity is an inborn talent that cannot be developed.</p>
<ol type="a">
  <li>Identify TWO problems with the way the session is being run. For each, explain how it could reduce the quality or range of ideas generated. <strong>[2 marks]</strong></li>
  <li>Propose a better process combining individual and group brainstorming. Explain the contribution of each, and state when ideas should be evaluated. <strong>[2 marks]</strong></li>
  <li>Respond to the leader's claim about inborn talent, and identify one practical habit through which a student can develop creativity. <strong>[1 mark]</strong></li>
</ol>`,
        a: `<p><strong>(a) Two Brainstorming Flaws + Effects [2 Marks — 0.5 problem + 0.5 explained effect × 2]:</strong></p>
<ol>
  <li><strong>Rejecting unusual ideas immediately (0.5):</strong> Premature judgement discourages experimentation, creates fear of ridicule, and eliminates raw ideas that could become practical after refinement (0.5).</li>
  <li><strong>Allowing only the strongest programmer to contribute (0.5):</strong> Excludes other members' perspectives and experiences—such as student printing habits or counter workflow bottlenecks—narrowing the variety of solutions explored (0.5). <em>(Also accepted: treating creativity as an inborn fixed talent → discourages participation and practice.)</em></li>
</ol>
<p><strong>(b) Improved Individual + Group Process [2 Marks — 0.5 × 4 official criteria]:</strong></p>
<p>Begin with a short <strong>individual brainstorming stage</strong> where each member privately writes or <strong>mind-maps</strong> queue causes and candidate solutions (0.5). This frees every student from group pressure and egos, producing a wider initial range of ideas (0.5). Next, hold a <strong>group sharing and development session</strong> where all members pool and build on one another's suggestions using their varied experiences to strengthen solutions (0.5). Strictly <strong>defer all criticism, analysis, and selection until after idea generation ends</strong>, then evaluate options against printing-centre constraints (0.5).</p>
<p><strong>(c) Fixed-Talent Rebuttal + One Specific Practical Habit [1 Mark — 0.5 + 0.5]:</strong></p>
<p>Creativity is not an inborn gift restricted to a lucky few; every human has creative potential that can be learned and developed through deliberate practice (0.5). A concrete habit is <strong>keeping an idea journal</strong> to observe everyday campus bottlenecks and record multiple alternative solutions, or <strong>mind-mapping possible solutions regularly</strong> (0.5). <em>(Official Guide Note: "Practise creativity" alone earns <strong>0</strong> for being too vague!)</em></p>`
      },
      {
        label: 'CA1 (2026/27) Q2 — Accessibility Core Value & Carlson & Wilmot\'s 5 Disciplines',
        marks: 5,
        q: `<p>A software company declares that accessibility for students with limited internet access is a core value. It develops a learning app with impressive animations, but has not asked students what they need. The app requires a constant, high-bandwidth connection. No one is responsible for moving the project forward, and only programmers are involved. The manager says, "A clever product is enough to make this innovation succeed."</p>
<ol type="a">
  <li>Explain TWO reasons why the manager's claim is weak. Relate each reason to the scenario. <strong>[2 marks]</strong></li>
  <li>Select THREE of the five disciplines of innovation taught in class. For each, name the discipline and recommend one specific action that would improve this project. <strong>[3 marks]</strong></li>
</ol>`,
        a: `<p><strong>(a) Two Reasons Manager's Claim Is Weak [2 Marks — 0.5 conceptual reason + 0.5 scenario link × 2]:</strong></p>
<ol>
  <li><strong>Customer needs must guide innovation (0.5):</strong> Because the company never consulted students, it has no evidence that impressive animations solve students' actual learning or access problems (0.5).</li>
  <li><strong>Innovation must align with organizational core values (0.5):</strong> Requiring a constant high-bandwidth connection excludes students with limited internet access, directly contradicting the company's stated accessibility value (0.5). <em>(Other official marking-guide pairs accepted: technical novelty ≠ delivered value; ownership/follow-through missing since nobody owns progress; programmers-only team misses UX/accessibility/costing expertise.)</em></li>
</ol>
<p><strong>(b) Three Disciplines + Matched Scenario Actions [3 Marks — 0.5 exact discipline name + 0.5 matched concrete action × 3]:</strong></p>
<ol>
  <li><strong>Important Needs (0.5):</strong> Interview and observe students with unreliable internet access to identify and prioritize the learning tasks they actually struggle to complete (0.5).</li>
  <li><strong>Innovation Champions (0.5):</strong> Appoint a dedicated project champion to drive progress, challenge feature assumptions, and coordinate user testing and follow-through (0.5).</li>
  <li><strong>Organizational Alignment (0.5):</strong> Make offline/low-data access a mandatory design requirement and audit every feature against the company's accessibility core value (0.5). <em>(Also full marks: <strong>Value Creation</strong> → pilot a low-data/offline version and measure whether students complete tasks more reliably; <strong>Innovation Teams</strong> → add student reps, UX designers, accessibility and costing specialists alongside programmers from the start.)</em></li>
</ol>`
      }
    ]
  },
  {
    paper: 'CSC 322 — November 2025 Continuous Assessment 1 (pq CA1.pdf)',
    note: 'Time allowed: 45 Minutes · Instruction: Answer all questions · Exact wording transcribed from pq_CA1_page_1.png.',
    items: [
      {
        label: 'CA1 (Nov 2025) Q1 — Why Organizations Must Continuously Innovate',
        marks: 10,
        q: `<p>Critically discuss why organizations must continuously innovate instead of relying on past products or achievements.</p>`,
        a: `<p>In a rapidly changing technological and commercial environment, standing still equals moving backward—encapsulated in <strong>Peter Drucker's</strong> dictum, <strong>"Innovate or die"</strong> (Deck 2 Slide 4). Four structural forces make continuous innovation unavoidable:</p>
<ol class="steps">
  <li><strong>Bottom-Line Revenue Erosion (PwC / Cox Review, 2006 — Deck 2 Slide 5):</strong> Top innovators generate <strong>over 75% of their revenue from products that did not exist five years earlier</strong>. Legacy hits inevitably commoditize as rivals copy features and compress margins.</li>
  <li><strong>More Articulate and Demanding Customers (Deck 2 Slides 4, 7):</strong> Modern internal and external customers have lower switching costs, wider alternatives, and louder public feedback—firms that fail to listen and adapt lose market share quickly.</li>
  <li><strong>New Technological Platforms &amp; Disruptive Entrants (Deck 2 Slide 7; Deck 6 Slide 10):</strong> Platform shifts (PC → Web 1.0 → Mobile/Cloud Web 2.0 → AI/Web 3.0) repeatedly enable simpler, cheaper <em>Disruptive</em> entrants to overturn complacent incumbents—classic examples include <strong>Kodak</strong> (invented digital photography yet clung to film) and <strong>Nokia</strong> (dominated feature phones yet missed smartphone app ecosystems).</li>
  <li><strong>Institutional &amp; Regulatory Change (Deck 2 Slide 7):</strong> Shifting regulations (e.g., Nigeria's NDPA 2023, FCCPC DEON 2025, digital receipt rules) constantly create new compliance demands and open fresh markets.</li>
</ol>
<p><strong>Conclusion:</strong> Continuous innovation is not optional luxury—it protects a firm's <strong>Cash Cow</strong>, sustains the <em>virtuous circle</em> with creative talent (Cox Review Slide 6), and ensures long-term survival and positive customer change.</p>`
      },
      {
        label: 'CA1 (Nov 2025) Q2 — Lagos Voice-Command Microloan App for Market Women',
        marks: 15,
        q: `<p>A Lagos-based fintech startup launches a new mobile app that helps market women access small loans through voice commands in multiple Nigerian languages. Initial interest is high, but many users still default to borrowing from traditional moneylenders because they "trust" humans more.</p>
<p>Analyze how the startup can <strong>systematically</strong> refine and implement innovation strategies that increase user trust, adoption, and long-term value for customers.</p>`,
        a: `<p>Relying on clever multilingual voice technology alone is insufficient—just like David Sarnoff had to build a broadcast network around the TV (Deck 2 Slide 11), this fintech must apply <strong>Carlson &amp; Wilmot's Five Disciplines</strong>, <strong>Quantitative NABC</strong>, <strong>Crossing the Chasm</strong>, and <strong>Responsible AI / Nigerian Legal Compliance</strong> systematically:</p>
<ol class="steps">
  <li><strong>Important Needs &amp; User-Led Research (Discipline 1):</strong> Conduct in-market shadowing and interviews with Lagos market women to uncover <em>why</em> they trust traditional moneylenders (face-to-face accountability, transparent repayment schedules, flexible empathy during slow market weeks, fear of hidden app charges or contact-list shaming).</li>
  <li><strong>Refined Quantitative Value Creation &amp; NABC (Discipline 2):</strong> Quantify clear Benefits per Cost in voice summaries—e.g., proving interest rates are 40% lower than informal lenders with zero hidden fees—and iterate clickable/voice mock-ups rapidly in market focus groups ("watering holes", Deck 2 Slide 16).</li>
  <li><strong>Hybrid Human-in-the-Loop Model — Crossing the Chasm (Incremental/Customer Intimacy):</strong> Mainstream market women require human reassurance to cross the chasm from curious early interest to repeat borrowing. Partner with trusted market-association leaders ("Iya Oloja" / community ambassadors) as onboarding and dispute-resolution agents alongside the voice app—combining human warmth with digital speed.</li>
  <li><strong>Innovation Champions &amp; Cross-Functional Teams (Disciplines 3 &amp; 4):</strong> Appoint a dedicated Adoption Champion leading a cross-functional team (voice-AI engineers, local-language UX researchers, market field officers, legal/compliance) rather than leaving trust problems to programmers alone.</li>
  <li><strong>Organizational Alignment, Responsible AI &amp; Regulatory Trust (Discipline 5 + I6/I8):</strong> Ensure voice AI handles Yoruba, Igbo, Hausa, and Pidgin accents accurately without bias (<em>Magnifica Humanitatis</em>), keep human escalation for loan disputes, and visibly uphold <strong>NDPA 2023</strong> privacy and <strong>FCCPC DEON 2025</strong> fair-lending standards (explicitly promising <em>zero</em> contact-list shaming) so word-of-mouth (Earned Media) compounds long-term trust.</li>
</ol>`
      }
    ]
  },
  {
    paper: 'Practice Scenarios (NOT Past Exam Papers — High-Yield Revision Pack Drills)',
    note: 'Clearly labelled practice exercises adapted from the course revision test pack to drill weak/new syllabus areas—especially the new 2026/27 TLP Advisory Legal Module (I8), which did not appear on the Feb 2026 paper.',
    items: [
      {
        label: 'Practice P1 (Topic I8 — New 2026/27 Module) — QuickNaira & StudyGPT Data-Room Crisis',
        marks: 15,
        q: `<p><em>Practice (not a past exam question):</em> <strong>QuickNaira</strong> (3-year-old Lagos fintech-edtech startup) receives a \$12M acquisition offer. During Data Room Due Diligence, lawyers find: (1) an agency built the mobile app with no written IP assignment and a departed co-founder still holds 20% equity with no vesting; (2) sign-up collects BVN, NIN, live GPS, and mother's maiden name with no DPIA; (3) late-repayment scripts shame borrowers' contacts on WhatsApp; (4) <em>StudyGPT</em> trained on pirated Telegram PDF textbooks and gives unguarded financial advice; (5) the CTO paid a hacker \$15,000 in crypto with an NDA after a 40,000-record GitHub-key breach without telling the board or NDPC.</p>
<p>(a) For each red flag, identify the Startup Stage where it was planted, the Nigerian statute/rule/precedent violated, and the exit consequence. <strong>[10 Marks]</strong><br>
(b) Evaluate Red Flags #3 and #4 using "Can we? vs. Should we?" and <em>Magnifica Humanitatis</em>, and prescribe three remediation actions across team roles. <strong>[5 Marks]</strong></p>`,
        a: `<p><strong>(a) Five Due-Diligence Red Flags Mapped to Stage, Law/Case &amp; Exit Consequence [10 Marks — 2m each]:</strong></p>
<ol class="steps">
  <li><strong>Agency code (no IP assignment) + 20% unvested co-founder:</strong> <em>Stage 1 (Idea)</em>. Violates <strong>Copyright Act 2022, ss. 28(1) &amp; 30(3)</strong> (agency owns mobile code until assigned in writing) and <strong>s. 30(5)</strong> joint co-ownership risks; mirrors <strong>Snapchat</strong> (\$157.5m co-founder settlement). <em>Exit impact:</em> Acquirer walks away or slashes price over unowned IP and 20% dead equity.</li>
  <li><strong>Excess sign-up fields (BVN, NIN, GPS, maiden name) + No DPIA:</strong> <em>Stage 2 (Early)</em>. Violates <strong>NDPA 2023, s. 24</strong> (data minimization) and <strong>GAID 2025, Art. 28</strong> (mandatory DPIA); mirrors <strong>NDPC v. Fidelity Bank</strong> (₦555.8m fine). <em>Exit impact:</em> Heavy regulatory fine exposure and costly database/code rewrite.</li>
  <li><strong>Contact-list WhatsApp shaming:</strong> <em>Stage 3 (Scale)</em>. Violates <strong>FCCPC DEON Consumer Lending Regulations 2025</strong> (max <strong>₦100m or 1% turnover</strong> + up to <strong>5-year director ban</strong>; <strong>Soko Loans</strong> ₦10m NITDA precedent). <em>Exit impact:</em> License revocation and director disqualification killing the deal.</li>
  <li><strong>Pirated Telegram PDFs + unguarded financial LLM:</strong> <em>Stage 1 (Data) &amp; Stage 3 (AI Scale)</em>. Violates Copyright Act 2022 + <strong><em>Bartz v. Anthropic</em></strong> (\$1.5bn settlement for pirated books vs. fair use for lawfully bought books) and Deck 6 Slide 6 (non-deterministic LLMs require policy/ethical guardrails). <em>Exit impact:</em> Uninsurable copyright damages and student-harm liability.</li>
  <li><strong>Hidden 40,000-record breach + \$15k hacker payment + NDA:</strong> <em>Stage 4 (Growth)</em>. Violates <strong>NDPA 2023, s. 40</strong> (<strong>72-hour</strong> NDPC breach notification clock) and mirrors <strong>Uber (2016)</strong> (\$100k "bug bounty" cover-up → \$148m settlement + CSO conviction). <em>Exit impact:</em> Executive criminal/civil exposure and collapse of the \$12M acquisition (contrast <strong>Paystack/Stripe</strong>: "Buyers pay for what they can verify").</li>
</ol>
<p><strong>(b) Ethical Audit &amp; Role-Based Remediation [5 Marks]:</strong></p>
<p>Under <strong>"Can we? vs. Should we?"</strong> (2 mks), contact-list shaming shifted from the pre-2025 <em>Danger Zone</em> (legal grey area, unethical) into <em>Stop</em> (illegal under FCCPC DEON 2025 &amp; unethical); pirated datasets + unguarded financial LLMs also sit in <em>Stop</em>. Under <strong><em>Magnifica Humanitatis</em></strong> (1.5 mks), shaming students' families and serving hallucinated financial advice embody the "Tower of Babel" mindset—subordinating human dignity and truth to growth metrics. <strong>Three Role Actions (1.5 mks):</strong> (1) <em>CTO &amp; Legal Counsel:</em> secure written retroactive IP assignments, purge pirated training corpora, rotate credentials, and add LLM disclaimers + human-in-the-loop review; (2) <em>DPO:</em> strip needless BVN/GPS fields, execute a formal GAID Art. 28 DPIA, halt shaming, and file transparent NDPC breach disclosure; (3) <em>CEO &amp; Board:</em> disclose the full incident and remediation plan honestly to the board and acquirer before signing representations &amp; warranties.</p>`
      },
      {
        label: 'Practice P2 (Topics I5 & I6) — PaySwift Merchant POS Churn, Ansoff & AI Readiness',
        marks: 10,
        q: `<p><em>Practice (not a past exam question):</em> <strong>PaySwift</strong> runs an Android POS app for 35,000 Lagos corner shops (steady commissions). A rival launches a 6-month zero-fee promo, causing 8% churn. PaySwift's engineers want to spend reserves building an experimental blockchain credit protocol, while merchants complain about slow dispute resolution, weak offline receipts, and hallucinating AI-chatbot support replies.</p>
<p>(a) Using Business Leadership &amp; Organizational AI Readiness (Onobhayedo et al., 2026), explain two interventions the CEO must take. <strong>[5 Marks]</strong><br>
(b) State whether PaySwift should prioritize Market Share retention or short-term profit maximization, and choose the right Ansoff quadrant to execute first. <strong>[5 Marks]</strong></p>`,
        a: `<p><strong>(a) Two CEO Leadership &amp; AI Readiness Interventions [5 Marks — 2.5m each]:</strong></p>
<ol>
  <li><strong>Protect the Cash Cow &amp; Stop Reckless Diversification (2.5 mks):</strong> Under Note 13, the 35,000-merchant POS platform is PaySwift's <strong>Cash Cow</strong>. The CEO must veto draining reserves into an experimental blockchain protocol while core merchants churn 8%, redirecting engineering into fast <strong>Incremental Innovation</strong> (offline receipts, rapid dispute resolution) to keep mainstream merchants across the chasm.</li>
  <li><strong>Enforce Organizational AI Readiness &amp; OAAD Governance (Onobhayedo et al., 2026) (2.5 mks):</strong> Because GenAI chatbots are <em>non-deterministic by design</em> (Deck 6 Slide 6), the CEO must tackle Onobhayedo et al.'s AI adoption challenges—specifically <em>reliability/hallucination concerns (#9)</em>, <em>legacy ERP integration (#3)</em>, and <em>accountability ambiguity (#8)</em>—by grounding the support bot in live transaction APIs, adding human-in-the-loop escalation for disputes, and tracking readiness via the <strong>OAAD</strong>.</li>
</ol>
<p><strong>(b) Goal Priority &amp; Ansoff Matrix Choice [5 Marks — 2.5m each]:</strong></p>
<p><strong>Priority Goal (2.5 mks):</strong> Prioritize <strong>Market Share Retention</strong> (stopping the 8% churn among 35,000 merchants) over short-term profit squeezing, because POS networks depend on merchant density and Cash-Cow stability (Deck 6 Slide 9)—defending share via superior reliability rather than a margin-destroying zero-fee price war (Deck 4 Slide 7). <strong>Ansoff Quadrant (2.5 mks):</strong> Execute <strong>Market Penetration</strong> first (Existing POS product → Existing 35,000 Lagos merchants — <em>lowest risk</em>) by fixing offline receipts, speeding up disputes, and introducing reliability loyalty tiers before attempting Product Development or Diversification.</p>`
      },
      {
        label: 'Practice P3 (Topic I7 — Deck 7 Deep Dive) — MedLink NG: 7 Customer Conditions, Search Ecosystem, AIDA Metrics & Search vs. AI',
        marks: 20,
        q: `<p><em>Practice (not a past exam question — mirrors Deck 7 Slides 1–42):</em> <strong>MedLink NG</strong> is a Lagos tele-pharmacy platform offering verified medicines and pharmacist chat. Despite publishing 80 blog posts and paying for broad Facebook ads, organic search traffic is stagnant, site bounce rate is 78%, and prospective patients increasingly ask ChatGPT about symptoms instead of searching Google.</p>
<ol type="a">
  <li>Using four of the <strong>7 Conditions of the Digital Customer</strong> (including <strong>Herbert Simon's Bounded Rationality</strong> and the <strong>3 Dimensions of the Web</strong>), diagnose why MedLink NG's current strategy is underperforming. <strong>[6 Marks]</strong></li>
  <li>Explain the <strong>Search Ecosystem</strong> (Users, Search Engines, SEOs) and propose how MedLink NG should align its content to rank well. <strong>[4 Marks]</strong></li>
  <li>Design an <strong>Optimisation Metrics Dashboard</strong> mapping two exact KPIs each for <strong>Paid, Owned, and Earned Media</strong> across AIDA stages. <strong>[6 Marks]</strong></li>
  <li>Critically theorise on the <strong>"Search Engine vs. AI"</strong> shift (Deck 7 Slide 42) and recommend how MedLink NG should adapt using Digital + Experiential Marketing. <strong>[4 Marks]</strong></li>
</ol>`,
        a: `<p><strong>(a) Diagnosing MedLink NG via 4 Conditions of the Digital Customer [6 Marks — 1.5m each]:</strong></p>
<ol>
  <li><strong>Three Dimensions of the Web (Slides 13–17) (1.5 mks):</strong> MedLink NG wrote 80 posts for the <em>Web of Knowledge</em> without structuring them for <em>Logistical Media</em> (weak <strong>SEO</strong>), failed to harness the <em>Web of People</em> (weak <strong>SMO</strong>/social presence awareness), and created friction in its <em>Web of Services</em> (XaaS pharmacist consultation).</li>
  <li><strong>Attention Economy &amp; Herbert Simon's Bounded Rationality (Slides 18–19) (1.5 mks):</strong> Sick patients have finite time and limited cognitive bandwidth; because MedLink NG does not appear among the first search results and overwhelms visitors with uncurated blog walls, boundedly rational visitors bounce immediately (78% bounce rate).</li>
  <li><strong>Empowered Prosumer &amp; Mobile Condition (Slides 12) (1.5 mks):</strong> Mobile-first Lagos patients act as prosumers expecting fast mobile pages and peer reviews; heavy pages and zero verified patient feedback break trust.</li>
  <li><strong>Precision Segmentation &amp; Measurability (Slide 20) (1.5 mks):</strong> Running broad untargeted Facebook ads wastes spend instead of using digital precision segmentation (e.g., Lagos parents or chronic-care refill subscribers) and empirical conversion tracking.</li>
</ol>
<p><strong>(b) Aligning the Search Ecosystem (Deck 7 Slide 31) [4 Marks]:</strong></p>
<p>In the Search Ecosystem, <strong>Users</strong> want accurate health info regardless of source, <strong>Search Engines</strong> retain users to sell ads by ranking relevant answers, and <strong>SEOs</strong> supply helpful info to grow audience (2 mks). MedLink NG should audit its 80 posts to answer real Lagos patient queries clearly (pharmacist-reviewed dosage/verification guides with crisp mobile load speed and clear OVP), aligning all three actors instead of chasing vanity keyword counts (2 mks).</p>
<p><strong>(c) AIDA × Converged Media Optimisation Metrics Dashboard (Deck 7 Slides 33–41) [6 Marks — 2m per media pillar]:</strong></p>
<ul>
  <li><strong>Paid Media (2 mks):</strong> Track <em>Reach / Impressions seen / Ad awareness</em> at <strong>Attention</strong>, and <em>CTR &amp; Conversion Rate</em> on targeted Lagos refill ads at <strong>Desire/Action</strong>.</li>
  <li><strong>Owned Media (2 mks):</strong> Track <em>First vs. Repeat Visitors</em> at <strong>Attention</strong>, cut <em>78% Bounce Rate</em> while raising <em>Avg. Length of Visit &amp; Satisfaction</em> at <strong>Interest/Desire</strong>, and measure <em>On-site Prescription Checkout Conversion</em> at <strong>Action</strong>.</li>
  <li><strong>Earned Media (2 mks):</strong> Track <em>Brand Mentions on Nigerian health forums / Brand Searches / Fans</em> at <strong>Attention/Interest</strong>, and monitor <em>Sentiment/Tonality (positive, neutral, negative)</em> at <strong>Desire/Action</strong>.</li>
</ul>
<p><strong>(d) Theorising on "Search Engine vs. AI" + Digital/Experiential Strategy (Deck 7 Slide 42 + Note 15) [4 Marks]:</strong></p>
<p>Generative AI shifts discovery from ranked logistical-media links toward synthesized zero-click answers—compressing scarce attention while introducing non-deterministic medical hallucination risks (Deck 6 Slide 6) (2 mks). MedLink NG should publish authoritative, NAFDAC-verified, pharmacist-authored guides that both Google and AI assistants cite accurately, while pairing Digital trust with <strong>Schmitt's Experiential Marketing (5 SEMs)</strong>—e.g., tactile tamper-proof delivery seals + handwritten pharmacist dosage cards (<em>Sense/Feel</em>) and live WhatsApp pharmacist check-ins (<em>Relate/Act</em>) that no AI chatbot can replace (2 mks).</p>`
      }
    ]
  }
]);

/* 50-sen322-95-guide.js */
setGuide('sen322', `
<h3 class="nb">1. Exam Format, Duration &amp; Marking Architecture</h3>
<p><strong>Course:</strong> CSC/SEN 322 — Software Engineering Innovation and New Technology (2 Units, Pan-Atlantic University, School of Science &amp; Technology). <strong>Lecturers:</strong> Dr. Pius Onobhayedo &amp; Ms. Anjolaoluwa Olowokere (with Guest Lecturer Odunoluwa Longe, TLP Advisory).</p>
<div class="grid2">
  <div class="callout">
    <h4>End-of-Semester Exam Structure (Feb 2026 Paper)</h4>
    <ul>
      <li><strong>Duration:</strong> 2 Hours (120 minutes)</li>
      <li><strong>Total Marks:</strong> <strong>65 Marks</strong> (CA = 30%, Class Participation = 5%)</li>
      <li><strong>Compulsory:</strong> <strong>Question 1 (25 Marks)</strong> — multi-part Nigerian startup scenario spanning 5–6 topics</li>
      <li><strong>Electives:</strong> Answer <strong>ANY TWO (2)</strong> of Questions 2–5 (<strong>20 Marks each</strong> = 40 Marks)</li>
    </ul>
  </div>
  <div class="callout">
    <h4>The Official 0.5 + 0.5 Rubric Rule (<code>CA 1 Marking Guide.pdf</code>)</h4>
    <ul>
      <li><strong>0.5 mark</strong> for naming the <em>exact</em> concept, author, discipline, framework, or statutory section.</li>
      <li><strong>0.5 mark</strong> for an explicit, <em>scenario-linked</em> explanation, diagnosis, or concrete matched action.</li>
      <li><strong>Zero-Vagueness Rule:</strong> Generic phrases like <em>"practise creativity"</em> or <em>"market it better"</em> score <strong>0</strong> for application!</li>
    </ul>
  </div>
</div>

<div class="bad"><strong>How students lose half their marks:</strong> Writing a textbook definition of Carlson &amp; Wilmot's 5 Disciplines or Jobber &amp; Fahy's 4Cs without citing the exact numbers/facts in the scenario (e.g., Brighter Ideas' 15 ideas &amp; 500 downloads; BudgetBuddy's 200 students, 70%, 60%, ₦75,000, 20-student pilot, 25%; The Craft Network's 100/1,000 artisans &amp; 2-minute visit; Agritech's 50,000 farmers &amp; limited resources).</div>
<div class="ok"><strong>How to score 90%+ (Dr. Pius's "Bare Slides = Talk Points" Formula):</strong> Dr. Pius explicitly reminds students that his slides are bare lecturer talk points—he rewards sound conceptual understanding, theoretical synthesis (from the required extra readings), and concrete case-study application! Structure every major point as: <strong>[1. Exact Named Concept / Author / Statute]</strong> + <strong>[2. Theoretical "Why" (mechanism / extra reading)]</strong> + <strong>[3. Concrete Action Tied to Scenario Numbers &amp; Constraints]</strong>.</div>

<h3 class="nb">2. Two Critical Alerts Before You Revise</h3>
<div class="warn"><span class="tag w">Alert 1 — 42-Slide Deck 7 (Marketing) = 26 Marks in Feb 2026!</span><strong>Deck 7 (<code>7 - Marketing.pptx</code>, 42 slides by Anjola Olowokere &amp; Pius Onobhayedo)</strong> is now fully integrated into <strong>Topic I7</strong>! Master its exact 4-stage process (<strong>Think → Create → Engage → Optimise</strong>), <strong>Kotler &amp; Levy (1969)</strong>, <strong>Caddel (2013)</strong>, the <strong>7 Conditions of the Digital Customer</strong> (including <strong>Herbert Simon's Bounded Rationality</strong> &amp; the <strong>3 Dimensions of the Web</strong>), <strong>Jobber &amp; Fahy (2009) 4Cs</strong>, <strong>OVP</strong> (5 value lenses + click/return/register/buy), <strong>Converged Media + its 3 overlap zones</strong>, the <strong>Search Ecosystem</strong>, the <strong>AIDA Paid/Owned/Earned Metrics Matrix</strong>, and <strong>Slide 42's Search vs. AI Debate</strong> (plus Schmitt's 5 SEMs from Note 15).</div>

<div class="warn"><span class="tag w">Alert 2 — New 2026/27 Legal &amp; Responsible AI Module!</span>The 46-slide TLP Advisory lecture <strong>"From Idea to Exit"</strong> (Odunoluwa Longe, 23 Oct 2026 — <strong>Topic I8</strong>), <strong><em>Magnifica Humanitatis</em></strong> (Deck 6 Slide 6), and <strong>Onobhayedo et al. (2026) Organizational AI Adoption</strong> (<strong>Topic I6</strong>) directly anchor Course Objective 4 &amp; Learning Outcome 6. Because they were added for 2026/27, they did not appear on the Feb 2026 exam—making them <strong>high-probability new additions</strong> for the 2026/27 exam!</div>

<h3 class="nb">3. Topic-by-Topic Exam Weight &amp; Likelihood (Pattern-Based — Not Knowledge of Real Exam)</h3>
<p><em>Note: The likelihood ratings below are inferred strictly from past-paper patterns (Feb 2026 Exam, Nov 2025 CA 1, 2026/27 CA 1) and syllabus weighting, not prior knowledge of the upcoming exam.</em></p>
<div class="tablewrap"><table>
  <thead><tr><th>Topic</th><th>Core Frameworks</th><th>Feb 2026 / CA 1 Evidence</th><th>Likelihood</th></tr></thead>
  <tbody>
    <tr><td><strong>I1 · Creativity</strong></td><td>Latin <em>creāre</em>, Sternberg &amp; Lubart, Tanner, Idea vs Concept, Efficiency vs Effectiveness, Brainstorming + Mind Maps, 4-Step Personal Creative Process, 7 Core-Value Tests</td><td>CA 1 Q1 (5/10 mks), Exam Q1a (3 mks)</td><td><strong>Very High</strong> (Q1 anchor)</td></tr>
    <tr><td><strong>I2 · 5 Disciplines &amp; NABC</strong></td><td>Latin <em>innovare</em>, Levitt (1963), Drucker, PwC/Cox Review (&gt;75% &lt;5 yrs), Sarnoff, InnoCentive, <strong>Carlson &amp; Wilmot 5 Disciplines</strong>, <strong>Quantitative NABC + 1-Sentence VP</strong></td><td>Exam Q1b (10 mks), Exam Q3a–d (20 mks), CA 1 Q2 (5/10 mks)</td><td><strong>Guaranteed Core</strong></td></tr>
    <tr><td><strong>I3 · Entrepreneurship</strong></td><td>Stanford (<em>entreprendre</em>), Risk-Reward ladder, 8 Forms, Tech vs Tech-Enabled, Equity vs Debt, Intrapreneurship</td><td>Conceptual foundation across Q1 &amp; Q5</td><td><strong>High</strong></td></tr>
    <tr><td><strong>I4 · Opportunities &amp; Strategy</strong></td><td><strong>Seeking vs Spotting</strong>, 6 IT Categories, Web Evolution 4×3, Nigerian sustainability, <strong>Treacy &amp; Wiersema (1995)</strong> + Cost-Leadership risk, Brand Triad &amp; IP</td><td>Exam Q1c (4 mks), Exam Q5 (20 mks)</td><td><strong>Very High</strong></td></tr>
    <tr><td><strong>I5 · Leadership &amp; Growth</strong></td><td>Crossing the Chasm, Cash Cow, <strong>4 Exact Innovation Types</strong> (Sustaining/Incremental/Disruptive/Radical), Market Share vs Profitability (HBR 1975 → Modern → 6 Tech signals), Ansoff Matrix</td><td>Exam Q1d (2 mks), Exam Q2 (20 mks)</td><td><strong>Very High</strong></td></tr>
    <tr><td><strong>I6 · Web, SILST &amp; AI</strong></td><td>Web 101 (ARPANET, NSFNET 1983, Kleinrock, Berners-Lee), <strong>Onobhayedo (2021) SILST</strong>, GOFAI vs GenAI, <strong>Onobhayedo et al. (2026) 9 AI Challenges &amp; OAAD</strong></td><td>Lecturer's own Required Readings 4 &amp; 5</td><td><strong>Medium–High</strong></td></tr>
    <tr><td><strong>I7 · Digital Marketing</strong></td><td><strong>Kotler &amp; Levy (1969)</strong>, <strong>Caddel (2013)</strong>, <strong>Think→Create→Engage→Optimise</strong>, <strong>7 Customer Conditions</strong> (<strong>Herbert Simon Bounded Rationality</strong>, 3 Web Dimensions), <strong>Jobber &amp; Fahy (2009) 4Cs</strong>, <strong>OVP</strong>, <strong>Converged Media + 3 Overlaps</strong>, <strong>Search Ecosystem</strong>, <strong>AIDA Metrics Matrix</strong>, <strong>Search vs. AI</strong>, Schmitt's 5 SEMs</td><td>Deck 7 (42 slides) + Exam Q1e–f (6 mks) + Exam Q4 (20 mks) — <strong>26 mks total!</strong></td><td><strong>Very High</strong></td></tr>
    <tr><td><strong>I8 · Legal &amp; Ethics</strong></td><td>5 Startup Stages, <strong>Copyright Act 2022</strong> (ss. 28(1), 30(3), 30(5)), <strong>CAMA 2020</strong>, <strong>Startup Act 2022</strong>, <strong>NDPA 2023</strong> (ss. 24, 40) / <strong>GAID 2025</strong> (Art. 28), <strong>FCCPC DEON 2025</strong>, 2×2 Matrix, 6 Roles, <em>Magnifica Humanitatis</em></td><td>New 46-slide 2026/27 guest lecture + Course Obj. 4</td><td><strong>High New-Addition Risk</strong></td></tr>
  </tbody>
</table></div>

<h3 class="nb">4. Recommended 120-Minute Exam Time Plan</h3>
<ol class="steps">
  <li><strong>Minutes 0–8 (Read &amp; Select Electives):</strong> Read Q1 and scan Q2–Q5 completely. Pick the <strong>two electives</strong> where you can quote exact frameworks, authors/statutes, and every scenario figure (e.g., Quantitative NABC or 4Cs/Converged Media or 4 Innovation Types are fast, structured mark-earners). Underline every number and constraint (capital limit, data costs, churn %, survey stats) on the question paper.</li>
  <li><strong>Minutes 8–52 (Question 1 Compulsory — 25 Marks ≈ 44 mins):</strong> Pace strictly at ~1.7 minutes per mark. Give Q1(b) (e.g., 10-mark 5 Disciplines) ~16 minutes with 5 clean numbered headings (Concept + Scenario Action). Never let Q1 run past Minute 55!</li>
  <li><strong>Minutes 52–84 (First Elective — 20 Marks ≈ 32 mins):</strong> Use structured headings matching each sub-part (a, b, c, d). For NABC, verify you quoted <em>every</em> figure from the prompt AND wrote the <strong>one-sentence value proposition</strong>.</li>
  <li><strong>Minutes 84–114 (Second Elective — 20 Marks ≈ 30 mins):</strong> Apply the same 0.5 + 0.5 heading discipline; check resource constraints before writing your recommendation!</li>
  <li><strong>Minutes 114–120 (6-Minute Precision Audit):</strong> Check you answered <em>exactly</em> Q1 + 2 electives (not 3 electives!), underlined named frameworks/authors/statutes, and replaced any vague sentence ("improve marketing") with a concrete scenario action.</li>
</ol>

<h3 class="nb">5. Taxonomy &amp; Slide-Error Traps to Avoid</h3>
<ul>
  <li><strong>4 Innovation Types Trap:</strong> Use <strong>Sustaining, Incremental, Disruptive, Radical</strong> (Deck 6 Slide 10 / IMD). Do <em>NOT</em> write "Architectural" when asked for the three types other than sustaining!</li>
  <li><strong>Digital Marketing Process Trap:</strong> Lead Exam Q1(e) with Deck 7's exact 4 stages — <strong>1. Think → 2. Create → 3. Engage → 4. Optimise</strong> (and show how <strong>AIDA</strong> maps inside <em>Optimise</em> across Paid/Owned/Earned media!).</li>
  <li><strong>4Cs Trap:</strong> "4Cs of Marketing Communication" = <strong>Clarity, Credibility, Consistency, Competitiveness</strong> (Jobber &amp; Fahy, 2009 — Deck 7 Slide 21 / Note 15) — NOT Lauterborn's 4Cs of the Marketing Mix (Customer, Cost, Convenience, Communication).</li>
  <li><strong>Treacy &amp; Wiersema Label Trap:</strong> Use the lecturer's exact Deck 4 wording: <strong>Product Leadership, Cost Effectiveness / Cost Leadership, Customer Intimacy</strong> (you can note "Operational Excellence" in brackets) + the rule: <em>meet market expectations in all three, excel in ONE</em>.</li>
  <li><strong>SILST Trap:</strong> <strong>Sensibility, Interactivity, and Logistical Support Theory</strong> (Onobhayedo, 2021, <em>CAIS</em>) — never guess another expansion!</li>
  <li><strong>Freelancer IP Trap:</strong> Paying a freelancer ₦1.2m does <em>NOT</em> give you software copyright — under <strong>Copyright Act 2022, ss. 28(1) &amp; 30(3)</strong>, the freelancer owns it until assigned in writing.</li>
  <li><strong>Breach-Clock Trap:</strong> <strong>72 hours → NDPC</strong> (NDPA 2023, s. 40) vs. <strong>48 hours → NCC</strong> for internet access providers (Internet Code of Practice 2026).</li>
</ul>

<h3 class="nb">6. Last-Day Cheat Sheet: Authors, Statutes &amp; Real Cases</h3>
<div class="tablewrap"><table>
  <thead><tr><th>Category</th><th>Must-Know Fact / Figure / Citation</th></tr></thead>
  <tbody>
    <tr><td><strong>Etymologies</strong></td><td>Creativity ← Latin <em>creāre</em> (cause to exist); Innovation ← Latin <em>innovare</em> / <em>novus</em> (renew/new); Entrepreneurship ← French <em>entreprendre</em> (undertake).</td></tr>
    <tr><td><strong>Key Authors &amp; Quotes</strong></td><td><strong>Sternberg &amp; Lubart</strong> (novel + appropriate); <strong>David Tanner</strong> (novel + useful); <strong>Levitt (1963)</strong> (Innovation = Ideas + Action); <strong>Drucker</strong> ("Innovate or die"); <strong>PwC/Cox Review (2006)</strong> (&gt;75% revenue from &lt;5-yr products); <strong>Carlson &amp; Wilmot</strong> (5 Disciplines, SRI NABC, David Sarnoff TV network); <strong>Treacy &amp; Wiersema (1995)</strong>; <strong>Buzzell et al. (HBR 1975)</strong>; <strong>Adam Hayes</strong> (Market Share formula); <strong>Geoffrey Moore</strong> (Crossing the Chasm); <strong>Onobhayedo (2021 CAIS)</strong> (SILST); <strong>Onobhayedo et al. (2026 JCIS)</strong> (9 AI Challenges &amp; OAAD); <strong>Kotler &amp; Levy (1969)</strong> (Marketing not exclusive to a dept); <strong>Caddel (2013)</strong> (Digital Strategy); <strong>Herbert Simon</strong> (Bounded Rationality); <strong>Jobber &amp; Fahy (2009)</strong> (4Cs); <strong>SmartInsights / Chaffey</strong> (OVP, Converged Media); <strong>Bernd Schmitt</strong> (5 SEMs); <strong>Pope Leo XIV (May 2026)</strong> (<em>Magnifica Humanitatis</em>).</td></tr>
    <tr><td><strong>Nigerian Tech Statutes</strong></td><td><strong>Copyright Act 2022</strong> (literary work; s. 30(5) joint co-owners; ss. 28(1) &amp; 30(3) freelancer/employment); <strong>CAMA 2020</strong> (CAC incorporation/cap table); <strong>Nigeria Startup Act 2022</strong> (Startup Label); <strong>NDPA 2023</strong> (s. 24 minimization; s. 40 72-hr NDPC breach clock); <strong>GAID 2025</strong> (Art. 28 DPIA); <strong>NCC Internet Code 2026</strong> (48-hr ISP clock); <strong>FCCPC DEON 2025</strong> (₦100m or 1% turnover + 5-yr director ban).</td></tr>
    <tr><td><strong>Headline Legal Cases</strong></td><td><strong>Snapchat</strong> (\$157.5m co-founder settlement); <strong><em>Bartz v. Anthropic</em></strong> (fair use bought books vs \$1.5bn pirated books); <strong>NDPC v. Fidelity Bank</strong> (₦555.8m fine, Aug 2024); <strong>Soko Loans</strong> (₦10m NITDA fine, 2021); <strong>Builder.ai</strong> (\$1.5bn val, \$220m projected vs ~\$55m audited → 2025 insolvency); <strong>Uber 2016</strong> (57M records, \$100k "bug bounty" cover-up → \$148m settlement + 2022 CSO conviction); <strong>Dash Ghana</strong> (~\$86m raised, fake user metrics → 2023 shutdown); <strong>Meta/WhatsApp</strong> (\$220m FCCPC fine upheld Apr 2025); <strong>Paystack/Stripe</strong> (\$200m+ exit Oct 2020 — "Buyers pay for what they can verify"); <strong>Jumia</strong> (\$5m fraud settlement); <strong>FTX</strong> (\$32bn collapse, 25-yr sentence).</td></tr>
  </tbody>
</table></div>
`);
