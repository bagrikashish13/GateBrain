---
title: OS · Memory Management & Virtual Memory
duration: 90
created: 2026-12-15
level: tougher
description: 30 GATE medium-to-high questions covering contiguous allocation, buddy system, single/multi-level & inverted paging, VIPT page coloring, demand paging, EMAT, page replacement policies, Belady's anomaly, thrashing, TLB reach/sizing, and segmentation.
---

## Q1
type: MCQ
marks: 1
subject: os
topic: memory-management
answer: C
difficulty: medium

A byte-addressable system uses dynamic relocation with a hardware base register and limit register, where valid logical addresses $L$ for a process satisfy $0 \le L < \text{Limit}$. Currently, Process $P_1$ has $\text{Base} = 32768, \text{Limit} = 12288$, and Process $P_2$ has $\text{Base} = 65536, \text{Limit} = 8192$.

Which one of the following `(Process, Logical Address)` pairs translates without an addressing trap to a physical address strictly between $44000$ and $70000$?

(A) $(P_1, 12288)$
(B) $(P_1, 10240)$
(C) $(P_2, 4096)$
(D) $(P_2, 8192)$

### Solution
For a logical address $L$ to be valid, the MMU checks $0 \le L < \text{Limit}$ (strict inequality at the upper bound); if valid, $\text{Physical Address} = \text{Base} + L$.

- **(A) $(P_1, 12288)$:** $L = 12288 = \text{Limit}$, so $L < \text{Limit}$ fails $\implies$ raises an addressing-error trap.
- **(B) $(P_1, 10240)$:** $10240 < 12288$ is valid, and physical address $= 32768 + 10240 = 43008$, which is not $> 44000$.
- **(C) $(P_2, 4096)$:** $4096 < 8192$ is valid, and physical address $= 65536 + 4096 = 69632$, which lies strictly between $44000$ and $70000$.
- **(D) $(P_2, 8192)$:** $L = 8192 = \text{Limit}$, so it raises an addressing-error trap.

## Q2
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 70
difficulty: medium

Consider a system using variable-partition contiguous memory allocation. At $t = 0$, the memory layout from lowest address to highest address is:

`[Free: 150 KB] [Allocated A: 200 KB] [Free: 320 KB] [Allocated B: 180 KB] [Free: 220 KB] [Allocated C: 100 KB] [Free: 450 KB]`

The following four events occur sequentially:
1. Process $P_1$ arrives requiring $160\text{ KB}$.
2. Process $A$ terminates and frees its $200\text{ KB}$ block (any adjacent free holes immediately coalesce into one contiguous hole).
3. Process $P_2$ arrives requiring $280\text{ KB}$.
4. Process $P_3$ arrives requiring $200\text{ KB}$.

Let $S_{\text{WF}}$ be the size (in $\text{KB}$) of the **largest remaining free hole** under **Worst Fit**, and let $S_{\text{NF}}$ be the size (in $\text{KB}$) of the **largest remaining free hole** under **Next Fit** (starting at the lowest address at $t = 0$, wrapping around circularly if needed, and keeping any newly coalesced hole in its address-order position).

What is the value of $|S_{\text{WF}} - S_{\text{NF}}|$?

### Solution
Let total memory run from address $0$ to $1620\text{ KB}$:
`H0=[0,150) (150)`, `A=[150,350) (200)`, `H1=[350,670) (320)`, `B=[670,850) (180)`, `H2=[850,1070) (220)`, `C=[1070,1170) (100)`, `H3=[1170,1620) (450)`.

1. **Worst Fit trace:**
   - $P_1 = 160$: largest hole is `H3 (450)` $\to$ allocates `160`, leaving `290`. Holes: `[150, A, 320, B, 220, C, 290]`.
   - $A$ frees `[150, 350)`: adjacent to `150` on the left and `320` on the right $\to$ coalesces into $150 + 200 + 320 = 670\text{ KB}$. Holes: `[670, B, 220, C, 290]`.
   - $P_2 = 280$: largest hole is `670` $\to$ leaves `390`. Holes: `[390, B, 220, C, 290]`.
   - $P_3 = 200$: largest hole is `390` $\to$ leaves `190`.
   - Final holes: `{190, 220, 290}`, so $S_{\text{WF}} = 290\text{ KB}$.

2. **Next Fit trace (pointer starts at $0$):**
   - $P_1 = 160$: `H0 (150)` is too small; first fit from $0$ is `H1 [350, 670)` (`320`). Allocates `[350, 510)`, leaving `[510, 670)` (`160`). Pointer at `510`.
   - $A$ frees `[150, 350)`: adjacent to `H0 [0, 150)` on the left (but separated from `[510, 670)` by $P_1$) $\to$ coalesces into `[0, 350)` (`350 KB`).
   - $P_2 = 280$: scanning forward from `510`: `[510, 670)` (`160`, skip), `[850, 1070)` (`220`, skip), `[1170, 1620)` (`450`, fits!). Allocates `[1170, 1450)`, leaving `[1450, 1620)` (`170`). Pointer at `1450`.
   - $P_3 = 200$: scanning forward from `1450`: `170` (skip), wraps around to `[0, 350)` (`350`, fits!). Allocates `[0, 200)`, leaving `[200, 350)` (`150`).
   - Final holes: `{150, 160, 220, 170}`, so $S_{\text{NF}} = 220\text{ KB}$.

$$|S_{\text{WF}} - S_{\text{NF}}| = |290 - 220| = \mathbf{70}$$

## Q3
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 512
difficulty: medium

A $1024\text{ KB}$ memory pool covering byte addresses $[0, 1024\text{ KB})$ is managed using the **Binary Buddy System**. Whenever a free block of size $2^k$ must be split, the **lower-address buddy** is chosen for allocation (or further splitting).

Starting from the empty $1024\text{ KB}$ pool, the following requests arrive in order:
1. $P_1$ requests $200\text{ KB}$
2. $P_2$ requests $50\text{ KB}$
3. $P_3$ requests $60\text{ KB}$
4. $P_4$ requests $100\text{ KB}$
5. $P_5$ requests $120\text{ KB}$
6. $P_4$ terminates and frees its block
7. $P_5$ terminates and frees its block
8. $P_6$ requests $200\text{ KB}$

What is the **starting address** (in $\text{KB}$) allocated to $P_6$?

### Solution
Track the allocations and free blocks in KB:
1. $P_1 = 200\text{ KB} \to$ needs $256\text{ KB}$. Split `[0, 1024)` $\to$ `[0, 512)` $\to$ `[0, 256)`.
   - $P_1$: `[0, 256)`. Free: `[256, 512)` (256), `[512, 1024)` (512).
2. $P_2 = 50\text{ KB} \to$ needs $64\text{ KB}$. Split `[256, 512)` $\to$ `[256, 384)` $\to$ `[256, 320)`.
   - $P_2$: `[256, 320)`. Free: `[320, 384)` (64), `[384, 512)` (128), `[512, 1024)` (512).
3. $P_3 = 60\text{ KB} \to$ needs $64\text{ KB}$. Takes `[320, 384)`.
   - $P_3$: `[320, 384)`. Free: `[384, 512)` (128), `[512, 1024)` (512).
4. $P_4 = 100\text{ KB} \to$ needs $128\text{ KB}$. Takes `[384, 512)`.
   - $P_4$: `[384, 512)`. Free: `[512, 1024)` (512).
5. $P_5 = 120\text{ KB} \to$ needs $128\text{ KB}$. Split `[512, 1024)` $\to$ `[512, 768)` $\to$ `[512, 640)`.
   - $P_5$: `[512, 640)`. Free: `[640, 768)` (128), `[768, 1024)` (256).
6. $P_4$ frees `[384, 512)` (size 128). Its buddy is $384 \oplus 128 = 256$, i.e., `[256, 384)`, which is occupied by $P_2$ and $P_3$. No merge.
7. $P_5$ frees `[512, 640)` (size 128). Although `[384, 512)` and `[512, 640)` are adjacent, they are **not buddies** ($512 \oplus 128 = 640$, not $384$). Instead, `[512, 640)` merges with its true buddy `[640, 768)` $\to$ `[512, 768)` (256), which then merges with `[768, 1024)` $\to$ `[512, 1024)` (512).
8. $P_6 = 200\text{ KB} \to$ needs $256\text{ KB}$. Only `[512, 1024)` is large enough; it splits into `[512, 768)` and `[768, 1024)`, assigning **`512`** to $P_6$.

