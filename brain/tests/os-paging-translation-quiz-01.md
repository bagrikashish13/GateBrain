---
title: OS · Paging Address Translation Quiz 01
duration: 18
created: 2026-12-20
description: 6 GATE-calibrated questions (2×1-mark + 4×2-mark = 10 marks; 2 MCQ, 1 MSQ, 3 NAT) focused on paging logical-to-physical address translation, non-nibble page splits, and PTE/page-table sizing.
---

## Q1
type: NAT
marks: 1
subject: os
topic: memory-management
answer: 26852
difficulty: easy

A CPU with a $64\text{ KB}$ logical address space and $128\text{ KB}$ byte-addressable RAM divides memory into **$512$-byte** pages. Part of a process's page table is shown below (entries in hexadecimal):

| Virtual Page Number (VPN) | Physical Frame Number (PFN) | Valid |
| :--- | :--- | :--- |
| `0x18` | `0x52` | `1` |
| `0x19` | `0x34` | `1` |
| `0x1A` | `0x71` | `0` |
| `0x32` | `0x1B` | `1` |

When the process reads the byte at logical address `0x32E4`, what **decimal physical address** does the MMU generate?

### Solution
1. Logical address width $= \log_2(64\text{ KB}) = 16\text{ bits}$. Page size $= 512\text{ B} = 2^9\text{ B} \implies 9\text{ offset bits}$ and $16 - 9 = 7\text{ VPN bits}$.
2. Apply the hex split shortcut to `0x32E4`:
   - Last `2` hex digits (`E4`) give $8$ offset bits; take $9 - 8 = 1$ more bit from `2`.
   - `2` in binary is `0010`, split as `001 | 0` (left `3` bits to VPN, right `1` bit to offset).
   - **VPN:** `3` (`0011`) + `001` = `0011001` $= \text{0x19}$ (note `0x32` is a nibble-boundary decoy!).
   - **Offset:** `0` + `E4` $= \text{0x0E4} = 14 \times 16 + 4 = 228$.
3. `VPN = 0x19` is valid (`1`) and maps to `PFN = 0x34` $= 3 \times 16 + 4 = 52$.
4. $\text{Physical Address} = (52 \times 512) + 228 = 26624 + 228 = \mathbf{26852}$.

## Q2
type: MCQ
marks: 1
subject: os
topic: memory-management
answer: C
difficulty: easy

A byte-addressable paging system uses $20$-bit logical addresses, $20$-bit physical addresses, and $8\text{ KB}$ ($8192$-byte) pages. A process's page table currently contains these mappings (all in hexadecimal):

- Page `0x2A` $\to$ Frame `0x4C`
- Page `0x2B` $\to$ Frame `0x4D`
- Page `0x56` $\to$ Frame `0x27`
- Page `0x57` $\to$ Frame `0x26`

Suppose the CPU accesses **physical address `0x4D3A8`**, and only one virtual page maps to that physical frame. Which one of the following is the corresponding **logical address**?

(A) `0x2B3A8`
(B) `0x573A8`
(C) `0xAF3A8`
(D) `0xAE3A8`

### Solution
1. Page size $= 8\text{ KB} = 2^{13}\text{ B} \implies 13\text{ offset bits}$ and $20 - 13 = 7\text{ frame/page bits}$.
2. Split physical address `0x4D3A8` into $7$ frame bits and $13$ offset bits:
   - Last `3` hex digits (`3A8`) give $12$ offset bits; we need $13 - 12 = 1$ more bit from `D`.
   - `D` ($13$) $= \text{1101}$, split as `110 | 1`.
   - **PFN:** `4` (`0100`) + `110` = `0100110` $= \text{0x26}$.
   - **Offset:** `1` + `3A8` = `1001110101000` ($13$ bits).
3. From the page table, Frame `0x26` belongs to **Page `0x57`** (`1010111` in $7$-bit binary).
4. Reassemble `[7-bit VPN | 13-bit Offset]`:
   `1010111` + `1` + `0011 1010 1000` = `1010 1111 0011 1010 1000` = **`0xAF3A8`**.

- **Why (A) is wrong:** Splits on hex nibble boundaries (`0x4D` instead of `0x26`), picking Page `0x2B`.
- **Why (B) is wrong:** Pastes `0x57` into the top two hex nibbles without shifting for the $13$-bit offset.
- **Why (D) is wrong:** Drops the $13$th offset bit `1` from `D` (`110 | 1`).

## Q3
type: MSQ
marks: 2
subject: os
topic: memory-management
answer: A, B, D
difficulty: medium

Which of the following statements regarding single-level paging and logical-to-physical address translation is/are **TRUE**?

(A) In a single-level page table indexed by the Virtual Page Number (VPN), the VPN itself is not stored inside each Page Table Entry (PTE) because the entry's index implicitly identifies the VPN.
(B) For a given page size of $P$ bytes, a **word-addressable** machine with $W$-byte words uses $\log_2(P / W)$ offset bits in a logical address, whereas a byte-addressable machine uses $\log_2(P)$ offset bits.
(C) If a process's virtual address space consists of $64$ pages and physical RAM has $256$ page frames, the single-level page table of that process must contain $256$ entries.
(D) If the OS relocates a resident virtual page from physical frame `12` to physical frame `45` and updates its PTE accordingly, the upper (PFN) bits of translated physical addresses change while the lower (offset) bits remain unchanged.

