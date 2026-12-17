---
title: "C Programming · Mock 02"
duration: 30
created: 2026-12-17
description: 10-question strictly GATE CS-level C programming mock test weighted toward weak areas (bitwise ASCII, control flow, 2D arrays, strings, parameter passing, recursion termination, dynamic memory errors, loop invariants, and program reasoning).
---

## Q1
type: MCQ
marks: 1
subject: programming-ds
topic: types-and-operators
syllabus: P02.6
answer: C
difficulty: easy

Consider the following C program on a system with 32-bit `int` and `unsigned int`:

```c
#include <stdio.h>

int main(void) {
    int a = 7, b = 2;
    double x = a / b + 1.0 / b;
    int c = -3;
    unsigned int d = 2u;
    int y = (c < d) ? 10 : 20;
    printf("%.1f %d\n", x, y);
    return 0;
}
```

What is the output printed by the program?

(A) `4.0 10`
(B) `3.5 10`
(C) `3.5 20`
(D) `4.0 20`

### Solution
Evaluate each expression using C's per-operator conversion rules:

1. `x = a / b + 1.0 / b;`:
   - `a / b` divides two `int`s (`7 / 2`), performing integer division and truncating toward zero to `3`.
   - `1.0 / b` has a `double` left operand (`1.0`), so `b` is promoted to `double`, yielding `0.5`.
   - `3 + 0.5` promotes `3` to `double`, giving `x = 3.5`.
2. `(c < d) ? 10 : 20`:
   - When comparing `int c` with `unsigned int d`, usual arithmetic conversions convert `c = -3` to `unsigned int` ($2^{32} - 3$).
   - Since $2^{32} - 3 < 2$ is false (`0`), the ternary evaluates to `20`, so `y = 20`.

Output: `3.5 20`.

- **Why (A) is wrong:** Assumes `a / b` yields `3.5` (`3.5 + 0.5 = 4.0`) and compares `c < d` as signed integers (`-3 < 2`).
- **Why (B) is wrong:** Computes `x = 3.5` correctly, but forgets that comparing `int` with `unsigned int` converts `-3` to a large positive unsigned integer.
- **Why (D) is wrong:** Mistakenly promotes `a / b` to floating-point division because the target variable `x` is `double`.

## Q2
type: MCQ
marks: 1
subject: programming-ds
topic: control-flow
syllabus: P04.12
answer: B
difficulty: easy

Consider the following C program:

```c
#include <stdio.h>

int main(void) {
    int i, j, count = 0;
    for (i = 1; i <= 4; i++) {
        for (j = 1; j <= i; j++) {
            if ((i + j) % 2 == 0)
                continue;
            if (j == 3)
                break;
            count++;
        }
    }
    printf("%d\n", count);
    return 0;
}
```

What is the output printed by the program?

(A) `2`
(B) `3`
(C) `4`
(D) `5`

### Solution
Trace the Variable State Table for each outer iteration `i`:

1. **`i = 1`:**
   - `j = 1`: `i + j = 2` (even) $\implies$ `continue`.
2. **`i = 2`:**
   - `j = 1`: `i + j = 3` (odd), `j != 3` $\implies$ `count = 1`.
   - `j = 2`: `i + j = 4` (even) $\implies$ `continue`.
3. **`i = 3`:**
   - `j = 1`: `i + j = 4` (even) $\implies$ `continue`.
   - `j = 2`: `i + j = 5` (odd), `j != 3` $\implies$ `count = 2`.
   - `j = 3`: `i + j = 6` (even) $\implies$ `continue` runs **before** `if (j == 3) break;`.
4. **`i = 4`:**
   - `j = 1`: `i + j = 5` (odd), `j != 3` $\implies$ `count = 3`.
   - `j = 2`: `i + j = 6` (even) $\implies$ `continue`.
   - `j = 3`: `i + j = 7` (odd), `j == 3` $\implies$ `break` exits the inner loop immediately, skipping `j = 4`.

