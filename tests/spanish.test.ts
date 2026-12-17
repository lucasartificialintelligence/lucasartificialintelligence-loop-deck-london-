import { describe, expect, it } from "vitest";
import { ES_ALL as ES_LESSONS, esLesson } from "../content/spanish";
import { DIRECTIONS, gradeEs, normEs, numberEs, trapsEs, type EsPrompt } from "../lib/spanish";

const prompt = (lessonId: string, id: string) => esLesson(lessonId)!.segments.find((s) => s.id === id) as EsPrompt;

describe("the English → Spanish track", () => {
  it("has both directions, each with its own home", () => {
    expect(DIRECTIONS.es_to_en.home).toBe("/");
    expect(DIRECTIONS.en_to_es.home).toBe("/spanish");
    expect(DIRECTIONS.en_to_es.uiLang).toBe("en");
  });
  it("compares Spanish without accents, punctuation or digits", () => {
    expect(normEs("¿Dónde está la estación?")).toBe("donde esta la estacion");
    expect(normEs("Tengo 28 años")).toBe("tengo veintiocho anos");
    expect(numberEs(45)).toBe("cuarenta y cinco");
  });
  it("scores a right answer high, from any of the recogniser's readings", () => {
    const p = prompt("es01", "p06");
    expect(gradeEs(p, ["donde esta la estacion"]).score).toBe(100);
    expect(gradeEs(p, ["donde es la", "dónde está la estación"]).score).toBe(100);
    expect(gradeEs(p, [""]).score).toBe(0);
  });
  it("names the classic false friends, and not when the word is right", () => {
    expect(gradeEs(prompt("es03", "p01"), ["estoy embarazada voy tarde"]).traps[0]?.tag).toBe("false-friend");
    expect(gradeEs(prompt("es03", "p02"), ["actualmente llevo seis meses aquí"]).traps[0]?.tag).toBe("false-friend");
    expect(gradeEs(prompt("es03", "p03"), ["actualmente trabajo en una biblioteca"]).traps).toEqual([]);
    expect(gradeEs(prompt("es03", "p06"), ["estoy constipado"]).traps).toEqual([]);
  });
  it("catches ser for estar, and estar for ser", () => {
    expect(gradeEs(prompt("es01", "p06"), ["dónde es la estación"]).traps.map((t) => t.tag)).toContain("ser-estar");
    expect(gradeEs(prompt("es02", "p02"), ["la cocina está pequeña"]).traps.map((t) => t.tag)).toContain("ser-estar");
  });
  it("catches agreement, age and hay", () => {
    expect(gradeEs(prompt("es02", "p02"), ["la cocina es pequeño"]).traps.map((t) => t.tag)).toContain("gender");
    expect(gradeEs(prompt("es02", "p03"), ["estoy cansada"]).traps).toEqual([]);
    expect(gradeEs(prompt("es01", "p07"), ["soy veintiocho"]).traps.map((t) => t.tag)).toContain("age");
    expect(gradeEs(prompt("es02", "p07"), ["está un supermercado cerca"]).traps.map((t) => t.tag)).toContain("hay");
  });
  it("every lesson has prompts with answers, and unique ids", () => {
    const ids = new Set<string>();
    for (const l of ES_LESSONS) {
      expect(ids.has(l.id)).toBe(false);
      ids.add(l.id);
      const ps = l.segments.filter((s): s is EsPrompt => s.kind === "prompt");
      expect(ps.length).toBeGreaterThanOrEqual(7);
      for (const p of ps) expect(p.answers.length, p.id).toBeGreaterThan(0);
      expect(new Set(l.segments.map((s) => s.id)).size).toBe(l.segments.length);
    }
    expect(trapsEs(prompt("es01", "p01"), "hola un cafe con leche por favor", "Hola, un café con leche, por favor")).toEqual([]);
  });
});
