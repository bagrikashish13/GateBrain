---
title: Test Series · Focus 01 (OS)
duration: 30
created: 2026-12-29
description: 10 OS questions, 15 marks (5 real PYQs + 5 new). First 5 are 1-mark, last 5 are 2-mark. Goal is 8 attempts, not marks.
paper: pyq
---

## Q1
type: MCQ
marks: 1
subject: os
topic: processes-threads
answer: C
difficulty: easy
pyq: 2012-8

A process executes the code

```c
fork();
fork();
fork();
```

The total number of **child** processes created is

(A) 3
(B) 4
(C) 7
(D) 8

### Solution
*Real PYQ: GATE CSE 2012, Q8.*

1. Every `fork()` is executed by all the processes that exist at that moment, so each one doubles the count: $1 \to 2 \to 4 \to 8$.
2. After three forks there are $2^3 = 8$ processes in total.
3. One of them is the original parent, so the children are $8 - 1 = 7$.

- **(A)** counts the `fork()` lines, not the processes.
- **(B)** is only the number created by the last `fork()`.
- **(D)** is the total, with the original parent still included.

## Q2
type: MSQ
marks: 1
subject: os
topic: processes-threads
answer: A, C
difficulty: easy

A process $P$ has a global variable `g`. $P$ creates a thread $T$, and it also creates a child process $C$ using `fork()`. After both have been created, the main thread of $P$ changes the value of `g`. Which of the following statements is/are **TRUE**?

(A) $T$ can see the new value of `g`.
(B) $C$ can see the new value of `g`.
(C) $T$ has its own stack and its own program counter.
(D) $T$ has its own page table, separate from that of the main thread of $P$.

### Solution
- **(A) TRUE:** threads of one process share its address space, so there is only one `g`.
- **(B) FALSE:** after `fork()`, the child has its **own copy** of the memory. A later change by the parent is not seen by the child.
- **(C) TRUE:** each thread runs on its own, so it needs its own stack, registers and program counter.
- **(D) FALSE:** one address space means one page table, shared by all the threads of the process.

## Q3
type: NAT
marks: 1
subject: os
topic: file-systems-io
answer: 99.55 to 99.65
difficulty: medium
pyq: 2014s2-20

A FAT (file allocation table) based file system is being used and the total overhead of each entry in the FAT is 4 bytes in size. Given a $100 \times 10^6$ bytes disk on which the file system is stored and data block size is $10^3$ bytes, the maximum size of a file that can be stored on this disk in units of $10^6$ bytes is ________.

### Solution
*Real PYQ: GATE CSE 2014 Set 2, Q20.*

1. Number of blocks on the disk $= \dfrac{100 \times 10^6}{10^3} = 10^5$.
2. The FAT has one entry per block, so its size is $10^5 \times 4 = 0.4 \times 10^6$ bytes.
3. The rest of the disk can hold the file: $(100 - 0.4) \times 10^6 = 99.6 \times 10^6$ bytes.

The answer is **99.6**.

**Trap:** answering 100, forgetting that the FAT itself is stored on the disk.

## Q4
type: NAT
marks: 1
subject: os
topic: memory-management
answer: 15476
difficulty: easy

A system uses paging with a page size of 2048 bytes. Part of the page table of a process is given below (all numbers are in decimal).

| Page number | Frame number |
|---|---|
| 0 | 3 |
| 1 | 9 |
| 2 | 7 |
| 3 | 4 |

The physical address (in decimal) corresponding to the logical address 5236 is ________.

### Solution
1. Page number $= \lfloor 5236 / 2048 \rfloor = 2$.
2. Offset $= 5236 - 2 \times 2048 = 5236 - 4096 = 1140$.
3. Page 2 is in frame 7, so the physical address is $7 \times 2048 + 1140 = 14336 + 1140 = \mathbf{15476}$.

**Trap:** the offset never changes. Only the page number is replaced by the frame number.

## Q5
type: MCQ
marks: 1
subject: os
topic: virtual-memory
answer: B
difficulty: medium
pyq: 2018-10

Consider a process executing on an operating system that uses demand paging. The average time for a memory access in the system is $M$ units if the corresponding memory page is available in memory, and $D$ units if the memory access causes a page fault. It has been experimentally measured that the average time taken for a memory access in the process is $X$ units.

Which one of the following is the correct expression for the page fault rate experienced by the process?

