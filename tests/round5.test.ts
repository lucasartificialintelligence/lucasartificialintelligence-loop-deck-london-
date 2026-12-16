import { describe, expect, it } from "vitest";
import { ALL_LESSONS, CORE_LESSONS, LABS, RESCUES } from "../lib/lessons-list";
import { recordable } from "../lib/validate";
import { acousticFlags, endsWithHiss, vowelBeforeS } from "../lib/acoustic";
import { visemesOf, wordAt } from "../lib/visemes";
import { buckets, results, slidesWithTargets, targets } from "../lib/results";
import { suggest } from "../lib/calibration";
import { TAG_ES } from "../lib/tags-es";
import type { Attempt, PromptSegment, Tag } from "../lib/types";

const tagEs = (t: Tag) => TAG_ES[t];
const at = (o: Partial<Attempt> & { tags?: Tag[] }): Attempt & { tags?: Tag[] } => ({ lessonId: "l01", segmentId: "p01", at: new Date().toISOString(), target: "", heard: "x", matched: null, street: false, scores: { accuracy: 80, completeness: 80, flow: 80, rhythm: null, overall: 80 }, timing: { ms: 1, wordsPerSec: 2, pauses: 0 }, flags: [], words: [], engine: "device", ...o });

describe("listening to the sound, not just the transcript", () => {
  // 20 ms frames: silence, then the sound.
  const frames = (spec: [number, number, number][]) => {
    const lv: number[] = [];
    const z: number[] = [];
    for (const [n, level, zcr] of spec) for (let i = 0; i < n; i++) (lv.push(level), z.push(zcr));
    return { lv, z };
  };
  it("hears an 'e' before the s of speak", () => {
    const es = frames([[5, 0.001, 0.5], [4, 0.1, 0.04], [4, 0.08, 0.3], [10, 0.12, 0.05]]);
    const clean = frames([[5, 0.001, 0.5], [4, 0.08, 0.3], [10, 0.12, 0.05]]);
    expect(vowelBeforeS(es.lv, es.z)).toBe(true);
    expect(vowelBeforeS(clean.lv, clean.z)).toBe(false);
    expect(acousticFlags({ target: "Speak Spanish", heard: "speak Spanish", levels: es.lv, zcr: es.z })[0]!.tag).toBe("e-before-s");
    expect(acousticFlags({ target: "Speak Spanish", heard: "let me think speak Spanish", levels: es.lv, zcr: es.z })).toEqual([]);
  });
  it("hears a missing final s", () => {
    const noS = frames([[3, 0.001, 0.5], [20, 0.1, 0.05], [6, 0.001, 0.02]]);
    const withS = frames([[3, 0.001, 0.5], [16, 0.1, 0.05], [4, 0.05, 0.35], [6, 0.001, 0.02]]);
    expect(endsWithHiss(noS.lv, noS.z)).toBe(false);
    expect(endsWithHiss(withS.lv, withS.z)).toBe(true);
    expect(acousticFlags({ target: "She works", heard: "she works", levels: noS.lv, zcr: noS.z }).map((f) => f.tag)).toEqual(["final-s"]);
  });
});

describe("the face's mouth shapes", () => {
  it("come from the words", () => {
    expect(visemesOf("three")[0]).toBe("th");
    expect(visemesOf("food")).toEqual(["fv", "round"]);
    expect(visemesOf("map")).toEqual(["closed", "open", "closed"]);
    expect(wordAt("I think so", 2)).toBe("think");
  });
});

describe("three buckets and three targets", () => {
  const attempts = [
    ...["p01", "p02", "p03"].map((id) => at({ lessonId: "l02", segmentId: id, scores: { accuracy: 60, completeness: 60, flow: 60, rhythm: null, overall: 60 }, tags: ["th"], flags: [{ tag: "age", note: "" }] })),
  ];
  const due = [{ prompt: { id: "p", kind: "prompt", es: "", answers: [{ text: "It's worth it" }], tags: [] } as PromptSegment, lapses: 2 }];
  it("sorts what to work on into pronunciation, memory and grammar", () => {
    const b = buckets(attempts, due, tagEs);
    expect(b.map((x) => x.key)).toEqual(["pron", "memory", "grammar"]);
    expect(b[0]!.items).toContain(TAG_ES.th);
    expect(b[1]!.items).toEqual(["«It's worth it»"]);
    expect(b[2]!.items).toContain(TAG_ES.age);
  });
  it("sets three targets and puts them in a seven-slide deck", () => {
    const r = results(attempts, CORE_LESSONS);
    const b = buckets(attempts, due, tagEs);
    const t = targets(r, b, tagEs);
    expect(t).toHaveLength(3);
    expect(t[1]!.es).toMatch(/módulo 2/);
    const d = slidesWithTargets(r, b, t, tagEs);
    expect(d).toHaveLength(7);
    expect(d[5]!.title).toMatch(/objetivos/);
  });
});

describe("calibration", () => {
  it("suggests a pass mark between beginners and fluent speakers, and weights that separate them", () => {
    const row = (device: string, index: number, ear: number, level: "beginner" | "fluent") => ({ device, index, attempts: 30, level, meters: { speaking: index, rhythm: 60, ear, habits: 70 } });
    const s = suggest([row("a", 40, 30, "beginner"), row("b", 48, 35, "beginner"), row("c", 86, 90, "fluent"), row("d", 90, 92, "fluent")])!;
    expect(s.pass).toBe(84);
    expect(s.weights.rhythm).toBe(0);
    expect(s.weights.ear).toBeGreaterThan(s.weights.speaking);
    expect(suggest([row("a", 40, 30, "beginner")])).toBeNull();
  });
});

describe("content", () => {
  it("every core lesson is an episode of the story, recordable like any line", () => {
    for (const l of CORE_LESSONS) {
      expect(l.episode?.beforeEs).toMatch(/Episodio/);
      expect(recordable(l).map((x) => x.id)).toContain("ep.before");
    }
  });
  it("has five three-minute rescues and the groove lab", () => {
    expect(RESCUES.map((r) => r.minutes)).toEqual([3, 3, 3, 3, 3]);
    expect(LABS.find((l) => l.id === "lab-groove")!.segments.filter((s) => s.kind === "shadow")).toHaveLength(4);
    expect(ALL_LESSONS.filter((l) => l.track === "rescue")).toHaveLength(5);
  });
});
