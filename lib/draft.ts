/**
 * The prompt for drafting a lesson in the studio (Phase 3): the module's outline, the format, and Lesson 1 as the worked
 * example. The draft comes back as lesson JSON, is checked like any studio save, and lands in the editor to review and
 * record; nothing is published without the author pressing Publicar.
 */
import { LESSON_01 } from "@/content/lesson-01";
import type { ModuleOutline } from "@/content/curriculum";

export const DRAFT_SYSTEM = `You write lessons for Loop Deck: London English, an audio-only course that teaches Spanish speakers natural London English with no notes.
Three voices: the Guide (bilingual coach, speaks Spanish to teach), Ana ("a", confident student, models good English), Diego ("b", makes the mistakes Spanish speakers really make, and is corrected kindly). Street simulations add "local", a Londoner.
Rules:
- Output ONLY one JSON object: a lesson in exactly the format of the example. No prose, no code fence.
- 25 to 40 segments, 15 to 20 minutes. Mix kinds: say, prompt, rhythm (stressed syllables in CAPITALS), xray (fast as a Londoner says it, slow with " – " between fused pieces), and one recall near the end.
- The Guide teaches in Spanish; every English answer a learner says is listed in answers, the clear British form first, and the London form marked "street": true where London reduces it (gonna, wanna, gotta, innit, glottal t).
- Give Spanish variants where wording differs: "rioplatense" uses vos; "andean" may use usted.
- Start from cognates and what was learned in earlier modules; build to one long sentence.
- Mistakes Diego makes must be real Spanish-speaker habits (I have 25 years, espeak, he want, the people is, silent h said, th as d).
- Tags only from: schwa, gonna, wanna, glottal-t, silent-h, e-before-s, final-s, final-consonant, th, linking, stress, dark-l, diphthong, age, cognate, tense, polite, false-friend, silent-letter, b-v, weak-form.
- On one or two prompts, add "grow": 2–3 steps that make the same sentence longer ([{"es","answers"}], each step the whole longer sentence).
- On a few prompts, add "twist": a sibling sentence ({"es","answers"}) asked instead when the phrase comes back in recall.
- Where the tune matters, add "tune": "fall" (statements), "rise" (yes/no questions), or "fall-rise" (polite requests).
- Add one or two "decode" segments: {"id","kind":"decode","fast" (as a Londoner says it, spelled as it sounds),"answers" (plain English),"es","tags"}.
- For a street simulation module, use "street" segments: {"id","kind":"street","line" (what the Londoner says),"hintEs","answers","keys" (groups of words, one from each must be said),"good","retry","think","tags"}.
- Ids: lowercase, unique, short (s01, p01, r01, x01, st01, rc1).
- British spelling. No real people, brands are fine only as generic (a café, the Tube).`;

export function draftUser(m: ModuleOutline, id: string): string {
  return [
    `Write module ${m.n}, id "${id}".`,
    `Title: ${m.title} (Spanish: ${m.titleEs}). Scene: ${m.scene}.`,
    `By the end the learner can say: ${m.canSay.join("; ")}.`,
    `London speech it trains: ${m.london.join("; ")}.`,
    `Spanish-speaker habit it fixes: ${m.habit}.`,
    m.n >= 13 ? `This is Track B (sentence architecture by ear): set "track": "grammar" and "grammarFocus". Teach the structure through contrasts and grow steps; no grammar terms in the audio.` : "",
    m.street ? "This is a STREET SIMULATION: mostly street segments in one continuous scene, with a short Guide introduction and close." : "",
    "",
    "The format, by example (Lesson 1):",
    JSON.stringify(LESSON_01),
  ]
    .filter(Boolean)
    .join("\n");
}

/** The first JSON object in a reply. */
export function jsonOf(text: string): unknown {
  const a = text.indexOf("{");
  const b = text.lastIndexOf("}");
  if (a < 0 || b <= a) return null;
  try {
    return JSON.parse(text.slice(a, b + 1));
  } catch {
    return null;
  }
}
