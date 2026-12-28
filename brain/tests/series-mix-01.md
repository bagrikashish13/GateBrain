---
title: Test Series · Mixed 01
duration: 55
created: 2026-12-28
description: 20 questions, 4 each from OS, DBMS, TOC, CD and C (10 real PYQs + 10 new). First 10 are 1-mark, last 10 are 2-mark. Goal is 16 attempts, not marks.
paper: pyq
---

## Q1
type: NAT
marks: 1
subject: os
topic: processes-threads
answer: 31
difficulty: medium
pyq: 2019-17

The following C program is executed on a Unix/Linux system:

```c
#include <unistd.h>
int main()
{
    int i;
    for (i = 0; i < 10; i++)
        if (i % 2 == 0)
            fork();
    return 0;
}
```

The total number of child processes created is ________.

### Solution
*Real PYQ: GATE CSE 2019, Q17.*

1. `fork()` runs only when `i` is even: `i = 0, 2, 4, 6, 8`. That is **5** times along every path.
2. Every `fork()` doubles the number of processes, so after 5 forks there are $2^5 = 32$ processes.
3. One of them is the original parent. Children $= 32 - 1 = 31$.

**Trap:** answering 32 (forgetting to remove the parent) or $2^{10} - 1$ (ignoring the `if`).

## Q2
type: MSQ
marks: 1
subject: os
topic: memory-management
answer: A, B, C
difficulty: easy

A system uses single-level paging. The page size is **doubled**, while the virtual address length, the physical memory size and the page table entry size all stay the same. Which of the following is/are **TRUE**?

(A) The number of entries in a process's page table becomes half.
(B) The expected internal fragmentation per process increases.
(C) The number of offset bits in an address increases by one.
(D) The number of frames in physical memory doubles.

### Solution
- **(A) TRUE:** entries = virtual address space ÷ page size. Page size doubles, so entries halve.
- **(B) TRUE:** on average about half of the last page is wasted. Half of a bigger page is more waste.
- **(C) TRUE:** offset bits $= \log_2(\text{page size})$. Doubling the size adds one bit.
- **(D) FALSE:** frames = physical memory ÷ page size, so the number of frames **halves**.

## Q3
type: MCQ
marks: 1
subject: dbms
topic: transactions-concurrency-control
answer: A
difficulty: easy
pyq: 2016s2-22

Suppose a database schedule $S$ involves transactions $T_1, \ldots, T_n$. Construct the precedence graph of $S$ with vertices representing the transactions and edges representing the conflicts. If $S$ is serializable, which one of the following orderings of the vertices of the precedence graph is guaranteed to yield a serial schedule?

(A) Topological order
(B) Depth-first order
(C) Breadth-first order
(D) Ascending order of the transaction indices

### Solution
*Real PYQ: GATE CSE 2016 Set 2, Q22.*

An edge $T_i \to T_j$ means "$T_i$ must come before $T_j$". A topological order is exactly an order that respects **every** edge, so it always gives an equivalent serial schedule.

- **(B), (C):** a traversal can visit $T_j$ before some other transaction that has an edge into $T_j$.
- **(D):** the index numbers say nothing about the conflicts.

## Q4
type: MCQ
marks: 1
subject: dbms
topic: functional-dependencies-normal-forms
answer: C
difficulty: medium

A relation $R(A, B, C, D, E)$ has the functional dependencies

$$A \to B, \quad BC \to D, \quad E \to C$$

Which one of the following is a **candidate key** of $R$?

(A) $AC$
(B) $BE$
(C) $AE$
(D) $ACE$

### Solution
**Quick method:** an attribute that never appears on a right side must be in every key. Here those are $A$ and $E$.

$AE^+$: start $\{A, E\}$ → $A \to B$ adds $B$ → $E \to C$ adds $C$ → $BC \to D$ adds $D$. All five are reached, so $AE$ is the key.

- **(A)** $AC^+ = \{A, C, B, D\}$: $E$ is missing.
- **(B)** $BE^+ = \{B, E, C, D\}$: $A$ is missing.
- **(D)** $ACE$ does reach everything, but $C$ is not needed. It is a superkey, not a candidate key.

## Q5
type: NAT
marks: 1
subject: toc
topic: regular-expressions-finite-automata
answer: 3
difficulty: medium
pyq: 2014s3-15

The length of the shortest string NOT in the language (over $\Sigma = \{a, b\}$) of the following regular expression is ________.

$$a^* b^* (ba)^* a^*$$

### Solution
*Real PYQ: GATE CSE 2014 Set 3, Q15.*

