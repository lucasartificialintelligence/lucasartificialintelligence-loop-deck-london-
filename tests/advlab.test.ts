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

describe("the C1–C2 path looks the part (18 Dec)", () => {
  it("skill covers, a skill ladder, stage banners and an Advanced labs menu group", async () => {
    const { readFileSync } = await import("node:fs");
    const { skillKey, SKILL_KEYS } = await import("../lib/profile");
    const page = readFileSync("app/start/page.tsx", "utf8");
    expect(page).toContain('className="skladder"');
    expect(page).toContain("<StageBanner");
    expect(page).toContain("<SkillCover kind={skillKey(s.href)!}");
    const cover = readFileSync("components/SkillCover.tsx", "utf8");
    for (const k of SKILL_KEYS) expect(cover).toContain(`case "${k}":`);
    // Every skill appears on the advanced path of both courses, so every ladder rung has steps.
    for (const learn of ["es", "en"] as const) {
      const keys = new Set(pathFor({ learn, level: "advanced", goal: "conversation" }).map((s) => skillKey(s.href)).filter(Boolean));
      expect([...keys].sort()).toEqual([...SKILL_KEYS].sort());
    }
    // Steps sharing a skill don't share a picture.
    const { variantOf } = await import("../lib/skill-variant");
    for (const learn of ["es", "en"] as const) {
      const steps = pathFor({ learn, level: "advanced", goal: "conversation" }).filter((s) => skillKey(s.href));
      const seen = new Set(steps.map((s) => `${skillKey(s.href)}:${variantOf(s.href)}`));
      expect(seen.size).toBe(steps.length);
    }
    const menu = readFileSync("components/SiteHeader.tsx", "utf8");
    for (const h of ["/briefing?c=es", "/pivot?c=es", '"/briefing"', '"/pivot"']) expect(menu).toContain(h);
    expect(menu).toContain("Advanced labs");
    expect(menu).toContain("Laboratorios avanzados");
  });
});
