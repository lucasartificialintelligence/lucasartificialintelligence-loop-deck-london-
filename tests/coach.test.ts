import { describe, expect, it } from "vitest";
import { ALL_LESSONS, CHECKS, LABS, PACKS } from "../lib/lessons-list";
import { checkLesson } from "../lib/validate";
import { closer, scoreAttempt, stripStaller } from "../lib/score";
import { CARRY_ES, adaptPace, missSummary, warmUp, whyMissed } from "../lib/smart-coach";
import { mateCommand, mateSystem } from "../lib/mate";
import { lostSpots } from "../lib/insights";
import type { Attempt, PromptSegment, Tag } from "../lib/types";

const att = (o: Partial<Attempt> & { tags?: Tag[] }): Attempt & { tags?: Tag[] } => ({ lessonId: "l01", segmentId: "p01", at: new Date().toISOString(), target: "", heard: "", matched: null, street: false, scores: { accuracy: 50, completeness: 50, flow: 50, rhythm: null, overall: 50 }, timing: { ms: 1, wordsPerSec: 1, pauses: 0 }, flags: [], words: [], engine: "device", ...o });

describe("the whole course is there", () => {
  it("has twelve core modules, four checks, the packs and the labs", () => {
    for (const id of ["l09", "l10", "l11", "l12", "c3", "pack-arrival", "pack-housing", "pack-social", "lab-cuts", "lab-gonna", "lab-h", "lab-l", "lab-street", "lab-pairs", "lab-stall", "lab-subtext"]) expect(ALL_LESSONS.map((l) => l.id)).toContain(id);
    expect(CHECKS).toHaveLength(4);
    expect(PACKS).toHaveLength(7);
  });
  it("every five-minute lab runs the five stages: street hit + anchor hunt, beat, speak, one cue", () => {
    for (const l of LABS.filter((x) => x.minutes === 5)) {
      const kinds = l.segments.map((s) => s.kind);
      expect(kinds).toContain("peel");
      expect(kinds).toContain("rhythm");
      expect(kinds).toContain("prompt");
      expect(l.segments.at(-1)!.kind).toBe("say");
    }
  });
  it("the Brixton night out is a long simulation with stretch nudges", () => {
    const l12 = ALL_LESSONS.find((l) => l.id === "l12")!;
    const st = l12.segments.filter((s) => s.kind === "street");
    expect(st.length).toBeGreaterThanOrEqual(8);
    expect(st.filter((s) => s.kind === "street" && s.stretch).length).toBeGreaterThanOrEqual(2);
  });
  it("refuses broken peel, pair, subtext and sfx segments", () => {
    const base = { id: "x", module: 1, title: "t", titleEs: "t", goalEs: "g", minutes: 5 };
    for (const seg of [{ id: "a", kind: "peel", fast: "x", full: "x", slow: "x", es: "x", askEs: "x", anchors: [], tags: [] }, { id: "b", kind: "pair", a: { en: "x", es: "x" }, tags: [] }, { id: "c", kind: "subtext", line: "x", saidEs: "", meantEs: "x", tags: [] }, { id: "d", kind: "sfx", sound: "horn" }])
      expect("error" in checkLesson({ ...base, segments: [seg] })).toBe(true);
  });
});

describe("buying time is not a mistake", () => {
  const p: PromptSegment = { id: "p", kind: "prompt", es: "", answers: [{ text: "I live in Brixton" }], tags: [] };
  it("sets a staller aside before scoring", () => {
    expect(stripStaller("Let me think, I live in Brixton")).toEqual({ rest: "i live in brixton", staller: "let me think" });
    expect(stripStaller("erm well I live in Brixton").staller).toBe("erm, well");
    expect(stripStaller("hold on").staller).toBeNull();
    const a = scoreAttempt({ lessonId: "l", prompt: p, heard: "Hold on, how do you say, I live in Brixton", ms: 3000, pauses: 0, rhythm: null });
    expect(a.scores.accuracy).toBe(100);
    expect(a.staller).toBe("hold on how do you say");
  });
  it("keeps 'so' when the answer starts with it", () => {
    const q: PromptSegment = { ...p, answers: [{ text: "So I was on the Tube" }] };
    expect(scoreAttempt({ lessonId: "l", prompt: q, heard: "So I was on the Tube", ms: 2000, pauses: 0, rhythm: null }).scores.accuracy).toBe(100);
  });
});

