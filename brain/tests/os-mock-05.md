---
title: "Operating Systems · Mock 05"
duration: 15
created: 2026-10-21
description: GATE-level OS mock (the OS questions of the former OS + DBMS + TOC Mock 04).
---

## Q1
type: MCQ
marks: 1
subject: os
topic: processes-threads
answer: A

Consider the following statements regarding User-Level Threads (ULTs) and Kernel-Level Threads (KLTs):

- $S_1$: In the Many-to-One multithreading model, if one user-level thread executes a blocking system call, the operating system blocks the entire process (including all other threads belonging to that process).
- $S_2$: In the One-to-One multithreading model, multiple threads of the same process can execute concurrently in true parallel fashion across multiple physical CPU cores.
- $S_3$: Switching the CPU execution context between two user-level threads belonging to the same process requires a trap to kernel mode and an OS-level context switch.
- $S_4$: In the Many-to-Many multithreading model, the kernel scheduler allocates CPU time to kernel threads without needing to be aware of the individual user-level threads mapped onto them.

Which of the above statements are TRUE?

(A) $S_1, S_2$, and $S_4$ only
(B) $S_1$ and $S_2$ only
(C) $S_2, S_3$, and $S_4$ only
(D) $S_1, S_2, S_3$, and $S_4$

### Solution
Let us analyze each statement based on multithreading models and thread management:

1. **Statement $S_1$ is TRUE:**
   In the Many-to-One model, all user-level threads of a process are mapped to a single kernel thread. Because the operating system kernel is unaware of the individual user threads and manages only the single underlying kernel thread, any blocking system call (such as a synchronous I/O request) issued by any user thread causes the kernel to block the entire process.

2. **Statement $S_2$ is TRUE:**
   In the One-to-One model, each user-level thread is mapped to a distinct kernel-level thread. The kernel scheduler can dispatch these distinct kernel threads to run simultaneously on separate physical processor cores of a multi-core/multiprocessor architecture, achieving true hardware-level parallelism.

3. **Statement $S_3$ is FALSE:**
   User-level threads are managed entirely by a user-space thread runtime library without kernel intervention. Context switching between user-level threads simply involves saving and restoring user registers, program counter, and stack pointer in user space. It does NOT require invoking a trap instruction, switching to kernel mode, or incurring OS kernel context switch overhead.

4. **Statement $S_4$ is TRUE:**
   In the Many-to-Many model (and two-level models), user threads are scheduled onto available kernel threads (Lightweight Processes / LWPs) by the user-level thread library (Process Contention Scope, PCS). The kernel scheduler is responsible only for scheduling the kernel threads onto physical processors (System Contention Scope, SCS), without needing awareness of the internal user-level thread mappings.

Therefore, statements $S_1, S_2,$ and $S_4$ are TRUE.

Hence, (A) is the correct option.

## Q2
type: NAT
marks: 1
subject: os
topic: deadlock
answer: 18

Consider a system with 4 processes $P_1, P_2, P_3,$ and $P_4$ competing for identical, reusable instances of a single resource type $R$. The maximum resource demands of the processes are:
- $\text{Max}(P_1) = 3$
- $\text{Max}(P_2) = 5$
- $\text{Max}(P_3) = 6$
- $\text{Max}(P_4) = 7$

The MINIMUM number of instances of resource $R$ that the system must possess to guarantee that a deadlock can NEVER occur is ______.

### Solution
Let us determine the condition for deadlock freedom in a system with $N$ processes sharing identical units of a single resource type:

1. **Worst-case deadlock scenario:**
   A deadlock can occur if and only if every process has acquired one unit less than its maximum requirement and is blocked waiting for its final resource unit:
   $$\text{Allocated}(P_i) = \text{Max}(P_i) - 1$$

2. **Total resources allocated in this state:**
   $$\sum_{i=1}^4 (\text{Max}(P_i) - 1) = (3 - 1) + (5 - 1) + (6 - 1) + (7 - 1) = 2 + 4 + 5 + 6 = 17$$
   If the system has only 17 instances, all 17 could be allocated across the 4 processes such that each process is waiting for 1 additional unit, resulting in a circular wait and deadlock.

3. **Condition for deadlock freedom:**
   To guarantee that at least one process can always obtain its maximum requirement, terminate, and release all its held resources back to the pool, the total number of resource instances $M$ must satisfy:
   $$M \ge \sum_{i=1}^4 (\text{Max}(P_i) - 1) + 1$$
   $$M \ge 17 + 1 = 18$$

Therefore, the minimum number of instances required is 18.

Hence, the answer is 18.

## Q3
type: NAT
marks: 2
subject: os
topic: concurrency-synchronization
answer: 6

Two concurrent processes $P_1$ and $P_2$ share an integer variable $C$, which is initialized to 10.

