import { describe, expect, it } from "vitest";
import { pickWeekly, weekOf } from "../lib/weekly";

const now = Date.parse("2026-12-26T12:00:00Z");
describe("weekly check (26 Dec, #6)", () => {
  it("weeks start on Monday", () => expect(weekOf(now)).toBe("2026-12-21"));
  for (const c of ["en", "es"] as const) {
    it(`${c}: six lines even with nothing done, from the current stage`, () => {
      const items = pickWeekly(c, { classroom: {}, films: {}, cards: [], stage: 0 }, now);
      expect(items).toHaveLength(6);
      expect(new Set(items.map((i) => i.model)).size).toBe(6);
    });
  }
  it("still six at C1 with nothing done", () => expect(pickWeekly("en", { classroom: {}, films: {}, cards: [], stage: 4 }, now)).toHaveLength(6));
  it("puts this week's work first, and is the same all week", () => {
    const rec = { classroom: { es_medico: "2026-12-25T10:00:00Z" }, films: {}, cards: [], stage: 4 };
    const a = pickWeekly("es", rec, now);
    expect(a.slice(0, 3).every((i) => i.href === "/classroom/es_medico")).toBe(true);
    expect(pickWeekly("es", rec, now + 3600_000)).toEqual(a);
  });
});
