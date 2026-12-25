---
title: Operating Systems · Full Mock 03
duration: 55
created: 2026-12-25
description: 20 GATE-level OS questions (8×1-mark + 12×2-mark = 32 marks; 9 MCQ, 4 MSQ, 7 NAT; 6 easy, 10 medium, 4 hard) covering all 7 OS topics including File Systems & Disk I/O.
---

## Q1
type: MCQ
marks: 1
subject: os
topic: processes-threads
answer: C
difficulty: easy

Consider a process $P$ running in **user mode** in a POSIX-compliant operating system. Which one of the following events **CANNOT** trigger a transition from user mode to kernel mode?

(A) Process $P$ executes a machine instruction that divides an integer by zero.
(B) Process $P$ invokes the `getpid()` function to retrieve its own process identifier.
(C) Process $P$ calls `strlen(buf)` on a valid null-terminated string residing in $P$'s initialized data segment.
(D) The disk controller raises a hardware interrupt upon completing a DMA transfer for another waiting process.

### Solution
A transition from user mode to kernel mode happens only via a **trap/exception**, **system call**, or **hardware interrupt**:
- **(A) Triggers kernel mode:** Integer division by zero raises a synchronous hardware CPU exception (trap) handled by the OS kernel.
- **(B) Triggers kernel mode:** `getpid()` is a system call that executes a software trap into the kernel to inspect the PCB (in standard OS textbook/GATE semantics).
- **(C) CANNOT trigger kernel mode:** `strlen()` is a pure user-space library function that simply scans bytes in $P$'s already-mapped virtual memory until `'\0'` without invoking any system call or hardware trap.
- **(D) Triggers kernel mode:** Any hardware IRQ preempts the currently running user-mode instruction flow and vectors to the kernel's interrupt service routine.

## Q2
type: NAT
marks: 2
subject: os
topic: processes-threads
answer: 8
difficulty: medium

Consider the following C program executed on a POSIX operating system (assume every `fork()` call succeeds and standard output is unbuffered):

```c
#include <stdio.h>
#include <unistd.h>

int main(void) {
    if (fork() && fork()) {
        fork();
    }
    if (fork() || fork()) {
        printf("G");
    }
    return 0;
}
```

How many times is the character `'G'` printed in total across all processes?

### Solution
Trace the program in two stages (`fork()` returns `0` in the child and a positive PID in the parent):

1. **Stage 1 (`if (fork() && fork()) { fork(); }`):**
   - Start with $1$ initial process $P_0$.
   - First `fork()` creates $C_1$:
     - $C_1$ receives `0` $\implies$ short-circuits `&&`, skips the rest of the `if` ($1$ process reaches Stage 2).
     - $P_0$ receives $> 0$ $\implies$ calls the second `fork()`, creating $C_2$:
       - $C_2$ receives `0` $\implies$ `if` condition is false, skips body ($1$ process reaches Stage 2).
       - $P_0$ receives $> 0$ $\implies$ enters `if` body and calls `fork()`, creating $C_3$ ($2$ processes, $P_0$ and $C_3$, reach Stage 2).
   - Total processes entering Stage 2 $= 1 + 1 + 2 = \mathbf{4}$ processes.

2. **Stage 2 (`if (fork() || fork()) { printf("G"); }`):**
   - For each of the $4$ processes $X$ entering Stage 2:
     - $X$ calls the first `fork()`, creating child $Y$:
       - $X$ receives $> 0$ $\implies$ short-circuits `||` as **true** and prints `'G'` (**$1$ print**).
       - $Y$ receives `0` $\implies$ evaluates the second `fork()`, creating grandchild $Z$:
         - $Y$ receives $> 0$ $\implies$ condition is **true** and prints `'G'` (**$1$ print**).
         - $Z$ receives `0` $\implies$ `0 || 0` is **false** and prints **nothing** ($0$ prints).
   - Each of the $4$ Stage-1 processes produces $2$ prints of `'G'`.

$$\text{Total `'G'` characters printed} = 4 \times 2 = \mathbf{8}.$$

## Q3
type: MCQ
marks: 1
subject: os
topic: cpu-scheduling
answer: B
difficulty: easy

A multiprogramming uniprocessor system keeps $n$ independent processes resident in memory, where each process spends **$50\%$** of its time waiting for I/O. Assuming all I/O wait probabilities are independent, what is the **minimum** degree of multiprogramming $n$ needed to achieve **strictly greater than $95\%$** CPU utilization?

(A) $4$
(B) $5$
(C) $6$
(D) $20$

### Solution
With $n$ independent processes each waiting on I/O with probability $p = 0.5$, the probability that all $n$ processes are simultaneously waiting for I/O (CPU idle) is $p^n = (0.5)^n$. Hence:
$$\text{CPU utilization} = 1 - (0.5)^n > 0.95 \iff (0.5)^n < 0.05.$$
Check integer values of $n$:
- $n = 4$: $(0.5)^4 = 0.0625 \implies \text{utilization} = 93.75\% \le 95\%$.
- $n = 5$: $(0.5)^5 = 0.03125 < 0.05 \implies \text{utilization} = \mathbf{96.875\%} > 95\%$.

- **Why (A) is wrong:** Gives $93.75\%$, which is below $95\%$.
- **Why (C) is wrong:** $n = 6$ achieves $> 98\%$, not the *minimum* $n$ for $> 95\%$.
- **Why (D) is wrong:** Divides $1$ by $0.05$ linearly instead of using the exponential idle probability $p^n$.

## Q4
type: MCQ
marks: 2
subject: os
topic: cpu-scheduling
answer: C
difficulty: medium

Four processes $P_1, P_2, P_3, P_4$ arrive on a single-core CPU as shown below, where $X \ge 1$ is an unknown positive integer burst time (ignore context-switch overhead; ties in remaining burst time are broken in favor of **earlier arrival time**):

