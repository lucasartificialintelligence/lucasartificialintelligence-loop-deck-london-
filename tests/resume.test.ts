import { beforeEach, describe, expect, it } from "vitest";
import { lastPlace, readPlace, savePlace } from "../lib/resume";
import { readFileSync } from "node:fs";

const mem: Record<string, string> = {};
beforeEach(() => {
  for (const k of Object.keys(mem)) delete mem[k];
  (globalThis as { localStorage?: unknown }).localStorage = { getItem: (k: string) => mem[k] ?? null, setItem: (k: string, v: string) => (mem[k] = v), removeItem: (k: string) => delete mem[k] };
});

describe("resume everywhere (26 Dec, #32)", () => {
  it("remembers a place, clears it when finished, and keeps the courses apart", () => {
    savePlace("/cine/es_cine_001_perdido?c=es", 4, "Perdido");
    savePlace("/cine/en_cine_001_lost", 2, "Lost");
    expect(readPlace("/cine/es_cine_001_perdido?c=es")?.at).toBe(4);
    expect(lastPlace("es")?.label).toBe("Perdido");
    expect(lastPlace("en")?.label).toBe("Lost");
    savePlace("/cine/es_cine_001_perdido?c=es", 0, "Perdido", true);
    expect(readPlace("/cine/es_cine_001_perdido?c=es")).toBeNull();
  });
  it("films, story chapters and storybooks all save their place", () => {
    for (const c of ["FilmPlayer", "ClashChapter", "StoryBook"]) expect(readFileSync(`components/${c}.tsx`, "utf8"), c).toContain("savePlace(");
  });
});
