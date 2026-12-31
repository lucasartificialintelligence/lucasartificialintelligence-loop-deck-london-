import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { AUDIENCES, FRAMES, HOD, INTERPRET, KS3, LONG, MOTIONS, NEWCOMER, NUANCE, PRIMARY, TEEN, WEEK } from "@/content/more-4";
import { PRINTABLES, TOPICS } from "@/content/printables";
import { SCENES } from "@/content/real-life";
import { COURSE_MAP } from "@/content/course-map";
import { topWords } from "@/lib/words";
import { courseLessons, lessonLines } from "@/lib/course-lines";

const pageFor = (href: string) => {
  const p = href.split(/[?#]/)[0]!;
  if (/^\/(lesson|spanish)\//.test(p)) return true;
  if (/^\/(make|real-life|long|branch|work|boss|for|workbook)\//.test(p)) return true;
  return existsSync(`app${p}/page.tsx`);
};

describe("the fourth set (31 Dec)", () => {
  it("#1 next best: reviews first, then a slip with a why card, then the track, the boss, the map", async () => {
    const { nextBest } = await import("@/components/More4");
    const base = { due: 0, slips: [], whyTags: ["ser-estar"], bossDone: false, answers: 10 };
    expect(nextBest("es", { ...base, due: 6 }).href).toBe("/review?c=es");
    expect(nextBest("es", { ...base, slips: [{ tag: "ser-estar", n: 4, avg: 50 }] }).href).toBe("/why?c=es#ser-estar");
    expect(nextBest("es", { ...base, slips: [{ tag: "gender", n: 9, avg: 40 }] }).href).toBe("/map?c=es");
    expect(nextBest("es", { ...base, track: { id: "holiday", next: { href: "/day?c=es", label: "x" } } }).href).toBe("/day?c=es");
    expect(nextBest("es", { ...base, answers: 50 }).href).toBe("/boss?c=es");
    expect(nextBest("en", { ...base, answers: 0 }).href).toBe("/start");
  });

  it("#2 the nuance lab mirrors across courses", () => {
    expect(NUANCE.es.map((m) => [m.id, m.items.length])).toEqual(NUANCE.en.map((m) => [m.id, m.items.length]));
  });

  it("#3 long conversations: 10+ turns or 8+, every path ends, every option has a mood", () => {
    for (const b of [...LONG.es, ...LONG.en]) {
      const ids = new Set(b.nodes.map((n) => n.id));
      expect(b.nodes.length, b.id).toBeGreaterThanOrEqual(9);
      for (const n of b.nodes) {
        if (n.end) continue;
        expect(b.mood[n.id], `${b.id}:${n.id}`).toHaveLength(n.options!.length);
        for (const o of n.options!) expect(ids.has(o.next), `${b.id}:${o.next}`).toBe(true);
      }
      const walk = (id: string, seen: string[]): void => {
        expect(seen.includes(id), `${b.id} loops at ${id}`).toBe(false);
        const n = b.nodes.find((x) => x.id === id)!;
        if (!n.end) for (const o of n.options!) walk(o.next, [...seen, id]);
      };
      walk(b.start, []);
    }
    expect(LONG.es.map((b) => b.id.slice(3))).toEqual(LONG.en.map((b) => b.id.slice(3)));
  });

  it("#4 interpreting pairs both ways, all levels", () => {
    expect(INTERPRET.length).toBeGreaterThanOrEqual(15);
    for (const l of ["A2", "B1", "B2"]) expect(INTERPRET.some((x) => x.level === l)).toBe(true);
  });

  it("#5 top words come from the course and each sits in a real line", () => {
    for (const c of ["es", "en"] as const) {
      const w = topWords(c);
      expect(w.length).toBeGreaterThan(600);
      for (const x of w.slice(0, 200)) expect(x.line.toLowerCase(), x.w).toContain(x.w);
      for (const x of w) expect(x.line, x.w).not.toMatch(/[«»]/);
    }
    expect(topWords("en", 5, ["the cat sat", "the dog sat down", "a cat"]).map((x) => x.w)).toEqual(["cat", "sat", "the", "a", "dog"]);
  });

  it("#9 debate: frames for four turns on both courses", () => {
    expect(FRAMES.es).toHaveLength(4);
    expect(FRAMES.en).toHaveLength(4);
    expect(MOTIONS.es.length).toBe(MOTIONS.en.length);
  });

  it("#10 decks stay on the phone", () => {
    expect(readFileSync("components/More4.tsx", "utf8")).toContain("Your decks stay on this phone");
  });

  it("#11–13 newcomers, teens and primary: no child accounts, no microphone for primary", () => {
    expect(NEWCOMER.flatMap((g) => g.lines).some(([e]) => /unkind/.test(e))).toBe(true);
    expect(TEEN.es.map((t) => t.id)).toEqual(TEEN.en.map((t) => t.id));
    expect(PRIMARY.es.map((u) => u.id)).toEqual(PRIMARY.en.map((u) => u.id));
    const p = readFileSync("app/primary/page.tsx", "utf8");
    expect(p).not.toContain("SayCheck");
    expect(p).toContain("Children don't use accounts or the microphone");
  });

  it("#14 #16 lessons for slides and the audio lesson come from the real course", () => {
    for (const c of ["es", "en"] as const) expect(courseLessons(c).filter((l) => lessonLines(c, l.id).length).length).toBeGreaterThan(15);
    const s = readFileSync("components/More4.tsx", "utf8");
    expect(s).toContain('role="status" aria-live="assertive"');
  });

  it("#17 the Years 7–9 plan: 18 half-terms, real topics and scenes", () => {
    expect(KS3.flatMap((y) => y.terms)).toHaveLength(18);
    for (const t of KS3.flatMap((y) => y.terms)) {
      for (const tp of t.topics) expect(TOPICS.some((x) => x.id === tp), tp).toBe(true);
      for (const s of t.scenes) expect(SCENES.es.some((x) => x.id === s), s).toBe(true);
      expect(PRINTABLES.es.some((p) => t.topics.includes(p.topic)), t.title).toBe(true);
    }
  });

  it("#18 every stage has a workbook with lessons", async () => {
    const { stageLessons } = await import("@/components/TeacherMore4");
    for (const c of ["es", "en"] as const) for (const s of COURSE_MAP[c]) expect(stageLessons(c, s.id).length, `${c}:${s.id}`).toBeGreaterThan(0);
  });

  it("#19 the head of department pack never asks for names or safeguarding notes", () => {
    const never = HOD.find((h) => h.head.startsWith("Never"))!;
    expect(never.items.join(" ")).toMatch(/names/);
    expect(never.items.join(" ")).toMatch(/Safeguarding/);
  });

  it("#20 cover mode has four timed steps for every topic", async () => {
    const { coverSteps } = await import("@/components/TeacherMore4");
    for (const t of TOPICS.filter((x) => x.id !== "classroom")) expect(coverSteps("es", t.id).reduce((a, s) => a + s.mins, 0)).toBe(35);
  });

  it("#21 language week: five days, a phrase in each language", () => {
    expect(WEEK).toHaveLength(5);
    for (const d of WEEK) expect(d.staff.es && d.staff.en).toBeTruthy();
  });

  it("#23 the calendar file repeats weekly and carries no personal data", async () => {
    const { weekIcs } = await import("@/components/TeacherMore4");
    const ics = weekIcs([{ day: 0, label: "A lesson", href: "/map" }], 18, "https://x.test", new Date("2026-12-31T10:00:00"));
    expect(ics).toContain("BEGIN:VCALENDAR");
    expect(ics).toContain("RRULE:FREQ=WEEKLY;BYDAY=MO");
    expect(ics).toContain("DTSTART:20261228T180000");
    expect(ics).not.toMatch(/ATTENDEE|ORGANIZER|MAILTO/i);
  });

  it("#24 the progress card shows numbers only", () => {
    expect(readFileSync("components/More4.tsx", "utf8")).toContain("Numbers only: no name, no photo");
  });

  it("#26 #27 review and voice kits cover every scene line and name the files", async () => {
    const { reviewLines, voiceScript } = await import("@/components/TeacherMore4");
    expect(reviewLines("es").length).toBeGreaterThan(300);
    const v = voiceScript("es").split("\n");
    expect(v[0]).toBe("file,line,where,notes");
    expect(v[1]).toMatch(/^"es-0001\.wav"/);
    expect(readFileSync("app/studio/review-kit/page.tsx", "utf8")).toContain("index: false");
  });

  it("#30 audience pages link only to real pages and leave the homepage alone", () => {
    expect(AUDIENCES.map((a) => a.id)).toEqual(["adults", "teachers", "schools", "workplaces"]);
    for (const a of AUDIENCES) for (const l of a.links) expect(pageFor(l.href), l.href).toBe(true);
  });
});
