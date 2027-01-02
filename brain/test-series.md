# Test series: 28 Dec 2026 to the exam (6 Feb 2027)

Her decisions, 28 Dec 2026. This file overrides the older daily routine, the syllabus dates and the "only what is ticked" test rule wherever they disagree. Don't reopen these choices; change them only when she asks.

## One subject at a time: 1 to 13 Jan 2027 (her decision, 1 Jan)
This replaces the daily mixed + focus tests on these days. English stays as it is; Aptitude goes one topic a day (below).

| Days | Subject | Its test, every day | Earlier subject, tested again |
|---|---|---|---|
| 1-3 Jan | TOC | 20 questions, 1 hour (her choice) | - |
| 4-6 Jan | C | 20 questions, 1 hour | TOC |
| 7-10 Jan | DBMS | 20 questions, 1 hour | C |
| 11-13 Jan | Compiler Design | 20 questions, 1 hour | DBMS |

- **The day's order:** Aptitude (1–2h, by topic) → English (15m) → the subject's test → its analysis and what was missing → due revision → the earlier subject's test → OS test and its analysis. She likes to **start with the test**, then study only what she misses.
- **One OS test every day**, all 13 days ("OS test will do always"). 10 questions, 30 min. 1 Jan is `series-focus-01`; then `series-os-02`, `-03`, ...
- **Subject tests:** `series-toc-NN`, `series-c-NN`, `series-dbms-NN`, `series-cd-NN`. 20 questions, 30 marks (ten 1-mark, then ten 2-mark), 60 min. The earlier subject's test: 10 questions, 30 min, the next number in that subject's series, first on what she missed in its days.
- Everything else here holds: half real PYQs and half new, no 2025-26 questions, level 2, same-day analysis, notes for real gaps. Write each test the evening before (after the day's analysis, so the gaps come back in it).
- **Sizes:** 20 questions for C, DBMS and CD too, 10 for the earlier subject's test (told her, she is fine with it, 1 Jan). She can change them.
- **Still hers to decide (ask, don't choose):** whether mixed tests continue, what happens to `series-mix-02` (written, not taken; keep it), what follows 13 Jan, and what time the OS test is. `series-mix-03` is not written until she says.

## Aptitude: one topic a day, 2 to 13 Jan (her decision, 1 Jan)
One whole topic each day, in syllabus order. 1 Jan finishes GA03. Times go by the number of steps (an hour does about 6 or 7); she agreed to up to about 2 hours on the big topics.

| Day | Topic | Steps | Time |
|---|---|---|---|
| 2 Jan | GA04 If–then logic | 4 | 1h |
| 3 Jan | GA05 First shapes and first counting | 6 | 1h |
| 4 Jan | GA06 Symmetry, mirrors and turning | 4 | 1h |
| 5 Jan | GA07 Folding, cubes and views | 10 | 1.5h |
| 6 Jan | GA08 Fitting pieces and tiles | 4 | 1h |
| 7 Jan | GA09 Percentages, averages and profit | 11 | 2h |
| 8 Jan | GA10 Charts, tables and maps | 8 | 1.5h |
| 9 Jan | GA11 Sets and selections | 10 | 1.5h |
| 10 Jan | GA12 Probability and statistics | 10 | 1.5h |
| 11 Jan | GA13 Functions, graphs and series | 14 | 2h |
| 12 Jan | GA14 Similar triangles, solids and lines | 13 | 2h |
| 13 Jan | GA15 Codes, clocks and puzzles | 14 | 2h |

- **After 13 Jan:** GA16 to GA22 (105 steps) in bigger daily blocks until finished. How big and on which days is hers to settle; no plan files for it yet.
- **Still hers to decide (ask, don't choose):** the topic now fills the whole Aptitude time, so the tests that used to sit inside it have no slot: `ga-ut-01` (after GA05, 3 Jan), `ga-ut-02` (GA08, 6 Jan), `ga-ut-03` (GA10, 8 Jan), `ga-ut-04` (GA12, 10 Jan), `ga-sec-01` (Sun 10 Jan), `ga-ut-05` (GA14, 12 Jan). 25 min each, plus analysis. The syllabus command holds the next topic until a due unit test is taken and analysed.

## Scope
- Only OS, DBMS, TOC, Compiler Design, C, and General Aptitude. No DS, Algorithms, DL, COA, CN or Maths. She was told these six carry about 49 marks and chose them as final.
- Marks a paper, average of the ten CS papers 2021-2026: OS 8.0, TOC 7.4, DBMS 7.1, CD 6.8, C 4.6, GA 15.
- About 8 hours a day: she added Aptitude and English on top and chose not to cut anything (28 Dec), then made the mixed test 30 questions (29 Dec).
- Aptitude 1 hour a day from 29 Dec (from 2 Jan one topic a day, 1 to 2 hours), plus English 15 min a day: see "Aptitude and English". Neither is in the mixed or focus tests.

- DBMS queries (algebra, SQL, calculus) as lessons: only when she asks, never in a plan file (`brain/syllabus/README.md`, "DBMS queries, her way"). They still come in the tests.

## Two tests a day (28-31 Dec; on hold from 1 Jan, see above)
1. **Morning, mixed (`series-mix-NN`):** 30 questions, 45 marks, 85 min (her ask, from `series-mix-02`; the first had 20). 6 per subject: three 1-mark, three 2-mark. All 1-mark questions first, then the 2-mark ones.
2. **Evening, focus (`series-focus-NN`):** 10 questions, 15 marks (5 + 5), 30 min, one subject. The agent chooses: the weakest topics with the most marks. No subject waits more than 6 days. No focus test on Sundays from 10 Jan (Aptitude section instead).

Write the mixed test the evening before. Write the focus test after the morning's analysis.

## What goes in
- **Half real PYQs, half new**, in each subject too. Real ones: exact wording, `pyq: <id>`, never from memory (`npm run syllabus -- pyq <id>`; if symbols are missing, confirm them from another site; gateoverflow.in blocks automated reading). The solution starts by naming the year.
- She has solved no paper properly. **Never use 2025 or 2026 questions**: they are kept for the mocks from 25 Jan. Already seen, so leave it out of the mocks: 2025 Set 2 GA-2 (2 Jan). The C PYQs from 2014 on were met while learning C, so prefer older ones.
- New ones: modelled on a PYQ, in GATE's short, plain wording. Her two complaints about old tests: **rarely asked topics and confusing wording**. If a topic had no question since 2014, leave it out.
- **Everything may be tested from day one**, taught or not (her choice). An untaught miss is a topic to teach, not a failure.
- `paper: pyq` in the frontmatter. It turns the checker's repeat errors into notes, so read them: a **new** question 80% alike to any other is still rewritten. Solve every question again before committing.

High-mark topics, most marks first:
- **OS:** paging, scheduling, semaphores, page replacement, threads and fork, deadlock, files
- **DBMS:** serializability, FDs and keys, SQL subqueries, normal forms, indexing and B+ trees, relational algebra, TRC
- **TOC:** context-free languages, regular expressions, minimal DFA, decidability, DFAs, closure, CFGs
- **CD:** syntax-directed translation, basic blocks and DAGs, data flow and liveness, FIRST/FOLLOW/LL(1), LR parsers, grammars
- **C:** recursion, arrays and pointers, functions and static, control flow, dynamic memory

## Levels: each subject moves up on its own
| Level | Easy / medium / hard |
|---|---|
| 1 | 25-40 / 50-75 / 0-10 |
| 2 (GATE) | 30 / 50 / 20 |
| 3 (tougher) | 10 / 40 / 50 |

**Her decision, 29 Dec (after 26/30 in `series-mix-01`): every subject is at level 2 from 30 Dec (`series-mix-02`); level 1 was too easy.** From there each subject climbs to level 3 by the rule below.

Up one level after **70% of that subject's marks in two mixed tests in a row**. Never down; a slump means more teaching. Update after each mixed test (while they are on hold, the levels stay as they are):

| Subject | Level | Tests in a row at 70%+ |
|---|---|---|
| OS | 2 | 0 |
| DBMS | 2 | 0 |
| TOC | 2 | 0 |
| CD | 2 | 0 |
| C | 2 | 0 |

## Aptitude and English (her decisions, 28 Dec)
Goal: **12+ of 15, her firm target** (about 11.5 marks aptitude, 3.5 English). Pace: GA15 done by 13 Jan, every CS topic (to GA18) by 2 Feb at the latest; if it slips two days or more, tell her and ask before changing anything. After that, her weak topics first. She is weak here and must not feel dragged down.
- **When:** first thing in the morning, before the mixed test. Aptitude `npm run syllabus -- next ga`, then English `-- next verbal`. It carries on during the longer mocks.
- **Order:** exactly as the command prints. GA03 re-teaches the forgotten basics from zero; then the small basics a topic needs, then the topics with the most marks. Patterns not asked in a CS paper since 2014 are the second round (GA19-GA22), only once nothing taught is weak.
- **Full section every Sunday from 10 Jan** (`ga-sec-NN`): 10 questions, 15 marks, 25 min, like the real one, on taught topics, analysed the same day. It goes in the Aptitude hour that day (until 13 Jan; the OS test stays daily; no room on 10 Jan, see "one topic a day"). Report the marks against 12. From 25 Jan each longer mock has one.
- **The hour (agreed 29 Dec):** 10 min, 3 quick questions from older topics already taught (missed ones first) → 40 min of new ideas → 10 min, 2 timed questions on what was just learnt, about 1.8 min a mark. On the first day there is nothing older, so skip the first part. On the longer days the middle part grows. Folding and shapes: ask her to fold and draw on real paper.
- **If `ga-ut-01` is below 50%,** change the method with her, never blame her.
- **Never ask before teaching.** Idea → one example fully solved → one solved together → an easy one alone.
- **Messages of 2-4 short lines**, one idea, then wait. Never a long paragraph. Daily-life stories, little text drawings, emojis, a true compliment for what she did.
- **Stuck:** one small hint, she tries again, then the solution in tiny steps. Shortcut tricks only after the normal method makes sense.
- **Points:** 1 for each idea finished, 2 for a question right alone, 1 with a hint; a streak for each day done. Keep the total in `log/now.md` and celebrate milestones.
- **Tests:** 10 questions, 25 min, after every 2-5 units (`ga-ut-NN`), only on what is taught, in that day's aptitude time. Pass is 50%; misses come back in the next test.
- **Hard day:** 10 minutes, one tiny idea and one easy win. Nothing is added to the next day.
- CS questions of 2025-26 are held back for the mocks; the command never offers them.

## During a test (she loses confidence and skips: 16 of 20 on 27 Dec)
- **Pass 1:** only the ones she can do. **Pass 2:** at least 60 seconds on each skipped one.
- **3 minutes at most** on one question, then move on.
- **To 3 Jan the goal is attempts: 16 of 20 or more in a subject test, 24 of 30 in a mixed one.** Report attempts first, then marks. "Attempted" means a real try, not a blind MCQ guess (it costs marks). MSQ and NAT have no negative marks, so never leave them empty.

## Save as you go (her rule, 1 Jan)
- **Save each piece the moment it is done, without being asked:** a finished syllabus item or topic, one analysed test question, one revised note. Never everything together at the end.
- Each save: its tick (only if `npm run syllabus` allows it), points, note if there was a gap, the day's log and `now.md`, then commit and push. A test half analysed gets its `## Analysis` from the first finished question, with a "Still to go" line.

## Analysis, same day
- Her words: very small steps, interactive, full of compliments. One tiny idea per message, a small question for her, then wait. Praise the exact thing she did right, truthfully.
- Order: wrong and skipped, most marks first. Teach the top ones fully from zero, about 2 hours a day. Slips and slow ones: one short message each. What doesn't fit goes into the evening focus test or the next morning.
- A note per real gap, as in AGENTS.md 2.4.

## Revision: only from this series (her rule, 28 Dec)
- Every note written before the series is in `brain/revision-skip.json`: never revise it or bring up its backlog. The notes and their history stay.
- A gap from a series test: write a new note, or add to the old note that fits and **take that note out of the skip file**, in the same commit. Then it comes up for revision.
- First revision is 30 Dec at the earliest. Nothing due = use the 30 minutes for learning.

## Gaps carried over from the closed mocks
`os-mem-vm-mock-01`, `os-mem-vm-mock-02`, `os-mock-03` and `os-dbms-toc-c-cd-mock-01` were closed on 28 Dec at her choice. Bring these back with **fresh** questions; strike one off once she gets it right:
- OS: address translation and multilevel tables, page replacement and faults, EMAT, semaphore min/max values, fork counting, Banker's, inode and disk numericals
- DBMS: counting serializable schedules, index levels, B+ tree order, counting superkeys
- TOC: DFA state counting, CNF steps
- CD: LL(1) table, handles, SLR vs LALR vs CLR, counting parse trees; and never tested yet: SDT, optimisation, liveness
- C: precedence, `switch` fall-through, string lengths, struct size

## Last stretch
- **25 Jan to 2 Feb:** a longer mock on the six subjects every second day, with the unused 2025-26 questions; analysis in between.
- **3 to 5 Feb:** light revision only.
