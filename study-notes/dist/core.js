/* 00-home.js */
setHome({
  intro: `One place to revise all seven Semester 1 courses: every topic is taught step by step (the big idea, why it exists, an analogy, the lecturer's definition, worked examples with every step, common mistakes, how it connects, what the exam asks) and ends with questions you can check yourself on. Every course also has a Definitions tab, a Past questions tab with model answers, and an Exam guide. Built from your slides, notes, past papers, marking guides and tutoring sessions.`,
  html: `
<h3>How to use these notes</h3>
<ol class="steps">
  <li><strong>Pick the course whose exam is next</strong> (the table above counts the days). Open its tab and work down the topic tabs in order: later topics lean on earlier ones.</li>
  <li><strong>Read a topic, then close it and try the "Check yourself" questions on paper</strong> before pressing <em>Show answer</em>. Reading feels like learning; answering is what makes it stick.</li>
  <li><strong>Set your status</strong> at the bottom of each topic (the coloured dots in the topic bar follow it). Only choose <em>Mastered</em> after you answered the questions correctly without peeking.</li>
  <li><strong>Learn the Definitions tab last</strong>, almost word for word. Markers give marks for the exact terms.</li>
  <li><strong>Finish with Past questions</strong>: set a timer using the marks (about 1 minute per mark), write the answer, then compare with the model answer.</li>
  <li>Use the search box (top right) to find any term across all courses. Your status is saved in this browser only.</li>
</ol>
<div class="grid2">
  <div class="warn"><span class="tag w">Slide issue</span> A yellow box like this marks an error or ambiguity found in a slide, paper or marking guide. Don't learn it as fact; ask your lecturer if it matters.</div>
  <div class="ext"><span class="tag">Outside slides</span> A blue box like this is knowledge from textbooks or general computing knowledge that is NOT in your lecturer's slides. Use it for understanding; in the exam prefer your lecturer's wording.</div>
</div>

<h3>A realistic plan from today (Sat 5 Dec)</h3>
<div class="tablewrap"><table><thead><tr><th>Day</th><th>Main focus</th><th>Also</th></tr></thead><tbody>
<tr><td>Sat 5 Dec</td><td>CSC 301: all topics once, trace-based CA drills (binary search, linked-list pointers, postfix, circular queue)</td><td>Keep CSC 308 Concept 2 (processes) fresh</td></tr>
<tr><td>Sun 6 Dec</td><td>CSC 301: trees, BST deletion, AVL rotations, graphs; then a timed mock from the CA test types and Past questions</td><td>CSC 308 threads (O3)</td></tr>
<tr><td>Mon 7 Dec</td><td>Morning: CSC 301 definitions + weak spots. 12:00 EXAM. Afternoon: rest, then CSC 308 synchronization</td><td></td></tr>
<tr><td>Tue 8 Dec</td><td>CSC 308: scheduling (Gantt charts), deadlocks (Banker's), memory (paging, page replacement)</td><td>SEN 301 first read</td></tr>
<tr><td>Wed 9 Dec</td><td>CSC 308: file systems (inode maths), I/O (disk scheduling), Past questions + Test 1 marking guide</td><td>SEN 301 UML skim</td></tr>
<tr><td>Thu 10 Dec</td><td>11:30 CSC 308 EXAM. Evening: SEN 301 all topics</td><td></td></tr>
<tr><td>Fri 11 Dec</td><td>9:00 SEN 301 EXAM. Rest of day: Compilers (parsing weak spots: LL(1), LR/SLR, ambiguity)</td><td></td></tr>
<tr><td>Sat 12 Dec</td><td>Morning: Compilers tables and traces. 11:30 EXAM. Evening: SEN 322 frameworks</td><td></td></tr>
<tr><td>Sun 13 Dec</td><td>SEN 322 (compulsory Q1 frameworks, NABC, marketing 4Cs) and start GST 312</td><td></td></tr>
<tr><td>Mon 14 Dec</td><td>9:00 SEN 322 EXAM. Then GST 312 theories + principles</td><td></td></tr>
<tr><td>Tue 15 Dec</td><td>GST 312: Just War, Nigerian conflicts, outline-first essays</td><td>SEN 317 formulas</td></tr>
<tr><td>Wed 16 Dec</td><td>9:00 GST 312 EXAM. Rest of day: SEN 317 full calculation practice (5 s.f. symmetric rounding)</td><td></td></tr>
<tr><td>Thu 17 Dec</td><td>Light SEN 317 revision. 12:00 EXAM</td><td></td></tr>
</tbody></table></div>
<p>The plan is a suggestion: if one course feels weak, give it the next free slot. The order follows the official timetable.</p>`
});

