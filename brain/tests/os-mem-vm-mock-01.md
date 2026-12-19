---
title: OS · Memory & Virtual Memory Mock 01
duration: 55
created: 2026-12-19
description: 20 GATE-level OS questions (5×1-mark + 15×2-mark = 35 marks; 9 MCQ, 4 MSQ, 7 NAT) on Memory Management and Virtual Memory (Foundation / Easy–Moderate).
---

## Q1
type: MCQ
marks: 1
subject: os
topic: memory-management
answer: A
difficulty: easy

A **word-addressable** computer with a word size of `4 bytes` supports a $28$-bit logical address space (i.e., $2^{28}$ words), $64\text{ MB}$ of physical memory, and a page size of $16\text{ KB}$. How many bits are required for the **Virtual Page Number (VPN)** and the **Physical Frame Number (PFN)**, respectively?

(A) `16`, `12`
(B) `14`, `12`
(C) `16`, `10`
(D) `14`, `10`

### Solution
1. Convert the page size to words:
   $$\text{Words per page} = \frac{16\text{ KB}}{4\text{ B/word}} = \frac{2^{14}}{2^2} = 2^{12}\text{ words} \implies 12\text{ offset bits}.$$
2. $\text{VPN bits} = 28 - 12 = \mathbf{16}$.
3. $\text{Number of frames} = \frac{64\text{ MB}}{16\text{ KB}} = \frac{2^{26}}{2^{14}} = 2^{12} \implies \text{PFN bits} = \mathbf{12}$.

- **Why (B) is wrong:** Uses $14$ offset bits ($16\text{ KB}$ in bytes) instead of $12$ word-offset bits.
- **Why (C) and (D) are wrong:** Divide physical memory by $4$ to get words ($2^{24}$) and then subtract the wrong offset width.

## Q2
type: MSQ
marks: 1
subject: os
topic: memory-management
answer: A, B, C
difficulty: easy

Which of the following statements about contiguous memory allocation schemes is/are **TRUE**?

(A) Hardware relocation (base) and limit registers protect a process's contiguous address space by verifying `0 <= logical_address < limit` before adding `base` to form the physical address.
(B) Under **Best Fit**, selecting the smallest hole that is large enough tends to leave behind many tiny, unusable holes if adjacent free blocks are not coalesced.
(C) By the **50-percent rule**, under First Fit with $N$ allocated blocks in steady state, approximately $0.5N$ blocks are lost to fragmentation.
(D) Fixed-size equal partitions suffer from **zero** internal fragmentation whenever every loaded process is strictly smaller than the partition size.

### Solution
- **(A) TRUE:** The MMU validates `0 <= logical_address < limit` before computing `physical_address = base + logical_address`.
- **(B) TRUE:** Best Fit leaves minimal leftover slivers that are typically too small for future requests unless coalesced.
- **(C) TRUE:** Knuth's 50-percent rule states that with $N$ allocated blocks under First Fit, roughly $0.5N$ blocks are lost as unusable holes.
- **(D) FALSE:** Whenever a process is strictly smaller than its assigned fixed partition, the unused space inside that partition is **internal fragmentation**.

## Q3
type: NAT
marks: 1
subject: os
topic: virtual-memory
answer: 130
difficulty: easy

A paging system uses a single-level page table stored in main memory and a **serial** Translation Lookaside Buffer (TLB). A TLB lookup takes $10\text{ ns}$, a main memory access takes $100\text{ ns}$, and the TLB hit ratio is $80\%$. Assuming **no page faults** occur, what is the **Effective Memory Access Time (EMAT)** (in `ns`)?

### Solution
$$\text{EMAT} = h(T_{\text{TLB}} + T_{\text{mem}}) + (1 - h)(T_{\text{TLB}} + 2T_{\text{mem}})$$
$$\text{EMAT} = 0.80(10 + 100) + 0.20(10 + 200) = 88 + 42 = \mathbf{130\text{ ns}}.$$

## Q4
type: MCQ
marks: 1
subject: os
topic: virtual-memory
answer: D
difficulty: easy