Check the lengths one by one:

- **Length 0, 1:** $\varepsilon$, $a$, $b$ are all in.
- **Length 2:** $aa$, $ab$, $bb$ come from $a^*b^*$, and $ba$ comes from $(ba)^*$. All in.
- **Length 3:** $bab$ is **not** possible. After a $b$ and then an $a$, a further $b$ can only come from another whole $ba$, which would need one more $a$ at the end.

The shortest missing string is $bab$, so the answer is **3**.

## Q6
type: MCQ
marks: 1
subject: toc
topic: regular-expressions-finite-automata
answer: B
difficulty: medium

Let $L$ be the set of all strings over $\{a, b\}$ in which **every $a$ is immediately followed by a $b$**. Which one of the following regular expressions represents $L$?

(A) $(ab)^* b^*$
(B) $(b + ab)^*$
(C) $b^* (ab)^*$
(D) $(b^* ab)^*$

### Solution
Any string in $L$ can be cut into blocks: a lone $b$, or an $a$ glued to its $b$. So $L = (b + ab)^*$.

Test the others with one small string that is in $L$:

- **(A)** misses $bab$: once a $b$ comes from $b^*$, no more $ab$ is allowed.
- **(C)** misses $abb$: nothing can follow the last $ab$.
- **(D)** misses $b$: every non-empty string must end with $ab$.

**Tip:** in regex questions, try $\varepsilon$, $a$, $b$ and the length 2–3 strings first. They remove most options.

## Q7
type: MCQ
marks: 1
subject: compiler-design
topic: code-optimization
answer: C
difficulty: medium
pyq: 2015s2-14

In the context of abstract-syntax-tree (AST) and control-flow-graph (CFG), which one of the following is TRUE?

(A) In both AST and CFG, let node $N_2$ be the successor of node $N_1$. In the input program, the code corresponding to $N_2$ is present after the code corresponding to $N_1$.
(B) For any input program, neither AST nor CFG will contain a cycle.
(C) The maximum number of successors of a node in an AST and a CFG depends on the input program.
(D) Each node in AST and CFG corresponds to at most one statement in the input program.

### Solution
*Real PYQ: GATE CSE 2015 Set 2, Q14.*

- **(C) TRUE:** a block with more statements gives an AST node more children, and a `switch` with more cases gives a CFG node more successors.
- **(A) FALSE:** a loop's back edge in a CFG goes to code that appears **earlier**.
- **(B) FALSE:** any loop makes a cycle in the CFG. (An AST is a tree, so it never has one.)
- **(D) FALSE:** a CFG node is a **basic block**, which can hold many statements.

## Q8
type: MSQ
marks: 1
subject: compiler-design
topic: syntax-directed-translation
answer: A, C
difficulty: easy

Which of the following statements about syntax-directed definitions (SDDs) is/are **TRUE**?

(A) Every S-attributed definition is also L-attributed.
(B) In an L-attributed definition, an inherited attribute of a symbol may depend on the attributes of a sibling to its **right**.
(C) An S-attributed definition can be evaluated during bottom-up (LR) parsing.
(D) A synthesized attribute of a node is computed from the attributes of its **parent**.

### Solution
Two words to hold on to: **synthesized = comes up from the children**, **inherited = comes from the parent or the siblings**.

