import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { whereIs, levelLabel, LEVEL_ORDER } from "../lib/where";
import { pathFor } from "../lib/profile";

describe("where am I (19 Dec)", () => {
  it("finds the level and step of a page on a path, preferring the saved level", () => {
    const steps = pathFor({ learn: "es", level: "intermediate", goal: "conversation" });
    const h = whereIs(steps[1]!.href, { learn: "es", level: "intermediate", goal: "conversation" });
    expect(h).toMatchObject({ learn: "es", level: "intermediate", index: 1, total: steps.length });
    // With no saved profile it still finds it.
    expect(whereIs(steps[1]!.href, null)?.level).toBeTruthy();
    expect(whereIs("/not-a-step", null)).toBeNull();
  });
  it("every level of both courses has steps, and each step finds its own level", () => {
    for (const learn of ["en", "es"] as const)
      for (const level of LEVEL_ORDER) {
        const steps = pathFor({ learn, level, goal: "conversation" });
        expect(steps.length, `${learn} ${level}`).toBeGreaterThan(0);
        const h = whereIs(steps[0]!.href, { learn, level, goal: "conversation" });
        expect(h?.level, `${learn} ${level}`).toBe(level);
      }
  });
  it("labels: icon, name and CEFR in the reader's language", () => {
    expect(levelLabel("intermediate", "en")).toBe("📚 Intermediate · B1–B2");
    expect(levelLabel("advanced", "es")).toBe("⭐ Avanzado · C1–C2");
  });
  it("Your path has the level tabs; every page has the strip under the menu", () => {
    expect(readFileSync("app/start/page.tsx", "utf8")).toContain("<LevelTabs learn={learn} level={level} goal={goal}");
    expect(readFileSync("app/layout.tsx", "utf8")).toContain("<WhereAmI />");
  });
});
