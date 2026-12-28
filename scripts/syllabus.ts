// The syllabus, for agents: `npm run syllabus -- <command>` (AGENTS.md rule 12, brain/syllabus/README.md).
// It says exactly what to teach or test next on each track, refuses to let items be skipped, and checks
// tests against their blueprint. The student never runs it.
process.env.TZ ||= "Asia/Kolkata";

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { dayKey } from "../src/lib/time";
import { parseTest } from "../src/lib/tests/format";
import { qualityErrors } from "../src/lib/tests/quality";
import { parseBook, type BookEntry } from "../src/lib/syllabus/books";
import { bookText, type BookName } from "./pyq-books";
import { loadSyllabus } from "../src/lib/syllabus/load";
import { compileConcepts, orderCoverage, teachingOrder, usesOf } from "../src/lib/syllabus/order";
import {
  auditTest,
  checkDone,
  currentLane,
  daysBehind,
  drill,
  isAnytime,
  isAptitude,
  isQuery,
  isLaned,
  isLater,
  laneKey,
  laneOfUnit,
  laneSteps,
  isUndated,
  LATER_NAME,
  SECOND_BLOCK,
  SECOND_BLOCK_NAME,
  cleared,
  isUnitStep,
  itemHistory,
  KIND_NAME,
  nextStep,
  oneLine,
  TRACK_NAME,
  TRACKS,
  trackOf,
  trackOfUnit,
  planTest,
  retestId,
  scoreOf,
  validate,
  type Item,
  type Next,
  type Pyq,
  type State,
  type Track,
} from "../src/lib/syllabus/syllabus";

const repo = process.env.REPO_PATH || join(import.meta.dirname, "..");
const brain = join(repo, "brain");
const today = dayKey(new Date());

const HELP = `npm run syllabus -- <command>

  next [track|subject]  the exact next step on every dated track (the default), or on one track:
                        main; the 2nd block's ga, cd; the untimed dbms, os, toc, verbal (Anytime,
                        only when she asks); maths (Last, only once the 2nd block is done).
                        The main block's subjects can be taken in any order, each strictly in its own:
                        c, cx, ds, algo, dl, coa, cn
  done <item> [item…]   tick items, after the student answered their check correctly. Commits and pushes
  unit <unit>           one whole unit with what is done, like D07
  status                every unit and test, and pace against the target dates
  test <test-id>        what a test must contain, before you write it
  check-test <test-id>  check a written test against its blueprint
  weak                  syllabus items missed in tests
  pyq <id> [id…]        a real PYQ: link, text and answer key
  check                 validate the whole syllabus, including its order (same as npm run check:syllabus)`;

