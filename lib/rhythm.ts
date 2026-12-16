/**
 * Beat-grid rhythm: did the stressed syllables land on the beat? The rhythm drills play a click at a known tempo, so the
 * phone knows exactly when every beat fell. The learner's loudness (50 levels a second) gives the syllable peaks; the
 * strong ones should sit within ±120 ms of a beat. Rushing (ahead of the beat) and dragging (behind it) are told apart,
 * and the word that slipped most is named. It needs no recording of the model, so it works on every line.
 */

export const FPS = 50;
export const WINDOW_MS = 120;

/** Syllable onsets: the moments the loudness climbs to a clear peak, at least 150 ms apart. Times in ms from the start. */
export function onsets(levels: number[], fps = FPS): { ms: number; peak: number }[] {
  if (levels.length < 5) return [];
  const sm = levels.map((_, i) => (levels[Math.max(0, i - 1)]! + levels[i]! * 2 + levels[Math.min(levels.length - 1, i + 1)]!) / 4);
  const max = Math.max(...sm);
  if (max < 0.02) return [];
  const gap = Math.round(0.15 * fps);
  const out: { ms: number; peak: number; at: number }[] = [];
  for (let i = 1; i < sm.length - 1; i++) {
    const v = sm[i]!;
    if (v < max * 0.3 || v < sm[i - 1]! || v < sm[i + 1]!) continue;
    // The onset: walking back from the peak to where it was still under 60% of it.
    let k = i;
    while (k > 0 && sm[k - 1]! > v * 0.6 && i - k < gap) k--;
    const prev = out[out.length - 1];
    if (prev && i - prev.at < gap) {
      if (v > prev.peak) out[out.length - 1] = { ms: (k / fps) * 1000, peak: v, at: i };
      continue;
    }
    out.push({ ms: (k / fps) * 1000, peak: v, at: i });
  }
  return out.map(({ ms, peak }) => ({ ms, peak: peak / max }));
}

/** The stressed words of a rhythm chunk: the ones written in capitals ("i'm GONna CALL you" → GONna, CALL). */
export function stressedWords(chunk: string): string[] {
  return chunk.split(/\s+/).filter((w) => /[A-Z]{2,}/.test(w)).map((w) => w.toLowerCase().replace(/[^a-z']/g, ""));
}

export type BeatResult = { score: number; offsetMs: number; hits: number; strong: number; worst: string | null; verdict: "on" | "rushed" | "dragged" | "uneven" };

/**
 * Score the strong onsets against the beats. `levels` start at `startMs` (the same clock as `beats`); `fromMs` ignores
 * anything before the learner's entry (the count-in). Each strong onset scores 100 inside ±120 ms, falling to 0 at 300.
 */
export function beatScore(o: { levels: number[]; startMs: number; beats: number[]; fromMs?: number; words: string[]; fps?: number }): BeatResult | null {
  const from = o.fromMs ?? -Infinity;
  const strong = onsets(o.levels, o.fps)
    .filter((x) => x.peak >= 0.5)
    .map((x) => ({ ...x, at: o.startMs + x.ms }))
    .filter((x) => x.at >= from - WINDOW_MS);
  if (strong.length < 2 || !o.beats.length) return null;
  const offs = strong.map((x) => {
    let d = Infinity;
    for (const b of o.beats) if (Math.abs(x.at - b) < Math.abs(d)) d = x.at - b;
    return d;
  });
  const each = offs.map((d) => (Math.abs(d) <= WINDOW_MS ? 100 : Math.max(0, 100 - ((Math.abs(d) - WINDOW_MS) / 180) * 100)));
  const score = Math.round(each.reduce((a, b) => a + b, 0) / each.length);
  const mean = Math.round(offs.reduce((a, b) => a + b, 0) / offs.length);
  let worstAt = 0;
  offs.forEach((d, i) => {
    if (Math.abs(d) > Math.abs(offs[worstAt]!)) worstAt = i;
  });
  const hits = offs.filter((d) => Math.abs(d) <= WINDOW_MS).length;
  const verdict = score >= 80 ? "on" : mean < -60 ? "rushed" : mean > 60 ? "dragged" : "uneven";
  return { score, offsetMs: mean, hits, strong: strong.length, worst: o.words.length && Math.abs(offs[worstAt]!) > WINDOW_MS ? o.words[worstAt % o.words.length]! : null, verdict };
}

/** The musical cue to say back, in English for the ear and Spanish for the screen. */
export function beatFeedback(r: BeatResult | null): { en: string; es: string } {
  if (!r) return { en: "I couldn't hear the beats clearly. Try it louder, right on the clicks.", es: "No oí bien los golpes. Prueba más fuerte, justo en los clics." };
  const w = r.worst ? `“${r.worst}”` : "the strong words";
  if (r.verdict === "on") return { en: `Right in the groove. ${r.score} percent on the beat.`, es: `¡En el ritmo! ${r.score}% en el golpe.` };
  if (r.verdict === "rushed") return { en: `You rushed ${w} ahead of the beat. Lean back into the groove.`, es: `Adelantaste ${w}: espera al golpe.` };
  if (r.verdict === "dragged") return { en: `${w} came in late. Land it right on the click.`, es: `${w} llegó tarde: cáelo justo en el clic.` };
  return { en: `Some strong words missed the beat, ${w} most. Squash the small words and hit the big ones.`, es: `Algunas palabras fuertes no cayeron en el golpe (sobre todo ${w}). Aprieta las pequeñas y golpea las grandes.` };
}

/**
 * Without a beat or a model: how stress-timed the line sounds. London English has big peaks on stressed words and small
 * ones between; Spanish-timed English has even peaks. The spread of the peak heights, mapped to 0–100. Null when there
 * are too few syllables to tell.
 */
export function stressContrast(levels: number[], fps = FPS): number | null {
  const p = onsets(levels, fps).map((x) => x.peak);
  if (p.length < 4) return null;
  const m = p.reduce((a, b) => a + b, 0) / p.length;
  const cv = Math.sqrt(p.reduce((a, b) => a + (b - m) ** 2, 0) / p.length) / m;
  return Math.max(0, Math.min(100, Math.round(((cv - 0.1) / 0.35) * 100)));
}
