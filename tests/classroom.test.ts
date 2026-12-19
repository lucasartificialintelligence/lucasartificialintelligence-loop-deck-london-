import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { LESSONS, lessonsFor, matchFaq, parts } from "../content/classroom";
import { levelOf } from "../lib/activity-level";
import { spanishTrack } from "../lib/track";

describe("Classroom (19 Dec)", () => {
  it("both courses: three lessons each, ids say the course", () => {
    expect(lessonsFor("es").length).toBe(3);
    expect(lessonsFor("en").length).toBe(3);
    for (const l of LESSONS) expect(l.id.startsWith(`${l.lang}_`)).toBe(true);
  });
  it("every beat, check and answer points at rows that exist; beats only show what's on the board", () => {
    for (const l of LESSONS) {
      const ids = new Set(l.board.flatMap((c) => c.rows.map((r) => r.id)));
      for (const b of l.beats) for (const id of [...b.show, ...(b.hl ?? [])]) expect(ids.has(id), `${l.id} ${id}`).toBe(true);
      for (const b of l.beats) for (const id of b.hl ?? []) expect(b.show.includes(id), `${l.id} hl ${id} not shown`).toBe(true);
      for (const c of l.checks) {
        expect(c.a).toBeLessThan(c.o.length);
        for (const id of c.hl) expect(ids.has(id)).toBe(true);
      }
      for (const f of l.faqs) for (const id of f.hl) expect(ids.has(id), `${l.id} faq ${f.id}`).toBe(true);
    }
  });
  it("plain words: no grammar terms in anything a learner hears or reads", () => {
    const JARGON = /\b(verb|verbo|preterite|pret[eé]rito|imperfect|imperfecto|participle|participio|conjugat|conjug|infinitive|infinitivo|subjunctive|subjuntivo|tense|tiempo verbal|copula|adjective|adjetivo|noun|sustantivo|pronoun|pronombre)\b/i;
    for (const l of LESSONS) {
      const text = JSON.stringify([l.title, l.board, l.beats, l.checks, l.faqs]);
      expect(text.match(JARGON)?.[0] ?? null, l.id).toBeNull();
    }
  });
  it("finds the prepared answer for common questions, in either language, and admits when it has none", () => {
    const se = LESSONS.find((l) => l.id === "es_ser_vs_estar_basics")!;
    expect(matchFaq(se, "What about when I talk about where something is?")?.id).toBe("where");
    expect(matchFaq(se, "¿y con los sentimientos, si estoy triste?")?.id).toBe("feel");
    expect(matchFaq(se, "is it permanent vs temporary?")?.id).toBe("forever");
    expect(matchFaq(se, "zzz qqq")).toBeNull();
    const fue = LESSONS.find((l) => l.id === "es_fue_ir_o_ser")!;
    expect(matchFaq(fue, "how do I say I went?")?.id).toBe("me");
    expect(matchFaq(fue, "why is it the same word?")?.id).toBe("why");
    const tell = LESSONS.find((l) => l.id === "en_say_or_tell")!;
    expect(matchFaq(tell, "¿y para contar un chiste?")?.id).toBe("story");
  });
  it("splits a line into the learner's language and «quoted» words in the language being learned", () => {
    expect(parts("Listen: «Soy profesora». Same.", "es")).toEqual([
      { t: "Listen:", lang: "en" },
      { t: "Soy profesora", lang: "es" },
      { t: ". Same.", lang: "en" },
    ]);
  });
  it("no AI, nothing sent; menus, level badge and the Spanish menu on Spanish lessons", () => {
    const src = readFileSync("components/Classroom.tsx", "utf8");
    expect(src).not.toMatch(/fetch\(|api\.anthropic/);
    const head = readFileSync("components/SiteHeader.tsx", "utf8");
    expect(head).toContain('href="/classroom?c=es"');
    expect(head).toContain('href="/classroom"');
    expect(levelOf("/classroom/es_fue_ir_o_ser")).toBeTruthy();
    expect(spanishTrack("/classroom/es_fue_ir_o_ser", null)).toBe(true);
    expect(spanishTrack("/classroom/en_make_or_do", null)).toBe(false);
  });
});
