---
title: OS · Memory & Virtual Memory Mock 02
duration: 55
created: 2026-12-27
description: 20 GATE-level OS questions (6×1-mark + 14×2-mark = 34 marks; 9 MCQ, 4 MSQ, 7 NAT; 5 easy, 10 medium, 5 hard) covering the full Memory Management and Virtual Memory syllabus.
---

## Q1
type: MCQ
marks: 1
subject: os
topic: memory-management
answer: C
difficulty: easy

A process $P$ is allocated contiguous physical memory using dynamic relocation with hardware registers `Base = 24576` and `Limit = 8192` (all values in decimal bytes). Which one of the following statements is **FALSE**?

(A) A logical address of `8192` triggers an addressing trap because valid logical addresses satisfy $0 \le \text{LA} < \text{Limit}$.
(B) Logical address `4096` translates to physical address `28672`.
(C) The Memory Management Unit (MMU) validates an access by checking `Base <= LA < Base + Limit` before adding `Base` to form the physical address.
(D) Because address binding occurs at execution time, the operating system can relocate $P$ during memory compaction by copying its image and updating only its `Base` register.

### Solution
- **(A) TRUE:** Logical offsets range from `0` to `Limit - 1` (`0` to `8191`), so `LA = 8192` is out of bounds and raises a trap.
- **(B) TRUE:** $\text{PA} = \text{Base} + \text{LA} = 24576 + 4096 = 28672$.
- **(C) FALSE:** The MMU checks `0 <= LA < Limit` on the **logical** address before adding `Base` (or equivalently checks `Base <= PA < Base + Limit` on the **physical** address after adding `Base`). Checking `Base <= LA < Base + Limit` would wrongly reject valid logical addresses such as `LA = 0`.
- **(D) TRUE:** Execution-time hardware binding keeps all addresses inside the process image relative to `0`, allowing transparent relocation during compaction.

## Q2
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 60
difficulty: medium

A contiguous variable-partition memory manager manages a $1000\text{ KB}$ physical address space `[0, 1000)` using **Next Fit** placement (adjacent free holes are immediately coalesced upon deallocation). Initially, the Next Fit roving pointer sits at address `0`, and memory is laid out as follows:

- `[0, 150)`: Free hole ($150\text{ KB}$)
- `[150, 350)`: Process $P_1$ ($200\text{ KB}$)
- `[350, 470)`: Free hole ($120\text{ KB}$)
- `[470, 650)`: Process $P_2$ ($180\text{ KB}$)
- `[650, 900)`: Free hole ($250\text{ KB}$)
- `[900, 1000)`: Process $P_3$ ($100\text{ KB}$)

The following events occur sequentially (whenever a hole is allocated from its lower end, the Next Fit pointer advances to the end of the newly allocated block):
1. $P_4$ arrives requesting $140\text{ KB}$.
2. $P_5$ arrives requesting $100\text{ KB}$.
3. $P_2$ terminates and frees its memory.
4. $P_6$ arrives requesting $220\text{ KB}$.
5. $P_7$ arrives requesting $180\text{ KB}$.
6. $P_1$ terminates and frees its memory.
7. $P_8$ arrives requesting $150\text{ KB}$.

After event 7 completes, what is the size (in **KB**) of the **largest remaining free hole**?

### Solution
Trace memory partitions and the Next Fit pointer (`ptr`) step by step:
1. **$P_4(140)$ from `ptr = 0`:** Fits in `[0, 150)` $\implies P_4 = [0, 140)$, free `[140, 150)` ($10\text{ KB}$), `ptr = 140`.
2. **$P_5(100)$ from `ptr = 140`:** `[140, 150)` ($10\text{ KB}$) is too small; next hole `[350, 470)` ($120\text{ KB}$) fits $\implies P_5 = [350, 450)$, free `[450, 470)` ($20\text{ KB}$), `ptr = 450`.
3. **$P_2$ terminates (`[470, 650)`):** Coalesces with `[450, 470)` ($20\text{ KB}$) on the left and `[650, 900)` ($250\text{ KB}$) on the right into one contiguous hole **`[450, 900)` ($450\text{ KB}$)**; `ptr` remains at `450`.
4. **$P_6(220)$ from `ptr = 450`:** Fits in `[450, 900)` $\implies P_6 = [450, 670)$, free `[670, 900)` ($230\text{ KB}$), `ptr = 670`.
5. **$P_7(180)$ from `ptr = 670`:** Fits in `[670, 900)` $\implies P_7 = [670, 850)$, free `[850, 900)` ($50\text{ KB}$), `ptr = 850`.
6. **$P_1$ terminates (`[150, 350)`):** Coalesces with `[140, 150)` ($10\text{ KB}$) into **`[140, 350)` ($210\text{ KB}$)**.
7. **$P_8(150)$ from `ptr = 850`:** `[850, 900)` ($50\text{ KB}$) is too small; `ptr` wraps around to `0` and finds `[140, 350)` ($210\text{ KB}$) $\implies P_8 = [140, 290)$, free **`[290, 350)` ($60\text{ KB}$)**.

The remaining free holes are `[290, 350)` ($60\text{ KB}$) and `[850, 900)` ($50\text{ KB}$), so the largest free hole is **`60` KB**.

## Q3
type: MCQ
marks: 2
subject: os
topic: memory-management
answer: B
difficulty: medium

