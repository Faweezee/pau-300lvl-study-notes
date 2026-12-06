setGuide('csc308', `
<h3 class="nb">Format and marks</h3>
<p><strong>CSC 308 — Operating Systems, first semester.</strong> Exam date <strong>Thu 10 Dec 2026, 11:30 am – 2:30 pm</strong>; meta format says <strong>3 units</strong>. The papers in the folder put the theory paper around this slot, so treat the duration as 2 hours and prepare for a theory + systems-heavy paper.</p>

<h3 class="nb">What the markers reward</h3>
<ul><li>Exact lecturer terminology: <em>process states</em>, <em>PCB</em>, <em>context switch</em>, <em>mutex/semaphore/monitor</em>, <em>critical section</em>, <em>FCFS/SJF/SRTF/priority/RR</em>, <em>Gantt chart</em>, <em>deadlock conditions</em>, <em>Banker\'s algorithm</em>, <em>paging/lru/belady/thrash</em>, <em>inode/allocation/access methods</em>, <em>disk scheduling</em>.</li>
<li>Full working: for algorithms give the setup and the formula; for traces give the Gantt table; for deadlock give the condition walk.</li>
<li>Why, not only what: why isolation, why mutex, why preemptive, why demand paging, why thrashing matters.</li>
<li>Complexity where relevant (context switch cost, page fault cost, scheduler behaviour).</li>

<h3 class="nb">Topic-by-topic likelihood</h3>
<div class="tablewrap"><table><thead><tr><th>Topic</th><th>Likelihood</th><th>Why</th></tr></thead><tbody>
<tr><td>OS foundations</td><td>High</td><td>Always an early short question.</td></tr>
<tr><td>Processes</td><td>High</td><td>Core of theory paper; context switch.</td></tr>
<tr><td>Scheduling</td><td>High</td><td>Gantt charts, average times, FCFS/RR.</td></tr>
<tr><td>Synchronization</td><td>High</td><td>Mutex/semaphores/monitor; classic problems.</td></tr>
<tr><td>Deadlock</td><td>High</td><td>Coffman conditions, Banker, prevention.</td></tr>
<tr><td>Memory/paging</td><td>High</td><td>Virtual memory, page table, replacement, Belady.</td></tr>
<tr><td>Files/IO</td><td>Medium</td><td>Inode, allocation, access methods, disk scheduling.</td></tr>
<tr><td>Threads/concurrency</td><td>High</td><td>Threads vs processes; mutex; race conditions.</td></tr>
<tr><td>IPC</td><td>High</td><td>Pipes, message passing, shared memory, RPC, Rust channels.</td></tr>
<tr><td>Security</td><td>High</td><td>Protection goals, ACLs, authentication vs authorisation.</td></tr>
<tr><td>Distributed/cloud</td><td>High</td><td>Replication, consistency, CAP, fault tolerance.</td></tr>
<tr><td>Linux CLI</td><td>Medium</td><td>Shell, file ops, processes, permissions.</td></tr>
</tbody></table></div>

<h3 class="nb">Time plan (2-hour exam)</h3>
<div class="tablewrap"><table><thead><tr><th>Minutes</th><th>Work</th></tr></thead><tbody>
<tr><td>0-10</td><td>Scan paper, choose long question.</td></tr>
<tr><td>10-40</td><td>Long question.</td></tr>
<tr><td>40-70</td><td>Second question.</td></tr>
<tr><td>70-100</td><td>Third question.</td></tr>
<tr><td>100-120</td><td>Finish/loose marks; check traces.</td></tr>
</tbody></table></div>

<h3 class="nb">Cheat sheet</h3>
<ul>
<li>OS functions: process, memory, file, device management; hardware→kernel→library→programs.</li>
<li>PCB: PC, registers, memory limits, accounting, open files.</li>
<li>Mutex = binary semaphore; semaphore counts permits; monitor adds condition variables.</li>
<li>Deadlock conditions: mutual exclusion, hold-and-wait, no preemption, circular waiting.</li>
<li>Banker: safety check before grant; refuse if unsafe.</li>
<li>FCFS: non-preemptive, simple. SJF/SRTF: shortest first. RR: preemptive, quantum. Priority: aging.</li>
<li>Waiting = start − arrival; TAT = completion − arrival; TAT = waiting + burst.</li>
<li>Paging: pages/frames, page table, TLB, demand paging. Replacement: FIFO/LRU/Optimal. Belady anomaly.</li>
<li>Thrashing: reduce multiprogramming.</li>
<li>Inode: metadata + data block pointers; allocation: contiguous/linked/indexed.</li>
<li>Disk scheduling: FCFS/SSTF/SCAN/C-SCAN/LOOK.</li>
</ul>

<h3 class="nb">Common traps</h3>
<ul>
<li>Confusing process and thread (thread shares address space).</li>
<li>Writing a long answer without the "why".</li>
<li>Forgetting to release a mutex / sem; forgetting hold-and-wait.</li>
<li>Using FIFO when LRU is required; forgetting Belady anomaly.</li>
</ul>
<p>Remaining gaps: Weeks 10-13 (IPC, security, distributed, Linux case studies) were previously treated as untaught; the Week 10 IPC, Week 11 Security and Week 12 Distributed slides plus the Linux CLI deck have now been added as topics O9-O12.</p>
`);