| Process | Arrival Time (ms) | CPU Burst (ms) |
| :--- | :--- | :--- |
| $P_1$ | $0$ | $7$ |
| $P_2$ | $1$ | $4$ |
| $P_3$ | $3$ | $X$ |
| $P_4$ | $5$ | $2$ |

Under **preemptive Shortest Remaining Time First (SRTF)** scheduling, the average waiting time of the four processes is **$3.50\text{ ms}$**. What is the value of $X$?

(A) $2$
(B) $3$
(C) $4$
(D) $5$

### Solution
Trace the initial schedule up to $t = 3$:
- $[0, 1]$: $P_1(7)$ runs $\to P_1(6)$ remaining.
- $[1, 3]$: $P_2(4)$ arrives at $t=1$ and preempts $P_1(6) \to P_2(2)$ remaining at $t = 3$.

At $t = 3$, ready processes are $P_1(6)$, $P_2(2)$, and $P_3(X)$:
- **If $X = 2$:** Tie between $P_2(2)$ and $P_3(2)$ favors earlier arrival $P_2$, so $P_2$ finishes at $5$ ($\text{WT}_2 = 0$). At $t=5$, $P_3(2)$ beats $P_4(2)$ (earlier arrival) and runs $[5, 7]$ ($\text{WT}_3 = 2$), then $P_4$ runs $[7, 9]$ ($\text{WT}_4 = 2$), and $P_1$ runs $[9, 15]$ ($\text{WT}_1 = 8$). Average $\text{WT} = \frac{8 + 0 + 2 + 2}{4} = 3.00\text{ ms}$.
- **If $X \ge 3$:**
  - At $t=3$, $P_2(2) < P_3(X) \implies P_2$ runs $[3, 5]$ and finishes at $5$ ($\text{WT}_2 = 0$).
  - At $t=5$, $P_4(2) < P_3(X)$ (and $P_4(2) < P_1(6)$) $\implies P_4$ runs $[5, 7]$ and finishes at $7$ ($\text{WT}_4 = 0$).
  - At $t=7$, compare $P_3(X)$ and $P_1(6)$:
    - For $3 \le X \le 6$: $P_3$ runs $[7, 7 + X]$ ($\text{WT}_3 = 7 - 3 = 4$), and $P_1$ runs $[7 + X, 13 + X]$ ($\text{WT}_1 = 7 + X - 1 = 6 + X$).
      $$\text{Average WT} = \frac{(6 + X) + 0 + 4 + 0}{4} = \frac{10 + X}{4} = 3.50 \implies 10 + X = 14 \implies X = \mathbf{4}.$$
    - For $X > 6$: $P_1$ runs $[7, 13]$ ($\text{WT}_1 = 6$) and $P_3$ runs $[13, 13 + X]$ ($\text{WT}_3 = 10$), giving $\text{Average WT} = \frac{16}{4} = 4.00\text{ ms}$.

Hence the unique burst time is $X = \mathbf{4}$ (**C**).

- **Why (A) is wrong:** Gives average waiting time $3.00\text{ ms}$.
- **Why (B) is wrong:** Gives average waiting time $3.25\text{ ms}$.
- **Why (D) is wrong:** Gives average waiting time $3.75\text{ ms}$.

## Q5
type: NAT
marks: 2
subject: os
topic: cpu-scheduling
answer: 600
difficulty: hard
pyq: 2014s2-32

Three processes $P_1, P_2, P_3$ arrive on a uniprocessor time-sharing system at $t = 0\text{ ms}$, $t = 5\text{ ms}$, and $t = 10\text{ ms}$, respectively. The CPU is scheduled using **Round Robin (RR)** with time quantum $q = 40\text{ ms}$ (ignore context-switch overhead). Each process executes an infinite loop of a fixed CPU computation followed by an I/O operation on its own dedicated I/O device (so I/O operations of different processes overlap without contention):

| Process | Arrival Time (ms) | CPU per iteration (ms) | I/O per iteration (ms) |
| :--- | :--- | :--- | :--- |
| $P_1$ | $0$ | $70$ | $75$ |
| $P_2$ | $5$ | $160$ | $200$ |
| $P_3$ | $10$ | $120$ | $250$ |

Whenever a newly arriving process or an I/O-completing process enters the ready queue at the exact same instant a running process's quantum expires, the newly arriving/returning process is placed ahead of the preempted process.

At what time (in **ms**) does process **$P_3$ complete its first I/O operation**?

### Solution
Trace the ready queue and execution intervals carefully:
1. **$[0, 40]$:** $P_1(70)$ runs $40\text{ ms}$ ($30$ left). Meanwhile $P_2$ arrives at $t=5$ and $P_3$ arrives at $t=10$. At $t=40$, $P_1$ is preempted $\implies$ Queue: `[P2(160), P3(120), P1(30)]`.
2. **$[40, 80]$:** $P_2$ runs $40\text{ ms}$ ($120$ left). Queue: `[P3(120), P1(30), P2(120)]`.
3. **$[80, 120]$:** $P_3$ runs $40\text{ ms}$ ($80$ left). Queue: `[P1(30), P2(120), P3(80)]`.
4. **$[120, 150]$:** $P_1$ needs only $30\text{ ms}$, so it finishes its 1st CPU burst at **$t = 150$** and enters I/O during **$[150, 225]$**. Queue: `[P2(120), P3(80)]`.
5. **$[150, 190]$:** $P_2$ runs $40\text{ ms}$ ($80$ left). Queue: `[P3(80), P2(80)]`.
6. **$[190, 230]$:** $P_3$ runs $40\text{ ms}$ ($40$ left). **Crucial event at $t = 225$:** $P_1$ completes its I/O and enters the ready queue (`[P2(80), P1(70)]`) **before** $P_3$ is preempted at $t = 230$!
   - Queue at $t = 230$: `[P2(80), P1(70), P3(40)]`.
