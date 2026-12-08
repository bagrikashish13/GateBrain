import { addDayKey } from "@/lib/time";
import { orderCoverage, orderErrors } from "./order";
import { daysBehind, drill, isUnitStep, laneSteps, lanesOfStep, nextStep, retestId, scoreOf, subjectOf, type ItemKind, type Next, type State } from "./syllabus";
import { isAnytime, isLaned, isLater, isUndated, TRACK_NAME, TRACKS, trackOf, type Track } from "./tracks";

// What the Syllabus tab shows (pure, serialisable): everything to study in teaching order, on its tracks,
// what is ticked, what comes next on each track, and the proof that nothing is missing or out of order.
// The untimed tracks (Anytime: OS, TOC, Verbal; Last: Maths) have no dates, so nothing on them is ever late,
// and their hours don't count in "hours left", which is about the dated plan.

export type ItemState = "done" | "next" | "todo";
export type TreeItem = { id: string; kind: ItemKind; text: string; subtopic: string | null; state: ItemState; seen: boolean; doneOn: string | null; pyqs: number };
export type TreeUnit = {
  type: "unit";
  id: string;
  title: string;
  hours: number;
  by: string | null;
  late: number;
  total: number;
  done: number;
  state: "done" | "now" | "todo";
  notesDue: boolean;
  items: TreeItem[];
};
export type TestState = "later" | "write" | "take" | "analyse" | "passed" | "below";
export type TreeTest = {
  type: "test";
  id: string;
  label: string;
  questions: number;
  minutes: number;
  pass: number;
  by: string | null;
  state: TestState;
  score: number | null;
  retestScore: number | null;
  written: boolean;
  covers: string[];
};
/**
 * One subject (a syllabus part) on one track. `current`: it holds its track's next step. `next`: its own next step,
 * for the current part and, on the main block (where any subject may be studied), every subject under way.
 */
export type TreePart = {
  title: string;
  subject: string | null;
  track: Track;
  current: boolean;
  next: NextView | null;
  total: number;
  done: number;
  hours: number;
  hoursLeft: number;
  steps: (TreeUnit | TreeTest)[];
};
export type NextView =
  | { kind: "teach"; item: TreeItem; unit: string; unitTitle: string; position: number; of: number; late: number }
  | { kind: "notes"; unit: string; unitTitle: string }
  | { kind: "test"; state: "write" | "take" | "analyse" | "reteach"; id: string; label: string; score: number | null }
  | { kind: "finished" };
/** `anytime`: an Anytime track; `later`: the Last track (both: no dates, not in the day's plan). */
export type TrackView = { track: Track; name: string; anytime: boolean; later: boolean; total: number; done: number; hoursLeft: number; next: NextView };
export type SyllabusTree = {
  /** Every part, track by track (the main block first), each track's grand tests last. */
  parts: TreePart[];
  /** The tracks that have anything on them, the main block first. */
  tracks: TrackView[];
  total: number;
  done: number;
  /** On the dated tracks only. */
  hoursLeft: number;
  pyqs: { indexed: number; covered: number; toSolve: number; solved: number };
  tests: { total: number; taken: number };
  today: number;
  week: number;
  streak: number;
  order: { concepts: number; checks: number; errors: number };
};

export const GRAND_PART = "Grand tests";

/** Consecutive days with at least one tick, ending today (or yesterday, if nothing yet today). */
export function streakOf(days: Iterable<string>, today: string): number {
  const set = new Set(days);
  let day = set.has(today) ? today : addDayKey(today, -1);
  let n = 0;
  while (set.has(day)) {
    n++;
    day = addDayKey(day, -1);
  }
  return n;
}

const sum = (xs: number[]) => xs.reduce((n, x) => n + x, 0);

