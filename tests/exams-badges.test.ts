/** Official exams and completion badges (31 Dec): the badges say "completed", never "certified". */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { EXAMS, EXAM_SOURCES, aimFor } from "@/content/exams";
import { badgeSvg, collectBadges, COMPLETED } from "@/components/Badges";
import { milestones } from "@/components/More3";

describe("official exams", () => {
  it("lists the official exams for each course, each with an official site", () => {
    expect(EXAMS.es.map((x) => x.id)).toEqual(["dele", "siele"]);
    expect(EXAMS.en.map((x) => x.id)).toEqual(["cambridge", "languagecert", "ielts"]);
    for (const x of [...EXAMS.es, ...EXAMS.en]) expect(x.url).toMatch(/^https:\/\//);
    expect(EXAM_SOURCES.length).toBeGreaterThan(5);
  });
  it("gives no prices or dates, and says Loop Deck isn't a partner", () => {
    const all = JSON.stringify(EXAMS);
    expect(all).not.toMatch(/[£€$]\s?\d/);
    const p = readFileSync("app/exams/page.tsx", "utf8");
    expect(p).toContain("isn't a partner of any of these exam bodies and gets nothing");
    expect(readFileSync("components/ExamAim.tsx", "utf8")).toContain("not a prediction that you'll pass");
  });
  it("suggests the level of the highest stage completed", () => {
    expect(aimFor("B1")).toBe("B1");
    expect(aimFor("x")).toBe("A1");
  });
});

describe("completion badges", () => {
  const ms = milestones("es", { answers: 150, spokenSecs: 0, boss: 1, scenesNoHint: 0, phrases: 0, weeks: 0 });
  const list = collectBadges("es", { stages: { "es:a1": "2026-12-01T10:00:00Z" }, boss: { "es:a1": "2026-12-02T10:00:00Z" }, ms });

  it("makes a badge for each stage, boss level and milestone completed, and nothing else", () => {
    expect(list.map((b) => b.id)).toEqual(["stage-a1", "boss-a1", "ms-first", "ms-100", "ms-boss"]);
  });

  it("every badge says COMPLETED and never certified", () => {
    for (const b of list)
      for (const c of ["es", "en"] as const) {
        const svg = badgeSvg(b, c);
        expect(svg).toContain(COMPLETED[c === "es" ? "en" : "es"]);
        expect(svg).not.toMatch(/certif/i);
      }
  });

  it("no learner-facing badge or record wording claims to certify", () => {
    for (const f of ["components/Badges.tsx", "app/badges/page.tsx"]) {
      // Comments and the /certificate page address are not wording a learner reads.
      const shown = readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/certificate\b/g, "");
      for (const m of shown.match(/[^."]*certif[^."]*/gi) ?? []) expect(m, `${f}: ${m}`).toMatch(/isn't a certificate|no es un certificado|official certificate|certificado oficial|not a certificate/i);
    }
    const rec = readFileSync("components/LearnerExtras.tsx", "utf8");
    expect(rec).not.toContain("This certifies");
    expect(rec).not.toContain("Certificate of completion");
    expect(rec).toContain("Stage completed");
  });

  it("badges carry no name", () => {
    expect(badgeSvg(list[0]!, "es")).not.toMatch(/name|nombre/i);
  });
});
