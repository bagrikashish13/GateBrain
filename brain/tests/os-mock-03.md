---
title: "Operating Systems · Mock 03"
duration: 15
created: 2026-10-17
description: GATE-level OS mock (the OS questions of the former OS + DBMS + TOC Mock 02).
---

## Q1
type: MCQ
marks: 1
subject: os
topic: processes-threads
answer: A

Consider the following C program executing on a UNIX-like operating system:

```c
#include <stdio.h>
#include <unistd.h>

int main() {
    pid_t p1, p2;
    p1 = fork();
    if (p1 == 0) {
        fork();
        printf("A\n");
    } else {
        p2 = fork();
        if (p2 == 0) {
            fork();
            printf("B\n");
        }
    }
    return 0;
}
```

Assuming that all `fork()` system calls execute successfully, what is the total number of processes created (including the initial parent process), and how many times are `"A"` and `"B"` printed in total?

(A) 5 processes; "A" is printed 2 times, "B" is printed 2 times
(B) 6 processes; "A" is printed 3 times, "B" is printed 2 times
(C) 5 processes; "A" is printed 3 times, "B" is printed 1 time
(D) 4 processes; "A" is printed 2 times, "B" is printed 2 times

### Solution
Let us trace the process tree starting with the initial process $P_0$:

1. **First `fork()`:**
   - $P_0$ executes `p1 = fork()`.
   - A new child process $C_1$ is created.
   - For $C_1$, `p1 == 0`.
   - For $P_0$, `p1 > 0` (the PID of $C_1$).

2. **Branch 1: Inside child $C_1$ (`p1 == 0`):**
   - $C_1$ enters the `if (p1 == 0)` block.
   - $C_1$ executes `fork()`, creating a child process $C_{11}$.
   - Both $C_1$ and $C_{11}$ proceed to execute `printf("A\n")`.
   - Neither executes the `else` block.
   - Therefore, `"A"` is printed exactly **2 times**.

3. **Branch 2: Inside parent $P_0$ (`p1 != 0`):**
   - $P_0$ enters the `else` block.
   - $P_0$ executes `p2 = fork()`, creating a child process $C_2$.
   - For $P_0$, `p2 > 0` (the PID of $C_2$). $P_0$ does not enter `if (p2 == 0)` and exits.
   - For child $C_2$, `p2 == 0`. $C_2$ enters the `if (p2 == 0)` block.
   - $C_2$ executes `fork()`, creating a child process $C_{21}$.
   - Both $C_2$ and $C_{21}$ proceed to execute `printf("B\n")`.
   - Therefore, `"B"` is printed exactly **2 times**.

4. **Total Processes:**
   - The processes are:
     1. $P_0$ (initial parent)
     2. $C_1$ (created by $P_0$)
     3. $C_{11}$ (created by $C_1$)
     4. $C_2$ (created by $P_0$)
     5. $C_{21}$ (created by $C_2$)
   - Total number of processes in the system $= 5$.

Hence, (A) is the correct option.

## Q2
type: NAT
marks: 1
subject: os
topic: cpu-scheduling
answer: 15

Consider three processes $P_1, P_2$, and $P_3$ that arrive at time $t = 0\text{ ms}$ with CPU burst times of $6\text{ ms}$, $4\text{ ms}$, and $8\text{ ms}$, respectively. The processes are scheduled using the Round Robin (RR) scheduling algorithm with a time quantum of $q = 3\text{ ms}$.

The ready queue is initially ordered as $P_1, P_2, P_3$. When a process is preempted by the timer, it is placed at the tail of the ready queue. Each context switch incurs an overhead of $1\text{ ms}$. No context switch overhead is incurred at time $t = 0\text{ ms}$ before the first process begins execution.

The turnaround time of process $P_1$ is ______ ms.

### Solution
Let us trace the Round Robin execution on a Gantt chart:

- **Initial state ($t = 0\text{ ms}$):**
  - Ready queue: $[P_1(6), P_2(4), P_3(8)]$.
  - Context switch overhead at $t = 0$ is $0\text{ ms}$.

- **$t = 0$ to $3\text{ ms}$:**
  - $P_1$ executes for 1 quantum ($3\text{ ms}$).
  - Remaining burst of $P_1 = 6 - 3 = 3\text{ ms}$.
  - Context switch: $t = 3$ to $4\text{ ms}$ ($1\text{ ms}$).
  - Ready queue becomes: $[P_2(4), P_3(8), P_1(3)]$.

- **$t = 4$ to $7\text{ ms}$:**
  - $P_2$ executes for 1 quantum ($3\text{ ms}$).
  - Remaining burst of $P_2 = 4 - 3 = 1\text{ ms}$.
  - Context switch: $t = 7$ to $8\text{ ms}$ ($1\text{ ms}$).
  - Ready queue becomes: $[P_3(8), P_1(3), P_2(1)]$.

- **$t = 8$ to $11\text{ ms}$:**
  - $P_3$ executes for 1 quantum ($3\text{ ms}$).
  - Remaining burst of $P_3 = 8 - 3 = 5\text{ ms}$.
  - Context switch: $t = 11$ to $12\text{ ms}$ ($1\text{ ms}$).
  - Ready queue becomes: $[P_1(3), P_2(1), P_3(5)]$.

- **$t = 12$ to $15\text{ ms}$:**
  - $P_1$ executes for its remaining burst of $3\text{ ms}$.
  - Remaining burst of $P_1 = 3 - 3 = 0\text{ ms}$.
  - $P_1$ finishes execution at time $t = 15\text{ ms}$.

**Turnaround Time ($\text{TAT}$):**
$$\text{TAT}(P_1) = \text{Completion Time} - \text{Arrival Time} = 15 - 0 = 15\text{ ms}$$

Hence, the answer is 15.

## Q3
type: MCQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: B

Consider the following proposed software solution to the critical section problem for two concurrent processes $P_0$ and $P_1$. The shared variables are:

```c
boolean flag[2] = {false, false};
int turn = 0;
```

The code executed by process $P_i$ ($i \in \{0, 1\}$, with $j = 1 - i$) is:

```c
while (true) {
    flag[i] = true;
    while (turn != i) {
        while (flag[j]) {
            // busy wait
        }
        turn = i;
    }
    
    /* Critical Section */
    
    flag[i] = false;
    
    /* Remainder Section */
}
```

Which of the following statements is TRUE regarding this algorithm?

(A) It satisfies Mutual Exclusion, but violates Progress.
(B) It satisfies Progress, but violates Mutual Exclusion.
(C) It satisfies both Mutual Exclusion and Progress.
(D) It violates both Mutual Exclusion and Progress.

### Solution
Let us test the fundamental requirements: Mutual Exclusion and Progress.

1. **Test for Mutual Exclusion:**
   Mutual Exclusion requires that at most one process can execute in its critical section at any given time.
   Consider the following execution interleaving:
   - Initial state: `flag[0] = false`, `flag[1] = false`, `turn = 0`.
   - Step 1: $P_1$ wants to enter its critical section. It sets `flag[1] = true`.
   - Step 2: $P_1$ evaluates the outer loop condition: `turn != 1` ($0 \ne 1$), which is `true`.
   - Step 3: $P_1$ enters the outer loop and checks the inner loop: `while (flag[0])`. Since `flag[0] == false`, $P_1$ does not busy wait and exits the inner loop.
   - Step 4: Before $P_1$ can execute `turn = 1`, a context switch occurs, and CPU is allocated to $P_0$.
   - Step 5: $P_0$ sets `flag[0] = true`.
   - Step 6: $P_0$ evaluates `while (turn != 0)`. Since `turn == 0`, $0 \ne 0$ is `false`.
   - Step 7: $P_0$ bypasses the loop and **enters the Critical Section**.
   - Step 8: Context switch back to $P_1$.
   - Step 9: $P_1$ resumes from where it was preempted and executes `turn = 1`.
   - Step 10: $P_1$ reaches the end of the outer while loop and re-evaluates `while (turn != 1)`. Since `turn == 1`, $1 \ne 1$ is `false`.
   - Step 11: $P_1$ exits the loop and **enters the Critical Section**.

   Both $P_0$ and $P_1$ are now simultaneously inside their Critical Sections!
   Therefore, **Mutual Exclusion is VIOLATED**.