(A) $(D - M)/(X - M)$
(B) $(X - M)/(D - M)$
(C) $(D - X)/(D - M)$
(D) $(X - M)/(D - X)$

### Solution
*Real PYQ: GATE CSE 2018, Q10.*

Let the page fault rate be $p$. A fraction $p$ of the accesses takes $D$, and the rest take $M$:

$$X = pD + (1 - p)M = M + p(D - M)$$

$$p = \frac{X - M}{D - M}$$

- **(A)** is this fraction upside down, so it would be more than 1.
- **(C)** is $1 - p$, the rate of accesses **without** a fault.
- **(D)** is $p/(1-p)$, faults divided by non-faults.

**Quick check:** if there are no faults, $X = M$, and the rate must be 0. If every access faults, $X = D$, and the rate must be 1. Only (B) gives both.

## Q6
type: MCQ
marks: 2
subject: os
topic: virtual-memory
answer: B
difficulty: medium
pyq: 2012-42

Consider the virtual page reference string

$$1, 2, 3, 2, 4, 1, 3, 2, 4, 1$$

on a demand paged virtual memory system running on a computer system that has main memory size of 3 page frames which are initially empty. Let LRU, FIFO and OPTIMAL denote the number of page faults under the corresponding page replacement policy. Then

(A) OPTIMAL < LRU < FIFO
(B) OPTIMAL < FIFO < LRU
(C) OPTIMAL = LRU
(D) OPTIMAL = FIFO

### Solution
*Real PYQ: GATE CSE 2012, Q42.*

The pages in memory after each reference (**F** = page fault):

| Reference | 1 | 2 | 3 | 2 | 4 | 1 | 3 | 2 | 4 | 1 | Faults |
|---|---|---|---|---|---|---|---|---|---|---|---|
| FIFO | 1 **F** | 1 2 **F** | 1 2 3 **F** | 1 2 3 | 2 3 4 **F** | 3 4 1 **F** | 3 4 1 | 4 1 2 **F** | 4 1 2 | 4 1 2 | **6** |
| OPTIMAL | 1 **F** | 1 2 **F** | 1 2 3 **F** | 1 2 3 | 1 3 4 **F** | 1 3 4 | 1 3 4 | 1 2 4 **F** | 1 2 4 | 1 2 4 | **5** |
| LRU | 1 **F** | 1 2 **F** | 1 2 3 **F** | 1 2 3 | 2 3 4 **F** | 1 2 4 **F** | 1 3 4 **F** | 1 2 3 **F** | 2 3 4 **F** | 1 2 4 **F** | **9** |

So OPTIMAL (5) < FIFO (6) < LRU (9), which is **(B)**.

- **(A)** is the trap: LRU is often better than FIFO, but not always.
- **(C)** and **(D)** are wrong because all three counts are different.

## Q7
type: NAT
marks: 2
subject: os
topic: cpu-scheduling
answer: 5.5
difficulty: medium
pyq: 2014s3-32

An operating system uses shortest remaining time first scheduling algorithm for pre-emptive scheduling of processes. Consider the following set of processes with their arrival times and CPU burst times (in milliseconds):

| Process | Arrival Time | Burst Time |
|---|---|---|
| P1 | 0 | 12 |
| P2 | 2 | 4 |
| P3 | 3 | 6 |
| P4 | 8 | 5 |

The average waiting time (in milliseconds) of the processes is ________.

### Solution
*Real PYQ: GATE CSE 2014 Set 3, Q32.*

1. **0 to 2:** P1 runs (10 left).
2. **At 2:** P2 needs 4, less than P1's 10. P2 runs **2 to 6**. P3 arrives at 3 needing 6, more than P2's 3 left, so there is no switch.
3. **At 6:** P3 (6) beats P1 (10). P3 starts.
4. **At 8:** P4 arrives needing 5, but P3 has only 4 left. P3 goes on and runs **6 to 12**.
5. **12 to 17:** P4. **17 to 27:** P1.

Waiting time = finish − arrival − burst:

| Process | Finish | Waiting |
|---|---|---|
| P1 | 27 | $27 - 0 - 12 = 15$ |
| P2 | 6 | $6 - 2 - 4 = 0$ |
| P3 | 12 | $12 - 3 - 6 = 3$ |
| P4 | 17 | $17 - 8 - 5 = 4$ |

Average $= (15 + 0 + 3 + 4)/4 = 22/4 = \mathbf{5.5}$.

