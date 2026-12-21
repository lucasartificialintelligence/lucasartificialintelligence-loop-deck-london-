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
    // 21 Dec: the labs are reached through the Advanced speaking module, which the menus link (tests/discoverable.test.ts).
    const mod = readFileSync("content/advanced-module.ts", "utf8");
    expect(menu).toContain('href="/advanced?c=es"');
    expect(menu).toContain('href="/advanced"');
    for (const h of ['"/briefing"', '"/pivot"']) expect(mod).toContain(h);
    expect(menu).toContain("Advanced speaking (C1–C2)");
    expect(menu).toContain("Inglés avanzado (C1–C2)");
  });
});

describe("devil's advocate ladder, repair clinic and line icons (18 Dec)", () => {
  it("every model answer passes its own rung or repair check, on both courses", async () => {
    const { LADDERS, REPAIRS, checkRung, checkRepair } = await import("../lib/advlab");
    for (const c of ["es", "en"] as const) {
      expect(LADDERS[c].length).toBe(3);
      expect(REPAIRS[c].length).toBe(5);
      for (const l of LADDERS[c]) l.rungs.forEach((r, i) => expect(checkRung(c, i as 0 | 1 | 2, r.model).ok, `${c} ${l.id} ${i}`).toBe(true));
      for (const r of REPAIRS[c]) {
        const x = checkRepair(c, r.model);
        expect(!!x.move && x.apologies <= 2 && x.onward, `${c} ${r.id}`).toBe(true);
      }
    }
  });
  it("the rules tighten: crutch words caught on push 2, formality needed on push 3", async () => {
    const { checkRung, checkRepair } = await import("../lib/advlab");
    expect(checkRung("es", 0, "bueno pues yo creo que sí que merece la pena").ok).toBe(true);
    expect(checkRung("es", 1, "bueno pues yo creo que sí que merece la pena").crutch).toEqual(["bueno"]);
    expect(checkRung("es", 2, "creo que deberías probarlo durante tres meses").ok).toBe(false);
    expect(checkRung("en", 2, "With respect, I'd suggest a three month trial").formal).toBe("with respect");
    expect(checkRepair("en", "sorry sorry I'm so sorry").apologies).toBe(3);
  });
  it("both sit in Stage 3 (now «Hold the floor»), with their own covers, and in the menus with line icons", async () => {
    const { readFileSync, existsSync } = await import("node:fs");
    expect(existsSync("app/ladder/page.tsx") && existsSync("app/repair/page.tsx")).toBe(true);
    const es = pathFor({ learn: "es", level: "advanced", goal: "conversation" });
    const en = pathFor({ learn: "en", level: "advanced", goal: "conversation" });
    expect(es.some((s) => s.stage === "Stage 3 · Hold the floor")).toBe(true);
    expect(en.some((s) => s.stage === "Etapa 3 · Lleva la voz cantante")).toBe(true);
    for (const steps of [es, en]) for (const h of ["/ladder", "/repair"]) expect(steps.some((s) => s.href.startsWith(h))).toBe(true);
    const menu = readFileSync("components/SiteHeader.tsx", "utf8");
    // 21 Dec: the labs are reached through the Advanced speaking module, which the menus link (tests/discoverable.test.ts).
    const mod = readFileSync("content/advanced-module.ts", "utf8");
    expect(menu).toContain('href="/advanced?c=es"');
    expect(menu).toContain('href="/advanced"');
    for (const h of ['"/ladder"', '"/repair"']) expect(mod).toContain(h);
    // Every menu entry carries a line icon, and no leftover emoji markers.
    const entries = menu.match(/<a href="\/(start|sounds|alphabet|leer|direcciones|frases|hotseat|briefing|pivot|ladder|repair|practice|mate)[^>]*>[^<]*/g) ?? [];
    expect(entries.length).toBeGreaterThan(8);
    for (const e of menu.match(/<a href="\/(start|sounds|alphabet|leer|direcciones|frases|hotseat|briefing|pivot|ladder|repair|practice|mate)[^>]*>.{0,30}/g) ?? []) expect(e, e).toContain("<LineIcon");
  });
  it("Pass it on (20 Dec): the ring rests until you speak, named steps, a note pad that isn't kept, a slower practice listen", async () => {
    const { readFileSync } = await import("node:fs");
    const src = readFileSync("components/AdvLab.tsx", "utf8");
    expect(src).toContain('phase === "talk" ? "talk" : phase === "done" ? "done" : "ready"');
    expect(src).toContain('steps: ["Hear it", "Pass it on", "Check"]');
    expect(src).toContain("advlab-jot");
    expect(src).not.toMatch(/localStorage\.setItem\([^)]*jot/);
    expect(src).toContain("play(true)");
  });
});
