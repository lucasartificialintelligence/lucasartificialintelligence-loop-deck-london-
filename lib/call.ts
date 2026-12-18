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
export function callSummary(results: ("memory" | "helped" | "missed")[], ui: "en" | "es"): string {
  const m = results.filter((r) => r === "memory").length;
  const n = results.length;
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
