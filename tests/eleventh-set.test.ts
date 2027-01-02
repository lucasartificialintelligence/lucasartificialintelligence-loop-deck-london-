import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import * as E from "../content/eleventh";
import { PT_BRANCHES } from "../content/portuguese";
import { SUBJECTS } from "../content/subjects";

const C = ["en", "es"] as const;
const all = JSON.stringify(E);

describe("the eleventh set (2 Jan 2027)", () => {
  it("both courses; nothing vulgar, no jargon, no doses, no flat white", () => {
    for (const c of C) for (const x of [E.TWISTS, E.INSTRUCTIONS, E.TWISTERS, E.KINDER, E.NEWS, E.FEELINGS]) expect((x as Record<string, unknown[]>)[c].length, c).toBeGreaterThan(0);
    for (const k of ["doctor", "renting", "bank", "volunteering"] as const) for (const c of C) expect(E.LIFE_ADMIN[k][c].length).toBeGreaterThan(0);
    expect(all).not.toMatch(/boludo|pendejo|coño|\bcoger\b|\bcojo\b|cabrón|\bshit|\bfuck/i);
    expect(all).not.toMatch(/\b(verb|noun|adjective|subjunctive|tense)\b/i);
    expect(all).not.toMatch(/\b\d+\s?(mg|ml of medicine|tablets? (a|per) day)\b/i);
    expect(all).not.toMatch(/flat white/i);
    expect(JSON.stringify(E.LIFE_ADMIN.doctor)).toMatch(/no medical advice|sin consejos médicos/);
    expect(JSON.stringify(E.LIFE_ADMIN.bank)).toMatch(/never say or type real card numbers/);
  });
  it("every branch (twists, Portuguese) reaches an end through real nodes", () => {
    for (const b of [...E.TWISTS.en, ...E.TWISTS.es, ...PT_BRANCHES]) {
      for (const n of Object.values(b.nodes)) for (const ch of n.choices) expect(b.nodes[ch.next], `${b.id} → ${ch.next}`).toBeTruthy();
      expect(Object.values(b.nodes).some((n) => n.end)).toBe(true);
    }
    expect(PT_BRANCHES).toHaveLength(3);
  });
  it("homework codes carry only menu numbers, and every menu link is a real page", () => {
    expect(E.encodeHomework([9, 3, 3, 99, 1])).toBe("HW-1-3-9");
    expect(E.decodeHomework("hw-1-3-9")).toEqual([1, 3, 9]);
    expect(E.decodeHomework("HW-0-77")).toEqual([]);
    expect(E.decodeHomework("Ana 7B")).toEqual([]);
    for (const m of E.HOMEWORK_MENU) expect(existsSync(`app${m.href}/page.tsx`), m.href).toBe(true);
  });
  it("milestones are quiet and counted for life; nine subjects", () => {
    expect(E.milestonesReached(120).filter((m) => m.done).map((m) => m.at)).toEqual([10, 50, 100]);
    expect(readFileSync("lib/practice-log.ts", "utf8")).toContain("loopdeck.sayCount.");
    expect(readFileSync("components/Eleventh.tsx", "utf8")).not.toMatch(/confetti|streak(?!s: a day)/i);
    expect(SUBJECTS).toHaveLength(9);
  });
  it("every new page exists", () => {
    for (const p of ["twist-talk", "give-instructions", "twisters", "say-it-kinder", "news", "feelings", "doctor", "renting", "bank", "volunteering", "milestones", "confidence-map", "homework-code", "subjects/quiz", "subjects/practical", "subjects/word-problems", "newcomer/first-week", "teach/homework-code", "teach/cover/subjects", "teach/pair-cards", "studio/record-list", "portuguese/talk"]) expect(existsSync(`app/${p}/page.tsx`), p).toBe(true);
  });
});

describe("2 Jan 2027: the song page crash after Chrome translated it", () => {
  it("machine translation is off for the site, and a crash shows our own recovery screen", () => {
    const l = readFileSync("app/layout.tsx", "utf8");
    expect(l).toContain('translate="no"');
    expect(l).toContain('google: "notranslate"');
    const e = readFileSync("app/error.tsx", "utf8");
    expect(e).toContain("Try again");
    expect(e).toContain("Tu progreso está a salvo");
    expect(e).not.toContain("sendBeacon");
  });
});

describe("2 Jan 2027, the tightened review: the two gaps", () => {
  it("shared attempts keep numbers only, and the Phone Lab exists on both courses", () => {
    const a = readFileSync("app/api/attempts/route.ts", "utf8");
    expect(a).toContain("scores: nums(b.scores), timing: nums(b.timing)");
    expect(readFileSync("components/MakePlay.tsx", "utf8")).toContain("logHeard(lang, target, h.text, r.score)");
    const lab = readFileSync("components/PhoneLab.tsx", "utf8");
    expect(lab).toContain("Math.min(95");
    expect(existsSync("app/phone-lab/page.tsx")).toBe(true);
  });
});
