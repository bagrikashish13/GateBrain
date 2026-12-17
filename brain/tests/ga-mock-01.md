---
title: Aptitude · GA01 to GA02.10
duration: 45
created: 2026-12-17
description: GATE-level practice test covering every concept studied so far in GA01 (Numbers) and GA02.1–GA02.10 (Ratios, Variation, and Percentages).
---

## Q1
type: MCQ
marks: 1
subject: general-aptitude
topic: quantitative
section: General Aptitude
syllabus: GA01.1
answer: B
difficulty: easy

Let $x$ be an irrational number and $y$ be a non-zero rational number. Which one of the following statements MUST be true?

(A) $x + y$ is a rational number.
(B) $x \cdot y$ is an irrational number.
(C) $x^2$ is an irrational number.
(D) $\frac{x}{y}$ is a rational number.

### Solution
Since $y \neq 0$ is rational, suppose for contradiction that $x \cdot y = r$ were rational. Then $x = \frac{r}{y}$ would be a ratio of two rational numbers (with $y \neq 0$), making $x$ rational — contradicting that $x$ is irrational. Hence $x \cdot y$ MUST be irrational, so **(B)** is true.

- **(A) is false:** Take $x = \sqrt{2}$ and $y = 1$; then $\sqrt{2} + 1$ is irrational.
- **(C) is false:** Take $x = \sqrt{2}$; then $x^2 = 2$, which is rational.
- **(D) is false:** By the same closure argument as (B), $\frac{x}{y}$ must be irrational, not rational.

## Q2
type: MCQ
marks: 1
subject: general-aptitude
topic: quantitative
section: General Aptitude
syllabus: GA01.6
answer: B
difficulty: medium

The seven-digit integer $48A52B6$ is divisible by both $8$ and $9$, where $A$ and $B$ are single digits ($0 \le A, B \le 9$). What is the largest possible value of $A + B$?

(A) $9$
(B) $11$
(C) $13$
(D) $17$

### Solution
For divisibility by $8$, the number formed by the last three digits, $2B6$, must be divisible by $8$. Testing $B \in \{0, 1, \dots, 9\}$:
- $216 = 8 \times 27$ ($B = 1$)
- $256 = 8 \times 32$ ($B = 5$)
- $296 = 8 \times 37$ ($B = 9$)

All other values of $B$ leave a non-zero remainder mod $8$, so $B \in \{1, 5, 9\}$.

For divisibility by $9$, the sum of digits must be a multiple of $9$:
$$4 + 8 + A + 5 + 2 + B + 6 = 25 + A + B$$
Since $0 \le A, B \le 9$, we have $25 \le 25 + A + B \le 43$. The multiples of $9$ in this range are $27$ (giving $A + B = 2$) and $36$ (giving $A + B = 11$).

With $B = 5$, $A = 6$ gives $A + B = 11$ (and with $B = 9$, $A = 2$ also gives $11$). Thus the largest possible value of $A + B$ is **$11$**.

- **(A)** $9$ makes the digit sum $34$, which is not divisible by $9$.
- **(C)** $13$ makes the digit sum $38$, not divisible by $9$.
- **(D)** $17$ makes the digit sum $42$, not divisible by $9$.

## Q3
type: NAT
marks: 1
subject: general-aptitude
topic: quantitative
section: General Aptitude
syllabus: GA01.4
answer: 72
difficulty: easy

The HCF of two positive integers is $12$ and their LCM is $360$. Both integers are strictly greater than $12$, and their sum is $132$. What is the larger of the two integers?

### Solution
Since the HCF is $12$, write the two numbers as $12a$ and $12b$, where $\gcd(a, b) = 1$ and $a, b > 1$ (because both numbers are strictly greater than $12$).

Using $\text{HCF} \times \text{LCM} = \text{product}$:
$$12 \times 360 = (12a)(12b) \implies ab = \frac{360}{12} = 30$$

From the sum:
$$12a + 12b = 132 \implies a + b = 11$$

The coprime factor pairs of $30$ are $(1, 30)$, $(2, 15)$, $(3, 10)$, and $(5, 6)$. Only $(5, 6)$ satisfies $a + b = 11$ (and $a, b > 1$). Therefore, the two numbers are $12 \times 5 = 60$ and $12 \times 6 = 72$. The larger integer is **$72$**.

## Q4
type: NAT
marks: 1
subject: general-aptitude
topic: quantitative
section: General Aptitude
syllabus: GA01.7
answer: 1085
difficulty: easy

What is the smallest four-digit positive integer that leaves a remainder of $5$ when divided by each of $12$, $15$, and $18$?

