---
title: OS · Synchronization & Deadlock Mock 01
duration: 140
created: 2026-12-19
description: 50 GATE-level OS questions (20×1-mark + 30×2-mark = 80 marks; 25 MCQ, 10 MSQ, 15 NAT) covering all concepts and GATE question patterns in Concurrency & Synchronization and Deadlock.
---

## Q1
type: MCQ
marks: 1
subject: os
topic: concurrency-synchronization
answer: C
difficulty: easy

In the classical $n$-process critical-section problem, three correctness requirements are defined: **Mutual Exclusion**, **Progress**, and **Bounded Waiting**. Which one of the following statements **accurately** characterizes the **Progress** requirement?

(A) Every process that enters its critical section must finish executing it within a constant hardware clock bound.
(B) No process may wait longer than $n - 1$ turns after another process requests entry to the critical section.
(C) If no process is executing in its critical section and some processes wish to enter, only processes not in their remainder section may participate in deciding who enters next, and this selection cannot be postponed indefinitely.
(D) Whenever two processes request entry simultaneously, the process with the smaller process identifier must always be granted entry first.

### Solution
- **(C) TRUE:** This is the exact formal definition of **Progress** (Silberschatz): if the critical section is free and at least one process wants to enter, a process resting in its remainder section cannot block them, and the decision cannot stall forever (no deadlock / livelock in the entry protocol).
- **(A) FALSE:** Critical sections only need to be finite (processes don't halt inside them), not bounded by a constant hardware clock time.
- **(B) FALSE:** Putting an upper limit on how many times other processes can enter before a waiting process enters defines **Bounded Waiting**, not Progress.
- **(D) FALSE:** Priority by process ID is not required by Progress (and would starve higher-ID processes, violating Bounded Waiting).

## Q2
type: MSQ
marks: 1
subject: os
topic: concurrency-synchronization
answer: A, B, D
difficulty: easy

Which of the following statements about **race conditions**, **critical sections**, and **preemption** in operating systems is/are **TRUE**?

(A) Even on a single-core uniprocessor system, two threads sharing a global counter can suffer a race condition if a timer preemption occurs between loading and storing the counter.
(B) A **non-preemptive** kernel is essentially free from race conditions on its internal kernel data structures on a uniprocessor, because a process running in kernel mode cannot be involuntarily preempted by another process.
(C) Declaring a shared integer `volatile int counter;` in C guarantees atomic read-modify-write execution for `counter++` across multiple CPU cores.
(D) Two independent processes that share no writable memory and no shared kernel state do not require mutual exclusion when executing identical library code on read-only data.

### Solution
- **(A) TRUE:** Time-slicing on a uniprocessor can preempt a thread mid-update (after `load`, before `store`), allowing another thread to read the stale value.
- **(B) TRUE:** On a uniprocessor with a non-preemptive kernel, a process in kernel mode retains the CPU until it blocks or returns to user mode (though interrupt handlers still need care, kernel data structures are not raced across processes).
- **(C) FALSE:** `volatile` only prevents compiler caching/reordering optimizations in registers; `counter++` still compiles to separate load, increment, and store memory operations, so it is **not** atomic.
- **(D) TRUE:** Race conditions require concurrent access to **shared writable state**; pure read-only or private execution has no race.

## Q3
type: NAT
marks: 1
subject: os
topic: concurrency-synchronization
answer: 18
difficulty: medium

Two concurrent threads $T_1$ and $T_2$ share an integer variable `x` initialized to `10` without any synchronization:

```c
// Thread T1                     // Thread T2
for (int i = 0; i < 3; i++)      for (int j = 0; j < 2; j++)
    x = x + 4;                       x = x - 3;
```

Each update (`x = x + 4` or `x = x - 3`) executes as three separate atomic machine instructions: `read x into local register`, `add/subtract in register`, and `store register to x`. Assume loop counters `i` and `j` are thread-private registers.

If $X_{\min}$ and $X_{\max}$ denote the **minimum** and **maximum** possible final values of `x` after both threads terminate, what is $X_{\max} - X_{\min}$?

### Solution
Find $X_{\max}$ and $X_{\min}$ across all valid interleavings:
1. **Maximum value ($X_{\max} = 22$):**
   - To maximize `x`, let $T_2$ lose **all** its subtractions by reading `x = 10` before $T_1$ finishes (or reading early and overwriting? Wait: overwriting with `7` loses $T_1$'s additions! Instead, let $T_2$ complete its first subtraction? No—let $T_2$ read `10` in iteration $j = 0$, compute `7`, and stall! Let $T_1$ run **all $3$ iterations**? If $T_1$ runs all $3$ iterations (`10 -> 22`), and then $T_2$ stores `7` and runs $j=1$ (`7 -> 4`), that gives `4`, NOT `22`!
   - Wait: to get **`22`**, $T_2$'s *last* store must NOT overwrite $T_1$'s updates—instead, **$T_1$ must overwrite $T_2$**!
   - Trace for $X_{\max} = 22$:
     1. $T_1$ reads `x = 10` (iteration `i = 0`) and stalls.
     2. $T_2$ runs **both** iterations (`j = 0, 1`), reducing `x` from `10` to `10 - 3 - 3 = 4`, and terminates.
     3. $T_1$ resumes and stores `10 + 4 = 14` (wiping out both of $T_2$'s `-3` updates!), then runs `i = 1, 2` to get $14 + 4 + 4 = \mathbf{22}$.
     Since $T_1$ adds at most $3 \times 4 = 12$ starting from `10`, no value $> 22$ is ever reachable.
2. **Minimum value ($X_{\min} = 4$):**
   - Trace for $X_{\min} = 4$:
     1. $T_2$ reads `x = 10` (iteration `j = 0`) and stalls.
     2. $T_1$ runs **all $3$** iterations (`10 -> 14 -> 18 -> 22`) and terminates.
     3. $T_2$ resumes and stores `10 - 3 = 7` (wiping out all three of $T_1$'s `+4` updates!), then runs `j = 1` to store `7 - 3 = \mathbf{4}$.
     Since $T_2$ subtracts at most $2 \times 3 = 6$ starting from `10`, no value $< 4$ is ever reachable.

$$X_{\max} - X_{\min} = 22 - 4 = \mathbf{18}$$

## Q4
type: MCQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: B
difficulty: hard
pyq: 2024s1-30

Consider two concurrent threads $T_1$ and $T_2$ sharing two integer variables `a` and `b`, initialized to `a = 2` and `b = 3`. Context switches may occur between any two statements, but each individual statement executes atomically without interruption:

```c
// Thread T1          // Thread T2
a = a + b;  // S1     b = 2 * b;  // R1
b = a - b;  // S2     a = a + 1;  // R2
```

Which one of the following sets lists **ALL** possible ordered pairs `(a, b)` after both $T_1$ and $T_2$ finish execution?

(A) `{(6, -1), (6, 0), (6, 4), (9, 3)}`
(B) `{(6, -1), (6, 0), (6, 4), (9, 2), (9, 3)}`
(C) `{(6, -1), (6, 4), (9, 2), (9, 3)}`
(D) `{(6, 0), (6, 4), (8, 2), (9, 3)}`

### Solution
There are $\binom{4}{2} = 6$ total statement interleavings from `(a, b) = (2, 3)`:
1. **`S1, S2, R1, R2`:**
   $(2, 3) \xrightarrow{S1} (5, 3) \xrightarrow{S2} (5, 2) \xrightarrow{R1} (5, 4) \xrightarrow{R2} \mathbf{(6, 4)}$
2. **`S1, R1, S2, R2`:**
   $(2, 3) \xrightarrow{S1} (5, 3) \xrightarrow{R1} (5, 6) \xrightarrow{S2} (5, -1) \xrightarrow{R2} \mathbf{(6, -1)}$
3. **`S1, R1, R2, S2`:**
   $(2, 3) \xrightarrow{S1} (5, 3) \xrightarrow{R1} (5, 6) \xrightarrow{R2} (6, 6) \xrightarrow{S2} \mathbf{(6, 0)}$
4. **`R1, S1, S2, R2`:**
   $(2, 3) \xrightarrow{R1} (2, 6) \xrightarrow{S1} (8, 6) \xrightarrow{S2} (8, 2) \xrightarrow{R2} \mathbf{(9, 2)}$
5. **`R1, S1, R2, S2`:**
   $(2, 3) \xrightarrow{R1} (2, 6) \xrightarrow{S1} (8, 6) \xrightarrow{R2} (9, 6) \xrightarrow{S2} \mathbf{(9, 3)}$
6. **`R1, R2, S1, S2`:**
   $(2, 3) \xrightarrow{R1} (2, 6) \xrightarrow{R2} (3, 6) \xrightarrow{S1} (9, 6) \xrightarrow{S2} \mathbf{(9, 3)}$

The complete set of distinct final `(a, b)` pairs is **`{(6, -1), (6, 0), (6, 4), (9, 2), (9, 3)}`**.

- **Why (A) is wrong:** Omits `(9, 2)` from `R1, S1, S2, R2`.
- **Why (C) is wrong:** Omits `(6, 0)` from `S1, R1, R2, S2`.
- **Why (D) is wrong:** Omits `(6, -1)` and `(9, 2)` and includes unreachable `(8, 2)`.

## Q5
type: MCQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: A
difficulty: medium

Consider the following two-process software protocol for processes $P_0$ and $P_1$ (with $j = 1 - i$), sharing `boolean flag[2] = {false, false};` and `int turn = 0;`:

```c
// Entry section of Pi
flag[i] = true;
turn = i;
while (flag[j] && turn == i) {
    // busy wait
}

// Critical Section

// Exit section of Pi
flag[i] = false;
```

Notice carefully that **both** the assignment (`turn = i`) and the spin check (`turn == i`) use `i` instead of `j`. Which one of the following statements is **TRUE**?

(A) It satisfies Mutual Exclusion, Progress, and Bounded Waiting.
(B) It satisfies Mutual Exclusion and Progress, but violates Bounded Waiting.
(C) It satisfies Mutual Exclusion, but violates Progress (can deadlock).
(D) It violates Mutual Exclusion.

### Solution
Let us analyze all three properties when **both** `turn = i` and `turn == i` are inverted symmetrically from standard Peterson's algorithm:
- **Key observation:** Whichever process writes `turn = i` **last** sets `turn` to its **own** ID `i`. Consequently, its own condition `turn == i` becomes `true` (so the last writer yields and waits if `flag[j]` is `true`), while the other process sees `turn != j` and enters! This behaves identically to standard Peterson's (`turn = j; while (flag[j] && turn == j);`).
- **Mutual Exclusion:** Suppose both $P_0$ and $P_1$ are in the CS simultaneously. Each must have found `flag[j] == false` or `turn != i` after setting its own `flag[i] = true` and `turn = i`. Since `flag[0] = flag[1] = true`, both would need `turn != 0` and `turn != 1` at the same time (if `P0` passed first because `turn == 1`, `P1` must have already executed `turn = 1` *after* `P0` executed `turn = 0`, meaning `P1` subsequently observes `flag[0] == true` and `turn == 1`, so `P1` spins). Contradiction!
- **Progress:** If $P_j$ is in its remainder section, `flag[j] == false`, so $P_i$ enters immediately. If both want to enter, `turn` has a unique value ($0$ or $1$), so the process whose ID $\ne$ `turn` immediately breaks out of the `while` loop and enters. No deadlock is possible.
- **Bounded Waiting:** Once $P_1$ sets `flag[1] = true` and `turn = 1`, even if $P_0$ is in the CS and exits (`flag[0] = false`) and immediately tries to re-enter, $P_0$ executes `turn = 0` and then sees `flag[1] == true && turn == 0`, forcing $P_0$ to wait while $P_1$ enters next (at most 1 turn wait).

- **Why (B), (C), and (D) are wrong:** They assume *any* change to `turn = j` breaks Peterson's, overlooking that inverting *both* `turn = i` and `turn == i` preserves the exact symmetry of yielding to the earlier contender.

## Q6
type: MCQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: B
difficulty: hard
pyq: 2016s1-50

Consider the following proposed $n$-process ($n \ge 2$) software solution to the critical-section problem—a modified Lamport Bakery algorithm in which the `choosing[]` array has been **removed** to save memory. Shared array `int ticket[n]` is initialized to all `0`s:

```c
// Process Pi (0 <= i < n)
while (true) {
    // Entry section
    ticket[i] = 1 + max(ticket[0], ticket[1], ..., ticket[n - 1]); // non-atomic scan + write

    for (int j = 0; j < n; j++) {
        if (j == i) continue;
        while (ticket[j] != 0 &&
               (ticket[j] < ticket[i] || (ticket[j] == ticket[i] && j < i))) {
            // busy wait
        }
    }

    // Critical Section

    // Exit section
    ticket[i] = 0;
    // Remainder Section
}
```

Assume computing `max(...)` reads `ticket[0..n-1]` one element at a time (not atomically). Which one of the following statements is **TRUE**?

(A) It guarantees Mutual Exclusion and Progress, but can cause starvation.
(B) It violates **Mutual Exclusion** (two processes can enter the critical section simultaneously).
(C) It guarantees Mutual Exclusion, but deadlocks when two processes receive the same ticket number.
(D) It guarantees Mutual Exclusion, Progress, and Bounded Waiting.

### Solution
Because `choosing[i]` was removed and computing `max(...)` + storing `ticket[i]` is **non-atomic**, **Mutual Exclusion is violated**!
Trace for $n = 2$ ($P_0$ and $P_1$, initially `ticket = [0, 0]`):
1. $P_0$ scans `ticket[0..1]`, computes `max = 0`, and is **preempted right before storing** `ticket[0] = 1` (so `ticket[0]` is still `0`!).
2. $P_1$ scans `ticket[0..1]`, sees `[0, 0]`, stores `ticket[1] = 1`, and enters the `for` loop for `j = 0`:
   - `ticket[0]` is `0`, so the `while` condition `ticket[0] != 0` is **false**!
   - $P_1$ **enters the Critical Section**.
3. Now $P_0$ resumes and stores `ticket[0] = 1`, then enters its `for` loop for `j = 1`:
   - `ticket[1]` is `1` (`!= 0`), and `ticket[1] == ticket[0]` (`1 == 1`), so the tie-breaker checks `j < i`, i.e. `1 < 0`, which is **false**!
   - $P_0$ exits the `while` loop and **also enters the Critical Section**!

Both $P_0$ and $P_1$ are simultaneously in the CS $\implies$ **Mutual Exclusion violated**.

- **Why (A), (C), and (D) are wrong:** All incorrectly assume Mutual Exclusion holds without the `choosing[]` guard that forces $P_1$ to wait until $P_0$ finishes writing `ticket[0]`.

## Q7
type: MCQ
marks: 1
subject: os
topic: concurrency-synchronization
answer: D
difficulty: easy

Why is **disabling hardware interrupts** unsuitable as a general user-space or multiprocessor critical-section mechanism?

(A) Disabling interrupts on one CPU core automatically halts instruction fetch on all other CPU cores, crashing the system.
(B) Interrupts cannot be disabled even inside kernel mode on modern architectures.
(C) Disabling interrupts causes priority inversion between two threads running on a single CPU core.
(D) On a multiprocessor, disabling interrupts on one core does not stop threads on other cores from accessing shared memory concurrently, and allowing user programs to disable interrupts risks monopolizing the CPU indefinitely.

### Solution
- **(D) TRUE:** On an SMP/multicore system, `cli` (disable interrupts) only masks interrupts on the **local** core, leaving other cores free to race on shared memory. Furthermore, interrupt masking is a privileged instruction because a buggy/malicious user process could disable interrupts and never re-enable them, freezing the system timer.
- **(A) FALSE:** Interrupt masking is per-core; it does not halt other cores.
- **(B) FALSE:** OS kernels routinely mask interrupts briefly on a local core to protect spinlocks against local ISRs.
- **(C) FALSE:** On a single core, disabling interrupts prevents preemption altogether (eliminating context switches during the CS), rather than causing priority inversion.

## Q8
type: MCQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: C
difficulty: medium

Consider the following $n$-process critical-section algorithm using the atomic hardware instruction `TestAndSet(boolean *target)` (which atomically reads `*target`, sets `*target = true`, and returns the old value). Shared variables are `boolean lock = false;` and `boolean waiting[n] = {false, ..., false};`, while `key` and `j` are process-local variables:

```c
// Process Pi (0 <= i < n)
waiting[i] = true;
key = true;
while (waiting[i] && key)
    key = TestAndSet(&lock);
waiting[i] = false;

// Critical Section

j = (i + 1) % n;
while ((j != i) && !waiting[j])
    j = (j + 1) % n;

if (j == i)
    /* Statement X */
else
    /* Statement Y */
```

Which one of the following pairs `(Statement X, Statement Y)` makes this protocol satisfy **Mutual Exclusion, Progress, AND Bounded Waiting**?

(A) `Statement X: lock = true;` and `Statement Y: lock = false;`
(B) `Statement X: waiting[i] = false;` and `Statement Y: lock = false;`
(C) `Statement X: lock = false;` and `Statement Y: waiting[j] = false;`
(D) `Statement X: lock = false;` and `Statement Y: waiting[i] = false;`

### Solution
Trace the exit-section handoff logic:
1. After finishing the CS, $P_i$ scans circularly from `j = (i + 1) % n` to find the **next waiting process** (`waiting[j] == true`).
2. **Case 1 (`j == i`):** No other process is waiting (`waiting[k] == false` for all $k \ne i$). Then $P_i$ must release the lock so future arrivals can acquire it:
   $$\text{Statement X: } \texttt{lock = false;}$$
3. **Case 2 (`j != i`):** Process $P_j$ is waiting (`waiting[j] == true`). Rather than setting `lock = false` (which would allow a newly arriving process to steal the lock from $P_j$ via `TestAndSet`), $P_i$ **keeps `lock == true`** and directly hands permission to $P_j$ by clearing `waiting[j]`:
   $$\text{Statement Y: } \texttt{waiting[j] = false;}$$
   This breaks $P_j$ out of `while (waiting[j] && key)` and guarantees $P_j$ enters within at most $n - 1$ turns (Bounded Waiting!).

- **Why (A) is wrong:** Setting `lock = true` when no one is waiting leaves the lock permanently locked (violating Progress).
- **Why (B) is wrong:** Setting `lock = false` in `Statement Y` lets newcomers barge ahead of waiting processes (violating Bounded Waiting), and `Statement X` never unlocks `lock`.
- **Why (D) is wrong:** `waiting[i]` is already `false`, so `Statement Y` fails to wake $P_j$ while `lock` stays `true` (deadlock!).

## Q9
type: MCQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: B
difficulty: medium

Suppose hardware provides an atomic instruction `FetchAndAdd(int *ptr, int val)` that atomically adds `val` to `*ptr` and returns the **old** value of `*ptr`. A systems programmer implements a **Ticket Lock** using shared `int next_ticket = 0;` and `int now_serving = 0;`:

```c
void acquire() {
    int my_ticket = FetchAndAdd(&next_ticket, 1);
    while (now_serving != my_ticket) {
        // busy wait
    }
}

void release() {
    now_serving = now_serving + 1;
}
```

Assuming `next_ticket` never overflows and `release()` is called only by the thread that holds the lock, which one of the following statements is **TRUE** for $n \ge 2$ competing threads?

(A) It violates Mutual Exclusion because `release()` uses a non-atomic `now_serving = now_serving + 1`.
(B) It satisfies Mutual Exclusion, Progress, and Bounded Waiting (strict FIFO order).
(C) It satisfies Mutual Exclusion and Progress, but can starve a waiting thread.
(D) It deadlocks if two threads call `acquire()` simultaneously when `now_serving == 0`.

### Solution
1. **Mutual Exclusion:** `FetchAndAdd(&next_ticket, 1)` atomically hands each caller a **unique** integer `my_ticket` ($0, 1, 2, \dots$). Only the thread whose `my_ticket == now_serving` can exit the `while` loop. Because only the lock holder calls `release()`, there is no concurrent writer to `now_serving` (even a plain increment cannot race!).
2. **Progress:** When the lock is free, `now_serving` equals the next ticket to be issued (`next_ticket`), so a lone contender immediately gets `my_ticket == now_serving` and enters; on `release()`, `now_serving` increments to wake the exact thread holding the next ticket.
3. **Bounded Waiting (FIFO):** Threads enter strictly in ticket order $0, 1, 2, \dots$, so a waiting thread waits for at most $n - 1$ preceding ticket holders—no starvation is possible.

- **Why (A) is wrong:** Only the current lock holder executes `release()`, so `now_serving` has a single writer at a time.
- **Why (C) and (D) are wrong:** Ticket order enforces strict FIFO fairness (unlike basic `TestAndSet`/`CAS` spinlocks), and atomic `FetchAndAdd` prevents two threads from ever getting the same ticket.

## Q10
type: MSQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: A, B, D
difficulty: medium

Which of the following statements regarding **spinlocks**, **blocking mutexes**, and **priority inversion** is/are **TRUE**?

(A) On a single-core CPU with a non-preemptive or strict-priority preemptive scheduler, if a low-priority thread $L$ holds a spinlock and a high-priority thread $H$ preempts $L$ and tries to acquire the same spinlock, the system deadlocks (or livelocks) indefinitely.
(B) **Unbounded priority inversion** occurs when a medium-priority CPU-bound thread $M$ keeps preempting a low-priority lock holder $L$, preventing $L$ from releasing the lock needed by a blocked high-priority thread $H$.
(C) Spinlocks always waste less total CPU time than blocking mutexes, regardless of how long the critical section executes.
(D) **Priority Inheritance Protocol** mitigates unbounded priority inversion by temporarily boosting $L$'s priority to $H$'s priority while $H$ is blocked waiting for the lock held by $L$.

### Solution
- **(A) TRUE:** On a uniprocessor under strict priority scheduling, $H$ spins forever on the CPU waiting for $L$ to release the spinlock, while $L$ is never scheduled because $H$ has higher priority and never yields!
- **(B) TRUE:** This is the classic unbounded priority inversion scenario (famously encountered by Mars Pathfinder): $M$ delays $L$ arbitrarily, starving $H$.
- **(C) FALSE:** Spinlocks waste CPU cycles busy-waiting, so they are only cheaper than blocking mutexes when the expected hold time is **shorter** than two context switches; for long critical sections, blocking mutexes waste far less CPU time.
- **(D) TRUE:** Elevating $L$ to $H$'s priority prevents medium-priority thread $M$ from preempting $L$, allowing $L$ to finish its critical section and release the lock promptly.

## Q11
type: NAT
marks: 1
subject: os
topic: concurrency-synchronization
answer: 4
difficulty: easy

A blocking counting semaphore $S$ is initialized to **`6`**. In a concurrent run, the following sequence of operations completes without any process timing out:

$$11\text{ wait}(S), \quad 5\text{ signal}(S), \quad 8\text{ wait}(S), \quad 4\text{ signal}(S)$$

At the end of this sequence, how many processes remain **blocked** waiting on semaphore $S$?

### Solution
Track the counting semaphore value $S$ (where a negative value $-k$ indicates $k$ processes blocked in the wait queue):
- Initial: $S = 6$
- After $11\text{ wait}(S)$: $S = 6 - 11 = -5$ ($5$ blocked)
- After $5\text{ signal}(S)$: $S = -5 + 5 = 0$ ($0$ blocked)
- After $8\text{ wait}(S)$: $S = 0 - 8 = -8$ ($8$ blocked)
- After $4\text{ signal}(S)$: $S = -8 + 4 = -4$ ($4$ blocked)

Thus **$4$** processes remain blocked waiting on $S$.

## Q12
type: NAT
marks: 1
subject: os
topic: concurrency-synchronization
answer: 3
difficulty: medium

A blocking counting semaphore $S$ is initialized to a non-negative integer $k$. During an execution, **$18$ `P(S)`** operations and **$11$ `V(S)`** operations are issued across concurrent processes (assume no process aborts or times out).

What is the **largest** initial value of $k$ for which **at least $4$ processes remain blocked** on $S$ after all $18$ `P` and $11$ `V` operations have been issued?

### Solution
Wait—in any valid execution of $18$ `P(S)` and $11$ `V(S)` operations without timeouts:
- Each `P(S)` decrements $S$ by $1$, and each `V(S)` increments $S$ by $1$ (waking one blocked process whenever $S \le 0$ after increment, or adding a permit if $> 0$).
- Note that even if `V(S)` operations occur before `P(S)` operations, those permits are simply consumed by subsequent `P(S)` operations, so the final net value of $S$ after all operations are issued is invariant:
  $$S_{\text{final}} = k - 18 + 11 = k - 7$$
- For at least $4$ processes to remain blocked on $S$ at the end, we need $S_{\text{final}} \le -4$:
  $$k - 7 \le -4 \implies k \le 3$$

Hence the largest such initial value is **`3`**.

## Q13
type: MCQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: A
difficulty: hard
pyq: 2008-63

Suppose we want to implement a **counting semaphore** `C` (initialized to `1`) using two **binary semaphores** `mutex = 1` and `delay = 0`, along with a shared integer `count = 1`. Consider the following proposed implementation of `wait(C)` and `signal(C)` (where `Pb` and `Vb` are atomic binary-semaphore operations):

```c
void wait_C() {
    Pb(&mutex);
    count = count - 1;
    if (count < 0) {
        Pb(&delay);      // Line L1
        Vb(&mutex);      // Line L2
    } else {
        Vb(&mutex);
    }
}

void signal_C() {
    Pb(&mutex);
    count = count + 1;
    if (count <= 0) {
        Vb(&delay);
    }
    Vb(&mutex);
}
```

Which one of the following accurately describes what happens when multiple processes call `wait_C()` and `signal_C()`?

(A) The first process that blocks in `wait_C()` holds `mutex` while blocked on `Pb(&delay)`, causing an immediate **deadlock** when any process later calls `signal_C()`.
(B) It works correctly and implements a deadlock-free counting semaphore.
(C) It works without deadlock, but two processes can simultaneously pass `wait_C()` when `count` is initialized to `1`.
(D) `signal_C()` fails to wake up a waiting process because the condition should be `if (count < 0)` instead of `if (count <= 0)`.

### Solution
Look closely at Lines `L1` and `L2` in `wait_C()`:
- `Pb(&delay)` is placed **before** `Vb(&mutex)`!
- Trace what happens when `count = 1`:
  1. $P_1$ calls `wait_C()`: `count` becomes `0`, releases `mutex`, enters CS.
  2. $P_2$ calls `wait_C()`: acquires `mutex`, decrements `count` to `-1` (`< 0`), and executes **`Pb(&delay)` while still holding `mutex = 0`**. Since `delay == 0`, $P_2$ blocks!
  3. Now $P_1$ finishes CS and calls `signal_C()`: its very first instruction is **`Pb(&mutex)`**, which blocks forever because $P_2$ is asleep holding `mutex`!
  Result: **Deadlock**! (`Vb(&mutex)` MUST precede `Pb(&delay)`.)

- **Why (B) and (C) are wrong:** Holding `mutex` across a blocking `Pb(&delay)` guarantees deadlock as soon as `count < 0`.
- **Why (D) is wrong:** When `count` was `-1` and `signal_C()` increments `count` to `0`, `count <= 0` is **the correct** wakeup condition (`< 0` would miss waking the last waiter!).

## Q14
type: NAT
marks: 1
subject: os
topic: concurrency-synchronization
answer: 6
difficulty: medium

Five concurrent tasks $A, B, C, D, E$ execute inside a `parbegin ... parend` block synchronized by four binary semaphores `S1, S2, S3, S4`, all initialized to `0`:

```c
parbegin
    Task A: { workA(); signal(S1); signal(S2); }
    Task B: { wait(S1); workB(); signal(S3); }
    Task C: { wait(S2); workC(); signal(S4); }
    Task D: { wait(S3); workD(); }
    Task E: { wait(S4); workE(); }
parend
```

Assuming each task's `work*()` runs sequentially as one atomic block on a single CPU (never overlapping), how many **distinct total execution orders** (permutations of $A, B, C, D, E$) are possible?

### Solution
The semaphores enforce the following precedence DAG:
- `A` must complete before `B` (`S1`) and before `C` (`S2`).
- `B` must complete before `D` (`S3`).
- `C` must complete before `E` (`S4`).

Thus `A` must always run **first**, followed by any interleaving of the two independent chains `(B -> D)` and `(C -> E)`.
The number of ways to interleave two ordered sequences of length $2$ each into $4$ positions is:
$$\binom{4}{2} = \frac{4!}{2!\,2!} = \mathbf{6}$$
(Explicitly: `ABCDE, ABDCE, ABDEC, ACBDE, ACDBE, ACDEB`.)

## Q15
type: MSQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: A, B, D
difficulty: medium

Three threads $P_1, P_2, P_3$ share three binary semaphores initialized to `S1 = 1`, `S2 = 0`, and `S3 = 0`. Each line executes atomically and output is unbuffered:

```c
// Thread P1        // Thread P2        // Thread P3
wait(S1);           wait(S2);           wait(S1);
print("A");         print("B");         print("C");
signal(S2);         signal(S3);         signal(S2);
wait(S3);           signal(S1);
print("D");
```

Which of the following output strings is/are **POSSIBLE** when $P_1, P_2, P_3$ execute concurrently to completion?

(A) `ABCD`
(B) `ABDC`
(C) `ACBD`
(D) `CBAD`

### Solution
Analyze the synchronization dependencies (`S1 = 1, S2 = 0, S3 = 0`):
- Only $P_1$ or $P_3$ can start (both wait on `S1 = 1`).
- **Case 1 ($P_1$ acquires `S1` first):**
  1. $P_1$ prints `A`, signals `S2` (`S2 = 1`), and blocks at `wait(S3)`.
  2. $P_2$ acquires `S2`, prints `B`, signals `S3` (`S3 = 1`), and signals `S1` (`S1 = 1`).
  3. Now $P_1$ (waiting on `S3` to print `D`) and $P_3$ (waiting on `S1` to print `C`) are both runnable and can execute in either order:
     - $P_3$ then $P_1$ $\implies$ **`ABCD`** (**A** is possible).
     - $P_1$ then $P_3$ $\implies$ **`ABDC`** (**B** is possible).
  Notice `C` **cannot** print before `B` in Case 1 because `S1` is only signaled by $P_2$ *after* `B` is printed! Thus **`ACBD` (C) is IMPOSSIBLE**.
- **Case 2 ($P_3$ acquires `S1` first):**
  1. $P_3$ prints `C` and signals `S2` (`S2 = 1`).
  2. $P_2$ acquires `S2`, prints `B`, signals `S3` (`S3 = 1`), and signals `S1` (`S1 = 1`).
  3. $P_1$ acquires `S1`, prints `A`, consumes `S2`? Wait—**STOP!** Check `S2`!
     In Case 2, $P_3$ signaled `S2` (`S2=1`), then $P_2$ consumed `S2` (`S2=0`), signaled `S3=1`, signaled `S1=1`. Now $P_1$ acquires `S1`, prints `A`, signals `S2` (`S2=1`, harmless), consumes `S3=1`, prints `D` $\implies$ **`CBAD`** (**D** is possible)!

Thus **`A, B, D`** are possible.

## Q16
type: NAT
marks: 2
subject: os
topic: concurrency-synchronization
answer: 6
difficulty: hard
pyq: 2023-28

Consider a shared integer `X` initialized to `5` and a semaphore `S`. Two threads call `inc()` once each, and two threads call `dec()` once each:

```c
void inc() {             void dec() {
    wait(S);                 wait(S);
    X = X + 3;               X = X - 2;
    signal(S);               signal(S);
}                        }
```

Each update (`X = X + 3` or `X = X - 2`) executes as three separate atomic steps: `read X`, `compute`, and `write X`.
- Let $m_1$ be the **minimum** possible final value of `X` when `S` is a binary semaphore initialized to **`1`**.
- Let $m_2$ be the **minimum** possible final value of `X` when `S` is a counting semaphore initialized to **`2`**.

What is the value of $m_1 - m_2$?

### Solution
1. **Case 1 (`S = 1`, binary mutex):**
   - `S = 1` enforces strict mutual exclusion, so all four updates serialize without lost updates:
     $$m_1 = 5 + 2(3) - 2(2) = 5 + 6 - 4 = \mathbf{7}$$
2. **Case 2 (`S = 2`, counting semaphore allowing up to 2 threads simultaneously):**
   - To minimize `X`, we want a `dec()` thread to overwrite last after reading the smallest possible value of `X`:
     1. Let `dec_1` enter and complete fully: `X = 5 - 2 = 3`.
     2. Let `dec_2` enter `wait(S)` and read **`X = 3`**, then stall before writing `3 - 2 = 1`.
     3. Because `S` still has `1` permit free (`S = 2 - 1 = 1`), `inc_1` enters, runs `X = 3 + 3 = 6`, and calls `signal(S)`.
     4. Then `inc_2` enters, runs `X = 6 + 3 = 9`, and calls `signal(S)`.
     5. Finally, `dec_2` resumes and writes `3 - 2 = 1`, wiping out both increments!
   - Can `X` end smaller than `1`? No: whichever thread writes last performs either `+3` (so result $\ge 1 + 3 = 4$? Even starting from $5 - 4 = 1$, `+3` gives $\ge 4$) or `-2`. For a `-2` thread to write last, at most one `-2` could have completed before it read `X`, so the value it read was at least $5 - 2 = 3$, giving $3 - 2 = 1$. Hence $m_2 = \mathbf{1}$.

$$m_1 - m_2 = 7 - 1 = \mathbf{6}$$

## Q17
type: MSQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: A, C, D
difficulty: hard
pyq: 2024s2-36

Consider two concurrent threads $T_1$ and $T_2$ sharing two binary semaphores `s1 = 1` and `s2 = 1`, and a shared integer `y = 4`. Each statement below executes atomically and output is unbuffered:

```c
// Thread T1               // Thread T2
wait(s1);                  wait(s2);
y = y + 3;                 y = y * 2;
wait(s2);                  printf("T2:%d ", y);
printf("T1:%d ", y);       wait(s1);
signal(s2);                y = y + 1;
signal(s1);                printf("done ");
                           signal(s1);
                           signal(s2);
```

Which of the following outcomes is/are **POSSIBLE** when $T_1$ and $T_2$ execute concurrently?

(A) `T1:7 T2:14 done` (both threads terminate normally)
(B) `T1:7` followed by deadlock (neither thread prints anything further)
(C) `T2:8 done T1:12` (both threads terminate normally)
(D) `T2:11` followed by deadlock (neither thread prints anything further)

### Solution
Let us trace every option carefully:
- **(A) `T1:7 T2:14 done` (Terminates): POSSIBLE.**
  $T_1$ acquires `s1`, sets `y = 7`, acquires `s2`, prints `T1:7`, releases `s2` and `s1`. Then $T_2$ acquires `s2`, sets `y = 14`, prints `T2:14`, acquires `s1`, sets `y = 15`, prints `done`, releases both.
- **(B) `T1:7` then deadlock: IMPOSSIBLE.**
  Notice $T_1$ only prints `T1:...` **after** acquiring *both* `s1` and `s2`. Once $T_1$ prints `T1:7`, its remaining statements are only `signal(s2)` and `signal(s1)`, so $T_1$ cannot deadlock after printing `T1:7`.
- **(C) `T2:8 done T1:12` (Terminates): POSSIBLE.**
  $T_2$ acquires `s2`, sets `y = 4 * 2 = 8`, prints `T2:8`, acquires `s1`, sets `y = 8 + 1 = 9`, prints `done`, releases `s1` and `s2`. Then $T_1$ acquires `s1`, sets `y = 9 + 3 = 12`, acquires `s2`, prints `T1:12`, and releases both.
- **(D) `T2:11` then deadlock: POSSIBLE.**
  $T_1$ acquires `s1`, sets `y = 4 + 3 = 7`, and blocks at `wait(s2)`? Wait: if $T_2$ already ran `wait(s2)` first!
  Check exact trace:
  1. $T_2$ executes `wait(s2)` (`s2 = 0`).
  2. $T_1$ executes `wait(s1)` (`s1 = 0`), sets `y = 4 + 3 = 7`, and blocks on `wait(s2)`.
  3. $T_2$ executes `y = y * 2` (`7 * 2 = 14`) -> wait, how to get `T2:11`?
  Check: $T_2$ runs `wait(s2)` (`s2 = 0`), **`y = 4 * 2 = 8`**, then $T_1$ runs `wait(s1)` (`s1 = 0`), **`y = 8 + 3 = 11`**, and blocks on `wait(s2)`! Then $T_2$ prints **`T2:11`**, and blocks on `wait(s1)` $\implies$ **DEADLOCK**!

Thus **`A, C, D`** are possible.

## Q18
type: MCQ
marks: 1
subject: os
topic: concurrency-synchronization
answer: B
difficulty: easy

In the standard Producer-Consumer (Bounded Buffer) solution for a buffer of capacity $N = 16$ using semaphores `empty`, `full`, and `mutex`, what are the correct initial values `(empty, full, mutex)` and the sequence of `wait` calls executed by a **Consumer** before removing an item?

(A) `(16, 0, 1)`; Consumer executes `wait(mutex)` followed by `wait(full)`.
(B) `(16, 0, 1)`; Consumer executes `wait(full)` followed by `wait(mutex)`.
(C) `(0, 16, 1)`; Consumer executes `wait(empty)` followed by `wait(mutex)`.
(D) `(16, 0, 1)`; Consumer executes `wait(empty)` followed by `wait(mutex)`.

### Solution
- `empty` counts free slots (initially $N = 16$), `full` counts filled slots (initially $0$), and `mutex` protects buffer pointer updates (initially $1$).
- A Consumer must ensure at least one item exists (`wait(full)`) **before** acquiring `mutex` (`wait(mutex)`).
- **Why (A) is wrong:** Acquiring `mutex` before `full` causes deadlock if the Consumer enters while the buffer is empty (`mutex = 0`, Consumer sleeps on `full`, blocking all Producers).
- **Why (C) and (D) are wrong:** Confuse `empty` with `full` (Consumers wait on `full`, Producers wait on `empty`).

## Q19
type: MCQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: C
difficulty: medium

Consider a bounded-buffer system with **$2$ Producers** and **$2$ Consumers** sharing a circular buffer of size $N = 10$ (tracked by shared indices `in = 0`, `out = 0`). Semaphores `empty = 10` and `full = 0` are used properly, **except the programmer accidentally omits `mutex` altogether**:

```c
// Producer                          // Consumer
wait(empty);                         wait(full);
buffer[in] = item;                   item = buffer[out];
in = (in + 1) % 10;                  out = (out + 1) % 10;
signal(full);                        signal(empty);
```

Which one of the following failures can occur in this implementation?

(A) Deadlock occurs immediately as soon as the buffer becomes full.
(B) A Consumer can read an uninitialized slot when the buffer is completely empty.
(C) Two Producers can write into the same `buffer[in]` slot (overwriting/losing an item), or two Consumers can read the same `buffer[out]` slot (duplicating an item).
(D) `empty + full` can permanently exceed $10$ even when no thread is inside a buffer update.

### Solution
- `empty` and `full` still guarantee that no Producer writes when the buffer has $10$ items and no Consumer reads before an item is produced (ruling out **(A)** and **(B)**).
- However, `empty = 10` allows **both** Producers simultaneously into the buffer-insertion section! Both can read the same `in = 0`, write to `buffer[0]`, and lose one item (or race on `in = (in + 1) % 10`, skipping a slot or corrupting `in`). Similarly, when `full >= 2`, both Consumers can read the same `out` slot!
- **Why (D) is wrong:** Each Producer does one `wait(empty)` and one `signal(full)`, and each Consumer does one `wait(full)` and one `signal(empty)`, so `empty + full` stays $\le 10$ outside transitions.

## Q20
type: NAT
marks: 1
subject: os
topic: concurrency-synchronization
answer: 4
difficulty: medium

In a standard Producer-Consumer setup with buffer size $N = 5$, semaphores are initialized to `empty = 5`, `full = 0`, and `mutex = 1`. Starting from the initial state, the following operations occur in order:
1. Producer $P_1$ executes `wait(empty)` and `wait(mutex)`, places an item in the buffer, and is preempted **before** executing `signal(mutex)`.
2. Consumer $C_1$ executes `wait(full)`.
3. Consumer $C_2$ executes `wait(full)`.
4. Producer $P_2$ executes `wait(empty)` and then `wait(mutex)`.
5. Producer $P_3$ executes `wait(empty)` and then `wait(mutex)`.

At this instant, what is the **total number of processes currently blocked** across all three semaphores (`empty`, `full`, and `mutex`)?

### Solution
Trace each process's state step by step:
1. **$P_1$:** `wait(empty)` (`empty: 5 -> 4`, succeeds), `wait(mutex)` (`mutex: 1 -> 0`, succeeds). Holds `mutex`, not blocked.
2. **$C_1$:** `wait(full)` (`full == 0`, **blocks on `full`** — 1 blocked).
3. **$C_2$:** `wait(full)` (**blocks on `full`** — 2 blocked).
4. **$P_2$:** `wait(empty)` (`empty: 4 -> 3`, succeeds), `wait(mutex)` (`mutex == 0`, **blocks on `mutex`** — 3 blocked).
5. **$P_3$:** `wait(empty)` (`empty: 3 -> 2`, succeeds), `wait(mutex)` (`mutex == 0`, **blocks on `mutex`** — 4 blocked).

Total currently blocked processes $= 2\text{ (on }\texttt{full}\text{)} + 2\text{ (on }\texttt{mutex}\text{)} = \mathbf{4}$.

## Q21
type: MCQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: A
difficulty: medium

Consider the **Second Readers-Writers problem (Writers priority)** using shared counters `readcount = 0`, `writecount = 0` and binary semaphores `mutex1 = 1`, `mutex2 = 1`, `readTry = 1`, and `resource = 1`:

```c
// Writer                                // Reader
wait(mutex2);                            wait(readTry);
writecount++;                            wait(mutex1);
if (writecount == 1)                     readcount++;
    /* S1 */                             if (readcount == 1)
signal(mutex2);                              /* S3 */
wait(resource);                          signal(mutex1);
// --- writing ---                       signal(readTry);
signal(resource);                        // --- reading ---
wait(mutex2);                            wait(mutex1);
writecount--;                            readcount--;
if (writecount == 0)                     if (readcount == 0)
    /* S2 */                                 /* S4 */
signal(mutex2);                          signal(mutex1);
```

Which one of the following assigns `S1, S2, S3, S4` (in that order) to correctly enforce **writers priority**?

(A) `wait(readTry)`, `signal(readTry)`, `wait(resource)`, `signal(resource)`
(B) `wait(resource)`, `signal(resource)`, `wait(readTry)`, `signal(readTry)`
(C) `wait(readTry)`, `signal(resource)`, `wait(resource)`, `signal(readTry)`
(D) `wait(mutex1)`, `signal(mutex1)`, `wait(resource)`, `signal(resource)`

### Solution
- **Writer side (`S1, S2`):** The very first arriving writer (`writecount == 1`) must lock out *new* readers by acquiring **`wait(readTry)`** (`S1`). The very last departing writer (`writecount == 0`) releases **`signal(readTry)`** (`S2`) so waiting readers can enter.
- **Reader side (`S3, S4`):** Just as in the First Readers-Writers problem, the first reader (`readcount == 1`) locks **`wait(resource)`** (`S3`) to block writers while readers are active, and the last reader (`readcount == 0`) releases **`signal(resource)`** (`S4`).

- **Why (B) is wrong:** Acquiring `resource` inside `mutex2` when `writecount == 1` would deadlock if a second writer waits while the first writer hasn't entered, and breaks `readTry` gating.
- **Why (C) and (D) are wrong:** Mismatch `readTry` and `resource` pairings, breaking mutual exclusion or deadlocking readers/writers.

## Q22
type: MSQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: A, C, D
difficulty: medium

Compare the three classic semaphore-based solutions to the **Readers-Writers problem**:
1. **First Readers-Writers** (Readers priority)
2. **Second Readers-Writers** (Writers priority)
3. **Fair Readers-Writers** (using an extra FIFO `serviceQueue` / turnstile semaphore acquired and immediately released at entry by both Readers and Writers)

Which of the following statements is/are **TRUE**?

(A) In the First Readers-Writers solution, multiple Readers can read concurrently, but Writers can starve if a steady stream of overlapping Readers keeps `readcount > 0`.
(B) In the Second Readers-Writers solution, multiple Writers can write to the shared object concurrently as long as no Reader is present.
(C) In the Fair Readers-Writers solution, neither Readers nor Writers can starve (assuming FIFO semaphore queues), because incoming Readers queue behind any waiting Writer on `serviceQueue`.
(D) In the Second Readers-Writers solution, Readers can starve if Writers continuously arrive while `writecount > 0`.

### Solution
- **(A) TRUE:** This is the defining trade-off of Readers priority.
- **(B) FALSE:** Writers **always** require exclusive access (at most **one** Writer at a time, enforced by `resource`), even in Writers priority!
- **(C) TRUE:** A FIFO `serviceQueue` prevents new Readers from cutting ahead of a waiting Writer, and once the Writer runs and leaves, waiting Readers proceed cleanly without starvation for either side.
- **(D) TRUE:** Because `writecount == 1` locks `readTry`, a continuous stream of Writers keeps `readTry` held and starves waiting Readers.

## Q23
type: MCQ
marks: 1
subject: os
topic: concurrency-synchronization
answer: C
difficulty: easy

In the 5-philosopher **Dining Philosophers** problem, each philosopher normally acquires the left chopstick and then the right chopstick. Which one of the following pairs **(Solution, Coffman Condition Broken)** is **INCORRECTLY** matched?

(A) Allowing at most $4$ philosophers to sit at the table simultaneously — breaks **Circular Wait** (no closed cycle of $5$ waiting philosophers can form).
(B) Requiring odd-numbered philosophers to pick up right-then-left while even-numbered pick up left-then-right — breaks **Circular Wait**.
(C) Requiring each philosopher to pick up both chopsticks atomically in a single step — breaks **Mutual Exclusion**.
(D) Requiring a philosopher who acquires the left chopstick but finds the right chopstick busy to immediately release the left chopstick and retry later — breaks **Hold and Wait** (and **No Preemption**).

### Solution
- **(A) CORRECT:** Limiting diners to $N - 1 = 4$ ensures at least one philosopher gets both chopsticks, preventing a closed circular wait.
- **(B) CORRECT:** Asymmetric ordering breaks circular wait.
- **(C) INCORRECT:** Picking up both chopsticks atomically (or nothing at all) breaks **Hold and Wait**—NOT Mutual Exclusion (each chopstick is still used mutually exclusively by at most one philosopher at a time!).
- **(D) CORRECT:** Releasing already-held chopsticks when the second is unavailable breaks Hold and Wait (note: while deadlock-free, it can still suffer from livelock unless randomized backoff is used).

## Q24
type: NAT
marks: 2
subject: os
topic: concurrency-synchronization
answer: 5
difficulty: medium

Twelve philosophers numbered $0, 1, \dots, 11$ sit at a circular table with $12$ chopsticks numbered $0, 1, \dots, 11$ around the ring. To eat, philosopher $i$ must acquire the **$3$ consecutive chopsticks** $\{i,\; (i + 1) \bmod 12,\; (i + 2) \bmod 12\}$ **one by one in that exact order** and hold them until finishing.

A waiter enforces a room semaphore initialized to $M$ (so at most $M$ philosophers may enter and sit at arbitrary seats simultaneously). What is the **maximum value of $M$** that **guarantees deadlock freedom** regardless of which $M$ seats are chosen?

### Solution
1. **Can $M = 6$ deadlock?**
   - Yes! Place $6$ philosophers at the even seats $\{0, 2, 4, 6, 8, 10\}$.
   - Seat $0$ acquires $\{0, 1\}$ and waits for $2$ (held by Seat $2$).
   - Seat $2$ acquires $\{2, 3\}$ and waits for $4$ (held by Seat $4$).
   - $\dots$
   - Seat $10$ acquires $\{10, 11\}$ and waits for $0$ (held by Seat $0$).
   All $6$ are in a cycle $\implies$ **deadlock**!
2. **Can $M = 5$ ever deadlock?**
   - Consider any subset of $5$ seats on the $12$-seat circle. By the Pigeonhole Principle, the $5$ gaps between consecutive seated philosophers around the circle sum to $12$, so **at least one clockwise gap** from a seated philosopher $s$ to the next seated philosopher $s'$ is at least $\lceil 12 / 5 \rceil = 3$.
   - Philosopher $s$ needs $\{s, s+1, s+2\}$. Because the next clockwise seated philosopher is at $\ge s + 3$, no clockwise-ahead philosopher touches $s+1$ or $s+2$. Could the counter-clockwise philosopher before $s$ hold $s+1$ or $s+2$? At most it could overlap $s+1$ if it sits at $s-1$, which requires acquiring $s-1$ and $s$ **first** before $s+1$—so it cannot block $s$ without $s$ already holding $s$ (Wait: if $s$ hasn't grabbed $s$ yet, then $s-1$ holds $s$ and finishes because $s-1$ needs $\{s-1, s, s+1\}$ and nobody holds $s+1$!).
   - More directly: the seated philosopher immediately before the gap of $\ge 3$ (or the one before it if $s-1$ grabs $s$) cannot have its *highest-index* chopstick $s+2$ held by any other philosopher, and once $s$ or $s-1$ runs, the chain resolves without a closed cycle!
   Hence **no deadlock is possible for $M \le 5$**.

Maximum deadlock-free $M = \mathbf{5}$.

## Q25
type: MCQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: C
difficulty: hard
pyq: 2006-78

Consider the following proposed **reusable barrier** function called inside an infinite loop by **$4$ concurrent threads**, using a shared binary semaphore `mutex = 1` and shared integers `arrived = 0`, `left = 0`:

```c
void barrier() {
    wait(mutex);              // 1
    arrived++;                // 2
    signal(mutex);            // 3

    while (arrived != 4);     // 4: spin until all 4 arrive

    wait(mutex);              // 5
    left++;                   // 6
    if (left == 4) {          // 7
        arrived = 0;          // 8
        left = 0;             // 9
    }                         // 10
    signal(mutex);            // 11
}
```

Each thread executes `while (true) { work(); barrier(); }`. Which one of the following bugs can happen during execution?

(A) Two threads can simultaneously execute lines `6–9`, causing `left` to lose an increment on the very first barrier pass.
(B) On the very first call to `barrier()`, all $4$ threads get stuck forever at line `4`.
(C) If one thread is preempted right after passing line `4` while another fast thread completes lines `5–11`, loops around, and re-enters `barrier()` (incrementing `arrived` to `1`), then `arrived` is reset or misses `4`—or if a slow thread is still at line `4` when the $4$th thread resets `arrived = 0` at line `8`, that slow thread gets trapped at line `4` forever (deadlock).
(D) The semaphore `mutex` deadlocks at line `5` because it is never released at line `3`.

### Solution
Trace the classic **single-gate reusable barrier race**:
1. Suppose all $4$ threads arrive (`arrived` becomes `4`).
2. Thread $T_1, T_2, T_3$ pass line `4`, run lines `5–11` (`left` reaches `3`).
3. Wait—what if **$T_4$ has not yet re-evaluated `while (arrived != 4)`** at line `4` after `arrived` became `4`, and instead $T_1$ finished lines `5–11`? No, `left` only hits `4` when **4 executions** of line `6` happen!
4. How can `4` executions of line `6` happen while a slow thread is still at line `4`?
   - $T_1, T_2, T_3$ pass line `4`.
   - Suppose $T_1$ runs lines `5–11` (`left = 1`), finishes `work()`, **loops back into `barrier()` a second time** while `arrived == 4`, executes lines `1–3` (`arrived` becomes **`5`**!), immediately passes line `4`? Wait: `arrived == 5 != 4`, so $T_1$ gets stuck at line `4` on its 2nd pass!
   - Even worse: if $T_1, T_2, T_3$ pass line `4`, and $T_4$ is still at line `4`... wait: if $T_1$ reaches line `1` *before* $T_4$ checks line `4` (`arrived` becomes `5`), then **$T_4$ sees `arrived == 5 != 4` and spins forever at line `4`**!
   - And if $T_1$ was instead checking `arrived < 4`, $T_1$ would loop into pass 2, run lines `5–11` (`left` hits `4`!), reset **`arrived = 0`** at line `8`, and trap $T_4$ at line `4` forever!
   Either way, without a **second turnstile/gate** preventing a fast thread from looping back before all threads leave, **deadlock occurs at line `4`**.

- **Why (A) is wrong:** Lines `6–9` are properly guarded by `wait(mutex)` / `signal(mutex)`.
- **Why (B) is wrong:** On the first pass (assuming all 4 enter once), `arrived` reaches `4`, so line `4` opens—the bug is on **reuse** / race between pass 1 and pass 2.
- **Why (D) is wrong:** `signal(mutex)` IS executed at line `3`.

## Q26
type: MCQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: B
difficulty: medium

Consider a bounded-buffer Monitor (`capacity = 1`) written using **Mesa (signal-and-continue)** condition variable semantics (`wait` releases the monitor lock and suspends; `signal` wakes one waiting thread without immediately yielding the monitor lock):

```c
monitor BoundedBuffer {
    int count = 0;
    condition notFull, notEmpty;

    void put(int item) {
        if (count == 1)
            notFull.wait();
        // insert item
        count = 1;
        notEmpty.signal();
    }

    int get() {
        if (count == 0)
            notEmpty.wait();
        // remove item
        count = 0;
        notFull.signal();
        return item;
    }
}
```

Suppose two Consumers ($C_1, C_2$) and one Producer ($P$) invoke this monitor concurrently under Mesa semantics. What exact failure can occur?

(A) $C_1$ and $C_2$ execute inside `get()` simultaneously, violating monitor mutual exclusion.
(B) $C_1$ blocks in `notEmpty.wait()`, $P$ inserts an item and calls `notEmpty.signal()`, then $C_2$ acquires the monitor lock **before** woken $C_1$ resumes and consumes the item; when $C_1$ finally resumes after `wait()`, it skips re-checking `count == 0` and reads from an **empty buffer**.
(C) Calling `notEmpty.signal()` when `count == 1` increments `notEmpty` so that both $C_1$ and $C_2$ can remove items even after one `put()`.
(D) $P$ blocks forever on `notEmpty.signal()` if no Consumer is waiting.

### Solution
Under **Mesa (signal-and-continue)** semantics, `notEmpty.signal()` moves $C_1$ from the condition queue to the monitor's entry/ready queue, while $P$ keeps the monitor lock until exiting `put()`.
1. If $C_2$ calls `get()` and acquires the monitor lock before $C_1$ is scheduled, $C_2$ sees `count == 1`, removes the item, sets `count = 0`, and exits.
2. When $C_1$ finally re-acquires the monitor lock and returns from `notEmpty.wait()`, the **`if (count == 0)`** check is **not** re-evaluated! $C_1$ proceeds straight to removing from an empty buffer (underflow).
3. Replacing `if` with **`while (count == 0)`** fixes this bug under Mesa semantics.

- **Why (A) is wrong:** The monitor still enforces mutual exclusion (only one thread runs inside the monitor at a time).
- **Why (C) is wrong:** Condition variables are stateless (no counter).
- **Why (D) is wrong:** `signal()` on an empty condition queue is a no-op; it never blocks the signaler.

## Q27
type: MCQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: C
difficulty: hard
pyq: IT2006-57

A Hoare-style monitor is implemented using semaphores: `mutex = 1` (monitor entry lock), `next = 0` (urgent queue for signaling threads), `next_count = 0`, and for each condition variable `c`, a semaphore `c_sem = 0` and integer `c_count = 0`. Recall the standard procedure exit code:

```c
// End of every exported monitor procedure:
if (next_count > 0)
    V(next);
else
    V(mutex);
```

And `c.signal()` executes:

```c
if (c_count > 0) {
    next_count++;
    V(c_sem);
    P(next);
    next_count--;
}
```

Suppose a programmer modifies the exit of every exported monitor procedure to **always** execute `V(mutex);` (removing the `if (next_count > 0) V(next);` check). What goes wrong?

(A) `c.signal()` can never wake up any process waiting on `c_sem`.
(B) Two processes waiting on `c_sem` wake up simultaneously on a single `c.signal()`.
(C) When a process $Q$ woken up by `c.signal()` exits the monitor via `V(mutex)` instead of `V(next)`, the suspended signaler $P$ remains stuck forever on `P(next)` while a new outside process enters via `mutex` (breaking both progress for $P$ and monitor invariants).
(D) `next_count` overflows because `next_count--` executes before `P(next)`.

### Solution
Trace Hoare monitor handoff when $P$ calls `c.signal()` to wake $Q$:
1. $P$ increments `next_count` to `1`, calls `V(c_sem)` to wake $Q$, and blocks on **`P(next)`**—while `mutex` is **still `0`** (held on behalf of the monitor).
2. $Q$ runs inside the monitor and reaches the procedure exit.
3. With the buggy unconditional `V(mutex);`:
   - $Q$ **never** executes `V(next)`, so $P$ remains blocked on `P(next)` indefinitely!
   - Worse, $Q$ releases `mutex`, allowing an external newcomer $R$ to enter the monitor even though $P$ was supposed to resume immediately inside the monitor with priority over outsiders!

- **Why (A) and (B) are wrong:** `V(c_sem)` still wakes exactly one process $Q$; the failure occurs when $Q$ leaves the monitor.
- **Why (D) is wrong:** `next_count--` is after `P(next)` in the code shown.

## Q28
type: MSQ
marks: 1
subject: os
topic: concurrency-synchronization
answer: A, D
difficulty: easy

Which of the following statements comparing **mutex locks**, **binary semaphores**, **spinlocks**, and **monitor condition variables** is/are **TRUE**?

(A) A **mutex** enforces **ownership**: only the thread that locked the mutex can unlock it, whereas any thread can execute `signal()` on a binary semaphore.
(B) Calling `c.signal()` on a monitor condition variable increments an internal integer counter if no thread is currently waiting on `c`.
(C) A thread holding a **spinlock** should yield or sleep for disk I/O inside its critical section so other threads can run while it waits for disk.
(D) A binary semaphore initialized to `0` can be used for **signaling/ordering** between two threads (one blocks on `wait`, the other unblocks it with `signal`).

### Solution
- **(A) TRUE:** Ownership distinguishes a mutex lock from a general binary semaphore (which supports cross-thread signaling).
- **(B) FALSE:** Monitor condition variables have no memory/counter; a `signal()` with no waiters is lost.
- **(C) FALSE:** Sleeping or blocking for I/O while holding a spinlock wastes massive CPU cycles across all other cores spinning for the lock (and on a uniprocessor can cause deadlock if the waiting thread has lower priority).
- **(D) TRUE:** Initializing a binary semaphore to `0` is the standard signaling pattern (`T1` signals after producing/completing, `T2` waits before proceeding).

## Q29
type: MCQ
marks: 1
subject: os
topic: deadlock
answer: B
difficulty: easy

Which one of the following OS design policies **incorrectly** identifies the Coffman deadlock condition it eliminates?

(A) Spooling print jobs to disk before sending them sequentially to the printer — eliminates **Mutual Exclusion** (from the user processes' viewpoint).
(B) Assigning a unique integer rank to every resource type and requiring processes to request resources only in strictly increasing rank order — eliminates **Hold and Wait**.
(C) Requiring every process to request and receive all of its required resources atomically before beginning execution — eliminates **Hold and Wait**.
(D) Allowing the OS to forcibly reclaim memory frames or CPU-bound resources from a blocked process when a higher-priority request arrives — eliminates **No Preemption**.

### Solution
- **(A) CORRECT:** Spooling virtualizes a non-shareable printer via disk files so processes do not wait for exclusive printer ownership.
- **(B) INCORRECT:** Imposing a global resource ordering prevents a closed cycle of dependencies, so it eliminates **Circular Wait**—NOT Hold and Wait (a process holding $R_1$ still holds $R_1$ while waiting for $R_5$!).
- **(C) CORRECT:** All-or-nothing upfront acquisition ensures a process never holds some resources while waiting for others (**Hold and Wait** broken).
- **(D) CORRECT:** Forcible reclamation breaks **No Preemption**.

## Q30
type: MSQ
marks: 1
subject: os
topic: deadlock
answer: A, C, D
difficulty: easy

Which of the following statements regarding **safe states**, **unsafe states**, and **deadlocks** is/are **TRUE**?

(A) Every deadlocked state is necessarily an unsafe state, but an unsafe state does not necessarily lead to a deadlock.
(B) If a system enters an unsafe state, at least two processes are guaranteed to deadlock immediately.
(C) In deadlock **avoidance**, all four Coffman conditions are allowed to exist simultaneously, and the OS dynamically avoids entering an unsafe state.
(D) Deadlock **prevention** guarantees deadlock freedom without requiring processes to declare their maximum future resource claims in advance (except when breaking Hold-and-Wait by requesting all resources upfront).

### Solution
- **(A) TRUE:** $\text{Safe} \implies \text{No Deadlock}$, so $\text{Deadlocked} \implies \text{Unsafe}$. However, in an unsafe state, processes *might* release resources before asking for their `Max`, avoiding deadlock.
- **(B) FALSE:** An unsafe state only means the OS can no longer *guarantee* deadlock freedom if worst-case requests occur; no deadlock may ever happen.
- **(C) TRUE:** Unlike prevention (which structurally breaks a Coffman condition), avoidance permits all four conditions and inspects safety dynamically.
- **(D) TRUE:** For instance, global resource ordering (breaking Circular Wait) needs no advance `Max` vector.

## Q31
type: MCQ
marks: 1
subject: os
topic: deadlock
answer: C
difficulty: easy

Consider a multithreaded program with three **non-reentrant** mutex locks `L1`, `L2`, and `L3` (each protected by blocking acquire/release). Suppose three threads execute concurrently as follows:
- Thread $T_1$: `lock(L1); lock(L2); ... unlock(L2); unlock(L1);`
- Thread $T_2$: `lock(L2); lock(L3); ... unlock(L3); unlock(L2);`
- Thread $T_3$: `/* missing lock sequence */`

Which statement is **TRUE** about (1) what lock order in $T_3$ makes deadlock **impossible**, and (2) what are the **minimum** number of threads $x$ and non-reentrant locks $y$ required to cause a deadlock in general?

(A) `lock(L3); lock(L1);` prevents deadlock; minimum is $x = 2, y = 2$.
(B) `lock(L1); lock(L3);` prevents deadlock; minimum is $x = 2, y = 2$.
(C) `lock(L1); lock(L3);` prevents deadlock; minimum is $x = 1, y = 1$.
(D) Neither `lock(L1); lock(L3);` nor `lock(L3); lock(L1);` can prevent deadlock; minimum is $x = 1, y = 2$.

### Solution
1. **Lock ordering:** Under `L1 < L2 < L3`, both $T_1$ (`L1 -> L2`) and $T_2$ (`L2 -> L3`) follow strictly increasing lock order.
   - If $T_3$ runs **`lock(L1); lock(L3);`**, all three threads obey the total order `L1 < L2 < L3`, so circular wait (and deadlock) is **impossible**.
   - If $T_3$ runs `lock(L3); lock(L1);`, then $T_1 \to T_2 \to T_3 \to T_1$ forms a cycle!
2. **Minimum $(x, y)$ for non-reentrant lock deadlock:**
   - With **$1$ thread and $1$ non-reentrant lock** (`x = 1, y = 1`), the single thread can call `lock(L); lock(L);` and block forever waiting for itself to release `L`!

- **Why (A) is wrong:** `L3 -> L1` creates a 3-thread cycle, and overlooks self-deadlock with $x=1, y=1$.
- **Why (B) is wrong:** Misses $x=1, y=1$ for non-reentrant locks.
- **Why (D) is wrong:** `lock(L1); lock(L3);` establishes a strict global lock order.

## Q32
type: NAT
marks: 1
subject: os
topic: deadlock
answer: 16
difficulty: easy

Five processes $P_1, P_2, P_3, P_4, P_5$ share identical instances of a single resource type $R$. Each process requests and releases one instance at a time and holds all acquired instances until termination. Their maximum resource requirements are $2, 4, 6, 3,$ and $5$ instances, respectively.

What is the **minimum number of instances of $R$** needed to guarantee that the system is **deadlock-free**?

### Solution
Worst-case deadlock holds when every process $P_i$ holds $\text{Max}_i - 1$ instances and waits for $1$ more:
$$\text{Max deadlocked total} = (2 - 1) + (4 - 1) + (6 - 1) + (3 - 1) + (5 - 1) = 1 + 3 + 5 + 2 + 4 = 15$$
Adding $1$ extra instance guarantees at least one process can reach its maximum demand, finish, and release its units:
$$m_{\min} = 15 + 1 = \mathbf{16}$$

## Q33
type: NAT
marks: 1
subject: os
topic: deadlock
answer: 7
difficulty: medium

A system has **$29$ identical units** of a single resource $R$ shared among $n$ processes. Each process requires at most **$5$ units** of $R$ to complete, acquires units one at a time, and releases all held units only upon completion.

What is the **maximum number of processes $n$** that can be allowed to run concurrently while **guaranteeing deadlock freedom**?

### Solution
For $n$ processes each needing at most $k = 5$ units of a single resource type, deadlock freedom requires:
$$m \ge n(k - 1) + 1 \implies 29 \ge n(5 - 1) + 1 \implies 28 \ge 4n \implies n \le 7$$
*(Check: $n = 7$ uses at most $7 \times 4 = 28 < 29$ before someone finishes; $n = 8$ can hold $8 \times 4 = 32 > 29$, so $8$ processes can deadlock with $29$ units by having $7$ hold $4$ each and $1$ hold $1$, all blocked!)*

Maximum $n = \mathbf{7}$.

## Q34
type: NAT
marks: 2
subject: os
topic: deadlock
answer: 16
difficulty: medium

Three processes $P_1, P_2, P_3$ share two distinct resource types $R_1$ and $R_2$. Each process can request individual units of $R_1$ and $R_2$ in **any arbitrary order** and holds all acquired units until it terminates. Their maximum resource requirements $(R_1, R_2)$ are:

| Process | $\text{Max}(R_1)$ | $\text{Max}(R_2)$ |
| :--- | :---: | :---: |
| $P_1$ | $3$ | $2$ |
| $P_2$ | $2$ | $4$ |
| $P_3$ | $4$ | $3$ |

Let $m_1$ and $m_2$ be the total number of instances of $R_1$ and $R_2$ in the system, respectively. What is the **minimum total number of resource instances** $m_1 + m_2$ required to **guarantee** that the system can **never deadlock** (for an optimal split $(m_1, m_2)$)?

### Solution
Be careful—applying the single-resource formula independently gives $m_1 = (2+1+3)+1 = 7$ and $m_2 = (1+3+2)+1 = 7$, total $14$, which is **NOT deadlock-free**!
- **Why $(7, 7)$ deadlocks:** Because processes request $R_1$ and $R_2$ in arbitrary order, a process blocked on $R_2$ can already hold its **full** $\text{Max}(R_1)$! For example, with $(m_1, m_2) = (7, 7)$:
  - $P_1$ holds $(3, 1)$ (waiting on $R_2$),
  - $P_2$ holds $(1, 4)$ (waiting on $R_1$),
  - $P_3$ holds $(3, 2)$ (waiting on $R_1$ or $R_2$).
  Total held $= (7, 7)$ — **all three processes are deadlocked**!
- Even with $(7, 8)$, $P_1(3,1), P_2(1,4), P_3(3,3)$ hold $(7, 8)$ and all three are deadlocked!
- **Exact deadlock-free threshold:**
  1. To prevent all $3$ processes from blocking on $R_1$ alone (or $R_2$ alone), we must have $m_1 \ge 7$ and $m_2 \ge 7$.
  2. Furthermore, in any deadlocked state of all $3$ processes, each process $P_i$ is missing at least $1$ unit from its total requirement $\text{Max}_{i,1} + \text{Max}_{i,2}$. Thus the total units held across $R_1$ and $R_2$ combined in any 3-process deadlock is at most:
     $$\sum_{i=1}^{3} \big(\text{Max}_{i,1} + \text{Max}_{i,2} - 1\big) = (5 - 1) + (6 - 1) + (7 - 1) = 4 + 5 + 6 = 15$$
  3. Checking $(m_1, m_2) = (8, 8)$ (or $(7, 9)$ or $(9, 7)$):
     - No 3-process deadlock can occur since $m_1 + m_2 = 16 > 15$.
     - No 2-process subset can deadlock either, since every pair's combined max is $\le (7, 7) \le (8, 8)$ (and for $(7, 9)$, every pair's $\text{Max}(R_1) \le 3+4 = 7$? Wait: if $P_1(3,2)$ and $P_3(4,3)$ hold $(7, 5)$ when $m_1=7, m_2=9$, then $R_2$ has $4$ free units so neither can block on $R_2$, and $\text{Max}_1(R_1)+\text{Max}_3(R_1)=7$, so if $P_1, P_3$ hold $7$ of $R_1$ at least one has full $R_1$ and finishes on $R_2$!).

Thus the minimum total instances $m_1 + m_2 = \mathbf{16}$.

## Q35
type: NAT
marks: 2
subject: os
topic: deadlock
answer: 3
difficulty: hard
pyq: 2019-39

A system runs $6$ concurrent processes $P_1, \dots, P_6$ sharing identical instances of a single resource $R$. At the current snapshot, **all** existing instances of $R$ are allocated (so $\text{Available} = 0$). Process $P_i$ currently holds $X_i$ instances and requires at most $Y_i$ additional instances to complete (holding all $X_i$ instances until termination):

| Process | $X_i$ (Currently Held) | $Y_i$ (Additional Needed) |
| :--- | :---: | :---: |
| $P_1$ | $2$ | $0$ |
| $P_2$ | $3$ | $0$ |
| $P_3$ | $4$ | $7$ |
| $P_4$ | $2$ | $12$ |
| $P_5$ | $3$ | $13$ |
| $P_6$ | $4$ | $17$ |

What is the **minimum number of extra instances** of $R$ that must be added to the system's free pool right now to **guarantee** that **all $6$ processes** can complete without deadlock?

### Solution
Let $k \ge 0$ be the number of extra instances added to the free pool (so initially $\text{Work} = k$).
1. $P_1$ and $P_2$ need $0$ additional instances ($Y_1 = Y_2 = 0$), so they finish first and release $X_1 + X_2 = 2 + 3 = 5$ instances:
   $$\text{Work} = 5 + k$$
2. To unblock the next process ($P_3$, which has the smallest remaining $Y_3 = 7$), we need $5 + k \ge 7 \implies k \ge 2$.
3. Once $P_3$ completes, it releases $X_3 = 4$ instances, making:
   $$\text{Work} = (5 + k) + 4 = 9 + k$$
4. Now the smallest remaining requirement is $P_4$ with $Y_4 = 12$!
   - Notice if $k = 2$, $\text{Work} = 9 + 2 = 11 < 12$, so $P_4, P_5, P_6$ all **stall**!
   - Thus we need $9 + k \ge 12 \implies k \ge \mathbf{3}$.
5. Check $k = 3$:
   - $P_1, P_2$ finish $\to \text{Work} = 8$.
   - $P_3$ ($Y_3 = 7 \le 8$) finishes $\to \text{Work} = 12$.
   - $P_4$ ($Y_4 = 12 \le 12$) finishes $\to \text{Work} = 14$.
   - $P_5$ ($Y_5 = 13 \le 14$) finishes $\to \text{Work} = 17$.
   - $P_6$ ($Y_6 = 17 \le 17$) finishes!

Minimum extra instances $k = \mathbf{3}$.

## Q36
type: MCQ
marks: 1
subject: os
topic: deadlock
answer: B
difficulty: easy

Consider a single-instance Resource Allocation Graph (RAG) with processes $\{P_1, P_2, P_3, P_4\}$ and resource types $\{R_1, R_2, R_3, R_4\}$ ($1$ unit each), having the following directed edges:
- **Assignment edges ($R \to P$):** $R_1 \to P_1$, $R_2 \to P_2$, $R_3 \to P_3$, $R_4 \to P_4$
- **Request edges ($P \to R$):** $P_1 \to R_2$, $P_2 \to R_4$, $P_3 \to R_1$, $P_4 \to R_3$

Which one of the following correctly describes its **Wait-For Graph (WFG)** and deadlock status?

(A) WFG edges are $P_1 \to P_2 \to P_3 \to P_4 \to P_1$; all $4$ processes are deadlocked.
(B) WFG edges are $P_1 \to P_2 \to P_4 \to P_3 \to P_1$; all $4$ processes are deadlocked.
(C) WFG edges are $P_2 \to P_1 \to P_3 \to P_4 \to P_2$; no deadlock exists.
(D) WFG contains two disjoint $2$-cycles ($P_1 \leftrightarrow P_2$ and $P_3 \leftrightarrow P_4$); all $4$ processes are deadlocked.

### Solution
In a Wait-For Graph, edge $P_i \to P_j$ exists whenever $P_i \to R_k$ and $R_k \to P_j$ ($P_i$ is waiting for $P_j$):
- $P_1 \to R_2 \to P_2 \implies P_1 \to P_2$
- $P_2 \to R_4 \to P_4 \implies P_2 \to P_4$
- $P_4 \to R_3 \to P_3 \implies P_4 \to P_3$
- $P_3 \to R_1 \to P_1 \implies P_3 \to P_1$

This forms the single directed cycle **$P_1 \to P_2 \to P_4 \to P_3 \to P_1$**. Since every resource has a single instance, a cycle guarantees all $4$ processes are deadlocked.

- **Why (A) is wrong:** Misreads $P_2 \to R_4 \to P_4$ as $P_2 \to P_3$.
- **Why (C) is wrong:** Reverses the WFG edge direction.
- **Why (D) is wrong:** Misconstructs the cycle into two 2-cycles.

## Q37
type: MCQ
marks: 2
subject: os
topic: deadlock
answer: D
difficulty: medium

Consider a **multi-instance** Resource Allocation Graph (RAG) with $4$ processes $\{P_1, P_2, P_3, P_4\}$ and $3$ resource types:
- $R_1$ has **$2$ instances**, currently assigned as $R_1 \to P_1$ and $R_1 \to P_2$.
- $R_2$ has **$2$ instances**, currently assigned as $R_2 \to P_2$ and $R_2 \to P_3$.
- $R_3$ has **$1$ instance**, currently assigned as $R_3 \to P_4$.

The current request edges are:
- $P_1 \to R_2$, $P_2 \to R_3$, $P_3 \to R_1$

Assume processes release all held resources upon completion and make no further requests. Which one of the following is **TRUE**?

(A) Because the RAG contains the cycle $P_1 \to R_2 \to P_3 \to R_1 \to P_1$, the system is deadlocked.
(B) $P_4$ is deadlocked with $P_2$, so only $P_1$ and $P_3$ can complete.
(C) All processes except $P_4$ are deadlocked ($P_1, P_2, P_3$ remain stuck).
(D) Although the RAG contains a directed cycle, **no process is deadlocked** (all $4$ processes finish, e.g., in the order $P_4, P_2, P_1, P_3$).

### Solution
Reduce the multi-instance RAG step by step:
1. Notice the cycle $P_1 \to R_2 \to P_3 \to R_1 \to P_1$ exists! However, in a **multi-instance** RAG, a cycle is **not sufficient** for deadlock.
2. Check which process has **zero** outgoing request edges:
   - **$P_4$** has no pending requests! $P_4$ finishes and releases $1$ unit of $R_3$.
3. Now **$P_2$** (which only requested $R_3$) acquires $R_3$, finishes, and releases **$1$ unit of $R_1$ and $1$ unit of $R_2$**!
4. With $1$ unit of $R_2$ and $1$ unit of $R_1$ now free, both **$P_1$** (needing $R_2$) and **$P_3$** (needing $R_1$) complete!

Thus **no deadlock exists** and all $4$ processes complete.

- **Why (A), (B), and (C) are wrong:** All forget that $P_4$ has no outgoing request edge and $P_2$ holds a second instance of both $R_1$ and $R_2$ in the cycle, dissolving the cycle once $P_4$ and $P_2$ finish.

## Q38
type: MSQ
marks: 2
subject: os
topic: deadlock
answer: A, C
difficulty: hard
pyq: 2025s2-38

A system has $5$ active processes $\{P_1, P_2, P_3, P_4, P_5\}$ and $5$ single-instance resource types $\{R_1, R_2, R_3, R_4, R_5\}$. The Resource Allocation Graph has the following edges:
- **Assignment edges ($R_k \to P_i$):** $R_1 \to P_1$, $R_2 \to P_2$, $R_3 \to P_3$, $R_4 \to P_4$, $R_5 \to P_5$.
- **Claim/Request edges ($P_i \to R_k$):**
  - $P_1 \to R_2$, $P_1 \to R_4$
  - $P_2 \to R_3$, $P_2 \to R_4$
  - $P_3 \to R_1$
  - $P_4 \to R_3$, $P_4 \to R_5$
  - $P_5 \to R_2$

Aborting a process deletes the process node along with all its incoming and outgoing edges. Which of the following abort actions make(s) the remaining system **completely deadlock-free**?

(A) Aborting $P_1$ and $P_4$
(B) Aborting $P_1$ and $P_3$
(C) Aborting $P_2$ and $P_3$
(D) Aborting $P_2$ and $P_5$

### Solution
Collapse each $R_k \to P_k$ into the single-instance Wait-For Graph (edge $P_i \to P_k$ whenever $P_i \to R_k$):
- $P_1 \to P_2$, $P_1 \to P_4$
- $P_2 \to P_3$, $P_2 \to P_4$
- $P_3 \to P_1$
- $P_4 \to P_3$, $P_4 \to P_5$
- $P_5 \to P_2$

Identify all directed cycles in the WFG:
- $C_1$: $P_1 \to P_2 \to P_3 \to P_1$ (uses $\{P_1, P_2, P_3\}$)
- $C_2$: $P_2 \to P_4 \to P_5 \to P_2$ (uses $\{P_2, P_4, P_5\}$)
- $C_3$: $P_1 \to P_4 \to P_3 \to P_1$ (uses $\{P_1, P_3, P_4\}$)

Check each option to see if **every** cycle is broken:
- **(A) Abort $\{P_1, P_4\}$:** Remaining vertices $\{P_2, P_3, P_5\}$ have edges $P_2 \to P_3$ and $P_5 \to P_2$ only — **acyclic (deadlock-free)**!
- **(B) Abort $\{P_1, P_3\}$:** Remaining vertices $\{P_2, P_4, P_5\}$ still contain cycle **$C_2$ ($P_2 \to P_4 \to P_5 \to P_2$)** — **NOT deadlock-free**.
- **(C) Abort $\{P_2, P_3\}$:** Remaining vertices $\{P_1, P_4, P_5\}$ have edges $P_1 \to P_4$ and $P_4 \to P_5$ only — **acyclic (deadlock-free)**!
- **(D) Abort $\{P_2, P_5\}$:** Remaining vertices $\{P_1, P_3, P_4\}$ still contain cycle **$C_3$ ($P_1 \to P_4 \to P_3 \to P_1$)** — **NOT deadlock-free**.

Hence **`A, C`** make the system deadlock-free.

## Q39
type: MCQ
marks: 1
subject: os
topic: deadlock
answer: B
difficulty: medium

In a **multi-instance** Resource Allocation Graph (where each resource type may have $\ge 2$ instances, and every process holding resources has either no requests or only requests that cannot currently be satisfied), consider the graph-theoretic distinction between a **directed cycle** and a **knot** (a non-empty set of vertices $K$ such that every vertex reachable from any node in $K$ can reach all vertices in $K$, i.e., **no directed edge leaves $K$**):

1. Graph $G_1$ has resources $R_1(2\text{ units}), R_2(2\text{ units})$ with assignments $R_1 \to P_1$, $R_1 \to P_2$, $R_2 \to P_2$, $R_2 \to P_3$ and requests $P_1 \to R_2$, $P_3 \to R_1$.
2. Graph $G_2$ has resources $R_1(2\text{ units}), R_2(2\text{ units})$ with assignments $R_1 \to P_1$, $R_1 \to P_2$, $R_2 \to P_3$, $R_2 \to P_4$ and requests $P_1 \to R_2$, $P_2 \to R_2$, $P_3 \to R_1$, $P_4 \to R_1$.

Which one of the following statements is **TRUE**?

(A) $G_1$ contains a knot (deadlocked), whereas $G_2$ contains only a cycle without a knot (not deadlocked).
(B) $G_1$ contains a cycle without a knot (not deadlocked), whereas $G_2$ contains a knot (deadlocked).
(C) Both $G_1$ and $G_2$ contain knots and are deadlocked.
(D) Neither $G_1$ nor $G_2$ is deadlocked because multi-instance cycles never guarantee deadlock.

### Solution
- **Analyze $G_1$:**
  - $G_1$ has the cycle $P_1 \to R_2 \to P_3 \to R_1 \to P_1$.
  - However, from $R_2$ and $R_1$ there are assignment edges leading **out** to $P_2$ ($R_1 \to P_2$, $R_2 \to P_2$), and $P_2$ has **no outgoing request edges**! So the cycle has an exit path to $P_2$ (not a knot): $P_2$ finishes and breaks the cycle $\implies$ **not deadlocked**.
- **Analyze $G_2$:**
  - All instances of $R_1$ are held by $\{P_1, P_2\}$ and all instances of $R_2$ are held by $\{P_3, P_4\}$.
  - Both $P_1, P_2$ wait on $R_2$, and both $P_3, P_4$ wait on $R_1$. Every vertex in $K = \{P_1, P_2, P_3, P_4, R_1, R_2\}$ reaches every other vertex in $K$, and **no edge leaves $K$** $\implies$ $G_2$ has a **knot** and is **deadlocked**!

- **Why (A), (C), and (D) are wrong:** Confuse $G_1$ (exit path via $P_2$) with $G_2$ (closed knot), or falsely claim multi-instance graphs cannot guarantee deadlock.

## Q40
type: MCQ
marks: 1
subject: os
topic: deadlock
answer: D
difficulty: medium

Three processes have timestamps $\text{TS}(P_1) = 10$ (oldest), $\text{TS}(P_2) = 20$, and $\text{TS}(P_3) = 30$ (youngest). Currently, $P_2$ holds single-instance resource $R_A$, and $P_3$ holds single-instance resource $R_B$. Suppose:
- **Event 1:** $P_1$ requests $R_A$ (held by $P_2$).
- **Event 2:** $P_3$ requests $R_A$ (held by $P_2$, or whichever process holds $R_A$ if not preempted; assume $P_1$ waits if waiting, and $P_2$ still holds $R_A$ at Event 2 if $P_2$ wasn't rolled back).

What happens to the requesting/holding processes under **Wait-Die** vs **Wound-Wait**, respectively?

(A) Wait-Die: $P_1$ dies at Event 1, $P_3$ waits at Event 2. Wound-Wait: $P_1$ waits at Event 1, $P_3$ wounds $P_2$ at Event 2.
(B) Wait-Die: $P_1$ waits at Event 1, $P_3$ waits at Event 2. Wound-Wait: $P_1$ wounds $P_2$ at Event 1, $P_3$ wounds $P_2$ at Event 2.
(C) Wait-Die: $P_1$ dies at Event 1, $P_3$ dies at Event 2. Wound-Wait: $P_1$ waits at Event 1, $P_3$ dies at Event 2.
(D) Wait-Die: $P_1$ waits at Event 1, $P_3$ dies at Event 2. Wound-Wait: $P_1$ wounds $P_2$ at Event 1, $P_3$ waits at Event 2.

### Solution
Recall the two rules when requester $P_i$ asks for a resource held by $P_j$ (smaller TS = older):
1. **Wait-Die (non-preemptive):** Older waits ($\text{TS}(P_i) < \text{TS}(P_j) \implies P_i$ waits); younger dies ($\text{TS}(P_i) > \text{TS}(P_j) \implies P_i$ rolls back).
   - **Event 1:** $P_1 (10)$ is older than $P_2 (20) \implies$ **$P_1$ waits** ($P_2$ keeps $R_A$).
   - **Event 2:** $P_3 (30)$ is younger than $P_2 (20) \implies$ **$P_3$ dies** (rolls back).
2. **Wound-Wait (preemptive):** Older wounds younger ($\text{TS}(P_i) < \text{TS}(P_j) \implies P_j$ rolls back and $P_i$ gets the resource); younger waits ($\text{TS}(P_i) > \text{TS}(P_j) \implies P_i$ waits).
   - **Event 1:** $P_1 (10)$ is older than $P_2 (20) \implies$ **$P_1$ wounds $P_2$** ($P_2$ rolls back, $P_1$ takes $R_A$).
   - **Event 2:** $P_3 (30)$ is younger than $P_1 (10)$ (and also younger than $P_2 (20)$) $\implies$ **$P_3$ waits**.

- **Why (A), (B), and (C) are wrong:** Reverse the timestamp comparison (`TS_old < TS_young`) or swap Wait-Die and Wound-Wait preemption behavior.

## Q41
type: NAT
marks: 2
subject: os
topic: deadlock
answer: 6
difficulty: medium

Consider a system using Banker's algorithm with $4$ processes $\{P_0, P_1, P_2, P_3\}$ and $3$ resource types $(A, B, C)$. At the current snapshot, $\text{Available} = (1, 1, 1)$ and the `Allocation` and `Max` matrices are:

| Process | Allocation $(A, B, C)$ | Max $(A, B, C)$ |
| :--- | :---: | :---: |
| $P_0$ | $(1, 0, 1)$ | $(2, 1, 2)$ |
| $P_1$ | $(1, 1, 0)$ | $(3, 1, 1)$ |
| $P_2$ | $(0, 1, 2)$ | $(1, 2, 2)$ |
| $P_3$ | $(2, 0, 0)$ | $(4, 2, 1)$ |

How many **distinct valid safe sequences** exist in this state?

### Solution
First compute $\text{Need} = \text{Max} - \text{Allocation}$:
- $P_0$: $(1, 1, 1)$
- $P_1$: $(2, 0, 1)$
- $P_2$: $(1, 1, 0)$
- $P_3$: $(2, 2, 1)$

Starting with $\text{Work} = (1, 1, 1)$, only **$P_0$** and **$P_2$** satisfy $\text{Need} \le (1, 1, 1)$:
1. **Branch 1 — Start with $P_0$:**
   - $\text{Work} = (1, 1, 1) + (1, 0, 1) = (2, 1, 2)$.
   - Remaining: $P_1(2, 0, 1)$, $P_2(1, 1, 0)$, $P_3(2, 2, 1)$. Only **$P_1$** and **$P_2$** fit ($P_3$ needs $B=2 > 1$):
     - **Sub-branch 1a ($P_0, P_1$):** $\text{Work} = (2, 1, 2) + (1, 1, 0) = (3, 2, 2)$. Now both $P_2$ and $P_3$ fit in **either** order:
       - $\langle P_0, P_1, P_2, P_3 \rangle$
       - $\langle P_0, P_1, P_3, P_2 \rangle$
     - **Sub-branch 1b ($P_0, P_2$):** $\text{Work} = (2, 1, 2) + (0, 1, 2) = (2, 2, 4)$. Now both $P_1$ and $P_3$ fit in **either** order:
       - $\langle P_0, P_2, P_1, P_3 \rangle$
       - $\langle P_0, P_2, P_3, P_1 \rangle$
   ($4$ safe sequences starting with $P_0$.)
2. **Branch 2 — Start with $P_2$:**
   - $\text{Work} = (1, 1, 1) + (0, 1, 2) = (1, 2, 3)$.
   - Remaining: $P_0(1, 1, 1)$, $P_1(2, 0, 1)$, $P_3(2, 2, 1)$. Only **$P_0$** fits ($P_1, P_3$ need $A = 2 > 1$):
     - After $P_0$: $\text{Work} = (1, 2, 3) + (1, 0, 1) = (2, 2, 4)$.
     - Now both $P_1$ and $P_3$ fit in **either** order:
       - $\langle P_2, P_0, P_1, P_3 \rangle$
       - $\langle P_2, P_0, P_3, P_1 \rangle$
   ($2$ safe sequences starting with $P_2$.)

Total distinct safe sequences $= 4 + 2 = \mathbf{6}$.

## Q42
type: MCQ
marks: 2
subject: os
topic: deadlock
answer: B
difficulty: medium

Consider a system using Banker's algorithm with $4$ processes $\{P_0, P_1, P_2, P_3\}$ and $3$ resource types $(X, Y, Z)$, currently having $\text{Available} = (1, 1, 2)$ and:

| Process | Allocation $(X, Y, Z)$ | Max $(X, Y, Z)$ |
| :--- | :---: | :---: |
| $P_0$ | $(0, 1, 2)$ | $(2, 2, 3)$ |
| $P_1$ | $(2, 0, 1)$ | $(3, 1, 3)$ |
| $P_2$ | $(1, 2, 0)$ | $(2, 3, 2)$ |
| $P_3$ | $(1, 0, 1)$ | $(3, 1, 2)$ |

Examine the following three **independent** immediate requests from the current state:
- **REQ1:** $P_1$ requests $(1, 1, 2)$
- **REQ2:** $P_0$ requests $(1, 1, 1)$
- **REQ3:** $P_3$ requests $(1, 2, 0)$

Which one of the following is **TRUE**?

(A) Both **REQ1** and **REQ2** can be granted immediately, while **REQ3** must be denied.
(B) Only **REQ1** can be granted immediately (**REQ2** leaves the state unsafe, and **REQ3** exceeds $P_3$'s declared $\text{Need}$).
(C) Neither **REQ1**, **REQ2**, nor **REQ3** can be granted immediately (**REQ1** leaves $\text{Available} = (0, 0, 0)$ which is unsafe).
(D) Only **REQ2** can be granted immediately.

### Solution
Compute $\text{Need} = \text{Max} - \text{Allocation}$:
- $P_0$: $(2, 1, 1)$
- $P_1$: $(1, 1, 2)$
- $P_2$: $(1, 1, 2)$
- $P_3$: $(2, 1, 1)$

Test each request independently from $\text{Available} = (1, 1, 2)$:
1. **REQ1 ($P_1$ requests $(1, 1, 2)$):**
   - $\text{Req}_1 = (1, 1, 2) \le \text{Need}_1 = (1, 1, 2)$ and $\le \text{Available} = (1, 1, 2)$.
   - Pretend to grant: $\text{Available}' = (0, 0, 0)$, $\text{Alloc}_1' = (3, 1, 3)$, **$\text{Need}_1' = (0, 0, 0)$**!
   - Even though $\text{Available}' = (0, 0, 0)$, $P_1$'s remaining need is $(0, 0, 0)$, so **$P_1$ finishes immediately** and releases $(3, 1, 3) \implies \text{Work} = (3, 1, 3)$, followed by $P_0 \to P_2 \to P_3$! Thus **REQ1 IS SAFE** and can be granted.
2. **REQ2 ($P_0$ requests $(1, 1, 1)$):**
   - $\text{Req}_2 \le \text{Need}_0 = (2, 1, 1)$ and $\le (1, 1, 2)$.
   - Pretend to grant: $\text{Available}' = (0, 0, 1)$, $\text{Need}_0' = (1, 0, 0)$.
   - Against $\text{Work} = (0, 0, 1)$, **no process** satisfies $\text{Need} \le (0, 0, 1)$ ($P_0$ needs $X=1$, $P_1, P_2, P_3$ all need $X \ge 1$ and $Y \ge 1$). Thus **REQ2 IS UNSAFE**.
3. **REQ3 ($P_3$ requests $(1, 2, 0)$):**
   - $\text{Need}_3 = (2, 1, 1)$, so $Y = 2 > 1$ **violates $\text{Req}_3 \le \text{Need}_3$** (illegal request exceeding declared $\text{Max}$).

- **Why (A), (C), and (D) are wrong:** (C) falls into the trap of assuming $\text{Available} = (0, 0, 0)$ is automatically unsafe without updating $\text{Need}_1$; (A) and (D) fail to detect that REQ2 leaves $X=0, Y=0$ available while every process still needs $X \ge 1$.

## Q43
type: MCQ
marks: 2
subject: os
topic: deadlock
answer: C
difficulty: hard
pyq: 2018-39

Consider a system using Banker's algorithm with $4$ processes $\{P_0, P_1, P_2, P_3\}$ and $3$ resource types $(R_1, R_2, R_3)$. Currently, $\text{Available} = (1, 1, 1)$ and the `Allocation` and `Max` matrices are:

| Process | Allocation $(R_1, R_2, R_3)$ | Max $(R_1, R_2, R_3)$ |
| :--- | :---: | :---: |
| $P_0$ | $(1, 0, 1)$ | $(2, 2, 1)$ |
| $P_1$ | $(1, 1, 0)$ | $(3, 1, 2)$ |
| $P_2$ | $(0, 1, 2)$ | $(1, 3, 2)$ |
| $P_3$ | $(2, 0, 1)$ | $(3, 2, 3)$ |

Which one of the following statements is **TRUE**?

(A) The current state is already **safe**.
(B) The current state is unsafe, and adding **$1$ extra instance of $R_1$** makes it safe.
(C) The current state is unsafe, and adding **$1$ extra instance of $R_2$** makes it safe.
(D) The current state is unsafe, and adding **$1$ extra instance of $R_3$** makes it safe.

### Solution
Compute $\text{Need} = \text{Max} - \text{Allocation}$:
- $P_0$: $(1, 2, 0)$
- $P_1$: $(2, 0, 2)$
- $P_2$: $(1, 2, 0)$
- $P_3$: $(1, 2, 2)$

Check each candidate `Available` vector:
1. **Current state $\text{Available} = (1, 1, 1)$:**
   - $P_0, P_2, P_3$ all need $R_2 = 2 > 1$, and $P_1$ needs $R_1 = 2 > 1$ and $R_3 = 2 > 1$. No process can finish $\implies$ **unsafe**.
2. **Add $+1$ of $R_1 \implies (2, 1, 1)$:**
   - $P_0, P_2, P_3$ still need $R_2 = 2 > 1$; $P_1$ still needs $R_3 = 2 > 1$. Still **unsafe**.
3. **Add $+1$ of $R_3 \implies (1, 1, 2)$:**
   - $P_0, P_2, P_3$ still need $R_2 = 2 > 1$; $P_1$ still needs $R_1 = 2 > 1$. Still **unsafe**.
4. **Add $+1$ of $R_2 \implies (1, 2, 1)$:**
   - **$P_0$** ($\text{Need}_0 = (1, 2, 0) \le (1, 2, 1)$) finishes, releasing $(1, 0, 1) \implies \text{Work} = (2, 2, 2)$.
   - Now $P_1$ ($\text{Need}_1 = (2, 0, 2)$), $P_2$ ($(1, 2, 0)$), and $P_3$ ($(1, 2, 2)$) can all complete (e.g., $\langle P_0, P_1, P_2, P_3 \rangle$) $\implies$ **SAFE**!

## Q44
type: NAT
marks: 2
subject: os
topic: deadlock
answer: 2
difficulty: hard
pyq: 2014s1-31

Consider a Banker's algorithm snapshot with $4$ processes $\{P_0, P_1, P_2, P_3\}$ and $3$ resource types $(A, B, C)$, where $\text{Available} = (3, 2, 1)$:

| Process | Allocation $(A, B, C)$ | Max $(A, B, C)$ |
| :--- | :---: | :---: |
| $P_0$ | $(1, 0, 1)$ | $(5, 2, 2)$ |
| $P_1$ | $(1, 1, 0)$ | $(2, 2, 1)$ |
| $P_2$ | $(0, 1, 2)$ | $(1, 2, 3)$ |
| $P_3$ | $(2, 0, 0)$ | $(4, 1, 1)$ |

Process $P_0$ submits an immediate request of the form **$(k, 1, 0)$**, where $k \ge 0$ is an integer. What is the **maximum integer value of $k$** for which the OS can **safely grant** $P_0$'s request right away?

### Solution
Compute $\text{Need} = \text{Max} - \text{Allocation}$:
- $P_0$: $(4, 2, 1)$
- $P_1$: $(1, 1, 1)$
- $P_2$: $(1, 1, 1)$
- $P_3$: $(2, 1, 1)$

For request $(k, 1, 0)$ to be valid and immediately grantable, $k \le \min(\text{Avail}[A], \text{Need}_0[A]) = \min(3, 4) = 3$.
Test $k \in \{3, 2\}$:
- **Test $k = 3$ (request $(3, 1, 0)$):**
  - $\text{Available}' = (3, 2, 1) - (3, 1, 0) = (0, 1, 1)$.
  - $\text{Need}_0' = (4, 2, 1) - (3, 1, 0) = (1, 1, 1)$.
  - With $\text{Work} = (0, 1, 1)$, every single process ($P_0, P_1, P_2, P_3$) requires $A \ge 1 > 0$, so **no process can finish** $\implies$ **UNSAFE**.
- **Test $k = 2$ (request $(2, 1, 0)$):**
  - $\text{Available}' = (3, 2, 1) - (2, 1, 0) = (1, 1, 1)$.
  - $\text{Need}_0' = (2, 1, 1)$.
  - With $\text{Work} = (1, 1, 1)$:
    1. **$P_1$** ($\text{Need}_1 = (1, 1, 1)$) finishes, releasing $(1, 1, 0) \implies \text{Work} = (2, 2, 1)$.
    2. **$P_0$** ($\text{Need}_0' = (2, 1, 1)$) finishes, releasing $(3, 1, 1) \implies \text{Work} = (5, 3, 2)$.
    3. **$P_2$** and **$P_3$** finish easily ($\langle P_1, P_0, P_2, P_3 \rangle$ is safe!).

Maximum safe $k = \mathbf{2}$.

## Q45
type: MCQ
marks: 1
subject: os
topic: deadlock
answer: C
difficulty: easy

A system manages **$10$ identical tape drives** shared among $3$ processes. At the current instant, $\text{Available} = 2$, and each process's current allocation, maximum lifetime claim, and **currently pending immediate request** are:

| Process | Allocation | Max Claim | Current Pending Request |
| :--- | :---: | :---: | :---: |
| $P_1$ | $3$ | $7$ | $1$ |
| $P_2$ | $2$ | $6$ | $2$ |
| $P_3$ | $3$ | $8$ | $2$ |

Which one of the following pairs best describes the current state of the system?

(A) Safe and Not Deadlocked
(B) Safe and Deadlocked
(C) Not Safe (Unsafe) and Not Deadlocked
(D) Not Safe (Unsafe) and Deadlocked

### Solution
1. **Safety check (using `Max Claim` $\implies \text{Need} = \text{Max} - \text{Allocation}$):**
   - $\text{Need}_1 = 7 - 3 = 4$
   - $\text{Need}_2 = 6 - 2 = 4$
   - $\text{Need}_3 = 8 - 3 = 5$
   With $\text{Available} = 2$, **no** process has $\text{Need}_i \le 2$, so the state is **Not Safe (Unsafe)**!
2. **Deadlock detection check (using `Current Pending Request`):**
   - $\text{Available} = 2$ can immediately satisfy $P_1$'s current request ($1 \le 2$), or $P_2$'s ($2 \le 2$), or $P_3$'s ($2 \le 2$).
   - If the processes only ask for their current requests and finish without ever claiming their full worst-case `Max`, all three complete (`Available` grows $2 \to 5 \to 7 \to 10$).
   - Hence the system is currently **Not Deadlocked**!

Therefore the system is **Not Safe (Unsafe) and Not Deadlocked**.

- **Why (A) and (B) are wrong:** Safety checks worst-case `Need = Max - Allocation`, which fails here (and a safe state can never be deadlocked).
- **Why (D) is wrong:** Confuses `Unsafe` (worst-case `Max` cannot be guaranteed) with `Deadlocked` (current requests already cannot be satisfied).

## Q46
type: NAT
marks: 2
subject: os
topic: deadlock
answer: 4
difficulty: medium

Consider a deadlock-detection snapshot for $5$ processes $\{P_0, P_1, P_2, P_3, P_4\}$ and $3$ resource types $(A, B, C)$ with $\text{Available} = (0, 1, 1)$:

| Process | Allocation $(A, B, C)$ | Current Request $(A, B, C)$ |
| :--- | :---: | :---: |
| $P_0$ | $(0, 1, 0)$ | $(0, 0, 1)$ |
| $P_1$ | $(2, 0, 1)$ | $(1, 1, 0)$ |
| $P_2$ | $(1, 1, 0)$ | $(0, 1, 2)$ |
| $P_3$ | $(0, 0, 2)$ | $(1, 0, 1)$ |
| $P_4$ | $(1, 0, 1)$ | $(0, 2, 2)$ |

Assuming a process releases all its held resources upon having its current request satisfied, how many processes are **currently deadlocked**?

### Solution
Run the deadlock detection algorithm with $\text{Work} = \text{Available} = (0, 1, 1)$:
1. **Step 1:** Check $\text{Request}_i \le (0, 1, 1)$:
   - **$P_0$:** $(0, 0, 1) \le (0, 1, 1)$ $\implies$ **$P_0$ finishes**!
   - $\text{Work} = (0, 1, 1) + (0, 1, 0) = (0, 2, 1)$.
2. **Step 2:** Re-check $\{P_1, P_2, P_3, P_4\}$ against $\text{Work} = (0, 2, 1)$:
   - $P_1$: needs $A = 1 > 0$ (blocked)
   - $P_2$: needs $C = 2 > 1$ (blocked)
   - $P_3$: needs $A = 1 > 0$ (blocked)
   - $P_4$: needs $C = 2 > 1$ (blocked)

No other process can complete, so **$4$** processes ($P_1, P_2, P_3, P_4$) are currently deadlocked.

## Q47
type: MCQ
marks: 2
subject: os
topic: deadlock
answer: B
difficulty: medium

A system has $3$ resource types: $R_1$ ($3$ units), $R_2$ ($2$ units), and $R_3$ ($2$ units), managed under a **non-preemptive** policy (a request is granted only if all requested units are immediately available; otherwise the process blocks and its local execution timer pauses until the request is granted). Three processes $P_1, P_2, P_3$ begin running concurrently at $t = 0$ with the following local-time schedules:

- **$P_1$:**
  - $t = 0$: requests $2$ units of $R_1$
  - $t = 2$: requests $2$ units of $R_2$
  - $t = 5$: releases all held resources and finishes
- **$P_2$:**
  - $t = 0$: requests $1$ unit of $R_2$ and $1$ unit of $R_3$
  - $t = 3$: releases all held resources and finishes
- **$P_3$:**
  - $t = 0$: requests $1$ unit of $R_1$, $1$ unit of $R_2$, and $1$ unit of $R_3$
  - $t = 2$: requests $1$ unit of $R_1$
  - $t = 5$: releases all held resources and finishes

Which one of the following statements is **TRUE**?

(A) All three processes $P_1, P_2, P_3$ finish without deadlock.
(B) $P_2$ finishes at $t = 3$, while **$P_1$ and $P_3$ deadlock**.
(C) Only $P_1$ finishes, while $P_2$ and $P_3$ deadlock.
(D) All three processes $P_1, P_2, P_3$ deadlock at $t = 2$.

### Solution
Trace $\text{Available} = (R_1, R_2, R_3)$ starting from $(3, 2, 2)$:
1. **$t = 0$:**
   - $P_1$ acquires $(2, 0, 0) \implies \text{Available} = (1, 2, 2)$.
   - $P_2$ acquires $(0, 1, 1) \implies \text{Available} = (1, 1, 1)$.
   - $P_3$ acquires $(1, 1, 1) \implies \text{Available} = (0, 0, 0)$.
2. **$t = 2$:**
   - $P_1$ requests $(0, 2, 0)$, unavailable $\implies$ **$P_1$ blocks**.
   - $P_3$ requests $(1, 0, 0)$, unavailable $\implies$ **$P_3$ blocks**.
   - $P_2$ makes no request at $t = 2$ and continues running.
3. **$t = 3$:**
   - **$P_2$ completes** and releases $(0, 1, 1) \implies \text{Available} = (0, 1, 1)$.
   - Re-check blocked processes against $\text{Available} = (0, 1, 1)$:
     - $P_1$ needs $2$ units of $R_2$ (only $1$ available) $\implies$ still blocked!
     - $P_3$ needs $1$ unit of $R_1$ ($0$ available) $\implies$ still blocked!
4. Neither $P_1$ nor $P_3$ can proceed, so **$P_2$ finishes while $P_1$ and $P_3$ deadlock**.

## Q48
type: MSQ
marks: 2
subject: os
topic: deadlock
answer: A, B, D
difficulty: medium

Which of the following statements regarding the **complexity, assumptions, and limitations** of deadlock avoidance and detection algorithms for $n$ processes and $m$ resource types is/are **TRUE**?

(A) Banker's safety check (as well as multi-instance deadlock detection) runs in $O(m \cdot n^2)$ worst-case time.
(B) In a system where every resource type has **only $1$ instance**, deadlock detection reduces to finding a cycle in an $n$-vertex Wait-For Graph, which takes $O(n^2)$ time (via DFS over an adjacency matrix).
(C) Banker's algorithm supports dynamic addition of new processes at arbitrary times without any prior knowledge of their maximum resource needs.
(D) In deadlock recovery by process termination, aborting deadlocked processes one at a time requires re-invoking the deadlock detection algorithm after each termination to check whether remaining processes are still deadlocked.

### Solution
- **(A) TRUE:** In the worst case, each pass scans up to $n$ processes comparing length-$m$ vectors ($O(mn)$), and at most $n$ passes occur as one process finishes per pass, yielding $O(m \cdot n^2)$.
- **(B) TRUE:** With single-instance resources, collapsing resource nodes yields a directed Wait-For Graph on $n$ vertices (at most $n^2$ edges), and DFS cycle detection takes $O(V + E) = O(n^2)$ time.
- **(C) FALSE:** Banker's algorithm strictly requires a **fixed** (or known) set of resource counts and advance `Max` declarations for every participating process.
- **(D) TRUE:** Aborting one victim releases its held resources, which may or may not unblock the rest, so detection must be re-run after each incremental abort.

## Q49
type: NAT
marks: 2
subject: os
topic: deadlock
answer: 5
difficulty: medium

A deadlock detection run finds all $5$ processes $\{P_0, P_1, P_2, P_3, P_4\}$ deadlocked with $\text{Available} = (0, 0, 0)$. Their current allocations, pending requests, and termination (abort) costs are:

| Process | Allocation $(A, B, C)$ | Request $(A, B, C)$ | Abort Cost |
| :--- | :---: | :---: | :---: |
| $P_0$ | $(1, 0, 1)$ | $(0, 2, 1)$ | $4$ |
| $P_1$ | $(0, 1, 0)$ | $(1, 1, 1)$ | $2$ |
| $P_2$ | $(1, 1, 0)$ | $(0, 1, 2)$ | $5$ |
| $P_3$ | $(0, 0, 2)$ | $(2, 1, 0)$ | $3$ |
| $P_4$ | $(0, 1, 1)$ | $(1, 2, 0)$ | $6$ |

When a process is aborted, it immediately releases all of its allocated resources into `Available` and drops its request. What is the **minimum total abort cost** required to resolve the deadlock so that **all remaining non-aborted processes** can finish?

### Solution
Test candidate victim subsets (cheapest first):
1. **Can any single process ($r = 1$) break the deadlock?**
   - Abort $P_1$ (cost $2$): $\text{Work} = (0, 1, 0)$. No process has $\text{Request} \le (0, 1, 0)$ (all need $A \ge 1$ or $C \ge 1$). Fails.
   - Abort $P_3$ (cost $3$): $\text{Work} = (0, 0, 2)$. All remaining need $B \ge 1$. Fails.
   - Abort $P_0$ (cost $4$): $\text{Work} = (1, 0, 1)$. All remaining need $B \ge 1$. Fails.
   - Abort $P_2$ (cost $5$): $\text{Work} = (1, 1, 0)$. All remaining need $C \ge 1$ except $P_3, P_4$ which need $A=2$ or $B=2$. Fails.
   - Abort $P_4$ (cost $6$): $\text{Work} = (0, 1, 1)$. All remaining need $A \ge 1$ or $B \ge 2$ or $C \ge 2$. Fails.
   So **no single abort** suffices!
2. **Check the cheapest $2$-process subset $\{P_1, P_3\}$ (cost $= 2 + 3 = 5$):**
   - Aborting $\{P_1, P_3\}$ releases $(0, 1, 0) + (0, 0, 2) = (0, 1, 2) = \text{Work}$.
   - Check remaining $\{P_0, P_2, P_4\}$:
     - **$P_2$** ($\text{Req}_2 = (0, 1, 2) \le (0, 1, 2)$) finishes! Releases $(1, 1, 0) \implies \text{Work} = (1, 2, 2)$.
     - **$P_0$** ($\text{Req}_0 = (0, 2, 1) \le (1, 2, 2)$) finishes! Releases $(1, 0, 1) \implies \text{Work} = (2, 2, 3)$.
     - **$P_4$** ($\text{Req}_4 = (1, 2, 0) \le (2, 2, 3)$) finishes!
   - All remaining processes complete! Since every $1$-process abort failed and no $2$-process subset has cost $< 5$, the minimum total abort cost is **`5`**.

## Q50
type: MSQ
marks: 2
subject: os
topic: deadlock
answer: A, C, D
difficulty: medium

Which of the following statements synthesizing **deadlock, livelock, starvation, and synchronization** is/are **TRUE**?

(A) **Livelock** differs from **deadlock** in that livelocked processes continuously change state (e.g., repeatedly acquiring and releasing locks or backing off in sync) without making forward progress, whereas deadlocked processes remain permanently blocked/waiting.
(B) If a resource-allocation system guarantees **deadlock freedom**, it automatically guarantees **starvation freedom** for every process.
(C) A single-instance Wait-For Graph has **no** directed cycles if and only if no deadlock currently exists, even when processes request resources one at a time.
(D) **Circular Wait** is a necessary condition for deadlock, so enforcing a strict total ordering on lock acquisition prevents deadlock even if Mutual Exclusion, Hold and Wait, and No Preemption all still hold.

### Solution
- **(A) TRUE:** This is the precise distinction between livelock (active futile state changes) and deadlock (static mutual blocking).
- **(B) FALSE:** Deadlock freedom only guarantees *some* process makes progress; an individual process can still starve indefinitely (e.g., unqueued spinlock, Dining Philosophers with asymmetric forks if neighbors alternate continuously, or priority scheduling).
- **(C) TRUE:** In a single-instance system, a directed cycle in the RAG/WFG is both **necessary and sufficient** for deadlock.
- **(D) TRUE:** Because all four Coffman conditions are jointly necessary, breaking **Circular Wait** alone via a strict total lock order guarantees deadlock freedom regardless of the other three conditions.
