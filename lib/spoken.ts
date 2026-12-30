/**
 * Minutes spoken (30 Dec, the third 30 #13): how long you've actually spoken, estimated from the words the phone
 * recognised (about 2.2 words a second), per course. Only a running total is kept: never the words, never audio.
 */
export const SPOKEN_KEY = "loopdeck.spoken";
export const WORDS_PER_SEC = 2.2;
type Tally = { secs: number; words: number; days: Record<string, number> };

export function addWords(lang: string, text: string, store: Storage | null = typeof localStorage !== "undefined" ? localStorage : null, now = new Date()) {
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  if (!words || !store) return;
  const c = lang.toLowerCase().startsWith("es") ? "es" : "en";
  try {
    const all = JSON.parse(store.getItem(SPOKEN_KEY) || "{}") as Record<string, Tally>;
    const t = all[c] ?? { secs: 0, words: 0, days: {} };
    const day = now.toISOString().slice(0, 10);
    t.words += words;
    t.secs += words / WORDS_PER_SEC;
    t.days[day] = (t.days[day] ?? 0) + words / WORDS_PER_SEC;
    // Keep the last 60 days of daily totals only.
    for (const d of Object.keys(t.days).sort().slice(0, -60)) delete t.days[d];
    all[c] = t;
    store.setItem(SPOKEN_KEY, JSON.stringify(all));
  } catch {
    /* private mode or full */
  }
}

export function readSpoken(course: "en" | "es", store: Storage | null = typeof localStorage !== "undefined" ? localStorage : null): Tally {
  try {
    return (JSON.parse(store?.getItem(SPOKEN_KEY) || "{}") as Record<string, Tally>)[course] ?? { secs: 0, words: 0, days: {} };
  } catch {
    return { secs: 0, words: 0, days: {} };
  }
}