Consider Denning's **Working Set** model with working-set window size $\Delta$. Let $WSS_i(t)$ denote the working-set size of process $P_i$ at time $t$, $D = \sum_i WSS_i(t)$ denote total frame demand, and $m$ denote the total number of physical frames available. Which one of the following statements is **FALSE**?

(A) If $\Delta$ is chosen too small, the working set will fail to capture the entire current locality; if $\Delta$ is chosen too large, the working set may span multiple localities.
(B) Whenever $D > m$, the OS should suspend or swap out one or more processes to free frames for the remaining processes and prevent thrashing.
(C) Increasing $\Delta$ can never decrease $WSS_i(t)$ for a fixed reference string at a given time $t$.
(D) Increasing the degree of multiprogramming indefinitely always improves CPU utilization because the scheduler always has more ready processes to run.

### Solution
- **(A) TRUE:** This is the fundamental tradeoff in choosing $\Delta$.
- **(B) TRUE:** Suspending processes when $D > m$ reduces total frame demand below $m$ and resolves thrashing.
- **(C) TRUE:** A wider window $\Delta$ contains a superset of the references in a narrower window, so the distinct page count $WSS_i(t)$ is monotonically non-decreasing in $\Delta$.
- **(D) FALSE:** Raising the degree of multiprogramming beyond the point where $D > m$ triggers **thrashing**: processes spend most of their time waiting on paging I/O, and CPU utilization collapses.

## Q5
type: MCQ
marks: 1
subject: os
topic: memory-management
answer: C
difficulty: easy

A byte-addressable CPU has a $32$-bit virtual address space, a $30$-bit physical address space, and a page size of $4\text{ KB}$. Each Page Table Entry (PTE) must store the physical frame number along with $1$ valid bit, $1$ dirty bit, and $2$ protection bits, padded up to the **nearest power-of-2 number of bytes**. What is the total size of a **single-level page table** for one process?

(A) $2\text{ MB}$
(B) $3\text{ MB}$
(C) $4\text{ MB}$
(D) $8\text{ MB}$

### Solution
1. Page size $= 4\text{ KB} = 2^{12}\text{ B} \implies 12\text{ offset bits}$.
2. $\text{PFN} = 30 - 12 = 18\text{ bits}$. Including $1 + 1 + 2 = 4$ control bits gives $22\text{ bits/PTE}$.
3. Nearest power-of-2 bytes $\ge 22\text{ bits}$: $2\text{ bytes} = 16\text{ bits}$ is too small, so **$4\text{ bytes}$** ($32\text{ bits}$).
4. Number of pages $= 2^{32 - 12} = 2^{20} \implies \text{Page table size} = 2^{20} \times 4\text{ B} = \mathbf{4\text{ MB}}$.

- **Why (A) is wrong:** Uses $2$-byte PTEs (cannot hold $22$ bits).
- **Why (B) is wrong:** Uses $3$-byte PTEs (not a power of $2$).
- **Why (D) is wrong:** Uses $8$-byte PTEs unnecessarily.

## Q6
type: MCQ
marks: 2
subject: os
topic: memory-management
answer: B
difficulty: easy

A segmented memory system maintains the following Segment Table (all bases and limits are in decimal bytes):

| Segment | Base | Limit |
| :--- | :--- | :--- |
| `0` | `1200` | `450` |
| `1` | `4800` | `800` |
| `2` | `2500` | `300` |
| `3` | `6400` | `1024` |

What are the outcomes for the three logical addresses `(0, 450)`, `(1, 720)`, and `(3, 1000)`, in that order?

(A) `1650`, `5520`, `7400`
(B) Addressing Trap, `5520`, `7400`
(C) Addressing Trap, `5520`, Addressing Trap
(D) `1650`, Addressing Trap, `7400`

### Solution
Valid offsets in segment $s$ satisfy $0 \le d < \text{Limit}[s]$:
1. `(0, 450)`: $450 \not< 450 \implies$ **Addressing Trap**.
2. `(1, 720)`: $720 < 800 \implies \text{PA} = 4800 + 720 = \mathbf{5520}$.
3. `(3, 1000)`: $1000 < 1024 \implies \text{PA} = 6400 + 1000 = \mathbf{7400}$.

