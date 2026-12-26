import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { LESSONS } from "../content/classroom";
import { planFor } from "../lib/teach";

describe("for teachers (26 Dec, #35–40)", () => {
  it("every Classroom lesson has a plan of about 40 minutes with an objective", () => {
    for (const l of LESSONS) {
      const p = planFor(l);
      expect(p.objective.length, l.id).toBeGreaterThan(20);
      expect(p.total, l.id).toBeGreaterThanOrEqual(35);
      expect(p.total, l.id).toBeLessThanOrEqual(50);
    }
  });
  it("no pupil names, no exam board names, nothing stored about pupils", () => {
    const src = ["components/BoardMode.tsx", "components/PrintSheet.tsx", "components/TeacherPlan.tsx", "lib/teach.ts", "app/teach/page.tsx", "app/schools/page.tsx"].map((f) => readFileSync(f, "utf8")).join("\n");
    expect(src).not.toMatch(/\b(AQA|Edexcel|OCR|WJEC)\b/);
    expect(readFileSync("components/BoardMode.tsx", "utf8")).not.toMatch(/localStorage|fetch\(/);
    expect(readFileSync("components/BoardMode.tsx", "utf8")).toContain("Pick a seat");
  });
  it("the school pack is clearly a draft until checked", () => expect(readFileSync("app/schools/page.tsx", "utf8")).toMatch(/needs a legal check/));
});
