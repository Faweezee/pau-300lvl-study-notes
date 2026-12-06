addTopics('csc308', [
{
  id:'O7', title:'Memory management and virtual memory', short:'Memory management', meta:'Week 7 · Lecture 7', difficulty:3, exam:'Likely in Q1',
  sections:[
    {kind:'idea', html:`<p>The OS manages the process's virtual memory: it presents each process with a large private address space and maps it onto physical RAM behind the scenes.</p>`},
    {h:'Why it exists', html:`<p>Physical memory is shared and finite; programs need to see a much larger, private, contiguous space. Virtual memory allows isolation and overcommitment via demand paging.</p>`},
    {h:'An everyday analogy', html:`<p>An apartment building: the address you use (virtual) is not the physical room; the landlord maps your unit to a physical room, and can move you when needed.</p>`},
    {kind:'def', h:'Definition (Lecture 7)', html:`<p><strong>Paging</strong> divides physical memory and a process's address space into fixed-size frames and pages. A <strong>page table</strong> maps page numbers to frame numbers. <strong>Virtually addressed</strong> means addresses are translated by the page table. <strong>Demand paging</strong loads a page only when it is referenced.</p>`},
    {h:'How it works', html:`<p>Page size usually 4KB. TLB caches recent translations. Replacement algorithms: FIFO, LRU, Optimal (Belady). Thrashing occurs when too many processes' working sets exceed RAM; the OS should detect and reduce multiprogramming level.</p>`},
    {h:'Worked example 1 (simple)', html:`<p><strong>Map two pages.</strong> Page 0 → frame 3, page 1 → frame 7; the CPU issues virtual address, MMU translates via page table to physical frame.</p>`},
    {h:'Worked example 2 (exam-level)', html:`<p><strong>Belady's anomaly.</strong> With FIFO replacement, increasing the process count from 3 to 4 frames can increase the fault rate. Trace faults to show it; the rule of thumb: demand paging with optimal replacement gives ≤ FIFO/LRU faults.</p>`},
    {h:'Common mistakes', html:`<ul><li>Calling a page a byte.</li><li>Forgetting the page offset is the low bits of the address.</li><li>Saying LRU is exact (approximation needed; use reference bits).</li></ul>`},
    {h:'How it connects', html:`<p>Thrashing connects to memory management and to scheduling (which processes get CPU).</p>`},
    {kind:'exam', h:'In the exam', html:`<p>Full-mark answer: page/frame definitions, page table, TLB, page size, replacement algorithms, optimal, Belady anomaly, thrashing fix.</p>`}
  ],
  qa:[
    {kind:'Understanding', q:'What is a page table?', a:`<p>A data structure mapping a process's virtual page numbers to physical frame numbers in RAM.</p>`},
    {kind:'Application', q:'Why does demand paging help when memory is short?', a:`<p>It loads only needed pages on demand, keeping most of the address space on disk until used.</p>`},
    {kind:'Exam style', marks:4, q:'Explain why the TLB exists.', a:`<p>Every memory access would require a page-table lookup; the TLB caches recent translations for speed.</p>`},
    {kind:'Tricky', q:'What is thrashing?', a:`<p>Heavy page faulting caused by too many processes; OS should reduce degree of multiprogramming.</p>`},
    {kind:'Understanding', q:'What is a page frame?', a:`<p>A fixed-size block of physical memory that holds one page of a process's address space.</p>`},
    {kind:'Application', q:'What happens when a process accesses a page that is not loaded?', a:`<p>A page fault occurs; the OS loads the required page from disk into a free frame, or replaces via the replacement algorithm.</p>`}
  ]
},
{
  id:'O8', title:'File systems and disk I/O', short:'File systems', meta:'Week 8 · Lecture 8', difficulty:2, exam:'Likely in Q1',
  sections:[
    {kind:'idea', html:`<p>An OS file system gives programs a hierarchical, persistent view of storage: files, directories, metadata, and access methods.</p>`},
    {h:'Why it exists', html:`<p>Storage is byte-addressable but programs need names and hierarchies; the OS abstracts the device and manages allocation, metadata, caching and protection.</p>`},
    {h:'An everyday analogy', html:`<p>A library: books have titles (files), shelves/sections (directories), a catalog (inode/metadata), and the librarian (kernel) decides where things go and when to fetch.</p>`},
    {kind:'def', h:'Definition (Lecture 8)', html:`<p>A <strong>file</strong> is a named collection of bytes; a <strong>directory</strong> is a file that contains references to other files. The OS uses <strong>inodes</strong> (or FAT) to store metadata and locations; <strong>access methods</strong> include sequential, direct, indexed, and random access.</p>`},
    {h:'How it works', html:`<p>Allocation: contiguous, linked list, indexed/slotted. Disk scheduling: FCFS, SSTF, SCAN (elevator), C-SCAN, LOOK. I/O: buffering, spooling, interrupts; disk scheduling to minimise seek time.</p>`},
    {h:'Worked example 1 (simple)', html:`<p><strong>Access methods.</strong> Write a file: open → seek/write → close; or append. Read: open → read → close.</p>`},
    {h:'Worked example 2 (exam-level)', html:`<p><strong>Disk scheduling.</strong> Given head position and requests, run SCAN and state resulting order. Or show FIFO fault count for page replacement.</p>`},
    {h:'Common mistakes', html:`<ul><li>Using "file = folder" loosely.</li><li>Forgetting inode metadata (size, permissions, pointers).</li><li>Confusing FIFO page replacement with LRU.</li></ul>`},
    {h:'How it connects', html:`<p>File systems use memory management (buffers), disk scheduling, and protection (access control lists).</p>`},
    {kind:'exam', h:'In the exam', html:`<p>Full-mark answer: definitions, allocation methods, access methods, disk scheduling algorithms and their order.</p>`}
  ],
  qa:[
    {kind:'Understanding', q:'What is an inode?', a:`<p>A data structure describing a file: ownership, permissions, size and the location of its data blocks.</p>`},
    {kind:'Application', q:'Why use a TLB or why page tables matter?', a:`<p>Already asked.</p>`},
    {kind:'Exam style', marks:4, q:'Compare contiguous, linked and indexed allocation.', a:`<p>Contiguous: one block run, fast sequential, bad for partial/full allocation. Linked: pointer per block, external fragmentation. Indexed: table of pointers, no fragmentation of the file, but indirect block overhead.</p>`},
    {kind:'Tricky', q:'Why is C-SCAN better than SCAN for some workloads?', a:`<p>C-SCAN moves only in one direction (toward higher numbers) and wraps, giving more uniform wait times; SCAN has asymmetric head movement if requests span the wrap.</p>`},
    {kind:'Understanding', q:'What are the file access methods?', a:`<p>Sequential, direct, indexed and random access methods for reading and writing files.</p>`},
    {kind:'Application', q:'Why does disk scheduling matter?', a:`<p>It chooses the next track/head movement to minimise seek time on reads and writes.</p>`}
  ]
}
]);