## Q4
type: MSQ
marks: 1
subject: os
topic: memory-management
answer: A, B, C
difficulty: medium

Which of the following statements regarding memory partitioning, compaction, and overlays is/are **TRUE**?

(A) Dynamic memory compaction requires execution-time (dynamic) address relocation support from hardware, and cannot be performed if addresses are statically bound at compile time or load time.
(B) In fixed-size partitioning, memory wasted inside an allocated partition when a process requires less space than the partition size is internal fragmentation.
(C) Overlays allow a program larger than available physical memory to run without OS virtual memory support by keeping mutually exclusive modules in the same memory area at different times under programmer control.
(D) Pure paging eliminates internal fragmentation completely, while introducing external fragmentation across non-contiguous physical frames.

### Solution
- **(A) TRUE:** Moving an active process during compaction changes its physical base address; only dynamic (run-time) relocation allows all memory references to automatically follow the new location.
- **(B) TRUE:** Unused space inside an assigned fixed partition belongs to that process and cannot be given to another process — that is internal fragmentation.
- **(C) TRUE:** Overlays are a programmer-managed technique (predating hardware virtual memory) that swaps mutually exclusive code/data segments into shared memory regions.
- **(D) FALSE:** It is the exact opposite: pure paging eliminates **external** fragmentation (any free frame can hold any page) while still incurring **internal** fragmentation in the last page of a process.

## Q5
type: MCQ
marks: 1
subject: os
topic: memory-management
answer: B
difficulty: medium

A byte-addressable computer uses a 32-bit virtual address space, a 28-bit physical address space, and a $4\text{ KB}$ page size. A portion of a process's single-level page table is shown below (all numbers in hexadecimal; `V` = Valid bit, `R/W = 1` permits read and write, `R/W = 0` permits read-only):

| Virtual Page Number | Frame Number | `V` | `R/W` |
| :--- | :--- | :--- | :--- |
| `0x0001A` | `0x02F4` | `1` | `1` |
| `0x0001B` | `0x010C` | `1` | `0` |
| `0x0001C` | `0x03A0` | `0` | `1` |
| `0x0001D` | `0x0081` | `1` | `1` |

The CPU executes:
1. A **read** from virtual address `0x0001A8C0`
2. A **write** to virtual address `0x0001B348`

What is the outcome of these two memory accesses, respectively?

(A) Physical address `0x02F48C0`; Physical address `0x010C348`
(B) Physical address `0x02F48C0`; Protection fault
(C) Page fault; Protection fault
(D) Physical address `0x02F48C0`; Page fault

### Solution
With $4\text{ KB} = 2^{12}\text{ B}$ pages, the lower $12$ bits ($3$ hex digits) form the page offset and the upper $20$ bits ($5$ hex digits) form the Virtual Page Number (VPN):
1. **Read from `0x0001A8C0`:** VPN $= \texttt{0x0001A}$, offset $= \texttt{0x8C0}$. In the page table, `V = 1` and `R/W = 1` (reads allowed), with frame `0x02F4`. Thus it translates to physical address **`0x02F48C0`**.
2. **Write to `0x0001B348`:** VPN $= \texttt{0x0001B}$, offset $= \texttt{0x348}$. Here `V = 1` (the page *is* present in physical memory, so it is **not** a page fault), but `R/W = 0` (read-only). Writing to it triggers a **protection fault**.

- **Why (A) is wrong:** Ignores the `R/W = 0` permission bit on VPN `0x0001B`.
- **Why (C) and (D) are wrong:** Confuse `V = 1` with a page fault or misread the table row (`0x0001C` has `V = 0`, not `0x0001B`).

## Q6
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 128
difficulty: hard
pyq: 2015s2-47

A byte-addressable computer uses $8\text{ KB}$ pages and supports a $44$-bit virtual address space. Each process has a single-level page table in which every page table entry (PTE) stores:
- the physical frame number,
- $1$ valid bit, $1$ dirty bit, $1$ reference bit, and $3$ protection bits (R, W, X),

padded to the **nearest whole byte**. If the maximum size of a single-level page table for a single process is $10\text{ GB}$ (where $1\text{ GB} = 2^{30}\text{ bytes}$), what is the **maximum physical memory size** (in **TB**, where $1\text{ TB} = 2^{40}\text{ bytes}$) supported by this system?

### Solution
1. **Number of virtual pages:**
   - Page size $= 8\text{ KB} = 2^{13}\text{ bytes} \implies \text{offset} = 13\text{ bits}$.
   - $\text{VPN bits} = 44 - 13 = 31\text{ bits} \implies 2^{31}$ page table entries per process.

2. **PTE size:**
   - Maximum page table size $= 10\text{ GB} = 10 \times 2^{30} = 5 \times 2^{31}\text{ bytes}$.
   - $\text{PTE size} = \frac{5 \times 2^{31}}{2^{31}} = 5\text{ bytes} = 40\text{ bits}$.

3. **Maximum physical address bits:**
   - Flag bits per PTE $= 1 + 1 + 1 + 3 = 6\text{ bits}$.
   - Maximum frame-number bits that fit in $40$ bits $= 40 - 6 = 34\text{ bits}$.
   - Note that with $35$ frame bits, a PTE would need $35 + 6 = 41\text{ bits} \to 6\text{ bytes}$, making the table $12\text{ GB} > 10\text{ GB}$.
   - Maximum physical address width $= 34 + 13 = 47\text{ bits}$.

$$\text{Max physical memory} = 2^{47}\text{ bytes} = 2^7 \times 2^{40}\text{ bytes} = \mathbf{128\text{ TB}}$$

## Q7
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 48
difficulty: hard
pyq: 2021s2-48

A byte-addressable system uses a $48$-bit virtual address space, $4\text{ KB}$ pages, and a **4-level page table** where every PTE at every level is $8\text{ bytes}$ wide. The root (Level-1) table is allocated on process creation, while inner-level page tables (Levels 2, 3, and 4) are allocated on demand only if they contain at least one valid entry.

A running process uses **only** the following three virtual address ranges (inclusive):
- **Code:** `0x0000_0000_0000` to `0x0000_003F_FFFF` ($4\text{ MB}$)
- **Heap:** `0x0000_4000_0000` to `0x0000_405F_FFFF` ($6\text{ MB}$)
- **Stack:** `0xFFFF_FFFF_E000` to `0xFFFF_FFFF_FFFF` ($8\text{ KB}$)

What is the **total memory** (in **KB**) occupied by all page tables across all 4 levels for this process?

### Solution
- Page size $= 4\text{ KB} = 2^{12}\text{ B} \implies 12\text{ offset bits}$ (bits $0\text{--}11$).
- Entries per page table page $= 4096 / 8 = 512 = 2^9 \implies 9\text{ bits per level}$:
  - Level 1 (root): bits $39\text{--}47$
  - Level 2: bits $30\text{--}38$
  - Level 3: bits $21\text{--}29$ (each Level-4 leaf table covers $512 \times 4\text{ KB} = 2\text{ MB}$)
  - Level 4 (leaf): bits $12\text{--}20$

Trace the indices touched by each segment:
1. **Code** (`0x000000000000` .. `0x0000003FFFFF`, $4\text{ MB}$):
   - $\text{L1} = 0$, $\text{L2} = 0$, $\text{L3} \in \{0, 1\}$ $\implies$ uses **2** Level-4 tables.
2. **Heap** (`0x000040000000` .. `0x0000405FFFFF`, $6\text{ MB}$ starting at $2^{30} = 1\text{ GB}$):
   - $\text{L1} = 0$, $\text{L2} = 1$, $\text{L3} \in \{0, 1, 2\}$ $\implies$ uses **3** Level-4 tables (and requires its own Level-3 table under $\text{L2} = 1$).
