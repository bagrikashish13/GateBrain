---
title: Test Series · TOC 01
duration: 60
created: 2027-01-01
description: 20 TOC questions, 30 marks (10 real PYQs + 10 new; level 2 GATE). First 10 are 1-mark, last 10 are 2-mark. Goal is 16 attempts.
paper: pyq
---

## Q1
type: MCQ
marks: 1
subject: toc
topic: context-free-languages
answer: C
difficulty: easy
pyq: 2021s1-1

Suppose that $L_1$ is a regular language and $L_2$ is a context-free language. Which one of the following languages is NOT necessarily context-free?

(A) $L_1 \cap L_2$
(B) $L_1 \cdot L_2$
(C) $L_1 - L_2$
(D) $L_1 \cup L_2$

### Solution
*Real PYQ: GATE CSE 2021 Set 1, Q1.*

Rewrite the difference: $L_1 - L_2 = L_1 \cap \overline{L_2}$. Context-free languages are **not** closed under complement, so $\overline{L_2}$ may not be context-free. Take $L_1 = \Sigma^*$: then $L_1 - L_2$ is exactly $\overline{L_2}$.

- **(A)** CFL ∩ regular is always context-free.
- **(B), (D)** A regular language is also context-free, and CFLs are closed under concatenation and union.

**Trap:** $L_2 - L_1$ (CFL minus regular) *is* always context-free. The order matters.

## Q2
type: NAT
marks: 1
subject: toc
topic: regular-expressions-finite-automata
answer: 4
difficulty: easy
pyq: 2017s1-22

Consider the language $L$ given by the regular expression $(a + b)^* b (a + b)$ over the alphabet $\{a, b\}$. The smallest number of states needed in a deterministic finite-state automaton (DFA) accepting $L$ is ________.

### Solution
*Real PYQ: GATE CSE 2017 Set 1, Q22.*

$L$ = strings whose **second symbol from the end** is $b$. The DFA has to remember the last two symbols:

| Last two symbols | Accept? | on $a$ | on $b$ |
|---|---|---|---|
| $aa$ (also the start) | no | $aa$ | $ab$ |
| $ab$ | no | $ba$ | $bb$ |
| $ba$ | yes | $aa$ | $ab$ |
| $bb$ | yes | $ba$ | $bb$ |

No two of them can be merged, so the answer is $2^2 = \mathbf{4}$.

**Rule:** "the $k$-th symbol **from the end** is $b$" needs $2^k$ states.

## Q3
type: MSQ
marks: 1
subject: toc
topic: regular-expressions-finite-automata
answer: A, B
difficulty: easy

Which of the following regular expressions represent(s) the set of all strings over $\{a, b\}$ that contain **at most one** $b$?

(A) $a^* (\varepsilon + b)\, a^*$
(B) $a^* + a^* b\, a^*$
(C) $a^* b^* a^*$
(D) $a^* + b\,a^* + a^* b$

### Solution
At most one $b$ means: no $b$ at all ($a^*$), or exactly one $b$ with any number of $a$s on both sides ($a^* b a^*$).

- **(A) TRUE:** choose $\varepsilon$ for no $b$, or $b$ for exactly one.
- **(B) TRUE:** the two cases written one by one.
- **(C) FALSE:** $b^*$ can give many $b$s, so $bb$ is generated.
- **(D) FALSE:** $aba$ is missing. Here the $b$ can only be the first or the last symbol.

**Tip:** look for one string that is extra, or one that is missing.

## Q4
type: NAT
marks: 1
subject: toc
topic: regular-expressions-finite-automata
answer: 21
difficulty: medium

The number of strings of length $7$ in the language of the regular expression $(a + bb)^*$ is ________.

### Solution
Every string is a row of blocks, each block being $a$ (length 1) or $bb$ (length 2). A string can be cut into these blocks in only one way, so counting strings is the same as counting rows of blocks.

Let $f(n)$ be the number of strings of length $n$. The last block is $a$ or $bb$:

$$f(n) = f(n-1) + f(n-2), \quad f(0) = 1,\; f(1) = 1$$

| $n$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $f(n)$ | 1 | 1 | 2 | 3 | 5 | 8 | 13 | **21** |

**Trap:** starting with $f(0) = 0$. The empty string is in the language, so $f(0) = 1$.

## Q5
type: MCQ
marks: 1
subject: toc
topic: regular-languages
answer: D
difficulty: medium
pyq: 2019-15

