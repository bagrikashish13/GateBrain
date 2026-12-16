# SJF and SRTF Scheduling

## TL;DR
Non-preemptive SJF picks the shortest CPU burst among ready processes and runs it to completion; preemptive SRTF switches whenever a newly arrived process has a strictly smaller remaining time. Both minimize average waiting/turnaround time among their respective classes, can starve long processes, and GATE loves putting the **Average Waiting Time** tuple right next to the **Average Turnaround Time** tuple as a trap option.

## Core idea
- **Non-preemptive SJF:** Scheduling decisions happen only when the CPU becomes free (completion or I/O block). Optimal average waiting time among *non-preemptive* algorithms when all jobs arrive together.
- **Preemptive SRTF:** Re-evaluates whenever a new process arrives; preempts only if $\text{Burst}_{\text{new}} < \text{Remaining}_{\text{current}}$ (strictly less—ties keep the running process unless stated otherwise). Optimal average waiting time across *all* schedules for arbitrary arrival times.
- **Turnaround vs Waiting Time:**
  $$\text{TAT} = \text{CT} - \text{AT}, \qquad \text{WT} = \text{TAT} - \text{BT}$$
  - Quick check: $\text{Avg TAT} = \text{Avg WT} + \text{Avg BT}$ (so they differ by the constant $\frac{\sum \text{BT}_i}{n}$).

## Where I got confused → what made it click
- **Solved the whole Gantt chart right, picked the wrong metric (`os-mock-01` Q10):**
  - *Confusion:* In a hurry, calculated Average Waiting Time `(3.2, 4.2)` and picked option `(C)` even though both SRTF and SJF traces were right.
  - *The click:* Before selecting an option, circle what the question actually asks (**TAT** vs **WT**). Since $\text{Avg BT} = 18/5 = 3.6$, $(3.2 + 3.6, \; 4.2 + 3.6) = (6.8, 7.8)$ gives TAT immediately without re-tracing.

## GATE traps
- **TAT vs WT option pair:** GATE frequently puts `(Avg WT₁, Avg WT₂)` as a distractor alongside `(Avg TAT₁, Avg TAT₂)` (e.g. `(3.2, 4.2)` vs `(6.8, 7.8)`). Always double-check the requested metric at the final step.
- **Tie-breaking rule:** Check whether ties go to earlier arrival time, smaller PID, or keeping the currently running process.

## Example
**`os-mock-01` Q10:** $P_1(0,7), P_2(2,4), P_3(4,1), P_4(5,4), P_5(7,2)$ (ties → earlier arrival).
- **SRTF:** $P_1[0..2] \to P_2[2..4] \to P_3[4..5] \to P_2[5..7] \to P_5[7..9] \to P_4[9..13] \to P_1[13..18]$.
  $\text{TAT} = (18 + 5 + 1 + 8 + 2)/5 = 34/5 = \mathbf{6.8\text{ ms}}$.
- **Non-preemptive SJF:** $P_1[0..7] \to P_3[7..8] \to P_5[8..10] \to P_2[10..14] \to P_4[14..18]$.
  $\text{TAT} = (7 + 12 + 4 + 13 + 3)/5 = 39/5 = \mathbf{7.8\text{ ms}}$.
