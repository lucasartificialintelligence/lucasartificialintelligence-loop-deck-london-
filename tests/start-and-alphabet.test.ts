import { describe, expect, it } from "vitest";
import { rolePlay } from "../content/roleplays";
import { ALPHABET, heardLetter, heardWord, normA } from "../lib/alphabet";
import { ALL_LESSONS } from "../lib/lessons-list";
import { ES_ALL } from "../content/spanish";
import { SOUNDS } from "../lib/sounds";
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
    if (es) return ES_ALL.some((l) => l.id === es);
    const rp = /^\/roleplay\/(.+)$/.exec(href)?.[1];
    if (rp) return !!rolePlay(rp);
    const snd = /^\/sounds\/(en|es)\/(\d)$/.exec(href);
    if (snd) return SOUNDS[snd[1] as "en" | "es"].some((g) => String(g.n) === snd[2]);
    // The 60-second hot seat (18 Dec): its own page, both courses.
    if (/^\/(hotseat|briefing|pivot|ladder|repair|interrupt|tone|blind|radar|audit|dialects)(\?c=es)?$/.test(href)) return true;
    return /^\/(alphabet\/(en|es)\/\d|practice$|test\/month$)/.test(href);
  };
  it("sends beginners to the sounds first, then the alphabet, and every step is a real page", () => {
    for (const learn of ["en", "es"] as const)
      for (const level of Object.keys(LEVELS) as Level[])
        for (const goal of Object.keys(GOALS) as Goal[]) {
          const steps = pathFor({ learn, level, goal });
          expect(steps.length).toBeGreaterThanOrEqual(2);
          for (const s of steps) expect(real(s.href), `${learn} ${level} ${goal}: ${s.href}`).toBe(true);
          if (level === "beginner") {
            expect(steps[0]!.href).toBe(`/sounds/${learn}/1`);
            expect(steps.findIndex((x) => x.href.startsWith("/alphabet"))).toBeGreaterThan(0);
            expect(steps.findIndex((x) => /es01|l01/.test(x.href))).toBeGreaterThan(2);
          }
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
    expect(letterScore(A, ["A"], 0.95).score).toBe(95);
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

describe("sounds first, and the eight-step Spanish foundation", () => {
  it("has short sound sessions of real words, each explained, in both languages", () => {
    for (const lang of ["en", "es"] as const) {
      expect(SOUNDS[lang].length).toBeGreaterThanOrEqual(4);
      for (const g of SOUNDS[lang]) {
        expect(g.letters.length).toBeLessThanOrEqual(8);
        for (const l of g.letters) expect(l.why && l.ex?.length && l.hint, `${lang} ${l.ch}`).toBeTruthy();
      }
    }
  });
  it("walks a Spanish beginner through 8 steps before the café, every one a real page", async () => {
    const { FOUNDATION_STEPS } = await import("../content/spanish-foundation");
    expect(FOUNDATION_STEPS.map((s) => s.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(FOUNDATION_STEPS[7]!.href).toBe("/spanish/es01");
    const steps = pathFor({ learn: "es", level: "beginner", goal: "fluent" });
    // The 8 foundation steps, then the hints & tips hack (like English adds a goal step after its 8).
    expect(steps.slice(0, 8).map((s) => s.href)).toEqual(FOUNDATION_STEPS.map((s) => s.href));
    expect(steps.slice(8).map((s) => s.href)).toEqual(["/spanish/esh1", "/spanish/esh2", "/spanish/esh3", "/spanish/esh4", "/spanish/esh5", "/spanish/esh6", "/spanish/esh7", "/spanish/esh8", "/spanish/esh9", "/spanish/esh10", "/spanish/esh11", "/spanish/esh12", "/spanish/esh13", "/spanish/esh14", "/spanish/esh15", "/spanish/esh16", "/spanish/esh17", "/spanish/esh18", "/spanish/esh19", "/spanish/esh20", "/spanish/esh21", "/spanish/esh22", "/spanish/esh23", "/spanish/esh24", "/spanish/esh25", "/spanish/esh27", "/spanish/esh26", "/spanish/esh28", "/spanish/esh29", "/spanish/esh30", "/spanish/esh31", "/spanish/esh32", "/spanish/esh33"]);
  });
});

describe("the top bar matches the course", () => {
  it("says Spanish on the Spanish track, London English elsewhere", async () => {
    const { spanishTrack } = await import("../lib/track");
    for (const p of ["/spanish", "/spanish/esf4", "/sounds/es/1", "/alphabet/es"]) expect(spanishTrack(p, null), p).toBe(true);
    expect(spanishTrack("/start", "es")).toBe(true);
    for (const p of ["/", "/lesson/l01", "/sounds/en/1", "/alphabet/en", "/practice"]) expect(spanishTrack(p, null), p).toBe(false);
  });
});

describe("the same foundation both ways", () => {
  it("has eight steps in the same three stages for English and for Spanish, each with a time cue", async () => {
    const { FOUNDATION } = await import("../lib/foundation");
    const shape = (lang: "en" | "es") => FOUNDATION[lang].map((s) => `${s.n}${s.stage}`);
    expect(shape("en")).toEqual(shape("es"));
    for (const lang of ["en", "es"] as const) for (const s of FOUNDATION[lang]) expect(s.meta, `${lang} ${s.n}`).toMatch(/min/);
  });
  it("every step is a real page, and knows when it's done", async () => {
    const { FOUNDATION, stepsDone } = await import("../lib/foundation");
    for (const lang of ["en", "es"] as const)
      for (const s of FOUNDATION[lang]) {
        const l = /^\/lesson\/(.+)$/.exec(s.href)?.[1];
        const e = /^\/spanish\/(.+)$/.exec(s.href)?.[1];
        if (l) expect(ALL_LESSONS.some((x) => x.id === l), s.href).toBe(true);
        else if (e) expect(ES_ALL.some((x) => x.id === e), s.href).toBe(true);
        else expect(s.href).toMatch(/^\/(sounds|alphabet)\/(en|es)\/\d$/);
      }
    const d = stepsDone("en", { "sounds:en1": "x", "sounds:en2": "x", "sounds:en3": "x" }, { enf4: 5, enf5: 1 });
    expect([...d].sort()).toEqual([1, 4]);
  });
});

describe("the practice card", () => {
  it("shows the word as written, never claims 100, and hears the bare vowel first", async () => {
    const { letterScore } = await import("../lib/alphabet");
    const mama = SOUNDS.es[0]!.letters[0]!;
    expect(letterScore(mama, ["mama"], 1)).toEqual({ score: 95, heard: "mamá" });
    expect(mama.sound).toBe("a");
    expect(mama.syl).toEqual(["ma", "má"]);
  });
});
