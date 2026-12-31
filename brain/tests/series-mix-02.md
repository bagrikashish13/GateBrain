---
title: Test Series · Mixed 02
duration: 85
created: 2026-12-31
description: 30 questions, 45 marks (6 each from OS, DBMS, TOC, CD and C; half real PYQs + half new; level 2 GATE). First 15 are 1-mark, last 15 are 2-mark. Goal is 24 attempts.
paper: pyq
---

## Q1
type: MCQ
marks: 1
subject: os
topic: virtual-memory
answer: D
difficulty: easy
pyq: 2016s2-20

In which one of the following page replacement algorithms it is possible for the page fault rate to increase even when the number of allocated frames increases?

(A) LRU (Least Recently Used)
(B) OPT (Optimal Page Replacement)
(C) MRU (Most Recently Used)
(D) FIFO (First In First Out)

### Solution
*Real PYQ: GATE CSE 2016 Set 2, Q20.*

This phenomenon is **Belady's anomaly**, which can occur in **FIFO** (a non-stack replacement algorithm).

- **(A), (B), (C):** LRU, Optimal, and MRU satisfy the stack property (the set of pages in $k$ frames is always a subset of the pages in $k+1$ frames), so more frames can never cause more page faults.

## Q2
type: MSQ
marks: 1
subject: os
topic: memory-management
answer: A, C
difficulty: easy
pyq: 2021s1-11

In the context of operating systems, which of the following statements is/are correct with respect to paging?

(A) Paging helps solve the issue of external fragmentation
(B) Page size has no impact on internal fragmentation
(C) Paging incurs memory overheads
(D) Multi-level paging is necessary to support pages of different sizes

### Solution
*Real PYQ: GATE CSE 2021 Set 1, Q11.*

- **(A) TRUE:** any free physical frame can hold any logical page, eliminating external fragmentation.
- **(B) FALSE:** larger pages increase the average internal fragmentation inside the last page of a process (about half a page).
- **(C) TRUE:** page tables themselves consume main memory.
- **(D) FALSE:** multi-level paging reduces the contiguous/in-memory space needed for large page tables; it is not for variable page sizes.

## Q3
type: NAT
marks: 1
subject: os
topic: concurrency-synchronization
answer: 2
difficulty: medium

A counting semaphore $S$ is initialized to $1$. Five processes $P_1, P_2, P_3, P_4, P_5$ each execute the following code once:

```
wait(S);
/* critical section */
signal(S);
```

At the same time, a sixth process $P_6$ executes `signal(S); wait(S);` once (in that order). What is the **maximum** number of processes from $\{P_1, \dots, P_5\}$ that can be inside the critical section simultaneously?

### Solution
Initially $S = 1$, which allows 1 process into the critical section.

1. If $P_6$ executes `signal(S)` before any process finishes the critical section, $S$ increases from $1$ to $2$.
2. Now up to **2** processes among $P_1, \dots, P_5$ can execute `wait(S)` without blocking ($S$ drops $2 \to 1 \to 0$) and stay inside the critical section together.
3. No more than 2 can enter simultaneously before one leaves: $P_6$ executes `signal(S)` only once, so total available permits before any `CS` exit is $1 + 1 = 2$.

Answer: **2**.

## Q4
type: MCQ
marks: 1
subject: dbms
topic: functional-dependencies-normal-forms
answer: B
difficulty: easy
pyq: 2016s1-21

Which of the following is NOT a superkey in a relational schema with attributes $V, W, X, Y, Z$ and primary key $VY$?

(A) $VXYZ$
(B) $VWXZ$
(C) $VWXY$
(D) $VWXYZ$

### Solution
*Real PYQ: GATE CSE 2016 Set 1, Q21.*

Since $VY$ is a primary key, any superkey must contain **all** attributes of $VY$ (both $V$ and $Y$).

- **(B) $VWXZ$** is missing $Y$, so it is not guaranteed to uniquely identify every tuple.
- **(A), (C), (D)** all contain $VY$, so each is a superkey.

## Q5
type: MCQ
marks: 1
subject: dbms
topic: sql
answer: A
difficulty: medium
pyq: 2020-13

Consider a relational database containing the following schemas (the primary key of each table is underlined):

**Catalogue** ($\underline{\text{sno}}$, $\underline{\text{pno}}$, cost)

| sno | pno | cost |
|---|---|---|
| S1 | P1 | 150 |
| S1 | P2 | 50 |
| S1 | P3 | 100 |
| S2 | P4 | 200 |
| S2 | P5 | 250 |
| S3 | P1 | 250 |
| S3 | P2 | 150 |
| S3 | P5 | 300 |
| S3 | P4 | 250 |

**Suppliers** ($\underline{\text{sno}}$, sname, location)

| sno | sname | location |
|---|---|---|
| S1 | M/s Royal furniture | Delhi |
| S2 | M/s Balaji furniture | Bangalore |
| S3 | M/s Premium furniture | Chennai |

**Parts** ($\underline{\text{pno}}$, pname, part\_spec)

| pno | pname | part\_spec |
|---|---|---|
| P1 | Table | Wood |
| P2 | Chair | Wood |
| P3 | Table | Steel |
| P4 | Almirah | Steel |
| P5 | Almirah | Wood |

```sql
SELECT s.sno, s.sname
FROM Suppliers s, Catalogue c
WHERE s.sno = c.sno AND
      cost > (SELECT AVG(cost)
              FROM Catalogue
              WHERE pno = 'P4'
              GROUP BY pno);
```

