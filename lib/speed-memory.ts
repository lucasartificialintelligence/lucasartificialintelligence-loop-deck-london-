/**
 * Voice speed remembered per kind of lesson (1 Jan, #34): slower for pronunciation bosses, normal for the rest, or
 * whatever the learner last chose for that kind. On this device only.
 */
export const SPEED_KEY = "loopdeck.speedBy";
/** "l03" → "l", "boss-th" → "boss", "lab-reply" → "lab", "enf4" → "enf". */
export const kindOf = (lessonId: string) => lessonId.split("-")[0]!.replace(/\d+$/, "") || "l";
export function speedFor(lessonId: string): number | null {
  try {
    const v = (JSON.parse(localStorage.getItem(SPEED_KEY) || "{}") as Record<string, number>)[kindOf(lessonId)];
    return v === 0.7 || v === 0.85 || v === 1 || v === 1.15 ? v : null;
  } catch {
    return null;
  }
}
export function rememberSpeed(lessonId: string, speed: number) {
  try {
    const all = JSON.parse(localStorage.getItem(SPEED_KEY) || "{}") as Record<string, number>;
    all[kindOf(lessonId)] = speed;
    localStorage.setItem(SPEED_KEY, JSON.stringify(all));
  } catch {
    /* not kept */
  }
}
