/** A short, stable key for one phrase in one course (30 Dec, native review): course + a hash of the text. */
export function phraseKey(course: "en" | "es", text: string): string {
  let h = 2166136261;
  for (const ch of `${course}|${text.trim()}`) {
    h ^= ch.codePointAt(0)!;
    h = Math.imul(h, 16777619) >>> 0;
  }
  return `${course}-${h.toString(36)}`;
}