- **Why (A) and (D) are wrong:** Treat $d \le \text{Limit}[s]$ as valid instead of strict $d < \text{Limit}[s]$.
- **Why (C) is wrong:** Incorrectly flags `(3, 1000)` as out of bounds when $\text{Limit}[3] = 1024$.

## Q7
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 50508
difficulty: medium

A byte-addressable paging system uses $16$-bit logical addresses, $18$-bit physical addresses, and $1\text{ KB}$ ($1024$-byte) pages. A process's page table maps the following virtual pages to physical frames (all values in hexadecimal):

- Page `0x05` $\to$ Frame `0x2A`
- Page `0x0A` $\to$ Frame `0x1F`
- Page `0x0B` $\to$ Frame `0x31`
- Page `0x16` $\to$ Frame `0x0E`

What is the **physical address (in decimal)** corresponding to the logical address `0x2D4C`?

### Solution
1. Page size $= 1\text{ KB} = 2^{10}\text{ B} \implies 10\text{ offset bits}$ and $16 - 10 = 6\text{ VPN bits}$.
2. Write `0x2D4C` in $16$-bit binary: `0010 1101 0100 1100`.
   - Top $6$ bits (VPN): `001011` $= 11_{10} =$ **`0x0B`**.
   - Bottom $10$ bits (Offset): `01 0100 1100` $= 256 + 64 + 8 + 4 = 332_{10}$.
3. Page `0x0B` maps to Frame `0x31` $= 3 \times 16 + 1 = 49_{10}$.
4. $\text{Physical Address} = 49 \times 1024 + 332 = 50176 + 332 = \mathbf{50508}$.

## Q8
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 20
difficulty: hard
pyq: 2021s2-48

Consider a byte-addressable $32$-bit virtual address space with $4\text{ KB}$ pages and $4$-byte PTEs. A **2-level page table** partitions the $20$-bit VPN into a $10$-bit outer page-directory index and a $10$-bit inner page-table index (so the outer directory and each inner page table fit in one $4\text{ KB}$ page).

A running process allocates:
- A **code** region of $4\text{ MB}$ starting at `0x00000000`,
- A **heap** region of $8\text{ MB}$ starting at `0x10000000`, and
- A **stack** region of $2\text{ MB}$ ending at `0xFFFFFFFF` (inclusive).

The outer page directory is always resident in memory, while inner page tables are allocated on demand only for outer entries covering at least one allocated page. What is the **total memory (in KB)** occupied by the outer page directory and all allocated inner page tables for this process?

### Solution
Each inner page table holds $2^{10} = 1024$ entries, spanning $1024 \times 4\text{ KB} = 4\text{ MB} = \text{0x00400000}$ per outer entry:
1. **Outer page directory:** $1$ page (always resident).
2. **Code ($4\text{ MB}$ at `0x00000000`–`0x003FFFFF`):** outer index `0x000` $\implies 1$ inner page table.
3. **Heap ($8\text{ MB}$ at `0x10000000`–`0x107FFFFF`):** `0x10000000 >> 22 = 0x040`, covering `0x040` and `0x041` $\implies 2$ inner page tables.
4. **Stack ($2\text{ MB}$ at `0xFFE00000`–`0xFFFFFFFF`):** `0xFFE00000 >> 22 = 0x3FF` $\implies 1$ inner page table.

Total pages $= 1 + (1 + 2 + 1) = 5\text{ pages} \implies 5 \times 4\text{ KB} = \mathbf{20\text{ KB}}$.

## Q9
type: MSQ
marks: 2
subject: os
topic: memory-management
answer: A, B, C
difficulty: medium

Which of the following statements comparing an **Inverted Page Table (IPT)** with conventional per-process page tables is/are **TRUE**?

