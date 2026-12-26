import { allCss } from "./css-all";
import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { BLINDS, INTERRUPTS, TONES, checkBlind, checkInterrupt, checkTone } from "../lib/friction";
import { BRIEFINGS } from "../lib/advlab";
import { pathFor, skillKey } from "../lib/profile";
import { variantOf } from "../lib/skill-variant";

describe("friction labs: hold your turn, tone dial, say it without the word (18 Dec)", () => {
  it("both courses, four items each; every model passes and every prompt fails as it should", () => {
    for (const c of ["es", "en"] as const) {
      expect(INTERRUPTS[c].length).toBe(4);
      expect(TONES[c].length).toBe(4);
      expect(BLINDS[c].length).toBe(4);
      for (const x of INTERRUPTS[c]) {
        const r = checkInterrupt(c, x.model, 8);
        expect(r.after && r.enough, `${c} ${x.id}`).toBe(true);
      }
      for (const x of TONES[c]) {
        expect(checkTone(c, x, x.model).ok, `${c} ${x.id} model`).toBe(true);
        expect(checkTone(c, x, x.message).ok, `${c} ${x.id} message`).toBe(false);
      }
      for (const x of BLINDS[c]) {
        const r = checkBlind(x, x.model);
        expect(r.used, `${c} ${x.id}`).toEqual([]);
        expect(r.idea && r.enough, `${c} ${x.id}`).toBe(true);
        expect(checkBlind(x, x.line).used.length, `${c} ${x.id} line`).toBeGreaterThan(0);
      }
    }
  });
  it("catches the things it's meant to catch", () => {
    // The floor phrase has to come after the cut-in, not before.
    const early = "déjame terminar " + "bla ".repeat(30);
    expect(checkInterrupt("es", early, 10).after).toBe(false);
    expect(checkBlind(BLINDS.en[3]!, "you have to make a booking at that place a month early").used).toEqual(["book"]);
    expect(checkBlind(BLINDS.es[0]!, "los alquileres son carísimos").used).toEqual(["alquiler"]);
    const firm = TONES.es.find((t) => t.dir === "firmer")!;
    expect(checkTone("es", firm, "necesito que venga, si no te importa, quizás, cuando puedas").ok).toBe(false);
  });
  it("on the advanced path of both courses, with their own skill pictures, pages, menu entries and storyboards", () => {
    for (const k of ["interrupt", "tone", "blind"]) expect(existsSync(`app/${k}/page.tsx`)).toBe(true);
    for (const learn of ["es", "en"] as const) {
      const steps = pathFor({ learn, level: "advanced", goal: "conversation" });
      for (const k of ["/interrupt", "/tone", "/blind"]) {
        const s = steps.find((x) => x.href.startsWith(k));
        expect(s, `${learn} ${k}`).toBeTruthy();
        expect(skillKey(s!.href)).toBeTruthy();
        expect(variantOf(s!.href)).not.toBe("base");
      }
    }
    const menu = readFileSync("components/SiteHeader.tsx", "utf8");
    // 21 Dec: the labs are reached through the Advanced speaking module, which the menus link (tests/discoverable.test.ts).
    const mod = readFileSync("content/advanced-module.ts", "utf8");
    expect(menu).toContain('href="/advanced?c=es"');
    expect(menu).toContain('href="/advanced"');
    for (const h of ['"/interrupt"', '"/tone"', '"/blind"']) expect(mod).toContain(h);
    for (const c of ["es", "en"] as const) for (const b of BRIEFINGS[c]) expect(b.frames.length).toBe(3);
    expect(allCss()).toContain(".fpath.pro .skill-cover{animation:kenburns");
  });
  it("21 Dec: banned words and their relatives are caught, live and at the end; hints, guided mode, a log kept only in memory", () => {
    const b = BLINDS.es[0]!;
    expect(checkBlind(b, "Es que alquilar un piso en zonas céntricas cuesta mucho a la gente joven").used).toEqual(["alquiler", "centro", "jóvenes"]);
    const src = readFileSync("components/FrictionLab.tsx", "utf8");
    expect(src).toContain("const liveUsed = bl && phase === \"talk\"");
    expect(src).toContain("guided ? 45 : BLIND_SECONDS");
    expect(src).toContain("bl.keys.slice(0, 5)");
    expect(src).not.toMatch(/localStorage\.setItem\([^)]*log/);
  });
});
