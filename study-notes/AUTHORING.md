# Authoring guide for the study-notes site

You are writing ONE course's content for a single-file offline HTML study site that mirrors a coursemate's "300 Level Study Notes" site (top tab per course, a second row of topic tabs, each topic a full lesson, then Definitions, Past questions and Exam guide). The shell (`../shell.html`) and builder (`../build.py`) already exist. **Do not edit shell.html/build.py.** You only create files in `content/`.

## File naming (important: files are concatenated in filename order)
`content/NN-<id>-PP-<name>.js`, e.g. for CSC 308 (NN=20, id=csc308):
- `20-csc308-00-meta.js`  calls `registerCourse({...})` (exactly once, first)
- `20-csc308-10-topics-a.js`, `20-csc308-11-topics-b.js`, ...  call `addTopics('csc308', [ ... ])` (split into several files of 2-4 topics each so no single write is huge)
- `20-csc308-80-defs.js`   `addDefs('csc308', [...])`
- `20-csc308-90-past.js`   `addPast('csc308', [...])` (can split 90, 91, ...)
- `20-csc308-95-guide.js`  `setGuide('csc308', '<html>')`

Plain JavaScript only (no imports, no modules). Use template literals (backticks) for HTML strings. Inside a template literal escape a backtick as \` and `${` as \${ . Avoid the text `</script` anywhere. After writing files run `python "<path>/study-notes/build.py"` (it runs `node --check` on every content file and builds `../exam-prep.html`). Fix any syntax error it reports in YOUR files only (other authors' files may be mid-write; ignore their errors).

## API
```js
registerCourse({
  id:'csc308', code:'CSC 308', title:'Operating Systems', tab:'CSC 308 OS',
  exam:{ date:'Thu 10 Dec 2026', time:'11:30 am - 2:30 pm', iso:'2026-12-10', format:'...short chip text...' },
  lecturers:'Francis Enemuo · George Uwagbale',
  intro:'2-4 sentence hero paragraph: how the notes are built and what sources they use, and any gaps.'
});
addTopics('csc308', [{
  id:'O1', title:'What an operating system is and does', short:'Foundations',   // id = course letter+number (O1, O2...), short = sub-tab label
  meta:'Week 1 · Lecture 1', difficulty:1,           // 1-4
  exam:'Likely in Q1',                               // optional short chip
  sections:[
    {kind:'idea', html:'one or two sentences ...'},             // "The big idea" callout (no h)
    {h:'Why it exists', html:`<p>...</p>`},                     // normal section
    {kind:'def', h:'Definition (Lesson 01)', html:'<p>exact wording</p>'},   // boxed definition
    {h:'Worked example 1 (simple)', html:`...`},
    {h:'Common mistakes', html:`<ul>...</ul>`},
    {h:'How it connects', html:`...`},
    {kind:'exam', h:'In the exam', html:`...`}
  ],
  qa:[ {kind:'Understanding', q:'...', a:`<p>...</p>`}, {kind:'Application',...}, {kind:'Exam style', marks:5, ...}, {kind:'Tricky',...} ]
}]);
addDefs('csc308', [{term:'Process', def:'exact wording...', src:'Week 2 slide 6'}]);
addPast('csc308', [{ paper:'CSC 308 Test 1 (marking guide)', note:'optional html', items:[ {label:'Q1(a)', marks:4, q:`<p>question text</p>`, a:`<p>model answer</p>`} ]}]);
setGuide('csc308', `<h3 class="nb">Format</h3>...`);
```

## HTML you may use inside `html`
`<p> <ul> <ol> <ol class="steps"> <table> (wrap in <div class="tablewrap">) <pre><code> <code> <strong> <em> <sup> <sub> <h4>`, `<div class="diagram">` (monospace pre-formatted ASCII diagram; use real newlines), `<div class="grid2"><div class="callout">..</div><div class="callout">..</div></div>`, `<div class="callout">`, and four note boxes:
- `<div class="warn"><span class="tag w">Slide issue</span> ...</div>`  error/ambiguity found in a slide, paper or marking guide (rule 8: point it out, never teach it as fact)
- `<div class="ext"><span class="tag">Outside slides</span> ...</div>`  knowledge from textbooks/general knowledge, NOT in the lecturer's slides (rule 6: always distinguish)
- `<div class="ok">` a correct-answer / full-marks model box;  `<div class="bad">` a wrong answer / trap to avoid.
No LaTeX and no external libraries/CDNs. Use Unicode: → ⇒ ε ∪ ∩ ∈ ≤ ≥ ≠ × ÷ ² ³ ⁿ Σ α β λ and `<sup>`/`<sub>`. Escape `<` `>` `&` in prose/code as `&lt; &gt; &amp;` (very important inside `<pre><code>` and code like `a < b`).

## What each TOPIC must contain (this is the quality bar: as detailed as a private tutor's full lesson)
Order: idea → "Why it exists" (what problem it solves, where used) → an everyday ANALOGY → standard DEFINITION(S) in the lecturer's exact terminology → "How it works" (step by step, with the reasoning for WHY; every symbol/notation explained; diagrams as ASCII `diagram`; formulas with where they come from and when to use) → at least TWO fully worked examples (a simple one, then a harder exam-style one) showing EVERY intermediate step → "Common mistakes and traps" (concrete wrong answer vs right) → "How it connects" to other topics → "In the exam" (how it is asked, what a full-mark answer contains, definitions to reproduce, marking-scheme habits) → `qa` with AT LEAST 6 questions mixing kinds: Understanding, Application, Exam style (with marks), Tricky. Answers must be complete model answers with working, not one-liners. Compute/verify every numeric answer, trace and count by actually running Python (or node) — never guess numbers. For code questions trace line by line.
Length guide: a topic is typically 1,200-2,500 words of content plus the Q&A. Do NOT be superficial; do NOT invent facts not supported by the materials; keep the lecturer's terminology; tag outside knowledge; flag slide errors.

## DEFINITIONS tab
20-45 entries per course: every definition, principle, formula-with-conditions, list (e.g. "four Coffman conditions") the examiner may ask you to reproduce, in the lecturer's wording where available (cite `src`: lecture/slide). Keep `def` self-contained html.

## PAST QUESTIONS tab
Include EVERY past question, CA/test/quiz question and marking-guide item available for the course: text-extractable ones from the extracts, and scanned ones by READING THE PAGE IMAGES (render PNGs with PyMuPDF `fitz` at ~110-150 dpi into the scratch folder, then open them with the file-reading tool, which can view images). Transcribe each question faithfully (with marks), then give a COMPLETE, verified model answer. Group by paper. If a question has a typo/ambiguity/inconsistent marks, say so in a `warn` box. Where no past paper exists for a topic, add practice questions clearly labelled "Practice (not a past question)". Never pretend practice questions are real exam questions.

## EXAM GUIDE tab
Exam date/time/duration, structure and marks (compulsory vs choose-N), what the lecturers/markers reward (from marking guides, notes, past-paper patterns), topic-by-topic likelihood based on the past papers, a recommended time plan for the exam, a last-day cheat sheet (the 10-20 facts/formulas to re-read), and the common traps list. Make clear that predictions come from patterns in past papers, not knowledge of the real exam.

## Sources (all paths under `C:\Users\USER\Desktop\SCHOOL\300lvl - 1\`)
- Text extracts of every slide/PDF/docx of each course already exist in `C:\Users\USER\.gemini\antigravity\brain\5d607411-0e88-4fa0-a315-df60093c2c17\scratch\extracts\` (`CSC301_summary.txt`, `CSC308_summary.txt`, `GST312_summary.txt`, `SEN301_summary.txt`, `SEN313_summary.txt`, `SEN317_summary.txt`, `SEN322_summary.txt`) but some tables/diagrams/images are lost: when a slide looks thin, open the original .pptx/.pdf (python-pptx, PyMuPDF `fitz` and python-docx are installed) or render the page to PNG and look at it. SEN 313 slides were RE-DOWNLOADED on 3 Dec and are newer than that extract: use `scratch\extracts\SEN313_updated_pptx.txt` (all .pptx text, including the new CA1/CA2/CA3 code-slide decks) and `pau sen 313 learning\knowledge_base\*.md`.
- Past-paper page images already rendered: `scratch\pq\*.png` (same scratch root as above): sen313_exam_p1-8, sen313_exam2_p1-5, sen301_exam_p1-2, sen322_exam_p1-4, sen322_ca1_p1, sen317_exam_p1-2, sen317_exam2_p1-3, sen317_ca1_p1-2, sen317_ca1_24_p1-2, sen317_ca2_p1-2.
- Earlier study work by the student's previous sessions (read them, they hold marking-scheme insight and verified facts): `csc 308 learning\`, `pau sen 313 learning\`, `pau sen 317\`, `sen 322\` (knowledge_bank, revision_tests), `ethics\` (GST 312 exam_prep, reading, research), `sen 301 learning\`.
- Textbooks inside each course folder (huge PDFs, read only the pages you need with fitz): CSC 301 -> Cormen CLRS 4th ed. and Goodrich Data Structures & Algorithms in Java; CSC 308 -> Silberschatz Operating System Concepts, Tanenbaum Modern Operating Systems; SEN 301 -> Dennis/Wixom/Tegarden and Valacich/George; SEN 317 -> Butcher ODE book.

## Honesty rules (from the tutoring brief)
1. Never invent information not supported by the materials. 2. Distinguish outside knowledge (`ext` box). 3. Preserve the lecturer's terminology. 4. Flag slide errors (`warn` box). 5. Explain WHY, not only WHAT. 6. Do not assume anything is "too basic" to explain.
When done, reply with a SHORT summary: files written, topic list (ids/titles), counts (definitions, past questions), and any gaps/uncertainties (e.g. an image you could not read, a topic with no slides).