(A) An IPT maintains one global table with one entry per physical frame, so its memory footprint scales with physical RAM size rather than the sum of virtual address spaces of all active processes.
(B) Because each IPT entry stores only a single `(PID, VPN)` pair for a physical frame, two processes cannot directly share a physical frame at different virtual addresses using standard IPT entries alone without extra aliasing support.
(C) Searching an IPT without a TLB or hash table requires scanning up to $F$ entries (where $F$ is the number of physical frames), so a TLB and a hash anchor table are typically used to speed up lookups.
(D) Using an IPT completely eliminates page faults because every physical frame has a pre-allocated entry in the table.

### Solution
- **(A) TRUE:** One global table of $F$ entries replaces separate per-process tables.
- **(B) TRUE:** Each frame has only one `(PID, VPN)` slot in a standard IPT, preventing direct many-to-one virtual aliasing without auxiliary structures.
- **(C) TRUE:** Linear search of $O(F)$ is avoided via a TLB and hash-chained lookup.
- **(D) FALSE:** An IPT only maps pages currently residing in physical frames; accessing an unmapped virtual page still triggers a page fault.

## Q10
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 140
difficulty: medium

Consider a paging system using a **2-level page table** stored in main memory and a **serial** TLB (the TLB is checked first; only on a TLB miss is the 2-level page table walked in main memory).
- TLB lookup time $= 20\text{ ns}$
- Main memory access time $= 100\text{ ns}$
- TLB hit ratio $= 90\%$

Assuming **no page faults** occur, what is the **Effective Memory Access Time (EMAT)** (in `ns`)?

### Solution
- **TLB hit ($90\%$):** $20 + 100 = 120\text{ ns}$.
- **TLB miss ($10\%$):** $20 + 2 \times 100\text{ (2-level page table)} + 100\text{ (data)} = 320\text{ ns}$.
$$\text{EMAT} = 0.90(120) + 0.10(320) = 108 + 32 = \mathbf{140\text{ ns}}.$$

## Q11
type: MCQ
marks: 2
subject: os
topic: virtual-memory
answer: A
difficulty: medium

A byte-addressable processor has a $32$-bit virtual address space and $4\text{ KB}$ pages. Its TLB contains $128$ entries organized as **4-way set associative**. Each TLB entry stores a tag, a $20$-bit physical frame number, and $3$ status bits (assume no ASID field). What is the **tag width (in bits)** per entry and the **total storage (in bits)** across all $128$ TLB entries, respectively?

(A) `15` bits, `4864` bits
(B) `15` bits, `5120` bits
(C) `13` bits, `4608` bits
(D) `17` bits, `5120` bits

### Solution
1. Page size $= 4\text{ KB} = 2^{12}\text{ B} \implies \text{VPN} = 32 - 12 = 20\text{ bits}$.
2. Number of sets $= 128 / 4 = 32 = 2^5 \implies 5\text{ set-index bits}$.
3. $\text{Tag width} = 20 - 5 = \mathbf{15\text{ bits}}$.
4. Bits per entry $= 15\text{ (tag)} + 20\text{ (PFN)} + 3\text{ (status)} = 38\text{ bits}$.
5. Total TLB storage $= 128 \times 38 = \mathbf{4864\text{ bits}}$.

- **Why (B) is wrong:** Pads each entry to $40$ bits ($5$ bytes) without being asked.
- **Why (C) and (D) are wrong:** Miscompute the number of set-index bits ($7$ or $3$ instead of $5$).

## Q12
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 11
difficulty: hard
pyq: 2025s2-37

A demand-paged system allocates $3$ physical frames (initially empty) to a process that generates the following page reference string:

`6, 4, 3, 5, 4, 3, 6, 1, 2, 1, 5, 3, 2, 5`

Let $F_{\text{FIFO}}$, $F_{\text{LRU}}$, and $F_{\text{OPT}}$ denote the total number of page faults incurred under **FIFO**, **LRU**, and **Optimal (OPT)** replacement, respectively. What is the value of $F_{\text{FIFO}} + F_{\text{LRU}} - F_{\text{OPT}}$?

