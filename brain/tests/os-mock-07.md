---
title: "Operating Systems · Mock 07"
duration: 15
created: 2026-11-03
description: GATE-level OS mock (the OS questions of the former OS + DBMS + TOC Mock 06).
---

## Q1
type: MCQ
marks: 1
subject: os
topic: cpu-scheduling
answer: A

Consider three processes $P_1, P_2, P_3$ arriving at times $0, 2, 4$ ms with CPU burst times $7, 4, 1$ ms respectively. The CPU scheduler uses Preemptive Shortest Remaining Time First (SRTF). All context switch overheads are zero. What is the average waiting time (in ms) of the processes?

(A) 2.0
(B) 3.33
(C) 4.0
(D) 6.0

### Solution
- **Execution timeline (Gantt chart):**
  - $t = 0$: Only $P_1$ has arrived (remaining burst = $7$). $P_1$ runs from $t = 0$ to $2$. Remaining burst of $P_1 = 5$.
  - $t = 2$: $P_2$ arrives with burst $4$. Since remaining burst of $P_2$ ($4$) < remaining burst of $P_1$ ($5$), $P_2$ preempts $P_1$. $P_2$ runs from $t = 2$ to $4$. Remaining burst of $P_2 = 2$.
  - $t = 4$: $P_3$ arrives with burst $1$. Remaining bursts: $P_1 = 5, P_2 = 2, P_3 = 1$. Since $1 < 2$, $P_3$ preempts $P_2$. $P_3$ runs from $t = 4$ to $5$ and completes at $t = 5$.
  - $t = 5$: $P_2$ resumes with remaining burst $2$. Runs from $t = 5$ to $7$ and completes at $t = 7$.
  - $t = 7$: $P_1$ resumes with remaining burst $5$. Runs from $t = 7$ to $12$ and completes at $t = 12$.
- **Completion Times ($CT$):**
  - $CT(P_1) = 12$
  - $CT(P_2) = 7$
  - $CT(P_3) = 5$
- **Turnaround Times ($TAT = CT - AT$):**
  - $TAT(P_1) = 12 - 0 = 12$
  - $TAT(P_2) = 7 - 2 = 5$
  - $TAT(P_3) = 5 - 4 = 1$
- **Waiting Times ($WT = TAT - BT$):**
  - $WT(P_1) = 12 - 7 = 5$
  - $WT(P_2) = 5 - 4 = 1$
  - $WT(P_3) = 1 - 1 = 0$
- **Average Waiting Time:**
  $$\text{Average } WT = \frac{5 + 1 + 0}{3} = \frac{6}{3} = 2.0 \text{ ms}$$
- (D) is the average turnaround time ($18/3 = 6.0$), a common GATE distractor. Hence, (A) is correct.

## Q2
type: MCQ
marks: 1
subject: os
topic: deadlock
answer: B

A computer system has 5 concurrent processes sharing a single pool of identical resource units. Each process requires at most 3 units of the resource to finish its execution. What is the minimum number of resource units that the system must possess to guarantee that deadlock will never occur?

(A) 10
(B) 11
(C) 15
(D) 16

### Solution
- Let $n = 5$ be the number of processes, and $Max_i = 3$ be the maximum demand of each process $i$.
- Deadlock is guaranteed to be avoided if and only if the total number of resource units $R$ satisfies:
  $$R \ge \sum_{i=1}^n (Max_i - 1) + 1$$
- In the worst-case scenario where deadlock could occur, each process is allocated 1 unit less than its maximum requirement:
  $$\text{Allocated per process} = 3 - 1 = 2 \text{ units}$$
  $$\text{Total allocated in worst case} = 5 \times 2 = 10 \text{ units}$$
- With 10 units, all 5 processes can be simultaneously waiting for 1 additional unit (deadlock).
- If the system has at least $10 + 1 = 11$ units, at least one process is guaranteed to receive its remaining unit, complete, and release all 3 of its allocated units, allowing all remaining processes to finish.
- Therefore, the minimum number of units required is 11. Option (B) is correct.

## Q3
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 512

Consider a buddy memory allocation system with a total memory pool of $1024 \text{ KB}$ (initially a single contiguous block from byte address $0$ to $1024 \text{ KB}$). 

Memory requests arrive and are allocated in the following order:
1. Request $R_1$ for $110 \text{ KB}$
2. Request $R_2$ for $230 \text{ KB}$
3. Request $R_3$ for $60 \text{ KB}$
4. Request $R_4$ for $120 \text{ KB}$

Each request is allocated the smallest power-of-2 block size that can accommodate it. When a block is split into two buddies, the block with the lower starting address is chosen first. No deallocations occur.

After all four requests are allocated, what is the starting address (in KB) of the block allocated to request $R_4$?

### Solution
- Determine the power-of-2 block sizes required for each request:
  - $R_1$: $110 \text{ KB} \implies 128 \text{ KB}$
  - $R_2$: $230 \text{ KB} \implies 256 \text{ KB}$
  - $R_3$: $60 \text{ KB} \implies 64 \text{ KB}$
  - $R_4$: $120 \text{ KB} \implies 128 \text{ KB}$
