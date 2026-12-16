import { describe, expect, it } from "vitest";
import { ALL_LESSONS, CORE_LESSONS } from "../lib/lessons-list";
import { accentProfile, articulationTip, counters, daysUntil, highlights, myPhrasesLesson, playlist, polishEn, stamps } from "../lib/growth";
import { estimateRuntime } from "../lib/studio-tools";
import { checkLesson } from "../lib/validate";
import { results, spokenBriefing } from "../lib/results";
import { TAG_ES } from "../lib/tags-es";
import type { Attempt, PromptSegment, Tag } from "../lib/types";

const at = (o: Partial<Attempt> & { tags?: Tag[] }, day = "2026-12-01", score = 80): Attempt & { tags: Tag[] } => ({
  lessonId: "l01",
  segmentId: "p01",
  at: `${day}T10:00:00Z`,
  target: "I'm going to the station",
  heard: "",
  matched: null,
  street: false,
  scores: { accuracy: score, completeness: score, flow: score, rhythm: null, overall: score },
  timing: { ms: 0, wordsPerSec: 2, pauses: 0 },
  flags: [],
  words: [],
  engine: "device",
  tags: [],
  ...o,
});

describe("growth", () => {
  it("profiles the accent on six axes, empty until there are tries", () => {
    expect(accentProfile([]).every((a) => a.score === null)).toBe(true);
    const xs = [at({ tags: ["th"] }), at({ tags: ["th"], flags: [{ tag: "th", note: "" }] }), at({ tags: ["th"] }), at({ tags: ["th"] })];
    expect(accentProfile(xs).find((a) => a.key === "th")!.score).toBe(75);
    expect(accentProfile(xs)).toHaveLength(6);
  });
  it("stamps a lesson after three good answers, by zone", () => {
    const xs = [at({}), at({ segmentId: "p02" }), at({ segmentId: "p03" })];
    expect(stamps(xs, ALL_LESSONS)).toEqual([{ id: "l01", titleEs: CORE_LESSONS[0]!.titleEs, zone: "Zona 1", at: "2026-12-01" }]);
  });
  it("counts the phrases you can say and the cognates among them", () => {
    const c = counters([at({ score: 90 } as Partial<Attempt>, "2026-12-01", 90), at({ segmentId: "p02", tags: ["cognate"] }, "2026-12-01", 85), at({ segmentId: "p03" }, "2026-12-01", 50)]);
    expect(c).toEqual({ phrases: 2, cognates: 1 });
  });
  it("finds the best phrase and the change since day one", () => {
    const now = new Date("2026-12-16T12:00:00Z");
    const h = highlights([at({}, "2026-11-01", 50), at({}, "2026-12-14", 90), at({ target: "Can I get a flat white" }, "2026-12-15", 95)], now);
    expect(h.best?.score).toBe(95);
    expect(h.delta).toBe(43);
  });
  it("counts the days to the trip", () => {
    expect(daysUntil("2026-12-26", new Date("2026-12-16T00:00:00"))).toBe(10);
    expect(daysUntil("2026-12-01", new Date("2026-12-16T00:00:00"))).toBeNull();
    expect(daysUntil(undefined)).toBeNull();
  });
  it("gives a physical tip for b/v and sh/ch", () => {
    expect(articulationTip(["b-v"], [])).toMatch(/labio/);
    expect(articulationTip([], ["shop"])).toMatch(/sh/);
    expect(articulationTip([], ["cheers"])).toMatch(/ch/);
    expect(articulationTip([], ["table"])).toBeNull();
  });
  it("polishes to London speech without changing the meaning", () => {
    expect(polishEn("I am going to see my friends")).toBe("I'm gonna see my friends");
    expect(polishEn("I am going to the shops")).toBe("I'm going to the shops");
    expect(polishEn("I have to work, thank you")).toBe("I've gotta work, cheers");
    expect(polishEn("I don't have to work")).toBeNull();
    expect(polishEn("Cheers")).toBeNull();
  });
  it("turns your own phrases into a valid lesson", () => {
    const l = myPhrasesLesson([{ es: "¿Me cambias esto?", en: "Could I swap this?" }, { es: "Hola", en: "Hiya" }]);
    expect(checkLesson(l)).not.toHaveProperty("error");
    expect((l.segments[1] as PromptSegment).answers[0]!.text).toBe("Could I swap this");
  });
  it("cuts a playlist to the minutes you have", () => {
    for (const m of [5, 15, 30]) {
      const l = playlist(m, [], "th", ALL_LESSONS);
      expect(checkLesson(l)).not.toHaveProperty("error");
      expect(estimateRuntime(l)).toBeLessThanOrEqual(m * 60 + 30);
      expect(l.segments.length).toBeGreaterThan(3);
    }
    expect(playlist(30, [], "th", ALL_LESSONS).segments.length).toBeGreaterThan(playlist(5, [], "th", ALL_LESSONS).segments.length);
  });
  it("speaks the best phrase, the change since day one and the days left", () => {
    const r = results([], CORE_LESSONS);
    const l = spokenBriefing(r, (t) => TAG_ES[t], null, { best: { target: "Can I get a flat white", score: 95 }, delta: 12, daysLeft: 9 });
    const text = l.segments.map((s) => (s.kind === "say" ? s.text : "")).join(" ");
    expect(text).toMatch(/flat white/);
    expect(text).toMatch(/12 puntos/);
    expect(text).toMatch(/Faltan 9 días/);
  });
});