A $1\text{ MB}$ ($1024\text{ KB}$) memory pool covering addresses `[0, 1024 KB)` is managed using the **Binary Buddy System**. Whenever a block must be split, the **lower-address buddy** is used for allocation or further splitting. Starting from an empty pool, the following sequence of requests and deallocations occurs:

1. $P_1$ requests $100\text{ KB}$
2. $P_2$ requests $200\text{ KB}$
3. $P_3$ requests $50\text{ KB}$
4. $P_4$ requests $40\text{ KB}$
5. $P_1$ terminates and frees its block
6. $P_3$ terminates and frees its block
7. $P_4$ terminates and frees its block

What is the ordered pair $(\text{Total internal fragmentation right after step 4},\; \text{Number of free buddy blocks remaining after step 7})$?

(A) $(122\text{ KB},\; 3)$
(B) $(122\text{ KB},\; 2)$
(C) $(138\text{ KB},\; 2)$
(D) $(122\text{ KB},\; 4)$

### Solution
Trace splits and internal fragmentation (power-of-2 block sizes):
1. **$P_1(100)$ $\to 128\text{ KB}$:** Split `[0, 1024)` $\to [0, 512), [512, 1024)$; split `[0, 512)` $\to [0, 256), [256, 512)$; split `[0, 256)` $\to [0, 128), [128, 256)$.
   - $P_1 = [0, 128)$, internal frag $= 128 - 100 = 28\text{ KB}$.
2. **$P_2(200)$ $\to 256\text{ KB}$:** Exact $256\text{ KB}$ buddy `[256, 512)` is free.
   - $P_2 = [256, 512)$, internal frag $= 256 - 200 = 56\text{ KB}$.
3. **$P_3(50)$ $\to 64\text{ KB}$:** Split `[128, 256)` $\to [128, 192), [192, 256)$.
   - $P_3 = [128, 192)$, internal frag $= 64 - 50 = 14\text{ KB}$.
4. **$P_4(40)$ $\to 64\text{ KB}$:** Gets `[192, 256)`.
   - $P_4 = [192, 256)$, internal frag $= 64 - 40 = 24\text{ KB}$.
   - **Total internal fragmentation after step 4:** $28 + 56 + 14 + 24 = \mathbf{122\text{ KB}}$.

Now trace the deallocations (with immediate buddy coalescing):
5. $P_1$ frees `[0, 128)`: buddy `[128, 256)` is still held by $P_3, P_4$ $\implies$ no merge.
6. $P_3$ frees `[128, 192)`: buddy `[192, 256)` is still held by $P_4$ $\implies$ no merge.
7. $P_4$ frees `[192, 256)`: merges with `[128, 192)` into `[128, 256)` ($128\text{ KB}$), which then **cascades** and merges with `[0, 128)` into **`[0, 256)` ($256\text{ KB}$)**! (It cannot merge with `[256, 512)` because $P_2$ holds that block.)

After step 7, the remaining free buddy blocks are **`[0, 256)` ($256\text{ KB}$)** and **`[512, 1024)` ($512\text{ KB}$)** — i.e., **`2` free buddy blocks** (**B**).

- **Why (A) and (D) are wrong:** Miss one or both levels of the cascading buddy merge at step 7.
- **Why (C) is wrong:** Miscomputes the internal fragmentation sum across the four processes.

## Q4
type: MSQ
marks: 1
subject: os
topic: memory-management
answer: A, B, D
difficulty: easy

Which of the following statements regarding **paging** and **page size tradeoffs** is/are **TRUE**?

(A) For a fixed virtual address space size and fixed PTE size, doubling the page size halves the size of a single-level page table while doubling the average internal fragmentation per process.
(B) Regardless of how little physical RAM a process actually uses, a conventional single-level page table has an entry count proportional to the process's virtual address space size rather than its resident physical frames.
(C) Paging suffers from external fragmentation whenever the physical frames assigned to a process are scattered non-contiguously across RAM.
(D) A process whose image size is $19\text{ KB}$ running on a system with $4\text{ KB}$ pages requires $5$ physical page frames and incurs $1\text{ KB}$ of internal fragmentation.

### Solution
- **(A) TRUE:** Doubling page size halves the number of virtual pages (halving single-level page-table size), while expected waste in the last page grows from $P/2$ to $P$ (doubles).
- **(B) TRUE:** A single-level page table is an array indexed by VPN, with one slot per virtual page.
- **(C) FALSE:** Placing virtual pages into arbitrary non-contiguous physical frames is precisely how paging eliminates external fragmentation completely.
- **(D) TRUE:** $\lceil 19 / 4 \rceil = 5$ pages ($20\text{ KB}$ allocated), leaving $20 - 19 = 1\text{ KB}$ unused inside the $5$th page.

## Q5
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 52037
difficulty: medium

A **word-addressable** computer (`1 word = 2 bytes`) has a $16$-bit logical address space ($2^{16}$ words), an $18$-bit physical address space ($2^{18}$ words), and a page size of **$4\text{ KB}$** ($4096$ bytes). Part of a process's page table contains the following mappings (all page and frame numbers in hexadecimal):

| Virtual Page Number (VPN) | Physical Frame Number (PFN) |
| :--- | :--- |
| `0x0C` | `0x25` |
| `0x0D` | `0x19` |
| `0x1A` | `0x33` |
| `0x1B` | `0x0F` |

What is the **physical word address (in decimal)** corresponding to the logical word address **`0x6B45`**?