For $\Sigma = \{a, b\}$, let us consider the regular language $L = \{x \mid x = a^{2+3k} \text{ or } x = b^{10+12k},\; k \ge 0\}$. Which one of the following can be a pumping length (the constant guaranteed by the pumping lemma) for $L$?

(A) 3
(B) 5
(C) 9
(D) 24

### Solution
*Real PYQ: GATE CSE 2019, Q15.*

If $p$ is a pumping length, **every** string of $L$ with length at least $p$ must be pumpable.

Look at the string $b^{10}$. Take away any $y$ (that is $i = 0$) and what is left is shorter than 10, so it is not in $L$. So $b^{10}$ can't be pumped, and $p$ has to be **more than 10**. That removes 3, 5 and 9.

$p = 24$ works: a string $a^{2+3k}$ of length $\ge 24$ pumps with $y = aaa$, and a string $b^{10+12k}$ of length $\ge 24$ has $k \ge 2$, so it pumps with $y = b^{12}$ (which fits in the first 24 symbols).

## Q6
type: MCQ
marks: 1
subject: toc
topic: regular-languages
answer: C
difficulty: medium

Which one of the following languages over $\{a, b\}$ is **NOT regular**?

(A) $\{a^n b^m \mid n, m \ge 0 \text{ and } n - m \text{ is divisible by } 3\}$
(B) $\{xy \mid x, y \in \{a, b\}^*,\; |x| = |y|\}$
(C) $\{a^n b^m \mid n \ge m \ge 0\}$
(D) $\{w \mid w \text{ has equally many occurrences of } ab \text{ and of } ba \text{ as substrings}\}$

### Solution
Ask each time: is a **fixed** amount of memory enough?

- **(C) NOT regular:** to check $n \ge m$ the machine must remember the full count of $a$s, which has no limit.
- **(A) regular:** only $n \bmod 3$ and $m \bmod 3$ matter, and that is finite memory.
- **(B) regular:** $x$ and $y$ are free, so this is just "all strings of even length".
- **(D) regular:** reading a string, every switch $a \to b$ must be followed by a switch $b \to a$ before the next one, so the two counts never differ by more than 1. They are equal exactly when the string is empty or its first and last symbols are the same.

**Trap:** (B) and (D) *look* like counting or matching, but no unbounded count is needed.

## Q7
type: MCQ
marks: 1
subject: toc
topic: context-free-grammars-pda
answer: C
difficulty: easy
pyq: 2017s2-16

Identify the language generated by the following grammar, where $S$ is the start variable.

$$S \to XY$$
$$X \to aX \mid a$$
$$Y \to aYb \mid \varepsilon$$

(A) $\{a^m b^n \mid m \ge n,\; n > 0\}$
(B) $\{a^m b^n \mid m \ge n,\; n \ge 0\}$
(C) $\{a^m b^n \mid m > n,\; n \ge 0\}$
(D) $\{a^m b^n \mid m > n,\; n > 0\}$

### Solution
*Real PYQ: GATE CSE 2017 Set 2, Q16.*

Read each variable alone:

- $X$ gives $a^+$: **at least one** $a$.
- $Y$ gives $a^k b^k$ with $k \ge 0$.

Together: $a^{j+k} b^k$ with $j \ge 1$. So there are strictly more $a$s than $b$s, and zero $b$s is allowed: $m > n,\; n \ge 0$.

- **(A), (B)** allow $m = n$, such as $ab$, which can't be generated.
- **(D)** leaves out $a$, which is generated ($X \to a,\; Y \to \varepsilon$).

## Q8
type: NAT
marks: 1
subject: toc
topic: context-free-grammars-pda
answer: 3
difficulty: medium

Consider the grammar with start symbol $S$:

$$S \to aSb \mid aSbb \mid \varepsilon$$

The number of **distinct strings** of length $12$ generated by the grammar is ________.

### Solution
Each step adds one $a$, and either one or two $b$s. So the language is $\{a^n b^m \mid n \le m \le 2n\}$.

For length 12 we need $n + m = 12$ and $n \le m \le 2n$:

- $n \le 12 - n$ gives $n \le 6$.
- $12 - n \le 2n$ gives $n \ge 4$.

So $n = 4, 5, 6$, that is $a^4b^8,\; a^5b^7,\; a^6b^6$: **3** strings.

