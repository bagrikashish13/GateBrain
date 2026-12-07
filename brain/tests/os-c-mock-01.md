---
title: OS + C Programming · Mock 01
duration: 30
created: 2026-12-07
description: 10 GATE-level questions (5 OS + 5 C Programming) covering threads, Round Robin, contiguous allocation, Banker's safety, matrix transpose LRU, switch/continue, 2D array pointers, recursion stack depth, strings, and program reasoning.
---

## Q1
type: MSQ
marks: 1
subject: os
topic: processes-threads
answer: A, B, C
difficulty: easy

Two kernel-level threads $T_1$ and $T_2$ belong to the same multithreaded C process running on a multicore Linux system. Which of the following resources are **shared** between $T_1$ and $T_2$?

(A) Global and `static` variables stored in the process's data segment
(B) Dynamically allocated memory blocks returned by `malloc()` on the heap
(C) Open file descriptors opened by the process
(D) Each thread's call stack and CPU register set (including its program counter)

### Solution
Threads within the same process share the process's address space and OS resources, while each thread maintains its own execution context:

- **(A) Shared:** Code, initialized/uninitialized global data, and `static` variables are all part of the shared process address space.
- **(B) Shared:** The heap is shared by all threads in the process; a pointer returned by `malloc()` in $T_1$ can be dereferenced by $T_2$.
- **(C) Shared:** The open file descriptor table belongs to the process, so files opened by one thread are accessible to sibling threads.
- **(D) Not shared:** Each thread requires its own stack (for local variables and return addresses) and its own CPU registers (including stack pointer and program counter) so it can execute independently.

## Q2
type: MCQ
marks: 1
subject: os
topic: cpu-scheduling
answer: B
difficulty: medium

Four processes $P_1, P_2, P_3, P_4$ are scheduled on a single CPU using **Round Robin (RR)** scheduling with time quantum $q = 2\text{ ms}$ and zero context-switch overhead:

| Process | Arrival Time (ms) | Burst Time (ms) |
| :--- | :--- | :--- |
| $P_1$ | $0$ | $5$ |
| $P_2$ | $1$ | $3$ |
| $P_3$ | $2$ | $4$ |
| $P_4$ | $4$ | $2$ |

Assume that whenever a new process arrives at the exact instant a running process's time quantum expires, the **newly arrived process is placed in the ready queue before the preempted process**. What is the average waiting time (in ms) of the four processes?

(A) $6.50$
(B) $6.75$
(C) $7.00$
(D) $7.25$

### Solution
Let us trace the ready queue and execution timeline carefully:

1. **$t = 0$:** Ready queue `[P1]`. $P_1$ runs $[0, 2]$ (remaining: $3$).
   - At $t = 1$, $P_2$ arrives (`[P2]`).
   - At $t = 2$, $P_3$ arrives *before* $P_1$ is re-enqueued $\implies$ queue becomes `[P2, P3, P1]`.
2. **$t = 2$:** $P_2$ runs $[2, 4]$ (remaining: $1$).
   - At $t = 4$, $P_4$ arrives *before* $P_2$ is re-enqueued $\implies$ queue becomes `[P3, P1, P4, P2]`.
3. **$t = 4$:** $P_3$ runs $[4, 6]$ (remaining: $2$) $\implies$ queue `[P1, P4, P2, P3]`.
4. **$t = 6$:** $P_1$ runs $[6, 8]$ (remaining: $1$) $\implies$ queue `[P4, P2, P3, P1]`.
5. **$t = 8$:** $P_4$ runs $[8, 10]$ (remaining: $0$, finishes at $10$) $\implies$ queue `[P2, P3, P1]`.
6. **$t = 10$:** $P_2$ runs $[10, 11]$ (remaining: $0$, finishes at $11$) $\implies$ queue `[P3, P1]`.
7. **$t = 11$:** $P_3$ runs $[11, 13]$ (remaining: $0$, finishes at $13$) $\implies$ queue `[P1]`.
8. **$t = 13$:** $P_1$ runs $[13, 14]$ (remaining: $0$, finishes at $14$).

