---
title: "Operating Systems · Mock 08"
duration: 15
created: 2026-11-05
description: GATE-level OS mock (the OS questions of the former OS + DBMS + TOC Mock 07).
---

## Q1
type: MCQ
marks: 1
subject: os
topic: deadlock
answer: A

Consider the following three statements regarding deadlock handling in operating systems:

- $S_1$: In a system where every resource type has only a single instance, the presence of a cycle in the Resource Allocation Graph (RAG) is both a necessary and sufficient condition for deadlock.
- $S_2$: In the Banker's algorithm for deadlock avoidance, if the system enters an unsafe state, it is guaranteed that the system will inevitably transition into a deadlock state.
- $S_3$: Deadlock prevention by imposing a total ordering on all resource types and requiring processes to request resources in strictly increasing order eliminates the "Circular Wait" condition.

Which of the statements is/are **TRUE**?

(A) $S_1$ and $S_3$ only
(B) $S_1$ and $S_2$ only
(C) $S_2$ and $S_3$ only
(D) $S_1, S_2$, and $S_3$

### Solution
- **Statement $S_1$ is TRUE:**
  - In a Resource Allocation Graph where every resource class has strictly 1 instance, a cycle implies that each process in the cycle is holding 1 resource and waiting for another resource held by the next process in the cycle.
  - Since no other instances exist, none of these processes can make progress.
  - Therefore, for single-instance resource systems: $\text{Cycle in RAG} \iff \text{Deadlock}$. (In multi-instance systems, a cycle is necessary but not sufficient; a knot is sufficient).
- **Statement $S_2$ is FALSE:**
  - An **unsafe state** is NOT synonymous with a deadlocked state.
  - An unsafe state simply means that the operating system cannot guarantee that deadlock will be avoided if every process requests its maximum declared resource demand at the same time.
  - If processes do not claim their maximum claims simultaneously, or if a process finishes early and releases resources, the system can return to a safe state without ever encountering a deadlock. Deadlocked states are a proper subset of unsafe states ($\text{Deadlocked} \subset \text{Unsafe}$).
- **Statement $S_3$ is TRUE:**
  - Havender's hierarchical ordering assigns a global unique integer $F(R)$ to each resource type $R$.
  - By requiring that any process requesting resource $R_j$ after holding $R_i$ must have $F(R_j) > F(R_i)$, it is impossible to form a circular chain $P_0 \to P_1 \to \dots \to P_n \to P_0$ because that would require $F(R_0) < F(R_1) < \dots < F(R_n) < F(R_0)$, which is a contradiction.
  - Hence, the **Circular Wait** condition is eliminated.
- Therefore, only $S_1$ and $S_3$ are TRUE. Option (A) is correct.

## Q2
type: MCQ
marks: 1
subject: os
topic: cpu-scheduling
answer: A

Consider the following four statements regarding CPU scheduling algorithms:

- $S_1$: In Round Robin (RR) scheduling, as the time quantum $q \to \infty$, the scheduling behavior becomes equivalent to First-Come-First-Served (FCFS).
- $S_2$: For a set of stationary processes arriving at time $t = 0$, the non-preemptive Shortest Job First (SJF) algorithm is optimal in the sense of minimizing average waiting time.
- $S_3$: In priority scheduling, aging is an effective technique used to eliminate the possibility of starvation of low-priority processes.
- $S_4$: The convoy effect in First-Come-First-Served (FCFS) occurs when short CPU-bound processes are blocked waiting behind a long I/O-bound process.

Which of the statements is/are **TRUE**?

(A) $S_1, S_2$, and $S_3$ only
(B) $S_1$ and $S_3$ only
(C) $S_2, S_3$, and $S_4$ only
(D) $S_1, S_2, S_3$, and $S_4$

