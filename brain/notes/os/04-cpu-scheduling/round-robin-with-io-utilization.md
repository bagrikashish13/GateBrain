# Round Robin with I/O Bursts & CPU Utilization

## TL;DR
In a `CPU₁ → I/O → CPU₂` process with separate I/O devices, I/O runs in parallel across processes while only 1 process uses the CPU at a time. The numerator of CPU utilization ($\sum \text{CPU}_1 + \sum \text{CPU}_2$) needs no tracing—trace the Gantt chart only to find idle gaps and the final finish time.

## Core idea
- **Stages of each process:** `CPU1` (runs on single CPU in RR turns of quantum $q$) $\to$ `I/O` (leaves CPU at finish of `CPU1`, runs independently from $t$ to $t + \text{I/O}$, rejoins Ready Queue at $t + \text{I/O}$) $\to$ `CPU2` (runs on CPU until termination).
- **CPU Utilization shortcut:**
  $$\text{CPU Utilization} = \frac{\text{Total CPU busy time}}{\text{Finish time of last process}} \times 100\%$$
  - **Total CPU busy time** $= \sum (\text{CPU}_1 + \text{CPU}_2)$ across all processes (never include I/O times).
  - **Finish time** $= \text{Total CPU busy time} + \text{Total CPU idle time}$ (sanity check every trace!).
- **CPU idle condition:** CPU is idle *only* when the Ready Queue is completely empty (all unfinished processes are in I/O).

## Where I got confused → what made it click
- **Why add the second burst (40, 60, 50) to CPU busy time (`os-mock-01` Q11):**
  - *Confusion:* Was unsure what the three numbers in `CPU 80 → I/O 150 → CPU 40` meant and why both 80 and 40 were summed.
  - *The click:* Each process uses the CPU **twice**—once before I/O (`80`) and once after I/O (`40`). Only the middle number (`150`) runs on the I/O device; both ends run on the CPU.

## GATE traps
- **Partial quantum before I/O:** If a process finishes `CPU1` mid-quantum (e.g. $20\text{ ms}$ left with $q = 40$), it leaves for I/O immediately at $t + 20$—don't round up to $t + 40$.
- **Exact-tie arrival vs preemption:** Check the question's tie-break rule when a process arrives/returns from I/O at the exact tick a running process's quantum expires (usually newcomer enters Ready Queue *before* preempted process).
- **Sanity check:** Always verify $\text{Busy time} + \text{Idle gaps} = \text{Finish time}$.

## Example
**`os-mock-01` Q11 ($q = 40$, arrivals $0, 10, 20$):**
- Total CPU busy time $= (80+40)+(120+60)+(60+50) = 410\text{ ms}$.
- Part 1: $P_1$ finishes `CPU1` at $160$ (returns $310$), $P_3$ at $220$ (returns $340$), $P_2$ at $260$ (returns $360$).
- Idle gap: $[260, 310] = 50\text{ ms}$.
- Part 2: $P_1$ finishes $[310, 350]$; $P_3, P_2$ finish at $440, 460$.
- Check: $410 + 50 = 460\text{ ms} \implies \frac{410}{460} \times 100\% = \mathbf{89.13\%}$.