**Trap:** counting derivations. The order in which the two rules are used doesn't change the string.

## Q9
type: MCQ
marks: 1
subject: toc
topic: turing-machines-undecidability
answer: B
difficulty: easy
pyq: 2018-7

The set of all recursively enumerable languages is:

(A) closed under complementation
(B) closed under intersection
(C) a subset of the set of all recursive languages
(D) an uncountable set

### Solution
*Real PYQ: GATE CSE 2018, Q7.*

- **(B) TRUE:** run both machines on the input, one after the other, and accept if both accept.
- **(A) FALSE:** the halting language is RE, but its complement is not.
- **(C) FALSE:** it is the other way round, recursive ⊂ RE.
- **(D) FALSE:** each RE language has a Turing machine, and every Turing machine is a finite string. So there are only countably many.

## Q10
type: MSQ
marks: 1
subject: toc
topic: turing-machines-undecidability
answer: A, B
difficulty: medium

Let $A$ and $B$ be languages over $\Sigma$ such that $A$ and $\overline{A}$ are both recursively enumerable, while $B$ is recursively enumerable and $\overline{B}$ is not. Which of the following is/are **ALWAYS TRUE**?

(A) $A \cap B$ is recursively enumerable.
(B) $\overline{A} \cup B$ is recursively enumerable.
(C) $B - A$ is recursive.
(D) $A - B$ is recursively enumerable.

### Solution
First translate: $A$ and $\overline{A}$ both RE means $A$ is **recursive**. $B$ is RE but **not** recursive.

- **(A) TRUE:** both are RE, and RE languages are closed under intersection.
- **(B) TRUE:** $\overline{A}$ is RE (given) and $B$ is RE, and RE languages are closed under union.
- **(C) FALSE:** take $A = \emptyset$. Then $B - A = B$, which is not recursive.
- **(D) FALSE:** $A - B = A \cap \overline{B}$. Take $A = \Sigma^*$. Then it is $\overline{B}$, which is not RE.

**Tip:** to break an "always", try $\emptyset$ and $\Sigma^*$ first.

## Q11
type: NAT
marks: 2
subject: toc
topic: regular-expressions-finite-automata
answer: 6
difficulty: medium
pyq: 2020-51

Consider the following language.

