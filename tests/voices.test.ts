import { describe, it, expect } from "vitest";

/** 20 Dec, the owner: "it's only one voice for every character". A Mac-like voice list, then who gets which. */
const v = (name: string, lang: string) => ({ name, lang, default: false, localService: true, voiceURI: name }) as unknown as SpeechSynthesisVoice;
const MAC = [v("Eddy (Spanish (Spain))", "es-ES"), v("Mónica", "es-ES"), v("Jorge (Enhanced)", "es-ES"), v("Paulina", "es-MX"), v("Juan", "es-MX"), v("Daniel", "en-GB"), v("Kate", "en-GB"), v("Serena (Premium)", "en-GB"), v("Arthur", "en-GB"), v("Grandma (English (UK))", "en-GB")];

const useMac = () => {
  (globalThis as unknown as { speechSynthesis: unknown }).speechSynthesis = { getVoices: () => MAC };
  (globalThis as unknown as { localStorage: unknown }).localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
};

describe("each character gets their own voice", () => {
  it("Spanish: two speakers, two different voices, a woman's and a man's; never a novelty voice", async () => {
    useMac();
    const { pickVoice } = await import("../lib/audio");
    const a = pickVoice("es", "a", "spain")!;
    const b = pickVoice("es", "b", "spain")!;
    expect(a.name).toBe("Jorge (Enhanced)"); // natural first
    expect(b.name).not.toBe(a.name);
    expect(b.name).toBe("Mónica"); // the other sex, same accent first
    expect([a.name, b.name].join()).not.toMatch(/Eddy/);
    // Mexican Spanish prefers the Mexican voices, still two of them
    expect(pickVoice("es", "a", "neutral")!.lang).toBe("es-MX");
    expect(pickVoice("es", "b", "neutral")!.name).not.toBe(pickVoice("es", "a", "neutral")!.name);
  });
  it("English: the guide keeps the best voice; a and b differ, of different sexes; no Grandma", async () => {
    useMac();
    const { pickVoice } = await import("../lib/audio");
    const g = pickVoice("en", "guide", "spain")!;
    const a = pickVoice("en", "a", "spain")!;
    const b = pickVoice("en", "b", "spain")!;
    expect(g.name).toBe("Serena (Premium)");
    expect(a.name).not.toBe(b.name);
    expect(new Set([a.name, b.name, g.name]).size).toBe(3);
    expect([a.name, b.name].join()).not.toMatch(/Grandma/);
  });
  it("with one Spanish voice on the device, everyone still speaks (the same voice)", async () => {
    (globalThis as unknown as { speechSynthesis: unknown }).speechSynthesis = { getVoices: () => [v("Mónica", "es-ES")] };
    const { pickVoice } = await import("../lib/audio");
    expect(pickVoice("es", "b", "spain")!.name).toBe("Mónica");
  });
  it("the better-voices tip: only when the device lacks a natural voice, with steps per device, both languages", async () => {
    const { readFileSync } = await import("node:fs");
    const tip = readFileSync("components/VoiceTip.tsx", "utf8");
    expect(tip).toContain("Manage Voices");
    expect(tip).toContain("Gestionar voces");
    expect(tip).toContain("setState(natural && mine.length > 1 ? null");
    expect(tip).not.toMatch(/fetch\(/);
    expect(readFileSync("components/FilmPlayer.tsx", "utf8")).toContain("<VoiceTip");
    expect(readFileSync("components/PodcastPlayer.tsx", "utf8")).toContain("<VoiceTip");
  });
});
