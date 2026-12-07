---
title: Operating Systems · Mock 01
duration: 15
created: 2026-12-07
description: 5 GATE-level OS questions covering HRRN scheduling, deadlock detection, multilevel paging, semaphores, and EMAT.
---

## Q1
type: MCQ
marks: 1
subject: os
topic: cpu-scheduling
answer: B
difficulty: easy

Five processes $P_1, P_2, P_3, P_4,$ and $P_5$ arrive in the ready queue with arrival times and CPU burst times as given below:

| Process | Arrival Time (ms) | Burst Time (ms) |
| :--- | :--- | :--- |
| $P_1$ | $0$ | $3$ |
| $P_2$ | $1$ | $7$ |
| $P_3$ | $4$ | $6$ |
| $P_4$ | $5$ | $4$ |
| $P_5$ | $9$ | $2$ |

The CPU scheduler uses the non-preemptive **Highest Response Ratio Next (HRRN)** scheduling policy, where the response ratio of a ready process is $\frac{\text{waiting time} + \text{burst time}}{\text{burst time}}$. Neglecting context-switch overhead, what is the average waiting time (in ms) of the five processes?

(A) $4.4$
(B) $4.8$
(C) $5.2$
(D) $5.6$

### Solution
Let us trace the execution timeline under non-preemptive HRRN:

1. **$t = 0$ ms:** Only $P_1$ has arrived, so $P_1$ runs during $[0, 3]$.
   - $\text{WT}(P_1) = 0 - 0 = 0\text{ ms}$.
2. **$t = 3$ ms:** Only $P_2$ has arrived (at $t = 1$), so $P_2$ runs during $[3, 10]$.
   - $\text{WT}(P_2) = 3 - 1 = 2\text{ ms}$.
3. **$t = 10$ ms:** Processes $P_3, P_4, P_5$ are all in the ready queue. Compute their response ratios:
   - $P_3$: waiting $= 10 - 4 = 6 \implies \text{RR}(P_3) = \frac{6 + 6}{6} = 2.00$
   - $P_4$: waiting $= 10 - 5 = 5 \implies \text{RR}(P_4) = \frac{5 + 4}{4} = 2.25$
   - $P_5$: waiting $= 10 - 9 = 1 \implies \text{RR}(P_5) = \frac{1 + 2}{2} = 1.50$
   - $P_4$ has the highest response ratio ($2.25$), so $P_4$ runs during $[10, 14]$.
   - $\text{WT}(P_4) = 10 - 5 = 5\text{ ms}$.
4. **$t = 14$ ms:** Processes $P_3$ and $P_5$ remain:
   - $P_3$: waiting $= 14 - 4 = 10 \implies \text{RR}(P_3) = \frac{10 + 6}{6} \approx 2.67$
   - $P_5$: waiting $= 14 - 9 = 5 \implies \text{RR}(P_5) = \frac{5 + 2}{2} = 3.50$
   - $P_5$ runs during $[14, 16]$, so $\text{WT}(P_5) = 14 - 9 = 5\text{ ms}$.
5. **$t = 16$ ms:** Finally $P_3$ runs during $[16, 22]$, so $\text{WT}(P_3) = 16 - 4 = 12\text{ ms}$.

$$\text{Average Waiting Time} = \frac{0 + 2 + 5 + 5 + 12}{5} = \frac{24}{5} = 4.8\text{ ms}$$

- **Why (A) is wrong:** $4.4\text{ ms}$ is the average waiting time obtained if SJF is used instead of HRRN at $t = 10$ (picking $P_5$ before $P_4$ and $P_3$, giving total waiting time $22\text{ ms}$).
- **Why (C) is wrong:** $5.2\text{ ms}$ results from miscalculating $P_3$ or $P_4$'s waiting time (total $26\text{ ms}$).
- **Why (D) is wrong:** $5.6\text{ ms}$ is the average waiting time under FCFS (picking $P_3$ at $t = 10$, giving total waiting time $28\text{ ms}$).

## Q2
type: MCQ
marks: 1
subject: os
topic: deadlock
answer: A
difficulty: medium

A system has four processes $P_1, P_2, P_3, P_4$ sharing two reusable resource types $R_1$ and $R_2$, with total system instances $R_1 = 6$ and $R_2 = 5$. At a given instant, the current allocation and outstanding resource requests are as follows:

| Process | Allocated $(R_1, R_2)$ | Requested $(R_1, R_2)$ |
| :--- | :--- | :--- |
| $P_1$ | $(2, 1)$ | $(1, 2)$ |
| $P_2$ | $(1, 2)$ | $(2, 0)$ |
| $P_3$ | $(2, 1)$ | $(0, 2)$ |
| $P_4$ | $(1, 0)$ | $(0, 1)$ |

Assuming no process releases any resource until it finishes and no additional requests are made, which exact set of processes is deadlocked?

(A) $\{P_1, P_2, P_3\}$
(B) $\{P_1, P_3\}$
(C) $\{P_2, P_3, P_4\}$
(D) None of the processes are deadlocked

