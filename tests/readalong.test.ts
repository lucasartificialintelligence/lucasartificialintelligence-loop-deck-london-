import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { READINGS, tokens, wordAtChar } from "../content/readings";

describe("read along (18 Dec)", () => {
  it("has stories at all three levels, each line in both languages, with three key words", () => {
    for (const lv of ["beginner", "intermediate", "advanced"] as const) expect(READINGS.filter((r) => r.level === lv).length, lv).toBeGreaterThanOrEqual(3);
    for (const r of READINGS) {
      expect(r.keys.length, r.id).toBe(3);
      for (const k of r.keys) expect(r.lines.some((l) => l.es.toLowerCase().includes(k.es.toLowerCase().split(" ")[0]!)), `${r.id}: ${k.es}`).toBe(true);
      for (const l of r.lines) {
        expect(l.es.trim(), r.id).toBeTruthy();
        expect(l.en.trim(), r.id).toBeTruthy();
      }
    }
    expect(new Set(READINGS.map((r) => r.id)).size).toBe(READINGS.length);
  });
  it("lights the right word from the voice's position in the line", () => {
    const line = "Hola a todos.";
    expect(tokens(line).map((t) => t.w)).toEqual(["Hola", "a", "todos."]);
    expect(wordAtChar(line, 0)).toBe(0);
    expect(wordAtChar(line, 5)).toBe(1);
    expect(wordAtChar(line, 7)).toBe(2);
  });
  it("reports words from the device voice, and the reader is linked from both homes and the menu", () => {
    expect(readFileSync("lib/audio.ts", "utf8")).toContain("o.onWord?.(e.charIndex)");
    expect(readFileSync("app/page.tsx", "utf8")).toContain('href="/leer"');
    expect(readFileSync("app/spanish/page.tsx", "utf8")).toContain('href="/leer?c=es"');
    expect(readFileSync("components/SiteHeader.tsx", "utf8")).toContain("/leer?c=es");
  });
});
