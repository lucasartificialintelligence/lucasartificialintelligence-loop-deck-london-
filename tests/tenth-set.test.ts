import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import * as T from "../content/tenth";
import { SUBJECTS } from "../content/subjects";
import { PT_UNITS, WHICH_PT } from "../content/portuguese";
import { WORK } from "../content/more-3";
import { contentGaps, mergeTerm, parseTerm, reviewItems } from "../lib/tenth";
import { monthStats } from "../components/Tenth";

const C = ["en", "es"] as const;
const all = JSON.stringify(T);

describe("the tenth set (1 Jan 2027, late)", () => {
  it("both courses have every drill; nothing vulgar, no jargon, no flat white, no exam boards", () => {
    for (const c of C) {
      for (const x of [T.INTERRUPT, T.MY_DAY, T.ASK_BACK, T.SPEED_LINES, T.ACCENT_LINES, T.PICTURE_STORIES, T.EMAILS, T.SMALL_TALK, T.COMPLAINTS, T.OVERHEARD, T.ANNOUNCEMENTS, T.NOISY_NUMBERS, T.CAN_DO, T.PHONE_CALLS, T.VOICEMAIL]) expect((x as Record<string, unknown[]>)[c].length, c).toBeGreaterThan(0);
      for (const s of T.PICTURE_STORIES[c]) expect(s.panels).toHaveLength(4);
      for (const l of [...T.OVERHEARD[c], ...T.ANNOUNCEMENTS[c]]) expect(l.answer).toBeLessThan(l.options.length);
    }
    expect(all).not.toMatch(/boludo|pendejo|coño|\bcoger\b|\bcojo\b|cabrón|\bshit|\bfuck/i);
    expect(all).not.toMatch(/\b(verb|noun|adjective|subjunctive|tense)\b/i);
    expect(all).not.toMatch(/flat white/i);
    expect(all).not.toMatch(/\b(AQA|Edexcel|OCR|WJEC)\b/);
  });
  it("an interview for every one of the 16 jobs, on both courses, that always reaches an end", () => {
    for (const c of C) {
      expect(WORK[c].length).toBe(16);
      for (const j of WORK[c]) {
        const b = T.interviewFor(c, j.title);
        for (const n of Object.values(b.nodes)) for (const ch of n.choices) expect(b.nodes[ch.next], `${j.id} → ${ch.next}`).toBeTruthy();
        expect(Object.values(b.nodes).some((n) => n.end)).toBe(true);
      }
    }
  });
  it("Can I do it? links to real pages; subjects gained four topics and sentence starters", () => {
    for (const c of C) for (const x of T.CAN_DO[c]) expect(existsSync(`app${x.href.split("?")[0]}/page.tsx`), x.href).toBe(true);
    const ids = SUBJECTS.flatMap((s) => [...s.ks3, ...s.ks4].map((t) => t.id));
    for (const id of ["algfrac", "motion", "tudors", "plates"]) expect(ids).toContain(id);
    for (const s of SUBJECTS) expect(T.BUILDERS[s.id]?.length, s.id).toBeGreaterThanOrEqual(3);
    expect(T.COMMAND_WORDS.map((w) => w[0])).toEqual(expect.arrayContaining(["Evaluate", "Justify", "Annotate"]));
  });
  it("monthly snapshot, department term merge, native review and content gaps", () => {
    const log = [
      { c: "en" as const, t: "a", s: 80, at: "2027-01-02T10:00:00Z" },
      { c: "en" as const, t: "a", s: 40, at: "2027-01-03T10:00:00Z" },
      { c: "en" as const, t: "b", s: 90, at: "2026-12-30T10:00:00Z" },
    ];
    expect(monthStats(log, "en", "2027-01")).toEqual({ tries: 2, lines: 1, avg: 60, clean: 1 });
    const f = parseTerm(JSON.stringify({ kind: "loopdeck-term", course: "es", marks: { "1": { Fluency: 4, Accuracy: 2 }, "2": { Fluency: 2 }, "3": {} } }))!;
    expect(parseTerm("[]")).toBeNull();
    expect(mergeTerm([{ label: "Class 1", file: f }])).toEqual([{ label: "Class 1", seats: 2, avg: { Fluency: 3, Accuracy: 2 } }]);
    const r = reviewItems();
    expect(new Set(r.map((x) => x.id)).size).toBe(r.length);
    expect(r.some((x) => x.pack === "Portuguese pilot")).toBe(true);
    const g = contentGaps();
    expect(g.length).toBeGreaterThan(20);
    expect(Math.min(g[0]!.es, g[0]!.en)).toBeLessThanOrEqual(Math.min(g.at(-1)!.es, g.at(-1)!.en));
  });
  it("Portuguese pilot: eight units, a which-Portuguese note, still a pilot", () => {
    expect(PT_UNITS).toHaveLength(8);
    expect(WHICH_PT.length).toBeGreaterThanOrEqual(3);
    const p = readFileSync("app/portuguese/page.tsx", "utf8");
    expect(p).toContain("index: false");
    expect(p).toContain("Which Portuguese is this?");
  });
  it("every new page exists; the family letter keeps the approved voice wording", () => {
    for (const p of ["shadow-talk", "jump-in", "phone-call", "picture-story", "my-day", "ask-back", "speed-ladder", "accent-switch", "interview", "email-reply", "small-talk", "complaint-ladder", "overheard", "announcements", "numbers-noise", "snapshot", "can-do", "coach-playlist", "subjects/command-words", "subjects/letter", "teach/topic-card", "teach/quiz", "teach/starter-maker", "teach/department/term", "studio/native-review", "studio/gaps"]) expect(existsSync(`app/${p}/page.tsx`), p).toBe(true);
    const l = readFileSync("app/subjects/letter/page.tsx", "utf8");
    expect(l).toContain("Loop Deck keeps no recordings of anyone's voice");
    expect(readFileSync("components/Tenth2.tsx", "utf8")).not.toMatch(/pupil name|student name/i);
  });
});
