# Recoverable, cascadeless and strict schedules

## TL;DR
Everything starts from a **reads-from** pair $w_i(X) \to r_j(X)$ ($j \ne i$): $T_j$ read a value $T_i$ wrote.
- **Recoverable:** writer commits before reader ($c_i$ before $c_j$).
- **Cascadeless:** writer commits before reader even reads ($c_i$ before $r_j(X)$).
- **Strict:** writer commits before anyone else reads **or writes** $X$ ($c_i$ before $r_j(X)$ and $w_j(X)$).

## Core idea
- **Hierarchy:** $\text{Strict} \subset \text{Cascadeless} \subset \text{Recoverable}$. Every strict schedule is cascadeless, and every cascadeless schedule is recoverable.
- **Why cascadeless prevents domino aborts:** If $T_j$ reads $X$ before $c_i$, then $T_i$ aborting forces $T_j$ (and anything that read from $T_j$) to abort too.
- **Why strict checks $w_j(X)$ too:** If $T_2$ overwrites $X$ before $c_1$, rolling back $T_1$ could wipe out $T_2$'s committed value.

## Where I got confused → what made it click
- **Forgot recoverable vs cascadeless on `series-mix-01` Q14:** Both only care about **$w_i(X)$ followed by $r_j(X)$** (not $r \to w$ or $w \to w$). Recoverable checks **commit vs commit** ($c_i$ before $c_j$); cascadeless checks **commit vs read** ($c_i$ before $r_j(X)$).
- **What made it click (29 Dec):** first list who read from whom. Then compare the writer's commit with the reader's **commit** (recoverable) or with the reader's **read** (cascadeless). Solved GATE 2016 Set 2 Q51 and GATE 2021 Set 2 Q32 with it.

## GATE traps
- **Aborts at the end don't mean a cascading abort:** it cascades only if someone **read** the aborted value (GATE 2016 Set 2 Q51).
- **$w_1(X) \to w_2(X)$ (blind overwrite) is NOT a dirty read:** It can break **Strict**, while **Recoverable** and **Cascadeless** still hold if nobody read before commit.
- **Conflict serializable $\ne$ Recoverable:** A schedule like $r_1(X); w_1(X); r_2(X); w_2(X); c_2; c_1$ is conflict serializable ($T_1 \to T_2$) yet **unrecoverable** ($c_2$ commits before $c_1$).
- **Never skip an MSQ:** MSQs have zero negative marking — eliminate what you know and mark the rest.

## Example
From `series-mix-01` Q14:
$$r_1(A);\; w_2(A);\; w_1(B);\; r_3(B);\; w_3(C);\; r_2(C);\; c_1;\; c_3;\; c_2$$
- **Reads-from pairs:** $w_1(B) \to r_3(B)$ and $w_3(C) \to r_2(C)$ (ignore $r_1(A); w_2(A)$).
- **Recoverable?** $c_1$ is before $c_3$, and $c_3$ is before $c_2$ → **Yes**.
- **Cascadeless?** $r_3(B)$ reads before $c_1$ → **No**.