- **(A) TRUE:** S-attributed uses only synthesized attributes, and L-attributed allows all of those.
- **(B) FALSE:** the L stands for **left**. Only siblings on the left (and the parent's inherited attributes) are allowed.
- **(C) TRUE:** at each reduction the children's values are already on the stack.
- **(D) FALSE:** it is computed from the node's children (and its own attributes).

## Q9
type: NAT
marks: 1
subject: programming-ds
topic: functions-and-recursion
answer: 8
difficulty: medium
pyq: 2009-18

Consider the program below:

```c
#include <stdio.h>
int fun(int n, int *f_p) {
    int t, f;
    if (n <= 1) {
        *f_p = 1;
        return 1;
    }
    t = fun(n - 1, f_p);
    f = t + *f_p;
    *f_p = t;
    return f;
}
int main() {
    int x = 15;
    printf("%d\n", fun(5, &x));
    return 0;
}
```

The value printed is ________.

### Solution
*Real PYQ: GATE CSE 2009, Q18 (asked there with options).*

There is only one `x`, shared by all the calls through `f_p`. Go down to `fun(1)`, then come back up:

| Call | `t` | returns `t + *f_p` | `*f_p` afterwards |
|---|---|---|---|
| `fun(1)` | – | 1 | 1 |
| `fun(2)` | 1 | 1 + 1 = 2 | 1 |
| `fun(3)` | 2 | 2 + 1 = 3 | 2 |
| `fun(4)` | 3 | 3 + 2 = 5 | 3 |
| `fun(5)` | 5 | 5 + 3 = **8** | 5 |

The initial 15 is never used: the base case overwrites it.

## Q10
type: MCQ
marks: 1
subject: programming-ds
topic: functions-and-recursion
answer: D
difficulty: easy

What does the following C program print?

```c
#include <stdio.h>
int n = 3;

int step(void) {
    static int c = 0;
    c += n;
    return c;
}

int main(void) {
    int n = 5;
    int r = step();
    n++;
    r = r * 10 + step();
    printf("%d %d", r, n);
    return 0;
}
```

(A) `33 6`
(B) `61 6`
(C) `36 5`
(D) `36 6`

### Solution
`step()` is written outside `main`, so its `n` is the **global** one, always 3. `c` is `static`, so it keeps its value between calls.

1. First call: `c = 0 + 3 = 3`, so `r = 3`.
2. `n++` changes `main`'s own `n` to 6. The global stays 3.
3. Second call: `c = 3 + 3 = 6`, so `r = 3 * 10 + 6 = 36`.

Output: `36 6`.

- **(A)** treats `c` as starting from 0 again on every call.
- **(B)** uses `main`'s `n` inside `step` (5, then 5 + 6 = 11).
- **(C)** misses the `n++`.

## Q11
type: MCQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: A
difficulty: medium
pyq: 2020-34

Each of a set of $n$ processes executes the following code using two semaphores $a$ and $b$ initialized to $1$ and $0$, respectively. Assume that `count` is a shared variable initialized to $0$ and not used in CODE SECTION P.

```
CODE SECTION P
wait(a); count = count + 1;
if (count == n) signal(b);
signal(a); wait(b); signal(b);
CODE SECTION Q
```

What does the code achieve?

(A) It ensures that no process executes CODE SECTION Q before every process has finished CODE SECTION P.
(B) It ensures that at most two processes are in CODE SECTION Q at any time.
(C) It ensures that all processes execute CODE SECTION P mutually exclusively.
(D) It ensures that at most $n - 1$ processes are in CODE SECTION P at any time.

### Solution
*Real PYQ: GATE CSE 2020, Q34.*

This is a **barrier**: everybody waits at a door until the last one arrives.

1. Each process finishes P and adds 1 to `count` (`a` protects the counter).
2. It then stops at `wait(b)`, because `b` starts at 0.
3. Only the $n$-th process sees `count == n` and does `signal(b)`.
4. One process passes `wait(b)` and immediately does `signal(b)`, letting the next one pass, and so on.

So nobody enters Q until all $n$ have finished P.

- **(B)** Once the door opens, any number can be in Q together.
- **(C), (D)** There is no semaphore before P, so all $n$ can be in P at once.

## Q12
type: NAT
marks: 2
subject: os
topic: cpu-scheduling
answer: 7
difficulty: medium

Four processes run on one CPU under **preemptive priority scheduling**. A smaller number means a **higher** priority. Ignore context-switch time.

| Process | Arrival (ms) | CPU burst (ms) | Priority |
|---|---|---|---|
| $P_1$ | 0 | 5 | 3 |
| $P_2$ | 1 | 3 | 1 |
| $P_3$ | 2 | 4 | 4 |
| $P_4$ | 3 | 2 | 2 |

The average **turnaround time** (in ms) is ________.

### Solution
Gantt chart:

| 0–1 | 1–4 | 4–6 | 6–10 | 10–14 |
|---|---|---|---|---|
| $P_1$ | $P_2$ | $P_4$ | $P_1$ | $P_3$ |

- At 1, $P_2$ (priority 1) takes the CPU from $P_1$.
- At 4, the ready ones are $P_1$ (3), $P_3$ (4) and $P_4$ (2), so $P_4$ runs, then $P_1$, then $P_3$.

Turnaround = completion − arrival: $P_1 = 10$, $P_2 = 4 - 1 = 3$, $P_3 = 14 - 2 = 12$, $P_4 = 6 - 3 = 3$.

Average $= (10 + 3 + 12 + 3)/4 = 28/4 = \mathbf{7}$.

**Trap:** 3.5 is the average *waiting* time.

## Q13
type: MCQ
marks: 2
subject: dbms
topic: sql
answer: B
difficulty: medium
pyq: 2021s2-31

The relation scheme given below is used to store information about the employees of a company, where `empId` is the key and `deptId` indicates the department to which the employee is assigned. Each employee is assigned to exactly one department.

`emp(empId, name, gender, salary, deptId)`

Consider the following SQL query:

```sql
select deptId, count(*)
from emp
where gender = "female" and salary > (select avg(salary) from emp)
group by deptId;
```

The above query gives, for each department in the company, the number of female employees whose salary is greater than the average salary of

(A) employees in the department
(B) employees in the company
(C) female employees in the department
(D) female employees in the company

### Solution
*Real PYQ: GATE CSE 2021 Set 2, Q31.*

Read the **inner** query alone: `select avg(salary) from emp`. It has no `where` and no link to the outer row, so it is the average over **all employees of the company**. That is (B).

- **(A)** would need the inner query to be limited to the outer row's department.
- **(C), (D)** would need `gender = "female"` **inside** the inner query. The one outside only chooses who is counted.

## Q14
type: MSQ
marks: 2
subject: dbms
topic: transactions-concurrency-control
answer: A, C
difficulty: medium

Consider the following schedule of three transactions, where $r_i$, $w_i$ and $c_i$ are a read, a write and the commit of $T_i$:

$$r_1(A);\; w_2(A);\; w_1(B);\; r_3(B);\; w_3(C);\; r_2(C);\; c_1;\; c_3;\; c_2$$

Which of the following is/are **TRUE**?

(A) The schedule is conflict serializable.
(B) The schedule is conflict equivalent to the serial order $T_1, T_2, T_3$.
(C) The schedule is recoverable.
(D) The schedule avoids cascading aborts (it is cascadeless).

### Solution
**Conflicts, item by item:**

- $A$: $r_1$ before $w_2$ gives $T_1 \to T_2$.
- $B$: $w_1$ before $r_3$ gives $T_1 \to T_3$.
- $C$: $w_3$ before $r_2$ gives $T_3 \to T_2$.

No cycle, and the only possible order is $T_1, T_3, T_2$.

- **(A) TRUE:** the graph has no cycle.
- **(B) FALSE:** $T_3$ must come **before** $T_2$.
- **(C) TRUE:** $T_3$ reads $B$ from $T_1$, and $c_1$ comes before $c_3$. $T_2$ reads $C$ from $T_3$, and $c_3$ comes before $c_2$. Every reader commits after the writer it read from.
- **(D) FALSE:** $r_3(B)$ reads $T_1$'s write **before** $T_1$ commits.

## Q15
type: MCQ
marks: 2
subject: toc
topic: turing-machines-undecidability
answer: A
difficulty: easy
pyq: 2014s3-35

Which one of the following problems is undecidable?

(A) Deciding if a given context-free grammar is ambiguous.
(B) Deciding if a given string is generated by a given context-free grammar.
(C) Deciding if the language generated by a given context-free grammar is empty.
(D) Deciding if the language generated by a given context-free grammar is finite.

### Solution
*Real PYQ: GATE CSE 2014 Set 3, Q35.*

For context-free grammars, only three common questions are **decidable**: membership (CYK algorithm), emptiness (which variables can produce a terminal string) and finiteness (look for a useful cycle). Those are (B), (C) and (D).

Ambiguity, equality, "is it $\Sigma^*$" and "is the intersection empty" are all **undecidable**. So the answer is **(A)**.

## Q16
type: MSQ
marks: 2
subject: toc
topic: context-free-languages
answer: A, C
difficulty: medium

Which of the following languages is/are **context-free**?

(A) $\{a^i b^j c^k \mid i = j + k,\; i, j, k \ge 0\}$
(B) $\{a^n b^n a^n \mid n \ge 0\}$
(C) $\{a^m b^n c^n d^m \mid m, n \ge 0\}$
(D) $\{a^m b^n c^m d^n \mid m, n \ge 0\}$

### Solution
Think of **one stack**: last in, first out.

- **(A) context-free:** push every $a$, then pop one for each $b$ and one for each $c$. Empty at the end means $i = j + k$.
- **(B) not:** matching the $b$s uses up the stack, and nothing is left to check the last $a$s.
- **(C) context-free:** push the $a$s, push the $b$s, pop $b$s for $c$s, then pop $a$s for $d$s. The pairs are **nested**.
- **(D) not:** when the $c$s come, the $b$s sit on top of the $a$s. The pairs **cross**, and one stack can't do that.

**Rule of thumb:** nested pairs are fine, crossing pairs are not.

## Q17
type: NAT
marks: 2
subject: compiler-design
topic: code-optimization
answer: 6
difficulty: medium
pyq: 2021s1-50

Consider the following code segment:

```
a = b + c;
e = a + 1;
d = b + c;
f = d + 1;
g = e + f;
```

In a compiler, this code segment is represented internally as a directed acyclic graph (DAG). The number of nodes in the DAG is ________.

### Solution
*Real PYQ: GATE CSE 2021 Set 1, Q50.*

Build it line by line, making a node only when it doesn't exist yet:

1. `a = b + c`: leaves `b`, `c` and a `+` node → **3** nodes. Label the `+` with `a`.
2. `e = a + 1`: leaf `1` and a new `+` → **5** nodes. Label it `e`.
3. `d = b + c`: that node already exists. Just add the label `d`.
4. `f = d + 1`: `d` is the same node as `a`, so this is the same node as `e`. Add the label `f`.
5. `g = e + f`: a new `+` whose two children are the same node → **6** nodes.

**Trap:** making new nodes for lines 3 and 4 gives 8.

## Q18
type: NAT
marks: 2
subject: compiler-design
topic: syntax-directed-translation
answer: 9
difficulty: medium

Consider the following syntax-directed definition, where `num.lex` is the value of the number:

| Production | Semantic rule |
|---|---|
| $E \to T \;@\; E_1$ | $E.val = T.val - E_1.val$ |
| $E \to T$ | $E.val = T.val$ |
| $T \to T_1 \;\&\; F$ | $T.val = T_1.val \times F.val + 1$ |
| $T \to F$ | $T.val = F.val$ |
| $F \to \text{num}$ | $F.val = \text{num}.lex$ |

The value of $E.val$ at the root for the input `12 @ 2 & 3 @ 4` is ________.

### Solution
First read the **grammar**, not the usual meaning of the symbols:

- `&` is produced lower down (from $T$), so it binds **tighter** than `@`.
- In $E \to T @ E_1$ the recursion is on the right, so `@` groups from the **right**.

So the input means `12 @ ((2 & 3) @ 4)`.

1. $2 \;\&\; 3 = 2 \times 3 + 1 = 7$
2. $7 \;@\; 4 = 7 - 4 = 3$
3. $12 \;@\; 3 = 12 - 3 = \mathbf{9}$

**Trap:** going left to right gives $(12 - 7) - 4 = 1$.

## Q19
type: NAT
marks: 2
subject: programming-ds
topic: arrays-and-pointers
answer: 19
difficulty: medium
pyq: 2008-60

What is printed by the following C program?

```c
int f(int x, int *py, int **ppz)
{
    int y, z;
    **ppz += 1; z = **ppz;
    *py += 2; y = *py;
    x += 3;
    return x + y + z;
}
void main()
{
    int c, *b, **a;
    c = 4; b = &c; a = &b;
    printf("%d", f(c, b, a));
}
```

### Solution
*Real PYQ: GATE CSE 2008, Q60 (asked there with options).*

`x` is a **copy** of `c`. Both `*py` and `**ppz` are `c` itself.

1. `**ppz += 1`: `c` becomes 5, so `z = 5`.
2. `*py += 2`: `c` becomes 7, so `y = 7`.
3. `x += 3`: the copy was 4, so `x = 7`. `c` is not touched.

Return $7 + 7 + 5 = \mathbf{19}$.

**Trap:** using the changed `c` for `x`. The copy was made at the call, when `c` was 4.

## Q20
type: NAT
marks: 2
subject: programming-ds
topic: arrays-and-pointers
answer: 23
difficulty: medium

What is the integer printed by the following C program?

```c
#include <stdio.h>
int main(void) {
    int a[] = {4, 1, 7, 2, 9, 3};
    int *p = a, *q = a + 5;
    int s = 0;
    while (p < q) {
        if (*p < *q)
            s += *q - *p++;
        else
            s += *p - *q--;
    }
    printf("%d", s);
    return 0;
}
```

### Solution
`*p++` means: use the value at `p`, **then** move `p` one step right. `*q--` is the same, moving `q` left.

| `*p` | `*q` | added | `s` | who moves |
|---|---|---|---|---|
| 4 | 3 | 4 − 3 = 1 | 1 | `q` left, to 9 |
| 4 | 9 | 5 | 6 | `p` right |
| 1 | 9 | 8 | 14 | `p` right |
| 7 | 9 | 2 | 16 | `p` right |
| 2 | 9 | 7 | 23 | `p` right, to 9 |

Now `p == q`, so the loop stops. Printed: **23**.
