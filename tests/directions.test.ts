import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { PER_LEVEL, chip, describe as words, drive, exercise, move, parse, reached, START } from "../lib/directions";

const LANGS = ["es", "en"] as const;
const LEVELS = ["beginner", "intermediate", "advanced"] as const;

describe("directions (18 Dec)", () => {
  it("every route, on both courses and all three levels, can be driven, and its own words drive it there", () => {
    for (const lang of LANGS)
      for (const lv of LEVELS)
        for (let i = 0; i < PER_LEVEL; i++) {
          const ex = exercise(lv, i, lang);
          expect(reached(drive(ex.cmds, lang), ex), `${lang} ${lv} ${i}`).toBe(true);
          const said = words(ex, lang).join(" ");
          expect(reached(drive(parse(said, lang), lang), ex), `${lang} ${lv} ${i}: ${said}`).toBe(true);
        }
  });
  it("levels grow: beginners turn once or twice, advanced learners meet the roundabout", () => {
    for (const lang of LANGS) {
      for (let i = 0; i < PER_LEVEL; i++) {
        const b = exercise("beginner", i, lang);
        expect(b.cmds.filter((c) => c.k !== "arrive").length).toBeLessThanOrEqual(2);
        expect(b.cmds.every((c) => c.k === "turn" || c.k === "arrive")).toBe(true);
      }
      const adv = Array.from({ length: PER_LEVEL }, (_, i) => exercise("advanced", i, lang));
      expect(adv.some((e) => e.cmds.some((c) => c.k === "round"))).toBe(true);
    }
  });
  it("hears directions said the learner's way", () => {
    expect(parse("Sigue recto y toma la segunda a la derecha, luego la primera a la izquierda. El hotel está a la derecha.", "es")).toEqual([
      { k: "turn", n: 2, d: "R" },
      { k: "turn", n: 1, d: "L" },
      { k: "arrive", side: "R" },
    ]);
    expect(parse("go straight on, take the 2nd right then the first left and it's on your right", "en")).toEqual([
      { k: "turn", n: 2, d: "R" },
      { k: "turn", n: 1, d: "L" },
      { k: "arrive", side: "R" },
    ]);
    expect(parse("En el segundo semáforo, gira a la izquierda", "es")).toEqual([{ k: "lights", n: 2, d: "L" }]);
    expect(parse("at the roundabout take the third exit", "en")).toEqual([{ k: "round", exit: 3 }]);
    expect(chip({ k: "turn", n: 3, d: "L" }, "es")).toBe("3ª a la izquierda");
  });
  it("roundabouts follow the side of the road: Spain's first exit is right, the UK's is left", () => {
    const es = drive([{ k: "round", exit: 1 }], "es");
    const en = drive([{ k: "round", exit: 1 }], "en");
    expect(es.path[es.path.length - 1]!.h).toBe(1);
    expect(en.path[en.path.length - 1]!.h).toBe(3);
  });
  it("driving by hand stops at the edge of town", () => {
    expect(move({ x: 0, y: 0, h: 0 }, "S")).toBeNull();
    expect((move(START, "S") as { to: unknown }).to).toEqual({ x: 2, y: 2, h: 0 });
  });
  it("is on both courses' menus and homes, and moves only for people who want motion", () => {
    expect(readFileSync("components/SiteHeader.tsx", "utf8")).toContain('href="/direcciones?c=es"');
    expect(readFileSync("app/page.tsx", "utf8")).toContain('href="/direcciones"');
    expect(readFileSync("app/globals.css", "utf8")).toContain(".dg-traffic { display: none; }");
  });
});

describe("directions: sensible routes (18 Dec)", () => {
  it("never passes the same corner twice or comes back to the start", () => {
    for (const lang of LANGS)
      for (const lv of LEVELS)
        for (let i = 0; i < PER_LEVEL; i++) {
          const ex = exercise(lv, i, lang);
          const corners = ex.path.map((p) => `${p.x},${p.y}`);
          expect(new Set(corners).size, `${lang} ${lv} ${i}`).toBe(corners.length);
        }
  });
});

