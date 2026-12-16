import { describe, expect, it } from "vitest";
import { ALL_LESSONS, CORE_LESSONS } from "../lib/lessons-list";
import { checkLesson, recordable } from "../lib/validate";
import { meters, moduleRows, readinessIndex, results, slides, spokenBriefing, trend, weekOf } from "../lib/results";
import { history, monthlyTest, weeklyTest, weekId } from "../lib/periodic";
import { chunk, gradeTap, tapItems } from "../lib/tap";
import { TAG_ES } from "../lib/tags-es";
import type { Attempt, Tag } from "../lib/types";

const now = new Date("2026-12-16T12:00:00Z");
const at = (o: Partial<Attempt> & { tags?: Tag[] }): Attempt & { tags?: Tag[] } => ({ lessonId: "l01", segmentId: "p01", at: now.toISOString(), target: "", heard: "x", matched: null, street: false, scores: { accuracy: 80, completeness: 80, flow: 80, rhythm: null, overall: 80 }, timing: { ms: 1, wordsPerSec: 2, pauses: 0 }, flags: [], words: [], engine: "device", ...o });
const sc = (n: number) => ({ accuracy: n, completeness: n, flow: n, rhythm: null, overall: n });
const valid = (l: Parameters<typeof checkLesson>[0]) => {
  const r = checkLesson(l);
  expect("error" in r ? r.error : "ok").toBe("ok");
  const ids = recordable(l as never).map((x) => x.id);
  expect(new Set(ids).size).toBe(ids.length);
};

describe("results", () => {
  const attempts = [
    ...["p01", "p02", "p03"].map((id) => at({ segmentId: id, scores: sc(85) })),
    ...["p01", "p02"].map((id) => at({ lessonId: "l02", segmentId: id, scores: sc(60), tags: ["gonna"] })),
    ...["d1", "d2", "d3"].map((id) => at({ lessonId: "lab-decode", segmentId: id, kind: "decode", scores: sc(70) })),
  ];
  it("passes a module at 75% over three lines, and says how far the others are", () => {
    const rows = moduleRows(attempts, CORE_LESSONS);
    expect(rows[0]).toMatchObject({ module: 1, status: "passed", pointsAway: 0 });
    expect(rows[1]).toMatchObject({ module: 2, status: "going", score: 60, pointsAway: 15 });
    expect(rows[2]!.status).toBe("next");
    expect(rows[3]!.status).toBe("not-started");
  });
  it("weighs the meters into one readiness index, against the learner's own goal", () => {
    const m = meters(attempts);
    expect(m.ear).toBe(70);
    expect(readinessIndex({ speaking: 80, ear: 60, rhythm: null, habits: null })).toBe(71);
    expect(readinessIndex({ speaking: 80, ear: null, rhythm: null, habits: null })).toBeNull();
    const r = results(attempts, CORE_LESSONS, { name: "la prueba de acceso", pass: 80 }, now);
    expect(r.pointsLeft).toBe(Math.max(0, 80 - r.index!));
    expect(r.passedCount).toBe(1);
    expect(r.actions[0]!.href).toBe("/lesson/l02");
  });
  it("makes six slides, and says the goal readiness is an estimate", () => {
    const r = results(attempts, CORE_LESSONS, { name: "la prueba de acceso", pass: 80 }, now);
    const d = slides(r, (t) => TAG_ES[t]);
    expect(d).toHaveLength(6);
    expect(d[3]!.title).toMatch(/la prueba de acceso/);
    expect(d[3]!.lines.join(" ")).toMatch(/no una nota oficial/);
  });
  it("speaks the results as a lesson the player can play, with one drill", () => {
    const r = results(attempts, CORE_LESSONS, undefined, now);
    const practice = CORE_LESSONS[1]!.segments.find((s) => s.kind === "prompt") as never;
    const l = spokenBriefing(r, (t) => TAG_ES[t], practice);
    valid(l);
    expect(l.segments.some((s) => s.kind === "prompt")).toBe(true);
    expect(spokenBriefing(results([], CORE_LESSONS, undefined, now), (t) => TAG_ES[t], null).segments[0]!.kind).toBe("say");
  });
  it("buckets the trend by week (Monday) and month", () => {
    expect(weekOf(new Date("2026-12-16T12:00:00Z"))).toBe("2026-12-14");
    const t = trend([at({ scores: sc(70) }), at({ at: "2026-12-08T10:00:00Z", scores: sc(60) })], now);
    expect(t.weeks.map((w) => w.score)).toEqual([null, null, 60, 70]);
    expect(t.months[2]).toEqual({ label: "2026-12", score: 65 });
  });
});

describe("weekly and monthly tests", () => {
  it("builds valid tests with nothing done yet, and from the learner's own lessons", () => {
    valid(weeklyTest([], ALL_LESSONS, [], now));
    valid(monthlyTest([], ALL_LESSONS, now));
    const done = [at({ lessonId: "l05", segmentId: "p03", scores: sc(40) }), at({ lessonId: "l06", segmentId: "p01" })];
    const w = weeklyTest(done, ALL_LESSONS, [], now);
    valid(w);
    expect(w.id).toBe(weekId(now));
    expect(w.segments.some((s) => s.id === "l05.p03")).toBe(true);
    const m = monthlyTest(done, ALL_LESSONS, now);
    valid(m);
    expect(m.segments.filter((s) => s.id.startsWith("lab-traps.")).length).toBe(3);
  });
  it("keeps the history of each kind, for the delta", () => {
    const h = history([at({ lessonId: "wk-2026-12-07", scores: sc(60) }), at({ lessonId: "wk-2026-12-14", scores: sc(72) }), at({ lessonId: "mo-2026-12" })], "wk");
    expect(h).toEqual([{ id: "wk-2026-12-07", score: 60 }, { id: "wk-2026-12-14", score: 72 }]);
  });
});

describe("tap mode", () => {
  it("mixes ear picks, chunk order and spot-the-habit from the course's lines", () => {
    const items = tapItems(ALL_LESSONS, 42);
    expect(items).toHaveLength(10);
    expect(new Set(items.map((i) => i.kind))).toEqual(new Set(["ear", "order", "habit"]));
    for (const i of items) if (i.kind !== "order") expect(i.options[i.answer]).toBeDefined();
  });
  it("grades choices and chunk order", () => {
    expect(chunk("Can I get a flat white to take away")).toEqual(["Can I get", "a flat white", "to take away"]);
    const order = { kind: "order" as const, id: "x", es: "", chunks: ["a", "b", "c"], tags: [], explain: "" };
    expect(gradeTap(order, ["a", "b", "c"])).toEqual({ score: 100, right: true });
    expect(gradeTap(order, ["b", "a", "c"]).score).toBe(33);
    const pick = { kind: "habit" as const, id: "y", es: "", options: ["x", "y"], answer: 1, tags: [], explain: "" };
    expect(gradeTap(pick, 1).right).toBe(true);
  });
});
