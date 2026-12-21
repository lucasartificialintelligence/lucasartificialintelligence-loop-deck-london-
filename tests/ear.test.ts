import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { AUDITS, DIALECTS, PLACES, RADARS, order } from "../lib/ear";
import { SKILL_KEYS, pathFor, skillKey } from "../lib/profile";
import { variantOf } from "../lib/skill-variant";

describe("ear labs: subtext radar, claim audit, dialect room (18 Dec)", () => {
  it("both courses get the same labs", () => {
    for (const c of ["es", "en"] as const) {
      expect(RADARS[c].length).toBe(5);
      expect(AUDITS[c].length).toBe(2);
      expect(DIALECTS[c].length).toBe(4);
      for (const r of RADARS[c]) expect(r.options[r.answer]).toBeTruthy();
      for (const a of AUDITS[c]) {
        const kinds = new Set(a.items.map((x) => x.bucket));
        expect([...kinds].sort()).toEqual(["both", "none", "one"]);
      }
      for (const d of DIALECTS[c]) expect(d.lines.map((l) => l.place).sort()).toEqual(PLACES[c].map((p) => p.id).sort());
    }
  });
  it("the dialect lines are never shown in the same order as the place buttons", () => {
    for (const c of ["es", "en"] as const)
      DIALECTS[c].forEach((d, i) => {
        const shown = order(d.lines, i + 1);
        expect(shown.some((l, k) => l.place !== PLACES[c][k]!.id)).toBe(true);
      });
  });
  it("every skill ring now has at least two steps on both courses", () => {
    for (const learn of ["es", "en"] as const) {
      const steps = pathFor({ learn, level: "advanced", goal: "conversation" });
      for (const k of SKILL_KEYS) expect(steps.filter((s) => skillKey(s.href) === k).length, `${learn} ${k}`).toBeGreaterThanOrEqual(2);
      for (const h of ["/radar", "/audit", "/dialects"]) {
        const s = steps.find((x) => x.href.startsWith(h));
        expect(s, `${learn} ${h}`).toBeTruthy();
        expect(variantOf(s!.href)).not.toBe("base");
      }
    }
    for (const r of ["radar", "audit", "dialects"]) expect(existsSync(`app/${r}/page.tsx`)).toBe(true);
    const menu = readFileSync("components/SiteHeader.tsx", "utf8");
    // 21 Dec: the labs are reached through the Advanced speaking module, which the menus link (tests/discoverable.test.ts).
    const mod = readFileSync("content/advanced-module.ts", "utf8");
    expect(menu).toContain('href="/advanced?c=es"');
    expect(menu).toContain('href="/advanced"');
    for (const h of ['"/radar"', '"/audit"', '"/dialects"']) expect(mod).toContain(h);
  });
  it("21 Dec: Subtext radar says how to tell, gives two replies, and lets you say them; nothing kept", () => {
    for (const c of ["es", "en"] as const)
      for (const r of RADARS[c]) {
        expect(r.note.length, r.id).toBeGreaterThan(40);
        expect(r.alt.length, r.id).toBeGreaterThan(10);
        expect(r.alt).not.toBe(r.reply);
      }
    const src = readFileSync("components/EarLab.tsx", "utf8");
    expect(src).toContain("modelHits(x, said.heard)");
    expect(src).not.toMatch(/keepAudio|MediaRecorder|localStorage|fetch\(/);
    expect(src).toContain("Loop Deck keeps no recordings of your voice");
  });
});
