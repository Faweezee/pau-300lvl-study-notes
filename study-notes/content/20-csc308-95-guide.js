setGuide('csc308', `
<h3 class="nb">CONFIRMED Exam Format &amp; Rules (Tuesday Revision Class + LMS)</h3>
<p><strong>CSC 308 — Operating Systems (Mr. Chiname Francis Enemuo).</strong> Exam date: <strong>Thu 10 Dec 2026, 11:30 am – 2:30 pm</strong>.</p>
<ul>
  <li><strong>Structure (Hint #29 &amp; LMS):</strong> <strong>6 questions total — Answer 4</strong>. <strong>Question 1 is COMPULSORY (20 marks)</strong>, plus any 3 of Questions 2–6.</li>
  <li><strong>Style (Hint #2):</strong> Most questions are framed as <strong>CASE STUDIES</strong> — always tie your OS concepts directly to the scenario!</li>
  <li><strong>Calculator Mandatory (Hint #23 &amp; LMS):</strong> Bring a functional scientific calculator for CPU scheduling, 4 KB paging/offset, TLB EAT, Effective Read Time, and disk scheduling math.</li>
  <li><strong>Code Rule (Hints #7, #40 &amp; LMS):</strong> You will <strong>NOT be made to write Rust code</strong> from scratch — you <em>will</em> be given short code snippets (mutex, monitor, condvar) and asked to <strong>read and interpret</strong> them.</li>
</ul>

<h3 class="nb">Complete 40-Point Tuesday Revision Map (What You MUST Know)</h3>
<div class="tablewrap"><table><thead><tr><th>Hints #</th><th>Topic Area</th><th>Exact Exam Targets</th><th>Study Tab</th></tr></thead><tbody>
  <tr><td><strong>#1–#2</strong></td><td>OS Foundations &amp; Case Studies</td><td>What an OS is &amp; its core functions; answering in case-study format</td><td><code>O1</code></td></tr>
  <tr><td><strong>#3–#6</strong></td><td>Processes &amp; Threads (<strong>Week 2 VERY IMPORTANT</strong>)</td><td>Program execution stages/components (code, data, heap, stack, state, resources); 5-state lifecycle; <strong>PCB &amp; TCB components</strong></td><td><code>O2, O3</code></td></tr>
  <tr><td><strong>#7–#8, #40</strong></td><td>Synchronization &amp; Code Reading</td><td>Interpret code snippets (NO writing Rust!); <strong>mutex, monitor, condvar</strong></td><td><code>O3, O4</code></td></tr>
  <tr><td><strong>#9–#13</strong></td><td>CPU Scheduling (<strong>CONFIRMED COMING OUT!</strong>)</td><td>Preemptive vs non-preemptive; interactive vs batch fit; Gantt charts on paper; WT, TAT, Throughput</td><td><code>O5</code></td></tr>
  <tr><td><strong>#14–#19</strong></td><td>Deadlocks (<strong>READ VERY WELL!</strong>)</td><td>Circular wait &amp; Hold-and-Wait; <strong>RAG arrow directions</strong> (<code>P→R</code> request, <code>R→P</code> assignment); 4 Coffman conditions; Prevention strategies; Banker's safe vs unsafe state</td><td><code>O6</code></td></tr>
  <tr><td><strong>#20–#26</strong></td><td>Memory &amp; Virtual Memory (<strong>Week 7 Math!</strong>)</td><td>Contiguous allocation; <strong>4 KB = 4096 B</strong> paging &amp; offset calculations; <code>KB→B</code>; <strong>TLB &amp; EAT</strong>; draw <strong>FIFO, LRU, Optimal</strong> page replacement diagrams</td><td><code>O7</code></td></tr>
  <tr><td><strong>#27–#28</strong></td><td>Linux CLI &amp; Permissions</td><td>Unix/Linux commands; calculating <code>rwx</code> octal permissions (<code>r=4, w=2, x=1</code>)</td><td><code>O12</code></td></tr>
  <tr><td><strong>#30–#35</strong></td><td>I/O, Hit Ratio &amp; Disk Scheduling</td><td>Justify <strong>Polling vs Interrupts vs DMA</strong> per device; <strong>Buffering, Caching, Spooling</strong>; <strong>Effective Read Time &amp; Hit Ratio</strong> ("what does X% hit ratio mean?"); <strong>FCFS, SSTF, SCAN, LOOK</strong> (most cylinders = FCFS, starvation/stagnation = SSTF); absolute paths &amp; hard vs symbolic links</td><td><code>O8</code></td></tr>
  <tr><td><strong>#37–#39</strong></td><td>Security, Access Control &amp; <code>umask</code></td><td>AuthN, AuthZ, Accountability; Access Control &amp; <strong>Buffer Overflow</strong>; <code>chmod</code>; <strong><code>umask</code></strong> (<code>default &amp; (~umask)</code> on <code>666</code> files / <code>777</code> dirs; change via <code>umask 027</code> for session or add to <code>~/.bashrc</code> / <code>/etc/profile</code> permanently)</td><td><code>O10, O12</code></td></tr>
</tbody></table></div>

<p><em>Priority note:</em> Weeks 10 (IPC — <code>O9</code>) and 12 (Distributed/Cloud — <code>O11</code>) were NOT on Mr. Francis's 40-point revision list or LMS notice — revise <code>O1–O8</code>, <code>O10</code>, and <code>O12</code> first with 90% of your energy!</p>

<h3 class="nb">Must-Memorize Exam Formulas (Bring Calculator!)</h3>
<ul>
  <li><strong>CPU Scheduling:</strong> <code>TAT = Completion − Arrival</code>; <code>WT = TAT − Burst</code>; <code>Throughput = Completed / Total Time</code>.</li>
  <li><strong>Paging (4 KB = 4096 B = 2<sup>12</sup> B):</strong> <code>p = ⌊LA / 4096⌋</code>; <code>d = LA mod 4096</code>; <code>PA = f × 4096 + d</code>.</li>
  <li><strong>TLB EAT:</strong> <code>EAT = α(t<sub>TLB</sub> + t<sub>mem</sub>) + (1 − α)(t<sub>TLB</sub> + 2·t<sub>mem</sub>)</code>.</li>
  <li><strong>Effective Read Time (Hit Ratio <code>h</code>):</strong> <code>ERT = h·t<sub>cache</sub> + (1 − h)·t<sub>miss</sub></code>.</li>
  <li><strong>Permissions &amp; <code>umask</code>:</strong> <code>r=4, w=2, x=1</code>. New mode = <code>default &amp; (~umask)</code> (bitwise AND-NOT, NOT plain subtraction! Files start at <code>666</code>, dirs at <code>777</code>; e.g. <code>umask 027</code> → files <code>640</code>, dirs <code>750</code>; change temporarily with <code>umask 027</code> or permanently in <code>~/.bashrc</code>).</li>
</ul>

<h3 class="nb">High-Risk Traps to Avoid</h3>
<ul>
  <li><strong>RAG arrows:</strong> Request = <code>P → R</code>; Assignment = <code>R → P</code>. Never swap them!</li>
  <li><strong>Banker's algorithm:</strong> Add <code>Allocation</code> (NOT <code>Max</code>!) back to <code>Work</code> when a process finishes.</li>
  <li><strong>Round Robin WT:</strong> Always compute <code>WT = TAT − Burst</code>, never <code>FirstStart − Arrival</code>.</li>
  <li><strong>SCAN vs LOOK:</strong> SCAN goes all the way to cylinder <code>0</code> or <code>max</code>; LOOK stops at the last request.</li>
  <li><strong>Byte conversion:</strong> <code>4 KB = 4096 B</code>, NOT <code>4000 B</code>!</li>
</ul>
`);
