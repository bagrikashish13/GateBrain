import { addDayKey } from "@/lib/time";

// When each new note (never revised) first comes up (pure). A new note can come up from the day after
// it was added; at most `perDay` new notes a day, in priority order, so a big batch spreads over the
// following days. Today's allowance is what's left after the new notes already revised today.

export function planNew(fresh: { id: string; from: string }[], today: string, perDay: number, roomToday: number): Map<string, string> {
  const out = new Map<string, string>();
  const left = [...fresh];
  let day = today;
  let room = Math.max(0, roomToday);
  const cap = Math.max(1, perDay);
  while (left.length) {
    // Nothing can come up yet: jump to the first day something can.
    const first = left.reduce((m, n) => (n.from < m ? n.from : m), left[0].from);
    if (first > day) {
      day = first;
      room = cap;
    }
    for (let i = 0; i < left.length && room > 0; ) {
      if (left[i].from <= day) {
        out.set(left[i].id, day);
        left.splice(i, 1);
        room--;
      } else i++;
    }
    day = addDayKey(day, 1);
    room = cap;
  }
  return out;
}

/**
 * brain/revision-hold.json: `{ "<note path, no .md>": "YYYY-MM-DD" }`, the earliest day a new note may first come
 * up, to spread a backlog of new notes. It only moves new notes: once a note is revised, FSRS decides. Bad
 * entries are ignored.
 */
export function parseHolds(raw: string | null): Map<string, string> {
  const out = new Map<string, string>();
  if (!raw) return out;
  try {
    const v: unknown = JSON.parse(raw);
    if (!v || typeof v !== "object" || Array.isArray(v)) return out;
    for (const [k, day] of Object.entries(v)) if (typeof day === "string" && /^\d{4}-\d{2}-\d{2}$/.test(day)) out.set(k.replace(/\.md$/i, ""), day);
  } catch {
    // a broken file holds nothing
  }
  return out;
}

/**
 * brain/revision-skip.json: `["<note path, no .md>", …]`, notes taken out of revision altogether (they stay in
 * Notes). Bad entries are ignored.
 */
export function parseSkips(raw: string | null): Set<string> {
  try {
    const v: unknown = JSON.parse(raw ?? "[]");
    return new Set(Array.isArray(v) ? v.filter((x): x is string => typeof x === "string").map((x) => x.replace(/\.md$/i, "")) : []);
  } catch {
    return new Set();
  }
}