2. **Test for Progress:**
   Progress requires that if no process is in its critical section and some processes wish to enter, only those processes not in their remainder section can participate in deciding who enters next, and this selection cannot be postponed indefinitely (no deadlock).
   - If only one process wants to enter (say $P_1$ while $P_0$ is in its remainder section with `flag[0] = false`):
     - $P_1$ sets `flag[1] = true`.
     - If `turn == 1`, it enters directly.
     - If `turn == 0`, $P_1$ sees `flag[0] == false`, sets `turn = 1`, and enters. It is never blocked by $P_0$.
   - If both processes want to enter at the same time:
     - If `turn == 0`, $P_0$ directly enters without waiting.
     - If `turn == 1`, $P_1$ directly enters without waiting.
     - Deadlock cannot occur because neither process waits indefinitely if the other does not enter.
   Therefore, **Progress is satisfied**.

Hence, the algorithm satisfies Progress, but violates Mutual Exclusion (Option B).

## Q4
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 80

Consider a virtual memory system implementing a two-level hierarchical page table and a Translation Lookaside Buffer (TLB). The system has the following timing parameters:
- TLB lookup time $= 20\text{ ns}$
- Main memory access time $= 100\text{ ns}$

The TLB is accessed first for every virtual address translation:
- On a TLB hit, the physical frame number is obtained directly from the TLB, and the operand in main memory is accessed.
- On a TLB miss, each of the two levels of the page table in main memory must be accessed sequentially to obtain the physical frame number, the TLB is updated, and then the target operand in main memory is accessed.

Assume that all pages are resident in main memory (the page fault rate is 0). If the Effective Memory Access Time (EMAT) must not exceed $160\text{ ns}$, the MINIMUM required TLB hit ratio (expressed as an integer percentage) is ______ %.

### Solution
Let $h$ denote the TLB hit ratio ($0 \le h \le 1$).

1. **Memory access time on a TLB hit ($T_{\text{hit}}$):**
   $$T_{\text{hit}} = \text{TLB lookup time} + \text{Memory access time} = 20\text{ ns} + 100\text{ ns} = 120\text{ ns}$$

2. **Memory access time on a TLB miss ($T_{\text{miss}}$):**
   On a TLB miss, the translation requires:
   - 1 TLB lookup ($20\text{ ns}$)
   - 1 memory access to the level-1 page table ($100\text{ ns}$)
   - 1 memory access to the level-2 page table ($100\text{ ns}$)
   - 1 memory access to the actual data word ($100\text{ ns}$)
   $$T_{\text{miss}} = 20 + 100 + 100 + 100 = 320\text{ ns}$$

3. **Effective Memory Access Time (EMAT):**
   $$\text{EMAT} = h \cdot T_{\text{hit}} + (1 - h) \cdot T_{\text{miss}}$$
   $$\text{EMAT} = 120h + 320(1 - h) = 320 - 200h$$

4. **Constraint:**
   $$\text{EMAT} \le 160\text{ ns}$$
   $$320 - 200h \le 160$$
   $$200h \ge 160$$
   $$h \ge \frac{160}{200} = 0.80$$

Expressed as a percentage:
$$h \ge 80\%$$

Hence, the minimum required TLB hit ratio is 80%.

## Q5
type: MSQ
marks: 2
subject: os
topic: file-systems-io
answer: A, B, C

