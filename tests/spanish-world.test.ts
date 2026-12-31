/** Spanish around the world (31 Dec): six country packs, pilots, honest about voices. */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { PACKS, SIX_WAYS } from "@/content/countries";

describe("Spanish around the world", () => {
  it("has the six countries asked for, each with a full pack", () => {
    expect(PACKS.map((p) => p.id)).toEqual(["mx", "co", "paisa", "do", "pe", "cr", "ar", "cl", "ve", "cu", "pr", "uy", "ec", "gt", "bo"]);
    for (const p of PACKS) {
      expect(p.accent.length, p.id).toBeGreaterThanOrEqual(3);
      expect(p.words.length, p.id).toBe(8);
      expect(p.lessons.map((l) => l.lines.length), p.id).toEqual([6, 6, 6]);
      expect(p.scenes.map((s) => s.steps.length), p.id).toEqual([4, 4]);
      expect(p.voiceTag).toBe(p.id === "paisa" ? "es-CO" : `es-${p.id.toUpperCase()}`);
    }
  });

  it("teaches the well-known differences", () => {
    const ar = PACKS.find((p) => p.id === "ar")!;
    expect(ar.you).toMatch(/vos/);
    expect(JSON.stringify(ar.lessons)).toMatch(/hacés|querés|tenés/);
    expect(JSON.stringify(ar.accent)).toMatch(/sh/);
    expect(PACKS.find((p) => p.id === "cr")!.you).toMatch(/usted/i);
    expect(JSON.stringify(PACKS.find((p) => p.id === "do")!.accent)).toMatch(/etá/);
    for (const p of PACKS) expect(JSON.stringify(p.lessons), p.id).not.toMatch(/vosotros|vosotras/);
  });

  it("Paisa: vos and «pues», and never pretends a phone has a Paisa voice", () => {
    const p = PACKS.find((x) => x.id === "paisa")!;
    expect(p.you).toMatch(/vos sos, vos tenés/);
    expect(JSON.stringify(p.lessons)).toMatch(/pues/);
    expect(JSON.stringify(p.lessons) + JSON.stringify(p.scenes)).toMatch(/llamás|regalás|podés|tenés/);
    expect(p.voiceNote).toMatch(/No phone offers a Paisa voice/);
    expect(readFileSync("components/CountryPack.tsx", "utf8")).toContain("pack.voiceNote");
  });

  it("leaves out words that are rude or vulgar in these countries", () => {
    const all = JSON.stringify(PACKS) + JSON.stringify(SIX_WAYS);
    expect(all).not.toMatch(/boludo|pendejo|coño|\bcoger\b|\bcojo\b|cabrón|verga|chimba|gonorrea/i);
  });

  it("the six-ways table covers every country", () => {
    for (const r of SIX_WAYS) expect(Object.keys(r.by).sort()).toEqual(PACKS.map((p) => p.id).sort());
  });

  it("is a pilot, kept out of search, and honest when the device has no local voice", () => {
    expect(readFileSync("app/spanish-world/page.tsx", "utf8")).toContain("index: false");
    expect(readFileSync("app/spanish-world/[country]/page.tsx", "utf8")).toContain("index: false");
    expect(readFileSync("app/spanish-world/[country]/page.tsx", "utf8")).toContain("isReviewed");
    const c = readFileSync("components/CountryPack.tsx", "utf8");
    expect(c).toContain("won&apos;t have the local accent");
    expect(c).not.toContain("SpeechRecognition");
    expect(readFileSync("lib/audio.ts", "utf8")).toMatch(/do: \["es-DO"/);
  });
});
