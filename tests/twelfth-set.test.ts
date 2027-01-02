import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import * as W from "../content/twelfth";
import { lineLengths, missingTwins, translationClashes } from "../lib/twelfth";
import { myMix, wordOfDay } from "../components/Twelfth";

const C = ["en", "es"] as const;
const all = JSON.stringify(W);

describe("the twelfth set (2 Jan 2027)", () => {
  it("both courses, nothing vulgar, no jargon, no flat white", () => {
    for (const x of [W.WHERE, W.LISTS, W.CLARIFY, W.SERVICES, W.OFFICIAL, W.TEACHER_HELP, W.VOICEMAILS, W.OVERLAP, W.SPORTS, W.ROUTES, W.GOAL_IDEAS]) for (const c of C) expect((x as Record<string, unknown[]>)[c].length, c).toBeGreaterThan(0);
    for (const l of [...W.OVERLAP.es, ...W.OVERLAP.en, ...W.SPORTS.es, ...W.SPORTS.en, ...W.ROUTES.es, ...W.ROUTES.en]) expect(l.answer).toBeLessThan(l.options.length);
    expect(all).not.toMatch(/boludo|pendejo|coño|\bcoger\b|\bcojo\b|cabrón|\bshit|\bfuck/i);
    expect(all).not.toMatch(/\b(verb|noun|adjective|subjunctive|tense|preposition)\b/i);
    expect(all).not.toMatch(/flat white/i);
  });
  it("the memory chain grows by one, with «and» / «y» before the last item", () => {
    expect(W.chainLine("en", 1)).toBe("I went to the market and bought some bread.");
    expect(W.chainLine("es", 3)).toBe("Fui al mercado y compré pan, leche y tomates.");
  });
  it("diagrams, timeline and compass have what the drills ask for", () => {
    for (const d of W.DIAGRAMS) expect(d.parts.map((p) => p.n)).toEqual(d.parts.map((_, i) => i + 1));
    expect(W.TIMELINE.map((t) => Number(t.year))).toEqual([...W.TIMELINE.map((t) => Number(t.year))].sort((a, b) => a - b));
    expect(W.COMPASS).toHaveLength(4);
    expect(W.PT_NUMBERS.length).toBeGreaterThanOrEqual(6);
  });
  it("word of the day is the same for a given date; your mix leads with what you missed", () => {
    expect(wordOfDay("2027-01-02")).toEqual(wordOfDay("2027-01-02"));
    const mix = myMix("en", [{ c: "en", target: "Thanks a lot.", s: 30 }, { c: "en", target: "Easy one.", s: 90 }], { s: 3 });
    expect(mix[0]).toBe("Thanks a lot.");
    expect(mix).not.toContain("Easy one.");
  });
  it("studio checks run and return sensible shapes", () => {
    for (const r of lineLengths()) expect(r.words).toBeGreaterThan(14);
    for (const r of translationClashes()) expect(r.means.length).toBeGreaterThan(1);
    for (const r of missingTwins()) expect(r.es).not.toBe(r.en);
  });
  it("teacher tools keep seat numbers only and never rank; Portuguese review leaves the queue on a clean line", () => {
    const src = readFileSync("components/Twelfth.tsx", "utf8");
    expect(src).not.toMatch(/pupil name|student name/i);
    expect(src).toContain("left · ");
    expect(src).toContain("↶ Undo");
    expect(src).toContain("turn-hit");
    expect(readFileSync("components/Ninth2.tsx", "utf8")).toContain('n < 60 ? [...q, line.pt].slice(-40) : q');
  });
  it("every new page exists", () => {
    for (const p of ["memory-chain", "where-is-it", "shopping-relay", "adaptive-talk", "clarify", "services", "official-calls", "voicemails", "overlap", "sports", "directions", "subjects/glossary", "subjects/label", "subjects/timeline", "subjects/compass", "subjects/word-wall", "subjects/ask-teacher", "last-month", "my-mix", "line-history", "week-goals", "teach/seating", "teach/turns", "teach/vocab-test", "teach/word-of-the-day", "studio/line-length", "studio/translations", "studio/twins", "portuguese/review", "portuguese/numbers"]) expect(existsSync(`app/${p}/page.tsx`), p).toBe(true);
  });
});

describe("2 Jan 2027: speaking turns reworked after review", () => {
  it("rows and tables group seats; teacher pages get a plain tool bar", async () => {
    const { groupSeats } = await import("../components/Twelfth");
    expect(groupSeats(10, "tables4", 6)).toEqual([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10]]);
    expect(groupSeats(7, "rows", 3)).toEqual([[1, 2, 3], [4, 5, 6], [7]]);
    const h = readFileSync("components/SiteHeader.tsx", "utf8");
    expect(h).toContain("All teacher tools");
    expect(readFileSync("styles/feat-ninth.css", "utf8")).toMatch(/prefers-reduced-motion: reduce\) \{ \.turn-seat\.pulse/);
  });
});
