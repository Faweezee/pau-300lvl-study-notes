# Tutor progress log (resume from here)

_Last updated: 5 Dec 2026_

## Exam timetable (from `First semester exam time table 27.xlsx`)
| Date | Course |
|---|---|
| Mon 7 Dec 12:00-2:00 | CSC 301 Data Structures |
| Thu 10 Dec 11:30-2:30 | CSC 308 Operating Systems |
| Fri 11 Dec 9:00-11:00 | SEN 301 OOAD |
| Sat 12 Dec 11:30-2:30 | PAU-SEN 313 Compiler Construction |
| Mon 14 Dec 9:00-11:00 | SEN/CSC 322 Innovation & New Technology |
| Wed 16 Dec 9:00-11:00 | GST 312 Peace Studies & Conflict Resolution |
| Thu 17 Dec 12:00-2:00 | PAU-SEN 317 Numerical Analysis |

## CSC 308 Operating Systems
- CSC308-1 OS foundations, dual mode, system calls, Rust ownership lens: **Mastered**
- CSC308-2 Processes, PCB, 5-state, fork/exec, signals, zombies/orphans: **Currently learning**. Teaching done; the 3 Active Recall questions are still unanswered. RESUME HERE.
  1. Zombie vs orphan; why a program on disk has no execution state (3 items).
  2. Rust supervisor that `.kill()`s children without `.wait()`: (a) ps state that accumulates, (b) which signal and why it can't be trapped, (c) what happens to entries when supervisor exits.
  3. fork() inheritance and return values + why exec follows; trace Running -> disk read -> next instruction, and why Waiting cannot go straight to Running.
- Not started: Threads, Synchronization, Scheduling, Deadlocks, Memory, File systems, I/O, remaining syllabus weeks (no slides uploaded for IPC/Security/Distributed/Linux case studies).
- Reminder: hardware mode bit + trap enforces user mode (not just "the OS"); microkernel does not auto-restart drivers unless a supervisor does.

## PAU-SEN 313 Compiler Construction (slides re-downloaded 3 Dec; new CA1/CA2/CA3 code-slide decks exist)
- Lesson 01 (compiler, 6 phases, symbol table, errors): taught. Last answers: error classification all correct; m x n vs m + n idea correct but missing numbers (3x2=6 vs 3+2=5) and a compiler-vs-interpreter trade-off; Phase 1-4 trace needed fixes: token `<number, 2>`, symbol table rows, Phase 3 inserts `inttofloat` node (type check), Phase 4 TAC needs the final assignment line (4 lines). A re-check trace question (`res = a + b * 5`) is pending.
- Student's route: A = go in order Lesson 01 -> 02 -> 03 -> 04 -> 05 ... one small concept at a time. Student felt lost when too much was given at once: keep chunks small, plain English first.
- Lesson 05 material seen (CFG, derivations, ambiguity, precedence, --ast). Student's answers there were mostly right (S->SS|a on aaa; leftmost derivation of id - id * id; ambiguity of E->E-E|-E|id on `- id - id`). Still unclear to student: EBNF, right-associativity, --ast prefix format, how to pick a test string for ambiguity.
- Known weak spots (LMS Test 2 = 70%): LL(1) nullable collisions, subtle ambiguity, --ast precedence, LEADING/TRAILING, LR(0) closure/goto + SLR(1) tables.
- Francis: no code writing in the exam, but questions are about the code / the code the student wrote.

## Not started
CSC 301, SEN 301, SEN 322, GST 312, SEN 317 (study guides exist in `study-notes/` once built).
