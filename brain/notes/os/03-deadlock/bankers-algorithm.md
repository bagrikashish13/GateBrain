# Banker's Algorithm

## TL;DR
Compute $\text{Need} = \text{Max} - \text{Allocation}$. A state is **safe** if some process order lets every process finish. To test a **request** $R_i$, check $R_i \le \text{Need}_i$ and $R_i \le \text{Available}$, **update all three** ($\text{Available} - R_i$, $\text{Allocation}_i + R_i$, $\text{Need}_i - R_i$), and only then run the safety check.

## Core idea
- **Safety algorithm:**
  1. Start with $\text{Work} = \text{Available}$ and $\text{Finish}[i] = \text{false}$ for all $i$.
  2. Find an unfinished $P_i$ with $\text{Need}_i \le \text{Work}$.
  3. Pretend $P_i$ finishes: $\text{Work} \leftarrow \text{Work} + \text{Allocation}_i$, $\text{Finish}[i] = \text{true}$, repeat.
  4. If all $\text{Finish}[i]$ become $\text{true}$, the state is **safe** (the order found is a safe sequence).
- **Resource-request algorithm (for $P_i$ requesting $R_i$):**
  1. **Legal check:** $R_i \le \text{Need}_i$ (cannot ask for more than declared $\text{Max}$).
  2. **Availability check:** $R_i \le \text{Available}$.
  3. **Pretend to grant:** update $\text{Available} \leftarrow \text{Available} - R_i$, $\text{Allocation}_i \leftarrow \text{Allocation}_i + R_i$, and $\text{Need}_i \leftarrow \text{Need}_i - R_i$.
  4. Run the **safety algorithm** on the updated state.

## Where I got confused → what made it click
- **Forgetting to update `Need` and `Available` together:**
  - *Confusion:* Checking safety against the old `Available` or forgetting that the requester's own `Need` shrinks by $R_i$ after granting, or thinking $\text{Available} = (0,0,0)$ is automatically unsafe.
  - *The click:* Always write down the **new** $\text{Available}$ and the requester's **new** $\text{Need}_i$ first. If $\text{Available} = (0,0,0)$ and the requester's new $\text{Need}_i = (0,0,0)$, it finishes immediately and frees resources; if its new $\text{Need}_i$ still has a $1$ while $\text{Available}$ has $0$ there, everyone gets stuck.
- **Skipping $\text{Request}_i \le \text{Need}_i$ when resources are available:**
  - *Confusion:* Seeing $R_i \le \text{Available}$ and jumping straight to checking safety, missing that $R_i$ exceeded $P_i$'s remaining $\text{Need}_i$.
  - *The click:* Check $R_i \le \text{Need}_i$ **before** $R_i \le \text{Available}$ — a process can never ask for more than its declared $\text{Max}$.

## GATE traps
- **Rushing MSQ options (`os-c-mock-01` Q4):** Test every option cleanly with the updated $(\text{Available}, \text{Need})$ — don't stop after finding one valid option.
- **Unsafe ≠ Deadlocked:** An unsafe state does *not* mean deadlock has happened; it means the OS can no longer *guarantee* avoiding deadlock if processes later request up to their $\text{Max}$.

## Example
**`os-c-mock-01` Q4:** $\text{Available} = (2, 1, 1)$, $P_1$ has $\text{Alloc} = (2, 1, 0)$, $\text{Max} = (4, 2, 1) \implies \text{Need}(P_1) = (2, 1, 1)$.
- $P_1$ requests $(1, 1, 0)$: $\text{Available} \to (1, 0, 1)$, $\text{Need}(P_1) \to (1, 0, 1)$. $P_1$ fits, finishes, and frees $(3, 2, 0) \implies \text{Work} = (4, 2, 1) \implies$ **safe**.
- $P_1$ requests $(2, 1, 1)$: $\text{Available} \to (0, 0, 0)$, $\text{Need}(P_1) \to (0, 0, 0)$. $P_1$ finishes immediately and frees $(4, 2, 1) \implies$ **safe**.