### Solution
- **Statement $S_1$ is TRUE:**
  - In Round Robin scheduling, if the time quantum $q$ is larger than the burst time of any process in the system ($q \to \infty$), no process will be preempted before finishing its CPU burst.
  - Each process executes to completion in the order it arrived in the ready queue, which is exactly the behavior of FCFS.
- **Statement $S_2$ is TRUE:**
  - Non-preemptive SJF gives the minimum average waiting time for a set of processes that are simultaneously available at $t = 0$.
  - Scheduling shorter jobs first decreases the waiting times of all subsequent jobs by a greater amount than scheduling longer jobs first would increase them.
- **Statement $S_3$ is TRUE:**
  - Starvation (indefinite blocking) in priority scheduling occurs when a stream of high-priority processes keeps arriving, preventing low-priority processes from ever getting the CPU.
  - **Aging** gradually increases the priority of processes as they wait in the ready queue over time, ensuring that even the lowest-priority process will eventually achieve the highest priority and execute.
- **Statement $S_4$ is FALSE (Classic GATE Trap):**
  - The convoy effect in FCFS occurs when a single **long CPU-bound process** holds the CPU while multiple **short I/O-bound processes** wait in the ready queue.
  - The I/O devices sit idle while the CPU-bound process runs. When it finishes and goes to I/O, the short I/O-bound processes quickly execute their small CPU bursts and rush back to the I/O queue, leaving the CPU idle.
  - Statement $S_4$ erroneously states that short CPU-bound processes wait behind a long I/O-bound process (an I/O-bound process relinquishes the CPU quickly and would not block the CPU queue).
- Therefore, only $S_1, S_2$, and $S_3$ are TRUE. Option (A) is correct.

## Q3
type: NAT
marks: 2
subject: os
topic: memory-management
answer: 320

Consider a computer system with the following virtual memory specifications:
- Virtual address space: 32 bits
- Physical memory (RAM) size: $512\text{ MB}$ ($2^{29}\text{ bytes}$)
- Page size: $8\text{ KB}$ ($2^{13}\text{ bytes}$)
- The system employs an **Inverted Page Table** to map virtual addresses to physical frame numbers.
- Each Inverted Page Table Entry (IPTE) contains:
  - Process ID (PID)
  - Virtual Page Number (VPN)
  - Protection, valid, and status bits: 4 bits
- The operating system supports a maximum of $1024$ concurrent processes.
- Each entry in the inverted page table is allocated the minimum whole number of bytes (i.e. byte-aligned).

What is the total size of the Inverted Page Table in Kilobytes (KB)?

### Solution
- **Step 1: Determine the number of entries in the Inverted Page Table:**
  - Unlike a hierarchical page table where entries correspond to virtual pages, an Inverted Page Table has **exactly one entry per physical frame**.
  - Frame count:
    $$\text{Number of physical frames} = \frac{\text{Physical Memory Size}}{\text{Page Size}} = \frac{512\text{ MB}}{8\text{ KB}} = \frac{2^{29}}{2^{13}} = 2^{16} = 65,536\text{ frames}$$
  - Therefore, the Inverted Page Table has exactly $2^{16} = 65,536$ entries.
- **Step 2: Calculate the size of each Inverted Page Table Entry (IPTE):**
  - **Process ID (PID) field:**
    - Maximum concurrent processes $= 1024 = 2^{10}$.
    - Bits required for PID $= \lceil \log_2(1024) \rceil = 10\text{ bits}$.
  - **Virtual Page Number (VPN) field:**
    - Virtual address size $= 32\text{ bits}$.
    - Page offset bits $= \log_2(8\text{ KB}) = \log_2(2^{13}) = 13\text{ bits}$.
    - Virtual Page Number (VPN) bits $= 32 - 13 = 19\text{ bits}$.
  - **Status and protection bits:**
    - Given as $4\text{ bits}$.
  - **Total bits per entry:**
    $$\text{Bits per entry} = 10\text{ (PID)} + 19\text{ (VPN)} + 4\text{ (Status)} = 33\text{ bits}$$
  - **Byte-alignment:**
    $$\text{Bytes per entry} = \left\lceil \frac{33}{8} \right\rceil = 5\text{ bytes}$$