The number of rows returned by the above SQL query is

(A) 4
(B) 5
(C) 0
(D) 2

### Solution
*Real PYQ: GATE CSE 2020, Q13.*

1. Evaluate the inner subquery: rows in `Catalogue` with `pno = 'P4'` have costs $200$ and $250$, so `AVG(cost) = 225`.
2. Find all rows in `Catalogue` with `cost > 225`:
   - `(S2, P5, 250)`
   - `(S3, P1, 250)`
   - `(S3, P5, 300)`
   - `(S3, P4, 250)`
   That is **4** rows.
3. Each joins with its unique supplier in `Suppliers` (`sno` is the primary key), and there is no `DISTINCT` keyword, so all **4** rows are returned.

## Q6
type: NAT
marks: 1
subject: dbms
topic: functional-dependencies-normal-forms
answer: 12
difficulty: medium

Consider a relation $R(A, B, C, D, E)$ whose only candidate keys are $AB$ and $AC$. The total number of **superkeys** of $R$ is ________.

### Solution
A subset of attributes is a superkey if and only if it contains at least one candidate key ($AB$ or $AC$):

- Superkeys containing $AB$: $A$ and $B$ are fixed; the remaining 3 attributes $\{C, D, E\}$ can be chosen in $2^3 = 8$ ways.
- Superkeys containing $AC$: $A$ and $C$ are fixed; the remaining 3 attributes $\{B, D, E\}$ can be chosen in $2^3 = 8$ ways.
- Superkeys containing **both** $AB$ and $AC$ (i.e., $ABC$): $A, B, C$ are fixed; the remaining 2 attributes $\{D, E\}$ can be chosen in $2^2 = 4$ ways.

By inclusion-exclusion: $8 + 8 - 4 = \mathbf{12}$.

**Trap:** adding $8 + 8 = 16$ without subtracting the superkeys counted twice (those containing $ABC$).

## Q7
type: MCQ
marks: 1
subject: toc
topic: turing-machines-undecidability
answer: C
difficulty: easy
pyq: 2014s3-16

Let $\Sigma$ be a finite non-empty alphabet and let $2^{\Sigma^*}$ be the power set of $\Sigma^*$. Which one of the following is TRUE?

(A) Both $2^{\Sigma^*}$ and $\Sigma^*$ are countable
(B) $2^{\Sigma^*}$ is countable and $\Sigma^*$ is uncountable
(C) $2^{\Sigma^*}$ is uncountable and $\Sigma^*$ is countable
(D) Both $2^{\Sigma^*}$ and $\Sigma^*$ are uncountable

### Solution
*Real PYQ: GATE CSE 2014 Set 3, Q16.*

- $\Sigma^*$ is the set of all finite strings over a finite alphabet, which can be listed in length-lexicographical order, so $\Sigma^*$ is **countably infinite**.
- By Cantor's theorem, the power set $2^S$ of any countably infinite set $S$ has strictly larger cardinality and is **uncountable**.

Hence **(C)** is true.

## Q8
type: NAT
marks: 1
subject: toc
topic: regular-expressions-finite-automata
answer: 4
difficulty: medium

Let $L$ be the language of all strings over $\Sigma = \{a, b\}$ that do **not** contain `aba` as a substring. The minimum number of states in a DFA accepting $L$ is ________.

### Solution
First build the minimal DFA for the complement $\overline{L}$ (strings that *do* contain `aba`):

- $q_0$ (start): no prefix of `aba` matched at the end. On $a \to q_1$, on $b \to q_0$.
- $q_1$: ends with `a` (not `aba`). On $a \to q_1$, on $b \to q_2$.
- $q_2$: ends with `ab`. On $a \to q_3$, on $b \to q_0$.
- $q_3$ (trap): already contains `aba`. On $a, b \to q_3$.

All 4 states are pairwise distinguishable:

- $q_3$ is non-accepting in $L$, while $q_0, q_1, q_2$ are accepting in $L$.
- Reading `a` from $q_2$ rejects (reaches $q_3$), whereas from $q_0$ or $q_1$ it accepts.
- Reading `ba` from $q_1$ rejects (reaches $q_3$), whereas from $q_0$ it accepts.

Flipping accepting and non-accepting states gives the minimal DFA for $L$, which has **4** states.

## Q9
type: NAT
marks: 1
subject: toc
topic: context-free-grammars-pda
answer: 12
difficulty: medium

A context-free grammar $G$ is in Chomsky Normal Form (CNF) and derives strings of positive length. If a leftmost derivation of a string $w \in L(G)$ takes exactly $23$ steps from the start symbol $S$, the length $|w|$ is ________.

### Solution
In CNF (for $|w| = n \ge 1$), every production is either $A \to BC$ (increases the number of symbols in the sentential form by $1$) or $A \to a$ (keeps the length unchanged, turning one non-terminal into a terminal).

- To go from $S$ (1 symbol) to $n$ non-terminals takes $n - 1$ binary steps.
- To turn those $n$ non-terminals into $n$ terminals takes $n$ steps.
- Total derivation steps $= (n - 1) + n = 2n - 1$.

Setting $2n - 1 = 23$ gives $2n = 24 \implies n = \mathbf{12}$.

## Q10
type: MCQ
marks: 1
subject: compiler-design
topic: lexical-analysis
answer: C
difficulty: easy
pyq: 2021s2-3

Consider the following ANSI C program:

```c
int main () {
    Integer x;
    return 0;
}
```

Which one of the following phases in a seven-phase C compiler will throw an error?

(A) Lexical analyzer
(B) Syntax analyzer
(C) Semantic analyzer
(D) Machine dependent optimizer

### Solution
*Real PYQ: GATE CSE 2021 Set 2, Q3.*

- **Lexical analyzer:** `Integer` and `x` are valid identifier tokens, and `;` is a valid punctuation token. No lexical error.
- **Syntax analyzer:** `Integer x;` matches the declaration grammar `<type-name> <id>;` syntactically.
- **Semantic analyzer:** checks symbol tables and type declarations, discovering that `Integer` has not been declared as a type (`typedef`), and reports the error.

## Q11
type: MCQ
marks: 1
subject: compiler-design
topic: parsing
answer: D
difficulty: easy
pyq: 2019-3

Which one of the following kinds of derivation is used by LR parsers?

(A) Leftmost
(B) Leftmost in reverse
(C) Rightmost
(D) Rightmost in reverse

### Solution
*Real PYQ: GATE CSE 2019, Q3.*

LR parsers are bottom-up shift-reduce parsers: they repeatedly reduce the leftmost handle back to the start symbol, tracing a **rightmost derivation in reverse**. (Top-down LL parsers construct a leftmost derivation.)

## Q12
type: NAT
marks: 1
subject: compiler-design
topic: parsing
answer: 5
difficulty: medium

Consider the grammar $G$ with start symbol $S$:

$$S \to S + S \mid S * S \mid \text{id}$$

The number of distinct **parse trees** for the string `id + id * id + id` is ________.

### Solution
Because both `+` and `*` use the same recursive non-terminal $S$ with no precedence or associativity rules, **every** full binary parenthesization of the 4 operands (`id`) produces a valid parse tree:

1. `(id + (id * id)) + id`
2. `((id + id) * id) + id`
3. `(id + id) * (id + id)`
4. `id + ((id * id) + id)`
5. `id + (id * (id + id))`

With 3 binary operators, the Catalan number $C_3 = \frac{1}{4}\binom{6}{3} = \mathbf{5}$ distinct parse trees exist.

## Q13
type: MCQ
marks: 1
subject: programming-ds
topic: arrays-and-pointers
answer: D
difficulty: easy
pyq: 2010-11

What does the following program print?

```c
#include<stdio.h>
void f(int *p, int *q) {
    p = q;
    *p = 2;
}
int i = 0, j = 1;
int main() {
    f(&i, &j);
    printf("%d %d\n", i, j);
    return 0;
}
```

(A) `2 2`
(B) `2 1`
(C) `0 1`
(D) `0 2`

### Solution
*Real PYQ: GATE CSE 2010, Q11.*

