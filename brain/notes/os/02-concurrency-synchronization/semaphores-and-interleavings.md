# Semaphores and Thread Interleavings

## TL;DR
When two threads acquire two binary semaphores in opposite orders (`wait(S1)...wait(S2)` vs `wait(S2)...wait(S1)`), deadlock happens if each acquires its first lock before requesting the second. Any statements placed *between* the two `wait()` calls can still modify shared variables and print before the thread deadlocks.

## Core idea
- **Opposite lock order $\implies$ deadlock possible:** $T_1$ holds `S1` and blocks on `wait(S2)`, while $T_2$ holds `S2` and blocks on `wait(S1)`.
- **Position relative to the second `wait()`:**
  - Code **between** `wait(first)` and `wait(second)` runs *without* mutual exclusion across the two threads (unless guarded by a common lock) and *before* deadlock.
  - Code **after** acquiring *both* locks (followed only by `signal`s) means the thread cannot deadlock once it reaches that point.

## Where I got confused → what made it click
- **Missed a deadlock-after-print option in MSQ (`os-mock-01` Q13):**
  - *Confusion:* Under test pressure, got `(A)`, `(B)` and ruled out `(D)`, but skipped `(C)` (`1:12` then deadlock).
  - *The click:* $T_1$ prints *before* `wait(S2)`, whereas $T_2$ prints *after* `wait(S1)`. So $T_1$ can wait for $T_2$ to double `x` (`6 -> 12`), print `1:12`, and *then* deadlock on `wait(S2)`. Once $T_2$ prints, it already holds both `S1` and `S2`, so `(D)` is impossible.

## GATE traps
- **In semaphore MSQs, check `printf` placement vs `wait()` calls:**
  - `printf` *between* two `wait()`s $\implies$ can print (even a value updated by the other thread!) and *then* deadlock.
  - `printf` *after* all `wait()`s (with only `signal()`s left) $\implies$ cannot deadlock after printing.

## Example
**`os-mock-01` Q13 (`S1=1, S2=1, x=2`), trace for `(C)`:**
1. $T_1$: `wait(S1)` (`S1=0`), `x = x + 4` (`x = 6`).
2. $T_2$: `wait(S2)` (`S2=0`), `x = x * 2` (`x = 12`), blocks at `wait(S1)`.
3. $T_1$: prints `1:12`, then blocks at `wait(S2)` $\implies$ **deadlock**.
