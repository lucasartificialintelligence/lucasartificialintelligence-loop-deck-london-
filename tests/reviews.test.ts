import { describe, expect, it } from "vitest";
import { ALL_LESSONS, CHECKS, LABS } from "../lib/lessons-list";
import { checkLesson, recordable } from "../lib/validate";
import { beatFeedback, beatScore, onsets, stressContrast, stressedWords } from "../lib/rhythm";
import { tuneOf, tuneTip } from "../lib/pitch";
import { pillars } from "../lib/pillars";
import { contrast, gauntlet, stretch } from "../lib/sentence-builder";
import { checkpoint, placement, readiness } from "../lib/placement";
import { isBackup, mergeLocal } from "../lib/backup";
import { encodeWav, levelGain, trimBounds } from "../lib/studio-audio";
import { checkSpar, mateMessages, mateSystem } from "../lib/mate";
import type { Attempt } from "../lib/types";

describe("every lesson in the app", () => {
  for (const l of ALL_LESSONS)
    it(`${l.id} is valid, and every recorded line has its own id`, () => {
      const r = checkLesson(l);
      expect("error" in r ? r.error : "ok").toBe("ok");
      const ids = recordable(l).map((x) => x.id);
      expect(new Set(ids).size).toBe(ids.length);
    });
  it("has lessons 1–8, the placement check, two checkpoints, seven labs and module 13", () => {
    const ids = ALL_LESSONS.map((l) => l.id);
    for (const id of ["l01", "l05", "l06", "l07", "l08", "l13", "placement", "c1", "c2"]) expect(ids).toContain(id);
    expect(LABS.length).toBeGreaterThanOrEqual(15);
    expect(CHECKS[0]!.segments.map((s) => s.id)).toEqual(expect.arrayContaining(["pl1", "pl2", "pl3", "pl4", "pl5", "pl6"]));
  });
  it("lesson 8 is a street simulation over the Tube bed, with announcements to decode", () => {
    const l8 = ALL_LESSONS.find((l) => l.id === "l08")!;
    expect(l8.bed).toBe("tube");
    expect(l8.segments.filter((s) => s.kind === "street").length).toBeGreaterThanOrEqual(5);
    expect(l8.segments.filter((s) => s.kind === "decode").length).toBeGreaterThanOrEqual(3);
  });
  it("refuses a broken decode or grow step", () => {
    const base = { id: "x", module: 1, title: "t", titleEs: "t", goalEs: "g", minutes: 5 };
    expect("error" in checkLesson({ ...base, segments: [{ id: "d", kind: "decode", fast: "", answers: [], es: "", tags: [] }] })).toBe(true);
    expect("error" in checkLesson({ ...base, segments: [{ id: "p", kind: "prompt", es: "x", answers: [{ text: "x" }], tags: [], grow: [{ es: "", answers: [] }] }] })).toBe(true);
  });
});

describe("beat-grid rhythm", () => {
  // 50 levels a second; a syllable is a 100 ms bump.
  const levelsWith = (peaksMs: number[], big: number[] = peaksMs, total = 6000) => {
    const lv = new Array(total / 20).fill(0.005);
    for (const p of peaksMs) for (let k = 0; k < 5; k++) lv[Math.round(p / 20) + k] = big.includes(p) ? 0.3 : 0.1;
    return lv;
  };
  const beats = [1000, 1700, 2400, 3100, 3800, 4500];
  it("finds the syllables", () => {
    expect(onsets(levelsWith([1000, 1500, 2000])).length).toBe(3);
  });
  it("on the beat scores high; early is rushing; late is dragging, naming the word", () => {
    const on = beatScore({ levels: levelsWith(beats.map((b) => b - 20)), startMs: 0, beats, words: ["gon", "call"] })!;
    expect(on.score).toBeGreaterThanOrEqual(90);
    expect(on.verdict).toBe("on");
    const early = beatScore({ levels: levelsWith(beats.map((b) => b - 260)), startMs: 0, beats, words: ["gon", "call"] })!;
    expect(early.verdict).toBe("rushed");
    expect(beatFeedback(early).en).toMatch(/rushed/);
    const late = beatScore({ levels: levelsWith(beats.map((b) => b + 260)), startMs: 0, beats, words: ["gon", "call"] })!;
    expect(late.verdict).toBe("dragged");
    expect(late.worst).toMatch(/gon|call/);
  });
  it("reads the stressed words from the capitals", () => {
    expect(stressedWords("i'm GONna CALL you")).toEqual(["gonna", "call"]);
  });
  it("stress contrast: big-small-big beats even", () => {
    const even = stressContrast(levelsWith([500, 1000, 1500, 2000, 2500]))!;
    const timed = stressContrast(levelsWith([500, 1000, 1500, 2000, 2500], [500, 1500, 2500]))!;
    expect(timed).toBeGreaterThan(even);
  });
});

