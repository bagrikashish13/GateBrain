---
title: C Programming · Compilation, Storage, Functions, Recursion & Pointers
duration: 80
created: 2026-12-19
description: 30 GATE-level C Programming questions (15×1-mark + 15×2-mark = 45 marks; 18 MCQ, 3 MSQ, 9 NAT; 12 easy, 12 medium, 6 hard) covering Compilation, Storage Classes, Functions, Recursion, and Pointers.
---

## Q1
type: MCQ
marks: 1
subject: programming-ds
topic: structures-and-memory
syllabus: P12.9
answer: C
difficulty: easy

Consider the following C program:

```c
#include <stdio.h>
#define HALF(x) x / 2
#define ADD 2 + 3

int main(void) {
    int a = 30 / ADD;
    int b = 4 * HALF(6 + 4);
    printf("%d %d", a, b);
    return 0;
}
```

What is the output printed by the program?

(A) `6 20`
(B) `6 26`
(C) `18 26`
(D) `18 20`

### Solution
The C preprocessor performs direct textual substitution without inserting parentheses:
1. `30 / ADD` expands to `30 / 2 + 3`. Since `/` has higher precedence than `+`, this evaluates as `(30 / 2) + 3 = 15 + 3 = 18`.
2. `4 * HALF(6 + 4)` expands to `4 * 6 + 4 / 2`. Since `*` and `/` have higher precedence than `+`, this evaluates as `(4 * 6) + (4 / 2) = 24 + 2 = 26`.
- Options (A), (B), and (D) correspond to assuming `ADD` or `HALF(x)` (or its argument `x`) is implicitly parenthesized.

Hence, (C) is correct.

## Q2
type: MCQ
marks: 1
subject: programming-ds
topic: structures-and-memory
syllabus: P12.12
answer: B
difficulty: easy

Consider the following C program using preprocessor directives:

```c
#include <stdio.h>
#define MODE 2
#define DEBUG
#undef DEBUG

int main(void) {
    int val = 10;
#ifdef DEBUG
    val += 5;
#endif
#if MODE == 1
    val *= 2;
#elif MODE == 2
    val += 20;
#else
    val -= 3;
#endif
    printf("%d", val);
    return 0;
}
```

What is the output printed upon execution?

(A) `35`
(B) `30`
(C) `20`
(D) `7`

### Solution
During preprocessing:
1. `DEBUG` is defined and immediately undefined by `#undef DEBUG`. Therefore, `#ifdef DEBUG` evaluates to false and `val += 5;` is excluded from the compiled code.
2. `MODE` is defined as `2`. The `#if MODE == 1` branch is false, `#elif MODE == 2` is true, and `val += 20;` is compiled (`#else` is skipped).
3. At runtime, `val` starts at `10` and becomes `10 + 20 = 30`.
- (A) occurs if `#undef DEBUG` is ignored (`35`).
- (C) occurs if `#if MODE == 1` were taken (`10 * 2 = 20`).
- (D) occurs if `#else` were taken (`10 - 3 = 7`).

Hence, (B) is correct.

## Q3
type: MSQ
marks: 1
subject: programming-ds
topic: types-and-operators
syllabus: P03.16
answer: A, B, D
difficulty: easy

Which of the following statements regarding C compilation and compile-time evaluation is/are **TRUE**?

(A) The C preprocessor handles `#include` file inclusion and `#define` macro expansion before syntax analysis (parsing).
(B) In `int x = 5; int y = sizeof(x++);`, the expression `x++` is not evaluated at runtime, so `x` remains `5`.
(C) During macro expansion, the C preprocessor checks type compatibility of macro arguments against parameter types.
(D) For `int arr[5];`, `sizeof(arr)` is computed at compile time using the array type `int[5]` rather than decaying `arr` to `int *`.

### Solution
- **(A) TRUE:** Preprocessing is an early translation phase that expands `#include` and `#define` directives into token streams before the parser builds the syntax tree.
- **(B) TRUE:** `sizeof` yields the size of its operand's type at compile time without evaluating the operand (except for C99 variable-length arrays, which is not the case here). Thus `x++` is never executed and `x` stays `5`.
- **(C) FALSE:** Macros have no parameter types; the preprocessor performs purely lexical/textual substitution with zero type checking.
- **(D) TRUE:** An array name does not decay to a pointer when it is the operand of `sizeof` (or `&`), so `sizeof(arr)` equals `5 * sizeof(int)`.

Hence, (A), (B), and (D) are correct.

## Q4
type: MCQ
marks: 1
subject: programming-ds
topic: structures-and-memory
syllabus: P12.13
answer: B
difficulty: medium

Consider the following C declarations and four statements:

```c
int a = 10, b = 20;
const int *p = &a;
int * const q = &a;
```

Statements:
I. `*p = 30;`
II. `p = &b;`
III. `*q = 30;`
IV. `q = &b;`

Which of the statements will compile **WITHOUT** any error?

(A) I and IV only
(B) II and III only
(C) I and III only
(D) II and IV only

### Solution
Read pointer declarations right-to-left:
- `const int *p`: `p` is a mutable pointer to a `const int`.
  - Modifying the pointee through `p` (`*p = 30;` in I) is a **compile-time error**.
  - Reassigning `p` itself (`p = &b;` in II) is **valid**.
- `int * const q`: `q` is a `const` pointer to a mutable `int`.
  - Modifying the pointee through `q` (`*q = 30;` in III) is **valid**.
  - Reassigning `q` itself (`q = &b;` in IV) is a **compile-time error**.