7. **$[230, 270]$:** $P_2$ runs $40\text{ ms}$ ($40$ left). Queue: `[P1(70), P3(40), P2(40)]`.
8. **$[270, 310]$:** $P_1$ runs $40\text{ ms}$ ($30$ left in its 2nd iteration). Queue: `[P3(40), P2(40), P1(30)]`.
9. **$[310, 350]$:** $P_3$ runs its remaining $40\text{ ms}$ and completes its 1st CPU burst at **$t = 350\text{ ms}$**, immediately starting its $250\text{ ms}$ I/O operation.

Therefore, $P_3$ completes its first I/O operation at:
$$350 + 250 = \mathbf{600\text{ ms}}.$$

## Q6
type: MCQ
marks: 1
subject: os
topic: concurrency-synchronization
answer: B
difficulty: medium

Consider the following modified two-process entry/exit protocol based on Peterson's solution for processes $P_0$ and $P_1$ ($j = 1 - i$), sharing `boolean flag[2] = {false, false};` and `int turn;`, where the two assignments in the entry section have been **swapped** (`turn = j` precedes `flag[i] = true`):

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

Assuming sequential consistency, which one of the following statements is **TRUE**?

(A) It still satisfies Mutual Exclusion, Progress, and Bounded Waiting.
(B) It **violates Mutual Exclusion** (both $P_0$ and $P_1$ can enter the critical section simultaneously).
(C) It satisfies Mutual Exclusion, but violates Progress due to deadlock.
(D) It satisfies Mutual Exclusion and Progress, but violates Bounded Waiting.

### Solution
Trace the following preemptive interleaving from `flag = {false, false}`:
1. $P_0$ executes `turn = 1;` and is preempted **before** setting `flag[0] = true`.
2. $P_1$ executes `turn = 0;`, sets `flag[1] = true;`, and checks `while (flag[0] && turn == 0)`: since `flag[0]` is still `false`, $P_1$ exits the loop and **enters the Critical Section**.
3. $P_0$ resumes, sets `flag[0] = true;`, and checks `while (flag[1] && turn == 1)`: since `turn` is currently `0` ($\neq 1$), the condition is false, so $P_0$ **also enters the Critical Section**!

Both processes are inside the Critical Section at the same time, so **Mutual Exclusion is violated** (**B**).

- **Why (A), (C), and (D) are wrong:** Swapping the order of announcing intent (`flag[i] = true`) and yielding priority (`turn = j`) breaks Peterson's mutual exclusion invariant.

## Q7
type: MSQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: A, B, D
difficulty: hard
pyq: 2024s2-36

Consider two concurrent threads $T_1$ and $T_2$ sharing two binary semaphores `s1` and `s2` (both initialized to **`1`**) and a shared integer `x` (initialized to **`1`**). Assume `printf` is unbuffered and flushes immediately:

```c
// Thread T1                 // Thread T2
wait(s1);                    wait(s2);
x = x + 2;                   x = x * 3;
wait(s2);                    wait(s1);
printf("T1:%d ", x);         printf("T2:%d ", x);
signal(s2);                  signal(s1);
signal(s1);                  signal(s2);
```

Which of the following execution outcomes is/are **POSSIBLE** when $T_1$ and $T_2$ run concurrently?

(A) `T1` prints `T1:3` first, and then `T2` prints `T2:9`.
(B) `T2` prints `T2:3` first, and then `T1` prints `T1:5`.
(C) `T1` prints `T1:5` first, and then `T2` prints `T2:5`.
(D) Both `T1` and `T2` deadlock before either thread prints anything.

### Solution
Analyze how `s1` and `s2` control entry to the `printf` statements:
- **(A) POSSIBLE:** $T_1$ executes completely before $T_2$ starts: $T_1$ acquires `s1` and `s2`, computes `x = 1 + 2 = 3`, prints **`T1:3`**, and releases `s2, s1`. Then $T_2$ acquires `s2` and `s1`, computes `x = 3 * 3 = 9`, and prints **`T2:9`**.
- **(B) POSSIBLE:** $T_2$ executes completely before $T_1$ starts: $T_2$ computes `x = 1 * 3 = 3`, prints **`T2:3`**, and releases `s1, s2`. Then $T_1$ computes `x = 3 + 2 = 5` and prints **`T1:5`**.
- **(C) IMPOSSIBLE:** For $T_1$ to print `T1:5`, $T_2$ must have already executed `x = x * 3`. However, `T2` only executes `x = x * 3` while holding `s2`, and it does **not** release `s2` until its very last line (`signal(s2)`), which happens **after** `T2` prints `T2:3` and holds `s1` too. Since `T1` needs both `s1` and `s2` to print, `T1` can never print `T1:5` before `T2` prints.
- **(D) POSSIBLE:** $T_1$ executes `wait(s1)` (`s1 = 0`), then $T_2$ executes `wait(s2)` (`s2 = 0`). After updating `x`, $T_1$ blocks on `wait(s2)` while holding `s1`, and $T_2$ blocks on `wait(s1)` while holding `s2` — a circular-wait **deadlock** in which neither thread reaches `printf`.

## Q8
type: NAT
marks: 2
subject: os
topic: concurrency-synchronization
answer: 14
difficulty: medium

Two concurrent threads $T_1$ and $T_2$ share a global integer `count` initialized to **`0`**, with no synchronization locks. Each thread independently executes the following loop (assume `i` is a thread-private register variable):

```c
for (int i = 0; i < 6; i++) {
    count = count + 1;
}
```