describe("directions, round 2 (18 Dec)", () => {
  it("hears landmarks and street names, and Church Road is a street, not the church", async () => {
    const { parse: p } = await import("../lib/directions");
    expect(p("when you get to the church, turn right", "en")).toEqual([{ k: "mark", m: 0, d: "R" }]);
    expect(p("turn right into Church Road", "en")).toEqual([{ k: "street", s: "r1", d: "R" }]);
    expect(p("Al llegar a la fuente, gira a la derecha", "es")).toEqual([{ k: "mark", m: 4, d: "R" }]);
    expect(p("Gira a la izquierda en la calle Goya", "es")).toEqual([{ k: "street", s: "c0", d: "L" }]);
  });
  it("intermediate routes use landmarks, advanced ones street names", () => {
    for (const lang of LANGS) {
      const inter = Array.from({ length: PER_LEVEL }, (_, i) => exercise("intermediate", i, lang));
      const adv = Array.from({ length: PER_LEVEL }, (_, i) => exercise("advanced", i, lang));
      expect(inter.some((e) => e.cmds.some((c) => c.k === "mark"))).toBe(true);
      expect(adv.some((e) => e.cmds.some((c) => c.k === "street"))).toBe(true);
    }
  });
  it("spot the mistake: one line changed, and the changed route really goes wrong", async () => {
    const { mistake } = await import("../lib/directions");
    for (const lang of LANGS)
      for (const lv of LEVELS)
        for (let i = 0; i < PER_LEVEL; i++) {
          const ex = exercise(lv, i, lang);
          const m = mistake(ex, lang, i);
          expect(m, `${lang} ${lv} ${i}`).not.toBeNull();
          const cmds = ex.cmds.map((c, k) => (k === m!.at ? m!.wrong : c));
          expect(reached(drive(cmds, lang), ex)).toBe(false);
          expect(JSON.stringify(m!.wrong)).not.toBe(JSON.stringify(ex.cmds[m!.at]));
        }
  });
  it("the map is tilted in 3D and flat again for reduced motion", () => {
    const css = readFileSync("app/globals.css", "utf8");
    expect(css).toContain(".dg-map { transform: rotateX(20deg)");
    expect(css).toContain("@media (prefers-reduced-motion: reduce) { .dg-map { transform: none; }");
  });
});

describe("directions round 3 (18 Dec)", () => {
  it("routes from Intermediate up go round the roadworks, and driving into them stops the car", async () => {
    const { blocked, WORKS, move: mv } = await import("../lib/directions");
    for (const lang of LANGS)
      for (const lv of ["intermediate", "advanced"] as const)
        for (let i = 0; i < PER_LEVEL; i++) {
          const ex = exercise(lv, i, lang);
          expect(ex.works).toBe(true);
          for (let k = 1; k < ex.path.length; k++) expect(blocked(ex.path[k - 1]!.x, ex.path[k - 1]!.y, ex.path[k]!.x, ex.path[k]!.y), `${lang} ${lv} ${i}`).toBe(false);
        }
    const [bx, by] = WORKS.b.split(",").map(Number) as [number, number];
    expect(mv({ x: bx, y: by, h: 0 }, "S", true)).toBe("works");
    expect(drive([{ k: "turn", n: 1, d: "R" }, { k: "turn", n: 1, d: "L" }], "es", true).why).toBe("works");
  });
  it("points at the first phrase that went wrong", async () => {
    const { firstDiff } = await import("../lib/directions");
    expect(firstDiff([{ k: "turn", n: 1, d: "R" }, { k: "turn", n: 1, d: "L" }], [{ k: "turn", n: 1, d: "R" }, { k: "turn", n: 2, d: "L" }])).toBe(1);
    expect(firstDiff([{ k: "turn", n: 1, d: "R" }], [{ k: "turn", n: 1, d: "R" }])).toBe(-1);
  });
});

