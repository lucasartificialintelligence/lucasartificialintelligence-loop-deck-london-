/**
 * Why not that one? (26 Dec, #8): after a wrong pick, say which option was chosen and point to the reason, in one line,
 * in the learner's own language. Jargon-free.
 */
export function whyNot(picked: string, ui: "en" | "es", reason?: string): string {
  const p = picked.replace(/[«»]/g, "").trim();
  const head = ui === "es" ? `No es «${p}»` : `Not «${p}»`;
  return reason ? `${head}: ${reason}` : `${head}.`;
}
