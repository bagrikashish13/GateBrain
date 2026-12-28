---
title: Operating Systems · Full Mock 04
duration: 55
created: 2026-12-28
description: 20 GATE-level OS questions on the most-asked topics (8×1-mark + 12×2-mark = 32 marks; 11 MCQ, 3 MSQ, 6 NAT; 5 easy, 11 medium, 4 hard).
---

## Q1
type: MCQ
marks: 1
subject: os
topic: processes-threads
answer: D
difficulty: easy

A process has three threads created with POSIX threads (kernel-level, one-to-one model). Which one of the following does each thread get its **own private copy** of?

(A) The global variables of the program
(B) The heap memory allocated with `malloc()`
(C) The table of open file descriptors
(D) The stack (along with its register set and program counter)

### Solution
**Answer: (D).**

Threads of one process share the whole address space and the process's resources. Each thread only needs its own **execution context**: a stack (for its own function calls and local variables), its registers and its program counter.

- (A) Wrong: globals are in the data segment, which is shared by all threads.
- (B) Wrong: the heap is part of the shared address space. A pointer returned by `malloc()` in one thread works in every other thread.
- (C) Wrong: open files belong to the process. A file opened by one thread can be read by another through the same descriptor.

## Q2
type: MSQ
marks: 1
subject: os
topic: cpu-scheduling
answer: A, C
difficulty: easy

On a uniprocessor, new processes keep arriving all the time and every process has a finite CPU burst. Which of the following scheduling algorithms **can starve** a process (keep it waiting forever)?

(A) Shortest Remaining Time First (SRTF)
(B) Round Robin with a fixed time quantum
(C) Preemptive priority scheduling without aging
(D) First-Come First-Served (FCFS)

### Solution
**Answer: (A), (C).**

- (A) **Starves:** a long job can be passed over forever if shorter jobs keep arriving.
- (B) No starvation: with $n$ processes in the queue, a process waits at most $(n-1)q$ before it runs again.
- (C) **Starves:** a low-priority process never runs while higher-priority ones keep arriving. Aging is the fix, and here there is none.
- (D) No starvation: every process is served in arrival order, and every burst before it is finite. FCFS causes long waits (the convoy effect), but not starvation.

## Q3
type: NAT
marks: 1
subject: os
topic: concurrency-synchronization
answer: 3
difficulty: easy

A counting semaphore $S$ is initialised to $7$. Twenty processes each execute `P(S)` once, before any `V(S)` is executed. After that, other processes execute `V(S)` ten times. With the standard blocking semaphore (a `V` on a semaphore with blocked processes wakes one of them), how many processes are **still blocked** on $S$ at the end?

### Solution
**Answer: 3.**

- The first 7 `P` operations succeed and the semaphore reaches 0. The other $20 - 7 = 13$ processes block.
  (If you track a value that can go negative: $7 - 20 = -13$, so 13 are blocked.)
- Each of the 10 `V` operations wakes one blocked process: $13 - 10 = 3$ still blocked (value $-13 + 10 = -3$).

## Q4
type: MCQ
marks: 1
subject: os
topic: deadlock
answer: B
difficulty: medium

Three threads use three mutex locks $A$, $B$, $C$. Each thread acquires two locks in the order shown, runs its critical section, and then releases both:

- $T_1$: `lock(A); lock(B);`
- $T_2$: `lock(B); lock(C);`
- $T_3$: `lock(C); lock(A);`

Which one of the following is **TRUE**?

(A) Deadlock is impossible, because no two threads lock the same pair of mutexes.
(B) Deadlock is possible; it becomes impossible if $T_3$ instead executes `lock(A); lock(C);`
(C) Deadlock is possible; it becomes impossible if all three threads reverse the order of their two `lock` calls.
(D) Deadlock is possible only on a multiprocessor; on a uniprocessor it cannot occur.

### Solution
**Answer: (B).**

