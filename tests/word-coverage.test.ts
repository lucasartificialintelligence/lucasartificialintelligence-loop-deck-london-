import { describe, expect, it } from "vitest";
import { coverage } from "../scripts/word-coverage";

describe("the most common 1,000 words (26 Dec, #26)", () => {
  it("both courses are measured, and coverage never slips below today's level", () => {
    const es = coverage("es");
    const en = coverage("en");
    expect(es.covered).toBeGreaterThanOrEqual(500);
    expect(en.covered).toBeGreaterThanOrEqual(650);
    expect(es.missing[0]!.rank).toBeGreaterThan(0);
  });
});