### Solution
1. **Convert page size to words:**
   $$\text{Words per page} = \frac{4096\text{ bytes}}{2\text{ bytes/word}} = 2048 = 2^{11}\text{ words} \implies 11\text{ offset bits}.$$
   Thus the $16$-bit logical word address splits into $16 - 11 = 5\text{ VPN bits}$ and $11\text{ offset bits}$.
2. **Split logical address `0x6B45`:**
   - Binary: `0110 1011 0100 0101`
   - Top $5$ bits (VPN): `01101` $= 13_{10} =$ **`0x0D`**.
   - Bottom $11$ bits (Offset): `011 0100 0101` $= \text{0x345} = 3 \times 256 + 4 \times 16 + 5 = 837_{10}$.
3. **Translate using page table:**
   - `VPN = 0x0D` maps to `PFN = 0x19` $= 1 \times 16 + 9 = 25_{10}$.
   - $\text{Physical word address} = (25 \times 2048) + 837 = 51200 + 837 = \mathbf{52037}$.

## Q6
type: MCQ
marks: 2
subject: os
topic: memory-management
answer: B
difficulty: hard
pyq: 2008-67

A byte-addressable processor uses a **$34$-bit virtual address**, a **$38$-bit physical address**, an **$8\text{ KB}$** page size, and **$4$-byte** page table entries at every level. It employs a **3-level page table** where the $34$-bit virtual address is partitioned as follows:
- Bits `31–33` ($3$ bits): Level-1 page table index
- Bits `22–30` ($9$ bits): Level-2 page table index
- Bits `13–21` ($9$ bits): Level-3 page table index
- Bits `0–12` ($13$ bits): Page offset

Assume every Level-2 and Level-3 page table is aligned in physical memory to a multiple of its own table size, whereas each Level-3 entry addresses an $8\text{ KB}$ physical page frame. What is the **minimum number of bits** needed inside each Level-1, Level-2, and Level-3 page table entry, respectively, solely to specify the base address of the next-level page table (or the physical page frame)?

(A) `25, 25, 25`
(B) `27, 27, 25`
(C) `27, 25, 25`
(D) `28, 28, 25`

### Solution
Compute the alignment (implied trailing zero bits) of the target addressed at each level in the $38$-bit physical address space:
1. **Level-1 PTE (points to a Level-2 page table):**
   - Each Level-2 table has $2^9 = 512$ entries $\times\; 4\text{ bytes/entry} = 2048\text{ bytes} = 2^{11}\text{ bytes}$ ($2\text{ KB}$).
   - Because each Level-2 table is $2\text{ KB}$-aligned (not necessarily $8\text{ KB}$ page-aligned!), its low $11$ physical address bits are `0`.
   - Bits required to address its base $= 38 - 11 = \mathbf{27\text{ bits}}$.
2. **Level-2 PTE (points to a Level-3 page table):**
   - Each Level-3 table likewise has $2^9 = 512$ entries $\times\; 4\text{ bytes/entry} = 2^{11}\text{ bytes}$ ($2\text{ KB}$), aligned to $2\text{ KB}$.
   - Bits required $= 38 - 11 = \mathbf{27\text{ bits}}$.
3. **Level-3 PTE (points to an $8\text{ KB}$ data page frame):**
   - Data page frames are $8\text{ KB} = 2^{13}\text{ bytes}$ aligned, so the PFN requires $38 - 13 = \mathbf{25\text{ bits}}$.

Hence the bit widths are **`27, 27, 25`** (**B**).

- **Why (A) is wrong:** Assumes Level-2 and Level-3 tables occupy full $8\text{ KB}$ pages ($25$ bits) instead of $2\text{ KB}$ ($512 \times 4\text{ B}$).
- **Why (C) is wrong:** Inconsistently uses $2\text{ KB}$ alignment for Level-2 and $8\text{ KB}$ alignment for Level-3 even though both have $9$-bit indices ($512$ entries).
- **Why (D) is wrong:** Uses $1\text{ KB}$ alignment ($10$ bits) instead of $2\text{ KB}$ alignment ($11$ bits).

## Q7
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 512
difficulty: hard
pyq: 2023-48

A byte-addressable computer system uses a **$48$-bit virtual address space**, **$16\text{ KB}$** pages, and a **3-level hierarchical page table** in which every page table at all three levels must fit inside **at most one $16\text{ KB}$ page**. Every Page Table Entry (PTE) at every level has the same **power-of-2 byte size**, and each leaf PTE must hold the Physical Frame Number (PFN) along with **$7$ control/status bits**.

What is the **maximum physical memory size (in GB)** that this architecture can support?

### Solution
1. **Virtual Page Number (VPN) width:**
   - Page size $= 16\text{ KB} = 2^{14}\text{ bytes} \implies 14\text{ offset bits}$.
   - $\text{VPN} = 48 - 14 = 34\text{ bits}$.
2. **Maximum allowable PTE size:**
   - Let each PTE occupy $E = 2^e$ bytes. Since every level fits in one $16\text{ KB}$ ($2^{14}\text{ B}$) page, each level can index at most $\frac{2^{14}}{2^e} = 2^{14 - e}$ entries, contributing at most $(14 - e)$ VPN bits per level.
   - Across $3$ levels, we need $3(14 - e) \ge 34 \implies 14 - e \ge \lceil 34 / 3 \rceil = 12 \implies e \le 2$.
   - Thus the maximum PTE size is $2^2 = \mathbf{4\text{ bytes}}$ ($32\text{ bits}$). *(With $8$-byte PTEs, $3 \times 11 = 33 < 34$ bits cannot span a $48$-bit VAS in $3$ levels.)*