describe("spot the trap", () => {
  it("tells near-identical lines apart", () => {
    expect(closer("I've got a bit of a cold", "I've got a bit of a cold", "I've got a bit of gold")).toBe("a");
    expect(closer("I can't come", "I can come", "I can't come")).toBe("b");
    expect(closer("hello", "I live here", "I leave here")).toBeNull();
  });
});

describe("smart coach", () => {
  it("says why a phrase was missed", () => {
    expect(whyMissed(att({ scores: { accuracy: 90, completeness: 90, flow: 90, rhythm: null, overall: 90 } }))).toBeNull();
    expect(whyMissed(att({ flags: [{ tag: "age", note: "" }] }))).toBe("habit");
    expect(whyMissed(att({ kind: "decode", tags: ["glottal-t"] }))).toBe("fast");
    expect(whyMissed(att({ scores: { accuracy: 80, completeness: 90, flow: 30, rhythm: null, overall: 60 } }))).toBe("rhythm");
    expect(whyMissed(att({ scores: { accuracy: 30, completeness: 30, flow: 80, rhythm: null, overall: 45 } }))).toBe("meaning");
    expect(missSummary([att({ flags: [{ tag: "age", note: "" }] }), att({ flags: [{ tag: "th", note: "" }] }), att({})])[0]).toEqual({ reason: "habit", count: 2 });
  });
  it("warms up with earlier phrases carrying the weakest sound, not said for days", () => {
    const old = new Date(Date.now() - 5 * 86_400_000).toISOString();
    const history = [att({ lessonId: "l01", segmentId: "x", at: old, tags: ["e-before-s"], flags: [{ tag: "e-before-s", note: "" }], scores: { accuracy: 40, completeness: 40, flow: 40, rhythm: null, overall: 40 } })];
    const l05 = ALL_LESSONS.find((l) => l.id === "l05")!;
    const wu = warmUp(history, ALL_LESSONS, l05);
    expect(wu.length).toBeGreaterThan(0);
    expect(wu.length).toBeLessThanOrEqual(3);
    for (const p of wu) {
      expect(p.tags).toContain("e-before-s");
      expect(Number(p.id.slice(1, 3))).toBeLessThan(5);
    }
    expect(warmUp([], ALL_LESSONS, l05)).toEqual([]);
  });
  it("adapts the thinking time: late voices get more, instant ones a little less", () => {
    expect(adaptPace([3000, 3100, 2900, 3200], [3500, 3500, 3500, 3500], 1)).toBe(1.15);
    expect(adaptPace([300, 400, 200, 300], [3500, 3500, 3500, 3500], 1)).toBe(0.92);
    expect(adaptPace([1500, 1500], [3500, 3500], 1)).toBe(1);
    expect(adaptPace([3400, 3400, 3400, 3400], [3500, 3500, 3500, 3500], 1.6)).toBe(1.6);
  });
  it("has one thing to carry for every sound", () => {
    for (const v of Object.values(CARRY_ES)) expect(v).toMatch(/^Hoy/);
  });
});

describe("London Mate scaffolding", () => {
  it("handles slower and meaning on the phone, and asks the model for bridges", () => {
    expect(mateCommand("más despacio")).toBe("slower");
    expect(mateCommand("What does that mean?")).toBe("meaning");
    expect(mateCommand("I'd like a flat white please")).toBeNull();
    const sys = mateSystem("pub");
    expect(sys).toMatch(/bridgeEs/);
    expect(sys).toMatch(/stretchEs/);
    expect(sys).toMatch(/did I lose you/);
    expect(sys).toMatch(/no pressure/);
    expect(sys).not.toMatch(/Michel Thomas/);
  });
  it("ranks where learners got lost", () => {
    expect(lostSpots([{ lesson_id: "l01", segment_id: "p03" }, { lesson_id: "l01", segment_id: "p03" }, { lesson_id: "l02", segment_id: "x01" }])[0]).toEqual({ lesson: "l01", segment: "p03", count: 2 });
  });
});
