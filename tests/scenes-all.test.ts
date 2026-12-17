import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { EXTENSIONS, sceneFor } from "../content/roleplays";
import { EN_TIPS } from "../content/english-tips";
import { ES_TIPS } from "../content/spanish-tips";
import { judge, OK } from "../lib/roleplay";

describe("an animated scene for every hack (17 Dec)", () => {
  it("every hack on both courses has exactly one scene", () => {
    for (const l of [...EN_TIPS, ...ES_TIPS]) expect(EXTENSIONS.filter((s) => s.hack === l.id), l.id).toHaveLength(1);
    const ids = EXTENSIONS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it("every turn is answerable, and its own example answers count", () => {
    for (const s of EXTENSIONS) {
      expect(s.turns.length, s.id).toBeGreaterThanOrEqual(4);
      expect(s.turns.some((t) => t.curve), `${s.id} has a curveball`).toBe(true);
      for (const t of s.turns) {
        expect(t.whisper, `${s.id}: ${t.say}`).toContain(": «");
        expect(t.means.length).toBeGreaterThan(3);
        for (const a of t.answers.slice(0, 3)) expect(judge(t, a).score, `${s.id}: «${a}»`).toBeGreaterThanOrEqual(OK);
      }
    }
  });
  it("the scenes are easy to find: menu, homes, the top of every hack, and /escenas", () => {
    const read = (p: string) => readFileSync(p, "utf8");
    expect(read("components/SiteHeader.tsx")).toContain('href="/escenas"');
    expect(read("components/SiteHeader.tsx")).toContain('href="/escenas?c=es"');
    expect(read("app/page.tsx")).toContain('href="/escenas"');
    expect(read("app/spanish/page.tsx")).toContain('href="/escenas?c=es"');
    expect(read("app/lesson/[id]/page.tsx")).toContain("<SceneBanner");
    expect(read("app/spanish/[id]/page.tsx")).toContain("<SceneBanner");
    expect(sceneFor("enh1")?.setting).toBe("cafe");
  });
});
