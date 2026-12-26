import { describe, expect, it } from "vitest";
import { INTROS } from "../content/advanced-intros";
import { ALL_STEPS } from "../content/advanced-module";

describe("advanced intros (26 Dec, #10)", () => {
  it("every skill has a one-minute intro in both languages", () => {
    for (const s of ALL_STEPS)
      for (const ui of ["en", "es"] as const) {
        const w = INTROS[s.href]?.[ui]?.split(/\s+/).length ?? 0;
        expect(w, `${s.href} ${ui}`).toBeGreaterThanOrEqual(70);
        expect(w, `${s.href} ${ui}`).toBeLessThanOrEqual(150);
      }
  });
  it("no grammar terms and no exam boards", () => {
    const all = Object.values(INTROS).flatMap((x) => [x.en, x.es]).join(" ");
    expect(/\b(verb|subjunctive|tense|noun|adjective|verbo|subjuntivo|sustantivo|adjetivo|AQA|Edexcel|OCR|WJEC)\b/i.test(all)).toBe(false);
  });
});
