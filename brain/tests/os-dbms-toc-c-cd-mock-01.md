---
title: OS + DBMS + TOC + C + CD · GATE Pattern Mock 01
duration: 150
created: 2026-12-22
description: 55 GATE-pattern technical questions (25×1-mark + 30×2-mark = 85 marks; 27 MCQ, 9 MSQ, 19 NAT; 16 easy, 27 medium, 12 hard) across Operating Systems, DBMS (no Queries), Theory of Computation, C Programming, and Compiler Design (up to Parsers only).
---

## Q1
type: MCQ
marks: 1
subject: os
topic: processes-threads
answer: C
difficulty: easy

In a POSIX-compliant operating system, which one of the following statements about process creation (`fork()`), program loading (`exec()`), and process termination is **TRUE**?

(A) A successful call to `exec()` creates a brand-new child process with a new PID while keeping the parent's original address space intact.
(B) An **orphan** process is a child process that has already terminated via `exit()`, yet still retains an entry in the OS process table because its parent has not called `wait()`.
(C) A successful `exec()` replaces the calling process's code, data, heap, and stack with those of the new program while retaining the same PID.
(D) When a parent process terminates before its child without calling `wait()`, the child process is immediately killed by the kernel as a zombie.

### Solution
- **(C) TRUE:** `exec()` overlays the current process image with a new program inside the **same** process (preserving its PID and open file descriptors unless `FD_CLOEXEC` is set).
- **(A) FALSE:** `fork()` creates a new child process with a new PID; `exec()` does not create a new process.
- **(B) FALSE:** A terminated child whose parent has not yet reaped its exit status via `wait()` is a **zombie**, not an orphan.
- **(D) FALSE:** A child whose parent terminates first becomes an **orphan** and is re-parented to `init` (PID 1 / subreaper), which continues running and later reaps it.

## Q2
type: MSQ
marks: 1
subject: os
topic: file-systems-io
answer: A, B, D
difficulty: easy

Which of the following statements regarding disk **file allocation methods** is/are **TRUE**?

(A) Contiguous allocation provides fast sequential and direct (random) block access, but suffers from external fragmentation and makes growing a file dynamically difficult.
(B) Pure linked allocation eliminates external fragmentation, but does not support efficient random access because reaching the $k$-th block requires following $k$ pointers sequentially across disk blocks.
(C) In a File Allocation Table (FAT) system with $N$ disk blocks, the FAT must store one entry per file rather than one entry per disk block.
(D) Indexed allocation supports direct access to any block of a file without external fragmentation, at the cost of storing one or more index blocks per file.

### Solution
- **(A) TRUE:** Contiguous allocation maps a file to consecutive blocks (minimal seek for sequential, $O(1)$ offset calculation for direct access), but causes external fragmentation and blocks dynamic growth when adjacent blocks are occupied.
- **(B) TRUE:** Pure linked allocation places the next-block pointer inside each data block; any free block can be used (no external fragmentation), but random access takes $O(k)$ disk reads.
- **(C) FALSE:** FAT maintains a table with **one entry per disk block** (chaining the blocks of every file in that table), not one entry per file.
- **(D) TRUE:** Indexed allocation collects all data block pointers into an index block (or multilevel/linked index blocks), enabling direct access without external fragmentation.

## Q3
type: NAT
marks: 1
subject: os
topic: file-systems-io
answer: 321
difficulty: easy

A magnetic disk drive has $200$ cylinders numbered `0` through `199`. The read/write head is currently positioned at cylinder **`63`**, and the pending disk I/O queue contains requests for cylinders:

`49, 14, 82, 115, 160, 185`

Under the **Shortest Seek Time First (SSTF)** disk scheduling algorithm, what is the **total head movement** (in cylinders) needed to satisfy all six requests?

### Solution
Start at cylinder `63` and repeatedly pick the closest unserviced cylinder:
1. From `63`: $|63 - 49| = 14 < |63 - 82| = 19 \implies$ move to **`49`** ($+14$).
2. From `49`: $|49 - 82| = 33 < |49 - 14| = 35 \implies$ move to **`82`** ($+33$).
3. From `82`: move to **`115`** ($+33$).
4. From `115`: move to **`160`** ($+45$).
5. From `160`: move to **`185`** ($+25$).
6. From `185`: move to **`14`** ($+171$).

$$\text{Total head movement} = 14 + 33 + 33 + 45 + 25 + 171 = \mathbf{321}.$$

## Q4
type: MCQ
marks: 1
subject: os
topic: deadlock
answer: B
difficulty: medium

Which one of the following statements about **deadlock prevention** and **deadlock avoidance** is **FALSE**?

(A) Enforcing a strict global numbering on all resource types and requiring every process to request resources only in strictly increasing numerical order prevents deadlock by breaking the **circular wait** condition.
(B) Requiring every process to request and acquire all of its required resources before beginning execution breaks the **mutual exclusion** condition.
(C) If a process holding resources requests another resource that is unavailable and must immediately release all currently held resources, the **no-preemption** (or hold-and-wait) condition is broken, preventing deadlock.
(D) In Banker's algorithm, an **unsafe** state is not necessarily deadlocked, because processes might still release resources without requesting up to their declared maximum claims.

### Solution
- **(A) TRUE:** Strict resource ordering makes a cycle of resource requests impossible, breaking **circular wait**.
- **(B) FALSE:** Acquiring all resources upfront (all-or-nothing before execution) breaks **hold and wait**, **not** mutual exclusion (non-shareable resources like printers or mutexes remain mutually exclusive).
- **(C) TRUE:** Forcing release of held resources upon blocking removes the no-preemption / hold-and-wait deadlock path.
- **(D) TRUE:** An unsafe state only means there exists at least one worst-case future request pattern that *could* lead to deadlock; if processes request fewer resources than their `Max`, the system can finish without deadlock.

## Q5
type: MCQ
marks: 1
subject: os
topic: cpu-scheduling
answer: B
difficulty: medium

Four processes arrive on a single-core CPU as shown below (ignore context-switch overhead; ties in burst/remaining time favor earlier arrival):

| Process | Arrival Time (ms) | CPU Burst (ms) |
| :--- | :--- | :--- |
| $P_1$ | $0$ | $7$ |
| $P_2$ | $2$ | $4$ |
| $P_3$ | $4$ | $1$ |
| $P_4$ | $5$ | $4$ |

Let $W_{\text{SJF}}$ and $W_{\text{SRTF}}$ be the average waiting times (in ms) under **non-preemptive SJF** and **preemptive SRTF**, respectively. What is the ordered pair $(W_{\text{SJF}},\; W_{\text{SRTF}})$?

(A) $(4.00,\; 3.50)$
(B) $(4.00,\; 3.00)$
(C) $(3.50,\; 3.00)$
(D) $(4.25,\; 3.25)$

### Solution
1. **Non-preemptive SJF:**
   - $t = 0$: only $P_1$ is ready $\to P_1$ runs $[0, 7]$ ($\text{WT}_1 = 0$).
   - $t = 7$: $P_2(4), P_3(1), P_4(4)$ are ready $\to P_3$ runs $[7, 8]$ ($\text{WT}_3 = 7 - 4 = 3$).
   - $t = 8$: tie between $P_2(4, \text{AT}=2)$ and $P_4(4, \text{AT}=5)$ goes to $P_2$ $\to P_2$ runs $[8, 12]$ ($\text{WT}_2 = 8 - 2 = 6$).
   - $t = 12$: $P_4$ runs $[12, 16]$ ($\text{WT}_4 = 12 - 5 = 7$).
   - $W_{\text{SJF}} = \frac{0 + 3 + 6 + 7}{4} = \frac{16}{4} = \mathbf{4.00\text{ ms}}$.
2. **Preemptive SRTF:**
   - $[0, 2]$: $P_1$ runs ($5$ left). At $t=2$, $P_2(4) < 5$ preempts.
   - $[2, 4]$: $P_2$ runs ($2$ left). At $t=4$, $P_3(1) < 2$ preempts.
   - $[4, 5]$: $P_3$ finishes at $5$ ($\text{WT}_3 = 0$).
   - $[5, 7]$: ready are $P_2(2), P_4(4), P_1(5) \to P_2$ finishes at $7$ ($\text{WT}_2 = 7 - 2 - 4 = 1$).
   - $[7, 11]$: $P_4(4)$ finishes at $11$ ($\text{WT}_4 = 11 - 5 - 4 = 2$).
   - $[11, 16]$: $P_1(5)$ finishes at $16$ ($\text{WT}_1 = 16 - 0 - 7 = 9$).
   - $W_{\text{SRTF}} = \frac{0 + 1 + 2 + 9}{4} = \frac{12}{4} = \mathbf{3.00\text{ ms}}$.

Hence **(B)** is correct.

## Q6
type: MCQ
marks: 2
subject: os
topic: memory-management
answer: C
difficulty: medium

A byte-addressable CPU supports a **$44$-bit** virtual address space, a **$40$-bit** physical address space, **$16\text{ KB}$** pages, and **$8$-byte** Page Table Entries (PTEs). A multilevel hierarchical paging scheme is designed such that every page-table node at every level fits inside **at most one physical frame** ($16\text{ KB}$).

What is the **minimum number of page-table levels** required, and how many **index bits** does the **outermost (root) page-table level** use (assuming inner levels are packed maximally)?

(A) $3$ levels, $10$ root index bits
(B) $2$ levels, $19$ root index bits
(C) $3$ levels, $8$ root index bits
(D) $4$ levels, $3$ root index bits

### Solution
1. **Offset and VPN bits:**
   - Page size $= 16\text{ KB} = 2^{14}\text{ B} \implies 14\text{ offset bits}$.
   - $\text{VPN} = 44 - 14 = 30\text{ bits}$.
2. **Maximum entries (index bits) per single-frame table:**
   - Entries per table $= \frac{16\text{ KB}}{8\text{ B}} = \frac{2^{14}}{2^3} = 2^{11} \implies 11\text{ index bits per full level}$.
3. **Minimum number of levels and root index width:**
   - Levels required $= \left\lceil \frac{30}{11} \right\rceil = \mathbf{3\text{ levels}}$.
   - Packing $11$ bits in Level 3 (leaf) and $11$ bits in Level 2 leaves:
     $$30 - (11 + 11) = \mathbf{8\text{ root index bits}}.$$

- **Why (A) is wrong:** Uses $4$-byte PTEs or miscalculates $30 - 20 = 10$.
- **Why (B) is wrong:** $2$ levels can cover at most $2 \times 11 = 22 < 30$ VPN bits.
- **Why (D) is wrong:** Uses $4$ levels instead of the minimum $3$ levels.

## Q7
type: MSQ
marks: 2
subject: os
topic: file-systems-io
answer: A, C, D
difficulty: medium

In a standard Unix-like file system (such as ext4), suppose an existing regular file `/dir1/alpha` has inode number `4021`. A user creates a **hard link** `/dir2/beta` pointing to `/dir1/alpha`, and a **symbolic (soft) link** `/dir2/gamma` pointing to `/dir1/alpha`. Which of the following statements is/are **TRUE**?

(A) The directory entry `/dir2/beta` maps directly to inode `4021`, incrementing that inode's link count, whereas `/dir2/gamma` allocates its own distinct inode storing the pathname string `"/dir1/alpha"`.
(B) If `/dir1/alpha` is subsequently deleted using `unlink("/dir1/alpha")`, the data blocks of the file are immediately freed and reading via `/dir2/beta` fails.
(C) After `unlink("/dir1/alpha")`, reading via `/dir2/gamma` fails with a broken/dangling symbolic link error, while reading via `/dir2/beta` still succeeds and accesses the original file data.
(D) Standard Unix systems disallow creating hard links across different mounted file systems (partitions), whereas symbolic links can point across different mounted file systems.

### Solution
- **(A) TRUE:** A hard link adds another directory entry referencing the same inode (`4021`) and increments `i_nlink`; a symbolic link is a separate file with its own inode whose content is the target path string.
- **(B) FALSE:** `unlink()` decrements the inode's link count. The inode and its data blocks are freed **only** when both `i_nlink == 0` **and** no process holds an open file descriptor to it. Since `/dir2/beta` still references inode `4021` (`i_nlink >= 1`), data blocks remain intact and `/dir2/beta` works.
- **(C) TRUE:** Removing `/dir1/alpha` leaves the path-based symlink `/dir2/gamma` dangling, while the inode-based hard link `/dir2/beta` continues to work normally.
- **(D) TRUE:** Inode numbers are unique only within a single file system, so hard links cannot span file systems, whereas path-based symlinks can.

## Q8
type: NAT
marks: 2
subject: os
topic: concurrency-synchronization
answer: 18
difficulty: hard
pyq: 2023-28

Consider a shared integer variable `X` initialized to **`10`**, and a semaphore `S`. Five concurrent threads execute:
- **Two** threads each execute `add2()` once, and
- **Three** threads each execute `sub1()` once:

