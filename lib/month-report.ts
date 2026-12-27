/**
 * The monthly progress report (27 Dec, growth #10): built on the phone from what it already keeps (scores and the
 * review queue). Nothing is sent anywhere. Pure, so it's tested; /report reads storage and draws it.
 */
export type Row = { lesson: string; line: string; score: number; at: string };
export type Line = { line: string; lesson: string; first: number; best: number; tries: number };
export type Report = {
  month: string;
  said: number;
  saidBefore: number;
  days: number;
  lessons: string[];
  avg: number | null;
  avgBefore: number | null;
  improved: Line[];
  tricky: Line[];
  due: number;
};

/** "2027-01" for a date (the learner's own clock). */
export const monthOf = (iso: string) => iso.slice(0, 7);
export function prevMonth(m: string): string {
  const [y, mm] = m.split("-").map(Number) as [number, number];
  return mm === 1 ? `${y - 1}-12` : `${y}-${String(mm - 1).padStart(2, "0")}`;
}

const mean = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null);

export function buildReport(rows: Row[], month: string, dueCards: number): Report {
  const now = rows.filter((r) => monthOf(r.at) === month).sort((a, b) => a.at.localeCompare(b.at));
  const before = rows.filter((r) => monthOf(r.at) === prevMonth(month));
  const byLine = new Map<string, Line>();
  for (const r of now) {
    const k = `${r.lesson}|${r.line}`;
    const l = byLine.get(k);
    if (!l) byLine.set(k, { line: r.line, lesson: r.lesson, first: r.score, best: r.score, tries: 1 });
    else (l.best = Math.max(l.best, r.score)), (l.tries += 1);
  }
  const lines = [...byLine.values()].filter((l) => l.tries >= 2);
  return {
    month,
    said: now.length,
    saidBefore: before.length,
    days: new Set(now.map((r) => r.at.slice(0, 10))).size,
    lessons: [...new Set(now.map((r) => r.lesson))],
    avg: mean(now.map((r) => r.score)),
    avgBefore: mean(before.map((r) => r.score)),
    improved: lines
      .filter((l) => l.best - l.first >= 10)
      .sort((a, b) => b.best - b.first - (a.best - a.first))
      .slice(0, 3),
    tricky: lines
      .filter((l) => l.best < 75)
      .sort((a, b) => a.best - b.best)
      .slice(0, 3),
    due: dueCards,
  };
}

/** "December 2026" / "diciembre de 2026". */
export function monthName(m: string, ui: "en" | "es"): string {
  const [y, mm] = m.split("-").map(Number) as [number, number];
  const en = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const es = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  return ui === "en" ? `${en[mm - 1]} ${y}` : `${es[mm - 1]} de ${y}`;
}
