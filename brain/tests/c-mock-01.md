---
title: "C Programming · Mock 01"
duration: 60
created: 2026-12-16
description: 20-question strictly GATE CS-level C programming mock test covering operators, control flow, scoping, parameter passing, pointers and 2D/3D arrays, strings, recursion, structs/unions, dynamic memory, and program reasoning.
---

## Q1
type: MCQ
marks: 1
subject: programming-ds
topic: types-and-operators
syllabus: P03.19
answer: B
difficulty: easy

Consider the following C program:

```c
#include <stdio.h>

int main(void) {
    int a = 5, b = 3, c = 1;
    int x = 1 << b - c;
    int y = a & b == c;
    int z = (x++, y + 2);
    printf("%d %d %d\n", x, y, z);
    return 0;
}
```

What is the output printed by the program?

(A) `5 1 3`
(B) `5 0 2`
(C) `8 0 2`
(D) `5 0 4`

### Solution
Apply C's operator precedence and evaluation rules:

1. `x = 1 << b - c;`: Arithmetic `-` has higher precedence than bitwise shift `<<`, so it parses as `1 << (b - c) = 1 << (3 - 1) = 1 << 2 = 4`.
2. `y = a & b == c;`: Equality `==` has higher precedence than bitwise `&`, so it parses as `a & (b == c)`. Since `3 == 1` evaluates to `0`, `y = 5 & 0 = 0`.
3. `z = (x++, y + 2);`: The comma operator `,` evaluates its left operand (`x++`, which increments `x` from `4` to `5`) across a sequence point, discards its value, and yields its right operand `y + 2 = 0 + 2 = 2`.
4. `printf` prints `5 0 2`.

- **Why (A) is wrong:** Assumes `&` binds tighter than `==`, computing `(5 & 3) == 1` which gives `y = 1` and `z = 3`.
- **Why (C) is wrong:** Assumes `<<` binds tighter than `-`, computing `(1 << 3) - 1 = 7` (then `8` after `x++`).
- **Why (D) is wrong:** Assumes the comma operator returns its left operand (`4`) instead of its right operand (`2`).

## Q2
type: MCQ
marks: 1
subject: programming-ds
topic: control-flow
syllabus: P04.4
answer: C
difficulty: easy

Consider the following C program:

```c
#include <stdio.h>

int main(void) {
    int p = 4, q = 0;
    if (p > 5)
        if (q = 3)
            p += 10;
    else
        p += 2;
    printf("%d %d\n", p, q);
    return 0;
}
```

What is the output printed by the program?

(A) `6 0`
(B) `6 3`
(C) `4 0`
(D) `14 3`

### Solution
In C, a dangling `else` always binds to the **nearest preceding unmatched `if`**, regardless of indentation. Thus, the code is parsed as:

```c
if (p > 5) {
    if (q = 3)
        p += 10;
    else
        p += 2;
}
```

Since `p = 4`, the outer condition `p > 5` evaluates to `0` (false), so the entire inner `if-else` statement is skipped. Neither `q = 3` nor `p += 2` executes, leaving `p = 4` and `q = 0`.

- **Why (A) is wrong:** Follows the misleading indentation and assumes `else` pairs with the outer `if (p > 5)`.
- **Why (B) and (D) are wrong:** Assume the assignment `q = 3` executes even though the outer `if (p > 5)` is false.

## Q3
type: MCQ
marks: 1
subject: programming-ds
topic: functions-and-recursion
syllabus: P05.14
answer: A
difficulty: easy

Consider the following C program:

```c
#include <stdio.h>

int k = 5;

int step(int n) {
    static int k = 2;
    k += n;
    {
        int k = 10;
        k += 1;
    }
    return k;
}

int main(void) {
    int a = step(3);
    int b = step(4);
    printf("%d %d %d\n", a, b, k);
    return 0;
}
```

What is the output printed by the program?

(A) `5 9 5`
(B) `5 6 5`
(C) `11 11 5`
(D) `5 9 9`

### Solution
Trace each declaration's scope and lifetime:

1. Inside `step`, `static int k = 2;` shadows the global `k = 5`. It is initialized once and retains its value across calls.
2. Call `step(3)`:
   - Static `k` becomes `2 + 3 = 5`.
   - The inner block creates a separate automatic `k = 10`, increments it to `11`, and destroys it at `}`.
   - Returns static `k = 5`, so `a = 5`.
3. Call `step(4)`:
   - Static `k` starts at `5` and becomes `5 + 4 = 9`.
   - Inner block again leaves static `k` untouched.
   - Returns static `k = 9`, so `b = 9`.
4. In `main`, `k` refers to the untouched global variable `5`.

Output: `5 9 5`.

- **Why (B) is wrong:** Re-initializes `static int k = 2` on the second call (`2 + 4 = 6`), ignoring static storage duration.
- **Why (C) is wrong:** Assumes the inner block assignment `k += 1` modifies `step`'s static `k`.
- **Why (D) is wrong:** Assumes `step` modified the global `k`.

