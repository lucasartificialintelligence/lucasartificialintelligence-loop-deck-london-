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

describe("scene polish (17 Dec, later)", () => {
  it("every example answer in every scene has its meaning in the learner's language", async () => {
    const { MEANS } = await import("../content/scene-meanings");
    const { ROLEPLAYS } = await import("../content/roleplays");
    const { cueFor } = await import("../lib/roleplay");
    for (const p of [...ROLEPLAYS, ...EXTENSIONS]) for (const t of p.turns) for (const x of cueFor(t).examples) expect(MEANS[p.lang][x], `${p.id}: «${x}»`).toBeTruthy();
  });
  it("bolds the key words, whatever the accents and capitals", async () => {
    const { boldKeys } = await import("../lib/roleplay");
    expect(boldKeys("Llevo tres horas trabajando", ["llevo"])).toEqual([
      { text: "Llevo", key: true },
      { text: " tres horas trabajando", key: false },
    ]);
    expect(boldKeys("Mira, está ahí", ["mira"])[0]).toEqual({ text: "Mira,", key: true });
  });
  it("wraps the speech bubble onto at most three lines", async () => {
    const { wrap } = await import("../lib/roleplay");
    expect(wrap("Pareces cansado. ¿Qué pasa?", 22, 3)).toEqual(["Pareces cansado. ¿Qué", "pasa?"]);
    const long = wrap("Oh, I'm so sorry, we're out of chicken today. Would you like the beef or the fish?", 24, 3);
    expect(long).toHaveLength(3);
    expect(long[2]!.endsWith("…")).toBe(true);
  });
  it("folds the intro once the scene starts", () => {
    expect(readFileSync("app/roleplay/[id]/page.tsx", "utf8")).toContain('className="rp-intro"');
    expect(readFileSync("app/globals.css", "utf8")).toContain("body.rp-playing .rp-intro { display: none; }");
  });
});

describe("scene life (17 Dec, night)", () => {
  it("characters react, the room moves gently, and both sides of the table have life", () => {
    const d = readFileSync("components/DinnerScene.tsx", "utf8");
    const r = readFileSync("components/RolePlay.tsx", "utf8");
    const css = readFileSync("app/globals.css", "utf8");
    for (const m of ['"listen"', '"lean"', '"surprised"']) expect(d).toContain(m);
    for (const c of ["ds-sway", "ds-steam", "ds-cheers", "ds-tail", "ds-dance", "ds-drift"]) {
      expect(d).toContain(c);
      expect(css).toContain(`.${c}`);
    }
    expect(r).toContain('setCompMood("listen")');
    expect(r).toContain('if (tu.curve) setCompMood("surprised")');
    expect(r).toContain("const again = async");
    expect(r).toContain("you={you}");
    // Motion stays off for people who ask their phone for less of it.
    expect(css).toMatch(/prefers-reduced-motion: reduce\) \{ \.dscene \* \{ animation: none !important; \} \}/);
  });
});
