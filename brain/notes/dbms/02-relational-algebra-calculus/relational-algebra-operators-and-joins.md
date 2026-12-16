# Relational algebra operators and joins

## TL;DR
Relational algebra operates on **sets** (duplicates vanish after $\pi$). A natural join matches on **every** common attribute, never matches `NULL` with `NULL`, and turns into a Cartesian product if there are no common attributes. For sizes, a key on $S$ caps $|R \bowtie S| \le |R|$; a non-NULL FK from $R$ to $S$ pins it to $|R|$, and $\pi_{\text{FK}}(\text{child}) - \pi_{\text{PK}}(\text{parent}) = \emptyset$.

## Core idea
- **Set semantics:** Every operator takes relations and returns a relation (a set). Always collapse duplicate rows right after $\pi$ before feeding into the next join or set difference.
- **Natural join ($R \bowtie S$):**
  - Matches tuples that agree on **all** shared attribute names, keeping one copy of each shared column.
  - No shared attributes $\implies$ degenerates to $R \times S$ ($m \cdot n$ rows).
  - `NULL` never equals anything in a join or selection—not even another `NULL`.
- **Join size bounds ($|R| = m$, $|S| = n$):**
  - **No key on join attribute:** $0 \le |R \bowtie S| \le m \cdot n$ (max when all rows share one non-NULL value).
  - **Join attribute is a key of $S$:** each $R$ tuple matches $\le 1$ $S$ tuple $\implies 0 \le |R \bowtie S| \le |R|$. (Key of both $\implies \le \min(m, n)$.)
  - **Non-NULL FK from $R$ to key of $S$:** every $R$ row matches **exactly 1** $S$ row $\implies |R \bowtie S| = |R|$.
  - **Nullable FK from $R$ to key of $S$:** `NULL` FKs match nothing $\implies 0 \le |R \bowtie S| \le |R|$.
- **Foreign key in algebra (non-NULL FK):**
  - Referential integrity means $\pi_{\text{FK}}(\text{child}) \subseteq \pi_{\text{PK}}(\text{parent})$.
  - Therefore $\pi_{\text{FK}}(\text{child}) - \pi_{\text{PK}}(\text{parent}) = \emptyset$ **always**, while $\pi_{\text{PK}}(\text{parent}) - \pi_{\text{FK}}(\text{child})$ holds unreferenced parents and need **not** be empty.

## Where I got confused → what made it click
- **Why $\text{Child} \bowtie_{\text{FK} \neq \text{PK}} \text{Parent}$ is NOT guaranteed empty:**
  - *Confusion:* Thinking a valid FK means every FK matches the parent key, so `FK ≠ PK` should give nothing.
  - *The click:* A $\neq$-join tests **every pair** from `Child × Parent`. Even if `Child` has `(c1, 1)` and `Parent` has `(1)` and `(2)`, `(c1, 1)` fails `1 ≠ 1` against `(1)` **but passes `1 ≠ 2` against `(2)`**, producing `(c1, 1, 2)`.
- **Nullable FK in $\pi_{\text{FK}}(\text{child}) - \pi_{\text{PK}}(\text{parent})$:**
  - *Confusion:* Assuming the difference is always empty even with `NULL`.
  - *The click:* A primary key in `Parent` can never be `NULL`, so if `Child` has a `NULL` FK, `(NULL)` survives the subtraction and remains in the result.

## GATE traps
- **Checking the wrong side for the key:** If $B$ is the key of $R$ (not $S$), then each row of $S$ meets $\le 1$ row of $R$, so max $|R \bowtie S|$ is $|S|$—not $|R|$!
- **Composite key vs FK nullability:** If an FK attribute is part of the child's **primary key** (e.g. `Enroll(rollno, courseno)`), it **cannot be `NULL`**, pinning `Enroll ⋈ Students` to `|Enroll|` for both min and max.
- **Evaluate multi-step join expressions inside-out:** Track the exact remaining column names after every inner $\pi$, and drop `NULL`s and duplicates at each step rather than estimating rows in your head.

## Example
- **GATE CSE 2019 (Q55):** $\pi_X(\sigma_{P.Y=R.Y \land R.V=V_2}(P \times R)) - \pi_X(\sigma_{Q.Y=R.Y \land Q.T>2}(Q \times R))$. Left evaluates to $\{X_2\}$, right evaluates to $\{X_1\}$ (after $\pi_X$ collapses duplicates), difference gives **1** tuple.
- **GATE IT 2006 (Q14):** $r_1(P, Q, R)$ with $|r_1|=2000$ (PK $P$), $r_2(R, S, T)$ with $|r_2|=2500$ (PK $R$). Common attribute $R$ is PK of $r_2$, so max $|r_1 \bowtie r_2| = |r_1| = \mathbf{2000}$.
- **GATE CSE 2004 (Q13):** $R_1(\underline{A}, B, C)$ with FK $C \to R_2(\underline{D}, E)$. Always empty: $\pi_C(r_1) - \pi_D(r_2)$.
