---
title: "Operating Systems · Mock 04"
duration: 15
created: 2026-10-18
description: GATE-level OS mock (the OS questions of the former OS + DBMS + TOC Mock 03).
---

## Q1
type: MCQ
marks: 1
subject: os
topic: cpu-scheduling
answer: A

Consider four processes $P_1, P_2, P_3$, and $P_4$ with arrival times and CPU burst times given below:

| Process | Arrival Time (ms) | Burst Time (ms) |
| :--- | :--- | :--- |
| $P_1$ | 0 | 3 |
| $P_2$ | 1 | 6 |
| $P_3$ | 3 | 4 |
| $P_4$ | 5 | 2 |

The CPU scheduler uses the non-preemptive Highest Response Ratio Next (HRRN) scheduling algorithm, where the response ratio $RR$ of a process is defined as:

$$RR = \frac{W + S}{S} = 1 + \frac{W}{S}$$

where $W$ is the waiting time accumulated by the process so far, and $S$ is its CPU burst time. Ties in response ratio are broken in favor of the process with the smaller process ID.

The average turnaround time (in ms) of the four processes is:

(A) $7.25\text{ ms}$
(B) $8.00\text{ ms}$
(C) $6.75\text{ ms}$
(D) $7.50\text{ ms}$

### Solution
Let us trace the execution of the processes under the non-preemptive Highest Response Ratio Next (HRRN) policy:

- **At time $t = 0\text{ ms}$:**
  - Only process $P_1$ has arrived in the ready queue.
  - $P_1$ is scheduled and runs non-preemptively from $t = 0$ to $t = 3\text{ ms}$.
  - $P_1$ completes at $t = 3\text{ ms}$.

- **At time $t = 3\text{ ms}$:**
  - The processes present in the ready queue are $P_2$ (arrived at $t = 1$) and $P_3$ (arrived at $t = 3$). ($P_4$ arrives at $t = 5$).
  - Calculate response ratios at $t = 3\text{ ms}$:
    - For $P_2$: Waiting time $W = 3 - 1 = 2\text{ ms}$, burst $S = 6\text{ ms}$.
      $$RR(P_2) = \frac{2 + 6}{6} = \frac{8}{6} \approx 1.333$$
    - For $P_3$: Waiting time $W = 3 - 3 = 0\text{ ms}$, burst $S = 4\text{ ms}$.
      $$RR(P_3) = \frac{0 + 4}{4} = \frac{4}{4} = 1.000$$
  - Since $RR(P_2) > RR(P_3)$, process $P_2$ is selected.
  - $P_2$ executes non-preemptively from $t = 3$ to $t = 3 + 6 = 9\text{ ms}$.
  - $P_2$ completes at $t = 9\text{ ms}$.

- **At time $t = 9\text{ ms}$:**
  - Both remaining processes $P_3$ and $P_4$ are now in the ready queue.
  - Calculate response ratios at $t = 9\text{ ms}$:
    - For $P_3$: Waiting time $W = 9 - 3 = 6\text{ ms}$, burst $S = 4\text{ ms}$.
      $$RR(P_3) = \frac{6 + 4}{4} = \frac{10}{4} = 2.50$$
    - For $P_4$: Waiting time $W = 9 - 5 = 4\text{ ms}$, burst $S = 2\text{ ms}$.
      $$RR(P_4) = \frac{4 + 2}{2} = \frac{6}{2} = 3.00$$
  - Since $RR(P_4) > RR(P_3)$ ($3.00 > 2.50$), process $P_4$ is selected.
  - $P_4$ executes non-preemptively from $t = 9$ to $t = 9 + 2 = 11\text{ ms}$.
  - $P_4$ completes at $t = 11\text{ ms}$.

- **At time $t = 11\text{ ms}$:**
  - Only $P_3$ remains.
  - $P_3$ executes from $t = 11$ to $t = 11 + 4 = 15\text{ ms}$.
  - $P_3$ completes at $t = 15\text{ ms}$.

**Turnaround Time Calculation ($\text{TAT} = \text{Completion Time} - \text{Arrival Time}$):**
- $P_1: \text{TAT} = 3 - 0 = 3\text{ ms}$
- $P_2: \text{TAT} = 9 - 1 = 8\text{ ms}$
- $P_3: \text{TAT} = 15 - 3 = 12\text{ ms}$
- $P_4: \text{TAT} = 11 - 5 = 6\text{ ms}$

