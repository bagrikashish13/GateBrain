---
title: Operating Systems · Mock 01
duration: 60
created: 2026-12-16
description: 20 GATE-level OS questions (9×1-mark + 11×2-mark = 31 marks; 10 MCQ, 3 MSQ, 7 NAT) across all 7 OS topics.
---

## Q1
type: MCQ
marks: 1
subject: os
topic: processes-threads
answer: C
difficulty: easy

Which one of the following statements about dual-mode operation and system calls in a modern operating system is **FALSE**?

(A) Switching from user mode to kernel mode occurs only via a hardware interrupt, exception, or system-call trap, whereas switching from kernel mode to user mode is a privileged instruction.
(B) Calling `strlen()` from a user-space C program normally executes entirely in user mode without trapping into the kernel.
(C) Every call to `malloc()` must immediately execute a system call to enter kernel mode and allocate physical page frames.
(D) Disabling hardware interrupts and modifying the hardware interval timer are privileged operations permitted only in kernel mode.

### Solution
- **(A) TRUE:** User code cannot directly flip the CPU mode bit; it enters the kernel only through controlled trap/interrupt vectors, and the kernel returns via a privileged return-from-trap instruction.
- **(B) TRUE:** `strlen()` scans bytes in the process's already-mapped user virtual address space and requires no OS service.
- **(C) FALSE:** `malloc()` is a C standard library allocator that manages a user-space heap free list. It invokes a system call (`brk`/`sbrk` or `mmap`) only when the heap needs to grow, and even then, physical frames are typically mapped lazily on page faults rather than on every `malloc()` call.
- **(D) TRUE:** Allowing user processes to disable interrupts or reset timers would break preemptive multitasking and system protection.

## Q2
type: MCQ
marks: 1
subject: os
topic: processes-threads
answer: C
difficulty: easy

An operating system running on a **4-core** processor currently manages $12$ active single-threaded processes. None of these processes are in the `New` or `Terminated` states; each process is in one of `Ready`, `Running`, or `Waiting` (Blocked). Which one of the following statements is **ALWAYS TRUE**?

(A) At most $4$ processes can be in the `Ready` state at any instant.
(B) If exactly $3$ processes are in the `Running` state, then at least $1$ process must be in the `Ready` state.
(C) At least $8$ processes must be in the `Ready` or `Waiting` states combined.
(D) When an I/O event completes for a `Waiting` process, it transitions directly to the `Running` state whenever at least one core is idle.

### Solution
With $4$ CPU cores, at most $4$ processes can simultaneously be in the `Running` state ($0 \le \text{Running} \le 4$).

- **(A) FALSE:** Any number of the $12$ processes (up to $12$) can be `Ready`.
- **(B) FALSE:** If $3$ processes are `Running` and the remaining $9$ are all `Waiting` for I/O, then $0$ processes are `Ready`.
- **(C) TRUE:** Since $\text{Ready} + \text{Waiting} + \text{Running} = 12$ and $\text{Running} \le 4$, we must have $\text{Ready} + \text{Waiting} \ge 12 - 4 = \mathbf{8}$.
- **(D) FALSE:** A `Waiting` process always transitions to the `Ready` state upon I/O completion (never directly from `Waiting` to `Running`), after which the short-term scheduler dispatches it.

## Q3
type: NAT
marks: 1
subject: os
topic: processes-threads
answer: 7
difficulty: medium

Consider the following C program executed on a POSIX system (assume every `fork()` call succeeds and `stdout` is line-buffered so each `printf` flushes immediately):

```c
#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>

int main() {
    int a = fork();
    int b = fork();
    if (a == 0 || b > 0) {
        fork();
    }
    printf("OS\n");
    while (wait(NULL) > 0);
    return 0;
}
```

How many times is `"OS"` printed in total across all processes?

### Solution
Track the variables `(a, b)` in every process created by the first two `fork()` calls from the initial process $P_0$:

1. After `int a = fork();`:
   - $P_0$: `a > 0`
   - Child $C_1$: `a = 0`
2. After `int b = fork();` (executed by both $P_0$ and $C_1$):
   - $P_0$: `a > 0, b > 0`
   - Child $C_2$ (of $P_0$): `a > 0, b = 0`
   - $C_1$: `a = 0, b > 0`
   - Child $C_{1b}$ (of $C_1$): inherits `a = 0` from $C_1$ and receives `b = 0`!
3. Evaluate `if (a == 0 || b > 0) fork();`:
   - $P_0$ (`a > 0, b > 0`): condition **true** $\implies$ forks $1$ child ($2$ processes reach `printf`).
   - $C_2$ (`a > 0, b = 0`): condition **false** $\implies$ no fork ($1$ process reaches `printf`).
   - $C_1$ (`a = 0, b > 0`): condition **true** $\implies$ forks $1$ child ($2$ processes reach `printf`).
   - $C_{1b}$ (`a = 0, b = 0`): condition **true** $\implies$ forks $1$ child ($2$ processes reach `printf`).

$$\text{Total prints} = 2 + 1 + 2 + 2 = \mathbf{7}$$

## Q4
type: MCQ
marks: 1
subject: os
topic: cpu-scheduling
answer: D
difficulty: easy

Which one of the following statements about CPU scheduling policies is **FALSE**?

(A) Under Shortest Remaining Time First (SRTF), a continuous stream of arriving short jobs can starve a long job.
(B) Highest Response Ratio Next (HRRN) is non-preemptive and prevents starvation because a waiting process's response ratio increases with waiting time.
(C) If the Round Robin time quantum exceeds the longest CPU burst among all processes, Round Robin behaves identically to First-Come First-Served (FCFS).
(D) Non-preemptive Shortest Job First (SJF) guarantees the minimum possible average waiting time for any set of processes with arbitrary arrival times.