Waiting times ($\text{WT} = \text{CT} - \text{AT} - \text{BT}$):
- $P_1$: $14 - 0 - 5 = 9$
- $P_2$: $11 - 1 - 3 = 7$
- $P_3$: $13 - 2 - 4 = 7$
- $P_4$: $10 - 4 - 2 = 4$

$$\text{Average Waiting Time} = \frac{9 + 7 + 7 + 4}{4} = \frac{27}{4} = \mathbf{6.75\text{ ms}}$$

- **Why (A) is wrong:** $6.50\text{ ms}$ occurs if $P_1$ is wrongly re-enqueued before $P_3$ at $t=2$ or $P_2$ before $P_4$ at $t=4$, shifting $P_1$'s completion earlier.
- **Why (C) and (D) are wrong:** Result from forgetting to subtract arrival times or miscounting the remaining $1\text{ ms}$ bursts for $P_2$ and $P_1$.

## Q3
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 170
difficulty: medium

A system using contiguous variable partitioning initially has five non-adjacent free memory holes of sizes (in order of increasing physical address):
$$180\text{ KB}, \quad 420\text{ KB}, \quad 310\text{ KB}, \quad 250\text{ KB}, \quad 120\text{ KB}$$

Four processes arrive sequentially with memory requirements $P_1 = 200\text{ KB}$, $P_2 = 150\text{ KB}$, $P_3 = 290\text{ KB}$, and $P_4 = 100\text{ KB}$, and none of them terminate during this sequence.

Let $L_{\text{BF}}$ be the size (in $\text{KB}$) of the **largest remaining free hole** if all four processes are placed using **Best Fit**, and $L_{\text{FF}}$ be the size (in $\text{KB}$) of the **largest remaining free hole** if all four processes are placed independently using **First Fit**.

What is the value of $|L_{\text{BF}} - L_{\text{FF}}|$?

### Solution
1. **Best Fit trace** (initial holes: `[180, 420, 310, 250, 120]`):
   - $P_1 = 200$: smallest hole $\ge 200$ is $250 \implies 50$ left. Holes: `[180, 420, 310, 50, 120]`.
   - $P_2 = 150$: smallest hole $\ge 150$ is $180 \implies 30$ left. Holes: `[30, 420, 310, 50, 120]`.
   - $P_3 = 290$: smallest hole $\ge 290$ is $310 \implies 20$ left. Holes: `[30, 420, 20, 50, 120]`.
   - $P_4 = 100$: smallest hole $\ge 100$ is $120 \implies 20$ left. Holes: `[30, 420, 20, 50, 20]`.
   - Largest remaining hole: $L_{\text{BF}} = 420\text{ KB}$.

2. **First Fit trace** (initial holes: `[180, 420, 310, 250, 120]`):
   - $P_1 = 200$: first hole $\ge 200$ is $420 \implies 220$ left. Holes: `[180, 220, 310, 250, 120]`.
   - $P_2 = 150$: first hole $\ge 150$ is $180 \implies 30$ left. Holes: `[30, 220, 310, 250, 120]`.
   - $P_3 = 290$: first hole $\ge 290$ is $310 \implies 20$ left. Holes: `[30, 220, 20, 250, 120]`.
   - $P_4 = 100$: first hole $\ge 100$ is $220 \implies 120$ left. Holes: `[30, 120, 20, 250, 120]`.
   - Largest remaining hole: $L_{\text{FF}} = 250\text{ KB}$.

$$|L_{\text{BF}} - L_{\text{FF}}| = |420 - 250| = \mathbf{170}$$

## Q4
type: MSQ
marks: 2
subject: os
topic: deadlock
answer: A, B
difficulty: medium

Consider a system with four processes $P_0, P_1, P_2, P_3$ and three resource types $A, B, C$. At the current instant, $\text{Available} = (2, 1, 1)$, and the allocation and maximum matrices are:

| Process | Allocation $(A, B, C)$ | Max $(A, B, C)$ |
| :--- | :--- | :--- |
| $P_0$ | $(1, 0, 1)$ | $(3, 2, 2)$ |
| $P_1$ | $(2, 1, 0)$ | $(4, 2, 1)$ |
| $P_2$ | $(1, 1, 2)$ | $(2, 3, 2)$ |
| $P_3$ | $(0, 1, 1)$ | $(2, 1, 3)$ |

Evaluating each request **independently** from this initial state under Banker's algorithm, which of the following requests can be **safely granted immediately**?

(A) $P_1$ requests $(1, 1, 0)$
(B) $P_1$ requests $(2, 1, 1)$
(C) $P_0$ requests $(1, 1, 0)$
(D) $P_2$ requests $(1, 1, 0)$

### Solution
First compute $\text{Need} = \text{Max} - \text{Allocation}$:
- $P_0$: $(2, 2, 1)$
- $P_1$: $(2, 1, 1)$
- $P_2$: $(1, 2, 0)$
- $P_3$: $(2, 0, 2)$

Check each independent request against $\text{Request} \le \text{Need}$, $\text{Request} \le \text{Available} = (2, 1, 1)$, and the safety test:

- **(A) $P_1$ requests $(1, 1, 0)$:**
  - $(1, 1, 0) \le \text{Need}(P_1) = (2, 1, 1)$ and $\le \text{Available} = (2, 1, 1)$.
  - New $\text{Available} = (1, 0, 1)$, new $\text{Need}(P_1) = (1, 0, 1)$, new $\text{Allocation}(P_1) = (3, 2, 0)$.
  - $P_1$ can finish immediately ($\text{Need} \le \text{Work}$), releasing $(3, 2, 0)$ to give $\text{Work} = (4, 2, 1)$, after which $P_0 \to P_2 \to P_3$ all finish. **Safe.**

- **(B) $P_1$ requests $(2, 1, 1)$:**
  - $(2, 1, 1) \le \text{Need}(P_1) = (2, 1, 1)$ and $\le \text{Available} = (2, 1, 1)$.
  - New $\text{Available} = (0, 0, 0)$, new $\text{Need}(P_1) = (0, 0, 0)$, new $\text{Allocation}(P_1) = (4, 2, 1)$.
  - Even though $\text{Available} = (0, 0, 0)$, $P_1$ now needs $(0, 0, 0) \le (0, 0, 0)$! So $P_1$ finishes immediately and releases $(4, 2, 1)$, allowing $P_0, P_2, P_3$ to finish. **Safe.**

- **(C) $P_0$ requests $(1, 1, 0)$:**
  - New $\text{Available} = (1, 0, 1)$, new $\text{Need}(P_0) = (1, 1, 1)$.
  - No process has $\text{Need} \le (1, 0, 1)$ (every process needs either $A \ge 2$ or $B \ge 1$). **Unsafe.**

- **(D) $P_2$ requests $(1, 1, 0)$:**
  - New $\text{Available} = (1, 0, 1)$, new $\text{Need}(P_2) = (0, 1, 0)$.
  - Again, no process has $\text{Need} \le (1, 0, 1)$ because $\text{Available}[B] = 0$ and $P_2$ still needs $B = 1$. **Unsafe.**

## Q5
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 264
difficulty: hard
pyq: 2023-47

Consider two $32 \times 32$ integer matrices `A[32][32]` and `B[32][32]`, each stored in **row-major** order and aligned to page boundaries in disjoint virtual pages (`sizeof(int) = 4` bytes). The system uses demand paging with a page size of $512\text{ bytes}$ and allocates a total of **$8$ physical page frames** (shared across both arrays, initially empty) to the process, using the **Least Recently Used (LRU)** page-replacement policy.

The process executes the following loop:

```c
for (int i = 0; i < 32; i++)
    for (int j = 0; j < 32; j++)
        B[i][j] = A[j][i];
```

How many **total page faults** occur during the execution of this nested loop?

### Solution
1. **Pages per matrix:**
   - Each row has $32 \times 4 = 128\text{ bytes}$.
   - With a $512$-byte page size, $512 / 128 = 4$ rows fit in one page.
   - Hence `A` occupies $32 / 4 = 8$ pages ($A_0, \dots, A_7$) and `B` occupies $8$ pages ($B_0, \dots, B_7$).