3. **Stack** (`0xFFFFFFFFE000` .. `0xFFFFFFFFFFFF`, $8\text{ KB}$):
   - $\text{L1} = 511$, $\text{L2} = 511$, $\text{L3} = 511$, $\text{L4} \in \{510, 511\}$ $\implies$ uses **1** Level-4 table.

Count page table pages per level:
- **Level 1 (root):** $1$ page
- **Level 2:** $2$ pages (for $\text{L1} = 0$ and $\text{L1} = 511$)
- **Level 3:** $3$ pages (for $(\text{L1}=0, \text{L2}=0)$, $(\text{L1}=0, \text{L2}=1)$, and $(\text{L1}=511, \text{L2}=511)$)
- **Level 4:** $2 + 3 + 1 = 6$ pages

$$\text{Total pages} = 1 + 2 + 3 + 6 = 12 \implies \text{Total memory} = 12 \times 4\text{ KB} = \mathbf{48\text{ KB}}$$

## Q8
type: MCQ
marks: 2
subject: os
topic: memory-management
answer: C
difficulty: hard
pyq: 2008-67

A processor uses a **36-bit physical address** and a **34-bit virtual address** with a **$4\text{ KB}$** page size and **4-byte** PTEs at all levels of a **3-level page table**. The virtual address is partitioned as follows:
- Bits 28–33 (6 bits): Level-1 index
- Bits 20–27 (8 bits): Level-2 index
- Bits 12–19 (8 bits): Level-3 index
- Bits 0–11 (12 bits): Page offset

Assume that every Level-2 table ($256\text{ entries} \times 4\text{ B} = 1\text{ KB}$) is aligned to a **$1\text{ KB}$ physical boundary**, every Level-3 table ($256\text{ entries} \times 4\text{ B} = 1\text{ KB}$) is aligned to a **$1\text{ KB}$ physical boundary**, and every data page is aligned to a **$4\text{ KB}$ physical boundary**.

If a Level-1 or Level-2 PTE needs to store only the aligned physical base address bits of the next-level table plus $2$ control bits, and a Level-3 PTE needs to store only the physical frame number of the data page plus $5$ control bits, what is the **minimum number of bits** required per PTE at Level 1, Level 2, and Level 3, respectively?

(A) $26, 26, 29$
(B) $28, 24, 29$
(C) $28, 28, 29$
(D) $30, 30, 29$

### Solution
A $36$-bit physical address has bit indices $0\text{--}35$:
- **Level 1 PTE $\to$ Level-2 table base:** Level-2 tables are aligned to $1\text{ KB} = 2^{10}\text{ B}$ boundaries, so the low $10$ bits of their physical base address are always `0`. The upper $36 - 10 = 26$ address bits must be stored, plus $2$ control bits:
  $$26 + 2 = \mathbf{28\text{ bits}}$$
- **Level 2 PTE $\to$ Level-3 table base:** Level-3 tables are also $1\text{ KB}$-aligned, so they likewise need $36 - 10 = 26$ address bits plus $2$ control bits:
  $$26 + 2 = \mathbf{28\text{ bits}}$$
- **Level 3 PTE $\to$ Data page:** Data pages are $4\text{ KB} = 2^{12}\text{ B}$ aligned, so the physical frame number (PFN) is $36 - 12 = 24$ bits. Adding $5$ control bits gives:
  $$24 + 5 = \mathbf{29\text{ bits}}$$

Hence the minimum bit widths are **$28, 28, 29$** (all fit comfortably within the 32-bit / 4-byte PTEs).

- **Why (A) is wrong:** Omits the $2$ control bits from Level 1 and Level 2 ($26$ instead of $28$).
- **Why (B) is wrong:** Uses $4\text{ KB}$ alignment ($24$ bits) for Level 3 tables without adding the $2$ control bits, or confuses Level 2 and Level 3 alignment.
- **Why (D) is wrong:** Assumes 5 control bits at Levels 1 and 2 instead of 2, or miscalculates alignment bits.

## Q9
type: MCQ
marks: 2
subject: os
topic: memory-management
answer: B
difficulty: medium

A system uses single-level paging where a typical process has a total virtual size of $S = 8\text{ MB}$ ($2^{23}\text{ bytes}$) and each page table entry occupies $e = 4\text{ bytes}$. Assume the expected internal fragmentation in the last page of a process is $P / 2$ bytes for page size $P$ (where $P$ is a power of $2$ that divides $S$), and the page table holds $\frac{S}{P}$ entries.

What page size $P$ **minimizes** the combined memory overhead of the process's page table plus its expected internal fragmentation?

(A) $4\text{ KB}$
(B) $8\text{ KB}$
(C) $16\text{ KB}$
(D) $32\text{ KB}$

### Solution
The total memory overhead as a function of page size $P$ is:
$$O(P) = \frac{S}{P} \cdot e + \frac{P}{2}$$
Differentiating with respect to $P$ and setting $O'(P) = 0$:
$$-\frac{S \cdot e}{P^2} + \frac{1}{2} = 0 \implies P = \sqrt{2 \cdot S \cdot e}$$
Substituting $S = 2^{23}\text{ bytes}$ and $e = 4 = 2^2\text{ bytes}$:
$$P = \sqrt{2 \cdot 2^{23} \cdot 2^2} = \sqrt{2^{26}} = 2^{13}\text{ bytes} = \mathbf{8\text{ KB}}$$

Checking neighboring powers of 2:
- At $P = 4\text{ KB}$: $\frac{8\text{ MB}}{4\text{ KB}} \cdot 4\text{ B} + 2\text{ KB} = 8\text{ KB} + 2\text{ KB} = 10\text{ KB}$.
- At $P = 8\text{ KB}$: $\frac{8\text{ MB}}{8\text{ KB}} \cdot 4\text{ B} + 4\text{ KB} = 4\text{ KB} + 4\text{ KB} = \mathbf{8\text{ KB}}$ (minimum).
- At $P = 16\text{ KB}$: $\frac{8\text{ MB}}{16\text{ KB}} \cdot 4\text{ B} + 8\text{ KB} = 2\text{ KB} + 8\text{ KB} = 10\text{ KB}$.

- **Why (A), (C), (D) are wrong:** All yield strictly larger total overhead ($10\text{ KB}$ or $17\text{ KB}$) than $8\text{ KB}$.

## Q10
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 56
difficulty: hard
pyq: 2023-48

A byte-addressable computer uses a **4-level tree-structured page table** to translate a $V$-bit virtual address to a physical address.
- The page size is $16\text{ KB}$ ($2^{14}\text{ bytes}$).
- Each page table entry (PTE) at every level occupies $8\text{ bytes}$.
- Every Level-2, Level-3, and Level-4 page table occupies **exactly one full page**.
- The Level-1 (root) page table occupies **one-fourth of a page** (i.e., $4\text{ KB}$).

What is the value of $V$ (the virtual address width in bits)?

### Solution
1. **Offset bits:** Page size $= 16\text{ KB} = 2^{14}\text{ B} \implies 14\text{ offset bits}$.
2. **Bits resolved by Levels 2, 3, and 4:**
   $$\text{Entries per full page} = \frac{16\text{ KB}}{8\text{ B}} = \frac{2^{14}}{2^3} = 2^{11} \implies 11\text{ bits per level}$$
   Across Levels 2, 3, and 4: $3 \times 11 = 33\text{ bits}$.
3. **Bits resolved by Level 1 (root):**
   $$\text{Entries in root table} = \frac{4\text{ KB}}{8\text{ B}} = \frac{2^{12}}{2^3} = 2^9 \implies 9\text{ bits}$$

$$V = 9 + 11 + 11 + 11 + 14 = \mathbf{56}$$

## Q11
type: MSQ
marks: 2
subject: os
topic: memory-management
answer: A, B, D
difficulty: medium

Which of the following statements about an **Inverted Page Table (IPT)** is/are **TRUE**?

