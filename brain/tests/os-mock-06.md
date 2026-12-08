---
title: "Operating Systems · Mock 06"
duration: 15
created: 2026-10-23
description: GATE-level OS mock (the OS questions of the former OS + DBMS + TOC Mock 05).
---

## Q1
type: MCQ
marks: 1
subject: os
topic: cpu-scheduling
answer: A

Consider four processes $P_1, P_2, P_3,$ and $P_4$ arriving in the ready queue with the following arrival times and CPU burst times:

| Process | Arrival Time (ms) | Burst Time (ms) |
| :--- | :--- | :--- |
| $P_1$ | 0 | 7 |
| $P_2$ | 2 | 4 |
| $P_3$ | 4 | 1 |
| $P_4$ | 5 | 4 |

The CPU scheduler executes processes using the preemptive Shortest Remaining Time First (SRTF) scheduling algorithm. In the case of a tie in remaining burst time, priority is given to the process with the earlier arrival time. Context switch overhead is negligible (0 ms).

The average waiting time of the four processes is:

(A) 3.0 ms
(B) 3.5 ms
(C) 4.0 ms
(D) 4.5 ms

### Solution
Let us trace the execution of the processes under preemptive Shortest Remaining Time First (SRTF):

1. **At time $t = 0\text{ ms}$:**
   - Only process $P_1$ has arrived.
   - $P_1$ begins execution with remaining burst of $7\text{ ms}$.

2. **At time $t = 2\text{ ms}$:**
   - $P_1$ has executed for $2\text{ ms}$, so its remaining burst is $7 - 2 = 5\text{ ms}$.
   - Process $P_2$ arrives with burst time $4\text{ ms}$.
   - Compare remaining times: $\text{Remaining}(P_2) = 4 < \text{Remaining}(P_1) = 5$.
   - $P_1$ is preempted and placed back in the ready queue. $P_2$ is scheduled and starts executing.

3. **At time $t = 4\text{ ms}$:**
   - $P_2$ has executed for $2\text{ ms}$, so its remaining burst is $4 - 2 = 2\text{ ms}$.
   - Process $P_3$ arrives with burst time $1\text{ ms}$.
   - Compare remaining times: $\text{Remaining}(P_3) = 1 < \text{Remaining}(P_2) = 2 < \text{Remaining}(P_1) = 5$.
   - $P_2$ is preempted. $P_3$ is scheduled and executes from $t = 4$ to $t = 5\text{ ms}$.

4. **At time $t = 5\text{ ms}$:**
   - $P_3$ finishes execution ($\text{Completion Time}(P_3) = 5\text{ ms}$).
   - Process $P_4$ arrives with burst time $4\text{ ms}$.
   - The ready queue contains:
     - $P_2$ with remaining burst $2\text{ ms}$
     - $P_4$ with remaining burst $4\text{ ms}$
     - $P_1$ with remaining burst $5\text{ ms}$
   - The process with the shortest remaining time is $P_2$ ($2\text{ ms}$).
   - $P_2$ resumes execution and runs from $t = 5$ to $t = 7\text{ ms}$.
   - $P_2$ finishes execution ($\text{Completion Time}(P_2) = 7\text{ ms}$).

5. **At time $t = 7\text{ ms}$:**
   - The ready queue contains $P_4$ ($4\text{ ms}$) and $P_1$ ($5\text{ ms}$).
   - Shortest remaining time is $P_4$ ($4\text{ ms}$).
   - $P_4$ executes from $t = 7$ to $t = 11\text{ ms}$.
   - $P_4$ finishes execution ($\text{Completion Time}(P_4) = 11\text{ ms}$).

6. **At time $t = 11\text{ ms}$:**
   - Only $P_1$ remains with remaining burst $5\text{ ms}$.
   - $P_1$ resumes and executes from $t = 11$ to $t = 16\text{ ms}$.
   - $P_1$ finishes execution ($\text{Completion Time}(P_1) = 16\text{ ms}$).

---

**Summary Table:**

| Process | Arrival Time | Burst Time | Completion Time | Turnaround Time ($\text{CT} - \text{AT}$) | Waiting Time ($\text{TAT} - \text{BT}$) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $P_1$ | 0 | 7 | 16 | $16 - 0 = 16$ | $16 - 7 = 9$ |
| $P_2$ | 2 | 4 | 7 | $7 - 2 = 5$ | $5 - 4 = 1$ |
| $P_3$ | 4 | 1 | 5 | $5 - 4 = 1$ | $1 - 1 = 0$ |
| $P_4$ | 5 | 4 | 11 | $11 - 5 = 6$ | $6 - 4 = 2$ |

