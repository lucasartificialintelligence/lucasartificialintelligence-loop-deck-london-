import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { buildPlan, icsFor, poolsFor, studyDays, daysBetween, type Settings } from "../lib/revision";
import { classCalls } from "../lib/class-calls";
import { EPISODES } from "../lib/podcasts";

const calls = classCalls();
const pods = EPISODES.map((e) => ({ id: e.episode_id, title: e.title, lang: e.lang }));
const base = (o: Partial<Settings> = {}): Settings => ({ c: "es", kind: "speaking", name: "GCSE speaking", date: "2027-01-30", mins: 15, days: [1, 2, 3, 4, 5, 6], topics: [], time: "18:00", level: "intermediate", ...o });

describe("revision timetable (19 Dec)", () => {
  it("study days: from today, chosen weekdays only, never the exam day", () => {
    const d = studyDays("2026-12-19", "2026-12-26", [1, 3, 5]); // Mon, Wed, Fri
    expect(d).toEqual(["2026-12-21", "2026-12-23", "2026-12-25"]);
    expect(studyDays("2026-12-19", "2026-12-19", [0, 1, 2, 3, 4, 5, 6])).toEqual([]);
    expect(daysBetween("2026-12-19", "2027-01-30")).toBe(42);
  });
  it("every day has listening and speaking, fills the minutes, and ends with a run-through then a light day", () => {
    for (const c of ["es", "en"] as const) {
      const s = base({ c });
      const plan = buildPlan(s, poolsFor(s, calls, pods), "2026-12-19");
      expect(plan.length).toBeGreaterThan(20);
      for (const p of plan.slice(0, -2)) {
        expect(p.blocks.some((b) => b.type === "listen"), p.date).toBe(true);
        expect(p.blocks.some((b) => b.type === "speak"), p.date).toBe(true);
        const m = p.blocks.reduce((a, b) => a + b.mins, 0);
        expect(m, p.date).toBeGreaterThanOrEqual(s.mins - 2);
        expect(m, p.date).toBeLessThanOrEqual(s.mins + 10);
      }
      expect(plan.at(-2)!.mock).toBe(true);
      expect(plan.at(-1)!.light).toBe(true);
      // Real pages only, in this course.
      for (const p of plan) for (const b of p.blocks) expect(b.href, b.href).toMatch(/^\/(dictado|llamada|podcasts|calle|hotseat|sesenta|aeropuerto|citizenship|spanish|lesson|sounds|alphabet|roleplay|practice|test|briefing|pivot|ladder|repair|interrupt|tone|blind|radar|audit|dialects)/);
      // Keys are unique, so ticks stay put.
      const keys = plan.flatMap((p) => p.blocks.map((b) => b.key));
      expect(new Set(keys).size).toBe(keys.length);
    }
  });
  it("the learner's own topics become 60-second talks; citizenship adds the questions and a timed practice test", () => {
    const s = base({ topics: ["Mi familia", "Mi ciudad"] });
    const plan = buildPlan(s, poolsFor(s, calls, pods), "2026-12-19");
    const hot = plan.flatMap((p) => p.blocks).filter((b) => b.href.startsWith("/hotseat"));
    expect(hot.some((b) => b.href.includes(encodeURIComponent("Mi familia")))).toBe(true);
    expect(hot.every((b) => b.href.includes("c=es"))).toBe(true);
    const cz = base({ kind: "citizenship", c: "en" });
    const p2 = buildPlan(cz, poolsFor(cz, calls, pods), "2026-12-19");
    expect(p2.flatMap((p) => p.blocks).some((b) => b.type === "facts")).toBe(true);
    expect(p2.at(-2)!.blocks[0]!.href).toBe("/citizenship#test");
  });
  it("the path's own scenes are used for calls and dictations at its level", () => {
    const s = base({ level: "intermediate" });
    const pools = poolsFor(s, calls, pods);
    expect(pools.calls.length).toBeGreaterThanOrEqual(3);
    expect(pools.calls.length).toBeLessThan(calls.filter((x) => x.lang === "es").length);
    expect(pools.podcasts.length).toBe(3);
  });
  it("calendar file: one event per study day plus the exam day", () => {
    const s = base({ date: "2027-01-08" });
    const plan = buildPlan(s, poolsFor(s, calls, pods), "2026-12-19");
    const ics = icsFor(s, plan, "https://example.test");
    expect(ics.match(/BEGIN:VEVENT/g)!.length).toBe(plan.length + 1);
    expect(ics).toContain("DTSTART;VALUE=DATE:20270108");
    expect(ics).toContain("https://example.test/revision?c=es");
    expect(ics.startsWith("BEGIN:VCALENDAR\r\n")).toBe(true);
  });
  it("honest and local: no exam-board rules built in, nothing sent", () => {
    const all = ["lib/revision.ts", "components/Revision.tsx", "app/revision/page.tsx"].map((f) => readFileSync(f, "utf8")).join("\n");
    expect(all).not.toMatch(/\b(AQA|Edexcel|OCR|WJEC|Eduqas)\b/);
    expect(all).not.toMatch(/fetch\(|supabase/i);
    expect(readFileSync("app/hotseat/page.tsx", "utf8")).toContain("prompts={own ? [{ prompt: own, model: \"\" }]");
  });
});

describe("revision timetable: learn, hear, say (19 Dec)", () => {
  it("a normal day starts with the path step, then listening and speaking on the same scene", () => {
    const s = base({ mins: 20 });
    const plan = buildPlan(s, poolsFor(s, calls, pods), "2026-12-19");
    expect(plan[0]!.blocks.map((b) => b.type).slice(0, 3)).toEqual(["learn", "listen", "speak"]);
    expect(readFileSync("components/Revision.tsx", "utf8")).not.toMatch(/setF\(\{ \.\.\.f/);
  });
});

describe("revision timetable: no clash with the app's global classes (19 Dec)", () => {
  it("session cards use rev- names (the global .big is a 132px circle)", () => {
    const r = readFileSync("components/Revision.tsx", "utf8");
    expect(r).not.toMatch(/"big"|"mock"|"light"/);
    expect(r).toContain('big ? "rev-big" : ""');
  });
  it("the form (20 Dec): a live summary and run-up from the real plan, a rest-day nudge, topic ideas in plain words, no exam boards", async () => {
    const { readFileSync } = await import("node:fs");
    const src = readFileSync("components/Revision.tsx", "utf8");
    expect(src).toContain("const preview = useMemo");
    expect(src).toContain("rev-runup");
    expect(src).toContain("f.days.length === 7");
    expect(src).toContain("topicIdeas");
    expect(src).not.toMatch(/AQA|Edexcel|OCR|WJEC|Eduqas/);
    expect(src).toContain("CCSE + DELE A2");
  });
});