### Solution
- **(A) TRUE:** Long jobs are repeatedly bypassed or preempted whenever shorter jobs keep arriving.
- **(B) TRUE:** Since $\text{Response Ratio} = 1 + \frac{W}{B}$, as waiting time $W \to \infty$, the ratio grows without bound, eventually beating any newly arrived job.
- **(C) TRUE:** Every dispatched process finishes within its first quantum without ever being preempted, matching FCFS order.
- **(D) FALSE:** Non-preemptive SJF is optimal among *non-preemptive* schedules only when all processes arrive together (e.g., at $t = 0$). With arbitrary arrival times, **preemptive SRTF** achieves a strictly smaller average waiting time in general (for instance, when a long job arrives at $t = 0$ and several short jobs arrive at $t = 1$).

## Q5
type: MSQ
marks: 1
subject: os
topic: concurrency-synchronization
answer: A, B, C
difficulty: medium

Let `x` be a shared integer initialized to `10`. Two threads $T_1$ and $T_2$ execute concurrently without any synchronization:

```c
// Thread T1              // Thread T2
x = x + 3;                x = x * 2;
x = x + 2;
```

Assume each assignment statement compiles into three separate atomic steps: `load x into a private register`, `perform the arithmetic operation on the register`, and `store the register back to x`.

Which of the following values can `x` hold after both threads finish executing?

(A) `22`
(B) `26`
(C) `28`
(D) `24`

### Solution
Let $T_1$'s two statements be $S_{1a}$ (`x = x + 3`) and $S_{1b}$ (`x = x + 2`), and $T_2$'s statement be $S_2$ (`x = x * 2`). Checking all valid interleavings of `(load, op, store)` from `x = 10`:

- **(A) `22` is possible:**
  1. $T_2$ loads `x = 10` into `r2`.
  2. $T_1$ runs $S_{1a}$ completely (`x` becomes `13`).
  3. $T_2$ computes `r2 * 2 = 20` and stores `x = 20`.
  4. $T_1$ runs $S_{1b}$ (`x = 20 + 2 = 22`).
- **(B) `26` is possible:**
  1. $T_1$ runs $S_{1a}$ (`x = 13`).
  2. $T_2$ loads `x = 13` into `r2` and computes `26`.
  3. $T_1$ runs $S_{1b}$ (`x = 15`).
  4. $T_2$ stores `x = 26`.
- **(C) `28` is possible:**
  1. $T_1$ runs $S_{1a}$ (`x = 13`).
  2. $T_2$ runs $S_2$ completely (`x = 26`).
  3. $T_1$ runs $S_{1b}$ (`x = 26 + 2 = 28`).
- **(D) `24` is impossible:** The full set of reachable final values across all interleavings is $\{15, 20, 22, 25, 26, 28, 30\}$ (there is no way to obtain $12 \times 2$ or $20 + 4$).

## Q6
type: MCQ
marks: 1
subject: os
topic: deadlock
answer: C
difficulty: easy

Which one of the following statements regarding deadlocks is **FALSE**?

(A) In a Resource Allocation Graph where resource types have multiple instances, a cycle is necessary for deadlock, but not sufficient.
(B) Assigning a unique global integer ID to each resource type and requiring processes to request resources only in strictly increasing ID order prevents circular wait.
(C) Every unsafe state identified by Banker's algorithm already contains at least two deadlocked processes.
(D) Requiring a process to release all currently allocated resources before requesting additional resources breaks the hold-and-wait condition.

### Solution
- **(A) TRUE:** Multiple instances allow another instance outside the cycle to satisfy a process in the cycle and break it.
- **(B) TRUE:** Strictly increasing resource acquisition prevents any cycle of wait edges.
- **(C) FALSE:** An **unsafe** state means the OS can no longer *guarantee* deadlock avoidance if all processes exercise their remaining maximum claims. A system in an unsafe state may still complete without deadlock if processes actually request fewer resources than their `Max` or release resources early.
- **(D) TRUE:** A process never holds one resource while waiting for another.

## Q7
type: MCQ
marks: 1
subject: os
topic: memory-management
answer: B
difficulty: easy

A byte-addressable paging system uses a **$4\text{ KB}$** page size. A process consists of three logical segments—Code ($17.5\text{ KB}$), Data ($13\text{ KB}$), and Stack ($5.5\text{ KB}$)—that are mapped into **disjoint** sets of virtual pages (no two segments share a page).

What is the ordered pair $(\text{Total pages allocated}, \text{Total internal fragmentation in KB})$ for this process?

(A) $(10, 4.0)$
(B) $(11, 8.0)$
(C) $(11, 4.0)$
(D) $(9, 0.0)$

### Solution
Compute pages needed ($\lceil \text{size} / 4\text{ KB} \rceil$) and leftover space in the last page of each segment:

1. **Code ($17.5\text{ KB}$):** $\lceil 17.5 / 4 \rceil = 5$ pages ($20\text{ KB}$) $\implies$ waste $= 20 - 17.5 = 2.5\text{ KB}$.
2. **Data ($13\text{ KB}$):** $\lceil 13 / 4 \rceil = 4$ pages ($16\text{ KB}$) $\implies$ waste $= 16 - 13 = 3.0\text{ KB}$.
3. **Stack ($5.5\text{ KB}$):** $\lceil 5.5 / 4 \rceil = 2$ pages ($8\text{ KB}$) $\implies$ waste $= 8 - 5.5 = 2.5\text{ KB}$.