### Solution
First compute the available vector:
- Total allocated $= (2+1+2+1,\; 1+2+1+0) = (6, 4)$.
- $\text{Available} = (6, 5) - (6, 4) = (0, 1)$.

Run the multi-instance deadlock detection algorithm with $\text{Work} = (0, 1)$:
1. Check each process's $\text{Request} \le \text{Work}$:
   - $P_1$: $(1, 2) \not\le (0, 1)$
   - $P_2$: $(2, 0) \not\le (0, 1)$
   - $P_3$: $(0, 2) \not\le (0, 1)$
   - $P_4$: $(0, 1) \le (0, 1)$ $\implies$ $P_4$ can finish!
2. Once $P_4$ finishes and releases its allocated resources $(1, 0)$:
   $$\text{Work} = (0, 1) + (1, 0) = (1, 1)$$
3. Now re-check the remaining processes against $\text{Work} = (1, 1)$:
   - $P_1$ needs $(1, 2)$, which fails on $R_2$ ($2 > 1$).
   - $P_2$ needs $(2, 0)$, which fails on $R_1$ ($2 > 1$).
   - $P_3$ needs $(0, 2)$, which fails on $R_2$ ($2 > 1$).

None of $P_1, P_2, P_3$ can ever satisfy its outstanding request, so $\{P_1, P_2, P_3\}$ are deadlocked while $P_4$ is not.

- **Why (B) is wrong:** $P_2$ also cannot proceed because $\text{Work}[R_1] = 1 < 2$.
- **Why (C) is wrong:** $P_4$ is NOT deadlocked because its request $(0, 1)$ is immediately satisfied by $\text{Available} = (0, 1)$.
- **Why (D) is wrong:** Happens if one miscalculates $\text{Available}$ or forgets that $P_4$ only releases $(1, 0)$, leaving $\text{Work} = (1, 1)$ rather than $(1, 2)$.

## Q3
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 40
difficulty: medium

A computer system has a $32$-bit virtual address space and a page size of $4\text{ KB}$ ($2^{12}$ bytes). It uses a $2$-level hierarchical page table with **8-byte page table entries (PTEs)** at both levels.

- Each inner (second-level) page table must fit in exactly one page frame.
- The outer (first-level) page directory is allocated contiguously in memory upon process creation.
- Inner page tables are allocated on demand: an inner page table exists only if at least one virtual page in the range it maps belongs to the process's allocated segments.

A running process has three allocated virtual memory segments:
1. **Code:** $5\text{ MB}$ starting at virtual address `0x00000000`
2. **Heap:** $3\text{ MB}$ starting at virtual address `0x20100000`
3. **Stack:** $2\text{ MB}$ ending at the top of the virtual address space (`0xFFFFFFFF`)

What is the total memory (in $\text{KB}$) occupied by all page tables (outer plus inner) of this process?

### Solution
1. **Bit breakdown:**
   - Page offset $= \log_2(4\text{ KB}) = 12$ bits.
   - Remaining Virtual Page Number (VPN) $= 32 - 12 = 20$ bits.
   - Each inner page table fits in one $4\text{ KB}$ frame with $8$-byte PTEs:
     $$\text{Entries per inner table} = \frac{4096}{8} = 512 = 2^9 \implies 9\text{ bits for inner index}$$
   - Outer index bits $= 20 - 9 = 11$ bits $\implies 2^{11} = 2048$ entries in the outer page directory.
2. **Outer page directory size:**
   $$\text{Outer size} = 2048 \times 8\text{ B} = 16384\text{ B} = 16\text{ KB} \text{ (4 frames)}$$
3. **Virtual address span covered by one inner page table:**
   $$512\text{ pages} \times 4\text{ KB/page} = 2048\text{ KB} = 2\text{ MB}$$
   So the $32$-bit address space ($4096\text{ MB}$) is partitioned into $2\text{ MB}$-aligned chunks indexed $0, 1, \dots, 2047$.
4. **Inner page tables needed per segment:**
   - **Code (`0x00000000`, $5\text{ MB}$):** Spans $[0\text{ MB},\; 5\text{ MB})$, touching $2\text{ MB}$ chunks $0$ ($[0, 2)$), $1$ ($[2, 4)$), and $2$ ($[4, 6)$) $\implies \mathbf{3}$ inner tables.
   - **Heap (`0x20100000`, $3\text{ MB}$):** Since `0x20100000` $= 513 \times 2^{20} = 513\text{ MB}$, the heap spans $[513\text{ MB},\; 516\text{ MB})$. This crosses the $514\text{ MB}$ boundary between chunk $256$ ($[512, 514)$) and chunk $257$ ($[514, 516)$) $\implies \mathbf{2}$ inner tables.
   - **Stack ($2\text{ MB}$ ending at `0xFFFFFFFF`):** Spans $[4094\text{ MB},\; 4096\text{ MB})$, which is exactly chunk $2047 \implies \mathbf{1}$ inner table.
5. **Total page table memory:**
   - Total inner tables $= 3 + 2 + 1 = 6$ inner tables $= 6 \times 4\text{ KB} = 24\text{ KB}$.
   - Total memory $= 16\text{ KB} + 24\text{ KB} = \mathbf{40\text{ KB}}$.

