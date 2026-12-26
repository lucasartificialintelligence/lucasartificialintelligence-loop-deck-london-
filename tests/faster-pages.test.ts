import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { execSync } from "node:child_process";

describe("faster pages (26 Dec, #44)", () => {
  it("the sheet every page loads stays under 215 KB; feature styles live in their own files", () => {
    expect(statSync("app/globals.css").size).toBeLessThan(215_000);
    expect(readdirSync("styles").filter((f) => f.startsWith("feat-")).length).toBeGreaterThanOrEqual(15);
  });
  it("every feature sheet is imported by at least one component", () => {
    for (const f of readdirSync("styles").filter((x) => x.startsWith("feat-"))) {
      const users = execSync(`grep -rl "styles/${f}" components app || true`).toString().trim();
      expect(users.length, f).toBeGreaterThan(0);
    }
  });
});