1. Initially `p` points to `i` and `q` points to `j`.
2. `p = q;` makes `p` point to `j` (the caller's `&i` and `i` are untouched).
3. `*p = 2;` changes `j` to `2`.

So `i` stays `0` and `j` becomes `2`, printing `0 2`.

## Q14
type: MCQ
marks: 1
subject: programming-ds
topic: types-and-operators
answer: B
difficulty: medium

What does the following C program print?

```c
#include <stdio.h>
int main(void) {
    int a = 5, b = 1, c = 2, d = 5;
    int x = a - b > c == d < 2;
    int y = a + b << 1 & 10;
    printf("%d %d", x, y);
    return 0;
}
```

(A) `1 8`
(B) `0 8`
(C) `0 2`
(D) `1 6`

### Solution
Use C operator precedence from highest to lowest (`+ -` > `<<` > `< >` > `==` > `&`):

1. For `x`: `a - b > c == d < 2` parses as `((5 - 1) > 2) == (5 < 2)`.
   - `4 > 2` evaluates to `1`.
   - `5 < 2` evaluates to `0`.
   - `1 == 0` evaluates to `0`.
2. For `y`: `a + b << 1 & 10` parses as `((5 + 1) << 1) & 10`.
   - `5 + 1 = 6`.
   - `6 << 1 = 12` (`1100` in binary).
   - `12 & 10` (`1100 & 1010`) = `8` (`1000`).

So it prints `0 8`.

- **(A)** evaluates `x` left-to-right ignoring that `<` has higher precedence than `==`: `((1 == 5) < 2) = (0 < 2) = 1`.
- **(C)** gives `<<` higher precedence than `+`: `(5 + (1 << 1)) & 10 = 7 & 10 = 2`.
- **(D)** evaluates `&` before `<<`: `6 << (1 & 10) = 6 << 0 = 6`.

## Q15
type: NAT
marks: 1
subject: programming-ds
topic: control-flow
answer: 16
difficulty: medium

What integer does the following C program print?

```c
#include <stdio.h>
int main(void) {
    int n = 10, res = 0;
    while (n > 6) {
        switch (n % 3) {
            default: res += 2;
            case 1:  res += 3; break;
            case 2:  res += 5;
        }
        n--;
    }
    printf("%d", res);
    return 0;
}
```

### Solution
Trace each iteration of the `while` loop (`n = 10, 9, 8, 7`). Notice that `default:` appears before `case 1:` and has no `break`, so it falls through into `case 1:`:

- `n = 10` (`10 % 3 == 1`): enters `case 1` (`res = 0 + 3 = 3`), then hits `break`.
- `n = 9` (`9 % 3 == 0`): enters `default` (`res = 3 + 2 = 5`), falls through into `case 1` (`res = 5 + 3 = 8`), then hits `break`.
- `n = 8` (`8 % 3 == 2`): enters `case 2` (`res = 8 + 5 = 13`).
- `n = 7` (`7 % 3 == 1`): enters `case 1` (`res = 13 + 3 = 16`), then hits `break`.

Now `n` becomes `6`, the loop stops, and **16** is printed.

## Q16
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 7
difficulty: medium
pyq: 2014s1-33

Assume that there are 3 page frames which are initially empty. If the page reference string is `1, 2, 3, 4, 2, 1, 5, 3, 2, 4, 6`, the number of page faults using the optimal replacement policy is ________.

### Solution
*Real PYQ: GATE CSE 2014 Set 1, Q33.*

Trace the 3 frames step by step (**F** = page fault):

| Ref | Frames after step | Fault? | Victim (farthest next use) |
|---|---|---|---|
| 1 | `1` | **F** | – |
| 2 | `1, 2` | **F** | – |
| 3 | `1, 2, 3` | **F** | – |
| 4 | `1, 2, 4` | **F** | `3` (next at pos 8; `1` at 6, `2` at 5) |
| 2 | `1, 2, 4` | hit | – |
| 1 | `1, 2, 4` | hit | – |
| 5 | `5, 2, 4` | **F** | `1` (never used again) |
| 3 | `3, 2, 4` | **F** | `5` (never used again) |
| 2 | `3, 2, 4` | hit | – |
| 4 | `3, 2, 4` | hit | – |
| 6 | `6, 2, 4` | **F** | any (none used again) |

Total page faults = **7**.

## Q17
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 16
difficulty: hard
pyq: 2013-53

A 32-bit byte-addressable virtual address space uses a **two-level page table** with a page size of $4\text{ KB}$ ($2^{12}$ bytes). Each page table entry at both levels is $4$ bytes, and every outer or inner page table fits in **exactly one page**.

Suppose a process allocates $8\text{ MB}$ of contiguous virtual memory starting at virtual address `0x00000000`, plus **one** extra $4\text{ KB}$ page at virtual address `0xFFFFF000` (the highest page of the 32-bit space). Inner page tables are allocated **only** for outer-level entries that map at least one allocated page.

The total memory (in KB) occupied by all page tables (outer + inner) of this process is ________.

### Solution
*Calibrated on GATE CSE 2013, Q53.*

1. Split the 32-bit virtual address:
   - Page offset = $\log_2(4\text{ KB}) = 12$ bits.
   - Entries per page table = $4\text{ KB} / 4\text{ B} = 1024 = 2^{10}$, so each level uses $10$ bits ($10 + 10 + 12 = 32$ bits).
   - One inner page table covers $1024 \times 4\text{ KB} = 4\text{ MB}$ of virtual address space.
2. Count the page tables needed:
   - **Outer page table:** always **1** table ($4\text{ KB}$).
   - **$8\text{ MB}$ region at `0x00000000`:** spans $8\text{ MB} / 4\text{ MB} = \mathbf{2}$ inner page tables (outer entries `0` and `1`).
   - **Extra page at `0xFFFFF000`:** lies in outer entry `1023` (the top $4\text{ MB}$), which is separate from entries `0` and `1`, requiring **1** more inner page table.
3. Total page tables = $1 + 2 + 1 = 4$ tables $\times 4\text{ KB} = \mathbf{16}\text{ KB}$.

**Trap:** allocating all $1024$ inner tables, or forgetting the outer table itself.

## Q18
type: MSQ
marks: 2
subject: os
topic: deadlock
answer: A, C
difficulty: hard
pyq: 2019-39

Consider a system with 4 processes $P_0, P_1, P_2, P_3$ and 3 resource types $A, B, C$ having total instances $(9, 5, 6)$ respectively. The current allocation and maximum demand matrices are:

| Process | Allocation ($A, B, C$) | Max ($A, B, C$) |
|---|---|---|
| $P_0$ | $(0, 1, 0)$ | $(7, 5, 3)$ |
| $P_1$ | $(2, 0, 0)$ | $(3, 2, 2)$ |
| $P_2$ | $(3, 0, 2)$ | $(9, 0, 2)$ |
| $P_3$ | $(2, 1, 1)$ | $(4, 2, 2)$ |

Using Banker's algorithm, which of the following statements is/are **TRUE**?

(A) The current state is safe, and $P_1, P_3, P_2, P_0$ is a valid safe sequence.
(B) There exists a safe sequence in which $P_2$ finishes before $P_1$.
(C) If $P_1$ immediately requests $(1, 0, 1)$, the request can be granted while keeping the system safe.
(D) If $P_0$ immediately requests $(1, 2, 0)$, the request can be granted while keeping the system safe.

### Solution
*Calibrated on GATE CSE 2019, Q39.*

Compute `Total Allocated` $= (7, 2, 3)$, so `Available` $= (9, 5, 6) - (7, 2, 3) = (2, 3, 3)$.

`Need = Max - Allocation`:
- $P_0$: $(7, 4, 3)$
- $P_1$: $(1, 2, 2)$
- $P_2$: $(6, 0, 0)$
- $P_3$: $(2, 1, 1)$

Now check each statement:
- **(A) TRUE:** starting from $(2, 3, 3)$:
  $P_1 (1,2,2) \le (2,3,3) \to (4,3,3)$;
  $P_3 (2,1,1) \le (4,3,3) \to (6,4,4)$;
  $P_2 (6,0,0) \le (6,4,4) \to (9,4,6)$;
  $P_0 (7,4,3) \le (9,4,6) \to (9,5,6)$. All finish!
- **(B) FALSE:** `Need` of $P_2$ is $(6, 0, 0)$. Without $P_1$ releasing its $2$ units of $A$, even if $P_3$ finishes first, `Available` $A$ is at most $2 + 2 = 4 < 6$. So $P_2$ cannot run before $P_1$.
- **(C) TRUE:** $(1, 0, 1) \le (1, 2, 2)$ and $\le (2, 3, 3)$. Granting gives `Available` $= (1, 3, 2)$ and `Need` of $P_1 = (0, 2, 1)$. Then $P_1$ finishes $\to (4, 3, 3) \to P_3 \to P_2 \to P_0$, which is safe.
- **(D) FALSE:** granting $(1, 2, 0)$ leaves `Available` $= (1, 1, 3)$ and `Need` of $P_0 = (6, 2, 3)$. None of $P_0(6,2,3), P_1(1,2,2), P_2(6,0,0), P_3(2,1,1)$ can be satisfied by $(1, 1, 3)$ — unsafe!

## Q19
type: NAT
marks: 2
subject: dbms
topic: file-organization-indexing
answer: 4
difficulty: hard
pyq: 2020-54

Consider a database implemented using a $B^+$ tree for file indexing and installed on a disk drive with a block size of $4\text{ KB}$ ($4096$ bytes). The size of a search key is $12$ bytes and the size of a tree/disk pointer is $8$ bytes. Assume that the database has one million ($10^6$) records. Also assume that no node of the $B^+$ tree and no records are present initially in main memory. Consider that each record fits into one disk block. The minimum number of disk accesses required to retrieve any record in the database is ________.

### Solution
*Real PYQ: GATE CSE 2020, Q54.*

To **minimize** tree height (and disk accesses), pack every node as full as possible:

1. **Internal node order $p$ (max child pointers):**
   $$8p + 12(p - 1) \le 4096 \implies 20p \le 4108 \implies p = 205$$
2. **Leaf node capacity $n$ (max search-key + record-pointer pairs, plus 1 next-leaf pointer):**
   $$n(12 + 8) + 8 \le 4096 \implies 20n \le 4088 \implies n = 204$$
3. **Records held by height:**
   - 2 levels (root + leaves): at most $205 \times 204 = 41{,}820 < 10^6$ records (not enough).
   - 3 levels (root + internal + leaves): at most $205 \times 205 \times 204 = 8{,}573{,}100 \ge 10^6$ records (sufficient).
4. **Total disk accesses:** $3$ accesses down the $B^+$ tree + $1$ access to fetch the data block containing the record = **4**.

## Q20
type: MCQ
marks: 2
subject: dbms
topic: transactions-concurrency-control
answer: C
difficulty: medium

Consider two transactions $T_1$ and $T_2$ with the following operations in order:

- $T_1$: $r_1(X);\; w_1(X);\; r_1(Y)$
- $T_2$: $r_2(X);\; w_2(Y)$

How many total schedules (serial and non-serial) of $T_1$ and $T_2$ are **conflict serializable**?

(A) 2
(B) 5
(C) 7
(D) 10

### Solution
Total interleavings of 3 operations of $T_1$ and 2 of $T_2$ is $\binom{5}{2} = 10$.

Let $T_1 = (A, B, C)$ for $(r_1(X), w_1(X), r_1(Y))$ and $T_2 = (1, 2)$ for $(r_2(X), w_2(Y))$. There are two conflicting pairs:
- On $X$: $B = w_1(X)$ and $1 = r_2(X)$.
- On $Y$: $C = r_1(Y)$ and $2 = w_2(Y)$.

A schedule is conflict serializable iff both conflicts agree on the same order:
- **Order $T_1 \to T_2$ ($B$ before $1$, and $C$ before $2$):** `1` can sit after `B` (either `A B 1 C 2` or `A B C 1 2`) → **2** schedules.
- **Order $T_2 \to T_1$ ($1$ before $B$, and $2$ before $C$):** both `1` and `2` appear before `C`, with `1` before `B`:
  `1 2 A B C`, `1 A 2 B C`, `1 A B 2 C`, `A 1 2 B C`, `A 1 B 2 C` → **5** schedules.

(The remaining 3 schedules — `1 A B C 2`, `A 1 B C 2`, `A B 1 2 C` — create cycles between $T_1$ and $T_2$.)

Total conflict-serializable schedules $= 2 + 5 = \mathbf{7}$.

## Q21
type: MSQ
marks: 2
subject: dbms
topic: relational-algebra-calculus
answer: A, B
difficulty: medium

Consider two relations `Student(sid, name, dept)` where `sid` is the primary key, and `Enroll(sid, cid)` where `(sid, cid)` is the primary key and `sid` is a non-NULL foreign key referencing `Student(sid)`. Which of the following statements is/are **TRUE**?

(A) The relational algebra expression $\pi_{sid}(\text{Student}) - \pi_{sid}(\text{Enroll})$ gives the `sid` of every student who is not enrolled in any course.
(B) The tuple relational calculus expression $\{t \mid \exists s \in \text{Student}\; (t[sid] = s[sid] \land \neg \exists e \in \text{Enroll}\; (e[sid] = s[sid]))\}$ returns the exact same set of `sid` values as the expression in (A).
(C) If `Student` has $m$ tuples and `Enroll` has $n$ tuples, then the natural join $\text{Student} \bowtie \text{Enroll}$ always contains at least $m$ tuples.
(D) The left outer join $\text{Student} \mathbin{⟕} \text{Enroll}$ always has the same number of tuples as $\text{Student} \bowtie \text{Enroll}$.

### Solution
- **(A) TRUE:** subtracting the `sid` values appearing in `Enroll` from all `sid` values in `Student` leaves precisely the students with no enrollments.
- **(B) TRUE:** the TRC formula selects `s[sid]` for every `Student` tuple `s` for which no matching `Enroll` tuple `e` exists, which is identical to (A) (and safe because `t[sid]` is bound to `Student`).
- **(C) FALSE:** each `Enroll` tuple joins with 1 `Student` tuple, so $|\text{Student} \bowtie \text{Enroll}| = n$. If $n < m$ (e.g., `Enroll` is empty), the join has fewer than $m$ tuples.
- **(D) FALSE:** whenever any student is unenrolled, the left outer join keeps that student padded with `NULL` for `cid`, giving more tuples than the inner join.

## Q22
type: MCQ
marks: 2
subject: toc
topic: context-free-languages
answer: C
difficulty: medium
pyq: 2019-31

Which one of the following languages over $\Sigma = \{a, b\}$ is NOT context-free?

(A) $\{ww^R \mid w \in \{a, b\}^*\}$
(B) $\{wa^nb^nw^R \mid w \in \{a, b\}^*, n \ge 0\}$
(C) $\{wa^nw^Rb^n \mid w \in \{a, b\}^*, n \ge 0\}$
(D) $\{a^nb^i \mid i \in \{n, 3n, 5n\}, n \ge 0\}$

### Solution
*Real PYQ: GATE CSE 2019, Q31.*

A PDA has a single LIFO stack, so it can match **nested** dependencies but not **crossing** dependencies:

- **(A)** classic palindrome language: push $w$, nondeterministically guess the midpoint, pop against $w^R$. Context-free.
- **(B)** push $w$, then push $a^n$, pop $b^n$, then pop $w^R$ (nested!). Context-free.
- **(C) NOT context-free:** $w$ must match $w^R$ across $a^n$, while $a^n$ must match $b^n$ across $w^R$ — a crossing dependency. (Intersecting with the regular language $a^* b^* a^* b^*$ or picking $w = b^m$ gives $\{b^m a^n b^m b^n\}$, or more directly $w = (ab)^m \dots$; by pumping lemma it fails.)
- **(D)** union of three CFLs $\{a^nb^n\} \cup \{a^nb^{3n}\} \cup \{a^nb^{5n}\}$, and CFLs are closed under union.

## Q23
type: MCQ
marks: 2
subject: toc
topic: turing-machines-undecidability
answer: A
difficulty: hard
pyq: 2021s1-39

For a Turing machine $M$, $\langle M \rangle$ denotes an encoding of $M$. Consider the following two languages:

$$L_1 = \{\langle M \rangle \mid M \text{ takes more than } 2021 \text{ steps on all inputs}\}$$
$$L_2 = \{\langle M \rangle \mid M \text{ takes more than } 2021 \text{ steps on some input}\}$$

Which one of the following options is correct?

(A) Both $L_1$ and $L_2$ are decidable
(B) $L_1$ is decidable and $L_2$ is undecidable
(C) $L_1$ is undecidable and $L_2$ is decidable
(D) Both $L_1$ and $L_2$ are undecidable

### Solution
*Real PYQ: GATE CSE 2021 Set 1, Q39.*

In $2021$ steps, any Turing machine $M$ can read at most the first $2021$ cells of its input tape, so its behaviour over the first $2021$ steps depends **only** on the prefix of the input of length $\le 2021$.

Because the input alphabet $\Sigma$ is finite, there are only finitely many strings of length $\le 2021$. A decider can simulate $M$ for up to $2022$ steps on every such string:
- For $L_1$, accept iff **all** of them run past $2021$ steps.
- For $L_2$, accept iff **at least one** of them runs past $2021$ steps.

Both simulations always halt, so **both $L_1$ and $L_2$ are decidable**.

## Q24
type: MSQ
marks: 2
subject: toc
topic: regular-languages
answer: A, B
difficulty: easy

Let $L_1$ and $L_2$ be two arbitrary regular languages over $\Sigma = \{a, b\}$ whose minimal DFAs have $m$ and $n$ states respectively, with $m, n \ge 2$. Which of the following statements is/are **ALWAYS TRUE**?

(A) $L_1 \cap L_2$ is regular and can be accepted by a DFA with at most $mn$ states.
(B) The complement $\Sigma^* \setminus L_1$ has a minimal DFA with **exactly** $m$ states.
(C) The minimal DFA for $L_1 \cup L_2$ must have at least $\max(m, n)$ states.
(D) Every subset of $L_1$ is also regular.

### Solution
- **(A) TRUE:** the product automaton of the minimal DFAs of $L_1$ and $L_2$ has $m \times n$ states and accepts $L_1 \cap L_2$.
- **(B) TRUE:** flipping accepting and non-accepting states in a complete minimal DFA preserves Myhill-Nerode equivalence classes, so the minimal DFA for the complement still has $m$ states.
- **(C) FALSE:** if $L_2 = \Sigma^* \setminus L_1$, then $L_1 \cup L_2 = \Sigma^*$, whose minimal DFA has just $1$ state ($< \max(m, n)$).
- **(D) FALSE:** e.g., $L_1 = \{a, b\}^* a \{a, b\}^*$ has a 2-state minimal DFA, yet contains non-regular subsets such as $\{a^k b a^k \mid k \ge 1\}$.

## Q25
type: MCQ
marks: 2
subject: compiler-design
topic: code-optimization
answer: D
difficulty: medium
pyq: 2021s2-30

Consider the following ANSI C code segment:

```c
z = x + 3 + y->f1 + y->f2;
for (i = 0; i < 200; i = i + 2)
{
    if (z > i)
    {
        p = p + x + 3;
        q = q + y->f1;
    } else
    {
        p = p + y->f2;
        q = q + x + 3;
    }
}
```

Assume that the variable `y` points to a struct (allocated on the heap) containing two fields `f1` and `f2`, and the local variables `x`, `y`, `z`, `p`, `q`, and `i` are allotted registers. Common sub-expression elimination (CSE) optimization is applied on the code. The number of addition and the dereference operations (of the form `y->f1` or `y->f2`) in the optimized code, respectively, are:

(A) 403 and 102
(B) 203 and 2
(C) 303 and 102
(D) 303 and 2

### Solution
*Real PYQ: GATE CSE 2021 Set 2, Q30.*

1. **Before the loop:**
   - `t1 = x + 3` (**1** addition)
   - `t2 = y->f1` (**1** dereference)
   - `t3 = y->f2` (**1** dereference)
   - `z = t1 + t2 + t3` (**2** additions)
   Because `x`, `y`, `z`, `p`, `q`, `i` live in registers and nothing inside the loop writes to `*y`, the expressions `t1`, `t2`, `t3` remain valid throughout the loop!
2. **Inside the loop (`i = 0, 2, ..., 198` → $100$ iterations):**
   - Whichever branch (`if` or `else`) executes performs **2** additions (updating `p` and `q` using `t1, t2, t3`) and **0** dereferences.
   - `i = i + 2` performs **1** addition per iteration.
   - Total inside loop: $100 \times 3 = 300$ additions, $0$ dereferences.
3. **Grand total:** $3 + 300 = \mathbf{303}$ additions and **2** dereferences.

## Q26
type: MSQ
marks: 2
subject: compiler-design
topic: parsing
answer: C, D
difficulty: hard
pyq: 2015s3-31

Consider the following context-free grammar $G$ with start symbol $S$ and terminals $\{a, b, c, d\}$:

$$S \to A a \mid b A c \mid d c \mid b d a$$
$$A \to d$$

Which of the following statements about $G$ is/are **TRUE**?

(A) $G$ is an LL(1) grammar.
(B) $G$ is an SLR(1) grammar.
(C) $G$ is an LALR(1) grammar.
(D) $G$ is unambiguous.

### Solution
*Calibrated on GATE CSE 2015 Set 3, Q31.*

- **(A) FALSE:** both `S -> bAc` and `S -> bda` begin with terminal `b`, so $G$ fails the LL(1) disjointness condition.
- **(B) FALSE:** `FOLLOW(A) = {a, c}` (from `S -> Aa` and `S -> bAc`). In the LR(0) state reached on `d` from the start state (`{S -> d.c, A -> d.}`), on lookahead `c` SLR(1) has a shift-reduce conflict between shifting `c` and reducing `A -> d`.
- **(C) TRUE:** constructing the LR(1) states gives lookahead `a` for `[A -> d., a]` in the state `{S -> d.c, A -> d.}` (no conflict on `c`), and lookahead `c` for `[A -> d., c]` in `{S -> bd.a, A -> d.}` (no conflict on `a`). Their LR(0) cores differ (`S -> d.c` vs `S -> bd.a`), so LALR(1) merges nothing conflicting and parses $G$ cleanly.
- **(D) TRUE:** every LALR(1) / LR(1) grammar is unambiguous (its language is `{da, bdc, dc, bda}`, each with a single parse tree).

## Q27
type: NAT
marks: 2
subject: compiler-design
topic: code-optimization
answer: 9
difficulty: hard
pyq: 2015s1-50

Consider the following control-flow graph with four basic blocks $B_1, B_2, B_3, B_4$ over variables `{a, b, c, d, e}`. Assume **no** variables are live at the exit of $B_4$ (`OUT[B4] = ∅`).

- **B1** (entry): `a = 1; b = 2; c = a + b; e = 0;` → successor: **B2**
- **B2**: `d = c + a; if (d < 10) goto B4;` → successors: **B3, B4**
- **B3**: `e = b + d; c = e + 1; a = a + 1; goto B2;` → successor: **B2**
- **B4** (exit): `d = c + e;` → no successors

Let $N_i$ be the number of variables **live at the entry** (`IN[Bi]`) of basic block $B_i$. The value of $N_1 + N_2 + N_3 + N_4$ is ________.

### Solution
*Calibrated on GATE CSE 2015 Set 1, Q50.*

Compute `USE` (used before any definition in the block) and `DEF` (defined in the block) for each block:

- **B1:** `USE = ∅`, `DEF = {a, b, c, e}`
- **B2:** `USE = {a, c}`, `DEF = {d}`
- **B3:** `USE = {a, b, d}`, `DEF = {a, c, e}`
- **B4:** `USE = {c, e}`, `DEF = {d}`

Solve $IN[B] = USE[B] \cup (OUT[B] \setminus DEF[B])$ and $OUT[B] = \bigcup_{S \in succ(B)} IN[S]$ backwards to fixed point:

1. **B4:** `OUT[B4] = ∅` $\implies$ `IN[B4] = {c, e}` ($N_4 = 2$).
2. **B3** (first pass using `IN[B2] = ∅`, then refined with `IN[B2] = {a, b, c, e}`):
   - `OUT[B3] = {a, b, c, e}`
   - `OUT[B3] \ DEF[B3] = {b}`
   - `IN[B3] = {a, b, d} ∪ {b} = {a, b, d}` ($N_3 = 3$).
3. **B2:** `OUT[B2] = IN[B3] ∪ IN[B4] = {a, b, c, d, e}`.
   - `IN[B2] = {a, c} ∪ ({a, b, c, d, e} \ {d}) = {a, b, c, e}` ($N_2 = 4$).
4. **B1:** `OUT[B1] = {a, b, c, e}`.
   - `IN[B1] = ∅ ∪ ({a, b, c, e} \ {a, b, c, e}) = ∅` ($N_1 = 0$).

Sum $= N_1 + N_2 + N_3 + N_4 = 0 + 4 + 3 + 2 = \mathbf{9}$.

## Q28
type: MCQ
marks: 2
subject: programming-ds
topic: functions-and-recursion
answer: C
difficulty: medium
pyq: 2012-48

Consider the following C code segment:

```c
#include <stdio.h>
int a, b, c = 0;
void prtFun(void);
int main()
{
    static int a = 1;  /* Line 1 */
    prtFun();
    a += 1;
    prtFun();
    printf("\n%d %d", a, b);
    return 0;
}
void prtFun(void)
{
    static int a = 2;  /* Line 2 */
    int b = 1;
    a += ++b;
    printf("\n%d %d", a, b);
}
```

What output will be generated by the given code segment?

(A)
```
3 1
4 1
4 2
```
(B)
```
4 2
6 1
6 1
```
(C)
```
4 2
6 2
2 0
```
(D)
```
3 1
5 2
5 2
```

### Solution
*Real PYQ: GATE CSE 2012, Q48.*

There are **three separate** variables named `a` (global `a`, `main`'s static `a = 1`, `prtFun`'s static `a = 2`), and **two** named `b` (global `b = 0`, and `prtFun`'s local `b = 1`):

1. First `prtFun()`: `b` starts at `1`, `++b` makes it `2`, `a += 2` changes `prtFun`'s static `a` from `2` to `4`. Prints `4 2`.
2. In `main`: `a += 1` increments `main`'s static `a` from `1` to `2`.
3. Second `prtFun()`: static `a` kept `4`, local `b` is freshly initialized to `1`. `++b` makes `b = 2`, `a += 2` makes `a = 6`. Prints `6 2`.
4. In `main`: prints `main`'s `a` (`2`) and global `b` (`0`), i.e. `2 0`.

## Q29
type: MCQ
marks: 2
subject: programming-ds
topic: functions-and-recursion
answer: D
difficulty: medium
pyq: 2011-49

Consider the following recursive C function that takes two arguments:

```c
unsigned int foo(unsigned int n, unsigned int r) {
    if (n > 0) return ((n % r) + foo(n / r, r));
    else return 0;
}
```

What is the return value of the function `foo` when it is called as `foo(513, 2)`?

(A) 9
(B) 8
(C) 5
(D) 2

### Solution
*Real PYQ: GATE CSE 2011, Q49.*

`foo(n, r)` sums the digits of `n` in base `r`. For `r = 2`, it counts the `1`-bits in the binary representation of `n`:

$$513 = 512 + 1 = 2^9 + 2^0 = (1000000001)_2$$

There are two `1`-bits, so `foo(513, 2)` returns **2**.

## Q30
type: NAT
marks: 2
subject: programming-ds
topic: structures-and-memory
answer: 19
difficulty: hard
pyq: IT2006-49

Consider the following C program. Assume `char` occupies 1 byte with 1-byte alignment, `int` occupies 4 bytes with 4-byte alignment, and the compiler pads every `struct` so its size is a multiple of its strictest member alignment (4 bytes).

```c
#include <stdio.h>
#include <string.h>

struct Node {
    char tag;
    int id;
    char code[5];
};

int main(void) {
    struct Node arr[] = {
        {'A', 10, "gate"},
        {'B', 20, "test"}
    };
    struct Node *p = arr;
    printf("%zu\n", sizeof(struct Node) + strlen((p + 1)->code + 1));
    return 0;
}
```

The integer printed by the program is ________.

### Solution
*Calibrated on GATE IT 2006, Q49.*

1. **Compute `sizeof(struct Node)`:**
   - `tag`: offset `0` (1 byte).
   - Padding: 3 bytes (offsets `1..3`) to align `int id` on a 4-byte boundary.
   - `id`: offsets `4..7` (4 bytes).
   - `code[5]`: offsets `8..12` (5 bytes).
   - Total raw size = `13` bytes. Round up to the nearest multiple of `4`: **16** bytes.
2. **Compute `strlen((p + 1)->code + 1)`:**
   - `p + 1` points to `arr[1]`, whose `code` holds `"test"`.
   - `(p + 1)->code + 1` points to `'e'`, i.e., the string `"est"`.
   - `strlen("est") = 3`.
3. Total printed $= 16 + 3 = \mathbf{19}$.
