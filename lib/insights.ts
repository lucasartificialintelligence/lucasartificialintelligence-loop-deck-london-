/**
 * Course insights (Phase 2): from the scores learners chose to share, the lines that are hardest. Pure: rows in, a
 * ranked table out. Only lines with at least 3 attempts count, so one bad day doesn't rank a line.
 */
export type Row = { lesson_id: string; segment_id: string; scores: { overall?: number } | null; flags: { tag: string }[] | null };
export type Insight = { lesson: string; segment: string; attempts: number; average: number; flagged: number; topFlag: string | null };

export function insights(rows: Row[], min = 3): Insight[] {
  const by = new Map<string, Row[]>();
  for (const r of rows) {
    const k = `${r.lesson_id}|${r.segment_id.replace(/\.2$/, "")}`;
    by.set(k, [...(by.get(k) || []), r]);
  }
  const out: Insight[] = [];
  for (const [k, rs] of by) {
    if (rs.length < min) continue;
    const [lesson, segment] = k.split("|") as [string, string];
    const avg = rs.reduce((a, r) => a + (Number(r.scores?.overall) || 0), 0) / rs.length;
    const tags = new Map<string, number>();
    for (const r of rs) for (const f of r.flags || []) tags.set(f.tag, (tags.get(f.tag) || 0) + 1);
    const top = [...tags.entries()].sort((a, b) => b[1] - a[1])[0];
    out.push({ lesson, segment, attempts: rs.length, average: Math.round(avg), flagged: Math.round((rs.filter((r) => (r.flags || []).length).length / rs.length) * 100), topFlag: top ? top[0] : null });
  }
  return out.sort((a, b) => a.average - b.average);
}
