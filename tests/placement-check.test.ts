import { describe, expect, it } from "vitest";
import { PLACEMENT, placeFrom } from "../content/placement-check";
import { score } from "../lib/say-check";

describe("placement (26 Dec, #2)", () => {
  it("both courses: one hear and one say item at each of five stages", () => {
    for (const c of ["en", "es"] as const) for (let s = 0; s < 5; s++) expect(PLACEMENT[c].filter((x) => x.stage === s).map((x) => x.kind).sort(), `${c}${s}`).toEqual(["hear", "say"]);
  });
  it("places at the first stage not fully right", () => {
    expect(placeFrom([[false, false]]).stage).toBe(0);
    expect(placeFrom([[true, true], [true, false]]).stage).toBe(1);
    expect(placeFrom([[true, true], [true, true], [true, true], [false, false]])).toEqual({ stage: 3, level: "intermediate" });
    expect(placeFrom([[true, true], [true, true], [true, true], [true, true], [true, true]])).toEqual({ stage: 4, level: "advanced" });
  });
  it("the say check ignores accents and punctuation, and passes at 60%", () => {
    expect(score("Me duele la cabeza", "me duele la cabeza").ok).toBe(true);
    expect(score("Quiero un café, por favor", "quiero un cafe por favor").share).toBe(1);
    expect(score("Ayer fui al mercado con mi hermana", "ayer fui").ok).toBe(false);
  });
});