const { state, errors } = loadSyllabus(brain);
const fail = (msg: string): never => {
  console.error(msg);
  process.exit(1);
};
const words = (day: string) => new Date(`${day}T00:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
const pct = (x: number) => `${Math.round(x * 100)}%`;
const marksText = (p: Pyq) => [p.marks ? `${p.marks}m` : null, p.type === "DESC" ? "descriptive" : p.type].filter(Boolean).join(" ");

function pace(by: string | null): string {
  if (!by) return "no date: practised whenever she likes";
  const late = daysBehind(today, by);
  return late ? `target ${words(by)}, ${late} day${late > 1 ? "s" : ""} behind` : `target ${words(by)}, on time`;
}

const conceptName = (id: string) => state.concepts?.find((c) => c.id === id)?.name ?? id;

/**
 * What the student already has for this item, what it needs from a subject she hasn't reached (the main block's
 * subjects can be taken in any order), and what must stay out of every example and question: whatever isn't ticked.
 */
function printOrder(item: Item): void {
  const compiled = compileConcepts(state.concepts ?? []);
  const order = teachingOrder(state.catalog, state.sequence);
  const { teacher, position } = order;
  const done = state.progress.done;
  const mine = (t: Item) => order.track.get(t.id) === order.track.get(item.id);
  const partOf = (t: Item) => state.catalog.units.get(t.unit)?.part ?? "";
  const part = partOf(item);
  const uses = new Set(usesOf(item, state.pyqs, compiled).filter((c) => !item.teaches.includes(c)));
  const needed = [...uses].map((c) => ({ c, t: teacher.get(c) })).filter((x): x is { c: string; t: Item } => !!x.t && mine(x.t));
  const before = needed
    .filter(({ t }) => done[t.id])
    .sort((a, b) => position.get(b.t.id)! - position.get(a.t.id)!)
    .slice(0, 8);
  if (before.length) console.log(`
Builds on: ${before.map(({ c, t }) => `${conceptName(c)} (${t.id})`).join(", ")}. If the student wobbles on one, go back to that item first.`);
  const missing = needed.filter(({ t }) => !done[t.id] && partOf(t) !== part).sort((a, b) => position.get(a.t.id)! - position.get(b.t.id)!);
  if (missing.length) {
    console.log(`
NEEDS, FROM A SUBJECT NOT DONE YET: ${missing.map(({ c, t }) => `${conceptName(c)} (${t.id}, ${partOf(t)})`).join(", ")}. Before this item, teach just enough of each, from zero, in steps (or switch to that subject first if she prefers). Don't tick those items: they are ticked in their own subject.`);
  }
  const untaught = [...teacher.entries()].filter(([c, t]) => mine(t) && !done[t.id] && t.id !== item.id && !uses.has(c));
  const samePart = untaught.filter(([, t]) => partOf(t) === part).map(([c]) => conceptName(c));
  const otherParts = new Map<string, string[]>();
  for (const [c, t] of untaught) if (partOf(t) !== part) otherParts.set(partOf(t), [...(otherParts.get(partOf(t)) ?? []), conceptName(c)]);
  const started = (p: string) => [...state.catalog.units.values()].some((u) => u.part === p && u.items.some((i) => done[i.id]));
  const others = [...otherParts].flatMap(([p, names]) => (started(p) ? names : [`anything from ${p}`]));
  if (samePart.length || others.length) {
    console.log(`
NOT TAUGHT YET. Never use these in an explanation, an example or a question, even in passing: ${[...samePart, ...others].join(", ")}.`);
  }
}

const SEEN = () => new Set(state.progress.seen ?? []);

function printItem(item: Item, s: State): void {
  console.log(`${item.id} [${KIND_NAME[item.kind]}${SEEN().has(item.id) ? ", seen before this syllabus" : ""}] ${item.text}`);
  if (!item.pyqs.length) return;
  const { must, extra, held } = drill(item, s.pyqs);
  if (must.length) console.log(`  Solve with the student, one at a time, ${isAptitude(item) ? "CS papers first" : "newest first"}:`);
  else console.log(`  No PYQ to show yet: use fresh questions of your own, in GATE style.`);
  for (const p of must) console.log(`    ${p.id.padEnd(12)} ${marksText(p).padEnd(10)} ${p.url ?? "(no link: search the id)"}`);
  if (extra.length) console.log(`  ${isAptitude(item) ? "More" : "Older"}, for extra practice only if the student wants: ${extra.map((p) => p.id).join(", ")}`);
  if (held.length) console.log(`  Held back for the mocks, never show or mention: ${held.map((p) => p.id).join(", ")}`);
}

