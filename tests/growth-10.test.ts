import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { buildReport, monthName, prevMonth } from "@/lib/month-report";

const r = (line: string, score: number, at: string, lesson = "L1") => ({ lesson, line, score, at });

describe("10. Monthly progress report", () => {
  const rows = [
    r("Quiero agua", 50, "2027-01-03T10:00:00Z"),
    r("Quiero agua", 85, "2027-01-09T10:00:00Z"),
    r("Fui al parque", 40, "2027-01-09T11:00:00Z"),
    r("Fui al parque", 55, "2027-01-10T11:00:00Z"),
    r("Hola", 90, "2026-12-30T10:00:00Z"),
  ];
  it("counts the month's sentences, days and lessons, against the month before", () => {
    const x = buildReport(rows, "2027-01", 4);
    expect(x).toMatchObject({ said: 4, saidBefore: 1, days: 3, lessons: ["L1"], avg: 58, avgBefore: 90, due: 4 });
  });
  it("what got better and what's still tricky (two tries or more)", () => {
    const x = buildReport(rows, "2027-01", 0);
    expect(x.improved.map((l) => [l.line, l.first, l.best])).toEqual([
      ["Quiero agua", 50, 85],
      ["Fui al parque", 40, 55],
    ]);
    expect(x.tricky.map((l) => l.line)).toEqual(["Fui al parque"]);
  });
  it("an empty month, months by name, and nothing leaves the phone", () => {
    expect(buildReport([], "2027-02", 0)).toMatchObject({ said: 0, avg: null });
    expect(prevMonth("2027-01")).toBe("2026-12");
    expect(monthName("2026-12", "es")).toBe("diciembre de 2026");
    expect(readFileSync("components/MonthReport.tsx", "utf8")).not.toMatch(/fetch\(/);
  });
});