### Solution
Trace the $14$ references with $3$ frames:
1. **FIFO ($F_{\text{FIFO}} = 9$):**
   - `6, 4, 3` ($3$ faults) $\to$ `5` (evict `6`, F4: `[4,3,5]`) $\to$ `4, 3` (hits) $\to$ `6` (evict `4`, F5: `[3,5,6]`) $\to$ `1` (evict `3`, F6: `[5,6,1]`) $\to$ `2` (evict `5`, F7: `[6,1,2]`) $\to$ `1` (hit) $\to$ `5` (evict `6`, F8: `[1,2,5]`) $\to$ `3` (evict `1`, F9: `[2,5,3]`) $\to$ `2, 5` (hits).
2. **LRU ($F_{\text{LRU}} = 10$):**
   - `6, 4, 3` ($3$ faults) $\to$ `5` (evict `6`, F4: `[4,3,5]`) $\to$ `4, 3` (hits $\to$ `[5,4,3]`) $\to$ `6` (evict `5`, F5: `[4,3,6]`) $\to$ `1` (evict `4`, F6: `[3,6,1]`) $\to$ `2` (evict `3`, F7: `[6,1,2]`) $\to$ `1` (hit $\to$ `[6,2,1]`) $\to$ `5` (evict `6`, F8: `[2,1,5]`) $\to$ `3` (evict `2`, F9: `[1,5,3]`) $\to$ `2` (evict `1`, F10: `[5,3,2]`) $\to$ `5` (hit).
3. **OPT ($F_{\text{OPT}} = 8$):**
   - `6, 4, 3` ($3$ faults) $\to$ `5` (evict `6`, F4: `{4,3,5}`) $\to$ `4, 3` (hits) $\to$ `6` (evict `4` [never used again], F5: `{3,5,6}`) $\to$ `1` (evict `6` [never used again], F6: `{3,5,1}`) $\to$ `2` (evict `3` [next at index 11 vs `1` at 9, `5` at 10], F7: `{5,1,2}`) $\to$ `1, 5` (hits) $\to$ `3` (evict `1` [never used again], F8: `{5,2,3}`) $\to$ `2, 5` (hits).

$$F_{\text{FIFO}} + F_{\text{LRU}} - F_{\text{OPT}} = 9 + 10 - 8 = \mathbf{11}.$$

## Q13
type: MCQ
marks: 2
subject: os
topic: virtual-memory
answer: A
difficulty: medium

Consider the page reference string:

`2, 3, 4, 5, 2, 3, 1, 2, 3, 4, 5, 1`

executed on a system with initially empty frames using $m = 3$ frames and then $m = 4$ frames. Let $F_{\text{FIFO}}(m)$ and $F_{\text{LRU}}(m)$ denote the page fault counts with $m$ frames under **FIFO** and **LRU**, respectively. Which one of the following statements is **TRUE**?

