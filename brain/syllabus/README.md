# Syllabus: every technical subject

To learn: C, Complexity, Data Structures, Algorithms, Digital Logic, COA, Computer Networks (the main block); General Aptitude and Compiler Design (the 2nd block) and DBMS (no dates), all three rebuilt from zero on 19 Nov 2026; Discrete and Engineering Mathematics (last, lowest priority). To practise: OS and TOC, finished before this syllabus existed, and Verbal Aptitude, on untimed tracks of their own (see Anytime below).

**This is the only syllabus for these subjects. Teach from it, in its order, every time, without being asked.** The student should never have to remind you, and you should never plan these subjects from memory.

## Start here, every time

```
git pull --rebase
npm run syllabus
```

Do exactly what it prints. It knows what has been taught, what comes next, what must not be used yet, and when a test is due. Everything below explains why, and how to do each step well.

**Eight tracks run side by side**, each in its own strict order with its own tests (`track` in `sequence.json`):

- **Main block (4–5h a day):** C, Complexity, Data Structures, Algorithms, then Digital Logic, COA, Computer Networks (Parts 1–4, 6, 7, 8). **Any of these subjects can be studied at any time, in any order (her rule, 1 Dec 2026)**: each is a lane of its own, strictly in order inside, held only by its own tests. `npm run syllabus` shows the one she is on (the subject of her latest tick) in full and the others in a line; stay on it unless she asks for another (`-- next c`, `cx`, `ds`, `algo`, `dl`, `coa`, `cn`). **Dates (her ask, 8 Dec 2026):** Complexity, DS and Algorithms by 1 Jan (Complexity first: 58 DS items use its Big-O and binary search), then Digital Logic, COA and Networks squeezed into 2–11 Jan, with their low-weight items skipped.
- **`skip.json`** (`{ "<item>": "why" }`): items left out of her plan. They never hold a step, never go in a test and don't show in the Syllabus tab; `check:syllabus` refuses an item that teaches a named idea. Now: 25 DL, COA and CN items that are legacy, never asked, or asked only before 2010. A test spanning subjects (a sectional, a grand test) falls due once all of them are taught. When an item needs an idea from a subject she hasn't done yet, the step prints NEEDS: teach just enough of it first, from zero, without ticking it there.
- **2nd block, every day, side by side:** Aptitude (`ga`, Part 14: quantitative, analytical, spatial; reordered on 28 Dec 2026, her ask: what CS papers ask first, other branches' patterns last; one topic a day from 2 to 13 Jan, then bigger blocks, CS topics done by 2 Feb at the latest, `brain/test-series.md`), and Compiler Design (`cd`, Part 5).
- **Anytime (no dates):** DBMS (`dbms`, Part 12; dates removed on 29 Dec 2026, her ask: she studies it when she finds time, so never put it in a plan or call it late), Operating Systems, Theory of Computation (Parts 11, 13) and Verbal Aptitude (Part 15), one track each, practised only when she asks.
- **Last, if time allows (no dates):** Maths (Parts 9 and 10, interleaved in one order), the lowest priority: started only once the 2nd block is done, and it may be dropped.

`npm run syllabus` prints the next step of every dated track and one line per untimed track; `npm run syllabus -- next ga` (or `cd`, `main`) one dated track, `-- next dbms` (or `os`, `toc`, `verbal`, `maths`) one untimed one. A test due on one track (or one main block subject) never holds another. The order check works within a track (a parse tree's "leaf" in Compiler Design is not the Data Structures tree).

| Command | What it does |
|---|---|
| `npm run syllabus` | The exact next step |
| `npm run syllabus -- done <item>` | Tick an item, only after the student answered its check correctly. Skipping is refused. It commits, pushes and prints tick lines: show them to the student |
| `npm run syllabus -- unit D07` | One whole unit |
| `npm run syllabus -- status` | Every unit and test, and pace against the target dates |
| `npm run syllabus -- test <id>` | What a test must contain, before you write it |
| `npm run syllabus -- check-test <id>` | Check a written test against its blueprint and against what has been taught |
| `npm run syllabus -- weak` | Items missed in tests |
| `npm run syllabus -- pyq <id>` | A real PYQ: link, text and answer key. A NAT key like `7:7` is a range |
| `npm run check:syllabus` | Validate everything after editing these files, including the order |

"Teach me DS", "continue", "what's next in algo", "let's study": all mean run the command and carry on from the next item. Don't offer options.

The student sees all of this in the app's **Syllabus** tab: every topic in order, what is ticked, what is next, and what is left.

## The order is topological

The student must never meet an idea before its lesson. This is checked, not hoped for.

- `concepts.json` names every idea that has to be taught before it can appear (casts, `for` loops, pointers, BST, Dijkstra…) and how to spot it in text or code.
- Exactly one syllabus line teaches each one, marked `Teaches: cast`.
- `pyq-index.jsonl` has `uses` on every PYQ: the concepts it really needs, from scanning its real text, with false positives removed by reading the question.
- `npm run check:syllabus` and `npm test` fail if any line, or any PYQ it cites, uses a concept taught later. The first version of this syllabus had 114 such cases, including loops used in the operators unit and pointers used in the functions unit. Now there are none.

**Why the parts are in this order:** C comes first because everything else is written in it. Complexity and searching come next because every data structure is costed in those terms, and lists, heaps and trees are compared with binary search. Data Structures come before Algorithms because sorting uses heaps and graph algorithms use queues, stacks and union-find. Inside C: operators before control flow, control flow before functions, pointers before strings, and all of those before recursion, because the recursion PYQs use them.

**The later parts put the heaviest topics first, as far as prerequisites allow** (weights are marks a paper from the CS papers since 2021): Digital Logic before COA (COA uses adders, decoders and 2's complement); inside COA, cache (2.7) before instructions and pipelines (1.8); inside Networks, IPv4 addressing (1.6) right after layers and delay. Maths runs probability 3.2, graph theory 2.8, linear algebra 2.7, sets and algebra 2.4, calculus 1.5, combinatorics 1.3, logic 0.8: so linear algebra, then counting (probability is built on it), probability, sets, relations and functions, graph theory, algebra, the rest of combinatorics, calculus, logic. If time runs short, the end of each part is what to drop.

**When you teach,** the command prints NOT TAUGHT YET at every step. Never use anything on that list in an explanation, an example or a question, not even in passing. Write your own examples with only what the student has. If the student asks about something from the list, answer in a line and say which unit covers it. It also prints "Builds on": if the student wobbles on one of those, go back to that item before continuing.

**When you write a test,** `check-test` fails any question that uses a concept taught after the test. The day's topic test and Aptitude test follow the same rule: only what is ticked.

**OS and TOC also put the heaviest topics first:** memory and virtual memory (2.5 marks a paper), then CPU scheduling (1.6) and synchronization (1.1), after processes; TOC is one chain whose heaviest part (regular languages, 3.2) comes first anyway.

**The orders of Compiler Design, DBMS and Aptitude:** Compiler Design follows the compiler (lexer, grammars, top-down then bottom-up parsing, translation, intermediate code, optimisation, data flow). DBMS puts the queries together as one structure (relational algebra, then SQL hung on its evaluation order FROM → WHERE → grouping → group filter → SELECT → DISTINCT → ORDER BY, then calculus), then transactions, dependencies and normal forms, indexing, ER. Aptitude (reordered 28 Dec 2026) goes numbers → ratio → the basics again → a little logic, shapes and counting → spatial → percentages, averages, charts → sets and probability → functions, solids and lines → puzzles → more logic, order and seating → algebra and speed → a second round of what only other branches ask.

## What it covers, and how we know

- **Official scope:** GATE 2027 CS syllabus from IIT Madras ([PDF](https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf)), quoted at the top of each part. Topics the 2027 wording dropped (disks in COA; UDP, ARP, DHCP, ICMP, email, FTP, framing and bridges in Networks; assemblers and register allocation in Compiler Design) are legacy lines.
- **Every technical PYQ:** 3383 questions from 1987 to 2026 (GATE CS, GATE IT 2004–2008, the DS&AI papers and sample paper), each assigned to exactly the pattern it tests. Source: GATE Overflow's public books (2022, 2026 and 2027 editions, merged by paper, year, set and question; links from the PDFs). A few PYQs GATE Overflow files under one subject are taught where the 2027 syllabus puts them (memory chips under COA, not Digital Logic); a few others stay where GATE Overflow filed them as legacy lines, marked as another subject's material (interrupt and DMA hardware under OS, a state machine's next-state equation under TOC). P and NP questions sit in one TOC legacy line: they are outside the 2027 syllabus.
- **General Aptitude PYQs come from every GATE paper**, not just CS: GA is one syllabus for all branches, so the CE, EC, ME, EE, CH, IN, BT and DA papers' GA questions count too (1531 of them, 2010–2026, from GATE Overflow's common GA book and the branch books; ids like `CE2025s1-ga10`). A GA pattern's must-solve PYQs are its CS ones since 2014, topped up from the other branches to two, newest first, one a year (branches reprint each other); the rest are extra practice. Aptitude and Verbal CS questions of 2025-26, and their reprints, are held back for the last mocks. `npm run syllabus -- pyq <id>` prints any of them.
- **The proof is mechanical:** `pyq-index.jsonl` lists every PYQ, and `npm run check:syllabus` fails if any PYQ is not assigned to a syllabus item, or if a unit has no test. `npm test` runs the same check. The repo is public, so it stores ids and links only, never question text.

| Part | File | Track | Units | Items | PYQs | Hours |
|---|---|---|---|---|---|---|
| Programming in C | `1-programming-in-c.md` | main | P01–P13 | 188 | 205 | 33.5 |
| Complexity and searching | `2-complexity-and-searching.md` | main | X01–X04 | 57 | 91 | 12 |
| Data Structures (with hashing) | `3-data-structures.md` | main | D01–D11 | 203 | 255 | 37.5 |
| Algorithms | `4-algorithms.md` | main | A01–A13 | 171 | 220 | 38 |
| Compiler Design | `5-compiler-design.md` | 2nd block | CD01–CD11 | 147 | 208 | 25.5 |
| Digital Logic | `6-digital-logic.md` | main | DL01–DL07 | 100 | 306 | 14 |
| Computer Organization and Architecture | `7-computer-organization.md` | main | CO01–CO07 | 82 | 257 | 14 |
| Computer Networks | `8-computer-networks.md` | main | CN01–CN09 | 80 | 225 | 18.5 |
| Discrete Mathematics | `9-discrete-mathematics.md` | Last | CM, SR, GT, AL, LG | 92 | 386 | 23 |
| Engineering Mathematics | `10-engineering-mathematics.md` | Last | LA, PR, CA | 65 | 296 | 17 |
| Operating Systems | `11-operating-systems.md` | Anytime | OS01–OS11 | 167 | 343 | 21.5 |
| Databases | `12-databases.md` | Anytime | DB01–DB15 | 187 | 299 | 34.5 |
| Theory of Computation | `13-theory-of-computation.md` | Anytime | TC01–TC11 | 104 | 293 | 20 |
| General Aptitude | `14-general-aptitude.md` | 2nd block | GA01–GA22 | 247 | 998 | 38.5 |
| Verbal Aptitude | `15-verbal-aptitude.md` | Anytime | VA01–VA07 | 69 | 533 | 11 |

81 tests sit between the units: unit tests, stage tests, two sectionals for C/DS/Algo, one for Maths, the two DSA grand tests, five unit tests and a stage test for Compiler Design, seven and a stage test for DBMS, nine unit tests for Aptitude, and unit tests and a stage test for each Anytime subject.

Each unit is a topic, each `###` a subtopic, each line one minor topic with one idea. The kinds:

- **T, concept:** teach it, check it.
- **Q, PYQ pattern:** a type of question GATE has really asked. Show the method, then the student solves the PYQs.
- **N, never asked yet:** inside the official wording but with no PYQ so far. Taught like T, one question of your own. This is the guard against a surprise.
- **L, legacy:** only asked in old papers or under the old syllabus. One or two lines and one PYQ. Never in a test.

**Real weight, computed from the last 10 CS papers (2021–2026):** about 17 of 100 marks per paper (range 14–21): C 4.4, Data Structures 5.4, Algorithms 7.4. Question types 49% MCQ, 19% MSQ, 33% NAT. Marks 46% one-mark, 54% two-mark. These numbers set the test blueprints.

**Honest limit:** nothing can guarantee every unseen question. What this guarantees is that no question type GATE has ever asked in these subjects, and nothing in the official wording, gets skipped, and that each is tested.

## How to teach an item

Steps always (AGENTS.md rule 8, her rule since 25 Nov):

- **From zero.** Explain everything as to a beginner who knows nothing about it.
- **One idea per reply,** as short as possible but as long as the idea needs. No line cap: a big idea is split across replies, never cut. Never the whole theory in one reply: each step is a small win.
- **Each step ends with "Got it?"** and waits. "Understood" means the next step. Never ask her to explain her thinking or write down what she understood.

- **T:** the full theory first, one step per reply: what it is and why it works, the rule or formula and where it comes from, a worked example step by step, then the variations and traps GATE uses (with the template below if one applies). A line holding several ideas (GA03.1: cost price, profit, marked price, discount) is taught one idea at a time. Then two check questions with different setups, one at a time. A miss: re-explain that step differently, then a fresh question. Teach only what the item says.
- **Q:** show the method on a small example, step by step like T, then the student solves the listed PYQs one at a time, newest first, before seeing any method applied to them. Get the text with `npm run syllabus -- pyq <id>`. All PYQs since 2014 are required; older ones are extra unless the command lists them.
- **N:** the idea taught in steps like T, then one question of your own in GATE style.
- **L:** say what it is in a line or two, and do the one PYQ listed. Tell the student it is old style.

Rules that keep this honest:

- **Never write a PYQ from memory.** Use `pyq`. If its text has holes (2022 onwards lose symbols), open the link or ask the student to read it out. Cite real ids only.
- **Tick only after the theory is taught and the answers are right without a hint:** both T checks, or the last PYQ of the pattern. One right answer can be luck, and explaining something is not teaching it. A tick has to mean something.
- **Show the tick lines `done` prints, and say so when a unit is complete.** The student asked for this: progress they can see is part of how they keep going.
- **Items marked "seen"** were met in the C sprint, before this syllabus and out of order. They are not ticked. Ask one hard check first: right means `done` and move on, wrong means teach it. It should go fast.
- **"I already know this":** the same. One hard check. Fast is fine; skipping is not.
- **Doubts are welcome any time.** Answer them, then return to the next item. They don't move the pointer. If the student insists on another topic today, do it, say once what comes next in the order, and when you get back to those items probe them quickly.
- **Scope:** nothing outside these files. No red-black trees, B-trees (those are in DBMS), segment trees, tries, KMP, flow, or anything else not listed. If you think something is missing, tell the student and add it with its evidence, don't just teach it.
- **Feelings first:** `brain/cs.md` overrides the schedule. On a hard day, shrink as AGENTS.md 2.9 says.

### DBMS queries, her way (DB03 to DB08: algebra, SQL, calculus)

Her ask, 29 Dec 2026: fun, step by step, interactive, and no plan. She finds queries the hardest part of DBMS. This replaces the T and Q steps above for these units; teaching before asking, ticks and PYQ rules stay.

- **When she says "queries", "SQL" or "DBMS query":** `npm run syllabus -- next dbms`, then start. It has no dates: never put it in a plan file, never call it late, stop whenever she wants. The 10-question unit test after every two units still comes before the next unit, with no date: she takes it when she likes. (A query missed in a series test is still analysed as usual.)
- **One small story for the whole unit,** with two tiny tables of 3 to 5 rows (a pizza shop's customers and orders, a hostel mess, a film club). Draw them as text tables and keep the same ones, so only the query changes.
- **She is the database.** First teach the step. Then run the query one step at a time (FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY; in algebra, from the innermost bracket out), show the table after each step, and let her say which rows survive the next one.
- **2-4 short lines a message,** one idea, one easy question, then wait. Emojis, and a true compliment for the exact thing she did.
- **The loop for each idea:** I run one query fully → we run one together → she runs one alone → "break the query" (change one word, such as WHERE to HAVING or ANY to ALL: what changes?).
- **Stuck:** one small hint, she tries again, then the answer in tiny steps. New idea only after "got it".
- **PYQs last:** shrink the question to the story first, then the real one, one step at a time.
- **Points** as in aptitude (`brain/test-series.md`): 1 an idea, 2 a query right alone, 1 with a hint.

**Finishing a unit:** write its notes in the folder on the unit's `notes:` line (shape in AGENTS.md 2.1), from what the student actually found hard, not a summary of the item list. The command refuses to continue without them. They enter revision by themselves.

**Stopping for the day:** `done` has already pushed the ticks. Write the 2.8 checkpoint with the next item id, commit and push.

## Anytime: OS, TOC, Verbal

She finished OS and TOC before the syllabus existed and asked to practise them, PYQ by PYQ, whenever she is free, without them entering the timetable. Verbal Aptitude sits here too, at her request: learnt from zero, but only when she asks.

- **No dates, no plan.** Their steps have no target dates, they never appear in the day's plan, the roadmap or the Today tab, and their hours don't count in "hours left". Start one only when she asks ("let's do some OS"): `npm run syllabus -- next os` (or `toc`, `verbal`) and follow it. Each subject keeps its own order and its own tests, so she can switch between them freely.
- **OS and TOC concept lines (T, N) are seen:** one hard check each, GATE level; right means `done`, wrong means teach just that, from her notes in the unit's folder. **Verbal is taught from zero** like any dated track.
- **PYQ patterns (Q) are the practice:** she solves the listed PYQs herself, one at a time, newest first, before any method is shown. Tick when the last one is right without a hint; if she misses one, teach the gap, then she redoes it.
- **Order:** the same rule as everywhere. Nothing in an explanation or a question may use what the command lists as NOT TAUGHT YET for that subject.
- **Tests:** after every few units and a stage test at the end of each subject, like the others. She takes them when she likes and they never replace the day's tests; analyse each the same day it is taken (a mock is never left unanalysed). No new practice in that subject until it is analysed; the other tracks carry on.
- **Notes:** a unit's notes go in its `notes:` folder; add what she found hard to the right note.

## Last: Maths

Discrete and Engineering Mathematics keep their syllabus (Parts 9 and 10) on an undated track of their own, the lowest priority at her request. Nothing in it is scheduled: start it only once the 2nd block is finished and only if she wants; it may be dropped. Never put it in the day's plan before then.

## Tests

A test comes after about every 3–8 hours of new teaching, and **no new teaching happens until the test is taken and analysed.** The command enforces this. All tests appear in the app's Tests tab and use its exam screen.

| Kind | When | Questions | 1m / 2m | Minutes | MCQ / MSQ / NAT | Pass |
|---|---|---|---|---|---|---|
| Unit test | After 1–4 units | 10 | 5 / 5 | 30 | 4–6 / 1–3 / 2–4 | 70% |
| Stage test | At the end of a stretch, covers all of it | 20 | 10 / 10 | 60 | 8–12 / 3–5 / 5–8 | 65% |
| Subject sectional | End of C + DS, end of Complexity + Algorithms | 30 | 14 / 16 | 90 | 13–17 / 4–7 / 8–11 | 65% |
| Grand test | Twice, over everything | 40 | 19 / 21 | 120 | 18–22 / 6–9 / 11–15 | 65% |
| GA unit test (`ga-unit`) | After 2–5 Aptitude or Verbal units | 10 | 5 / 5 | 25 | 6–9 / 0–2 / 1–3 | 50% |
| GA stage test (`ga-stage`) | End of Verbal | 20 | 10 / 10 | 50 | 12–17 / 1–3 / 2–5 | 65% |

The order is in `sequence.json`. Minutes follow the real paper's 1.8 minutes per mark (GA tests the GA section's pace: 15 marks in 25 minutes). GA questions use `subject: general-aptitude` and `section: General Aptitude`.

**A syllabus test is taken in its own track's time that day and never replaces the day's tests** (topic test + Aptitude test, AGENTS.md 2.9). Stage tests and longer take their extra time from that track's block. Its analysis is the same day, triaged as 2.9 says.

### Writing a test

1. `npm run syllabus -- test <id>`: the blueprint, plus the patterns to cover in priority order. Weak items from earlier tests come first.
2. Read the PYQs of those patterns with `pyq`.
3. Write it following AGENTS.md 2.2.1: real GATE level, mix about 30% easy, 50% medium, 20% hard, no repeats, full solutions. Every question also gets `syllabus: <item id>`, and `subject` and `topic` from that item's unit. Format: `brain/FORMATS.md`.
   - Every question gets `difficulty: easy | medium | hard`, judged against the item's real PYQs. A 10-question test has at least 2 hard and at most 4 easy.
   - Every hard question gets `pyq: <id>`: the real PYQ you read and matched in difficulty (`npm run syllabus -- pyq <id>`). As hard as it, never a copy of it.
   - **Never a PYQ the student solved while learning with new names or numbers.** A question on an item's pattern must use a setup that PYQ didn't (another structure, another program, another thing asked). The checker catches structural copies; a copied trick in different code it can't, so that one is on you.
4. Verify every answer. **Run C code with a compiler, and check tree, heap, hash and graph answers with a small script.** Wrong answer keys are the worst bug here.
5. `npm run check:tests -- <id>` and `npm run syllabus -- check-test <id>`. Fix every error, including every repeat or re-skin. Commit and push.

### What makes it feel like the real paper

From reading the 2021–2026 questions:

- **Code is everywhere:** recursion and pointer traces as NAT; missing expressions in list or tree code; "what does this compute".
- **MSQs judge statements:** properties of MSTs, DFS timings, BST facts, heap facts. Each option must be decidable, and wrong options come from real misconceptions.
- **1-mark:** one concept, one step: a complexity, a heap position, a traversal, a count.
- **2-mark:** two or more steps or two concepts: build then traverse, recurrence from code, count the valid orders.
- **New setups for old ideas:** double BFS for diameter, bitonic search, min-stack designs, sliding window with missing expressions, DP fill order, Bellman-Ford as a recurrence, memory layout. Test ideas in unfamiliar clothes, not textbook wording.
- **Definitions are stated in the question:** give the height convention, the array's starting index, the pivot rule and the partition scheme whenever the answer depends on them.

Not GATE: pure recall, trivia, puzzles, anything needing a particular book's convention. Include at least 3 of the styles above in every test.

### Results

- **Pass:** carry on. The first attempt is the one that counts.
- **Below the pass mark:** the command lists the items missed. Re-teach only those, then write one retest (`<id>-r2`, a fresh 10-question test on those items).
- **A retest is new setups for the same concepts, never a re-skin.** The first retests (c-ut-02-r2, c-ut-03-r2) were mostly the first test's questions with new names: four and three questions 86–100% alike, scored 80% and 100%, and told us nothing. Different program, different structure, different thing asked; same difficulty mix (at least 2 hard). `check:tests` fails a retest question 60% or more alike to one in the test it retests.
- **After the retest, carry on whatever the score.** Anything still weak stays on the list and goes first in the next test, so nothing is lost and the plan cannot stall. Tell the student honestly where they stand.

## Tracing templates

Draw these every time they apply. Don't rely on the student remembering them.

- **Pointers and arrays:** Address-Arrow Scaling Model.
- **Recursion and statics:** Activation Stack + Static Store.
- **Loops:** Variable State Table. (These three are drawn out in `brain/c-masterplan.md`.)
- **Arrays and matrices:** row and column coordinate map.
- **Stacks and queues:** a LIFO or FIFO state column, one row per operation.
- **Lists:** boxes and arrows, redrawn after each assignment.
- **Trees:** inorder split bracket; for BSTs the range-narrowing bracket [L, R].
- **Heaps:** array-to-tree level map.
- **Graphs:** discovery and finish times beside each vertex; a distance table per Dijkstra step.
- **DP:** the table itself, with the arrows showing which cells each one needs.

## Changing the syllabus

The syllabus may grow. GATE 2027's own questions, or a real gap, are good reasons. Add the item with its PYQ evidence, at the point where everything it needs has been taught, keep the numbering sequential, and run `npm run check:syllabus`. A line that introduces a new idea gets `Teaches: <id>` and an entry in `concepts.json`. A new PYQ goes in `pyq-index.jsonl` with its `uses`, and into an item. Don't remove an item because it is hard.