export function buildTree(s: State, today: string): SyllabusTree {
  const nexts = Object.fromEntries(TRACKS.map((t) => [t, nextStep(s, t)])) as Record<Track, Next>;
  // On a laned track every subject has its own next step; elsewhere the track's is the only one.
  const laneNext = new Map<string, Next>();
  for (const t of TRACKS.filter(isLaned)) for (const { lane, next } of laneSteps(s, t)) laneNext.set(`${t}:${lane}`, next);
  const nextsOf = (step: (typeof s.sequence.steps)[number]): Next[] => {
    const track = trackOf(step);
    return isLaned(track) ? lanesOfStep(s.catalog, step).flatMap((l) => laneNext.get(`${track}:${l}`) ?? []) : [nexts[track]];
  };
  const done = s.progress.done;
  const seen = new Set(s.progress.seen ?? []);
  const parts = new Map<string, TreePart>();
  const partFor = (title: string, subject: string | null, track: Track) => {
    const key = `${track}:${title}`;
    let p = parts.get(key);
    if (!p) parts.set(key, (p = { title, subject, track, current: false, next: null, total: 0, done: 0, hours: 0, hoursLeft: 0, steps: [] }));
    return p;
  };

  const lastPart: Partial<Record<Track, TreePart>> = {};
  let taken = 0;
  let testCount = 0;
  for (const step of s.sequence.steps) {
    const track = trackOf(step);
    const next = nexts[track];
    const mine = nextsOf(step);
    if (isUnitStep(step)) {
      const unit = s.catalog.units.get(step.unit);
      if (!unit) continue;
      const items: TreeItem[] = unit.items.filter((i) => !s.progress.skip?.includes(i.id)).map((i) => ({
        id: i.id,
        kind: i.kind,
        text: i.text,
        subtopic: i.subtopic,
        state: done[i.id] ? "done" : mine.some((n) => n.kind === "teach" && n.item.id === i.id) ? "next" : "todo",
        seen: seen.has(i.id) && !done[i.id],
        doneOn: done[i.id] ?? null,
        pyqs: i.pyqs.length,
      }));
      const doneCount = items.filter((i) => i.state === "done").length;
      const part = partFor(unit.part, subjectOf(unit), track);
      const left = unit.hours * (1 - doneCount / Math.max(1, items.length));
      part.total += items.length;
      part.done += doneCount;
      part.hours += unit.hours;
      part.hoursLeft += left;
      const holds = (n: Next) => (n.kind === "teach" || n.kind === "notes") && n.unit.id === unit.id;
      const active = mine.some(holds);
      if (holds(next)) part.current = true;
      part.steps.push({
        type: "unit",
        id: unit.id,
        title: unit.title,
        hours: unit.hours,
        by: step.by ?? null,
        late: doneCount < items.length ? daysBehind(today, step.by) : 0,
        total: items.length,
        done: doneCount,
        state: doneCount === items.length ? "done" : active || doneCount > 0 ? "now" : "todo",
        notesDue: mine.some((n) => n.kind === "notes" && n.unit.id === unit.id),
        items,
      });
      lastPart[track] = part;
      continue;
    }
    const blueprint = s.sequence.blueprints[step.kind];
    const a = s.tests.get(step.test);
    const re = s.tests.get(retestId(step.test));
    const score = a?.first ? scoreOf(a.first) : null;
    const holdsTest = (n: Next) => (n.kind === "write-test" || n.kind === "take-test" || n.kind === "analyse-test" || n.kind === "reteach") && n.step.test === step.test;
    const isNext = mine.some(holdsTest);
    const state: TestState = score !== null ? (a!.first!.analysis === null ? "analyse" : score >= (blueprint?.pass ?? 0) ? "passed" : "below") : a?.test ? "take" : isNext ? "write" : "later";
    testCount++;
    if (score !== null) taken++;
    const target = step.kind === "grand" || !lastPart[track] ? partFor(GRAND_PART, null, track) : lastPart[track];
    if (holdsTest(next)) target.current = true;
    target.steps.push({
      type: "test",
      id: step.test,
      label: blueprint?.label ?? step.kind,
      questions: blueprint?.questions ?? 0,
      minutes: blueprint?.minutes ?? 0,
      pass: blueprint?.pass ?? 0,
      by: step.by ?? null,
      state,
      score,
      retestScore: re?.first ? scoreOf(re.first) : null,
      written: !!a?.test,
      covers: step.covers,
    });
  }

  // Track by track; on each, the grand tests after its subjects.
  const all = [...parts.values()];
  const list = TRACKS.flatMap((t) => {
    const mine = all.filter((p) => p.track === t);
    return [...mine.filter((p) => p.title !== GRAND_PART), ...mine.filter((p) => p.title === GRAND_PART)];
  });
  const units = list.flatMap((p) => p.steps).filter((x): x is TreeUnit => x.type === "unit");
  const allItems = units.flatMap((u) => u.items);
  for (const p of list) {
    const own = isLaned(p.track) && p.title !== GRAND_PART ? laneNext.get(`${p.track}:${p.title}`) : undefined;
    const underway = own && own.kind !== "finished" && (p.done > 0 || p.steps.some((x) => x.type === "test" && x.score !== null));
    if (p.current) p.next = nextView(own ?? nexts[p.track], units, s, today);
    else if (underway) p.next = nextView(own, units, s, today);
  }

  // Must-solve PYQs, each counted once however many patterns cite it.
  const toSolve = new Set<string>();
  const solved = new Set<string>();
  for (const item of s.catalog.items.values()) {
    for (const p of drill(item, s.pyqs).must) {
      toSolve.add(p.id);
      if (done[item.id]) solved.add(p.id);
    }
  }
  const covered = new Set([...s.catalog.items.values()].flatMap((i) => i.pyqs).filter((id) => s.pyqs.has(id)));
  const days = Object.values(done);
  const weekStart = addDayKey(today, -6);
  const concepts = s.concepts ?? [];
  const coverage = orderCoverage(s.catalog, s.pyqs, s.sequence, concepts);

  const tracks: TrackView[] = TRACKS.filter((t) => list.some((p) => p.track === t)).map((t) => {
    const mine = list.filter((p) => p.track === t);
    return {
      track: t,
      name: TRACK_NAME[t],
      anytime: isAnytime(t),
      later: isLater(t),
      total: sum(mine.map((p) => p.total)),
      done: sum(mine.map((p) => p.done)),
      hoursLeft: Math.ceil(sum(mine.map((p) => p.hoursLeft))),
      next: nextView(nexts[t], units, s, today),
    };
  });

  return {
    parts: list,
    tracks,
    total: allItems.length,
    done: allItems.filter((i) => i.state === "done").length,
    hoursLeft: Math.ceil(sum(list.filter((p) => !isUndated(p.track)).map((p) => p.hoursLeft))),
    pyqs: { indexed: s.pyqs.size, covered: covered.size, toSolve: toSolve.size, solved: solved.size },
    tests: { total: testCount, taken },
    today: days.filter((d) => d === today).length,
    week: days.filter((d) => d >= weekStart && d <= today).length,
    streak: streakOf(days, today),
    order: { concepts: coverage.concepts, checks: coverage.links, errors: orderErrors(s.catalog, s.pyqs, s.sequence, concepts).filter((e) => e.includes("later")).length },
  };
}