- **Step 3: Calculate total Inverted Page Table size:**
  $$\text{Total Table Size} = 2^{16}\text{ entries} \times 5\text{ bytes/entry} = 65,536 \times 5 = 327,680\text{ bytes}$$
  $$\text{Table Size in KB} = \frac{327,680}{1024} = \frac{2^{16} \times 5}{2^{10}} = 2^6 \times 5 = 64 \times 5 = 320\text{ KB}$$
- *(Note: If stored without byte padding, $\frac{65536 \times 33}{8 \times 1024} = 264\text{ KB}$. With standard whole-byte allocation, it is 320 KB).*
- The answer is 320.

## Q4
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 7

Consider a demand-paged computer system with $3$ physical page frames allocated to a process. Initially, all $3$ page frames are empty.

The process references pages in the following sequence:

$$1, \; 3, \; 0, \; 3, \; 5, \; 6, \; 3, \; 1, \; 6, \; 1, \; 2, \; 0, \; 6, \; 3$$

Assume the system uses the **Optimal Page Replacement** algorithm (which replaces the page that will not be used for the longest period of time in the future).

What is the total number of page faults that occur during the execution of this reference string?

### Solution
- Let us trace the execution step-by-step with 3 frames under the Optimal Page Replacement policy:

| Step | Page Ref | Frame Content | Outcome | Page Replaced & Reason |
| :---: | :---: | :---: | :---: | :--- |
| 1 | **1** | $[1, -, -]$ | **Fault (1)** | Empty frame allocated |
| 2 | **3** | $[1, 3, -]$ | **Fault (2)** | Empty frame allocated |
| 3 | **0** | $[1, 3, 0]$ | **Fault (3)** | Empty frame allocated |
| 4 | **3** | $[1, 3, 0]$ | **Hit** | Page 3 already in frame |
| 5 | **5** | $[1, 3, 5]$ | **Fault (4)** | Future uses: 3 at step 7, 1 at step 8, 0 at step 12. Page 0 is used farthest in the future; **replace 0 with 5**. |
| 6 | **6** | $[1, 3, 6]$ | **Fault (5)** | Future uses: 3 at step 7, 1 at step 8, 5 is never referenced again. **Replace 5 with 6**. |
| 7 | **3** | $[1, 3, 6]$ | **Hit** | Page 3 already in frame |
| 8 | **1** | $[1, 3, 6]$ | **Hit** | Page 1 already in frame |
| 9 | **6** | $[1, 3, 6]$ | **Hit** | Page 6 already in frame |
| 10 | **1** | $[1, 3, 6]$ | **Hit** | Page 1 already in frame |
| 11 | **2** | $[2, 3, 6]$ | **Fault (6)** | Future uses: 6 at step 13, 3 at step 14, 1 is never referenced again. **Replace 1 with 2**. |
| 12 | **0** | $[0, 3, 6]$ | **Fault (7)** | Future uses: 6 at step 13, 3 at step 14, 2 is never referenced again. **Replace 2 with 0**. |
| 13 | **6** | $[0, 3, 6]$ | **Hit** | Page 6 already in frame |
| 14 | **3** | $[0, 3, 6]$ | **Hit** | Page 3 already in frame |

- **Summary:**
  - Total page references = 14
  - Page hits = 7 (at steps 4, 7, 8, 9, 10, 13, 14)
  - Page faults = 7 (at steps 1, 2, 3, 5, 6, 11, 12)
- Therefore, the total number of page faults is 7.

## Q5
type: NAT
marks: 2
subject: os
topic: file-systems-io
answer: 6

Consider a UNIX-style file system where each file inode has:
- 12 direct disk block pointers
- 1 single indirect disk block pointer
- 1 double indirect disk block pointer
- 1 triple indirect disk block pointer

