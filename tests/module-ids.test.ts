import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { idRows, idTable } from "../scripts/gen-ids";

describe("canonical module IDs (26 Dec, late)", () => {
  it("no ID repeats on a course", () => {
    for (const c of ["en", "es"] as const) {
      const ids = idRows().filter((r) => r.course === c).map((r) => r.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });
  it("docs/MODULE-IDS.md matches the code (run npx tsx scripts/gen-ids.ts > docs/MODULE-IDS.md)", () => {
    expect(readFileSync("docs/MODULE-IDS.md", "utf8")).toBe(idTable());
  });
});
