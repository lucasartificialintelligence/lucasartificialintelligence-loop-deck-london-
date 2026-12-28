import { describe, expect, it } from "vitest";
import { levelReport, verdict, AIM, headline, minutesFor, aboutMinutes } from "@/lib/level-report";
import { COURSE_MAP } from "@/content/course-map";

const hrefs = (c: "en" | "es", i: number) => [...new Set(COURSE_MAP[c][i]!.cando.flatMap((d) => d.links.map((l) => l.href)))];

describe("level report (27 Dec)", () => {
  it("a new learner: starting out, A1 next, the badge need spelt out", () => {
    const r = levelReport("es", new Set(), new Map());
    expect(r.level).toBeNull();
    expect(r.next?.cefr).toBe("A1");
    expect(verdict(r.next!, "en")).toMatch(/^Not started\. The badge needs \d+ of the \d+ activities \(80%, rounded up\)\.$/);
    expect(r.next!.todo.length).toBeGreaterThanOrEqual(3);
  });
  it("after the A1 badge: level A1, A2 next, and the to-do list holds exactly what's left", () => {
    const a1 = hrefs("es", 0);
    const r = levelReport("es", new Set(a1), new Map());
    expect(r.level).toBe("A1");
    expect(r.next?.cefr).toBe("A2");
    const a2 = r.stages[1]!;
    expect(a2.todo.length).toBe(a2.left);
    for (const t of a2.todo) expect(hrefs("es", 1)).toContain(t.href);
  });
  it("scores: the stage average, and lessons under the aim listed to improve, lowest first", () => {
    const a1 = hrefs("es", 0).filter((h) => h.startsWith("/spanish/"));
    const ids = a1.map((h) => h.split("/").pop()!);
    const scores = new Map([
      [ids[0]!, [50, 60]],
      [ids[1]!, [90, 100]],
    ]);
    const s = levelReport("es", new Set(), scores).stages[0]!;
    expect(s.accuracy).toBe(75);
    expect(s.weak.map((w) => [w.avg, w.tries])).toEqual([[55, 2]]);
    expect(AIM).toBe(75);
  });
  it("in progress with good scores: says how many of how many, and that scores are on target", () => {
    const a1 = hrefs("es", 0);
    const id = a1.find((h) => h.startsWith("/spanish/"))!.split("/").pop()!;
    const s = levelReport("es", new Set(a1.slice(0, 3)), new Map([[id, [83]]])).stages[0]!;
    expect(verdict(s, "en")).toBe(`3 done, ${s.need} needed: ${s.need - 3} more activities for the badge. Your scores are on target (83%): just keep going.`);
  });
  it("a stage done with low scores says so, in both languages", () => {
    const a1 = hrefs("es", 0);
    const id = a1.find((h) => h.startsWith("/spanish/"))!.split("/").pop()!;
    const s = levelReport("es", new Set(a1), new Map([[id, [40]]])).stages[0]!;
    expect(verdict(s, "en")).toMatch(/Stage done, but your scores average 40%/);
    expect(verdict(s, "es")).toMatch(/Etapa hecha, pero tu nota media es 40 %/);
  });
});

describe("level report, round three: one headline, time to the badge, what's holding you back", () => {
  it("leads with the single bottleneck and a time", () => {
    const r = levelReport("es", new Set(), new Map());
    expect(headline(r, "en")).toMatch(new RegExp(`^${r.next!.left} more activities to unlock A1 · about \\d+ min$`));
    expect(r.next!.minutesLeft).toBeGreaterThan(0);
    expect(aboutMinutes(2)).toBe(5);
    expect(aboutMinutes(37)).toBe(35);
  });
  it("time per activity: a lesson's own minutes, else a typical length", () => {
    expect(minutesFor("/spanish/es01")).toBeGreaterThan(0);
    expect(minutesFor("/cine/x")).toBe(4);
  });
  it("names the blocker: doing more, the scores, or both", () => {
    const a1 = hrefs("es", 0);
    const id = a1.find((h) => h.startsWith("/spanish/"))!.split("/").pop()!;
    expect(levelReport("es", new Set(), new Map([[id, [90]]])).next!.blocker).toBe("volume");
    expect(levelReport("es", new Set(), new Map([[id, [40]]])).next!.blocker).toBe("both");
    expect(levelReport("es", new Set(a1), new Map([[id, [40]]])).stages[0]!.blocker).toBe("accuracy");
  });
  it("the weakest point: the lowest-scoring lesson, else the first skill not started", () => {
    const a1 = hrefs("es", 0);
    const id = a1.find((h) => h.startsWith("/spanish/"))!.split("/").pop()!;
    expect(levelReport("es", new Set(), new Map([[id, [40]]])).weakest).toMatchObject({ why: "score", avg: 40 });
    expect(levelReport("es", new Set(), new Map()).weakest).toMatchObject({ why: "unstarted" });
  });
  it("quickest wins: three, shortest first", () => {
    const q = levelReport("es", new Set(), new Map()).next!.quick;
    expect(q.length).toBe(3);
    expect(q[0]!.min).toBeLessThanOrEqual(q[2]!.min);
  });
});
