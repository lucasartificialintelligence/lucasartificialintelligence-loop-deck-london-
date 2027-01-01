/** The seventh set (1 Jan): 22 new builds; the other 8 already existed. */
import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { ASK, crashDay, CRASH, gaveReason, MATS, numberItem, OPINIONS, PICTURES, POLITE, sameNumber, STARTERS, wordsUsed, ANOTHER, BAD_LINE } from "@/content/seventh";
import { LIFE_PACKS } from "@/content/life-packs";
import { decodeResult, encodeResult } from "@/lib/result-code";

const seq = (...xs: number[]) => {
  let i = 0;
  return () => xs[i++ % xs.length]!;
};
const all = JSON.stringify(LIFE_PACKS);

describe("the seventh set", () => {
  it("both courses have the same drills", () => {
    for (const d of [ASK, OPINIONS, ANOTHER, POLITE, PICTURES, BAD_LINE, STARTERS, MATS, CRASH]) expect(d.es.length, JSON.stringify(d.es[0]).slice(0, 30)).toBe(d.en.length);
  });
  it("#4 numbers: said one way, typed as digits", () => {
    expect(numberItem("es", "price", seq(0.5, 0.5))).toEqual({ say: "25 euros con 50", type: "25,50" });
    expect(numberItem("en", "time", seq(0, 0))).toEqual({ say: "1 o'clock", type: "1:00" });
    expect(numberItem("en", "phone", seq(0.1)).type).toMatch(/^\d{9}$/);
    expect(numberItem("en", "date", seq(0, 0)).say).toBe("the 1st of January");
    expect(sameNumber("25.50", "25,50")).toBe(true);
  });
  it("#6 a reason is heard; #9 the words used are found", () => {
    expect(gaveReason("es", "prefiero la playa porque me gusta el mar")).toBe(true);
    expect(gaveReason("en", "tea, obviously")).toBe(false);
    expect(wordsUsed("hay un perro y un árbol", PICTURES.es[0]!.words)).toEqual(["perro", "árbol"]);
  });
  it("#11–17 life packs: every card has four lines; no prices; no clubs; London for the English course", () => {
    for (const p of LIFE_PACKS) for (const s of p.sections) for (const c of s.cards ?? []) for (const k of ["hear", "say", "fast", "problem"] as const) expect(c[k][0].length, `${p.id}/${c.id}/${k}`).toBeGreaterThan(3);
    expect(all).not.toMatch(/£\s?\d|€\s?\d|\d+\s?(pounds|euros|libras)/i);
    expect(all).not.toMatch(/Arsenal|Chelsea|Madrid CF|Real Madrid|Barça|Atlético|Tottenham|United/);
    expect(LIFE_PACKS.find((p) => p.id === "london")!.course).toBe("en");
    expect(LIFE_PACKS.map((p) => p.id)).toEqual(expect.arrayContaining(["london", "madrid", "barcelona", "interview-en", "interview-es", "football-es", "football-en", "seasons-es", "seasons-en"]));
  });
  it("#18 result codes round-trip and catch typos", () => {
    const c = encodeResult(12, "l03", 84);
    expect(decodeResult(c)).toEqual({ seat: 12, lesson: "l03", score: 84 });
    expect(decodeResult(c.replace("84", "48"))).toBeNull();
    expect(encodeResult(1, "x", 100)).toMatch(/-95-/);
  });
  it("#27 crash course: day 1 a week before, day 7 the day you fly", () => {
    const today = new Date(2027, 0, 10);
    expect(crashDay("2027-01-16", today)).toBe(1);
    expect(crashDay("2027-01-10", today)).toBe(7);
    expect(crashDay("2027-01-30", today)).toBeNull();
  });
  it("#24 keyboard shortcuts; #28 the card has no voice or name; #29 the Lucas Deck door", () => {
    expect(readFileSync("components/Player.tsx", "utf8")).toContain('e.key === "r" || e.key === "R"');
    expect(readFileSync("components/Product7.tsx", "utf8")).toContain("no voice, no name");
    expect(readFileSync("app/from-lucas-deck/page.tsx", "utf8")).toContain("/start?learn=es");
  });
  it("pages exist for every new drill", () => {
    for (const r of ["numbers", "ask", "swap-roles", "opinion", "another-way", "polite", "describe", "bad-line", "life", "crash-course", "share-phrase", "from-lucas-deck", "my-code", "teach/codes", "teach/assess", "teach/starters", "teach/mats"]) expect(existsSync(`app/${r}/page.tsx`), r).toBe(true);
  });
});