Each execution of `count = count + 1` consists of three separate atomic machine instructions:
1. `load count into local register`,
2. `increment register by 1`, and
3. `store register back to count`.

Let $m$ and $M$ denote the **minimum** and **maximum** possible final values of `count` after both threads finish. What is the value of $m + M$?

### Solution
1. **Maximum ($M = 12$):**
   - If the two threads run sequentially (no lost updates), all $6 + 6 = 12$ increments take effect $\implies M = \mathbf{12}$.
2. **Minimum ($m = 2$):**
   - First, prove $m \ge 2$: Every value ever stored into `count` is at least $0 + 1 = 1$. Suppose without loss of generality that $T_2$ performs the very last `store` (in iteration $i = 5$). By program order, $T_2$'s earlier iteration $i = 4$ has already stored a value $\ge 1$ into `count` **before** $T_2$'s iteration $i = 5$ executes its `load`. Thus $T_2$'s final `load` must read a value $\ge 1$, so its final `store` writes at least $1 + 1 = 2$.
   - Next, construct an interleaving achieving $m = 2$:
     1. $T_1$ loads `count = 0` (iteration `0`) and stalls before storing.
     2. $T_2$ runs iterations `0..4` completely (`count` becomes `5`).
     3. $T_1$ stores `1` (`count = 1`, finishing iteration `0`).
     4. $T_2$ loads `count = 1` (its final iteration `5`) and stalls before storing.
     5. $T_1$ runs its remaining iterations `1..5` completely (`count` becomes `6`).
     6. $T_2$ stores `1 + 1 = 2` (`count = 2`), overwriting $T_1$'s updates!

$$m + M = 2 + 12 = \mathbf{14}.$$

## Q9
type: MCQ
marks: 1
subject: os
topic: deadlock
answer: B
difficulty: easy

Consider a snapshot of a system with three processes $\{P_1, P_2, P_3\}$ and two resource types $R_1$ (**$2$ identical instances**) and $R_2$ (**$1$ instance**):
- $P_1$ currently holds $1$ instance of $R_1$ and requests $1$ instance of $R_2$.
- $P_2$ currently holds $1$ instance of $R_2$ and requests $1$ instance of $R_1$.
- $P_3$ currently holds $1$ instance of $R_1$ and has no pending resource requests.

Which one of the following statements is **TRUE**?

(A) The system is deadlocked because the Resource Allocation Graph contains the directed cycle $P_1 \to R_2 \to P_2 \to R_1 \to P_1$.
(B) The system is **not** deadlocked because $P_3$ can finish and release its instance of $R_1$, allowing $P_2$ and then $P_1$ to complete.
(C) The system is deadlocked because $R_2$ has only one instance and participates in a cycle.
(D) Avoiding deadlock here is impossible unless $P_1$ preemptively releases $R_1$ before requesting $R_2$.

### Solution
With multi-instance resources, a cycle in the Resource Allocation Graph is a **necessary** condition for deadlock, **not a sufficient** condition:
- Although $P_1 \to R_2 \to P_2 \to R_1 \to P_1$ forms a cycle, $P_3$ holds the second instance of $R_1$ and has no outstanding requests.
- Therefore, $P_3$ finishes and releases its $R_1$ instance $\to$ $P_2$ acquires $R_1$, completes, and releases $R_1$ and $R_2$ $\to$ $P_1$ acquires $R_2$ and completes.

Hence the system is **not deadlocked** (**B**).

- **Why (A) and (C) are wrong:** Confuse single-instance RAG cycle sufficiency with a multi-instance RAG where $R_1$ has $2$ instances.
- **Why (D) is wrong:** All three processes already finish cleanly without preemption.

## Q10
type: MCQ
marks: 2
subject: os
topic: deadlock
answer: B
difficulty: medium

A system runs Banker's deadlock avoidance algorithm across four processes $\{P_0, P_1, P_2, P_3\}$ sharing three resource types $(A, B, C)$ with $\text{Available} = (2, 2, 2)$ and the following `Allocation` and `Max` matrices:

| Process | Allocation $(A, B, C)$ | Max $(A, B, C)$ |
| :--- | :--- | :--- |
| $P_0$ | $(1, 1, 2)$ | $(4, 3, 3)$ |
| $P_1$ | $(2, 0, 1)$ | $(3, 2, 3)$ |
| $P_2$ | $(2, 1, 1)$ | $(6, 1, 3)$ |
| $P_3$ | $(1, 1, 1)$ | $(2, 2, 2)$ |

Consider two **independent** resource requests starting from this exact snapshot:
- **Request X:** $P_1$ requests $(1, 0, 2)$.
- **Request Y:** $P_0$ requests $(0, 2, 0)$.

Which of these requests can be **safely granted immediately**?

(A) Both Request X and Request Y can be granted.
(B) **Only Request X** can be granted.
(C) **Only Request Y** can be granted.
(D) Neither Request X nor Request Y can be granted.

### Solution
Compute $\text{Need} = \text{Max} - \text{Allocation}$:
- $P_0$: $(3, 2, 1)$
- $P_1$: $(1, 2, 2)$
- $P_2$: $(4, 0, 2)$
- $P_3$: $(1, 1, 1)$

1. **Test Request X ($P_1$ requests $(1, 0, 2)$):**
   - $(1, 0, 2) \le \text{Need}_1 = (1, 2, 2)$ and $(1, 0, 2) \le \text{Available} = (2, 2, 2)$.
   - Tentative state: $\text{Work} = (2, 2, 2) - (1, 0, 2) = (1, 2, 0)$, $\text{Alloc}'_1 = (3, 0, 3)$, $\text{Need}'_1 = (0, 2, 0)$.
   - Safety check:
     - $P_1$ can finish immediately since $\text{Need}'_1 = (0, 2, 0) \le (1, 2, 0)$, releasing $\text{Alloc}'_1 \implies \text{Work} = (4, 2, 3)$.
     - Now $\text{Work} = (4, 2, 3)$ satisfies $P_3(1, 1, 1)$, $P_0(3, 2, 1)$, and $P_2(4, 0, 2)$!
   - Safe sequence $\langle P_1, P_3, P_0, P_2 \rangle$ exists $\implies$ **Request X can be granted**.

