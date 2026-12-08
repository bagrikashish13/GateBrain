# Numbers, Bases, and Custom Operators

## TL;DR
In base $b$, places are worth $b^0, b^1, b^2, \dots$, every digit must be $< b$, and borrowing $1$ from the left adds **$b$** (not $10$). For custom operators ($\oplus, \odot, \square$), respect operand order, evaluate inside-out, and substitute back into the simplified equation to verify your answer.

## Core idea
- **Base $b \to$ base 10:** Multiply each digit by $b^k$ from right ($k = 0$) to left and add. For bases $> 10$, use $A = 10, B = 11, \dots, F = 15$.
- **Base $10 \to$ base $b$:** Repeatedly divide by $b$ until the quotient is $0$, then read remainders **bottom to top**. Between two non-10 bases, bridge through base $10$.
- **Unknown base & base subtraction:** Every digit in base $b$ forces $b > \text{max digit}$. In base-$b$ column subtraction, borrowing $1$ adds **$b$** to that column.
- **Custom operators & identity:** Work innermost parentheses first; $p \odot q$ depends on left vs right position. The identity element $x$ satisfies $a \square x = a$ for **all** $a$ (solve so $x$ is a single constant, independent of $a$).

## Where I got confused → what made it click
- **Rushing algebraic equations from custom operators (`CE2021s1-ga4`):**
  - *Confusion:* After getting $x \oplus y = 2$, guessing $x = \frac{y}{2}$ instead of checking $\frac{x^2 + y^2}{xy} = 2$.
  - *The click:* Clear the denominator first ($x^2 + y^2 = 2xy$) and **plug the option back in** (or recognise $(x - y)^2 = 0$). Plugging $x = \frac{y}{2}$ immediately gives $\frac{5}{4}y^2 \neq y^2$, whereas $x = y$ gives $2y^2 = 2y^2$.

## GATE traps
- **Base-10 borrowing habit (`2014s3-ga10`):** In $(7526)_8 - (Y)_8 = (4364)_8$, borrowing $1$ in the $8$'s place makes it $2 + 8 = 10$, so $10 - 6 = 4$ (giving $3142$). Borrowing $10$ gives the classic trap distractor $3162$.
- **Digit validity:** Seeing $(35)_b$ immediately rules out $b \le 5$.
- **Identity must work for all $a$ (`CH2016-ga9`):** In $ax + a + x = a$, factor $x(a + 1) = 0$: since this must hold for every $a$, $x = 0$ is forced.

## Example
- **Base equation (`2014s3-ga10`):** $(7526)_8 - (4364)_8 = (Y)_8 \implies$ ones: $6 - 4 = 2$; eights: $(2 + 8) - 6 = 4$ (borrow $1$ from $5 \to 4$); $64$'s: $4 - 3 = 1$; $512$'s: $7 - 4 = 3 \implies Y = (3142)_8$.
- **Custom operator (`CE2021s1-ga4`):** $p \oplus q = \frac{p^2+q^2}{pq}$, $p \odot q = \frac{p^2}{q}$. Then $2 \odot 2 = 2$, so $\frac{x^2+y^2}{xy} = 2 \implies x^2 - 2xy + y^2 = (x - y)^2 = 0 \implies x = y$.
