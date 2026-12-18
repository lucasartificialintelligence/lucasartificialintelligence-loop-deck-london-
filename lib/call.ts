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