/* 10-csc301-00-meta.js */
registerCourse({
  "id": "csc301",
  "code": "CSC 301",
  "title": "Data Structures",
  "tab": "CSC 301 Data Structures",
  "exam": {
    "date": "Mon 7 Dec 2026",
    "time": "12:00 - 2:00 pm",
    "iso": "2026-12-07",
    "format": "3 units · CA tests were 45-min, 25-gap fill-ins"
  },
  "lecturers": "Stephen A. Adubi",
  "intro": "Every topic is taught step by step (with traces), with analogies, worked examples, common mistakes, how it connects, what the exam asks, and questions to check yourself. Built from Lectures 1-8 and 10, the course outline, CA Test Types A-D and the set textbooks. The outline also lists B-Trees, Heaps, Hash Tables and Sorting but no slides for them were uploaded, so those topics come from the textbooks and are tagged 'Outside slides'."
});

/* 20-csc308-00-meta.js */
registerCourse({
  "id": "csc308",
  "code": "CSC 308",
  "title": "Operating Systems",
  "tab": "CSC 308 OS",
  "exam": {
    "date": "Thu 10 Dec 2026",
    "time": "11:30 am - 2:30 pm",
    "iso": "2026-12-10",
    "format": "3 units · 3 hrs · Q1 compulsory (20) + any 3 of Q2–Q6 (15 each)"
  },
  "lecturers": "Francis Enemuo (theory) · George Uwagbale (systems & Linux)",
  "intro": "Every topic is taught step by step: the big idea, why it exists, an everyday analogy, exact definitions, how it works with traces and verified numbers, worked examples, common mistakes, how it connects, what the exam asks, and questions to check yourself. Built from the Week 1–12 slides and student guides, the Linux CLI deck, Test 1 marking guide, CA 2 (June 2025), 2025/2026 Past Exam, and Weeks 6–8 revision quiz."
});

/* 30-sen301-00-meta.js */
registerCourse({
  "id": "sen301",
  "code": "SEN 301",
  "title": "Object Oriented Analysis and Design",
  "tab": "SEN 301 OOAD",
  "exam": {
    "date": "Fri 11 Dec 2026",
    "time": "9:00 - 11:00 am",
    "iso": "2026-12-11",
    "format": "2 units · 2 hrs · Section A: Q1 (17) + one (16); Section B: any two (16 each) = 65 mks"
  },
  "lecturers": "SEN 301 course team (PAU)",
  "intro": "Every topic is taught at slide-complete depth from Lectures 1–6 (Weeks 1–7), all nine Visual Paradigm UML lab decks (ShopEasy E-Commerce Order & Payment System, Labs 1.1–1.9), the 11 handwritten class notes, the ExpressCare Tele-Pharmacy class exercise, AVS Video Store, and the 2025/26 Exam paper. Includes every named theorist (Brooks, Booch, Gall, Parnas, Meyer, Liskov, Coad & Yourdon, Jacobson), full worked ShopEasy models, cross-diagram consistency rules, common traps, and exam-grade Q&As. Two exam topics not detailed in the lecture decks (top-down vs bottom-up interviewing and the 'depends on' use-case relationship) are sourced from standard textbooks and tagged."
});

/* 40-sen313-00-meta.js */
registerCourse({
  id: 'sen313',
  code: 'PAU-SEN 313',
  title: 'Compiler Construction',
  tab: 'SEN 313 Compilers',
  exam: {
    date: 'Sat 12 Dec 2026',
    time: '11:30 am - 2:30 pm',
    iso: '2026-12-12',
    format: '3 hrs · 65 marks · Q1 compulsory (20m) + 2 of Q2–Q4 + 1 of Q5–Q6'
  },
  lecturers: 'Taiwo Amoo · Francis Okocha-Ojeah',
  intro: 'Slide-complete, gold-standard study notes covering Lessons 01–10, the CA1 Scanner, CA2 Parser, and CA3 Resolver/Interpreter official code slides, the Kobo Language Specification (v0.3), LMS Objective Tests 1, Retest 1 & 2, and both past final exams (2024/25 and 2025/26). Every automaton, DFA minimisation, FIRST/FOLLOW, LEADING/TRAILING, LL(1), and LR(0)/SLR(1)/CLR(1)/LALR(1) table and trace is programmatically verified. Note: (old) Lesson 11.pptx (Intermediate Code / TAC) was removed from the portal on 3 Dec and is explicitly excluded from the examinable syllabus; Francis has also confirmed you will not write raw Rust from scratch in the exam, but will be asked to explain and trace your Kobo compiler design.'
});

