import { allCss } from "./css-all";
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

describe("the session opening, Gemini's review (18 Dec)", () => {
  it("every sounds and alphabet session opens with one line, a privacy badge and How it works folded away", () => {
    for (const p of ["app/sounds/[lang]/[group]/page.tsx", "app/alphabet/[lang]/[group]/page.tsx"]) {
      const s = readFileSync(p, "utf8");
      expect(s).toContain("<SessionIntro");
      expect(s).not.toContain("🇪🇸");
    }
    const intro = readFileSync("components/SessionIntro.tsx", "utf8");
    expect(intro).toContain("<details");
  });
  it("the player leads with Start and a mic chip, lets you tap words before starting, and folds the settings", () => {
    const s = readFileSync("components/AlphabetPlayer.tsx", "utf8");
    expect(s).toContain("compact />");
    expect(s).toContain('className="alpha-preview"');
    expect(s).toContain('<details className="alpha-settings">');
    expect(s.indexOf("alpha-go")).toBeLessThan(s.indexOf("alpha-settings"));
  });
  it("the stress session's cover shows the strong syllable", async () => {
    const { coverWords } = await import("../lib/sounds");
    expect(coverWords("es", 2)).toContain("ca·FÉ");
    expect(coverWords("es", 2)).toContain("CA·sa");
    expect(coverWords("es", 3)).toContain("perro");
  });
});

describe("the live session, Gemini's review (18 Dec)", () => {
  const s = readFileSync("components/AlphabetPlayer.tsx", "utf8");
  const css = allCss();
  it("focuses on the word, with a ring for whose turn it is", () => {
    expect(css).toContain("main:has(.alpha-player.running) .sessionhero{display:none}");
    for (const r of ["play", "turn", "again", "ok"]) expect(css).toContain(`.alpha-big.ring-${r}`);
    expect(s).toContain("ring-${ring}");
  });
  it("asks where the beat is, accents hidden, on a word's second pass", () => {
    expect(s).toContain("askBeat");
    expect(s).toMatch(/normalize\("NFD"\)\.replace\(\/\[\\u0301\]\/g/);
    expect(s).toContain("beatAsked.current.has(l.ch)");
    expect(s).toContain("{!beat && cur?.syl?.length ? (");
  });
  it("never traps you: skip after a miss, finish speaking early, and only retried words come back at the end", () => {
    expect(s).toContain("Skip for now →");
    expect(s).toContain("done: d.signal");
    expect(s).toContain("missedRef.current.has(l.ch)");
  });
  it("shows the word's beats while running, not a raw percentage; controls in the thumb zone on phones", () => {
    const live = s.slice(s.indexOf("{last && last.tier !== \"clean\" && ("), s.indexOf("{ask && ("));
    expect(live).not.toContain("<Meter");
    expect(live).toContain("alpha-fb");
    expect(css).toMatch(/\.alpha-player\.running \.alpha-launch\{position:fixed;[^}]*bottom:10px/);
  });
});
