import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { shadowGap } from "../lib/shadow";

describe("shadow mode (26 Dec, #17)", () => {
  it("leaves more time for longer lines and slower speech, capped", () => {
    expect(shadowGap("Hola")).toBeLessThan(shadowGap("Hola, ¿qué tal estás hoy por la mañana?"));
    expect(shadowGap("Hola, qué tal", 0.8)).toBeGreaterThan(shadowGap("Hola, qué tal", 1));
    expect(shadowGap("a ".repeat(100))).toBeLessThanOrEqual(15000);
  });
  it("films, podcasts and Read along all carry the switch", () => {
    for (const c of ["FilmPlayer", "PodcastPlayer", "ReadAlong"]) {
      const s = readFileSync(`components/${c}.tsx`, "utf8");
      expect(s.includes("<ShadowToggle"), c).toBe(true);
      expect(s.includes("shadowGap("), c).toBe(true);
    }
  });
});
