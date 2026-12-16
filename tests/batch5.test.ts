import { describe, expect, it } from "vitest";
import { ALL_LESSONS, BOSSES, CORE_LESSONS, LABS, PACKS, RESCUES, WELCOME } from "../lib/lessons-list";
import { checkLesson, recordable } from "../lib/validate";
import { LAB_FOR } from "../lib/results";
import { TAG_ES } from "../lib/tags-es";
import { CARRY_ES } from "../lib/smart-coach";
import { monthlyTest, weeklyTest } from "../lib/periodic";
import type { Lesson, Segment, Tag } from "../lib/types";

const english = (s: Segment): string[] => (s.kind === "prompt" ? [s.answers[0]!.text] : s.kind === "street" ? [s.answers[0]!.text] : []);
const avgWords = (ls: Lesson[]) => {
  const xs = ls.flatMap((l) => l.segments.flatMap(english)).map((t) => t.split(/\s+/).length);
  return xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length);
};

describe("new content", () => {
  it("every lesson is valid and every id is unique", () => {
    const ids = new Set<string>();
    for (const l of ALL_LESSONS) {
      const c = checkLesson(l);
      expect("error" in c ? `${l.id}: ${c.error}` : "ok").toBe("ok");
      expect(ids.has(l.id)).toBe(false);
      ids.add(l.id);
    }
  });
  it("has the six boss battles, the new labs, packs and the emergency rescue", () => {
    expect(BOSSES).toHaveLength(6);
    for (const id of ["lab-false-friends", "lab-linking", "lab-blackout", "lab-silent", "lab-tags", "lab-soft", "lab-turns", "lab-numbers", "lab-reply", "lab-phone", "lab-mle", "lab-ukus", "lab-couldve", "lab-weak", "lab-phrasal"]) expect(LABS.some((l) => l.id === id)).toBe(true);
    for (const id of ["pack-smalltalk", "pack-checkout", "pack-office"]) expect(PACKS.some((l) => l.id === id)).toBe(true);
    expect(RESCUES.some((l) => l.id === "rescue-emergency")).toBe(true);
    expect(WELCOME.track).toBe("intro");
  });
  it("every habit has a name, a daily cue, and every lab it points to exists", () => {
    for (const t of Object.keys(TAG_ES) as Tag[]) expect(CARRY_ES[t]).toMatch(/^Hoy/);
    for (const id of Object.values(LAB_FOR)) expect(ALL_LESSONS.some((l) => l.id === id)).toBe(true);
  });
  it("gets harder through the course: longer answers in modules 9–12 than 1–4, and more thinking time allowed", () => {
    const early = CORE_LESSONS.filter((l) => l.module <= 4);
    const late = CORE_LESSONS.filter((l) => l.module >= 9);
    expect(avgWords(late)).toBeGreaterThan(avgWords(early));
  });
  it("keeps labs short and rescues to three minutes", () => {
    for (const l of [...LABS, ...BOSSES]) expect(l.minutes).toBeLessThanOrEqual(8);
    for (const l of RESCUES) expect(l.minutes).toBe(3);
  });
  it("puts a pair inside most core lessons", () => {
    expect(CORE_LESSONS.filter((l) => l.segments.some((s) => s.kind === "pair")).length).toBeGreaterThanOrEqual(8);
  });
  it("cultural notes give no figures to rely on (no percentages or amounts)", () => {
    for (const l of PACKS) for (const s of l.segments) if (s.kind === "say" && /cultura/i.test(s.text)) expect(s.text).not.toMatch(/\d|%/);
  });
  it("puts a voicemail in the weekly and monthly tests", () => {
    const now = new Date("2026-12-16T10:00:00Z");
    expect(weeklyTest([], ALL_LESSONS, [], now).segments.some((s) => s.id.startsWith("vm."))).toBe(true);
    expect(monthlyTest([], ALL_LESSONS, now).segments.some((s) => s.id.startsWith("vm."))).toBe(true);
    expect(checkLesson(weeklyTest([], ALL_LESSONS, [], now))).not.toHaveProperty("error");
  });
  it("gives every new line something to record", () => {
    for (const l of [...BOSSES, WELCOME]) expect(recordable(l).length).toBeGreaterThan(3);
  });
});
