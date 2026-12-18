/**
 * The 1-minute call (18 Dec): a hack's scene squeezed into three lines on a "call" with a drawn character, from
 * memory. No camera, no video, nothing recorded: the character is the app's own drawn face, the voice is the device's.
 * Instead of example answers you get a starter pill (the first word or two, then "…") and finish it yourself.
 */
import type { RolePlay, RoleTurn } from "@/content/roleplays-types";

/** Three lines: the opener, the curveball, and the last line (fewer if the scene is shorter). */
export function callTurns(play: Pick<RolePlay, "turns">): RoleTurn[] {
  const t = play.turns;
  if (!t.length) return [];
  const picks = [t[0]!, t.find((x) => x.curve) ?? t[Math.floor(t.length / 2)]!, t[t.length - 1]!];
  return picks.filter((x, i) => picks.indexOf(x) === i);
}

/** The starter pill: the first word or two of the model answer, then "…". Short answers give one word. */
export function starter(answer: string): string {
  const words = answer.replace(/[.!]+$/, "").split(/\s+/).filter(Boolean);
  const n = words.length >= 4 ? 2 : 1;
  return `${words.slice(0, n).join(" ").replace(/[,;:]+$/, "")}…`;
}

/** "2 of 3 from memory" and what to do next, in the learner's language. */
export function callSummary(results: ("memory" | "helped" | "missed")[], ui: "en" | "es", of = results.length): string {
  const m = results.filter((r) => r === "memory").length;
  const n = results.length;
  // Hung up early (18 Dec): never "a perfect call" for a call that didn't finish.
  if (n < of) return ui === "es" ? `${m} de ${n} de memoria.` : `${m} of ${n} from memory.`;
  if (ui === "es") return m === n ? `${m} de ${n} de memoria. ¡Llamada perfecta!` : `${m} de ${n} de memoria. Las otras, con ayuda: repítelas en la escena.`;
  return m === n ? `${m} of ${n} from memory. A perfect call!` : `${m} of ${n} from memory. The others needed help: try them again in the scene.`;
}

/** How the last call for this hack went, kept on this phone (18 Dec): the lesson page shows it, and a return visit hides the starter pill. */
export type CallRecord = { memory: number; of: number; at: string };
const key = (id: string) => `loopdeck.call.${id}`;
export function loadCall(id: string): CallRecord | null {
  try {
    return JSON.parse(localStorage.getItem(key(id)) || "null") as CallRecord | null;
  } catch {
    return null;
  }
}
export function saveCall(id: string, r: CallRecord): void {
  try {
    const prev = loadCall(id);
    // Keep the best call, so one bad day on the bus doesn't wipe a 3/3.
    if (!prev || r.memory >= prev.memory) localStorage.setItem(key(id), JSON.stringify(r));
  } catch {
    /* private mode */
  }
}

/** A recogniser error that won't fix itself mid-call: switch to "say it, then tap" for the rest of the call. */
export const FATAL_MIC = ["not-allowed", "service-not-allowed", "audio-capture", "network", "language-not-supported"];

/** Call lengths (18 Dec): 1 minute (3 lines), 3 minutes (the whole scene, with a phone interruption), 5 minutes (the whole scene, then two related ones). */
export type CallLen = 1 | 3 | 5;
export const CALL_LENS: CallLen[] = [1, 3, 5];

/** "Oh, by the way…": the joint between two scenes in a 5-minute call. */
const BRIDGE: Record<"en" | "es", RoleTurn> = {
  es: { by: "companion", say: "Oye, otra cosa…", means: "Hey, something else…", answers: ["Dime", "¿Sí? Dime", "Cuéntame"], keys: ["dime", "cuéntame", "sí"], whisper: "Invite them to go on: «Dime.»" },
  en: { by: "companion", say: "Oh, by the way…", means: "Ah, por cierto…", answers: ["Go on", "Yeah? Go on", "What's up"], keys: ["go on", "yeah", "what's up"], whisper: "Anímale a seguir: «Go on.»" },
};
const PHONE_CUT: Record<"en" | "es", RoleTurn> = {
  es: { by: "companion", say: "¡Perdona, un segundo, que me escribe mi madre! Vale, ya. ¿Qué me decías?", means: "Sorry, one second, my mum's texting me! OK, done. What were you saying?", answers: ["Como te decía", "Bueno, a lo que iba", "Te decía que"], keys: ["decía", "iba"], whisper: "Take the floor back: «Bueno, a lo que iba…»", cutin: true },
  en: { by: "companion", say: "Sorry, one sec, my mum's texting me! OK, done. What were you saying?", means: "¡Perdona, un segundo, que me escribe mi madre! Vale, ya. ¿Qué me decías?", answers: ["As I was saying", "Anyway, where was I", "Like I was saying"], keys: ["saying", "anyway"], whisper: "Recupera la palabra: «Anyway, where was I…»", cutin: true },
};

/** The lines for a call of each length. `related`: other scenes on the same course, for the 5-minute call. */
export function callPlan(play: Pick<RolePlay, "turns" | "lang">, len: CallLen, related: Pick<RolePlay, "turns">[] = []): RoleTurn[] {
  if (len === 1) return callTurns(play);
  const whole = play.turns.length >= 3 ? [...play.turns.slice(0, 2), PHONE_CUT[play.lang], ...play.turns.slice(2)] : [...play.turns];
  if (len === 3) return whole;
  const more = related.slice(0, 2).flatMap((r) => [BRIDGE[play.lang], ...callTurns(r)]);
  return [...whole, ...more].slice(0, 13);
}

/** Two scenes to chain after this one: the next two hacks on the same course (wrapping round). */
export function relatedScenes<T extends { lang: string; hack?: string }>(play: T, all: T[]): T[] {
  const same = all.filter((r) => r.hack && r.lang === play.lang);
  const i = same.findIndex((r) => r.hack === play.hack);
  return i < 0 ? [] : [same[(i + 1) % same.length]!, same[(i + 2) % same.length]!].filter((r) => r.hack !== play.hack);
}
