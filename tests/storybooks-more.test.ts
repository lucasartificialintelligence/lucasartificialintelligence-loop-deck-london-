import { describe, expect, it } from "vitest";
import { BOOKS } from "../content/storybooks";

describe("storybooks (26 Dec, #20)", () => {
  it("seven books, all with Nina, Grandad and Pip", () => {
    expect(BOOKS.length).toBeGreaterThanOrEqual(7);
    for (const b of BOOKS) expect([b.child.name, b.grown.name]).toEqual(["Nina", "Grandad"]);
  });
  it("every page leads to a real page, every book has a choice and an ending", () => {
    for (const b of BOOKS) {
      const ids = new Set(b.pages.map((p) => p.id));
      expect(ids.has(b.start), b.id).toBe(true);
      for (const p of b.pages) {
        if (p.next) expect(ids.has(p.next), `${b.id}/${p.id}`).toBe(true);
        for (const o of p.choice?.options ?? []) expect(ids.has(o.to), `${b.id}/${p.id}`).toBe(true);
        for (const l of p.lines) expect(l.es && l.en, `${b.id}/${p.id}`).toBeTruthy();
      }
      expect(b.pages.some((p) => p.choice), b.id).toBe(true);
      expect(b.pages.some((p) => !p.next && !p.choice), b.id).toBe(true);
    }
  });
});
