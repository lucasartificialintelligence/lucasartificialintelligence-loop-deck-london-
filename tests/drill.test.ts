import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { LETTER, afterTry, count, cue, deal, fresh, locked, repFor, tierOf, wrapPick } from "@/lib/drill";

describe("the drill: silent by default, two clean hits", () => {
  it("sorts answers into three tiers, with honest bands for letters", () => {
    expect(tierOf(92)).toBe("clean");
    expect(tierOf(85)).toBe("clean");
    expect(tierOf(70)).toBe("near");
    expect(tierOf(40)).toBe("miss");
    // A matched letter scores 70–95; the other language's reading scores 40; a near miss tops out at 45.
    expect(tierOf(70, LETTER)).toBe("clean");
    expect(tierOf(40, LETTER)).toBe("near");
    expect(tierOf(20, LETTER)).toBe("miss");
  });

  it("keeps a cue to one sentence of 12 words at most", () => {
    expect(cue("Nearly. Listen for: café, leche.")).toBe("Nearly.");
    const long = cue("Open your mouth wide and keep the sound short, crisp and the same from start to finish, always.");
    expect(long.replace("…", "").split(/\s+/).length).toBeLessThanOrEqual(12);
    expect(long.endsWith("…")).toBe(true);
  });

  it("one lucky try is not enough: two clean hits, one from memory", () => {
    let m = fresh();
    m = count(m, "clean", "guided");
    expect(locked(m)).toBe(false);
    expect(repFor(m)).toBe("recall");
    m = count(m, "clean", "guided");
    expect(locked(m)).toBe(false); // two parroted hits don't count
    m = count(m, "clean", "recall");
    expect(locked(m)).toBe(true);
    expect(count(fresh(), "near", "recall").hits).toBe(0);
  });

  it("heard → from memory → locked; a miss from memory comes back two cards later", () => {
    let q = deal(["a", "e", "i", "o"]);
    let r = afterTry(q, "clean");
    expect(r.step).toBe("recall");
    expect(r.queue[0]!.item).toBe("a");
    r = afterTry(r.queue, "clean");
    expect(r.step).toBe("locked");
    expect(r.queue.map((c) => c.item)).toEqual(["e", "i", "o"]);
    // e: heard and clean, then missed from memory → after i and o.
    r = afterTry(r.queue, "clean");
    r = afterTry(r.queue, "miss");
    expect(r.step).toBe("later");
    expect(r.queue.map((c) => c.item)).toEqual(["i", "o", "e"]);
    expect(repFor(r.queue[2]!.m)).toBe("recall");
  });

  it("a first miss on a heard rep is retried at once, and nothing loops for ever", () => {
    let q = deal(["r"]);
    let r = afterTry(q, "miss");
    expect(r.step).toBe("retry");
    for (let i = 0; i < 10 && r.queue.length; i++) r = afterTry(r.queue, "miss");
    expect(r.queue.length).toBe(0);
    expect(r.step).toBe("moveon");
    expect(r.card.tries).toBe(6);
  });

  it("the wrap picks what isn't locked in, misses first", () => {
    const got = wrapPick(
      [
        { item: "locked", m: { hits: 2, recall: true }, best: 90 },
        { item: "one", m: { hits: 1, recall: true }, best: 88 },
        { item: "miss", m: fresh(), best: 30 },
      ],
      2,
    );
    expect(got).toEqual(["miss", "one"]);
  });

  it("the players use it: a ding on clean, no praise spoken, extras behind a tap", () => {
    const alpha = readFileSync("components/AlphabetPlayer.tsx", "utf8");
    const es = readFileSync("components/SpanishPlayer.tsx", "utf8");
    const en = readFileSync("components/Player.tsx", "utf8");
    for (const src of [alpha, es, en]) {
      expect(src).toContain("ding()");
      expect(src).toContain("@/lib/drill");
    }
    expect(alpha).toContain("afterTry(");
    expect(alpha).toContain("loopdeck.teach");
    expect(es).not.toContain("Now you, once more.");
    expect(es).not.toContain('say("Or:"');
    // 1 Jan: the learner can choose «Nice» or nothing (lib/success.ts); the default stays a ding.
    expect(en).toContain('tierOf(a.scores.overall) === "clean") return void successCue("en")');
    expect(readFileSync("lib/success.ts", "utf8")).toContain('return v === "nice" || v === "off" ? v : "ding"');
  });
});
