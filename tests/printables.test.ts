import { describe, expect, it } from "vitest";
import { HOW, PRINTABLES, courseOfPrintable, printableById } from "@/content/printables";
import { wrap } from "@/components/MakeSheet";
import { spanishTrack } from "@/lib/track";

describe("cut and make", () => {
  it("every activity in both courses, same kinds in the same order (parity)", () => {
    expect(PRINTABLES.es.map((p) => p.kind)).toEqual(PRINTABLES.en.map((p) => p.kind));
    for (const p of [...PRINTABLES.es, ...PRINTABLES.en]) {
      expect(printableById(p.id)).toBe(p);
      expect(courseOfPrintable(p.id)).toBe(p.id.startsWith("es-") ? "es" : "en");
      expect(HOW[p.kind].play.length).toBeGreaterThan(0);
    }
  });
  it("pieces have the right counts to build", () => {
    for (const p of [...PRINTABLES.es, ...PRINTABLES.en]) {
      if (p.kind === "cube") expect(p.faces).toHaveLength(6);
      if (p.kind === "spinner") expect(p.items).toHaveLength(8);
      if (p.kind === "slider") expect(p.items.length).toBeLessThanOrEqual(7);
      if (p.kind === "dominoes") expect(p.pairs).toHaveLength(8);
      if (p.kind === "tents") expect(p.cards).toHaveLength(4);
      if (p.kind === "sort") {
        expect(p.cards).toHaveLength(12);
        expect(p.cards.filter((c) => c[1] === 0)).toHaveLength(6);
      }
    }
  });
  it("text fits: no line longer than its box allows", () => {
    expect(wrap("¿Qué haces los fines de semana?", 14).every((l) => l.length <= 14)).toBe(true);
    for (const p of [...PRINTABLES.es, ...PRINTABLES.en]) if (p.kind === "cube") for (const [f] of p.faces) expect(wrap(f, 14).length, f).toBeLessThanOrEqual(4);
  });
  it("never shows the drink that must not appear as text", () => {
    const all = JSON.stringify(PRINTABLES).toLowerCase();
    expect(all).not.toContain("flat white");
  });
  it("Spanish-course pieces open in the Spanish course", () => {
    for (const p of PRINTABLES.es) expect(spanishTrack(`/make/${p.id}`, null, null)).toBe(true);
    for (const p of PRINTABLES.en) expect(spanishTrack(`/make/${p.id}`, null, null)).toBe(false);
  });
});

describe("cut and make, round two", () => {
  it("every sort card has a reason, and ser/estar cards suit anyone (o/a)", () => {
    for (const p of [...PRINTABLES.es, ...PRINTABLES.en]) if (p.kind === "sort") for (const c of p.cards) expect(c[2].length, c[0]).toBeGreaterThan(3);
    const se = PRINTABLES.es.find((p) => p.kind === "sort")!;
    if (se.kind !== "sort") throw new Error();
    for (const w of ["cansado/a", "profesor/a", "contento/a"]) expect(se.cards.map((c) => c[0])).toContain(w);
    expect(se.both?.map((b) => b.word)).toEqual(["listo/a", "aburrido/a", "rico/a"]);
  });
  it("the English course's reasons read in Spanish", () => {
    const md = PRINTABLES.en.find((p) => p.kind === "sort")!;
    if (md.kind !== "sort") throw new Error();
    expect(md.cards.some((c) => /tarea|creas|expresión/.test(c[2]))).toBe(true);
  });
});

describe("cut and make, round three: a speaking loop", async () => {
  const { checkLine } = await import("@/components/MakePlay");
  const { RULES } = await import("@/content/printables");
  it("every piece has an outcome and one sound; every cube face a follow-up; every role a goal", () => {
    for (const p of [...PRINTABLES.es, ...PRINTABLES.en]) {
      expect(p.canNow.length).toBeGreaterThan(5);
      expect(p.sound.length).toBeGreaterThan(5);
      if (p.kind === "cube") for (const [, f] of p.faces) expect(f.length).toBeGreaterThan(1);
      if (p.kind === "tents") for (const c of p.cards) expect(c.goal).toMatch(/Done when|Lo has hecho/);
      if (p.kind === "spinner" && p.topic === "cafe") expect(p.script?.length).toBeGreaterThanOrEqual(3);
      if (p.kind === "slider" && p.map) expect(p.map.places).toHaveLength(6);
    }
    expect(RULES.en).toMatch(/full sentence/);
  });
  it("the on-screen check: the phone's estimate and one thing to improve", () => {
    expect(checkLine("es", "Un café, por favor.", ["un café por favor"]).score).toBeGreaterThanOrEqual(85);
    const miss = checkLine("es", "Son las tres.", ["las tres"]);
    expect(miss.score).toBeLessThan(85);
    expect(miss.tip).toMatch(/son/);
    // 1 Jan: the phone's estimate never shows 100%.
    expect(checkLine("en", "Could I have a coffee, please?", ["could i have a coffee please"]).score).toBe(95);
    expect(checkLine("en", "Could I have a coffee, please?", ["a coffee"]).tip).toMatch(/No se oyó/);
  });
});