/* 50-sen322-00-meta.js */
registerCourse({
  "id": "sen322",
  "code": "SEN/CSC 322",
  "title": "Software Engineering Innovation and New Technology",
  "tab": "SEN 322 Innovation",
  "exam": {
    "date": "Mon 14 Dec 2026",
    "time": "9:00 - 11:00 am",
    "iso": "2026-12-14",
    "format": "2 hrs · 65 marks: Q1 compulsory (25) + any two of Q2-Q5 (20 each)"
  },
  "lecturers": "Dr. Pius Onobhayedo · Ms. Anjolaoluwa Olowokere (Guest: Odunoluwa Longe, TLP Advisory)",
  "intro": "Slide-complete, theorising-grade study notes built from ALL SEVEN lecture decks (including the 42-slide Deck 7: Digital Marketing Strategy), the 46-slide TLP Advisory 'From Idea to Exit' legal module, class notes (note2–note15), required extra readings (Stanford, Investopedia, IMD, Onobhayedo 2021 CAIS SILST, Onobhayedo et al. 2026 JCIS, Herbert Simon, Kotler & Levy, Jobber & Fahy, Chaffey, Schmitt), the 2026/27 CA 1 official marking guide, Nov 2025 CA 1, and the Feb 2026 exam. Designed for Dr. Pius's 'slides are bare talk points' style: explains the deep theory behind every concept, links required readings, and models exact 0.5 + 0.5 rubric case-study application."
});

/* 60-gst312-00-meta.js */
registerCourse({
  "id": "gst312",
  "code": "GST 312",
  "title": "Peace, Conflict Resolution & Ethics",
  "tab": "GST 312 Peace Studies",
  "exam": {
    "date": "Wed 16 Dec 2026",
    "time": "9:00 - 11:00 am",
    "iso": "2026-12-16",
    "format": "65% Final Exam · 70% knowledge + 30% independent thought · Outline-first essays"
  },
  "lecturers": "Dr. Celestine Kezie Jr., PhD (IOH)",
  "intro": "Complete essay-mastery curriculum anchored in Juan Manuel Elegido's primary textbook (Introduction to Ethics — full integration of Chapters 1, 2, 3, 4, 8, and 11, stripped of dense textbook prose without omitting any concept, distinction, argument, case study, philosopher, or citation), Dr. Celestine Kezie's Lectures 1–6 (including presenter speaker notes), the official 2024/2025 & 2025/2026 PAU First Semester Examination papers (fully transcribed with distinction-grade outline-first model answers), the 2026/27 Course Outline, and CA2 / independent peace-studies research. Covers G1–G10: Foundations & Human Fulfilment (Ch. 1 & 3), Moral Relativism vs. Objectivism (Ch. 1), Five Classical Ethical Theories (Ch. 2), Elegido's Seven Principles, Double Effect & Traditions/Communities (Ch. 4), Peace, Expanded Conflict Typologies & UN/AU/ECOWAS, Nigerian Conflicts I & II, 3-Phase Just War Theory, Justice (Ch. 8 — Commutative/Just Price/Promises, Rawls & 5 Distributive Standards, Social & Legal), and Human Dignity, Life & Freedom (Ch. 11 — Abortion, Euthanasia, Killing vs. Letting Die, Ordinary vs. Extraordinary Means, and Paternalism)."
});

/* 70-sen317-00-meta.js */
registerCourse({
  id: 'sen317',
  code: 'PAU-SEN 317',
  title: 'Introduction to Numerical Analysis',
  tab: 'SEN 317 Numerical',
  exam: {
    date: 'Thu 17 Dec 2026',
    time: '12:00 – 2:00 pm',
    iso: '2026-12-17',
    format: '2 hrs · Answer 3: Q1 Compulsory (25m) + Any 2 of Q2–Q5 · 5 s.f. symmetric rounding'
  },
  lecturers: 'Prof. Kingsley O. Muka',
  intro: 'Complete, lecture-note-faithful study guide built from Prof. Kingsley O. Muka\'s CSC317 2026 Lecture Note, Numerical Error and Nonlinear Systems slides, 2026/2027 Tutorial Sheet, CA 1/CA 2 papers, and February 2025 & February 2026 past exams. Every topic follows the exact 9-topic taught syllabus (N1–N9), with every single numerical example, iteration table, and past question verified in Python to 5 significant figures using symmetric rounding, and every lecture-note typo explicitly flagged.'
});
