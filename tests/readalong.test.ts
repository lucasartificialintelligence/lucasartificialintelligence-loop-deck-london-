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

describe("read it aloud (18 Dec)", () => {
  it("marks every word of the line as written, from the best reading", async () => {
    const { gradeLine, wordsToPractise } = await import("../lib/readaloud");
    const line = "El camarero me pregunta: «¿Qué te pongo?».";
    const r = gradeLine(line, ["el camarero me pregunta que te pongo"]);
    expect(r.marks.length).toBe(7);
    expect(r.marks.every((m) => m === "ok")).toBe(true);
    expect(r.score).toBe(100);
    const r2 = gradeLine(line, ["el camarero pregunta qué te pongo", "el camarero me pregunta qué te pongo"]);
    expect(r2.score).toBe(100);
    const r3 = gradeLine("Tengo un piso nuevo en el centro.", ["tengo un peso nuevo"]);
    expect(r3.marks[2]).not.toBe("ok");
    expect(r3.marks[6]).toBe("missed");
    expect(wordsToPractise(["Tengo un piso nuevo en el centro."], [r3])).toContain("centro");
    const en = gradeLine("It's small, but it gets lots of light.", ["it's small but it gets lots of light"]);
    expect(en.score).toBe(100);
  });
});

describe("read it aloud in the reader (18 Dec)", () => {
  it("is step 4 on both courses, marks words, ends with a report, and calls itself the phone's estimate", () => {
    const c = readFileSync("components/ReadAlong.tsx", "utf8");
    expect(c).toContain('"4 · Read it aloud"');
    expect(c).toContain('"4 · Léelo en voz alta"');
    expect(c).toContain("mark-${results[i]!.marks[j]}");
    expect(c).toContain("wordsToPractise(");
    expect(c).toContain("not a certificate");
    expect(c).toContain("Silence is not a score");
    expect(c).toContain("no guarda grabaciones");
    expect(c).not.toMatch(/MediaRecorder|getUserMedia\(/);
  });
});
