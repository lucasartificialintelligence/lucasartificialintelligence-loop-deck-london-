import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { pathFor } from "../lib/profile";
import { ES_ADVANCED, EN_ADVANCED } from "../content/advanced";
import { esLesson } from "../content/spanish";
import { LABS } from "../lib/lessons-list";
import { HOT_PROMPTS, score, takeaway, opener } from "../lib/hotseat";
import { stepLook } from "../lib/step-look";

describe("the C1–C2 path (18 Dec)", () => {
  it("both courses get the same four lessons, registered and playable", () => {
    expect(ES_ADVANCED.map((l) => l.id)).toEqual(["esa1", "esa2", "esa3", "esa4"]);
    expect(EN_ADVANCED.map((l) => l.id)).toEqual(["ena1", "ena2", "ena3", "ena4"]);
    for (const l of ES_ADVANCED) {
      expect(esLesson(l.id)).toBeTruthy();
      expect(l.segments.filter((s) => s.kind === "prompt").length).toBeGreaterThanOrEqual(8);
    }
    for (const l of EN_ADVANCED) {
      expect(LABS.some((x) => x.id === l.id)).toBe(true);
      expect(l.minutes).toBeLessThanOrEqual(8);
      for (const s of l.segments) if (s.kind === "prompt") for (const a of s.answers) expect(a.text, a.text).not.toMatch(/[.,!?;:]/);
    }
  });

  it("the advanced path is three stages, then an optional warm-up, on both courses", () => {
    for (const learn of ["es", "en"] as const) {
      const steps = pathFor({ learn, level: "advanced", goal: "conversation" });
      const stages = steps.filter((s) => s.stage).map((s) => s.stage);
      expect(stages.length, learn).toBe(4);
      expect(stages[3]).toMatch(/optional|opcional/i);
      expect(steps[0]!.href.startsWith("/hotseat")).toBe(true);
      const hrefs = steps.map((s) => s.href).join(" ");
      for (const n of [1, 2, 3, 4]) expect(hrefs).toContain(learn === "es" ? `/spanish/esa${n}` : `/lesson/ena${n}`);
      // The old intermediate-style tiles only sit in the warm-up now.
      const warm = steps.findIndex((s) => /optional|opcional/i.test(s.stage ?? ""));
      for (const s of steps.slice(0, warm)) expect(s.href).not.toMatch(/es0[23]|\/sounds\/|\/practice|\/test\//);
      for (const s of steps) expect(stepLook(s.href).icon).not.toBe("🎬");
    }
  });

  it("the hot seat has a page, topics on both courses, and measures what was said", () => {
    expect(existsSync("app/hotseat/page.tsx")).toBe(true);
    expect(HOT_PROMPTS.es.length).toBeGreaterThanOrEqual(8);
    expect(HOT_PROMPTS.en.length).toBe(HOT_PROMPTS.es.length);
    const r = score("bueno lo que pasa es que um el tren llegó tarde dicho esto aun así like llegué", 30, "es");
    expect(r.links.filter((l) => l.used).map((l) => l.phrase)).toEqual(["lo que pasa es que", "dicho esto", "aun así"]);
    expect(r.natural.map((f) => f.phrase)).toEqual(["bueno"]); // not the «es que» inside «lo que pasa es que»
    expect(r.leaks.map((f) => f.phrase).sort()).toEqual(["like", "um"]);
    expect(r.wpm).toBe(Math.round((r.words / 30) * 60));
    expect(score("una dos tres cuatro cinco", 2, "es").wpm).toBe(20); // an early stop is measured over 15 seconds
    const e = score("well the thing is o sea I was late having said that bueno even so", 20, "en");
    expect(e.leaks.map((f) => f.phrase).sort()).toEqual(["bueno", "o sea"]);
    expect(e.links.filter((l) => l.used).length).toBe(3);
  });

  it("keeps no recordings and says so in the right words", () => {
    const c = readFileSync("components/HotSeat.tsx", "utf8");
    expect(c).toContain("Loop Deck keeps no recordings of your voice");
    expect(c).not.toMatch(/never leaves the phone|MediaRecorder/);
  });

  it("hot seat round 2: never a bogus best from a few words, a takeaway, cues and a twist for every topic", () => {
    const four = score("hola qué tal bien", 60, "es");
    expect(four.lowSample).toBe(true);
    expect(takeaway(four)).toBe("low");
    const long = score("bueno lo que pasa es que el tren se quedó parado casi cuarenta minutos dicho esto debería haber avisado antes aun así hoy me quedo una hora más para recuperar el tiempo y por un lado lo siento", 30, "es");
    expect(long.lowSample).toBe(false);
    expect(takeaway(long)).toBe("strong");
    for (const c of ["es", "en"] as const) for (const p of HOT_PROMPTS[c]) {
      expect(p.cues?.length, p.prompt).toBe(3);
      expect(p.twist, p.prompt).toBeTruthy();
      expect(opener(p.model).split(/\s+/).length).toBeGreaterThanOrEqual(8);
    }
    // «venga» and «vamos» are also everyday verbs: not counted as fillers.
    expect(score("necesito que venga alguien y vamos a ver", 30, "es").natural.map((f) => f.phrase)).toEqual(["a ver"]);
    const c = readFileSync("components/HotSeat.tsx", "utf8");
    // Safari caught 4 words in continuous mode: one utterance at a time, back to back.
    // 26 Dec (#13): through the shared long-answer listener, which listens one utterance at a time, back to back.
    expect(c).toContain("liveListen(");
    const ll = readFileSync("lib/live-listen.ts", "utf8");
    expect(ll).toContain("rec.continuous = false;");
    expect(ll).toContain("setTimeout(go, 120)");
    expect(c).toContain("if (!r.lowSample) {");
  });
});