## Q4
type: MSQ
marks: 1
subject: programming-ds
topic: arrays-and-pointers
syllabus: P07.15
answer: A, B, C
difficulty: easy

Consider the following declarations in standard C:

```c
int x = 10, y = 20;
const int *p = &x;
int * const q = &y;
int (*fp)(int, int);
int *gp[3];
```

Which of the following statements is/are **TRUE**?

(A) `p = &y;` compiles without error, whereas `*p = 30;` causes a compilation error.
(B) `*q = 30;` compiles without error, whereas `q = &x;` causes a compilation error.
(C) `fp` is a pointer to a function taking two `int` arguments and returning an `int`.
(D) `gp` is a pointer to an array of `3` integers.

### Solution
Read each declaration using the Right-Left rule and `const` binding:

- **(A) TRUE:** `p` is a pointer to `const int`. The pointer itself is mutable (`p = &y;` is valid), while the pointee `*p` is read-only (`*p = 30;` is a compile-time error).
- **(B) TRUE:** `q` is a `const` pointer to `int`. The pointee `*q` can be modified (`*q = 30;` is valid), while the pointer `q` cannot be reassigned (`q = &x;` is a compile-time error).
- **(C) TRUE:** Parentheses bind `*` to `fp` first (`fp` is a pointer), and `(int, int)` to the right indicates a function taking two `int` parameters and returning `int`.
- **(D) FALSE:** `[]` has higher precedence than `*`, so `int *gp[3]` is an **array of `3` pointers to `int`**, not a pointer to an array (which would be `int (*gp)[3]`).

## Q5
type: MCQ
marks: 1
subject: programming-ds
topic: strings
syllabus: P08.4
answer: D
difficulty: easy

Consider the following C program:

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char s[12] = "C\0GATE";
    printf("%d %d %d\n", (int)sizeof(s), (int)strlen(s), strcmp(s, "C"));
    return 0;
}
```

What is the output printed by the program?

(A) `12 6 -1`
(B) `7 1 0`
(C) `12 7 0`
(D) `12 1 0`

### Solution
1. `sizeof(s)` returns the total allocated byte size of the `char` array `s[12]`, which is **`12`** (regardless of its string contents).
2. `strlen(s)` scans from `s[0]` up to (excluding) the **first** `'\0'` byte. Since `s[0] = 'C'` and `s[1] = '\0'`, `strlen(s)` returns **`1`**.
3. `strcmp(s, "C")` also stops at the first `'\0'`. Both `s` and `"C"` consist of `'C'` followed by `'\0'`, so `strcmp` returns **`0`**.

Output: `12 1 0`.

- **Why (A) is wrong:** Ignores the embedded `'\0'` and treats `"C\0GATE"` as length `6` and unequal to `"C"`.
- **Why (B) is wrong:** Confuses `sizeof(s)` with the size of the literal `"C\0GATE"` (`7` bytes including trailing `'\0'`).
- **Why (C) is wrong:** Confuses `strlen(s)` with the literal length including null bytes.

## Q6
type: MSQ
marks: 1
subject: programming-ds
topic: structures-and-memory
syllabus: P12.4
answer: A, B, D
difficulty: easy

Which of the following statements regarding memory management in standard C is/are **TRUE**?

(A) Calling `free(NULL)` is valid and guaranteed to perform no action.
(B) `calloc(n, sizeof(int))` allocates heap memory for `n` integers and initializes every byte in the allocated block to `0`.
(C) If `realloc(ptr, new_size)` fails to allocate the requested memory, it automatically frees the original block `ptr` and returns `NULL`.
(D) Returning the base address of a local non-`static` array `int buf[10];` from a function creates a dangling pointer in the caller.

### Solution
- **(A) TRUE:** Standard C explicitly defines `free(NULL)` as a safe no-op.
- **(B) TRUE:** Unlike `malloc`, `calloc` zero-initializes all bits of the allocated heap block.
- **(C) FALSE:** If `realloc(ptr, new_size)` fails, it returns `NULL` and **leaves the original block `ptr` intact and unfreed**. Assigning `ptr = realloc(ptr, new_size)` directly is a classic memory-leak bug because it overwrites the only pointer to the unfreed block.
- **(D) TRUE:** A local non-`static` array resides in the function's stack frame, which is reclaimed when the function returns, leaving any returned pointer dangling.

## Q7
type: NAT
marks: 1
subject: programming-ds
topic: types-and-operators
syllabus: P03.12
answer: 27
difficulty: medium

Consider the following C program:

```c
#include <stdio.h>

