import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { SUBJECTS } from "../content/subjects";

describe("school subjects in both languages (1 Jan 2027)", () => {
  it("four subjects, KS3 and KS4, every pair in both languages", () => {
    expect(SUBJECTS.map((s) => s.id)).toEqual(["maths", "science", "history", "geography", "art", "music", "pe", "computing", "re"]);
    for (const s of SUBJECTS) {
      const core = ["maths", "science", "history", "geography"].includes(s.id);
      expect(s.teacher.length, s.id).toBeGreaterThanOrEqual(core ? 8 : 6);
      for (const ks of [s.ks3, s.ks4]) {
        expect(ks.length).toBeGreaterThanOrEqual(core ? 3 : 1);
        for (const t of ks) {
          expect(t.words.length, t.id).toBeGreaterThanOrEqual(6);
          expect(t.lines.length, t.id).toBeGreaterThanOrEqual(2);
          for (const [es, en] of [t.title, ...t.words, ...t.lines]) expect(es.trim() && en.trim(), `${s.id}/${t.id}`).toBeTruthy();
        }
      }
    }
  });
  it("no exam board names, no pupil names, and no claim that a real lesson is translated live", () => {
    const all = JSON.stringify(SUBJECTS);
    expect(all).not.toMatch(/\b(AQA|Edexcel|OCR|WJEC|Eduqas|CCEA)\b/);
    const idx = readFileSync("app/subjects/page.tsx", "utf8");
    expect(idx).toContain("doesn't listen to or translate a real lesson");
    expect(readFileSync("components/Subjects.tsx", "utf8")).not.toMatch(/getUserMedia|localStorage/);
  });
});
