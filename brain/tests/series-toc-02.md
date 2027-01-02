---
title: Test Series · TOC 02
duration: 60
created: 2027-01-02
description: 20 TOC questions, 30 marks (10 real PYQs + 10 new; level 2 GATE). First 10 are 1-mark, last 10 are 2-mark. Goal is 16 attempts.
paper: pyq
---

## Q1
type: MCQ
marks: 1
subject: toc
topic: regular-languages
answer: C
difficulty: easy
pyq: 2014s1-15

Which one of the following is **TRUE**?

(A) The language $L = \{a^n b^n \mid n \ge 0\}$ is regular.
(B) The language $L = \{a^n \mid n \text{ is prime}\}$ is regular.
(C) The language $L = \{w \mid w \text{ has } 3k + 1\ b\text{'s for some } k \in N \text{ with } \Sigma = \{a, b\}\}$ is regular.
(D) The language $L = \{ww \mid w \in \Sigma^* \text{ with } \Sigma = \{0, 1\}\}$ is regular.

### Solution
*Real PYQ: GATE CSE 2014 Set 1, Q15.*

Ask one thing each time: is a **fixed** amount of memory enough?

- **(C) regular:** only the number of $b$s mod 3 matters. Three states (remainder 0, 1, 2) are enough, and remainder 1 is final.
- **(A) not:** the full count of $a$s must be remembered, and it has no limit.
- **(B) not:** the gaps between primes never settle into a repeating pattern, and a DFA over one letter can only repeat a pattern.
- **(D) not:** the whole first half must be remembered to compare it with the second half.

**Rule:** a remainder (mod 3, mod 5, ...) is fixed memory. A full count is not.

## Q2
type: NAT
marks: 1
subject: toc
topic: context-free-languages
answer: 8
difficulty: easy

Consider the language $L = \{a^n b^m \mid n, m \ge 1 \text{ and } n \ne m\}$. The number of strings of length $10$ in $L$ is ________.

### Solution
The shape is $a^n b^m$. The length is fixed, so $m = 10 - n$: once $n$ is chosen, the string is fixed.

1. **All values of $n$:** $n \ge 1$ and $m = 10 - n \ge 1$, so $n = 1, 2, \dots, 9$. That is $9 - 1 + 1 = 9$ values.
2. **Bad values:** $n = m$ happens only for $n = 5$. That is 1 value.
3. $9 - 1 = \mathbf{8}$.

**Trap:** from first to last there are last $-$ first $+ 1$ values. Without the $+ 1$ you get 8 values of $n$, and a wrong answer of 7.

## Q3
type: MCQ
marks: 1
subject: toc
topic: regular-expressions-finite-automata
answer: B
difficulty: easy
pyq: 2015s3-18

Let $L$ be the language represented by the regular expression $\Sigma^* 0011 \Sigma^*$ where $\Sigma = \{0, 1\}$. What is the minimum number of states in a DFA that recognizes $\overline{L}$ (complement of $L$)?

(A) 4
(B) 5
(C) 6
(D) 8

### Solution
*Real PYQ: GATE CSE 2015 Set 3, Q18.*

**Step 1, the complement costs nothing.** Swap the final and non-final states of a complete DFA and it accepts the complement. So $L$ and $\overline{L}$ need the same number of states.

**Step 2, count for $L$.** The DFA remembers how much of $0011$ it has just seen:

| State (seen so far) | on 0 | on 1 |
|---|---|---|
| nothing (start) | $0$ | nothing |
| $0$ | $00$ | nothing |
| $00$ | $00$ | $001$ |
| $001$ | $0$ | $0011$ |
| $0011$ (found) | $0011$ | $0011$ |

Each state needs a different shortest string to finish the pattern, so nothing merges: **5** states.

**Rule:** "contains a pattern of length $k$" needs $k + 1$ states.

## Q4
type: MSQ
marks: 1
subject: toc
topic: regular-languages
answer: C, D
difficulty: medium

Let $L$ be the language of the regular expression $0110 + 1(01)^*$ over $\{0, 1\}$. Which of the following can be a pumping length (the constant guaranteed by the pumping lemma) for $L$?

(A) 3
(B) 4
(C) 5
(D) 8

### Solution
If $p$ is a pumping length, **every** string of $L$ with length at least $p$ must be pumpable.

**Find the strings that can't be pumped.** $0110$ stands alone. Repeat any part of it many times and the result is a longer string that is not in $L$. So $0110$ (length 4) can't be pumped, and $p$ must be **more than 4**. That removes 3 and 4.

**Check that 5 works.** The strings of length 5 or more are $10101, 1010101, \dots$, all of the form $1(01)^k$ with $k \ge 2$. Take $x = 1$, $y = 01$: repeating or removing $y$ only changes $k$, so the string stays in $L$. Here $|xy| = 3 \le 5$.

If 5 works, every bigger number works too, because fewer strings are left to check. So **5 and 8**.

**Trap:** (B). "Length at least 4" includes the string of length exactly 4.

## Q5
type: MCQ
marks: 1
subject: toc
topic: context-free-languages
answer: D
difficulty: medium

Which one of the following languages over $\{a, b, c\}$ is **NOT context-free**?

(A) $\{a^i b^j c^k \mid k = i + 2j;\; i, j, k \ge 0\}$
(B) $\{a^i b^j c^k \mid j = 2i + k;\; i, j, k \ge 0\}$
(C) $\{a^i b^j c^k \mid i + j + k \text{ is divisible by } 5;\; i, j, k \ge 0\}$
(D) $\{a^i b^j c^k \mid k = i \cdot j;\; i, j, k \ge 0\}$

### Solution
One stack can **add** (push) and **subtract** (pop). It can't **multiply**.

- **(A) context-free:** push 1 for each $a$, push 2 for each $b$, pop 1 for each $c$. Accept when the stack is back at the bottom.
- **(B) context-free:** push 2 for each $a$ and pop with the first $2i$ $b$s. Push 1 for each $b$ after that, and pop those with the $c$s.
- **(C) context-free:** it is even regular. Only the total mod 5 and the current letter matter.
- **(D) NOT context-free:** for every $a$ the machine would have to go through all the $b$s again, but the stack can be used up only once.

**Tip:** "$2j$" is fine, because 2 is a fixed number: push twice. "$i \cdot j$" is not, because both change.

## Q6
type: MSQ
marks: 1
subject: toc
topic: turing-machines-undecidability
answer: B, C, D
difficulty: medium
pyq: 2022-13

Which of the following statements is/are **TRUE**?

(A) Every subset of a recursively enumerable language is recursive.
(B) If a language $L$ and its complement $\overline{L}$ are both recursively enumerable, then $L$ must be recursive.
(C) Complement of a context-free language must be recursive.
(D) If $L_1$ and $L_2$ are regular, then $L_1 \cap L_2$ must be deterministic context-free.

### Solution
*Real PYQ: GATE CSE 2022, Q13.*

Keep the ladder in mind: regular ⊂ deterministic CFL ⊂ CFL ⊂ recursive ⊂ RE.

- **(A) FALSE:** $\Sigma^*$ is RE, and **every** language is a subset of it, also the ones that are not recursive.
- **(B) TRUE:** run both machines side by side. One of them must say yes, so we always get an answer.
- **(C) TRUE:** every CFL is recursive, and recursive languages are closed under complement. (The complement may not be *context-free*, but it is always recursive.)
- **(D) TRUE:** $L_1 \cap L_2$ is regular, and every regular language is deterministic context-free.

**Trap:** marking (D) false because "it is regular". Regular is inside deterministic CFL, so both are true.

## Q7
type: NAT
marks: 1
subject: toc
topic: context-free-grammars-pda
answer: 26
difficulty: easy

Let $G$ be a context-free grammar in Chomsky Normal Form, and let $w \in L(G)$ with $|w| = 9$. The total number of nodes (the root, all other non-terminal nodes and the leaves) in a parse tree of $w$ is ________.

### Solution
In Chomsky Normal Form there are only two kinds of rules: $A \to BC$ and $A \to a$.

1. **Leaves:** one for each letter of $w$: **9**.
2. **Non-terminals just above the leaves:** each leaf comes from its own rule $A \to a$: **9**.
3. **Non-terminals that split in two ($A \to BC$):** we start with 1 non-terminal and need 9. Each split adds one, so there are $9 - 1 =$ **8** splits.

Total $= 9 + 9 + 8 = \mathbf{26}$.

**Link:** parts 2 and 3 together are the $2n - 1 = 17$ derivation steps. Each step uses one non-terminal node, and the leaves are extra.

## Q8
type: MCQ
marks: 1
subject: toc
topic: regular-expressions-finite-automata
answer: D
difficulty: easy
pyq: 2018-6

Let $N$ be an NFA with $n$ states. Let $k$ be the number of states of a minimal DFA which is equivalent to $N$. Which one of the following is necessarily true?

(A) $k \ge 2^n$
(B) $k \ge n$
(C) $k \le n^2$
(D) $k \le 2^n$

### Solution
*Real PYQ: GATE CSE 2018, Q6.*

In the subset construction, each DFA state is a **set of NFA states**. A set with $n$ elements has $2^n$ subsets, so the DFA never needs more than $2^n$ states, and the minimal one can only be smaller: $k \le 2^n$.

- **(A)** turns the limit round: $2^n$ is the most, not the least.
- **(B)** fails when the NFA has extra states it didn't need: the minimal DFA can be smaller than the NFA.
- **(C)** fails for "the $r$-th symbol from the end is 1": an NFA needs only $r + 1$ states, but the minimal DFA needs $2^r$, which soon passes $(r + 1)^2$.

## Q9
type: NAT
marks: 1
subject: toc
topic: regular-expressions-finite-automata
answer: 11
difficulty: medium

The number of strings of length $4$ over $\{a, b, c\}$ in the language of the regular expression $(c + ab + ba)^*$ is ________.

### Solution
Every string is a row of blocks: $c$ (length 1), $ab$ (length 2) or $ba$ (length 2). A string can be cut into these blocks in only one way, so count rows of blocks.

Let $f(n)$ be the number of strings of length $n$. Look at the **last block**:

- it is $c$: the part before it has length $n - 1$, so $f(n-1)$ strings;
- it is $ab$ or $ba$ (**2** choices): the part before it has length $n - 2$, so $2 f(n-2)$ strings.

$$f(n) = f(n-1) + 2 f(n-2), \quad f(0) = 1,\; f(1) = 1$$

| $n$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $f(n)$ | 1 | 1 | $1 + 2 = 3$ | $3 + 2 = 5$ | $5 + 6 =$ **11** |

**Check by hand:** $cccc$ gives 1. Two $c$s and one pair: 3 places for the pair × 2 pairs = 6. Two pairs: $2 \times 2 = 4$. Total $1 + 6 + 4 = 11$.

**Trap:** forgetting the 2. There are two different blocks of length 2.

## Q10
type: MCQ
marks: 1
subject: toc
topic: context-free-languages
answer: C
difficulty: medium
pyq: 2020-10

Consider the language $L = \{a^n \mid n \ge 0\} \cup \{a^n b^n \mid n \ge 0\}$ and the following statements.

- **I.** $L$ is deterministic context-free.
- **II.** $L$ is context-free but not deterministic context-free.
- **III.** $L$ is not $LL(k)$ for any $k$.

Which of the above statements is/are TRUE?

(A) I only
(B) II only
(C) I and III only
(D) III only

### Solution
*Real PYQ: GATE CSE 2020, Q10.*

**I is TRUE (so II is false).** Does the machine ever have to guess? No:

- Push one symbol for each $a$, and stay in a final state the whole time. So $a^n$ is accepted.
- When the first $b$ comes, move to a non-final state and pop one for each $b$. When the stack is back at the bottom, move to a final state. So $a^n b^n$ is accepted.

The next letter always tells what to do, so $L$ is deterministic.

**III is TRUE.** An $LL(k)$ parser must choose the first rule after looking at only $k$ symbols. If the input starts with more than $k$ $a$s, it can't see whether $b$s will follow, so it can't choose between the "$a^n$" part and the "$a^n b^n$" part. No fixed $k$ is enough.

So I and III only.

**Remember:** deterministic context-free is not the same as $LL(k)$. $LL(k)$ is smaller.

## Q11
type: MCQ
marks: 2
subject: toc
topic: context-free-languages
answer: B
difficulty: easy
pyq: 2016s2-43

Consider the following languages:

- $L_1 = \{a^n b^m c^{n+m} : m, n \ge 1\}$
- $L_2 = \{a^n b^n c^{2n} : n \ge 1\}$

Which one of the following is TRUE?

(A) Both $L_1$ and $L_2$ are context-free.
(B) $L_1$ is context-free while $L_2$ is not context-free.
(C) $L_2$ is context-free while $L_1$ is not context-free.
(D) Neither $L_1$ nor $L_2$ is context-free.

### Solution
*Real PYQ: GATE CSE 2016 Set 2, Q43.*

- **$L_1$, context-free:** push 1 for each $a$, push 1 for each $b$, pop 1 for each $c$. The stack only has to **add**. ($n$ and $m$ are free, nobody compares them.)
- **$L_2$, not:** two things must be checked, $\#a = \#b$ **and** $\#c = 2n$. Matching the $b$s with the $a$s empties the stack, and then nothing is left to check the $c$s.

**The contrast to remember:** count how many **separate checks** there are. One check is fine for one stack. Two checks on the same $n$ are not.

## Q12
type: MCQ
marks: 2
subject: toc
topic: regular-expressions-finite-automata
answer: A
difficulty: medium

The transition table of an $\varepsilon$-NFA with start state $q_0$ is given below.

| State | $\varepsilon$ | $0$ | $1$ |
|---|---|---|---|
| $\to q_0$ | $\{q_3\}$ | $\{q_2\}$ | $\{q_0\}$ |
| $q_1$ | $\{q_3\}$ | $\{q_1\}$ | $\{q_0\}$ |
| $q_2$ | $\{q_3\}$ | $\{q_0\}$ | $\emptyset$ |
| $q_3$ | $\emptyset$ | $\{q_1\}$ | $\{q_1\}$ |

The set of all states in which the automaton can be after reading the input $010$ is

(A) $\{q_1, q_2, q_3\}$
(B) $\{q_1, q_3\}$
(C) $\{q_1, q_2\}$
(D) $\{q_2, q_3\}$

### Solution
The order is always: **closure first**, then read, closure, read, closure, ...

The closures are short here: $q_0$, $q_1$ and $q_2$ each bring $q_3$ with them, and $q_3$ brings nothing.

1. **Start:** closure of $q_0$ = $\{q_0, q_3\}$.
2. **Read $0$:** $q_0 \to q_2$, $q_3 \to q_1$. Closure = $\{q_1, q_2, q_3\}$.
3. **Read $1$:** $q_1 \to q_0$, $q_2 \to$ nothing, $q_3 \to q_1$. Closure = $\{q_0, q_1, q_3\}$.
4. **Read $0$:** $q_0 \to q_2$, $q_1 \to q_1$, $q_3 \to q_1$. Closure = $\{q_1, q_2, q_3\}$.

Each wrong option forgets one closure:

- **(B)** forgets it **at the start**, so it begins with $\{q_0\}$ only.
- **(C)** forgets the **last** one.
- **(D)** forgets the ones **in the middle**.

## Q13
type: MCQ
marks: 2
subject: toc
topic: regular-languages
answer: A
difficulty: medium
pyq: 2015s2-51

Which of the following is/are regular languages?

- $L_1 : \{w x w^R \mid w, x \in \{a, b\}^* \text{ and } |w|, |x| > 0\}$, $w^R$ is the reverse of string $w$
- $L_2 : \{a^n b^m \mid m \ne n \text{ and } m, n \ge 0\}$
- $L_3 : \{a^p b^q c^r \mid p, q, r \ge 0\}$

(A) $L_1$ and $L_3$ only
(B) $L_2$ only
(C) $L_2$ and $L_3$ only
(D) $L_3$ only

### Solution
*Real PYQ: GATE CSE 2015 Set 2, Q51.*

- **$L_1$, regular (the surprise):** $x$ is **free**, so let it take nearly everything. Keep $w$ as just one letter. Then $wxw^R$ only says "the first and the last letter are the same, with at least one letter between them". A longer $w$ gives no new strings. So $L_1 = a(a+b)^+a + b(a+b)^+b$.
- **$L_2$, not:** to know that $m \ne n$, the full count of $a$s must be remembered.
- **$L_3$, regular:** it is just $a^* b^* c^*$. Nothing is compared.

So $L_1$ and $L_3$ only.

**Tip:** when you see $wxw^R$, ask "is $x$ free?" If it is, and it may contain the same letters as $w$, shrink $w$ to one letter.

## Q14
type: NAT
marks: 2
subject: toc
topic: context-free-grammars-pda
answer: 12
difficulty: medium

Consider the pushdown automaton $M = (\{p, q\}, \{a, b\}, \{X, Z\}, \delta, p, Z, \{q\})$, where $p$ is the start state, $Z$ is the initial stack symbol and $M$ accepts by **final state**. Its only transitions are:

$$\delta(p, a, Z) = (p, XXZ) \qquad \delta(p, a, X) = (p, XXX)$$
$$\delta(p, b, X) = (q, \varepsilon) \qquad \delta(q, b, X) = (q, \varepsilon)$$

The number of strings of length $18$ accepted by $M$ is ________.

### Solution
**Read the machine:**

- In $p$, every $a$ adds **two** $X$s. After $a^n$ there are $2n$ of them.
- The first $b$ pops one $X$ and moves to $q$. Every further $b$ pops one more.
- $q$ is the **final state**, and the stack doesn't have to be empty.

So at least one $b$ is needed (to reach $q$), and at most $2n$ of them (one for each $X$):

$$L = \{a^n b^m \mid 1 \le m \le 2n\}$$

**Count:** $m = 18 - n$.

- $18 - n \le 2n$ gives $n \ge 6$.
- $18 - n \ge 1$ gives $n \le 17$.

$n = 6, 7, \dots, 17$: that is $17 - 6 + 1 = \mathbf{12}$ strings.

**Traps:**
- 1: demanding that all the $X$s are popped (only $a^6 b^{12}$).
- 13: counting $a^{18}$ too. Without a $b$ the machine is still in $p$, which is not final.
- 11: forgetting the $+ 1$.

## Q15
type: MCQ
marks: 2
subject: toc
topic: context-free-languages
answer: D
difficulty: medium
pyq: 2017s2-40

Consider the following languages.

- $L_1 = \{a^p \mid p \text{ is a prime number}\}$
- $L_2 = \{a^n b^m c^{2m} \mid n \ge 0, m \ge 0\}$
- $L_3 = \{a^n b^n c^{2n} \mid n \ge 0\}$
- $L_4 = \{a^n b^n \mid n \ge 1\}$

Which of the following are CORRECT?

- **I.** $L_1$ is context free but not regular
- **II.** $L_2$ is not context free
- **III.** $L_3$ is not context free but recursive
- **IV.** $L_4$ is deterministic context free

(A) I, II and IV only
(B) II and III only
(C) I and IV only
(D) III and IV only

### Solution
*Real PYQ: GATE CSE 2017 Set 2, Q40.*

- **I, FALSE:** $L_1$ is not context-free. Over **one letter**, context-free and regular are the same thing, and the primes have no repeating pattern.
- **II, FALSE:** $L_2$ **is** context-free. The $a$s are free, so skip them. Then push 2 for each $b$ and pop 1 for each $c$: one check.
- **III, TRUE:** $L_3$ has two checks on the same $n$, so one stack is not enough. But a program can count all three and **always stops** with yes or no, so it is recursive.
- **IV, TRUE:** push the $a$s, pop with the $b$s. The machine never guesses.

So III and IV only.

**Recursive or RE?** Ask: "does the program always stop, also when the answer is no?" Yes: recursive. Counting and primes always stop. Only "yes" is sure to come, as in the halting problem: RE.

## Q16
type: NAT
marks: 2
subject: toc
topic: regular-expressions-finite-automata
answer: 10
difficulty: hard
pyq: 2017s2-25

Let $L$ be the set of all strings over $\{a, b\}$ whose **third symbol from the start is $a$** and in which the number of $b$'s is divisible by $3$. The minimum number of states in a DFA that accepts $L$ is ________.

### Solution
*Calibrated on GATE CSE 2017 Set 2, Q25.*

What has to be remembered: how many symbols were read (only up to the third), and the number of $b$s mod 3. Count the states **stage by stage**:

| Stage | What is possible | States |
|---|---|---|
| nothing read | 0 $b$s | 1 |
| 1 symbol read | 0 or 1 $b$s | 2 |
| 2 symbols read | 0, 1 or 2 $b$s | 3 |
| third symbol was $a$ | number of $b$s mod 3 is 0, 1 or 2 | 3 |
| third symbol was $b$ | dead, whatever follows | 1 |

Total $= 1 + 2 + 3 + 3 + 1 = \mathbf{10}$.

**Does anything merge?** No:

- Two states in the same stage need different numbers of further $b$s.
- States in different stages need their $a$ at a different place. Read a $b$ where the third symbol should be, and only one of them goes to the dead state.
- The dead state accepts nothing, and every other state can still reach a final one.

**Trap:** $5 \times 3 = 15$. Multiplying counts states that can't happen, such as "1 symbol read, 2 $b$s", and three copies of the dead state.

## Q17
type: MCQ
marks: 2
subject: toc
topic: turing-machines-undecidability
answer: B
difficulty: medium
pyq: 2014s2-35

Let $\langle M \rangle$ be the encoding of a Turing machine as a string over $\Sigma = \{0, 1\}$. Let

$$L = \{\langle M \rangle \mid M \text{ is a Turing machine that accepts a string of length } 2014\}.$$

Then $L$ is:

(A) decidable and recursively enumerable
(B) undecidable but recursively enumerable
(C) undecidable and not recursively enumerable
(D) decidable but not recursively enumerable

### Solution
*Real PYQ: GATE CSE 2014 Set 2, Q35.*

Two separate questions:

1. **Decidable?** "Accepts some string of length 2014" is about the **language** of $M$. Some machines have this property and others don't, so by Rice's theorem it is **undecidable**.
2. **RE?** Can we at least say yes when the answer is yes? There are only $2^{2014}$ strings of that length, a fixed finite number. Run $M$ on all of them **side by side**, one step each in turn. If $M$ accepts one of them, we see it after some time and say yes. So $L$ is **RE**.

If $M$ accepts none of them, some runs may go on forever and we never get our "no". That is exactly what undecidable but RE means.

- **(D)** can never happen for any language: decidable is **inside** RE.

**Trap:** 2014 is the length of the **string**, not the number of **steps**. A fixed number of steps would be decidable.

## Q18
type: NAT
marks: 2
subject: toc
topic: regular-expressions-finite-automata
answer: 42
difficulty: hard
pyq: 2024s1-51

The number of strings of length **at most $5$** over $\{a, b\}$ that contain $ab$ as a substring is ________.

### Solution
*Calibrated on GATE CSE 2024 Set 1, Q51.*

Counting the good strings directly is messy. Use **all minus bad**, for each length.

**Bad = no $ab$ anywhere.** Once an $a$ has come, no $b$ may follow. So all the $b$s come first and then all the $a$s: the shape is $b^* a^*$.

**How many bad strings of length $n$?** The number of $b$s can be $0, 1, \dots, n$. That is $n + 1$ strings.

| Length $n$ | All, $2^n$ | Bad, $n + 1$ | Good |
|---|---|---|---|
| 0 | 1 | 1 | 0 |
| 1 | 2 | 2 | 0 |
| 2 | 4 | 3 | 1 |
| 3 | 8 | 4 | 4 |
| 4 | 16 | 5 | 11 |
| 5 | 32 | 6 | 26 |

Total $= 0 + 0 + 1 + 4 + 11 + 26 = \mathbf{42}$.

**Traps:**
- 26: counting only length 5. "At most 5" means lengths 0 to 5.
- Counting $n$ bad strings in place of $n + 1$: zero $b$s is also a choice.

## Q19
type: MSQ
marks: 2
subject: toc
topic: context-free-languages
answer: B, C, D
difficulty: hard
pyq: 2022-38

Consider the following languages:

- $L_1 = \{ww \mid w \in \{a, b\}^*\}$
- $L_2 = \{a^n b^n c^m \mid m, n \ge 0\}$
- $L_3 = \{a^m b^n c^n \mid m, n \ge 0\}$

Which of the following statements is/are **FALSE**?

(A) $L_1$ is not context-free but $L_2$ and $L_3$ are deterministic context-free.
(B) Neither $L_1$ nor $L_2$ is context-free.
(C) $L_2$, $L_3$ and $L_2 \cap L_3$ all are context-free.
(D) Neither $L_1$ nor its complement is context-free.

### Solution
*Real PYQ: GATE CSE 2022, Q38.* The question asks for the **false** ones.

First the facts:

- **$L_1 = ww$ is not context-free.** A stack gives back the letters in reverse order, so it can check $ww^R$ but not $ww$.
- **The complement of $L_1$ is context-free.** A string is outside $L_1$ if its length is odd, or if some place in the first half differs from the same place in the second half. The machine only has to guess **one** such place.
- **$L_2$ is deterministic:** push the $a$s, pop with the $b$s, then the $c$s are free.
- **$L_3$ is deterministic:** the $a$s are free, then push the $b$s and pop with the $c$s.
- **$L_2 \cap L_3 = \{a^n b^n c^n\}$**, three equal counts: **not** context-free.

Now the statements:

- **(A) true**, so it is not an answer.
- **(B) FALSE:** $L_2$ is context-free.
- **(C) FALSE:** $L_2 \cap L_3$ is not context-free.
- **(D) FALSE:** the complement of $L_1$ is context-free.

**Trap:** marking the true statement. Circle the word FALSE before you start.

## Q20
type: MSQ
marks: 2
subject: toc
topic: context-free-languages
answer: A, C
difficulty: hard
pyq: 2014s3-36

Which of the following languages is/are **deterministic** context-free?

(A) $\{c\, a^n b^n \mid n \ge 1\} \cup \{d\, a^n b^{2n} \mid n \ge 1\}$
(B) $\{a^n b^n c \mid n \ge 1\} \cup \{a^n b^{2n} d \mid n \ge 1\}$
(C) $\{a^n b^m c^n \mid n, m \ge 1\}$
(D) $\{a^i b^j c^k \mid i = j \text{ or } i = k;\; i, j, k \ge 1\}$

### Solution
*Calibrated on GATE CSE 2014 Set 3, Q36.*

All four are context-free. Ask each time: does the machine know what to do **at the moment it must do it**, or does it have to guess?

- **(A) deterministic:** the **first** letter tells the case. After $c$, push 1 for each $a$. After $d$, push 2 for each $a$. Then pop 1 for each $b$. No guess.
- **(B) not:** the letter that tells the case comes at the **end**. While reading the $b$s, the machine must already pop, and it doesn't know yet whether it is one $b$ or two for each $a$. It has to guess.
- **(C) deterministic:** push the $a$s, let the $b$s pass without touching the stack, pop with the $c$s. Every letter has only one job.
- **(D) not:** when the $b$s come, should the machine use the $a$s on the stack to compare with the $b$s, or save them for the $c$s? Nothing tells it, so it has to guess.

**The contrast to remember:** (A) and (B) look alike. A hint **before** the work helps, a hint **after** it is too late.