Process $P_1$ executes:
```c
for (int i = 0; i < 3; i++) {
    C = C + 1;
}
```

Process $P_2$ executes:
```c
for (int j = 0; j < 4; j++) {
    C = C - 1;
}
```

Each statement `C = C + 1` in $P_1$ is compiled into three atomic machine instructions using private register $R_1$:
```
LOAD  R1, C
ADD   R1, #1
STORE C, R1
```

Each statement `C = C - 1` in $P_2$ is compiled into three atomic machine instructions using private register $R_2$:
```
LOAD  R2, C
SUB   R2, #1
STORE C, R2
```

Preemption can occur between any two machine instructions. The MINIMUM possible final value of $C$ after both processes have completed all their loop iterations is ______.

### Solution
Let us find the minimum possible final value of $C$:

1. **Initial parameters and operations:**
   - Initial value: $C = 10$.
   - $P_1$ performs 3 increments.
   - $P_2$ performs 4 decrements.
   - If executed without interference (serially):
     $$C_{\text{serial}} = 10 + 3 - 4 = 9$$

2. **Mechanism to minimize $C$:**
   To minimize the final value of $C$, we want:
   - All 3 increments of $P_1$ to be completely overwritten (lost updates).
   - $P_2$'s decrements to take full effect on the initial value $10$.

3. **Interleaving trace to achieve the minimum value:**
   - **Step 1:** Process $P_2$ begins its 1st iteration:
     - Executes `LOAD R2, C` $\implies R_2 = 10$.
     - Executes `SUB R2, #1` $\implies R_2 = 9$.
     - Context switch occurs **immediately before** `STORE C, R2`.
   - **Step 2:** Process $P_1$ runs to full completion:
     - Iteration 1: Reads 10, writes 11 ($C = 11$).
     - Iteration 2: Reads 11, writes 12 ($C = 12$).
     - Iteration 3: Reads 12, writes 13 ($C = 13$).
     - $P_1$ terminates.
   - **Step 3:** Context switch back to $P_2$:
     - $P_2$ resumes and executes `STORE C, R2` $\implies C = 9$.
     - *(Notice: All 3 increments executed by $P_1$ have been completely obliterated by this store!)*
   - **Step 4:** Process $P_2$ executes its remaining 3 iterations without interruption:
     - Iteration 2: Reads 9, writes 8 ($C = 8$).
     - Iteration 3: Reads 8, writes 7 ($C = 7$).
     - Iteration 4: Reads 7, writes 6 ($C = 6$).
     - $P_2$ terminates.

4. **Why $C$ cannot be smaller than 6:**
   - The initial value is 10.
   - $P_1$ only issues increment instructions (`ADD #1`); $P_1$ never decreases $C$.
   - $P_2$ issues exactly 4 decrement instructions (`SUB #1`) throughout its entire lifetime.
   - In any execution trace, $C$ can decrease by at most 1 in each of $P_2$'s 4 stores:
     $$\text{Min final value} \ge 10 - 4 = 6$$

Therefore, the minimum possible final value of $C$ is 6.

Hence, the answer is 6.

## Q4
type: MCQ
marks: 2
subject: os
topic: memory-management
answer: A

Consider a 64-bit computer architecture with the following virtual memory specifications:
- Virtual address space $= 48\text{ bits}$
- Physical address space $= 36\text{ bits}$
- Page size $= 8\text{ KB} = 8192\text{ bytes}$
- The operating system implements an **Inverted Page Table** to map virtual pages to physical frames.
- Each entry in the inverted page table contains:
  - Process ID (PID): 16 bits
  - Virtual Page Number (VPN): $k$ bits
  - Control and protection bits (valid, dirty, reference, read/write/execute): 7 bits
  - Hash chain pointer to resolve collisions: $p$ bits (pointing to an entry within the inverted page table)

Assuming each inverted page table entry is rounded up to the nearest integer number of bytes, and the hash chain pointer must be wide enough to address every frame in the inverted page table:

The total size of the Inverted Page Table (in Megabytes, where $1\text{ MB} = 2^{20}\text{ bytes}$) is:

(A) $88\text{ MB}$
(B) $64\text{ MB}$
(C) $96\text{ MB}$
(D) $128\text{ MB}$

### Solution
Let us determine the dimensions of the inverted page table:

1. **Number of physical frames:**
   - Physical address size $= 36\text{ bits}$.
   - Page size $= 8\text{ KB} = 2^{13}\text{ bytes} \implies \text{Page offset} = 13\text{ bits}$.
   - Number of physical frames in memory:
     $$\text{Number of frames} = \frac{2^{36}}{2^{13}} = 2^{23}\text{ frames}$$
   - An Inverted Page Table contains **exactly one entry per physical frame**.
   - Therefore, the inverted page table contains exactly $2^{23}$ entries.