(A) The number of entries in an inverted page table equals the number of physical page frames in RAM, independent of the virtual address space width or the number of running processes.
(B) On a TLB miss, translating a virtual address using a hashed inverted page table is typically slower than direct array indexing in a single-level traditional page table.
(C) Implementing shared memory where two processes map distinct virtual pages to the same physical frame is simpler in an inverted page table than in traditional per-process page tables because only one global table exists.
(D) Although the number of entries in an IPT depends only on physical memory, the size (in bits) of each entry still depends on the virtual address space width because each entry must store a virtual page number (VPN).

### Solution
- **(A) TRUE:** There is one global IPT with exactly one entry per physical frame.
- **(B) TRUE:** Traditional single-level paging computes `PTBR + VPN * PTE_size` in $O(1)$ (one memory read). An IPT is indexed by physical frame number, so translating a VPN requires hashing `(PID, VPN)` and walking collision chains in memory.
- **(C) FALSE:** Because each physical frame has only **one** IPT entry storing a single `(PID, VPN)` pair, mapping two different `(PID, VPN)` pairs to the same frame is difficult in a standard IPT (whereas traditional per-process tables simply place the same frame number in two entries).
- **(D) TRUE:** Each IPT entry stores `(PID, VPN, control, chain_ptr)`, so a wider virtual address space increases the VPN field width.

## Q12
type: MCQ
marks: 2
subject: os
topic: memory-management
answer: C
difficulty: medium

A computer system with a $64$-bit virtual address space and $16\text{ GB}$ of physical RAM ($1\text{ GB} = 2^{30}\text{ B}$) uses $8\text{ KB}$ pages and a single global Inverted Page Table (IPT). Each IPT entry stores:
- a $14$-bit Process ID (PID),
- the Virtual Page Number (VPN),
- $6$ control/protection bits, and
- a hash-chain pointer capable of indexing any entry in the IPT.

If each IPT entry is padded to the **nearest whole byte**, what is the total memory occupied by the IPT?

(A) $16\text{ MB}$
(B) $22\text{ MB}$
(C) $24\text{ MB}$
(D) $32\text{ MB}$

### Solution
1. **Number of entries (= number of physical frames):**
   - Page size $= 8\text{ KB} = 2^{13}\text{ B} \implies \text{offset} = 13\text{ bits}$.
   - Physical RAM $= 16\text{ GB} = 2^{34}\text{ B}$.
   - $\text{Total frames} = \frac{2^{34}}{2^{13}} = 2^{21}$ entries ($2\text{ M}$ entries).
2. **Bit width of each IPT entry:**
   - $\text{VPN} = 64 - 13 = 51\text{ bits}$.
   - $\text{Hash-chain pointer} = \log_2(2^{21}) = 21\text{ bits}$.
   - $\text{Total bits} = 14\text{ (PID)} + 51\text{ (VPN)} + 6\text{ (control)} + 21\text{ (pointer)} = 92\text{ bits}$.
   - Padded to nearest whole byte: $\lceil 92 / 8 \rceil = \mathbf{12\text{ bytes}}$.
3. **Total IPT size:**
   $$2^{21} \times 12\text{ bytes} = 2 \times 12\text{ MB} = \mathbf{24\text{ MB}}$$

- **Why (A) is wrong:** Uses $8$-byte entries or forgets the VPN/pointer width.
- **Why (B) is wrong:** Uses $11$-byte entries ($\lfloor 92/8 \rfloor = 11$ instead of ceiling $12$, or omits the $21$-bit pointer).
- **Why (D) is wrong:** Rounds each entry up to $16$ bytes (next power of 2) instead of the nearest whole byte.

## Q13
type: MCQ
marks: 2
subject: os
topic: memory-management
answer: B
difficulty: hard
pyq: 2013-53

A processor uses a $48$-bit virtual address, a $36$-bit physical address, and $4\text{ KB}$ pages. It includes a **$128\text{ KB}$, 8-way set-associative Virtually Indexed Physically Tagged (VIPT)** L1 cache with **$64\text{-byte}$** blocks.

What is the **minimum number of page colors** (constraints forcing virtual-to-physical page mappings to agree on the overlapping index bits) required to guarantee that two virtual addresses mapping to the same physical byte (synonyms) never map to different sets in the L1 cache?

(A) $2$
(B) $4$
(C) $8$
(D) $16$

### Solution
1. **Cache geometry:**
   - Block size $= 64\text{ B} = 2^6\text{ B} \implies 6\text{ block-offset bits}$ (bits $0\text{--}5$).
   - Number of sets $= \frac{128\text{ KB}}{8 \times 64\text{ B}} = \frac{2^{17}}{2^9} = 2^8 = 256\text{ sets} \implies 8\text{ cache-index bits}$ (bits $6\text{--}13$).
2. **Overlap with virtual page offset:**
   - Page size $= 4\text{ KB} = 2^{12}\text{ B} \implies 12\text{ page-offset bits}$ (bits $0\text{--}11$).
   - Bits $6\text{--}11$ of the cache index lie inside the page offset (identical in virtual and physical addresses).
   - Bits **$12$ and $13$** ($14 - 12 = 2\text{ bits}$) of the cache index come from the Virtual Page Number (VPN) and may differ between two synonyms unless the OS constrains them to match the corresponding physical frame bits.
3. **Minimum page colors:**
   $$2^2 = \mathbf{4}$$

- **Why (A), (C), (D) are wrong:** Result from miscomputing cache sets (e.g., forgetting 8-way associativity gives 2048 sets $\to 5$ extra bits, or using $8\text{ KB}$ pages gives 1 extra bit $\to 2$ colors).

## Q14
type: MSQ
marks: 1
subject: os
topic: virtual-memory
answer: A, B, C
difficulty: medium

In a demand-paged operating system, which of the following statements regarding hardware (MMU) and OS kernel responsibilities is/are **TRUE**?

(A) On a TLB hit whose permission bits allow the requested memory operation, virtual-to-physical translation completes entirely in hardware without trapping to kernel mode.
(B) Selecting a victim frame for eviction and scheduling a disk writeback if the victim's dirty bit is set are performed by the OS kernel, not the MMU hardware.
(C) Raising a protection trap when a process attempts to write to a valid page whose PTE read/write bit is read-only is performed by the MMU hardware.
(D) On every page fault, the OS updates the faulting process's page table while remaining in user mode before restarting the instruction.

### Solution
- **(A) TRUE:** The whole point of the TLB is fast, user-mode hardware translation on every normal memory access.
- **(B) TRUE:** Page replacement policy, frame allocation, and disk I/O belong to the OS page-fault handler in software.
- **(C) TRUE:** The MMU checks the protection and valid bits on every translation and raises a hardware exception/trap on violation.
- **(D) FALSE:** A page fault always traps into **kernel mode**; user processes cannot directly modify page tables.

## Q15
type: MCQ
marks: 1
subject: os
topic: virtual-memory
answer: C
difficulty: medium

Which one of the following statements about demand-paged virtual memory is **FALSE**?

(A) A process can address a virtual address space larger than the total physical RAM installed on the machine.
(B) When a clean page (dirty bit $= 0$) loaded from swap or a backing file is selected as a victim, the OS can overwrite its frame without writing it back to disk.
(C) When a page fault occurs on a legally mapped virtual page currently residing on disk, the faulting instruction is aborted and the process is immediately terminated.
(D) The maximum usable virtual memory across active processes is constrained by the virtual address width and available backing store (swap/disk), not solely by RAM size.

### Solution
- **(A) TRUE:** Only the actively used pages of a process need to reside in RAM at any instant.
- **(B) TRUE:** Since the page has not been modified since it was brought in from disk, its copy on disk/swap is already up to date.
- **(C) FALSE:** On a valid page fault, the OS suspends the process while loading the page from disk into a free frame, marks the PTE valid, and **restarts** the faulting instruction. Termination occurs only on an illegal memory reference (protection violation or unmapped address).
- **(D) TRUE:** Swap space + backing files + VA bit width bound virtual memory capacity.

## Q16
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 290
difficulty: hard
pyq: 2020-53