2. **Test Request Y ($P_0$ requests $(0, 2, 0)$):**
   - $(0, 2, 0) \le \text{Need}_0 = (3, 2, 1)$ and $(0, 2, 0) \le \text{Available} = (2, 2, 2)$.
   - Tentative state: $\text{Work} = (2, 2, 2) - (0, 2, 0) = (2, 0, 2)$, $\text{Alloc}'_0 = (1, 3, 2)$, $\text{Need}'_0 = (3, 0, 1)$.
   - Safety check against $\text{Work} = (2, 0, 2)$:
     - $P_0$ needs $A = 3 > 2$; $P_1$ needs $B = 2 > 0$; $P_2$ needs $A = 4 > 2$; $P_3$ needs $B = 1 > 0$.
     - **No** process can finish $\implies$ unsafe state $\implies$ **Request Y cannot be granted**.

Hence only Request X can be granted (**B**).

## Q11
type: MSQ
marks: 1
subject: os
topic: memory-management
answer: A, B, D
difficulty: easy

Which of the following statements regarding memory management, address binding, and fragmentation is/are **TRUE**?

(A) Pure paging eliminates external fragmentation completely, though a process can still experience internal fragmentation in its final allocated page.
(B) Pure segmentation (without paging) allocates variable-sized contiguous blocks in physical memory and is therefore susceptible to external fragmentation.
(C) Compile-time (absolute) address binding allows a running process to be freely relocated to any base address in physical RAM at execution time without modifying the binary.
(D) For a fixed virtual address space size, doubling the page size halves the number of Virtual Page Numbers (and hence halves the number of entries in a single-level page table).

### Solution
- **(A) TRUE:** Every page matches any free physical frame (zero external fragmentation), while unused bytes at the end of a process's segment/image inside its last page cause internal fragmentation.
- **(B) TRUE:** Variable-length contiguous segments leave variable-sized free holes between segments, causing external fragmentation.
- **(C) FALSE:** Compile-time binding embeds fixed absolute physical addresses into machine instructions; relocating a running process in RAM requires **execution-time (dynamic)** address binding via hardware relocation/MMU.
- **(D) TRUE:** $\text{Pages} = \text{VAS} / \text{Page Size}$, so doubling page size halves the entry count of a single-level page table.

## Q12
type: MCQ
marks: 2
subject: os
topic: memory-management
answer: A
difficulty: medium

A byte-addressable CPU uses $24$-bit logical addresses, $24$-bit physical addresses, and **$16\text{ KB}$** pages. A process's page table currently holds the following entries (in hexadecimal):

| Virtual Page Number (VPN) | Physical Frame Number (PFN) |
| :--- | :--- |
| `0x068` | `0x1B3` |
| `0x069` | `0x1B2` |
| `0x1A3` | `0x0D5` |
| `0x1A5` | `0x0D4` |

Suppose the MMU translates a logical address to **physical address `0x354B8C`**. Assuming a one-to-one mapping for the shown entries, which one of the following is the corresponding **logical address**?

(A) `0x68CB8C`
(B) `0x1A3B8C`
(C) `0x68DB8C`
(D) `0x694B8C`

### Solution
1. **Determine offset and PFN/VPN bit widths:**
   - Page size $= 16\text{ KB} = 2^{14}\text{ bytes} \implies 14\text{ offset bits}$ and $24 - 14 = 10\text{ VPN/PFN bits}$.
2. **Split physical address `0x354B8C`:**
   - Last `3` hex digits (`B8C`) give $12$ offset bits; take $14 - 12 = 2$ more bits from the right side of hex digit `4` (`0100`): split as `01 | 00`.
   - **PFN ($10$ bits):** `3` (`0011`) + `5` (`0101`) + `01` = `00 1101 0101` = **`0x0D5`**.
   - **Offset ($14$ bits):** `00` + `B8C` = `00 1011 1000 1100`.
3. **Look up VPN and reassemble logical address:**
   - From the table, PFN `0x0D5` maps to **VPN `0x1A3`** (`01 1010 0011` in $10$-bit binary).
   - Concatenate `[10-bit VPN | 2-bit upper offset | 12-bit lower offset]`:
     `01 1010 0011` + `00` + `B8C` = `0110 1000 1100` + `B8C` = **`0x68CB8C`**.

- **Why (B) is wrong:** Pastes `0x1A3` directly into the upper $12$ bits without left-shifting by $2$ bits for the $14$-bit offset.
- **Why (C) is wrong:** Keeps the `01` bits of nibble `4` inside the offset (`0011` + `01` = `D` instead of `00` = `C`).
- **Why (D) is wrong:** Picks VPN `0x1A5` by mis-splitting `0x354` as `0x0D4`.

## Q13
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 80
difficulty: medium

A byte-addressable CPU has a **$36$-bit** virtual address space, a **$32$-bit** physical address space, and **$4\text{ KB}$** pages. Each Page Table Entry (PTE) at both levels holds a Physical Frame Number along with $1$ valid bit, $1$ dirty bit, and $2$ protection bits, padded up to the **minimum power-of-2 number of bytes**.

The OS uses a **2-level page table**:
- Each **inner** page table fits inside **exactly one $4\text{ KB}$ page** and is allocated on demand only when it maps at least one allocated virtual page.
- The **outer** page directory covers all remaining upper VPN bits and is always fully resident in contiguous memory.