int main(void) {
    unsigned char x = 'K';
    unsigned char y = 'm';
    unsigned char z = ((x ^ y) >> 1) | (x & 0x0F);
    printf("%d\n", z);
    return 0;
}
```

Given that the ASCII decimal codes of `'K'` and `'m'` are $75$ and $109$ respectively, what integer value is printed by the program?

### Solution
Convert the ASCII codes to 8-bit binary:
- `x = 'K' = 75`: $64 + 8 + 2 + 1 = 0100\,1011_2$
- `y = 'm' = 109`: $64 + 32 + 8 + 4 + 1 = 0110\,1101_2$

Evaluate the expression step by step:
1. Bitwise XOR `x ^ y`:
   $$0100\,1011_2 \oplus 0110\,1101_2 = 0010\,0110_2 \quad (38)$$
2. Right shift `(x ^ y) >> 1`:
   $$0010\,0110_2 \gg 1 = 0001\,0011_2 \quad (19)$$
3. Low-nibble mask `x & 0x0F`:
   $$0100\,1011_2 \ \& \ 0000\,1111_2 = 0000\,1011_2 \quad (11)$$
4. Bitwise OR:
   $$0001\,0011_2 \mid 0000\,1011_2 = 0001\,1011_2 = 16 + 8 + 2 + 1 = \mathbf{27}$$

## Q8
type: MCQ
marks: 1
subject: programming-ds
topic: functions-and-recursion
syllabus: P09.14
answer: B
difficulty: medium

Consider the following four recursive C functions:

```c
int f1(unsigned int n) {
    if (n == 0) return 0;
    return 1 + f1(n - 2);
}

int f2(int n) {
    if (n <= 1) return 1;
    if (n % 2 == 1) return f2(n + 1);
    return f2(n / 2);
}

int f3(int n) {
    if (n <= 0) return 0;
    return n + f3(n / 3 - 1);
}

int f4(int n) {
    if (n == 1) return 1;
    return f4(n - 1) + f4(n - 2);
}
```

Assuming unlimited stack space and no signed integer overflow for reachable inputs, which of the above functions are guaranteed to **terminate** for **every** positive integer input $n \ge 1$?

(A) `f1`, `f2`, and `f3` only
(B) `f2` and `f3` only
(C) `f2`, `f3`, and `f4` only
(D) `f3` only

### Solution
Check termination for every $n \ge 1$:

- **`f1` does NOT always terminate:** For any odd $n \ge 1$ (e.g., $n = 1$), `n - 2` underflows `unsigned int` to `UINT_MAX` (still odd!), and continues stepping down by $2$ through odd values forever without hitting `0`.
- **`f2` ALWAYS terminates:** If $n = 1$, base case `n <= 1` terminates immediately. For $n \ge 2$: if $n$ is even, it jumps to $n / 2 < n$; if $n \ge 3$ is odd, it calls `f2(n + 1)` which is even and immediately calls `f2((n + 1) / 2)` where $(n + 1)/2 < n$ for all $n \ge 3$. Thus, the argument strictly decreases every 1 or 2 steps until reaching $1$.
- **`f3` ALWAYS terminates:** For every $n \ge 1$, $\lfloor n / 3 \rfloor - 1 < n$, so the argument strictly decreases and reaches `n <= 0`.
- **`f4` does NOT always terminate:** For $n = 2$, `f4(2)` calls `f4(1)` and `f4(0)`. Since the base case only checks `n == 1`, `f4(0)` recurses to `f4(-1)` and `f4(-2)` indefinitely.

Hence, only `f2` and `f3` always terminate.

## Q9
type: NAT
marks: 1
subject: programming-ds
topic: arrays-and-pointers
syllabus: P07.6
answer: 12
difficulty: medium

Consider the following C program:

```c
#include <stdio.h>

int main(void) {
    int a[2][3][2] = {
        { {1, 2}, {3} },
        { {4, 5}, {6}, {7, 8} }
    };
    int v1 = *(*(*(a + 1) + 2) + 0);
    int v2 = a[0][2][1];
    int v3 = *(&a[0][0][0] + 7);
    printf("%d\n", v1 + v2 + v3);
    return 0;
}
```

What integer value is printed by the program?

### Solution
In C, braced initializers fill elements in row-major order and zero-initialize omitted elements:

- `a[0][0] = {1, 2}` (flat indices $0, 1$)
- `a[0][1] = {3, 0}` (flat indices $2, 3$)
- `a[0][2] = {0, 0}` (flat indices $4, 5$)
- `a[1][0] = {4, 5}` (flat indices $6, 7$)
- `a[1][1] = {6, 0}` (flat indices $8, 9$)
- `a[1][2] = {7, 8}` (flat indices $10, 11$)

Evaluate each term:
1. `v1 = *(*(*(a + 1) + 2) + 0) = a[1][2][0] = 7`.
2. `v2 = a[0][2][1] = 0`.
3. `v3 = *(&a[0][0][0] + 7)`: flat index $7$ corresponds to `a[1][0][1] = 5`.

$$\text{Output} = 7 + 0 + 5 = \mathbf{12}$$

## Q10
type: NAT
marks: 1
subject: programming-ds
topic: structures-and-memory
syllabus: P06.20
answer: 1029
difficulty: medium

Consider the following C code running on a **little-endian** machine where `sizeof(unsigned int) == 4` and `sizeof(unsigned char) == 1`:

```c
#include <stdio.h>

