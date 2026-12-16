# Segmented Paging

## TL;DR
Each logical **segment** is divided into fixed-size **pages** placed into any free physical frames. A virtual address splits as `(segment s | page p | offset d)`: translation reads the Segment Table (`PT_base, limit, protection`), then that segment's Page Table (`frame f`), then RAM (`(f, d)`). Eliminates external fragmentation across segments; only each segment's last page can have internal fragmentation.

## Core idea
- **Address split `(s, p, d)`:**
  - `s` bits $\implies$ max $2^{|s|}$ segments.
  - `p` bits $\implies$ max $2^{|p|}$ pages per segment.
  - `d` bits $\implies$ page size $2^{|d|}$ bytes.
  - Max segment size $= 2^{|p|+|d|}$ bytes.
- **Translation (no TLB):**
  1. Access Segment Table in RAM (via STBR + `s`) $\to$ get `PT_base`, `limit` (in pages), protection; check `p < limit`.
  2. Access that segment's Page Table in RAM (`PT_base + p`) $\to$ get frame `f`.
  3. Access data at `(f, d)` in RAM.
  $\implies$ **2 translation accesses + 1 data access** on a TLB miss; with a TLB caching `(s, p) → f`, a TLB hit needs only **1 data access** in RAM.
- **Fragmentation:**
  - **No external fragmentation** in RAM (fixed-size frames).
  - **Internal fragmentation** only in the last page of each segment.

## Where I got confused → what made it click
- **Had not covered segmented paging before (`os-mock-01` Q16):**
  - *Confusion:* Guessed `(A, C)` and missed `(B)` because I wasn't sure how segments and pages interact for fragmentation and table size.
  - *The click:* Think "segmentation on top, paging underneath." Because segments live in fixed-size pages, RAM has no external fragmentation across segments; and because the STE stores `limit` in pages, a $1$-page segment only needs $1$ PTE, not $2^{|p|}$ PTEs.
- **Page-table size vs data-page size (Practice):**
  - *Confusion:* Multiplied $9 \text{ pages} \times 4\text{ KB} = 36\text{ KB}$ when asked for page-table memory.
  - *The click:* **Data pages** are $4\text{ KB}$ each ($9 \times 4\text{ KB} = 36\text{ KB}$), whereas **Page Table Entries (PTEs)** are only a few bytes each ($9 \times 4\text{ B} = 36\text{ B}$).

## GATE traps
- **TLB miss cost in segmented paging:** On a TLB miss, there are **2** RAM lookups (Segment Table + Page Table) *before* the data access—not 1.
- **Page-table allocation:** A small segment does **not** allocate $2^{|p|}$ entries; `limit` bounds-checks `p` first, so only $\lceil \text{segment size} / \text{page size} \rceil$ PTEs are needed.
- **Units trap:** Check whether a question asks for total memory of **page tables** ($\text{PTEs} \times \text{PTE size}$) or **data frames** ($\text{pages} \times \text{page size}$).

## Example
**`os-mock-01` Q16:** $32$-bit VA `(s: 6, p: 10, d: 16)`, no TLB.
- Page size $= 2^{16} = 64\text{ KB}$; max segment size $= 2^{10+16} = 64\text{ MB}$.
- No external fragmentation across segments; internal fragmentation possible in each segment's last page.
- No TLB $\implies 2$ RAM accesses for translation (ST + PT) $+ 1$ for data.
- $1$-page segment $\implies$ only $1$ PTE needed (not $2^{10}$).
