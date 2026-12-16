import { describe, expect, it } from "vitest";
import { canonical, numberWords } from "../lib/normalize";
import { flowScore, scoreAttempt, stripStaller } from "../lib/score";
import { daysAway, drillAcross, primerFor, tired, tuneUp } from "../lib/smart-coach";
import { dtwAlign } from "../lib/pitch";
import { ALL_LESSONS, CORE_LESSONS } from "../lib/lessons-list";
import { recordable } from "../lib/validate";
import type { Attempt, PromptSegment } from "../lib/types";

const at = (o: Partial<Attempt>): Attempt => ({ lessonId: "l01", segmentId: "p01", at: new Date().toISOString(), target: "", heard: "x", matched: null, street: false, scores: { accuracy: 80, completeness: 80, flow: 80, rhythm: null, overall: 80 }, timing: { ms: 1, wordsPerSec: 2, pauses: 0 }, flags: [], words: [], engine: "device", ...o });
const prompt = (...answers: { text: string; street?: boolean }[]): PromptSegment => ({ id: "p", kind: "prompt", es: "", answers, tags: [] });

describe("normalising before scoring", () => {
  it("says numbers, prices and times the way they're spoken", () => {
    expect(numberWords(25)).toBe("twenty five");
    expect(numberWords(1990)).toBe("nineteen ninety");
    expect(numberWords(2019)).toBe("twenty nineteen");
    expect(numberWords(105)).toBe("one hundred and five");
    expect(canonical("That's £2.50")).toBe("that is two pound fifty");
    expect(canonical("Half 7:30")).toBe("half seven thirty");
  });
  it("never marks down a full form, a contraction, a digit or a US spelling", () => {
    for (const [target, heard] of [
      ["I'm twenty-five", "I am 25"],
      ["It isn't worth it", "it's not worth it"],
      ["My favourite colour", "my favorite color"],
      ["I can't come", "I cannot come"],
      ["I'm going to call you", "I'm gonna call you"],
    ]) expect(scoreAttempt({ lessonId: "l", prompt: prompt({ text: target! }), heard: heard!, ms: 2000, pauses: 0, rhythm: null }).scores.accuracy).toBe(100);
  });
  it("gives the London bonus only for the London form actually said", () => {
    const p = prompt({ text: "I'm going to call you" }, { text: "I'm gonna call you", street: true });
    expect(scoreAttempt({ lessonId: "l", prompt: p, heard: "I'm going to call you", ms: 2000, pauses: 0, rhythm: null }).street).toBe(false);
    const a = scoreAttempt({ lessonId: "l", prompt: p, heard: "I'm gonna call you", ms: 2000, pauses: 0, rhythm: null });
    expect(a.street).toBe(true);
    expect(a.target).toBe("I'm gonna call you");
  });
  it("forgives a false start, and scales the pace target with the player's speed", () => {
    expect(stripStaller("eh, mm, I live in Brixton").rest).toBe("i live in brixton");
    expect(flowScore({ ms: 3000, wordCount: 5, pauses: 0, speed: 0.85 })).toBeGreaterThan(flowScore({ ms: 3000, wordCount: 5, pauses: 0, speed: 1.15 }));
  });
});

describe("the session", () => {
  it("primes the ear with three reductions, different each day", () => {
    const a = primerFor(new Date("2027-01-01"));
    expect(a).toHaveLength(3);
    expect(primerFor(new Date("2027-01-02"))).not.toEqual(a);
  });
  it("knows when the learner has been away", () => {
    expect(daysAway([at({ at: "2027-01-01T10:00:00Z" })], new Date("2027-01-07T10:00:00Z"))).toBe(6);
    expect(daysAway([], new Date())).toBe(0);
  });
  it("tunes up the weak lines of the three modules before a simulation", () => {
    const l04 = CORE_LESSONS.find((l) => l.id === "l04")!;
    const t = tuneUp([at({ lessonId: "l02", segmentId: "p03", scores: { accuracy: 50, completeness: 50, flow: 50, rhythm: null, overall: 50 } })], ALL_LESSONS, l04);
    expect(t.map((p) => p.id)).toEqual(["l02.p03"]);
    expect(tuneUp([], ALL_LESSONS, CORE_LESSONS[1]!)).toEqual([]);
  });
  it("drills one sound across every module opened", () => {
    const d = drillAcross("e-before-s", ALL_LESSONS, 5);
    expect(d.length).toBeGreaterThan(2);
    expect(new Set(d.map((p) => p.id.split(".")[0])).size).toBeGreaterThan(1);
  });
  it("notices tiredness only after 18 minutes and a real drop", () => {
    const start = 0;
    const scores = [90, 90, 88, 92, 80, 75, 70, 70, 68, 66].map((score, i) => ({ at: i, score }));
    expect(tired(scores, start, 19 * 60_000)).toBe(true);
    expect(tired(scores, start, 10 * 60_000)).toBe(false);
  });
});

describe("pitch alignment", () => {
  it("stretches a slower take onto the model's timeline", () => {
    const model = [0, 2, 4, 2, 0];
    const slow = [0, 0, 2, 2, 4, 4, 2, 2, 0, 0];
    const out = dtwAlign(model, slow);
    expect(out).toHaveLength(5);
    expect(out).toEqual([0, 2, 4, 2, 0]);
  });
});

describe("Diego's other mistakes", () => {
  it("are recordable lines of their own", () => {
    const ids = recordable(CORE_LESSONS[0]!).map((x) => x.id);
    expect(ids.some((x) => /\.b2$/.test(x))).toBe(true);
    expect(ids.some((x) => /\.fix3$/.test(x))).toBe(true);
  });
});