2. **Virtual Page Number (VPN) size ($k$):**
   - Virtual address size $= 48\text{ bits}$.
   - Since page offset is 13 bits:
     $$k = 48 - 13 = 35\text{ bits}$$

3. **Hash chain pointer size ($p$):**
   - The hash chain pointer references entries within the inverted page table.
   - Since there are $2^{23}$ entries:
     $$p = \log_2(2^{23}) = 23\text{ bits}$$

4. **Total size of each Inverted Page Table Entry:**
   $$\text{Entry bits} = \text{PID} + \text{VPN} + \text{Control bits} + \text{Hash pointer}$$
   $$\text{Entry bits} = 16 + 35 + 7 + 23 = 81\text{ bits}$$
   - Rounding up to the nearest integer number of bytes:
     $$\text{Entry size} = \left\lceil \frac{81}{8} \right\rceil = \lceil 10.125 \rceil = 11\text{ bytes}$$

5. **Total Inverted Page Table Size:**
   $$\text{Total Size} = 2^{23}\text{ entries} \times 11\text{ bytes/entry} = 8 \times 2^{20} \times 11\text{ bytes} = 88 \times 2^{20}\text{ bytes} = 88\text{ MB}$$

Hence, (A) is the correct option.

## Q5
type: NAT
marks: 2
subject: os
topic: file-systems-io
answer: 38

A hard disk drive has 200 cylinders numbered from 0 to 199. The disk queue contains pending read/write requests for the following cylinders:

$$95, \quad 180, \quad 34, \quad 119, \quad 11, \quad 123, \quad 62, \quad 64$$

The read/write head is currently positioned at cylinder 50 and is moving in the direction of **increasing cylinder numbers** (towards cylinder 199).

Let $T_{\text{SCAN}}$ be the total head movement (in cylinders) under the **SCAN** (Elevator) scheduling algorithm.
Let $T_{\text{LOOK}}$ be the total head movement (in cylinders) under the **LOOK** scheduling algorithm.

The difference $(T_{\text{SCAN}} - T_{\text{LOOK}})$ is ______ cylinders.

### Solution
Let us trace the head movement for both SCAN and LOOK algorithms:
- Current head position: 50
- Direction of movement: Increasing (towards 199)
- Requested cylinders sorted in ascending order:
  $$\{ 11, \; 34, \; 62, \; 64, \; 95, \; 119, \; 123, \; 180 \}$$

---

1. **Tracing SCAN (Elevator algorithm):**
   - In SCAN, the head moves in the given direction servicing requests until it reaches the **boundary cylinder (199)**, regardless of whether there is a request at 199.
   - Then, it reverses direction and moves towards cylinder 0, servicing all remaining requests in the reverse direction until the last pending request is reached.
   - **Forward pass:**
     - Starts at 50, services $62, 64, 95, 119, 123, 180$, and moves all the way to boundary cylinder $199$.
     - Head movement $= 199 - 50 = 149$ cylinders.
   - **Reverse pass:**
     - From 199, moves downward servicing $34$ and $11$.
     - The lowest request is at cylinder 11 (the head does not need to proceed to 0 since no requests remain).
     - Head movement $= 199 - 11 = 188$ cylinders.
   - **Total SCAN head movement:**
     $$T_{\text{SCAN}} = (199 - 50) + (199 - 11) = 149 + 188 = 337\text{ cylinders}$$

---

2. **Tracing LOOK algorithm:**
   - In LOOK, the head moves in the given direction servicing requests only as far as the **furthest requested cylinder (180)**, without travelling to the disk boundary (199).
   - Upon servicing the request at 180, it immediately reverses direction and travels downward to service the lowest requested cylinder (11).
   - **Forward pass:**
     - From 50 to the highest requested cylinder 180.
     - Head movement $= 180 - 50 = 130$ cylinders.
   - **Reverse pass:**
     - From 180 down to the lowest requested cylinder 11.
     - Head movement $= 180 - 11 = 169$ cylinders.
   - **Total LOOK head movement:**
     $$T_{\text{LOOK}} = (180 - 50) + (180 - 11) = 130 + 169 = 299\text{ cylinders}$$

---

3. **Computing the difference $(T_{\text{SCAN}} - T_{\text{LOOK}})$:**
   $$T_{\text{SCAN}} - T_{\text{LOOK}} = 337 - 299 = 38\text{ cylinders}$$

*(Alternative Direct Insight: Notice that SCAN travels to cylinder 199 and back to 180, covering the distance $(199 - 180)$ twice, whereas LOOK reverses immediately at 180. Thus, the extra distance is simply $2 \times (199 - 180) = 2 \times 19 = 38$ cylinders).*

Hence, the answer is 38.
