import { describe, expect, it } from "vitest";
import { band, bySkill, improved, milestones, practiceDays, skillOf, trend, type Answer } from "@/lib/report-extras";

const NOW = Date.parse("2026-12-28T12:00:00Z");
const at = (daysAgo: number) => new Date(NOW - daysAgo * 86_400_000).toISOString();
const A = (key: string, score: number, daysAgo: number): Answer => ({ key, lessonId: key.split(":")[0]!, score, at: at(daysAgo) });

describe("level report extras: where am I, what does it mean, what next", () => {
  it("plain-English bands for each level", () => {
    expect(band(null, "en")).toBe("Starting out");
    expect(band("A2", "en")).toBe("Developing");
    expect(band("B1", "es")).toBe("Con soltura");
    expect(band("C1", "en")).toBe("Advanced");
  });
  it("trend: this week, last week, since you started", () => {
    const t = trend([A("es01:p1", 60, 10), A("es01:p1", 80, 2), A("es01:p2", 90, 1)], NOW);
    expect(t.week).toEqual({ answers: 2, avg: 85 });
    expect(t.lastWeek).toEqual({ answers: 1, avg: 60 });
    expect(t.all.answers).toBe(3);
  });
  it("what improved: first try against latest, only real gains", () => {
    const xs = [A("es01:p1", 40, 5), A("es01:p1", 90, 1), A("es01:p2", 70, 5), A("es01:p2", 75, 1)];
    expect(improved(xs)).toEqual([{ key: "es01:p1", lessonId: "es01", first: 40, latest: 90 }]);
  });
  it("days of practice and a run of days", () => {
    const p = practiceDays([A("x:1", 50, 3), A("x:1", 50, 1), A("x:1", 50, 0)], NOW);
    expect(p).toEqual({ days: 3, run: 2, sinceLast: 0 });
  });
  it("milestones: earned from what's on the device", () => {
    const m = milestones([A("x:1", 40, 2), A("x:1", 90, 1)], 10, [{ at: at(9), n: 2 }, { at: at(1), n: 4 }], NOW);
    const got = Object.fromEntries(m.map((x) => [x.id, x.got]));
    expect(got).toEqual({ week: false, hundred: false, ten: true, better: true, brave: true });
  });
  it("skills from the kind of activity", () => {
    expect(skillOf("/cine/x")).toBe("listening");
    expect(skillOf("/sounds/r")).toBe("sounds");
    expect(skillOf("/spanish/es01")).toBe("speaking");
    const s = bySkill(["/cine/a", "/cine/b", "/spanish/es01"], new Set(["/cine/a"]));
    expect(s[0]).toMatchObject({ skill: "listening", done: 1, total: 2, pct: 50 });
  });
});

describe("sample report for people deciding (never anyone's own data)", async () => {
  const { demoData } = await import("@/lib/demo-report");
  const { levelReport } = await import("@/lib/level-report");
  it("an invented learner with the first badge, some A2, and a line that improved", () => {
    for (const course of ["es", "en"] as const) {
      const d = demoData(course, NOW);
      const r = levelReport(course, d.done, d.scores, d.earned, d.lastAt);
      expect(r.level, course).toBe("A1");
      expect(r.next?.cefr).toBe("A2");
      expect(improved(d.answers).length, course).toBeGreaterThan(0);
    }
  });
});

describe("28 Dec sprint", async () => {
  const { lockState } = await import("@/lib/report-extras");
  const { whyNotYet } = await import("@/lib/spanish");
  it("locked in = last two answers clean; everything else is still settling", () => {
    expect(lockState([A("a:1", 90, 3), A("a:1", 88, 1), A("a:2", 95, 2), A("a:3", 50, 2), A("a:3", 90, 1)])).toEqual({ locked: 1, settling: 2 });
  });
  it("why not yet: grammar, a missing word, close on sound, or not heard", () => {
    const base = { score: 60, target: "quiero un café", heard: "quiero café", traps: [] };
    expect(whyNotYet({ ...base, heard: "", words: [] })).toMatch(/Nothing came through/);
    expect(whyNotYet({ ...base, words: [{ word: "quiero", status: "ok" }, { word: "un", status: "missed" }, { word: "café", status: "ok" }] })).toMatch(/missing or not heard: un/);
    expect(whyNotYet({ ...base, words: [{ word: "quiero", status: "near" }, { word: "un", status: "ok" }, { word: "café", status: "ok" }] })).toMatch(/Every word was there; quiero/);
    expect(whyNotYet({ ...base, words: [], traps: [{ tag: "ser-estar", fix: "" }] })).toMatch(/grammar slipped: ser or estar/);
    expect(whyNotYet({ ...base, score: 90, words: [] })).toBe("");
  });
});

describe("first win and locked-in skipping", async () => {
  const { firstWinHit } = await import("@/components/FirstWin");
  it("the first phrase counts when most of its words are heard, in any reading", () => {
    expect(firstWinHit("es", ["hola que tal"])).toBe(true);
    expect(firstWinHit("es", ["ola", "Hola, ¿qué tal?"])).toBe(true);
    expect(firstWinHit("es", ["buenos días"])).toBe(false);
    expect(firstWinHit("en", ["hi how are you"])).toBe(true);
    expect(firstWinHit("en", ["hello"])).toBe(false);
  });
});
