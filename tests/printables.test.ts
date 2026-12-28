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
    for (const p of [...PRINTABLES.es, ...PRINTABLES.en]) if (p.kind === "cube") for (const [f] of p.faces) expect(wrap(f, 14).length, f).toBeLessThanOrEqual(4);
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

describe("cut and make, round two", () => {
  it("every sort card has a reason, and ser/estar cards suit anyone (o/a)", () => {
    for (const p of [...PRINTABLES.es, ...PRINTABLES.en]) if (p.kind === "sort") for (const c of p.cards) expect(c[2].length, c[0]).toBeGreaterThan(3);
    const se = PRINTABLES.es.find((p) => p.kind === "sort")!;
    if (se.kind !== "sort") throw new Error();
    for (const w of ["cansado/a", "profesor/a", "contento/a"]) expect(se.cards.map((c) => c[0])).toContain(w);
    expect(se.both?.map((b) => b.word)).toEqual(["listo/a", "aburrido/a", "rico/a"]);
  });
  it("the English course's reasons read in Spanish", () => {
    const md = PRINTABLES.en.find((p) => p.kind === "sort")!;
    if (md.kind !== "sort") throw new Error();
    expect(md.cards.some((c) => /tarea|creas|expresión/.test(c[2]))).toBe(true);
  });
});

describe("cut and make, round three: a speaking loop", async () => {
  const { checkLine } = await import("@/components/MakePlay");
  const { RULES } = await import("@/content/printables");
  it("every piece has an outcome and one sound; every cube face a follow-up; every role a goal", () => {
    for (const p of [...PRINTABLES.es, ...PRINTABLES.en]) {
      expect(p.canNow.length).toBeGreaterThan(5);
      expect(p.sound.length).toBeGreaterThan(5);
      if (p.kind === "cube") for (const [, f] of p.faces) expect(f.length).toBeGreaterThan(1);
      if (p.kind === "tents") for (const c of p.cards) expect(c.goal).toMatch(/Done when|Lo has hecho/);
      if (p.kind === "spinner") expect(p.script.length).toBeGreaterThanOrEqual(3);
      if (p.kind === "slider") expect(p.map.places).toHaveLength(6);
    }
    expect(RULES.en).toMatch(/full sentence/);
  });
  it("the on-screen check: the phone's estimate and one thing to improve", () => {
    expect(checkLine("es", "Un café, por favor.", ["un café por favor"]).score).toBeGreaterThanOrEqual(85);
    const miss = checkLine("es", "Son las tres.", ["las tres"]);
    expect(miss.score).toBeLessThan(85);
    expect(miss.tip).toMatch(/son/);
    expect(checkLine("en", "Could I have a coffee, please?", ["could i have a coffee please"]).score).toBe(100);
    expect(checkLine("en", "Could I have a coffee, please?", ["a coffee"]).tip).toMatch(/No se oyó/);
  });
});
