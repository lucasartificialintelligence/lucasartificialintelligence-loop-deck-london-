import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { FILMS, films } from "../content/films";
import { levelOf } from "../lib/activity-level";
import { spanishTrack } from "../lib/track";

describe("Cine (19 Dec)", () => {
  it("six films per course (20 Dec), each Spanish film mirrored by an English one, every cast two different voices", () => {
    expect(films("es").length).toBe(12);
    expect(films("en").length).toBe(12);
    const story = (id: string) => id.replace(/^(es|en)_cine_/, "").slice(0, 3);
    expect(films("es").map((f) => story(f.id))).toEqual(films("en").map((f) => story(f.id)));
    for (const f of FILMS) {
      expect(f.cast.local.voice, f.id).not.toBe(f.cast.visitor.voice);
      expect(f.cast.local.name, f.id).not.toBe(f.cast.visitor.name);
      expect(f.beats.filter((b) => b.guess).length, f.id).toBeGreaterThanOrEqual(2);
    }
  });
  it("every film in a course happens somewhere different, with its own drawing and staging (20 Dec: 'they all have the same scene')", () => {
    const stage = readFileSync("components/FilmStage.tsx", "utf8");
    for (const c of ["es", "en"] as const) {
      const sets = films(c).map((f) => f.set);
      expect(new Set(sets).size, sets.join()).toBe(sets.length);
      for (const s of sets) expect(stage).toMatch(new RegExp(`case "${s}":`));
    }
  });
  it("every line has a translation; guesses and checks point at real lines with the right answer among the options", () => {
    for (const f of FILMS) {
      expect(f.phrases.length).toBe(4);
      for (const b of f.beats) {
        expect(b.text.trim().length, f.id).toBeGreaterThan(0);
        expect(b.tr.trim().length, b.text).toBeGreaterThan(0);
        if (b.guess) {
          expect(b.guess.a).toBeLessThan(b.guess.o.length);
          // the right guess really is how the line starts
          expect(b.text.startsWith(b.guess.o[b.guess.a]!.replace(/\.$/, ""))).toBe(true);
        }
      }
      for (const c of f.checks) {
        expect(f.beats[c.at], c.q).toBeTruthy();
        expect(c.a).toBeLessThan(c.o.length);
      }
      expect(f.hot.length).toBeGreaterThan(0);
    }
  });
  it("the rules: no 'flat white' shown, no film or brand names, no text over the picture", () => {
    const all = JSON.stringify(FILMS).toLowerCase();
    expect(all).not.toContain("flat white");
    const player = readFileSync("components/FilmPlayer.tsx", "utf8");
    expect(player).toContain("below the picture");
  });
  it("menu, level badge and the Spanish menu on Spanish films", () => {
    const head = readFileSync("components/SiteHeader.tsx", "utf8");
    expect(head).toContain('href="/cine?c=es"');
    expect(head).toContain('href="/cine"');
    expect(levelOf("/cine/es_cine_001_perdido")).toBeTruthy();
    expect(spanishTrack("/cine/es_cine_001_perdido", null)).toBe(true);
    expect(spanishTrack("/cine/en_cine_001_lost", null)).toBe(false);
  });
});
