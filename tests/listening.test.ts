import { describe, expect, it } from "vitest";
import { listenLines, SPEEDS, ACCENTS } from "../lib/listen-lines";
import { MIXUPS } from "../content/mixups";

describe("listening room and sound mix-ups (26 Dec, #11, #14, #15)", () => {
  it("both courses have plenty of film lines, each with a gap", () => {
    for (const c of ["en", "es"] as const) {
      const ls = listenLines(c);
      expect(ls.length, c).toBeGreaterThan(40);
      for (const l of ls) expect(l.gaps.length).toBeGreaterThan(0);
    }
  });
  it("three speeds, five Spanish accents", () => {
    expect(SPEEDS.map((s) => s.rate)).toEqual([0.8, 1, 1.2]);
    expect(ACCENTS).toHaveLength(5);
  });
  it("both courses have eight mix-up pairs, each with a tip; at least six for the ear game", () => {
    for (const c of ["en", "es"] as const) {
      expect(MIXUPS[c]).toHaveLength(8);
      for (const m of MIXUPS[c]) expect(m.tip.length, m.id).toBeGreaterThan(40);
      expect(MIXUPS[c].filter((m) => !m.same).length).toBeGreaterThanOrEqual(6);
    }
  });
});
