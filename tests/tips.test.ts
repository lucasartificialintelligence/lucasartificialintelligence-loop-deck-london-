import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { ES_TIPS, TIP_HABER, TIP_PAST } from "../content/spanish-tips";
import { esLesson } from "../content/spanish";
import { gradeEs, type EsPrompt } from "../lib/spanish";
import { pathFor } from "../lib/profile";

const p = (id: string) => TIP_PAST.segments.find((s) => s.id === id) as EsPrompt;

describe("hints & tips: the 3-chunk past hack", () => {
  it("is a beginner hints-and-tips lesson with the formula card first", () => {
    expect(esLesson("esh1")).toBe(TIP_PAST);
    expect(TIP_PAST.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "past-tense", "1-minute-hack", "chunking"]));
    expect(TIP_PAST.card?.rows.map((r) => r.say)).toEqual(["Fui a", "Estaba", "Iba a"]);
    expect(TIP_PAST.card?.rule?.map((r) => r.to)).toEqual(["-ando", "-iendo", "-iendo"]);
    expect(readFileSync("app/spanish/[id]/page.tsx", "utf8")).toContain("<TipCard card={l.card} />");
  });

  it("drills every phrase and the -ando / -iendo swap out loud, with two new verbs", () => {
    const answers = TIP_PAST.segments.filter((s): s is EsPrompt => s.kind === "prompt").map((s) => s.answers[0]);
    for (const a of ["Fui a caminar", "Fui a correr", "Fui a la tienda", "Estaba caminando", "Estaba corriendo", "Iba a correr", "Iba a caminar", "Caminando", "Corriendo", "Abriendo", "Hablando", "Comiendo"]) expect(answers).toContain(a);
  });

  it("stays jargon-free", () => {
    const text = JSON.stringify(TIP_PAST).toLowerCase();
    for (const w of ["preterite", "imperfect", "gerund", "infinitive", "conjugat"]) expect(text).not.toContain(w);
  });

  it("names the estaba + unchanged word slip, and accepts cansado or cansada", () => {
    expect(gradeEs(p("p09"), ["estaba caminar"]).traps.map((t) => t.tag)).toContain("ing");
    expect(gradeEs(p("p09"), ["estaba caminando"]).score).toBeGreaterThanOrEqual(85);
    expect(gradeEs(p("p14"), ["iba a caminar en el parque pero estaba cansada"]).score).toBeGreaterThanOrEqual(85);
    expect(gradeEs(p("p14"), ["iba a caminar en el parque pero estaba cansado"]).traps).toEqual([]);
  });

  it("is offered to Spanish beginners after the foundation, and listed on /spanish", () => {
    expect(pathFor({ learn: "es", level: "beginner", goal: "conversation" }).map((s) => s.href)).toContain("/spanish/esh1");
    expect(readFileSync("app/spanish/page.tsx", "utf8")).toContain('id="tips"');
  });
});

describe("hints & tips: the 4 words (había, hay, habrá, habría)", () => {
  const q = (id: string) => TIP_HABER.segments.find((s) => s.id === id) as EsPrompt;

  it("follows the past hack, with the timeline card and the two rules", () => {
    expect(ES_TIPS.map((l) => l.id)).toEqual(["esh1", "esh2"]);
    expect(TIP_HABER.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "haber", "1-minute-hack", "high-frequency"]));
    expect(TIP_HABER.card?.rows.map((r) => r.say)).toEqual(["Había", "Hay", "Habrá", "Habría"]);
    expect(TIP_HABER.card?.rules?.join(" ")).toMatch(/never change/);
    expect(TIP_HABER.card?.rules?.join(" ")).toMatch(/silent/);
  });

  it("drills each word, its match-day example, and the check-in phrase", () => {
    const answers = TIP_HABER.segments.filter((s): s is EsPrompt => s.kind === "prompt").map((s) => s.answers[0]);
    for (const a of ["Había", "Hay", "Habrá", "Habría", "Ayer había mucha gente en el partido", "Hoy hay otro partido", "Mañana habrá un partido importante", "Habría más gente si las entradas fueran gratis", "¿Entendiste?"]) expect(answers).toContain(a);
    const sentences = TIP_HABER.segments.filter((s): s is EsPrompt => s.kind === "prompt" && s.answers[0]!.split(" ").length > 3);
    expect(sentences.every((s) => /partido|gente|aficionados|goles/.test(s.answers[0]!))).toBe(true);
  });

  it("names the plural slip, and stays jargon-free", () => {
    expect(gradeEs(q("p10"), ["habían muchos aficionados"]).traps.map((t) => t.tag)).toContain("never-changes");
    expect(gradeEs(q("p10"), ["había muchos aficionados"]).score).toBeGreaterThanOrEqual(85);
    const text = JSON.stringify(TIP_HABER).toLowerCase();
    for (const w of ["impersonal", "conditional", "subjunctive", "imperfect", "preterite"]) expect(text).not.toContain(w);
  });
});