Total `count` printed is **`3`**.

- **Why (A) is wrong:** Misses one of the valid odd-sum increments (e.g., `i = 4, j = 1`).
- **Why (C) is wrong:** Assumes `break` only skips `j = 3` (like `continue`) and still executes `j = 4` when `i = 4`.
- **Why (D) is wrong:** Counts all `(i, j)` pairs with odd `i + j` (`5` total) while ignoring `break`.

## Q3
type: NAT
marks: 1
subject: programming-ds
topic: types-and-operators
syllabus: P03.12
answer: 78
difficulty: easy

Consider the following C program:

```c
#include <stdio.h>

int main(void) {
    unsigned char ch[] = {'D', 'g', 'M'};
    int ans = 0;
    for (int i = 0; i < 3; i++) {
        ans ^= (ch[i] & 0xDF);
    }
    printf("%d\n", ans);
    return 0;
}
```

Given that the ASCII decimal codes of `'D'`, `'g'`, and `'M'` are $68$, $103$, and $77$ respectively, what integer value is printed by the program?

### Solution
Convert each character and `0xDF` ($223_{10}$) to 8-bit binary:

- `'D' = 68`: $64 + 4 = 0100\,0100_2$
- `'g' = 103`: $64 + 32 + 4 + 2 + 1 = 0110\,0111_2$
- `'M' = 77`: $64 + 8 + 4 + 1 = 0100\,1101_2$
- `0xDF = 1101 1111_2` (clears bit $5$, converting lowercase ASCII letters to uppercase while leaving uppercase letters unchanged).

Trace the loop:
1. `i = 0`: `ch[0] & 0xDF` $= 0100\,0100_2 \ \& \ 1101\,1111_2 = 0100\,0100_2$ (`68`), so `ans = 0100 0100_2`.
2. `i = 1`: `ch[1] & 0xDF` $= 0110\,0111_2 \ \& \ 1101\,1111_2 = 0100\,0111_2$ (`71`), so:
   $$\texttt{ans} = 0100\,0100_2 \oplus 0100\,0111_2 = 0000\,0011_2$$
3. `i = 2`: `ch[2] & 0xDF` $= 0100\,1101_2 \ \& \ 1101\,1111_2 = 0100\,1101_2$ (`77`), so:
   $$\texttt{ans} = 0000\,0011_2 \oplus 0100\,1101_2 = 0100\,1110_2 = 64 + 8 + 4 + 2 = \mathbf{78}$$

## Q4
type: MSQ
marks: 1
subject: programming-ds
topic: structures-and-memory
syllabus: P12.4
answer: A, B, C
difficulty: medium

Consider the following C program:

```c
#include <stdlib.h>

int *dup_array(const int *src, int n) {
    int *dst = (int *)malloc(n * sizeof(int));
    if (dst == NULL) return NULL;
    for (int i = 0; i < n; i++) {
        dst[i] = src[i];
    }
    return dst;
}

void release_ptr(int *p) {
    free(p);
    p = NULL;
}

int main(void) {
    int *a = (int *)malloc(3 * sizeof(int));
    a[0] = 1; a[1] = 2; a[2] = 3;
    int *b = dup_array(a, 3);
    release_ptr(a);
    return 0;
}
```

Assuming all `malloc` calls succeed, which of the following statements is/are **TRUE**?

(A) Immediately after `release_ptr(a)` returns, `a` in `main` is a dangling pointer (not `NULL`) because `p` is passed by value.
(B) Calling `free(a)` in `main` immediately after `release_ptr(a)` causes undefined behavior (double free).
(C) Calling `free(b)` in `main` is valid even though the heap memory pointed to by `b` was allocated inside `dup_array`.
(D) Inside `dup_array`, `sizeof(src)` evaluates to $3 \times \text{sizeof(int)}$ bytes when called as `dup_array(a, 3)`.