$$\text{Total Waiting Time} = 9 + 1 + 0 + 2 = 12\text{ ms}$$
$$\text{Average Waiting Time} = \frac{12}{4} = 3.0\text{ ms}$$

Hence, (A) is the correct option.

## Q2
type: NAT
marks: 1
subject: os
topic: memory-management
answer: 512

A computer system uses the binary buddy system for dynamic memory management. Initially, the memory consists of a single contiguous free block of size $1024\text{ KB}$ spanning physical addresses $0\text{ KB}$ to $1023\text{ KB}$.

The following memory requests arrive sequentially:
1. Process $P_1$ requests $110\text{ KB}$
2. Process $P_2$ requests $230\text{ KB}$
3. Process $P_3$ requests $70\text{ KB}$
4. Process $P_4$ requests $55\text{ KB}$

Whenever a block is split into two buddies, the buddy with the lower physical address is selected first for allocation.

The starting physical address (in KB) of the block allocated to Process $P_4$ is ______.

### Solution
In a binary buddy system, a request of size $S$ is allocated the smallest block of size $2^k$ such that $2^k \ge S$.

Let us trace the allocations step by step:

1. **Initial state:**
   One free block $[0, 1024)$ of size $1024\text{ KB}$.

2. **Process $P_1$ requests $110\text{ KB}$:**
   - Smallest power of 2 greater than or equal to $110\text{ KB}$ is $2^7 = 128\text{ KB}$.
   - Split $[0, 1024)$ into buddies $[0, 512)$ and $[512, 1024)$.
   - Split $[0, 512)$ into buddies $[0, 256)$ and $[256, 512)$.
   - Split $[0, 256)$ into buddies $[0, 128)$ and $[128, 256)$.
   - Allocate the lower buddy $[0, 128)$ to $P_1$.
   - Free blocks list:
     - Size $128\text{ KB}$: $[128, 256)$
     - Size $256\text{ KB}$: $[256, 512)$
     - Size $512\text{ KB}$: $[512, 1024)$

3. **Process $P_2$ requests $230\text{ KB}$:**
   - Smallest power of 2 greater than or equal to $230\text{ KB}$ is $2^8 = 256\text{ KB}$.
   - A free block of size $256\text{ KB}$ is directly available: $[256, 512)$.
   - Allocate $[256, 512)$ to $P_2$.
   - Free blocks list:
     - Size $128\text{ KB}$: $[128, 256)$
     - Size $512\text{ KB}$: $[512, 1024)$

4. **Process $P_3$ requests $70\text{ KB}$:**
   - Smallest power of 2 greater than or equal to $70\text{ KB}$ is $2^7 = 128\text{ KB}$.
   - A free block of size $128\text{ KB}$ is directly available: $[128, 256)$.
   - Allocate $[128, 256)$ to $P_3$.
   - Free blocks list:
     - Size $512\text{ KB}$: $[512, 1024)$

5. **Process $P_4$ requests $55\text{ KB}$:**
   - Smallest power of 2 greater than or equal to $55\text{ KB}$ is $2^6 = 64\text{ KB}$.
   - The smallest available free block is $[512, 1024)$ of size $512\text{ KB}$.
   - Split $[512, 1024)$ into $[512, 768)$ and $[768, 1024)$ (size $256\text{ KB}$).
   - Split $[512, 768)$ into $[512, 640)$ and $[640, 768)$ (size $128\text{ KB}$).
   - Split $[512, 640)$ into $[512, 576)$ and $[576, 640)$ (size $64\text{ KB}$).
   - Allocate the lower buddy $[512, 576)$ to $P_4$.

The allocated block for $P_4$ is $[512, 576)$ of size $64\text{ KB}$.
Its starting physical address is 512 KB.

Hence, the answer is 512.

## Q3
type: MCQ
marks: 2
subject: os
topic: concurrency-synchronization
answer: A

Consider the classical Bounded Buffer (Producer-Consumer) synchronization problem using counting and binary semaphores:
- Buffer capacity $= N$ slots
- `mutex` is a binary semaphore initialized to 1
- `empty` is a counting semaphore initialized to $N$
- `full` is a counting semaphore initialized to 0

Suppose a programmer implements the Producer and Consumer processes with the semaphore wait operations ordered as follows:

```c
// Producer process:
while (true) {
    /* produce an item */
    wait(mutex);
    wait(empty);
    /* add item to buffer */
    signal(mutex);
    signal(full);
}

// Consumer process:
while (true) {
    wait(full);
    wait(mutex);
    /* remove item from buffer */
    signal(mutex);
    signal(empty);
    /* consume the item */
}
```

Which of the following statements is TRUE regarding this implementation?