Thus, only II and III compile without error.
Hence, (B) is correct.

## Q5
type: MCQ
marks: 2
subject: programming-ds
topic: arrays-and-pointers
syllabus: P07.15
answer: C
difficulty: medium

Assume the following declarations in a C program:

```c
int a[5] = {1, 2, 3, 4, 5};
int *p = a;
int (*q)[5] = &a;
```

Consider the following four assignment statements:
I. `a = p;`
II. `p = a + 2;`
III. `*q = p;`
IV. `(*q)[3] = 9;`

Which of these statements will compile **WITHOUT** any error?

(A) I, II, and IV only
(B) II, III, and IV only
(C) II and IV only
(D) IV only

### Solution
- **I. `a = p;` (Error):** `a` is an array of 5 integers (`int [5]`), which is a non-modifiable lvalue and cannot appear on the left-hand side of `=`.
- **II. `p = a + 2;` (Valid):** `a` decays to `int *`, so `a + 2` has type `int *`, matching the modifiable pointer variable `p`.
- **III. `*q = p;` (Error):** Since `q` has type `int (*)[5]`, dereferencing it gives `*q` of type `int [5]` (the whole array `a`), which is also a non-modifiable lvalue.
- **IV. `(*q)[3] = 9;` (Valid):** `(*q)[3]` accesses `a[3]`, which is a modifiable `int` lvalue.

Therefore, only II and IV compile without error.
Hence, (C) is correct.

## Q6
type: MCQ
marks: 2
subject: programming-ds
topic: structures-and-memory
syllabus: P12.11
answer: A
difficulty: hard
pyq: 2003-89

Consider the following C program:

```c
#include <stdio.h>
#define STEP(a, b) ((a) > (b) ? (a)++ : (b)++)

int x = 3;

void g(int *p) {
    int x = 10;
    *p = STEP(x, *p);
    printf("%d %d ", x, *p);
}

int main(void) {
    int y = 7;
    g(&y);
    printf("%d %d", x, y);
    return 0;
}
```

What is the output printed by the program?

(A) `11 10 3 10`
(B) `11 10 10 10`
(C) `10 10 3 10`
(D) `11 8 3 8`

### Solution
1. In `main`, global `x = 3` and local `y = 7`. `g(&y)` is called, so inside `g`, `p` points to `main`'s `y` (`*p == 7`).
2. Inside `g`, the local declaration `int x = 10;` shadows global `x`.
3. `STEP(x, *p)` expands textually to:
   `((x) > (*p) ? (x)++ : (*p)++)`
4. Evaluating the condition: `x > *p` is `10 > 7`, which is true.
5. In the ternary operator `?:`, only the selected branch executes:
   - `(x)++` returns `10` and post-increments `g`'s local `x` to `11`.
   - `(*p)++` is **not** evaluated.
   - `*p = 10` assigns `10` to `main`'s `y`.
6. `printf("%d %d ", x, *p);` inside `g` prints `11 10 `.
7. Returning to `main`, `x` refers to global `x = 3` and `y` is `10`, so `printf("%d %d", x, y);` prints `3 10`.
- (B) mistakenly thinks global `x` was modified to `10`.
- (C) misses the post-increment of local `x` from `10` to `11`.
- (D) mistakenly evaluates the false branch `(*p)++` or adds `1` to `y`.

Hence, (A) is correct.

## Q7
type: MCQ
marks: 1
subject: programming-ds
topic: functions-and-recursion
syllabus: P05.12
answer: D
difficulty: easy

Consider the following C program:

```c
#include <stdio.h>

int bump(int k) {
    static int s = 2;
    int a = 1;
    s += k;
    a += k;
    return s + a;
}

int main(void) {
    int i, sum = 0;
    for (i = 1; i <= 3; i++)
        sum += bump(i);
    printf("%d", sum);
    return 0;
}
```

What is the output printed by the program?

(A) `15`
(B) `18`
(C) `21`
(D) `25`

### Solution
`s` is a `static` local variable initialized once to `2` and persists across calls, while `a` is an automatic local variable re-initialized to `1` on every call:
- Call 1 (`k = 1`): `s = 2 + 1 = 3`, `a = 1 + 1 = 2`, returns `3 + 2 = 5`. `sum = 5`.
- Call 2 (`k = 2`): `s = 3 + 2 = 5`, `a = 1 + 2 = 3`, returns `5 + 3 = 8`. `sum = 5 + 8 = 13`.
- Call 3 (`k = 3`): `s = 5 + 3 = 8`, `a = 1 + 3 = 4`, returns `8 + 4 = 12`. `sum = 13 + 12 = 25`.
- Option (A) comes from resetting `s` to `2` on every call ($5 + 7 + 9$? Actually $5 + 7 + 9 = 21$, (C)); (B) from keeping `a` static too? No, `21` is if `s` is automatic (`5+7+9`).

Hence, (D) is correct.

## Q8
type: MSQ
marks: 1
subject: programming-ds
topic: functions-and-recursion
syllabus: P05.13
answer: A, B, C
difficulty: easy

Which of the following statements about C storage classes is/are **TRUE**?

(A) Applying the address-of operator `&` to a variable declared with the `register` storage class causes a compilation error.
(B) A global variable declared with `static` at file scope has internal linkage and cannot be accessed via `extern` from another source file.
(C) An uninitialized `static` local variable is automatically initialized to zero (`0`), whereas an uninitialized `auto` local variable holds an indeterminate value.
(D) Writing `extern int count;` inside a function allocates new storage for `count` on the runtime stack frame of that function.

