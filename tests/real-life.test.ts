import { describe, expect, it } from "vitest";
import { SCENES, SPOT, THREE_WAYS, sceneLines } from "@/content/real-life";
import { sprintItem, numberEn } from "@/components/GymTools";
import { checkLine } from "@/components/MakePlay";
import { spanishTrack } from "@/lib/track";

describe("real life and the gym (30 Dec)", () => {
  it("both courses have the same scenes, in the same groups", () => {
    expect(SCENES.es.map((s) => s.group + s.steps.length)).toEqual(SCENES.en.map((s) => s.group + s.steps.length));
    expect(SCENES.es.filter((s) => s.group === "day")).toHaveLength(8);
    for (const s of [...SCENES.es, ...SCENES.en]) {
      expect(s.steps.length).toBeGreaterThanOrEqual(3);
      if (s.group !== "day") expect(s.steps.some((x) => x.interrupt), `${s.id} has an interruption`).toBe(true);
    }
  });
  it("each model line scores itself clean (so the check is fair)", () => {
    for (const c of ["es", "en"] as const) for (const l of sceneLines(c)) expect(checkLine(c, l, [l]).score, l).toBeGreaterThanOrEqual(85);
  });
  it("spot the difference: the two versions really differ by one detail", () => {
    for (const c of ["es", "en"] as const)
      for (const x of SPOT[c]) {
        const a = x.a.split(" ");
        const b = x.b.split(" ");
        expect(a.length).toBe(b.length);
        expect(a.filter((w, i) => w !== b[i])).toHaveLength(1);
      }
  });
  it("three ways: three different versions each", () => {
    for (const c of ["es", "en"] as const) for (const t of THREE_WAYS[c]) expect(new Set([t.polite, t.casual, t.brief]).size).toBe(3);
  });
  it("number sprints say numbers the way people say them", () => {
    const seq = (xs: number[]) => {
      let i = 0;
      return () => xs[i++ % xs.length]!;
    };
    expect(sprintItem("es", "price", seq([2.5 / 49, 2.5 / 5]))).toEqual({ see: "3,50 €", say: "tres euros con cincuenta" });
    expect(sprintItem("en", "price", seq([2.5 / 49, 2.5 / 5]))).toEqual({ see: "£3.50", say: "three pounds fifty" });
    expect(sprintItem("en", "time", seq([3.5 / 12, 3.5 / 6]))).toEqual({ see: "4:45", say: "It's quarter to five" });
    expect(sprintItem("es", "time", seq([0, 2.5 / 6]))).toEqual({ see: "1:30", say: "Es la una y media" });
    expect(numberEn(47)).toBe("forty seven");
  });
  it("Spanish-course scenes open in the Spanish course", () => {
    for (const s of SCENES.es) expect(spanishTrack(`/real-life/${s.id}`, null, null)).toBe(true);
    for (const s of SCENES.en) expect(spanishTrack(`/real-life/${s.id}`, null, null)).toBe(false);
  });
});

describe("the 30-idea build: learners, teachers, product", async () => {
  const { comebackLines, activeEvent, EVENTS } = await import("@/components/LearnerExtras");
  const { phraseKey } = await import("@/lib/phrase-key");
  const { homePhrase } = await import("@/lib/say");
  const { courseLessons } = await import("@/components/ProductExtras");
  const { lessonLines } = await import("@/components/TeacherExtras");
  const { TERM_PLAN, CPD } = await import("@/content/teachers");
  const { TOPICS, PRINTABLES } = await import("@/content/printables");
  const { PT_LESSONS } = await import("@/components/PtPilot");
  const { pieceChecked } = await import("@/lib/reviewed");
  it("the comeback warm-up starts with old wins, then two misses", async () => {
    const at = (n: number) => new Date(Date.UTC(2026, 11, n)).toISOString();
    const key = [...(await import("@/lib/traps")).esIndex().keys()][0]!;
    const key2 = [...(await import("@/lib/traps")).esIndex().keys()][1]!;
    const lines = comebackLines("es", [
      { key, lessonId: key.split(":")[0]!, score: 90, at: at(1) },
      { key, lessonId: key.split(":")[0]!, score: 92, at: at(2) },
      { key: key2, lessonId: key2.split(":")[0]!, score: 40, at: at(3) },
    ]);
    expect(lines.map((l) => l.why)).toEqual(["win", "miss"]);
  });
  it("seasonal events open on their dates", () => {
    expect(activeEvent(new Date(2026, 11, 30))?.id).toBe("winter");
    expect(activeEvent(new Date(2027, 0, 5))?.id).toBe("winter");
    expect(activeEvent(new Date(2027, 2, 15))?.id).toBe("spring");
    expect(activeEvent(new Date(2027, 6, 1))?.id).toBe("summer");
    expect(activeEvent(new Date(2027, 4, 20))).toBeNull();
    for (const e of EVENTS) for (const t of e.topic) for (const c of ["es", "en"] as const) expect(PRINTABLES[c].some((p) => p.id === `${c}-${t}`), `${c}-${t}`).toBe(true);
  });
  it("phrase keys are stable and per course", () => {
    expect(phraseKey("es", "Hola")).toBe(phraseKey("es", " Hola "));
    expect(phraseKey("es", "Hola")).not.toBe(phraseKey("en", "Hola"));
    expect(pieceChecked(PRINTABLES.es[0]!)).toBe(false);
  });
  it("take-home QR links resolve to their phrase; free text is cleaned", () => {
    expect(homePhrase("es", "0")).toBe("Buenas noches.");
    expect(homePhrase("en", "7")).toBe("Well done!");
    expect(homePhrase("es", undefined, "<b>hola</b>")).toBe("bhola/b");
  });
  it("every course has lessons to download and every lesson has lines for the whiteboard", () => {
    for (const c of ["es", "en"] as const) {
      const ls = courseLessons(c);
      expect(ls.length).toBeGreaterThan(10);
      expect(lessonLines(c, ls.find((l) => l.href.includes(c === "es" ? "/spanish/es01" : "/lesson/l01"))!.id).length).toBeGreaterThan(3);
    }
  });
  it("the term plan covers every teaching topic once; CPD has five modules", () => {
    const planned = TERM_PLAN.flatMap((u) => u.topics);
    expect(new Set(planned).size).toBe(planned.length);
    for (const t of TOPICS) if (t.id !== "seasonal") expect(planned, t.id).toContain(t.id);
    expect(CPD).toHaveLength(5);
  });
  it("the Portuguese pilot: three lessons of six lines", () => {
    expect(PT_LESSONS.map((l) => l.lines.length)).toEqual([6, 6, 6]);
  });
});