function printPlan(id: string): void {
  const plan = planTest(state, id);
  if (!plan) return fail(`${id} is not a test in brain/syllabus/sequence.json.`);
  const b = plan.blueprint;
  const fresh = b.questions - b.earlierMax;
  console.log(`Test ${id} · ${b.label}. File: brain/tests/${id}.md`);
  console.log(`${b.questions} questions (${b.ones} of 1 mark, ${b.twos} of 2 marks), ${b.minutes} minutes. MCQ ${b.mcq.join("–")}, MSQ ${b.msq.join("–")}, NAT ${b.nat.join("–")}. Pass: ${pct(b.pass)}.`);
  console.log(`At least ${fresh} questions from ${plan.covers.join(", ")}; at most ${b.earlierMax} from earlier units, chosen from what is weak.`);
  if (plan.carry.length) console.log(`\nStill weak from earlier tests, test these again first:\n${plan.carry.map((i) => `  ${i.id} ${i.text}`).join("\n")}`);
  console.log(`\nPatterns in priority order (not yet tested first, newest PYQ first). Cover as many as the questions allow:`);
  for (const i of plan.targets.slice(0, Math.max(fresh * 2, 12))) console.log(`  ${i.id} ${i.text}`);
  console.log(`
Rules for every question (brain/syllabus/README.md, AGENTS.md 2.2.1):
- Original, modelled on the listed PYQs: same concept and difficulty, new setup. Read the PYQs first (npm run syllabus -- pyq <id>).
- Metadata: add "syllabus: <item id>" with the other lines. subject and topic come from the item's unit "notes:" line.
- Solve it yourself independently. Run C code with a compiler and check tree, heap, hash and graph answers with a small script when you can.
- Then: npm run check:tests -- ${id}  and  npm run syllabus -- check-test ${id}. Fix every error, commit, push.`);
}

function printNext(n: Next): void {
  switch (n.kind) {
    case "teach": {
      const done = n.unit.items.length - n.pending.length;
      console.log(`NEXT: teach ${n.item.id}. Unit ${n.unit.id} · ${n.unit.title}, item ${done + 1} of ${n.unit.items.length} (${pace(n.by)}).`);
      if (n.item.subtopic) console.log(`Subtopic: ${n.item.subtopic}`);
      console.log();
      printItem(n.item, state);
      printOrder(n.item);
      const after = n.pending.slice(1, 4);
      if (after.length) console.log(`\nThen, in this order:\n${after.map((i) => `  ${i.id} [${KIND_NAME[i.kind]}] ${i.text}`).join("\n")}`);
      const anytime = ["os", "toc"].includes(trackOfUnit(state.sequence, n.unit.id)); // finished before the syllabus: practice only
      const how = isAptitude(n.item)
        ? `How: her way for aptitude (brain/test-series.md, "Aptitude and English"). Tiny messages of 2-4 short lines, one idea each, then wait. Teach first, always. ${n.item.kind === "Q" ? "Show one question of this kind fully solved, solve the next one together, then she tries one alone" : "After the idea, one tiny example together, then one easy one alone"}. Stuck: one small hint first, then the solution in tiny steps.`
        : isQuery(n.item)
        ? "How: her way for DBMS queries (brain/syllabus/README.md, \"DBMS queries, her way\"). A story with two tiny tables, 2-4 short lines a message, one step of the query at a time, then wait. Teach first; then she plays the database and says which rows survive the step. Stuck: one small hint, then the answer in tiny steps."
        : anytime && n.item.kind === "Q"
          ? `How: practice. She finished this subject before the syllabus, so she solves these PYQs herself, one at a time, newest first, before you show any method. Tick when she gets the last one right without a hint. If she misses one, find the gap, teach just that from her notes (brain/notes/${n.unit.notes}/), then she redoes it.`
          : anytime && n.item.kind === "L"
            ? "How: old style. Say what it is in a line, she does the one PYQ listed, quickly."
            : SEEN().has(n.item.id)
              ? `How: the student met this before the syllabus existed. Ask one hard check question first. Right means tick it and move on. Wrong means teach it in small steps${anytime ? ` from her notes (brain/notes/${n.unit.notes}/)` : ""}, then check again.`
              : "How: from zero, one idea per reply, as long as it needs, ending in \"Got it?\" (AGENTS.md rule 8). Full theory first, then two check questions with different setups. Teach only what this item says.";
      console.log(`
${how}
When the student has answered correctly, run: npm run syllabus -- done ${n.item.id}
Then show the student the tick lines it prints.`);
      return;
    }
    case "notes":
      console.log(`NEXT: write the notes for ${n.unit.id} · ${n.unit.title} in brain/notes/${n.unit.notes}/ (shape: AGENTS.md 2.1), from what the student actually found hard. Commit and push. No test or new unit before that.`);
      return;
    case "write-test":
      console.log(`NEXT: write the test below. No new teaching until the student has taken it and it is analysed.\n`);
      printPlan(n.id);
      return;
    case "take-test":
      console.log(`NEXT: the student takes "${n.title}" in the app's Tests tab (test ${n.id}). No new teaching until then. If the result isn't here yet: git pull --rebase.`);
      return;
    case "analyse-test":
      console.log(`NEXT: analyse test ${n.id}, attempt ${n.attempt}, score ${pct(n.score)}: triaged, AGENTS.md 2.9 and 2.4. Then add ## Analysis to the result file. No new teaching until then.`);
      return;
    case "reteach": {
      console.log(`NEXT: test ${n.id} scored ${pct(n.score)}, the pass mark is ${pct(n.pass)}. Re-teach these items, in small steps, with fresh questions:`);
      for (const id of n.missed) {
        const item = state.catalog.items.get(id);
        if (item) console.log(`  ${item.id} ${item.text}`);
      }
      console.log(`Then write the retest:\n`);
      printPlan(n.retest);
      return;
    }
    case "finished":
      console.log("Everything is taught and tested. Use npm run syllabus -- weak to keep the weak items in the daily mock.");
  }
}

