import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { BRANCHES, CHANTS, CULTURE, SERIES, TABOO, TOGETHER, TRACKS } from "@/content/more-2";
import { PILOTS, PILOT_EN, pilotEnglish } from "@/content/pilots";
import { CLAIMS } from "@/content/research";
import { PRINTABLES, TOPICS } from "@/content/printables";
import { esLesson } from "@/content/spanish";
import { BUILT_IN } from "@/lib/lessons";
import { SCENES } from "@/content/real-life";
import { COURSE_MAP } from "@/content/course-map";

const real = (h: string): boolean => {
  const p = h.split(/[?#]/)[0]!;
  if (/^\/spanish\//.test(p)) return !!esLesson(p.split("/")[2]!);
  if (/^\/lesson\//.test(p)) return !!BUILT_IN[p.split("/")[2]!];
  if (/^\/real-life\//.test(p)) return [...SCENES.es, ...SCENES.en].some((s) => `/real-life/${s.id}` === p);
  if (/^\/make\//.test(p)) return [...PRINTABLES.es, ...PRINTABLES.en].some((x) => `/make/${x.id}` === p);
  if (/^\/branch\//.test(p)) return [...BRANCHES.es, ...BRANCHES.en].some((b) => `/branch/${b.id}` === p);
  if (/^\/gym\/[\w-]+$/.test(p)) return existsSync("app/gym/[tool]/page.tsx");
  return existsSync(`app${p}/page.tsx`);
};

describe("the second 30 (30 Dec)", () => {
  it("#1 branching conversations: every path ends, every option goes somewhere, both courses mirror", () => {
    for (const c of ["es", "en"] as const) {
      expect(BRANCHES[c]).toHaveLength(4);
      for (const b of BRANCHES[c]) {
        const ids = new Set(b.nodes.map((n) => n.id));
        expect(ids.has(b.start), b.id).toBe(true);
        for (const n of b.nodes) {
          if (n.end) expect(n.options, `${b.id}:${n.id}`).toBeUndefined();
          else for (const o of n.options!) expect(ids.has(o.next), `${b.id}:${n.id}→${o.next}`).toBe(true);
        }
        // Every node is reachable and every walk reaches an end without a loop.
        const seen = new Set<string>();
        const walk = (id: string, path: string[]) => {
          expect(path.includes(id), `${b.id} loops at ${id}`).toBe(false);
          seen.add(id);
          const n = b.nodes.find((x) => x.id === id)!;
          if (n.end) return;
          for (const o of n.options!) walk(o.next, [...path, id]);
        };
        walk(b.start, []);
        expect(seen.size, b.id).toBe(b.nodes.length);
        expect(b.nodes.some((n) => (n.options?.length ?? 0) > 1), b.id).toBe(true);
      }
    }
    expect(BRANCHES.es.map((b) => b.id.slice(3))).toEqual(BRANCHES.en.map((b) => b.id.slice(3)));
  });

  it("#2 boss levels: a page per stage and a stored win only on a real pass", async () => {
    const { bossLines } = await import("@/components/More2");
    for (const c of ["es", "en"] as const) for (const s of COURSE_MAP[c]) expect(bossLines(c, s.id, () => 0.5).length, `${c}:${s.id}`).toBeGreaterThanOrEqual(6);
    const src = readFileSync("components/More2.tsx", "utf8");
    expect(src).toContain("avg >= 75 && scores.length >= 6");
  });

  it("#6 slip map counts each flagged habit once per answer, with its average", async () => {
    const { slipCounts } = await import("@/components/More2");
    const rows = slipCounts("es", () => [
      { key: "a", score: 50, at: "1", tags: ["ser-estar", "ser-estar"] },
      { key: "b", score: 90, at: "2", tags: ["ser-estar", "gender"] },
    ]);
    expect(rows).toEqual([
      { tag: "ser-estar", n: 2, avg: 70 },
      { tag: "gender", n: 1, avg: 90 },
    ]);
  });

  it("#8 tracks: four goals, every step a real page, on both courses", () => {
    expect(TRACKS.map((t) => t.id)).toEqual(["holiday", "moving", "work", "study"]);
    for (const t of TRACKS) for (const c of ["es", "en"] as const) for (const s of t.steps[c]) expect(real(s.href), `${t.id}:${s.href}`).toBe(true);
    for (const t of TRACKS) for (const s of t.steps.es) if (!s.href.startsWith("/spanish/")) expect(s.href, s.href).toContain("c=es");
  });

  it("#10 family profiles: switching keeps each person's things apart and shared settings in place", async () => {
    const { switchProfile, FAMILY_KEY } = await import("@/components/More2Home");
    const m = new Map<string, string>();
    const store = {
      get length() {
        return m.size;
      },
      key: (i: number) => [...m.keys()][i] ?? null,
      getItem: (k: string) => m.get(k) ?? null,
      setItem: (k: string, v: string) => void m.set(k, v),
      removeItem: (k: string) => void m.delete(k),
      clear: () => m.clear(),
    } as Storage;
    store.setItem(FAMILY_KEY, JSON.stringify({ icons: ["🦊", "🐢"], active: 0 }));
    store.setItem("loopdeck.attempts", "[1]");
    store.setItem("loopdeck.a11y", '{"big":true}');
    switchProfile(store, 1);
    expect(store.getItem("loopdeck.attempts")).toBeNull();
    expect(store.getItem("loopdeck.a11y")).toBe('{"big":true}');
    store.setItem("loopdeck.attempts", "[2]");
    switchProfile(store, 0);
    expect(store.getItem("loopdeck.attempts")).toBe("[1]");
    switchProfile(store, 1);
    expect(store.getItem("loopdeck.attempts")).toBe("[2]");
    const src = readFileSync("components/More2Home.tsx", "utf8");
    expect(src).toMatch(/Pictures only, no names/);
  });

  it("#12–16 teacher tools: no pupil names, the log refuses odd group codes, exchange pairs every scene", async () => {
    const { cleanGroup, logCsv, exchangePairs, blocksFor, RUBRIC } = await import("@/components/TeacherMore");
    expect(cleanGroup("9X2 <script>")).toBe("9X2 script");
    expect(cleanGroup("a".repeat(40))).toHaveLength(12);
    expect(logCsv([{ at: "2026-12-30T10:00:00Z", group: "9X2", did: 'said "hola"', next: "" }])).toContain('"said ""hola"""');
    expect(exchangePairs()).toHaveLength(SCENES.es.length);
    expect(RUBRIC).toHaveLength(5);
    for (const c of ["es", "en"] as const) for (const b of blocksFor(c)) if (b.href) expect(real(b.href), b.href).toBe(true);
    const src = readFileSync("components/TeacherMore.tsx", "utf8");
    expect(src).toContain("never pupils' names");
    expect(src).toContain("Never write a safeguarding concern here");
    expect(src).not.toMatch(/video ?call|videollamada/i);
  });

  it("#18–20 culture, series and chants: same shape on both courses, original chants, no doses", () => {
    expect(CULTURE.es).toHaveLength(6);
    expect(CULTURE.en).toHaveLength(6);
    expect(SERIES.es.episodes).toHaveLength(6);
    expect(SERIES.en.episodes).toHaveLength(6);
    expect(CHANTS.es.length).toBe(CHANTS.en.length);
    expect(TABOO.es.length).toBe(TABOO.en.length);
    expect(TOGETHER.es.length).toBe(TOGETHER.en.length);
    for (const t of [...TABOO.es, ...TABOO.en]) expect(t.banned).toHaveLength(3);
    expect(readFileSync("app/chants/page.tsx", "utf8") + readFileSync("components/More2.tsx", "utf8")).toContain("Original chants written for Loop Deck");
  });

  it("#21 topic packs: five new topics, a cube and a bingo each, mirrored", () => {
    for (const id of ["sport", "music", "food", "tech", "travel"] as const) {
      expect(TOPICS.some((t) => t.id === id)).toBe(true);
      for (const c of ["es", "en"] as const) expect(PRINTABLES[c].filter((p) => p.topic === id).map((p) => p.kind), `${c}:${id}`).toEqual(["cube", "bingo"]);
    }
    expect(PRINTABLES.es.slice(-10).map((p) => p.id.slice(3))).toEqual(PRINTABLES.en.slice(-10).map((p) => p.id.slice(3)));
  });

  it("#25 pilots: zh, pl, ar with three lessons of six, noindex, Arabic right to left", () => {
    expect(PILOTS.map((p) => p.code)).toEqual(["zh", "pl", "ar"]);
    for (const p of PILOTS) {
      expect(p.lessons.map((l) => l.lines.length)).toEqual(PILOT_EN.map((l) => l.length));
      expect(readFileSync(`app/${p.code}/page.tsx`, "utf8")).toContain("index: false");
      expect(p.note).toMatch(/Loop Deck/);
    }
    expect(PILOTS.find((p) => p.code === "ar")!.dir).toBe("rtl");
    expect(pilotEnglish(PILOTS[1]!, 0, 5)).toBe("I'm from Poland.");
  });

  it("#26–27 the trial collects nothing and the research page names its limits", () => {
    const t = readFileSync("app/trial/page.tsx", "utf8");
    expect(t).toContain("Loop Deck collects nothing");
    expect(t).toContain("18+");
    expect(CLAIMS.length).toBeGreaterThanOrEqual(4);
    for (const c of CLAIMS) {
      expect(c.url).toMatch(/^https:\/\//);
      expect(c.limit.en.length).toBeGreaterThan(20);
    }
    expect(readFileSync("app/research/page.tsx", "utf8")).toContain("hasn't been tested in an independent trial");
  });

  it("#28 and #30 stay off", () => {
    expect(readFileSync("lib/paid.ts", "utf8")).toContain('process.env.PAID_SERVICES === "on"');
    expect(readFileSync("lib/mate.ts", "utf8")).toContain("MATE_ON=1");
    if (existsSync(".env.example")) expect(readFileSync(".env.example", "utf8")).not.toMatch(/^PAID_SERVICES=on|^MATE_ON=1/m);
  });
});
