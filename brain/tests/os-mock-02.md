---
title: Operating Systems · Full Mock 02
duration: 140
created: 2026-12-17
description: 50 GATE-level OS questions (22×1-mark + 28×2-mark = 78 marks; 26 MCQ, 8 MSQ, 16 NAT) covering Processes & Threads, CPU Scheduling, Concurrency & Synchronization, Deadlock, Memory Management, and Virtual Memory (excluding File Systems & Disk I/O).
---

## Q1
type: MCQ
marks: 1
subject: os
topic: processes-threads
answer: B
difficulty: easy

Consider the 5-state process lifecycle (`New`, `Ready`, `Running`, `Waiting`, `Terminated`) in a **non-preemptive** uniprocessor operating system. Which one of the following state transitions **CANNOT** occur in such an OS?

(A) `Waiting` $\to$ `Ready`
(B) `Running` $\to$ `Ready`
(C) `Running` $\to$ `Waiting`
(D) `Ready` $\to$ `Running`

### Solution
In a **non-preemptive** OS, once a process is dispatched to the CPU (`Ready` $\to$ `Running`), it retains the CPU until it voluntarily yields by blocking on an I/O/event (`Running` $\to$ `Waiting`) or terminating (`Running` $\to$ `Terminated`).

- **(A) Occurs:** When an I/O operation or event completes, a `Waiting` process moves to `Ready`.
- **(B) CANNOT occur:** `Running` $\to$ `Ready` represents involuntary preemption (e.g., timer quantum expiry or higher-priority arrival), which does not happen in a non-preemptive OS.
- **(C) Occurs:** A running process voluntarily waits for I/O or a synchronization event.
- **(D) Occurs:** The short-term scheduler dispatches a `Ready` process onto the idle CPU.

## Q2
type: MSQ
marks: 1
subject: os
topic: processes-threads
answer: A, C, D
difficulty: medium

Which of the following statements regarding kernel mode, traps, library functions, and POSIX signals is/are **TRUE**?

(A) Calling `getpid()` or `write()` requires crossing into kernel mode via a software trap, whereas `strcpy()` executes entirely in user mode.
(B) Installing a custom signal handler via `signal(SIGINT, handler)` prevents the OS kernel from ever interrupting the process on `Ctrl-C`.
(C) A hardware interrupt (such as a disk completion IRQ) causes the CPU to finish its current machine instruction, save the interrupted context, and jump through the interrupt vector table in kernel mode.
(D) Switching between two user processes incurs more overhead than switching between user mode and kernel mode within the same process, because a process switch must also switch memory address-space state (such as PTBR/TLB).

### Solution
- **(A) TRUE:** `getpid()` and `write()` are system calls that trap into the kernel (`strlen()`/`strcpy()` operate purely on user virtual memory).
- **(B) FALSE:** Registering a custom handler only replaces the default action for `SIGINT`; the kernel still interrupts the process and invokes `handler` in user mode when `SIGINT` arrives (and note `SIGKILL`/`SIGSTOP` cannot even be caught or ignored).
- **(C) TRUE:** This is the standard hardware interrupt sequence (finish current instruction, save PC/PSW, switch to kernel mode, vector to ISR).
- **(D) TRUE:** A mode switch keeps the same process address space, whereas a process context switch saves/restores the PCB and switches page tables (often invalidating/tagging TLB entries).

## Q3
type: NAT
marks: 1
subject: os
topic: processes-threads
answer: 6
difficulty: easy

A single-threaded process executes the following C code fragment in a multiprogramming OS (assume `read()` and `write()` are unbuffered blocking system calls that always block the process in the `Waiting` queue until completion, triggering a context switch, and return the process to the `Ready` queue once I/O completes):

```c
int sum = 0, buf[4];
read(fd, buf, sizeof(buf));
for (int i = 1; i <= 10; i++) {
    sum += i;
    if (i % 3 == 0) {
        write(1, &sum, sizeof(sum));
    }
}
```

Additionally, suppose the OS scheduler's hardware timer preempts this process **exactly twice** during pure CPU computation (moving it directly from `Running` to `Ready`).

Excluding the very first time the process enters the `Ready` queue upon creation, how many times does this process enter the `Ready` queue during its lifetime?

### Solution
Count every event that places the process back into the `Ready` queue after it starts executing:

1. **Blocking I/O completions (`Waiting` $\to$ `Ready`):**
   - `read(fd, buf, ...)` executes $1$ time before the loop $\implies 1$ entry into `Ready`.
   - Inside `for (int i = 1; i <= 10; i++)`, `i % 3 == 0` holds for $i \in \{3, 6, 9\}$, so `write(...)` executes $3$ times $\implies 3$ entries into `Ready`.
2. **Timer preemptions (`Running` $\to$ `Ready`):**
   - Given as $2$ times $\implies 2$ entries into `Ready`.

$$\text{Total entries into Ready queue} = 1 + 3 + 2 = \mathbf{6}$$

## Q4
type: MSQ
marks: 2
subject: os
topic: processes-threads
answer: A, B, D
difficulty: medium

A multithreaded server process is implemented using **pure user-level threads (many-to-one model)** on a 4-core machine, and later ported to **kernel-level threads (one-to-one model)** on the same hardware. Which of the following statements is/are **TRUE**?

(A) Under the pure user-level thread model, if one thread executes a blocking `read()` system call on a socket, all other threads in the same process are blocked until that `read()` completes.
(B) Under the pure user-level thread model, multiple threads of the same process cannot execute simultaneously across the 4 CPU cores.
(C) Switching between two kernel-level threads of the same process requires flushing the entire TLB (on a non-ASID CPU) and saving a separate heap per thread.
(D) Under both thread models, threads belonging to the same process share global variables and open file descriptors, while each thread maintains its own register set and call stack.

### Solution
- **(A) TRUE:** In the many-to-one model, the OS kernel knows only one schedulable entity (the process); when that kernel entity blocks on `read()`, the entire process is moved to `Waiting`.
- **(B) TRUE:** Since the kernel schedules only one kernel thread for the process, only one core can run that process at a time.
- **(C) FALSE:** Threads of the **same** process share the same address space (page table) and the same heap. Switching between them does **not** switch PTBR or flush the TLB.
- **(D) TRUE:** Shared address space (code, global data, heap, open files) and private execution context (PC, registers, stack) hold for both user-level and kernel-level threads.

## Q5
type: NAT
marks: 2
subject: os
topic: processes-threads
answer: 10
difficulty: hard
pyq: 2024s1-47

Consider the following C snippet using `fork()` and `wait()` (assume every `fork()` succeeds and standard output is unbuffered):

```c
int n = 3;
while (n > 0) {
    if (fork() == 0) {
        printf("*");
    } else {
        wait(NULL);
        printf("*");
        if (n == 2) break;
    }
    n--;
}
```

How many asterisks (`*`) are printed in total across all processes?

### Solution
Track how many processes enter each value of `n`, and how many `*` are printed at each step:

1. **`n = 3` ($1$ process $P_0$):**
   - `fork()` creates child $C_1$.
   - $C_1$ prints `*` and decrements `n` to `2` ($1$ print, continues).
   - $P_0$ waits for $C_1$, prints `*`, skips `if (n == 2)`, and decrements `n` to `2` ($1$ print, continues).
   - Total printed at `n = 3`: **$2$**. Processes entering `n = 2`: **$2$** ($P_0, C_1$).

2. **`n = 2` ($2$ processes):**
   - Each of the $2$ processes forks a child ($2$ parents + $2$ children).
   - Both children print `*` and decrement `n` to `1` ($2$ prints, both continue).
   - Both parents print `*`, see `n == 2`, and execute `break` ($2$ prints, **both exit the loop**!).
   - Total printed at `n = 2`: **$4$**. Processes entering `n = 1`: **$2$**.

3. **`n = 1` ($2$ processes):**
   - Each of the $2$ processes forks a child ($2$ parents + $2$ children).
   - Both children print `*` and decrement `n` to `0` ($2$ prints, exit loop).
   - Both parents wait, print `*`, see `n != 2`, and decrement `n` to `0` ($2$ prints, exit loop).
   - Total printed at `n = 1`: **$4$**.

$$\text{Total asterisks printed} = 2 + 4 + 4 = \mathbf{10}$$

## Q6
type: MCQ
marks: 2
subject: os
topic: processes-threads
answer: C
difficulty: easy

Consider the following C program run on a 64-bit Linux system with virtual memory (assume `fork()` succeeds):

```c
#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>

int g = 10;

int main() {
    int x = 5;
    pid_t pid = fork();
    if (pid == 0) {
        g += 20;
        x += 10;
    } else {
        wait(NULL);
        g += 5;
    }
    printf("%d,%d ", g, x);
    return 0;
}
```

Which one of the following outputs is printed?

(A) `30,15 35,15 `
(B) `30,15 35,5 `
(C) `30,15 15,5 `
(D) `15,5 30,15 `

### Solution
1. When `fork()` creates the child, the child gets a **separate virtual address space** (copy-on-write physical pages) initialized with copies of `g = 10` and `x = 5`.
2. Notice the parent calls `wait(NULL)` before modifying `g` or printing, so the child **always finishes and prints first**:
   - **Child (`pid == 0`):** updates its own `g = 10 + 20 = 30` and `x = 5 + 10 = 15`, printing **`30,15 `**.
3. Once the child terminates, `wait(NULL)` returns in the parent:
   - **Parent (`pid > 0`):** its private copies are untouched (`g = 10, x = 5`), then `g += 5` makes `g = 15`, printing **`15,5 `**.

Thus the guaranteed output is **`30,15 15,5 `**.

- **Why (A) and (B) are wrong:** Assume `g` (or both `g` and `x`) is shared in physical memory between parent and child, like threads.
- **Why (D) is wrong:** Ignores `wait(NULL)` forcing the child to print before the parent.

## Q7
type: MCQ
marks: 1
subject: os
topic: cpu-scheduling
answer: D
difficulty: easy

Which one of the following statements about CPU scheduling policies is **FALSE**?

(A) Under First-Come First-Served (FCFS) scheduling, several short I/O-bound processes waiting behind one long CPU-bound process causes the convoy effect, reducing both CPU and I/O device utilization.
(B) Aging prevents starvation in static-priority scheduling by gradually increasing the priority of processes that wait in the ready queue for a long time.
(C) A running process must always relinquish the CPU when it terminates or executes a blocking I/O request, even in a non-preemptive scheduler.
(D) Shortest Remaining Time First (SRTF) can never cause starvation because every newly arriving process eventually completes in finite time.

### Solution
- **(A) TRUE:** This is the textbook convoy effect under non-preemptive FCFS.
- **(B) TRUE:** Aging guarantees that any waiting process's priority eventually exceeds all newly arriving jobs.
- **(C) TRUE:** Termination and blocking on I/O/wait are voluntary CPU releases that occur in both preemptive and non-preemptive schedulers.
- **(D) FALSE:** Under SRTF, a continuous stream of short jobs arriving with burst times shorter than a long process's remaining time will keep preempting or bypassing the long process, causing **starvation**.

## Q8
type: MCQ
marks: 1
subject: os
topic: cpu-scheduling
answer: A
difficulty: easy

Four processes $P_1, P_2, P_3, P_4$ arrive on a single CPU as shown below (ignore context-switch overhead):

| Process | Arrival Time (ms) | CPU Burst (ms) |
| :--- | :--- | :--- |
| $P_1$ | $0$ | $6$ |
| $P_2$ | $2$ | $2$ |
| $P_3$ | $7$ | $4$ |
| $P_4$ | $8$ | $1$ |

Let $W_{\text{FCFS}}$ and $W_{\text{SJF}}$ be the average waiting times (in ms) under **FCFS** and **non-preemptive SJF**, respectively. What is $W_{\text{FCFS}} - W_{\text{SJF}}$?

(A) $0.75$
(B) $0.00$
(C) $1.00$
(D) $1.25$

### Solution
1. **FCFS schedule:**
   - $P_1$: $[0, 6]$ (WT $= 0$)
   - $P_2$: $[6, 8]$ (WT $= 6 - 2 = 4$)
   - $P_3$: $[8, 12]$ (WT $= 8 - 7 = 1$)
   - $P_4$: $[12, 13]$ (WT $= 12 - 8 = 4$)
   - $W_{\text{FCFS}} = \frac{0 + 4 + 1 + 4}{4} = \frac{9}{4} = 2.25\text{ ms}$.

