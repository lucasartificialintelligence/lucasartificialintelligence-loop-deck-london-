import { describe, expect, it } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { BUILD_LONGER, COGNATES, MISSIONS, NAMES, QUICKFIRE, RESET_DAYS, SIGNS, SLANG_LADDER, SLIPS, WISH_IF, bedtimeLines, slipsIn, triesToLock } from "../content/ninth";
import { MORE_BRANCHES, STORIES_CHOICE } from "../content/conversations-more";
import { BRANCHES } from "../content/eighth";
import { AB_TESTS } from "../content/ab-tests";
import { PT_UNITS } from "../content/portuguese";
import { abCounts, abSide, csvLessons, hardLines, parseCsv, requestPackSnippet } from "../lib/studio-ninth";
import { challengeTotal, mergeHeat, parseHeat, termReport } from "../lib/teach-ninth";
import { checkLesson } from "../lib/validate";

const C = ["en", "es"] as const;
const all = JSON.stringify([COGNATES, BUILD_LONGER, QUICKFIRE, WISH_IF, SIGNS, NAMES, SLANG_LADDER, MISSIONS, SLIPS, MORE_BRANCHES, STORIES_CHOICE, AB_TESTS, PT_UNITS]);

describe("the ninth set (1 Jan 2027)", () => {
  it("content on both courses, with no jargon, nothing vulgar and no flat white", () => {
    for (const c of C) {
      expect(COGNATES[c].rules.length).toBeGreaterThanOrEqual(6);
      expect(BUILD_LONGER[c].every((b) => b.steps.length >= 4)).toBe(true);
      expect(QUICKFIRE[c].length).toBeGreaterThanOrEqual(10);
      expect(WISH_IF[c].length).toBeGreaterThanOrEqual(8);
      expect(SIGNS[c].length).toBe(10);
      expect(NAMES[c].length).toBe(10);
      expect(SLANG_LADDER[c].length).toBe(8);
      expect(MISSIONS[c].length).toBe(5);
    }
    expect(all).not.toMatch(/\b(verb|verbo|subjunctive|subjuntivo|tense|noun|sustantivo|adjective|adjetivo)\b/i);
    expect(all).not.toMatch(/boludo|pendejo|coño|\bcoger\b|\bcojo\b|cabrón|verga|chimba|gonorrea|\bshit|\bfuck|\bbloody\b/i);
    expect(all).not.toMatch(/flat white/i);
  });
  it("ten more conversations per course, so twelve with the first two, and a story", () => {
    for (const c of C) {
      expect(MORE_BRANCHES[c]).toHaveLength(10);
      expect(new Set([...BRANCHES[c], ...MORE_BRANCHES[c]].map((b) => b.id)).size).toBe(12);
      for (const b of [...MORE_BRANCHES[c], ...STORIES_CHOICE[c]]) {
        expect(b.nodes[b.start], b.id).toBeTruthy();
        for (const [k, n] of Object.entries(b.nodes)) {
          if (n.end) continue;
          expect(n.choices.length, `${b.id}.${k}`).toBeGreaterThan(0);
          for (const ch of n.choices) expect(b.nodes[ch.next], `${b.id}.${k} → ${ch.next}`).toBeTruthy();
        }
      }
    }
    expect(readFileSync("components/Eighth.tsx", "utf8")).toContain("branches ?? [...BRANCHES[course], ...MORE_BRANCHES[course]]");
  });
  it("the coach hears slips on both courses and nothing when the line was said right", () => {
    expect(slipsIn("es", "Estoy cansado.", "soy cansado")).toContain("ser-estar");
    expect(slipsIn("es", "la ciudad", "el ciudad")).toContain("el-la");
    expect(slipsIn("es", "Tengo treinta años.", "soy treinta")).toContain("age");
    expect(slipsIn("en", "I'm thirty.", "I have thirty years")).toContain("age");
    expect(slipsIn("en", "She works in a bank.", "she work in a bank")).toContain("s");
    expect(slipsIn("en", "People are really friendly.", "people is really friendly")).toContain("people");
    expect(slipsIn("en", "She works in a bank.", "She works in a bank")).toEqual([]);
    expect(slipsIn("es", "Estoy en casa.", "")).toEqual([]);
    expect(readFileSync("components/MakePlay.tsx", "utf8")).toContain("logCoach(lang, slipsIn(lang, target, h.text))");
  });
  it("bedtime: today's misses only, newest first, no repeats; time to lock counts tries", () => {
    const log = [
      { c: "en" as const, t: "a", s: 40, at: "2027-01-01T09:00:00Z" },
      { c: "en" as const, t: "b", s: 90, at: "2027-01-01T09:01:00Z" },
      { c: "en" as const, t: "a", s: 30, at: "2027-01-01T09:02:00Z" },
      { c: "en" as const, t: "c", s: 20, at: "2026-12-31T09:00:00Z" },
      { c: "es" as const, t: "d", s: 20, at: "2027-01-01T09:00:00Z" },
    ];
    expect(bedtimeLines(log, "en", "2027-01-01")).toEqual(["a"]);
    const r = triesToLock([
      { key: "x", score: 50 }, { key: "x", score: 90 }, { key: "x", score: 88 },
      { key: "y", score: 90 }, { key: "y", score: 95 },
      { key: "z", score: 90 },
    ]);
    expect(r.lines).toEqual([{ key: "y", tries: 2 }, { key: "x", tries: 3 }]);
    expect(r.average).toBe(2.5);
  });
  it("January reset: thirty days, every link a real page, no streak", () => {
    expect(RESET_DAYS).toHaveLength(30);
    for (const [h] of RESET_DAYS) expect(existsSync(`app${h}/page.tsx`), h).toBe(true);
    const src = readFileSync("components/Ninth.tsx", "utf8");
    expect(src).toContain("a missed day doesn't reset anything");
    expect(src).not.toMatch(/setStreak|streakDays/);
  });
  it("studio: hard lines, A/B sides and counts, CSV drafts that pass the lesson check, a pack snippet", () => {
    const rows = [
      { lesson: "l1", segment: "p1", attempts: 9, average: 30, flagged: 50, topFlag: "th" },
      { lesson: "l1", segment: "p2", attempts: 2, average: 10, flagged: 0, topFlag: null },
      { lesson: "l2", segment: "p1", attempts: 7, average: 80, flagged: 0, topFlag: null },
    ];
    expect(hardLines(rows).map((r) => r.segment)).toEqual(["p1"]);
    expect(abSide("device-1", "t")).toBe(abSide("device-1", "t"));
    const sides = new Set(Array.from({ length: 40 }, (_, i) => abSide(`d${i}`, "cafe-en")));
    expect(sides.size).toBe(2);
    expect(abCounts([{ page: "/ab/cafe-en/a", views: 10 }, { page: "/ab/cafe-en/a/done", views: 4 }, { page: "/ab/cafe-en/b", views: 8 }, { page: "/today", views: 99 }])).toEqual([{ test: "cafe-en", a: { start: 10, done: 4, rate: 40 }, b: { start: 8, done: 0, rate: 0 } }]);
    expect(parseCsv('a,b\n"x, y","say ""hi"""\n')).toEqual([{ a: "x, y", b: 'say "hi"' }]);
    const { lessons, errors } = csvLessons("lesson,title,title_es,goal_es,module,prompt_es,answer,also\ncafe-x,Café,Cafetería,Pedir en una cafetería.,0,Pide un té.,Could I have a tea?,A tea please\ncafe-x,,,,,Pide la cuenta.,Could I get the bill?,\nBad Id,,,,,x,y,\n");
    expect(errors).toHaveLength(1);
    expect(lessons).toHaveLength(1);
    expect(lessons[0]!.segments).toHaveLength(3);
    expect("lesson" in checkLesson(lessons[0])).toBe(true);
    expect(requestPackSnippet({ id: "req", title: "T", lines: [{ ask: "¿Cómo pido…?", model: "How do I ask…?" }] })).toContain('c("req-1"');
    for (const f of ["app/studio/requested/page.tsx", "app/studio/hard-lines/page.tsx", "app/studio/ab/page.tsx", "app/studio/import/page.tsx"]) expect(readFileSync(f, "utf8")).toContain("x-studio-pin");
    expect(readFileSync("app/studio/import/page.tsx", "utf8")).toContain("publish: false");
  });
  it("teachers: merged heatmaps, one shared challenge total with no ranking, term report from marks; seat numbers only", () => {
    const f = parseHeat(JSON.stringify({ kind: "loopdeck-heatmap", lesson: "l1", lines: ["Hola", "Adiós"], seats: 3, grid: { "0:0": 1, "1:0": 3, "2:0": 1, "0:1": 2 } }))!;
    expect(parseHeat("{}")).toBeNull();
    const m = mergeHeat([{ label: "Class 1", file: f }, { label: "Class 2", file: f }]);
    expect(m[0]).toMatchObject({ line: "Hola", marked: 6, gotShare: 67 });
    expect(challengeTotal({ 1: 5, 2: 10, 3: -2 }, 20)).toEqual({ total: 15, share: 75, done: false });
    const t = termReport({ "2": { Fluency: 4, Accuracy: 2, Range: 3, Pronunciation: 3 }, "1": {} });
    expect(t).toHaveLength(1);
    expect(t[0]!.seat).toBe(2);
    expect(t[0]!.next).toMatch(/slow down/);
    const src = readFileSync("components/Teacher9.tsx", "utf8");
    expect(src).not.toMatch(/\.sort\(\(a, b\) => \(?st\.tallies/);
    expect(src).not.toMatch(/name="pupil|pupil name|student name/i);
    expect(readFileSync("components/TeacherMore6.tsx", "utf8")).toContain("loopdeck-heatmap");
  });
  it("podcast feed is valid RSS and says it's empty until recordings exist; the Portuguese pilot is honest", () => {
    const rss = readFileSync("app/podcast.xml/route.ts", "utf8");
    expect(rss).toContain('<rss version="2.0">');
    expect(rss).toContain("No episodes yet");
    const pt = readFileSync("app/portuguese/page.tsx", "utf8");
    expect(pt).toContain("index: false");
    expect(pt).toMatch(/pilot/i);
    expect(pt).toMatch(/hasn't been checked by a native speaker/);
    expect(PT_UNITS.flatMap((u) => u.lines)).toHaveLength(40);
    expect(readFileSync("lib/pt-voice.ts", "utf8")).toContain('lang: "pt-PT"');
  });
  it("every new page exists", () => {
    for (const p of ["cognates", "build-longer", "quickfire", "wish-if", "signs", "names-places", "slang-ladder", "missions", "confidence", "bedtime", "reset", "time-to-lock", "coach", "tutor-handover", "story-choice", "requested", "podcast", "portuguese", "ab/[id]", "teach/challenge", "teach/department/overview", "teach/term-report"]) expect(existsSync(`app/${p}/page.tsx`), p).toBe(true);
  });
});

describe("1 Jan 2027 review: the gaps", () => {
  it("rescue lines gate conversations and stories, with a self-mark so there's no dead end", () => {
    const g = readFileSync("components/RepairGate.tsx", "utf8");
    expect(g).toContain("I said it");
    expect(g).toContain("Ya lo he dicho");
    for (const p of ["app/conversations/page.tsx", "app/story-choice/page.tsx"]) expect(readFileSync(p, "utf8")).toContain("<RepairGate course={course}>");
  });
  it("the goal shows on Today every day; travel on the Spanish course starts with a rescue", () => {
    expect(readFileSync("components/TodayPlan.tsx", "utf8")).toContain("For your goal:");
    expect(readFileSync("lib/profile.ts", "utf8")).toMatch(/travel: \[gs\("Rescue: the train's been cancelled", "\/spanish\/esr5"/);
  });
  it("2, 3 and 5 minute hands-free sessions on both courses; resume keeps the exact phrase", () => {
    expect(readFileSync("app/playlist/page.tsx", "utf8")).toContain("[2, 3, 5, 15, 20, 30]");
    expect(readFileSync("app/spanish/trayecto/page.tsx", "utf8")).toContain("[2, 3, 5, 10, 20, 30]");
    expect(readFileSync("components/Player.tsx", "utf8")).toContain("phraseId: seg.id, phrase: seg.answers[0]?.text");
  });
  it("Chrome or Edge named as best supported; one button deletes everything", () => {
    expect(readFileSync("components/CapabilityCheck.tsx", "utf8")).toContain("Best supported: Chrome or Edge");
    expect(readFileSync("components/More5.tsx", "utf8")).toContain("Delete everything");
  });
});