The disk block size is $4\text{ KB}$ ($4096\text{ bytes}$), and each disk block address pointer requires $4\text{ bytes}$.

A process has already opened a large file whose inode is currently in main memory. No data blocks or index blocks of the file are initially in memory. The process issues a read system call to read a contiguous chunk of $10\text{ KB}$ ($10,240\text{ bytes}$) starting from byte offset $4,240,000$.

What is the total number of disk block accesses (including all index blocks and data blocks) required to service this read operation?

### Solution
- **Step 1: Compute pointer capacity per index block:**
  $$\text{Pointers per index block} = \frac{\text{Block Size}}{\text{Pointer Size}} = \frac{4096\text{ bytes}}{4\text{ bytes}} = 1024\text{ pointers}$$
- **Step 2: Determine byte address ranges for the inode structures:**
  1. **Direct pointers (12 blocks):**
     - Capacity $= 12 \times 4096\text{ bytes} = 49,152\text{ bytes}$.
     - Byte range: $[0, 49152)$.
  2. **Single indirect pointer (1 index block pointing to 1024 data blocks):**
     - Capacity $= 1024 \times 4096\text{ bytes} = 4,194,304\text{ bytes}$.
     - Byte range: $[49152, 49152 + 4194304) = [49152, 4243456)$.
  3. **Double indirect pointer:**
     - Byte range starts at offset $4,243,456$.
     - 1 first-level index block points to 1024 second-level index blocks, each pointing to 1024 data blocks.
- **Step 3: Analyze the requested read operation:**
  - Starting offset $= 4,240,000$.
  - Number of bytes to read $= 10,240\text{ bytes}$.
  - Ending byte offset $= 4,240,000 + 10,240 - 1 = 4,250,239$.
  - Notice that the boundary between single indirect and double indirect is byte $4,243,456$:
    $$4,240,000 < 4,243,456 \le 4,250,239$$
  - Thus, the requested data spans across **both the single indirect and the double indirect regions**!
- **Step 4: Count disk accesses for the single indirect region:**
  - Byte range in single indirect: $[4,240,000, 4,243,456)$.
  - Offset within single indirect $= 4,240,000 - 49,152 = 4,190,848$.
  - Block index $= \lfloor 4,190,848 / 4096 \rfloor = 1023$ (the 1024th and final data block of single indirect).
  - To read this data block requires:
    1. $1$ disk access to read the single indirect index block.
    2. $1$ disk access to read data block 1023.
  - Subtotal for single indirect $= 1 + 1 = 2\text{ disk accesses}$.
- **Step 5: Count disk accesses for the double indirect region:**
  - Byte range in double indirect: $[4,243,456, 4,250,239]$.
  - Offset within double indirect $= 4,250,239 - 4,243,456 = 6,783\text{ bytes}$.
  - Since each data block holds $4096\text{ bytes}$:
    - First data block (block index 0): covers bytes $[0, 4096)$ of double indirect.
    - Second data block (block index 1): covers bytes $[4096, 8192)$ of double indirect.
  - Because $6,783 < 8192$, exactly $2$ data blocks of double indirect are accessed (data block 0 and data block 1).
  - Both data blocks 0 and 1 are referenced from the **very first second-level index block** (which holds pointers for blocks 0 to 1023).
  - To read these data blocks requires:
    1. $1$ disk access to read the first-level double indirect index block.
    2. $1$ disk access to read the first second-level double indirect index block.
    3. $2$ disk accesses to read the two data blocks (data block 0 and data block 1).
  - Subtotal for double indirect $= 1 + 1 + 2 = 4\text{ disk accesses}$.
- **Step 6: Total disk block accesses:**
  $$\text{Total accesses} = 2\text{ (single indirect)} + 4\text{ (double indirect)} = 6\text{ disk accesses}$$
- The answer is 6.