describe("tune", () => {
  const line = (xs: number[]) => xs;
  it("tells falling, rising and fall-rise apart", () => {
    expect(tuneOf(line([3, 3, 3, 3, 2, 2, 1, 0, -1, -2, -3, -4, -4, -5]))).toBe("fall");
    expect(tuneOf(line([-2, -2, -2, -2, -1, -1, 0, 1, 2, 3, 4, 4, 5, 5]))).toBe("rise");
    expect(tuneOf(line([0, 0, 0, 3, 3, 2, 1, 0, -1, -2, -2, -1, 0, 1, 1]))).toBe("fall-rise");
    expect(tuneOf([1, 2])).toBeNull();
  });
  it("says something only when the tune was wrong", () => {
    expect(tuneTip("fall", "fall")).toBeNull();
    expect(tuneTip("flat", "fall-rise")!.es).toMatch(/sube/);
  });
});

describe("pillars", () => {
  it("costs sound for a habit, rewards the street form, falls back to stress contrast", () => {
    const a = { scores: { accuracy: 90, completeness: 90, flow: 80, rhythm: null, overall: 85 }, flags: [{ tag: "e-before-s" as const, note: "" }], street: true, timing: { ms: 2000, wordsPerSec: 3, pauses: 0 } };
    const p = pillars(a, { contrast: 64, heardTune: "fall", wanted: "fall", movement: 3 });
    expect(p).toEqual({ sound: 78, connected: 93, rhythm: 64, tune: 100 });
    expect(pillars(a, { movement: 0 }).tune).toBeNull();
  });
});

describe("sentence builder", () => {
  it("grows a sentence step by step", () => {
    const g = stretch({ es: "Necesito ir", en: "I need to go" }, [
      { es: "a la estación", en: "to the station" },
      { es: "antes de las seis", en: "before six" },
    ]);
    expect(g.map((x) => x.answers[0]!.text)).toEqual(["I need to go to the station", "I need to go to the station before six"]);
    expect(g[1]!.es).toBe("Necesito ir a la estación antes de las seis.");
  });
  it("contrast and gauntlet make prompts with less time as the gauntlet goes on", () => {
    const c = contrast("w", [{ form: "usedTo", es: "Antes trabajaba.", en: "I used to work" }]);
    expect(c[0]!.es).toMatch(/^Antes sí, ahora ya no\./);
    expect(c[0]!.tags).toContain("tense");
    const g = gauntlet("t", [{ es: "a", en: "a", tag: "age" }, { es: "b", en: "b", tag: "age", said: "x", fix: "y" }]);
    expect(g[0]!.think).toBe(4);
    expect(g[1]!.think).toBe(2.5);
    expect(g[1]!.mistake).toEqual({ said: "x", fix: "y" });
  });
});

describe("placement, readiness, checkpoints", () => {
  const at = (segmentId: string, overall: number, more: Partial<Attempt> & { tags?: Attempt["flags"][number]["tag"][] } = {}) =>
    ({ lessonId: "placement", segmentId, at: new Date().toISOString(), target: "", heard: "x", matched: null, street: false, scores: { accuracy: overall, completeness: overall, flow: overall, rhythm: null, overall }, timing: { ms: 1, wordsPerSec: 2, pauses: 0 }, flags: [], words: [], engine: "device" as const, ...more });
  it("places by the first four and the last two", () => {
    const strong = ["pl1", "pl2", "pl3", "pl4"].map((id) => at(id, 85));
    expect(placement(strong).module).toBe(5);
    expect(placement([...strong, at("pl5", 80), at("pl6", 75)])).toMatchObject({ module: 9, done: true });
    expect(placement([at("pl1", 40)]).module).toBe(1);
  });
  it("needs three attempts for each radar number", () => {
    const r = readiness([at("d1", 80, { kind: "decode" }), at("d2", 60, { kind: "decode" }), at("d3", 70, { kind: "decode" }), at("s1", 90, { kind: "street" }), at("s2", 50, { kind: "street" }), at("s3", 80, { kind: "street" }), at("s2.2", 80, { kind: "street-retry" })]);
    expect(r.comprehension).toBe(70);
    expect(r.recovery).toBe(83);
    expect(r.habits).toBeNull();
  });
  it("counts the habits that did not show", () => {
    const xs = [at("a", 80, { tags: ["age"] }), at("b", 80, { tags: ["age"], flags: [{ tag: "age", note: "" }] }), at("c", 80, { tags: ["th"] }), at("d", 80, { tags: ["th"] })];
    expect(readiness(xs).habits).toBe(75);
  });
  it("a checkpoint passes at 70 over three answers", () => {
    const xs = ["q1", "q2", "q3"].map((id) => ({ ...at(id, 75), lessonId: "c1" }));
    expect(checkpoint(xs, "c1")).toMatchObject({ passed: true, score: 75 });
  });
});

