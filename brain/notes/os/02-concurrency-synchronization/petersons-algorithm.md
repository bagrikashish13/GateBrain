# Peterson's Algorithm & 2-Process Synchronization

## TL;DR
True Peterson's (`flag[i] = true; turn = j; while (flag[j] && turn == j);`) satisfies Mutual Exclusion, Progress, and Bounded Waiting. Any reorder of the first two lines or flipping `turn == j` to `turn == i` breaks **Mutual Exclusion**; dropping `turn` keeps Mutual Exclusion but **violates Progress** (deadlock).

## Core idea
For $P_i$ with $j = 1 - i$ (`flag[2] = {false, false}`):
1. `flag[i] = true;` — announce intent **first** ("I want in").
2. `turn = j;` — yield priority **second** ("if you also want in, you go").
3. `while (flag[j] && turn == j);` — wait only if $P_j$ wants in **and** $P_i$ yielded the turn to $P_j$.
4. `flag[i] = false;` — exit section clears intent.

## Where I got confused → what made it click
- **Swapped `turn = j` and `flag[i] = true` (`os-mock-01` Q12):**
  - *Confusion:* Saw `flag`, `turn`, and `while (flag[j] && turn == j)` and picked "equivalent to Peterson's" by pattern-matching instead of tracing.
  - *The click:* Preempting $P_0$ right between `turn = 1` and `flag[0] = true` leaves `flag[0] = false`. $P_1$ sees `flag[0] == false`, overwrites `turn = 0`, and enters CS; when $P_0$ resumes, `turn` is `0` ($\ne 1$), so $P_0$ enters too $\implies$ **Mutual Exclusion violated**.
- **`while (flag[j] && turn == i)` variation:**
  - *Confusion:* Assumed `flag[i] = true` first still guarantees Mutual Exclusion.
  - *The click:* If $P_0$ enters alone while `flag[1] == false`, then $P_1$ sets `flag[1] = true`, sets `turn = 0`, and checks `turn == 1`—which is **false**! $P_1$ never blocks itself after setting `turn = 0`, so both enter CS $\implies$ **Mutual Exclusion violated**.

## GATE traps
- **Never recognize Peterson's by sight**—verify all 3 lines and test preempting right after line 1:
  - `turn = j; flag[i] = true;` $\implies$ **violates Mutual Exclusion**.
  - `while (flag[j] && turn == i)` $\implies$ **violates Mutual Exclusion**.
  - Flags only (`flag[i] = true; while (flag[j]);`) $\implies$ Mutual Exclusion holds, **violates Progress** (deadlock if both set flags before checking).
  - Strict alternation (`while (turn != i); ... turn = j;`) $\implies$ Mutual Exclusion holds, **violates Progress** (cannot enter twice consecutively if other process is idle).

## Example
**`os-mock-01` Q12 (`turn = j; flag[i] = true;`)**:
1. $P_0$: `turn = 1` $\to$ preempted (`flag[0]` is still `false`).
2. $P_1$: `turn = 0`, `flag[1] = true`, checks `flag[0] && turn == 0` (`false`) $\to$ **enters CS**.
3. $P_0$: `flag[0] = true`, checks `flag[1] && turn == 1` (`turn` is `0`, so `false`) $\to$ **enters CS**.
Both in CS $\implies$ Mutual Exclusion violated.
