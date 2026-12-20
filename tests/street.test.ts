import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { STREET } from "../content/street";

describe("La Calle / the street (20 Dec)", () => {
  const src = readFileSync("components/Street.tsx", "utf8");
  it("the bubbles bounce on an inner group, so they stay over the characters", () => {
    expect(src).not.toMatch(/className=\{`bubble[^`]*`\} transform=/);
    expect(src).toMatch(/<g transform=\{`translate\(\$\{p\.x \+ 18\} 236\)`\}>\s*\n\s*<g className=\{`bubble/);
  });
  it("says what to do next, the stamps walk you there, and you're labelled", () => {
    expect(src).toContain("street-next");
    expect(src).toContain("onClick={() => goTalk(p)}");
    expect(src).toContain("{t.you}");
  });
  it("twelve stops on each course, in order along the street, far enough apart; nothing recorded or sent", () => {
    for (const c of ["es", "en"] as const) {
      const xs = STREET[c].places.map((p) => p.x);
      expect(xs.length).toBe(12);
      for (let i = 1; i < xs.length; i++) expect(xs[i]! - xs[i - 1]!, `${c} ${i}`).toBeGreaterThan(240);
      expect(Math.max(...xs)).toBeLessThan(4720 - 150);
    }
    expect(STREET.es.places.map((p) => p.name)).toEqual(expect.arrayContaining(["Farmacia", "Panadería", "Hotel", "Tienda de ropa", "Banco", "Peluquería", "Heladería", "Turismo", "Centro de salud"]));
    // The chemist and the health centre give no doses: the leaflet, and a doctor if it doesn't get better.
    const said = JSON.stringify([STREET.es.places, STREET.en.places].flat().filter((p) => ["pharmacy", "clinic"].includes(p.id)).map((p) => [p.play.turns.map((t) => t.say), p.play.bye]));
    expect(said).not.toMatch(/\d+\s*(mg|ml)|cada \d|every \d|cada ocho|every eight/i);
    expect(said).toMatch(/prospecto/);
    expect(said).toMatch(/leaflet/);
    expect(src).not.toMatch(/fetch\(|MediaRecorder/);
  });
});
