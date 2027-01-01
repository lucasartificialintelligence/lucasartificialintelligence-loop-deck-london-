/**
 * Scoring a spoken answer on the device: no paid API, and Loop Deck uploads no audio (the browser's own speech recognition may process it to return text). What it can measure honestly:
 *
 *   completeness  how many of the target's words were said
 *   accuracy      how closely the words heard match the closest accepted answer (word by word, near misses part-credit)
 *   flow          pace and pauses: words a second against a natural range, and how many long gaps
 *   rhythm        when the model's recording exists, how closely the loudness shape of the learner's take follows it
 *
 * Plus rule checks for the habits Spanish speakers bring (the transcript shows some of them: "I have 25 years", a
 * missing third-person -s, "espeak"), and a London flow bonus when the street form ("gonna") is used where it's accepted.
 * A real phoneme score needs a pronunciation API (lib/speechace.ts, off until a key is set): this says so on screen.
 */
import type { Attempt, PromptSegment, Tag } from "./types";
import { canonical } from "./normalize";

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9' ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
/** Words for comparing: normalised (lib/normalize.ts), so I'm = I am, gonna = going to, 25 = twenty five. */
export const words = (s: string) => canonical(s).split(" ").filter(Boolean);
/** The words as heard, only tidied: for deciding whether the London form was really used. */
export const rawWords = (s: string) => norm(s).split(" ").filter(Boolean);

/** Edit distance between two words, for near misses ("coffe" for "coffee"). */
function lev(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...new Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0]![j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i]![j] = Math.min(d[i - 1]![j]! + 1, d[i]![j - 1]! + 1, d[i - 1]![j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length]![b.length]!;
}

/** Align the target's words with what was heard: each target word ok, near or missed. */
export function align(target: string, heard: string, tok: (s: string) => string[] = words): { word: string; status: "ok" | "near" | "missed" }[] {
  const t = tok(target);
  const h = tok(heard);
  let j = 0;
  return t.map((w) => {
    for (let k = j; k < Math.min(h.length, j + 3); k++) {
      const x = h[k]!;
      if (x === w) {
        j = k + 1;
        return { word: w, status: "ok" as const };
      }
      if (w.length > 3 && lev(x, w) <= Math.max(1, Math.floor(w.length / 4))) {
        j = k + 1;
        return { word: w, status: "near" as const };
      }
    }
    return { word: w, status: "missed" as const };
  });
}

const pct = (x: number) => Math.max(0, Math.min(100, Math.round(x)));
/** The shown estimate: at most 95, and at most 45 unless the words matched. */
export const honestCap = (n: number, matched: boolean) => Math.min(matched ? 95 : 45, Math.max(0, Math.round(n)));
/** What the phone's estimate means, in words (1 Jan): recognised, close, not recognised, or no scoring here. */
export function verdict(n: number | null, ui: "en" | "es"): { key: "recognised" | "close" | "not" | "off"; label: string } {
  if (n === null) return { key: "off", label: ui === "en" ? "Scoring unavailable on this phone" : "Sin puntuación en este móvil" };
  if (n >= 70) return { key: "recognised", label: ui === "en" ? "Recognised" : "Reconocida" };
  if (n >= 25) return { key: "close", label: ui === "en" ? "Close" : "Casi" };
  return { key: "not", label: ui === "en" ? "Not recognised" : "No reconocida" };
}

/** The habits a transcript can show. Each comes with the one thing to say about it. */
export function interference(heard: string, prompt?: Pick<PromptSegment, "tags">): { tag: Tag; note: string }[] {
  const h = ` ${norm(heard)} `;
  const out: { tag: Tag; note: string }[] = [];
  if (/\b(i|you|we|they|he|she) (have|has) (\d+|twenty|thirty|forty|fifty|sixty|eighteen|nineteen|seventeen|sixteen)( \w+)? years\b/.test(h)) out.push({ tag: "age", note: "In English you ARE your age: “I'm 25”, not “I have 25 years”." });
  // Speech recognition often tidies this away, so it is caught only when it shows ("espeak", "estudy").
  if (/\bes(peak|tudy|top|tation|chool|treet|pecial)\b/.test(h)) out.push({ tag: "e-before-s", note: "No “e” before s: say “speak”, not “espeak”. Start straight on the s." });
  if (/\b(he|she|it) (want|need|go|like|have|work|live)\b/.test(h)) out.push({ tag: "final-s", note: "He/she/it adds -s: “she wants”, “he goes”, “it works”." });
  if (prompt?.tags.includes("gonna") && /\bgoing to\b/.test(h)) out.push({ tag: "gonna", note: "Correct! Next time try the London way: “gonna”." });
  if (prompt?.tags.includes("wanna") && /\bwant to\b/.test(h)) out.push({ tag: "wanna", note: "Correct! Londoners say “wanna” here." });
  return out;
}