### Solution
A number that leaves remainder $5$ when divided by $12$, $15$, and $18$ must be of the form
$$N = k \cdot \text{LCM}(12, 15, 18) + 5$$
for some integer $k \ge 0$.

Prime factorising: $12 = 2^2 \cdot 3$, $15 = 3 \cdot 5$, $18 = 2 \cdot 3^2$, so
$$\text{LCM}(12, 15, 18) = 2^2 \cdot 3^2 \cdot 5 = 180$$

Testing multiples of $180$:
- $k = 5 \implies 180 \times 5 + 5 = 905$ (three digits)
- $k = 6 \implies 180 \times 6 + 5 = 1085$ (smallest four-digit number)

Hence the answer is **$1085$**.

## Q5
type: MSQ
marks: 2
subject: general-aptitude
topic: quantitative
section: General Aptitude
syllabus: GA01.8
answer: A, C
difficulty: medium

Consider the positive integer $N = 2^5 \times 3^4 \times 5^3$. Which of the following statements is/are TRUE?

(A) The smallest positive integer $k$ such that $N \cdot k$ is a perfect square is $10$.
(B) The smallest positive integer $m$ such that $N \cdot m$ is a perfect cube is $150$.
(C) The greatest prime factor of $N + 1$ is strictly greater than $5$.
(D) When $N$ is divided by $7$, the remainder is $1$.

### Solution
- **(A) is TRUE:** For $N \cdot k$ to be a perfect square, every prime exponent must be even. In $N = 2^5 \cdot 3^4 \cdot 5^3$, the exponents of $2$ and $5$ are odd, so the smallest multiplier is $k = 2^1 \cdot 5^1 = 10$.
- **(B) is FALSE:** For $N \cdot m$ to be a perfect cube, every prime exponent must be a multiple of $3$. Here $2^5$ needs $2^1$ (to reach $2^6$), $3^4$ needs $3^2$ (to reach $3^6$), and $5^3$ already has an exponent divisible by $3$. So $m = 2^1 \cdot 3^2 = 18$, not $150$.
- **(C) is TRUE:** Since $N$ is a multiple of $2, 3,$ and $5$, $N + 1$ leaves remainder $1$ upon division by $2, 3,$ and $5$. Thus none of $2, 3, 5$ divides $N + 1$, and because $N + 1 > 1$, every prime factor of $N + 1$ (and hence its greatest prime factor) must be strictly greater than $5$.
- **(D) is FALSE:** Reduce each factor modulo $7$: $2^5 = 32 \equiv 4 \pmod 7$, $3^4 = 81 \equiv 4 \pmod 7$, and $5^3 = 125 \equiv 6 \equiv -1 \pmod 7$. Therefore $N \equiv 4 \times 4 \times (-1) = -16 \equiv 5 \pmod 7$, so the remainder is $5$, not $1$.

## Q6
type: MCQ
marks: 1
subject: general-aptitude
topic: quantitative
section: General Aptitude
syllabus: GA01.10
answer: B
difficulty: easy

What is the digit in the unit's place of $17^{25} + 24^{18} - 13^{12}$?

(A) $0$
(B) $2$
(C) $4$
(D) $8$

### Solution
Find the unit digit of each term using the cycle of its base's last digit:
1. $17^{25}$: last digit cycle of $7$ is $(7, 9, 3, 1)$ of period $4$. Since $25 = 4 \times 6 + 1$, $17^{25}$ ends in $7$.
2. $24^{18}$: last digit cycle of $4$ is $(4, 6)$ of period $2$. Since $18$ is even, $24^{18}$ ends in $6$.
3. $13^{12}$: last digit cycle of $3$ is $(3, 9, 7, 1)$ of period $4$. Since $12 = 4 \times 3$, $13^{12}$ ends in $1$.

Since $17^{25} > 13^{12}$, the overall value is positive, and its unit digit is the last digit of $7 + 6 - 1 = 12$, which is **$2$**.

- **(A)** comes from taking $3^{12} \equiv 3 \pmod{10}$ instead of $1$.
- **(C)** comes from taking $4^{18} \equiv 4$ and $3^{12} \equiv 7$.
- **(D)** comes from taking $4^{18} \equiv 4$ and $3^{12} \equiv 3$.

## Q7
type: MCQ
marks: 1
subject: general-aptitude
topic: quantitative
section: General Aptitude
syllabus: GA01.11
answer: C
difficulty: medium

A three-digit positive integer $N$ has digits $a, b, c$ from left to right (so $N = 100a + 10b + c$ with $a \ge 1$). When the hundreds digit $a$ and the units digit $c$ are interchanged, the new number is $297$ less than $N$. If $b = c$ and the sum of all three digits of $N$ is $15$, what is the value of $N$?