$$\text{Sum of Turnaround Times} = 3 + 8 + 12 + 6 = 29\text{ ms}$$
$$\text{Average Turnaround Time} = \frac{29}{4} = 7.25\text{ ms}$$

*(Common GATE Trap: Scheduling $P_3$ before $P_4$ at $t = 9$ based on arrival order or mistaken response ratio gives an average TAT of $7.75\text{ ms}$. Also, confusing waiting time with turnaround time: sum of waiting times is $0 + 2 + 8 + 4 = 14\text{ ms}$, giving average waiting time $3.5\text{ ms}$).*

Hence, (A) is the correct option.

## Q2
type: NAT
marks: 1
subject: os
topic: concurrency-synchronization
answer: 10

In an operating system, a counting semaphore $S$ is implemented using standard Dijkstra semantics, where a negative semaphore value indicates that processes are waiting in the semaphore queue:
- A `wait(S)` operation decrements the semaphore value by 1; if the resulting value is negative, the calling process is blocked.
- A `signal(S)` operation increments the semaphore value by 1; if the value remains less than or equal to 0, one blocked process is awakened.

The semaphore $S$ is initialized to 8. A set of concurrent processes perform a total of 23 `wait` operations and $k$ `signal` operations on $S$. If exactly 5 processes are currently blocked in the waiting queue of $S$, the value of $k$ is ______.

### Solution
Let us trace the counting semaphore value according to the standard definition:

1. **Semaphore definition:**
   Let the initial value of the semaphore be $S_0 = 8$.
   - Each completed or attempted `wait(S)` operation decrements the semaphore counter by 1.
   - Each `signal(S)` operation increments the semaphore counter by 1.

2. **Semaphore value in terms of blocked processes:**
   Under standard counting semaphore semantics:
   - When the semaphore value is non-negative ($S \ge 0$), it represents the number of available resource units, and 0 processes are blocked.
   - When the semaphore value is negative ($S < 0$), its absolute value $|S|$ represents the exact number of processes currently blocked in the waiting queue.
   Since exactly 5 processes are currently blocked, the current value of semaphore $S$ must be:
   $$S = -5$$

3. **Setting up the equation:**
   $$\text{Current Value} = S_0 - (\text{Number of wait operations}) + (\text{Number of signal operations})$$
   $$-5 = 8 - 23 + k$$
   $$-5 = -15 + k$$
   $$k = -5 + 15 = 10$$

4. **Verification:**
   - Initial value $= 8$.
   - The first 8 `wait` operations reduce $S$ to 0 (0 processes blocked).
   - The next 15 `wait` operations decrement $S$ from 0 down to $-15$ (15 processes blocked).
   - Then, 10 `signal` operations increment $S$ from $-15$ up to $-5$, awakening 10 of the blocked processes.
   - Exactly $15 - 10 = 5$ processes remain blocked in the queue, and $S = -5$.

Hence, the value of $k$ is 10.

## Q3
type: MCQ
marks: 2
subject: os
topic: deadlock
answer: A

Consider a system consisting of five processes $\{P_0, P_1, P_2, P_3, P_4\}$ and three resource types $\{A, B, C\}$. The total system resources are $(10, 5, 7)$ for $(A, B, C)$, respectively.

At the current time, the resource allocation state is given by:

$$\text{Allocation} = \begin{pmatrix} & A & B & C \\ P_0 & 0 & 1 & 0 \\ P_1 & 2 & 0 & 0 \\ P_2 & 3 & 0 & 2 \\ P_3 & 2 & 1 & 1 \\ P_4 & 0 & 0 & 2 \end{pmatrix}, \quad \text{Max} = \begin{pmatrix} & A & B & C \\ P_0 & 7 & 5 & 3 \\ P_1 & 3 & 2 & 2 \\ P_2 & 9 & 0 & 2 \\ P_3 & 2 & 2 & 2 \\ P_4 & 4 & 3 & 3 \end{pmatrix}$$

Consider two independent resource requests that might arrive in this state:
- $R_1$: Process $P_1$ requests $(1, 0, 2)$
- $R_2$: Process $P_4$ requests $(3, 3, 0)$