2. **Non-preemptive SJF schedule:**
   - $t = 0$: only $P_1$ has arrived $\to$ runs $[0, 6]$ (WT $= 0$).
   - $t = 6$: only $P_2$ has arrived ($P_3, P_4$ arrive at $7, 8$!) $\to$ $P_2$ runs $[6, 8]$ (WT $= 6 - 2 = 4$).
   - $t = 8$: both $P_3$ ($4$) and $P_4$ ($1$) have arrived $\to$ $P_4$ runs $[8, 9]$ (WT $= 8 - 8 = 0$), then $P_3$ runs $[9, 13]$ (WT $= 9 - 7 = 2$).
   - $W_{\text{SJF}} = \frac{0 + 4 + 0 + 2}{4} = \frac{6}{4} = 1.50\text{ ms}$.

$$W_{\text{FCFS}} - W_{\text{SJF}} = 2.25 - 1.50 = \mathbf{0.75}$$

- **Why (B) is wrong:** Fails to notice $P_4$ arrives at $t = 8$ before $P_3$ runs under SJF (leaving both schedules identical).
- **Why (C) and (D) are wrong:** Miscompute waiting times by forgetting to subtract arrival times or failing to respect non-preemption of $P_1$ at $t=2$.

## Q9
type: NAT
marks: 1
subject: os
topic: cpu-scheduling
answer: 7
difficulty: medium

Four processes arrive on a uniprocessor system using **Round Robin (RR)** scheduling with time quantum $q = 2\text{ ms}$:

| Process | Arrival Time (ms) | CPU Burst (ms) |
| :--- | :--- | :--- |
| $P_1$ | $0$ | $6$ |
| $P_2$ | $1$ | $4$ |
| $P_3$ | $3$ | $5$ |
| $P_4$ | $5$ | $2$ |

Whenever a new process arrives at the exact instant a running process's quantum expires, the **newly arrived process is placed in the ready queue before the preempted process**.

Count the total number of **context switches** between distinct processes during the execution of all four processes (do **not** count the initial dispatch of $P_1$ at $t = 0$ or the final termination at completion).