union Word {
    unsigned int val;
    unsigned char bytes[4];
};

int main(void) {
    union Word w;
    w.val = 0x00000205;
    w.bytes[1] = w.bytes[0] - 1;
    printf("%u\n", w.val);
    return 0;
}
```

What unsigned integer value (in decimal) is printed by the program?

### Solution
In a `union`, `val` and `bytes[4]` share the exact same $4$ bytes of memory. On a **little-endian** system, the least significant byte is stored at the lowest memory address (`bytes[0]`):

1. After `w.val = 0x00000205`:
   - `bytes[0] = 0x05` (least significant byte)
   - `bytes[1] = 0x02`
   - `bytes[2] = 0x00`
   - `bytes[3] = 0x00` (most significant byte)
2. `w.bytes[1] = w.bytes[0] - 1;` sets `bytes[1] = 5 - 1 = 0x04`.
3. Reconstructing `w.val` from the 4 bytes in little-endian order (`bytes[3] bytes[2] bytes[1] bytes[0]`):
   $$\texttt{0x00000405} = 4 \times 16^2 + 5 = 4 \times 256 + 5 = \mathbf{1029}$$

## Q11
type: NAT
marks: 2
subject: programming-ds
topic: control-flow
syllabus: P04.18
answer: 28
difficulty: medium

Consider the following C program:

```c
#include <stdio.h>

int main(void) {
    int a = 1, b = 5, sum = 0;
    while (a <= 5) {
        if ((a % 2 == 0) && (++b >= 5)) {
            a++;
            continue;
        }
        if ((a == 3) || (b-- > 4)) {
            sum += a + b;
        }
        a++;
    }
    printf("%d\n", sum + b);
    return 0;
}
```

What integer value is printed by the program?

### Solution
Build the Variable State Table, tracking short-circuit evaluation of `&&` and `||`:

1. **Iteration 1 (`a = 1, b = 5, sum = 0`):**
   - `a % 2 == 0` is false $\implies$ `++b` is short-circuited (`b` remains `5`).
   - `a == 3` is false $\implies$ `b-- > 4` is evaluated: `5 > 4` is true, and `b` becomes `4`.
   - `sum += 1 + 4 = 5`; `a` becomes `2`.
2. **Iteration 2 (`a = 2, b = 4, sum = 5`):**
   - `a % 2 == 0` is true $\implies$ `++b >= 5` increments `b` to `5`, `5 >= 5` is true.
   - `a++` makes `a = 3`; `continue` jumps to `while (a <= 5)`.
3. **Iteration 3 (`a = 3, b = 5, sum = 5`):**
   - `a % 2 == 0` is false $\implies$ `++b` short-circuited (`b = 5`).
   - `a == 3` is true $\implies$ `b-- > 4` is **short-circuited** (`b` remains `5`).
   - `sum += 3 + 5` $\implies$ `sum = 13`; `a` becomes `4`.
4. **Iteration 4 (`a = 4, b = 5, sum = 13`):**
   - `a % 2 == 0` is true $\implies$ `++b` makes `b = 6`, `6 >= 5` is true.
   - `a++` makes `a = 5`; `continue` jumps to `while (a <= 5)`.
5. **Iteration 5 (`a = 5, b = 6, sum = 13`):**
   - `a % 2 == 0` is false $\implies$ `++b` short-circuited (`b = 6`).
   - `a == 3` is false $\implies$ `b-- > 4`: `6 > 4` is true, and `b` becomes `5`.
   - `sum += 5 + 5` $\implies$ `sum = 23`; `a` becomes `6`.
6. `a = 6 <= 5` is false, loop terminates.

Final printed value: `sum + b = 23 + 5 =` **`28`**.

## Q12
type: MCQ
marks: 2
subject: programming-ds
topic: functions-and-recursion
syllabus: P09.12
answer: B
difficulty: medium

Consider the following C program:

```c
#include <stdio.h>

int g(int n, int *acc);

int f(int n, int *acc) {
    if (n <= 1) {
        *acc += 1;
        return n;
    }
    int r = g(n - 1, acc);
    *acc += r;
    return r + 1;
}

int g(int n, int *acc) {
    if (n <= 1) {
        *acc += 2;
        return 2;
    }
    return f(n / 2, acc) + 1;
}