/** Flow from timing: a natural pace is roughly 2 to 4 words a second; each long gap costs a little. */
export function flowScore(o: { ms: number; wordCount: number; pauses: number; speed?: number }): number {
  if (!o.wordCount || o.ms <= 0) return 0;
  // The natural band scales with the player's speed: slower practice, slower target (0.85× → 1.7–3.8 words a second).
  const wps = o.wordCount / (o.ms / 1000) / (o.speed || 1);
  const pace = wps < 1 ? wps * 60 : wps < 2 ? 60 + (wps - 1) * 40 : wps <= 4.5 ? 100 : Math.max(60, 100 - (wps - 4.5) * 20);
  return pct(pace - o.pauses * 8);
}

/**
 * How closely two loudness envelopes follow each other (each a list of 0..1 levels at a fixed rate): both stretched to the
 * same length, then correlated. Stress-timed speech has big peaks on the stressed words; even, syllable-timed speech
 * has flat ones, and scores lower against a London model.
 */
export function envelopeMatch(model: number[], take: number[]): number | null {
  if (model.length < 8 || take.length < 8) return null;
  const n = 64;
  const stretch = (a: number[]) => Array.from({ length: n }, (_, i) => a[Math.min(a.length - 1, Math.floor((i * a.length) / n))]!);
  const x = stretch(model), y = stretch(take);
  const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;
  const mx = mean(x), my = mean(y);
  let num = 0, dx = 0, dy = 0;
  for (let i = 0; i < n; i++) {
    num += (x[i]! - mx) * (y[i]! - my);
    dx += (x[i]! - mx) ** 2;
    dy += (y[i]! - my) ** 2;
  }
  if (!dx || !dy) return 0;
  return pct(((num / Math.sqrt(dx * dy) + 1) / 2) * 100);
}

/** The loudness envelope of a recording, 50 levels a second, from its samples. Pauses are runs below a floor. */
export function envelopeOf(samples: Float32Array, rate: number): { env: number[]; pauses: number; voicedMs: number } {
  const hop = Math.max(1, Math.floor(rate / 50));
  const env: number[] = [];
  for (let i = 0; i + hop <= samples.length; i += hop) {
    let s = 0;
    for (let k = i; k < i + hop; k++) s += samples[k]! * samples[k]!;
    env.push(Math.sqrt(s / hop));
  }
  const peak = Math.max(1e-6, ...env);
  const norm1 = env.map((v) => v / peak);
  // Trim the silence either side, count gaps of 350 ms or more inside.
  let a = 0, b = norm1.length - 1;
  while (a < b && norm1[a]! < 0.08) a++;
  while (b > a && norm1[b]! < 0.08) b--;
  const inner = norm1.slice(a, b + 1);
  let pauses = 0, run = 0;
  for (const v of inner) {
    if (v < 0.06) run++;
    else {
      if (run >= 18) pauses++;
      run = 0;
    }
  }
  return { env: inner, pauses, voicedMs: inner.length * 20 };
}

/**
 * Buying time out loud is a real London skill, not a mistake: "let me think", "hold on, how do you say…", "the thing
 * is…". A staller at the start is set aside before scoring (and noticed, for the feedback).
 */
const STALLERS = ["let me think", "let me see", "hold on how do you say", "hang on how do you say", "how do you say", "hold on", "hang on", "what i mean is", "the thing is", "you know", "um", "erm", "er", "uh", "eh", "ah", "mm", "hmm", "well", "so"];
export function stripStaller(heard: string): { rest: string; staller: string | null } {
  let w = words(heard).join(" ");
  let found: string | null = null;
  for (let pass = 0; pass < 3; pass++) {
    const hit = STALLERS.find((x) => w === x || w.startsWith(`${x} `));
    if (!hit) break;
    found = found ? `${found}, ${hit}` : hit;
    w = w.slice(hit.length).trim();
  }
  return { rest: w, staller: found && w ? found : null };
}

