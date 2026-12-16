import { describe, expect, it } from "vitest";
import { align, envelopeMatch, envelopeOf, flowScore, interference, scoreAttempt, spokenFeedback, weakestSounds } from "../lib/score";
import { checkLesson, recordable } from "../lib/validate";
import { LESSON_01 } from "../content/lesson-01";
import { CURRICULUM } from "../content/curriculum";
import { dueNow, nextMemory, remember, review } from "../lib/recall";
import type { PromptSegment } from "../lib/types";

const p = LESSON_01.segments.find((s) => s.id === "p03") as PromptSegment;

describe("scoring on the device", () => {
  it("lines the words up, with near misses", () => {
    expect(align("can I get a flat white", "can I get a flat wite").map((w) => w.status)).toEqual(["ok", "ok", "ok", "ok", "ok", "near"]);
    expect(align("I want to speak", "I speak").map((w) => w.status)).toEqual(["ok", "missed", "missed", "ok"]);
  });
  it("accepts the London form, and gives the bonus", () => {
    const a = scoreAttempt({ lessonId: "l01", prompt: p, heard: "I wanna speak", ms: 1200, pauses: 0, rhythm: null });
    expect(a.street).toBe(true);
    expect(a.scores.accuracy).toBe(100);
    expect(a.matched).toBe("I wanna speak");
  });
  it("spots the habits Spanish speakers bring", () => {
    expect(interference("I have 25 years")[0]!.tag).toBe("age");
    expect(interference("I want to espeak")[0]!.tag).toBe("e-before-s");
    expect(interference("she want a coffee")[0]!.tag).toBe("final-s");
    expect(interference("I'm going to get a coffee", { tags: ["gonna"] })[0]!.tag).toBe("gonna");
  });
  it("scores pace and pauses", () => {
    expect(flowScore({ ms: 1500, wordCount: 5, pauses: 0 })).toBe(100);
    expect(flowScore({ ms: 6000, wordCount: 5, pauses: 2 })).toBeLessThan(60);
  });
  it("compares rhythm by loudness shape", () => {
    const stressed = Array.from({ length: 50 }, (_, i) => (i % 10 < 3 ? 1 : 0.2));
    const even = Array.from({ length: 50 }, () => 0.6 + Math.random() * 0.05);
    expect(envelopeMatch(stressed, stressed)).toBe(100);
    expect(envelopeMatch(stressed, even)!).toBeLessThan(80);
    const sig = new Float32Array(200 * 2).map((_, i) => (Math.floor(i / 50) % 2 ? 0.5 : 0.001));
    expect(envelopeOf(sig, 200).env.length).toBeGreaterThan(10);
  });
  it("says one thing back, and finds the weakest sounds", () => {
    const a = scoreAttempt({ lessonId: "l01", prompt: p, heard: "I want to espeak", ms: 2000, pauses: 1, rhythm: null });
    expect(spokenFeedback(a).en).toMatch(/No “e” before s/);
    expect(weakestSounds([{ ...a, tags: p.tags }]).map((w) => w.tag)).toContain("e-before-s");
  });
});

describe("the course", () => {
  it("has twelve modules, with street simulations every fourth", () => {
    expect(CURRICULUM).toHaveLength(12);
    expect(CURRICULUM.filter((m) => m.street).map((m) => m.n)).toEqual([4, 8, 12]);
  });
  it("lesson 1 is valid, has every kind of segment, and every line can be recorded", () => {
    expect("lesson" in checkLesson(LESSON_01)).toBe(true);
    expect([...new Set(LESSON_01.segments.map((s) => s.kind))].sort()).toEqual(["prompt", "recall", "rhythm", "say", "sfx", "xray"]);
    const lines = recordable(LESSON_01);
    expect(new Set(lines.map((l) => l.id)).size).toBe(lines.length);
    expect(lines.length).toBeGreaterThan(30);
  });
  it("refuses a broken lesson", () => {
    expect(checkLesson({ ...LESSON_01, id: "Bad Id" })).toEqual({ error: "id: lowercase letters, numbers and dashes" });
  });
});

describe("smart spacing", () => {
  it("brings a missed phrase back tomorrow, and lets a nailed one rest for a week", () => {
    const t0 = new Date("2027-01-01T09:00:00Z");
    let q = remember("l01", p, t0, []);
    expect(dueNow(3, t0, q)).toEqual([]);
    expect(dueNow(3, new Date("2027-01-02T09:00:00Z"), q)).toHaveLength(1);
    const easy = review("l01", { ...p, id: "other" }, 95, t0, []);
    expect(easy.soon).toBe(false);
    expect(dueNow(3, new Date("2027-01-07T09:00:00Z"), easy.queue)).toHaveLength(0);
    expect(dueNow(3, new Date("2027-01-08T10:00:00Z"), easy.queue)).toHaveLength(1);
  });
  it("asks for a weak phrase again in the same session, and grows the gap with each good answer until it leaves", () => {
    const t0 = new Date("2027-01-01T09:00:00Z");
    expect(review("l01", p, 50, t0, []).soon).toBe(true);
    let q = review("l01", p, 80, t0, []).queue;
    const gaps: number[] = [];
    // All on one day: it never graduates, however well it goes.
    for (let k = 0; k < 8; k++) q = review("l01", p, 92, t0, q).queue;
    expect(q).toHaveLength(1);
    // On different days: the gap grows, and after two strong days and a long gap, it leaves.
    q = review("l01", p, 80, t0, []).queue;
    for (let k = 1; k < 10 && q.length; k++) {
      gaps.push(q[0]!.s!);
      q = review("l01", p, 92, new Date(t0.getTime() + k * 86_400_000), q).queue;
    }
    expect(gaps[1]!).toBeGreaterThan(gaps[0]!);
    expect(q).toEqual([]);
  });
  it("a miss cuts the gap and makes the phrase harder", () => {
    expect(nextMemory({ s: 10, d: 5 }, "again")).toEqual({ s: 3, d: 6.5 });
    expect(nextMemory({ step: 2 }, "good").s).toBeGreaterThan(7);
  });
});