### Solution
- **(A) TRUE:** In C, `register` hints that the variable may live in a CPU register without a memory address, so the standard forbids taking `&` of a `register` variable.
- **(B) TRUE:** At file scope, `static` restricts linkage to the current translation unit (internal linkage).
- **(C) TRUE:** Variables with static storage duration (globals and `static` locals) are zero-initialized before `main` starts; automatic locals contain garbage unless explicitly initialized.
- **(D) FALSE:** `extern int count;` is a non-defining declaration referring to an externally defined variable in static storage (data/BSS segment); it does not allocate stack storage.

Hence, (A), (B), and (C) are correct.

## Q9
type: NAT
marks: 1
subject: programming-ds
topic: functions-and-recursion
syllabus: P05.14
answer: 12
difficulty: medium

Consider the following C program:

```c
#include <stdio.h>

int gen(void) {
    static int v = 15;
    v -= 2;
    return v;
}

int main(void) {
    int total = 0;
    for (gen(); gen() > 0; gen())
        total += gen();
    printf("%d", total);
    return 0;
}
```

What is the integer value printed by the program?

### Solution
Every call to `gen()` decrements `static int v` by `2` and returns the updated value:
1. Loop initialization `gen()`: `v` becomes $15 - 2 = 13$ (return value discarded).
2. Condition check 1 `gen() > 0`: `v` becomes $13 - 2 = 11$ ($11 > 0$ is true).
3. Body 1 `total += gen()`: `v` becomes $11 - 2 = 9$, so `total = 9`.
4. Update 1 `gen()`: `v` becomes $9 - 2 = 7$.
5. Condition check 2 `gen() > 0`: `v` becomes $7 - 2 = 5$ ($5 > 0$ is true).
6. Body 2 `total += gen()`: `v` becomes $5 - 2 = 3$, so `total = 9 + 3 = 12`.
7. Update 2 `gen()`: `v` becomes $3 - 2 = 1$.
8. Condition check 3 `gen() > 0`: `v` becomes $1 - 2 = -1$ ($-1 > 0$ is false), loop terminates.

The value printed is `12`.

## Q10
type: MCQ
marks: 1
subject: programming-ds
topic: structures-and-memory
syllabus: P05.16
answer: C
difficulty: easy

Consider the following C code fragment:

```c
int g_init = 42;
int g_zero;

void f(int n) {
    static int s_zero;
    int arr[10];
}
```

In a standard C process memory layout, in which segments are `g_init`, `s_zero`, and `arr` stored, respectively?

(A) Initialized data segment, Stack, Stack
(B) Uninitialized data (BSS) segment, Data segment, Heap
(C) Initialized data segment, Uninitialized data (BSS) segment, Stack
(D) Stack, Uninitialized data (BSS) segment, Heap

### Solution
- `g_init = 42` is a non-zero initialized global variable, stored in the **Initialized data segment**.
- `s_zero` is an uninitialized (zero-initialized) `static` variable, stored in the **Uninitialized data (BSS) segment** (along with `g_zero`).
- `arr` is an automatic local array inside `f`, allocated in `f`'s activation record on the **Stack**.
- Options (A), (B), and (D) misplace `s_zero` or `arr` into the stack or heap.

Hence, (C) is correct.

## Q11
type: NAT
marks: 2
subject: programming-ds
topic: functions-and-recursion
syllabus: P05.15
answer: 7
difficulty: medium

Consider the following C program:

```c
#include <stdio.h>

int odd_parity(int n) {
    static int acc = 0;
    int c = 0;
    while (n > 0) {
        if (n & 1) c++;
        n >>= 1;
    }
    if (c % 2 == 1) acc += c;
    return acc;
}

int main(void) {
    int ans = 0;
    for (int i = 3; i <= 7; i++)
        ans += odd_parity(i);
    printf("%d", ans);
    return 0;
}
```

What is the integer value printed by the program?

### Solution
`odd_parity(n)` counts the number of `1`-bits `c` in `n`. Only when `c` is odd does it add `c` to the persistent `static` variable `acc`; in all cases it returns `acc`:
- `i = 3` ($011_2$): `c = 2` (even) $\implies$ `acc = 0`, returns `0`, `ans = 0`.
- `i = 4` ($100_2$): `c = 1` (odd) $\implies$ `acc = 0 + 1 = 1`, returns `1`, `ans = 1`.
- `i = 5` ($101_2$): `c = 2` (even) $\implies$ `acc = 1`, returns `1`, `ans = 2`.
- `i = 6` ($110_2$): `c = 2` (even) $\implies$ `acc = 1`, returns `1`, `ans = 3`.
- `i = 7` ($111_2$): `c = 3` (odd) $\implies$ `acc = 1 + 3 = 4`, returns `4`, `ans = 7`.

The value printed is `7`.

## Q12
type: NAT
marks: 2
subject: programming-ds
topic: functions-and-recursion
syllabus: P05.14
answer: 40
difficulty: hard
pyq: 2015s3-54

Consider the following C program:

```c
#include <stdio.h>

int p = 5;

int h1(int x) {
    static int p = 4;
    p += x;
    return p;
}

int h2(void) {
    p *= 2;
    {
        int p = 100;
        p += 1;
    }
    return p;
}

int h3(int p) {
    p += 10;
    return p;
}

int main(void) {
    int p = 2;
    int a = h1(3);
    int b = h2();
    int c = h3(p);
    int d = h1(2);
    printf("%d", p + a + b + c + d);
    return 0;
}
```