Consider a paging system using a **2-level page table** residing in main memory and a **sequential TLB**.
- TLB lookup takes $10\text{ ns}$ and has a hit ratio of $80\%$.
- Each main memory access takes $100\text{ ns}$.
- A TLB hit guarantees the page is resident in physical memory (no page fault).
- On a TLB miss, the hardware walks the 2-level page table in main memory ($2$ memory accesses). Of the references that miss in the TLB, $5\%$ result in a page fault.
- Servicing a page fault takes $10{,}000\text{ ns}$ if the chosen victim frame is clean, and $20{,}000\text{ ns}$ if the victim frame is dirty; $40\%$ of victim frames are dirty.
- After a page fault is serviced, accessing the requested data word takes one main memory access ($100\text{ ns}$), and TLB update time is negligible.

What is the **effective memory access time** (in **ns**) of this system?

### Solution
1. **TLB hit ($80\%$):**
   $$T_{\text{hit}} = 10\text{ (TLB)} + 100\text{ (data)} = 110\text{ ns}$$

2. **TLB miss ($20\%$):**
   - TLB lookup + 2-level page table walk $= 10 + 2 \times 100 = 210\text{ ns}$.
   - **No page fault ($95\%$ of TLB misses):** $+ 100\text{ ns (data)} = 310\text{ ns}$.
   - **Page fault ($5\%$ of TLB misses):**
     - Average page fault service time $= 0.6 \times 10{,}000 + 0.4 \times 20{,}000 = 6000 + 8000 = 14{,}000\text{ ns}$.
     - Total cost $= 210 + 14{,}000 + 100\text{ (data)} = 14{,}310\text{ ns}$.
   - Expected time on a TLB miss:
     $$T_{\text{miss}} = 0.95 \times 310 + 0.05 \times 14{,}310 = 294.5 + 715.5 = 1010\text{ ns}$$

3. **Overall Effective Memory Access Time:**
   $$\text{EMAT} = 0.8 \times 110 + 0.2 \times 1010 = 88 + 202 = \mathbf{290\text{ ns}}$$

## Q17
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 4.95 to 5.05
difficulty: medium

A demand-paged system has a main memory access time of $100\text{ ns}$ (ignore TLB overhead). Servicing a page fault takes $5\text{ ms}$ ($5 \times 10^6\text{ ns}$) when the victim page is clean and $15\text{ ms}$ ($15 \times 10^6\text{ ns}$) when the victim page is dirty. Assume $40\%$ of evicted victim pages are dirty.

If the effective memory access time must not exceed $145\text{ ns}$, what is the **maximum allowable page fault rate** $p$, expressed as **faults per $10^6$ memory accesses** (i.e., if $p = k \times 10^{-6}$, enter $k$)?

### Solution
1. **Average page fault service time ($\text{PFST}$):**
   $$\text{PFST} = 0.6 \times 5\text{ ms} + 0.4 \times 15\text{ ms} = 3 + 6 = 9\text{ ms} = 9 \times 10^6\text{ ns}$$

2. **EMAT constraint:**
   $$(1 - p) \cdot 100 + p \cdot (9 \times 10^6) \le 145$$
   $$p \cdot (9{,}000{,}000 - 100) \le 45$$
   $$p \le \frac{45}{8{,}999{,}900} \approx 5.000056 \times 10^{-6}$$

Thus $k \approx \mathbf{5.00}$ (per $10^6$ memory accesses).

## Q18
type: MCQ
marks: 1
subject: os
topic: virtual-memory
answer: D
difficulty: medium

A byte-addressable CPU has an instruction `ADD (R1), @X` that occupies $6\text{ bytes}$ in memory. Executing this instruction:
1. Fetches the $6$-byte instruction,
2. Reads a $4$-byte indirect pointer stored at memory address `X`,
3. Dereferences that pointer to read a $4$-byte source operand from memory, and
4. Reads and updates (writes back) a $4$-byte destination operand at the memory address held in register `R1`.

Assuming instructions and $4$-byte values are **not** required to be aligned to page boundaries (and page size is much larger than $6\text{ bytes}$), what is the **minimum number of physical page frames** that must be allocated to a process to guarantee that any execution of this instruction can complete without perpetual page-fault thrashing?

(A) $4$
(B) $5$
(C) $6$
(D) $8$

### Solution
The instruction set architecture determines the minimum frames required: all pages touched simultaneously by a single instruction must be able to fit in memory before the instruction can complete. In the worst case, each unaligned multi-byte access crosses a page boundary (spanning $2$ virtual pages):
- $6$-byte instruction fetch: up to **$2$ pages**
- $4$-byte indirect pointer at `X`: up to **$2$ pages**
- $4$-byte source operand at `*X`: up to **$2$ pages**
- $4$-byte destination operand at `R1` (read + write at the same virtual address): up to **$2$ pages**

$$\text{Minimum frames} = 2 + 2 + 2 + 2 = \mathbf{8}$$

- **Why (A) is wrong:** Assumes every access is aligned inside a single page ($1+1+1+1 = 4$).
- **Why (B) and (C) are wrong:** Miss either the unaligned crossing on the pointer/operands or the indirect pointer dereference step.

## Q19
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 3
difficulty: medium

A system uses **$1\text{ KB}$ ($1024$-byte)** pages and allocates **$3$ physical page frames** (initially empty) to a process. The process accesses the following sequence of decimal byte addresses:

`1200, 2500, 500, 3100, 1500, 4200, 2100, 5000, 1800, 3500, 4800, 2800`

Let $F_{\text{LRU}}$ and $F_{\text{OPT}}$ be the total number of page faults incurred under **LRU** and **Optimal** page replacement, respectively. What is the value of $F_{\text{LRU}} - F_{\text{OPT}}$?

### Solution
Divide each byte address by $1024$ (`floor(addr / 1024)`) to obtain the virtual page reference string:
$$1, \; 2, \; 0, \; 3, \; 1, \; 4, \; 2, \; 4, \; 1, \; 3, \; 4, \; 2$$

1. **LRU trace ($3$ frames):**
   - `1`: `[1]` (Fault)
   - `2`: `[1, 2]` (Fault)
   - `0`: `[1, 2, 0]` (Fault)
   - `3`: evict `1` $\to$ `[2, 0, 3]` (Fault)
   - `1`: evict `2` $\to$ `[0, 3, 1]` (Fault)
   - `4`: evict `0` $\to$ `[3, 1, 4]` (Fault)
   - `2`: evict `3` $\to$ `[1, 4, 2]` (Fault)
   - `4`: Hit (`1, 2, 4`)
   - `1`: Hit (`2, 4, 1`)
   - `3`: evict `2` $\to$ `[4, 1, 3]` (Fault)
   - `4`: Hit (`1, 3, 4`)
   - `2`: evict `1` $\to$ `[3, 4, 2]` (Fault)
   - Total $F_{\text{LRU}} = 9$.

2. **Optimal trace ($3$ frames):**
   - `1`: `[1]` (F), `2`: `[1, 2]` (F), `0`: `[1, 2, 0]` (F)
   - `3`: `0` is never used again $\to$ evict `0` $\to$ `[1, 2, 3]` (F)
   - `1`: Hit
   - `4`: `3` is farthest (`1` at step 9, `2` at step 7, `3` at step 10) $\to$ evict `3` $\to$ `[1, 2, 4]` (F)
   - `2, 4, 1`: all 3 Hit
   - `3`: `1` is never used again $\to$ evict `1` $\to$ `[3, 2, 4]` (F)
   - `4, 2`: both Hit
   - Total $F_{\text{OPT}} = 6$.

$$F_{\text{LRU}} - F_{\text{OPT}} = 9 - 6 = \mathbf{3}$$

## Q20
type: MSQ
marks: 2
subject: os
topic: virtual-memory
answer: A, B
difficulty: hard
pyq: 2025s2-37

Consider a demand paging system with **$3$ physical frames** (initially empty) and the following $10$-access page reference string:

`4, 7, 6, 1, 7, 6, 1, 2, 7, 2`

Suppose that:
- Immediately after the **8th reference** (`2`), the set of pages resident in the $3$ frames is $\{1, 2, 6\}$.
- Immediately after the **10th reference** (`2`), the set of pages resident in the $3$ frames is $\{1, 2, 7\}$.

