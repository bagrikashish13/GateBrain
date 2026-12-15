# Base & Limit Registers (Dynamic Relocation)

## TL;DR
Hardware protects contiguous partitions using two privileged registers per process: **Base** (starting physical address) and **Limit** (partition size in bytes). Every logical address $L$ must satisfy $0 \le L < \text{Limit}$ (strict `<`) before the MMU computes $\text{PA} = \text{Base} + L$.

## Core idea
- **Base register:** Starting physical address of the process in RAM.
- **Limit register:** Total size (length, in bytes) of the process's logical address space.
- **2-step MMU check on every access:**
  1. Bounds check: $0 \le L < \text{Limit}$. If false, hardware raises an **addressing-error trap** (switches to kernel mode and OS kills the process).
  2. Translation: $\text{PA} = \text{Base} + L$.
- **Why it pairs with OS concepts:**
  - Loading/modifying Base and Limit registers is a **privileged instruction** (kernel mode only).
  - Dynamic relocation enables **memory compaction** (moving a process only requires updating its Base register).

## Where I got confused → what made it click
- **Addressing-error trap:** Sounded abstract at first. Click: it is the MMU immediately blocking an out-of-bounds logical address before it reaches RAM and trapping to kernel mode so one process can never corrupt another's memory.

## GATE traps
- **Strict `< Limit`, never `<= Limit`:** Because logical addresses are 0-indexed (`0` to `Limit - 1`), $L = \text{Limit}$ is already out of bounds and triggers a trap.
- **Relocation vs compaction:** Static (compile/load-time) address binding cannot support compaction; hardware dynamic relocation is required.

## Example
From `os-mem-vm-mock-01` Q1: Process $P_2$ has $\text{Base} = 65536, \text{Limit} = 8192$.
- $L = 8192$: $8192 < 8192$ is false $\implies$ **addressing-error trap**.
- $L = 4096$: $4096 < 8192$ is true $\implies \text{PA} = 65536 + 4096 = \mathbf{69632}$.