### Solution
- **(A) TRUE:** In C, pointer arguments are passed by value. `release_ptr(a)` copies the address in `a` into local parameter `p`, frees the heap block, and sets only its local `p = NULL`. `a` in `main` still holds the freed address, making it a dangling pointer.
- **(B) TRUE:** Since `release_ptr(a)` already freed the heap block pointed to by `a`, calling `free(a)` again in `main` attempts to free an already-freed block (double free), which is undefined behavior.
- **(C) TRUE:** Heap memory allocated by `malloc` persists until explicitly freed, regardless of which function allocated it. Returning `dst` and calling `free(b)` in `main` is completely valid.
- **(D) FALSE:** `src` is a pointer parameter of type `const int *`, so `sizeof(src)` returns the size of a single pointer (`sizeof(const int *)`), never the size of the dynamically allocated array.

## Q5
type: NAT
marks: 1
subject: programming-ds
topic: arrays-and-pointers
syllabus: P07.6
answer: 24
difficulty: medium

Consider the following C program:

```c
#include <stdio.h>

int sum_slice(int (*mat)[4], int rows) {
    int s = *(*(mat - 1) + 3);
    for (int i = 0; i < rows; i++) {
        s += *(*(mat + i) + (2 - i));
    }
    return s;
}

int main(void) {
    int a[3][4] = {
        {2, 5, 8, 11},
        {1, 4, 7},
        {9, 6, 3}
    };
    printf("%d\n", sum_slice(a + 1, 2));
    return 0;
}
```

What integer value is printed by the program?

### Solution
1. Unspecified elements in braced initializers are zero-initialized, so `a` is:
   - `a[0] = {2, 5, 8, 11}`
   - `a[1] = {1, 4, 7, 0}`
   - `a[2] = {9, 6, 3, 0}`
2. `a + 1` has type `int (*)[4]` and points to row `a[1]`. Thus inside `sum_slice(a + 1, 2)`, `mat` points to `a[1]`.
3. `mat - 1` steps back one full row to `a[0]`, so `*(*(mat - 1) + 3) = a[0][3] = 11`. Initially `s = 11`.
4. Loop for `i = 0, 1`:
   - `i = 0`: `*(*(mat + 0) + 2) = mat[0][2] = a[1][2] = 7`. `s = 11 + 7 = 18`.
   - `i = 1`: `*(*(mat + 1) + 1) = mat[1][1] = a[2][1] = 6`. `s = 18 + 6 = 24`.
5. `sum_slice` returns **`24`**.

## Q6
type: MCQ
marks: 2
subject: programming-ds
topic: strings
syllabus: P08.10
answer: B
difficulty: medium

Consider the following C program:

```c
#include <stdio.h>

int main(void) {
    char *words[] = {"MANGO", "PEACH", "BERRY", "APPLE"};
    char **p[] = {words + 3, words + 2, words + 1, words};
    char ***q = p + 1;
    ++q;
    char *s1 = *--*q + 1;
    char *s2 = *q[-2] + 2;
    printf("%s %s\n", s1, s2);
    return 0;
}
```

What is the output printed by the program?

(A) `EACH PLE`
(B) `ANGO PLE`
(C) `ANGO RRY`
(D) `PEACH APPLE`

### Solution
Draw the pointer-chain map step by step:

1. `words`:
   - `words[0] = "MANGO"`
   - `words[1] = "PEACH"`
   - `words[2] = "BERRY"`
   - `words[3] = "APPLE"`
2. `p` (array of `char **`):
   - `p[0] = words + 3` (points to `words[3]`)
   - `p[1] = words + 2` (points to `words[2]`)
   - `p[2] = words + 1` (points to `words[1]`)
   - `p[3] = words` (points to `words[0]`)
