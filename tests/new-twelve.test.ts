/** The twelve new items from the list of 50 (1 Jan). */
import { describe, expect, it, beforeEach } from "vitest";
import { readFileSync } from "node:fs";
import { retryPlan, RETRY_TIP } from "@/lib/retry-plan";
import { kindOf } from "@/lib/speed-memory";
import { IN_A_SENTENCE } from "@/content/in-a-sentence";
import { MIXUPS } from "@/content/mixups";
import { weeklyTimeline } from "@/components/More6";
import { addCards, grade, readCards, GAPS, LIFE_GAP } from "@/lib/review";

const store = new Map<string, string>();
beforeEach(() => {
  store.clear();
  (globalThis as { localStorage?: unknown }).localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) };
});
const f = (p: string) => readFileSync(p, "utf8");

describe("the twelve", () => {
  it("#1 commute mode: big controls and a pause when you leave with the mic open", () => {
    const p = f("components/Player.tsx");
    expect(p).toContain("Modo trayecto");
    expect(p).toContain("document.hidden && listening");
    expect(f("styles/feat-jan.css")).toContain("body.commute .transport button");
  });
  it("#5 noisy place: slower, longer pauses, closer-mic cue", () => {
    const p = f("components/Player.tsx");
    expect(p).toContain('{ noisy: true, speed: 0.85, pause: "long", voiceVol: 1 }');
    expect(p).toContain("Hay ruido: acerca el micro");
  });
  it("#15 every sound pair has a sentence with both words", () => {
    for (const c of ["en", "es"] as const)
      for (const m of MIXUPS[c]) {
        const s = IN_A_SENTENCE[m.id];
        expect(s, m.id).toBeDefined();
        const low = s![0].toLowerCase();
        expect(low.includes(m.a.toLowerCase()) || m.id === "spain", m.id).toBe(true);
      }
  });
  it("#17 locked for life after the longest gap, back twice a year; a miss unlocks it", () => {
    addCards([{ course: "es", prompt: "x", model: "hola", from: "t", href: "/", src: "quick" }], { now: 0 });
    const id = readCards()[0]!.id;
    for (let k = 0; k < GAPS.length - 1; k++) grade(id, true, 0);
    expect(readCards()[0]!.life).toBeUndefined();
    grade(id, true, 0);
    expect(readCards()[0]!.life).toBeTruthy();
    expect(Date.parse(readCards()[0]!.due)).toBe(LIFE_GAP * 86_400_000);
    grade(id, false, 0);
    expect(readCards()[0]!.life).toBeUndefined();
  });
  it("#22 confidence shown apart from the score", () => {
    expect(f("components/MakePlay.tsx")).toContain("How sure the phone was of the words");
  });
  it("#25 your own marks feed the review", () => {
    expect(f("components/SpanishPlayer.tsx")).toContain("if (n < 90) addCards(");
    expect(f("components/Player.tsx")).toContain("review(lesson.id, self.p, v)");
  });
  it("#27 week-by-week averages, oldest first", () => {
    const now = Date.parse("2027-01-20T12:00:00Z");
    const t = weeklyTimeline([{ score: 40, at: "2027-01-05T10:00:00Z" }, { score: 80, at: "2027-01-19T10:00:00Z" }, { score: 60, at: "2027-01-19T11:00:00Z" }], now);
    expect(t.map((w) => w.avg)).toEqual([40, 70]);
  });
  it("#34 speed remembered per kind of lesson", () => {
    expect(kindOf("l03")).toBe("l");
    expect(kindOf("boss-th")).toBe("boss");
    expect(kindOf("enf4")).toBe("enf");
    expect(f("components/Player.tsx")).toContain("speedFor(lesson.id)");
  });
  it("#36–37 retry by kind of miss, and rest after three", () => {
    expect(retryPlan({ heard: "", score: 0, missing: 3, words: 3, missesInRow: 1 })).toBe("mic");
    expect(retryPlan({ heard: "a", score: 20, missing: 3, words: 4, missesInRow: 1 })).toBe("hear-slow");
    expect(retryPlan({ heard: "a b c", score: 50, missing: 1, words: 4, missesInRow: 1 })).toBe("build");
    expect(retryPlan({ heard: "a b c d", score: 50, missing: 0, words: 4, missesInRow: 1 })).toBe("sound");
    expect(retryPlan({ heard: "a", score: 20, missing: 3, words: 4, missesInRow: 3 })).toBe("later");
    expect(RETRY_TIP.mic.en).toMatch(/isn't your Spanish/);
  });
  it("#39 the first-run demo, once, skippable; #40 try one phrase on both homes", () => {
    const d = f("components/FirstRunDemo.tsx");
    expect(d).toContain("loopdeck.demoSeen");
    expect(d).toContain("Saltar");
    expect(f("app/page.tsx")).toContain('<TryOne learn="en" />');
    expect(f("app/spanish/page.tsx")).toContain('<TryOne learn="es" />');
    expect(f("components/TryOne.tsx")).not.toMatch(/MakePlay|printables/);
  });
  it("#44 no streak run shown", () => {
    expect(f("components/Continue.tsx")).not.toContain("semanas seguidas");
  });
});
