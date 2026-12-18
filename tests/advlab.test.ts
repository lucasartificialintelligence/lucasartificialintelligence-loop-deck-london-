import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { BRIEFINGS, PIVOTS, checkBriefing, checkPivot } from "../lib/advlab";
import { pathFor, skillOf } from "../lib/profile";
import { stepLook } from "../lib/step-look";

describe("Pass it on and Concede and turn (18 Dec)", () => {
  it("both courses get the same labs, and every model answer passes its own check", () => {
    for (const c of ["es", "en"] as const) {
      expect(BRIEFINGS[c].length).toBe(4);
      expect(PIVOTS[c].length).toBe(5);
      for (const b of BRIEFINGS[c]) expect(checkBriefing(b, b.model).every((x) => x.ok), `${c} ${b.id}`).toBe(true);
      for (const p of PIVOTS[c]) {
        const r = checkPivot(c, p.model);
        expect(r.order, `${c} ${p.id}`).toBe(true);
        expect(r.banned, `${c} ${p.id}`).toEqual([]);
      }
    }
  });
  it("checks points by meaning-carrying words, not word for word", () => {
    const b = BRIEFINGS.es[0]!;
    const r = checkBriefing(b, "el fontanero viene el jueves, nada más");
    expect(r.map((x) => x.ok)).toEqual([true, false, false, false]);
    expect(checkBriefing(BRIEFINGS.es[2]!, "es a las 9 y avísale si vas antes").find((x) => x.label.includes("nine"))?.ok).toBe(true);
  });
  it("the two-beat move: grant first, then turn; «pero» and «but» are caught", () => {
    expect(checkPivot("es", "sin embargo, reconozco que tienes razón").order).toBe(false);
    expect(checkPivot("es", "reconozco que sí, pero no").banned).toEqual(["pero"]);
    expect(checkPivot("en", "fair enough. However, it's cheaper").order).toBe(true);
    expect(checkPivot("en", "yes but no").banned).toEqual(["but"]);
    // Shown to learners as written (with accents); matched without them.
    expect(checkPivot("es", "es cierto que cuesta. Aun asi, merece la pena").turn).toBe("aun así");
  });
  it("sits on the Advanced path on both courses, each step tagged with its skill", () => {
    expect(existsSync("app/briefing/page.tsx") && existsSync("app/pivot/page.tsx")).toBe(true);
    for (const learn of ["es", "en"] as const) {
      const steps = pathFor({ learn, level: "advanced", goal: "conversation" });
      const hrefs = steps.map((s) => s.href.split("?")[0]);
      expect(hrefs).toContain("/briefing");
      expect(hrefs).toContain("/pivot");
      const warm = steps.findIndex((s) => /optional|opcional/i.test(s.stage ?? ""));
      for (const s of steps.slice(0, warm)) expect(s.skill, s.href).toBeTruthy();
      for (const s of steps) expect(stepLook(s.href).icon).not.toBe("🎬");
    }
    expect(skillOf("/briefing?c=es", "en")).toBe("📨 Mediate");
    expect(pathFor({ learn: "es", level: "intermediate", goal: "conversation" }).every((s) => !s.skill)).toBe(true);
  });
});
