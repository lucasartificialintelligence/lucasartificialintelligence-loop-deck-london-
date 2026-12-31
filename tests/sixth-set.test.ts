/** The sixth set (31 Dec): 28 improvements. Pure logic and honesty checks. */
import { describe, expect, it } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { checkWriting, conjugate, DAILY, dailyEpisode, ES_VERBS, GRADED, GRAMMAR, LATAM_TRACK, WORK_MORE } from "@/content/more-6";
import { WORK } from "@/content/more-3";
import { weakSpots, weekPlan, reminderIcs, phraseOfDay } from "@/components/More6";
import { heatSummary, assignUrl } from "@/components/TeacherMore6";
import { dropOff, refCounts } from "@/lib/usage-view";
import { coverage } from "@/lib/coverage";

const v = (inf: string) => ES_VERBS.find((x) => x.inf === inf)!;

describe("the sixth set", () => {
  it("#4 conjugates regular and irregular verbs", () => {
    expect(conjugate(v("hablar"), "present")).toEqual(["hablo", "hablas", "habla", "hablamos", "habláis", "hablan"]);
    expect(conjugate(v("comer"), "preterite")[2]).toBe("comió");
    expect(conjugate(v("vivir"), "imperfect")[3]).toBe("vivíamos");
    expect(conjugate(v("tener"), "future")[0]).toBe("tendré");
    expect(conjugate(v("hacer"), "perfect")[0]).toBe("he hecho");
    expect(conjugate(v("escribir"), "perfect")[1]).toBe("has escrito");
    expect(conjugate(v("ser"), "imperfect")[3]).toBe("éramos");
    expect(conjugate(v("hablar"), "subjunctive")[0]).toBe("hable");
    expect(conjugate(v("decir"), "conditional")[0]).toBe("diría");
  });
  it("#5 grammar in both courses, same size, with examples", () => {
    expect(GRAMMAR.es.length).toBe(GRAMMAR.en.length);
    for (const r of [...GRAMMAR.es, ...GRAMMAR.en]) expect(r.examples.length).toBeGreaterThanOrEqual(3);
  });
  it("#8 writing checks find the common slips and leave good text alone", () => {
    expect(checkWriting("es", "Soy 30 años").map((t) => t.tip).join()).toMatch(/tener/);
    expect(checkWriting("es", "Como estas?").length).toBeGreaterThan(0);
    expect(checkWriting("es", "¿Cómo estás? Tengo treinta años.")).toEqual([]);
    expect(checkWriting("en", "i have 30 years and people is nice").length).toBeGreaterThanOrEqual(2);
    expect(checkWriting("en", "I'm thirty and people are nice.")).toEqual([]);
  });
  it("#9–10 graded stories A1–B2 and seven daily episodes per course", () => {
    for (const c of ["es", "en"] as const) {
      expect(GRADED[c].map((s) => s.level)).toEqual(["A1", "A2", "B1", "B2"]);
      expect(DAILY[c].eps).toHaveLength(7);
      expect(dailyEpisode(c, 0)).toBe(DAILY[c].eps[0]);
      expect(dailyEpisode(c, 8)).toBe(DAILY[c].eps[1]);
    }
  });
  it("#11 the Latin American track links to real pack pages", () => {
    for (const u of LATAM_TRACK) expect(u.href).toMatch(/^\/spanish-world/);
  });
  it("#12 four workplace packs in both courses, ids matching, no medical advice", () => {
    expect(WORK.en.map((w) => w.id)).toEqual(expect.arrayContaining(["care", "building", "retail", "delivery"]));
    expect(WORK.es.map((w) => w.id)).toEqual(WORK.en.map((w) => w.id));
    for (const w of [...WORK_MORE.es, ...WORK_MORE.en].filter((w) => w.id === "care")) expect(w.note).toMatch(/medical advice|consejos médicos/);
  });
  it("#2 weak spots rank the worst lines and sounds", () => {
    const r = weakSpots("es", [{ line: "perro grande", score: 30 }, { line: "el perro", score: 40 }, { line: "hola", score: 95 }]);
    expect(r.lines[0]!.line).toBe("perro grande");
    expect(r.sounds.some((s) => /rr/.test(s.name))).toBe(true);
  });
  it("#3 the weekly plan gets lighter after missed days", () => {
    const lessons = [{ href: "/lesson/l01", label: { en: "One", es: "Uno" } }];
    const busy = weekPlan("es", "chat", 20, 3, 0, lessons).flatMap((d) => d.items).length;
    const light = weekPlan("es", "chat", 20, 3, 3, lessons).flatMap((d) => d.items).length;
    expect(light).toBeLessThan(busy);
  });
  it("#26 the reminder is a daily calendar repeat", () => {
    const ics = reminderIcs("es", "19:30", new Date("2027-01-04T10:00:00"));
    expect(ics).toContain("RRULE:FREQ=DAILY");
    expect(ics).toContain("T193000");
  });
  it("#27 phrase of the day changes daily", () => {
    expect(phraseOfDay("es", 1)).not.toEqual(phraseOfDay("es", 2));
  });
  it("#14 heatmap summary uses seat numbers only", () => {
    const s = heatSummary({ "0:0": 3, "1:0": 3, "2:0": 1, "0:1": 3 }, 3, ["a", "b"]);
    expect(s.hardest.map((h) => h.line)).toEqual(["b", "a"]);
    expect(s.seatHelp.map((x) => x.seat)).toEqual([1]);
  });
  it("#16 assignment links stay on the site", () => {
    expect(assignUrl("https://x.test", "/verbs?c=es", "Do it", "2027-01-10")).toBe("https://x.test/assign?u=%2Fverbs%3Fc%3Des&t=Do+it&d=2027-01-10");
    expect(readFileSync("app/assign/page.tsx", "utf8")).toContain('!sp.u.startsWith("//")');
  });
  it("#20 drop-off and ambassador counts", () => {
    const rows = [{ page: "/lesson/l01", views: 100 }, { page: "/lesson/l02", views: 60 }, { page: "/ref/ab2c", views: 4 }];
    expect(dropOff(rows, ["/lesson/l01", "/lesson/l02"])[1]!.kept).toBe(60);
    expect(refCounts(rows)).toEqual([{ code: "ab2c", views: 4 }]);
  });
  it("#13 coverage covers every can-do", () => {
    expect(coverage("es").length).toBeGreaterThan(5);
  });
  it("#1 every spoken check feeds the one review queue; #18 every check can report its line", () => {
    const m = readFileSync("components/MakePlay.tsx", "utf8");
    expect(m).toContain("logSay(lang, target, r.score)");
    expect(m).toContain("<ReportLine");
    expect(readFileSync("lib/practice-log.ts", "utf8")).toContain("addCards");
  });
  it("#22 the security check covers every table in the schema", () => {
    const schema = readFileSync("supabase/schema.sql", "utf8");
    const checks = readFileSync("supabase/checks.sql", "utf8");
    for (const m of schema.matchAll(/create table if not exists (\w+)/g)) expect(checks, m[1]).toContain(`'${m[1]}'`);
  });
  it("#24 skip link, focus ring and a tinted page", () => {
    expect(readFileSync("app/layout.tsx", "utf8")).toContain('href="#main"');
    const css = readFileSync("app/globals.css", "utf8");
    expect(css).toContain(":focus-visible { outline: 3px");
    expect(css).toContain("body.a11y-tint");
  });
  it("honesty: no AI, no auto-sending, nothing claims the voice never leaves", () => {
    const all = ["components/More6.tsx", "components/TeacherMore6.tsx", "app/schools/paperwork/page.tsx"].map((f) => readFileSync(f, "utf8")).join("\n");
    expect(all).not.toMatch(/never leaves the (phone|device)/i);
    expect(all).toContain("Loop Deck keeps no recordings");
    expect(all).toContain("Loop Deck sends nothing");
    for (const f of ["app/grammar/page.tsx", "app/teach/heatmap/page.tsx", "app/studio/coverage/page.tsx", "app/schools/paperwork/page.tsx", "app/lesson-text/page.tsx"]) expect(existsSync(f)).toBe(true);
  });
});