A process allocates **only** three virtual memory regions:
1. $2\text{ MB}$ starting at `0x0_0000_0000`,
2. $6\text{ MB}$ starting at `0x0_4000_0000`, and
3. $1\text{ MB}$ starting at `0xF_FFF0_0000`.

What is the **total memory (in KB)** occupied by the outer page directory and all allocated inner page tables for this process?

### Solution
1. **Offset, VPN, and PTE size:**
   - Page size $= 4\text{ KB} = 2^{12}\text{ B} \implies 12\text{ offset bits}$, $\text{VPN} = 36 - 12 = 24\text{ bits}$.
   - $\text{PFN} = 32 - 12 = 20\text{ bits}$. Total required bits $= 20 + 4 = 24\text{ bits}$.
   - Minimum power-of-2 bytes $\ge 24\text{ bits}$ is **$4\text{ bytes}$** ($32\text{ bits}$).
2. **2-level partition:**
   - Entries per $4\text{ KB}$ inner page table $= \frac{4096}{4} = 1024 = 2^{10} \implies 10\text{ inner index bits}$.
   - Each inner page table spans $1024 \times 4\text{ KB} = 4\text{ MB} = \text{0x0040_0000}$.
   - Remaining outer directory index $= 24 - 10 = 14\text{ bits}$ ($2^{14} = 16{,}384$ entries).
3. **Outer page directory size:**
   $$16{,}384 \times 4\text{ bytes} = 65{,}536\text{ bytes} = \mathbf{64\text{ KB}}\text{ (16 pages)}.$$
4. **Allocated inner page tables (each $4\text{ KB}$):**
   - Region 1 ($2\text{ MB}$ at `0x0_0000_0000`): fits in outer index `0` $\implies 1$ inner table.
   - Region 2 ($6\text{ MB}$ at `0x0_4000_0000`): `0x0_4000_0000` is $4\text{ MB}$-aligned (outer index `0x0100`), spanning $6\text{ MB}$ across `0x0100` and `0x0101` $\implies 2$ inner tables.
   - Region 3 ($1\text{ MB}$ at `0xF_FFF0_0000`): sits inside outer index `0x3FFF` (`0xF_FFC0_0000`–`0xF_FFFF_FFFF`) $\implies 1$ inner table.
   - Total inner page tables $= 1 + 2 + 1 = 4 \implies 4 \times 4\text{ KB} = \mathbf{16\text{ KB}}$.

$$\text{Total page-table memory} = 64 + 16 = \mathbf{80\text{ KB}}.$$

## Q14
type: MSQ
marks: 1
subject: os
topic: virtual-memory
answer: A, B, D
difficulty: easy

In a demand-paged virtual memory system, which of the following tasks are performed by the **OS kernel (software)** rather than directly by the **MMU hardware**?

(A) Choosing a victim physical frame and scheduling disk I/O to fetch the missing page upon a page fault.
(B) Updating the faulting page's Page Table Entry (valid bit and PFN) after the page is loaded from backing store.
(C) Translating a virtual address using the page table on each memory access and raising a trap if the valid bit is `0`.
(D) Returning from the page-fault exception handler to restart the interrupted user-mode instruction.

### Solution
- **(A) OS kernel:** Page-replacement victim selection and disk I/O scheduling are OS software responsibilities.
- **(B) OS kernel:** The kernel updates PTEs in RAM once the missing page finishes loading from swap/file.
- **(C) MMU hardware:** Hardware performs address translation, checks valid/protection bits, and raises the page-fault hardware exception when `valid == 0`.
- **(D) OS kernel:** The kernel's trap handler returns control and restarts the faulting instruction.

## Q15
type: MCQ
marks: 1
subject: os
topic: virtual-memory
answer: B
difficulty: medium

A paging system uses a **single-level** page table in main memory and a **parallel Translation Lookaside Buffer (TLB)** (the TLB search begins simultaneously with the page-table lookup in main memory):
- TLB lookup takes **$10\text{ ns}$** with a hit ratio of **$85\%$**.
- Main memory access takes **$80\text{ ns}$**.
- On a TLB hit, the ongoing page-table memory lookup is aborted and the target data word is fetched from main memory (taking $10 + 80 = 90\text{ ns}$ total).
- On a TLB miss, the ongoing page-table lookup finishes at $80\text{ ns}$ (completely overlapping the $10\text{ ns}$ TLB check), followed by fetching the data word from main memory.

Assuming no page faults occur, what is the **Effective Memory Access Time (EMAT)**?

(A) $99.0\text{ ns}$
(B) $100.5\text{ ns}$
(C) $102.0\text{ ns}$
(D) $112.5\text{ ns}$

### Solution
Compute the hit and miss access times carefully:
- **TLB hit ($85\%$):** $10 + 80 = 90\text{ ns}$.
- **TLB miss ($15\%$):** Since the TLB check runs in parallel with the page-table read, the translation step finishes in $\max(10, 80) = 80\text{ ns}$, plus $80\text{ ns}$ for the data word $= 160\text{ ns}$.

$$\text{EMAT} = 0.85(90) + 0.15(160) = 76.5 + 24.0 = \mathbf{100.5\text{ ns}}.$$

- **Why (A) is wrong:** Arithmetic error on $0.85 \times 90$ or uses $150\text{ ns}$ on a miss.
- **Why (C) is wrong:** Treats the TLB as **serial** on a miss ($10 + 160 = 170\text{ ns}$, giving $76.5 + 25.5 = 102.0\text{ ns}$).
- **Why (D) is wrong:** Charges an extra main-memory access on a miss.

## Q16
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 896
difficulty: medium