- Trace the allocations step-by-step:
  - **Initial pool:** One block $[0, 1024)$ of size $1024 \text{ KB}$.
  - **Step 1: Allocate $R_1$ ($128 \text{ KB}$):**
    - Split $[0, 1024) \to [0, 512)$ and $[512, 1024)$
    - Split $[0, 512) \to [0, 256)$ and $[256, 512)$
    - Split $[0, 256) \to [0, 128)$ and $[128, 256)$
    - Allocate $[0, 128)$ to $R_1$.
    - Free list: $[128, 256)$ (size 128), $[256, 512)$ (size 256), $[512, 1024)$ (size 512).
  - **Step 2: Allocate $R_2$ ($256 \text{ KB}$):**
    - A free block of exact size $256 \text{ KB}$ exists at $[256, 512)$.
    - Allocate $[256, 512)$ to $R_2$.
    - Free list: $[128, 256)$ (size 128), $[512, 1024)$ (size 512).
  - **Step 3: Allocate $R_3$ ($64 \text{ KB}$):**
    - Smallest free block capable of holding $64 \text{ KB}$ is $[128, 256)$ of size $128 \text{ KB}$.
    - Split $[128, 256) \to [128, 192)$ and $[192, 256)$ (each size 64).
    - Allocate the lower buddy $[128, 192)$ to $R_3$.
    - Free list: $[192, 256)$ (size 64), $[512, 1024)$ (size 512).
  - **Step 4: Allocate $R_4$ ($128 \text{ KB}$):**
    - Free blocks available are size $64 \text{ KB}$ ($[192, 256)$) and size $512 \text{ KB}$ ($[512, 1024)$).
    - The $64 \text{ KB}$ block cannot accommodate $128 \text{ KB}$.
    - Hence, split the $512 \text{ KB}$ block:
      - Split $[512, 1024) \to [512, 768)$ and $[768, 1024)$ (each size 256).
      - Split $[512, 768) \to [512, 640)$ and $[640, 768)$ (each size 128).
    - Allocate lower buddy $[512, 640)$ to $R_4$.
- The starting address of the block allocated to $R_4$ is $512$.

## Q4
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 160

Consider a demand-paged virtual memory system with a 2-level hierarchical page table:
- Virtual address: 32 bits
- Page size: $4 \text{ KB}$ ($2^{12}$ bytes)
- Page table entry (PTE) size at both levels: 4 bytes
- Inner (second-level) page table occupies exactly one page frame
- Memory access time (RAM): $100 \text{ ns}$
- TLB lookup time: $20 \text{ ns}$
- TLB hit ratio: $0.80$ (80%)

When a TLB miss occurs, the TLB is looked up first, followed by traversing the page tables in memory. Assume there are no page faults.

What is the Effective Memory Access Time (EMAT), in nanoseconds?

### Solution
- **Virtual address translation breakdown:**
  - Page offset = $\log_2(4 \text{ KB}) = 12$ bits.
  - Virtual page number = $32 - 12 = 20$ bits.
  - Since the page size is $4 \text{ KB}$ and each PTE is 4 bytes, one frame holds $\frac{4096}{4} = 1024 = 2^{10}$ entries.
  - Inner page table index = 10 bits; Outer page table index = $20 - 10 = 10$ bits.
  - Number of page table levels to traverse on a TLB miss = 2 levels.
- **Timing analysis:**
  - **Case 1: TLB Hit (probability $h = 0.80$):**
    - Lookup TLB ($20 \text{ ns}$) $+$ Access physical RAM for data ($100 \text{ ns}$).
    - Time on hit:
      $$T_{\text{hit}} = 20 + 100 = 120 \text{ ns}$$
  - **Case 2: TLB Miss (probability $1 - h = 0.20$):**
    - Lookup TLB ($20 \text{ ns}$) $+$ Access Level-1 page table in RAM ($100 \text{ ns}$) $+$ Access Level-2 page table in RAM ($100 \text{ ns}$) $+$ Access physical RAM for data ($100 \text{ ns}$).
    - Time on miss:
      $$T_{\text{miss}} = 20 + 100 + 100 + 100 = 320 \text{ ns}$$
- **Calculate EMAT:**
  $$\text{EMAT} = h \times T_{\text{hit}} + (1 - h) \times T_{\text{miss}}$$
  $$\text{EMAT} = 0.80 \times 120 + 0.20 \times 320 = 96 + 64 = 160 \text{ ns}$$
- The Effective Memory Access Time is 160 ns.

## Q5
type: NAT
marks: 2
subject: os
topic: file-systems-io
answer: 1044

Consider a Unix-like file system with an inode structure containing:
- 10 direct block pointers
- 1 single indirect block pointer
- 1 double indirect block pointer
- 1 triple indirect block pointer

The disk block size is $2 \text{ KB}$ ($2048$ bytes), and each disk block address pointer requires $4$ bytes.

What is the maximum file size, in Kilobytes (KB), that can be addressed using **ONLY** the direct and single indirect block pointers?

### Solution
- **Determine pointer capacity:**
  - Disk block size $= 2048$ bytes.
  - Pointer size $= 4$ bytes.
  - Number of block address pointers that fit inside one disk block:
    $$N = \frac{2048}{4} = 512 \text{ pointers}$$
- **Calculate addressable capacity:**
  1. **Direct pointers:**
     - 10 direct pointers point directly to 10 data blocks.
     - Capacity $= 10 \times 2 \text{ KB} = 20 \text{ KB}$.
  2. **Single indirect pointer:**
     - 1 single indirect pointer points to 1 disk block that contains 512 block pointers.
     - Each of these 512 pointers addresses one $2 \text{ KB}$ data block.
     - Capacity $= 512 \times 2 \text{ KB} = 1024 \text{ KB}$.
- **Total capacity using ONLY direct and single indirect pointers:**
  $$\text{Total} = 20 \text{ KB} + 1024 \text{ KB} = 1044 \text{ KB}$$
- The answer is 1044.
