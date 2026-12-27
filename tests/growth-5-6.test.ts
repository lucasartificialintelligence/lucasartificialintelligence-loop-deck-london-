import { describe, expect, it } from "vitest";
import { weekId, weekSeed, recordBest, readChallenge, challengeLink, weekLabel } from "@/lib/weekly-challenge";
import { cardLines } from "@/lib/share-card";
import { quickRound } from "@/lib/quickdrill";

describe("6. Weekly challenge", () => {
  it("ISO weeks, including the turn of the year", () => {
    expect(weekId(new Date(2026, 11, 27))).toBe("2026-W52");
    expect(weekId(new Date(2026, 11, 28))).toBe("2026-W53");
    expect(weekId(new Date(2027, 0, 4))).toBe("2027-W01");
  });
  it("everyone gets the same sentences in a week; next week is different", () => {
    const a = quickRound("es", 20, weekSeed("2027-W01", "es")).map((x) => x.cue);
    expect(quickRound("es", 20, weekSeed("2027-W01", "es")).map((x) => x.cue)).toEqual(a);
    expect(quickRound("es", 20, weekSeed("2027-W02", "es")).map((x) => x.cue)).not.toEqual(a);
  });
  it("shows weeks as dates people read", () => {
    expect(weekLabel("2026-W52", "en")).toBe("week of 21 Dec");
    expect(weekLabel("2027-W01", "es")).toBe("semana del 4 ene");
  });
  it("keeps the best score per week and course", () => {
    let r = recordBest({}, "2027-W01|es", 9);
    expect(r).toMatchObject({ best: 9, beat: true });
    r = recordBest(r.bests, "2027-W01|es", 7);
    expect(r).toMatchObject({ best: 9, beat: false });
    expect(recordBest(r.bests, "2027-W01|es", 12)).toMatchObject({ best: 12, beat: true });
  });
  it("a friend's link carries only the week and a number", () => {
    const link = challengeLink("https://x.app", "es", "2027-W01", 14);
    expect(link).toBe("https://x.app/sesenta?c=es&semana=1&reto=14&w=2027-W01");
    expect(readChallenge(new URL(link).searchParams)).toEqual({ n: 14, week: "2027-W01" });
    expect(readChallenge(new URLSearchParams("reto=999&w=2027-W01"))).toBeNull();
    expect(readChallenge(new URLSearchParams("reto=5&w=<script>"))).toBeNull();
  });
});

describe("5. Result picture", () => {
  it("says the score, the course and the mode, in the screen's language, and nothing about the person", () => {
    const en = cardLines({ ui: "en", course: "es", right: 14, mode: "week", week: "2027-W01", site: "x" });
    expect(en).toEqual({ big: "14", line: "sentences said out loud in Spanish in 60 seconds", mode: "Weekly challenge · week of 4 Jan", ask: "Can you beat it?" });
    expect(cardLines({ ui: "es", course: "en", right: 3, mode: "cold", site: "x" }).line).toBe("frases dichas en voz alta en inglés en 60 segundos");
  });
});