(A) $447$
(B) $645$
(C) $744$
(D) $843$

### Solution
The number obtained after interchanging $a$ and $c$ is $M = 100c + 10b + a$. Their difference is:
$$N - M = (100a + 10b + c) - (100c + 10b + a) = 99(a - c)$$

Given $N - M = 297$:
$$99(a - c) = 297 \implies a - c = 3 \implies a = c + 3$$

Using $b = c$ and $a + b + c = 15$:
$$(c + 3) + c + c = 15 \implies 3c = 12 \implies c = 4$$

Therefore $b = 4$ and $a = 7$, so $N = \mathbf{744}$. (Check: $744 - 447 = 297$.)

- **(A)** $447$ reverses $a$ and $c$ ($M$ instead of $N$).
- **(B)** $645$ has $a - c = 1$, giving a difference of $99$, not $297$.
- **(D)** $843$ has $a - c = 5$, giving a difference of $495$, not $297$.

## Q8
type: NAT
marks: 2
subject: general-aptitude
topic: quantitative
section: General Aptitude
syllabus: GA01.13
answer: 26
difficulty: hard
pyq: 2014s3-ga10

In an integer base $b > 1$, the addition equation
$$(235)_b + (146)_b = (414)_b$$
holds. What is the value of the number $(35)_b$ expressed in base $10$?

### Solution
Look at the units column of the addition in base $b$: adding $5$ and $6$ gives $11$ in base $10$, which produces a units digit of $4$ in base $b$ plus a carry of $1$ (since $5 + 6 < 2b$ when $b > 6$, as the digit $6$ requires $b \ge 7$). Thus:
$$5 + 6 = b + 4 \implies b = 7$$

Verify the remaining columns in base $7$:
- $7$'s place: $3 + 4 + 1\text{ (carry)} = 8 = 1 \cdot 7 + 1 \to$ digit $1$, carry $1$.
- $7^2$'s place: $2 + 1 + 1\text{ (carry)} = 4 \to$ digit $4$.
This matches $(414)_7$ exactly. (Equivalently, $3b^2 + 7b + 11 = 4b^2 + b + 4 \implies b = 7$.)

Now convert $(35)_7$ to base $10$:
$$(35)_7 = 3 \times 7^1 + 5 \times 7^0 = 21 + 5 = \mathbf{26}$$

## Q9
type: MCQ
marks: 2
subject: general-aptitude
topic: quantitative
section: General Aptitude
syllabus: GA01.14
answer: C
difficulty: medium

A binary operator $\odot$ on real numbers is defined by
$$a \odot b = ab - 2a - 2b + 6$$
If $e$ is the identity element of $\odot$ (meaning $x \odot e = x$ for every real number $x$), what is the value of $(4 \odot 5) - e$?

(A) $2$
(B) $3$
(C) $5$
(D) $8$

### Solution
First, evaluate $4 \odot 5$:
$$4 \odot 5 = (4)(5) - 2(4) - 2(5) + 6 = 20 - 8 - 10 + 6 = 8$$

Next, find the identity element $e$ such that $x \odot e = x$ holds for **all** real numbers $x$:
$$xe - 2x - 2e + 6 = x \implies x(e - 3) + (6 - 2e) = 0$$

For this to hold for every $x$, both the coefficient of $x$ and the constant term must be zero:
$$e - 3 = 0 \quad \text{and} \quad 6 - 2e = 0 \implies e = 3$$

Therefore:
$$(4 \odot 5) - e = 8 - 3 = \mathbf{5}$$

- **(A)** comes from assuming $e = 6$ (the constant term in $\odot$).
- **(B)** is $e$ alone, forgetting to compute $(4 \odot 5) - e$.
- **(D)** is $4 \odot 5$ alone, assuming $e = 0$.

## Q10
type: MCQ
marks: 1
subject: general-aptitude
topic: quantitative
section: General Aptitude
syllabus: GA02.2
answer: C
difficulty: easy

A sum of money is divided among Aman, Bhavna, and Chetan in the ratio $4 : 7 : 9$. If Chetan receives ₹$600$ more than Aman, what is the total sum of money distributed (in ₹)?

(A) $1440$
(B) $1800$
(C) $2400$
(D) $3000$

### Solution
Let one part be $k$. The shares of Aman, Bhavna, and Chetan are $4k$, $7k$, and $9k$, respectively.

Chetan receives $9k - 4k = 5k$ more than Aman, so:
$$5k = 600 \implies k = 120$$

