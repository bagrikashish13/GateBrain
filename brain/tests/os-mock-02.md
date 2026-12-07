---
title: Operating Systems · Mock 02
duration: 15
created: 2026-12-07
description: 5 GATE-level OS questions covering fork/process creation, CPU-I/O overlap, set-associative TLB sizing, inode block accesses, and random disk read time.
---

## Q1
type: MCQ
marks: 1
subject: os
topic: processes-threads
answer: B
difficulty: easy

Consider the following C program on a POSIX/UNIX system. Assume every `fork()` call succeeds and `\n` flushes `stdout` immediately.

```c
int main() {
    for (int i = 0; i < 3; i++) {
        if (fork() == 0)
            continue;
        printf("X\n");
    }
    return 0;
}
```

How many **total child processes** are created, and how many times is **`X`** printed?

(A) $3$ children, $3$ times
(B) $7$ children, $7$ times
(C) $7$ children, $8$ times
(D) $8$ children, $7$ times

### Solution
Let us trace the loop iteration by iteration:

1. **Iteration `i = 0` ($1$ process entering):**
   - The initial parent $P_0$ calls `fork()`, creating $1$ child $C_1$.
   - In $C_1$, `fork() == 0`, so it executes `continue` (skips `printf`) and proceeds to `i = 1`.
   - In $P_0$, `fork() > 0`, so it prints `X` ($1$ print) and proceeds to `i = 1`.
2. **Iteration `i = 1` ($2$ processes entering: $P_0, C_1$):**
   - Each of the $2$ processes calls `fork()`, creating $2$ new children.
   - Both new children `continue` without printing; both parents ($P_0, C_1$) print `X` ($2$ prints).
3. **Iteration `i = 2` ($4$ processes entering):**
   - Each of the $4$ processes calls `fork()`, creating $4$ new children.
   - All $4$ new children `continue` without printing and then exit the loop; all $4$ parents print `X` ($4$ prints).

- **Total processes:** $2^3 = 8$, so total **child processes created** $= 8 - 1 = 7$.
- **Total times `X` is printed:** $1 + 2 + 4 = 7$.

- **Why (A) is wrong:** Confuses sequential `fork()` inside a conditional with only the root parent looping.
- **Why (C) is wrong:** Counts total processes ($8$) instead of prints ($7$), forgetting that the final $4$ children created at `i = 2` skip `printf`.
- **Why (D) is wrong:** Counts total processes ($8$) instead of *child* processes ($8 - 1 = 7$).

## Q2
type: MCQ
marks: 1
subject: os
topic: cpu-scheduling
answer: B
difficulty: medium

Two processes $P_1$ and $P_2$ arrive at $t = 0\text{ ms}$. Each executes $10\text{ ms}$ on the CPU, then performs $30\text{ ms}$ of independent I/O (both can perform I/O simultaneously), and finally executes $10\text{ ms}$ on the CPU before terminating. With a single CPU and zero context-switch overhead, what are the **minimum possible total time** to finish both processes and the **CPU utilization** during that interval?

(A) $50\text{ ms},\; 80\%$
(B) $60\text{ ms},\; 66.67\%$
(C) $70\text{ ms},\; 57.14\%$
(D) $80\text{ ms},\; 50\%$

### Solution
To minimize total completion time, keep the CPU busy whenever a process is ready:

1. **$t = 0$ to $10\text{ ms}$:** $P_1$ runs its first CPU burst. At $t = 10$, $P_1$ starts its $30\text{ ms}$ I/O (finishes I/O at $t = 40$).
2. **$t = 10$ to $20\text{ ms}$:** While $P_1$ is doing I/O, $P_2$ runs its first CPU burst. At $t = 20$, $P_2$ starts its $30\text{ ms}$ I/O (finishes I/O at $t = 50$).
3. **$t = 20$ to $40\text{ ms}$:** Both $P_1$ and $P_2$ are performing I/O simultaneously, so the CPU is idle for $20\text{ ms}$.
4. **$t = 40$ to $50\text{ ms}$:** $P_1$ finishes I/O at $t = 40$ and runs its final CPU burst.
5. **$t = 50$ to $60\text{ ms}$:** $P_2$ finishes I/O at $t = 50$ and runs its final CPU burst, terminating at $t = 60\text{ ms}$.

Total time $= 60\text{ ms}$. Total CPU busy time $= 2 \times (10 + 10) = 40\text{ ms}$.
$$\text{CPU Utilization} = \frac{40}{60} \times 100\% = 66.67\%$$

- **Why (A) is wrong:** Assumes $P_2$ can start its first CPU burst at $t = 0$ in parallel with $P_1$, which is impossible on a single CPU.
- **Why (C) and (D) are wrong:** Result from unnecessarily idling the CPU instead of overlapping $P_2$'s CPU/I/O bursts with $P_1$'s I/O.

## Q3
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 1280
difficulty: medium

A paging system uses a $40$-bit virtual address space, a $32$-bit physical address space, and a page size of $16\text{ KB}$ ($2^{14}$ bytes). Its $4$-way set-associative TLB has a **TLB reach of $4\text{ MB}$**. Each TLB entry stores the TLB tag, physical frame number (PFN), $1$ valid bit, and $1$ read/write bit. What is the **total size of the TLB (in bytes)**?

