import { beforeEach, describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { enIndex, esIndex, markFixed, topTags, trapsFor } from "../lib/traps";

const mem = new Map<string, string>();
(globalThis as unknown as { localStorage: Storage }).localStorage = {
  getItem: (k: string) => mem.get(k) ?? null,
  setItem: (k: string, v: string) => void mem.set(k, v),
  removeItem: (k: string) => void mem.delete(k),
  clear: () => mem.clear(),
  key: () => null,
  length: 0,
} as Storage;

const [enKey] = [...enIndex().keys()].filter((k) => k.startsWith("enh"));
const [esKey] = [...esIndex().keys()].filter((k) => k.startsWith("esh"));
const at = (d: number) => new Date(Date.UTC(2026, 11, d)).toISOString();
const enTry = (key: string, score: number, d: number) => {
  const [lessonId, segmentId] = key.split(":");
  return { lessonId, segmentId, scores: { overall: score }, at: at(d), tags: ["th"] };
};

describe("your traps (17 Dec)", () => {
  beforeEach(() => mem.clear());

  it("indexes every sentence of both courses", () => {
    expect(enKey).toBeTruthy();
    expect(esKey).toBeTruthy();
  });

  it("a sentence you keep missing is a trap; one you've got right is not", () => {
    const [lessonId, promptId] = esKey!.split(":");
    mem.set("loopdeck.es.attempts", JSON.stringify([
      { lessonId, promptId, score: 40, at: at(1), traps: ["ser-estar"] },
      { lessonId, promptId, score: 55, at: at(2), traps: ["ser-estar"] },
    ]));
    mem.set("loopdeck.attempts", JSON.stringify([enTry(enKey!, 30, 1), enTry(enKey!, 95, 2)]));
    const es = trapsFor("es");
    expect(es.map((t) => t.key)).toEqual([esKey]);
    expect(es[0]!.misses).toBe(2);
    expect(topTags(es)).toEqual(["ser-estar"]);
    expect(trapsFor("en")).toEqual([]);
  });

  it("said from memory = off the list, until you miss it again", () => {
    mem.set("loopdeck.attempts", JSON.stringify([enTry(enKey!, 30, 1)]));
    expect(trapsFor("en")).toHaveLength(1);
    markFixed(enKey!, new Date(at(3)));
    expect(trapsFor("en")).toHaveLength(0);
    mem.set("loopdeck.attempts", JSON.stringify([enTry(enKey!, 30, 1), enTry(enKey!, 20, 4)]));
    expect(trapsFor("en")).toHaveLength(1);
  });

  it("is wired into both lesson pages, the homes and the commute", () => {
    const read = (p: string) => readFileSync(p, "utf8");
    expect(read("app/lesson/[id]/page.tsx")).toContain("<FadeOut");
    expect(read("app/spanish/[id]/page.tsx")).toContain("<FadeOut");
    expect(read("app/page.tsx")).toContain('href="/calentamiento"');
    expect(read("app/spanish/page.tsx")).toContain('href="/calentamiento?c=es"');
    expect(read("app/playlist/page.tsx")).toContain('trapsFor("en"');
    expect(read("app/spanish/trayecto/page.tsx")).toContain('trapsFor("es"');
    // Honest about the voice: the browser's recogniser may use its own servers.
    expect(read("app/page.tsx")).not.toContain("nunca sale de tu teléfono");
  });
});
