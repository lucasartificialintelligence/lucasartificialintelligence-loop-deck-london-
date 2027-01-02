/**
 * The thirteenth set (2 Jan 2027), pure helpers: topic reminders as a calendar file (#20), the move-up estimate (#19),
 * phrase-map progress (#18), moderation differences (#22), the word-level check (#26) and the release calendar (#27).
 */
import enTop from "@/content/freq/en-top1000.json";
import esTop from "@/content/freq/es-top1000.json";
import esForms from "@/content/freq/es-forms.json";
import { CRIT } from "@/lib/teach-ninth";

/* #20 A weekly calendar event per topic: no account, no server. */
const DAYS = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"] as const;
export function topicIcs(items: { title: string; day: number; hour: number; url: string }[], start: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  const stamp = `${start.getUTCFullYear()}${pad(start.getUTCMonth() + 1)}${pad(start.getUTCDate())}T000000Z`;
  const esc = (s: string) => s.replace(/[\\,;]/g, (m) => `\\${m}`);
  const ev = items.map((it, i) => {
    const d = new Date(start);
    d.setDate(d.getDate() + ((it.day - ((d.getDay() + 6) % 7) + 7) % 7));
    const ds = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(it.hour)}0000`;
    return ["BEGIN:VEVENT", `UID:loopdeck-topic-${i}-${stamp}@loopdeck`, `DTSTAMP:${stamp}`, `DTSTART:${ds}`, "DURATION:PT10M", `RRULE:FREQ=WEEKLY;BYDAY=${DAYS[it.day]}`, `SUMMARY:${esc(it.title)}`, `URL:${it.url}`, "END:VEVENT"].join("\r\n");
  });
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Loop Deck//Topic reminders//EN", ...ev, "END:VCALENDAR"].join("\r\n");
}

/* #19 Move up? An estimate from the last 100 lines on this phone, never a test. */
export function moveUp(log: { s: number }[], total: number): { ready: boolean; avg: number | null; need: number } {
  const last = log.slice(-100);
  const avg = last.length ? Math.round(last.reduce((a, e) => a + e.s, 0) / last.length) : null;
  return { ready: total >= 100 && avg !== null && avg >= 80, avg, need: Math.max(0, 100 - total) };
}

/* #18 Phrase map: a line counts as locked once it has scored 70+ at least twice. */
export function placeProgress(log: { t: string; s: number }[], lines: string[]): { locked: number; of: number } {
  const n = new Map<string, number>();
  for (const e of log) if (e.s >= 70) n.set(e.t, (n.get(e.t) ?? 0) + 1);
  return { locked: lines.filter((l) => (n.get(l) ?? 0) >= 2).length, of: lines.length };
}

/* #22 Moderation: where two teachers' marks for the same seat differ by 2 or more. */
export function moderate(a: Record<string, Record<string, number>>, b: Record<string, Record<string, number>>) {
  const out: { seat: number; crit: string; a: number; b: number }[] = [];
  for (const seat of new Set([...Object.keys(a), ...Object.keys(b)]))
    for (const c of CRIT) {
      const x = a[seat]?.[c];
      const y = b[seat]?.[c];
      if (typeof x === "number" && typeof y === "number" && Math.abs(x - y) >= 2) out.push({ seat: Number(seat), crit: c, a: x, b: y });
    }
  return out.sort((p, q) => p.seat - q.seat);
}
export function agreement(a: Record<string, Record<string, number>>, b: Record<string, Record<string, number>>) {
  let both = 0;
  let close = 0;
  for (const seat of Object.keys(a))
    for (const c of CRIT) {
      const x = a[seat]?.[c];
      const y = b[seat]?.[c];
      if (typeof x === "number" && typeof y === "number") {
        both++;
        if (Math.abs(x - y) <= 1) close++;
      }
    }
  return both ? Math.round((close / both) * 100) : null;
}

/* #26 Words outside the 1,000 most common (Spanish forms are mapped back to their dictionary word first). */
const EN = new Set((enTop as string[]).map((w) => w.toLowerCase()));
const ES = new Set((esTop as string[]).map((w) => w.toLowerCase()));
const FORMS = esForms as Record<string, string[]>;
const SMALL = /^(\d+|[a-z]|[a-záéíóúñü]{1,2})$/i;
export function rareWords(line: string, lang: "en" | "es"): string[] {
  const words = line.toLowerCase().replace(/[¿¡?!.,;:«»"()…]/g, " ").split(/\s+/).filter(Boolean);
  return words.filter((w) => {
    if (SMALL.test(w)) return false;
    if (lang === "en") return !EN.has(w) && !EN.has(w.replace(/('s|s|es|ed|ing)$/, "")) && !EN.has(w.replace(/'(re|ll|ve|d|m|t)$/, ""));
    if (ES.has(w)) return false;
    return !(FORMS[w] ?? []).some((lemma) => ES.has(lemma));
  });
}

/* #27 Release calendar: a pack with a date appears from that date; no date means it's already out. */
export function released(releases: Record<string, string>, id: string, today: string): boolean {
  const d = releases[id];
  return !d || d <= today;
}
