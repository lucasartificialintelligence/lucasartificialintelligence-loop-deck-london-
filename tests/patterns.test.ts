import { describe, expect, it } from "vitest";
import { fold, patternsFor, search } from "../content/patterns";
import { lessonsFor } from "../content/classroom";

describe("pattern index (26 Dec, #7)", () => {
  it("folds accents and punctuation", () => expect(fold("¿Dónde ESTÁ?")).toBe("donde esta"));
  for (const c of ["en", "es"] as const) {
    it(`${c}: every Classroom lesson and film is in it, with real lines`, () => {
      const all = patternsFor(c);
      for (const l of lessonsFor(c)) expect(all.some((p) => p.href === `/classroom/${l.id}`), l.id).toBe(true);
      expect(all.filter((p) => p.kind === "film").length).toBeGreaterThanOrEqual(24);
      for (const p of all) expect(p.text.trim() && p.meaning.trim(), p.text).toBeTruthy();
    });
  }
  it("never lists the 'sounds odd' side of a lesson", () => {
    for (const c of ["en", "es"] as const)
      for (const l of lessonsFor(c).filter((x) => x.sayCols))
        l.board.forEach((col, i) => {
          if (l.sayCols!.includes(i)) return;
          for (const r of col.rows) expect(patternsFor(c).some((p) => p.href === `/classroom/${l.id}` && p.text === r.t), r.t).toBe(false);
        });
  });
  it("search ignores accents and needs every word", () => {
    const all = patternsFor("es");
    expect(search(all, "esta").length).toBeGreaterThan(0);
    expect(search(all, "zzzz qqq").length).toBe(0);
  });
});