What is the integer value printed by the program?

### Solution
Track each distinct variable named `p`:
1. In `main`, local `p = 2` shadows global `p = 5`.
2. `a = h1(3)`: `h1` has its own `static int p = 4`. It updates `p` to `4 + 3 = 7` and returns `7`. So `a = 7`.
3. `b = h2()`: `p *= 2` modifies global `p` from `5` to `10`. The inner block `{ int p = 100; p += 1; }` modifies a block-local `p` that goes out of scope at `}`. `return p;` returns global `p = 10`. So `b = 10`.
4. `c = h3(p)`: receives `main`'s `p = 2` by value into parameter `p`, adds `10`, and returns `12`. So `c = 12`.
5. `d = h1(2)`: `h1`'s `static int p` retains `7`, updates to `7 + 2 = 9`, and returns `9`. So `d = 9`.
6. Total: `p + a + b + c + d = 2 + 7 + 10 + 12 + 9 = 40`.

The value printed is `40`.

## Q13
type: NAT
marks: 1
subject: programming-ds
topic: functions-and-recursion
syllabus: P05.2
answer: 24
difficulty: easy

Consider the following C program:

```c
#include <stdio.h>

int reduce(int n) {
    int res = 0;
    while (n > 0) {
        if (n % 2 == 0)
            res += n / 2;
        else
            res += 1;
        n /= 2;
    }
    return res;
}

int main(void) {
    int x = 14;
    printf("%d", reduce(x) + x);
    return 0;
}
```

What is the integer value printed by the program?

### Solution
1. Inside `reduce(14)`:
   - Iteration 1 (`n = 14`, even): `res = 0 + 7 = 7`, `n = 7`.
   - Iteration 2 (`n = 7`, odd): `res = 7 + 1 = 8`, `n = 3`.
   - Iteration 3 (`n = 3`, odd): `res = 8 + 1 = 9`, `n = 1`.
   - Iteration 4 (`n = 1`, odd): `res = 9 + 1 = 10`, `n = 0`.
   - Returns `10`.
2. Because C passes arguments by value, `x` in `main` remains `14`.
3. `reduce(x) + x = 10 + 14 = 24`.

The value printed is `24`.

## Q14
type: MCQ
marks: 1
subject: programming-ds
topic: arrays-and-pointers
syllabus: P06.10
answer: A
difficulty: easy

Consider the following C program:

```c
#include <stdio.h>

void modify(int *p, int *q) {
    *p = *p + *q;
    p = q;
    *p = *p + 5;
}

int main(void) {
    int a = 10, b = 20;
    modify(&a, &b);
    printf("%d %d", a, b);
    return 0;
}
```

What is the output printed by the program?

(A) `30 25`
(B) `35 20`
(C) `30 20`
(D) `10 25`

### Solution
`modify(&a, &b)` initializes local pointers `p = &a` and `q = &b`:
1. `*p = *p + *q;` modifies `a` to `10 + 20 = 30`.
2. `p = q;` reassigns the local pointer `p` so it now points to `b` (`&b`).
3. `*p = *p + 5;` modifies `b` (since `p` now points to `b`) to `20 + 5 = 25`.
- (B) assumes `p = q` had no effect so `*p += 5` modified `a` (`35 20`).
- (C) ignores the final `*p = *p + 5`.
- (D) ignores the first `*p = *p + *q`.

Hence, (A) is correct.

## Q15
type: MCQ
marks: 2
subject: programming-ds
topic: functions-and-recursion
syllabus: P05.7
answer: B
difficulty: medium

Consider the following C program:

```c
#include <stdio.h>

int f1(int x) {
    printf("%d ", x);
    return x + 1;
}

int f2(int y) {
    printf("%d ", y);
    return y * 2;
}

void combine(int a, int b) {
    printf("%d %d", a, b);
}

int main(void) {
    combine(f1(3), f2(5));
    return 0;
}
```

Assume that arguments in a function call are evaluated from **right to left**. What is the output printed by the program?

(A) `3 5 4 10`
(B) `5 3 4 10`
(C) `5 3 10 4`
(D) `4 10 5 3`

### Solution
With right-to-left argument evaluation in `combine(f1(3), f2(5))`:
1. The rightmost argument `f2(5)` is evaluated first: it prints `5 ` and returns `5 * 2 = 10` for parameter `b`.
2. The leftmost argument `f1(3)` is evaluated next: it prints `3 ` and returns `3 + 1 = 4` for parameter `a`.
3. Now `combine(4, 10)` executes: `a` is `4` and `b` is `10`, so `printf("%d %d", a, b)` prints `4 10`.
- Total output: `5 3 4 10`.
- (A) corresponds to left-to-right evaluation.
- (C) swaps `a` and `b` inside `combine`.
- (D) reverses the evaluation order of `combine` and its arguments.

Hence, (B) is correct.

## Q16
type: MCQ
marks: 2
subject: programming-ds
topic: arrays-and-pointers
syllabus: P07.12
answer: A
difficulty: medium

Consider the following C program:

```c
#include <stdio.h>

int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }

int apply(int (*op)(int, int), int x, int y) {
    return op(x, y) + op(y, x);
}

int main(void) {
    int (*fp[2])(int, int) = {add, mul};
    int res = apply(fp[1], 3, 4) - apply(fp[0], 2, 5);
    printf("%d", res);
    return 0;
}
```

