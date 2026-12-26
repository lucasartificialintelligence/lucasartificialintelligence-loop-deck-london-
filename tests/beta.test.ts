import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { betaOn } from "../components/BetaFeedback";

describe("small beta (26 Dec, #50)", () => {
  it("the form is off until the owner starts the beta", () => {
    expect(betaOn(undefined)).toBe(false);
    expect(betaOn("on")).toBe(true);
  });
  it("asks for no name or email, and sends only what's typed", () => {
    const s = readFileSync("components/BetaFeedback.tsx", "utf8");
    expect(s).not.toMatch(/type="email"|name="email"|placeholder="[^"]*email/i);
    expect(s).toContain('lessonId: "beta"');
  });
});