(For frequency-based policies, assume ties in frequency are broken by LRU.) Which of the following page replacement policies could have produced these frame contents?

(A) FIFO
(B) LRU
(C) Optimal (OPT)
(D) LFU (Least Frequently Used)

### Solution
Trace the $10$ references `4, 7, 6, 1, 7, 6, 1, 2, 7, 2` for each policy:

- **(A) FIFO:**
  - `4, 7, 6` $\to$ `[4, 7, 6]`
  - `1` $\to$ evict `4` $\to$ `[1, 7, 6]`
  - `7, 6, 1` $\to$ Hits (`[1, 7, 6]`)
  - `2` (8th) $\to$ oldest is `7` $\to$ evict `7` $\to$ **`{1, 2, 6}`** (matches!)
  - `7` (9th) $\to$ oldest is `6` $\to$ evict `6` $\to$ `{1, 2, 7}`
  - `2` (10th) $\to$ Hit $\to$ **`{1, 2, 7}`** (matches!). **Valid.**

- **(B) LRU:**
  - `4, 7, 6` $\to$ `[4, 7, 6]`
  - `1` $\to$ LRU is `4` $\to$ `[1, 7, 6]`
  - `7, 6, 1` $\to$ Hits (recency order at step 7: `7` oldest, `6`, `1` newest)
  - `2` (8th) $\to$ LRU is `7` $\to$ **`{1, 2, 6}`** (matches! recency: `6, 1, 2`)
  - `7` (9th) $\to$ LRU is `6` $\to$ `{1, 2, 7}`
  - `2` (10th) $\to$ Hit $\to$ **`{1, 2, 7}`** (matches!). **Valid.**

- **(C) Optimal (OPT):**
  - At step 8 (`2`), frames hold `{1, 7, 6}` and remaining references are `7, 2`. Neither `1` nor `6` appears again, whereas `7` appears at step 9! So OPT will **not** evict `7`; it keeps `7` and evicts `1` or `6`, giving `{2, 6, 7}` or `{1, 2, 7}`, never `{1, 2, 6}`. **Invalid.**

- **(D) LFU (tie-broken by LRU):**
  - After step 7, `{1, 7, 6}` each have frequency $2$ (with `7` LRU), so step 8 (`2`) evicts `7` $\to$ `{1, 2, 6}` (freq: `1:2, 6:2, 2:1`).
  - At step 9 (`7`), the least frequent page in `{1, 2, 6}` is **`2`** (freq $1 < 2$), so LFU evicts `2` $\to$ `{1, 6, 7}`, and step 10 (`2`) evicts `1` (LRU of `1,6`) $\to$ `{2, 6, 7}`, NOT `{1, 2, 7}`. **Invalid.**

## Q21
type: MCQ
marks: 2
subject: os
topic: virtual-memory
answer: C
difficulty: medium

A demand paging system has **$4$ physical frames** (initially empty, numbered $0, 1, 2, 3$) and uses the **Clock (Second-Chance)** page replacement algorithm:
- When a page is loaded or referenced (hit), its reference bit $R$ is set to $1$.
- Initial empty frames are filled in order $0 \to 1 \to 2 \to 3$, after which the clock hand points to Frame $0$.
- On a page fault when full, the hand scans starting from its current position: if $R = 1$, it clears $R \leftarrow 0$ and advances modulo $4$; if $R = 0$, it replaces that frame, sets the new page's $R \leftarrow 1$, and advances the hand by $1$ modulo $4$.

How many **page faults** occur on the reference string `1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5`?

(A) $8$
(B) $9$
(C) $10$
(D) $11$