/** One attempt, scored against every accepted answer; the closest one counts (with or without a staller in front). */
export function scoreAttempt(o: { lessonId: string; prompt: PromptSegment; heard: string; ms: number; pauses: number; rhythm: number | null; speed?: number }): Attempt {
  // How closely the raw words match (London form vs full form), for the tie-break and the London bonus.
  const rawAcc = (t: string) => {
    const al = align(t, o.heard, rawWords);
    return (al.filter((x) => x.status === "ok").length / Math.max(1, al.length)) * 100;
  };
  const st = stripStaller(o.heard);
  const heards = st.staller ? [o.heard, st.rest] : [o.heard];
  const best = o.prompt.answers
    .flatMap((a) => heards.map((h) => ({ a, h })))
    .map(({ a, h }) => {
      const al = align(a.text, h);
      const ok = al.filter((x) => x.status === "ok").length;
      const near = al.filter((x) => x.status === "near").length;
      return { a, h, al, acc: ((ok + near * 0.5) / Math.max(1, al.length)) * 100, comp: ((ok + near) / Math.max(1, al.length)) * 100 };
    })
    .sort((x, y) => y.acc - x.acc || rawAcc(y.a.text) - rawAcc(x.a.text))[0]!;
  const usedStaller = st.staller && best.h === st.rest ? st.staller : null;
  const wc = words(o.heard).length;
  // Fluency only counts when some of the answer was said: fast nonsense isn't fluent (17 Dec: 0% words, 100% fluency).
  const flow = best.comp === 0 ? 0 : flowScore({ ms: o.ms, wordCount: wc, pauses: o.pauses, speed: o.speed });
  // The London bonus: only when the raw words match a London answer better than any clear one ("going to" ≠ "gonna").
  const clearBest = Math.max(0, ...o.prompt.answers.filter((a) => !a.street).map((a) => rawAcc(a.text)));
  const street = best.acc >= 70 && o.prompt.answers.some((a) => a.street && rawAcc(a.text) >= 70 && rawAcc(a.text) > clearBest);
  const parts = [best.acc, best.comp, flow, ...(o.rhythm !== null ? [o.rhythm] : [])];
  // 1 Jan (review, #5 scoring honesty): the phone's estimate never shows 100%; a match sits at 70–95; when the words
  // didn't match (a near miss, e.g. "ship" for "sheep") the estimate is capped at 45, however fluent it sounded.
  const raw = pct(parts.reduce((s, v) => s + v, 0) / parts.length + (street ? 5 : 0));
  const overall = honestCap(raw, best.acc >= 70);
  return {
    lessonId: o.lessonId,
    segmentId: o.prompt.id,
    at: new Date().toISOString(),
    target: best.a.text,
    heard: o.heard,
    matched: best.acc >= 50 ? best.a.text : null,
    street,
    scores: { accuracy: pct(best.acc), completeness: pct(best.comp), flow, rhythm: o.rhythm, overall },
    timing: { ms: Math.round(o.ms), wordsPerSec: o.ms ? Math.round((wc / (o.ms / 1000)) * 10) / 10 : 0, pauses: o.pauses },
    flags: interference(o.heard, o.prompt),
    words: best.al,
    engine: "device",
    ...(usedStaller ? { staller: usedStaller } : {}),
  };
}

/** The one thing to say back, out loud, in the learner's earphones. */
export function spokenFeedback(a: Attempt): { en: string; es: string } {
  const missed = a.words.find((w) => w.status === "missed")?.word;
  const flag = a.flags[0];
  const headline = a.scores.overall >= 85 ? "Brilliant" : a.scores.overall >= 65 ? "Nice one" : "Good try";
  const tip = flag ? flag.note : missed ? `Listen again for “${missed}”.` : a.staller && a.scores.overall >= 65 ? `Nice: “${a.staller}” buys you time, just like a Londoner.` : a.street ? "Proper London. Well done." : "Now try it a bit faster, linked together.";
  return { en: `${headline}. ${a.scores.overall} percent. ${tip}`, es: `${a.scores.overall} por ciento.` };
}

/** The sounds dragging the scores down: each attempt's tags, weighted by how far below 75 it scored. */
export function weakestSounds(attempts: (Attempt & { tags?: Tag[] })[], top = 3): { tag: Tag; weight: number }[] {
  const w = new Map<Tag, number>();
  for (const a of attempts) {
    const gap = Math.max(0, 75 - a.scores.overall);
    for (const t of [...(a.tags || []), ...a.flags.map((f) => f.tag)]) w.set(t, (w.get(t) || 0) + gap + (a.flags.some((f) => f.tag === t) ? 10 : 0));
  }
  return [...w.entries()]
    .filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, top)
    .map(([tag, weight]) => ({ tag, weight }));
}

/** A street answer: does it carry the key words (one from each group)? */
export function hasKeys(heard: string, keys: string[][]): boolean {
  const h = ` ${words(heard).join(" ")} `;
  return keys.every((group) => group.some((k) => h.includes(` ${words(k).join(" ")} `)));
}

/** What a learner's own grade counts as, where the browser can't hear the words. */
export const SELF_GRADE = { nailed: 90, almost: 70, again: 40 } as const;

/** Spot the trap: which of two near-identical lines is what was said? Null when it's too close to call. */
export function closer(heard: string, a: string, b: string): "a" | "b" | null {
  const sc = (t: string) => {
    const al = align(t, heard);
    return al.reduce((s, x) => s + (x.status === "ok" ? 1 : x.status === "near" ? 0.4 : 0), 0) / Math.max(1, al.length);
  };
  const x = sc(a);
  const y = sc(b);
  if (Math.abs(x - y) < 0.05) return null;
  return x > y ? "a" : "b";
}
