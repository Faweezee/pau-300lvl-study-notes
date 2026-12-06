addTopics('csc308', [
{
  id:'O5', title:'CPU scheduling', short:'CPU scheduling', meta:'Week 5 · Lecture 5', difficulty:3, exam:'Likely in Q1',
  sections:[
    {kind:'idea', html:`<p>The OS decides which of the ready processes gets the CPU and for how long. Scheduling turns a single CPU into a multiprogramming machine and gives each process a fair share of time.</p>`},
    {h:'Why it exists', html:`<p>One CPU can execute only one process at a time; the scheduler decides the order. It exists so that long programs run alongside short interactive ones, and so that response time and throughput are predictable.</p>`},
    {h:'An everyday analogy', html:`<p>A barbershop: one barber, several waiting customers; the barber takes the next customer from the queue (ready queue) each time. The order of service is the schedule.</p>`},
    {kind:'def', h:'Definition (Lecture 5)', html:`<p><strong>Scheduling</strong> is the selection of an order of execution of processes from the ready queue. A <strong>schedule</strong> is the complete sequence of process execution. <strong>Preemptive</strong> means the running process can be interrupted; <strong>non-preemptive</strong> means once started it runs to completion/blocking.</p>`},
    {h:'How it works', html:`<p>Four families: first-come-first-served (FCFS, non-preemptive, simple but bad response); shortest-job-first (SJF, preemptive vs non); shortest-remaining-time-first (SRTF, preemptive); priority scheduling (with or without aging); round robin (preemptive, quantum). Also multilevel feedback queues in some decks.</p>`},
    {h:'Worked example 1 (simple)', html:`<p><strong>FCFS trace.</strong> P1, P2, P3 arrive at 0 with bursts 6, 8, 7. Gantt: P1 0-6, P2 6-14, P3 14-21. Average waiting time = (0+6+14)/3 = 6.67; average turnaround = (6+14+21)/3 = 13.67.</p>`},
    {h:'Worked example 2 (exam-level)', html:`<p><strong>Round robin.</strong> P1,P2,P3,P4 arrive at 0 with bursts 8,4,9,5 and quantum 3. Gantt: P1 0-3, P2 3-6, P3 6-9, P4 9-12, P2 12-14, P1 14-17, P4 17-19, P1 19-22, P3 22-26, P3 26-28. Completion: P2@14, P4@19, P1@22, P3@28. Average turnaround = (22+14+28+19)/4 = 20.75; average total waiting = 14.25. State the numbers to the lecture's notation (use whichever unit the course uses: time units or seconds).</p>`},
    {h:'Common mistakes', html:`<ul><li>Calling SJF non-preemptive even when the course teaches SRTF.</li><li>Forgetting that RR uses the quantum, not 1 time unit.</li><li>Reporting averages as integers without dividing by the number of processes.</li></ul>`},
    {h:'How it connects', html:`<p>Scheduling interacts with deadlocks (O6) and with memory/fork behaviour; the waiting processes are blocked on a resource.</p>`},
    {kind:'exam', h:'In the exam', html:`<p>Full-mark answer names the algorithm, the formula for waiting/turnaround/response, the Gantt chart, and the averages.</p>`}
  ],
  qa:[
    {kind:'Understanding', q:'What is the difference between preemptive and non-preemptive scheduling?', a:`<p>Preemptive: the kernel can interrupt a running process (e.g. RR, SRTF, priority with aging). Non-preemptive: a process runs until it blocks or finishes.</p>`},
    {kind:'Application', q:'A short interactive job and a long batch job compete for the CPU. Which scheduler helps whom?', a:`<p>Round robin for fairness/interactivity; SJF/SRTF for throughput but poor interactive response; priority with aging to stop starvation.</p>`},
    {kind:'Exam style', marks:4, q:'Compute average waiting time for FCFS with bursts 6, 8, 7.', a:`<p>Gantt P1(0-6), P2(6-14), P3(14-21); WT = (0+6+14)/3 = 6.67, TAT = 13.67.</p>`},
    {kind:'Tricky', q:'Why is RR with a quantum of 1 worse than a larger quantum?', a:`<p>RR with q=1 degenerates to round robin over many tiny slices; larger quantum gives RR the benefits of SJF with still some responsiveness. Also RR with q=1 means context switch overhead dominates.</p>`},
    {kind:'Understanding', q:'What is a schedule in CPU scheduling?', a:`<p>A schedule is the complete sequence in which processes execute on the CPU; scheduling is the selection of that order from the ready queue.</p>`},
    {kind:'Application', q:'When would priority scheduling use aging?', a:`<p>Aging boosts the priority of waiting processes over long periods, preventing starvation while keeping priority-based order mostly intact.</p>`}
  ]
},
{
  id:'O6', title:'Deadlock', short:'Deadlock', meta:'Week 6 · Lecture 6', difficulty:3, exam:'Likely in Q1',
  sections:[
    {kind:'idea', html:`<p>Deadlock is when processes are blocked forever, each waiting for a resource held by another, forming a cycle.</p>`},
    {h:'Why it exists', html:`<p>Resources are finite; without prevention/avoidance, a program can hold a resource and wait for another that is held by a process that is itself waiting.</p>`},
    {h:'An everyday analogy', html:`<p>Two people with one umbrella between them, both refusing to lend it; both standing outside in the rain.</p>`},
    {kind:'def', h:'Definition (Lecture 6)', html:`<p>A <strong>deadlock</strong> is a state in which each process in a set is waiting for an event that another in the set must still perform. The <strong>Coffman conditions</strong> for deadlock are: mutual exclusion, hold-and-wait, no preemption, and circular waiting.</p>`},
    {h:'How it works', html:`<p>Prevention removes at least one condition; avoidance uses the Banker's algorithm (try allocation, check if a safe sequence exists, refuse unsafe). Detection uses resource allocation graph backtracking or deadlock-detection algorithms; recovery = preempt/rollback/reclaim.</p>`},
    {h:'Worked example 1 (simple)', html:`<p><strong>Two-process hold-and-wait deadlock.</strong> P1 holds R1 wants R2; P2 holds R2 wants R1. Circular waiting → deadlock.</p>`},
    {h:'Worked example 2 (exam-level)', html:`<p><strong>Banker's algorithm.</strong> Given available resources and allocation/claim vectors, run the safety check: find a process whose need ≤ available, allocate, release, repeat; if none → unsafe → refuse the request. 5 marks.</p>`},
    {h:'Common mistakes', html:`<ul><li>Listing only "circular waiting" and forgetting the other three conditions.</li><li>Calling Banker's "deadlock prevention" (it is avoidance).</li></ul>`},
    {h:'How it connects', html:`<p>Semaphores/locks (O4) can deadlock when held across waits; scheduling (O5) determines whether waiting happens quickly.</p>`},
    {kind:'exam', h:'In the exam', html:`<p>Full-mark answer: the four Coffman conditions, a deadlock diagram reading, Banker's safety check, and prevention vs avoidance.</p>`}
  ],
  qa:[
    {kind:'Understanding', q:'Name the four necessary conditions for deadlock.', a:`<p>Mutual exclusion, hold-and-wait, no preemption, circular waiting.</p>`},
    {kind:'Application', q:'What does the Banker do before granting a request?', a:`<p>It temporarily allocates the resources; then it runs the safety algorithm; only if a safe sequence exists does it commit (otherwise it denies).</p>`},
    {kind:'Exam style', marks:5, q:'Explain how to prevent deadlock using the resource allocation graph.', a:`<p>Preemption or breaking any of the four conditions (e.g. allow preemption of resources, or require no hold-and-wait).</p>`},
    {kind:'Tricky', q:'Is Banker prevention or avoidance?', a:`<p>Avoidance — prevention is done by design (removing a condition); avoidance decides online based on safety.</p>`},
    {kind:'Understanding', q:'What does hold-and-wait mean?', a:`<p>A process holding one resource waits to acquire another; without prevention this can create circular waiting.</p>`},
    {kind:'Exam style', marks:5, q:'How does deadlock detection differ from prevention?', a:`<p>Prevention removes a Coffman condition before deadlock occurs; detection lets deadlock happen and then recovers (preempt/rollback/reclaim).</p>`}
  ]
}
]);