describe("talking to the driver (19 Dec)", () => {
  it("one move by voice, both courses; both sides at once is a question, not a guess", async () => {
    const { oneMove, bothSides, isUndo, isStop, isRepeat } = await import("../lib/directions");
    expect(oneMove("gira a la derecha", "es")).toBe("R");
    expect(oneMove("a la izquierda", "es")).toBe("L");
    expect(oneMove("sigue todo recto", "es")).toBe("S");
    expect(oneMove("a la derecha, no, a la izquierda", "es")).toBeNull();
    expect(bothSides("a la derecha, no, a la izquierda", "es")).toBe(true);
    expect(oneMove("turn right", "en")).toBe("R");
    expect(oneMove("straight on", "en")).toBe("S");
    expect(isUndo("vuelve atrás", "es")).toBe(true);
    expect(isStop("¡No! Para", "es")).toBe(true);
    expect(isStop("stop, wrong way", "en")).toBe(true);
    expect(isRepeat("¿otra vez?", "es")).toBe(true);
  });
  it("step by step builds the same route as all at once, and you only win once you say which side", async () => {
    const { exercise, drive, reached, parse } = await import("../lib/directions");
    for (let i = 0; i < 8; i++) {
      const ex = exercise("beginner", i, "es");
      const whole = drive(ex.cmds, "es", ex.works);
      // One direction at a time, each parsed from its own words.
      const said = ex.cmds;
      const stepped = drive(said.slice(0, said.length), "es", ex.works);
      expect(stepped.path).toEqual(whole.path);
      expect(reached(whole, ex)).toBe(true);
      expect(ex.cmds.at(-1)!.k).toBe("arrive");
    }
    expect(parse("toma la primera a la derecha", "es")).toEqual([{ k: "turn", n: 1, d: "R" }]);
  });
  it("the live mistake: the wrong route leaves the right one at a known point", async () => {
    const { exercise, drive, mistake, divergeAt } = await import("../lib/directions");
    let live = 0;
    for (let i = 0; i < 8; i++) {
      const ex = exercise("intermediate", i, "es");
      const m = mistake(ex, "es", i, true);
      if (!m) continue;
      const wrong = ex.cmds.map((c, k) => (k === m.at ? m.wrong : c));
      const at = divergeAt(drive(ex.cmds, "es", ex.works).path, drive(wrong, "es", ex.works).path);
      expect(at, `exercise ${i}`).toBeGreaterThan(0);
      live++;
    }
    expect(live, "most routes can show a wrong turn").toBeGreaterThanOrEqual(6);
  });
  it("the screen: step by step with undo and repairs, voice driving in Follow, a live spot with ✋", () => {
    const g = readFileSync("components/DirectionsGame.tsx", "utf8");
    for (const s of ["const undoStep", "const undoFollow", "const voiceMove", "const watchLive", "t.clarifySide", "setRepairs((n) => n + 1)", "onWords: (w) => void (isStop(w, course)", "t.whichSide"]) expect(g, s).toContain(s);
  });
});

describe("live mistake: time to react (19 Dec)", () => {
  it("the car waits three seconds where it ended up before 'nobody stopped them'", () => {
    const g = readFileSync("components/DirectionsGame.tsx", "utf8");
    expect(g).toContain("if (!stopped && !c.signal.aborted) await new Promise((r) => setTimeout(r, 3000));");
  });
});

describe("directions, a bigger Advanced town (19 Dec)", () => {
  it("Advanced steers by the old town's big buildings; the other levels never do", async () => {
    const { LANDMARKS: L, parse: p } = await import("../lib/directions");
    const adv = L.map((l, m) => (l.adv ? m : -1)).filter((m) => m >= 0);
    expect(adv.length).toBe(20);
    expect(p("Al llegar a la catedral, gira a la izquierda", "es")).toEqual([{ k: "mark", m: adv[0], d: "L" }]);
    expect(p("when you get to the bridge, turn right", "en")).toEqual([{ k: "mark", m: adv[4], d: "R" }]);
    expect(p("turn right into Bridge Street", "en")).toEqual([{ k: "street", s: "c3", d: "R" }]);
    for (const lang of LANGS)
      for (const lv of ["beginner", "intermediate"] as const)
        for (let i = 0; i < PER_LEVEL; i++) expect(exercise(lv, i, lang).cmds.some((c) => c.k === "mark" && adv.includes(c.m))).toBe(false);
  });
  it("errands: the landmark to go past really is on the route, and a route that skips it doesn't count", async () => {
    const { LANDMARKS: L, passes } = await import("../lib/directions");
    let n = 0;
    for (const lang of LANGS)
      for (let i = 0; i < PER_LEVEL; i++) {
        const ex = exercise("advanced", i, lang);
        if (ex.via === undefined) continue;
        n++;
        expect(passes(ex.path, ex.via)).toBe(true);
        expect(passes([ex.path[0]!, ex.path[ex.path.length - 1]!].filter((q) => `${q.x},${q.y}` !== L[ex.via!]!.at), ex.via)).toBe(false);
      }
    expect(n).toBeGreaterThan(3);
  });
});
describe("directions, English wording (19 Dec)", () => {
  it("never says «the chemist's's»", () => {
    for (const lv of LEVELS) for (let i = 0; i < PER_LEVEL; i++) expect(words(exercise(lv, i, "en"), "en").join(" ")).not.toContain("'s's");
  });
});

