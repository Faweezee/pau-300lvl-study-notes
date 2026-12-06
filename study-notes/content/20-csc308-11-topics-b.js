addTopics('csc308', [
{
  id:'O3', title:'Threads and concurrency', short:'Threads', meta:'Week 3 · Lecture 3', difficulty:2, exam:'Likely in Q1',
  sections:[
    {kind:'idea', html:`<p>A thread is a lightweight unit of execution inside a process. Threads share the process's memory, so they can communicate by reading and writing that shared memory — but that sharing is what creates race conditions.</p>`},
    {h:'Why it exists', html:`<p>Processes are expensive to create and context-switch (memory copy, address-space setup). Threads let one process do several things at once with one address space and cheap context switches. It exists because parallelism and responsiveness need it.</p>`},
    {h:'An everyday analogy', html:`<p>One restaurant kitchen where the head chef runs several dishes at once, passing utensils between stoves; each "stove task" is a thread. One process doing threads is one kitchen with multiple stoves.</p>`},
    {kind:'def', h:'Definition (Lecture 3)', html:`<p>A <strong>thread</strong> is the smallest unit of scheduling; a <strong>process</strong> may contain multiple threads. Threads within a process share memory; each thread has its own stack, registers and program counter. A <strong>thread-safe</strong> design handles simultaneous access to shared data.</p>`},
    {h:'How it works', html:`<p>Thread creation: new thread gets a copy of the thread state and runs a closure. Rust primitives: <code>thread::spawn</code> creates a thread; <code>Mutex</code> gives mutual exclusion (blocking lock); <code>Arc&lt;T&gt;</code> is atomically reference-counted shared ownership. <code>Send</code> means the value can be moved to another thread; <code>Sync</code> means multiple threads can safely access shared state.</p>`},
    {h:'Worked example 1 (simple)', html:`<p><strong>Two threads incrementing a counter.</strong> Without a mutex, lost updates occur; with <code>Mutex</code>, the critical section serialises increments. Rust enforces this at compile time.</p>`},
    {h:'Worked example 2 (exam-level)', html:`<p><strong>Mutex vs semaphore for mutual exclusion.</strong> A mutex is an exclusive lock on one critical section (often a binary semaphore). A semaphore allows arbitrary count N — useful for N producers/consumers. Monitors wrap condition variables in a language/runtime construct; a monitor automatically gives mutual exclusion to its methods.</p>`},
    {h:'Common mistakes', html:`<ul><li>Calling a thread a process.</li><li>Assuming threads have separate address spaces.</li><li>Ignoring starvation when using priority scheduling.</li></ul>`},
    {h:'How it connects', html:`<p>Synchronization (O4) is what makes shared memory between threads correct; without it, threads race.</p>`},
    {kind:'exam', h:'In the exam', html:`<p>Full-mark answer: thread vs process, what is shared, thread state, creation, and the concurrency hazards plus the mitigations (mutex, Arc, locks, monitors).</p>`}
  ],
  qa:[
    {kind:'Understanding', q:'What is the difference between a thread and a process?', a:`<p>A process is an isolated program with its own address space; a thread is a unit of execution inside a process and shares that process's memory.</p>`},
    {kind:'Application', q:'Why does a mutex help two threads increment a shared counter?', a:`<p>It makes the read-modify-write atomic: the second thread waits until the critical section is released, so no increment is lost.</p>`},
    {kind:'Exam style', marks:3, q:'Explain why threads need synchronization.', a:`<p>Threads share memory, so concurrent access to shared data needs mutual exclusion, condition variables, semaphores or monitors to prevent race conditions.</p>`},
    {kind:'Tricky', q:'Is a semaphore a mutex?', a:`<p>A mutex is essentially a binary semaphore; a semaphore is more general (counts permits, useful for producer/consumer). A monitor adds condition variables.</p>`},
    {kind:'Understanding', q:'How do threads differ from processes in what they share?', a:`<p>Threads share the process's memory and resources; processes have isolated address spaces. Threads differ in stack, registers and program counter.</p>`},
    {kind:'Exam style', marks:3, q:'Explain how a race condition happens and how the mutex fixes it.', a:`<p>Concurrent threads read/write shared memory without exclusion; a race condition corrupts state. A mutex makes the critical section atomic.</p>`}
  ]
},
{
  id:'O4', title:'Synchronization: locks, semaphores and monitors', short:'Synchronization', meta:'Week 4 · Lecture 4', difficulty:3, exam:'Likely in Q1',
  sections:[
    {kind:'idea', html:`<p>When threads or processes share data, one must guard critical sections so only one enters at a time.</p>`},
    {h:'Why it exists', html:`<p>Concurrent access produces race conditions (lost updates, inconsistent state). Without synchronization, the order in which threads run is arbitrary.</p>`},
    {h:'An everyday analogy', html:`<p>Two people writing a will on the same paper: only one may write at a time, and who goes first must be decided fairly.</p>`},
    {kind:'def', h:'Definition (Lecture 4)', html:`<p>A <strong>critical section</strong> is a section of code where a thread accesses shared data; it must be protected. A <strong>mutex</strong> (mutual exclusion lock) allows a thread to enter the critical section only while holding the lock and blocks others until released. A <strong>semaphore</strong> is an integer counter with <code>wait</code>/<code>signal</code>. A <strong>monitor</strong> encapsulates shared variables with procedures that automatically provide mutual exclusion.</p>`},
    {h:'How it works', html:`<p>Peterson's algorithm: two numbered flags <code>p(i)</code> and <code>p(j)</code>; the OS/CPU enforces the choice so it does not busy-wait forever. Monitors: compiler/runtime adds implicit lock on procedure entry and unlock on exit; conditions via wait/signal on condition variables.</p>`},
    {h:'Worked example 1 (simple)', html:`<p><strong>Mutex-protected increment.</strong> Acquire before critical section, release after; correct without race conditions.</p>`},
    {h:'Worked example 2 (exam-level)', html:`<p><strong>Producer–consumer with semaphores.</strong> Two semaphores: empty=0, full=0; producers wait empty/signal full; consumers wait full/signal empty; plus a binary semaphore for the buffer. Classic numbers: 5 marks.</p>`},
    {h:'Common mistakes', html:`<ul><li>Forgetting to release the lock (deadlock on the way to a real deadlock).</li><li>Busy-waiting instead of blocking.</li><li>Using a mutex when a semaphore count is needed.</li></ul>`},
    {h:'How it connects', html:`<p>Deadlocks (O6) arise when locks are held and needed in a cycle.</p>`},
    {kind:'exam', h:'In the exam', html:`<p>Full-mark answer covers critical section, mutex, semaphore, monitor, Peterson, and why each exists, plus the producer–consumer trace.</p>`}
  ],
  qa:[
    {kind:'Understanding', q:'What is a critical section?', a:`<p>A region of code that accesses shared variables; it must be protected so concurrent threads cannot enter it simultaneously.</p>`},
    {kind:'Application', q:'Why use a semaphore of value N instead of two mutexes?', a:`<p>A semaphore count N allows N threads in the CS region; for mutual exclusion only binary semaphores/mutexes are used, but for producer–consumer you need the count.</p>`},
    {kind:'Exam style', marks:4, q:'Explain the producer–consumer problem with semaphores, giving the semaphore setup.', a:`<p>empty=0, full=0, mutex/binary semaphore; producers wait(empty), signal(full); consumers wait(full), signal(empty).</p>`},
    {kind:'Tricky', q:'What is the difference between a condition variable and a semaphore?', a:`<p>A condition variable combines a semaphore with a predicate check: wait releases and re-checks the condition; a semaphore just counts.</p>`},
    {kind:'Understanding', q:'What is the difference between a mutex and a semaphore?', a:`<p>A mutex is a binary lock giving mutual exclusion; a semaphore is a counter that allows N holders of a resource (used for producer–consumer). A monitor adds condition variables.</p>`},
    {kind:'Application', q:'Why does a monitor make multithreading safer without explicit locking?', a:`<p>The runtime acquires the monitor lock on entry to its methods and releases on exit, so code inside the monitor methods is automatically excluded.</p>`}
  ]
}
]);