(A) If the buffer becomes completely full ($N$ items), a deadlock can occur because the Producer acquires `mutex` and blocks on `wait(empty)`, preventing the Consumer from entering its critical section to free a buffer slot.
(B) Mutual exclusion inside the critical section is violated, allowing the Producer and Consumer to access the buffer simultaneously.
(C) The implementation works correctly without any possibility of deadlock under all possible execution interleavings.
(D) If the buffer becomes completely empty (0 items), a deadlock can occur because the Consumer acquires `mutex` and blocks on `wait(full)`.

### Solution
Let us trace the behavior of the semaphores under this implementation:

1. **Trace when the buffer is full ($empty = 0, full = N$):**
   - Suppose all $N$ slots of the buffer are currently occupied.
   - The Producer process attempts to produce another item:
     1. Producer executes `wait(mutex)`. Since `mutex = 1`, it decrements `mutex` to 0 and acquires the mutual exclusion lock.
     2. Producer then executes `wait(empty)`. Since `empty = 0`, the Producer is **blocked** waiting for an empty slot. Crucially, the Producer is blocked **while still holding the `mutex` lock**.
   - Now, the Consumer process attempts to consume an item:
     1. Consumer executes `wait(full)`. Since `full = N > 0`, it decrements `full` to $N - 1$ and proceeds.
     2. Consumer executes `wait(mutex)`. Because `mutex` is currently 0 (held by the blocked Producer), the Consumer is **blocked** waiting for `mutex`.
   - **Deadlock condition:**
     - The Producer is waiting for the Consumer to signal `empty` (which happens only after removing an item inside the critical section).
     - The Consumer is waiting for the Producer to signal `mutex`.
     - Neither process can make progress. A circular wait has formed, causing a **system deadlock**.
   - Thus, statement (A) is **TRUE**.

2. **Why statement (D) is FALSE:**
   - In the Consumer code, the order of wait operations is:
     `wait(full); wait(mutex);`
   - If the buffer is empty ($full = 0$), the Consumer calls `wait(full)` and blocks **before** acquiring `mutex`.
   - Because the Consumer does not hold `mutex`, the Producer can still acquire `mutex`, insert an item, and signal `full`, awakening the Consumer. No deadlock occurs when the buffer is empty.

3. **Why statement (B) is FALSE:**
   - In both processes, the buffer access is enclosed within `wait(mutex)` and `signal(mutex)`. Mutual exclusion is never violated.

Therefore, statement (A) is the correct statement.

Hence, (A) is the correct option.

## Q4
type: NAT
marks: 2
subject: os
topic: virtual-memory
answer: 7

Consider a demand-paged virtual memory system with 4 physical page frames, all initially empty. A process generates the following sequence of page references:

$$1, \quad 2, \quad 3, \quad 4, \quad 2, \quad 1, \quad 5, \quad 6, \quad 2, \quad 1, \quad 2, \quad 3$$

The operating system manages page replacement using the Least Recently Used (LRU) algorithm.

The total number of page faults that occur during the execution of this page reference sequence is ______.

### Solution
Let us trace the state of the 4 physical page frames under the LRU page replacement algorithm:
We maintain the set of resident pages ordered from **Most Recently Used (MRU)** to **Least Recently Used (LRU)**.

1. **Ref 1:** Page 1 is referenced.
   - Frame state: `[1]`
   - Outcome: **Page Fault 1**
   - Recency order: `(MRU) 1 (LRU)`

2. **Ref 2:** Page 2 is referenced.
   - Frame state: `[1, 2]`
   - Outcome: **Page Fault 2**
   - Recency order: `(MRU) 2, 1 (LRU)`

3. **Ref 3:** Page 3 is referenced.
   - Frame state: `[1, 2, 3]`
   - Outcome: **Page Fault 3**
   - Recency order: `(MRU) 3, 2, 1 (LRU)`

4. **Ref 4:** Page 4 is referenced.
   - Frame state: `[1, 2, 3, 4]` (All 4 frames are now occupied)
   - Outcome: **Page Fault 4**
   - Recency order: `(MRU) 4, 3, 2, 1 (LRU)`

5. **Ref 2:** Page 2 is referenced.
   - Page 2 is already resident in memory.
   - Outcome: **HIT**
   - Recency order updated: `(MRU) 2, 4, 3, 1 (LRU)`

6. **Ref 1:** Page 1 is referenced.
   - Page 1 is already resident in memory.
   - Outcome: **HIT**
   - Recency order updated: `(MRU) 1, 2, 4, 3 (LRU)`

7. **Ref 5:** Page 5 is referenced.
   - Page 5 is not in memory.
   - Outcome: **Page Fault 5**
   - Victim selection: The LRU page is 3 (at the tail of the recency list).
   - Page 3 is evicted and replaced by 5.
   - Frame state: `[1, 2, 5, 4]`
   - Recency order: `(MRU) 5, 1, 2, 4 (LRU)`

