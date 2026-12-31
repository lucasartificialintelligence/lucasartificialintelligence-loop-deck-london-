/** The 40 language-pack improvements (31 Dec): more countries, more in each pack, tools, honesty. */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { PACKS, SIX_WAYS } from "@/content/countries";
import { EXTRA } from "@/content/countries-extra";
import { allLessons, allScenes, bossLines, canDo, convert, detectiveRounds, isReviewed, packLines, PACK_REVIEWED, recFor, recordingUrl, RECORDED, slug, VOS } from "@/content/pack-tools";
import { achievementFor } from "@/lib/badge-credential";
import { phraseIndex } from "@/lib/phrase-index";
import { ES_LANG } from "@/lib/audio";

const BAN = /boludo|pendejo|coño|\bcoger\b|\bcojo\b|cabrón|verga|chimba|gonorrea|weón|huevón|\bbolas\b|hueva/i;

describe("language packs", () => {
  it("#39 has fifteen countries, each with a voice list", () => {
    expect(PACKS).toHaveLength(15);
    for (const p of PACKS) expect(ES_LANG[p.id], p.id).toContain(p.voiceTag);
  });
  it("#8–9 every pack has six lessons and seven scenes", () => {
    for (const p of PACKS) {
      expect(allLessons(p), p.id).toHaveLength(6);
      for (const l of allLessons(p)) expect(l.lines.length, `${p.id} ${l.title}`).toBeGreaterThanOrEqual(5);
      expect(allScenes(p).map((s) => s.title), p.id).toEqual(expect.arrayContaining(["At the doctor's", "At the bank", "A family meal"]));
      expect(allScenes(p), p.id).toHaveLength(7);
      for (const s of allScenes(p)) expect(s.steps.length).toBe(4);
    }
  });
  it("#4, #10–18, #22, #25, #37, #40 every pack has its extras, in both languages where shown", () => {
    for (const p of PACKS) {
      const x = EXTRA[p.id];
      expect(x.introEs.length, p.id).toBeGreaterThan(40);
      expect(x.youEs.length).toBeGreaterThan(20);
      expect(x.accentEs.length).toBe(p.accent.length);
      expect(x.food.length + x.polite.length + x.transport.length).toBeGreaterThanOrEqual(9);
      expect(x.money.currency).toBeTruthy();
      expect(x.culture.every((c) => c.en && c.es)).toBe(true);
      expect(x.episode.lines).toHaveLength(4);
      expect(x.swap.frame).toContain("___");
      expect(x.swap.swaps.length).toBeGreaterThanOrEqual(5);
      expect(x.teach.mixups.length).toBeGreaterThanOrEqual(3);
    }
  });
  it("#15 no vulgar words anywhere in the packs", () => {
    expect(JSON.stringify(PACKS) + JSON.stringify(EXTRA) + JSON.stringify(SIX_WAYS)).not.toMatch(BAN);
  });
  it("well-known facts: dollar countries, vos countries, Chile's po", () => {
    expect(EXTRA.pr.money.currency).toBe("US dollar");
    expect(EXTRA.ec.money.currency).toBe("US dollar");
    expect(PACKS.find((p) => p.id === "uy")!.you).toMatch(/vos/);
    expect(PACKS.find((p) => p.id === "gt")!.you).toMatch(/vos/i);
    expect(JSON.stringify(PACKS.find((p) => p.id === "cl")!.lessons)).toMatch(/po\b/);
    expect(VOS.find((v) => v.inf === "ser")!.vos).toBe("sos");
  });
  it("#24 converter finds the bus in every country", () => {
    const r = convert("autobús");
    expect(r.length).toBeGreaterThan(0);
    expect(r[0]!.to).toHaveLength(15);
  });
  it("#5 detective rounds have four distinct choices including the answer", () => {
    for (const r of detectiveRounds(42)) {
      expect(new Set(r.choices).size).toBe(4);
      expect(r.choices).toContain(r.answer);
    }
  });
  it("#23 speaking checks listen in the country's Spanish", () => {
    expect(recFor(PACKS.find((p) => p.id === "mx")!)).toBe("es-MX");
    expect(readFileSync("components/CountryPack.tsx", "utf8")).toContain("rec={recFor(pack)}");
    expect(readFileSync("components/MakePlay.tsx", "utf8")).toContain("rec ?? recLang(lang)");
  });
  it("#27, #32 boss level and verifiable pack badges", () => {
    for (const p of PACKS) expect(bossLines(p)).toHaveLength(7);
    const a = achievementFor("es", "pack-cl")!;
    expect(a.title.en).toMatch(/^Completed: Spanish from Chile pack/);
    expect(JSON.stringify(a)).not.toMatch(/certif/i);
    expect(achievementFor("en", "pack-cl")).toBeNull();
    expect(achievementFor("es", "pack-xx")).toBeNull();
  });
  it("#29 the phrase finder includes the packs", () => {
    expect(phraseIndex("es").some((h) => h.href === "/spanish-world/bo")).toBe(true);
    expect(phraseIndex("en").some((h) => h.href.startsWith("/spanish-world"))).toBe(false);
  });
  it("#33 can-do statements per country", () => {
    for (const p of PACKS) expect(canDo(p)).toHaveLength(6);
  });
  it("#38 nothing claims review yet; #1–2 no recordings claimed", () => {
    expect(Object.keys(PACK_REVIEWED)).toHaveLength(0);
    expect(Object.keys(RECORDED)).toHaveLength(0);
    expect(isReviewed("mx")).toBe(false);
    expect(recordingUrl("mx", "f", "Hola")).toBeNull();
    expect(slug("¿Qué onda, güey?")).toBe("que-onda-guey");
    for (const p of PACKS) expect(packLines(p).length, p.id).toBeGreaterThan(60);
  });
  it("pages exist and stay honest about voices", () => {
    for (const f of ["app/spanish-world/detective/page.tsx", "app/spanish-world/grammar/page.tsx", "app/spanish-world/which/page.tsx", "app/spanish-world/posters/page.tsx", "app/spanish-world/[country]/card/page.tsx", "app/teach/spanish-world/page.tsx", "app/studio/pack-review/page.tsx"]) expect(readFileSync(f, "utf8").length).toBeGreaterThan(200);
    const c = readFileSync("components/CountryPack.tsx", "utf8");
    expect(c).toContain("Loop Deck keeps no recordings of your voice");
    expect(c).not.toMatch(/never leaves the phone/i);
  });
});
