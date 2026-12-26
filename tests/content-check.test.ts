import { describe, expect, it } from "vitest";
import { allLines, problems } from "../scripts/check-content";

describe("one content checker (26 Dec, #43)", () => {
  it("checks thousands of learner-facing lines and finds nothing wrong", () => {
    const lines = allLines();
    expect(lines.length).toBeGreaterThan(2500);
    expect(problems(lines)).toEqual([]);
  });
  it("really catches each kind of problem", () => {
    const bad = [
      { where: "a", text: "Use the past tense here.", lang: "mixed" as const },
      { where: "b", text: "Like Duolingo, but…", lang: "mixed" as const },
      { where: "c", text: "For the AQA exam.", lang: "mixed" as const },
      { where: "d", text: "Take 400 mg twice a day.", lang: "mixed" as const },
      { where: "e", text: "Nos vemos despues, adios.", lang: "es" as const },
      { where: "f", text: "A flat white, please.", lang: "mixed" as const },
    ];
    expect(problems(bad).map((p) => p.where).sort()).toEqual(["a", "b", "c", "d", "e", "f"]);
  });
});