### Solution
Trace `(Frame 0, Frame 1, Frame 2, Frame 3)` with `(page, R)` and hand position `h`:
1. `1, 2, 3, 4` $\to$ **4 faults**. State: `(1,1), (2,1), (3,1), (4,1)`, `h = 0`.
2. `1` (Hit), `2` (Hit) $\to$ all $R$ remain `1`, `h = 0`.
3. `5` (**Fault #5**): `h=0` sees `1` ($R=1 \to 0$), `h=1` (`2`: $1 \to 0$), `h=2` (`3`: $1 \to 0$), `h=3` (`4`: $1 \to 0$), returns to `h=0` (`1`: $R=0$)! Replaces Frame 0 with `5` ($R=1$), `h = 1`.
   State: `(5,1), (2,0), (3,0), (4,0)`, `h = 1`.
4. `1` (**Fault #6**): `h=1` sees `(2,0)` $\to$ replaces Frame 1 with `(1,1)`, `h = 2`.
   State: `(5,1), (1,1), (3,0), (4,0)`, `h = 2`.
5. `2` (**Fault #7**): `h=2` sees `(3,0)` $\to$ replaces Frame 2 with `(2,1)`, `h = 3`.
   State: `(5,1), (1,1), (2,1), (4,0)`, `h = 3`.
6. `3` (**Fault #8**): `h=3` sees `(4,0)` $\to$ replaces Frame 3 with `(3,1)`, `h = 0`.
   State: `(5,1), (1,1), (2,1), (3,1)`, `h = 0`.
7. `4` (**Fault #9**): all $R=1$ again! Full sweep clears all to `0`, replaces Frame 0 (`5`) with `(4,1)`, `h = 1`.
   State: `(4,1), (1,0), (2,0), (3,0)`, `h = 1`.
8. `5` (**Fault #10**): `h=1` sees `(1,0)` $\to$ replaces Frame 1 with `(5,1)`, `h = 2`.

Total page faults $= \mathbf{10}$.

- **Why (A) and (B) are wrong:** Typically result from forgetting that on step 3 (`5`) and step 7 (`4`), clearing $R=1 \to 0$ clears the *remaining* frames' second chances so subsequent faults (`1, 2, 3` and `5`) immediately evict frames with $R=0$ rather than skipping them.
- **Why (D) is wrong:** Counts one of the early hits (`1` or `2`) as a fault.

## Q22
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 8
difficulty: hard
pyq: 2025s1-44

In a limited-lookahead version of Optimal page replacement, the OS can inspect **only the next $k = 2$ future references** strictly after the current reference (i.e., if a fault occurs at index $t$, the lookahead window is $[t+1, t+2]$).
- Among the pages currently in memory, the OS evicts the page whose first appearance in $[t+1, t+2]$ is farthest in the future.
- Any resident pages that do **not** appear in $[t+1, t+2]$ are treated as equally farthest, and ties among them are broken using **FIFO** (the page loaded earliest is evicted).

For a system with **$3$ physical frames** (initially empty), how many **page faults** occur on the reference string:

`1, 2, 3, 4, 1, 5, 2, 1, 3, 4, 2, 5`?

### Solution
Trace step by step (showing resident frames in load order `[oldest .. newest]` and the 2-step lookahead window):
1. `1`: `[1]` (**F1**)
2. `2`: `[1, 2]` (**F2**)
3. `3`: `[1, 2, 3]` (**F3**)
4. `4`: lookahead `[1, 5]`. `1` appears; `2` and `3` do not $\to$ FIFO tie-breaker evicts `2` $\to$ `[1, 3, 4]` (**F4**).
   *(Note: full Optimal would have seen `2` at step 7 before `3` at step 9 and evicted `3` instead, yielding 7 total faults rather than 8!)*
5. `1`: Hit (`[1, 3, 4]`)
6. `5`: lookahead `[2, 1]`. `1` appears; `3` and `4` do not $\to$ FIFO evicts `3` $\to$ `[1, 4, 5]` (**F5**).
7. `2`: lookahead `[1, 3]`. `1` appears; `4` and `5` do not $\to$ FIFO evicts `4` $\to$ `[1, 5, 2]` (**F6**).
8. `1`: Hit (`[1, 5, 2]`)
9. `3`: lookahead `[4, 2]`. `2` appears; `1` and `5` do not $\to$ FIFO evicts `1` $\to$ `[5, 2, 3]` (**F7**).
10. `4`: lookahead `[2, 5]`. `2` at $+1$, `5` at $+2$, `3` absent $\to$ evict `3` $\to$ `[5, 2, 4]` (**F8**).
11. `2`: Hit (`[5, 2, 4]`)
12. `5`: Hit (`[5, 2, 4]`)

Total page faults $= \mathbf{8}$.

## Q23
type: MCQ
marks: 2
subject: os
topic: virtual-memory
answer: B
difficulty: hard
pyq: 2014s2-33

A system has **$10$ physical page frames**, all **initially empty**. A program accesses pages `1, 2, ..., 25` sequentially in ascending order and repeats this exact 25-page loop **$4$ times** ($100$ total accesses).

Let $F_{\text{MRU}}$, $F_{\text{LRU}}$, and $F_{\text{OPT}}$ denote the total number of page faults under Most Recently Used (MRU), Least Recently Used (LRU), and Optimal (OPT) replacement, respectively. What is the ordered triple $(F_{\text{MRU}}, F_{\text{LRU}}, F_{\text{OPT}})$?

(A) $(100, 100, 70)$
(B) $(70, 100, 70)$
(C) $(70, 100, 64)$
(D) $(85, 100, 70)$

### Solution
1. **LRU ($F_{\text{LRU}} = 100$):** Because the loop length $25 > 10$ frames, every page is evicted before it is needed again in the next pass. All $100$ accesses fault.
2. **MRU ($F_{\text{MRU}} = 70$):**
   - **Pass 1 (`1..25`):** Pages `1..10` fill the 10 frames ($10$ faults). Then `11` evicts `10` (MRU), `12` evicts `11`, $\dots$, `25` evicts `24`, leaving `{1, 2, ..., 9, 25}` in memory ($25$ faults).
   - **Pass 2 (`1..25`):** Pages `1..9` all **hit** ($9$ hits)! Upon hitting `9`, `9` becomes MRU, so `10` faults and evicts `9`, `11` evicts `10`, $\dots$, `24` evicts `23`, leaving `{1..8, 24, 25}` — so `25` **hits** too! Thus Pass 2 incurs $25 - 10 = 15$ faults.
   - **Passes 3 and 4:** By symmetry, each pass finds $10$ pages already in memory ($10$ hits, $15$ faults).
   - Total $F_{\text{MRU}} = 25 + 15 + 15 + 15 = \mathbf{70}$.
3. **Optimal ($F_{\text{OPT}} = 70$):**
   - Pass 1 takes $25$ faults. In every subsequent pass of a uniform cyclic loop of length $N > F$, Optimal can keep at most $F = 10$ pages across the wrap-around (specifically, keeping the $F - 1$ pages used earliest in the next pass plus the very last page of the current pass), saving at most $10$ faults per subsequent pass: $25 + 3 \times (25 - 10) = \mathbf{70}$.

- **Why (A) is wrong:** Assumes MRU thrashes like LRU on cyclic loops.
- **Why (C) is wrong:** Overestimates the hits Optimal can achieve across 4 passes.
- **Why (D) is wrong:** Forgets that the 10th hit (`25`, `24`, etc.) also survives at the end of Pass 2 (counting 9 hits/pass instead of 10).

## Q24
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 225
difficulty: hard
pyq: 2023-47

Consider a $32 \times 32$ integer matrix `M[32][32]` stored in **row-major** order and aligned to a page boundary (`sizeof(int) = 4` bytes). The system uses demand paging with a page size of **$512\text{ bytes}$** and allocates **$5$ physical page frames** (initially empty) to the process, using the **Least Recently Used (LRU)** replacement policy.

The process executes the following loop (assume scalar variables `i`, `j`, `row_sum`, and `col_sum` are kept in CPU registers, so only accesses to `M` generate virtual memory references):

```c
for (int i = 0; i < 32; i++) {
    for (int j = 0; j < 32; j++) {
        row_sum += M[i][j];
        col_sum += M[j][i];
    }
}
```

What is the **total number of page faults** incurred during the execution of this nested loop?

### Solution
1. **Pages occupied by `M`:**
   - Each row has $32 \times 4 = 128\text{ bytes}$.
   - With a $512$-byte page size, $512 / 128 = 4$ rows fit per page $\implies$ `M` occupies $32 / 4 = 8$ pages ($P_0, P_1, \dots, P_7$).

2. **Trace outer iteration `i = 0`:**
   - `M[0][j]` stays on page $P_0$ throughout `j = 0..31`.
   - `M[j][0]` walks $P_0$ (`j=0..3`), $P_1$ (`j=4..7`), $\dots$, $P_7$ (`j=28..31`).
   - All $8$ pages are touched for the first time $\implies \mathbf{8}$ page faults.
   - Because `M[0][j]` touches $P_0$ at every `j`, $P_0$ stays pinned as MRU, while the other $4$ frames end `i = 0` holding the last $4$ column pages: $\{P_0, P_4, P_5, P_6, P_7\}$.

3. **Trace outer iterations `i = 1..31`:**
   - Consider `i = 1, 2, 3` (where `M[i][j]` is still $P_0$): at `j = 0`, $P_0$ hits (`{P0, P4, P5, P6, P7}`), and then as `j` scans $P_1, P_2, P_3, P_4, P_5, P_6, P_7$, each of those $7$ pages has already been evicted from the $4$ non-pinned frames before it is reached (e.g., loading $P_1, P_2, P_3$ evicts $P_4, P_5, P_6$, and loading $P_4$ evicts $P_7$, and so on) $\implies \mathbf{7}$ page faults per iteration.
   - When `i` enters a new 4-row block (e.g. `i = 4`, where `M[4][j]` is $P_1$): at `j = 0`, `M[4][0]` faults on $P_1$ (evicting $P_4$), and `M[0][4]` hits $P_0$ (which was pinned at the end of `i = 3`). Then `P_1` remains pinned for the rest of `i = 4` while `M[j][4]` scans $P_1$ (hit!), then $P_2, P_3, P_4, P_5, P_6, P_7$ ($6$ faults). Total for `i = 4` is again $1 + 6 = \mathbf{7}$ page faults!
   - By exact repetition, every outer iteration `i = 1..31` incurs $7$ page faults.

$$\text{Total page faults} = 8 + 31 \times 7 = 8 + 217 = \mathbf{225}$$

## Q25
type: MSQ
marks: 1
subject: os
topic: virtual-memory
answer: A, B, C
difficulty: hard
pyq: 2017s1-40

Let $M(t, n)$ denote the set of virtual pages resident in main memory after the $t$-th reference when a page replacement algorithm is run with $n$ physical frames (starting from empty frames). Which of the following statements is/are **TRUE**?

(A) Any page replacement algorithm that satisfies the stack inclusion property $M(t, n) \subseteq M(t, n+1)$ for all $t$ and all reference strings can never exhibit Belady's anomaly.
(B) Both Optimal (OPT) and LRU satisfy the inclusion property, whereas FIFO and Second-Chance (Clock) do not.
(C) Under FIFO page replacement, there exist reference strings for which increasing the number of frames from $3$ to $4$ strictly increases the total number of page faults.
(D) Random page replacement is a stack algorithm because its eviction choice does not depend on the frame count $n$.

### Solution
- **(A) TRUE:** Because every page present with $n$ frames is guaranteed to also be present with $n+1$ frames at the same point $t$, any hit with $n$ frames must also be a hit with $n+1$ frames; hence $\text{Faults}(n+1) \le \text{Faults}(n)$.
- **(B) TRUE:** OPT and LRU are stack algorithms. FIFO and Clock (which relies on a FIFO circular pointer) violate $M(t, n) \subseteq M(t, n+1)$ and can exhibit Belady's anomaly.
- **(C) TRUE:** This is the classic Belady's anomaly example (e.g., `1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5` yields $9$ faults with $3$ frames and $10$ faults with $4$ frames under FIFO).
- **(D) FALSE:** Random replacement can evict a page at $n+1$ frames that happened to survive at $n$ frames, violating $M(t, n) \subseteq M(t, n+1)$.

## Q26
type: MSQ
marks: 1
subject: os
topic: virtual-memory
answer: A, C, D
difficulty: medium

Which of the following statements about **thrashing**, the **working-set model**, and **frame allocation** is/are **TRUE**?

(A) If the sum of the working-set sizes of active processes $\sum_i WSS_i$ exceeds the total number of available physical frames, the system experiences thrashing and CPU utilization collapses as processes queue for paging I/O.
(B) Under **local** page replacement, a thrashing process directly steals physical frames allocated to other healthy processes, causing thrashing to cascade globally.
(C) Choosing the working-set window $\Delta$ too small causes the working set to miss part of a process's active locality, whereas as $\Delta \to \infty$, $WSS_i$ equals the total number of distinct pages referenced by process $P_i$ during its execution so far.
(D) Under the Page-Fault Frequency (PFF) control scheme, if a process's fault rate exceeds an upper threshold, the OS allocates it another frame (if available) or suspends a process if no free frames remain.

### Solution
- **(A) TRUE:** This is Denning's working-set thrashing condition ($D = \sum WSS_i > m$).
- **(B) FALSE:** **Global** replacement allows frame theft across processes; **local** replacement restricts victim selection to the faulting process's own allocated frames, containing frame theft.
- **(C) TRUE:** $\Delta$ must be large enough to cover the current locality phase without spanning multiple phases; at $\Delta \to \infty$, the window covers the entire history so every previously touched distinct page remains in the working set.
- **(D) TRUE:** PFF dynamically adds frames above the upper fault-rate bound, removes frames below the lower bound, and swaps out/suspends a process when $D$ exceeds available memory.

## Q27
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 4096
difficulty: hard
pyq: 2026s2-44

A system has a **4-way set-associative TLB** with a **TLB reach of $8\text{ MB}$** ($1\text{ MB} = 2^{20}\text{ bytes}$). The paging system uses **$16\text{ KB}$** pages, a **$48$-bit virtual address space**, and a **$36$-bit physical address space**.

Each TLB entry stores:
- the TLB tag,
- the physical frame number (PFN),
- an $8$-bit Address Space Identifier (ASID), and
- $7$ control bits (valid, dirty, protection, etc.).

What is the **total size of the TLB** (in **bytes**)?

### Solution
1. **Number of TLB entries:**
   $$\text{TLB entries} = \frac{\text{TLB reach}}{\text{Page size}} = \frac{8\text{ MB}}{16\text{ KB}} = \frac{2^{23}}{2^{14}} = 2^9 = 512\text{ entries}$$

2. **TLB tag width:**
   - Page offset $= \log_2(16\text{ KB}) = 14\text{ bits} \implies \text{VPN} = 48 - 14 = 34\text{ bits}$.
   - Number of sets $= \frac{512}{4} = 128 = 2^7 \implies \text{set index} = 7\text{ bits}$.
   - $\text{TLB tag} = 34 - 7 = 27\text{ bits}$.

3. **Size of each TLB entry:**
   - $\text{PFN} = 36 - 14 = 22\text{ bits}$.
   - $\text{Entry bits} = 27\text{ (tag)} + 22\text{ (PFN)} + 8\text{ (ASID)} + 7\text{ (control)} = 64\text{ bits} = 8\text{ bytes}$.

4. **Total TLB size:**
   $$512 \times 8\text{ bytes} = \mathbf{4096\text{ bytes}}$$

## Q28
type: MCQ
marks: 1
subject: os
topic: virtual-memory
answer: B
difficulty: hard
pyq: 2019-33

Consider a **word-addressable** computer with $64$-bit virtual addresses and $48$-bit physical addresses. The page size is **$16\text{ KB}$**, and each word is **$8\text{ bytes}$**. The TLB currently holds **$64$ valid entries**.

At most how many **distinct virtual addresses** can be translated without incurring any TLB miss?

(A) $64 \times 2^{10}$
(B) $128 \times 2^{10}$
(C) $256 \times 2^{10}$
(D) $1024 \times 2^{10}$

### Solution
Because the machine is **word-addressable** (not byte-addressable), each distinct virtual address identifies one $8$-byte word:
- Words per page $= \frac{16\text{ KB}}{8\text{ bytes/word}} = \frac{16 \times 2^{10}}{8} = 2 \times 2^{10} = 2048$ words.
- With $64$ valid TLB entries (representing at most $64$ distinct virtual pages):
  $$\text{Max distinct virtual addresses} = 64 \times 2 \times 2^{10} = \mathbf{128 \times 2^{10}}$$

- **Why (A) is wrong:** Uses $4\text{ KB}$ pages ($512$ words) or misdivides $16\text{ KB}$ by $8$.
- **Why (C) is wrong:** Assumes a $4$-byte word instead of an $8$-byte word ($64 \times 4\text{ K} = 256 \times 2^{10}$).
- **Why (D) is wrong:** Computes TLB reach in **bytes** ($64 \times 16\text{ KB} = 1024 \times 2^{10}$) as if the memory were byte-addressable.

## Q29
type: MSQ
marks: 1
subject: os
topic: virtual-memory
answer: A, B, D
difficulty: medium

Which of the following statements regarding **context switches** and address translation is/are **TRUE**?

(A) On a context switch between two processes in a system whose TLB lacks Address Space Identifiers (ASIDs), the TLB must be flushed so that the incoming process does not read stale translations belonging to the outgoing process.
(B) When TLB entries include ASIDs, translations from multiple processes can remain valid in the TLB simultaneously across process switches.
(C) Switching between two kernel-level threads of the **same** process requires changing the Page Table Base Register (PTBR) and flushing a non-ASID TLB.
(D) During a process switch, the CPU saves the outgoing process's program counter and general-purpose registers to its PCB, whereas TLB entries are never saved to the PCB.

### Solution
- **(A) TRUE:** Without ASID tags, the TLB cannot distinguish VPNs of different processes, so leaving old entries in place would translate to the wrong physical frames.
- **(B) TRUE:** The hardware compares both `(ASID, VPN)` against the current process's ASID, eliminating the need to flush on every switch.
- **(C) FALSE:** Threads of the same process share the same virtual address space and page table, so neither the PTBR changes nor is a TLB flush needed.
- **(D) TRUE:** Only CPU execution state (PC, SP, registers) is saved in the PCB; TLB entries are discarded (flushed) or tagged with ASIDs and repopulated on demand.

## Q30
type: MCQ
marks: 2
subject: os
topic: virtual-memory
answer: B
difficulty: medium

A system uses **pure segmentation** with the following segment table (all values in decimal bytes, where valid offsets within a segment satisfy $0 \le \text{offset} < \text{Limit}$):

| Segment | Base | Limit |
| :--- | :--- | :--- |
| `0` | `1200` | `450` |
| `1` | `4100` | `900` |
| `2` | `2500` | `600` |
| `3` | `6000` | `1000` |

Consider the four logical addresses `(segment, offset)` in order:
`(0, 450)`, `(1, 720)`, `(2, 610)`, `(3, 0)`

Which one of the following correctly gives the physical addresses (or trap) for all four references?

(A) `1650`, `4820`, Trap, `6000`
(B) Trap, `4820`, Trap, `6000`
(C) Trap, `4820`, `3110`, `6000`
(D) `1650`, `4820`, Trap, Trap

### Solution
For segment $s$ and offset $d$, the hardware checks $0 \le d < \text{Limit}[s]$; if true, $\text{Physical Address} = \text{Base}[s] + d$, otherwise an addressing trap (segmentation fault) is raised:

1. `(0, 450)`: $d = 450 = \text{Limit}[0]$, so $d < 450$ fails $\implies$ **Trap**.
2. `(1, 720)`: $720 < 900$ is valid $\implies 4100 + 720 = \mathbf{4820}$.
3. `(2, 610)`: $610 \ge 600$ fails $\implies$ **Trap**.
4. `(3, 0)`: $0 < 1000$ is valid $\implies 6000 + 0 = \mathbf{6000}$.

- **Why (A) is wrong:** Uses $d \le \text{Limit}$ instead of $d < \text{Limit}$ on `(0, 450)`.
- **Why (C) is wrong:** Fails to check the segment limit on `(2, 610)`.
- **Why (D) is wrong:** Uses $d \le \text{Limit}$ on `(0, 450)` and wrongly rejects offset `0` on `(3, 0)`.