Which of the following statements is TRUE regarding whether these requests can be granted immediately by the operating system using the Banker's Algorithm?

(A) Only $R_1$ can be granted immediately
(B) Only $R_2$ can be granted immediately
(C) Both $R_1$ and $R_2$ can be granted immediately
(D) Neither $R_1$ nor $R_2$ can be granted immediately

### Solution
Let us first evaluate the Available resource vector and the Need matrix in the initial state:

1. **Total Allocated Resources:**
   - $A: 0 + 2 + 3 + 2 + 0 = 7$
   - $B: 1 + 0 + 0 + 1 + 0 = 2$
   - $C: 0 + 0 + 2 + 1 + 2 = 5$
   - $\text{Total Allocated} = (7, 2, 5)$

2. **Current Available Vector:**
   $$\text{Available} = \text{Total} - \text{Allocated} = (10 - 7, \; 5 - 2, \; 7 - 5) = (3, 3, 2)$$

3. **Need Matrix ($\text{Need} = \text{Max} - \text{Allocation}$):**
   - $P_0: (7-0, 5-1, 3-0) = (7, 4, 3)$
   - $P_1: (3-2, 2-0, 2-0) = (1, 2, 2)$
   - $P_2: (9-3, 0-0, 2-2) = (6, 0, 0)$
   - $P_3: (2-2, 2-1, 2-1) = (0, 1, 1)$
   - $P_4: (4-0, 3-0, 3-2) = (4, 3, 1)$

---

### Evaluating Request $R_1$: $P_1$ requests $(1, 0, 2)$
1. **Check Condition 1 ($\text{Request}_1 \le \text{Need}_1$):**
   $(1, 0, 2) \le (1, 2, 2) \implies$ TRUE.
2. **Check Condition 2 ($\text{Request}_1 \le \text{Available}$):**
   $(1, 0, 2) \le (3, 3, 2) \implies$ TRUE ($1 \le 3, 0 \le 3, 2 \le 2$).
3. **Pretend to allocate resources to $P_1$:**
   $$\text{Available}' = (3, 3, 2) - (1, 0, 2) = (2, 3, 0)$$
   $$\text{Allocation}_1' = (2, 0, 0) + (1, 0, 2) = (3, 0, 2)$$
   $$\text{Need}_1' = (1, 2, 2) - (1, 0, 2) = (0, 2, 0)$$
