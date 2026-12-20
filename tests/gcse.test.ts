import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { THEMES } from "../content/gcse";
import { band, missing, readCaught, report, roleOk, weakest } from "../lib/gcse";

describe("GCSE Spanish practice (19 Dec)", () => {
  it("has the four kinds of task at both tiers in every theme", () => {
    for (const t of THEMES) {
      for (const tier of ["F", "H"] as const) {
        expect(t.role[tier].tasks).toHaveLength(5);
        expect(t.role[tier].tasks.some((x) => x.ask)).toBe(true);
        expect(t.read[tier].qs.length).toBeGreaterThanOrEqual(3);
        expect(t.photo.qs[tier].length).toBeGreaterThanOrEqual(2);
        expect(t.dictation[tier].length).toBeGreaterThanOrEqual(3);
        expect(t.clip[tier].qs.length).toBeGreaterThanOrEqual(3);
      }
      expect(t.read.F.text.split(/\s+/).length).toBeGreaterThanOrEqual(35);
      expect(t.read.H.text.split(/\s+/).length).toBeGreaterThanOrEqual(50);
    }
  });
  it("names no exam board, gives no grade, and keeps no recordings", () => {
    const src = ["content/gcse.ts", "lib/gcse.ts", "components/GcsePractice.tsx", "app/gcse/page.tsx"].map((f) => readFileSync(f, "utf8")).join("\n");
    expect(src).not.toMatch(/\b(AQA|Edexcel|OCR|WJEC|Eduqas|Pearson)\b/);
    expect(src).not.toMatch(/keepAudio|MediaRecorder|fetch\(|\/api\//);
    expect(src).not.toMatch(/grade [1-9]|\bgrade\b \d|you got a [1-9]/i);
    const shown = readFileSync("components/GcsePractice.tsx", "utf8");
    expect(shown).toMatch(/not GCSE marks or grades/);
    const JARGON = /\b(verb|preterite|imperfect|conjugat|infinitive|subjunctive|tense|adjective|noun|pronoun)\b/i;
    expect(readFileSync("lib/gcse.ts", "utf8").match(/"[^"]*"/g)!.join(" ").match(JARGON)).toBeNull();
    expect(JSON.stringify(THEMES).match(JARGON)).toBeNull();
  });
  it("checks role-play answers for the right kind of reply", () => {
    const t = THEMES[1]!.role.F.tasks;
    expect(roleOk(t[0]!, "tengo una habitación para dos noches")).toBe(true);
    expect(roleOk(t[0]!, "hola")).toBe(false);
    expect(roleOk(t[4]!, "a qué hora es el desayuno")).toBe(true);
    expect(roleOk(t[4]!, "me gusta el desayuno")).toBe(false);
  });
  it("builds an honest report and finds what to fix", () => {
    const r = report({
      tier: "F",
      theme: "family",
      role: [true, true, false, true, true],
      read: { caught: 0.9, answers: ["vivo con mi madre y mi hermano", "es muy simpático porque me ayuda"] },
      photo: { answers: ["hay una familia en un parque", "me gusta comer fuera porque hace sol", "los domingos vamos al cine"] },
    });
    expect(r.find((c) => c.id === "listening")!.score).toBeNull();
    expect(band(0.9)).toBe("strong");
    expect(weakest(r)).not.toBeNull();
    expect(missing({ tier: "F", theme: "x", photo: { answers: ["me gusta el cine porque es divertido y barato"] } })).toEqual(["past", "future"]);
    expect(readCaught("Me llamo Lucía", "me llamo lucia")).toBe(1);
  });

  it("asking back counts, and every area has a short drill", async () => {
    const { features } = await import("../lib/gcse");
    expect(features("me gusta mucho, ¿y tú?").askBack).toBe(true);
    const src = readFileSync("components/GcsePractice.tsx", "utf8");
    for (const id of ["message", "range", "going", "reading", "listening"]) expect(src).toMatch(new RegExp(`\\b${id}: \\["`));
  });

  it("the model answer waits until after you've answered; the report shows its evidence", () => {
    const src = readFileSync("components/GcsePractice.tsx", "utf8");
    expect(src).toMatch(/state === "done" && q\.model && !showModel/);
    expect(src).toContain("Replay the question");
    expect(src).toMatch(/role-play \$\{r\.role\.filter\(Boolean\)\.length\}\/\$\{r\.role\.length\} tasks/);
  });

  it("ticks show the word that earned them; the picture checklist; no recording of pupils", async () => {
    const { proof, photoChecklist } = await import("../lib/gcse");
    const p = proof("Sí, me gusta mucho comer fuera porque hace sol, ¿y tú?");
    expect(p.why).toBe("porque");
    expect(p.askBack).toBe("y tú");
    expect(p.opinion).toBe("me gusta");
    expect(photoChecklist("En la foto hay una familia en un parque y están comiendo; creo que están contentos")).toEqual({ who: true, where: true, doing: true, think: true });
    expect(photoChecklist("hay dos personas")).toEqual({ who: true, where: false, doing: false, think: false });
    expect(readFileSync("components/GcsePractice.tsx", "utf8")).not.toMatch(/MediaRecorder|keepAudio|Hear my take/);
  });

  it("«¿y tú?» is asking back, not joining ideas", async () => {
    const { features, proof } = await import("../lib/gcse");
    expect(features("Sí, me gusta mucho comer fuera, ¿y tú?").join).toBe(false);
    expect(features("Sí, me gusta mucho comer fuera, ¿y tú?").askBack).toBe(true);
    expect(proof("me gusta el cine y el teatro").join).toBe("y");
  });

  it("one question open at a time, with Next question and Question n of N", () => {
    const src = readFileSync("components/GcsePractice.tsx", "utf8");
    expect(src).toContain("Next question →");
    expect(src).toMatch(/Question \{n\} of \{of\}/);
    expect(src).toMatch(/i <= k \?/);
  });

  it("helping at home: every question has its English meaning; no names, no recordings, the right privacy words", () => {
    for (const t of THEMES)
      for (const tier of ["F", "H"] as const) {
        expect(t.read[tier].qsEn).toHaveLength(t.read[tier].qs.length);
        expect(t.photo.qsEn[tier]).toHaveLength(t.photo.qs[tier].length);
      }
    const src = readFileSync("components/GcsePractice.tsx", "utf8");
    expect(src).toContain("keeps no recordings");
    expect(src).not.toMatch(/never leaves (this|the) (device|phone)/i);
    expect(src).not.toMatch(/child'?s name|pupil name|student name/i);
  });
});