What is the output printed by the program?

(A) `10`
(B) `14`
(C) `24`
(D) Compilation error

### Solution
`int (*fp[2])(int, int)` declares an array of 2 pointers to functions taking `(int, int)` and returning `int`, with `fp[0] = add` and `fp[1] = mul`:
1. `apply(fp[1], 3, 4)` calls `mul(3, 4) + mul(4, 3) = 12 + 12 = 24`.
2. `apply(fp[0], 2, 5)` calls `add(2, 5) + add(5, 2) = 7 + 7 = 14`.
3. `res = 24 - 14 = 10`.
- (B) and (C) are intermediate values from the two `apply` calls.
- (D) is wrong because `fp` and `apply` have matching function pointer types.

Hence, (A) is correct.

## Q17
type: MCQ
marks: 2
subject: programming-ds
topic: functions-and-recursion
syllabus: P10.4
answer: C
difficulty: medium

Consider the following program in a C-like language with static scoping:

```c
int x = 5;

void foo(int a, int b) {
    a = a + 3;
    b = b + x;
    x = a + b;
}

int main() {
    int y = 4;
    foo(x, y);
    printf("%d %d", x, y);
    return 0;
}
```

What will be printed by `main` if parameters are passed by **reference**, and if parameters are passed by **value-result** (with copy-back performed in left-to-right parameter order `a`, then `b`), respectively?

(A) `20 12` and `17 9`
(B) `17 9` and `8 9`
(C) `20 12` and `8 9`
(D) `20 9` and `8 12`

### Solution
1. **Call-by-reference:** `a` aliases global `x` (`5`), and `b` aliases `main`'s `y` (`4`):
   - `a = a + 3;` $\implies$ `x` (and `a`) becomes `8`.
   - `b = b + x;` $\implies$ `y` (and `b`) becomes `4 + 8 = 12`.
   - `x = a + b;` $\implies$ `x` becomes `8 + 12 = 20`.
   - Output: `20 12`.
2. **Call-by-value-result:**
   - Copy-in on call: local `a = 5`, local `b = 4`.
   - `a = 5 + 3 = 8`.
   - `b = 4 + x = 4 + 5 = 9` (global `x` is still `5`).
   - `x = a + b = 8 + 9 = 17` (modifies global `x`).
   - Copy-back on return: `a` (`8`) is copied back to `x` (overwriting `17` with `8`), and `b` (`9`) is copied back to `y`.
   - Output: `8 9`.
- (A) forgets the copy-back of `a` overwriting `x = 17`.
- (B) and (D) mix up the results of the two passing mechanisms.

Hence, (C) is correct.

## Q18
type: MCQ
marks: 2
subject: programming-ds
topic: functions-and-recursion
syllabus: P10.6
answer: A
difficulty: hard
pyq: 2016s1-36

Consider the following program written in a C-like block-structured language:

```c
int k = 4;

void p(int z) {
    k = k + z;
    printf("%d ", k);
}

void q(int x) {
    int k = 2;
    p(x + k);
    printf("%d ", k);
}

int main() {
    q(k);
    printf("%d", k);
    return 0;
}
```

What is the output printed under **Static (Lexical) Scoping** and under **Dynamic Scoping**, respectively?

(A) `10 2 10` and `8 8 4`
(B) `10 10 10` and `8 2 4`
(C) `10 2 4` and `8 8 10`
(D) `8 8 4` and `10 2 10`

### Solution
1. **Static (Lexical) Scoping:** Free variable `k` inside `p` resolves to global `k` (where `p` is defined):
   - `main` passes global `k = 4` to `q(4)`.
   - `q` has local `k = 2` and calls `p(4 + 2) = p(6)`.
   - `p(6)` adds `6` to global `k`: global `k` becomes `4 + 6 = 10`, prints `10 `.
   - `q` prints its own local `k = 2`: prints `2 `.
   - `main` prints global `k = 10`: prints `10`.
   - Output: `10 2 10`.
2. **Dynamic Scoping:** Free variable `k` inside `p` resolves to the most recently active caller frame containing `k`, which is `q`:
   - `main` passes global `k = 4` to `q(4)`.
   - `q` has local `k = 2` and calls `p(6)`.
   - `p(6)` modifies `q`'s local `k` to `2 + 6 = 8`, prints `8 `.
   - `q` prints its updated local `k = 8`: prints `8 `.
   - `main` prints global `k`, which remained `4`: prints `4`.
   - Output: `8 8 4`.

Hence, (A) is correct.

## Q19
type: MCQ
marks: 1
subject: programming-ds
topic: functions-and-recursion
syllabus: P09.3
answer: A
difficulty: easy

Consider the following recursive C program:

```c
#include <stdio.h>

void print_pattern(int n) {
    if (n <= 0) return;
    printf("%d", n % 2);
    print_pattern(n / 2);
    printf("%d", n);
}

int main(void) {
    print_pattern(6);
    return 0;
}
```

What is the output printed by the program?

(A) `011136`
(B) `110136`
(C) `011631`
(D) `110631`

### Solution
Trace the winding (pre-call) and unwinding (post-call) prints:
- `print_pattern(6)`: prints `6 % 2 = 0`, calls `print_pattern(3)`, later prints `6`.
- `print_pattern(3)`: prints `3 % 2 = 1`, calls `print_pattern(1)`, later prints `3`.
- `print_pattern(1)`: prints `1 % 2 = 1`, calls `print_pattern(0)`, later prints `1`.
- `print_pattern(0)`: returns immediately.
Unwinding prints `1`, then `3`, then `6`.
Concatenated output: `011136`.
- (B), (C), and (D) reverse either the pre-call digits or the post-call unwinding order.