Consider a UNIX-style file system where each inode contains:
- 12 direct block pointers
- 1 single indirect block pointer
- 1 double indirect block pointer
- 1 triple indirect block pointer

The file system parameters are:
- Disk block size $= 4\text{ KB} = 4096\text{ bytes}$
- Disk block address pointer size $= 4\text{ bytes}$ (32-bit addresses)

Assume that the inode of an open file is already loaded into main memory, but none of its index blocks or data blocks are cached in memory. Which of the following statements is/are TRUE?

(A) The maximum file size supported by this inode structure exceeds $4\text{ TB}$.
(B) To read a byte at byte offset $30\text{ KB}$ from the start of the file, exactly 1 disk block access is required.
(C) To read a byte at byte offset $20\text{ MB}$ from the start of the file, exactly 3 disk block accesses are required.
(D) The total number of data blocks that can be addressed by the single indirect pointer is 512.

### Solution
Let us analyze the capacities and access patterns:

1. **Pointers per disk block:**
   $$\text{Pointers per block} = \frac{\text{Block size}}{\text{Pointer size}} = \frac{4096\text{ bytes}}{4\text{ bytes}} = 1024 = 2^{10}\text{ pointers}$$

2. **Block capacities:**
   - **Direct pointers (12):** $12\text{ data blocks} = 12 \times 4\text{ KB} = 48\text{ KB}$.
   - **Single indirect pointer (1):** $1024\text{ data blocks} = 1024 \times 4\text{ KB} = 4\text{ MB}$.
   - **Double indirect pointer (1):** $1024 \times 1024 = 2^{20}\text{ data blocks} = 2^{20} \times 4\text{ KB} = 4\text{ GB}$.
   - **Triple indirect pointer (1):** $1024^3 = 2^{30}\text{ data blocks} = 2^{30} \times 4\text{ KB} = 4\text{ TB}$.

3. **Evaluating Statement (A):**
   $$\text{Maximum file size} = 48\text{ KB} + 4\text{ MB} + 4\text{ GB} + 4\text{ TB} > 4\text{ TB}$$
   Because $4\text{ TB} + 4\text{ GB} + 4\text{ MB} + 48\text{ KB} > 4\text{ TB}$, **(A) is TRUE**.

4. **Evaluating Statement (B):**
   - Byte offset $= 30\text{ KB} = 30 \times 1024 = 30720\text{ bytes}$.
   - Logical block index $= \lfloor 30\text{ KB} / 4\text{ KB} \rfloor = 7$.
   - Since $7 < 12$, block index 7 is addressed directly by one of the 12 direct pointers stored in the inode.
   - Because the inode is already in memory, the system directly fetches the data block from disk.
   - Disk accesses required $= 1$. Thus, **(B) is TRUE**.

5. **Evaluating Statement (C):**
   - Byte offset $= 20\text{ MB} = 20 \times 1024\text{ KB} = 20480\text{ KB}$.
   - Logical block index $= \lfloor 20480\text{ KB} / 4\text{ KB} \rfloor = 5120$.
   - Direct blocks cover blocks $0$ to $11$.
   - Single indirect covers blocks $12$ to $12 + 1024 - 1 = 1035$.
   - Double indirect covers blocks $1036$ to $1036 + 1024^2 - 1 = 1049611$.
   - Since $1036 \le 5120 \le 1049611$, the target block lies within the double indirect region.
   - To read this block (with inode in memory):
     1. Read the 1st-level index block from disk (1st access).
     2. Read the 2nd-level index block from disk (2nd access).
     3. Read the actual data block from disk (3rd access).
   - Total disk accesses $= 3$. Thus, **(C) is TRUE**.

6. **Evaluating Statement (D):**
   - The single indirect pointer references an index block containing $4096 / 4 = 1024$ pointers to data blocks, not 512.
   - Thus, **(D) is FALSE**.

Hence, statements A, B, and C are TRUE.
