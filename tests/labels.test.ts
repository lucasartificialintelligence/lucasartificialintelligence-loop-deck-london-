import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { pathFor } from "../lib/profile";
import { esLesson } from "../content/spanish";

describe("labels match the lessons (spec review, 17 Dec)", () => {
  it("Module 1 orders a tea with milk, like the homepage", () => {
    const l1 = readFileSync("content/lesson-01.ts", "utf8");
    const cur = readFileSync("content/curriculum.ts", "utf8");
    expect(l1).not.toMatch(/flat white/i);
    expect(l1).toContain('title: "Can I get a tea with milk?"');
    expect(cur).toContain('title: "Can I get a tea with milk?"');
  });

  it("the Spanish start path names each lesson by what it is now", () => {
    for (const level of ["intermediate", "advanced"] as const) {
      for (const step of pathFor({ learn: "es", level, goal: "conversation" })) {
        expect(step.title).not.toMatch(/ser, estar and agreement|^Lesson \d/);
        const id = step.href.split("/").pop()!;
        if (step.href.startsWith("/spanish/")) expect(esLesson(id), step.href).toBeTruthy();
      }
    }
  });
});