int main(void) {
    int total = 0;
    int res = f(5, &total);
    printf("%d %d\n", res, total);
    return 0;
}
```

What is the output printed by the program?

(A) `5 6`
(B) `5 8`
(C) `4 8`
(D) `6 9`

### Solution
All calls share `total` via the pointer `acc`:

1. **Winding phase:**
   - `f(5, &total)` calls `g(4, &total)`.
   - `g(4, &total)` calls `f(2, &total)`.
   - `f(2, &total)` calls `g(1, &total)`.
   - `g(1, &total)` hits base case `n <= 1`: `*acc += 2` (`total` becomes `2`) and returns `2`.
2. **Unwinding phase:**
   - Back in `f(2)`: `r = 2`, `*acc += 2` (`total` becomes `2 + 2 = 4`), returns `r + 1 = 3`.
   - Back in `g(4)`: returns `3 + 1 = 4`.
   - Back in `f(5)`: `r = 4`, `*acc += 4` (`total` becomes `4 + 4 = 8`), returns `r + 1 = 5`.
3. In `main`, `res = 5` and `total = 8`, so `printf` prints **`5 8`**.

- **Why (A) is wrong:** Misses `*acc += 2` in the base case of `g(1)`.
- **Why (C) is wrong:** Returns `r` instead of `r + 1` in `f(5)`.
- **Why (D) is wrong:** Incorrectly counts an extra base-case frame `f(1)` instead of `g(1)`.

## Q13
type: MCQ
marks: 2
subject: programming-ds
topic: functions-and-recursion
syllabus: P10.6
answer: C
difficulty: medium

Consider the following program written in a language with C-like syntax:

```c
int x = 2, y = 5;

int fun1(int z) {
    x = x + z;
    return x + y;
}

int fun2(int y) {
    int x = 10;
    return fun1(y + 1);
}

int main() {
    int x = 4;
    int a = fun2(3);
    int b = fun1(1);
    printf("%d %d", a, b);
    return 0;
}
```

What are the values printed by `printf` under **Static (Lexical) Scoping** and under **Dynamic Scoping**, respectively?

(A) `17 10` under static scoping; `11 12` under dynamic scoping
(B) `11 12` under static scoping; `17 12` under dynamic scoping
(C) `11 12` under static scoping; `17 10` under dynamic scoping
(D) `11 8` under static scoping; `17 8` under dynamic scoping

### Solution
1. **Static (Lexical) Scoping:**
   - `fun1` is defined at file scope, so its free variables `x` and `y` always refer to the **global** `x` (initially `2`) and `y` (`5`).
   - `fun2(3)` calls `fun1(4)`: global `x = 2 + 4 = 6`, returns `6 + 5 = 11` $\implies a = 11$.
   - `fun1(1)` in `main`: global `x = 6 + 1 = 7`, returns `7 + 5 = 12` $\implies b = 12$.
   - Static output: `11 12`.

2. **Dynamic Scoping:**
   - Free variables resolve to the most recent active stack frame containing that name.
   - `main` (`x = 4`) calls `fun2(3)` (`y = 3`, `x = 10`), which calls `fun1(4)`:
     - `x` resolves to `fun2`'s `x = 10`; `y` resolves to `fun2`'s `y = 3`.
     - `x = 10 + 4 = 14`; returns `14 + 3 = 17` $\implies a = 17$.
   - `fun2(3)` returns and its frame is popped (global `x` is still `2`, `main`'s `x` is still `4`).
   - `main` calls `fun1(1)`:
     - `x` resolves to `main`'s `x = 4`; `main` has no `y`, so `y` resolves to global `y = 5`.
     - `main`'s `x = 4 + 1 = 5`; returns `5 + 5 = 10` $\implies b = 10$.
   - Dynamic output: `17 10`.

- **Why (A) is wrong:** Swaps static and dynamic scoping outputs.
- **Why (B) is wrong:** Uses global `x` instead of `main`'s `x` during the second `fun1(1)` call under dynamic scoping.
- **Why (D) is wrong:** Fails to persist `x = x + z` across calls or drops `main`'s `x`.

## Q14
type: MCQ
marks: 2
subject: programming-ds
topic: arrays-and-pointers
syllabus: P07.6
answer: D
difficulty: medium

Consider the following C program:

```c
#include <stdio.h>