- **Total pages:** $5 + 4 + 2 = \mathbf{11}$
- **Total internal fragmentation:** $2.5 + 3.0 + 2.5 = \mathbf{8.0\text{ KB}}$

- **Why (A) and (D) are wrong:** Assume all segments can be packed contiguously across page boundaries ($17.5 + 13 + 5.5 = 36\text{ KB} = 9$ pages) or under-count pages.
- **Why (C) is wrong:** Uses $11$ pages but halves or miscomputes the leftover bytes in the last pages.

## Q8
type: NAT
marks: 1
subject: os
topic: virtual-memory
answer: 45
difficulty: medium

A computer uses single-level paging with a TLB and a physically-addressed L1 data cache:
- Every memory reference first searches the TLB ($5\text{ ns}$). The TLB hit ratio is $90\%$.
- On a TLB miss, the hardware accesses the page table in main memory ($100\text{ ns}$) to obtain the physical frame number (assume zero page faults and assume page table entries are never cached in the L1 cache).
- Once the physical address is obtained, the L1 cache is searched ($10\text{ ns}$). The L1 cache hit ratio is $80\%$.
- On an L1 cache miss, the data word is fetched from main memory ($100\text{ ns}$).

What is the **effective memory access time** (in **ns**) for a data word access?

### Solution
Because translation and data fetch occur sequentially:

1. **Average address translation time:**
   $$T_{\text{trans}} = 5 + (1 - 0.90) \times 100 = 5 + 10 = 15\text{ ns}$$
2. **Average data fetch time (using the physical address):**
   $$T_{\text{data}} = 10 + (1 - 0.80) \times 100 = 10 + 20 = 30\text{ ns}$$
3. **Total Effective Memory Access Time:**
   $$\text{EMAT} = T_{\text{trans}} + T_{\text{data}} = 15 + 30 = \mathbf{45\text{ ns}}$$

*(Equivalently across all 4 cases: $0.72(15) + 0.18(115) + 0.08(115) + 0.02(215) = 10.8 + 20.7 + 9.2 + 4.3 = 45\text{ ns}$.)*

## Q9
type: NAT
marks: 1
subject: os
topic: file-systems-io
answer: 24
difficulty: easy

A disk has $200$ cylinders numbered $0$ to $199$. The disk head is initially at cylinder **$70$**, moving toward cylinder **$199$**. The pending cylinder request queue is:

`92, 180, 62, 115, 22, 150, 82`

Let $M_{\text{SSTF}}$ be the total head movement (in cylinders) under **Shortest Seek Time First (SSTF)**, and let $M_{\text{C-LOOK}}$ be the total head movement (in cylinders) under **C-LOOK** (include the return jump from the highest pending request to the lowest pending request in total head movement).

What is the value of $M_{\text{C-LOOK}} - M_{\text{SSTF}}$?

### Solution
1. **SSTF from cylinder $70$:**
   - Nearest to $70$ is $62$ ($8$), then $82$ ($20$), $92$ ($10$), $115$ ($23$), $150$ ($35$), $180$ ($30$), and finally $22$ ($158$).
   - Total movement:
     $$M_{\text{SSTF}} = |70 - 62| + |180 - 62| + |180 - 22| = 8 + 118 + 158 = 284\text{ cylinders}$$
2. **C-LOOK from cylinder $70$ moving toward $199$:**
   - Upward sweep: $70 \to 82 \to 92 \to 115 \to 150 \to 180$ ($180 - 70 = 110$).
   - Return jump to lowest pending request: $180 \to 22$ ($180 - 22 = 158$).
   - Second upward sweep: $22 \to 62$ ($62 - 22 = 40$).
   - Total movement:
     $$M_{\text{C-LOOK}} = 110 + 158 + 40 = 308\text{ cylinders}$$

$$M_{\text{C-LOOK}} - M_{\text{SSTF}} = 308 - 284 = \mathbf{24}$$

## Q10
type: MCQ
marks: 2
subject: os
topic: cpu-scheduling
answer: B
difficulty: medium

Five processes $P_1, P_2, P_3, P_4, P_5$ arrive on a single-core CPU with zero context-switch overhead:

| Process | Arrival Time (ms) | Burst Time (ms) |
| :--- | :--- | :--- |
| $P_1$ | $0$ | $7$ |
| $P_2$ | $2$ | $4$ |
| $P_3$ | $4$ | $1$ |
| $P_4$ | $5$ | $4$ |
| $P_5$ | $7$ | $2$ |

Whenever two ready processes have the same remaining burst time (or total burst time under non-preemptive SJF), ties are broken in favor of the earlier arrival time (and then smaller process index).

Which one of the following gives the ordered pair $(\text{Avg. Turnaround Time under SRTF}, \;\text{Avg. Turnaround Time under Non-preemptive SJF})$ in milliseconds?

(A) $(6.8, \; 7.4)$
(B) $(6.8, \; 7.8)$
(C) $(3.2, \; 4.2)$
(D) $(7.0, \; 7.8)$

