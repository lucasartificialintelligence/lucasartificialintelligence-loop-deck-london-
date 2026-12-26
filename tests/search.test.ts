import { describe, expect, it } from "vitest";
import { buildIndex, searchAll } from "../lib/search-index";

describe("search (26 Dec, #31)", () => {
  it("finds a phrase in lessons, stories and films, ignoring accents", () => {
    const es = buildIndex("es");
    const hits = searchAll(es, "me duele");
    expect(hits.some((h) => h.kind === "class")).toBe(true);
    expect(hits.some((h) => h.kind === "story")).toBe(true);
    expect(searchAll(es, "estacion").length).toBeGreaterThan(0);
  });
  it("English course too, and nothing for nonsense", () => {
    const en = buildIndex("en");
    expect(searchAll(en, "I'm afraid").some((h) => h.kind === "film")).toBe(true);
    expect(searchAll(en, "zzqx")).toHaveLength(0);
  });
});