describe("cut and make thumbnails", async () => {
  const { readFileSync, existsSync } = await import("node:fs");
  const { thumbSvg } = await import("@/lib/make-thumb");
  it("every piece has an up-to-date thumbnail (run: npx tsx scripts/gen-make-thumbs.ts)", () => {
    for (const p of [...PRINTABLES.es, ...PRINTABLES.en]) {
      const f = `public/make/thumbs/${p.id}.svg`;
      expect(existsSync(f), f).toBe(true);
      expect(readFileSync(f, "utf8") === thumbSvg(p), `${f} is out of date`).toBe(true);
    }
  }, 30000);
});

describe("cut and make, everything (28 Dec)", async () => {
  const { TOPICS, phrasesOf, pagesOf, HOW } = await import("@/content/printables");
  const { lessonPlan } = await import("@/components/MakeSheet");
  const { qrMatrix } = await import("@/lib/qr");
  const all = [...PRINTABLES.es, ...PRINTABLES.en];
  it("both courses have the same pieces, in the same order", () => {
    expect(PRINTABLES.es.map((p) => p.kind + p.topic + p.level)).toEqual(PRINTABLES.en.map((p) => p.kind + p.topic + p.level));
    expect(PRINTABLES.es.length).toBeGreaterThanOrEqual(55);
  });
  it("every piece has a known topic, a level, and the right number of parts", () => {
    for (const p of all) {
      expect(TOPICS.some((t) => t.id === p.topic), p.id).toBe(true);
      expect(["A1", "A2"]).toContain(p.level);
      if (p.kind === "fortune") expect(p.questions).toHaveLength(8);
      if (p.kind === "flipbook") for (const c of p.cols) expect(c).toHaveLength(6);
      if (p.kind === "bingo") expect(p.words.length).toBeGreaterThanOrEqual(12);
      if (p.kind === "faces") expect(p.people.length).toBe(p.mode === "guess" ? 12 : 4);
      if (p.kind === "body") expect(p.parts.length).toBeLessThanOrEqual(10);
      if (p.kind === "grid") expect(p.cards.length).toBeLessThanOrEqual(p.cols * p.rows);
      expect(pagesOf(p)).toBeGreaterThanOrEqual(1);
    }
  });
  it("every speaking piece has phrases for the on-screen voice (board squares and the sounds poster are read, not spoken)", () => {
    for (const p of all) if (!(p.kind === "board" || (p.kind === "poster" && p.speak === false) || p.id.endsWith("timers"))) expect(phrasesOf(p).length, p.id).toBeGreaterThan(2);
  });
  it("a lesson plan for every piece: five steps and a cover note", () => {
    for (const p of all) expect(lessonPlan(p, p.id.startsWith("es-") ? "en" : "es", HOW[p.kind])).toHaveLength(6);
  });
  it("every piece's QR code fits (version 10 at most)", () => {
    for (const p of all) expect(qrMatrix(`https://lucasartificialintelligence-loop-de.vercel.app/make/${p.id}?c=es#play`).length).toBeLessThanOrEqual(57);
  }, 30000);
  it("play money, tickets and check-in cards say they aren't real; no invented card asks for a real name", () => {
    for (const p of all) {
      if (p.kind === "money") expect(p.coins.length).toBeGreaterThan(0);
      if (p.kind === "grid" && (p.style === "ticket" || p.style === "passport") && !p.id.includes("exit")) for (const c of p.cards) expect(c.foot ?? "", p.id).toMatch(/not a real|no es un/);
      if (p.kind === "grid" && p.style === "passport") for (const c of p.cards) expect(c.lines.join(" ")).toMatch(/invented|inventado/);
    }
  });
  it("no medical doses anywhere", () => {
    const text = JSON.stringify(all).toLowerCase();
    expect(text).not.toMatch(/\b\d+\s?(mg|ml)\b|cada \d+ horas|every \d+ hours|pastillas al día|tablets a day/);
  });
});
