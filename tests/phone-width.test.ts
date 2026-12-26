import { allCss } from "./css-all";
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

describe("phone-width pass (26 Dec, #34)", () => {
  it("no grid column is forced wider than a phone: every wide minmax shrinks to the screen", () => {
    const css = allCss();
    for (const m of css.matchAll(/minmax\((\d+)px,/g)) expect(Number(m[1]), `minmax(${m[1]}px …) can overflow a 360px phone`).toBeLessThan(200);
  });
  it("there's a small-screen block for the new pages", () => expect(allCss()).toContain("#34): the phone-width pass"));
});