```c
void add2(void) {
    wait(S);
    X = X + 2;    // non-atomic: load X, add 2, store X
    signal(S);
}

void sub1(void) {
    wait(S);
    X = X - 1;    // non-atomic: load X, sub 1, store X
    signal(S);
}
```

Each update (`X = X + 2` or `X = X - 1`) executes as three separate atomic machine steps: `load X into register`, `compute`, and `store register to X`.

Consider two configurations:
1. $S$ is initialized to **`1`** (strict mutual exclusion). Let $V_1$ be the **minimum possible** final value of `X` after all $5$ threads finish.
2. $S$ is initialized to **`2`**. Let $V_2$ be the **minimum possible** final value of `X` after all $5$ threads finish.

What is the value of $V_1 + V_2$?

### Solution
1. **When $S = 1$ ($V_1 = 11$):**
   - Only one thread can be inside `wait(S) .. signal(S)` at any time, so all $5$ updates serialize cleanly:
     $$V_1 = 10 + 2(2) - 3(1) = \mathbf{11}.$$
2. **When $S = 2$ ($V_2 = 7$):**
   - Up to $2$ threads can be inside the critical region simultaneously. To minimize `X`, we want a `sub1()` thread to overwrite last with the **lowest possible** loaded value:
     1. Thread $D_1$ (`sub1`) calls `wait(S)` ($S: 2 \to 1$) and pauses **before** loading `X`.
     2. Thread $D_2$ (`sub1`) runs completely ($S: 1 \to 0 \to 1$): `X` becomes $10 - 1 = 9$.
     3. Thread $D_3$ (`sub1`) runs completely ($S: 1 \to 0 \to 1$): `X` becomes $9 - 1 = 8$.
     4. Now $D_1$ loads `X = 8`, computes $8 - 1 = 7$, and stalls before storing!
     5. Both `add2()` threads take turns using the remaining permit ($S: 1 \to 0 \to 1$), raising `X` to $12$.
     6. Finally $D_1$ stores **`7`** into `X` and calls `signal(S)`.
   - Can `X` go lower than `7`? Every `sub1()` subtracts at most $1$ from whatever it loads; before $D_1$ loads, at most two other `sub1()` threads can have reduced `X` (from $10$ down to $8$), so $8 - 1 = \mathbf{7}$ is the strict minimum ($V_2 = 7$).

$$V_1 + V_2 = 11 + 7 = \mathbf{18}$$

## Q9
type: NAT
marks: 2
subject: os
topic: file-systems-io
answer: 8.05
difficulty: hard
pyq: 2024s2-43

A magnetic disk has a rotational speed of **`6000 RPM`**, an average seek time of **`7.5 ms`**, **`500`** sectors per track, and **`1 KB`** ($1024$ bytes) per sector.

A file of size **`2.5 MB`** ($2560$ sectors) is stored on this disk as **`640`** independent runs of **`4` consecutive sectors** each, with the $640$ runs scattered randomly across the disk (within each run, all $4$ consecutive sectors lie on the same track and are read in one continuous transfer after a single seek and average rotational latency).

Ignoring controller/bus overhead, what is the total time (in **seconds**, rounded off to **2 decimal places**) required to read the entire file?

### Solution
1. **Rotational timing:**
   - Time for $1$ full revolution $= \frac{60}{6000}\text{ s} = 0.01\text{ s} = 10\text{ ms}$.
   - Average rotational latency $= \frac{10}{2} = \mathbf{5\text{ ms}}$.
2. **Transfer time per $4$-sector run:**
   - Transfer rate $= 500\text{ sectors} / 10\text{ ms} = 50\text{ sectors/ms}$ (i.e., $0.02\text{ ms/sector}$).
   - Transfer time for $4$ consecutive sectors $= 4 \times 0.02 = \mathbf{0.08\text{ ms}}$.
3. **Time per random $4$-sector run:**
   $$T_{\text{run}} = 7.5\text{ (seek)} + 5.0\text{ (avg rot)} + 0.08\text{ (transfer)} = 12.58\text{ ms}.$$
4. **Total read time across $640$ runs:**
   $$T_{\text{total}} = 640 \times 12.58\text{ ms} = 8051.2\text{ ms} = 8.0512\text{ s} \approx \mathbf{8.05\text{ seconds}}.$$

## Q10
type: NAT
marks: 2
subject: os
topic: file-systems-io
answer: 982
difficulty: hard
pyq: 2019-42

A Unix-like file system uses a **`1 KB`** ($1024$-byte) disk block size and **`4-byte`** disk block addresses. Each file's index node (inode) contains:
- `10` direct block pointers,
- `1` single-indirect block pointer,
- `1` double-indirect block pointer, and
- `1` triple-indirect block pointer.

Consider a file of size **`1,000,000` bytes** stored in this file system. Excluding the inode block itself, what is the **total number of disk blocks** (data blocks **plus** indirect pointer blocks) allocated on disk for this file?

### Solution
1. **Pointers per indirect block:**
   $$p = \frac{1024\text{ bytes}}{4\text{ bytes/pointer}} = 256\text{ pointers}.$$
2. **Total data blocks required:**
   $$D = \left\lceil \frac{1{,}000{,}000}{1024} \right\rceil = \lceil 976.5625 \rceil = \mathbf{977\text{ data blocks}}.$$
3. **Count indirect pointer blocks needed to address $977$ data blocks:**
   - **Direct ($10$ data blocks):** $0$ indirect blocks. Remaining $= 977 - 10 = 967$.
   - **Single-indirect ($256$ data blocks):** $1$ single-indirect block. Remaining $= 967 - 256 = 711$.
   - **Double-indirect (up to $256^2 = 65{,}536$ data blocks):**
     - $1$ top-level double-indirect block, plus
     - $\left\lceil \frac{711}{256} \right\rceil = 3$ second-level single-indirect blocks ($256 + 256 + 199 = 711$).
     - Total under double-indirect $= 1 + 3 = 4$ indirect blocks.
   - Total indirect pointer blocks $= 1 + 4 = \mathbf{5}$.
4. **Total allocated disk blocks:**
   $$977\text{ (data)} + 5\text{ (indirect)} = \mathbf{982}.$$

## Q11
type: MCQ
marks: 2
subject: os
topic: virtual-memory
answer: C
difficulty: medium

A computer system uses a **single-level page table** stored in main memory, a **serial TLB**, and a **physically indexed, physically tagged L1 data cache**:
- TLB lookup takes **$10\text{ ns}$** with a hit ratio of **$90\%$**.
- On a TLB miss, the page table entry is read directly from main memory (bypassing the L1 cache) in **$100\text{ ns}$**.
- Once the physical address is known, the L1 cache is checked in **$20\text{ ns}$** with a hit ratio of **$80\%$**; on an L1 cache miss, the requested word is fetched from main memory sequentially in **$100\text{ ns}$** (so an L1 miss takes $20 + 100 = 120\text{ ns}$).

Assuming no page faults occur, what is the **Effective Memory Access Time (EMAT)** (in `ns`)?

(A) $40\text{ ns}$
(B) $56\text{ ns}$
(C) $60\text{ ns}$
(D) $80\text{ ns}$

### Solution
Compute the expected address-translation time and expected data-fetch time:
1. **Address translation:**
   - TLB lookup always takes $10\text{ ns}$.
   - With probability $1 - 0.90 = 0.10$ (TLB miss), $1$ page-table access in RAM adds $100\text{ ns}$.
   - Expected translation time $= 10 + 0.10(100) = \mathbf{20\text{ ns}}$.
2. **Data fetch (using the translated physical address):**
   - L1 hit ($80\%$): $20\text{ ns}$.
   - L1 miss ($20\%$): $20 + 100 = 120\text{ ns}$.
   - Expected data time $= 0.80(20) + 0.20(120) = 16 + 24 = \mathbf{40\text{ ns}}$.
3. **Total EMAT:**
   $$\text{EMAT} = 20 + 40 = \mathbf{60\text{ ns}}.$$

- **Why (A) is wrong:** Omits the $20\text{ ns}$ translation cost or assumes $100\%$ L1 hit.
- **Why (B) is wrong:** Uses $100\text{ ns}$ instead of $20 + 100 = 120\text{ ns}$ on an L1 cache miss.
- **Why (D) is wrong:** Charges a second $100\text{ ns}$ RAM access on TLB miss or double-counts translation.

## Q12
type: MCQ
marks: 1
subject: dbms
topic: er-model
answer: A
difficulty: easy

In an Entity-Relationship (ER) diagram, $W$ is a **weak entity set** whose owner (identifying) strong entity set is $E$ via the identifying relationship $R$. Which one of the following statements is **FALSE**?

(A) The participation of the strong entity set $E$ in the identifying relationship $R$ must always be **total** (every entity in $E$ must participate in $R$).
(B) The participation of the weak entity set $W$ in the identifying relationship $R$ must always be **total**.
(C) The cardinality ratio of $R$ from $E$ to $W$ is typically **$1:N$** (or $1:1$), so each weak entity in $W$ is identified by a single owner in $E$.
(D) When $W$ is mapped to a relational table, its primary key consists of the primary key of $E$ together with the **partial key (discriminator)** of $W$.

### Solution
- **(A) FALSE:** A weak entity $W$ cannot exist without an owner in $E$ (so $W$'s participation in $R$ is **total**), whereas an owner entity in $E$ need **not** own any weak entity in $W$ (so $E$'s participation in $R$ can be **partial**).
- **(B) TRUE:** Every weak entity must be associated with an identifying owner entity.
- **(C) TRUE:** Each weak entity depends on one owner ($1:N$ from $E$ to $W$, or $1:1$).
- **(D) TRUE:** Because $W$ lacks a full key of its own, its relational table merges the owner's primary key with $W$'s discriminator.

## Q13
type: MSQ
marks: 1
subject: dbms
topic: transactions-concurrency-control
answer: A, C, D
difficulty: easy

Which of the following statements regarding database **transactions (ACID properties)** and **conflicting operations** is/are **TRUE**?

(A) **Atomicity** ensures that either all operations of a transaction are reflected properly in the database, or none of them are (even if a crash or abort occurs mid-execution).
(B) **Durability** guarantees that two concurrent transactions executing simultaneously never observe each other's uncommitted intermediate writes.
(C) Two operations $op_1$ and $op_2$ in a schedule **conflict** if and only if they belong to **different** transactions, access the **same** data item, and **at least one** of them is a `write` operation.
(D) Swapping any two adjacent **non-conflicting** operations in a schedule produces a conflict-equivalent schedule with the exact same final database state and read values.