Hence, (A) is correct.

## Q20
type: NAT
marks: 1
subject: programming-ds
topic: functions-and-recursion
syllabus: P09.5
answer: 27
difficulty: easy

Consider the following recursive C program:

```c
#include <stdio.h>

int rec(int n) {
    if (n <= 1) return 1;
    if (n % 2 == 0) return 2 * rec(n - 1) + 1;
    return rec(n - 1) + rec(n - 2);
}

int main(void) {
    printf("%d", rec(6));
    return 0;
}
```

What is the integer value printed by the program?

### Solution
Compute `rec(n)` bottom-up:
- `rec(0) = 1`
- `rec(1) = 1`
- `rec(2)` (even): $2 \cdot \text{rec}(1) + 1 = 2(1) + 1 = 3$
- `rec(3)` (odd): $\text{rec}(2) + \text{rec}(1) = 3 + 1 = 4$
- `rec(4)` (even): $2 \cdot \text{rec}(3) + 1 = 2(4) + 1 = 9$
- `rec(5)` (odd): $\text{rec}(4) + \text{rec}(3) = 9 + 4 = 13$
- `rec(6)` (even): $2 \cdot \text{rec}(5) + 1 = 2(13) + 1 = 27$

The value printed is `27`.

## Q21
type: NAT
marks: 2
subject: programming-ds
topic: functions-and-recursion
syllabus: P09.10
answer: 32
difficulty: medium

Consider the following C program:

```c
#include <stdio.h>

int stars = 0;

void f(int n) {
    if (n <= 0) return;
    for (int i = 0; i < n; i++)
        stars++;
    f(n / 2);
    f(n / 2);
}

int main(void) {
    f(8);
    printf("%d", stars);
    return 0;
}
```

What is the integer value printed by the program?

### Solution
Let $S(n)$ be the increment added to `stars` by `f(n)`:
- $S(0) = 0$
- $S(1) = 1 + 2 S(0) = 1$
- $S(2) = 2 + 2 S(1) = 2 + 2(1) = 4$
- $S(4) = 4 + 2 S(2) = 4 + 2(4) = 12$
- $S(8) = 8 + 2 S(4) = 8 + 2(12) = 32$

(Equivalently, each of the $4$ levels $n = 8, 4, 2, 1$ in the recursion tree contributes $8$ increments: $1\times 8 + 2\times 4 + 4\times 2 + 8\times 1 = 32$.)

The value printed is `32`.

## Q22
type: MCQ
marks: 2
subject: programming-ds
topic: functions-and-recursion
syllabus: P09.12
answer: A
difficulty: medium

Consider the following mutually recursive C functions:

```c
#include <stdio.h>

void fB(int n);

void fA(int n) {
    if (n <= 0) return;
    printf("%d ", n);
    fB(n - 1);
}

void fB(int n) {
    if (n <= 0) return;
    fA(n - 2);
    printf("%d ", n);
}

int main(void) {
    fA(6);
    return 0;
}
```

What is the output printed by the program?

(A) `6 3 2 5`
(B) `6 5 3 2`
(C) `6 3 5 2`
(D) `2 5 3 6`

### Solution
Trace the activation stack step by step:
1. `fA(6)`: prints `6 `, calls `fB(5)`.
2. `fB(5)`: calls `fA(3)` first (will print `5 ` after `fA(3)` returns).
3. `fA(3)`: prints `3 `, calls `fB(2)`.
4. `fB(2)`: calls `fA(0)` (which returns immediately), then prints `2 `, and returns to `fA(3)`.
5. `fA(3)` returns to `fB(5)`, which then prints `5 ` and returns to `fA(6)`.
6. `fA(6)` returns to `main`.
Total output: `6 3 2 5`.
- (B) prints `5` before descending into `fA(3)`.
- (C) reverses the unwinding order of `2` and `5`.
- (D) prints everything in reverse order.

Hence, (A) is correct.

## Q23
type: MSQ
marks: 2
subject: programming-ds
topic: functions-and-recursion
syllabus: P09.14
answer: A, B, C
difficulty: medium

Consider the following recursive C function:

```c
int mystery(int n) {
    if (n == 0 || n == 1) return 1;
    if (n % 2 == 0) return mystery(n / 2);
    return mystery(n--);
}
```

Which of the following statements is/are **TRUE**?

(A) Calling `mystery(8)` terminates and returns `1`.
(B) Calling `mystery(6)` causes infinite recursion (stack overflow) because `n` reaches `3` and `mystery(n--)` passes `3` to the recursive call.
(C) Replacing `mystery(n--)` with `mystery(--n)` guarantees termination for every positive integer `n`.
(D) Replacing `mystery(n--)` with `mystery(n - 1)` guarantees termination for every negative integer `n` as well.

### Solution
- **(A) TRUE:** `mystery(8)` $\to$ `mystery(4)` $\to$ `mystery(2)` $\to$ `mystery(1)` $\to$ returns `1`. The odd branch is never taken.
- **(B) TRUE:** `mystery(6)` $\to$ `mystery(3)`. Since `3` is odd, `mystery(n--)` evaluates to `3` (post-decrement updates local `n` after supplying the argument `3`), causing infinite calls to `mystery(3)`.
- **(C) TRUE:** With `mystery(--n)`, for any odd $n \ge 3$, `--n` passes $n - 1 \ge 2$ (which is strictly smaller and even), and for even $n \ge 2$, $n/2 < n$ remains positive. Every positive integer strictly decreases to `1`.
- **(D) FALSE:** With `mystery(n - 1)`, consider $n = -2$: `mystery(-2)` calls `mystery(-1)`, which takes the odd branch (`-1 % 2 != 0`) and calls `mystery(-2)`, creating an infinite cycle `-2 -> -1 -> -2 -> ...`.