8. **Ref 6:** Page 6 is referenced.
   - Page 6 is not in memory.
   - Outcome: **Page Fault 6**
   - Victim selection: The LRU page is 4 (at the tail of the recency list).
   - Page 4 is evicted and replaced by 6.
   - Frame state: `[1, 2, 5, 6]`
   - Recency order: `(MRU) 6, 5, 1, 2 (LRU)`

9. **Ref 2:** Page 2 is referenced.
   - Page 2 is already resident in memory.
   - Outcome: **HIT**
   - Recency order updated: `(MRU) 2, 6, 5, 1 (LRU)`

10. **Ref 1:** Page 1 is referenced.
    - Page 1 is already resident in memory.
    - Outcome: **HIT**
    - Recency order updated: `(MRU) 1, 2, 6, 5 (LRU)`

11. **Ref 2:** Page 2 is referenced.
    - Page 2 is already resident in memory.
    - Outcome: **HIT**
    - Recency order updated: `(MRU) 2, 1, 6, 5 (LRU)`

12. **Ref 3:** Page 3 is referenced.
    - Page 3 is not in memory.
    - Outcome: **Page Fault 7**
    - Victim selection: The LRU page is 5 (at the tail of the recency list).
    - Page 5 is evicted and replaced by 3.
    - Frame state: `[1, 2, 3, 6]`
    - Recency order: `(MRU) 3, 2, 1, 6 (LRU)`

---

**Summary:**
- Total Page References: 12
- Hits: 5 (at references 5, 6, 9, 10, 11)
- Page Faults: 7 (at references 1, 2, 3, 4, 7, 8, 12)

Hence, the answer is 7.

## Q5
type: MSQ
marks: 2
subject: os
topic: file-systems-io
answer: A, B, C

Consider the implementation of file linking (hard links and symbolic/soft links) in a UNIX-like operating system with an inode-based file system architecture. Which of the following statements is/are TRUE?

(A) Creating a hard link to an existing file increments the reference count (`i_nlink`) stored in the file's inode, whereas creating a symbolic link creates a distinct new inode with its own link count initialized to 1.
(B) A hard link cannot be created across different file systems (mount points), whereas a symbolic link can reference files residing on different file systems.
(C) When a file's original directory entry is removed using the `rm` command, all existing symbolic links pointing to that file become dangling links, but any existing hard links continue to provide access to the file's data blocks.
(D) Standard non-privileged users are permitted to create hard links to directories in order to create cyclic directory structures.

### Solution
Let us evaluate each statement based on UNIX file system design principles:

- **Statement (A) is TRUE:**
  - A **hard link** is simply a directory entry that maps a new filename to an already existing inode number. The inode itself records the total number of directory entries referencing it in the `i_nlink` counter. When a new hard link is created via `link()`, `i_nlink` is incremented by 1.
  - A **symbolic link** is an entirely separate file with file type `S_IFLNK`. It is assigned a brand-new inode, its own `i_nlink` is initialized to 1, and its data block contains the pathname string of the target file. It does not alter the target file's inode link count.

- **Statement (B) is TRUE:**
  - Inode numbers are unique only within a specific file system / partition. Because a hard link directly references an inode number, the operating system kernel cannot resolve hard links across different disk partitions or mount points (attempting to do so triggers the `EXDEV: Invalid cross-device link` error).
  - A symbolic link stores a textual path string (such as `/mnt/disk2/file.txt`), which is parsed by standard pathname resolution across arbitrary mount points.

- **Statement (C) is TRUE:**
  - The `rm` command invokes the `unlink()` system call, which deletes the specified directory entry and decrements `i_nlink` by 1. The underlying inode and data blocks are reclaimed only when `i_nlink` drops to 0 and all open file descriptors are closed.
  - Therefore, if other hard links exist, `i_nlink \ge 1`, and those hard links continue to access the underlying inode and data blocks without interruption.
  - Conversely, a symbolic link merely stores the target path; once the target directory entry is removed, resolving the symbolic link fails with `ENOENT` (File not found), making it a dangling link.

- **Statement (D) is FALSE:**
  - Standard UNIX and POSIX specifications forbid users (and modern kernels strictly forbid even the root superuser) from creating hard links to directories. Allowing hard links to directories would transform the directory hierarchy from a Directed Acyclic Graph (DAG) into a general directed graph with cycles, which would cause infinite loops in directory traversal tools (`find`, `du`) and break file system integrity checks (`fsck`).

Therefore, statements A, B, and C are TRUE.