3. **Maximum PFN width and physical memory:**
   - Subtracting $7$ control bits from a $32$-bit PTE leaves at most $32 - 7 = \mathbf{25\text{ PFN bits}}$.
   - $\text{Maximum physical address width} = 25 + 14 = 39\text{ bits}$.
   - $\text{Maximum physical memory} = 2^{39}\text{ bytes} = \mathbf{512\text{ GB}}$.

## Q8
type: MSQ
marks: 2
subject: os
topic: memory-management
answer: A, B, C
difficulty: medium

Which of the following statements comparing **Inverted Page Tables (IPTs)**, **Hashed Page Tables**, and conventional per-process page tables is/are **TRUE**?

(A) In a hashed page table that resolves collisions via chaining, two distinct virtual pages that collide into the same hash bucket can experience different translation times on a TLB miss.
(B) For a system with a $64$-bit virtual address space and $16\text{ GB}$ of physical RAM, an IPT keeps total page-table memory bounded strictly as a function of physical RAM size rather than growing with the number of active processes.
(C) Because a standard IPT stores only one `(PID, VPN)` entry per physical frame, mapping the same shared physical frame at two different virtual addresses across two processes requires auxiliary data structures beyond the basic IPT array.
(D) Using an IPT eliminates the performance benefit of a TLB because the MMU can directly index into the IPT array using the incoming VPN in a single $O(1)$ memory access without hashing or searching.

### Solution
- **(A) TRUE:** Collision chain traversal takes more memory reads for nodes farther down the bucket list.
- **(B) TRUE:** One global IPT contains $F = \text{RAM} / \text{PageSize}$ entries regardless of how many processes exist or how large the $64$-bit VAS is.
- **(C) TRUE:** A single `(PID, VPN)` slot per frame cannot natively represent multiple virtual aliases pointing to the same physical frame without extra aliasing structures.
- **(D) FALSE:** An IPT is indexed by **physical frame number**, *not* by VPN! Translating an incoming `(PID, VPN)` without a TLB requires hashing and traversing a collision chain (or scanning up to $F$ entries), making a TLB critical for fast translation.

## Q9
type: MCQ
marks: 2
subject: os
topic: memory-management
answer: A
difficulty: medium
pyq: IT2006-56