### Solution
Trace the ready queue and execution intervals:
1. $[0, 2]$: $P_1$ runs ($4$ left). $P_2$ arrives at $1$. At $t=2$, $P_1$ re-enqueues $\implies$ `[P2, P1]`.
2. $[2, 4]$: $P_2$ runs ($2$ left) (**Switch #1**: $P_1 \to P_2$). $P_3$ arrives at $3$. At $t=4$, $P_2$ re-enqueues $\implies$ `[P1, P3, P2]`.
3. $[4, 6]$: $P_1$ runs ($2$ left) (**Switch #2**: $P_2 \to P_1$). $P_4$ arrives at $5$. At $t=6$, $P_1$ re-enqueues $\implies$ `[P3, P2, P4, P1]`.
4. $[6, 8]$: $P_3$ runs ($3$ left) (**Switch #3**: $P_1 \to P_3$). Queue $\implies$ `[P2, P4, P1, P3]`.
5. $[8, 10]$: $P_2$ runs ($0$ left, finishes) (**Switch #4**: $P_3 \to P_2$). Queue $\implies$ `[P4, P1, P3]`.
6. $[10, 12]$: $P_4$ runs ($0$ left, finishes) (**Switch #5**: $P_2 \to P_4$). Queue $\implies$ `[P1, P3]`.
7. $[12, 14]$: $P_1$ runs ($0$ left, finishes) (**Switch #6**: $P_4 \to P_1$). Queue $\implies$ `[P3]`.
8. $[14, 16]$: $P_3$ runs ($1$ left) (**Switch #7**: $P_1 \to P_3$). Since the ready queue is now empty, $P_3$ immediately continues for $[16, 17]$ without switching!

Total context switches $= \mathbf{7}$.

## Q10
type: MCQ
marks: 1
subject: os
topic: cpu-scheduling
answer: C
difficulty: medium

Five processes arrive on a single-core CPU and are scheduled using **Highest Response Ratio Next (HRRN)**, where response ratio $R = \frac{W + B}{B}$ ($W$ is waiting time so far, $B$ is CPU burst time):

| Process | Arrival Time (ms) | CPU Burst (ms) |
| :--- | :--- | :--- |
| $P_1$ | $0$ | $3$ |
| $P_2$ | $2$ | $6$ |
| $P_3$ | $4$ | $4$ |
| $P_4$ | $6$ | $5$ |
| $P_5$ | $8$ | $2$ |

Which one of the following gives the exact **order of execution** and the **average turnaround time** (in ms)?

(A) $P_1 \to P_2 \to P_3 \to P_4 \to P_5$, and $8.4$
(B) $P_1 \to P_2 \to P_5 \to P_3 \to P_4$, and $7.8$
(C) $P_1 \to P_2 \to P_3 \to P_5 \to P_4$, and $8.0$
(D) $P_1 \to P_2 \to P_3 \to P_5 \to P_4$, and $8.4$

### Solution
HRRN is non-preemptive:
1. **$t = 0$:** Only $P_1$ is ready $\to$ $P_1$ runs $[0, 3]$ ($\text{TAT} = 3 - 0 = 3$).
2. **$t = 3$:** Only $P_2$ has arrived $\to$ $P_2$ runs $[3, 9]$ ($\text{TAT} = 9 - 2 = 7$).
3. **$t = 9$:** $P_3, P_4, P_5$ are ready. Compute response ratios:
   - $P_3$: $\frac{(9 - 4) + 4}{4} = \frac{9}{4} = \mathbf{2.25}$
   - $P_4$: $\frac{(9 - 6) + 5}{5} = \frac{8}{5} = 1.60$
   - $P_5$: $\frac{(9 - 8) + 2}{2} = \frac{3}{2} = 1.50$
   $P_3$ has the highest ratio $\to$ $P_3$ runs $[9, 13]$ ($\text{TAT} = 13 - 4 = 9$).
4. **$t = 13$:** Compare $P_4$ and $P_5$:
   - $P_4$: $\frac{(13 - 6) + 5}{5} = \frac{12}{5} = 2.40$
   - $P_5$: $\frac{(13 - 8) + 2}{2} = \frac{7}{2} = \mathbf{3.50}$
   $P_5$ wins $\to$ $P_5$ runs $[13, 15]$ ($\text{TAT} = 15 - 8 = 7$).
5. **$t = 15$:** $P_4$ runs $[15, 20]$ ($\text{TAT} = 20 - 6 = 14$).

Order: **$P_1 \to P_2 \to P_3 \to P_5 \to P_4$**.
$$\text{Average TAT} = \frac{3 + 7 + 9 + 7 + 14}{5} = \frac{40}{5} = \mathbf{8.0\text{ ms}}$$

- **Why (A) is wrong:** Fails to recompute response ratios at $t = 13$ (keeps arrival order $P_4$ before $P_5$).
- **Why (B) is wrong:** Picks shortest burst $P_5$ at $t = 9$ instead of highest response ratio $P_3$.
- **Why (D) is wrong:** Arithmetic error when summing turnaround times ($42/5$ instead of $40/5$).

## Q11
type: NAT
marks: 2
subject: os
topic: cpu-scheduling
answer: 10.5
difficulty: hard
pyq: 2024s2-27

Four processes $P_1, P_2, P_3, P_4$ arrive on a single-processor system using **preemptive Longest Remaining Time First (LRTF)** scheduling (at every time unit, the ready process with the largest remaining burst time runs; ties in remaining burst time are broken in favor of the **smaller process ID**, e.g., $P_1$ beats $P_2$):

| Process | Arrival Time (ms) | CPU Burst (ms) |
| :--- | :--- | :--- |
| $P_1$ | $0$ | $4$ |
| $P_2$ | $1$ | $5$ |
| $P_3$ | $2$ | $6$ |
| $P_4$ | $3$ | $3$ |

Ignore context-switch overhead. What is the **average waiting time** (in **ms**, exact decimal) of the four processes?

### Solution
Trace millisecond by millisecond (choosing max remaining time, tie-broken by smallest ID):
- $[0, 1]$: $P_1(4)$ runs $\to P_1(3)$. At $t=1$, $P_2(5)$ arrives.
- $[1, 2]$: $P_2(5) > P_1(3) \implies P_2$ runs $\to P_2(4)$. At $t=2$, $P_3(6)$ arrives.
- $[2, 3]$: $P_3(6)$ beats $P_2(4), P_1(3) \implies P_3$ runs $\to P_3(5)$. At $t=3$, $P_4(3)$ arrives.
- $[3, 4]$: $P_3(5)$ beats $P_2(4), P_1(3), P_4(3) \implies P_3$ runs $\to P_3(4)$.
- $[4, 5]$: Tie at $4$ between $P_2(4)$ and $P_3(4)$ $\implies P_2$ wins! $P_2$ runs $\to P_2(3)$.
- $[5, 6]$: $P_3(4)$ beats $(3, 3, 3) \implies P_3$ runs $\to P_3(3)$.
- $[6, 10]$: All four have remaining time $3$ ($P_1:3, P_2:3, P_3:3, P_4:3$). Round-by-round tie-break by smallest ID decrements each by $1$ ($P_1$ at $6\text{--}7$, $P_2$ at $7\text{--}8$, $P_3$ at $8\text{--}9$, $P_4$ at $9\text{--}10$), leaving all four at remaining time $2$.
- $[10, 14]$: Again all four tie at $2$: $P_1$ ($10\text{--}11$), $P_2$ ($11\text{--}12$), $P_3$ ($12\text{--}13$), $P_4$ ($13\text{--}14$), leaving all four at remaining time $1$.
- $[14, 18]$: Finally all four tie at $1$:
  - $P_1$ finishes at **$15$**
  - $P_2$ finishes at **$16$**
  - $P_3$ finishes at **$17$**
  - $P_4$ finishes at **$18$**

Compute waiting times ($\text{WT} = \text{CT} - \text{AT} - \text{BT}$):
- $P_1$: $15 - 0 - 4 = 11$
- $P_2$: $16 - 1 - 5 = 10$
- $P_3$: $17 - 2 - 6 = 9$
- $P_4$: $18 - 3 - 3 = 12$

$$\text{Average Waiting Time} = \frac{11 + 10 + 9 + 12}{4} = \frac{42}{4} = \mathbf{10.5\text{ ms}}$$

## Q12
type: MCQ
marks: 2
subject: os
topic: cpu-scheduling
answer: B
difficulty: medium

Four processes arrive on a single-core CPU scheduled by **preemptive priority scheduling** (where a **smaller priority number indicates higher priority**; ties in priority are broken in favor of earlier arrival time):

| Process | Arrival Time (ms) | Burst Time (ms) | Priority |
| :--- | :--- | :--- | :--- |
| $P_1$ | $0$ | $5$ | $3$ |
| $P_2$ | $1$ | $4$ | $2$ |
| $P_3$ | $2$ | $2$ | $1$ |
| $P_4$ | $4$ | $3$ | $2$ |

Ignore context-switch overhead. What is the **average turnaround time** (in ms)?

(A) $6.75$
(B) $7.00$
(C) $7.25$
(D) $7.50$

### Solution
Trace the preemptive priority timeline:
1. $[0, 1]$: $P_1$ runs ($4$ left). At $t=1$, $P_2$ arrives with priority $2 < 3$ and preempts $P_1$.
2. $[1, 2]$: $P_2$ runs ($3$ left). At $t=2$, $P_3$ arrives with priority $1 < 2$ and preempts $P_2$.
3. $[2, 4]$: $P_3$ runs and **finishes at $4$** ($\text{TAT} = 4 - 2 = 2$).
4. $[4, 7]$: At $t=4$, ready processes are $P_1(\text{pr}=3)$, $P_2(\text{pr}=2, \text{AT}=1)$, and $P_4(\text{pr}=2, \text{AT}=4)$. Tie between $P_2$ and $P_4$ goes to earlier arrival $P_2$ $\to$ $P_2$ runs its remaining $3\text{ ms}$ and **finishes at $7$** ($\text{TAT} = 7 - 1 = 6$).
5. $[7, 10]$: $P_4(\text{pr}=2)$ beats $P_1(\text{pr}=3)$ $\to$ $P_4$ **finishes at $10$** ($\text{TAT} = 10 - 4 = 6$).
6. $[10, 14]$: $P_1$ runs its remaining $4\text{ ms}$ and **finishes at $14$** ($\text{TAT} = 14 - 0 = 14$).

$$\text{Average TAT} = \frac{14 + 6 + 2 + 6}{4} = \frac{28}{4} = \mathbf{7.00\text{ ms}}$$

- **Why (A) is wrong:** Breaks the tie at $t=4$ in favor of $P_4$ instead of $P_2$ (changing $P_2, P_4$ completion times).
- **Why (C) and (D) are wrong:** Fail to preempt $P_1$ at $t=1$ or $P_2$ at $t=2$.

## Q13
type: NAT
marks: 2
subject: os
topic: cpu-scheduling
answer: 11
difficulty: hard
pyq: 2015s1-46

A uniprocessor real-time system executes three periodic tasks $T_1, T_2, T_3$ using **preemptive Rate-Monotonic Scheduling** (the task with the shorter period receives strictly higher priority). Their periods and CPU execution times per instance are:

| Task | Period (ms) | Execution Time (ms) |
| :--- | :--- | :--- |
| $T_1$ | $4$ | $1$ |
| $T_2$ | $6$ | $2$ |
| $T_3$ | $18$ | $4$ |

All three tasks release their first instance simultaneously at $t = 0\text{ ms}$. At what time (in **ms**, from $t = 0$) does the **first instance of $T_3$ complete** its execution?

### Solution
Priority order (inverse of period): $T_1 > T_2 > T_3$.
Trace execution interval by interval from $t = 0$:
- $[0, 1]$: $T_1$ (release at $0$) runs ($1\text{ ms}$).
- $[1, 3]$: $T_2$ (release at $0$) runs ($2\text{ ms}$).
- $[3, 4]$: $T_3$ runs **$1\text{ ms}$** ($3\text{ ms}$ left).
- $[4, 5]$: $T_1$ releases its 2nd instance at $t = 4$, preempts $T_3$, runs $1\text{ ms}$.
- $[5, 6]$: $T_3$ runs **$1\text{ ms}$** ($2\text{ ms}$ left).
- $[6, 8]$: $T_2$ releases its 2nd instance at $t = 6$, preempts $T_3$, runs $2\text{ ms}$.
- $[8, 9]$: $T_1$ releases its 3rd instance at $t = 8$ (preempting $T_2$? No, $T_2$ just finished at $8$!), runs $1\text{ ms}$.
- $[9, 11]$: Neither $T_1$ (next at $12$) nor $T_2$ (next at $12$) has pending work. $T_3$ runs its remaining **$2\text{ ms}$** and completes at **$t = 11\text{ ms}$**.

*(Sanity check: in $[0, 11]$, $T_1$ ran $3$ times $= 3\text{ ms}$, $T_2$ ran $2$ times $= 4\text{ ms}$, $T_3$ ran $4\text{ ms}$; $3 + 4 + 4 = 11\text{ ms}$.)*

## Q14
type: NAT
marks: 2
subject: os
topic: cpu-scheduling
answer: 135
difficulty: medium

Two processes $A$ and $B$ both become ready at $t = 0\text{ ms}$ on a uniprocessor system. Each executes an initial CPU burst, blocks for I/O on its own independent I/O device (so I/O operations overlap without contention), and then runs a final CPU burst:

- Process $A$: $\text{CPU } 25\text{ ms} \to \text{I/O } 60\text{ ms} \to \text{CPU } 35\text{ ms}$
- Process $B$: $\text{CPU } 40\text{ ms} \to \text{I/O } 30\text{ ms} \to \text{CPU } 15\text{ ms}$

The CPU scheduler uses **preemptive Shortest Remaining Time First (SRTF)** based on each process's currently active CPU burst (ties are broken in favor of $A$, and context-switch overhead is negligible). At what time (in **ms**) does **process $A$ finish** execution?

### Solution
Trace the single CPU and independent I/O timelines:
1. **$t = 0$:** Ready queue has $A(25)$ and $B(40)$. Since $25 < 40$, $A$ runs $[0, 25]$, then enters I/O for $[25, 85]$.
2. **$t = 25$:** $B$ runs its first CPU burst $[25, 65]$, then enters I/O for $[65, 95]$.
3. **$[65, 85]$:** Both processes are in I/O, so the CPU is idle ($20\text{ ms}$).
4. **$t = 85$:** $A$ returns from I/O with its second CPU burst ($35\text{ ms}$) and runs $[85, 95]$ ($25\text{ ms}$ remaining).
5. **$t = 95$:** $B$ returns from I/O with its second CPU burst ($15\text{ ms}$). Since $15 < 25$, **$B$ preempts $A$**, runs $[95, 110]$, and terminates at $110$.
6. **$t = 110$:** $A$ resumes and runs its remaining $25\text{ ms}$ during $[110, 135]$, finishing at **$135\text{ ms}$**.

## Q15
type: MCQ
marks: 2
subject: os
topic: cpu-scheduling
answer: B
difficulty: hard
pyq: 2025s1-28

A computer has two identical processors $C_1$ and $C_2$. Five processes $P_1, P_2, P_3, P_4, P_5$ all arrive at $t = 0\text{ ms}$ with CPU bursts of $4, 7, 5, 6,$ and $3\text{ ms}$, respectively. Both processors use **non-preemptive priority scheduling**, with **different** priority orderings:
- $C_1$ prioritizes processes as $P_1 > P_2 > P_3 > P_4 > P_5$ (highest to lowest).
- $C_2$ prioritizes processes as $P_5 > P_4 > P_3 > P_2 > P_1$ (highest to lowest).

Whenever a processor becomes free, it immediately selects the highest-priority waiting process according to its own priority list (and a process runs on at most one processor). Ignore context-switch overhead. What is the **average waiting time** (in ms) of the five processes?

(A) $2.8$
(B) $3.2$
(C) $3.6$
(D) $4.0$

### Solution
Trace both processors from $t = 0$:
- **$t = 0$:** Both $C_1$ and $C_2$ are free.
  - $C_1$ selects its top priority $P_1$ ($4\text{ ms}$, runs $[0, 4]$, **WT $= 0$**).
  - $C_2$ selects its top priority $P_5$ ($3\text{ ms}$, runs $[0, 3]$, **WT $= 0$**).
  - Remaining ready processes: $\{P_2, P_3, P_4\}$.
- **$t = 3$:** $C_2$ finishes $P_5$. Among $\{P_2, P_3, P_4\}$, $C_2$'s highest priority is $P_4$ ($6\text{ ms}$, runs $[3, 9]$, **WT $= 3$**).
- **$t = 4$:** $C_1$ finishes $P_1$. Among $\{P_2, P_3\}$, $C_1$'s highest priority is $P_2$ ($7\text{ ms}$, runs $[4, 11]$, **WT $= 4$**).
- **$t = 9$:** $C_2$ finishes $P_4$. Only $P_3$ remains $\to C_2$ runs $P_3$ ($5\text{ ms}$, runs $[9, 14]$, **WT $= 9$**).

$$\text{Average Waiting Time} = \frac{0 + 0 + 3 + 4 + 9}{5} = \frac{16}{5} = \mathbf{3.2\text{ ms}}$$

- **Why (A), (C), and (D) are wrong:** Result from using $C_1$'s priority list on $C_2$ as well, or forgetting that $P_5$ finishes at $t = 3$ before $P_1$ finishes at $t = 4$.

## Q16
type: MSQ
marks: 2
subject: os
topic: cpu-scheduling
answer: A, B, D
difficulty: medium

A uniprocessor system schedules $n$ CPU-bound processes (each with arbitrarily large CPU burst) using **Round Robin** with time quantum $q$. Assume each context switch between processes takes a non-zero overhead time $s$ ($s \ll q$). Which of the following statements is/are **TRUE**?

(A) Ignoring arrival offsets, no ready process ever waits longer than $(n - 1)(q + s)$ time units between two consecutive turns on the CPU.
(B) As $q$ becomes extremely large (larger than every process's remaining burst), the number of context switches drops and Round Robin degenerates into FCFS.
(C) Decreasing $q$ strictly improves CPU efficiency (the fraction of time spent executing useful user instructions rather than context-switching).
(D) If $q = 9s$, the CPU overhead spent strictly on context switching when all $n$ processes repeatedly exhaust their full time quanta is $10\%$.

### Solution
- **(A) TRUE:** In the worst case, all other $n - 1$ processes each run a full quantum $q$ and incur a switch overhead $s$ before the given process's next turn: $(n - 1)(q + s)$.
- **(B) TRUE:** Every process finishes within its first slice without preemption, matching FCFS.
- **(C) FALSE:** Decreasing $q$ increases the frequency of context switches, **degrading** useful CPU efficiency: $\text{Efficiency} = \frac{q}{q + s}$ decreases as $q$ decreases.
- **(D) TRUE:** Out of every $q + s = 9s + s = 10s$ cycle, $s$ is context-switch overhead, so $\frac{s}{10s} = \mathbf{10\%}$.

## Q17
type: MCQ
marks: 1
subject: os
topic: concurrency-synchronization
answer: C
difficulty: easy

Consider the following proposed two-process software solution to the critical-section problem for processes $P_0$ and $P_1$ ($j = 1 - i$), using a shared array `boolean flag[2] = {false, false};`:

```c
// Entry section of Pi
flag[i] = true;
while (flag[j]) {
    // busy wait
}

// Critical Section

// Exit section of Pi
flag[i] = false;
```

Which one of the following statements is **TRUE** about this protocol?

(A) It violates Mutual Exclusion because both `flag[0]` and `flag[1]` can be `true` simultaneously.
(B) It satisfies Mutual Exclusion, Progress, and Bounded Waiting.
(C) It satisfies Mutual Exclusion, but can deadlock (violating Progress).
(D) It satisfies Mutual Exclusion and Progress, but violates Bounded Waiting.

### Solution
- **Mutual Exclusion holds:** For $P_i$ to enter its CS, it must first set `flag[i] = true` and then observe `flag[j] == false`. Both cannot simultaneously observe the other's flag as `false` after setting their own flag to `true`.
- **Progress is violated (Deadlock):** If $P_0$ sets `flag[0] = true` and is preempted before checking `while (flag[1])`, and then $P_1$ sets `flag[1] = true`, both processes now loop forever waiting for the other's flag to become `false` — a **deadlock** (violating Progress).

- **Why (A), (B), and (D) are wrong:** Both flags can be `true` simultaneously, yet neither can enter the CS (so Mutual Exclusion still holds, while Progress fails via deadlock).

## Q18
type: NAT
marks: 1
subject: os
topic: concurrency-synchronization
answer: 2
difficulty: easy

A counting semaphore $S$ is initialized to **$8$**. Over a period of time, the following sequence of operations is executed on $S$ (each `P` is `wait(S)` and each `V` is `signal(S)`):

$$12\text{ P}, \quad 7\text{ V}, \quad 9\text{ P}, \quad 8\text{ V}$$

Assuming no process ever times out and all blocked processes are eventually woken up by the `V` operations, what is the final value of $S$ after all operations complete?

### Solution
Each `P` (`wait`) decrements $S$ by $1$, and each `V` (`signal`) increments $S$ by $1$. Track the value sequentially (noting that negative values represent blocked processes waiting on $S$):
- Initial: $S = 8$
- After $12\text{ P}$: $8 - 12 = -4$ ($4$ processes blocked)
- After $7\text{ V}$: $-4 + 7 = +3$ (the $4$ blocked processes wake up, leaving $3$ permits)
- After $9\text{ P}$: $3 - 9 = -6$ ($6$ processes blocked)
- After $8\text{ V}$: $-6 + 8 = \mathbf{2}$

*(Note: $8 - 12 + 7 - 9 + 8 = 2 \ge 0$, so all blocked processes are woken up.)*

## Q19
type: MCQ
marks: 1
subject: os
topic: concurrency-synchronization
answer: D
difficulty: easy

Let `x` be a shared integer initialized to `10`. Two threads $T_1$ and $T_2$ execute concurrently without synchronization:
- $T_1$ executes `x = x + 5;`
- $T_2$ executes `x = x - 2;`

Each assignment executes as three atomic machine steps: `load x into local register`, `add/subtract in register`, and `store register to x`. Which one of the following final values of `x` is **IMPOSSIBLE**?

(A) `8`
(B) `13`
(C) `15`
(D) `17`

### Solution
Let us check all reachable outcomes from `x = 10`:
- **`13` is possible:** Sequential execution ($T_1$ then $T_2$, or $T_2$ then $T_1$) yields $10 + 5 - 2 = 13$.
- **`15` is possible:** $T_1$ loads `10`; $T_2$ loads `10`, computes `8`, stores `8`; $T_1$ computes `15`, stores `15` (overwriting $T_2$'s update).
- **`8` is possible:** $T_2$ loads `10`; $T_1$ loads `10`, computes `15`, stores `15`; $T_2$ computes `8`, stores `8` (overwriting $T_1$'s update).
- **`17` is IMPOSSIBLE:** Neither thread ever adds $7$, nor can $T_1$ load `12` ($T_2$ only subtracts $2$, never adds $2$).

## Q20
type: MCQ
marks: 1
subject: os
topic: concurrency-synchronization
answer: C
difficulty: medium

Suppose `CAS(addr, expected, new_val)` is an atomic hardware Compare-And-Swap instruction that returns the old value at `*addr` and, **if and only if** `*addr == expected`, writes `new_val` into `*addr`. A programmer implements a spinlock using shared `int lock = 0;` as:

```c
void acquire(int *lock) {
    while (CAS(lock, 0, 1) != 0) {
        // busy wait
    }
}

void release(int *lock) {
    *lock = 0;
}
```

Which one of the following statements is **TRUE** for $n \ge 3$ competing threads using this spinlock?

(A) It violates Mutual Exclusion when two threads call `CAS` at the exact same clock cycle.
(B) It violates Progress because a thread releasing the lock sets `*lock = 0` without calling `CAS`.
(C) It guarantees Mutual Exclusion and Progress, but does **not** guarantee Bounded Waiting (starvation is possible).
(D) It guarantees Mutual Exclusion, Progress, and Bounded Waiting.

### Solution
- **Mutual Exclusion:** `CAS(lock, 0, 1)` executes atomically. Only the thread that finds `*lock == 0` swaps it to `1` and receives `0` back, exiting the `while` loop. All other threads observe `1 != 0` and keep spinning until `release()` sets `*lock = 0`.
- **Progress:** When no thread is in the CS (`*lock == 0`), any waiting thread calling `CAS(lock, 0, 1)` succeeds immediately in finite time.
- **Bounded Waiting fails:** There is no FIFO ticket or waiting queue. When the lock holder sets `*lock = 0`, an arbitrary competing thread (even one that just arrived) can win the next `CAS`, allowing another waiting thread to starve indefinitely.

- **Why (A), (B), and (D) are wrong:** Hardware `CAS` serializes concurrent attempts (preserving mutual exclusion), `release` simply restores `0` (preserving progress), and unqueued spinlocks do not enforce bounded waiting.

## Q21
type: MSQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: A, B, D
difficulty: hard
pyq: 2026s2-41

Consider three concurrent processes $P_1, P_2, P_3$ sharing three binary semaphores $S_1, S_2, S_3$, all initialized to **`0`**. Each line executes atomically (assume output prints immediately without buffering):

```c
// Process P1        // Process P2        // Process P3
print("1");          wait(S1);            wait(S1);
signal(S1);          print("3");          print("5");
wait(S2);            signal(S1);          signal(S1);
print("2");          signal(S2);
signal(S3);          wait(S3);
                     print("4");
```

Which of the following output strings is/are **POSSIBLE** when $P_1, P_2, P_3$ run concurrently?

(A) `13245`
(B) `13524`
(C) `15234`
(D) `15324`

### Solution
Determine the ordering constraints imposed by the semaphores (all initialized to `0`):
1. `P1` prints `"1"` and signals `S1`. Only then can `P2` or `P3` pass `wait(S1)`. Thus **`1` is always first**.
2. Notice `S1` acts as a single token shared between `P2` and `P3`: whichever passes `wait(S1)` first prints its character (`3` or `5`) and then calls `signal(S1)` to let the other pass `wait(S1)`.
3. `P1` cannot print `"2"` until `P2` calls `signal(S2)` (which happens after `P2` prints `"3"`). Hence **`3` must precede `2`**.
4. `P2` cannot print `"4"` until `P1` calls `signal(S3)` (which happens after `P1` prints `"2"`). Hence **`2` must precede `4`**.
5. `"5"` can appear anywhere after `P1` signals `S1` (and if `P3` enters `S1` before `P2`, then `"5"` precedes `"3"`).

Check each option:
- **(A) `13245`: POSSIBLE.** `P1` prints `1`, `V(S1)` $\to$ `P2` prints `3`, `V(S1)` (`S1=1`), `V(S2)` $\to$ `P1` prints `2`, `V(S3)` $\to$ `P2` prints `4` $\to$ `P3` runs `W(S1)`, prints `5`.
- **(B) `13524`: POSSIBLE.** `P1` prints `1`, `V(S1)` $\to$ `P2` prints `3`, `V(S1)`, `V(S2)` $\to$ `P3` runs `W(S1)`, prints `5` $\to$ `P1` prints `2`, `V(S3)` $\to$ `P2` prints `4`.
- **(C) `15234`: IMPOSSIBLE.** `2` appears **before `3`**, violating the `S2` dependency (`3` $\to$ `signal(S2)` $\to$ `wait(S2)` $\to$ `2`).
- **(D) `15324`: POSSIBLE.** `P1` prints `1`, `V(S1)` $\to$ `P3` grabs `S1`, prints `5`, `V(S1)` $\to$ `P2` grabs `S1`, prints `3`, `V(S2)` $\to$ `P1` prints `2`, `V(S3)` $\to$ `P2` prints `4`.

## Q22
type: NAT
marks: 2
subject: os
topic: concurrency-synchronization
answer: 9
difficulty: hard
pyq: 2021s1-46

Consider three concurrent threads $T_1, T_2, T_3$ sharing an integer variable `x` initialized to `1` and a counting semaphore `M` initialized to **`2`**. Each thread executes its statement inside `wait(M)` and `signal(M)` as shown below, where the update to `x` is **not atomic** (each assignment executes as three separate atomic steps: `load x into register`, `compute`, `store register to x`):

```c
// Thread T1          // Thread T2          // Thread T3
wait(M);              wait(M);              wait(M);
x = x + 1;            x = x * 2;            x = x + 3;
signal(M);            signal(M);            signal(M);
```

How many **distinct final values** of `x` are possible after all three threads terminate?

### Solution
Notice that `M = 2` allows up to two threads inside the semaphore-protected region at the same time (never deadlocking, since each thread calls `wait(M)` only once before `signal(M)`). Thus:
- Any thread can still stall right after loading `x` while another thread enters using the second permit of `M`, modifies `x`, releases `M`, and even allows the third thread to enter and complete before the stalled thread stores!
- Check all possible outcomes from `x = 1`:
  1. **If $T_1$ overwrites last (`load 1` $\to 2$, or `load 2` $\to 3$, or `load 4` $\to 5$, or `load 5` $\to 6$, or `load 8` $\to 9$):**
     - `2`: $T_1$ loads `1`, $T_2, T_3$ finish, $T_1$ stores `2`.
     - `3`: $T_2$ runs (`2`), $T_1$ loads `2`, $T_3$ finishes, $T_1$ stores `3`.
     - `5`: $T_3$ runs (`4`), $T_1$ loads `4`, $T_2$ finishes, $T_1$ stores `5`.
     - `6`: $T_2$ (`2`) $\to T_3$ (`5`) $\to T_1$ (`6`).
     - `9`: $T_3$ (`4`) $\to T_2$ (`8`) $\to T_1$ (`9`).
  2. **If $T_3$ overwrites last (`+3` on `{1, 2, 3, 4, 6}`):**
     - `4`: $T_3$ loads `1`, $T_1, T_2$ finish, $T_3$ stores `4`.
     - `7`: $T_1$ (`2`) $\to T_2$ (`4`) $\to T_3$ (`7`).
     - *(Also `5` from `2+3`, `6` from `3+3`, `9` from `6+3`.)*
  3. **If $T_2$ overwrites last (`*2` on `{1, 2, 4, 5}`):**
     - `8`: $T_1$ loads `1`; $T_3$ runs (`x = 4`); $T_2$ loads `4`; $T_1$ stores `2`; $T_2$ stores `8`.
     - `10`: $T_1$ (`2`) $\to T_3$ (`5`) $\to T_2$ (`10`).

All integers from $2$ to $10$ inclusive—namely $\{2, 3, 4, 5, 6, 7, 8, 9, 10\}$—are reachable, and no value $< 2$ or $> 10$ is reachable.

$$\text{Total distinct final values} = \mathbf{9}$$

## Q23
type: MCQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: B
difficulty: medium

Consider the following attempted solution to the **first Readers-Writers problem** (readers priority), with shared integer `readcount = 0` and binary semaphores `mutex = 1` and `rw_mutex = 1`:

```c
// Reader                          // Writer
wait(mutex);                       wait(rw_mutex);
readcount++;                       // write shared data
if (readcount == 1)                signal(rw_mutex);
    wait(rw_mutex);
// --- Line X (missing!) ---
// read shared data
wait(mutex);
readcount--;
if (readcount == 0)
    signal(rw_mutex);
signal(mutex);
```

Suppose `signal(mutex);` was **accidentally omitted** at `Line X` in the Reader code above. Assuming multiple Readers and Writers run concurrently, what happens?

(A) Two writers can enter the writing section simultaneously, violating mutual exclusion.
(B) The first reader deadlocks with itself upon reaching `wait(mutex);` in its exit section (or blocks any second reader from entering), halting all progress.
(C) Writers are starved only if a continuous stream of readers arrives, while concurrent readers still share the data normally.
(D) `readcount` can become negative due to race conditions among concurrent readers.

### Solution
Trace the very first Reader when `signal(mutex);` is missing at `Line X`:
1. Reader 1 executes `wait(mutex)` (`mutex` becomes `0`), increments `readcount` to `1`, and calls `wait(rw_mutex)` (`rw_mutex` becomes `0`).
2. Reader 1 reads the shared data while **still holding `mutex = 0`**.
3. When Reader 1 reaches its exit section, it executes `wait(mutex);` while it already owns `mutex`! Because `mutex == 0`, Reader 1 blocks forever on itself, and no other Reader can ever enter `wait(mutex)` nor can any Writer enter `wait(rw_mutex)`.

- **Why (A) is wrong:** `rw_mutex` still enforces mutual exclusion among writers.
- **Why (C) is wrong:** Concurrent readers cannot even read together because `mutex` is never released at `Line X`.
- **Why (D) is wrong:** `readcount` is still protected by `mutex`; it never becomes negative.

## Q24
type: MSQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: A, B, D
difficulty: hard
pyq: 2006-79

Which of the following statements about **Dining Philosophers** and **Barrier Synchronization** is/are **TRUE**?

(A) In the 5-philosopher Dining Philosophers problem where each philosopher picks up two adjacent forks sequentially, making even-numbered philosophers pick up their left fork first and odd-numbered philosophers pick up their right fork first prevents deadlock.
(B) Allowing at most $4$ philosophers to sit at the 5-seat table simultaneously (using a counting semaphore initialized to $4$) guarantees that at least one philosopher can always acquire both forks and eat, preventing deadlock.
(C) In a reusable $N$-process barrier implemented with a shared counter `arrived` (incremented on entry and reset to `0` by the last process to leave), a busy-wait `while (arrived != N);` suffices without a second gate/turnstile, because no fast process can loop back to the barrier before all $N$ processes finish leaving.
(D) Making an asymmetric philosopher pick up forks in reverse order prevents deadlock by breaking the **circular wait** condition, even though mutual exclusion, hold-and-wait, and no-preemption still hold.

### Solution
- **(A) TRUE:** Asymmetric fork ordering breaks circular wait (no cycle of adjacent waiting philosophers can form).
- **(B) TRUE:** By the pigeonhole principle, $4$ philosophers across $5$ forks means at least $1$ philosopher can always pick up a second fork and finish eating.
- **(C) FALSE:** This is the classic reusable-barrier bug! Once the $N$-th process arrives and sets `arrived == N`, a fast process can exit the barrier, execute its next iteration, and re-enter the barrier **before** the last process resets `arrived = 0` (or while slow processes are still checking `arrived != N`), causing deadlock or race corruption. A reusable barrier needs a second gate/turnstile.
- **(D) TRUE:** Ordering resources (`fork[min]`, then `fork[max]`, or odd/even asymmetry) specifically breaks circular wait while leaving the other three Coffman conditions intact.

## Q25
type: MCQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: B
difficulty: medium

Which one of the following statements about a **Monitor** and its condition variables (`c.wait()` and `c.signal()`) is **FALSE**?

(A) At most one process/thread can be active inside a monitor at any instant, because the compiler/runtime enforces mutual exclusion across monitor procedures.
(B) Calling `c.signal()` on a condition variable when no process is currently suspended on `c` increments an internal counter on `c`, so the next process that calls `c.wait()` will not block.
(C) Under **Mesa (signal-and-continue)** semantics, a process woken up from `c.wait()` must re-check its guard condition in a `while` loop rather than an `if` statement, because another thread may run and invalidate the condition before the woken thread resumes.
(D) Under **Hoare (signal-and-wait)** semantics, when process $P$ executes `c.signal()` and wakes process $Q$, $P$ immediately suspends so $Q$ runs inside the monitor right away, preserving the invariant `c` signaled for.

### Solution
- **(A) TRUE:** Mutual exclusion is built into the monitor abstraction.
- **(B) FALSE:** Unlike semaphores, condition variables have **no memory/counter**! If `c.signal()` is called when the condition queue for `c` is empty, the signal has **no effect** (it is lost), so a subsequent `c.wait()` still blocks.
- **(C) TRUE:** Under Mesa semantics, the signaler keeps the monitor lock; by the time the woken thread re-acquires the lock, another thread may have changed the shared state, requiring `while (!cond) c.wait();`.
- **(D) TRUE:** Hoare semantics transfers monitor control immediately from the signaler $P$ to the woken thread $Q$.

## Q26
type: MCQ
marks: 1
subject: os
topic: deadlock
answer: C
difficulty: easy

Which one of the following statements regarding deadlock handling strategies is **FALSE**?

(A) Deadlock **prevention** guarantees deadlock freedom by structuring resource acquisition rules so that at least one of the four necessary Coffman conditions can never hold.
(B) Deadlock **avoidance** (such as Banker's algorithm) requires advance knowledge of each process's maximum resource claims and dynamically checks whether granting a request leaves the system in a safe state.
(C) Deadlock **avoidance** eliminates both mutual exclusion and hold-and-wait before any process begins execution.
(D) If an OS uses the Ostrich algorithm (ignores deadlocks altogether), neither prevention, avoidance, nor detection/recovery mechanisms are invoked by the kernel.

### Solution
- **(A) TRUE:** Breaking any one of Mutual Exclusion, Hold and Wait, No Preemption, or Circular Wait prevents deadlock.
- **(B) TRUE:** Banker's algorithm checks safety using `Max`, `Allocation`, and `Available`.
- **(C) FALSE:** Breaking Coffman conditions like hold-and-wait is deadlock **prevention**, not deadlock **avoidance**. Avoidance allows all four Coffman conditions to exist while steering clear of unsafe states.
- **(D) TRUE:** The Ostrich approach assumes deadlocks are rare enough to ignore.

## Q27
type: NAT
marks: 1
subject: os
topic: deadlock
answer: 11
difficulty: medium

Four processes $P_1, P_2, P_3, P_4$ share multiple identical instances of a single resource type $R$. To complete execution, their maximum demands for $R$ are $3, 5, 4,$ and $2$ instances, respectively. Assume each process requests and releases only one instance of $R$ at a time and holds acquired instances until it completes.

What is the **minimum number of instances of $R$** required to guarantee that the system is **deadlock-free**?

### Solution
To force the worst-case deadlock (or just avoid it by 1), let each process $P_i$ acquire $k_i - 1$ instances (one fewer than its maximum demand $k_i$):
- $P_1$: $3 - 1 = 2$
- $P_2$: $5 - 1 = 4$
- $P_3$: $4 - 1 = 3$
- $P_4$: $2 - 1 = 1$

With $2 + 4 + 3 + 1 = 10$ instances, all four processes could hold one fewer than needed and wait forever. Adding **$1$** more instance guarantees by the pigeonhole principle that at least one process reaches its maximum demand, finishes, and releases all its instances:

$$\text{Minimum instances} = \sum_{i=1}^{4} (k_i - 1) + 1 = (2 + 4 + 3 + 1) + 1 = \mathbf{11}$$

## Q28
type: MCQ
marks: 1
subject: os
topic: deadlock
answer: A
difficulty: easy

Consider a Resource Allocation Graph (RAG) for a system with processes $\{P_1, P_2, P_3, P_4\}$ and resource types $\{R_1, R_2, R_3\}$. Which one of the following statements is **ALWAYS TRUE**?

(A) If every resource type has **exactly one** instance, then a directed cycle in the RAG is both necessary and sufficient for a deadlock.
(B) If every resource type has **multiple** instances, then a directed cycle in the RAG guarantees that at least two processes are deadlocked.
(C) If the RAG contains **no** directed cycles, then at least one process must be in an unsafe state under Banker's algorithm.
(D) In a Wait-For Graph (derived for single-instance resources by collapsing resource nodes), an edge $P_i \to P_j$ indicates that $P_i$ currently holds a resource requested by $P_j$.

### Solution
- **(A) TRUE:** With single-instance resources, every cycle represents processes permanently waiting on one another.
- **(B) FALSE:** With multiple instances, a cycle is necessary but **not sufficient** (another process outside the cycle may hold an instance of a resource in the cycle and release it upon completion).
- **(C) FALSE:** No cycle in the RAG means **no deadlock** (and with only current requests shown, it says nothing about future `Max` claims making a state unsafe).
- **(D) FALSE:** Edge $P_i \to P_j$ in a Wait-For Graph means $P_i$ is **waiting for** $P_j$ to release a resource ($P_i \to R \to P_j$).

## Q29
type: MSQ
marks: 2
subject: os
topic: deadlock
answer: A, C, D
difficulty: medium

Consider two timestamp-based deadlock-prevention schemes used when a process $P_i$ requests a resource currently held by process $P_j$ (older processes have **smaller** timestamps, i.e., $\text{TS}(P_{\text{old}}) < \text{TS}(P_{\text{young}})$, and when a rolled-back/aborted process restarts, it keeps its **original** timestamp):
- **Wait-Die (non-preemptive):** If $\text{TS}(P_i) < \text{TS}(P_j)$, $P_i$ waits; otherwise $P_i$ dies (rolls back).
- **Wound-Wait (preemptive):** If $\text{TS}(P_i) < \text{TS}(P_j)$, $P_i$ wounds (preempts/rolls back) $P_j$; otherwise $P_i$ waits.

Which of the following statements is/are **TRUE**?

(A) Both Wait-Die and Wound-Wait prevent deadlock by forcing all wait edges to follow a strict timestamp order (preventing circular wait).
(B) In Wait-Die, an older process is aborted whenever it requests a resource held by a younger process.
(C) Retaining the original timestamp on restart prevents starvation, because a repeatedly aborted process eventually becomes the oldest process in the system.
(D) In Wound-Wait, a younger process never preempts an older process; instead, the younger process waits for the older process to release the resource.

### Solution
- **(A) TRUE:** In Wait-Die, only older waits for younger ($\text{TS}$ strictly increasing along wait chains); in Wound-Wait, only younger waits for older ($\text{TS}$ strictly decreasing along wait chains). Neither allows a cycle!
- **(B) FALSE:** In Wait-Die, when an **older** process ($\text{TS}(P_i) < \text{TS}(P_j)$) requests a resource held by a younger process, the older process **waits** (it is the *younger* requester that dies).
- **(C) TRUE:** Keeping the original timestamp ensures eventual seniority so no process starves forever.
- **(D) TRUE:** When younger $P_i$ has $\text{TS}(P_i) > \text{TS}(P_j)$, Wound-Wait forces $P_i$ to wait rather than wounding the older $P_j$.

## Q30
type: MCQ
marks: 2
subject: os
topic: deadlock
answer: C
difficulty: medium

Five processes $P_1, P_2, P_3, P_4, P_5$ compete for four resource types $(R_1, R_2, R_3, R_4)$ under Banker's deadlock avoidance algorithm. At a given snapshot, the currently free units are $\text{Available} = (1, 2, 0, 1)$, and the `Allocated` and `Max` tables are:

| Process | Allocated $(R_1, R_2, R_3, R_4)$ | Max $(R_1, R_2, R_3, R_4)$ |
| :--- | :--- | :--- |
| $P_1$ | $(1, 0, 1, 1)$ | $(2, 2, 1, 2)$ |
| $P_2$ | $(0, 1, 0, 2)$ | $(1, 3, 1, 2)$ |
| $P_3$ | $(2, 1, 1, 0)$ | $(2, 2, 2, 1)$ |
| $P_4$ | $(1, 0, 0, 1)$ | $(4, 1, 0, 2)$ |
| $P_5$ | $(0, 2, 1, 0)$ | $(1, 3, 2, 2)$ |

Which one of the following sequences is a **valid safe sequence**?

(A) $\langle P_3, P_1, P_4, P_2, P_5 \rangle$
(B) $\langle P_1, P_4, P_3, P_2, P_5 \rangle$
(C) $\langle P_1, P_3, P_4, P_2, P_5 \rangle$
(D) $\langle P_1, P_2, P_4, P_3, P_5 \rangle$

### Solution
Compute $\text{Need} = \text{Max} - \text{Allocated}$:
- $P_1$: $(1, 2, 0, 1)$
- $P_2$: $(1, 2, 1, 0)$
- $P_3$: $(0, 1, 1, 1)$
- $P_4$: $(3, 1, 0, 1)$
- $P_5$: $(1, 1, 1, 2)$

Starting from $\text{Work} = (1, 2, 0, 1)$:
1. Only **$P_1$** satisfies $\text{Need} \le (1, 2, 0, 1)$ ($P_2, P_3, P_5$ need $R_3 = 1 > 0$, and $P_4$ needs $R_1 = 3 > 1$). This immediately rules out **(A)**.
2. After $P_1$ finishes and releases $(1, 0, 1, 1)$, $\text{Work} = (2, 2, 1, 2)$.
   - Notice $P_4$ still needs $R_1 = 3 > 2$, ruling out **(B)**.
   - Even if $P_2$ runs next (releasing $(0, 1, 0, 2) \implies \text{Work} = (2, 3, 1, 4)$), $P_4$ *still* needs $R_1 = 3 > 2$, ruling out **(D)**.
3. Choosing **$P_3$** ($\text{Need} = (0, 1, 1, 1) \le (2, 2, 1, 2)$) releases $(2, 1, 1, 0) \implies \text{Work} = (4, 3, 2, 2)$.
4. Now **$P_4$** ($\text{Need} = (3, 1, 0, 1) \le (4, 3, 2, 2)$) runs and releases $(1, 0, 0, 1) \implies \text{Work} = (5, 3, 2, 3)$.
5. Next **$P_2$** ($\text{Need} = (1, 2, 1, 0)$) runs $\implies \text{Work} = (5, 4, 2, 5)$.
6. Finally **$P_5$** ($\text{Need} = (1, 1, 1, 2)$) completes safely.

Hence **$\langle P_1, P_3, P_4, P_2, P_5 \rangle$** is a valid safe sequence.

## Q31
type: MCQ
marks: 2
subject: os
topic: deadlock
answer: B
difficulty: hard
pyq: 2019-39

Consider a snapshot of a system running $n \ge 5$ concurrent processes sharing multiple identical instances of a single resource $R$. Currently, all instances of $R$ are allocated: process $i$ ($1 \le i \le n$) holds $X_i \ge 0$ instances and can complete only after receiving at most $Y_i$ additional instances of $R$ (while continuing to hold its $X_i$ instances until termination).

Suppose there are **exactly three** processes $p, q, r$ such that $Y_p = Y_q = Y_r = 0$, while $Y_k > 0$ for all $k \notin \{p, q, r\}$. Which one of the following conditions **guarantees** that **none** of the remaining $n - 3$ processes can complete execution?

(A) $\min(X_p, X_q, X_r) < \min\{Y_k \mid 1 \le k \le n,\; k \notin \{p, q, r\}\}$
(B) $X_p + X_q + X_r < \min\{Y_k \mid 1 \le k \le n,\; k \notin \{p, q, r\}\}$
(C) $X_p + X_q + X_r < \max\{Y_k \mid 1 \le k \le n,\; k \notin \{p, q, r\}\}$
(D) $X_p + X_q + X_r \le \min\{Y_k \mid 1 \le k \le n,\; k \notin \{p, q, r\}\}$

### Solution
1. Since all instances of $R$ are currently in use ($\text{Available} = 0$), only processes with $Y = 0$ (namely $p, q,$ and $r$) require $0$ additional instances and can finish immediately.
2. Once $p, q,$ and $r$ all complete and release their resources, the total pool of free instances of $R$ becomes:
   $$\text{Work} = X_p + X_q + X_r$$
3. For **no** remaining process $k \notin \{p, q, r\}$ to be able to complete (each possibly demanding its worst-case $Y_k$), the total available pool $X_p + X_q + X_r$ must be **strictly less than** even the smallest additional requirement among the remaining processes:
   $$X_p + X_q + X_r < \min\{Y_k \mid 1 \le k \le n,\; k \notin \{p, q, r\}\}$$

- **Why (A) is wrong:** Checks only the smallest individual release instead of the combined pool $X_p + X_q + X_r$.
- **Why (C) is wrong:** Being smaller than $\max\{Y_k\}$ does not stop a smaller-$Y_k$ process from finishing and releasing its $X_k$ to unlock the rest.
- **Why (D) is wrong:** If $X_p + X_q + X_r = \min\{Y_k\}$, the process achieving the minimum $Y_k$ **can** complete!

## Q32
type: NAT
marks: 2
subject: os
topic: deadlock
answer: 5
difficulty: medium

Consider a system with six processes $P_0, P_1, P_2, P_3, P_4, P_5$ and three resource types $A, B, C$. At the current instant, $\text{Available} = (1, 0, 1)$, and the current `Allocation` and `Request` matrices are:

| Process | Allocation $(A, B, C)$ | Request $(A, B, C)$ |
| :--- | :--- | :--- |
| $P_0$ | $(1, 0, 1)$ | $(2, 1, 0)$ |
| $P_1$ | $(0, 1, 0)$ | $(1, 0, 1)$ |
| $P_2$ | $(1, 1, 0)$ | $(0, 2, 1)$ |
| $P_3$ | $(0, 1, 2)$ | $(2, 0, 1)$ |
| $P_4$ | $(2, 0, 1)$ | $(1, 1, 2)$ |
| $P_5$ | $(1, 0, 0)$ | $(0, 2, 0)$ |

Assuming each process requests no further resources once its current request is satisfied and releases all its allocated resources upon completion, how many processes are **currently deadlocked**?

### Solution
Run the deadlock detection algorithm starting with $\text{Work} = \text{Available} = (1, 0, 1)$:
1. **Step 1:** Check $\text{Request}_i \le (1, 0, 1)$:
   - $P_0, P_2, P_3, P_4$ all have $\text{Request}[B] \ge 1$ or $\text{Request}[A] \ge 2$ or $\text{Request}[C] \ge 2$ (cannot proceed).
   - $P_5$ has $\text{Request}_5 = (0, 2, 0)$ ($B = 2 > 0$, cannot proceed).
   - Only **$P_1$** has $\text{Request}_1 = (1, 0, 1) \le (1, 0, 1)$!
   - $P_1$ finishes and releases $\text{Allocation}_1 = (0, 1, 0)$:
     $$\text{Work} = (1, 0, 1) + (0, 1, 0) = (1, 1, 1)$$
2. **Step 2:** Re-check remaining processes $\{P_0, P_2, P_3, P_4, P_5\}$ against $\text{Work} = (1, 1, 1)$:
   - $P_0$: needs $A = 2 > 1$ (blocked)
   - $P_2$: needs $B = 2 > 1$ (blocked)
   - $P_3$: needs $A = 2 > 1$ (blocked)
   - $P_4$: needs $C = 2 > 1$ (blocked)
   - $P_5$: needs $B = 2 > 1$ (blocked)

No further process can finish, so **$5$** processes ($P_0, P_2, P_3, P_4, P_5$) are deadlocked.

## Q33
type: MCQ
marks: 1
subject: os
topic: memory-management
answer: A
difficulty: easy

Which one of the following statements about contiguous memory allocation, fragmentation, and overlays is **FALSE**?

(A) External fragmentation can occur in **both** fixed-size partitioning and pure paging, because free memory holes between allocated units become too small to hold new processes.
(B) Compaction can eliminate external fragmentation in variable-size partitioning only if address binding is dynamic (done at execution time).
(C) Fixed-size partitioning can suffer from internal fragmentation when a process is smaller than the partition assigned to it.
(D) Overlays enable a process larger than physical memory to run without OS virtual memory support by loading mutually exclusive code/data modules into the same memory region under programmer control.

### Solution
- **(A) FALSE:** Pure paging has **zero external fragmentation** (any free frame can hold any page), and fixed-size partitioning has internal fragmentation inside partitions (though an unused partition is not usable by a job larger than the partition size, the classic external fragmentation of scattered variable holes belongs to variable partitioning and segmentation, not pure paging).
- **(B) TRUE:** Compaction relocates running processes in RAM, requiring hardware base-register (dynamic) address translation.
- **(C) TRUE:** Unused bytes inside an allocated fixed partition constitute internal fragmentation.
- **(D) TRUE:** Overlays are manually managed by the programmer before hardware virtual memory.

## Q34
type: MCQ
marks: 1
subject: os
topic: memory-management
answer: B
difficulty: easy

A byte-addressable paging system uses a page size of **$2048$ bytes**, with both virtual and physical addresses starting at $0$. In a process's page table, virtual pages `0`, `1`, `2`, `3`, and `4` are currently mapped to physical page frames `7`, `2`, `9`, `4`, and `1`, respectively.

What is the **physical address** (in decimal) corresponding to the virtual address **`6500`** (in decimal)?

(A) `18764`
(B) `8548`
(C) `8552`
(D) `2404`

### Solution
1. Divide the decimal virtual address `6500` by the page size $2048$:
   $$\text{VPN} = \left\lfloor \frac{6500}{2048} \right\rfloor = 3 \quad (\text{since } 3 \times 2048 = 6144)$$
   $$\text{Offset} = 6500 - 6144 = 356$$
2. Look up $\text{VPN} = 3$ in the page table $\implies$ physical frame $= 4$.
3. Compute physical address:
   $$\text{PA} = 4 \times 2048 + 356 = 8192 + 356 = \mathbf{8548}$$

- **Why (A) is wrong:** Uses $\text{VPN} = 2 \to \text{frame } 9$ ($9 \times 2048 + 356 = 18788$ / miscalculated).
- **Why (C) is wrong:** Off-by-4 arithmetic error on offset (`360` instead of `356`).
- **Why (D) is wrong:** Looks up `VPN = 4` (`frame 1`: $2048 + 356 = 2404$).

## Q35
type: MCQ
marks: 1
subject: os
topic: memory-management
answer: C
difficulty: medium

A byte-addressable computer supports a **$35$-bit virtual address space**, a **$38$-bit physical address space**, and uses **$8\text{ KB}$** pages with a single-level page table. Each page table entry (PTE) must hold the physical frame number (PFN) along with **at least $4$ control bits** (valid, dirty, referenced, write-protect), padded to the **minimum whole number of bytes**.

Which one of the following gives the ordered pair $(\text{Size of the single-level page table},\; \text{Maximum total control bits that fit in that minimum-byte PTE})$?

(A) $(12\text{ MB},\; 6)$
(B) $(16\text{ MB},\; 4)$
(C) $(16\text{ MB},\; 7)$
(D) $(32\text{ MB},\; 7)$

### Solution
1. **Offset and PFN bits:**
   - Page size $= 8\text{ KB} = 2^{13}\text{ B} \implies 13\text{ offset bits}$.
   - $\text{PFN} = 38 - 13 = 25\text{ bits}$.
2. **Minimum PTE byte size & maximum control bits:**
   - Required bits $\ge 25 + 4 = 29\text{ bits} \implies \lceil 29 / 8 \rceil = \mathbf{4\text{ bytes}}$ ($32\text{ bits}$).
   - Maximum control bits fitting in $32\text{ bits}$ $= 32 - 25 = \mathbf{7}$.
3. **Page-table size:**
   - Virtual pages $= 2^{35 - 13} = 2^{22} = 4\text{ M}$ entries.
   - Page-table size $= 2^{22} \times 4\text{ B} = 2^{24}\text{ B} = \mathbf{16\text{ MB}}$.

- **Why (A) is wrong:** Uses $3$-byte PTEs (too small for $25 + 4 = 29$ bits).
- **Why (B) is wrong:** Reports the minimum $4$ bits instead of the maximum $7$ bits that fit in $4$ bytes.
- **Why (D) is wrong:** Uses $8$-byte PTEs or confuses $36$-bit VA with $35$-bit VA.

## Q36
type: MCQ
marks: 1
subject: os
topic: memory-management
answer: B
difficulty: easy

A contiguous variable-partition memory manager has five free holes (in address order):

$$140\text{ KB}, \quad 360\text{ KB}, \quad 240\text{ KB}, \quad 480\text{ KB}, \quad 180\text{ KB}$$

Four processes arrive sequentially with memory requirements $P_1 = 220\text{ KB}$, $P_2 = 150\text{ KB}$, $P_3 = 320\text{ KB}$, and $P_4 = 250\text{ KB}$. Which one of the following statements is **TRUE**?

(A) **First Fit** places all four processes, whereas **Best Fit** fails on $P_4$.
(B) **Best Fit** places all four processes, **First Fit** fails on $P_4$, and **Worst Fit** fails on $P_3$.
(C) **Best Fit** places all four processes, **First Fit** fails on $P_3$, and **Worst Fit** places all four processes.
(D) **Worst Fit** places all four processes, whereas **Best Fit** fails on $P_3$.

### Solution
1. **Best Fit** (`[140, 360, 240, 480, 180]`):
   - $P_1(220) \to 240$ ($20$ left)
   - $P_2(150) \to 180$ ($30$ left)
   - $P_3(320) \to 360$ ($40$ left)
   - $P_4(250) \to 480$ ($230$ left) $\implies$ **All four succeed.**
2. **First Fit** (`[140, 360, 240, 480, 180]`):
   - $P_1(220) \to 360$ ($140$ left)
   - $P_2(150) \to 240$ ($90$ left)
   - $P_3(320) \to 480$ ($160$ left)
   - Remaining holes `[140, 140, 90, 160, 180]` $\implies$ **$P_4(250)$ fails**.
3. **Worst Fit** (`[140, 360, 240, 480, 180]`):
   - $P_1(220) \to 480$ ($260$ left)
   - $P_2(150) \to 360$ ($210$ left)
   - Remaining holes `[140, 210, 240, 260, 180]` $\implies$ **$P_3(320)$ fails**.

## Q37
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 128
difficulty: medium

A $512\text{ KB}$ memory pool covering addresses $[0, 512\text{ KB})$ is managed using the **Binary Buddy System**. Whenever a block of size $2^k$ is split, the **lower-address buddy** is used for allocation (or further splitting).

Starting from the empty $512\text{ KB}$ pool, the following sequence of events occurs:
1. $A$ requests $100\text{ KB}$
2. $B$ requests $50\text{ KB}$
3. $C$ requests $120\text{ KB}$
4. $D$ requests $30\text{ KB}$
5. $B$ terminates and frees its block
6. $A$ terminates and frees its block

After step 6 completes, what is the **largest single contiguous request size** (in **KB**, rounded up to the buddy block size, i.e. the size of the largest free buddy block available) that can be satisfied?

### Solution
Trace the buddy tree over $[0, 512)$:
1. $A = 100\text{ KB} \to$ needs $128\text{ KB}$. Split $[0, 512) \to [0, 256), [256, 512)$; split $[0, 256) \to [0, 128), [128, 256)$.
   - $A$: `[0, 128)`. Free: `[128, 256)` (128), `[256, 512)` (256).
2. $B = 50\text{ KB} \to$ needs $64\text{ KB}$. Split $[128, 256) \to [128, 192), [192, 256)$.
   - $B$: `[128, 192)`. Free: `[192, 256)` (64), `[256, 512)` (256).
3. $C = 120\text{ KB} \to$ needs $128\text{ KB}$. Split $[256, 512) \to [256, 384), [384, 512)$.
   - $C$: `[256, 384)`. Free: `[192, 256)` (64), `[384, 512)` (128).
4. $D = 30\text{ KB} \to$ needs $32\text{ KB}$. Split $[192, 256) \to [192, 224), [224, 256)$.
   - $D$: `[192, 224)`. Free: `[224, 256)` (32), `[384, 512)` (128).
5. $B$ frees `[128, 192)` ($64\text{ KB}$). Its buddy is `[192, 256)`, which still holds $D$ at `[192, 224)`, so **no merge**.
6. $A$ frees `[0, 128)` ($128\text{ KB}$). Its buddy is `[128, 256)`, which is still partially occupied by $D$, so **no merge**.

The remaining free buddy blocks are `[0, 128)` ($128\text{ KB}$), `[128, 192)` ($64\text{ KB}$), `[224, 256)` ($32\text{ KB}$), and `[384, 512)` ($128\text{ KB}$). Even though $352\text{ KB}$ is free in total, `[0, 128)` and `[128, 192)` are not buddies of equal free size, so the largest satisfiable request is **`128` KB**.

## Q38
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 1041
difficulty: hard
pyq: 2024s2-54

Consider a byte-addressable **$32$-bit** virtual address space with **$4\text{ KB}$** pages and **$8$-byte** page table entries (PTEs) at every level. The OS uses a **2-level page table** consisting of an outer page directory and inner page tables (each inner page table occupies **one full $4\text{ KB}$ page**).
- Upon process creation, the OS allocates the entire outer page directory in memory.
- Inner page tables are allocated on demand: an inner page table page is allocated if and only if at least one of its entries maps a page accessed by the process.

Suppose an active process accesses **$1030$ unique virtual pages** during its execution (none swapped out). Let $P_{\min}$ and $P_{\max}$ be the **minimum** and **maximum** possible total number of **$4\text{ KB}$ pages** occupied across **both** levels of the page table of this process. What is the value of $P_{\min} + P_{\max}$?

### Solution
1. **Virtual address split:**
   - Page size $= 4\text{ KB} = 2^{12}\text{ B} \implies 12\text{ offset bits}$, leaving $32 - 12 = 20\text{ VPN bits}$.
   - Entries per $4\text{ KB}$ inner page table $= \frac{4096}{8} = 512 = 2^9 \implies 9\text{ inner bits}$.
   - Outer page directory index $= 20 - 9 = 11\text{ bits}$ ($2^{11} = 2048$ entries).
2. **Size of the always-resident outer page directory:**
   $$2048\text{ entries} \times 8\text{ B/entry} = 16384\text{ B} = \mathbf{4\text{ pages}}$$
3. **Minimum total pages ($P_{\min}$):**
   - Pack all $1030$ accessed pages into as few inner page tables as possible ($512$ mappings per inner table):
     $$\left\lceil \frac{1030}{512} \right\rceil = 3\text{ inner page-table pages}$$
   - $P_{\min} = 4 + 3 = \mathbf{7}$.
4. **Maximum total pages ($P_{\max}$):**
   - Spread the $1030$ accessed pages across $1030$ distinct outer directory entries (feasible since $1030 \le 2048$), forcing $1030$ inner page-table pages:
   - $P_{\max} = 4 + 1030 = \mathbf{1034}$.

$$P_{\min} + P_{\max} = 7 + 1034 = \mathbf{1041}$$

## Q39
type: MCQ
marks: 2
subject: os
topic: memory-management
answer: B
difficulty: medium

A byte-addressable CPU uses a **$39$-bit virtual address space**, **$8\text{ KB}$** pages, and **$8$-byte** PTEs across a **3-level page table** (all levels fit in one page each). A running process allocates **only** two contiguous virtual memory regions (inclusive):
- **Region A:** $16\text{ MB}$ starting at `0x00_0000_0000`
- **Region B:** $32\text{ MB}$ starting at `0x40_0000_0000` (i.e., $2^{38}$)

Inner tables (Levels 2 and 3) are allocated on demand only when they contain at least one valid mapping. What is the **total memory** (in **KB**) occupied by all page tables across all $3$ levels for this process?

(A) $64\text{ KB}$
(B) $72\text{ KB}$
(C) $80\text{ KB}$
(D) $96\text{ KB}$

### Solution
1. **Virtual address partitioning:**
   - Page size $= 8\text{ KB} = 2^{13}\text{ B} \implies 13\text{ offset bits}$ (bits $0\text{--}12$).
   - Entries per page-table page $= \frac{8192}{8} = 1024 = 2^{10} \implies 10\text{ bits per level}$:
     - Level 3 (leaf): bits $13\text{--}22$ (each Level-3 table maps $1024 \times 8\text{ KB} = 8\text{ MB} = 2^{23}\text{ B}$).
     - Level 2: bits $23\text{--}32$ (each Level-2 table spans $1024 \times 8\text{ MB} = 8\text{ GB} = 2^{33}\text{ B}$).
     - Level 1 (root): bits $33\text{--}38$ ($6$ bits used, fitting comfortably within the single root page).
2. **Count page-table pages per level:**
   - **Region A** ($16\text{ MB}$ at `0x00_0000_0000`): $\text{L1} = 0$, $\text{L2} \in \{0, 1\} \implies 2$ Level-3 tables.
   - **Region B** ($32\text{ MB}$ at $2^{38}$): bit $38$ is `1`, so $\text{L1} = 32$ (a *separate* L1 slot!), $\text{L2} \in \{0, 1, 2, 3\} \implies 4$ Level-3 tables.
   - **Totals:**
     - Level 1 (root): $1$ page
     - Level 2: $2$ pages (for $\text{L1} = 0$ and $\text{L1} = 32$)
     - Level 3: $2 + 4 = 6$ pages
3. **Total page-table memory:**
   $$(1 + 2 + 6)\text{ pages} \times 8\text{ KB} = 9 \times 8\text{ KB} = \mathbf{72\text{ KB}}$$

- **Why (A) is wrong:** Counts only $1$ shared Level-2 table instead of $2$ separate Level-2 tables for $\text{L1} = 0$ and $\text{L1} = 32$ ($1 + 1 + 6 = 8$ pages $= 64\text{ KB}$).
- **Why (C) and (D) are wrong:** Miscompute the span of a Level-3 table ($4\text{ MB}$ instead of $8\text{ MB}$).

## Q40
type: MCQ
marks: 2
subject: os
topic: memory-management
answer: D
difficulty: medium

A byte-addressable computer uses a **$56$-bit virtual address space**, **$8\text{ GB}$** ($2^{33}\text{ bytes}$) of physical RAM, **$4\text{ KB}$** pages, and an **Inverted Page Table (IPT)** with one entry per physical frame. Each IPT entry stores:
- a $12$-bit Process ID (PID),
- the Virtual Page Number (VPN),
- $5$ control bits, and
- a hash-chain index wide enough to address any entry in the IPT,

rounded up to the **nearest whole byte**. What is the total memory occupied by the Inverted Page Table?

(A) $16\text{ MB}$
(B) $18\text{ MB}$
(C) $20\text{ MB}$
(D) $22\text{ MB}$

### Solution
1. **Number of physical frames (= IPT entries):**
   - Page size $= 4\text{ KB} = 2^{12}\text{ B} \implies 12\text{ offset bits}$.
   - $\text{Frames} = \frac{2^{33}}{2^{12}} = 2^{21}$ ($2\text{M}$ entries).
2. **IPT entry width:**
   - $\text{VPN} = 56 - 12 = 44\text{ bits}$.
   - $\text{Hash-chain index} = \log_2(2^{21}) = 21\text{ bits}$.
   - $\text{Total bits} = 12\text{ (PID)} + 44\text{ (VPN)} + 5\text{ (control)} + 21\text{ (chain)} = 82\text{ bits}$.
   - Padded to the nearest whole byte: $\lceil 82 / 8 \rceil = \mathbf{11\text{ bytes}}$.
3. **Total IPT size:**
   $$2^{21} \times 11\text{ bytes} = 2\text{M} \times 11\text{ bytes} = \mathbf{22\text{ MB}}$$

- **Why (A) is wrong:** Uses $8$-byte entries (ignoring the full VPN + chain pointer width).
- **Why (B) is wrong:** Omits control bits or rounds down incorrectly.
- **Why (C) is wrong:** Takes $\lfloor 82 / 8 \rfloor = 10$ bytes per entry instead of ceiling $11$ bytes.

## Q41
type: MCQ
marks: 2
subject: os
topic: memory-management
answer: C
difficulty: medium

A byte-addressable system uses **segmented paging** with $32$-bit logical addresses partitioned into `(Segment s: 4 bits, Page p: 16 bits, Offset d: 12 bits)`. The Segment Table is in main memory:

| Segment | Page Table Base (decimal byte addr) | Limit (number of pages) |
| :--- | :--- | :--- |
| `0` | `10000` | `120` |
| `1` | `20000` | `50` |
| `2` | `30000` | `200` |

Assume each page table entry is $4\text{ bytes}$ and maps a valid page $p$ ($0 \le p < \text{Limit}[s]$) to frame `p + 10` (for testing, e.g., page `3` of Segment `2` is at frame `13`), and there is **no TLB**. A process generates two logical addresses:
1. `(s = 1, p = 50, d = 100)`
2. `(s = 2, p = 12, d = 256)`

What are the outcomes of references `1` and `2`, respectively?

(A) Physical address `5260`; Physical address `90368` (accessed after $2$ translation reads + $1$ data read)
(B) Segment fault (Trap); Physical address `90368` (accessed after $1$ translation read + $1$ data read)
(C) Segment fault (Trap); Physical address `90368` (accessed after $2$ translation reads + $1$ data read)
(D) Segment fault (Trap); Physical address `49408`

### Solution
1. **Reference 1: `(s = 1, p = 50, d = 100)`:**
   - For Segment `1`, $\text{Limit}[1] = 50$, so valid page numbers satisfy $0 \le p < 50$.
   - Since $p = 50$ is **not** strictly less than $50$, the MMU raises a **Segment fault (addressing trap)**.
2. **Reference 2: `(s = 2, p = 12, d = 256)`:**
   - For Segment `2`, $p = 12 < \text{Limit}[2] = 200$ (valid).
   - Without a TLB, the MMU reads the Segment Table in RAM ($1$ read) to get Segment `2`'s page table base `30000`, reads the Page Table entry at `30000 + 12 * 4` ($1$ read) to obtain frame $p + 10 = 12 + 10 = 22$, and then accesses RAM at physical address:
     $$22 \times 2^{12} + 256 = 22 \times 4096 + 256 = 90112 + 256 = \mathbf{90368}$$
   *(Total memory accesses: $2$ translation reads + $1$ data read.)*

- **Why (A) is wrong:** Fails to reject `p = 50 == Limit[1]`.
- **Why (B) is wrong:** Counts only $1$ translation memory read instead of $2$ (omitting the segment-table lookup in main memory).
- **Why (D) is wrong:** Uses frame $p = 12$ directly ($12 \times 4096 + 256 = 49408$) instead of frame `p + 10 = 22`.

## Q42
type: MSQ
marks: 1
subject: os
topic: virtual-memory
answer: A, B, D
difficulty: easy

Which of the following statements regarding **demand-paged virtual memory** is/are **TRUE**?

(A) A page fault always traps into kernel mode so the OS kernel can handle victim selection, disk I/O scheduling, and page-table updates.
(B) Once the OS loads the missing page into a physical frame and marks its PTE valid, the CPU restarts the faulting instruction (rather than skipping it).
(C) If a process never modifies a page that was loaded from swap space, evicting that page later requires writing it back to swap space so swap stays synchronized.
(D) The maximum virtual address space usable by processes is limited by the CPU's virtual address width and available backing store (swap/files), rather than the size of physical RAM alone.

### Solution
- **(A) TRUE:** Page-fault handling is a privileged OS kernel operation triggered by a hardware exception.
- **(B) TRUE:** Restarting the faulting instruction allows it to re-execute and succeed transparently.
- **(C) FALSE:** A clean page (`dirty = 0`) already has an identical copy on disk/swap, so its frame can be overwritten directly without disk writeback.
- **(D) TRUE:** Virtual memory decouples virtual address capacity from RAM size.

## Q43
type: MCQ
marks: 1
subject: os
topic: virtual-memory
answer: B
difficulty: easy

Which one of the following page-replacement algorithms **DOES NOT** satisfy the stack inclusion property $M(t, n) \subseteq M(t, n + 1)$ and can therefore exhibit **Belady's anomaly**?

(A) Least Recently Used (LRU)
(B) First-In First-Out (FIFO)
(C) Optimal (OPT / Belady's MIN)
(D) Least Frequently Used (LFU) with fixed tie-breaking by static page ID

### Solution
- **LRU** and **OPT** are classic stack algorithms satisfying $M(t, n) \subseteq M(t, n+1)$, so more frames can never produce more faults.
- **LFU** with a total static tie-break order (without aging) also ranks all previously referenced pages consistently independent of $n$, satisfying inclusion.
- **FIFO** violates the stack inclusion property and famously exhibits Belady's anomaly (more frames can increase faults).

## Q44
type: NAT
marks: 1
subject: os
topic: virtual-memory
answer: 1
difficulty: medium

A demand-paged system allocates **$3$ physical page frames** (initially empty) to a process that generates the following page reference string:

`1, 2, 3, 2, 4, 1, 5, 2, 1, 3, 4, 2`

Let $F_{\text{LRU}}$ and $F_{\text{FIFO}}$ be the total number of page faults under **LRU** and **FIFO**, respectively. What is the value of $F_{\text{LRU}} - F_{\text{FIFO}}$?

### Solution
1. **FIFO trace ($3$ frames `[oldest .. newest]`):**
   - `1, 2, 3`: $3$ faults $\to$ `[1, 2, 3]`
   - `2`: Hit
   - `4`: evict `1` $\to$ `[2, 3, 4]` (F4)
   - `1`: evict `2` $\to$ `[3, 4, 1]` (F5)
   - `5`: evict `3` $\to$ `[4, 1, 5]` (F6)
   - `2`: evict `4` $\to$ `[1, 5, 2]` (F7)
   - `1`: Hit
   - `3`: evict `1` $\to$ `[5, 2, 3]` (F8)
   - `4`: evict `5` $\to$ `[2, 3, 4]` (F9)
   - `2`: Hit
   Total $F_{\text{FIFO}} = \mathbf{9}$.

2. **LRU trace ($3$ frames `[LRU .. MRU]`):**
   - `1, 2, 3`: $3$ faults $\to$ `[1, 2, 3]`
   - `2`: Hit $\to$ `[1, 3, 2]`
   - `4`: evict `1` $\to$ `[3, 2, 4]` (F4)
   - `1`: evict `3` $\to$ `[2, 4, 1]` (F5)
   - `5`: evict `2` $\to$ `[4, 1, 5]` (F6)
   - `2`: evict `4` $\to$ `[1, 5, 2]` (F7)
   - `1`: Hit $\to$ `[5, 2, 1]`
   - `3`: evict `5` $\to$ `[2, 1, 3]` (F8)
   - `4`: evict `2` $\to$ `[1, 3, 4]` (F9)
   - `2`: evict `1` $\to$ `[3, 4, 2]` (F10)
   Total $F_{\text{LRU}} = \mathbf{10}$.

$$F_{\text{LRU}} - F_{\text{FIFO}} = 10 - 9 = \mathbf{1}$$

## Q45
type: MCQ
marks: 1
subject: os
topic: virtual-memory
answer: B
difficulty: easy

A CPU with a $40$-bit virtual address space and $8\text{ KB}$ pages has an **8-way set-associative TLB** containing **$256$ entries** in total. What is the **TLB tag width** (in bits) and the **TLB reach** (in MB), respectively?

(A) $22\text{ bits},\; 1\text{ MB}$
(B) $22\text{ bits},\; 2\text{ MB}$
(C) $23\text{ bits},\; 2\text{ MB}$
(D) $24\text{ bits},\; 2\text{ MB}$

### Solution
1. **Virtual Page Number (VPN) width:**
   - Page size $= 8\text{ KB} = 2^{13}\text{ B} \implies 13\text{ offset bits}$.
   - $\text{VPN} = 40 - 13 = 27\text{ bits}$.
2. **TLB set index, tag width, and reach:**
   - Number of sets $= \frac{256}{8} = 32 = 2^5 \implies 5\text{ set-index bits}$.
   - $\text{TLB tag} = 27 - 5 = \mathbf{22\text{ bits}}$.
   - $\text{TLB reach} = 256 \times 8\text{ KB} = 2^8 \times 2^{13}\text{ B} = 2^{21}\text{ B} = \mathbf{2\text{ MB}}$.

- **Why (A) is wrong:** Uses $4\text{ KB}$ pages instead of $8\text{ KB}$ pages when computing TLB reach.
- **Why (C) and (D) are wrong:** Miscompute the number of sets ($16$ or $8$ instead of $32$) when subtracting index bits from the $27$-bit VPN.

## Q46
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 137.5
difficulty: hard
pyq: 2020-53

Consider a paging system using a **3-level page table** in main memory and a **parallel TLB**:
- Each main memory access takes **$80\text{ ns}$**.
- The TLB lookup takes **$15\text{ ns}$** and has a hit ratio of **$90\%$**.
- The TLB is searched **in parallel** with the Level-1 page-table access in main memory:
  - On a TLB hit (guaranteed to be resident in RAM), the Level-1 memory access is aborted and the requested data word is fetched in $80\text{ ns}$ (so total time $= 15 + 80 = 95\text{ ns}$).
  - On a TLB miss, the Level-1 access already started completes at $80\text{ ns}$ (so the $15\text{ ns}$ TLB time is completely overlapped), followed sequentially by the Level-2 and Level-3 accesses ($80\text{ ns}$ each).
- Among references that miss in the TLB, **$2\%$** incur a page fault.
- Servicing a page fault takes **$8000\text{ ns}$** when the victim page is clean and **$16{,}000\text{ ns}$** when the victim page is dirty; **$25\%$** of evicted victims are dirty.
- After a page fault is serviced, reading the target data word takes one main memory access ($80\text{ ns}$), and TLB update overhead is negligible.

What is the **effective memory access time** (in **ns**) of this system?

### Solution
1. **TLB hit ($90\%$):**
   $$T_{\text{hit}} = 15 + 80 = 95\text{ ns}$$
2. **TLB miss ($10\%$):**
   - 3-level page-table walk (with Level 1 overlapped with TLB) $= 3 \times 80 = 240\text{ ns}$.
   - **No page fault ($98\%$ of misses):** $240 + 80\text{ (data)} = 320\text{ ns}$.
   - **Page fault ($2\%$ of misses):**
     - Average page-fault service time $= 0.75 \times 8000 + 0.25 \times 16{,}000 = 6000 + 4000 = 10{,}000\text{ ns}$.
     - Total cost $= 240 + 10{,}000 + 80 = 10{,}320\text{ ns}$.
   - Expected miss time:
     $$T_{\text{miss}} = 0.98 \times 320 + 0.02 \times 10{,}320 = 313.6 + 206.4 = 520\text{ ns}$$
3. **Overall EMAT:**
   $$\text{EMAT} = 0.90 \times 95 + 0.10 \times 520 = 85.5 + 52.0 = \mathbf{137.5\text{ ns}}$$

## Q47
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 25
difficulty: medium

A benchmark program generates $5 \times 10^6$ main-memory references on a demand-paged system (no TLB) where a normal RAM access takes $100\text{ ns}$. Servicing a page fault adds $2\text{ ms}$ of disk overhead if the evicted victim page is clean, or $6\text{ ms}$ of disk overhead if the victim page is dirty.

During the run, exactly **$50$ page faults** occur, and the total time spent across all $5 \times 10^6$ memory references (including page-fault servicing) is **$0.70\text{ seconds}$**. How many of the $50$ evicted victim pages were **dirty**?

### Solution
1. **Total time spent on normal RAM accesses (without disk overhead):**
   $$5 \times 10^6 \times 100\text{ ns} = 5 \times 10^8\text{ ns} = 0.50\text{ s}$$
2. **Remaining time spent on page-fault disk overhead:**
   $$0.70\text{ s} - 0.50\text{ s} = 0.20\text{ s} = 200\text{ ms}$$
3. **Solve for $d$ (number of dirty evictions, with $50 - d$ clean evictions):**
   $$2(50 - d) + 6d = 200 \implies 100 + 4d = 200 \implies 4d = 100 \implies d = \mathbf{25}$$

## Q48
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 2076
difficulty: hard
pyq: 2023-47

Consider a $128 \times 64$ floating-point matrix `B[128][64]` of `double` values (`sizeof(double) = 8` bytes), stored in **row-major** order and aligned to a page boundary. The system uses demand paging with a **$2\text{ KB}$** ($2048$-byte) page size and allocates **$4$ physical page frames** (initially empty) to the process, using the **Least Recently Used (LRU)** replacement policy.

The process executes the following two sequential loops (assume loop indices and `acc` stay in CPU registers):

```c
// Pass 1: forward row-major initialization
for (int i = 0; i < 128; i++)
    for (int j = 0; j < 64; j++)
        B[i][j] = 1.0;

// Pass 2: reverse column-major accumulation
for (int j = 63; j >= 0; j--)
    for (int i = 127; i >= 0; i--)
        acc += B[i][j];
```

What is the **total number of page faults** incurred across both passes?

### Solution
1. **Pages occupied by `B`:**
   - Each row has $64 \times 8 = 512\text{ bytes}$.
   - With a $2048$-byte page size, $2048 / 512 = 4$ rows fit per page $\implies$ `B` occupies $128 / 4 = 32$ pages ($P_0, P_1, \dots, P_{31}$).
2. **Pass 1 (forward row-major):**
   - Walks $P_0 \to P_1 \to \dots \to P_{31}$ sequentially, faulting once on each page $\implies \mathbf{32}$ page faults.
   - At the end of Pass 1, the $4$ LRU frames hold $\{P_{28}, P_{29}, P_{30}, P_{31}\}$.
3. **Pass 2 (reverse column-major):**
   - **`j = 63` (first column bottom-up):** `i = 127..0` touches $P_{31}, P_{30}, P_{29}, P_{28}$ (**4 hits** from Pass 1!), then faults on $P_{27}, P_{26}, \dots, P_0$ ($\mathbf{28}$ faults), ending with $\{P_3, P_2, P_1, P_0\}$.
   - **`j = 62` down to `0` ($63$ remaining columns):** Every column starts at $P_{31}$ (already evicted) and scans down through all $32$ pages, incurring $32$ faults per column: $63 \times 32 = \mathbf{2016}$ faults.

$$\text{Total page faults} = 32 + 28 + 2016 = \mathbf{2076}$$

## Q49
type: MCQ
marks: 2
subject: os
topic: virtual-memory
answer: C
difficulty: hard
pyq: 2010-24

A demand-paged system has **$10$ physical page frames**, all **initially empty**. A process references $40$ distinct virtual pages in the following $120$-reference sequence (two forward passes followed by one reverse pass):

$$(p_1, p_2, \dots, p_{40},\; p_1, p_2, \dots, p_{40},\; p_{40}, p_{39}, \dots, p_1)$$

Let $F_{\text{FIFO}}$, $F_{\text{LRU}}$, and $F_{\text{MRU}}$ be the total number of page faults under **FIFO**, **LRU**, and **Most Recently Used (MRU)** replacement, respectively. What is the ordered triple $(F_{\text{FIFO}}, F_{\text{LRU}}, F_{\text{MRU}})$?

(A) $(120, 120, 100)$
(B) $(110, 120, 100)$
(C) $(110, 110, 100)$
(D) $(110, 110, 110)$

### Solution
1. **FIFO ($F_{\text{FIFO}} = 110$):**
   - Pass 1 ($p_1 \dots p_{40}$): $40$ faults; frames end holding $\{p_{31}, \dots, p_{40}\}$.
   - Pass 2 ($p_1 \dots p_{40}$): starts at $p_1$ (already evicted!), so every page is evicted before being reached $\implies 40$ faults; frames again end holding $\{p_{31}, \dots, p_{40}\}$.
   - Pass 3 ($p_{40} \dots p_1$): the first $10$ accesses ($p_{40} \dots p_{31}$) are **all hits** ($10$ hits), followed by $30$ faults on $p_{30} \dots p_1$.
   - Total $F_{\text{FIFO}} = 40 + 40 + 30 = \mathbf{110}$.
2. **LRU ($F_{\text{LRU}} = 110$):**
   - Identical to FIFO here: Pass 1 ($40$ faults, ending with $\{p_{31}\dots p_{40}\}$), Pass 2 ($40$ faults, ending with $\{p_{31}\dots p_{40}\}$), Pass 3 ($10$ hits on $p_{40}\dots p_{31}$, then $30$ faults) $\implies \mathbf{110}$.
3. **MRU ($F_{\text{MRU}} = 100$):**
   - Pass 1 ($p_1 \dots p_{40}$): $p_1 \dots p_9$ stay untouched while $p_{10} \dots p_{40}$ keep replacing the MRU slot $\implies 40$ faults, ending with $\{p_1 \dots p_9, p_{40}\}$.
   - Pass 2 ($p_1 \dots p_{40}$): $p_1 \dots p_9$ all **hit** ($9$ hits!), then $p_{10} \dots p_{39}$ replace MRU ($30$ faults, leaving $\{p_1 \dots p_8, p_{39}, p_{40}\}$), and $p_{40}$ **hits** ($1$ hit!) $\implies 30$ faults.
   - Pass 3 ($p_{40} \dots p_1$): $p_{40}$ and $p_{39}$ **hit** ($2$ hits!), then $p_{38}$ replaces $p_{39}$ (MRU), $p_{37}$ replaces $p_{38}$, $\dots$, $p_9$ replaces $p_{10}$ ($30$ faults, leaving $\{p_1 \dots p_8, p_{40}, p_9\}$), and finally $p_8 \dots p_1$ all **hit** ($8$ hits!) $\implies 30$ faults.
   - Total $F_{\text{MRU}} = 40 + 30 + 30 = \mathbf{100}$.

- **Why (A) is wrong:** Overlooks the $10$ wrap-around hits at the start of the reverse Pass 3 under FIFO.
- **Why (B) is wrong:** Assumes LRU differs from FIFO on the reverse pass.
- **Why (D) is wrong:** Misses the $10$ hits per subsequent pass achieved by MRU.

## Q50
type: MSQ
marks: 2
subject: os
topic: virtual-memory
answer: A, B, D
difficulty: medium

Which of the following statements about **thrashing**, **working sets**, **Page-Fault Frequency (PFF)**, and **page-table status bits** is/are **TRUE**?

(A) Thrashing occurs when the combined working-set demand of active processes exceeds total physical frames, causing processes to spend most of their time waiting on paging I/O while CPU utilization collapses.
(B) Decreasing the degree of multiprogramming (by swapping out/suspending one or more processes) is an effective OS remedy for thrashing, whereas adding more processes makes thrashing worse.
(C) Under **global** page replacement, a thrashing process can never steal frames from other processes, automatically isolating thrashing to that single process.
(D) The **referenced** (access) bit in a PTE is set by hardware on memory access and periodically cleared by the OS to approximate LRU/working-set membership, whereas the **dirty** (modified) bit indicates whether a victim frame must be written back to disk on eviction.

### Solution
- **(A) TRUE:** This is the defining cause and symptom of thrashing ($\sum_i WSS_i > m$).
- **(B) TRUE:** Suspending a process frees its frames so the remaining processes fit their working sets in RAM.
- **(C) FALSE:** **Local** replacement isolates a process to its own frames; **global** replacement allows a thrashing process to steal frames from other processes and spread thrashing system-wide.
- **(D) TRUE:** Reference bits track recent usage (for Clock/NRU/Working Set), while dirty bits avoid unnecessary disk writes for unmodified victims.