A byte-addressable computer has a **$36$-bit** virtual address space, a **$32$-bit** physical address space, and **$16\text{ KB}$** pages. Its **fully associative** TLB has a **TLB reach of $2\text{ MB}$**. Each TLB entry stores:
- a $10$-bit Address Space Identifier (ASID),
- the Virtual Page Number (VPN) tag,
- the Physical Frame Number (PFN), and
- $4$ control/status bits,

padded up to the **minimum whole number of bytes** per entry. What is the **total storage size (in bytes)** of this TLB?

### Solution
1. **Number of TLB entries from TLB reach:**
   $$\text{Entries} = \frac{\text{TLB reach}}{\text{Page size}} = \frac{2\text{ MB}}{16\text{ KB}} = \frac{2^{21}}{2^{14}} = 2^7 = \mathbf{128}.$$
2. **Field widths per entry:**
   - Page size $= 16\text{ KB} = 2^{14}\text{ B} \implies 14\text{ offset bits}$.
   - Fully associative TLB stores the full VPN as tag: $\text{VPN} = 36 - 14 = 22\text{ bits}$.
   - $\text{PFN} = 32 - 14 = 18\text{ bits}$.
   - Total bits per entry $= 10\text{ (ASID)} + 22\text{ (VPN)} + 18\text{ (PFN)} + 4\text{ (control)} = 54\text{ bits}$.
   - Minimum whole bytes per entry $= \lceil 54 / 8 \rceil = \mathbf{7\text{ bytes}}$.
3. **Total TLB storage:**
   $$128 \times 7\text{ bytes} = \mathbf{896\text{ bytes}}.$$

## Q17
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 7
difficulty: hard
pyq: 2025s1-44

A demand-paged system has **$3$ physical page frames** (initially empty) and uses a **bounded-lookahead Optimal** page replacement policy: whenever a page fault at step $i$ (1-indexed) requires evicting a resident page, the OS can inspect **only the next $3$ future references** (steps $i+1, i+2, i+3$). Among the $3$ resident pages, it evicts the one whose first appearance within $\{i+1, i+2, i+3\}$ is farthest in the future; if **two or more** resident pages do not appear at all within $\{i+1, i+2, i+3\}$, the tie is broken by **FIFO** (evicting whichever of those absent pages was loaded earliest into memory).

How many **page faults** occur on the following $9$-reference page sequence?

`2, 1, 7, 3, 1, 4, 1, 5, 2`

### Solution
Track each step (`i = 1..9`), recording load order `[oldest .. newest]`:
1. **`i = 1` (`2`):** Fault #1 $\to$ `[2]`.
2. **`i = 2` (`1`):** Fault #2 $\to$ `[2, 1]`.
3. **`i = 3` (`7`):** Fault #3 $\to$ `[2, 1, 7]`.
4. **`i = 4` (`3`):** Fault #4. Lookahead $\{5, 6, 7\} =$ `1, 4, 1`.
   - Resident `{2, 1, 7}`: `1` appears at $i=5$, while **`2` and `7` do not appear** in `{1, 4, 1}`.
   - FIFO tie-break among `{2, 7}`: `2` was loaded at `1` (before `7` at `3`) $\implies$ evict **`2`**. Frames: `[1, 7, 3]`. *(Note: Full OPT would look ahead to `i=9` and keep `2`!)*
5. **`i = 5` (`1`):** Hit! Frames: `[1, 7, 3]`.
6. **`i = 6` (`4`):** Fault #5. Lookahead $\{7, 8, 9\} =$ `1, 5, 2`.
   - Resident `{1, 7, 3}`: `1` appears at $i=7$, while **`7` and `3` do not appear** in `{1, 5, 2}`.
   - FIFO tie-break among `{7, 3}`: `7` was loaded at `3` (before `3` at `4`) $\implies$ evict **`7`**. Frames: `[1, 3, 4]`.
7. **`i = 7` (`1`):** Hit! Frames: `[1, 3, 4]`.
8. **`i = 8` (`5`):** Fault #6. Lookahead $\{9\} =$ `2`.
   - None of `{1, 3, 4}` appear in `{2}`.
   - FIFO tie-break: `1` was loaded at `2` (earliest) $\implies$ evict **`1`**. Frames: `[3, 4, 5]`.
9. **`i = 9` (`2`):** Fault #7 $\to$ evicts `3`, frames `[4, 5, 2]`.

Total page faults $= \mathbf{7}$.

## Q18
type: MSQ
marks: 1
subject: os
topic: file-systems-io
answer: A, B, D
difficulty: easy

Which of the following statements regarding **directory structures** and **disk free-space management** is/are **TRUE**?

(A) On a disk containing $2^{30}$ blocks of $4\text{ KB}$ each, a free-space bitmap ($1$ bit per block) occupies $128\text{ MB}$.
(B) In an unsorted linear-list directory, creating a new file requires scanning the entire directory to verify that the chosen filename does not already exist.
(C) Using a linked free-space list on disk (without caching free-block pointers in RAM), allocating $k$ free blocks requires $O(1)$ disk block reads regardless of $k$.
(D) Increasing the file-system block size improves sequential I/O throughput by requiring fewer block pointers and seeks, at the expense of greater internal fragmentation in the last block of small files.

### Solution
- **(A) TRUE:** $2^{30}\text{ bits} = 2^{30} / 8 = 2^{27}\text{ bytes} = 128\text{ MB}$.
- **(B) TRUE:** Without hashing or sorting, uniqueness of the new filename must be checked across every directory entry.
- **(C) FALSE:** In an uncached linked free list, traversing $k$ free blocks requires reading each free block from disk to retrieve the pointer to the next free block, taking $\Theta(k)$ disk reads.
- **(D) TRUE:** Larger blocks reduce metadata/seek overhead per byte while wasting more space in the trailing partial block.

