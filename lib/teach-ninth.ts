/**
 * The ninth set (1 Jan 2027), teacher side, pure: the department overview merge, the class challenge total and the
 * end-of-term speaking report. Seat numbers only; no names anywhere.
 */
export type HeatFile = { kind: "loopdeck-heatmap"; lesson: string; lines: string[]; seats: number; grid: Record<string, number> };

export function parseHeat(text: string): HeatFile | null {
  try {
    const j = JSON.parse(text) as HeatFile;
    if (j?.kind !== "loopdeck-heatmap" || typeof j.lesson !== "string" || !Array.isArray(j.lines) || typeof j.grid !== "object") return null;
    return { kind: j.kind, lesson: j.lesson, lines: j.lines.map(String).slice(0, 8), seats: Math.max(1, Math.min(40, Number(j.seats) || 1)), grid: j.grid };
  } catch {
    return null;
  }
}

/** Per lesson and line, across every class file: how many marked, and the share got it / nearly / not yet. */
export function mergeHeat(files: { label: string; file: HeatFile }[]) {
  const out = new Map<string, { lesson: string; line: string; classes: { label: string; marked: number; got: number; nearly: number; not: number }[] }>();
  for (const { label, file } of files)
    file.lines.forEach((line, j) => {
      const k = `${file.lesson}|${line}`;
      const row = out.get(k) ?? { lesson: file.lesson, line, classes: [] };
      let got = 0, nearly = 0, not = 0;
      for (let s = 0; s < file.seats; s++) {
        const m = Number(file.grid[`${s}:${j}`] ?? 0);
        if (m === 1) got++;
        else if (m === 2) nearly++;
        else if (m === 3) not++;
      }
      row.classes.push({ label, marked: got + nearly + not, got, nearly, not });
      out.set(k, row);
    });
  return [...out.values()].map((r) => {
    const marked = r.classes.reduce((a, c) => a + c.marked, 0);
    const got = r.classes.reduce((a, c) => a + c.got, 0);
    return { ...r, marked, gotShare: marked ? Math.round((got / marked) * 100) : null };
  });
}

/** Class challenge week: one shared total toward one target. No ranking of seats. */
export function challengeTotal(tallies: Record<string, number>, target: number) {
  const total = Object.values(tallies).reduce((a, n) => a + Math.max(0, n), 0);
  return { total, share: target > 0 ? Math.min(100, Math.round((total / target) * 100)) : 0, done: target > 0 && total >= target };
}

export const CRIT = ["Fluency", "Accuracy", "Range", "Pronunciation"] as const;
const STRENGTH: Record<string, string> = { Fluency: "keeps going without long stops", Accuracy: "says things the right way", Range: "uses a good mix of words and phrases", Pronunciation: "is easy to understand" };
const NEXT: Record<string, string> = { Fluency: "keep talking for longer, even with small slips", Accuracy: "slow down a little on the key phrases", Range: "add one new phrase or linking word each time", Pronunciation: "copy the model line's rhythm, then say it again" };

/** From the teacher's /teach/assess marks (1–4 per criterion): a strength and a next step per seat. */
export function termReport(marks: Record<string, Record<string, number>>) {
  return Object.entries(marks)
    .map(([seat, m]) => {
      const scored = CRIT.filter((c) => typeof m[c] === "number");
      if (!scored.length) return null;
      const best = [...scored].sort((a, b) => m[b]! - m[a]!)[0]!;
      const low = [...scored].sort((a, b) => m[a]! - m[b]!)[0]!;
      const avg = Math.round((scored.reduce((a, c) => a + m[c]!, 0) / scored.length) * 10) / 10;
      return { seat: Number(seat), marks: m, avg, strength: STRENGTH[best]!, next: NEXT[low]! };
    })
    .filter(<X,>(x: X | null): x is X => x !== null)
    .sort((a, b) => a.seat - b.seat);
}