3. `q = p + 1` points to `&p[1]`. After `++q;`, `q` points to `&p[2]`.
4. `s1 = *--*q + 1`:
   - Unary operators `*` and `--` associate right-to-left: `*(--(*q))` then `+ 1`.
   - `*q` is `p[2]`, which holds `words + 1`.
   - `--(*q)` decrements `p[2]` to `words + 0` (`&words[0]`).
   - `*(--*q)` reads `words[0]` (`"MANGO"`).
   - Adding `1` advances by $1$ character, giving `s1 = "ANGO"`.
5. `s2 = *q[-2] + 2`:
   - Since `q` points to `p[2]`, `q[-2]` accesses `*(q - 2) = p[0]` (which holds `words + 3`).
   - `*q[-2]` reads `words[3]` (`"APPLE"`).
   - Adding `2` advances by $2$ characters, giving `s2 = "PLE"`.

Output: **`ANGO PLE`**.

- **Why (A) is wrong:** Applies `*` before `--` (`*q` read as `"PEACH"` without decrementing `p[2]` to `words`).
- **Why (C) is wrong:** Indexes `q[-1]` (`p[1]`, `"BERRY"`) instead of `q[-2]` (`p[0]`, `"APPLE"`).
- **Why (D) is wrong:** Misses the `+ 1` and `+ 2` character pointer offsets.

## Q7
type: MCQ
marks: 2
subject: programming-ds
topic: functions-and-recursion
syllabus: P10.4
answer: C
difficulty: medium

Consider the following program written in a language with C-like syntax:

```c
#include <stdio.h>

int k = 1;
int b[4] = {10, 20, 30, 40};

void f(int x, int y) {
    x = x + 1;
    y = y + 5;
    b[k] = b[k] + 100;
}

int main(void) {
    f(k, b[k]);
    printf("%d %d %d\n", k, b[1], b[2]);
    return 0;
}
```

Assume that under **Call by Value-Result**, argument values and target l-values (addresses) are bound at call entry, and modified parameter values are copied back at return in left-to-right order.

What is printed by `printf` under **Call by Reference** and under **Call by Value-Result**, respectively?

(A) `2 25 130` under Call by Reference; `2 125 30` under Call by Value-Result
(B) `2 125 30` under Call by Reference; `2 25 30` under Call by Value-Result
(C) `2 25 130` under Call by Reference; `2 25 30` under Call by Value-Result
(D) `2 20 130` under Call by Reference; `2 25 130` under Call by Value-Result

### Solution
1. **Call by Reference:**
   At call entry (`k = 1`), `x` aliases global `k` and `y` aliases `b[1]`.
   - `x = x + 1;` updates global `k` from `1` to `2`.
   - `y = y + 5;` updates `b[1]` from `20` to `25`.
   - `b[k] = b[k] + 100;` uses the updated `k = 2`, so `b[2]` becomes `30 + 100 = 130`.
   - Output: **`2 25 130`**.

2. **Call by Value-Result:**
   - **Copy-in (`k = 1`):** `x = 1` (target `&k`), `y = 20` (target `&b[1]`).
   - **Body execution:**
     - `x = x + 1;` sets local `x = 2` (global `k` is still `1`!).
     - `y = y + 5;` sets local `y = 25`.
     - `b[k] = b[k] + 100;` reads global `k = 1`, so `b[1]` becomes `20 + 100 = 120` (`b[2]` remains `30`).
   - **Copy-out:** `x` (`2`) is copied back to `k` (`k = 2`), and `y` (`25`) is copied back to `b[1]`, **overwriting** `120` with `25`!
   - Output: **`2 25 30`**.

- **Why (A) is wrong:** Adds the `+ 5` and `+ 100` updates together on `b[1]` under Value-Result instead of recognizing that copy-out overwrites `b[1]` with `y = 25`.
- **Why (B) is wrong:** Under Call by Reference, fails to see that `x = x + 1` changed `k` to `2` before `b[k] = b[k] + 100` executed.
- **Why (D) is wrong:** Drops the update to `y` under Call by Reference and modifies `b[2]` under Value-Result.