## Q4
type: MSQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: A, B, C
difficulty: medium

Three concurrent processes $P_1, P_2,$ and $P_3$ share three binary semaphores `m = 1`, `s = 0`, and `t = 0`. Each line in the pseudocode below is executed atomically, and arbitrary preemptions may occur between lines.

```c
// Process P1        // Process P2        // Process P3
wait(m);             wait(m);             wait(m);
printf("A");         wait(s);             printf("D");
signal(s);           printf("C");         signal(m);
signal(m);           signal(t);
wait(t);             signal(m);
printf("B");
```

Which of the following statements about the execution of these processes is/are **TRUE**?

(A) `ACBD` is a possible complete output when all three processes terminate.
(B) `DACB` is a possible complete output when all three processes terminate.
(C) The system can deadlock after printing only `D`.
(D) The system can deadlock after printing `A`.

### Solution
Let us analyze the possible execution interleavings:

- **Before `A` is printed (`s = 0`):**
  - If $P_2$ acquires `m` before $P_1$ executes `signal(s)`, then $P_2$ holds `m` and blocks on `wait(s)`. Neither $P_1$ nor $P_3$ can enter `wait(m)`, causing an immediate deadlock!
  - If $P_3$ runs first (`wait(m); printf("D"); signal(m);`), it prints `D` and releases `m`. Then $P_2$ can acquire `m` and block on `wait(s)`, causing a deadlock after printing only `D`. Thus **(C) is TRUE**.
- **Once $P_1$ acquires `m` first (or right after $P_3$):**
  - $P_1$ prints `A`, executes `signal(s)` ($s \to 1$), and immediately executes `signal(m)` ($m \to 1$) without blocking.
  - Because `s` is now `1` and `m` is `1`, $P_2$ will never block permanently on `wait(s)` or `wait(m)`. Once $P_2$ acquires `m`, it prints `C`, signals `t`, and releases `m`, allowing $P_1$ to pass `wait(t)` and print `B`. Therefore, **deadlock is impossible once `A` is printed**, so **(D) is FALSE**.
- **Possible complete termination outputs:**
  - `P1` prints `A` $\to$ `P2` prints `C` $\to$ `P1` prints `B` $\to$ `P3` prints `D` $\implies$ `ACBD` **(A is TRUE)**.
  - `P3` prints `D` $\to$ `P1` prints `A` $\to$ `P2` prints `C` $\to$ `P1` prints `B` $\implies$ `DACB` **(B is TRUE)**.
  - (The other possible complete outputs are `ACDB` and `ADCB`.)

## Q5
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 324.48
difficulty: hard
pyq: 2020-53

Consider a demand-paged virtual memory system using a $2$-level hierarchical page table stored in main memory and a Translation Lookaside Buffer (TLB).

- TLB lookup time $= 15\text{ ns}$ (checked sequentially before any main memory access).
- Main memory access time $= 100\text{ ns}$ per access.
- TLB hit ratio $= 92\%$.
- Whenever a TLB miss occurs, $10\%$ of those misses result in a page fault (no page fault can occur on a TLB hit).
- On a memory access that causes a page fault, the total time from the start of that access until the requested data is finally obtained (including TLB lookup, page-table walk, disk transfer, and instruction restart) is $20{,}000\text{ ns}$ if the evicted victim page is clean, and $35{,}000\text{ ns}$ if the evicted victim page is dirty.
- Assume $30\%$ of all evicted victim pages are dirty.

What is the effective memory access time (in $\text{ns}$, rounded to $2$ decimal places)?

### Solution
Partition all memory accesses into three mutually exclusive cases:

1. **TLB hit (probability $= 0.92$):**
   - Requires $1$ TLB lookup ($15\text{ ns}$) $+ 1$ main memory data access ($100\text{ ns}$).
   - $T_{\text{hit}} = 15 + 100 = 115\text{ ns}$.
   - Contribution $= 0.92 \times 115 = 105.80\text{ ns}$.

2. **TLB miss without page fault:**
   - Probability $= 0.08 \times (1 - 0.10) = 0.08 \times 0.90 = 0.072$.
   - Requires $1$ TLB lookup ($15\text{ ns}$), $2$ memory accesses to walk the $2$-level page table ($2 \times 100\text{ ns}$), and $1$ memory access to fetch the actual data ($100\text{ ns}$).
   - $T_{\text{miss, no-pf}} = 15 + (2 + 1) \times 100 = 315\text{ ns}$.
   - Contribution $= 0.072 \times 315 = 22.68\text{ ns}$.

3. **TLB miss with page fault:**
   - Probability $= 0.08 \times 0.10 = 0.008$.
   - Average total time per faulted access $= 0.70 \times 20{,}000 + 0.30 \times 35{,}000 = 14{,}000 + 10{,}500 = 24{,}500\text{ ns}$.
   - Contribution $= 0.008 \times 24{,}500 = 196.00\text{ ns}$.

Summing all three contributions:
$$\text{EMAT} = 105.80 + 22.68 + 196.00 = \mathbf{324.48\text{ ns}}$$