## Q19
type: MCQ
marks: 2
subject: os
topic: file-systems-io
answer: B
difficulty: medium

A Unix-like file system uses **$2\text{ KB}$ ($2048$-byte)** disk blocks and **$4$-byte** disk block pointers. Each inode holds:
- `12` direct block pointers,
- `1` single-indirect block pointer,
- `1` double-indirect block pointer, and
- `1` triple-indirect block pointer.

Assume a large file's **inode is already cached in main memory**, while **none** of its indirect blocks or data blocks are in the buffer cache. Two separate single-byte `read()` operations are performed independently (starting from an empty indirect/data cache each time):
1. Reading $1$ byte at byte offset **$513\text{ MB}$** ($513 \times 2^{20}$ bytes), and
2. Reading $1$ byte at byte offset **$514\text{ MB}$** ($514 \times 2^{20}$ bytes).

How many **disk block reads** are required for offset **$513\text{ MB}$** and offset **$514\text{ MB}$**, respectively?

(A) `3`, `3`
(B) `3`, `4`
(C) `4`, `4`
(D) `4`, `5`

### Solution
1. **Pointers per indirect block and level ranges:**
   - Block size $= 2048 = 2^{11}\text{ bytes}$.
   - Pointers per indirect block $= \frac{2048}{4} = 512 = 2^9$.
   - $0$-indexed logical block ranges:
     - **Direct ($12$):** `0` to `11`
     - **Single-indirect ($512$):** `12` to `523`
     - **Double-indirect ($512^2 = 262{,}144$):** `524` to `262,667`
     - **Triple-indirect:** `262,668` onward
2. **Offset 1 ($513\text{ MB} = 513 \times 2^{20}$ bytes):**
   - Block index $= \frac{513 \times 2^{20}}{2^{11}} = 513 \times 512 = 262{,}656$.
   - Since $524 \le 262{,}656 \le 262{,}667$, this block is still reached through the **double-indirect** pointer!
   - Disk reads: `1` double-indirect block + `1` single-indirect block + `1` data block = **`3` reads**.
3. **Offset 2 ($514\text{ MB} = 514 \times 2^{20}$ bytes):**
   - Block index $= 514 \times 512 = 263{,}168 \ge 262{,}668$, which crosses into the **triple-indirect** range!
   - Disk reads: `1` triple-indirect block + `1` double-indirect block + `1` single-indirect block + `1` data block = **`4` reads**.

- **Why (A) is wrong:** Fails to notice $263{,}168$ crosses the `262,668` boundary into triple-indirect.
- **Why (C) is wrong:** Forgets the `12 + 512 = 524` blocks before double-indirect, assuming double-indirect ends at `512 MB` (`262,144` blocks).
- **Why (D) is wrong:** Charges an extra disk read for the inode even though it is already in memory.

## Q20
type: NAT
marks: 2
subject: os
topic: file-systems-io
answer: 301
difficulty: hard
pyq: 2018-53

A magnetic disk drive has $200$ cylinders numbered `0` through `199`. The read/write head is currently positioned at cylinder **`90`** and is moving toward **higher** cylinder numbers (`199`). The disk controller receives the following six pending cylinder requests simultaneously:

`42, 128, 82, 185, 110, 25`

Assume moving the head across $1$ cylinder takes **`0.5 ms`**, and every **reversal of head movement direction** incurs an additional turnaround penalty of **`6 ms`** (rotational latency and data transfer time are negligible).
- Under **SCAN (elevator)**, the head sweeps all the way to cylinder `199` before reversing to service remaining lower-cylinder requests (stopping at the last serviced request).
- Under **SSTF**, ties in seek distance (if any) are broken in the current direction of head movement.

Let $T_{\text{SCAN}}$ and $T_{\text{SSTF}}$ be the total head-movement times (in **ms**, including direction-reversal penalties) under SCAN and SSTF, respectively. What is the value of $T_{\text{SCAN}} + T_{\text{SSTF}}$?

### Solution
1. **SCAN (start at `90`, moving toward `199`):**
   - Upward sweep: `90` $\to$ `110` $\to$ `128` $\to$ `185` $\to$ `199` ($199 - 90 = 109$ cylinders).
   - Reverses direction at `199` (**$1$ reversal**).
   - Downward sweep: `199` $\to$ `82` $\to$ `42` $\to$ `25` ($199 - 25 = 174$ cylinders).
   - Total cylinders moved $= 109 + 174 = 283$.
   $$T_{\text{SCAN}} = 283 \times 0.5 + 1 \times 6 = 141.5 + 6 = \mathbf{147.5\text{ ms}}.$$

2. **SSTF (start at `90`, initially moving toward higher cylinders):**
   - From `90` (moving up): $|90 - 82| = 8 < |110 - 90| = 20 \implies$ moves to **`82`** ($8$ cyl, **reversal #1**: up $\to$ down).
   - From `82`: $|110 - 82| = 28 < |82 - 42| = 40 \implies$ moves to **`110`** ($28$ cyl, **reversal #2**: down $\to$ up).
   - From `110`: moves to **`128`** ($18$ cyl), then **`185`** ($57$ cyl).
   - From `185`: moves to **`42`** ($143$ cyl, **reversal #3**: up $\to$ down), then **`25`** ($17$ cyl).
   - Total cylinders moved $= 8 + 28 + 18 + 57 + 143 + 17 = 271$, with **$3$ reversals**.
   $$T_{\text{SSTF}} = 271 \times 0.5 + 3 \times 6 = 135.5 + 18 = \mathbf{153.5\text{ ms}}.$$

$$T_{\text{SCAN}} + T_{\text{SSTF}} = 147.5 + 153.5 = \mathbf{301}.$$
