import { describe, expect, it } from "vitest";
import { ALPHABET, heardLetter, heardWord, normA } from "../lib/alphabet";
import { ALL_LESSONS } from "../lib/lessons-list";
import { ES_LESSONS } from "../content/spanish";
import { GOALS, LEVELS, pathFor, type Goal, type Level } from "../lib/profile";

describe("the alphabet, both ways", () => {
  it("covers every letter once: 26 in English, 27 in Spanish with ñ", () => {
    const en = ALPHABET.en.flatMap((g) => g.letters.map((l) => l.ch));
    const es = ALPHABET.es.flatMap((g) => g.letters.map((l) => l.ch));
    expect(en.join("")).toBe("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    expect([...es].sort().join("")).toBe([..."ABCDEFGHIJKLMNÑOPQRSTUVWXYZ"].sort().join(""));
    for (const g of [...ALPHABET.en, ...ALPHABET.es]) expect(g.letters.length).toBeLessThanOrEqual(8);
  });
  it("hears a letter however the recogniser writes it", () => {
    const g = ALPHABET.en[1]!.letters.find((l) => l.ch === "H")!;
    expect(heardLetter(g, ["aitch"])).toBe(true);
    expect(heardLetter(g, ["H"])).toBe(true);
    expect(heardLetter(g, ["the letter aitch"])).toBe(true);
    expect(heardLetter(g, ["jay"])).toBe(false);
    const n = ALPHABET.es[2]!.letters.find((l) => l.ch === "Ñ")!;
    expect(heardLetter(n, ["eñe"])).toBe(true);
    expect(heardLetter(n, ["ene"])).toBe(false);
  });
  it("spells real words with letters it teaches, and hears the word", () => {
    for (const lang of ["en", "es"] as const)
      for (const g of ALPHABET[lang]) for (const w of g.words) expect(normA(w.spelt.join("")).replace(/ /g, ""), w.word).toBe(normA(w.word));
    expect(heardWord("hola", ["Hola"])).toBe(true);
    expect(heardWord("niño", ["nino"])).toBe(false);
    expect(heardWord("niño", ["niño"])).toBe(true);
  });
});

describe("where a learner starts", () => {
  const real = (href: string) => {
    const lesson = /^\/lesson\/(.+)$/.exec(href)?.[1];
    if (lesson) return ALL_LESSONS.some((l) => l.id === lesson);
    const es = /^\/spanish\/(.+)$/.exec(href)?.[1];
    if (es) return ES_LESSONS.some((l) => l.id === es);
    return /^\/(alphabet\/(en|es)\/\d|practice$|test\/month$)/.test(href);
  };
  it("sends beginners to the alphabet first, and every step is a real page", () => {
    for (const learn of ["en", "es"] as const)
      for (const level of Object.keys(LEVELS) as Level[])
        for (const goal of Object.keys(GOALS) as Goal[]) {
          const steps = pathFor({ learn, level, goal });
          expect(steps.length).toBeGreaterThanOrEqual(2);
          for (const s of steps) expect(real(s.href), `${learn} ${level} ${goal}: ${s.href}`).toBe(true);
          if (level === "beginner") expect(steps[0]!.href).toBe(`/alphabet/${learn}/1`);
        }
  });
  it("labels the levels with CEFR bands as the learner's own description", () => {
    expect(Object.values(LEVELS).map((l) => l.cefr)).toEqual(["A1–A2", "B1–B2", "C1–C2"]);
  });
});

describe("the pronunciation meter for a letter", () => {
  const A = ALPHABET.en[0]!.letters[0]!;
  it("scores a recognised letter 70–100 by how sure the recogniser was", async () => {
    const { letterScore } = await import("../lib/alphabet");
    expect(letterScore(A, ["A"], 0.95).score).toBe(99);
    expect(letterScore(A, ["ay"], null).score).toBe(85);
    expect(letterScore(A, [""], null)).toEqual({ score: 0, heard: "" });
    const off = letterScore(A, ["banana"], 0.9);
    expect(off.score).toBeLessThan(45);
    expect(off.heard).toBe("banana");
  });
});

describe("saying a letter the other language's way", () => {
  it("explains it instead of failing it: an English 'ay' on the Spanish A is 40, with the reason", async () => {
    const { letterScore } = await import("../lib/alphabet");
    const A = ALPHABET.es[0]!.letters[0]!;
    const r = letterScore(A, ["hey"], 0.9);
    expect(r.score).toBe(40);
    expect(r.note).toMatch(/English A/);
    expect(letterScore(A, ["a"], 0.9).score).toBeGreaterThanOrEqual(90);
  });
});

describe("each letter explained, with examples", () => {
  it("gives every letter in both alphabets a reason and words to hear", () => {
    for (const lang of ["en", "es"] as const)
      for (const l of ALPHABET[lang].flatMap((g) => g.letters)) {
        expect(l.why, `${lang} ${l.ch}`).toBeTruthy();
        expect(l.ex?.length, `${lang} ${l.ch}`).toBeGreaterThanOrEqual(2);
      }
  });
});