int main(void) {
    int m[3][4] = {
        { 2,  4,  6,  8},
        {10, 12, 14, 16},
        {18, 20, 22, 24}
    };
    int (*p)[4] = &m[2];
    int *q = *(p - 1) + 2;
    int x = q[-3];
    int y = (*p)[1];
    long d = (long)(&m[2][1] - q);
    printf("%d %d %ld\n", x, y, d);
    return 0;
}
```

What is the output printed by the program?

(A) `6 20 3`
(B) `8 20 12`
(C) `12 20 3`
(D) `8 20 3`

### Solution
Trace each pointer with its exact type and scaling:

1. `p` has type `int (*)[4]` (pointer to a 4-`int` row) and points to row `m[2]`.
2. `p - 1` steps back 1 whole row to `m[1]`. Dereferencing `*(p - 1)` decays to `&m[1][0]` (type `int *`).
3. `q = *(p - 1) + 2` points to `m[1][2]` (value `14`, flat row-major index $1 \times 4 + 2 = 6$).
4. `x = q[-3]` steps 3 `int`s backward in contiguous row-major order from flat index $6$ to flat index $6 - 3 = 3$, which is `m[0][3] = 8`.
5. `y = (*p)[1]` accesses `m[2][1] = 20`.
6. `d = &m[2][1] - q`: `&m[2][1]` is at flat index $2 \times 4 + 1 = 9$, and `q` is at flat index $6$. Pointer subtraction counts elements, not bytes: $9 - 6 = 3$.

Output: `8 20 3`.

- **Why (A) is wrong:** Steps back to `m[0][2]` (`6`) instead of `m[0][3]` (`8`).
- **Why (B) is wrong:** Multiplies pointer difference `3` by `sizeof(int)` (`12` bytes), forgetting that pointer subtraction returns element count.
- **Why (C) is wrong:** Evaluates `q[-3]` incorrectly within row `1`.

## Q15
type: MSQ
marks: 2
subject: programming-ds
topic: strings
syllabus: P08.12
answer: A, B, D
difficulty: medium

Consider the following C function intended to remove all occurrences of a character `ch` in-place from a null-terminated string `s`:

```c
void strip_char(char *s, char ch) {
    char *r = s;
    char *w = s;
    while (*r != '\0') {
        if (*r != ch) {
            *w++ = *r;
        }
        r++;
    }
}
```

Which of the following statements is/are **TRUE**?

(A) Executing `char buf[] = "banana"; strip_char(buf, 'a');` leaves `buf` containing `"bnnana"` because `strip_char` omits writing the new null terminator `'\0'`.
(B) Calling `strip_char("hello", 'e');` invokes undefined behavior at runtime because `"hello"` is a string literal stored in read-only memory.
(C) Whenever the last character before `'\0'` equals `ch`, the `while` loop reads past the original null terminator of `s`.
(D) If `ch` does not appear anywhere in `s` (for example, `char buf[] = "gate"; strip_char(buf, 'z');`), `buf` remains `"gate"` as a valid null-terminated string.

### Solution
- **(A) TRUE:** Tracing `buf = "banana"`: `r` skips `'a'` at indices 1, 3, 5, while `w` writes `'b'`, `'n'`, `'n'` into `buf[0..2]`. When `*r == '\0'` at index 6, the loop terminates without executing `*w = '\0'`. Indices `3..6` retain `'a','n','a','\0'`, so `buf` holds `"bnnana"`.
- **(B) TRUE:** `"hello"` is a string literal. When `r` passes `'h'`, `'l'`, `'l'`, `'o'`, `*w++ = *r` writes to read-only literal memory (overwriting `'e'` with `'l'`), causing undefined behavior.
- **(C) FALSE:** `r` increments only inside the loop and the condition `*r != '\0'` stops immediately when `r` reaches the original null terminator; it never reads past `'\0'`.
- **(D) TRUE:** When `ch` never appears in `s`, every non-null character is copied to its same position, leaving the original `'\0'` at the end intact.

## Q16
type: NAT
marks: 2
subject: programming-ds
topic: functions-and-recursion
syllabus: P10.4
answer: 55
difficulty: hard
pyq: 2013-42

Consider the following program written in a language with C-like syntax:

```c
int i = 1;
int a[5] = {2, 4, 6, 8, 10};

void proc(int x, int y) {
    y = y + 3;
    x = x + 2;
    y = y + x;
}

int main() {
    proc(i, a[i]);
    return 0;
}
```

Let $R$ be the value of `a[1] + 2 * a[3]` immediately after `proc(i, a[i])` returns when parameters are passed by **Call by Reference**, and let $N$ be the value of `a[1] + 2 * a[3]` immediately after `proc(i, a[i])` returns when parameters are passed by **Call by Name** (starting from the same initial state `i = 1`, `a = {2, 4, 6, 8, 10}`).

What is the value of $R + N$?

### Solution
1. **Call by Reference:**
   The locations of arguments are bound once at call entry (`i = 1`): `x` aliases `i`, and `y` aliases `a[1]`.
   - `y = y + 3;` $\implies$ `a[1] = 4 + 3 = 7`.
   - `x = x + 2;` $\implies$ `i = 1 + 2 = 3`.
   - `y = y + x;` $\implies$ `a[1] = a[1] + i = 7 + 3 = 10` (`y` still refers to `a[1]`).
   - State after return: `a[1] = 10`, `a[3] = 8`.
   - $R = 10 + 2 \times 8 = 26$.

2. **Call by Name:**
   Every occurrence of `x` is replaced by `i` and every occurrence of `y` is re-evaluated as `a[i]` at the point of use:
   - `a[i] = a[i] + 3;` (with `i = 1`) $\implies$ `a[1] = 4 + 3 = 7`.
   - `i = i + 2;` $\implies$ `i = 1 + 2 = 3`.
   - `a[i] = a[i] + i;` (now `i = 3`!) $\implies$ `a[3] = a[3] + 3 = 8 + 3 = 11`.
   - State after return: `a[1] = 7`, `a[3] = 11`.
   - $N = 7 + 2 \times 11 = 29$.

$$R + N = 26 + 29 = \mathbf{55}$$

## Q17
type: NAT
marks: 2
subject: programming-ds
topic: arrays-and-pointers
syllabus: P06.19
answer: 55
difficulty: hard
pyq: 2019-53

Consider the following C program:

```c
#include <stdio.h>