### Solution
1. **Preemptive SRTF trace:**
   - $[0, 2]$: $P_1$ runs ($5$ left). At $t = 2$, $P_2$ ($4 < 5$) preempts $P_1$.
   - $[2, 4]$: $P_2$ runs ($2$ left). At $t = 4$, $P_3$ ($1 < 2$) preempts $P_2$.
   - $[4, 5]$: $P_3$ finishes at **$5$**.
   - $[5, 7]$: $P_2$ ($2$) beats $P_4$ ($4$) and $P_1$ ($5$) $\implies P_2$ finishes at **$7$**.
   - $[7, 9]$: $P_5$ ($2$) beats $P_4$ ($4$) and $P_1$ ($5$) $\implies P_5$ finishes at **$9$**.
   - $[9, 13]$: $P_4$ ($4 < 5$) finishes at **$13$**.
   - $[13, 18]$: $P_1$ finishes at **$18$**.
   - Turnaround times ($\text{CT} - \text{AT}$): $P_1 = 18$, $P_2 = 5$, $P_3 = 1$, $P_4 = 8$, $P_5 = 2$.
     $$\text{Avg. TAT}_{\text{SRTF}} = \frac{18 + 5 + 1 + 8 + 2}{5} = \frac{34}{5} = \mathbf{6.8\text{ ms}}$$

2. **Non-preemptive SJF trace:**
   - $[0, 7]$: $P_1$ runs non-preemptively and finishes at **$7$** (all $P_2, P_3, P_4, P_5$ have now arrived).
   - $[7, 8]$: shortest is $P_3$ ($1$) $\to$ finishes at **$8$**.
   - $[8, 10]$: shortest is $P_5$ ($2$) $\to$ finishes at **$10$**.
   - $[10, 14]$: $P_2$ and $P_4$ both have burst $4$; tie-break by earlier arrival picks $P_2$ $\to$ finishes at **$14$**.
   - $[14, 18]$: $P_4$ finishes at **$18$**.
   - Turnaround times: $P_1 = 7$, $P_2 = 12$, $P_3 = 4$, $P_4 = 13$, $P_5 = 3$.
     $$\text{Avg. TAT}_{\text{SJF}} = \frac{7 + 12 + 4 + 13 + 3}{5} = \frac{39}{5} = \mathbf{7.8\text{ ms}}$$

- **Why (A) is wrong:** Breaks the $(P_2, P_4)$ tie at $t=10$ in reverse order or miscalculates $P_2$'s completion time.
- **Why (C) is wrong:** Reports the average **waiting** times $(3.2, 4.2)$ instead of turnaround times.
- **Why (D) is wrong:** Fails to preempt $P_2$ when $P_3$ arrives at $t = 4$, or mis-sums SRTF turnaround times.

## Q11
type: NAT
marks: 2
subject: os
topic: cpu-scheduling
answer: 89.10 to 89.20
difficulty: hard
pyq: 2014s2-32

Three processes $P_1, P_2, P_3$ arrive at $t = 0\text{ ms}, 10\text{ ms}, 20\text{ ms}$ respectively on a single-CPU system with zero context-switch overhead. Each process executes **two** CPU bursts separated by **one** I/O operation (each process uses a separate I/O device so I/O operations overlap freely without waiting):

- $P_1$: $\text{CPU } 80\text{ ms} \to \text{I/O } 150\text{ ms} \to \text{CPU } 40\text{ ms}$
- $P_2$: $\text{CPU } 120\text{ ms} \to \text{I/O } 100\text{ ms} \to \text{CPU } 60\text{ ms}$
- $P_3$: $\text{CPU } 60\text{ ms} \to \text{I/O } 120\text{ ms} \to \text{CPU } 50\text{ ms}$