A byte-addressable system supports a $16\text{ MB}$ ($2^{24}$-byte) virtual address space per process, a **$2\text{ KB}$** page size, **$4$-byte** Page Table Entries (PTEs), and **$8$-byte** Segment Table Entries (STEs). Three processes $P_1, P_2, P_3$ run concurrently with the following allocated virtual memory sizes and segment counts (assume every segment's size is an exact multiple of $2\text{ KB}$, and all allocated memory in each process starts contiguously from virtual address `0`):

| Process | Allocated Size | Number of Segments |
| :--- | :--- | :--- |
| $P_1$ | $100\text{ KB}$ | $4$ |
| $P_2$ | $240\text{ KB}$ | $6$ |
| $P_3$ | $160\text{ KB}$ | $5$ |

Compare the **total table storage overhead (in bytes)** across all three processes under three schemes:
- $S$: **Pure Segmentation** (one segment table per process),
- $T$: **Segmented Paging** (each process has a segment table plus one page table per segment holding only that segment's pages), and
- $P$: **2-Level Paging** (the $13$-bit VPN is split into a $4$-bit always-resident outer directory and a $9$-bit inner page table allocated on demand per $1\text{ MB}$ region).

What is the ordered triple $(S,\; T,\; P)$ in bytes?

(A) $(120,\; 1120,\; 6336)$
(B) $(120,\; 1000,\; 6336)$
(C) $(120,\; 1120,\; 6144)$
(D) $(60,\; 1060,\; 6336)$

### Solution
1. **Pure Segmentation ($S$):**
   - Total segments $= 4 + 6 + 5 = 15$ STEs at $8\text{ bytes}$ each:
     $$S = 15 \times 8 = \mathbf{120\text{ bytes}}.$$
2. **Segmented Paging ($T$):**
   - Segment tables $= 120\text{ bytes}$.
   - Total allocated pages across all three processes $= \frac{100 + 240 + 160}{2} = \frac{500}{2} = 250$ pages.
   - At $4\text{ bytes/PTE}$, per-segment page tables occupy $250 \times 4 = 1000\text{ bytes}$.
   - Total $T = 120 + 1000 = \mathbf{1120\text{ bytes}}$.
3. **2-Level Paging ($P$):**
   - $4$-bit outer directory per process $= 2^4 \times 4 = 64\text{ bytes}$.
   - $9$-bit inner page table $= 2^9 \times 4 = 2048\text{ bytes}$ (spanning $512 \times 2\text{ KB} = 1\text{ MB}$).
   - Since each process allocates $\le 240\text{ KB} < 1\text{ MB}$ contiguously from `0`, each process needs $1$ outer directory ($64\text{ B}$) + $1$ inner page table ($2048\text{ B}$) $= 2112\text{ bytes}$.
   - Across $3$ processes: $P = 3 \times 2112 = \mathbf{6336\text{ bytes}}$.

Thus $(S, T, P) = (120, 1120, 6336)$ (**A**).

- **Why (B) is wrong:** Omits the $120$-byte segment-table overhead from $T$.
- **Why (C) is wrong:** Omits the $3 \times 64 = 192$-byte outer directories from $P$.
- **Why (D) is wrong:** Uses $4$-byte STEs instead of $8$-byte STEs.

## Q10
type: MSQ
marks: 1
subject: os
topic: virtual-memory
answer: A, B, D
difficulty: easy

Which of the following statements about **demand-paged virtual memory** is/are **TRUE**?

(A) Virtual memory allows the combined virtual address space of active processes to exceed physical RAM size, constrained instead by the virtual address width and available backing store (swap/files).
(B) While the OS services a page fault by waiting for disk I/O to load the missing page, the faulting process is placed in the waiting/blocked state so the CPU scheduler can dispatch another ready process.
(C) A read-only shared library page that is evicted from physical RAM must always be written out to swap space first so that future accesses can reload it.
(D) Copy-on-Write (`fork()`) and lazy demand zeroing both rely on marking PTE permissions/valid bits so the first offending access traps to the OS kernel.

### Solution
- **(A) TRUE:** Backing store holds pages not currently resident in physical RAM.
- **(B) TRUE:** Blocking the faulting process avoids stalling the CPU during millisecond-scale disk I/O.
- **(C) FALSE:** Read-only shared library pages are clean and file-backed; they can be discarded immediately without writing to swap and reloaded from the library binary if needed later.
- **(D) TRUE:** Marking CoW pages read-only or demand-zero pages invalid lets the MMU trap lazily into the kernel when touched.

## Q11
type: MCQ
marks: 1
subject: os
topic: virtual-memory
answer: D
difficulty: easy

A CPU supports a memory-to-memory instruction `MOV (A), (B)` that uses **1-level indirect addressing** for both operands (address `A` in memory holds a pointer to the source data word, and address `B` in memory holds a pointer to the destination word). The instruction itself occupies $6$ bytes and is **not** aligned to page boundaries (so fetching the instruction may span up to $2$ pages), whereas each pointer and each data word is aligned so it never crosses a page boundary.

What is the **minimum number of physical page frames** the OS must guarantee to a process so that this instruction can always complete without entering an infinite page-fault loop?

(A) $3$
(B) $4$
(C) $5$
(D) $6$

### Solution
In the worst case, every component touched by a single execution of `MOV (A), (B)` lies in a distinct virtual page:
- Instruction fetch (spanning a page boundary): **$2$ pages**
- Source pointer at `A` + source data word at `*A`: **$2$ pages**
- Destination pointer at `B` + destination data word at `*B`: **$2$ pages**

$$\text{Minimum frames} = 2 + 2 + 2 = \mathbf{6}.$$

- **Why (A), (B), and (C) are wrong:** Underestimate either the unaligned instruction crossing a page boundary ($2$ pages) or the two separate indirection steps ($2 + 2$ data/pointer pages).

## Q12
type: MCQ
marks: 1
subject: os
topic: virtual-memory
answer: B
difficulty: medium

In a demand-paged virtual memory system (without a TLB), a memory access takes $M = 60\text{ ns}$ when the page is resident in RAM, and takes $D\text{ ns}$ in total when a page fault occurs. When the page-fault rate is $p_1 = 2 \times 10^{-6}$, the measured Effective Access Time (EAT) is **$84\text{ ns}$**.

Assuming $M$ and $D$ remain unchanged, what will the Effective Access Time (in `ns`) be if the page-fault rate rises to $p_2 = 5 \times 10^{-6}$?

(A) $108\text{ ns}$
(B) $120\text{ ns}$
(C) $144\text{ ns}$
(D) $210\text{ ns}$

### Solution
Using $\text{EAT} = (1 - p)M + pD = M + p(D - M)$:
1. At $p_1 = 2 \times 10^{-6}$:
   $$84 - 60 = 2 \times 10^{-6}(D - M) \implies 24 = 2 \times 10^{-6}(D - M) \implies D - M = 1.2 \times 10^7\text{ ns}.$$
2. At $p_2 = 5 \times 10^{-6}$:
   $$\text{EAT} = 60 + 5 \times 10^{-6}(1.2 \times 10^7) = 60 + 60 = \mathbf{120\text{ ns}}.$$

- **Why (A) is wrong:** Scales total EAT incorrectly or uses $p_2 = 4 \times 10^{-6}$.
- **Why (C) is wrong:** Multiplies the whole $84\text{ ns}$ by $2.5$ ($84 \times 2.5 = 210$) or miscomputes $2.5 \times 24 + 84 = 144$.
- **Why (D) is wrong:** Scales $84\text{ ns}$ proportionally by $5/2 = 2.5$ instead of scaling only the excess fault penalty $(D - M)$.

## Q13
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 17
difficulty: medium

A byte-addressable system uses **$512$-byte** (`0x200`) pages and allocates **$3$ physical frames** (initially empty) to a process. During execution, the process generates the following sequence of $12$ virtual byte addresses (in hexadecimal):

`0x0220, 0x0445, 0x0680, 0x03F0, 0x0810, 0x0599, 0x0A04, 0x0218, 0x060A, 0x09C2, 0x0410, 0x07E0`

Let $F_{\text{LRU}}$ and $F_{\text{OPT}}$ be the total number of page faults incurred under **LRU** and **Optimal (OPT)** page replacement, respectively. What is the value of $F_{\text{LRU}} + F_{\text{OPT}}$?

### Solution
1. **Convert byte addresses to Virtual Page Numbers (`addr / 512`, where each page spans `0x200` bytes):**
   - `0x0200–0x03FF` $\to$ Page `1` (`0x0220`, `0x03F0`, `0x0218`)
   - `0x0400–0x05FF` $\to$ Page `2` (`0x0445`, `0x0599`, `0x0410`)
   - `0x0600–0x07FF` $\to$ Page `3` (`0x0680`, `0x060A`, `0x07E0`)
   - `0x0800–0x09FF` $\to$ Page `4` (`0x0810`, `0x09C2`)
   - `0x0A00–0x0BFF` $\to$ Page `5` (`0x0A04`)
   - Page reference string: `1, 2, 3, 1, 4, 2, 5, 1, 3, 4, 2, 3`.
2. **LRU trace ($3$ frames `[LRU .. MRU]`):**
   - `1, 2, 3` ($3$F: `[1,2,3]`) $\to$ `1` (hit: `[2,3,1]`) $\to$ `4` ($4$F: `[3,1,4]`) $\to$ `2` ($5$F: `[1,4,2]`) $\to$ `5` ($6$F: `[4,2,5]`) $\to$ `1` ($7$F: `[2,5,1]`) $\to$ `3` ($8$F: `[5,1,3]`) $\to$ `4` ($9$F: `[1,3,4]`) $\to$ `2` ($10$F: `[3,4,2]`) $\to$ `3` (hit).
   - $F_{\text{LRU}} = \mathbf{10}$.
3. **OPT trace ($3$ frames):**
   - `1, 2, 3` ($3$F) $\to$ `1` (hit) $\to$ `4` (evict `3` [farthest next use], $4$F: `{1,2,4}`) $\to$ `2` (hit) $\to$ `5` (evict `4` [next after `1,2`? Wait: future is `1,3,4,2,3`, so `2` is farthest! Evict `2` $\to \{1,4,5\}$, $5$F) $\to$ `1` (hit) $\to$ `3` (evict `5` [never used again], $6$F: `{1,3,4}`) $\to$ `4` (hit) $\to$ `2` (evict `1` or `4` [never used again], $7$F: `{2,3,4}`) $\to$ `3` (hit).
   - $F_{\text{OPT}} = \mathbf{7}$.

$$F_{\text{LRU}} + F_{\text{OPT}} = 10 + 7 = \mathbf{17}.$$

## Q14
type: MCQ
marks: 2
subject: os
topic: virtual-memory
answer: C
difficulty: medium

A demand-paged system has **$5$ physical page frames**, all **initially empty**. A program loops sequentially over $12$ distinct virtual pages **$3$ times** in the following $36$-reference sequence:

$$(p_1, p_2, \dots, p_{12},\; p_1, p_2, \dots, p_{12},\; p_1, p_2, \dots, p_{12})$$

Let $F_{\text{FIFO}}$, $F_{\text{LIFO}}$, and $F_{\text{OPT}}$ denote the total number of page faults under **FIFO**, **Last-In First-Out (LIFO)**, and **Optimal (OPT)** page replacement, respectively. What is the ordered triple $(F_{\text{FIFO}},\; F_{\text{LIFO}},\; F_{\text{OPT}})$?

(A) $(36,\; 28,\; 28)$
(B) $(36,\; 30,\; 26)$
(C) $(36,\; 28,\; 26)$
(D) $(36,\; 26,\; 24)$

### Solution
1. **FIFO ($F_{\text{FIFO}} = 36$):**
   - Since $12 > 5$, every page is evicted before the next pass reaches it again: $12 \times 3 = \mathbf{36}$ faults.
2. **LIFO ($F_{\text{LIFO}} = 28$):**
   - **Pass 1:** $p_1 \dots p_4$ stay in the first $4$ frames while slot $5$ is repeatedly overwritten ($p_5 \to \dots \to p_{12}$): $12$ faults, ending with $\{p_1, p_2, p_3, p_4, p_{12}\}$.
   - **Pass 2:** $p_1 \dots p_4$ all **hit** ($4$ hits); $p_5 \dots p_{12}$ fault on slot $5$ ($8$ faults), again ending with $\{p_1, p_2, p_3, p_4, p_{12}\}$.
   - **Pass 3:** Same as Pass 2 ($4$ hits, $8$ faults).
   - Total $F_{\text{LIFO}} = 12 + 8 + 8 = \mathbf{28}$.
3. **OPT ($F_{\text{OPT}} = 26$):**
   - **Pass 1:** $12$ faults; ends with $\{p_1, p_2, p_3, p_4, p_{12}\}$.
   - **Pass 2:** $p_1 \dots p_4$ hit ($4$ hits); $p_5$ evicts $p_4$ (farthest in Pass 3), $p_6 \dots p_{11}$ evict $p_5 \dots p_{10}$ ($7$ faults), and **$p_{12}$ hits** ($1$ hit!), ending with $\{p_1, p_2, p_3, p_{11}, p_{12}\}$.
   - **Pass 3:** $p_1, p_2, p_3$ hit ($3$ hits); $p_4 \dots p_{10}$ replace $p_1 \dots p_7$ (already finished in the final pass!) ($7$ faults), leaving $\{p_{11}, p_{12}, p_8, p_9, p_{10}\}$, so **$p_{11}$ and $p_{12}$ both hit**!
   - Total $F_{\text{OPT}} = 12 + 7 + 7 = \mathbf{26}$.

Hence $(F_{\text{FIFO}}, F_{\text{LIFO}}, F_{\text{OPT}}) = (36, 28, 26)$ (**C**).

- **Why (A) is wrong:** Assumes OPT cannot improve on LIFO across multiple forward passes.
- **Why (B) is wrong:** Miscounts hits in LIFO Pass 2/3 as $3$ instead of $4$.
- **Why (D) is wrong:** Undercounts LIFO and OPT faults by assuming $5$ pages stay pinned per pass.

## Q15
type: MSQ
marks: 2
subject: os
topic: virtual-memory
answer: A, B, C
difficulty: hard
pyq: 2017s1-40

Which of the following statements regarding **page-replacement algorithms**, **Belady's anomaly**, and the **stack inclusion property** is/are **TRUE**?

(A) Any replacement algorithm satisfying the stack inclusion property $M(t, m) \subseteq M(t, m + 1)$ for all reference strings and times $t$ is immune to Belady's anomaly.
(B) **Second-Chance (Clock)** page replacement can exhibit Belady's anomaly, whereas **LRU** and **OPT** never exhibit Belady's anomaly.
(C) There exist page reference strings and frame counts for which **FIFO** incurs strictly fewer page faults than **LRU**.
(D) **Random** page replacement satisfies the stack inclusion property because the victim choice does not depend on past reference timestamps.

### Solution
- **(A) TRUE:** Inclusion $M(t, m) \subseteq M(t, m+1)$ implies every hit with $m$ frames is also a hit with $m + 1$ frames, so page faults are monotonically non-increasing in $m$.
- **(B) TRUE:** LRU and OPT are stack algorithms (never suffer Belady's anomaly), whereas Second-Chance/Clock is a modified FIFO that violates inclusion (e.g., on `1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5`, Clock incurs $9$ faults with $m = 3$ vs. $10$ faults with $m = 4$).
- **(C) TRUE:** On strings such as `1, 2, 3, 2, 4, 1, 5, 2, 1, 3, 4, 2` with $m = 3$ frames, FIFO incurs $9$ faults while LRU incurs $10$ faults.
- **(D) FALSE:** Random replacement violates the stack inclusion property and can exhibit Belady's anomaly.

## Q16
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 95
difficulty: medium

Consider a paging system with a **3-level page table** stored in main memory and a **serial** Translation Lookaside Buffer (TLB) (the TLB is searched first; on a TLB miss, the 3-level page table is walked sequentially in RAM).
- TLB lookup time $= 15\text{ ns}$
- Main memory access time $= 100\text{ ns}$

Assume there is no data cache and **no page faults** occur. To keep the **Effective Memory Access Time (EMAT)** at most **$130\text{ ns}$**, what is the **minimum required TLB hit ratio** (in **%**)?

### Solution
Let $h \in [0, 1]$ be the TLB hit ratio:
- **TLB hit time:** $15 + 100 = 115\text{ ns}$.
- **TLB miss time:** $15\text{ (TLB)} + 3 \times 100\text{ (3-level walk)} + 100\text{ (data)} = 415\text{ ns}$.

Require $\text{EMAT} \le 130$:
$$115h + 415(1 - h) \le 130$$
$$415 - 300h \le 130 \implies 300h \ge 285 \implies h \ge \frac{285}{300} = 0.95 = \mathbf{95\%}.$$

## Q17
type: MCQ
marks: 2
subject: os
topic: virtual-memory
answer: D
difficulty: hard
pyq: 2019-33

A **word-addressable** computer (`1 word = 8 bytes`) supports $48$-bit virtual addresses ($2^{48}$ words), $40$-bit physical addresses ($2^{40}$ words), and **$16\text{ KB}$** pages. Its TLB has **$256$ valid entries** organized as **8-way set associative** (assume no ASID field).

What is the ordered pair $(\text{TLB tag width in bits},\; \text{Maximum number of distinct virtual addresses translatable without a TLB miss})$?

(A) $(32\text{ bits},\; 256 \times 2^{10})$
(B) $(29\text{ bits},\; 512 \times 2^{10})$
(C) $(32\text{ bits},\; 4 \times 2^{20})$
(D) $(32\text{ bits},\; 512 \times 2^{10})$

### Solution
1. **Offset and VPN bits (word-addressable!):**
   - $\text{Words per page} = \frac{16\text{ KB}}{8\text{ bytes/word}} = \frac{2^{14}}{2^3} = 2^{11}\text{ words} \implies 11\text{ offset bits}$.
   - $\text{VPN width} = 48 - 11 = 37\text{ bits}$.
2. **TLB tag width:**
   - Number of sets $= \frac{256}{8} = 32 = 2^5 \implies 5\text{ set-index bits}$.
   - $\text{TLB tag width} = 37 - 5 = \mathbf{32\text{ bits}}$.
3. **Maximum distinct virtual word addresses covered by $256$ TLB entries:**
   - Each valid TLB entry translates $1$ page $= 2^{11}$ distinct virtual word addresses.
   - Across $256 = 2^8$ valid entries:
     $$2^8 \times 2^{11} = 2^{19} = \mathbf{512 \times 2^{10}}\text{ distinct virtual addresses}.$$

- **Why (A) is wrong:** Uses $10$ offset bits ($2^{10}$ words/page) instead of $11$ offset bits.
- **Why (B) is wrong:** Subtracts $8$ bits (associativity $2^3$) instead of $5$ set-index bits from the $37$-bit VPN.
- **Why (C) is wrong:** Multiplies $256 \times 16\text{ KB} = 4\text{ MB}$ in **bytes** rather than counting distinct word addresses in a word-addressable machine.

## Q18
type: MCQ
marks: 1
subject: os
topic: virtual-memory
answer: D
difficulty: easy

Which one of the following statements about **TLB management during context switches** is **FALSE**?

(A) On a process switch without ASID support, the TLB must be flushed (invalidated) so the incoming process cannot match stale virtual-to-physical translations left by the outgoing process.
(B) Adding an Address Space Identifier (ASID) tag to each TLB entry lets translations from multiple processes coexist in the TLB across process switches without flushing.
(C) Switching between two kernel-level threads of the **same** process does not require flushing the TLB because both threads share the same page tables and address space.
(D) On a process switch without ASIDs, the OS must save every valid TLB entry into the outgoing process's PCB and restore them on resume so the TLB never starts cold.

### Solution
- **(A) TRUE:** Two processes can use the same VPNs for completely different physical frames, so without ASIDs the TLB must be invalidated on a process switch.
- **(B) TRUE:** Hardware compares both VPN and current ASID on TLB lookup, isolating entries across processes.
- **(C) TRUE:** Threads of the same process share one virtual address space, keeping existing TLB entries valid.
- **(D) FALSE:** Hardware TLBs are **not** saved into and restored from the PCB on a context switch; entries are simply invalidated (or retained via ASIDs) and refilled lazily on demand.

## Q19
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 15
difficulty: medium

Three active processes $P_1, P_2, P_3$ share a system under Denning's **Working Set** model with window size **$\Delta = 5$**. At time $t$, the recent page reference sequences of the three processes (ordered from oldest to most recent) are:
- $P_1$: `4, 1, 2, 3, 1, 2, 4, 5`
- $P_2$: `7, 8, 9, 7, 8, 10, 9, 7`
- $P_3$: `11, 12, 13, 14, 11, 12, 15, 14`

In addition to user frames, **$2$ physical frames** are permanently locked by the OS kernel. What is the **minimum total number of physical frames** required in RAM so that all three processes can run concurrently without thrashing?

### Solution
Count the distinct pages in the last $\Delta = 5$ references of each process:
1. **$P_1$** (last $5$: `3, 1, 2, 4, 5`) $\implies WSS_1 = |\{1, 2, 3, 4, 5\}| = \mathbf{5}$.
2. **$P_2$** (last $5$: `7, 8, 10, 9, 7`) $\implies WSS_2 = |\{7, 8, 9, 10\}| = \mathbf{4}$.
3. **$P_3$** (last $5$: `14, 11, 12, 15, 14`) $\implies WSS_3 = |\{11, 12, 14, 15\}| = \mathbf{4}$.

Total user frame demand $= D = 5 + 4 + 4 = 13$ frames. Including the $2$ kernel-locked frames:
$$\text{Minimum total physical frames} = 13 + 2 = \mathbf{15}.$$

## Q20
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 60
difficulty: hard
pyq: 2023-47

An integer array `int arr[2048]` (`sizeof(int) = 4` bytes) is aligned to a virtual page boundary on a demand-paged system whose page size is **$256$ bytes**. A user process receives **$4$ physical frames** (initially empty) managed by **Least Recently Used (LRU)** replacement, while loop counters, `acc`, and program code reside in pinned/register storage that never causes page faults.

During execution, the process runs the following symmetric accumulation loop (evaluating `arr[i]` before `arr[2047 - i]` on every iteration):

```c
long acc = 0;
for (int i = 0; i < 2048; i++) {
    acc += arr[i] + arr[2047 - i];
}
```

How many **page faults** occur while executing this loop?

### Solution
1. **Map array elements to virtual pages:**
   - Each page holds $\frac{256}{4} = 64$ integers, so `arr[0..2047]` spans $\frac{2048}{64} = 32$ pages ($P_0 \dots P_{31}$), where `arr[idx]` lies in page $P_{\lfloor \text{idx}/64 \rfloor}$.
2. **Group iterations into $64$-element page blocks ($k = 0 \dots 31$):**
   - For $i \in [64k, 64k + 63]$, `arr[i]` lies in $P_k$ and `arr[2047 - i]` lies in $P_{31 - k}$. Each block alternates $64$ times between the same pair $(P_k, P_{31 - k})$.
   - **First half ($k = 0 \dots 15$):** Touches $16$ disjoint page pairs $(P_0, P_{31}), (P_1, P_{30}), \dots, (P_{15}, P_{16}) \implies 16 \times 2 = \mathbf{32}$ page faults.
     At the end of $k = 15$, the $4$ LRU frames hold the two most recent pairs: **$\{P_{14}, P_{17}, P_{15}, P_{16}\}$**.
   - **Midpoint reuse ($k = 16, 17$):**
     - $k = 16$ accesses $(P_{16}, P_{15})$ — **both hit** in the $4$ LRU frames!
     - $k = 17$ accesses $(P_{17}, P_{14})$ — **both hit** in the $4$ LRU frames!
   - **Remaining blocks ($k = 18 \dots 31$, $14$ pairs):**
     Accesses $(P_{18}, P_{13}) \dots (P_{31}, P_0)$, all previously evicted $\implies 14 \times 2 = \mathbf{28}$ page faults.

$$\text{Total page faults} = 32 + 0 + 28 = \mathbf{60}.$$