2. **Access pattern in each outer iteration `i`:**
   - `B[i][j]` stays on the **same page** $B_{\lfloor i/4 \rfloor}$ for $4$ consecutive outer iterations ($4 \times 32 = 128$ accesses). Because it is touched on every inner iteration, that active $B$-page is constantly refreshed in LRU and is **never evicted** while it is in use. It faults only once when first touched $\implies \mathbf{8}$ page faults total for `B`.
   - Meanwhile, $1$ of the $8$ physical frames is occupied by the active $B$-page, leaving **only $7$ physical frames** for `A`'s pages!
   - In every outer iteration `i`, the inner loop `j = 0..31` accesses $A_0$ ($4$ times), then $A_1$ ($4$ times), $\dots$, then $A_7$ ($4$ times) — cycling through all $8$ pages of `A`.
   - Because there are $8$ distinct `A`-pages in the cycle and only $7$ frames available for `A`, every transition to a new page $A_p$ finds $A_p$ already evicted (including wrapping from $A_7$ at the end of `i` back to $A_0$ at `i + 1`).
   - Therefore, each outer iteration `i` incurs $8$ page faults on `A`, across all $32$ iterations:
     $$32 \times 8 = 256\text{ page faults for } \texttt{A}$$

$$\text{Total page faults} = 256 + 8 = \mathbf{264}$$

## Q6
type: MCQ
marks: 1
subject: programming-ds
topic: control-flow
answer: B
difficulty: easy

Consider the following C program:

```c
#include <stdio.h>

int main() {
    int sum = 0;
    for (int i = 1; i <= 5; i++) {
        switch (i % 3) {
            case 0: sum += i; continue;
            case 1: sum += 2;
            case 2: sum += 1; break;
            default: sum += 10;
        }
        sum += 3;
    }
    printf("%d\n", sum);
    return 0;
}
```

What is the output printed by this program?

(A) `21`
(B) `23`
(C) `26`
(D) `28`

### Solution
Trace the `for` loop for `i = 1..5`, noting two classic C rules: `case 1` has no `break` (so it falls through into `case 2`), and `continue` inside a `switch` applies to the **enclosing `for` loop** (skipping `sum += 3`):

- `i = 1` (`1 % 3 == 1`): `case 1` (`+2`) $\to$ falls through to `case 2` (`+1`) $\to$ `break` $\to$ `+3`. Total added $= 6 \implies \text{sum} = 6$.
- `i = 2` (`2 % 3 == 2`): `case 2` (`+1`) $\to$ `break` $\to$ `+3`. Total added $= 4 \implies \text{sum} = 10$.
- `i = 3` (`3 % 3 == 0`): `case 0` (`+3`) $\to$ `continue` skips `sum += 3`! Total added $= 3 \implies \text{sum} = 13$.
- `i = 4` (`4 % 3 == 1`): `case 1` (`+2`) $\to$ `case 2` (`+1`) $\to$ `break` $\to$ `+3`. Total added $= 6 \implies \text{sum} = 19$.
- `i = 5` (`5 % 3 == 2`): `case 2` (`+1`) $\to$ `break` $\to$ `+3`. Total added $= 4 \implies \text{sum} = \mathbf{23}$.

- **Why (A) is wrong:** Assumes `case 1` does not fall through to `case 2` (missing $+1$ at `i = 1` and `i = 4`).
- **Why (C) is wrong:** Assumes `continue` only exits the `switch` like `break`, adding an extra $+3$ at `i = 3`.
- **Why (D) is wrong:** Combines missing `continue` with mis-tracing fall-through.

## Q7
type: MCQ
marks: 1
subject: programming-ds
topic: arrays-and-pointers
answer: C
difficulty: easy

Consider the following C program:

```c
#include <stdio.h>

int main() {
    int m[3][4] = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12}
    };
    int (*row)[4] = m + 1;
    int *col = *(row + 1) + 1;
    printf("%d %d %ld\n", *(*row + 2), *(col - 2), (long)(col - &m[0][0]));
    return 0;
}
```