The CPU scheduler uses **Round Robin** with a time quantum $q = 40\text{ ms}$. (If a process arrives or finishes I/O at the exact instant a running process's quantum expires, the newly arriving/returning process is placed in the ready queue before the preempted process.)

What is the **CPU utilization** (in **percentage**, rounded off to $2$ decimal places) over the interval from $t = 0$ until all three processes finish?

### Solution
Trace the single CPU and parallel I/O timelines carefully:

1. $[0, 40]$: $P_1$ runs ($40$ left in CPU1). Meanwhile $P_2$ arrives at $10$ and $P_3$ at $20$ $\implies$ queue `[P2, P3, P1]`.
2. $[40, 80]$: $P_2$ runs ($80$ left in CPU1) $\implies$ queue `[P3, P1, P2]`.
3. $[80, 120]$: $P_3$ runs ($20$ left in CPU1) $\implies$ queue `[P1, P2, P3]`.
4. $[120, 160]$: $P_1$ finishes CPU1 at **$160$**, enters I/O $[160, 310]$. Queue `[P2, P3]`.
5. $[160, 200]$: $P_2$ runs ($40$ left in CPU1) $\implies$ queue `[P3, P2]`.
6. $[200, 220]$: $P_3$ finishes CPU1 at **$220$**, enters I/O $[220, 340]$. Queue `[P2]`.
7. $[220, 260]$: $P_2$ finishes CPU1 at **$260$**, enters I/O $[260, 360]$. Ready queue is now empty!
8. $[260, 310]$: **CPU is IDLE ($50\text{ ms}$)** until $P_1$ returns from I/O at $310$.
9. $[310, 350]$: $P_1$ runs its entire CPU2 ($40\text{ ms}$) and **terminates at $350$**. Meanwhile $P_3$ returned at $340$ (`[P3]`).
10. $[350, 390]$: $P_3$ runs ($10$ left in CPU2). Meanwhile $P_2$ returned at $360$ $\implies$ queue `[P2, P3]`.
11. $[390, 430]$: $P_2$ runs ($20$ left in CPU2) $\implies$ queue `[P3, P2]`.
12. $[430, 440]$: $P_3$ runs remaining $10\text{ ms}$ and **terminates at $440$**.
13. $[440, 460]$: $P_2$ runs remaining $20\text{ ms}$ and **terminates at $460$**.

- Total elapsed time $= 460\text{ ms}$.
- Total CPU busy time $= (80+40) + (120+60) + (60+50) = 120 + 180 + 110 = 410\text{ ms}$ (matching $460 - 50 = 410$).

$$\text{CPU Utilization} = \frac{410}{460} \times 100\% = 89.1304\% \approx \mathbf{89.13\%}$$

## Q12
type: MCQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: B
difficulty: medium

Consider the following candidate solution for the two-process critical section problem between $P_0$ and $P_1$, using shared variables `boolean flag[2] = {false, false};` and `int turn = 0;`. For process $P_i$ ($i \in \{0, 1\}$, with $j = 1 - i$):

```c
// Entry section of Pi
turn = j;
flag[i] = true;
while (flag[j] && turn == j) {
    // busy wait
}

// Critical Section

// Exit section of Pi
flag[i] = false;
```

Which one of the following statements is **TRUE** about this protocol?

(A) It satisfies Mutual Exclusion, Progress, and Bounded Waiting (it is equivalent to Peterson's algorithm).
(B) It violates **Mutual Exclusion**.
(C) It satisfies Mutual Exclusion, but violates **Progress**.
(D) It satisfies Mutual Exclusion and Progress, but violates **Bounded Waiting**.

### Solution
Notice that the first two lines of Peterson's algorithm (`flag[i] = true; turn = j;`) have been **swapped** so that `turn = j` executes *before* `flag[i] = true`!

Consider the following execution trace from `flag = {false, false}`:
1. $P_0$ executes `turn = 1;` and is preempted *before* setting `flag[0] = true`.
2. $P_1$ executes `turn = 0;`, sets `flag[1] = true;`, and checks `while (flag[0] && turn == 0)`. Since `flag[0]` is still `false`, $P_1$ exits the loop and **enters the Critical Section**.
3. $P_0$ resumes, sets `flag[0] = true;`, and checks `while (flag[1] && turn == 1)`. Although `flag[1]` is `true`, `turn` is now **`0`** (overwritten by $P_1$), so `turn == 1` is false! $P_0$ exits the loop and **also enters the Critical Section simultaneously**.

Hence **Mutual Exclusion is violated**.

- **Why (A), (C), and (D) are wrong:** All assume Mutual Exclusion still holds despite reordering `turn = j` ahead of `flag[i] = true`.

## Q13
type: MSQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: A, B, C
difficulty: hard
pyq: 2024s2-36

Consider two concurrent threads $T_1$ and $T_2$ sharing two binary semaphores `S1` and `S2` (both initialized to `1`) and a global integer `x = 2`. Assume each assignment to `x` (`x = x + 4` and `x = x * 2`) executes atomically once reached.

```c
// Thread T1                    // Thread T2
wait(S1);                       wait(S2);
x = x + 4;                      x = x * 2;
printf("1:%d ", x);             wait(S1);
wait(S2);                       printf("2:%d ", x);
signal(S2);                     signal(S1);
signal(S1);                     signal(S2);
```

Which of the following outcomes is/are **POSSIBLE** when $T_1$ and $T_2$ execute concurrently?

(A) $T_1$ prints `1:6` and $T_2$ prints `2:12` (both threads terminate).
(B) $T_2$ prints `2:4` and $T_1$ prints `1:8` (both threads terminate).
(C) $T_1$ prints `1:12` and then both threads **deadlock** without $T_2$ printing anything.
(D) $T_2$ prints `2:4` and then both threads **deadlock** without $T_1$ printing anything.

### Solution
Analyze every reachable execution path:

- **(A) POSSIBLE:** $T_1$ runs completely first (`wait(S1)` $\to$ `x = 6` $\to$ prints `1:6` $\to$ `wait(S2)` $\to$ `signal(S2)` $\to$ `signal(S1)`), and then $T_2$ runs (`wait(S2)` $\to$ `x = 12` $\to$ `wait(S1)` $\to$ prints `2:12` $\to$ releases both).
- **(B) POSSIBLE:** $T_2$ runs completely first (`wait(S2)` $\to$ `x = 4` $\to$ `wait(S1)` $\to$ prints `2:4` $\to$ releases both), and then $T_1$ runs (`wait(S1)` $\to$ `x = 8` $\to$ prints `1:8` $\to$ acquires/releases `S2`, releases `S1`).
- **(C) POSSIBLE:**
  1. $T_1$ executes `wait(S1)` (`S1 = 0`) and `x = x + 4` (`x = 6`).
  2. $T_2$ executes `wait(S2)` (`S2 = 0`) and `x = x * 2` (`x = 12`), then blocks on `wait(S1)`.
  3. $T_1$ executes `printf("1:%d ", x)` (printing **`1:12`**), then blocks on `wait(S2)`.
  Both threads are now permanently deadlocked ($T_1$ holds `S1` waiting for `S2`; $T_2$ holds `S2` waiting for `S1`).
- **(D) IMPOSSIBLE:** Notice `printf("2:%d ", x)` in $T_2$ appears **after** $T_2$ has already passed *both* `wait(S2)` and `wait(S1)`! Thus, whenever $T_2$ prints `2:4`, $T_2$ holds both `S2` and `S1` and immediately executes `signal(S1)` and `signal(S2)`, allowing $T_1$ to run to completion without deadlock.

## Q14
type: MCQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: C
difficulty: medium

In a bounded-buffer Producer-Consumer system with buffer capacity $N = 5$, three semaphores are initialized as `mutex = 1`, `empty = 5`, and `full = 0`. A programmer accidentally reverses the `wait` order in the Producer while leaving the Consumer unchanged:

```c
// Producer                        // Consumer
do {                               do {
    // produce an item                 wait(full);
    wait(mutex);                       wait(mutex);
    wait(empty);                       // remove an item
    // insert into buffer              signal(mutex);
    signal(mutex);                     signal(empty);
    signal(full);                      // consume the item
} while (1);                       } while (1);
```

Which one of the following statements is **TRUE** about this implementation?

(A) It deadlocks immediately on the very first Producer iteration even when the buffer is empty.
(B) Multiple Producers or a Producer and Consumer can corrupt the shared buffer simultaneously because mutual exclusion is violated.
(C) If the buffer becomes full ($5$ items) and the Producer executes `wait(mutex)` before any Consumer runs, the system enters a permanent deadlock.
(D) Swapping `wait(full)` and `wait(mutex)` in the Consumer as well would eliminate the deadlock whenever the buffer is full.

### Solution
- **(A) FALSE:** When the buffer is empty (`empty = 5`), `wait(mutex)` succeeds (`1 -> 0`) and `wait(empty)` succeeds (`5 -> 4`), so the Producer inserts normally and releases `mutex`.
- **(B) FALSE:** Every access to the shared buffer is still bracketed by `wait(mutex)` and `signal(mutex)`, preserving mutual exclusion.
- **(C) TRUE:** When the buffer is full (`empty = 0, full = 5, mutex = 1`), if the Producer acquires `mutex` (`wait(mutex)` $\implies$ `mutex = 0`) and then blocks on `wait(empty)`, it holds `mutex` while sleeping. Any Consumer that subsequently calls `wait(full)` (`5 -> 4`) immediately blocks on `wait(mutex)`. Neither can ever wake the other $\implies$ **permanent deadlock**.
- **(D) FALSE:** Swapping the Consumer's `wait` calls as well creates an additional deadlock when the buffer is empty (Consumer holds `mutex` while sleeping on `wait(full)`), and does not fix the full-buffer deadlock because the Producer still holds `mutex` while sleeping on `wait(empty)`.

## Q15
type: NAT
marks: 2
subject: os
topic: deadlock
answer: 2
difficulty: medium

Consider a system with four processes $P_0, P_1, P_2, P_3$ and three resource types $A, B, C$. At the current instant, the `Allocation` matrix and the current `Request` matrix (immediate outstanding requests) are:

| Process | Allocation $(A, B, C)$ | Request $(A, B, C)$ |
| :--- | :--- | :--- |
| $P_0$ | $(2, 1, 0)$ | $(1, 3, 1)$ |
| $P_1$ | $(1, 2, 2)$ | $(2, 0, 2)$ |
| $P_2$ | $(0, 1, 1)$ | $(1, 1, 0)$ |
| $P_3$ | $(2, 0, 1)$ | $(2, 3, 1)$ |

Suppose the currently available vector is $\text{Available} = (1, x, 0)$, where $x \ge 0$ is an integer. What is the **minimum value of $x$** such that **no process is deadlocked** in this state?

### Solution
Run the deadlock detection algorithm with $\text{Work} = (1, x, 0)$:

1. **First step:** $P_0, P_1, P_3$ all require $C \ge 1$, while $\text{Work}[C] = 0$. Only $P_2$ requests $(1, 1, 0)$ with $C = 0$.
   - For $P_2$ to proceed, we require $x \ge 1$.
   - After $P_2$ finishes and releases $(0, 1, 1)$:
     $$\text{Work} = (1, x + 1, 1)$$
2. **Test $x = 1$:** $\text{Work} = (1, 2, 1)$.
   - $P_0$ requests $(1, 3, 1)$ (needs $B=3 > 2$),
   - $P_1$ requests $(2, 0, 2)$ (needs $A=2 > 1, C=2 > 1$),
   - $P_3$ requests $(2, 3, 1)$ (needs $A=2 > 1, B=3 > 2$).
   - None can proceed $\implies P_0, P_1, P_3$ are **deadlocked** for $x = 1$.
3. **Test $x = 2$:** $\text{Work} = (1, 3, 1)$.
   - $P_0$ requests $(1, 3, 1) \le (1, 3, 1)$ $\implies$ $P_0$ finishes and releases $(2, 1, 0)$ $\implies \text{Work} = (3, 4, 1)$.
   - $P_3$ requests $(2, 3, 1) \le (3, 4, 1)$ $\implies$ $P_3$ finishes and releases $(2, 0, 1)$ $\implies \text{Work} = (5, 4, 2)$.
   - $P_1$ requests $(2, 0, 2) \le (5, 4, 2)$ $\implies$ $P_1$ finishes!

Thus the minimum value is $x = \mathbf{2}$.

## Q16
type: MSQ
marks: 2
subject: os
topic: memory-management
answer: A, B, C
difficulty: medium

A byte-addressable system uses **segmented paging** with a $32$-bit virtual address partitioned as `(Segment number s: 6 bits, Page number p: 10 bits, Offset d: 16 bits)`. Assume the Segment Table Base Register (STBR) points to the segment table in main memory, each segment table entry stores the segment's page-table base address, segment length (in pages), and protection bits, and there is **no TLB**.

Which of the following statements is/are **TRUE**?

(A) The maximum size of any single segment is $64\text{ MB}$ ($2^{26}$ bytes), and the page size is $64\text{ KB}$.
(B) Physical RAM is free from external fragmentation across segments, though internal fragmentation can occur in the last page of each segment.
(C) Accessing a data word on a valid reference requires $2$ memory accesses for address translation before the $1$ memory access to fetch the data word.
(D) Even if a segment has a length of only $1$ page, its page table must still allocate all $2^{10}$ entries contiguously in physical memory.

### Solution
- **(A) TRUE:** The $16$-bit offset $d$ gives a page size of $2^{16}\text{ B} = 64\text{ KB}$. Within a segment, $p + d = 10 + 16 = 26$ bits $\implies$ max segment size $= 2^{26}\text{ B} = 64\text{ MB}$.
- **(B) TRUE:** Each segment is broken into fixed-size $64\text{ KB}$ pages placed in any free physical frames, eliminating external fragmentation of RAM across variable-sized segments while leaving internal fragmentation in each segment's final page.
- **(C) TRUE:** Without a TLB, translating `(s, p, d)` reads the segment table in RAM ($1$ access) to locate and bounds-check the segment's page table, then reads the page table in RAM ($1$ access) to get the frame number, and finally accesses the data word ($1$ access).
- **(D) FALSE:** Because each segment table entry stores the segment length (limit in pages), the OS only needs to allocate enough page-table entries to cover that segment's actual pages (bounds-checked against the limit before indexing).

## Q17
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 104
difficulty: hard
pyq: 2025s2-48

A byte-addressable computer supports a **$43$-bit virtual address space** and uses **3-level hierarchical paging** with **$8$-byte** page table entries (PTEs) at every level. All pages in the system—data pages as well as page-table pages at Levels 1, 2, and 3—have the **exact same size $P$**, and every page table at Level 1 (root), Level 2, and Level 3 occupies **exactly one full page**.

Suppose a running process maps **only** the following two non-overlapping virtual address ranges, with inner page tables (Levels 2 and 3) allocated on demand only when they contain at least one valid mapping:
- **Region 1:** $64\text{ MB}$ starting at virtual address `0x000_0000_0000`
- **Region 2:** $16\text{ MB}$ starting at virtual address `0x400_0000_0000`

What is the **total memory** (in **KB**) occupied by all page tables across all $3$ levels for this process?

### Solution
1. **Deduce the page size $P = 2^d$ bytes:**
   - Page offset $= d$ bits.
   - Each page table holds $\frac{2^d}{8} = 2^{d - 3}$ entries, so each of the $3$ levels consumes $d - 3$ virtual address bits.
   - Total virtual address bits:
     $$3(d - 3) + d = 43 \implies 4d - 9 = 43 \implies 4d = 52 \implies d = 13$$
   - Therefore, page size $P = 2^{13}\text{ bytes} = \mathbf{8\text{ KB}}$, and each level uses $13 - 3 = \mathbf{10\text{ bits}}$ ($1024$ entries per table):
     - Level 1 (root): bits $33\text{--}42$
     - Level 2: bits $23\text{--}32$ (each Level-3 table covers $1024 \times 8\text{ KB} = 8\text{ MB} = 2^{23}\text{ B}$)
     - Level 3 (leaf): bits $13\text{--}22$
     - Offset: bits $0\text{--}12$

2. **Count active page tables per level:**
   - **Region 1** ($64\text{ MB}$ at `0x000_0000_0000`):
     - Lies in $\text{L1} = 0$, spanning $\text{L2} \in \{0, 1, \dots, 7\}$ ($64\text{ MB} / 8\text{ MB} = 8$ Level-3 tables).
   - **Region 2** ($16\text{ MB}$ at `0x400_0000_0000` $= 2^{42}$):
     - Bit $42$ is `1`, so $\text{L1} = 512$ (a *different* Level-1 slot!), spanning $\text{L2} \in \{0, 1\}$ ($16\text{ MB} / 8\text{ MB} = 2$ Level-3 tables).
   - **Totals:**
     - Level 1: $1$ page
     - Level 2: $2$ pages (for $\text{L1} = 0$ and $\text{L1} = 512$)
     - Level 3: $8 + 2 = 10$ pages

$$\text{Total page-table pages} = 1 + 2 + 10 = 13 \implies \text{Total memory} = 13 \times 8\text{ KB} = \mathbf{104\text{ KB}}$$

## Q18
type: MCQ
marks: 2
subject: os
topic: virtual-memory
answer: B
difficulty: medium

A demand-paged system allocates **$3$ physical page frames** (initially empty) to a process and uses the **LRU** page-replacement policy. The process executes the following sequence of $10$ page accesses, where `R(p)` is a read of page `p` and `W(p)` is a write to page `p`:

`W(1), R(2), W(3), R(1), W(4), R(2), W(5), R(1), R(4), W(3)`

Whenever a page is first loaded into a frame, its dirty bit `D` is initialized to `0` (`W` sets `D = 1`; `R` leaves `D` unchanged). Whenever a victim page with `D = 1` is evicted, it must be written back to disk.

Let $F$ be the total number of **page faults** and $W$ be the total number of **dirty-page write-backs to disk** during this sequence. What is the ordered pair $(F, W)$?

(A) $(9, 3)$
(B) $(9, 4)$
(C) $(9, 5)$
(D) $(8, 4)$

### Solution
Track the $3$ frames in `(LRU -> MRU)` order as `(page, D)`:

1. `W(1)` $\to$ **F1**: `[(1,1)]`
2. `R(2)` $\to$ **F2**: `[(1,1), (2,0)]`
3. `W(3)` $\to$ **F3**: `[(1,1), (2,0), (3,1)]`
4. `R(1)` $\to$ **Hit**: refreshes `1` to MRU; `D` remains `1`! `[(2,0), (3,1), (1,1)]`
5. `W(4)` $\to$ **F4**: evicts `(2,0)` (clean, $0$ write-backs) $\to$ `[(3,1), (1,1), (4,1)]`
6. `R(2)` $\to$ **F5**: evicts `(3,1)` (**W1**) $\to$ `[(1,1), (4,1), (2,0)]`
7. `W(5)` $\to$ **F6**: evicts `(1,1)` (**W2**) $\to$ `[(4,1), (2,0), (5,1)]`
8. `R(1)` $\to$ **F7**: evicts `(4,1)` (**W3**) $\to$ `[(2,0), (5,1), (1,0)]`
9. `R(4)` $\to$ **F8**: evicts `(2,0)` (clean, $0$ write-backs) $\to$ `[(5,1), (1,0), (4,0)]`
10. `W(3)` $\to$ **F9**: evicts `(5,1)` (**W4**) $\to$ `[(1,0), (4,0), (3,1)]`

Thus $F = 9$ and $W = 4 \implies \mathbf{(9, 4)}$.

- **Why (A) is wrong:** Incorrectly clears `D = 0` on the read hit `R(1)` in step 4, missing write-back **W2** when page `1` is evicted in step 7.
- **Why (C) is wrong:** Counts page `3` (which is still resident and dirty at the end, never evicted) as a 5th write-back.
- **Why (D) is wrong:** Under-counts page faults (e.g., forgetting step 8 evicts `4` right before step 9 `R(4)`).

## Q19
type: NAT
marks: 2
subject: os
topic: file-systems-io
answer: 20.80 to 20.88
difficulty: hard
pyq: 2024s2-43

Consider a hard disk with the following specifications:
- Rotation speed: $7200\text{ RPM}$
- Average seek time: $6\text{ ms}$
- $1000$ sectors per track, and $512\text{ bytes}$ per sector

Assume controller and DMA overhead beyond the disk transfer time are negligible. A file of size **$1\text{ MB}$** ($2^{20}\text{ bytes}$) is stored across **$2048$ sectors located randomly** on the disk (so reading each sector independently incurs an average seek time, average rotational latency, and $1$-sector transfer time).

What is the **total time** (in **seconds**, rounded off to $2$ decimal places) required to read the entire file?

### Solution
1. **Rotation time:**
   $$7200\text{ RPM} = \frac{7200}{60} = 120\text{ revolutions/second} \implies T_{\text{rot}} = \frac{1000}{120} = \frac{25}{3}\text{ ms}$$
2. **Average rotational latency:**
   $$T_{\text{lat}} = \frac{1}{2} T_{\text{rot}} = \frac{25}{6}\text{ ms}$$
3. **Transfer time for $1$ sector ($1000$ sectors/track):**
   $$T_{\text{xfer}} = \frac{1}{1000} \times \frac{25}{3}\text{ ms} = \frac{1}{120}\text{ ms}$$
4. **Total time per random sector:**
   $$T_{\text{sector}} = 6 + \frac{25}{6} + \frac{1}{120} = 6 + \frac{501}{120} = 6 + 4.175 = 10.175\text{ ms}$$
5. **Total time for $2048$ sectors:**
   $$2048 \times 10.175\text{ ms} = 20{,}838.4\text{ ms} = 20.8384\text{ s} \approx \mathbf{20.84\text{ seconds}}$$

## Q20
type: MCQ
marks: 2
subject: os
topic: file-systems-io
answer: B
difficulty: medium

A Unix-like file system uses **$4\text{ KB}$** disk blocks and **$4$-byte** ($32$-bit) disk block addresses. Each inode contains:
- $10$ direct block pointers,
- $1$ single-indirect block pointer,
- $1$ double-indirect block pointer, and
- $1$ triple-indirect block pointer.

Assume a file's inode is **already loaded in main memory**, and **no indirect blocks or data blocks are currently cached**. A process requests to read $1\text{ byte}$ at byte offset **`4,235,500`** (0-indexed) from the start of the file.

What is the **exact number of disk block reads** required to read that byte (including all indirect pointer blocks and the target data block)?

(A) $2$
(B) $3$
(C) $4$
(D) $5$

### Solution
1. **Pointers per indirect block:**
   $$p = \frac{4\text{ KB}}{4\text{ B}} = \frac{4096}{4} = 1024$$
2. **Logical block index (0-based) containing byte `4,235,500`:**
   $$\left\lfloor \frac{4{,}235{,}500}{4096} \right\rfloor = 1034 \quad (\text{since } 1034 \times 4096 = 4{,}235{,}264 \le 4{,}235{,}500 < 4{,}239{,}360)$$
3. **Locate logical block `1034` in the inode hierarchy:**
   - Direct blocks: indices $0$ to $9$ ($10$ blocks) $\to 1$ disk read.
   - Single-indirect block: indices $10$ to $10 + 1024 - 1 = \mathbf{1033}$ ($1024$ blocks) $\to 2$ disk reads.
   - **Double-indirect block:** starts at index **`1034`** (covering $1034$ to $1033 + 1024^2$)!
4. **Disk reads for block `1034`:**
   1. Read the double-indirect block (1 read)
   2. Read its first single-indirect block (1 read)
   3. Read data block `1034` (1 read)
   Total $= \mathbf{3}$ disk block reads.

- **Why (A) is wrong:** Mistakes $10 + 1024 = 1034$ as the last index of the single-indirect range instead of $1033$ (off-by-one 0-indexing error).
- **Why (C) is wrong:** Counts an extra read for the inode (which is already in memory) or puts `1034` in triple-indirect.
- **Why (D) is wrong:** Counts triple-indirect + inode read.