(A) $F_{\text{FIFO}}(3) = 9$, $F_{\text{FIFO}}(4) = 10$ (Belady's anomaly occurs), while $F_{\text{LRU}}(3) = 10$, $F_{\text{LRU}}(4) = 8$.
(B) $F_{\text{FIFO}}(3) = 10$, $F_{\text{FIFO}}(4) = 9$, while $F_{\text{LRU}}(3) = 10$, $F_{\text{LRU}}(4) = 8$.
(C) $F_{\text{FIFO}}(3) = 9$, $F_{\text{FIFO}}(4) = 10$, and $F_{\text{LRU}}(3) = 9$, $F_{\text{LRU}}(4) = 10$.
(D) $F_{\text{FIFO}}(3) = 8$, $F_{\text{FIFO}}(4) = 10$, while $F_{\text{LRU}}(3) = 9$, $F_{\text{LRU}}(4) = 8$.

### Solution
1. **FIFO ($m = 3$):** `2,3,4` ($3$F) $\to$ `5` ($4$F, `[3,4,5]`) $\to$ `2` ($5$F, `[4,5,2]`) $\to$ `3` ($6$F, `[5,2,3]`) $\to$ `1` ($7$F, `[2,3,1]`) $\to$ `2, 3` (hits) $\to$ `4` ($8$F, `[3,1,4]`) $\to$ `5` ($9$F, `[1,4,5]`) $\to$ `1` (hit) $\implies F_{\text{FIFO}}(3) = \mathbf{9}$.
2. **FIFO ($m = 4$):** `2,3,4,5` ($4$F) $\to$ `2, 3` (hits) $\to$ `1` ($5$F, `[3,4,5,1]`) $\to$ `2` ($6$F, `[4,5,1,2]`) $\to$ `3` ($7$F, `[5,1,2,3]`) $\to$ `4` ($8$F, `[1,2,3,4]`) $\to$ `5` ($9$F, `[2,3,4,5]`) $\to$ `1` ($10$F) $\implies F_{\text{FIFO}}(4) = \mathbf{10}$.
3. **LRU:**
   - $m = 3$: `2,3,4` ($3$F) $\to$ `5` ($4$F) $\to$ `2` ($5$F) $\to$ `3` ($6$F) $\to$ `1` ($7$F) $\to$ `2,3` (hits) $\to$ `4` ($8$F) $\to$ `5` ($9$F) $\to$ `1` ($10$F) $\implies \mathbf{10}$.
   - $m = 4$: `2,3,4,5` ($4$F) $\to$ `2,3` (hits $\to$ `[4,5,2,3]`) $\to$ `1` ($5$F, `[5,2,3,1]`) $\to$ `2,3` (hits $\to$ `[5,1,2,3]`) $\to$ `4` ($6$F, `[1,2,3,4]`) $\to$ `5` ($7$F, `[2,3,4,5]`) $\to$ `1` ($8$F) $\implies \mathbf{8}$.

- **Why (B) is wrong:** Swaps $F_{\text{FIFO}}(3)$ and $F_{\text{FIFO}}(4)$.
- **Why (C) is wrong:** Incorrectly claims LRU also exhibits Belady's anomaly.
- **Why (D) is wrong:** Undercounts $F_{\text{FIFO}}(3)$ and $F_{\text{LRU}}(3)$.

## Q14
type: MCQ
marks: 2
subject: os
topic: memory-management
answer: A
difficulty: easy

A contiguous variable-partition memory manager currently has five free holes (in address order):

`150 KB, 400 KB, 250 KB, 120 KB, 500 KB`

Four processes arrive sequentially with memory requests $P_1 = 220\text{ KB}$, $P_2 = 110\text{ KB}$, $P_3 = 380\text{ KB}$, and $P_4 = 270\text{ KB}$ (if a request cannot be satisfied, that process is skipped and the allocator proceeds). What is the **largest remaining free hole (in KB)** after processing all four requests under **First Fit** and **Best Fit**, respectively?

(A) `250 KB`, `230 KB`
(B) `180 KB`, `230 KB`
(C) `250 KB`, `150 KB`
(D) `180 KB`, `150 KB`

### Solution
Initial holes: `[150, 400, 250, 120, 500]`.
1. **First Fit:**
   - $P_1(220) \to 400$ (`180` left)
   - $P_2(110) \to 150$ (`40` left)
   - $P_3(380) \to 500$ (`120` left)
   - Remaining: `[40, 180, 250, 120, 120]` $\implies P_4(270)$ is skipped. Largest hole = **`250 KB`**.
2. **Best Fit:**
   - $P_1(220) \to 250$ (`30` left)
   - $P_2(110) \to 120$ (`10` left)
   - $P_3(380) \to 400$ (`20` left)
   - $P_4(270) \to 500$ (`230` left)
   - Remaining: `[150, 20, 30, 10, 230]`. Largest hole = **`230 KB`**.

- **Why (B), (C), and (D) are wrong:** Misidentify either the skipped $250\text{ KB}$ hole under First Fit or the $230\text{ KB}$ remainder under Best Fit.

## Q15
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 10
difficulty: medium

A demand-paged system (without a TLB) has a normal memory access time of $100\text{ ns}$. Servicing a page fault adds $6\text{ ms}$ of overhead when the victim page is clean ($40\%$ of page faults) and $16\text{ ms}$ of overhead when the victim page is dirty ($60\%$ of page faults).

To keep the **Effective Access Time (EAT)** at most $220\text{ ns}$, what is the **maximum allowable number of page faults per $10^6$ memory accesses**?

### Solution
1. Average page-fault overhead:
   $$S_{\text{avg}} = 0.40(6\text{ ms}) + 0.60(16\text{ ms}) = 2.4 + 9.6 = 12\text{ ms} = 1.2 \times 10^7\text{ ns}.$$
2. Allowed extra access time $= 220 - 100 = 120\text{ ns}$:
   $$p \cdot (1.2 \times 10^7) \le 120 \implies p \le \frac{120}{1.2 \times 10^7} = 10^{-5}.$$
3. Faults per $10^6$ accesses $= 10^{-5} \times 10^6 = \mathbf{10}$.

## Q16
type: MSQ
marks: 2
subject: os
topic: virtual-memory
answer: A, B, C
difficulty: medium

Which of the following statements regarding **virtual memory** and **demand paging** is/are **TRUE**?

(A) With **Copy-on-Write (CoW)** after `fork()`, parent and child processes initially share read-only physical frames; a page is duplicated into a newly allocated frame only when either process attempts to modify it.
(B) The minimum number of physical frames that must be allocated to a single process is bounded below by the computer's instruction set architecture (e.g., the maximum number of distinct pages a single instruction and its indirect operands can reference).
(C) Pure read-only code pages loaded from an executable binary file do not need to be written out to swap space upon eviction; they can be discarded and reloaded directly from the binary file if referenced again.
(D) Increasing the system page size always reduces the total number of page faults for every program when total physical RAM is fixed.

### Solution
- **(A) TRUE:** CoW defers copying frames until a write triggers a protection fault.
- **(B) TRUE:** A single instruction must be able to keep all pages it accesses simultaneously in RAM in order to complete without an infinite page-fault loop.
- **(C) TRUE:** Clean file-backed code pages can simply be dropped and re-fetched from the executable binary.
- **(D) FALSE:** With fixed RAM, larger pages mean fewer frames; for programs with poor spatial locality (e.g., strided access), larger pages can *increase* page faults and internal fragmentation.

## Q17
type: MCQ
marks: 2
subject: os
topic: memory-management
answer: C
difficulty: hard
pyq: 2025s2-48

A byte-addressable CPU uses a $36$-bit virtual address space, a $32$-bit physical address space, and a **2-level page table** with $4$-byte PTEs. The OS requires that both the Level-1 page table and every Level-2 page table fit inside **at most one physical frame** each. What is the **minimum page size** (in `KB`) that satisfies this requirement?

(A) $4\text{ KB}$
(B) $8\text{ KB}$
(C) $16\text{ KB}$
(D) $32\text{ KB}$

### Solution
Let page size $= 2^k\text{ bytes} \implies k$ offset bits and $(36 - k)$ VPN bits.
- Entries per single-frame page table $= \frac{2^k}{4} = 2^{k - 2}$, giving $(k - 2)$ index bits per level.
- For $2$ levels to cover $(36 - k)$ VPN bits:
  $$2(k - 2) \ge 36 - k \implies 3k \ge 40 \implies k \ge \left\lceil \frac{40}{3} \right\rceil = 14.$$
- Minimum page size $= 2^{14}\text{ bytes} = \mathbf{16\text{ KB}}$.

- **Why (A) and (B) are wrong:** At $8\text{ KB}$ ($k = 13$), $2(11) = 22 < 23$ VPN bits, so the Level-1 table exceeds one frame.
- **Why (D) is wrong:** $32\text{ KB}$ works, but is not the minimum.

## Q18
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 4096
difficulty: hard
pyq: 2023-47

Consider a $64 \times 128$ integer matrix `A[64][128]` (`sizeof(int) = 4` bytes), stored in **row-major** order starting at a page boundary. The system uses demand paging with a $1\text{ KB}$ ($1024$-byte) page size and allocates $4$ physical frames (initially empty) to the process under **FIFO** page replacement.

The process executes the following loop (assume code pages, loop counters `i`, `j`, and base pointer stay in registers/dedicated frames):

```c
for (int j = 0; j < 128; j++)
    for (int i = 0; i < 64; i++)
        A[i][j] = 0;
```

How many **page faults** occur during execution of this loop?

### Solution
1. One row $= 128 \times 4 = 512\text{ bytes}$.
2. Page size $= 1024\text{ bytes} \implies 1024 / 512 = 2$ rows per page $\implies 64 / 2 = 32$ pages ($P_0 \dots P_{31}$).
3. The inner loop (`i = 0..63`) sweeps sequentially across all $32$ pages once per column `j` (two consecutive elements per page before moving on).
4. With only $4$ FIFO frames and $32$ pages, every page is evicted before the next column reaches it again, yielding $32$ faults per column:
   $$\text{Total page faults} = 128 \times 32 = \mathbf{4096}.$$

## Q19
type: MSQ
marks: 2
subject: os
topic: virtual-memory
answer: A, B, D
difficulty: medium

Which of the following statements about **frame allocation**, the **Working Set model**, and **Page-Fault Frequency (PFF)** is/are **TRUE**?

(A) Under the PFF scheme, if a process's page-fault rate rises above an upper threshold, the OS allocates it an additional frame; if it drops below a lower threshold, a frame is reclaimed from it.
(B) In **proportional frame allocation**, each process receives frames in proportion to its virtual size $s_i$ ($a_i = \lfloor \frac{s_i}{\sum s_k} m \rfloor$), whereas **equal allocation** assigns $\lfloor m / n \rfloor$ frames per process regardless of size.
(C) If the working-set window is $\Delta = 5$ and the last $5$ page references are `1, 2, 1, 3, 2`, then the current working-set size $WSS(t)$ is $5$.
(D) **Local** page replacement prevents one thrashing process from directly stealing physical frames from other well-behaved processes, though disk/paging-queue contention can still slow down the system.

### Solution
- **(A) TRUE:** PFF adjusts frame allocation directly via upper/lower fault-rate thresholds.
- **(B) TRUE:** Standard definitions of proportional vs. equal frame allocation.
- **(C) FALSE:** $WSS(t)$ counts **distinct** pages in the window (`{1, 2, 3}`), so $WSS(t) = 3$, not $5$.
- **(D) TRUE:** Local replacement isolates frame counts per process, though shared disk paging queues can still degrade system throughput.

## Q20
type: MCQ
marks: 2
subject: os
topic: virtual-memory
answer: B
difficulty: medium

A process generates the following $11$-reference page sequence at discrete time instants $t = 1, 2, \dots, 11$:

`4, 2, 1, 2, 3, 4, 2, 1, 5, 2, 4`

Using Denning's Working Set model with window size $\Delta = 4$, let $WSS(t)$ be the number of distinct pages referenced in the last $4$ accesses ending at time $t$ (for $t = 4, 5, \dots, 11$). What is the ordered pair $\left(\sum_{t=4}^{11} WSS(t),\; \text{Average } WSS(t)\text{ over } t = 4 \dots 11\right)$?

(A) `(26, 3.25)`
(B) `(28, 3.50)`
(C) `(29, 3.625)`
(D) `(30, 3.75)`

### Solution
Count distinct pages in each $4$-reference window ending at $t = 4 \dots 11$:
- $t = 4$: `{4, 2, 1, 2}` $\to 3$
- $t = 5$: `{2, 1, 2, 3}` $\to 3$
- $t = 6$: `{1, 2, 3, 4}` $\to 4$
- $t = 7$: `{2, 3, 4, 2}` $\to 3$
- $t = 8$: `{3, 4, 2, 1}` $\to 4$
- $t = 9$: `{4, 2, 1, 5}` $\to 4$
- $t = 10$: `{2, 1, 5, 2}` $\to 3$
- $t = 11$: `{1, 5, 2, 4}` $\to 4$

$\text{Sum} = 3 + 3 + 4 + 3 + 4 + 4 + 3 + 4 = \mathbf{28}$; $\text{Average} = 28 / 8 = \mathbf{3.50}$.