int main(void) {
    int a[] = {3, 1, 4, 1, 5, 9};
    int *p = a;
    int *q = a + 5;
    int acc = 0;
    while (p < q) {
        acc += (*p++) * (*q--);
        if (p <= q) {
            *p += 2;
        }
    }
    printf("%d\n", acc + a[2] + a[3]);
    return 0;
}
```

What integer value is printed by the program?

### Solution
Trace `p`, `q`, `acc`, and the array `a` iteration by iteration:

Initial: `a = {3, 1, 4, 1, 5, 9}`, `p = &a[0]`, `q = &a[5]`, `acc = 0`.

1. **Iteration 1 (`p = &a[0] < q = &a[5]`):**
   - `(*p++) * (*q--)` reads `a[0] * a[5] = 3 * 9 = 27`; `acc = 27`.
   - `p` advances to `&a[1]`, `q` moves back to `&a[4]`.
   - `p <= q` (`&a[1] <= &a[4]`) is true $\implies$ `*p += 2` updates `a[1] = 1 + 2 = 3`.
2. **Iteration 2 (`p = &a[1] < q = &a[4]`):**
   - `(*p++) * (*q--)` reads updated `a[1] * a[4] = 3 * 5 = 15`; `acc = 27 + 15 = 42`.
   - `p` advances to `&a[2]`, `q` moves back to `&a[3]`.
   - `p <= q` (`&a[2] <= &a[3]`) is true $\implies$ `*p += 2` updates `a[2] = 4 + 2 = 6`.
3. **Iteration 3 (`p = &a[2] < q = &a[3]`):**
   - `(*p++) * (*q--)` reads updated `a[2] * a[3] = 6 * 1 = 6`; `acc = 42 + 6 = 48`.
   - `p` advances to `&a[3]`, `q` moves back to `&a[2]`.
   - `p <= q` (`&a[3] <= &a[2]`) is **false**, so `a[3]` remains `1`.
4. Loop exits because `p < q` is false.

Final value: `acc + a[2] + a[3] = 48 + 6 + 1 =` **`55`**.

## Q18
type: MSQ
marks: 2
subject: programming-ds
topic: structures-and-memory
syllabus: P12.6
answer: A, C, D
difficulty: hard
pyq: 2021s2-35

Consider the following C program:

```c
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int val;
    struct Node *next;
};