Hence, (A), (B), and (C) are correct.

## Q24
type: NAT
marks: 2
subject: programming-ds
topic: functions-and-recursion
syllabus: P09.8
answer: 21
difficulty: hard
pyq: 2020-46

Consider the following recursive C program:

```c
#include <stdio.h>

int g(int n) {
    static int c = 1;
    if (n <= 0) return c;
    c += n;
    g(n - 2);
    c += 1;
    return c;
}

int main(void) {
    int a = g(4);
    int b = g(2);
    printf("%d", a + b);
    return 0;
}
```

What is the integer value printed by the program?

### Solution
`static int c` is initialized once to `1` and shared across every activation of `g`:
1. First call `a = g(4)`:
   - `g(4)`: `c = 1 + 4 = 5`, calls `g(2)`.
   - `g(2)`: `c = 5 + 2 = 7`, calls `g(0)`.
   - `g(0)`: `n <= 0` holds, returns `c = 7`.
   - Unwind `g(2)`: `c += 1` makes `c = 8`, returns `8`.
   - Unwind `g(4)`: `c += 1` makes `c = 9`, returns `9`. Thus `a = 9`.
2. Second call `b = g(2)` (starting with persisted `c = 9`):
   - `g(2)`: `c = 9 + 2 = 11`, calls `g(0)`.
   - `g(0)`: returns `c = 11`.
   - Unwind `g(2)`: `c += 1` makes `c = 12`, returns `12`. Thus `b = 12`.
3. Total: `a + b = 9 + 12 = 21`.

The value printed is `21`.

## Q25
type: MCQ
marks: 1
subject: programming-ds
topic: arrays-and-pointers
syllabus: P06.5
answer: A
difficulty: easy

Consider the following C program:

```c
#include <stdio.h>

int main(void) {
    int x = 12, y = 25, z = 40;
    int *p = &x, *q = &y;
    *p = *q + 5;
    p = &z;
    *q = *p - x;
    printf("%d %d %d", x, y, z);
    return 0;
}
```

What is the output printed by the program?

(A) `30 10 40`
(B) `12 10 40`
(C) `30 25 10`
(D) `30 28 40`

### Solution
1. Initially: `x = 12`, `y = 25`, `z = 40`, `p = &x`, `q = &y`.
2. `*p = *q + 5;` writes `25 + 5 = 30` into `x` (so `x = 30`).
3. `p = &z;` points `p` to `z`.
4. `*q = *p - x;` writes `z - x = 40 - 30 = 10` into `y` (so `y = 10`). `z` remains `40`.
- Output: `30 10 40`.
- (B) forgets that `*p = *q + 5` updated `x`.
- (C) writes into `z` instead of `y`.
- (D) computes `40 - 12 = 28` using the old `x`.

Hence, (A) is correct.

## Q26
type: MCQ
marks: 1
subject: programming-ds
topic: arrays-and-pointers
syllabus: P06.18
answer: A
difficulty: easy

Consider the following C program:

```c
#include <stdio.h>

int main(void) {
    int a[] = {5, 10, 15, 20};
    int *p = a + 1;
    int u = (*p)++;
    int v = *++p;
    int w = *p--;
    printf("%d %d %d %d", u, v, w, *p);
    return 0;
}
```

What is the output printed by the program?

(A) `10 15 15 11`
(B) `11 15 15 10`
(C) `10 15 11 11`
(D) `11 20 20 15`

### Solution
Trace the pointer `p` and array `a`:
1. `p = a + 1` points to `a[1]` (value `10`).
2. `u = (*p)++;`: reads `*p` (`10`) into `u = 10`, then increments `a[1]` from `10` to `11`. `p` still points to `a[1]`.
3. `v = *++p;`: prefix `++p` advances `p` to `a[2]` (value `15`), then `*` reads `v = 15`.
4. `w = *p--;`: postfix `p--` reads the current target `*p = a[2] = 15` into `w = 15`, then moves `p` back to `a[1]`.
5. Finally `*p` is `a[1] = 11`.
- Output: `10 15 15 11`.
- (B) treats `(*p)++` as prefix increment on the value.
- (C) applies `p--` before dereferencing in `*p--`.
- (D) misreads `(*p)++` as advancing `p`.

Hence, (A) is correct.

## Q27
type: NAT
marks: 1
subject: programming-ds
topic: arrays-and-pointers
syllabus: P06.14
answer: 20
difficulty: medium

Consider the following C program on an architecture where `sizeof(int) = 4` bytes and `sizeof(char) = 1` byte:

```c
#include <stdio.h>

int main(void) {
    int arr[6] = {2, 4, 6, 8, 10, 12};
    int *p = &arr[1];
    int *q = &arr[5];
    int elems = (int)(q - p);
    int bytes = (int)((char *)q - (char *)p);
    printf("%d", elems + bytes);
    return 0;
}
```

What is the integer value printed by the program?

