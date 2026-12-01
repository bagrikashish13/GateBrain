// Checks the session log at the start of every agent session: `npm run check:log` (AGENTS.md 2.8).
// Prints what to read first, then anything to compact or shorten. Exit code 1 until that's fixed.
// Claude Code / Antigravity run this; he never does.
process.env.TZ ||= "Asia/Kolkata";

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { checkLog, startupFiles } from "../src/lib/log";
import { loadSyllabus } from "../src/lib/syllabus/load";
import { ANYTIME, currentLane, laneKey, laneSteps, LATER, nextStep, oneLine, SECOND_BLOCK, TRACK_NAME, TRACKS, trackOf, type Next, type Track } from "../src/lib/syllabus/syllabus";
import { dayKey } from "../src/lib/time";

const root = join(process.env.REPO_PATH || join(import.meta.dirname, ".."), "brain", "log");
const files = new Map<string, string>();
const walk = (rel: string) => {
  const dir = join(root, rel);
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    if (name.startsWith(".")) continue;
    const path = rel ? `${rel}/${name}` : name;
    if (statSync(join(root, path)).isDirectory()) walk(path);
    else files.set(path, readFileSync(join(root, path), "utf8").replace(/\r\n/g, "\n"));
  }
};
walk("");

const today = dayKey(new Date());
/** A subject's next step in a word or two. */
const brief = (n: Next) => (n.kind === "teach" ? n.item.id : n.kind === "notes" ? `notes ${n.unit.id}` : n.kind === "finished" ? "done" : n.kind === "reteach" ? `re-teach ${n.id}` : `${n.kind.replace("-test", "")} ${n.id}`);
const start = startupFiles(files.keys(), today);
const count = (t: string) => t.replace(/\s+$/, "").split("\n").length;
console.log(`Today ${today}. Read first (brain/log/): ${start.length ? start.map((f) => `${f} (${count(files.get(f)!)})`).join(", ") : "nothing yet"}`);

try {
  const { state } = loadSyllabus(join(root, ".."));
  const tracks = TRACKS.filter((tr) => state.sequence.steps.some((s) => trackOf(s) === tr));
  const line = (list: Track[]) => list.filter((tr) => tracks.includes(tr)).map((tr) => `${TRACK_NAME[tr]}: ${oneLine(nextStep(state, tr))}`).join("; ");
  console.log(`Teaching from the syllabus? Run "npm run syllabus" and follow it, every track, every day.`);
  // The main block's subjects can be taken in any order (each strict inside): the one she is on, then the others.
  const now = currentLane(state, "main");
  const others = laneSteps(state, "main").filter((l) => l.lane && l.lane !== now && l.next.kind !== "finished");
  console.log(`  Main block, any subject (each in its own order): ${now ? `${now}: ` : ""}${oneLine(nextStep(state, "main", now))}.`);
  if (others.length) console.log(`    Or, if she asks: ${others.map((l) => `${laneKey(l.lane!)} ${brief(l.next)}`).join(", ")}. npm run syllabus -- next <subject>.`);
  console.log(`  2nd block (every day, all three): ${line(SECOND_BLOCK)}.`);
  console.log(`Anytime (no dates, only when she asks): ${line(ANYTIME)}. npm run syllabus -- next ${ANYTIME.join(" | ")}.`);
  console.log(`Last, if time allows (not before the 2nd block is done): ${line(LATER)}.`);
} catch (err) {
  console.log(`Syllabus unreadable, fix it first (npm run check:syllabus): ${(err as Error).message}`);
}

const problems = checkLog(files, today);
for (const p of problems) console.log(`  fix: ${p}`);
if (!problems.length) console.log("  ok");
process.exit(problems.length ? 1 : 0);