/**
 * A laned track (the main block): the subject she is on, in full, then every other subject in a line. She may
 * switch to any of them whenever she likes; inside each the order stays strict.
 */
function printLanes(t: Track): void {
  const current = currentLane(state, t);
  const lanes = laneSteps(state, t);
  console.log(`════ ${TRACK_NAME[t].toUpperCase()}${current ? ` · ${current.toUpperCase()}` : ""} ════`);
  printNext(nextStep(state, t, current));
  const others = lanes.filter((l) => l.lane !== current && l.lane !== null);
  if (!others.length) return;
  console.log(`\nOther subjects of the ${TRACK_NAME[t].toLowerCase()}: she may take any of them, any day; inside each the order is strict. Stay on the one above unless she asks for another.`);
  for (const l of others) console.log(`  ${laneKey(l.lane!).padEnd(5)} ${l.lane}: ${oneLine(l.next)}.`);
  console.log(`Full next step for one: npm run syllabus -- next ${others.map((l) => laneKey(l.lane!)).join(" | ")}`);
}

/**
 * The next step on each dated track (the main block, then the 2nd block's three subjects: all of them every
 * day), then one line for each untimed track: those are practised only when the student asks (Anytime) or
 * once the 2nd block is done (Last), so they never crowd the day.
 */
function printBoth(): void {
  const tracks = TRACKS.filter((t) => state.sequence.steps.some((s) => trackOf(s) === t));
  const dated = tracks.filter((t) => !isUndated(t));
  for (const [i, t] of dated.entries()) {
    const block = SECOND_BLOCK.includes(t) ? `${SECOND_BLOCK_NAME.toUpperCase()} · ` : "";
    if (i) console.log();
    if (isLaned(t)) printLanes(t);
    else {
      console.log(`════ ${block}${TRACK_NAME[t].toUpperCase()} ════`);
      printNext(nextStep(state, t));
    }
  }
  const anytime = tracks.filter(isAnytime);
  if (anytime.length) {
    console.log(`\n════ ANYTIME (no dates: only when she asks; Verbal is 15 min a day until the exam, brain/test-series.md) ════`);
    for (const t of anytime) console.log(`${TRACK_NAME[t]}: ${oneLine(nextStep(state, t))}.`);
    console.log(`Full next step for one: npm run syllabus -- next ${anytime.join(" | ")}`);
  }
  const later = tracks.filter(isLater);
  if (later.length) {
    console.log(`\n════ ${LATER_NAME.toUpperCase()} (lowest priority: only once the 2nd block is done; may be dropped) ════`);
    for (const t of later) console.log(`${TRACK_NAME[t]}: ${oneLine(nextStep(state, t))}.`);
  }
}