Draw "acquires X, then waits for Y" as X → Y: $A \to B$, $B \to C$, $C \to A$. That is a cycle. If $T_1$ holds $A$, $T_2$ holds $B$ and $T_3$ holds $C$, each waits for the next one's lock: circular wait, so **deadlock is possible**.

- (B) **True:** with $T_3$ taking `A` then `C`, every thread follows the global order $A < B < C$. A cycle can't form when everyone locks in one global order.
- (A) False: no two threads need the same *pair*, but each pair of threads shares one lock, and that is enough for the cycle.
- (C) False: reversing all three gives $B \to A$, $C \to B$, $A \to C$. That is the same cycle going the other way, so deadlock is still possible.
- (D) False: a uniprocessor interleaves the threads with preemption ($T_1$ takes $A$, is preempted, $T_2$ takes $B$, …), so the same deadlock can happen.

## Q5
type: NAT
marks: 1
subject: os
topic: memory-management
answer: 7479
difficulty: easy

A paging system uses pages of $4096$ bytes. Three processes of sizes $13000$, $8192$ and $20481$ bytes are loaded. What is the **total internal fragmentation**, in bytes, across the three processes?

### Solution
**Answer: 7479.**

Each process gets $\lceil \text{size} / 4096 \rceil$ pages. The unused part of its last page is internal fragmentation.

| Process | Pages | Memory given | Wasted |
| :--- | :--- | :--- | :--- |
| $13000$ | $4$ | $16384$ | $3384$ |
| $8192$ | $2$ (exactly) | $8192$ | $0$ |
| $20481$ | $6$ ($20480 = 5$ pages, plus 1 byte) | $24576$ | $4095$ |

Total $= 3384 + 0 + 4095 = 7479$ bytes. (The single extra byte of the third process costs a whole page.)

## Q6
type: MCQ
marks: 1
subject: os
topic: file-systems-io
answer: A
difficulty: medium

A disk rotates at $7500$ RPM, has $250$ sectors per track and an average seek time of $6\text{ ms}$. A $4\text{ KB}$ block is stored in $8$ consecutive sectors of one track. What is the **average time** to read this block (seek, then rotational latency, then transfer)?

(A) $10.256\text{ ms}$
(B) $14.256\text{ ms}$
(C) $6.256\text{ ms}$
(D) $10.032\text{ ms}$

### Solution
**Answer: (A).**

- One rotation: $60 / 7500\text{ s} = 8\text{ ms}$.
- Average rotational latency = half a rotation = $4\text{ ms}$.
- Transfer of one sector: $8 / 250 = 0.032\text{ ms}$. For 8 sectors: $0.256\text{ ms}$.
- Total $= 6 + 4 + 0.256 = 10.256\text{ ms}$.

Wrong options:
- (B) uses a full rotation (8 ms) as the latency.
- (C) leaves out the latency.
- (D) transfers only one sector.

## Q7
type: NAT
marks: 1
subject: os
topic: cpu-scheduling
answer: 4
difficulty: medium

Four jobs arrive at $t = 0$ with CPU bursts of $3$, $8$, $5$ and $x$ ms, where $x$ is a positive integer. They are run by **non-preemptive SJF** (no context-switch overhead), and the average waiting time is $5.5\text{ ms}$. What is $x$?

### Solution
**Answer: 4.**

The total waiting time must be $4 \times 5.5 = 22$. Where $x$ falls in the SJF order depends on its size, so try each range:

- $x \le 3$: order $x, 3, 5, 8$. Waits $0, x, x+3, x+8$, sum $3x + 11 = 22$, so $x = 11/3$. Not an integer, and not $\le 3$ anyway.
- $3 \le x \le 5$: order $3, x, 5, 8$. Waits $0, 3, 3+x, 8+x$, sum $2x + 14 = 22$, so $x = 4$. ✓ (in range)
- $5 \le x \le 8$: order $3, 5, x, 8$. Waits $0, 3, 8, 8+x$, sum $x + 19 = 22$, so $x = 3$. Not in range.
- $x \ge 8$: order $3, 5, 8, x$. Waits $0, 3, 8, 16$, sum $27 \ne 22$.

