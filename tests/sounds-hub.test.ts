import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { SOUNDS, coverMouth } from "../lib/sounds";
import { MOUTH_KINDS, MOUTH_TEXT } from "../lib/mouth";
import { PAIRS, round } from "../lib/pairs";

describe("the sounds hub, Gemini's review (18 Dec)", () => {
  it("every sound word on both courses shows where the mouth goes, in the learner's own words", () => {
    for (const lang of ["es", "en"] as const)
      for (const g of SOUNDS[lang]) for (const l of g.letters) expect(l.mouth, `${lang} ${l.ch}`).toBeTruthy();
    for (const ui of ["en", "es"] as const) for (const k of MOUTH_KINDS) expect(MOUTH_TEXT[ui][k].length).toBeGreaterThan(10);
    // Plain words, no phonetics jargon.
    expect(JSON.stringify([...Object.values(MOUTH_TEXT.en), ...Object.values(MOUTH_TEXT.es)])).not.toMatch(/alveolar|velar|palatal|fricative|bilabial|labiodental|diphthong/i);
  });

  it("the stress dot sits on a real syllable", () => {
    for (const lang of ["es", "en"] as const)
      for (const g of SOUNDS[lang]) for (const l of g.letters) if (l.stress !== undefined) expect(l.syl![l.stress], `${l.ch}`).toBeTruthy();
    const s2 = SOUNDS.es.find((g) => g.n === 2)!;
    expect(s2.letters.find((l) => l.ch === "habló")?.stress).toBe(1);
  });

  it("adds a two-vowels-one-beat session to Spanish and a gliding-vowels one to English, and linking with en el", () => {
    expect(SOUNDS.es.map((g) => g.n)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(SOUNDS.en.map((g) => g.n)).toEqual([1, 2, 3, 4, 5]);
    expect(SOUNDS.es[5]!.letters.map((l) => l.ch)).toContain("bueno");
    expect(SOUNDS.es[4]!.letters.map((l) => l.ch)).toContain("en el");
    // Session 3's card previews the h (hola), so the title and the words match.
    expect(SOUNDS.es[2]!.letters.map((l) => l.ch)).toEqual(["pero", "perro", "jamón", "hola", "llamo"]);
  });

  it("each session's cover shows a different mouth", () => {
    for (const lang of ["es", "en"] as const) {
      const ms = SOUNDS[lang].map((g) => coverMouth(lang, g.n));
      expect(new Set(ms).size).toBe(ms.length);
    }
  });

  it("the ear trainer: pairs on both courses, the spelling hidden until you pick", () => {
    expect(PAIRS.es.length).toBeGreaterThanOrEqual(8);
    expect(PAIRS.en.length).toBe(PAIRS.es.length);
    for (const lang of ["es", "en"] as const) {
      for (const p of PAIRS[lang]) {
        expect(p.a.word).not.toBe(p.b.word);
        // A pair that differs by a sound shows two different mouths (stress-only pairs share one).
        const stressOnly = p.a.word.normalize("NFD").replace(/[\u0301]/g, "") === p.b.word.normalize("NFD").replace(/[\u0301]/g, "");
        if (!stressOnly && !/^mesa$/.test(p.a.word)) expect(p.a.mouth, p.a.word).not.toBe(p.b.mouth);
      }
      const r = round(lang, 10, 42);
      expect(r).toHaveLength(10);
      expect(new Set(r.map((q) => q.pair)).size).toBe(10);
      expect(round(lang, 10, 42)).toEqual(r);
    }
    expect(existsSync("app/sounds/[lang]/pairs/page.tsx")).toBe(true);
    const c = readFileSync("components/PairTrainer.tsx", "utf8");
    expect(c).toContain("{picked && (");
    expect(c).not.toMatch(/MediaRecorder|getUserMedia/);
    expect(readFileSync("app/sounds/[lang]/page.tsx", "utf8")).toContain("/pairs");
  });
});
