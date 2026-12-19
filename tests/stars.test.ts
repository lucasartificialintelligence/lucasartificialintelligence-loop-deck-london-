import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { PER_REWARD, REWARDS, courseOf, rewardAt, starsFrom } from "../lib/stars";

describe("Stars (19 Dec)", () => {
  const at = (d: number) => new Date(Date.UTC(2026, 11, d)).toISOString();
  it("a lesson earns a star once answered in three places, not before", () => {
    const two = starsFrom({ attempts: [{ lessonId: "l01", segmentId: "a", at: at(1) }, { lessonId: "l01", segmentId: "b", at: at(2) }] });
    expect(two).toHaveLength(0);
    const three = starsFrom({ attempts: [{ lessonId: "l01", segmentId: "a", at: at(1) }, { lessonId: "l01", segmentId: "a", at: at(2) }, { lessonId: "l01", segmentId: "b", at: at(3) }, { lessonId: "l01", segmentId: "c", at: at(4) }] });
    expect(three).toHaveLength(1);
    expect(three[0]!.at).toBe(at(4));
    expect(three[0]!.c).toBe("en");
  });
  it("counts what's already saved, in both courses, and keeps them apart", () => {
    const s = starsFrom({
      esAttempts: ["p1", "p2", "p3"].map((p, k) => ({ lessonId: "es01", promptId: p, at: at(k + 1) })),
      podcasts: { es_pod_001: { listened: at(5) }, en_pod_001: { quiz: "2/3" } as never },
      films: { es_cine_001_perdido: { watched: at(6) } },
      classroom: { en_make_or_do: at(7) },
      karaoke: { es_kar_vacaciones: at(8) },
      labs: { "/hotseat?c=es": { at: at(9) }, "/hotseat": { at: at(9) } },
      dirs: ["es:follow:1", "es:follow:2", "es:give:3", "en:follow:1"],
    });
    const es = s.filter((x) => x.c === "es").map((x) => x.kind).sort();
    expect(es).toEqual(["film", "lab", "lesson", "podcast", "route", "song"]);
    expect(s.filter((x) => x.c === "en").map((x) => x.kind).sort()).toEqual(["class", "lab"]);
  });
  it("the review deck and nothing else is skipped; stars are never lost by not playing", () => {
    expect(starsFrom({ attempts: ["a", "b", "c"].map((p) => ({ lessonId: "review", segmentId: p, at: at(1) })) })).toHaveLength(0);
    const src = readFileSync("lib/stars.ts", "utf8");
    expect(src).not.toMatch(/streak|expire|removeItem/);
  });
  it("courses from ids", () => {
    expect(courseOf("esh12")).toBe("es");
    expect(courseOf("es01")).toBe("es");
    expect(courseOf("enh40")).toBe("en");
    expect(courseOf("/briefing?c=es")).toBe("es");
  });
  it("a reward every ten, with names in both languages and none about drink", () => {
    for (const r of REWARDS) expect(r.at % PER_REWARD).toBe(0);
    for (const r of REWARDS) expect(`${r.es} ${r.en}`).not.toMatch(/pub|beer|cerveza|wine|vino|flat white/i);
    expect(rewardAt(70).en).toBe("70 stars");
  });
  it("nothing sent anywhere, no names", () => {
    const src = ["lib/stars.ts", "components/StarLibrary.tsx", "components/StarToast.tsx"].map((f) => readFileSync(f, "utf8")).join("\n");
    expect(src).not.toMatch(/fetch\(|sendBeacon|\/api\//);
    expect(readFileSync("components/StarToast.tsx", "utf8")).not.toMatch(/content\//);
  });

  it("never shows a raw code as a name, and every kind has a 'do it again' action", async () => {
    const { starInfo } = await import("../lib/star-titles");
    for (const kind of ["lesson", "podcast", "film", "class", "song"] as const) {
      const i = starInfo({ key: "x", kind, c: "es", id: "zz_unknown_999", at: "" });
      expect(i.title).not.toMatch(/zz_unknown/);
      expect(i.action.length).toBeGreaterThan(2);
    }
    expect(starInfo({ key: "x", kind: "class", c: "es", id: "es_tu_usted", at: "" }).href).toBe("/classroom/es_tu_usted?check=1");
  });
  it("revisit: due five days after finishing, not again for five days after coming back", async () => {
    const { isDue } = await import("../lib/stars");
    const now = Date.UTC(2026, 11, 20);
    const s = { key: "k", kind: "film" as const, c: "es" as const, id: "f", at: new Date(now - 6 * 86_400_000).toISOString() };
    expect(isDue(s, {}, now)).toBe(true);
    expect(isDue(s, { k: new Date(now - 86_400_000).toISOString() }, now)).toBe(false);
    expect(isDue({ ...s, at: new Date(now - 2 * 86_400_000).toISOString() }, {}, now)).toBe(false);
  });
  it("Directions stars get real dates from when routes were finished", () => {
    const at = (d: number) => new Date(Date.UTC(2026, 11, d)).toISOString();
    const s = starsFrom({ dirs: ["es:a:1", "es:a:2", "es:a:3"], dirsAt: { "es:a:1": at(1), "es:a:2": at(2), "es:a:3": at(3) } });
    expect(s[0]!.at).toBe(at(3));
  });
});