## Q8
type: MSQ
marks: 2
subject: programming-ds
topic: functions-and-recursion
syllabus: P09.14
answer: A, B, D
difficulty: medium

Consider the following four recursive C functions:

```c
int g1(int n) {
    if (n == 0) return 1;
    return n * g1(n - 1);
}

int g2(int n) {
    if (n <= 1) return 1;
    if (n % 3 == 0) return g2(n / 3);
    return g2(n - 1);
}

void g3(int a, int b) {
    if (a <= 0 || b <= 0) return;
    if (a > b) g3(a - b, b);
    else g3(b, a);
}

int g4(int n) {
    if (n <= 2) return 1;
    return g4(n - 1) + g4(n - 3);
}
```

Assuming unlimited stack space (unless recursion never terminates) and no integer overflow, which of the following statements is/are **TRUE**?

(A) `g1(n)` terminates for every integer $n \ge 0$, whereas calling `g1(-1)` never reaches the base case and leads to infinite recursion.
(B) `g2(n)` terminates for every positive integer $n \ge 1$.
(C) `g3(a, b)` terminates whenever $a \ge 1$ and $b \ge 1$ are coprime ($\gcd(a, b) = 1$), but does not terminate when $\gcd(a, b) > 1$.
(D) During the execution of `g4(7)`, the maximum number of activation records of `g4` simultaneously present on the call stack (excluding `main`) is $6$.

### Solution
Check each statement carefully:

- **(A) TRUE:** For $n \ge 0$, `n` steps down by $1$ until hitting `n == 0`. For $n = -1$, `n - 1` steps to $-2, -3, \dots$, missing `n == 0` forever.
- **(B) TRUE:** For every $n \ge 2$: if $3 \mid n$, `n / 3 < n`; otherwise `n - 1 < n`. Since the argument strictly decreases while staying an integer, it must reach `n <= 1` in finitely many steps.
- **(C) FALSE:** Whenever `a > 0` and `b > 0`, `g3` repeatedly subtracts the smaller from the larger (swapping when `a < b`) until `a == b = gcd(a, b) >= 1`. Once `a == b`, `a > b` is false, so `else g3(b, a)` calls `g3(a, a)` forever without ever hitting `a <= 0 || b <= 0` — even when $\gcd(a, b) = 1$ (e.g., `g3(3, 2) -> g3(1, 2) -> g3(2, 1) -> g3(1, 1) -> g3(1, 1) ...`).
- **(D) TRUE:** The deepest branch of `g4(7)` always takes the first recursive call `g4(n - 1)`:
  $$\texttt{g4(7)} \to \texttt{g4(6)} \to \texttt{g4(5)} \to \texttt{g4(4)} \to \texttt{g4(3)} \to \texttt{g4(2)}$$
  At `g4(2)` (`n <= 2`), all $6$ activation records are simultaneously active on the stack.

## Q9
type: MCQ
marks: 2
subject: programming-ds
topic: program-reasoning
syllabus: P13.8
answer: B
difficulty: hard
pyq: 2016s2-35

Consider the following C function for positive integers $A \ge 1$ and $B \ge 1$ (assuming no integer overflow):

```c
int mystery(int A, int B) {
    int x = A, y = B;
    int u = B, v = A;
    while (x != y) {
        if (x > y) {
            x = x - y;
            v = v + u;
        } else {
            y = y - x;
            u = u + v;
        }
    }
    return (u + v) / 2;
}
```

Which one of the following conditions is **TRUE** immediately before every iteration of the `while` loop (and upon termination)?

(A) $x \cdot v + y \cdot u = 2AB$
(B) $x \cdot u + y \cdot v = 2AB$
(C) $x \cdot u - y \cdot v = 0$
(D) $u \cdot v = AB \;\land\; x \ge 1 \;\land\; y \ge 1$

### Solution
Test initialization (before the first iteration, where $x = A, y = B, u = B, v = A$) and maintenance across one iteration:

1. **Checking (B): $x \cdot u + y \cdot v = 2AB$:**
   - **Initialization:** $A \cdot B + B \cdot A = 2AB$, which is **TRUE**.
   - **Maintenance when `x > y`:** $x' = x - y$, $y' = y$, $u' = u$, $v' = v + u$:
     $$x'u' + y'v' = (x - y)u + y(v + u) = xu - yu + yv + yu = xu + yv = 2AB$$
   - **Maintenance when `y > x`:** $x' = x$, $y' = y - x$, $u' = u + v$, $v' = v$:
     $$x'u' + y'v' = x(u + v) + (y - x)v = xu + xv + yv - xv = xu + yv = 2AB$$
   - **Termination:** When $x = y$, both equal $\gcd(A, B)$, so $\gcd(A, B)(u + v) = 2AB \implies \frac{u + v}{2} = \text{lcm}(A, B)$.
   Hence **(B)** is a valid loop invariant.

- **Why (A) is wrong:** Initially $x \cdot v + y \cdot u = A^2 + B^2$, which equals $2AB$ only when $A = B$.
- **Why (C) is wrong:** Holds initially ($AB - BA = 0$), but fails after the first iteration whenever $A \ne B$ (for example, $A = 6, B = 4$ gives $x = 2, y = 4, u = 4, v = 10 \implies 2\cdot 4 - 4\cdot 10 = -32 \ne 0$).
- **Why (D) is wrong:** Holds initially ($BA = AB$), but fails after the first iteration when $v$ increases to $A + B$ (or $u$ to $B + A$).

## Q10
type: NAT
marks: 2
subject: programming-ds
topic: program-reasoning
syllabus: P13.2
answer: 28
difficulty: hard
pyq: 2015s3-49

Consider the following C program:

```c
#include <stdio.h>

int scan_bits(int a[], int n, int k) {
    int ans = 0;
    for (int b = 0; b < 5; b++) {
        int cnt = 0;
        for (int i = 0; i < n; i++) {
            if ((a[i] >> b) & 1) {
                cnt++;
            }
        }
        if (cnt % k != 0) {
            ans |= (1 << b);
        }
    }
    return ans;
}

int main(void) {
    int a[] = {11, 25, 14, 11, 18, 25, 11, 14, 25};
    printf("%d\n", scan_bits(a, 9, 3));
    return 0;
}
```

What integer value is printed by the program?

### Solution
For each bit position $b \in \{0, 1, 2, 3, 4\}$, `scan_bits` counts how many array elements have bit $b$ equal to `1`. Bit $b$ is set in `ans` if and only if that count is **not divisible by $k = 3$**.

Notice the frequencies in `a`:
- `11` appears **$3$ times** $\implies$ adds $3 \equiv 0 \pmod 3$ to its set bits (cancels completely mod $3$).
- `25` appears **$3$ times** $\implies$ adds $3 \equiv 0 \pmod 3$ to its set bits (cancels completely mod $3$).
- Only `14` (appears **$2$ times**) and `18` (appears **$1$ time**) affect `cnt % 3`:

Write `14` and `18` in 5-bit binary:
- `14` $= 01110_2$ (bits $1, 2, 3$ set, each counted $2$ times)
- `18` $= 10010_2$ (bits $1, 4$ set, each counted $1$ time)

Check `cnt % 3` for each bit $b$:
- $b = 0$: contribution from `{14, 14, 18}` is $0 \equiv 0 \pmod 3 \implies 0$
- $b = 1$: contribution is $2 + 1 = 3 \equiv 0 \pmod 3 \implies 0$
- $b = 2$: contribution is $2 \not\equiv 0 \pmod 3 \implies 1$
- $b = 3$: contribution is $2 \not\equiv 0 \pmod 3 \implies 1$
- $b = 4$: contribution is $1 \not\equiv 0 \pmod 3 \implies 1$

Thus `ans` $= 11100_2 = 16 + 8 + 4 = \mathbf{28}$.
