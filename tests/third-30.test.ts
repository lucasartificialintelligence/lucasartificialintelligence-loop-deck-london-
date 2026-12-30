import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { SCENES, swapScene } from "@/content/real-life";
import { addWords, readSpoken } from "@/lib/spoken";
import { LATAM_LESSONS } from "@/content/latam";
import { CANDO_WEEK, CLUB, STRETCH } from "@/content/more-3";

const mem = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k), key: () => null, length: 0, clear: () => m.clear() } as Storage;
};

describe("the third 30 (30 Dec, evening)", () => {
  it("#7 role swap: you say the local's lines, the voice says yours", () => {
    for (const s of [...SCENES.es, ...SCENES.en]) {
      const w = swapScene(s, "en");
      expect(w.steps.length, s.id).toBeGreaterThan(0);
      for (const st of w.steps) expect(s.steps.some((x) => x.them === st.you), s.id).toBe(true);
    }
  });

  it("#13 minutes spoken: a running total from words, never the words themselves", () => {
    const st = mem();
    addWords("es-ES", "un café con leche por favor", st, new Date("2026-12-30T10:00:00Z"));
    addWords("en-GB", "", st);
    const t = readSpoken("es", st);
    expect(t.words).toBe(6);
    expect(Math.round(t.secs)).toBe(3);
    expect(JSON.stringify(t)).not.toContain("café");
    expect(readSpoken("en", st).words).toBe(0);
    expect(readFileSync("lib/listen.ts", "utf8")).toContain("addWords(o.lang");
  });

  it("#6 retell counts key ideas, accents and case aside", async () => {
    const { keyHits } = await import("@/components/More3");
    expect(keyHits("El LUNES llegó tarde y tomó un cafe", ["lunes", "tarde", "café", "reunión"])).toEqual(["lunes", "tarde", "café"]);
  });

  it("#15 the booklet uses all 8 panels once, top row upside down", async () => {
    const { ZINE_ORDER, bookPages } = await import("@/components/More3");
    expect([...ZINE_ORDER].sort()).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
    expect(bookPages(Array.from({ length: 24 }, (_, i) => ({ text: `${i}`, meaning: "" })))).toHaveLength(6);
  });

  it("#17 milestones unlock from real counts only", async () => {
    const { milestones } = await import("@/components/More3");
    const m = milestones("es", { answers: 120, spokenSecs: 700, boss: 0, scenesNoHint: 0, phrases: 2, weeks: 1 });
    expect(m.filter((x) => x.done).map((x) => x.id)).toEqual(["first", "100", "10min"]);
  });

  it("#16 the diary has the same statements on both courses and says it isn't a certificate", () => {
    expect(CANDO_WEEK.es.length).toBe(CANDO_WEEK.en.length);
    expect(readFileSync("components/More3.tsx", "utf8")).toContain("It isn't a certificate");
  });

  it("#18 three levels: stretch prompts on both courses", () => {
    expect(STRETCH.es.length).toBe(STRETCH.en.length);
    expect(readFileSync("app/make/[id]/page.tsx", "utf8")).toContain("<LevelsCard");
  });

  it("#19 #22 playlists live in the link and round-trip; unknown ids drop out", async () => {
    const { playlistUrl, resolvePlaylist } = await import("@/components/TeacherMore3");
    const url = playlistUrl("es", ["es-twist-card", "taboo", "nope"]);
    const p = new URL(url).searchParams.get("p")!;
    expect(new URL(url).searchParams.get("c")).toBe("es");
    expect(resolvePlaylist("es", p).map((b) => b.id)).toEqual(["es-twist-card", "taboo"]);
  });

  it("#21 the mock test calls every seat once, by number", async () => {
    const { seatOrder } = await import("@/components/TeacherMore3");
    const o = seatOrder(30, () => 0.3);
    expect([...o].sort((a, b) => a - b)).toEqual(Array.from({ length: 30 }, (_, i) => i + 1));
  });

  it("#20 the parent letter says children have no accounts and no voice is kept, in both languages", async () => {
    const { LETTER } = await import("@/components/TeacherMore3");
    expect(LETTER.en.privacy.join(" ")).toMatch(/18\+/);
    expect(LETTER.es.privacy.join(" ")).toMatch(/18\+/);
    expect(LETTER.en.privacy.join(" ")).toContain("keeps no recordings");
    expect(LETTER.en.help.length).toBe(LETTER.es.help.length);
  });

  it("#24 the scheme of work downloads with a row for every planned piece", async () => {
    const { schemeCsv } = await import("@/components/TeacherMore3");
    const csv = schemeCsv("es").split("\n");
    expect(csv[0]).toBe("half-term,stage,topic,piece,level,link");
    expect(csv.length).toBeGreaterThan(50);
  });

  it("#25 #26 club kit and workplace packs", () => {
    expect(CLUB.es.map((s) => s.mins)).toEqual(CLUB.en.map((s) => s.mins));
    expect(readFileSync("app/club/page.tsx", "utf8")).toContain("For adults");
  });

  it("#27 the quality dashboard is static and noindex", () => {
    const s = readFileSync("app/studio/quality/page.tsx", "utf8");
    expect(s).toContain('dynamic = "force-static"');
    expect(s).toContain("index: false");
  });

  it("#30 Latin American pilot: three lessons of six, noindex, the Latin American voice", () => {
    expect(LATAM_LESSONS.map((l) => l.lines.length)).toEqual([6, 6, 6]);
    expect(readFileSync("app/latam/page.tsx", "utf8")).toContain("index: false");
    expect(readFileSync("components/LatamPilot.tsx", "utf8")).toContain('flavour: "neutral"');
  });
});

describe("the booklet layout", () => {
  it("front cover bottom right, back beside it, pages 2–5 upside down along the top", async () => {
    const { ZINE_ORDER, bookPages } = await import("@/components/More3");
    expect(ZINE_ORDER[7]).toBe(0);
    expect(ZINE_ORDER[6]).toBe(7);
    expect(ZINE_ORDER.slice(0, 4)).toEqual([4, 3, 2, 1]);
    expect(bookPages(Array.from({ length: 6 }, (_, i) => ({ text: `${i}`, meaning: "" }))).map((p) => p.length)).toEqual([1, 1, 1, 1, 1, 1]);
  });
});