What is the output printed by this program?

(A) `7 8 8`
(B) `7 9 9`
(C) `7 8 9`
(D) `11 8 9`

### Solution
Trace the array-pointer types and address scaling:

1. `m` has type `int (*)[4]` (pointer to a 4-element `int` row). So `row = m + 1` points to row `m[1]` (`{5, 6, 7, 8}`).
2. `*row` decays to `&m[1][0]` (type `int *`), so `*(*row + 2) = m[1][2] = 7`.
3. `row + 1` points to row `m[2]`, so `*(row + 1)` is `&m[2][0]`, and `col = *(row + 1) + 1` points to `m[2][1]` (`10`).
4. Because `m` is stored contiguously in row-major order, `col - 2` steps back $2$ `int` elements from `m[2][1]` $\to$ `m[2][0]` $\to$ `m[1][3]`, so `*(col - 2) = m[1][3] = 8`.
5. `col - &m[0][0]` counts `int` elements from `m[0][0]` to `m[2][1]`: $2 \times 4 + 1 = 9$.

Output: **`7 8 9`**.

- **Why (A) is wrong:** Counts `col - &m[0][0]` as `8` (`m[2][0]`), forgetting the `+ 1` offset in `col`.
- **Why (B) is wrong:** Treats `col - 2` as `m[2][0]` instead of stepping across the row boundary to `m[1][3]`.
- **Why (D) is wrong:** Advances `row` twice when computing `*(*row + 2)`.

## Q8
type: MCQ
marks: 2
subject: programming-ds
topic: functions-and-recursion
answer: A
difficulty: medium

Consider the following recursive C function:

```c
int fun(int n) {
    if (n <= 1) return 1;
    if (n % 2 == 0)
        return fun(n - 1) + fun(n / 2);
    return fun(n - 2) + 1;
}
```

When `fun(8)` is called from `main()`, let $C$ be the **total number of calls** made to `fun` (including the initial `fun(8)` call), and let $D$ be the **maximum number of activation records of `fun` simultaneously active** on the call stack at any instant.

What is the ordered pair $(C, D)$?

(A) $(11, 5)$
(B) $(11, 4)$
(C) $(10, 5)$
(D) $(11, 11)$

### Solution
Draw the recursion tree of `fun(8)` with each node annotated by its call depth (where `fun(8)` is at depth $1$):

1. `fun(8)` (depth $1$) calls `fun(7)` first, then `fun(4)`:
   - **Left subtree (`fun(7)`):**
     - `fun(7)` (depth $2$) $\to$ `fun(5)` (depth $3$) $\to$ `fun(3)` (depth $4$) $\to$ `fun(1)` (depth $5$, base case).
     - Calls in left subtree $= 4$, max depth reached $= 5$.
   - **Right subtree (`fun(4)`):**
     - `fun(4)` (depth $2$) calls `fun(3)` and `fun(2)`:
       - `fun(3)` (depth $3$) $\to$ `fun(1)` (depth $4$, base case): $2$ calls.
       - `fun(2)` (depth $3$) calls `fun(1)` (depth $4$) and `fun(1)` (depth $4$): $3$ calls.
     - Calls in right subtree $= 1 + 2 + 3 = 6$, max depth reached $= 4$.

- **Total calls:** $C = 1 + 4 + 6 = \mathbf{11}$.
- **Maximum simultaneous activation records of `fun`:** $D = \mathbf{5}$ (along the chain `fun(8) → fun(7) → fun(5) → fun(3) → fun(1)`).

- **Why (B) is wrong:** Under-counts the stack frames at the deepest chain by omitting `fun(8)` or `fun(1)`.
- **Why (C) is wrong:** Omits the initial `fun(8)` call from $C$.
- **Why (D) is wrong:** Confuses total number of recursive invocations ($11$) with maximum simultaneous call-stack depth ($5$).

## Q9
type: MSQ
marks: 2
subject: programming-ds
topic: strings
answer: A, C, D
difficulty: medium

Consider the following C function:

```c
void proc(char *s) {
    if (*s == '\0') return;
    char *p = s;
    while (*p) p++;
    p--;
    while (s < p) {
        if (*s < *p) {
            char t = *s;
            *s = *p;
            *p = t;
        }
        s++;
        p--;
    }
}
```

Which of the following statements is/are **TRUE**?

(A) Executing `proc("abc");` causes undefined behavior at runtime.
(B) After `char str[] = "gate27"; proc(str);`, `str` contains `"72etag"`.
(C) After `char str[] = "1234"; proc(str);`, `str` contains `"4321"`.
(D) For any string whose characters are in strictly decreasing ASCII order (e.g., `"dcba"`), `proc` leaves the string unchanged.

### Solution
Notice that `s` starts at index `0` and `p` starts at the last character (`len - 1`), moving inward while `s < p`. They swap `*s` and `*p` **only when `*s < *p`**:

- **(A) TRUE:** `"abc"` is a string literal (stored in read-only memory). Since `'a' < 'c'`, `proc("abc")` attempts to modify `*s` and `*p`, causing undefined behavior.
- **(B) FALSE:** In `"gate27"`, compare the ASCII pairs `(s, p)`:
  - `'g'` vs `'7'`: `'g' > '7'` (no swap)
  - `'a'` vs `'2'`: `'a' > '2'` (no swap)
  - `'t'` vs `'e'`: `'t' > 'e'` (no swap)
  So `"gate27"` remains `"gate27"`, NOT `"72etag"`.
- **(C) TRUE:** In `"1234"`, `'1' < '4'` (swaps to `'4','1'`) and `'2' < '3'` (swaps to `'3','2'`), producing `"4321"`.
- **(D) TRUE:** For any strictly decreasing string, for every `s < p` we have `*s > *p`, so `if (*s < *p)` is never true and zero swaps occur.

## Q10
type: NAT
marks: 2
subject: programming-ds
topic: program-reasoning
answer: 6
difficulty: hard
pyq: 2020-48

Consider the following C function:

```c
int mystery(int a[], int n) {
    int ans = 0;
    for (int i = 0; i < n; i++) {
        int mask = 0;
        for (int j = i; j < n; j++) {
            mask ^= (1 << (a[j] % 4));
            if (mask == 0) ans++;
        }
    }
    return ans;
}
```

If `int a[] = {4, 5, 1, 8, 9, 5, 12};`, what integer value is returned by `mystery(a, 7)`?

### Solution
Notice that `1 << (a[j] % 4)` toggles bit `(a[j] % 4)` in the 4-bit parity mask `mask`. Thus `mask == 0` for subarray `a[i..j]` if and only if **every remainder mod $4$ occurs an even number of times** in `a[i..j]`.

1. Replace each element of `a` by `a[k] % 4`:
   $$\{4, 5, 1, 8, 9, 5, 12\} \pmod 4 \;\longrightarrow\; \{0, 1, 1, 0, 1, 1, 0\}$$
2. Track the prefix XOR parity masks $P_0, P_1, \dots, P_7$ (bit $0$ for `0`, bit $1$ for `1`):
   - $P_0 = 00_2$ (empty prefix)
   - After `0`: $P_1 = 01_2$
   - After `1`: $P_2 = 11_2$
   - After `1`: $P_3 = 01_2$
   - After `0`: $P_4 = 00_2$
   - After `1`: $P_5 = 10_2$
   - After `1`: $P_6 = 00_2$
   - After `0`: $P_7 = 01_2$
3. A subarray `a[i..j]` has `mask == 0` iff $P_i = P_{j+1}$:
   - Mask $00_2$ appears at indices $\{0, 4, 6\}$ $\implies \binom{3}{2} = 3$ subarrays (`a[0..3]`, `a[0..5]`, `a[4..5]`).
   - Mask $01_2$ appears at indices $\{1, 3, 7\}$ $\implies \binom{3}{2} = 3$ subarrays (`a[1..2]`, `a[1..6]`, `a[3..6]`).
   - Masks $11_2$ and $10_2$ each appear only once $\implies 0$ subarrays.

$$\text{Total} = 3 + 3 = \mathbf{6}$$