### Solution
- **(A) TRUE:** Atomicity is the "all-or-nothing" property (enforced by transaction recovery/rollback).
- **(B) FALSE:** Preventing concurrent transactions from seeing uncommitted intermediate state is **Isolation**, whereas **Durability** guarantees that committed updates persist across system crashes.
- **(C) TRUE:** This is the exact definition of a conflict pair (`r-w`, `w-r`, or `w-w` on the same item by distinct transactions).
- **(D) TRUE:** Non-conflicting adjacent operations (`r-r`, different items, or wait—same-transaction operations cannot be swapped, of course, when forming valid schedules, and adjacent operations from different transactions that don't conflict commute without altering behavior).

## Q14
type: NAT
marks: 1
subject: dbms
topic: relational-algebra-calculus
answer: 34
difficulty: easy

Consider a relation schema $R(A, B, C, D, E, F)$ whose **only** candidate keys are $\{A, B\}$, $\{B, C\}$, and $\{D, E\}$. What is the total number of **superkeys** of relation $R$?

### Solution
Any subset of $\{A, B, C, D, E, F\}$ ($n = 6$) is a superkey iff it contains $K_1 = \{A, B\}$, $K_2 = \{B, C\}$, or $K_3 = \{D, E\}$. By Inclusion–Exclusion:
- $|S(K_1)| = 2^{6 - 2} = 16$
- $|S(K_2)| = 2^{6 - 2} = 16$
- $|S(K_3)| = 2^{6 - 2} = 16$
- Pairwise intersections:
  - $K_1 \cup K_2 = \{A, B, C\}$ (size $3$) $\implies 2^{6 - 3} = 8$
  - $K_1 \cup K_3 = \{A, B, D, E\}$ (size $4$) $\implies 2^{6 - 4} = 4$
  - $K_2 \cup K_3 = \{B, C, D, E\}$ (size $4$) $\implies 2^{6 - 4} = 4$
- Triple intersection:
  - $K_1 \cup K_2 \cup K_3 = \{A, B, C, D, E\}$ (size $5$) $\implies 2^{6 - 5} = 2$

$$\text{Total superkeys} = (16 + 16 + 16) - (8 + 4 + 4) + 2 = 48 - 16 + 2 = \mathbf{34}.$$

## Q15
type: MCQ
marks: 1
subject: dbms
topic: functional-dependencies-normal-forms
answer: D
difficulty: medium

Let $X, Y, Z, W$ be subsets of attributes of a relation schema $R$. Which one of the following inference rules for **functional dependencies** is **NOT** sound (i.e., does **NOT** always hold)?

(A) If $X \to Y$ and $Y \to Z$, then $X \to Z$.
(B) If $X \to Y$ and $WY \to Z$, then $WX \to Z$.
(C) If $X \to YZ$, then $X \to Y$ and $X \to Z$.
(D) If $XY \to Z$, then $X \to Z$ and $Y \to Z$.

### Solution
- **(A) Sound (Transitivity):** One of Armstrong's three core axioms.
- **(B) Sound (Pseudotransitivity):** Augmenting $X \to Y$ with $W$ gives $WX \to WY$; combining with $WY \to Z$ via transitivity yields $WX \to Z$.
- **(C) Sound (Decomposition):** Follows from reflexivity ($YZ \to Y$) and transitivity.
- **(D) NOT Sound:** You can decompose the **right-hand side** of an FD, **never the left-hand side**! For example, `(StudentID, CourseID) -> Grade` does not imply `StudentID -> Grade` or `CourseID -> Grade`.

## Q16
type: MCQ
marks: 1
subject: dbms
topic: file-organization-indexing
answer: B
difficulty: medium

Consider ordered index structures stored on disk for a large data file. Which one of the following statements is **FALSE**?

(A) A **primary index** is defined on the ordering key field of a physically sorted data file and is normally a **sparse** index with one entry per data block.
(B) A **secondary index** on a non-ordering candidate key field can be **sparse** (storing only one index entry per data block), because each candidate key value is unique.
(C) A **clustering index** is built on a non-key ordering field of a physically sorted data file and stores one index entry for each distinct value of that clustering field.
(D) Both primary and secondary single-level ordered indexes require binary search (or a multilevel tree on top) over the index blocks for efficient equality lookups.

### Solution
- **(A) TRUE:** Because the file is sorted on its primary key, storing the first key (anchor record) of each block suffices for a sparse primary index.
- **(B) FALSE:** A **secondary index** is built on a field by which the data file is **not** physically sorted! If it were sparse (one entry per block), keys inside a block would not lie between two adjacent anchor entries in key order, making lookups impossible. Hence a secondary index must always be **dense** (one entry per record).
- **(C) TRUE:** Since records sharing a non-key clustering value are grouped contiguously, one entry per distinct clustering value (pointing to the first block containing that value) suffices.
- **(D) TRUE:** Ordered index files themselves are searched via binary search or converted into a multilevel index / B+ tree.

## Q17
type: NAT
marks: 2
subject: dbms
topic: file-organization-indexing
answer: 265
difficulty: medium

A data file contains **`32,768` fixed-length records**, each of size **`128` bytes**, stored unspanned on disk blocks of size **`512` bytes**. The file is physically sorted on its `12`-byte primary key, and a **multilevel primary (sparse) index** is built on top of it, where each index entry consists of a **`12`-byte search key** and a **`4`-byte block pointer**.

The index levels are built up until the top (root) level fits in a single disk block. What is the **total number of disk blocks** occupied by **all levels of the index combined** (excluding the data file blocks)?

### Solution
1. **Data blocks:**
   - Blocking factor of data file $= \left\lfloor \frac{512}{128} \right\rfloor = 4\text{ records/block}$.
   - Data blocks $= \left\lceil \frac{32{,}768}{4} \right\rceil = 8192\text{ blocks}$.
2. **Index fan-out (entries per index block):**
   - Index entry size $= 12 + 4 = 16\text{ bytes}$.
   - Index blocking factor $= \left\lfloor \frac{512}{16} \right\rfloor = 32\text{ entries/block}$.
3. **Blocks at each index level (primary sparse index has $1$ entry per block of the level below):**
   - Level 1 (base index): $\left\lceil \frac{8192}{32} \right\rceil = \mathbf{256\text{ blocks}}$.
   - Level 2: $\left\lceil \frac{256}{32} \right\rceil = \mathbf{8\text{ blocks}}$.
   - Level 3 (root): $\left\lceil \frac{8}{32} \right\rceil = \mathbf{1\text{ block}}$.
4. **Total index blocks:**
   $$256 + 8 + 1 = \mathbf{265}.$$

## Q18
type: MCQ
marks: 2
subject: dbms
topic: transactions-concurrency-control
answer: C
difficulty: medium

Consider the following schedule $S$ involving three transactions $T_1, T_2, T_3$ (where $r_i(X), w_i(X)$ denote read and write on item $X$, $c_i$ denotes commit, and $a_i$ denotes abort):

$$S:\; r_1(X);\; w_1(X);\; r_2(X);\; w_2(Y);\; r_3(Y);\; c_2;\; c_1;\; c_3$$

Which one of the following statements accurately classifies schedule $S$?

(A) $S$ is **conflict-serializable** and **recoverable**, but **not cascadeless**.
(B) $S$ is **recoverable** and **cascadeless**, but **not conflict-serializable**.
(C) $S$ is **conflict-serializable**, but **not recoverable** (and hence neither cascadeless nor strict).
(D) $S$ is neither **conflict-serializable** nor **recoverable**.

### Solution
1. **Conflict serializability:**
   - Conflicts on $X$: $w_1(X) \to r_2(X)$ gives edge $T_1 \to T_2$.
   - Conflicts on $Y$: $w_2(Y) \to r_3(Y)$ gives edge $T_2 \to T_3$.
   - The precedence graph $T_1 \to T_2 \to T_3$ is acyclic, so $S$ **is conflict-serializable** (equivalent to $T_1 \to T_2 \to T_3$).
2. **Recoverability:**
   - $T_2$ reads $X$ after $T_1$'s uncommitted write $w_1(X)$.
   - For $S$ to be recoverable, $T_1$ would have to commit **before** $T_2$.
   - Here $c_2$ executes **before** $c_1$: if $T_1$ aborts after $c_2$, $T_2$ has already committed using dirty data and cannot be rolled back!
   - Thus $S$ is **not recoverable**, and since $\text{Strict} \subset \text{Cascadeless} \subset \text{Recoverable}$, $S$ is neither cascadeless nor strict.

Hence **(C)** is correct.

## Q19
type: NAT
marks: 2
subject: dbms
topic: transactions-concurrency-control
answer: 26
difficulty: hard
pyq: 2017s2-44

Consider two transactions $T_1$ and $T_2$ with the following sequences of operations:
- $T_1$: $r_1(A)\; w_1(A)\; r_1(B)\; w_1(C)$
- $T_2$: $r_2(B)\; w_2(B)\; r_2(A)\; w_2(C)$

How many **total conflict-serializable schedules** (interleavings that preserve the internal operation order of $T_1$ and $T_2$) can be formed from $T_1$ and $T_2$?

### Solution
A schedule of $T_1$ and $T_2$ is conflict-serializable iff its precedence graph has no cycle—meaning **all** conflicting pairs go $T_1 \to T_2$, **or all** go $T_2 \to T_1$ (note that because both $T_1$ and $T_2$ conflict on $A$, $B$, and $C$, no schedule has zero edges).

1. **Case 1: Conflict-equivalent to $T_1; T_2$ (every conflict has $T_1$ before $T_2$):**
   - On $A$: $w_1(A)$ must precede $r_2(A)$ (step $2$ of $T_1$ before step $3$ of $T_2$).
   - On $B$: $r_1(B)$ must precede $w_2(B)$ (step $3$ of $T_1$ before step $2$ of $T_2$).
   - On $C$: $w_1(C)$ must precede $w_2(C)$ (step $4$ of $T_1$ before step $4$ of $T_2$).
   - Notice: $r_1(B)$ precedes $w_2(B)$ already guarantees $w_1(A)$ precedes $r_2(A)$ (since $w_1(A) < r_1(B)$ in $T_1$ and $w_2(B) < r_2(A)$ in $T_2$!).
   - Track valid interleavings where $r_1(B)$ (the $3$rd op of $T_1$) precedes $w_2(B)$ (the $2$nd op of $T_2$) AND $w_1(C)$ (the $4$th op of $T_1$) precedes $w_2(C)$ (the $4$th op of $T_2$):
     - Prefix before $w_2(B)$: `r2(B)` can appear in any of $4$ slots around `{r1(A), w1(A), r1(B)}` (positions before `r1(A)`, after `r1(A)`, after `w1(A)`, or after `r1(B)`): **$4$** ways!
     - Wait: `w2(B)` could also come after `w1(C)`! Let's count cleanly by where `w1(C)` sits among `[r2(B), w2(B), r2(A)]` (since `w1(C)` must precede `w2(C)`):
       - **If `w1(C)` is before `w2(B)`:** all of $T_1$ precedes `w2(B)`. Only `r2(B)` can sit anywhere among the $4$ ops of $T_1$ ($5$ slots: before `r1(A)`, ..., after `w1(C)`) $\implies \mathbf{5}$ schedules.
       - **If `w1(C)` is between `w2(B)` and `r2(A)`:** then `r2(B), w2(B)` appear after `r1(B)` and before `w1(C)`. Since `r1(A), w1(A), r1(B)` come before `w2(B)`, `r2(B)` has $4$ places among `{r1(A), w1(A), r1(B)}` (before/between/after `r1(B)`), and `w2(B)` goes right between `r1(B)` and `w1(C)` $\implies \mathbf{4}$ schedules.
       - **If `w1(C)` is between `r2(A)` and `w2(C)`:** then `r1(B) < w2(B) < r2(A) < w1(C) < w2(C)`. Here `r2(B)` can be placed anywhere before `w2(B)` ($4$ places among `{r1(A), w1(A), r1(B)}`) $\implies \mathbf{4}$ schedules.
     - Total for Case 1 $= 5 + 4 + 4 = \mathbf{13}$ schedules.

2. **Case 2: Conflict-equivalent to $T_2; T_1$ (symmetric!):**
   - Look at the constraints for $T_2$ before $T_1$:
     - On $B$: $r_2(B)$ precedes $w_1(A)$? No, $T_2$ has $r_2(B), w_2(B)$ and $T_1$ has $r_1(B)$! So $w_2(B)$ precedes $r_1(B)$.
     - On $A$: $r_2(A)$ precedes $w_1(A)$.
     - On $C$: $w_2(C)$ precedes $w_1(C)$.
   - Notice $r_2(A)$ (step $3$ of $T_2$) preceding $w_1(A)$ (step $2$ of $T_1$) automatically forces $w_2(B) < r_1(B)$!
   - This is completely symmetric to Case 1 (swapping $T_1 \leftrightarrow T_2$ and $A \leftrightarrow B$), giving **$\mathbf{13}$** schedules.

3. **Overlap:** None, because every schedule creates at least one conflict edge ($T_1$ and $T_2$ both write $C$).

$$\text{Total conflict-serializable schedules} = 13 + 13 = \mathbf{26}.$$

## Q20
type: MSQ
marks: 2
subject: dbms
topic: functional-dependencies-normal-forms
answer: A, B, D
difficulty: hard
pyq: 2025s2-36

Consider a relation schema $R(A, B, C, D, E, F)$ with the set of functional dependencies:
$$F = \{AB \to CD,\;\; C \to E,\;\; E \to B,\;\; D \to F\}$$

Which of the following statements is/are **TRUE**?

(A) $R$ has exactly three candidate keys: $\{A, B\}$, $\{A, C\}$, and $\{A, E\}$.
(B) $R$ is in **2NF**, but **not in 3NF**.
(C) Decomposing $R$ into $R_1(A, B, C, D, E)$ and $R_2(D, F)$ is **lossless**, **dependency-preserving**, and puts both $R_1$ and $R_2$ into **BCNF**.
(D) In $R$, the dependency $D \to F$ violates 3NF because $D$ is not a superkey and $F$ is a non-prime attribute.

### Solution
1. **Candidate keys:**
   - $A$ never appears on any RHS, so $A$ belongs to every candidate key.
   - $\{A\}^+ = \{A\}$.
   - $\{A, B\}^+ = \{A, B, C, D, E, F\} = R$ (since $AB \to CD$, $C \to E$, $D \to F$).
   - Since $C \to E \to B$, $\{A, C\}^+ = R$ and $\{A, E\}^+ = R$.
   - No single attribute can cover $R$, so the candidate keys are $\{A, B\}, \{A, C\}, \{A, E\}$ **(A is TRUE)**.
   - Prime attributes: $\{A, B, C, E\}$; Non-prime attributes: $\{D, F\}$.
2. **Normal forms:**
   - **2NF:** Every proper subset of a candidate key is a single attribute $\{A\}, \{B\}, \{C\},$ or $\{E\}$. Their closures are $\{A\}, \{B\}, \{C, E, B\}, \{E, B\}$—none determines any non-prime attribute ($D$ or $F$). Thus there are no partial dependencies, so $R$ is in **2NF**.
   - **3NF:** $D \to F$ has LHS $D$ (not a superkey) and RHS $F$ (non-prime), violating **3NF** **(B and D are TRUE)**.
3. **Check decomposition $R_1(A, B, C, D, E)$ and $R_2(D, F)$:**
   - $R_1 \cap R_2 = \{D\}$ and $D \to F$ gives $R_2$, so it is **lossless**, and all FDs in $F$ are preserved ($AB \to CD, C \to E, E \to B$ in $R_1$; $D \to F$ in $R_2$).
   - However, in $R_1$, the dependency $C \to E$ has LHS $C$, which is **not** a superkey of $R_1$ ($C^+ = \{C, E, B\}$, missing $A, D$). Thus $R_1$ is in 3NF, **not in BCNF** **(C is FALSE)**.

Hence **(A), (B), and (D)** are TRUE.

## Q21
type: NAT
marks: 2
subject: dbms
topic: file-organization-indexing
answer: 97
difficulty: hard
pyq: 2017s2-49

A $\text{B}^+$-tree index is built on a disk with block size **`1024` bytes**. Each search-key value is **`12` bytes**, each tree (block) pointer is **`8` bytes**, and each data-record pointer is **`10` bytes**.
- An **internal node** of order $p$ holds up to $p$ block pointers and $p - 1$ search-key values.
- A **leaf node** holding $n$ entries stores $n$ pairs of `(search-key, data-record pointer)` plus one **`8`-byte** next-leaf block pointer.

Let $p_{\max}$ be the maximum order (maximum number of block pointers) of an internal node, and $n_{\max}$ be the maximum number of `(key, record-pointer)` entries that can fit in a leaf node. What is $p_{\max} + n_{\max}$?

### Solution
1. **Internal node ($p_{\max}$):**
   $$p \cdot 8 + (p - 1) \cdot 12 \le 1024 \implies 20p - 12 \le 1024 \implies 20p \le 1036 \implies p_{\max} = \left\lfloor \frac{1036}{20} \right\rfloor = \mathbf{51}.$$
2. **Leaf node ($n_{\max}$):**
   $$n \cdot (12 + 10) + 8 \le 1024 \implies 22n \le 1016 \implies n_{\max} = \left\lfloor \frac{1016}{22} \right\rfloor = \mathbf{46}.$$

$$p_{\max} + n_{\max} = 51 + 46 = \mathbf{97}.$$

## Q22
type: MCQ
marks: 2
subject: dbms
topic: er-model
answer: C
difficulty: medium

Consider an Entity-Relationship (ER) schema with the following components (all entities and relationships will be converted into relational tables):
- Three strong entity sets: `Student(Sid, Name)`, `Course(Cid, Title)`, and `Instructor(Iid, Dept)`.
- `Student` has a **multivalued** attribute `Phone`.
- `Course` has a **weak entity set** `Section(SecNo, Room)` identified through a $1:N$ identifying relationship `HasSection` from `Course` to `Section`.
- A $1:N$ relationship `Teaches` from `Instructor` to `Course` (every `Course` has at most one `Instructor`, partial participation on both sides).
- An $M:N$ relationship `Enrolls(Grade)` between `Student` and `Section`.

What is the **minimum number of relational tables** required to represent this entire ER schema in **3NF** (assuming no NULL-padding compromises beyond standard $1:N$ foreign-key folding)?

(A) $4$
(B) $5$
(C) $6$
(D) $7$

### Solution
Count the required tables after standard ER-to-relational reduction:
1. Strong entity `Student(Sid, Name)` $\to$ **1 table**.
2. Multivalued attribute `Phone` of `Student` $\to$ separate table `StudentPhone(Sid, Phone)` $\to$ **1 table**.
3. Strong entity `Instructor(Iid, Dept)` $\to$ **1 table**.
4. Strong entity `Course(Cid, Title, Iid)` — the $1:N$ relationship `Teaches` folds into the $N$-side (`Course`) as foreign key `Iid` (can be NULL for unassigned courses without creating a separate table or violating 3NF) $\to$ **1 table**.
5. Weak entity `Section(Cid, SecNo, Room)` — merges with identifying relationship `HasSection` (total participation of `Section` in $1:N$ from `Course`) $\to$ **1 table**.
6. $M:N$ relationship `Enrolls(Sid, Cid, SecNo, Grade)` $\to$ cannot merge into either side, requires its own table $\to$ **1 table**.

$$\text{Minimum tables} = 1 + 1 + 1 + 1 + 1 + 1 = \mathbf{6}.$$

- **Why (B) is wrong:** Forgets either the separate table for multivalued `Phone` or the separate table for $M:N$ `Enrolls`.
- **Why (D) is wrong:** Creates a separate table for the $1:N$ relationship `Teaches` or `HasSection` instead of folding it.

## Q23
type: MCQ
marks: 1
subject: toc
topic: regular-expressions-finite-automata
answer: B
difficulty: easy

Which one of the following regular expressions over the alphabet $\Sigma = \{0, 1\}$ denotes the set of all strings that **do not contain `01` as a substring**?

(A) $0^*1^*$
(B) $1^*0^*$
(C) $(1 + 00)^*$
(D) $(1^*0)^*$

### Solution
A binary string avoids `01` iff once a `0` appears, **no `1` can ever appear afterward**.
- Thus every such string consists of zero or more `1`s followed by zero or more `0`s: **$1^*0^*$**.
- **(A) $0^*1^*$** forbids `10`, not `01` (it accepts `01`).
- **(C) $(1 + 00)^*$** omits strings with an odd number of trailing `0`s like `0` or `10`.
- **(D) $(1^*0)^*$** cannot end in `1` (misses `1` and `11`), and accepts `010`.

Hence **(B)** is correct.

## Q24
type: MSQ
marks: 1
subject: toc
topic: regular-languages
answer: A, C, D
difficulty: easy

Which of the following statements about **regular languages** and their closure properties is/are **TRUE**?

(A) If $L_1$ and $L_2$ are regular languages, then $(L_1 \setminus L_2)^R$ (where $R$ denotes string reversal) is guaranteed to be regular.
(B) Every infinite union $\bigcup_{i=1}^{\infty} L_i$ of regular languages $L_i$ is regular.
(C) Every subset of $\{a^n b^n \mid n \ge 0\}$ that is **finite** is a regular language.
(D) If $L$ is regular, then the set of all proper prefixes $\text{Prefix}(L) = \{u \in \Sigma^* \mid \exists v \in \Sigma^+\text{ such that } uv \in L\}$ is also regular.

### Solution
- **(A) TRUE:** Regular languages are closed under set difference ($L_1 \cap \overline{L_2}$) and reversal.
- **(B) FALSE:** For example, each singleton $L_i = \{a^i b^i\}$ is finite (hence regular), yet $\bigcup_{i=0}^{\infty} \{a^i b^i\} = \{a^n b^n \mid n \ge 0\}$ is **non-regular**.
- **(C) TRUE:** Every finite language is regular, regardless of which non-regular language it happens to be a subset of.
- **(D) TRUE:** On a complete minimal/trimmed DFA for $L$ (with dead states removed), mark every state from which an accepting state is reachable via at least one transition as final; the resulting DFA accepts $\text{Prefix}(L)$.

## Q25
type: NAT
marks: 1
subject: toc
topic: context-free-grammars-pda
answer: 29
difficulty: easy

A context-free grammar $G$ is in **Chomsky Normal Form (CNF)** (no $\varepsilon$-productions, every production is of the form $A \to BC$ or $A \to a$). If $G$ derives a terminal string $w$ of length **`15`**, how many **total derivation steps** are required to derive $w$ from the start symbol $S$?

### Solution
In Chomsky Normal Form, deriving a string $w$ of length $n \ge 1$ takes:
- $n - 1$ binary productions ($A \to BC$, each increasing sentential length by $1$, from $1$ to $n$), followed by
- $n$ terminal productions ($A \to a$, replacing each of the $n$ non-terminals by a terminal).

$$\text{Total derivation steps} = (n - 1) + n = 2n - 1 = 2(15) - 1 = \mathbf{29}.$$

## Q26
type: MCQ
marks: 1
subject: toc
topic: regular-expressions-finite-automata
answer: D
difficulty: medium

Let $M = (Q, \Sigma, \delta, q_0, F)$ be an **NFA** (without $\varepsilon$-transitions) accepting a language $L \subseteq \Sigma^*$, and let $M' = (Q, \Sigma, \delta, q_0, Q \setminus F)$ be obtained strictly by complementing the accepting state set of $M$. Which one of the following statements is **ALWAYS TRUE**?

(A) $L(M') = \Sigma^* \setminus L$
(B) $L(M') \cap L = \emptyset$
(C) $L(M') \cup L = \Sigma^*$
(D) None of (A), (B), or (C) is always true; $L(M')$ and $L$ can even overlap on some strings.

### Solution
Swapping accepting and non-accepting states complements the language **only for a complete DFA**, **never** for an arbitrary NFA:
- Suppose on input $w$, an NFA $M$ has one run ending in $q_1 \in F$ and **another** run ending in $q_2 \in Q \setminus F$. Then $w \in L(M)$ **and** $w \in L(M')$, so $L(M') \cap L \ne \emptyset$ (disproving (A) and (B)).
- Conversely, if on input $w$, $M$ has **no** valid transitions at all (all runs get stuck), then $w \notin L(M)$ **and** $w \notin L(M')$, so $L(M') \cup L \ne \Sigma^*$ (disproving (C)).

Hence **(D)** is correct.

## Q27
type: MCQ
marks: 1
subject: toc
topic: turing-machines-undecidability
answer: B
difficulty: medium

Consider the following four decision problems about **Context-Free Grammars (CFGs)** and **Deterministic Finite Automata (DFAs)** over $\Sigma = \{a, b\}$:
1. Given a CFG $G$, is $L(G) = \emptyset$?
2. Given a CFG $G$, is $L(G) = \Sigma^*$?
3. Given a CFG $G$ and a DFA $D$, is $L(G) \cap L(D) = \emptyset$?
4. Given two CFGs $G_1$ and $G_2$, is $L(G_1) = L(G_2)$?

Which of these problems are **DECIDABLE**?

(A) 1 only
(B) 1 and 3 only
(C) 1, 2, and 3 only
(D) 1, 3, and 4 only

### Solution
- **1. $L(G) = \emptyset$:** **Decidable** (mark generating non-terminals bottom-up; check if start symbol $S$ is generating).
- **2. $L(G) = \Sigma^*$:** **Undecidable** (universality of CFGs is undecidable).
- **3. $L(G) \cap L(D) = \emptyset$:** **Decidable**! Since CFLs are closed under intersection with regular languages ($L(G) \cap L(D)$ is effectively constructible as a new CFG $G'$ via product construction with the PDA), checking emptiness of $G'$ is decidable.
- **4. $L(G_1) = L(G_2)$:** **Undecidable** (equivalence of CFGs is undecidable).

Thus only **1 and 3** are decidable. Hence **(B)** is correct.

## Q28
type: NAT
marks: 2
subject: toc
topic: regular-expressions-finite-automata
answer: 8
difficulty: hard
pyq: 2023-53

Consider the language $L$ over the alphabet $\Sigma = \{a, b\}$ defined as:
$$L = \{w \in \{a, b\}^* \mid w \text{ contains } aba \text{ as a substring, and the number of } b\text{'s in } w \text{ is even}\}$$

What is the **minimum number of states** in a Deterministic Finite Automaton (DFA) that accepts $L$?

### Solution
Track two independent properties simultaneously via a product DFA:
1. **Substring `aba` progress ($4$ states):**
   - $S_0$: haven't matched any prefix of `aba` (or ended in `b` not after `a`)
   - $S_1$: last symbol was `a` (matched `a`)
   - $S_2$: last two symbols were `ab` (matched `ab`)
   - $S_3$: already seen `aba` (absorbing state for substring tracking)
2. **Parity of `#_b(w)` ($2$ states):**
   - $E$: even number of `b`s
   - $O$: odd number of `b`s

Wait—check carefully whether **all $4 \times 2 = 8$ states** $(S_i, P)$ are reachable and pairwise distinguishable!
- Reachability:
  - $(S_0, E)$: $\varepsilon$
  - $(S_1, E)$: `a`
  - $(S_2, O)$: `ab`
  - $(S_3, O)$: `aba`
  - $(S_3, E)$: `abab`
  - $(S_0, O)$: `b`
  - $(S_1, O)$: `ba`
  - $(S_2, E)$: `bab`
  All **$8$** states are reachable!
- Distinguishability (Myhill–Nerode suffixes):
  - Any state with $S_3$ vs $S_{0,1,2}$: $S_3$ accepts $\varepsilon$ (if $E$) or `b` (if $O$), whereas $S_0, S_1, S_2$ need a suffix containing `aba` (`aba`, `ba`, `a`).
  - Between $(S_i, E)$ and $(S_i, O)$: for $S_3$, suffix $\varepsilon$ separates them; for $S_0, S_1, S_2$, suffix `aba` / `ba` / `a` (plus a trailing `b` if needed to flip parity) separates $E$ from $O$.
  - Between $S_0, S_1, S_2$ of the same parity:
    - From $(S_2, E)$, suffix `a` reaches $(S_3, E)$ (accepts!), while $(S_0, E)$ and $(S_1, E)$ on `a` go to $(S_1, E)$ (reject).
    - From $(S_1, E)$, suffix `ba` reaches $(S_3, O)$, so `bab` reaches $(S_3, E)$ (accepts!), while $(S_0, E)$ on `bab` reaches $(S_2, E)$ (reject!).
    - Same suffixes separate $(S_0, O), (S_1, O), (S_2, O)$ (with/without an extra `b` to match parity).

Since all $8$ states are reachable and pairwise distinguishable, the minimal DFA has exactly **$8$** states.

## Q29
type: MCQ
marks: 2
subject: toc
topic: context-free-languages
answer: A
difficulty: medium

Consider the following three languages over $\Sigma = \{a, b, c\}$:
- $L_1 = \{a^i b^j c^k \mid i = j \text{ or } j = k,\;\; i, j, k \ge 0\}$
- $L_2 = \{a^i b^j c^k \mid i = j \text{ and } j = k,\;\; i, j, k \ge 0\}$
- $L_3 = \{w c w^R \mid w \in \{a, b\}^*\}$ (where $w^R$ is the reverse of $w$)

Which one of the following classifications is **TRUE**?

(A) $L_1$ is CFL (non-deterministic), $L_2$ is non-CFL, and $L_3$ is deterministic CFL (DCFL).
(B) $L_1$ is DCFL, $L_2$ is CFL (non-deterministic), and $L_3$ is DCFL.
(C) $L_1$ is non-CFL, $L_2$ is non-CFL, and $L_3$ is CFL (non-deterministic).
(D) $L_1$ is CFL (non-deterministic), $L_2$ is non-CFL, and $L_3$ is non-CFL.

### Solution
- **$L_1 = \{a^i b^i c^k\} \cup \{a^i b^j c^j\}$:** Union of two CFLs, hence **CFL**. However, a deterministic PDA cannot tell in advance whether to match $a$'s with $b$'s or $b$'s with $c$'s (in fact $L_1$ is inherently ambiguous / non-DCFL).
- **$L_2 = \{a^n b^n c^n \mid n \ge 0\}$:** Classic **non-CFL** (fails the CFL pumping lemma; requires matching three counts simultaneously).
- **$L_3 = \{w c w^R \mid w \in \{a, b\}^*\}$:** Because the middle marker `c` tells the PDA when to stop pushing $w$ and start popping/matching $w^R$, $L_3$ is accepted by a **deterministic PDA (DCFL)** (unlike $\{ww^R\}$ without a middle marker).

Hence **(A)** is correct.

## Q30
type: MCQ
marks: 2
subject: toc
topic: context-free-grammars-pda
answer: C
difficulty: medium

Consider a deterministic pushdown automaton $M = (\{q_0, q_1, q_2\}, \{a, b\}, \{Z_0, A\}, \delta, q_0, Z_0, \{q_2\})$ accepting by **final state**, where $Z_0$ is the initial stack symbol and $\delta$ is defined by:
1. $\delta(q_0, a, Z_0) = (q_0, A A Z_0)$
2. $\delta(q_0, a, A) = (q_0, A A A)$
3. $\delta(q_0, b, A) = (q_1, \varepsilon)$
4. $\delta(q_1, b, A) = (q_1, \varepsilon)$
5. $\delta(q_1, \varepsilon, Z_0) = (q_2, Z_0)$

(All unspecified transitions are undefined and cause rejection.) Which language does $M$ accept?

(A) $\{a^n b^n \mid n \ge 1\}$
(B) $\{a^n b^{2n} \mid n \ge 0\}$
(C) $\{a^n b^{2n} \mid n \ge 1\}$
(D) $\{a^{2n} b^n \mid n \ge 1\}$

### Solution
Trace $M$ on an input string:
1. From $q_0$ with stack $Z_0$:
   - On $\varepsilon$ or a leading `b`, there is **no** transition $\delta(q_0, \varepsilon, Z_0)$ or $\delta(q_0, b, Z_0)$, so $\varepsilon$ ($n = 0$) is rejected!
   - Each `a` pushes **two** `A`s onto the stack (`Z_0 -> AAZ_0`, `A -> AAA`, replacing one `A` with `AAA` = net $+2$ `A`s).
   - After reading $n \ge 1$ `a`'s, the stack contains $2n$ copies of `A` on top of $Z_0$.
2. On the first `b`, $M$ moves from $q_0$ to $q_1$ and pops one `A`.
3. Each subsequent `b` stays in $q_1$ and pops one `A` (no more `a`s can be read in $q_1$).
4. $M$ transitions to accepting state $q_2$ only when $Z_0$ is exposed (all $2n$ `A`s have been popped by exactly $2n$ `b`s), and $q_2$ has no outgoing transitions so no extra input symbols may remain.

Thus $L(M) = \{a^n b^{2n} \mid n \ge 1\}$. Hence **(C)** is correct.

## Q31
type: NAT
marks: 2
subject: toc
topic: regular-expressions-finite-automata
answer: 8
difficulty: medium

Consider the DFA $D = (\{q_0, q_1, q_2, q_3\}, \{a, b\}, \delta, q_0, \{q_0, q_1\})$ with start state $q_0$, accepting states $\{q_0, q_1\}$, and transition table:

| State | `a` | `b` |
| :--- | :--- | :--- |
| $q_0$ | $q_1$ | $q_2$ |
| $q_1$ | $q_3$ | $q_0$ |
| $q_2$ | $q_0$ | $q_3$ |
| $q_3$ | $q_3$ | $q_3$ |

How many distinct strings of **length `6`** over $\{a, b\}$ are accepted by $D$?

### Solution
Let $N_k(i)$ be the number of strings of length $k$ starting from $q_0$ that end in state $q_i$. Notice $q_3$ is a dead state, and from $q_0$:
- Length $0$: $[1, 0, 0, 0]$
- Length $1$: `a` goes to $q_1$, `b` goes to $q_2$ $\implies [0, 1, 1, 0]$
- Notice for any $k$: from $q_1$ only `b` returns to $q_0$, and from $q_2$ only `a` returns to $q_0$! Wait: track step by step!
  - Length $1$: $q_1: 1,\; q_2: 1$ (accepting $= 1$)
  - Length $2$: $q_0 \leftarrow (q_1\text{ on }b) + (q_2\text{ on }a) = 1 + 1 = 2$ (accepting $= 2$)
  - Length $3$: from $q_0(2)$ $\to q_1: 2,\; q_2: 2$ (accepting $= 2$)
  - Length $4$: $q_0 \leftarrow 2 + 2 = 4$ (accepting $= 4$)
  - Length $5$: $q_1: 4,\; q_2: 4$ (accepting $= 4$)
  - Length $6$: $q_0 \leftarrow 4 + 4 = 8,\; q_1: 0,\; q_2: 0$

(Why? Every valid 2-symbol block from $q_0$ must be either `ab` or `ba`, returning to $q_0$! So accepted strings of length $6$ are $\{ab, ba\}^3$, giving $2^3 = \mathbf{8}$ strings!)

## Q32
type: MSQ
marks: 2
subject: toc
topic: turing-machines-undecidability
answer: A, B, D
difficulty: hard
pyq: 2022-36

Which of the following decision problems about Turing Machines (TMs) is/are **UNDECIDABLE**?

(A) Given a TM $M$, decide whether $L(M)$ is a regular language.
(B) Given two TMs $M_1$ and $M_2$, decide whether $L(M_1) \cap L(M_2) = \emptyset$.
(C) Given a TM $M$ and an input string $w$, decide whether $M$ executes **at most $100$ steps** on $w$.
(D) Given a TM $M$, decide whether $M$ halts on the empty string $\varepsilon$.

### Solution
- **(A) UNDECIDABLE:** By Rice's theorem, "is $L(M)$ regular?" is a non-trivial semantic property of the recursively enumerable language $L(M)$ (some RE languages like $\emptyset$ are regular, while others like $\{a^n b^n\}$ are not).
- **(B) UNDECIDABLE:** Taking $M_2$ to accept $\Sigma^*$, this asks whether $L(M_1) = \emptyset$, which is undecidable by Rice's theorem.
- **(C) DECIDABLE:** Simulating $M$ on $w$ for at most $100$ steps is guaranteed to terminate in finite bounded time ($\le 100$ steps) and reveal the answer.
- **(D) UNDECIDABLE:** The Halting problem on $\varepsilon$ ($H_\varepsilon$) reduces directly from the general Halting problem $H$ (for any $\langle M, w\rangle$, build $M'$ that ignores its input, writes $w$ on the tape, and simulates $M$ on $w$; $M'$ halts on $\varepsilon$ iff $M$ halts on $w$).

Hence **(A), (B), and (D)** are undecidable.

## Q33
type: MCQ
marks: 2
subject: toc
topic: turing-machines-undecidability
answer: B
difficulty: medium

Let $L_1$ be a **recursively enumerable (RE)** language that is **not recursive**, $L_2$ be a **recursive (decidable)** language, and $L_3$ be a **regular** language. Which one of the following statements is **ALWAYS TRUE**?

(A) $\overline{L_1} \cup L_2$ is recursively enumerable.
(B) $(L_1 \cup L_3) \cap L_2$ is recursively enumerable.
(C) $L_1 \cap L_2$ is recursive.
(D) $\overline{L_1} \cap L_3$ is not recursively enumerable.

### Solution
- **(A) FALSE:** Since $L_1$ is RE but not recursive, $\overline{L_1}$ is **not RE**. Taking $L_2 = \emptyset$ gives $\overline{L_1} \cup \emptyset = \overline{L_1}$, which is not RE.
- **(B) TRUE:** Every regular language $L_3$ and every recursive language $L_2$ is RE. Recursively enumerable languages are closed under both **union** and **intersection**, so $(L_1 \cup L_3) \cap L_2$ is guaranteed to be RE!
- **(C) FALSE:** Taking $L_2 = \Sigma^*$ (recursive) gives $L_1 \cap \Sigma^* = L_1$, which is not recursive.
- **(D) FALSE:** Taking $L_3 = \emptyset$ (regular) gives $\overline{L_1} \cap \emptyset = \emptyset$, which is regular (hence RE).

## Q34
type: MCQ
marks: 1
subject: programming-ds
topic: types-and-operators
answer: A
difficulty: easy

Consider the following C program:

```c
#include <stdio.h>

int main(void) {
    int a = 5, b = 3, c = 1;
    int r1 = a & b == c;
    int r2 = !a < b;
    int r3 = a << 1 + 1;
    int r4 = (0 || ++b) && (c = 0);
    printf("%d %d %d %d %d %d", r1, r2, r3, r4, b, c);
    return 0;
}
```

What is the output printed by the program?

(A) `0 1 20 0 4 0`
(B) `1 0 11 0 4 0`
(C) `0 1 20 0 3 1`
(D) `1 1 20 1 4 0`

### Solution
Apply C operator precedence and short-circuit rules:
1. `r1 = a & b == c`: `==` binds tighter than `&`, so `a & (b == c)` $= 5 \& (3 == 1) = 5 \& 0 = \mathbf{0}$.
2. `r2 = !a < b`: unary `!` binds tighter than `<`, so `(!5) < 3` $= 0 < 3 = \mathbf{1}$.
3. `r3 = a << 1 + 1`: `+` binds tighter than `<<`, so `5 << (1 + 1)` $= 5 \ll 2 = \mathbf{20}$.
4. `r4 = (0 || ++b) && (c = 0)`:
   - In `0 || ++b`, the left operand `0` is false, so `++b` executes (`b` becomes `4`) and the left side of `&&` evaluates to `1`.
   - Since the left side of `&&` is `1` (true), the right side `(c = 0)` also executes (`c` becomes `0`, returning `0`).
   - Thus `r4 = 1 && 0 = 0`, `b = 4`, `c = 0`.

Total output: **`0 1 20 0 4 0`**. Hence **(A)** is correct.

## Q35
type: MSQ
marks: 1
subject: programming-ds
topic: structures-and-memory
answer: A, C, D
difficulty: easy

Which of the following statements about dynamic memory management and pointers in C is/are **TRUE**?

(A) `calloc(n, sizeof(int))` allocates space for `n` integers on the heap and zero-initializes all allocated bytes, whereas `malloc(n * sizeof(int))` leaves the allocated memory uninitialized.
(B) Returning the address of a non-static local variable (`int x = 10; return &x;`) from a function is safe as long as the caller immediately prints `*ptr` before calling another function.
(C) Calling `free(p)` deallocates the heap block pointed to by `p`, but leaves `p` holding the old address (creating a dangling pointer unless `p` is set to `NULL`).
(D) Reassigning the sole pointer `p` pointing to a `malloc`-allocated block before calling `free(p)` causes a **memory leak**.

### Solution
- **(A) TRUE:** `calloc` zero-initializes allocated memory; `malloc` does not.
- **(B) FALSE:** Once the function returns, its stack frame is popped and the lifetime of `x` ends; dereferencing the returned pointer is **undefined behavior** regardless of whether another call has occurred yet.
- **(C) TRUE:** `free(p)` does not modify `p` itself; setting `p = NULL;` afterward avoids accidental dangling-pointer dereference.
- **(D) TRUE:** Losing the last pointer to an unfreed heap block prevents `free()` from ever reclaiming it.

## Q36
type: NAT
marks: 1
subject: programming-ds
topic: control-flow
answer: 46
difficulty: easy

Consider the following C program:

```c
#include <stdio.h>

int main(void) {
    int sum = 0;
    for (int i = 1; i <= 5; i++) {
        switch (i % 3) {
            case 0:
                sum += 10;
                break;
            case 1:
                sum += i;
            case 2:
                sum += 2;
                if (i == 4) continue;
                sum += 1;
                break;
            default:
                sum += 100;
        }
        sum += 5;
    }
    printf("%d", sum);
    return 0;
}
```

What is the integer value printed by the program?

### Solution
Trace each iteration `i = 1..5` (watching for fall-through in `case 1` and `continue` when `i == 4` skipping `sum += 5`):
- `i = 1` (`1 % 3 == 1`): enters `case 1` (`sum += 1` $\to 1$), falls through into `case 2` (`sum += 2` $\to 3$), `i != 4` (`sum += 1` $\to 4$), `break` leaves switch, then `sum += 5` $\to \mathbf{9}$.
- `i = 2` (`2 % 3 == 2`): enters `case 2` (`sum += 2` $\to 11$), `i != 4` (`sum += 1` $\to 12$), `break`, then `sum += 5` $\to \mathbf{17}$.
- `i = 3` (`3 % 3 == 0`): enters `case 0` (`sum += 10` $\to 27$), `break`, then `sum += 5` $\to \mathbf{32}$.
- `i = 4` (`4 % 3 == 1`): enters `case 1` (`sum += 4` $\to 36$), falls through into `case 2` (`sum += 2` $\to 38$), `i == 4` executes `continue` (jumps straight to `i++` in the `for` loop, **skipping** `sum += 1` and `sum += 5`!).
- `i = 5` (`5 % 3 == 2`): enters `case 2` (`sum += 2` $\to 40$), `sum += 1` $\to 41$, `break`, then `sum += 5` $\to \mathbf{46}$.

The value printed is **`46`**.

## Q37
type: MCQ
marks: 1
subject: programming-ds
topic: strings
answer: B
difficulty: easy

Consider the following C program:

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char s1[] = "GATE\0CS";
    char s2[] = "AI";
    int a = (int)sizeof(s1);
    int b = (int)strlen(s1);
    int c = (strlen(s2) - strlen(s1)) > 0;
    printf("%d %d %d", a, b, c);
    return 0;
}
```

What is the output printed by the program?

(A) `8 7 0`
(B) `8 4 1`
(C) `7 4 0`
(D) `8 4 0`

### Solution
1. `char s1[] = "GATE\0CS";` stores the $7$ explicit characters `'G','A','T','E','\0','C','S'` plus the implicit trailing `'\0'`, giving **$8$ bytes** (`a = 8`).
2. `strlen(s1)` stops at the **first** `'\0'` (after `"GATE"`), returning **`4`** (`b = 4`).
3. `strlen` returns an **unsigned** `size_t`! Thus `strlen(s2) - strlen(s1)` evaluates `2u - 4u`, which wraps around in unsigned arithmetic to a huge positive value (`SIZE_MAX - 1`), so `(strlen(s2) - strlen(s1)) > 0` evaluates to **`1`** (`c = 1`).

Output: **`8 4 1`**. Hence **(B)** is correct.

## Q38
type: MCQ
marks: 1
subject: programming-ds
topic: program-reasoning
answer: C
difficulty: medium

Consider the following C function for positive integers `a` and `b` ($b > 0$):

```c
int divide_rem(int a, int b) {
    int q = 0;
    int r = a;
    while (r >= b) {
        r = r - b;
        q = q + 1;
    }
    return q;
}
```

Which one of the following assertions is a valid **loop invariant** that holds immediately before the loop starts and at the end of every iteration, proving that on termination $a = q \cdot b + r$ with $0 \le r < b$ (for $a \ge 0, b > 0$)?

(A) $a = q \cdot b + r \;\land\; r < b$
(B) $a = q \cdot b - r \;\land\; r \ge 0$
(C) $a = q \cdot b + r \;\land\; r \ge 0$
(D) $a = q \cdot b + r \;\land\; q > 0$

### Solution
Check initialization ($q = 0, r = a$ with $a \ge 0, b > 0$) and maintenance:
- **(A) Fails initialization:** $r = a$ need not satisfy $r < b$ before the loop.
- **(B) Fails initialization & maintenance:** $a = 0 \cdot b - a = -a$ is false for $a > 0$.
- **(C) Holds:**
  - *Initialization:* $0 \cdot b + a = a$ and $r = a \ge 0$.
  - *Maintenance:* If $a = q \cdot b + r$ and $r \ge b$, then after $r' = r - b$ and $q' = q + 1$, we have $q' b + r' = (q + 1)b + (r - b) = q b + r = a$, and since $r \ge b$, $r' = r - b \ge 0$.
  - *Termination:* Invariant ($r \ge 0$) + negated loop guard ($r < b$) gives $a = q b + r$ and $0 \le r < b$.
- **(D) Fails initialization:** Initially $q = 0$, so $q > 0$ is false.

Hence **(C)** is correct.

## Q39
type: NAT
marks: 2
subject: programming-ds
topic: structures-and-memory
answer: 78
difficulty: medium

Consider the following C program on a 64-bit system with natural alignment (`char`: 1 byte, `int`: 4 bytes with 4-byte alignment, `double`: 8 bytes with 8-byte alignment) and standard ASCII encoding (`'B' = 66`, `'v' = 118`):

```c
#include <stdio.h>

struct Box {
    char tag;
    union {
        int val;
        char bytes[6];
    } u;
    double weight;
};

int main(void) {
    struct Box arr[2] = {
        {'A', {.bytes = {'p', 'q', 'r', 's', 't', 'u'}}, 2.5},
        {'B', {.bytes = {'v', 'w', 'x', 'y', 'z', '!'}}, 5.0}
    };
    char *cp = (char *)(arr + 1);
    int ans = (int)sizeof(struct Box) + (*(cp + 6) - *(cp + 0));
    printf("%d", ans);
    return 0;
}
```

What is the integer value printed by the program?

### Solution
1. **Compute `sizeof(struct Box)`:**
   - The nested anonymous `union` contains `int val` (4 B, align 4) and `char bytes[6]` (6 B, align 1). Its alignment is $\max(4, 1) = 4$, and its size is padded up to a multiple of $4 \implies \mathbf{8\text{ bytes}}$.
   - Inside `struct Box`:
     - `char tag`: offset `0` (1 byte).
     - `u`: alignment $4 \implies 3$ bytes padding at offsets `1..3`; `u` occupies offsets `4..11` (8 bytes).
     - `double weight`: alignment $8 \implies 4$ bytes padding at offsets `12..15`; `weight` occupies offsets `16..23` (8 bytes).
   - Total size $= 24$ bytes (already a multiple of $\max(1, 4, 8) = 8$). Thus `sizeof(struct Box) = 24`.
2. **Trace `cp` inside `arr[1]`:**
   - `arr + 1` points to `arr[1]`.
   - `*(cp + 0)` reads `arr[1].tag` $= \text{'B'}$ (ASCII `66`).
   - `u` starts at byte offset `4` inside `arr[1]`: `cp + 4` is `'v'`, `cp + 5` is `'w'`, `cp + 6` is `'x'` (ASCII `'v' + 2 = 118 + 2 = 120`).
3. **Final sum:**
   $$\text{ans} = 24 + (120 - 66) = 24 + 54 = \mathbf{78}.$$

## Q40
type: MCQ
marks: 2
subject: programming-ds
topic: functions-and-recursion
answer: C
difficulty: medium

Consider the following program in a C-like language:

```c
int A[4] = {3, 2, 0, 1};
int i = 1;

void swap_vals(int a, int b) {
    int t = a;
    a = b;
    b = t;
}

int main() {
    swap_vals(i, A[i]);
    printf("%d %d %d %d %d", i, A[0], A[1], A[2], A[3]);
    return 0;
}
```

What is the output printed by `main` under **Call-by-Reference**, and under **Call-by-Name**, respectively?

(A) `1 3 2 0 1` and `2 3 1 0 1`
(B) `2 3 1 0 1` and `2 3 1 0 1`
(C) `2 3 1 0 1` and `2 3 2 1 1`
(D) `2 3 2 1 1` and `2 3 1 0 1`

### Solution
1. **Call-by-Reference:** Addresses of `i` and `A[1]` (`i = 1` at call time) are passed once:
   - `a` aliases `i` (`1`), `b` aliases `A[1]` (`2`).
   - `t = a` (`1`), `a = b` (`i = 2`), `b = t` (`A[1] = 1`).
   - Output: `2 3 1 0 1`.
2. **Call-by-Name:** Formal parameters `a` and `b` are textually substituted by the expressions `i` and `A[i]`, re-evaluated on every access:
   - `t = i;` $\implies$ `t = 1`.
   - `i = A[i];` $\implies$ `i = A[1] = 2`.
   - `A[i] = t;` $\implies$ since `i` is now `2`, this writes `A[2] = 1` (leaving `A[1]` untouched at `2`!).
   - Output: `2 3 2 1 1`.

Hence **(C)** is correct.

## Q41
type: MSQ
marks: 2
subject: programming-ds
topic: arrays-and-pointers
answer: A, B, D
difficulty: medium

Consider the following C declarations:

```c
int a[2][3][2] = {
    {{1, 2}, {3, 4}, {5, 6}},
    {{7, 8}, {9, 10}, {11, 12}}
};
int (*p)[3][2] = a;
```

Which of the following statements is/are **TRUE**?

(A) The expression `*(*(*(p + 1) + 2) - 1)` evaluates to `10`.
(B) The expression `*(*(a[0] + 1) + 3)` evaluates to `6`.
(C) The declaration `int *q[3][2] = a;` is valid without warnings and gives `q` the exact same type as `p`.
(D) `sizeof(a)` equals $12 \times \text{sizeof}(int)$, whereas `sizeof(*p)` equals $6 \times \text{sizeof}(int)$.

### Solution
`a` is stored contiguously in row-major order: `1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12`.
- **(A) TRUE:** `p + 1` points to `a[1]`. `*(p + 1) + 2` points to `a[1][2]`. `*(*(p + 1) + 2)` decays to `&a[1][2][0]` (`11`). Subtracting `1` (`int *`) steps back one `int` to `a[1][1][1] = 10`.
- **(B) TRUE:** `a[0] + 1` points to `a[0][1]`. `*(a[0] + 1)` decays to `&a[0][1][0]` (`3`). Adding `3` steps forward three `int`s (`3 -> 4 -> 5 -> 6`) to `a[0][2][1] = 6`.
- **(C) FALSE:** `int (*p)[3][2]` is a **single pointer** to a $3 \times 2$ `int` array, whereas `int *q[3][2]` is a **$3 \times 2$ 2D array of `int *` pointers** (incompatible types!).
- **(D) TRUE:** `a` has $2 \times 3 \times 2 = 12$ `int`s; `*p` has type `int[3][2]`, which holds $3 \times 2 = 6$ `int`s.

Hence **(A), (B), and (D)** are TRUE.

## Q42
type: MCQ
marks: 2
subject: programming-ds
topic: arrays-and-pointers
answer: B
difficulty: hard
pyq: 2024s2-26

Consider the following C program:

```c
#include <stdio.h>

int main(void) {
    int a[] = {5, 10, 15, 20, 25};
    int *p[] = {a + 2, a + 1, a + 4, a};
    int **q = p + 1;
    int u = (*++q)[-1];
    int v = ++**q;
    int w = (int)(*q - *p);
    printf("%d %d %d", u, v, w);
    return 0;
}
```

What is the output printed by the program?

(A) `15 26 2`
(B) `20 26 2`
(C) `20 25 2`
(D) `20 26 8`

### Solution
Map `p`: `p[0] = a + 2`, `p[1] = a + 1`, `p[2] = a + 4`, `p[3] = a`.
1. `q = p + 1` points to `&p[1]`.
2. `u = (*++q)[-1]`:
   - Prefix `++q` advances `q` to `&p[2]`.
   - `*q` is `p[2] = a + 4`.
   - `(a + 4)[-1]` accesses `*(a + 3) = a[3] = 20`. Thus `u = 20`.
3. `v = ++**q`:
   - `**q` is `*p[2] = *(a + 4) = a[4]` (`25`).
   - Prefix `++` increments `a[4]` in place to `26` and returns `26`. Thus `v = 26`.
4. `w = *q - *p`:
   - `*q` is `p[2] = a + 4`, and `*p` is `p[0] = a + 2`.
   - Pointer subtraction on `int *` counts elements: `(a + 4) - (a + 2) = 2`. Thus `w = 2`.

Output: **`20 26 2`**.
- **Why (A) is wrong:** Uses postfix `q++` instead of prefix `++q` (or reads `p[1][-1]`? Wait: `p[1] = a+1`, `(a+1)[-1] = a[0] = 5`; `15` comes from misindexing `a[2]`).
- **Why (C) is wrong:** Treats `++**q` as postfix increment (`25`).
- **Why (D) is wrong:** Reports byte difference `8` instead of element count `2`.

Hence **(B)** is correct.

## Q43
type: NAT
marks: 2
subject: programming-ds
topic: functions-and-recursion
answer: 22
difficulty: hard
pyq: 2025s1-51

Consider the following C program:

```c
#include <stdio.h>

int calc(int arr[], int n) {
    if (n <= 0) return 0;
    if (n == 1) return arr[0];
    if (arr[0] < arr[1])
        return (arr[1] - arr[0]) + calc(arr + 1, n - 1);
    return calc(arr + 1, n - 1);
}

int main(void) {
    int A[] = {3, 7, 5, 9, 9, 4, 10, 8};
    printf("%d", calc(A, 8));
    return 0;
}
```

What is the integer value printed by the program?

### Solution
`calc(arr, n)` sums all strictly positive increases `(arr[i+1] - arr[i])` wherever `arr[i] < arr[i+1]`, plus the final element `arr[n-1]` at the base case `n == 1`.
Trace on `A = {3, 7, 5, 9, 9, 4, 10, 8}`:
- `3 < 7` $\implies +(7 - 3) = +4$
- `7 < 5` (false) $\implies +0$
- `5 < 9` $\implies +(9 - 5) = +4$
- `9 < 9` (false) $\implies +0$
- `9 < 4` (false) $\implies +0$
- `4 < 10` $\implies +(10 - 4) = +6$
- `10 < 8` (false) $\implies +0$
- Base case `n == 1` (`arr[0] = 8`) $\implies +8$

$$\text{Total} = 4 + 4 + 6 + 8 = \mathbf{22}.$$

## Q44
type: NAT
marks: 2
subject: programming-ds
topic: strings
answer: 63
difficulty: medium

Consider the following C program using standard ASCII encoding (`'I' = 73`, `'L' = 76`):

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char z[] = "COMPILER";
    char *pz = z;
    pz += pz[5] - pz[4];
    pz[pz[2] - pz[1]] = '\0';
    printf("%d", (int)strlen(z) * 10 + (int)strlen(pz));
    return 0;
}
```

What is the integer value printed by the program?

### Solution
`z` initially holds `"COMPILER"` (`C[0] O[1] M[2] P[3] I[4] L[5] E[6] R[7] '\0'[8]`).
1. `pz[5] - pz[4]` $= \text{'L'} - \text{'I'} = 76 - 73 = 3$.
   - `pz += 3` moves `pz` to `&z[3]`, viewing `"PILER"` (`pz[0]='P', pz[1]='I', pz[2]='L', pz[3]='E', pz[4]='R'`).
2. `pz[2] - pz[1]` $= \text{'L'} - \text{'I'} = 3$.
   - `pz[3] = '\0'` overwrites `z[6]` (`'E'`) with `'\0'`, truncating `z` to `"COMPIL"` and `pz` to `"PIL"`.
3. `strlen(z) = 6` and `strlen(pz) = 3`.
   $$\text{Output} = 6 \times 10 + 3 = \mathbf{63}.$$

## Q45
type: MCQ
marks: 1
subject: compiler-design
topic: lexical-analysis
answer: C
difficulty: easy

Consider the following four erroneous C program fragments:
1. `int x = 10 @ 5;`
2. `int y = 10 + ;`
3. `fro (int i = 0; i < 5; i++) {}` (typo `fro` instead of `for`)
4. `int *p = 10; float f = p + "hi";`

Which compiler phase **first** reports the error in fragments **1, 2, 3, and 4**, respectively?

(A) Lexical, Syntax, Lexical, Semantic
(B) Lexical, Syntax, Syntax, Syntax
(C) Lexical, Syntax, Syntax, Semantic
(D) Syntax, Syntax, Lexical, Semantic

### Solution
1. `10 @ 5`: `@` is not a valid C token character $\implies$ caught by the **Lexical** analyzer.
2. `10 + ;`: valid tokens (`10`, `+`, `;`), but invalid token grammar $\implies$ caught by the **Syntax** analyzer (parser).
3. `fro (...)`: `fro` is a valid identifier lexeme (not a misspelled-keyword lexical error!), so the lexer emits token `id`; the **Syntax** analyzer then rejects `id ( int ... )` as invalid C syntax.
4. `p + "hi"`: syntactically valid expression `id + string_literal`, but illegal operand types $\implies$ caught by the **Semantic** analyzer (type checking).

Hence **(C)** is correct.

## Q46
type: NAT
marks: 1
subject: compiler-design
topic: lexical-analysis
answer: 14
difficulty: easy

A C lexical analyzer scans the following single line of C source code using the standard **maximal munch (longest match)** rule (treating comments and whitespace as skipped separators, and treating each string literal, keyword, identifier, constant, operator, and punctuation symbol as a token):

```c
int/*sum*/x=a+++b>=10?y:0;
```

How many **tokens** are produced by the lexical analyzer for this line?

### Solution
Break the line into longest-match tokens (dropping the comment `/*sum*/`):
1. `int` (keyword)
2. `x` (identifier)
3. `=` (operator)
4. `a` (identifier)
5. `++` (longest match beats `+`)
6. `+` (operator)
7. `b` (identifier)
8. `>=` (longest match beats `>`)
9. `10` (integer constant)
10. `?` (operator)
11. `y` (identifier)
12. `:` (operator)
13. `0` (integer constant)
14. `;` (punctuation)

Total tokens $= \mathbf{14}$.

## Q47
type: MCQ
marks: 1
subject: compiler-design
topic: parsing
answer: B
difficulty: easy

Consider the following unambiguous context-free grammar for arithmetic expressions over `#`, `@`, and single-digit constants `d`:
$$E \to T \mid T \mathbin{\#} E$$
$$T \to F \mid T \mathbin{@} F$$
$$F \to (E) \mid d$$

According to this grammar, what are the **associativity** and **relative precedence** of `#` and `@`, and what is the value of the expression `10 # 4 @ 2 # 1` (interpreting `#` as subtraction `-` and `@` as integer division `/`)?

(A) `#` is left-associative, `@` is right-associative, `#` has higher precedence; value $= 5$
(B) `#` is right-associative, `@` is left-associative, `@` has higher precedence; value $= 9$
(C) `#` is right-associative, `@` is left-associative, `@` has higher precedence; value $= 7$
(D) `#` is left-associative, `@` is left-associative, `@` has higher precedence; value $= 7$

### Solution
1. **Precedence:** `@` sits deeper in the grammar ($T$ layer) than `#` ($E$ layer), so **`@` has higher precedence than `#`**.
2. **Associativity:**
   - $E \to T \mathbin{\#} E$ is **right-recursive**, so `#` is **right-associative**.
   - $T \to T \mathbin{@} F$ is **left-recursive**, so `@` is **left-associative**.
3. **Evaluation of `10 # 4 @ 2 # 1`:**
   - Apply `@` first: `4 @ 2` $= 4 / 2 = 2$, leaving `10 # 2 # 1`.
   - Apply `#` right-associatively: `10 - (2 - 1) = 10 - 1 = 9`.

Hence **(B)** is correct.

## Q48
type: MCQ
marks: 1
subject: compiler-design
topic: parsing
answer: D
difficulty: medium

Consider the following context-free grammar with start symbol $S$:
$$S \to A a \mid b$$
$$A \to A c \mid S d \mid e$$

Which one of the following grammars is **equivalent** to the given grammar and **completely free of immediate and indirect left recursion** (using non-terminal ordering $S$ followed by $A$)?

(A) $S \to A a \mid b,\;\; A \to A c \mid A a d \mid b d \mid e$
(B) $S \to A a \mid b,\;\; A \to b d A' \mid e A',\;\; A' \to c A' \mid a d A'$
(C) $S \to A a \mid b,\;\; A \to b d A' \mid e A',\;\; A' \to c A' \mid d a A' \mid \varepsilon$
(D) $S \to A a \mid b,\;\; A \to b d A' \mid e A',\;\; A' \to c A' \mid a d A' \mid \varepsilon$

### Solution
Follow the standard left-recursion elimination order ($S$ before $A$):
1. $S \to A a \mid b$ has no immediate left recursion.
2. Substitute $S \to A a \mid b$ into $A \to S d$:
   $$A \to A c \mid A a d \mid b d \mid e$$
3. Eliminate immediate left recursion of the form $A \to A \alpha_1 \mid A \alpha_2 \mid \beta_1 \mid \beta_2$ (with $\alpha_1 = c,\; \alpha_2 = a d,\; \beta_1 = b d,\; \beta_2 = e$):
   $$A \to b d A' \mid e A'$$
   $$A' \to c A' \mid a d A' \mid \varepsilon$$
- **Why (A) is wrong:** Still has immediate left recursion $A \to A c \mid A a d$.
- **Why (B) is wrong:** Missing $\varepsilon$ in $A'$, so $A$ can never terminate.
- **Why (C) is wrong:** Reverses `a d` into `d a`.

Hence **(D)** is correct.

## Q49
type: MCQ
marks: 1
subject: compiler-design
topic: parsing
answer: C
difficulty: medium

Consider the ambiguous context-free grammar:
$$E \to E + E \mid E * E \mid \text{id}$$

How many **distinct parse trees** does this grammar produce for the input string $\text{id} + \text{id} * \text{id} + \text{id}$?

(A) $3$
(B) $4$
(C) $5$
(D) $6$

### Solution
Every binary expression with $3$ binary operators ($+$, $*$, $+$) and $4$ operands (`id`) can be parenthesized in $C_3$ ways, where $C_n = \frac{1}{n+1}\binom{2n}{n}$ is the $n$-th Catalan number:
$$C_3 = \frac{1}{4}\binom{6}{3} = \frac{20}{4} = \mathbf{5}.$$
Specifically, the $5$ distinct groupings are:
1. $((\text{id} + \text{id}) * \text{id}) + \text{id}$
2. $(\text{id} + (\text{id} * \text{id})) + \text{id}$
3. $\text{id} + ((\text{id} * \text{id}) + \text{id})$
4. $\text{id} + (\text{id} * (\text{id} + \text{id}))$
5. $(\text{id} + \text{id}) * (\text{id} + \text{id})$

Hence **(C)** is correct.

## Q50
type: NAT
marks: 2
subject: compiler-design
topic: parsing
answer: 8
difficulty: medium

Consider the following LL(1) context-free grammar over terminals $\{a, b, c, d\}$ and start symbol $S$:
$$S \to A B c$$
$$A \to a A \mid \varepsilon$$
$$B \to b B \mid d$$

In the **LL(1) predictive parsing table** $M[\text{Non-terminal}, \text{Terminal or }\$]$ for this grammar, how many cells contain a production rule (i.e., are **non-empty**)?

### Solution
Compute $\text{FIRST}$ and $\text{FOLLOW}$:
- $\text{FIRST}(A) = \{a, \varepsilon\}$, $\text{FIRST}(B) = \{b, d\}$, $\text{FIRST}(S) = \text{FIRST}(ABc) = \{a, b, d\}$.
- $\text{FOLLOW}(S) = \{\$\}$
- $\text{FOLLOW}(A) = \text{FIRST}(Bc) = \{b, d\}$
- $\text{FOLLOW}(B) = \{c\}$

Fill the LL(1) table $M$:
1. $S \to A B c$: $\text{FIRST}(ABc) = \{a, b, d\} \implies \mathbf{3}$ entries: $M[S, a], M[S, b], M[S, d]$.
2. $A \to a A$: $\text{FIRST}(aA) = \{a\} \implies \mathbf{1}$ entry: $M[A, a]$.
3. $A \to \varepsilon$: placed on $\text{FOLLOW}(A) = \{b, d\} \implies \mathbf{2}$ entries: $M[A, b], M[A, d]$.
4. $B \to b B$: $\text{FIRST}(bB) = \{b\} \implies \mathbf{1}$ entry: $M[B, b]$.
5. $B \to d$: $\text{FIRST}(d) = \{d\} \implies \mathbf{1}$ entry: $M[B, d]$.

$$\text{Total non-empty cells} = 3 + 1 + 2 + 1 + 1 = \mathbf{8}.$$

## Q51
type: MCQ
marks: 2
subject: compiler-design
topic: parsing
answer: B
difficulty: medium

Consider the unambiguous context-free grammar:
$$S \to A \mid B$$
$$A \to a A b \mid a b$$
$$B \to a B b b \mid a b b$$

During a **bottom-up shift-reduce parse** of the input string `a a a b b b b b b`, suppose the parser reaches the right-sentential form `a a B b b b b`. Which one of the following correctly identifies the **handle** (production and 1-based symbol positions) at this step, and the **next step's right-sentential form** after reducing the handle?

(A) Handle is $B \to a B b b$ at positions $1\text{--}4$; step reduces `a a B b b b b` to `B b b b`
(B) Handle is $B \to a B b b$ at positions $2\text{--}5$; step reduces `a a B b b b b` to `a B b b`
(C) Handle is $S \to B$ at position $3$; step reduces `a a B b b b b` to `a a S b b b b`
(D) `a a B b b b b` is not a valid right-sentential form of this grammar

### Solution
Trace the rightmost derivation of `a a a b b b b b b`:
1. $S \Rightarrow B$
2. $\Rightarrow a B b b$
3. $\Rightarrow a (a B b b) b b = a a B b b b b$
4. $\Rightarrow a a (a b b) b b b b = a a a b b b b b b$

In reverse (bottom-up shift-reduce parsing), right before reducing `a a B b b b b`, the rightmost derivation produced `a a B b b b b` from `a B b b` by expanding the $B$ at position 2 via $B \to a B b b$.
- Therefore, at `a a B b b b b` (positions `1:a, 2:a, 3:B, 4:b, 5:b, 6:b, 7:b`), the handle is **$B \to a B b b$** spanning positions **`2--5`**, reducing `a a B b b b b` to **`a B b b`**.
- **Why (A) is wrong:** Positions `1--4` cover `a a B b`, which does not match $B \to a B b b$.
- **Why (C) is wrong:** Reducing $B$ to $S$ would prevent reducing the surrounding `a ... b b` via $B \to a B b b$.
- **Why (D) is wrong:** `a a B b b b b` is a valid right-sentential form.

Hence **(B)** is correct.

## Q52
type: NAT
marks: 2
subject: compiler-design
topic: parsing
answer: 17
difficulty: hard
pyq: 2024s2-55

Consider the following context-free grammar with start symbol $S$ and terminals $\{a, b, c, d, e\}$:
$$S \to a A \mid B b$$
$$A \to c A \mid B$$
$$B \to d S \mid e$$

Augment the grammar with $S' \to S$, and let $I_0 = \text{CLOSURE}(\{S' \to \bullet S\})$ be the initial state of the **LR(0)** automaton. Let $k$ be the number of LR(0) items in $\text{GOTO}(I_0, a)$, and let $N$ be the total number of states in the canonical collection of LR(0) item sets (including $I_0$).

What is $k + N$?

### Solution
1. **Compute $I_0 = \text{CLOSURE}(\{S' \to \bullet S\})$:**
   - $S' \to \bullet S$
   - $S \to \bullet a A$, $S \to \bullet B b$
   - $B \to \bullet d S$, $B \to \bullet e$
   ($5$ items in $I_0$.)
2. **Compute $\text{GOTO}(I_0, a)$:**
   - Move dot over `a`: $S \to a \bullet A$.
   - Closure adds $A \to \bullet c A$, $A \to \bullet B$, $B \to \bullet d S$, $B \to \bullet e$.
   - Total items in $\text{GOTO}(I_0, a)$: **$k = 5$**.
3. **Enumerate all distinct LR(0) states ($N = 12$):**
   - $I_0$: $\{S' \to \bullet S,\; S \to \bullet aA,\; S \to \bullet Bb,\; B \to \bullet dS,\; B \to \bullet e\}$
   - $I_1 = \text{GOTO}(I_0, S) = \{S' \to S\bullet\}$
   - $I_2 = \text{GOTO}(I_0, a) = \{S \to a\bullet A,\; A \to \bullet cA,\; A \to \bullet B,\; B \to \bullet dS,\; B \to \bullet e\}$
   - $I_3 = \text{GOTO}(I_0, B) = \{S \to B\bullet b\}$
   - $I_4 = \text{GOTO}(I_0, d) = \{B \to d\bullet S,\; S \to \bullet aA,\; S \to \bullet Bb,\; B \to \bullet dS,\; B \to \bullet e\}$
   - $I_5 = \text{GOTO}(I_0, e) = \{B \to e\bullet\}$
   - $I_6 = \text{GOTO}(I_2, A) = \{S \to aA\bullet\}$
   - $I_7 = \text{GOTO}(I_2, c) = \{A \to c\bullet A,\; A \to \bullet cA,\; A \to \bullet B,\; B \to \bullet dS,\; B \to \bullet e\}$
   - $I_8 = \text{GOTO}(I_2, B) = \{A \to B\bullet\}$
   - $I_9 = \text{GOTO}(I_3, b) = \{S \to Bb\bullet\}$
   - $I_{10} = \text{GOTO}(I_4, S) = \{B \to dS\bullet\}$
   - $I_{11} = \text{GOTO}(I_7, A) = \{A \to cA\bullet\}$
   (All other transitions lead back to existing states $I_2, I_3, I_4, I_5, I_7, I_8$.)
   Total LR(0) states: **$N = 12$**.

$$k + N = 5 + 12 = \mathbf{17}.$$

## Q53
type: MCQ
marks: 2
subject: compiler-design
topic: parsing
answer: D
difficulty: medium

Consider the following context-free grammar with start symbol $S$ and terminals $\{a, b\}$:
$$S \to A a \mid b$$
$$A \to a \mid \varepsilon$$

Augment the grammar with $S' \to S$. Which one of the following statements about parsing this grammar with **LR(0)** and **SLR(1)** is **TRUE**?

(A) The initial LR(0) state $I_0$ has a reduce-reduce conflict, which is resolved in SLR(1).
(B) The initial LR(0) state $I_0$ has a shift-reduce conflict, which is **resolved** in SLR(1) because $a \notin \text{FOLLOW}(A)$.
(C) The grammar is SLR(1) and LALR(1), though not LR(0).
(D) The initial state $I_0$ has a shift-reduce conflict that **remains unresolved** in SLR(1), LALR(1), and Canonical LR(1).

### Solution
1. **Compute $I_0 = \text{CLOSURE}(\{S' \to \bullet S\})$:**
   $$I_0 = \{S' \to \bullet S,\;\; S \to \bullet A a,\;\; S \to \bullet b,\;\; A \to \bullet a,\;\; A \to \bullet\}$$
   - Notice $I_0$ contains shift items on `a` ($A \to \bullet a$) and `b` ($S \to \bullet b$), **and** the complete item $A \to \bullet$ (from $A \to \varepsilon$).
   - Thus $I_0$ has a **shift-reduce conflict** in LR(0).
2. **Check SLR(1) and LR(1) lookahead:**
   - From $S \to A a$, we have $a \in \text{FOLLOW}(A)$ (in fact $\text{FOLLOW}(A) = \{a\}$).
   - Even in Canonical LR(1), the item $[S \to \bullet Aa, \$]$ generates $[A \to \bullet, a]$ alongside $[A \to \bullet a, a]$ in $I_0$!
   - Thus on lookahead `a` in $I_0$, the parser faces a conflict between **shift `a`** (via $A \to \bullet a$) and **reduce $A \to \varepsilon$** (via $A \to \bullet$)!
   - Therefore, the shift-reduce conflict persists in SLR(1), LALR(1), and Canonical LR(1) (note that on input `a$` vs `aa$`, one symbol of lookahead `a` in $I_0$ cannot distinguish whether to reduce $A \to \varepsilon$ for `a` or shift `a` for `aa`).

Hence **(D)** is correct.

## Q54
type: NAT
marks: 2
subject: compiler-design
topic: parsing
answer: 23
difficulty: medium

Consider the following context-free grammar with start symbol $S$ and terminals $\{v, w, x, y, z\}$:
$$S \to A x \mid y A z$$
$$A \to w A \mid v$$

Let $N_{\text{LALR}}$ and $N_{\text{CLR}}$ be the total number of states in the **LALR(1)** and **Canonical LR(1)** parsing tables (including the start state $I_0$), respectively, for the augmented grammar $S' \to S$.

What is $N_{\text{LALR}} + N_{\text{CLR}}$?

### Solution
1. **LALR(1) states (= LR(0) states, $N_{\text{LALR}} = 10$):**
   - $I_0$: $\{S' \to \bullet S,\; S \to \bullet Ax,\; S \to \bullet yAz,\; A \to \bullet wA,\; A \to \bullet v\}$
   - $I_1 = \text{GOTO}(I_0, S) = \{S' \to S\bullet\}$
   - $I_2 = \text{GOTO}(I_0, A) = \{S \to A\bullet x\}$
   - $I_3 = \text{GOTO}(I_0, y) = \{S \to y\bullet Az,\; A \to \bullet wA,\; A \to \bullet v\}$
   - $I_4 = \text{GOTO}(I_0, w) = \{A \to w\bullet A,\; A \to \bullet wA,\; A \to \bullet v\}$
   - $I_5 = \text{GOTO}(I_0, v) = \{A \to v\bullet\}$
   - $I_6 = \text{GOTO}(I_2, x) = \{S \to Ax\bullet\}$
   - $I_7 = \text{GOTO}(I_3, A) = \{S \to yA\bullet z\}$
   - $I_8 = \text{GOTO}(I_4, A) = \{A \to wA\bullet\}$
   - $I_9 = \text{GOTO}(I_7, z) = \{S \to yAz\bullet\}$
   Total LR(0) / LALR(1) states $= \mathbf{10}$.

2. **Canonical LR(1) states ($N_{\text{CLR}} = 13$):**
   - In $I_0$, $A$-items carry lookahead **`x`** (from $S \to \bullet A x$), producing $3$ states for `w`, `v`, and `wA`:
     - $[A \to w\bullet A, x]$ (+ closure with `, x`)
     - $[A \to v\bullet, x]$
     - $[A \to wA\bullet, x]$
   - In $I_3$ (after shifting `y`), $S \to y\bullet A z$ spawns $A$-items with lookahead **`z`**, creating **$3$ distinct** LR(1) states that do not merge with the `x`-lookahead states:
     - $[A \to w\bullet A, z]$ (+ closure with `, z`)
     - $[A \to v\bullet, z]$
     - $[A \to wA\bullet, z]$
   - All other $7$ states appear once each, giving $N_{\text{CLR}} = 10 + 3 = \mathbf{13}$.

$$N_{\text{LALR}} + N_{\text{CLR}} = 10 + 13 = \mathbf{23}.$$

## Q55
type: MSQ
marks: 2
subject: compiler-design
topic: parsing
answer: A, B, C
difficulty: hard
pyq: 2025s2-41

Consider two context-free grammars $G_1$ and $G_2$ (with start symbol $S$):
- **Grammar $G_1$** (terminals $\{x, y, z, w, k\}$):
  $$S \to x A z \mid y B z \mid x B w \mid y A w$$
  $$A \to k, \qquad B \to k$$
- **Grammar $G_2$** (terminals $\{a, b, c, d, e\}$):
  $$S \to A a \mid b$$
  $$A \to A c \mid S d \mid e$$

Which of the following statements is/are **TRUE**?

(A) $G_1$ is **Canonical LR(1)**, but **not LALR(1)**.
(B) $G_2$ is **SLR(1)** and **LALR(1)**, but **not LL(1)**.
(C) Both $G_1$ and $G_2$ are **unambiguous** context-free grammars.
(D) Merging Canonical LR(1) states that share a common core in $G_1$ introduces a **shift-reduce** conflict.

### Solution
1. **Analyze $G_1$:**
   - In Canonical LR(1), after `x k` the state has $\{[A \to k\bullet, z],\; [B \to k\bullet, w]\}$ (disjoint lookaheads: reduce $A$ on $z$, reduce $B$ on $w$), and after `y k` the state has $\{[B \to k\bullet, z],\; [A \to k\bullet, w]\}$ (also conflict-free!). Thus $G_1$ is **Canonical LR(1)**.
   - When LALR(1) merges those two states (same core $\{A \to k\bullet,\; B \to k\bullet\}$), the merged state becomes $\{[A \to k\bullet, z/w],\; [B \to k\bullet, z/w]\}$, creating **reduce-reduce conflicts** on both $z$ and $w$! Thus $G_1$ is **not LALR(1)** **(A is TRUE, D is FALSE)**.
2. **Analyze $G_2$:**
   - $G_2$ has indirect left recursion ($S \Rightarrow A a \Rightarrow S d a$), so it cannot be **LL(1)**.
   - Compute $\text{FOLLOW}(S) = \{\$, d\}$ and $\text{FOLLOW}(A) = \{a, c\}$. The only LR(0) state with a complete item alongside a shift item is $\text{GOTO}(I_0, S) = \{S' \to S\bullet,\; A \to S\bullet d\}$, which shifts on `d` and reduces $S' \to S$ on `$\$$`. Because `d` and `$\$$` are disjoint, SLR(1) has zero conflicts.
   - Hence $G_2$ is **SLR(1)**, **LALR(1)**, and **LR(1)**, and not LL(1) **(B is TRUE)**.
3. **Unambiguity:**
   - Every LR(1) grammar is unambiguous; since both $G_1$ and $G_2$ are LR(1), both are unambiguous **(C is TRUE)**.

Hence **(A), (B), and (C)** are TRUE.