### Solution
- **(A) TRUE:** A conventional page table is an array indexed by VPN, so storing the VPN inside each entry is redundant.
- **(B) TRUE:** Offset addresses one unit (word or byte) within a page; there are $P / W$ words per page in a word-addressable system vs. $P$ bytes per page in a byte-addressable system.
- **(C) FALSE:** A per-process single-level page table has one entry per **virtual page** (`64` entries), not one per physical frame (`256`).
- **(D) TRUE:** Paging replaces only the VPN bits with PFN bits; the page offset passes straight through unmodified.

## Q4
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 35
difficulty: hard
pyq: 2015s2-47

A byte-addressable computer system implements $16\text{ KB}$ pages and a $32$-bit physical address space. Each Page Table Entry (PTE) holds the physical frame number along with $1$ valid bit, $1$ dirty bit, $1$ reference bit, and $2$ protection bits, padded up to the **minimum whole number of bytes** (not necessarily a power of $2$).

If the single-level page table of a process occupies **exactly $6\text{ MB}$**, what is the length (in **bits**) of the virtual address supported by this system?

### Solution
1. Page size $= 16\text{ KB} = 2^{14}\text{ B} \implies 14\text{ offset bits}$.
2. $\text{PFN width} = 32 - 14 = 18\text{ bits}$.
3. Total bits per PTE $= 18\text{ (PFN)} + (1 + 1 + 1 + 2)\text{ (control)} = 23\text{ bits}$.
4. Padded to the minimum whole number of bytes: $\lceil 23 / 8 \rceil = \mathbf{3\text{ bytes}}$.
5. Number of entries in the $6\text{ MB}$ page table:
   $$\frac{6\text{ MB}}{3\text{ bytes}} = \frac{6 \times 2^{20}}{3} = 2^{21}\text{ entries} \implies 21\text{ VPN bits}.$$
6. $\text{Virtual address length} = 21 + 14 = \mathbf{35\text{ bits}}$.

## Q5
type: MCQ
marks: 2
subject: os
topic: memory-management
answer: A
difficulty: medium

A byte-addressable paging system uses $2\text{ KB}$ ($2048$-byte) pages. During execution of a process, logical address `0x1B40` translates to physical address `0x9340`. Which one of the following logical addresses is **guaranteed** to lie in the **same virtual page** as `0x1B40`, paired with its exact translated physical address?

(A) `0x1E20` $\to$ `0x9620`
(B) `0x1720` $\to$ `0x8F20`
(C) `0x1E20` $\to$ `0x9E20`
(D) `0x2140` $\to$ `0x9940`

### Solution
1. Page size $= 2\text{ KB} = 2^{11}\text{ B} = \text{0x800}$.
2. Split `0x1B40` ($11$ offset bits: `B = 1011` $\to$ `1 | 011`):
   - $\text{VPN} = \text{00011} = 3$.
   - $\text{Offset} = \text{0x340}$.
   - Similarly, `0x9340` gives $\text{PFN} = \text{10010} = \text{0x12}$ (frame starts at `0x12 << 11 = 0x9000`).
3. Virtual page `3` spans logical addresses `[3 × 0x800, 4 × 0x800 - 1] = [0x1800, 0x1FFF]`, mapping to physical range `[0x9000, 0x97FF]`:
   - `0x1E20` lies inside `[0x1800, 0x1FFF]`, with offset `0x1E20 - 0x1800 = 0x620`.
   - Its physical address is `0x9000 + 0x620` = **`0x9620`**.

- **Why (B) is wrong:** `0x1720` is in virtual page `2` (`[0x1000, 0x17FF]`), which can map to any arbitrary physical frame, not necessarily `0x11`.
- **Why (C) is wrong:** Treats the page size as `4 KB` (`0x1000`–`0x1FFF`), wrongly preserving the `0x800` bit in the physical address (`0x9E20`).
- **Why (D) is wrong:** `0x2140` is in virtual page `4` (`[0x2000, 0x27FF]`).

## Q6
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 3
difficulty: hard
pyq: 2016s1-47

A **word-addressable** CPU (`1 word = 2 bytes`) has a $32$-bit logical address space (so $2^{32}$ words), a $30$-bit physical address space ($2^{30}$ words), and a page size of $8\text{ KB}$ ($8192$ bytes). Each Page Table Entry (PTE) stores the Physical Frame Number (PFN), $1$ valid bit, $1$ dirty bit, and $2$ protection bits, padded up to the **minimum whole number of bytes** (not necessarily a power of $2$).

What is the size (in **MB**) of a single-level page table for one process?

### Solution
1. Convert page size to words:
   $$\text{Words per page} = \frac{8192\text{ bytes}}{2\text{ bytes/word}} = 4096 = 2^{12}\text{ words} \implies 12\text{ offset bits}.$$
2. $\text{VPN bits} = 32 - 12 = 20 \implies 2^{20}$ pages (entries) in the page table.
3. $\text{PFN bits} = 30 - 12 = 18\text{ bits}$.
4. PTE width $= 18\text{ (PFN)} + 4\text{ (control)} = 22\text{ bits} \implies \lceil 22 / 8 \rceil = \mathbf{3\text{ bytes/PTE}}$.
5. $\text{Page table size} = 2^{20} \times 3\text{ bytes} = \mathbf{3\text{ MB}}$.
