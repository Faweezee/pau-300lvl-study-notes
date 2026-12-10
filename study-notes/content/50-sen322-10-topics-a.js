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
