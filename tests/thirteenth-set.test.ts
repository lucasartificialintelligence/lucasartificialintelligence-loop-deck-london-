import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import * as T from "../content/thirteenth";
import { agreement, moderate, moveUp, placeProgress, rareWords, released, topicIcs } from "../lib/thirteenth";
import { parseStemName } from "../components/Thirteenth2";

const C = ["en", "es"] as const;
const all = JSON.stringify(T);

describe("the thirteenth set (2 Jan 2027)", () => {
  it("both courses; nothing vulgar; no jargon; no flat white; emergency numbers only where they belong", () => {
    for (const x of [T.NEGOTIATE, T.CAR_HIRE, T.LOST, T.LIFE_EVENTS, T.COMPLIMENTS, T.WEATHER_PLANS, T.CONTINUE, T.GRADED, T.PHONE_IN, T.ECHO, T.STRESS, T.MAP_PLACES]) for (const c of C) expect((x as Record<string, unknown[]>)[c].length, c).toBeGreaterThan(0);
    for (const c of C) expect(T.GRADED[c].map((g) => g.level)).toEqual(["A1", "A2", "B1"]);
    expect(all).not.toMatch(/boludo|pendejo|coño|\bcoger\b|\bcojo\b|cabrón|\bshit|\bfuck/i);
    expect(all).not.toMatch(/\b(verb|noun|adjective|subjunctive|tense)\b/i);
    expect(all).not.toMatch(/flat white/i);
    expect(JSON.stringify(T.LOST)).toMatch(/112/);
    expect(JSON.stringify(T.LOST)).toMatch(/999.*101/);
  });
  it("calendar file: one weekly event per topic, on the right day", () => {
    const ics = topicIcs([{ title: "Loop Deck: Review", day: 2, hour: 8, url: "https://x/review" }], new Date(2027, 0, 4));
    expect(ics).toContain("BEGIN:VCALENDAR");
    expect(ics).toContain("RRULE:FREQ=WEEKLY;BYDAY=WE");
    expect(ics).toContain("DTSTART:20270106T080000");
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(1);
  });
  it("move-up is a suggestion from 100 lines at 80%; a place locks a line after two good tries", () => {
    expect(moveUp(Array(100).fill({ s: 85 }), 120).ready).toBe(true);
    expect(moveUp(Array(100).fill({ s: 60 }), 120).ready).toBe(false);
    expect(moveUp([{ s: 90 }], 10)).toMatchObject({ ready: false, need: 90 });
    expect(placeProgress([{ t: "a", s: 80 }, { t: "a", s: 75 }, { t: "b", s: 90 }], ["a", "b"])).toEqual({ locked: 1, of: 2 });
  });
  it("moderation flags gaps of two or more; agreement counts within one point", () => {
    const a = { "1": { Fluency: 4, Accuracy: 2 }, "2": { Fluency: 3 } };
    const b = { "1": { Fluency: 2, Accuracy: 3 }, "2": { Fluency: 3 } };
    expect(moderate(a, b)).toEqual([{ seat: 1, crit: "Fluency", a: 4, b: 2 }]);
    expect(agreement(a, b)).toBe(67);
  });
  it("word levels: common words pass, rare ones are flagged, Spanish forms map to their dictionary word", () => {
    expect(rareWords("I want a coffee, please.", "en")).toEqual([]);
    expect(rareWords("The hypotenuse is long.", "en")).toContain("hypotenuse");
    expect(rareWords("Quiero un café.", "es")).not.toContain("quiero");
  });
  it("release calendar, bulk file names, and no overwriting", () => {
    expect(released({ x: "2027-02-01" }, "x", "2027-01-15")).toBe(false);
    expect(released({ x: "2027-02-01" }, "x", "2027-02-01")).toBe(true);
    expect(released({}, "y", "2027-01-01")).toBe(true);
    expect(parseStemName("l01__p3__a.wav")).toEqual({ lessonId: "l01", segmentId: "p3", voice: "a" });
    expect(parseStemName("hello.wav")).toBeNull();
    expect(readFileSync("app/api/studio/stem/route.ts", "utf8")).toContain("upsert: false");
    expect(readFileSync("app/life/page.tsx", "utf8")).toContain("released(RELEASES, p.id, today)");
  });
  it("Italian is a labelled, noindexed pilot on its own voice; Portuguese gets listening", () => {
    const it = readFileSync("app/italian/page.tsx", "utf8");
    expect(it).toContain("index: false");
    expect(it).toMatch(/hasn't been checked by a native speaker/);
    expect(T.IT_UNITS.flatMap((u) => u.lines)).toHaveLength(20);
    expect(T.PT_LISTEN.every((x) => x.answer < x.options.length)).toBe(true);
  });
  it("teacher tools carry no pupil names; every new page exists", () => {
    const t = readFileSync("components/Thirteenth2.tsx", "utf8");
    expect(t).toContain("no pupil names");
    expect(t).not.toMatch(/pupil name:|student name/i);
    for (const p of ["scenario-cards", "negotiate", "car-hire", "lost-property", "life-events", "compliments", "weather-plans", "story-continue", "graded-listening", "phone-in", "echo", "stress-meaning", "subjects/maths-aloud", "subjects/method", "subjects/explain", "subjects/family", "phrase-map", "move-up", "topic-reminders", "newcomer/timetable", "teach/observe", "teach/moderate", "teach/pair-levels", "teach/soundboard", "studio/bulk-stems", "studio/word-levels", "studio/releases", "studio/tags", "italian", "portuguese/listening"]) expect(existsSync(`app/${p}/page.tsx`), p).toBe(true);
  });
});
