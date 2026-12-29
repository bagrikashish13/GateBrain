# File systems: teaching plan

Her ask, 29 Dec 2026. For the agent who teaches it. Three sittings of about 45 minutes, from zero, one idea a message, "Got it?" after each (AGENTS.md rule 8). Theory first, then her questions.

## Why this shape
- GATE questions since 2014, without the held-back 2025-26 ones: 2014 (FAT), 2017 (fragmentation), 2019 (inode size), 2021 (directory scan), 2022 (inserting a block). One or two marks each, all covered here.
- Her two mocks with file questions: right on comparing the allocation methods. Skipped or wrong on **reads per inode level, counting index blocks, links, and the linked free list**. Sitting 2 gets the most care.
- Hard and soft links have never been asked in GATE. One short step only, because she skipped one in a mock.

## Before starting
- She takes and analyses `series-focus-01` first: it holds a FAT and an inode question, and lessons would give them away. Don't use 2014s2-20 as practice.
- Don't tick anything: the syllabus is strictly ordered and OS is at `OS01.1`. This covers `OS11.1`-`OS11.11`.
- PYQs with `npm run syllabus -- pyq <id>`. Never 2025 or 2026 ones.

## Sitting 1: where a file's blocks live
| Step | Idea | Then she solves |
|---|---|---|
| 1 | A disk is numbered blocks; a file is cut into blocks; the last one is partly wasted | |
| 2 | Bigger blocks: fewer reads, more waste | 2003-25, IT2005-63 |
| 3 | Contiguous: start + length. Jump anywhere, but holes between files | |
| 4 | Linked: each block points to the next. No holes, but walk from the start | |
| 5 | Indexed: one block holds all the pointers. Jump anywhere, no holes | 2017s2-08 |
| 6 | Counting disk accesses to insert or delete a block: a shifted block costs 1 read + 1 write | 2022-53 |
| 7 | FAT: linked, with the pointers moved to one table, one entry per disk block | 1996-23 |

2022-53 loses numbers in the printed text: 100 blocks, the new one goes between the 50th and 51st. Contiguous 50 reads + 50 writes + 1 = 101; linked 50 reads + 2 writes = 52; answer 153.

## Sitting 2: the inode (her weak spot)
| Step | Idea | Then she solves |
|---|---|---|
| 1 | The inode: everything about a file except its name, plus block pointers | 2008-20 |
| 2 | Pointers in one block: p = block size ÷ pointer size | |
| 3 | Draw the tree: direct, single (p), double (p²), triple (p³) | |
| 4 | Largest file = (direct + p + p² + p³) × block size. Usually the biggest term decides | 2012-41, 2004-49, IT2004-67 |
| 5 | Byte offset → block number (divide, round down) → which level | |
| 6 | Reads with the inode in memory: 1, 2, 3, 4 for direct, single, double, triple; +1 if the inode is on disk | one fresh question near a level's edge |
| 7 | Counting index blocks for a given file size: fill direct, then single, then double | one fresh question |

Draw step 3 as text and reuse the drawing in steps 5 to 7. 2002-2.22 is a quick closer.

## Sitting 3: directories, free space, links, final check
| Step | Idea | Then she solves |
|---|---|---|
| 1 | A directory is a table of names. "Must scan all of it" = proving a name is **not** there | 2021s1-15 |
| 2 | Bitmap: one bit per block, size fixed by the disk | |
| 3 | Free list: size follows the free blocks; taking k blocks from a chain costs k reads | 1998-25.a |
| 4 | Hard link: another name for the same inode, count +1. Soft link: a new file holding a path | one fresh question |
| 5 | Final check: 5 fresh GATE-level questions, one at a time: allocation, FAT, largest file, reads per offset, directory or free space | |

1998-25.a has no key in the book: the list takes F × d bits, the bitmap B bits, so the list is smaller when F × d < B.

## Done when
- 4 of 5 in the final check. A miss: teach that step again, then a fresh question.
- Notes, after each sitting: a new `file-allocation-methods` in `notes/os/07-file-systems-io/`; what clicked goes into the inode and links notes. Take a note she needed re-taught out of `revision-skip.json` in the same commit.
- Put one file question in each of the next two mixed tests.

## Next to it
Disks (`OS10`: access time, head movement) are a separate topic, asked more often than file systems since 2014. She missed one and skipped one in the same mocks, so offer it next.
