/**
 * How much of a session the learner spends speaking (1 Jan, review #4: "the 80% target: measure it"). Built from the
 * attempts this phone keeps: each has when it was and how long the voice lasted. Attempts less than 10 minutes apart
 * are one session. A session's length runs from its first attempt to the end of its last. Rough, and labelled so:
 * listening to the model and thinking are part of speaking practice, but only voiced time counts here.
 */
export type TalkRow = { at: string; ms: number };
export type Session = { start: string; minutes: number; spokenSec: number; share: number };

export function sessionsOf(rows: TalkRow[], gapMin = 10): Session[] {
  const xs = rows.filter((r) => r.ms > 0 && !Number.isNaN(Date.parse(r.at))).sort((a, b) => a.at.localeCompare(b.at));
  const out: TalkRow[][] = [];
  for (const r of xs) {
    const cur = out[out.length - 1];
    const prev = cur?.[cur.length - 1];
    if (cur && prev && Date.parse(r.at) - Date.parse(prev.at) <= gapMin * 60_000) cur.push(r);
    else out.push([r]);
  }
  return out
    .filter((s) => s.length >= 3)
    .map((s) => {
      const spoken = s.reduce((a, r) => a + r.ms, 0);
      const span = Date.parse(s[s.length - 1]!.at) - Date.parse(s[0]!.at) + s[s.length - 1]!.ms;
      return { start: s[0]!.at, minutes: Math.max(1, Math.round(span / 60_000)), spokenSec: Math.round(spoken / 1000), share: Math.min(100, Math.round((spoken / Math.max(1, span)) * 100)) };
    });
}
