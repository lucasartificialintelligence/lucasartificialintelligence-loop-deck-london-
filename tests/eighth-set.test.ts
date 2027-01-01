/** The eighth set (1 Jan): conversations that branch, the live tune, ten more jobs, a countdown to any date. */
import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { BRANCHES, countdown, EVENT_STEPS, EVENTS, INTONATION, pickChoice } from "@/content/eighth";
import { detectPitch, shapeOf } from "@/lib/pitch-live";
import { WORK } from "@/content/more-3";

const real = (href: string) => {
  const p = href.split("?")[0]!.split("#")[0]!;
  return existsSync(`app${p}/page.tsx`) || (/^\/(work|life)\//.test(p) && existsSync(`app/${p.split("/")[1]}/[id]/page.tsx`));
};

describe("the eighth set", () => {
  it("#1 every conversation path reaches an end, and answers pick a branch by keyword", () => {
    for (const c of ["en", "es"] as const)
      for (const b of BRANCHES[c]) {
        for (const [id, n] of Object.entries(b.nodes)) {
          if (!n.end) expect(n.choices.length, `${b.id}/${id}`).toBeGreaterThan(0);
          for (const ch of n.choices) expect(b.nodes[ch.next], `${b.id}/${id}→${ch.next}`).toBeDefined();
        }
        expect(Object.values(b.nodes).some((n) => n.end)).toBe(true);
      }
    const a = BRANCHES.es[0]!.nodes.a!;
    expect(pickChoice(a, "Un café con leche")?.next).toBe("coffee");
    expect(pickChoice(a, "quiero un té")?.next).toBe("other");
    expect(pickChoice(a, "hola")).toBeNull();
  });
  it("#11 pitch: a steady tone is found; a rising contour reads as a rise", () => {
    const rate = 16000;
    const buf = new Float32Array(2048).map((_, i) => 0.3 * Math.sin((2 * Math.PI * 200 * i) / rate));
    expect(Math.round(detectPitch(buf, rate)!)).toBeGreaterThan(190);
    expect(detectPitch(new Float32Array(2048), rate)).toBeNull();
    expect(shapeOf(Array.from({ length: 20 }, (_, i) => 150 + (i > 15 ? 40 : 0)))).toBe("rise");
    expect(shapeOf(Array.from({ length: 20 }, (_, i) => 200 - (i > 15 ? 40 : 0)))).toBe("fall");
    expect(INTONATION.es.length).toBe(INTONATION.en.length);
    expect(readFileSync("app/tune/page.tsx", "utf8")).toContain("<TuneTrace");
  });
  it("#14 fourteen jobs in each course, ids matching", () => {
    expect(WORK.es.length).toBe(16);
    expect(WORK.es.map((w) => w.id)).toEqual(WORK.en.map((w) => w.id));
    for (const id of ["nurse", "chef", "developer", "cleaner", "driver", "teacher", "hair", "warehouse", "admin", "security"]) expect(WORK.en.some((w) => w.id === id), id).toBe(true);
    expect(JSON.stringify(WORK)).not.toMatch(/\d+\s?mg\b|dose|dosis/i);
  });
  it("#20 countdown: weekly steps until the last week, then daily; review last; every step a real page", () => {
    const today = new Date(2027, 0, 10);
    expect(countdown("2027-01-16", today)).toEqual({ daysLeft: 6, phase: "final", todayStep: 0 });
    expect(countdown("2027-01-10", today)!.todayStep).toBe(6);
    expect(countdown("2027-01-01", today)!.phase).toBe("past");
    expect(countdown("2027-02-20", today)!.phase).toBe("weekly");
    for (const c of ["en", "es"] as const)
      for (const k of Object.keys(EVENTS) as (keyof typeof EVENTS)[]) {
        const s = EVENT_STEPS[c][k];
        expect(s).toHaveLength(7);
        expect(s[6]!.href).toMatch(/^\/review/);
        for (const x of s) expect(real(x.href), x.href).toBe(true);
      }
  });
});
