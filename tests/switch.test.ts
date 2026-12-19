import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { SWITCH, round, saidIt } from "../content/switch";
import { levelOf, spanLabel } from "../lib/activity-level";

describe("word switch (19 Dec)", () => {
  it("both courses: three switches, plain words follow their switch, two or more traps", () => {
    for (const c of ["es", "en"] as const) {
      const s = SWITCH[c];
      expect(s.rules.length).toBe(3);
      const ends = c === "es" ? [/ción$/, /idad$/, /os[oa]$/] : [/tion$/, /ty$/, /ous$/];
      for (const i of s.items.filter((x) => !x.trap)) expect(i.say, i.cue).toMatch(ends[i.rule]!);
      expect(s.items.filter((x) => x.trap).length).toBeGreaterThanOrEqual(2);
    }
    // The traps Gemini named or that really catch people.
    expect(SWITCH.es.items.find((i) => i.cue === "dangerous")?.say).toBe("peligroso");
    expect(SWITCH.es.items.find((i) => i.cue === "actually")?.say).toBe("en realidad");
  });
  it("checks what was heard: accents and an article don't matter", () => {
    expect(saidIt(["la informacion"], "información")).toBe(true);
    expect(saidIt(["Dangeroso"], "peligroso")).toBe(false);
    expect(saidIt(["en realidad"], "en realidad")).toBe(true);
    expect(saidIt(["it's a question"], "a question")).toBe(true);
  });
  it("a round: 12 words, two traps, never a trap in the first three", () => {
    for (const seed of [1, 7, 99]) {
      const r = round(SWITCH.es, 12, seed);
      expect(r.length).toBe(12);
      expect(r.filter((i) => i.trap).length).toBe(2);
      expect(r.slice(0, 3).some((i) => i.trap)).toBe(false);
    }
  });
  it("no exact word count claimed, no grammar terms for learners; beginner level", () => {
    const all = readFileSync("content/switch.ts", "utf8") + readFileSync("components/WordSwitch.tsx", "utf8");
    expect(all).not.toMatch(/3[,.]?000|three thousand/i);
    expect(JSON.stringify(SWITCH)).not.toMatch(/\b(adjective|noun|suffix|adjetivo|sustantivo|sufijo)\b/i);
    expect(spanLabel(levelOf("/terminaciones?c=es")!, "en")).toBe("🌱 Beginner · A1–A2");
  });
});

describe("word switch: same sound, English spelling (19 Dec)", () => {
  it("possibilidad / communidad / mysterioso count as said, with a tip; traps never do", async () => {
    const { soundsRight } = await import("../content/switch");
    expect(soundsRight(["possibilidad"], "posibilidad")).toBe(true);
    expect(soundsRight(["communidad"], "comunidad")).toBe(true);
    expect(soundsRight(["mysterioso"], "misterioso")).toBe(true);
    expect(soundsRight(["dangeroso"], "peligroso")).toBe(false);
    expect(readFileSync("components/WordSwitch.tsx", "utf8")).toContain("!it.trap && soundsRight(heard, it.say)");
  });
});
