addTopics('csc308', [
{
  id:'O5', title:'CPU Scheduling (Gantt Charts, Metrics & Trade-offs)', short:'CPU Scheduling', meta:'Week 5 · Lecture 5 · Revision Hints #9–13 (CONFIRMED!)', difficulty:3, exam:'GUARANTEED EXAM QUESTION!',
  sections:[
    {kind:'idea', html:`<p><strong>A CPU scheduling question is confirmed to appear on the exam (Hint #13).</strong> The scheduler picks which ready process gets the CPU next. You must know which algorithms are <strong>preemptive vs non-preemptive</strong>, which fits <strong>interactive vs batch</strong> workloads, and accurately draw <strong>Gantt charts</strong> to compute <strong>Waiting Time, Turnaround Time, Response Time, and Throughput</strong>.</p>`},
    {h:'Why it exists', html:`<p>Ready processes outnumber CPU cores, so scheduling directly governs responsiveness (interactive apps), throughput (batch servers), CPU utilization, and fairness (preventing starvation). No single algorithm maximizes every metric at once — every choice is a trade-off.</p>`},
    {h:'An everyday analogy', html:`<p>A bank teller line: <strong>FCFS</strong> serves in arrival order (fair, but one customer with 50 cheques delays everyone — convoy effect); <strong>SJF</strong> pulls quick 1-minute withdrawals ahead; <strong>Round Robin</strong> gives every customer 2 minutes in rotation so everyone sees quick progress.</p>`},
    {kind:'def', h:'Metrics, Preemption & Workload Fit (Revision Hints #9–11 & LMS)', html:`<p><strong>Core Formulas:</strong></p>
    <ul>
      <li><strong>Turnaround Time (TAT)</strong> = <code>Completion Time − Arrival Time</code> = <code>Waiting Time + Burst Time</code></li>
      <li><strong>Waiting Time (WT)</strong> = <code>Turnaround Time − Burst Time</code> (total time spent in ready queue)</li>
      <li><strong>Response Time (RT)</strong> = <code>First CPU Start Time − Arrival Time</code></li>
      <li><strong>Throughput</strong> = <code>Number of Completed Processes / Total Time Elapsed</code></li>
    </ul>
    <div class="tablewrap"><table><thead><tr><th>Algorithm</th><th>Preemptive?</th><th>Best Workload</th><th>Trade-offs &amp; Risks</th></tr></thead><tbody>
      <tr><td><strong>FCFS</strong> (First-Come First-Served)</td><td><strong>Non-preemptive</strong></td><td>Simple batch queues</td><td>Simple, no starvation, but suffers from <strong>convoy effect</strong> (short jobs stuck behind long CPU hog)</td></tr>
      <tr><td><strong>SJF</strong> (Shortest Job First)</td><td><strong>Non-preemptive</strong></td><td>Batch jobs (minimizes avg WT!)</td><td>Provably optimal average waiting time, but cannot know future bursts &amp; causes <strong>starvation</strong> of long jobs</td></tr>
      <tr><td><strong>SRTF</strong> (Shortest Remaining Time First)</td><td><strong>Preemptive</strong> (preemptive SJF)</td><td>Batch / mixed with varying arrivals</td><td>Even better avg WT than non-preemptive SJF; higher context-switch overhead + starvation of long jobs</td></tr>
      <tr><td><strong>Round Robin (RR)</strong></td><td><strong>Preemptive</strong> (fixed quantum <code>q</code>)</td><td><strong>Interactive / time-sharing systems</strong></td><td>Excellent response time, zero starvation; if <code>q</code> too small → context-switch overhead dominates; if <code>q</code> too large → degenerates to FCFS</td></tr>
      <tr><td><strong>Priority Scheduling</strong></td><td><strong>Either</strong> (preemptive or non-preemptive)</td><td>Real-time / critical tasks</td><td>Important jobs run first, but low-priority jobs suffer <strong>starvation</strong> — fixed using <strong>Aging</strong> (gradually boosting priority over time)</td></tr>
    </tbody></table></div>`},
    {h:'Worked example 1 (simple): FCFS Trace (Python-verified)', html:`<p><strong>Setup:</strong> P1, P2, P3 all arrive at <code>t = 0</code> with bursts <code>6, 8, 7</code> ms.</p>
    <p><strong>Gantt Chart:</strong> <code>| P1 (0–6) | P2 (6–14) | P3 (14–21) |</code></p>
    <ul>
      <li>Completion (= TAT since arrival = 0): P1 = 6, P2 = 14, P3 = 21 → <strong>Avg TAT = (6 + 14 + 21)/3 = 13.67 ms</strong>.</li>
      <li>Waiting Time (<code>TAT − Burst</code>): P1 = 0, P2 = 6, P3 = 14 → <strong>Avg WT = (0 + 6 + 14)/3 = 6.67 ms</strong>.</li>
      <li><strong>Throughput</strong> = <code>3 / 21 = 0.143 processes/ms</code>.</li>
    </ul>`},
    {h:'Worked example 2 (exam-level): Round Robin with Quantum q = 3 (Python-verified)', html:`<p><strong>Setup:</strong> P1 = 8, P2 = 4, P3 = 9, P4 = 5 ms, all arrive at <code>t = 0</code>, quantum <code>q = 3</code>.</p>
    <p><strong>Gantt Chart:</strong> <code>| P1 (0–3) | P2 (3–6) | P3 (6–9) | P4 (9–12) | P1 (12–15) | P2 (15–16) | P3 (16–19) | P4 (19–21) | P1 (21–23) | P3 (23–26) |</code></p>
    <div class="tablewrap"><table><thead><tr><th>Process</th><th>Arrival</th><th>Burst</th><th>Completion</th><th>TAT (C − A)</th><th>WT (TAT − B)</th></tr></thead><tbody>
      <tr><td>P1</td><td>0</td><td>8</td><td>23</td><td>23</td><td>15</td></tr>
      <tr><td>P2</td><td>0</td><td>4</td><td>16</td><td>16</td><td>12</td></tr>
      <tr><td>P3</td><td>0</td><td>9</td><td>26</td><td>26</td><td>17</td></tr>
      <tr><td>P4</td><td>0</td><td>5</td><td>21</td><td>21</td><td>16</td></tr>
    </tbody></table></div>
    <p><strong>Averages &amp; Throughput:</strong> <strong>Avg TAT = (23 + 16 + 26 + 21) / 4 = 21.50 ms</strong>; <strong>Avg WT = (15 + 12 + 17 + 16) / 4 = 15.00 ms</strong>; <strong>Throughput = 4 / 26 = 0.154 processes/ms</strong>.</p>`},
    {h:'Common mistakes', html:`<ul><li>Using <code>Start − Arrival</code> for Waiting Time in Round Robin/SRTF! That only works for non-preemptive algorithms; in preemptive algorithms ALWAYS use <strong><code>WT = TAT − Burst</code></strong>.</li><li>Forgetting to check arrival times before running a process (don't run a job at <code>t = 2</code> if it arrives at <code>t = 4</code>!).</li><li>Forgetting to divide totals by the number of processes <code>n</code>, or forgetting to bring a calculator!</li></ul>`},
    {h:'How it connects', html:`<p>CPU scheduling works on processes/threads in the Ready queue (O2/O3); when a process blocks on a lock or I/O (O4/O8), the dispatcher immediately invokes the scheduler.</p>`},
    {kind:'exam', h:'In the exam', html:`<p>Hints #9–13 + LMS: <strong>Guaranteed exam question!</strong> Practice drawing Gantt charts by hand on paper first (then check with a simulator). Always show: (1) Gantt chart with exact start/end timestamps, (2) per-process Completion, TAT, WT table, (3) averages and throughput, and (4) clear justification of which scheduler fits interactive vs batch systems.</p>`}
  ],
  qa:[
    {kind:'Exam style', marks:4, q:'Classify FCFS, SJF, SRTF, Round Robin, and Priority scheduling as preemptive or non-preemptive.', a:`<p><strong>Non-preemptive:</strong> FCFS, SJF. <strong>Preemptive:</strong> SRTF, Round Robin. <strong>Either:</strong> Priority scheduling (can be implemented as preemptive or non-preemptive).</p>`},
    {kind:'Exam style', marks:4, q:'Which scheduling algorithm is best for (a) an interactive time-sharing system, and (b) minimizing average waiting time in a batch system?', a:`<p>(a) <strong>Round Robin</strong> (or MLFQ) — guarantees bounded, snappy response time for every user. (b) <strong>SJF / SRTF</strong> — provably minimizes average waiting time for batch jobs.</p>`},
    {kind:'Application', q:'How do you compute Waiting Time and Throughput in a preemptive schedule like Round Robin?', a:`<p>Always use <code>TAT = Completion − Arrival</code> and <code>WT = TAT − Burst</code> (never <code>First Start − Arrival</code>, which is Response Time!). <code>Throughput = Completed Processes / Total Elapsed Time</code>.</p>`},
    {kind:'Understanding', q:'What happens to Round Robin if the time quantum q is (a) extremely small, or (b) extremely large?', a:`<p>(a) If <code>q</code> is too small, CPU time is wasted on frequent <strong>context switches</strong>. (b) If <code>q</code> is larger than the longest burst, Round Robin degenerates into <strong>FCFS</strong>.</p>`},
    {kind:'Understanding', q:'What is the convoy effect, and which scheduler suffers from it?', a:`<p>In <strong>FCFS</strong>, several short I/O-bound processes get stuck waiting behind one long CPU-bound process, lowering CPU and I/O device utilization.</p>`},
    {kind:'Application', q:'How does Aging fix starvation in Priority Scheduling?', a:`<p>Aging periodically increases the priority of processes that have waited a long time in the ready queue, guaranteeing even low-priority jobs eventually reach the front and run.</p>`}
  ]
},
{
  id:'O6', title:'Deadlocks (RAG Arrows, 4 Conditions, Prevention & Banker\'s Algorithm)', short:'Deadlocks', meta:'Week 6 · Lecture 6 · Revision Hints #14–19 (READ VERY WELL!)', difficulty:3, exam:'VERY HIGH — Hints #14–19',
  sections:[
    {kind:'idea', html:`<p><strong>Mr. Francis stressed: "READ DEADLOCKS very well" (Hint #19).</strong> A deadlock occurs when a set of processes are permanently blocked because each holds a resource while waiting for another resource held within the same cycle. Master all four pillars: <strong>RAG arrow directions</strong>, the <strong>4 Coffman conditions</strong>, <strong>prevention strategies</strong>, and <strong>Banker's safe/unsafe state check</strong>.</p>`},
    {h:'Why it exists', html:`<p>Finite non-shareable resources (printers, mutexes, database locks, tape drives) can stall an entire system indefinitely if processes acquire them in conflicting orders without OS intervention.</p>`},
    {h:'An everyday analogy', html:`<p>Four-way gridlock at a Lagos intersection: Car A occupies the north lane waiting for east, Car B occupies east waiting for south, Car C occupies south waiting for west, and Car D occupies west waiting for north — nobody can move unless someone backs out.</p>`},
    {kind:'def', h:'The 4 Necessary Conditions & RAG Arrow Rules (Hints #14–16)', html:`<p><strong>ALL FOUR Coffman conditions must hold simultaneously for deadlock to occur:</strong></p>
    <ol class="steps">
      <li><strong>Mutual Exclusion:</strong> At least one resource is non-shareable (only one process can hold it at a time).</li>
      <li><strong>Hold and Wait:</strong> A process currently holds at least one resource while waiting to acquire additional resources held by other processes.</li>
      <li><strong>No Preemption:</strong> Resources cannot be forcibly taken away from a process; they can only be released voluntarily after it finishes.</li>
      <li><strong>Circular Wait:</strong> A closed chain of processes <code>P₀, P₁, …, Pₙ</code> exists where <code>P₀</code> waits for a resource held by <code>P₁</code>, …, and <code>Pₙ</code> waits for a resource held by <code>P₀</code>.</li>
    </ol>
    <div class="callout def"><div class="lab">RAG Arrow Direction Rule — VERY IMPORTANT (Hint #15)</div>
    <ul>
      <li><strong>Request Edge (<code>P<sub>i</sub> → R<sub>j</sub></code>):</strong> Arrow from <em>Process (circle)</em> to <em>Resource (rectangle)</em> means <code>P<sub>i</sub></code> is currently waiting for an instance of <code>R<sub>j</sub></code>.</li>
      <li><strong>Assignment Edge (<code>R<sub>j</sub> → P<sub>i</sub></code>):</strong> Arrow from <em>Resource (dot inside rectangle)</em> to <em>Process</em> means an instance of <code>R<sub>j</sub></code> is currently allocated to <code>P<sub>i</sub></code>.</li>
      <li><strong>Cycle Rule:</strong> No cycle ⇒ <strong>No deadlock</strong>. Cycle + <em>single instance per resource</em> ⇒ <strong>Guaranteed deadlock</strong>. Cycle + <em>multiple instances per resource</em> ⇒ <strong>Possible deadlock</strong> (must check if a process outside the cycle can finish and free an instance!).</li>
    </ul></div>`},
    {h:'Deadlock Prevention Strategies (Hint #17)', html:`<p>Prevention guarantees deadlock can NEVER happen by structurally breaking at least one of the four Coffman conditions:</p>
    <div class="tablewrap"><table><thead><tr><th>Condition Broken</th><th>Prevention Strategy</th><th>Practical Downside</th></tr></thead><tbody>
      <tr><td><strong>Mutual Exclusion</strong></td><td>Make resources shareable (e.g. read-only files, spooling printers)</td><td>Impossible for inherently exclusive hardware/locks</td></tr>
      <tr><td><strong>Hold and Wait</strong></td><td>Require processes to request <em>all</em> needed resources upfront before running, OR release all held resources before requesting new ones</td><td>Low resource utilization &amp; possible starvation</td></tr>
      <tr><td><strong>No Preemption</strong></td><td>If a process holding resources requests an unavailable one, preempt (release) all its held resources until all can be acquired together</td><td>Only practical for resources whose state is easily saved/restored (CPU registers, memory — not printers!)</td></tr>
      <tr><td><strong>Circular Wait</strong></td><td>Impose a strict global numeric ordering on all resource types (<code>R₁ &lt; R₂ &lt; … &lt; Rₙ</code>) and require processes to request them strictly in increasing order</td><td>Most practical in real systems (e.g. lock hierarchy), though adds programmer discipline</td></tr>
    </tbody></table></div>`},
    {h:'Worked example (exam-level): Banker\'s Algorithm — Safe vs Unsafe State (Hint #18)', html:`<p><strong>Setup:</strong> Total resources <code>A = 10, B = 5, C = 7</code>. Compute <code>Need = Max − Allocation</code> and <code>Available = Total − ∑Allocation</code>:</p>
    <div class="tablewrap"><table><thead><tr><th>Process</th><th>Allocation (A B C)</th><th>Max (A B C)</th><th>Need = Max − Alloc</th></tr></thead><tbody>
      <tr><td>P0</td><td>0 1 0</td><td>7 5 3</td><td>7 4 3</td></tr>
      <tr><td>P1</td><td>2 0 0</td><td>3 2 2</td><td>1 2 2</td></tr>
      <tr><td>P2</td><td>3 0 2</td><td>9 0 2</td><td>6 0 0</td></tr>
      <tr><td>P3</td><td>2 1 1</td><td>2 2 2</td><td>0 1 1</td></tr>
      <tr><td>P4</td><td>0 0 2</td><td>4 3 3</td><td>4 3 1</td></tr>
    </tbody></table></div>
    <p>Sum of Allocation = <code>(7, 2, 5)</code> → <strong>Work = Available = (3, 3, 2)</strong>.</p>
    <ol>
      <li><code>P1</code>: Need <code>(1,2,2) ≤ (3,3,2)</code> ✓ → runs &amp; releases → <code>Work = (3,3,2) + (2,0,0) = (5,3,2)</code>.</li>
      <li><code>P3</code>: Need <code>(0,1,1) ≤ (5,3,2)</code> ✓ → runs &amp; releases → <code>Work = (5,3,2) + (2,1,1) = (7,4,3)</code>.</li>
      <li><code>P4</code>: Need <code>(4,3,1) ≤ (7,4,3)</code> ✓ → runs &amp; releases → <code>Work = (7,4,3) + (0,0,2) = (7,4,5)</code>.</li>
      <li><code>P0</code>: Need <code>(7,4,3) ≤ (7,4,5)</code> ✓ → runs &amp; releases → <code>Work = (7,4,5) + (0,1,0) = (7,5,5)</code>.</li>
      <li><code>P2</code>: Need <code>(6,0,0) ≤ (7,5,5)</code> ✓ → runs &amp; releases → <code>Work = (10,5,7)</code>.</li>
    </ol>
    <p><strong>Safe Sequence: <code>&lt;P1, P3, P4, P0, P2&gt;</code> ⇒ System is in a SAFE state!</strong> (If at any step NO unfinished process has <code>Need ≤ Work</code>, the state is <strong>UNSAFE</strong> — note that unsafe does NOT immediately equal deadlocked, it means deadlock <em>could</em> occur, so Banker refuses any request that leads to an unsafe state.)</p>`},
    {h:'Common mistakes', html:`<ul><li><strong>Reversing RAG arrows!</strong> Remember: Process <strong>wants</strong> Resource = <code>P → R</code>; Resource <strong>belongs to</strong> Process = <code>R → P</code>.</li><li><strong>Adding <code>Max</code> instead of <code>Allocation</code> back to <code>Work</code> in Banker's!</strong> When a process finishes, it releases what it was <em>holding</em> (<code>Allocation</code>), NOT <code>Max</code>.</li><li><strong>Saying "Unsafe = Deadlock":</strong> Every deadlocked state is unsafe, but an unsafe state is only a <em>risk</em> of deadlock (processes might still release early).</li></ul>`},
    {h:'How it connects', html:`<p>Locking order bugs in Synchronization (O4) directly cause circular wait; Banker's algorithm avoids unsafe allocations online.</p>`},
    {kind:'exam', h:'In the exam', html:`<p>Hints #14–19: Draw RAGs with unmistakable arrow directions, define circular wait &amp; hold-and-wait, list all 4 Coffman conditions + how prevention breaks each one, and run Banker's Safety Algorithm step-by-step showing the <code>Need</code> matrix, evolving <code>Work</code> vector, and final safe sequence.</p>`}
  ],
  qa:[
    {kind:'Exam style', marks:4, q:'In a Resource Allocation Graph (RAG), what do the two arrow directions signify, and when does a cycle guarantee deadlock?', a:`<p><strong>Request edge (<code>P → R</code>):</strong> process P is waiting for resource R. <strong>Assignment edge (<code>R → P</code>):</strong> an instance of R is allocated to P. A cycle <em>guarantees</em> deadlock when every resource type in the cycle has only a <strong>single instance</strong>; with multiple instances, a cycle is necessary but not sufficient.</p>`},
    {kind:'Definition', q:'Define Hold-and-Wait and Circular Wait (Hint #14).', a:`<p><strong>Hold and Wait:</strong> a process holds at least one resource while waiting to acquire another resource held by someone else. <strong>Circular Wait:</strong> a closed cycle of processes where each process waits for a resource held by the next process in the chain.</p>`},
    {kind:'Exam style', marks:5, q:'How does Deadlock Prevention break Circular Wait, and why is it the most practical prevention strategy?', a:`<p>Assign a unique global number to every resource type and require every process to request resources strictly in increasing numerical order. A cycle becomes mathematically impossible, and unlike breaking Hold-and-Wait it does not force hoarding all resources at startup.</p>`},
    {kind:'Understanding', q:'What is the difference between a Safe state, an Unsafe state, and a Deadlocked state?', a:`<p>A <strong>safe state</strong> has at least one safe sequence allowing all processes to finish without deadlock. An <strong>unsafe state</strong> has no guaranteed safe sequence (deadlock <em>may</em> occur depending on future requests). A <strong>deadlocked state</strong> is a subset of unsafe states where processes are already permanently stuck.</p>`},
    {kind:'Application', q:'In Banker\'s algorithm, what three checks occur when process Pᵢ makes a request Reqᵢ?', a:`<p>1. Check <code>Reqᵢ ≤ Needᵢ</code> (else error: exceeded max claim). 2. Check <code>Reqᵢ ≤ Available</code> (else wait). 3. Pretend to allocate (<code>Avail -= Req</code>, <code>Alloc += Req</code>, <code>Need -= Req</code>) and run the Safety Algorithm — commit ONLY if safe, otherwise roll back and make Pᵢ wait.</p>`},
    {kind:'Tricky', q:'Is Banker\'s algorithm Deadlock Prevention, Avoidance, or Detection?', a:`<p><strong>Deadlock Avoidance</strong> — it uses advance knowledge of each process's maximum demand to avoid entering unsafe states dynamically.</p>`}
  ]
}
]);