### Solution
1. **Virtual and physical field widths:**
   - Page offset $= \log_2(16\text{ KB}) = 14\text{ bits}$.
   - Virtual Page Number $(\text{VPN}) = 40 - 14 = 26\text{ bits}$.
   - Physical Frame Number $(\text{PFN}) = 32 - 14 = 18\text{ bits}$.
2. **Number of TLB entries and sets:**
   $$\text{TLB entries} = \frac{\text{TLB Reach}}{\text{Page Size}} = \frac{4\text{ MB}}{16\text{ KB}} = \frac{2^{22}}{2^{14}} = 2^8 = 256\text{ entries}$$
   Since the TLB is $4$-way set associative:
   $$\text{Number of sets} = \frac{256}{4} = 64 = 2^6 \implies \text{Set index} = 6\text{ bits}$$
3. **TLB tag and entry size:**
   - $\text{TLB tag} = \text{VPN} - \text{Set index} = 26 - 6 = 20\text{ bits}$.
   - Bits per TLB entry $= 20\text{ (tag)} + 18\text{ (PFN)} + 1\text{ (valid)} + 1\text{ (R/W)} = 40\text{ bits} = 5\text{ bytes}$.
4. **Total TLB size:**
   $$256 \times 5\text{ bytes} = \mathbf{1280\text{ bytes}}$$

## Q4
type: NAT
marks: 2
subject: os
topic: file-systems-io
answer: 9
difficulty: medium

A UNIX-like file system has $1\text{ KB}$ ($1024$-byte) disk blocks and $4$-byte block pointers. Each inode contains $8$ direct pointers, $1$ single-indirect pointer, $1$ double-indirect pointer, and $1$ triple-indirect pointer. Suppose a file's inode is already in memory, **no index or data blocks are cached** initially, and during a single read each required index block is fetched from disk at most once. How many **total disk block accesses** are needed to read a contiguous $6\text{ KB}$ chunk starting at byte offset $262\text{ KB}$ ($262 \times 1024$ bytes)?

### Solution
1. **Pointers per index block:**
   $$P = \frac{1024\text{ bytes}}{4\text{ bytes}} = 256$$
2. **Logical block ranges in the inode:**
   - Direct blocks: indices $0$ to $7$ ($8$ blocks).
   - Single-indirect block: indices $8$ to $8 + 256 - 1 = 263$ ($256$ blocks).
   - Double-indirect block: starts at index $264$.
3. **Blocks covered by the read:**
   - Starting block index $= \frac{262\text{ KB}}{1\text{ KB}} = 262$.
   - Number of data blocks to read $= \frac{6\text{ KB}}{1\text{ KB}} = 6$ blocks $\implies$ logical blocks $262, 263, 264, 265, 266, 267$.
4. **Disk block accesses:**
   - **Data blocks:** $6$ accesses (blocks $262$ through $267$).
   - **Blocks $262, 263$ (single indirect):** $1$ access for the single-indirect index block.
   - **Blocks $264\text{–}267$ (double indirect):** These are the first $4$ entries of the first level-2 indirect block under the double-indirect root, so we need $1$ access for the level-1 double-indirect block and $1$ access for that level-2 indirect block.

$$\text{Total disk block accesses} = 6 + 1 + 1 + 1 = \mathbf{9}$$

## Q5
type: NAT
marks: 2
subject: os
topic: file-systems-io
answer: 7.35
difficulty: hard
pyq: 2024s2-43

A hard disk rotates at $7200\text{ RPM}$, has an average seek time of $5\text{ ms}$, and has $400$ sectors per track ($512$ bytes per sector). A file consists of $800$ sectors scattered **randomly** across the disk. Assuming average rotational latency for each sector read, what is the total time (in **seconds**, rounded to $2$ decimal places) to read the entire file?

### Solution
1. **Time for one full rotation:**
   $$T_{\text{rot}} = \frac{60\text{ s}}{7200} = \frac{1}{120}\text{ s} = \frac{1000}{120}\text{ ms} = \frac{25}{3}\text{ ms} \approx 8.3333\text{ ms}$$
2. **Average rotational latency per sector:**
   $$\text{Rotational latency} = \frac{1}{2} T_{\text{rot}} = \frac{25}{6}\text{ ms} \approx 4.1667\text{ ms}$$
3. **Transfer time for $1$ sector:**
   $$\text{Transfer time} = \frac{1}{400} \times T_{\text{rot}} = \frac{25}{1200}\text{ ms} = \frac{1}{48}\text{ ms} \approx 0.020833\text{ ms}$$
4. **Total time per randomly placed sector:**
   $$T_{\text{sector}} = 5 + \frac{25}{6} + \frac{1}{48} = \frac{240 + 200 + 1}{48} = \frac{441}{48} = 9.1875\text{ ms}$$
5. **Total time for $800$ random sectors:**
   $$T_{\text{total}} = 800 \times 9.1875\text{ ms} = 7350\text{ ms} = \mathbf{7.35\text{ seconds}}$$