Check: order $3, 4, 5, 8$ gives waits $0, 3, 7, 12$, sum $22$, average $5.5$. ✓

## Q8
type: MCQ
marks: 1
subject: os
topic: virtual-memory
answer: C
difficulty: easy

A demand-paged system is measured and found to have **CPU utilisation of 10%** while the **paging disk is 98% busy**; the other I/O devices are mostly idle. Which one of the following is **most likely** to raise CPU utilisation?

(A) Replacing the CPU with a faster one
(B) Increasing the degree of multiprogramming
(C) Decreasing the degree of multiprogramming
(D) Replacing the paging disk with a larger one of the same speed

### Solution
**Answer: (C).**

Low CPU utilisation with a saturated paging disk is **thrashing**: too many processes are in memory, so none of them has its working set. They fault all the time and sit waiting for the paging disk.

- (C) Suspending some processes frees frames. The rest then hold their working sets, faults drop and the CPU gets work again.
- (B) More processes means fewer frames each: more faults, worse thrashing.
- (A) The CPU is idle, not slow. A faster CPU just waits faster.
- (D) The problem is the *rate* of paging I/O, not swap capacity. A bigger disk of the same speed changes nothing.

## Q9
type: NAT
marks: 2
subject: os
topic: processes-threads
answer: 6
difficulty: hard
pyq: 2026s1-53

Consider the following program. Assume every `fork()` succeeds and `printf` is unbuffered.

```c
int main(void) {
    int i;
    for (i = 1; i <= 3; i++) {
        if (fork() == 0) {
            if (i == 2)
                break;
        }
    }
    printf("X");
    return 0;
}
```

How many times is `X` printed in total?

### Solution
**Answer: 6.**

