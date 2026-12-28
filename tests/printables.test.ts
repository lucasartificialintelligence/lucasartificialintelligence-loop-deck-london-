import { describe, expect, it } from "vitest";
import { HOW, PRINTABLES, courseOfPrintable, printableById } from "@/content/printables";
import { wrap } from "@/components/MakeSheet";
import { spanishTrack } from "@/lib/track";

describe("cut and make", () => {
  it("every activity in both courses, same kinds in the same order (parity)", () => {
    expect(PRINTABLES.es.map((p) => p.kind)).toEqual(PRINTABLES.en.map((p) => p.kind));
    for (const p of [...PRINTABLES.es, ...PRINTABLES.en]) {
      expect(printableById(p.id)).toBe(p);
      expect(courseOfPrintable(p.id)).toBe(p.id.startsWith("es-") ? "es" : "en");
      expect(HOW[p.kind].play.length).toBeGreaterThan(0);
    }
  });
  it("pieces have the right counts to build", () => {
    for (const p of [...PRINTABLES.es, ...PRINTABLES.en]) {
      if (p.kind === "cube") expect(p.faces).toHaveLength(6);
      if (p.kind === "spinner") expect(p.items).toHaveLength(8);
      if (p.kind === "slider") expect(p.items.length).toBeLessThanOrEqual(7);
      if (p.kind === "dominoes") expect(p.pairs).toHaveLength(8);
      if (p.kind === "tents") expect(p.cards).toHaveLength(4);
      if (p.kind === "sort") {
        expect(p.cards).toHaveLength(12);
        expect(p.cards.filter((c) => c[1] === 0)).toHaveLength(6);
      }
    }
  });
  it("text fits: no line longer than its box allows", () => {
    expect(wrap("¿Qué haces los fines de semana?", 14).every((l) => l.length <= 14)).toBe(true);
    for (const p of [...PRINTABLES.es, ...PRINTABLES.en]) if (p.kind === "cube") for (const f of p.faces) expect(wrap(f, 14).length, f).toBeLessThanOrEqual(4);
  });
  it("never shows the drink that must not appear as text", () => {
    const all = JSON.stringify(PRINTABLES).toLowerCase();
    expect(all).not.toContain("flat white");
  });
  it("Spanish-course pieces open in the Spanish course", () => {
    for (const p of PRINTABLES.es) expect(spanishTrack(`/make/${p.id}`, null, null)).toBe(true);
    for (const p of PRINTABLES.en) expect(spanishTrack(`/make/${p.id}`, null, null)).toBe(false);
  });
});
