import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { recordFirst } from "@/lib/record-first";
import { ES_ALL } from "@/content/spanish";
import { GET } from "@/app/api/stems/route";

describe("11. Real recorded voices for the most-heard lines", () => {
  it("100 lines per course, most-heard first, each one a real segment of its lesson with an allowed voice", () => {
    for (const c of ["en", "es"] as const) {
      const xs = recordFirst(c);
      expect(xs).toHaveLength(100);
      for (let i = 1; i < xs.length; i++) expect(xs[i - 1]!.score).toBeGreaterThanOrEqual(xs[i]!.score);
      for (const x of xs) expect(["guide", "a", "b", "local"]).toContain(x.voice);
    }
    const es = recordFirst("es");
    for (const x of es) expect(ES_ALL.find((l) => l.id === x.lessonId)!.segments.some((s) => s.id === x.segmentId)).toBe(true);
  });
  it("Spanish lines are recorded in a woman's voice (voice a)", () => {
    for (const x of recordFirst("es").filter((x) => x.lang === "es")) expect(x.voice).toBe("a");
  });
  it("the public list is empty without a database, so the device voice carries on; the full list needs the PIN", async () => {
    const r = await GET(new Request("http://x/api/stems?lesson=esh1"));
    expect(await r.json()).toEqual({ stems: {} });
    expect((await GET(new Request("http://x/api/stems?all=1"))).status).toBe(401);
  });
  it("the Spanish player prefers a recording and falls back to the device voice", () => {
    const s = readFileSync("components/SpanishPlayer.tsx", "utf8");
    expect(s).toMatch(/fetch\(`\/api\/stems\?lesson=/);
    expect(s).toMatch(/await playStem\(stem/);
  });
});
