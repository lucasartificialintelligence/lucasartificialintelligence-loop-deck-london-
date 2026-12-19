import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { SONGS, chorusRange, songsFor, tuneBeats } from "../content/karaoke";
import { levelOf } from "../lib/activity-level";
import { spanishTrack } from "../lib/track";

describe("Karaoke Room (19 Dec)", () => {
  it("both courses, all three kinds, ids say the course", () => {
    for (const c of ["es", "en"] as const) {
      const ss = songsFor(c);
      expect(new Set(ss.map((x) => x.genre))).toEqual(new Set(["pop", "folk", "rap"]));
      for (const x of ss) expect(x.id.startsWith(`${c}_`)).toBe(true);
    }
  });
  it("every tune fits its two bars, every chord is known, every line is translated, and there's a chorus", () => {
    const known = /^(C|D|E|F|G|A|B|Bb)m?$/;
    for (const s of SONGS) {
      expect(chorusRange(s), s.id).not.toBeNull();
      for (const l of s.lines) {
        expect(l.tr.trim().length, l.t).toBeGreaterThan(0);
        for (const ch of l.chords) expect(ch, `${s.id} ${l.t}`).toMatch(known);
        if (l.mel) expect(tuneBeats(l.mel), `${s.id}: «${l.t}»`).toBe(2 * s.meter);
      }
      if (s.genre !== "rap") expect(s.lines.every((l) => l.mel), `${s.id} needs a guide tune`).toBe(true);
    }
  });
  it("originals only: no audio files, no folk songs or hits, no grammar terms in the notes", () => {
    const all = JSON.stringify(SONGS).toLowerCase();
    for (const banned of ["cielito", "guantanamera", "la bamba", "de colores", ".mp3", ".wav", "http"]) expect(all).not.toContain(banned);
    const JARGON = /\b(verb|verbo|preterite|pret[eé]rito|imperfect|participle|participio|conjugat|infinitive|subjunctive|subjuntivo|tense|tiempo verbal|adjective|adjetivo|noun|sustantivo|pronoun|pronombre)\b/i;
    expect(JSON.stringify(SONGS.map((s) => s.lines.map((l) => l.note))).match(JARGON)?.[0] ?? null).toBeNull();
  });
  it("your take: memory only, wiped on re-record and on leaving, never in school mode, nothing uploaded", () => {
    const src = readFileSync("components/Karaoke.tsx", "utf8");
    expect(src).toContain("URL.revokeObjectURL");
    expect(src).toContain("!school && loadSettings().keepTake");
    expect(src).not.toMatch(/fetch\(|supabase|upload\(/i);
    expect(src).not.toMatch(/never leaves|nunca sale/i);
  });
  it("menu, level badge, the Spanish menu on Spanish songs", () => {
    const head = readFileSync("components/SiteHeader.tsx", "utf8");
    expect(head).toContain('href="/karaoke?c=es"');
    expect(head).toContain('href="/karaoke"');
    expect(levelOf("/karaoke/es_kar_vacaciones")).toBeTruthy();
    expect(spanishTrack("/karaoke/es_kar_erre", null)).toBe(true);
    expect(spanishTrack("/karaoke/en_kar_think", null)).toBe(false);
  });
});

describe("Karaoke stage (19 Dec)", () => {
  it("every song has a drawn scene, moving to its own beat, with no video or audio files", () => {
    const stage = readFileSync("components/KaraokeStage.tsx", "utf8");
    for (const x of SONGS) expect(stage).toContain(`${x.id}: "`);
    const src = readFileSync("components/KaraokeStage.tsx", "utf8") + readFileSync("components/Karaoke.tsx", "utf8");
    expect(src).toContain("--beat");
    expect(src).not.toMatch(/\.mp4|\.webm|\.mp3|fetch\(/);
    expect(src).not.toMatch(/filter=|blur\(/);
  });
  it("the meter reads the mic level only, and nothing is uploaded", () => {
    const src = readFileSync("components/Karaoke.tsx", "utf8");
    expect(src).toContain("onMic(");
    expect(src).not.toMatch(/fetch\(|XMLHttpRequest|sendBeacon/);
  });
});