$$L = \{x \in \{a, b\}^* \mid \text{number of } a\text{'s in } x \text{ is divisible by } 2 \text{ but not divisible by } 3\}$$

The minimum number of states in a DFA that accepts $L$ is ________.

### Solution
*Real PYQ: GATE CSE 2020, Q51.*

Only the number of $a$s matters, and both conditions are known from its remainder mod 6. Call the states $0, 1, \dots, 5$; an $a$ moves one step round the circle, a $b$ stays.

Divisible by 2 but not by 3: remainders **2 and 4** are final.

Can any states merge? See which numbers of extra $a$s lead to acceptance:

| State | extra $a$s (mod 6) that accept |
|---|---|
| 0 | 2, 4 |
| 1 | 1, 3 |
| 2 | 0, 2 |
| 3 | 5, 1 |
| 4 | 4, 0 |
| 5 | 3, 5 |

All six rows are different, so nothing merges: **6** states.

## Q12
type: MCQ
marks: 2
subject: toc
topic: regular-expressions-finite-automata
answer: C
difficulty: medium
pyq: 2017s2-39

Let $\delta$ denote the transition function and $\hat{\delta}$ denote the extended transition function of the $\varepsilon$-NFA whose transition table is given below:

| $\delta$ | $\varepsilon$ | $a$ | $b$ |
|---|---|---|---|
| $\to q_0$ | $\{q_2\}$ | $\{q_1\}$ | $\{q_0\}$ |
| $q_1$ | $\{q_2\}$ | $\{q_2\}$ | $\{q_3\}$ |
| $q_2$ | $\{q_0\}$ | $\emptyset$ | $\emptyset$ |
| $q_3$ | $\emptyset$ | $\emptyset$ | $\{q_2\}$ |

Then $\hat{\delta}(q_2, aba)$ is

(A) $\emptyset$
(B) $\{q_0, q_1, q_3\}$
(C) $\{q_0, q_1, q_2\}$
(D) $\{q_0, q_2, q_3\}$

### Solution
*Real PYQ: GATE CSE 2017 Set 2, Q39.*

Repeat: read a symbol, then take the $\varepsilon$-closure.

Closures: $q_0 \to \{q_0, q_2\}$, $q_1 \to \{q_0, q_1, q_2\}$, $q_2 \to \{q_0, q_2\}$, $q_3 \to \{q_3\}$.

1. **Start:** closure of $q_2$ = $\{q_0, q_2\}$.
2. **Read $a$:** $q_0 \to q_1$, $q_2 \to$ nothing. Closure of $q_1$ = $\{q_0, q_1, q_2\}$.
3. **Read $b$:** $q_0 \to q_0$, $q_1 \to q_3$. Closure = $\{q_0, q_2, q_3\}$.
4. **Read $a$:** $q_0 \to q_1$, the others nothing. Closure of $q_1$ = $\{q_0, q_1, q_2\}$.

- **(D)** is the set after only $ab$.
- **(A)** forgets the closure **before** the first symbol: $q_2$ itself has no move on $a$.

## Q13
type: NAT
marks: 2
subject: toc
topic: regular-expressions-finite-automata
answer: 7
difficulty: hard
pyq: 2007-29

Let $L$ be the set of all strings over $\{a, b\}$ in which the number of $a$'s is divisible by $3$ and **no two $a$'s are adjacent**. The minimum number of states in a DFA that accepts $L$ is ________.

### Solution
*Calibrated on GATE CSE 2007, Q29.*

What has to be remembered: the number of $a$s mod 3, **and** whether the last symbol was $a$ (then another $a$ kills the string).

| State | on $a$ | on $b$ | Final? |
|---|---|---|---|
| $(0, \text{not } a)$, start | $(1, a)$ | $(0, \text{not } a)$ | yes |
| $(1, a)$ | dead | $(1, \text{not } a)$ | no |
| $(1, \text{not } a)$ | $(2, a)$ | $(1, \text{not } a)$ | no |
| $(2, a)$ | dead | $(2, \text{not } a)$ | no |
| $(2, \text{not } a)$ | $(0, a)$ | $(2, \text{not } a)$ | no |
| $(0, a)$ | dead | $(0, \text{not } a)$ | yes |
| dead | dead | dead | no |

That is $3 \times 2 + 1 = 7$. Check that nothing merges:

- Different counts: after a $b$, they need different numbers of further $a$s to reach a multiple of 3.
- Same count, "last was $a$" or not: one goes to dead on $a$, the other can still be completed.
- The dead state accepts nothing, and every other state can still reach a final one.

So the answer is **7**.

**Trap:** 6 (forgetting the dead state), or merging the two final states because both accept.

## Q14
type: MCQ
marks: 2
subject: toc
topic: context-free-languages
answer: B
difficulty: medium
pyq: 2018-35

Consider the following languages:

- **I.** $\{a^m b^n c^p d^q \mid m + p = n + q, \text{ where } m, n, p, q \ge 0\}$
- **II.** $\{a^m b^n c^p d^q \mid m = n \text{ and } p = q, \text{ where } m, n, p, q \ge 0\}$
- **III.** $\{a^m b^n c^p d^q \mid m = n = p \text{ and } p \ne q, \text{ where } m, n, p, q \ge 0\}$
- **IV.** $\{a^m b^n c^p d^q \mid mn = p + q, \text{ where } m, n, p, q \ge 0\}$

Which of the above languages are context-free?

(A) I and IV only
(B) I and II only
(C) II and III only
(D) II and IV only

### Solution
*Real PYQ: GATE CSE 2018, Q35.*

- **I, context-free:** keep $m - n + p - q$ on the stack. Each $a$ or $c$ adds 1, each $b$ or $d$ takes away 1. If the total goes below zero, push a second kind of symbol to count the debt. Accept when it ends at 0.
- **II, context-free:** it is $\{a^m b^m\}$ followed by $\{c^p d^p\}$. Push, pop, then push, pop again.
- **III, not:** three equal counts $m = n = p$ already need more than one stack.
- **IV, not:** the stack would have to multiply $m$ and $n$.

So I and II only.

## Q15
type: NAT
marks: 2
subject: toc
topic: context-free-grammars-pda
answer: 8
difficulty: medium

Consider the pushdown automaton $M = (\{p, q\}, \{a, b, c\}, \{X, Z\}, \delta, p, Z, \{q\})$, where $Z$ is the initial stack symbol and $M$ accepts by **final state**. Its only transitions are:

$$\delta(p, a, Z) = (p, XZ) \qquad \delta(p, a, X) = (p, XX)$$
$$\delta(p, c, Z) = (q, Z) \qquad \delta(p, c, X) = (q, X)$$
$$\delta(q, b, X) = (q, \varepsilon)$$

The number of strings of length $15$ accepted by $M$ is ________.

### Solution
Read the machine state by state:

- In $p$, every $a$ pushes one $X$.
- One $c$ moves to $q$ and leaves the stack alone.
- In $q$, every $b$ pops one $X$. With no $X$ left, a further $b$ has no move.

$q$ is the **final state**, and the stack doesn't have to be empty. So the language is $\{a^n c\, b^m \mid m \le n\}$.

Length 15: $n + 1 + m = 15$, so $n + m = 14$ with $m \le n$. That gives $m = 0, 1, \dots, 7$: **8** strings.

**Trap:** demanding an empty stack gives only $a^7 c\, b^7$, one string. Read how the machine accepts first.

## Q16
type: MSQ
marks: 2
subject: toc
topic: context-free-languages
answer: A, B
difficulty: hard
pyq: 2014s3-36

Which of the following languages is/are **deterministic** context-free?

(A) $\{a^n b^n \mid n \ge 0\} \cup \{a^n c^{2n} \mid n \ge 0\}$
(B) $\{a^n b^m \mid n \ne m,\; n, m \ge 0\}$
(C) $\{a^n b^n \mid n \ge 0\} \cup \{a^n b^{2n} \mid n \ge 0\}$
(D) $\{w \in \{a, b\}^* \mid w = w^R\}$

### Solution
*Calibrated on GATE CSE 2014 Set 3, Q36.*

All four are context-free. The question is whether the machine ever has to **guess**.

- **(A) deterministic:** push one symbol for each $a$. The next symbol tells which case it is: on $b$s pop one for each $b$, on $c$s pop one for every two $c$s. No guess.
- **(B) deterministic:** push the $a$s and pop for the $b$s. Accept if symbols are left over, or if more $b$s come after the count reaches zero. In every step only one move is possible.
- **(C) not:** after the $a$s, the machine sees $b$s in both cases. It can't know whether to pop one symbol for each $b$ or for every two, so it has to guess.
- **(D) not:** these are the palindromes, and nothing marks the middle, so the machine must guess where it is.

**The contrast to remember:** (A) and (C) look alike. In (A) the next letter tells the case, in (C) it doesn't.

## Q17
type: MCQ
marks: 2
subject: toc
topic: turing-machines-undecidability
answer: A
difficulty: medium
pyq: 2020-26

Which of the following languages are undecidable? Note that $\langle M \rangle$ indicates encoding of the Turing machine $M$.

- $L_1 = \{\langle M \rangle \mid L(M) = \emptyset\}$
- $L_2 = \{\langle M, w, q \rangle \mid M \text{ on input } w \text{ reaches state } q \text{ in exactly } 100 \text{ steps}\}$
- $L_3 = \{\langle M \rangle \mid L(M) \text{ is not recursive}\}$
- $L_4 = \{\langle M \rangle \mid L(M) \text{ contains at least } 21 \text{ members}\}$

(A) $L_1$, $L_3$, and $L_4$ only
(B) $L_1$ and $L_3$ only
(C) $L_2$ and $L_3$ only
(D) $L_2$, $L_3$, and $L_4$ only

### Solution
*Real PYQ: GATE CSE 2020, Q26.*

**Rice's theorem:** any property of the **language** $L(M)$ that some machines have and others don't is undecidable.

- $L_1$ (empty), $L_3$ (not recursive) and $L_4$ (at least 21 strings) are all such properties: **undecidable**.
- $L_2$ is about the **steps** of the machine, and the number is fixed. Run $M$ on $w$ for 100 steps and look: **decidable**.

So $L_1, L_3, L_4$ only.

**Tip:** ask first, "is this about the language, or about a fixed number of steps?"

## Q18
type: MSQ
marks: 2
subject: toc
topic: turing-machines-undecidability
answer: A, C
difficulty: hard
pyq: 2018-36

Let $G$ and $H$ be context-free grammars and $r$ a regular expression, all over the alphabet $\{0, 1\}$. Which of the following problems is/are **DECIDABLE**?

(A) Given $G$ and $r$, is $L(G) \subseteq L(r)$?
(B) Given $G$ and $r$, is $L(r) \subseteq L(G)$?
(C) Given $G$, does $L(G)$ contain at least $100$ strings?
(D) Given $G$ and $H$, is $L(G) \cap L(H) = \emptyset$?

### Solution
*Calibrated on GATE CSE 2018, Q36.*

For a CFG we **can** decide membership, emptiness and finiteness. Try to turn each question into one of those.

- **(A) DECIDABLE:** $L(G) \subseteq L(r)$ exactly when $L(G) \cap \overline{L(r)} = \emptyset$. $\overline{L(r)}$ is regular, so the intersection is context-free, and emptiness is decidable.
- **(B) UNDECIDABLE:** take $r = (0 + 1)^*$. The question becomes "is $L(G) = \Sigma^*$?", which is undecidable.
- **(C) DECIDABLE:** check finiteness. Infinite: the answer is yes. Finite: the grammar gives a limit on the length of the longest string, so test every string up to that length and count.
- **(D) UNDECIDABLE:** the intersection of two CFLs need not be a CFL, and its emptiness is a standard undecidable problem.

**Trap:** (A) and (B) look the same. In (A) we complement the **regular** side, which is fine. In (B) we would need the complement of the CFL.

## Q19
type: MCQ
marks: 2
subject: toc
topic: turing-machines-undecidability
answer: C
difficulty: hard
pyq: 2016s1-44

Let $X$ be a recursive language and $Y$ be a recursively enumerable but not recursive language. Let $W$ and $Z$ be two languages such that $\overline{Y}$ reduces to $W$, and $Z$ reduces to $\overline{X}$ (reduction means the standard many-one reduction). Which one of the following statements is TRUE?

(A) $W$ can be recursively enumerable and $Z$ is recursive.
(B) $W$ can be recursive and $Z$ is recursively enumerable.
(C) $W$ is not recursively enumerable and $Z$ is recursive.
(D) $W$ is not recursively enumerable and $Z$ is not recursive.

### Solution
*Real PYQ: GATE CSE 2016 Set 1, Q44.*

"$P$ reduces to $Q$" means: **$Q$ is at least as hard as $P$**. Hardness goes forward ($P$ hard → $Q$ hard), easiness comes back ($Q$ easy → $P$ easy).

1. $Y$ is RE but not recursive, so $\overline{Y}$ is **not RE** (if both were RE, $Y$ would be recursive).
2. $\overline{Y}$ reduces to $W$: $W$ is at least as hard, so $W$ is **not RE**.
3. $X$ is recursive, so $\overline{X}$ is recursive.
4. $Z$ reduces to $\overline{X}$: $Z$ is no harder, so $Z$ is **recursive**.

That is (C). (A) and (B) fail at step 2, (D) fails at step 4.

## Q20
type: MCQ
marks: 2
subject: toc
topic: context-free-languages
answer: D
difficulty: easy

Match each language with the **smallest** class that contains it.

| Language | Class |
|---|---|
| P. $\{w \in \{a, b\}^* \mid w \text{ has odd length and does not contain } bb\}$ | 1. Recursively enumerable |
| Q. $\{a^i b^j c^k \mid j = i + k,\; i, k \ge 0\}$ | 2. Recursive |
| R. $\{a^{2^n} \mid n \ge 0\}$ | 3. Context-free |
| S. $\{\langle M, w \rangle \mid \text{Turing machine } M \text{ halts on input } w\}$ | 4. Regular |

(A) P-4, Q-2, R-3, S-1
(B) P-3, Q-4, R-2, S-1
(C) P-4, Q-3, R-1, S-2
(D) P-4, Q-3, R-2, S-1

### Solution
Go from the smallest class up:

- **P, regular (4):** remember the length mod 2 and whether the last symbol was $b$. Finite memory.
- **Q, context-free (3):** push the $a$s, pop them with the first $b$s, push the remaining $b$s, pop those with the $c$s. One stack is enough, finite memory isn't.
- **R, recursive (2):** the lengths are $1, 2, 4, 8, \dots$ with growing gaps, so the pumping lemma for CFLs fails. An algorithm that always halts can check it: keep halving the length.
- **S, recursively enumerable (1):** this is the halting problem. Run $M$ on $w$ and accept if it halts. It is not recursive.

So P-4, Q-3, R-2, S-1.