**Trap:** switching to P4 at time 8. Compare it with P3's **remaining** time (4), not its full burst (6).

## Q8
type: MCQ
marks: 2
subject: os
topic: virtual-memory
answer: B
difficulty: medium

A system uses a two-level page table that is kept in main memory, along with a TLB. Searching the TLB takes 10 ns and one main memory access takes 100 ns. On a TLB miss, both levels of the page table are accessed after the TLB search. There are no page faults and no caches, and the time to update the TLB is negligible.

If the effective memory access time is 140 ns, the TLB hit ratio is

(A) 0.80
(B) 0.85
(C) 0.90
(D) 0.95

### Solution
Let the hit ratio be $h$.

- **TLB hit:** TLB search + the data $= 10 + 100 = 110$ ns.
- **TLB miss:** TLB search + two page-table accesses + the data $= 10 + 200 + 100 = 310$ ns.

$$110h + 310(1 - h) = 140 \;\Rightarrow\; 200h = 170 \;\Rightarrow\; h = \mathbf{0.85}$$

Putting the other options back in:

- **(A)** 0.80 gives $310 - 160 = 150$ ns.
- **(C)** 0.90 gives $310 - 180 = 130$ ns.
- **(D)** 0.95 gives $310 - 190 = 120$ ns.

**Trap:** forgetting the final access for the data itself, or counting only one page-table access on a miss.

## Q9
type: MCQ
marks: 2
subject: os
topic: file-systems-io
answer: C
difficulty: medium

The index node (inode) of a file has 12 direct block pointers, 1 single indirect block pointer and 1 double indirect block pointer. The disk block size is 1024 bytes and each block pointer takes 4 bytes. The inode is already in main memory, but no other block of the file is.

A program reads one byte at each of the byte offsets 10000, 200000 and 300000 of the file (offsets start from 0). The total number of disk blocks read is

(A) 3
(B) 5
(C) 6
(D) 9

### Solution
One block holds $1024 / 4 = 256$ pointers. So, counting the file's blocks from 0:

| Blocks of the file | Reached through | Disk reads for one byte |
|---|---|---|
| 0 to 11 | direct | 1 (data) |
| 12 to 267 | single indirect | 2 (pointer block, data) |
| 268 onwards | double indirect | 3 (two pointer blocks, data) |

Now find the block of each offset:

- $10000 / 1024 = 9.7\ldots$ → block 9 → direct → **1** read
- $200000 / 1024 = 195.3\ldots$ → block 195 → single indirect → **2** reads
- $300000 / 1024 = 292.9\ldots$ → block 292 → double indirect → **3** reads

Total $= 1 + 2 + 3 = \mathbf{6}$. The three paths share no block, so nothing is saved.

- **(A)** counts only the three data blocks.
- **(B)** treats block 292 as single indirect, but that ends at block 267.
- **(D)** takes 3 reads for every byte.

## Q10
type: NAT
marks: 2
subject: os
topic: processes-threads
answer: 6
difficulty: hard
pyq: 2024s1-47

Consider the following C program. Assume that every call to `fork()` succeeds.

```c
#include <stdio.h>
#include <unistd.h>

int main(void) {
    int x = 0;
    for (int i = 0; i < 4; i++)
        if (fork() == 0)
            x = x + 1;
    printf("%d ", x);
    return 0;
}
```

The number of processes that print the value 2 is ________.

### Solution
*A new question, as hard as GATE CSE 2024 Set 1, Q47.*

`fork()` returns 0 only in the child. So in each round, every process splits into two: the parent keeps its `x`, and the child gets `x + 1`.

Count how many processes have each value of `x` after each round:

| After round | x = 0 | x = 1 | x = 2 | x = 3 | x = 4 | Total |
|---|---|---|---|---|---|---|
| start | 1 | | | | | 1 |
| 1 | 1 | 1 | | | | 2 |
| 2 | 1 | 2 | 1 | | | 4 |
| 3 | 1 | 3 | 3 | 1 | | 8 |
| 4 | 1 | 4 | **6** | 4 | 1 | 16 |

Each new number is the one above it (the parents) plus the one above and to the left (the children). So **6** processes print 2.

**Shortcut:** a process prints 2 if it was the child in exactly 2 of the 4 rounds: $\binom{4}{2} = 6$.

**Trap:** thinking that `x` is shared. Each process has its own copy after `fork()`.