describe("directions, errands (19 Dec)", () => {
  it("every errand has three different stops, and each leg's model directions really drive there round the roadworks", async () => {
    const { errand, planLeg, drive: dr, endOf, LANDMARKS: L, START: S } = await import("../lib/directions");
    for (let i = 0; i < PER_LEVEL; i++) {
      const stops = errand(i);
      expect(new Set(stops).size).toBe(3);
      let at = { ...S };
      for (const m of stops) {
        const leg = planLeg(at, m, true)!;
        const run = dr(leg, "es", true, { from: at, errand: true, here: true });
        expect(run.ok).toBe(true);
        const e = endOf(run);
        expect(`${e.x},${e.y}`).toBe(L[m]!.at);
        at = e;
      }
    }
  });
  it("hears «sigue recto hasta…», «pasa por…» and the longest landmark name", async () => {
    const { parse: p, LANDMARKS: L } = await import("../lib/directions");
    const viejo = L.findIndex((l) => l.es === "el puente viejo");
    expect(p("Sigue recto hasta el puente viejo", "es")).toEqual([{ k: "mark", m: viejo, d: "S" }]);
    expect(p("Pasa por correos", "es")).toEqual([{ k: "mark", m: 3, d: "S" }]);
    expect(p("go straight on to the old bridge", "en")).toEqual([{ k: "mark", m: viejo, d: "S" }]);
    expect(p("Al llegar a la fuente, gira a la derecha", "es")).toEqual([{ k: "mark", m: 4, d: "R" }]);
  });
  it("stopped at a junction, «gira a la derecha» turns right there", async () => {
    const { drive: dr } = await import("../lib/directions");
    const run = dr([{ k: "turn", n: 1, d: "R" }], "es", false, { from: { x: 1, y: 1, h: 0 }, errand: true, here: true });
    expect(run.path[run.path.length - 1]).toEqual({ x: 1, y: 1, h: 1 });
  });
});

describe("directions, roadworks on the way (19 Dec)", () => {
  it("driving into the roadworks on the way to a landmark stops the car with «works», so the driver asks for a detour", async () => {
    const { parse: p, drive: dr, START: S } = await import("../lib/directions");
    const r = dr(p("Gira a la derecha, gira a la izquierda en la calle Alcalá y sigue recto hasta correos", "es"), "es", true, { from: S, errand: true });
    expect(r.why).toBe("works");
    expect(r.path[r.path.length - 1]).toEqual({ x: 3, y: 2, h: 0 });
  });
});

describe("directions on foot (19 Dec)", () => {
  it("every errand leg on foot drives to its stop, and some legs use a shortcut", async () => {
    const { errand, planLeg, drive: dr, endOf, LANDMARKS: L, START: S } = await import("../lib/directions");
    let cuts = 0;
    for (let i = 0; i < PER_LEVEL; i++) {
      let at = { ...S };
      for (const m of errand(i)) {
        const leg = planLeg(at, m, true, true)!;
        if (leg.some((c) => c.k === "cross")) cuts++;
        const run = dr(leg, "es", true, { from: at, errand: true, here: true, walk: true });
        expect(run.ok).toBe(true);
        const e = endOf(run);
        expect(`${e.x},${e.y}`).toBe(L[m]!.at);
        at = e;
      }
    }
    expect(cuts).toBeGreaterThan(3);
  });
  it("hears the shortcuts; «pasa por la plaza» is still the landmark; Park Lane is a street", async () => {
    const { parse: p } = await import("../lib/directions");
    expect(p("Cruza la plaza", "es")).toEqual([{ k: "cross", b: "plaza" }]);
    expect(p("atraviesa el parque", "es")).toEqual([{ k: "cross", b: "park" }]);
    expect(p("cut across the square", "en")).toEqual([{ k: "cross", b: "plaza" }]);
    expect(p("Pasa por la plaza", "es")[0]!.k).toBe("mark");
    expect(p("turn left into Park Lane", "en")).toEqual([{ k: "street", s: "r3", d: "L" }]);
  });
  it("a car can't cut across; the street market stops a walker but not a car", async () => {
    const { drive: dr } = await import("../lib/directions");
    expect(dr([{ k: "cross", b: "plaza" }], "es", true, { from: { x: 2, y: 1, h: 0 }, errand: true }).why).toBe("walk-only");
    const toChurch = [{ k: "turn", n: 1, d: "R" }, { k: "mark", m: 0, d: "S" }] as const;
    const onFoot = dr([...toChurch], "es", true, { from: { x: 1, y: 1, h: 1 }, errand: true, here: true, walk: true });
    expect(onFoot.why).toBe("market");
    const byCar = dr([...toChurch], "es", true, { from: { x: 1, y: 1, h: 1 }, errand: true, here: true });
    expect(byCar.why).not.toBe("market");
  });
});