In every iteration, the **parent** (`fork()` returned the child's pid, which is non-zero) always goes on to the next iteration. The **child** goes on too, except when $i = 2$: then it `break`s and prints at once.

Let $f(i)$ = number of `X`s printed by a process that is about to run iteration $i$, counting all its descendants created from then on.

- $f(4) = 1$: the loop is over, so it prints once.
- $f(3) = 2 f(4) = 2$: the parent and the child both continue.
- $f(2) = f(3) + 1 = 3$: the parent continues; the child breaks and prints 1.
- $f(1) = 2 f(2) = 6$.

Trace: the original $P$ creates $C_1$ at $i=1$; both continue. At $i=2$, $P$ and $C_1$ each create a child, and those two children ($C_2$, $C_3$) break and print. At $i=3$, $P$ and $C_1$ each create one more child ($C_4$, $C_5$). $P$, $C_1$, $C_4$ and $C_5$ all leave the loop and print. Printers: $C_2, C_3, P, C_1, C_4, C_5$, which is **6**.

Trap: $2^3 = 8$ ignores the `break`. Reading `break` as "the child never prints" gives 4.

## Q10
type: MCQ
marks: 2
subject: os
topic: cpu-scheduling
answer: B
difficulty: medium

Five processes run on one CPU under **preemptive Shortest Remaining Time First (SRTF)**. Ignore context-switch time.

| Process | Arrival (ms) | CPU burst (ms) |
| :--- | :--- | :--- |
| $P_1$ | $0$ | $7$ |
| $P_2$ | $1$ | $4$ |
| $P_3$ | $2$ | $9$ |
| $P_4$ | $4$ | $2$ |
| $P_5$ | $6$ | $3$ |

What is the **average waiting time** (in ms)?

(A) $6.2$
(B) $5.0$
(C) $4.4$
(D) $10.0$

### Solution
**Answer: (B).**

Gantt chart:
- $0$–$1$: $P_1$ (remaining 6).
- $t=1$: $P_2$ arrives with 4 < 6, so it preempts. $1$–$5$: $P_2$. At $t=4$, $P_4$ (2) arrives, but $P_2$ has only 1 left, so $P_2$ keeps running and finishes at 5.
- $t=5$: ready $P_1(6), P_3(9), P_4(2)$. $5$–$7$: $P_4$. ($P_5$ arrives at 6 with 3; $P_4$ has 1 left and continues.)
- $t=7$: ready $P_1(6), P_3(9), P_5(3)$. $7$–$10$: $P_5$.
- $10$–$16$: $P_1$. $16$–$25$: $P_3$.

Waiting = completion − arrival − burst: $P_1 = 16-0-7 = 9$, $P_2 = 5-1-4 = 0$, $P_3 = 25-2-9 = 14$, $P_4 = 7-4-2 = 1$, $P_5 = 10-6-3 = 1$. Sum $25$, average **5.0**.

Wrong options:
- (A) 6.2 is non-preemptive SJF: $P_1$ runs 0–7, then $P_4, P_5, P_2, P_3$.
- (D) 10.0 is the average **turnaround** time ($16+4+23+3+4 = 50$, divided by 5).
- (C) is a slip in the trace.

## Q11
type: MCQ
marks: 2
subject: os
topic: cpu-scheduling
answer: B
difficulty: medium

Four processes run under **Round Robin** with time quantum $2\text{ ms}$ (ignore context-switch time). When a new process arrives at the same instant as the running process is preempted, the **new process joins the ready queue first**.

| Process | Arrival (ms) | CPU burst (ms) |
| :--- | :--- | :--- |
| $P_1$ | $0$ | $5$ |
| $P_2$ | $1$ | $3$ |
| $P_3$ | $2$ | $6$ |
| $P_4$ | $4$ | $2$ |

What is the **average turnaround time** (in ms)?

(A) $10.25$
(B) $11.00$
(C) $11.50$
(D) $7.00$

### Solution
**Answer: (B).**

Ready queue after each slice (front on the left):
- $0$–$2$: $P_1$ (rem 3). $P_2$ arrived at 1 and $P_3$ arrives at 2, before preempted $P_1$: $[P_2, P_3, P_1]$.
- $2$–$4$: $P_2$ (rem 1). $P_4$ arrives at 4, before $P_2$: $[P_3, P_1, P_4, P_2]$.
- $4$–$6$: $P_3$ (rem 4): $[P_1, P_4, P_2, P_3]$.
- $6$–$8$: $P_1$ (rem 1): $[P_4, P_2, P_3, P_1]$.
- $8$–$10$: $P_4$ **done at 10**.
- $10$–$11$: $P_2$ **done at 11**.
- $11$–$13$: $P_3$ (rem 2): $[P_1, P_3]$.
- $13$–$14$: $P_1$ **done at 14**.
- $14$–$16$: $P_3$ **done at 16**.

Turnaround = completion − arrival: $P_1 = 14$, $P_2 = 10$, $P_3 = 14$, $P_4 = 6$. Sum $44$, average **11.00**.

Wrong options:
- (A) 10.25 comes from putting the preempted process *before* the new arrival (the opposite tie rule).
- (D) 7.00 is the average **waiting** time ($9 + 7 + 8 + 4 = 28$, divided by 4).

## Q12
type: MSQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: A, B, D
difficulty: hard
pyq: 2024s2-36

Two threads share an integer `x` (initially `1`) and two semaphores: `m` initialised to `1` and `s` initialised to `0`. Every statement, including each `print`, runs atomically.

```c
// T1                    // T2
wait(m);                 wait(m);
x = x * 2;               wait(s);
signal(m);               x = x + 3;
signal(s);               signal(m);
print(x);                print(x);
```

Which of the following outcomes are **possible**?

(A) $T_1$ prints `2` and $T_2$ prints `5`
(B) $T_1$ prints `5` and $T_2$ prints `5`
(C) $T_2$ prints `4` and $T_1$ prints `8`
(D) Neither thread prints anything (deadlock)

### Solution
**Answer: (A), (B), (D).**

Two cases, depending on who gets `m` first.

**$T_2$ gets `m` first:** it then blocks on `wait(s)` (s = 0) **while holding `m`**. $T_1$ blocks on `wait(m)`. Neither can go on: **deadlock, nothing printed**. So (D) is possible.

**$T_1$ gets `m` first:** it sets `x = 2`, releases `m`, then `signal(s)`. Now $T_2$ can take `m` and pass `wait(s)` (it may already be waiting on `m`). $T_2$ sets `x = 2 + 3 = 5` and prints 5. $T_1$'s `print(x)` can run:
- before $T_2$ changes `x`: $T_1$ prints **2**, $T_2$ prints 5. So (A) is possible.
- after $T_2$ changes `x`: $T_1$ prints **5**. So (B) is possible.

(C) is impossible: $T_2$ can only add 3 after passing `wait(s)`, and $T_1$ signals `s` only after doubling. So `x` is always doubled first ($1 \to 2 \to 5$). It never becomes $4$ (add first) or $8$.

Trap: assuming `wait(s)` alone fixes the order and forgetting that $T_2$ holds `m` while it waits on `s`.

## Q13
type: MCQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: B
difficulty: medium

A bounded buffer of $N \ge 1$ slots is shared by one producer and one consumer. The semaphores are `empty = N`, `full = 0` and `mutex = 1`. The code is:

```c
// Producer (loops forever)      // Consumer (loops forever)
produce(item);                   wait(full);
wait(mutex);                     wait(mutex);
wait(empty);                     item = remove();
insert(item);                    signal(mutex);
signal(mutex);                   signal(empty);
signal(full);                    consume(item);
```

Which one of the following is **TRUE**?

(A) The code is correct: it never deadlocks, for any $N \ge 1$.
(B) It can deadlock, but only when the producer tries to insert while the buffer is full.
(C) It can deadlock, but only when the consumer tries to remove while the buffer is empty.
(D) It never deadlocks, but the consumer can remove an item from an empty buffer.

### Solution
**Answer: (B).**

The producer takes `mutex` **before** `empty`. That order is the bug.

- **Buffer full** (`empty = 0`): the producer takes `mutex`, then blocks on `wait(empty)` while **holding `mutex`**. The consumer passes `wait(full)` but blocks on `wait(mutex)`. Only the consumer could signal `empty`, so this is a **deadlock**.
- **Buffer not full:** `wait(empty)` succeeds at once, so the producer never blocks while holding `mutex`.
- **Buffer empty:** the consumer blocks on `wait(full)` **without** holding `mutex`. The producer can still insert and signal `full`, so there is no deadlock. So (C) is false.
- (D) is false: `wait(full)` stops the consumer from removing from an empty buffer.

The fix: in the producer, swap the two `wait`s (`wait(empty)` before `wait(mutex)`).

## Q14
type: MCQ
marks: 2
subject: os
topic: deadlock
answer: C
difficulty: hard
pyq: 2018-39

A system uses the **banker's algorithm** with three resource types $A, B, C$. The current state is:

| Process | Allocation (A B C) | Max (A B C) |
| :--- | :--- | :--- |
| $P_0$ | 1 0 2 | 3 2 2 |
| $P_1$ | 2 1 0 | 4 2 3 |
| $P_2$ | 0 1 1 | 2 3 1 |
| $P_3$ | 1 1 0 | 1 3 2 |

Available $= (2, 2, 1)$.

Exactly one of the following requests arrives now. Which one can the banker's algorithm **grant immediately**?

(A) $P_1$ requests $(1, 0, 1)$
(B) $P_3$ requests $(0, 1, 1)$
(C) $P_0$ requests $(1, 1, 0)$
(D) $P_2$ requests $(1, 0, 1)$

### Solution
**Answer: (C).**

Need = Max − Allocation: $P_0 = (2,2,0)$, $P_1 = (2,1,3)$, $P_2 = (2,2,0)$, $P_3 = (0,2,2)$.

For each request: check request ≤ Need, check request ≤ Available, pretend to grant it, then run the safety check.

**(C) $P_0$ asks for $(1,1,0)$:** within Need and Available. After granting: Available $(1,1,1)$, $P_0$ Allocation $(2,1,2)$, Need $(1,1,0)$.
Safety from Work $= (1,1,1)$:
- $P_0$ $(1,1,0) \le (1,1,1)$ ✓, so Work $= (3,2,3)$
- $P_1$ $(2,1,3)$ ✓, so Work $= (5,3,3)$
- $P_2$ $(2,2,0)$ ✓, so Work $= (5,4,4)$
- $P_3$ $(0,2,2)$ ✓

Safe, so **granted**.

**(A) $P_1$ asks for $(1,0,1)$:** Available becomes $(1,2,0)$, $P_1$ Need $(1,1,2)$. With Work $(1,2,0)$, nobody can finish: $P_0$ and $P_2$ need 2 of $A$, and $P_1$ and $P_3$ need $C$. **Unsafe**, so it must wait.

**(B) $P_3$ asks for $(0,1,1)$:** Available becomes $(2,1,0)$, $P_3$ Need $(0,1,1)$. $P_0$ and $P_2$ need 2 of $B$, and $P_1$ and $P_3$ need $C$. **Unsafe**.

**(D) $P_2$ asks for $(1,0,1)$:** its Need for $C$ is $0$, so asking for 1 of $C$ **exceeds its declared maximum**. That is an error, never granted.

## Q15
type: MCQ
marks: 2
subject: os
topic: deadlock
answer: C
difficulty: medium

Four processes share $12$ identical instances of a resource $R$. Their maximum needs are $2$, $3$, $4$ and $x$ instances. Each process requests and releases one instance at a time, and keeps what it holds until it has its maximum and finishes. What is the **largest** $x$ for which deadlock is **impossible**, whatever order the requests come in?

(A) $4$
(B) $5$
(C) $6$
(D) $7$

### Solution
**Answer: (C).**

Worst case: every process holds one less than its maximum, and all of them are waiting. If even one more instance is free at that point, some process can finish and release everything it holds, and then the rest finish one by one. So deadlock is impossible exactly when

$$\sum_i (\text{max}_i - 1) + 1 \le 12$$
$$(2-1) + (3-1) + (4-1) + (x - 1) + 1 \le 12 \;\Rightarrow\; x + 6 \le 12 \;\Rightarrow\; x \le 6.$$

Check $x = 7$: the processes can hold $1 + 2 + 3 + 6 = 12$, all instances gone, and every process is still waiting for one more. That is a deadlock, so (D) is wrong. Options (A) and (B) are safe but not the largest.

## Q16
type: MCQ
marks: 2
subject: os
topic: memory-management
answer: A
difficulty: medium

A byte-addressable machine has $16$-bit virtual and $16$-bit physical addresses, pages of $256$ bytes and a **two-level page table**. A virtual address is split into a $4$-bit outer index, a $4$-bit inner index and an $8$-bit offset. Each entry holds only a frame number. The outer table lives in frame `0x05`, and the entries that matter are:

| Table (frame) | Index → frame |
| :--- | :--- |
| Outer (`0x05`) | `0x2 → 0x1C`, `0x9 → 0x31`, `0xB → 0x0E` |
| Inner (`0x1C`) | `0x9 → 0x66`, `0xB → 0x58` |
| Inner (`0x31`) | `0x2 → 0x7A`, `0xB → 0x4F` |
| Inner (`0x0E`) | `0x2 → 0x13`, `0x9 → 0x24` |

In each outer entry, the frame named holds that index's inner table. What physical address does the virtual address `0x9B3D` translate to?

(A) `0x4F3D`
(B) `0x583D`
(C) `0x313D`
(D) `0x243D`

### Solution
**Answer: (A).**

Split `0x9B3D`: outer index `0x9`, inner index `0xB`, offset `0x3D`.

1. Outer table, entry `0x9` → the inner table is in frame `0x31`.
2. Inner table at `0x31`, entry `0xB` → data frame `0x4F`.
3. Physical address = frame ‖ offset = `0x4F` ‖ `0x3D` = **`0x4F3D`**.

Wrong options:
- (B) `0x583D`: entry `0xB` read from the wrong inner table (`0x1C`).
- (C) `0x313D`: stops after one level and uses the inner table's frame as the data frame.
- (D) `0x243D`: swaps the two indices (outer `0xB` → `0x0E`, then inner `0x9` → `0x24`).

## Q17
type: MCQ
marks: 2
subject: os
topic: virtual-memory
answer: A
difficulty: medium

A process has $4$ page frames, all empty at the start, and generates the page reference string:

`1, 2, 3, 4, 5, 1, 2, 6, 1, 2, 3, 4, 5, 6`

Let $F_{\text{FIFO}}$, $F_{\text{LRU}}$ and $F_{\text{OPT}}$ be the number of page faults under FIFO, LRU and optimal replacement. Which one of the following gives $(F_{\text{FIFO}}, F_{\text{LRU}}, F_{\text{OPT}})$?

(A) $(11, 12, 8)$
(B) $(12, 11, 8)$
(C) $(11, 12, 7)$
(D) $(12, 12, 8)$

### Solution
**Answer: (A).**

**FIFO** (queue, oldest on the left):
- `1 2 3 4`: 4 faults, queue $[1,2,3,4]$.
- `5`: evict 1. `1`: evict 2. `2`: evict 3. `6`: evict 4. 8 faults, queue $[5,1,2,6]$.
- `1`, `2`: hits.
- `3`: evict 5. `4`: evict 1. `5`: evict 2. 11 faults, queue $[6,3,4,5]$.
- `6`: hit.

$F_{\text{FIFO}} = 11$.

**LRU** (least recent on the left):
- `1 2 3 4`: 4 faults.
- `5`: evict 1. `1`: evict 2. `2`: evict 3. `6`: evict 4. 8 faults, order $[5,1,2,6]$.
- `1`, `2`: hits, order $[5,6,1,2]$.
- `3`: evict 5. `4`: evict 6. `5`: evict 1. `6`: evict 2. 12 faults.

$F_{\text{LRU}} = 12$.

**OPT** (evict the page used farthest in the future):
- `1 2 3 4`: 4 faults.
- `5`: next uses are 1 at step 6, 2 at 7, 3 at 11, 4 at 12, so evict **4**. Frames $\{1,2,3,5\}$, 5 faults.
- `1`, `2`: hits.
- `6`: next uses are 1 at 9, 2 at 10, 3 at 11, 5 at 13, so evict **5**. Frames $\{1,2,3,6\}$, 6 faults.
- `1`, `2`, `3`: hits.
- `4`: 1, 2 and 3 are never used again, so evict one of them. 7 faults.
- `5`: evict another page that is never used again. 8 faults.
- `6`: hit.

$F_{\text{OPT}} = 8$.

Note: here LRU does **worse** than FIFO. LRU is not always better than FIFO; it is just never hit by Belady's anomaly. (B) swaps FIFO and LRU, (C) miscounts OPT, and (D) assumes FIFO and LRU fault equally.

## Q18
type: NAT
marks: 2
subject: os
topic: file-systems-io
answer: 6
difficulty: hard
pyq: 2019-42

A Unix-like file system uses $4\text{ KB}$ blocks and $8$-byte block addresses. An inode holds $8$ direct pointers, one single-indirect, one double-indirect and one triple-indirect pointer. A file of exactly $10\text{ MB}$ is stored, using as few blocks as possible. How many disk blocks of the file are **index blocks** (blocks that hold only pointers, not counting the inode itself)?

### Solution
**Answer: 6.**

- Pointers per block: $4096 / 8 = 512$.
- Data blocks: $10\text{ MB} / 4\text{ KB} = 10240 / 4 = 2560$.
- Direct pointers: 8 data blocks, so $2552$ left. No index block needed.
- Single-indirect: **1 index block**, 512 data blocks, so $2040$ left.
- Double-indirect: **1 top block**, plus second-level blocks of 512 pointers each: $\lceil 2040 / 512 \rceil = 4$ (3 full ones cover 1536; the 4th holds the last 504). So **5 index blocks**.
- Triple-indirect: not needed (the double-indirect alone could cover $512^2$ blocks).

Total index blocks $= 1 + 5 = 6$.

Trap: counting only the double-indirect top block (answer 2), or using $\lfloor 2040/512 \rfloor = 3$ (answer 5).

## Q19
type: NAT
marks: 2
subject: os
topic: file-systems-io
answer: 16
difficulty: medium

A disk has cylinders `0` to `199`. The head is at cylinder `100` and was last moving toward **lower** cylinder numbers. The pending requests are:

`23, 89, 132, 42, 187, 150, 7`

Let $H_{\text{SSTF}}$ and $H_{\text{LOOK}}$ be the total head movement (in cylinders) to serve all requests under SSTF and under LOOK. What is $H_{\text{SSTF}} - H_{\text{LOOK}}$?

### Solution
**Answer: 16.**

**SSTF** (always the nearest pending request):
- $100 \to 89$ (11): 89 is nearer than 132 (32).
- $89 \to 132$ (43): 132 is nearer than 42 (47).
- $132 \to 150$ (18).
- $150 \to 187$ (37): 187 is nearer than 42 (108).
- $187 \to 42$ (145), $42 \to 23$ (19), $23 \to 7$ (16).

$H_{\text{SSTF}} = 11 + 43 + 18 + 37 + 145 + 19 + 16 = 289$.

**LOOK** (continue downward to the last request, then reverse):
- Down: $100 \to 89 \to 42 \to 23 \to 7$, which is $93$.
- Reverse up: $7 \to 132 \to 150 \to 187$, which is $180$.

$H_{\text{LOOK}} = 273$.

Difference $= 289 - 273 = 16$.

Trap: SSTF is greedy, not optimal. Its jump from 187 all the way back to 42 makes it worse than LOOK here.

## Q20
type: MSQ
marks: 2
subject: os
topic: cpu-scheduling
answer: B, D
difficulty: medium

A process $P$ is running on a uniprocessor that uses **non-preemptive priority scheduling**. Which of the following events **always** move $P$ out of the Running state?

(A) $P$ calls `getpid()`, which enters the kernel and returns at once.
(B) $P$ calls `wait()` while its only child process is still running.
(C) A process with a higher priority than $P$ becomes ready.
(D) $P$ executes `P(S)` (a blocking semaphore wait) on a semaphore $S$ whose value is $0$.

### Solution
**Answer: (B), (D).**

- (B) **Always:** `wait()` blocks until the child terminates. The child is still running, so $P$ goes to Waiting.
- (D) **Always:** `P(S)` with $S = 0$ blocks $P$ on the semaphore's queue (Running → Waiting).
- (A) A system call switches the CPU to **kernel mode**, but a non-blocking call like `getpid()` returns straight away. $P$ stays Running: a mode switch is not a process switch.
- (C) Under **non-preemptive** scheduling, a higher-priority arrival only joins the ready queue. It runs when $P$ blocks or exits, so $P$ is not moved out.