/** One line for what comes next on a track (the Today card), or null when the track is finished. */
export function nextLine(next: NextView): string | null {
  switch (next.kind) {
    case "teach":
      return `${next.item.id}, ${next.unitTitle}`;
    case "notes":
      return `Notes for ${next.unit} ${next.unitTitle}`;
    case "test":
      return { write: `${next.label} ${next.id}`, take: `Take ${next.id}`, analyse: `Analyse ${next.id}`, reteach: `Go over what ${next.id} exposed` }[next.state];
    case "finished":
      return null;
  }
}

function nextView(next: Next, units: TreeUnit[], s: State, today: string): NextView {
  switch (next.kind) {
    case "teach": {
      const unit = units.find((u) => u.id === next.unit.id)!;
      const item = unit.items.find((i) => i.id === next.item.id)!;
      return { kind: "teach", item, unit: unit.id, unitTitle: unit.title, position: unit.done + 1, of: unit.total, late: daysBehind(today, next.by) };
    }
    case "notes":
      return { kind: "notes", unit: next.unit.id, unitTitle: next.unit.title };
    case "write-test":
      return { kind: "test", state: "write", id: next.id, label: s.sequence.blueprints[next.step.kind]?.label ?? next.step.kind, score: null };
    case "take-test":
      return { kind: "test", state: "take", id: next.id, label: next.title, score: null };
    case "analyse-test":
      return { kind: "test", state: "analyse", id: next.id, label: s.sequence.blueprints[next.step.kind]?.label ?? next.step.kind, score: next.score };
    case "reteach":
      return { kind: "test", state: "reteach", id: next.id, label: s.sequence.blueprints[next.step.kind]?.label ?? next.step.kind, score: next.score };
    case "finished":
      return { kind: "finished" };
  }
}