function progressJson(done: Record<string, string>, seen: string[]): string {
  const sorted = Object.entries(done).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));
  const body = sorted.map(([k, v]) => `    ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n");
  const seenLines = seen.map((id) => `    ${JSON.stringify(id)}`).join(",\n");
  return `{\n  "done": {${body ? `\n${body}\n  ` : ""}},\n  "seen": [${seenLines ? `\n${seenLines}\n  ` : ""}]\n}\n`;
}

const bar = (done: number, total: number, width = 20) => {
  const on = total ? Math.round((done / total) * width) : 0;
  return `${"█".repeat(on)}${"░".repeat(width - on)}`;
};

/** The dopamine, in the chat: what just got ticked, and how far along everything is. */
function printTicks(ids: string[], done: Record<string, string>): void {
  const count = (items: Item[]) => items.filter((i) => done[i.id]).length;
  const items = [...state.catalog.items.values()];
  for (const id of ids) console.log(`✓ ${id} ${state.catalog.items.get(id)?.text.slice(0, 70)}`);
  const unit = state.catalog.units.get(state.catalog.items.get(ids.at(-1)!)!.unit)!;
  const partItems = [...state.catalog.units.values()].filter((u) => u.part === unit.part).flatMap((u) => u.items);
  const today_ = Object.values(done).filter((d) => d === today).length;
  console.log();
  console.log(`  ${bar(count(unit.items), unit.items.length)} ${count(unit.items)}/${unit.items.length}  ${unit.id} ${unit.title}`);
  console.log(`  ${bar(count(partItems), partItems.length)} ${count(partItems)}/${partItems.length}  ${unit.part}`);
  console.log(`  ${bar(count(items), items.length)} ${count(items)}/${items.length}  Everything, ${pct(count(items) / items.length)}. Today: ${today_}.`);
  const finished = new Set(ids.map((id) => state.catalog.items.get(id)!.unit));
  for (const u of finished) {
    const it = state.catalog.units.get(u)!;
    if (it.items.every((i) => done[i.id])) console.log(`\n★ UNIT COMPLETE: ${it.id} · ${it.title}. Say so to the student, this is a real milestone.`);
  }
  if (partItems.every((i) => done[i.id])) console.log(`\n★★ PART COMPLETE: ${unit.part}.`);
  console.log();
}

/** Commit and push the tick right away, so it shows in the app's Syllabus tab within a minute or two. */
function pushProgress(ids: string[]): void {
  const git = (...args: string[]) => execFileSync("git", args, { cwd: repo, stdio: "pipe", timeout: 60_000 });
  const file = "brain/syllabus/progress.json";
  try {
    git("add", file);
    git("commit", "--quiet", "-m", `syllabus: done ${ids.join(", ")}`, "--", file);
  } catch {
    console.log("(Could not commit progress.json: commit it at the next checkpoint.)\n");
    return;
  }
  try {
    git("push", "--quiet");
  } catch {
    try {
      git("pull", "--rebase", "--autostash", "--quiet");
      git("push", "--quiet");
    } catch {
      console.log("(Committed but not pushed: push at the next checkpoint.)\n");
    }
  }
}

/** The next step in the lane (or track) an item is taught on. */
function nextStepOfItem(id: string): Next {
  const unit = state.catalog.items.get(id)!.unit;
  const track = trackOfUnit(state.sequence, unit);
  return nextStep(state, track, isLaned(track) ? laneOfUnit(state.catalog, unit) : null);
}

function markDone(ids: string[]): void {
  if (!ids.length) return fail("Which items? npm run syllabus -- done P07.3");
  const refuse = checkDone(state, ids);
  if (refuse) return fail(refuse);
  const done = { ...state.progress.done };
  for (const id of ids) done[id] ||= today;
  const seen = (state.progress.seen ?? []).filter((id) => !done[id]);
  writeFileSync(join(brain, "syllabus", "progress.json"), progressJson(done, seen));
  printTicks(ids, done);
  pushProgress(ids);
  state.progress = { ...state.progress, done, seen };
  printNext(nextStepOfItem(ids.at(-1)!));
}

function showUnit(id: string | undefined): void {
  const unit = id ? state.catalog.units.get(id.toUpperCase()) : undefined;
  if (!unit) return fail(`Which unit? ${[...state.catalog.units.keys()].join(" ")}`);
  console.log(`${unit.id} · ${unit.title} · ${unit.hours}h · notes in brain/notes/${unit.notes}/`);
  let sub: string | null = null;
  for (const item of unit.items) {
    if (item.subtopic !== sub && item.subtopic) console.log(`\n${item.subtopic}`);
    sub = item.subtopic;
    const mark = state.progress.done[item.id] ? "x" : state.progress.skip?.includes(item.id) ? "-" : SEEN().has(item.id) ? "~" : " ";
    console.log(`[${mark}] ${item.id} ${item.kind} ${item.text}${item.pyqs.length ? `  (${item.pyqs.join(", ")})` : ""}`);
  }
}

function status(): void {
  const items = [...state.catalog.items.values()];
  const done = items.filter((i) => state.progress.done[i.id]);
  const seen = SEEN().size;
  console.log(`${done.length} of ${items.length} items ticked${seen ? ` (${seen} more seen before the syllabus: one right answer each ticks them)` : ""}${state.progress.skip?.length ? `, ${state.progress.skip.length} skipped (skip.json)` : ""}. Today ${words(today)}.\n`);
  for (const step of state.sequence.steps) {
    if (isUnitStep(step)) {
      const unit = state.catalog.units.get(step.unit);
      if (!unit) continue;
      const left = unit.items.filter((i) => !cleared(state.progress, i.id)).length;
      console.log(`${left ? (left === unit.items.length ? "  " : "→ ") : "x "}${unit.id} ${unit.title.padEnd(58)} ${left ? `${left} left`.padEnd(8) : "done    "} ${step.by ? `by ${words(step.by)}` : "anytime"}`);
      continue;
    }
    for (const id of [step.test, retestId(step.test)]) {
      const a = state.tests.get(id);
      if (!a && id !== step.test) continue;
      const score = a?.first ? `${pct(scoreOf(a.first))}${a.first.analysis === null ? ", not analysed" : ""}` : a?.test ? "written, not taken" : "not written";
      console.log(`  ◆ ${id.padEnd(16)} ${step.kind.padEnd(10)} ${score.padEnd(24)} ${step.by ? `by ${words(step.by)}` : "anytime"}`);
    }
  }
  const history = itemHistory(state);
  const patterns = items.filter((i) => i.kind === "Q");
  console.log(`\nPYQ patterns tested so far: ${patterns.filter((i) => history.has(i.id)).length} of ${patterns.length}.`);
  console.log();
  printBoth();
}

function weak(): void {
  const rows = [...itemHistory(state).entries()].filter(([, h]) => h.at(-1) !== "correct");
  if (!rows.length) return void console.log("No item is weak right now.");
  for (const [id, h] of rows) console.log(`${id}  ${h.join(" → ")}  ${state.catalog.items.get(id)?.text ?? ""}`);
}

function checkTest(id: string | undefined): void {
  if (!id) return fail("Which test?");
  const file = join(brain, "tests", `${id}.md`);
  if (!existsSync(file)) return fail(`No brain/tests/${id}.md yet.`);
  const parsed = parseTest(id, readFileSync(file, "utf8"));
  if (!parsed.ok) return fail(parsed.errors.join("\n"));
  const audit = auditTest(state, id, parsed.test);
  const warnings = audit.warnings;
  const indexed = new Set([...state.catalog.units.values()].map((u) => u.notes.split("/")[0]));
  const bad = [...audit.errors, ...qualityErrors(parsed.test, new Set(state.pyqs.keys()), indexed)];
  for (const w of warnings) console.log(`  warning: ${w}`);
  for (const e of bad) console.log(`  error: ${e}`);
  console.log(bad.length ? `✗ ${id} does not match its blueprint.` : `✓ ${id} matches its blueprint.`);
  process.exit(bad.length ? 1 : 0);
}

function checkAll(): void {
  const all = [...errors, ...validate(state.catalog, state.pyqs, state.sequence, state.progress, state.concepts)];
  for (const e of all) console.log(`  error: ${e}`);
  const items = [...state.catalog.items.values()];
  const by = (k: string) => items.filter((i) => i.kind === k).length;
  const tests = state.sequence.steps.filter((s) => !isUnitStep(s)).length;
  const cover = orderCoverage(state.catalog, state.pyqs, state.sequence, state.concepts ?? []);
  console.log(`${all.length ? "✗" : "✓"} ${state.catalog.units.size} units, ${items.length} items (${by("T")} concepts, ${by("Q")} PYQ patterns, ${by("N")} never asked yet, ${by("L")} legacy), ${tests} tests, ${state.pyqs.size} PYQs all covered.`);
  console.log(`${all.length ? "✗" : "✓"} Order: ${cover.concepts} named ideas, ${cover.links} uses checked, ${all.filter((e) => e.includes("later")).length} used before they are taught.`);
  process.exit(all.length ? 1 : 0);
}

// ---- Real PYQ text: fetched once per device from GATE Overflow's public PDFs into .runtime/ (git-ignored),
// by scripts/pyq-books.ts. The repo is public, so it only stores ids and links, never the text.

type Book = { lines: string[]; entries: BookEntry[] };
const loaded = new Map<BookName, Book | null>();
async function book(name: BookName): Promise<Book | null> {
  if (!loaded.has(name)) {
    const text = await bookText(repo, name);
    loaded.set(name, text ? { lines: text.split(/\r?\n/), entries: parseBook(text) } : null);
  }
  return loaded.get(name)!;
}

const solid = (s: string) => s.replace(/\s+/g, "").length;

/**
 * The 2022 books keep the math as text (questions up to 2021); the 2027 books have everything up to 2026.
 * General Aptitude (ids with "-ga", or another branch's paper like CE2025s1-ga10) is in the common GA book,
 * and a branch's 2026 set in that branch's own book.
 */
function booksFor(id: string, year: number): BookName[] {
  const branch = /^(CE|EC|ME|EE|CH|IN|BT)\d{4}/.exec(id)?.[1];
  const own: Partial<Record<string, BookName>> = { ME: "gaME", EE: "gaEE", EC: "gaEC", CE: "gaCE" };
  if (branch) return ["ga", ...(own[branch] ? [own[branch]!] : [])];
  const technical: BookName[] = year <= 2021 ? ["old", "old1", "old3", "new", "new1", "new3"] : ["new", "new1", "new3"];
  if (!/-ga/.test(id)) return technical;
  return ["ga", ...(id.startsWith("DA") ? (["gaDA"] as BookName[]) : []), ...technical.filter((b) => b.endsWith("1"))];
}

async function findPyq(p: Pick<Pyq, "id" | "year">): Promise<{ text: string; answer: string | null; title: string; url: string | null } | null> {
  const order = booksFor(p.id, p.year);
  let found: BookEntry | null = null;
  let answer: string | null = null;
  let url: string | null = null;
  for (const name of order) {
    const b = await book(name);
    const hit = b?.entries.find((e) => e.id === p.id);
    if (!b || !hit) continue;
    if (!found || solid(hit.text) > solid(found.text)) found = hit;
    answer ??= answerKey(b, hit);
    url ??= hit.url;
  }
  return found ? { text: found.text, answer, title: found.title, url } : null;
}

/** The "Answer Keys" table after the question's chapter, looked up by its section number (2.1.4). */
function answerKey(b: Book, e: BookEntry): string | null {
  const keys = b.lines.findIndex((l, i) => i > e.line && l.trim().startsWith("Answer Keys"));
  if (keys < 0) return null;
  const section = e.section.replace(/\./g, "\\.");
  const key = new RegExp(`(?:^|\\s)${section}\\s+(\\S+)`);
  for (const l of b.lines.slice(keys, keys + 250)) {
    const m = key.exec(l);
    if (m) return m[1] === "N/A" ? null : m[1];
  }
  return null;
}

async function showPyq(ids: string[]): Promise<void> {
  if (!ids.length) return fail("Which PYQ? npm run syllabus -- pyq 2014s1-37");
  for (const id of ids) {
    const p = state.pyqs.get(id);
    if (!p) {
      // Not a syllabus PYQ: straight from the books.
      const year = Number(/(\d{4})/.exec(id)?.[1] ?? 0);
      const found = year ? await findPyq({ id, year } as Pyq) : null;
      if (!found) {
        console.log(`Unknown PYQ ${id}.`);
        continue;
      }
      console.log(`\n=== ${found.title} · not in the syllabus index\nLink: ${found.url ?? "none, search the title"}`);
      console.log(found.text);
      console.log(`Answer key: ${found.answer ?? "not in the book"}`);
      if (year > 2021) console.log(`Note: symbols and numbers may be missing from this text. Do not guess them: search the title on gateoverflow.in or ask the student to read them out.`);
      continue;
    }
    const where = [...state.catalog.items.values()].filter((i) => i.pyqs.includes(id)).map((i) => i.id);
    console.log(`
=== ${p.title} [${marksText(p)}] · syllabus ${where.join(", ")}
Link: ${p.url ?? "none, search the title"}`);
    const found = await findPyq(p);
    if (found) {
      console.log(found.text);
      console.log(`Answer key: ${found.answer ?? "not in the book"}`);
      if (p.year > 2021) console.log(`Note: symbols and numbers may be missing from this text. Do not guess them: open the link above or ask the student to read them out.`);
    } else {
      console.log(`Text not available on this device (needs pdftotext). Open the link above; never write a PYQ from memory.`);
    }
  }
}

const [command = "next", ...args] = process.argv.slice(2);
switch (command) {
  case "next": {
    const key = args[0]?.toLowerCase();
    const lane = key ? TRACKS.filter(isLaned).flatMap((t) => laneSteps(state, t).filter((l) => l.lane !== null && laneKey(l.lane) === key)).at(0) : undefined;
    if (lane) printNext(lane.next);
    else if (key && !TRACKS.includes(key as Track)) {
      const subjects = TRACKS.filter(isLaned).flatMap((t) => laneSteps(state, t).flatMap((l) => (l.lane ? [laneKey(l.lane)] : [])));
      fail(`Which track or subject? ${TRACKS.join(", ")}; main block subjects: ${subjects.join(", ")}`);
    } else if (key && isLaned(key as Track)) printLanes(key as Track);
    else if (key) printNext(nextStep(state, key as Track));
    else printBoth();
    break;
  }
  case "done":
    markDone(args);
    break;
  case "unit":
    showUnit(args[0]);
    break;
  case "status":
    status();
    break;
  case "test":
    printPlan(args[0] ?? fail("Which test?"));
    break;
  case "check-test":
    checkTest(args[0]);
    break;
  case "weak":
    weak();
    break;
  case "pyq":
    void showPyq(args);
    break;
  case "check":
    checkAll();
    break;
  default:
    fail(HELP);
}