### Solution
1. `p` points to `arr[1]` and `q` points to `arr[5]`.
2. Pointer subtraction `q - p` on `int *` pointers yields the number of `int` elements between them: $5 - 1 = 4$. Thus `elems = 4`.
3. Casting both pointers to `char *` scales pointer subtraction by `sizeof(char) = 1` byte, giving the raw byte distance: $4 \times \text{sizeof}(int) = 4 \times 4 = 16$ bytes. Thus `bytes = 16`.
4. `elems + bytes = 4 + 16 = 20`.

The value printed is `20`.

## Q28
type: MCQ
marks: 2
subject: programming-ds
topic: arrays-and-pointers
syllabus: P07.6
answer: A
difficulty: medium

Consider the following C program:

```c
#include <stdio.h>

int main(void) {
    int m[3][4] = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12}
    };
    int x = *(m[0] + 6);
    int y = *(*(m + 2) - 1);
    printf("%d %d", x, y);
    return 0;
}
```

What is the output printed by the program?

(A) `7 8`
(B) `6 8`
(C) `7 9`
(D) `6 11`

### Solution
`m` is a $3 \times 4$ array stored contiguously in row-major order:
- Row 0: `{1, 2, 3, 4}` (flat indices 0..3)
- Row 1: `{5, 6, 7, 8}` (flat indices 4..7)
- Row 2: `{9, 10, 11, 12}` (flat indices 8..11)
1. `m[0]` decays to `&m[0][0]`. `m[0] + 6` points 6 integers ahead (flat index 6), which is `m[1][2] = 7`. So `x = 7`.
2. `m + 2` points to Row 2 (`m[2]`). `*(m + 2)` decays to `&m[2][0]` (flat index 8). Subtracting `1` (`*(m + 2) - 1`) steps 1 integer back to flat index 7, which is `m[1][3] = 8`. So `y = 8`.
- (B) miscounts 0-based flat index 6 as `6`.
- (C) reads `m[2][0] = 9` instead of stepping back 1 element.
- (D) subtracts 1 inside row 2 (`m[2][2]`).

Hence, (A) is correct.

## Q29
type: NAT
marks: 2
subject: programming-ds
topic: arrays-and-pointers
syllabus: P07.11
answer: 30
difficulty: hard
pyq: 2015s3-26

Consider the following C program:

```c
#include <stdio.h>

int main(void) {
    int a[] = {3, 6, 9, 12, 15, 18};
    int *p[] = {a + 4, a + 1, a + 5, a, a + 2};
    int **pp = p + 1;
    pp += 2;
    int x = (int)(pp - p);
    int y = *(*pp + 2);
    pp--;
    int z = **pp;
    printf("%d", x + y + z);
    return 0;
}
```

What is the integer value printed by the program?

### Solution
Map the array `p` of pointers into `a = {3, 6, 9, 12, 15, 18}`:
- `p[0] = a + 4` ($\to 15$)
- `p[1] = a + 1` ($\to 6$)
- `p[2] = a + 5` ($\to 18$)
- `p[3] = a`     ($\to 3$)
- `p[4] = a + 2` ($\to 9$)

Trace `pp`:
1. `pp = p + 1` (`&p[1]`), then `pp += 2` moves `pp` to `p + 3` (`&p[3]`).
2. `x = pp - p = (p + 3) - p = 3`.
3. `*pp` is `p[3] = a`. `*pp + 2` is `a + 2`, so `y = *(*pp + 2) = a[2] = 9`.
4. `pp--` moves `pp` back to `p + 2` (`&p[2]`).
5. `z = **pp = *p[2] = *(a + 5) = a[5] = 18`.
6. Total: `x + y + z = 3 + 9 + 18 = 30`.

The value printed is `30`.

## Q30
type: MCQ
marks: 2
subject: programming-ds
topic: strings
syllabus: P08.10
answer: B
difficulty: hard
pyq: 2017s2-55

Consider the following C program using standard ASCII encoding:

```c
#include <stdio.h>

int scan(char *s) {
    char *p = s;
    while (*p != '\0') {
        if (*p >= 'A' && *p <= 'Z')
            *p = *p + ('a' - 'A');
        p++;
    }
    return (int)(p - s);
}

int main(void) {
    char text[] = "GaTe26";
    int len = scan(text);
    char *q = text;
    while (*q && *q != 't')
        q++;
    printf("%d %s", len - (int)(q - text), q);
    return 0;
}
```

What is the output printed by the program?

(A) `6 gate26`
(B) `4 te26`
(C) `2 te26`
(D) `4 Te26`

### Solution
1. `char text[] = "GaTe26";` creates a writable character array of length 6 (7 bytes including `'\0'`).
2. `scan(text)` walks `p` across `text`:
   - Uppercase letters `'G'` and `'T'` are converted in place to lowercase `'g'` and `'t'`, so `text` becomes `"gate26"`.
   - Digits `'2'`, `'6'` and lowercase letters are unchanged.
   - When `*p == '\0'`, `p` points to `text + 6`, so `p - s = 6`. Thus `len = 6`.
3. In `main`, `q` starts at `text` (`'g'`) and stops at the first `'t'`, which is `text[2]`. Hence `q - text = 2`.
4. `len - (q - text) = 6 - 2 = 4`, and printing `q` with `%s` prints the substring starting at `text[2]`, which is `"te26"`.
- (A) fails to advance `q` to `'t'`.
- (C) prints `q - text` (`2`) instead of `len - (q - text)`.
- (D) forgets that `scan` mutated `'T'` to `'t'` inside the array.

Hence, (B) is correct.
