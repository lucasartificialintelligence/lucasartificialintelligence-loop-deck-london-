import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";

describe("print rules (27 Dec): no sheet blanks other pages when they're printed", () => {
  it("every 'hide everything' print rule is limited to the page that has its sheet", () => {
    const files = ["app/globals.css", ...readdirSync("styles").map((f) => `styles/${f}`)];
    for (const f of files) {
      const css = readFileSync(f, "utf8");
      expect(css, f).not.toMatch(/(^|[{};\s])body \*\s*\{\s*visibility:\s*hidden/);
    }
  });
});