4. **Safety Check on the tentative state with $\text{Available}' = (2, 3, 0)$:**
   - For $P_1$: $\text{Need}_1' = (0, 2, 0) \le (2, 3, 0)$.
     $P_1$ can complete! Upon completion, it releases $\text{Allocation}_1' = (3, 0, 2)$:
     $$\text{Available}'' = (2, 3, 0) + (3, 0, 2) = (5, 3, 2)$$
   - For $P_3$: $\text{Need}_3 = (0, 1, 1) \le (5, 3, 2)$.
     $P_3$ can complete! Upon completion, it releases $\text{Allocation}_3 = (2, 1, 1)$:
     $$\text{Available}''' = (5, 3, 2) + (2, 1, 1) = (7, 4, 3)$$
   - For $P_0$: $\text{Need}_0 = (7, 4, 3) \le (7, 4, 3)$.
     $P_0$ can complete! Upon completion, it releases $(0, 1, 0) \implies \text{Available} = (7, 5, 3)$.
   - For $P_2$: $\text{Need}_2 = (6, 0, 0) \le (7, 5, 3)$.
     $P_2$ can complete!
   - For $P_4$: $\text{Need}_4 = (4, 3, 1) \le (10, 5, 5)$.
     $P_4$ can complete!
   Since a valid safe sequence $\langle P_1, P_3, P_0, P_2, P_4 \rangle$ exists, the state is SAFE.
   Therefore, **$R_1$ can be granted immediately**.

---

### Evaluating Request $R_2$: $P_4$ requests $(3, 3, 0)$
1. **Check Condition 1 ($\text{Request}_4 \le \text{Need}_4$):**
   $(3, 3, 0) \le (4, 3, 1) \implies$ TRUE.
2. **Check Condition 2 ($\text{Request}_4 \le \text{Available}$):**
   $(3, 3, 0) \le (3, 3, 2) \implies$ TRUE ($3 \le 3, 3 \le 3, 0 \le 2$).
3. **Pretend to allocate resources to $P_4$:**
   $$\text{Available}' = (3, 3, 2) - (3, 3, 0) = (0, 0, 2)$$
   $$\text{Allocation}_4' = (0, 0, 2) + (3, 3, 0) = (3, 3, 2)$$
   $$\text{Need}_4' = (4, 3, 1) - (3, 3, 0) = (1, 0, 1)$$
4. **Safety Check on the tentative state with $\text{Available}' = (0, 0, 2)$:**
   Compare the Needs of all processes with $(0, 0, 2)$:
   - $P_0: (7, 4, 3) \not\le (0, 0, 2)$ ($7 > 0$)
   - $P_1: (1, 2, 2) \not\le (0, 0, 2)$ ($1 > 0$)
   - $P_2: (6, 0, 0) \not\le (0, 0, 2)$ ($6 > 0$)
   - $P_3: (0, 1, 1) \not\le (0, 0, 2)$ ($1 > 0$ for resource $B$)
   - $P_4: \text{Need}_4' = (1, 0, 1) \not\le (0, 0, 2)$ ($1 > 0$ for resource $A$)
   No process can satisfy its remaining need. The system enters an UNSAFE state.
   Therefore, **$R_2$ CANNOT be granted immediately**; $P_4$ must wait.

Hence, (A) is the correct option.

## Q4
type: MSQ
marks: 2
subject: os
topic: virtual-memory
answer: A, B, C

Which of the following statements regarding virtual memory management and page replacement algorithms is/are TRUE?

(A) The Least Recently Used (LRU) and Optimal (OPT) page replacement algorithms belong to the class of stack algorithms and therefore can never suffer from Belady's anomaly.
(B) In the Clock (Second Chance) page replacement algorithm, if all resident frames have their reference bits set to 1 when a page fault occurs, the algorithm will clear the reference bits of all frames to 0 and select the frame where the clock hand was initially pointing.
(C) Thrashing occurs when the sum of the working-set sizes of all active processes exceeds the total number of available physical page frames.
(D) In a virtual memory system implementing local page replacement, a process undergoing thrashing can directly degrade the performance of other unrelated processes by stealing their page frames.

### Solution
Let us evaluate each statement:

- **Statement (A) is TRUE:**
  A page replacement algorithm is classified as a *stack algorithm* if the set of pages resident in memory with $n$ frames at any time $t$ is always a strict subset of the pages that would be resident in memory with $n + 1$ frames:
  $$M(t, n) \subseteq M(t, n+1)$$
  Both LRU (which tracks recency of reference) and Optimal (which tracks future references) satisfy this inclusion property. Because every page hit in an $n$-frame system is guaranteed to also be a hit in an $(n+1)$-frame system, stack algorithms can **never suffer from Belady's anomaly**.

- **Statement (B) is TRUE:**
  In the Clock (Second Chance) algorithm:
  - The clock hand inspects candidate pages in circular order.
  - If a page has reference bit $= 0$, it is selected immediately as the victim page.
  - If a page has reference bit $= 1$, the reference bit is reset to $0$, the page is given a second chance, and the hand advances to the next frame.
  - If ALL resident frames currently have their reference bit set to $1$, the clock hand completes a full $360^\circ$ revolution, setting every frame's reference bit to $0$. Upon returning to the frame where it started, it finds that frame with reference bit $= 0$ and selects it for replacement. (In this situation, the algorithm degenerates to standard FIFO).

- **Statement (C) is TRUE:**
  According to Peter Denning's Working Set Model:
  - Let $WSS_i$ denote the working-set size (the number of distinct pages referenced in the most recent time window $\Delta$) of process $P_i$.
  - The total system demand for frames is $D = \sum WSS_i$.
  - If $D > \text{Total Available Physical Frames}$, processes cannot hold their working sets in memory simultaneously. Processes constantly page fault, waiting on disk I/O, CPU utilization plummets, and the system spends more time paging than executing useful work. This condition is the precise definition of **thrashing**.

- **Statement (D) is FALSE:**
  In **local page replacement**, each process is allocated a fixed or dynamically adjusted quota of frames, and when a page fault occurs, the victim page must be chosen exclusively from among that process's own allocated frames. Thus, if a process begins to thrash, it cannot steal frames from other processes; the thrashing is strictly contained within that process and does not spread to others. It is **global page replacement** that allows processes to steal frames from one another, enabling one thrashing process to induce thrashing across the entire system.

Hence, statements A, B, and C are TRUE.

## Q5
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 19

Consider a computing system with a 48-bit virtual address space and a page size of $4\text{ KB}$ ($4096\text{ bytes}$). The system implements a multi-level hierarchical paging scheme where:
- Each page table at every level must occupy EXACTLY one physical frame ($4\text{ KB}$).
- Each Page Table Entry (PTE) at every level is 4 bytes.

A process allocates a single contiguous virtual memory region of size $64\text{ MB}$ starting at a virtual address that is an exact multiple of $64\text{ MB}$.

The MINIMUM total number of page table pages (frames) required to map this process across all levels of the page table hierarchy is ______.

### Solution
Let us analyze the structure of the multi-level page table hierarchy:

1. **Virtual Address breakdown:**
   - Virtual Address space $= 48\text{ bits}$.
   - Page size $= 4\text{ KB} = 2^{12}\text{ bytes} \implies$ Offset $= 12\text{ bits}$.
   - Total bits for Virtual Page Number (VPN) $= 48 - 12 = 36\text{ bits}$.

2. **Capacity of each Page Table page:**
   - Size of one page table page $= 4\text{ KB} = 2^{12}\text{ bytes}$.
   - Size of each PTE $= 4\text{ bytes} = 2^2\text{ bytes}$.
   - Number of PTEs per page table:
     $$\text{PTEs per page} = \frac{2^{12}\text{ bytes}}{2^2\text{ bytes}} = 2^{10} = 1024\text{ entries}$$
   - Therefore, each indexing level can decode up to $\log_2(1024) = 10\text{ bits}$ of the virtual address.

3. **Number of levels in the hierarchy:**
   - Total VPN bits $= 36\text{ bits}$.
   - Since each intermediate level handles 10 bits:
     - Level 4 (Leaf page table): 10 bits
     - Level 3: 10 bits
     - Level 2: 10 bits
     - Level 1 (Root page table): $36 - (3 \times 10) = 6\text{ bits}$ (handles $2^6 = 64$ entries $\le 1024$).
   - A 4-level paging hierarchy is required.

4. **Page Table pages required for the 64 MB process:**
   - Size of process $= 64\text{ MB} = 2^{26}\text{ bytes}$.
   - Number of data pages required:
     $$\text{Pages} = \frac{64\text{ MB}}{4\text{ KB}} = \frac{2^{26}}{2^{12}} = 2^{14} = 16384\text{ pages}$$

   Now trace the page table frames required at each level:
   - **Level 4 (Leaf page tables):**
     - Each Level 4 page table holds $1024 = 2^{10}$ entries, covering $1024 \times 4\text{ KB} = 4\text{ MB}$ of virtual memory.
     - To map $16384$ contiguous pages:
       $$\text{Level-4 page tables} = \frac{16384}{1024} = 16\text{ pages}$$
   - **Level 3 (Points to Level-4 page tables):**
     - There are 16 Level-4 page tables to be referenced.
     - One Level-3 page table can hold up to 1024 pointers (covering $1024 \times 4\text{ MB} = 4\text{ GB}$).
     - Because the process memory is contiguous and aligned to a $64\text{ MB}$ boundary, all 16 entries fall into the same Level-3 table.
     - Level-3 page tables required $= 1\text{ page}$.
   - **Level 2 (Points to Level-3 page tables):**
     - There is 1 Level-3 page table to reference.
     - Level-2 page tables required $= 1\text{ page}$.
   - **Level 1 (Root page table):**
     - The top-level root page table always exists.
     - Level-1 page tables required $= 1\text{ page}$.

5. **Total Page Table pages:**
   $$\text{Total} = \text{Level 1} + \text{Level 2} + \text{Level 3} + \text{Level 4} = 1 + 1 + 1 + 16 = 19\text{ pages}$$

Hence, the answer is 19.
