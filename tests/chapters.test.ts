import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { CHAPTERS, chapterFor } from "../content/chapters";
import { lesson } from "../content/classroom";
import { spanishTrack } from "../lib/track";

describe("Clash chapters (21 Dec)", () => {
  it("one per course, each tied to a real Classroom lesson in the same course", () => {
    expect(CHAPTERS.filter((c) => c.lang === "es").length).toBeGreaterThan(0);
    expect(CHAPTERS.filter((c) => c.lang === "en").length).toBeGreaterThan(0);
    for (const c of CHAPTERS) {
      expect(lesson(c.lesson)?.lang, c.id).toBe(c.lang);
      expect(c.id.startsWith(`${c.lang}_`)).toBe(true);
      expect(chapterFor(c.lesson)?.id).toBe(c.id);
    }
  });
  it("every marked bit is really in its line, every line has its translation, and both sides come up often", () => {
    for (const c of CHAPTERS) {
      let a = 0;
      let b = 0;
      for (const l of c.lines) {
        expect(l.tr.trim().length, l.t).toBeGreaterThan(0);
        for (const m of [...(l.a ?? []), ...(l.b ?? [])]) expect(l.t.includes(m), `${c.id}: «${m}» in «${l.t}»`).toBe(true);
        a += l.a?.length ?? 0;
        b += l.b?.length ?? 0;
      }
      expect(a, c.id).toBeGreaterThanOrEqual(6);
      expect(b, c.id).toBeGreaterThanOrEqual(6);
    }
  });
  it("plain words, no brands, nothing recorded, and the Spanish menu on the Spanish story", () => {
    const JARGON = /\b(verb|verbo|preterite|pret[eé]rito|imperfect|imperfecto|participle|tense|tiempo verbal|present perfect|past simple|adjective|noun)\b/i;
    expect(JSON.stringify(CHAPTERS).match(JARGON)?.[0] ?? null).toBeNull();
    expect(JSON.stringify(CHAPTERS)).not.toMatch(/flat white/i);
    const src = readFileSync("components/ClashChapter.tsx", "utf8");
    expect(src).not.toMatch(/listen\(|liveListen|getUserMedia|MediaRecorder|fetch\(|localStorage/);
    expect(spanishTrack("/chapters/es_cap_estaba_estuvo", null)).toBe(true);
    expect(spanishTrack("/chapters/en_cap_been_went", null)).toBe(false);
    expect(readFileSync("components/Classroom.tsx", "utf8")).toContain("chapterFor(l.id)");
  });
});

describe("a story chapter for every Classroom pair (26 Dec, #19)", () => {
  it("every Classroom lesson has its chapter", async () => {
    const { LESSONS } = await import("../content/classroom");
    for (const l of LESSONS) expect(chapterFor(l.id), l.id).toBeTruthy();
  });
});
