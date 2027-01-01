/** The Medellín Life Pack (1 Jan): every card ends in speech; calm, factual, nothing that dates. */
import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { AREAS, COMUNA13, EAT, MOVE, PLACES, READY_FIRST, SAFETY, SECTIONS } from "@/content/medellin";

const all = JSON.stringify({ AREAS, COMUNA13, EAT, MOVE, PLACES, SAFETY });

describe("Medellín Life Pack", () => {
  it("has the seven parts asked for (directions inside getting around)", () => {
    expect(SECTIONS.map((s) => s.id)).toEqual(["eat", "areas", "c13", "move", "places", "bridge", "safety"]);
    expect(MOVE.map((g) => g.title)).toEqual(["Metro", "Metrocable", "Bus", "Taxi or ride app", "Directions"]);
  });
  it("every food and place card goes hear → say → hear fast → say", () => {
    for (const c of [...EAT, ...PLACES]) for (const k of ["hear", "say", "fast", "problem"] as const) expect(c[k][0].length, `${c.id} ${k}`).toBeGreaterThan(3);
    expect(readFileSync("components/MedellinPack.tsx", "utf8")).toContain('"4 · Say it"');
  });
  it("covers the barrios named, without rating any as dangerous", () => {
    for (const n of ["El Centro", "La Candelaria", "Envigado", "Sabaneta", "Itagüí", "Bello", "Manrique", "Aranjuez", "Castilla", "Robledo", "Belén", "Laureles", "El Poblado", "Comuna 13"]) expect(AREAS.some((a) => a.name === n), n).toBe(true);
    expect(all).not.toMatch(/dangerous area|avoid (this|the) (barrio|area)|peligros[oa]/i);
  });
  it("Comuna 13: calm and factual, guided and by day", () => {
    expect(COMUNA13.facts).toMatch(/street art.*escalators.*tours/);
    expect(COMUNA13.facts).toMatch(/guide/);
    expect(SAFETY.notes.join(" ")).toMatch(/Ask a local/);
  });
  it("no prices, times or vulgar words; teaches «más despacio» first", () => {
    expect(all).not.toMatch(/\d+\s?(mil|pesos|COP|\$)|\d{1,2}:\d{2}/i);
    expect(all).not.toMatch(/boludo|pendejo|coño|\bcoger\b|\bcojo\b|cabrón|verga|chimba|gonorrea/i);
    expect(READY_FIRST.map((r) => r.title)).toEqual(["Foundation", "Repair phrases", "Real speech", "Café and tinto", "Directions"]);
    for (const r of READY_FIRST) expect(existsSync(`app${r.href.split("?")[0]}/page.tsx`) || r.href.startsWith("/spanish/"), r.href).toBe(true);
  });
  it("is a pilot, linked from the Paisa pack", () => {
    expect(readFileSync("app/medellin/page.tsx", "utf8")).toContain("index: false");
    expect(readFileSync("components/CountryPack.tsx", "utf8")).toContain('href="/medellin"');
  });
});