describe("backup", () => {
  it("merges scores without duplicates and keeps this phone's settings", () => {
    const mine = { "loopdeck.settings": { speed: 1 }, "loopdeck.attempts": [{ at: "2026-01-02", segmentId: "p1" }] };
    const theirs = { "loopdeck.settings": { speed: 0.85 }, "loopdeck.attempts": [{ at: "2026-01-01", segmentId: "p1" }, { at: "2026-01-02", segmentId: "p1" }], "loopdeck.recall.v1": [{ prompt: { id: "p3" } }] };
    const m = mergeLocal(mine, theirs);
    expect(m["loopdeck.settings"]).toEqual({ speed: 1 });
    expect((m["loopdeck.attempts"] as unknown[]).length).toBe(2);
    expect(m["loopdeck.recall.v1"]).toEqual([{ prompt: { id: "p3" } }]);
    expect(isBackup({ app: "loopdeck-london", v: 1, local: {}, capsules: {} })).toBe(true);
    expect(isBackup({ app: "other" })).toBe(false);
  });
});

describe("studio audio", () => {
  const rate = 24000;
  const take = () => {
    const x = new Float32Array(rate * 3);
    for (let i = rate; i < rate * 2; i++) x[i] = 0.05 * Math.sin(i / 7);
    return x;
  };
  it("trims to the speech, with padding", () => {
    const b = trimBounds(take(), rate);
    expect(b.start).toBeGreaterThan(rate * 0.8);
    expect(b.start).toBeLessThan(rate);
    expect(b.end).toBeLessThan(rate * 2.2);
  });
  it("levels to −16 dBFS without passing −1 dBFS peak", () => {
    const g = levelGain(take().slice(rate, rate * 2));
    const rms = 0.05 / Math.SQRT2;
    expect(20 * Math.log10(rms * g.gain)).toBeCloseTo(-16, 0);
    const hot = new Float32Array(1000).fill(0.9);
    expect(0.9 * levelGain(hot).gain).toBeLessThanOrEqual(10 ** (-1 / 20) + 1e-9);
  });
  it("writes a mono 16-bit WAV", () => {
    const w = new DataView(encodeWav(new Float32Array(10), rate));
    expect(w.byteLength).toBe(64);
    expect(w.getUint32(24, true)).toBe(rate);
    expect(w.getUint16(34, true)).toBe(16);
  });
});

describe("London Mate", () => {
  it("checks the request and keeps the roles alternating", () => {
    expect("error" in checkSpar({ scene: "moon", turns: [] })).toBe(true);
    expect("error" in checkSpar({ scene: "cafe", turns: [{ who: "me", text: "x".repeat(301) }] })).toBe(true);
    const ok = checkSpar({ scene: "cafe", turns: [{ who: "mate", text: "You alright?" }, { who: "me", text: " Yeah good " }] });
    expect("scene" in ok && ok.turns[1]!.text).toBe("Yeah good");
    const m = mateMessages([{ who: "mate", text: "Hi" }, { who: "me", text: "Hello" }, { who: "me", text: "Coffee" }]);
    expect(m.map((x) => x.role)).toEqual(["user", "assistant", "user"]);
    expect(m[2]!.content).toBe("Hello\nCoffee");
    expect(mateSystem("pub")).toMatch(/Brixton/);
    expect(mateSystem("cafe")).toMatch(/Never ask for or use real personal details/);
  });
});
