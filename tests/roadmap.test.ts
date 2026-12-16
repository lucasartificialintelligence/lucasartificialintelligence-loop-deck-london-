import { describe, expect, it } from "vitest";
import { hasKeys, SELF_GRADE } from "../lib/score";
import { checkLesson, recordable } from "../lib/validate";
import { LESSON_02 } from "../content/lesson-02";
import { LESSON_03 } from "../content/lesson-03";
import { LESSON_04 } from "../content/lesson-04";
import { insights } from "../lib/insights";
import { contour, movement, pitchOf, shape } from "../lib/pitch";
import { draftUser, jsonOf } from "../lib/draft";
import { CURRICULUM } from "../content/curriculum";

describe("lessons 2–4", () => {
  for (const l of [LESSON_02, LESSON_03, LESSON_04])
    it(`${l.id} is valid and every line can be recorded once`, () => {
      expect("lesson" in checkLesson(l)).toBe(true);
      const ids = recordable(l).map((x) => x.id);
      expect(new Set(ids).size).toBe(ids.length);
    });
  it("lesson 4 is a street simulation with a Londoner's lines to record", () => {
    expect(LESSON_04.segments.filter((s) => s.kind === "street").length).toBeGreaterThanOrEqual(6);
    expect(recordable(LESSON_04).filter((x) => x.voice === "local").length).toBeGreaterThanOrEqual(18);
  });
});

describe("branching", () => {
  it("needs a word from every key group", () => {
    expect(hasKeys("Yeah can I get a flat white please", [["flat white", "coffee"]])).toBe(true);
    expect(hasKeys("Yeah please", [["flat white", "coffee"]])).toBe(false);
    expect(hasKeys("Lucia", [])).toBe(true);
    expect(hasKeys("no that's it thanks", [["that's it", "no"]])).toBe(true);
  });
  it("self-grade values", () => {
    expect(SELF_GRADE).toEqual({ nailed: 90, almost: 70, again: 40 });
  });
});

describe("insights", () => {
  it("ranks the hardest lines, three attempts or more", () => {
    const rows = [
      ...[50, 60, 55].map((o) => ({ lesson_id: "l01", segment_id: "p03", scores: { overall: o }, flags: [{ tag: "e-before-s" }] })),
      ...[90, 95, 85].map((o) => ({ lesson_id: "l01", segment_id: "p01", scores: { overall: o }, flags: [] })),
      { lesson_id: "l01", segment_id: "p09", scores: { overall: 10 }, flags: [] },
    ];
    const r = insights(rows);
    expect(r.map((x) => x.segment)).toEqual(["p03", "p01"]);
    expect(r[0]).toMatchObject({ average: 55, flagged: 100, topFlag: "e-before-s" });
  });
});

describe("pitch", () => {
  it("hears a 200 Hz tone, and draws its shape", () => {
    const rate = 16000;
    const tone = (hz: number, n: number) => new Float32Array(n).map((_, i) => 0.3 * Math.sin((2 * Math.PI * hz * i) / rate));
    expect(Math.round(pitchOf(tone(200, 2048), rate) / 10)).toBe(20);
    const rising = new Float32Array([...tone(150, 4000), ...tone(200, 4000), ...tone(260, 4000)]);
    const sh = shape(contour(rising, rate));
    expect(sh.length).toBeGreaterThan(5);
    expect(movement(sh)).toBeGreaterThan(2);
  });
});

describe("AI drafting", () => {
  it("asks for the module's outline in Lesson 1's format, and reads JSON back", () => {
    const u = draftUser(CURRICULUM[4]!, "l05");
    expect(u).toMatch(/Write module 5, id "l05"/);
    expect(u).toMatch(/"segments"/);
    expect(jsonOf('Here: {"a":1} done')).toEqual({ a: 1 });
    expect(jsonOf("nope")).toBeNull();
  });
});