int main(void) {
    struct Node *head = NULL, *t = NULL;
    int vals[] = {10, 20, 30, 40};
    for (int i = 0; i < 4; i++) {
        t = (struct Node *)malloc(sizeof(struct Node));
        t->val = vals[i];
        t->next = head;
        head = t;
    }
    struct Node *p = head;
    head = head->next;
    free(p);
    p = head->next;
    head->next = p->next;
    printf("%d %d\n", head->val, head->next->val);
    return 0;
}
```

Assuming all `malloc` calls succeed, which of the following statements is/are **TRUE**?

(A) The program prints `30 10`.
(B) At the moment `printf` executes, the linked list starting at `head` contains `3` reachable nodes with values `30`, `20`, and `10` in order.
(C) If `free(p);` were inserted immediately after `head->next = p->next;` (and before `printf`), the `printf` call would still print `30 10` without undefined behavior.
(D) Immediately after `free(p);` and before `p = head->next;`, `p` is a dangling pointer, whereas after `head->next = p->next;` the heap node holding `20` is leaked unless freed.

### Solution
Trace the linked structure created on the heap:

1. The `for` loop inserts each element of `{10, 20, 30, 40}` at the front (`t->next = head; head = t;`), building:
   $$\text{head} \to [40] \to [30] \to [20] \to [10] \to \texttt{NULL}$$
2. `struct Node *p = head; head = head->next; free(p);` moves `head` to `[30]` and frees `[40]`. Right after `free(p)`, `p` still holds the freed address (dangling pointer) until reassigned.
3. `p = head->next;` sets `p` to `[20]`.
4. `head->next = p->next;` links `[30]` directly to `[10]`, unlinking `[20]` without freeing it:
   $$\text{head} \to [30] \to [10] \to \texttt{NULL}, \qquad p \to [20] \to [10]$$

Now check each option:
- **(A) TRUE:** `head->val` is `30` and `head->next->val` is `10`.
- **(B) FALSE:** Node `[20]` was bypassed by `head->next = p->next;`, so only `2` nodes (`30` and `10`) remain in the list from `head`.
- **(C) TRUE:** `p` points to node `[20]`, while `head->next` already points to node `[10]`. Calling `free(p)` frees `[20]` without affecting `[30]` or `[10]`.
- **(D) TRUE:** `p` is dangling right after the first `free(p);`, and `[20]` becomes unreachable (leaked) once `head->next = p->next;` executes unless `free(p)` is called before `p` is lost or `main` exits.

## Q19
type: MCQ
marks: 2
subject: programming-ds
topic: program-reasoning
syllabus: P13.8
answer: C
difficulty: hard
pyq: 2017s2-37

Consider the following C function intended to compute the product $a \cdot b$ for non-negative integers $a \ge 0$ and $b \ge 0$ (assuming no integer overflow):

```c
int mul(int a, int b) {
    int x = a, y = b, res = 0;
    while (y > 0) {
        if (y % 2 == 1) {
            res = res + x;
        }
        x = x * 2;
        y = y / 2;
    }
    return res;
}
```

Which of the following assertions is a valid **loop invariant** that holds immediately before the `while` loop begins and at the end of every iteration of the loop?

(A) $\text{res} + x \cdot y = a \cdot b \;\land\; y > 0$
(B) $\text{res} \cdot y + x = a \cdot b \;\land\; y \ge 0$
(C) $\text{res} + x \cdot y = a \cdot b \;\land\; y \ge 0$
(D) $\text{res} = a \cdot b - x \;\land\; y \ge 0$

### Solution
Verify initialization, maintenance, and termination:

1. **Initialization (before the loop):** $x = a$, $y = b \ge 0$, $\text{res} = 0$.
   - (C) evaluates to $0 + a \cdot b = a \cdot b \land b \ge 0$, which is **TRUE**.
   - (A) fails when $b = 0$.
   - (B) gives $0 \cdot b + a = a \ne a \cdot b$ in general.
   - (D) gives $0 = a \cdot b - a$, false in general.
2. **Maintenance of (C):** Suppose $\text{res} + x \cdot y = a \cdot b$ and $y > 0$ at the start of an iteration:
   - If $y = 2k$ (even): $\text{res}' = \text{res}$, $x' = 2x$, $y' = k \ge 0 \implies \text{res}' + x' y' = \text{res} + 2xk = \text{res} + xy = a \cdot b$.
   - If $y = 2k + 1$ (odd): $\text{res}' = \text{res} + x$, $x' = 2x$, $y' = k \ge 0 \implies \text{res}' + x' y' = (\text{res} + x) + 2xk = \text{res} + x(2k + 1) = \text{res} + xy = a \cdot b$.
   In contrast, (A) fails at the end of the final iteration when $y$ becomes $0$.
3. **Termination:** When the loop exits, $y = 0$, so (C) yields $\text{res} + x \cdot 0 = a \cdot b \implies \text{res} = a \cdot b$.

## Q20
type: MCQ
marks: 2
subject: programming-ds
topic: program-reasoning
syllabus: P13.2
answer: A
difficulty: hard
pyq: 2021s1-48

Consider the following C function taking an integer array `A` of size $n \ge 1$ and an integer `x`:

```c
int eval(int A[], int n, int x) {
    int v = 0;
    int w = 0;
    for (int i = n - 1; i >= 0; i--) {
        w = w * x + v;
        v = v * x + A[i];
    }
    return w;
}
```

Let $P(x) = \sum_{i=0}^{n-1} A[i]\, x^i$. Assuming no integer overflow, what mathematical quantity does `eval(A, n, x)` return?

(A) The value of the first derivative $P'(x)$
(B) The value of the polynomial $P(x)$
(C) The value of $x \cdot P(x)$
(D) The value of the reversed polynomial $\sum_{i=0}^{n-1} A[n - 1 - i]\, x^i$

### Solution
Test on small $n$, e.g. $n = 3$ where $P(x) = A[0] + A[1]x + A[2]x^2$ and $P'(x) = A[1] + 2A[2]x$:

- Initially: $v = 0$, $w = 0$.
- $i = 2$:
  - $w = 0 \cdot x + 0 = 0$
  - $v = 0 \cdot x + A[2] = A[2]$
- $i = 1$:
  - $w = 0 \cdot x + A[2] = A[2]$
  - $v = A[2]x + A[1]$
- $i = 0$:
  - $w = A[2]x + (A[2]x + A[1]) = \mathbf{2A[2]x + A[1]} = P'(x)$
  - $v = A[2]x^2 + A[1]x + A[0] = P(x)$

In general, before step $i$, $v$ holds the Horner value of the upper sub-polynomial and $w$ holds its derivative; updating $w \leftarrow w x + v$ applies the product/Horner differentiation rule $(x \cdot Q(x))' = x Q'(x) + Q(x)$, so `eval` returns $P'(x)$ (while $v$ holds $P(x)$).

- **Why (B) is wrong:** `v` computes $P(x)$, whereas the function returns `w`.
- **Why (C) is wrong:** For $n = 1$ ($P(x) = A[0]$), `eval` returns `0`, not $x \cdot A[0]$.
- **Why (D) is wrong:** The loop scans from `n - 1` down to `0`, which puts $A[n-1]$ at the highest power of $x$, not the lowest.