The total sum is $4k + 7k + 9k = 20k = 20 \times 120 =$ ₹**$2400$**.

- **(A)** comes from computing $12 \times 120$ (ignoring Bhavna or Aman's share).
- **(B)** comes from taking $15 \times 120$.
- **(D)** comes from wrongly taking $k = 150$ ($600 / 4$).

## Q11
type: NAT
marks: 1
subject: general-aptitude
topic: quantitative
section: General Aptitude
syllabus: GA02.3
answer: 120
difficulty: easy

A water tank is $\frac{3}{8}$ full. After $35$ litres of water are poured into it, the tank becomes $\frac{2}{3}$ full. What is the total capacity of the tank (in litres)?

### Solution
Let the total capacity of the tank be $C$ litres. The added water accounts for the difference between $\frac{2}{3}$ and $\frac{3}{8}$ of $C$:
$$\left(\frac{2}{3} - \frac{3}{8}\right)C = 35$$

Using a common denominator of $24$:
$$\frac{16 - 9}{24} C = \frac{7}{24} C = 35 \implies C = 35 \times \frac{24}{7} = 5 \times 24 = \mathbf{120}$$

The capacity of the tank is **$120$** litres.

## Q12
type: MCQ
marks: 2
subject: general-aptitude
topic: quantitative
section: General Aptitude
syllabus: GA02.4
answer: A
difficulty: medium

A fruit stall stocks apples, oranges, and bananas. The ratio of the number of apples to oranges is $3 : 4$, and the ratio of the number of oranges to bananas is $6 : 5$. The prices per piece of apples, oranges, and bananas are in the ratio $4 : 3 : 2$. What is the ratio of the total value of apples to that of oranges to that of bananas in the stall?

(A) $9 : 9 : 5$
(B) $6 : 9 : 5$
(C) $9 : 12 : 10$
(D) $12 : 12 : 5$

### Solution
First combine the two quantity ratios by making the common term (oranges) equal to $\text{LCM}(4, 6) = 12$:
- Apples : Oranges $= 3 : 4 = 9 : 12$
- Oranges : Bananas $= 6 : 5 = 12 : 10$

So the quantity ratio is $\text{Apples} : \text{Oranges} : \text{Bananas} = 9 : 12 : 10$.

Now multiply each quantity ratio by its corresponding price ratio ($4 : 3 : 2$):
$$\text{Value ratio} = (9 \times 4) : (12 \times 3) : (10 \times 2) = 36 : 36 : 20$$

Dividing all three terms by $4$ simplifies this to **$9 : 9 : 5$**.

- **(B)** comes from multiplying $3 : 4 : 5$ without aligning the common term.
- **(C)** is the combined quantity ratio, forgetting the price ratio.
- **(D)** simplifies $36 : 36 : 20$ inconsistently by dividing only the last term by $4$ or the first two by $3$.

## Q13
type: MCQ
marks: 2
subject: general-aptitude
topic: quantitative
section: General Aptitude
syllabus: GA02.5
answer: C
difficulty: hard
pyq: 2021s2-ga8

Two jars $X$ and $Y$ initially contain marbles in the ratio $7 : 4$. First, $11$ marbles are moved from jar $X$ into jar $Y$, and then $17$ new marbles are added to jar $Y$. The ratio of the number of marbles in $X$ to $Y$ now becomes $3 : 4$. How many marbles were in jar $X$ initially?

(A) $32$
(B) $45$
(C) $56$
(D) $88$

### Solution
Let the initial numbers of marbles in $X$ and $Y$ be $7k$ and $4k$, respectively.

- After moving $11$ marbles from $X$ to $Y$: $X$ has $7k - 11$ and $Y$ has $4k + 11$.
- After adding $17$ more marbles to $Y$: $Y$ has $4k + 11 + 17 = 4k + 28$.

Setting up the new ratio:
$$\frac{7k - 11}{4k + 28} = \frac{3}{4}$$

Cross-multiplying:
$$4(7k - 11) = 3(4k + 28) \implies 28k - 44 = 12k + 84 \implies 16k = 128 \implies k = 8$$

Thus the initial number of marbles in $X$ was $7k = 7 \times 8 =$ **$56$**. (Check: $X = 56, Y = 32 \to 45, 43 \to 45, 60 = 3 : 4$.)

- **(A)** $32$ is the initial number of marbles in $Y$.
- **(B)** $45$ is the final number of marbles in $X$, not the initial count.
- **(D)** $88$ is the initial total in both jars ($56 + 32$).

## Q14
type: MCQ
marks: 2
subject: general-aptitude
topic: quantitative
section: General Aptitude
syllabus: GA02.6
answer: C
difficulty: medium

For positive real numbers $x$ and $y$, suppose
$$\frac{3x - y}{x + 2y} = \frac{5}{4}$$
What is the value of $\frac{3x^2 - y^2}{x^2 + y^2}$?

(A) $\frac{5}{11}$
(B) $\frac{7}{5}$
(C) $\frac{11}{5}$
(D) $\frac{13}{5}$

### Solution
Cross-multiply the given ratio equation:
$$4(3x - y) = 5(x + 2y)$$
$$12x - 4y = 5x + 10y \implies 7x = 14y \implies x = 2y$$

Substitute $x = 2y$ into the target expression (since $y > 0$, $y^2$ cancels):
$$\frac{3x^2 - y^2}{x^2 + y^2} = \frac{3(2y)^2 - y^2}{(2y)^2 + y^2} = \frac{12y^2 - y^2}{4y^2 + y^2} = \frac{11y^2}{5y^2} = \mathbf{\frac{11}{5}}$$

- **(A)** is the reciprocal $\frac{5}{11}$.
- **(B)** comes from forgetting to square the factor of $2$ in $3(2y)^2$, computing $6 - 1 = 5$ or similar slip.
- **(D)** comes from adding $y^2$ in the numerator ($12 + 1 = 13$) instead of subtracting.

## Q15
type: MCQ
marks: 2
subject: general-aptitude
topic: quantitative
section: General Aptitude
syllabus: GA02.8
answer: D
difficulty: hard
pyq: ME2020s2-ga9

Three positive quantities $P, Q,$ and $R$ satisfy the relation that $\frac{P \cdot R^2}{Q}$ is always a positive constant. Which one of the following statements is FALSE?

(A) For a fixed $R$, $P$ is directly proportional to $Q$.
(B) For a fixed $Q$, $P$ is inversely proportional to $R^2$.
(C) If both $Q$ and $R$ are doubled, then $P$ becomes half of its original value.
(D) If $P$ is multiplied by $4$ while $Q$ remains fixed, then $R$ must be multiplied by $2$.

### Solution
Let $\frac{P \cdot R^2}{Q} = k$ for a positive constant $k$, so $P = \frac{k Q}{R^2}$.

- **(A) is TRUE:** When $R$ is fixed, $\frac{k}{R^2}$ is constant, so $P \propto Q$.
- **(B) is TRUE:** When $Q$ is fixed, $kQ$ is constant, so $P \propto \frac{1}{R^2}$.
- **(C) is TRUE:** Replacing $Q$ by $2Q$ and $R$ by $2R$ gives $P' = \frac{k(2Q)}{(2R)^2} = \frac{2kQ}{4R^2} = \frac{1}{2}P$.
- **(D) is FALSE:** If $P$ becomes $4P$ while $Q$ is fixed, then $4P \cdot (R')^2 = P \cdot R^2 \implies (R')^2 = \frac{R^2}{4} \implies R' = \frac{R}{2}$ (since $R > 0$). Thus $R$ must be **halved**, not multiplied by $2$.

## Q16
type: MCQ
marks: 2
subject: general-aptitude
topic: quantitative
section: General Aptitude
syllabus: GA02.10
answer: C
difficulty: medium

In an office budget, the amount allocated to Books is ₹$4{,}500$, which is $25\%$ more than the amount allocated to Stationery. The amount allocated to Travel is $40\%$ of the combined allocation of Books and Stationery. What is the amount allocated to Travel (in ₹)?

(A) $3000$
(B) $3150$
(C) $3240$
(D) $4050$

### Solution
Books is $25\%$ more than Stationery, so the base is Stationery ($S$):
$$1.25\, S = 4500 \implies S = \frac{4500}{1.25} = 3600$$
(Equivalently, by base shift, Stationery is $\frac{25}{100 + 25} \times 100 = 20\%$ less than Books: $4500 - 20\%\text{ of }4500 = 4500 - 900 = 3600$.)

Combined allocation for Books and Stationery:
$$4500 + 3600 = 8100$$

Travel is $40\%$ of this combined amount:
$$\frac{40}{100} \times 8100 = 40 \times 81 = \mathbf{3240}$$

- **(A)** comes from guessing $S = 3000$ ($4500 + 3000 = 7500$, $40\% = 3000$).
- **(B)** is the classic base-shift trap: taking Stationery as $25\%$ less than Books ($4500 \times 0.75 = 3375$, giving $40\%$ of $7875 = 3150$).
- **(D)** takes $S = 4500 \times 1.25 = 5625$ ($40\%$ of $10125 = 4050$).
