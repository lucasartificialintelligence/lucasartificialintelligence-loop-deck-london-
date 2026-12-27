import { describe, expect, it } from "vitest";
import { spokenMatch, regionalSwap, regionNote } from "@/lib/wordbank";
import { REGIONAL } from "@/content/regional";
import { noiseLevel, medianDb } from "@/lib/noise";
import { readBackup, mergeLocal, BACKUP_VERSION } from "@/lib/backup";
import { goodEnough, MASTERED } from "@/lib/good-enough";
import { missedTurns } from "@/lib/roleplay";
import { quickPool } from "@/lib/quickdrill";
import { HUBS } from "@/content/hubs";

describe("regional words (26 Dec, late)", () => {
  it("another place's word counts where the answer has the home word", () => {
    expect(spokenMatch("can I have the check please", "Can I have the bill, please?")).toBe(1);
    expect(spokenMatch("where's the elevator", "Where's the lift?")).toBe(1);
    expect(spokenMatch("necesito un computador nuevo", "Necesito un ordenador nuevo")).toBe(1);
    expect(spokenMatch("voy a manejar", "Voy a conducir")).toBe(1);
  });
  it("never touches a word the answer itself uses", () => {
    expect(regionalSwap("voy a tomar un café", "Voy a tomar un café")).toBeNull();
    expect(regionalSwap("the line is busy", "The line is busy")).toBeNull();
    // UK chips are US fries: "chips" stands in for crisps only, and fries for chips.
    expect(spokenMatch("a bag of chips", "A bag of crisps")).toBe(1);
    expect(spokenMatch("fish and fries", "Fish and chips")).toBe(1);
  });
  it("says which place, in the screen's language", () => {
    expect(regionNote("where's the elevator", "Where's the lift?", "es")).toMatch(/americano.*lift/);
    expect(regionNote("tengo celular", "Tengo móvil", "en")).toMatch(/Latin Americans.*móvil/);
    expect(regionNote("where's the lift", "Where's the lift?", "es")).toBeNull();
  });
  it("each pair has meanings in both languages, no pair repeated, and no word that's also used at home", () => {
    for (const c of ["en", "es"] as const) {
      const keys = REGIONAL[c].map((p) => `${p.home}|${p.other.join(",")}`);
      expect(new Set(keys).size).toBe(keys.length);
      expect(REGIONAL.es.flatMap((p) => p.other)).not.toContain("bus");
      for (const p of REGIONAL[c]) expect(p.other.length && p.means.en && p.means.es).toBeTruthy();
    }
  });
  it("the page is in the Listen hub for both courses", () => {
    expect(HUBS.listen.items.some((i) => i.href[0] === "/regional?c=es" && i.href[1] === "/regional")).toBe(true);
    expect(HUBS.progress.items.some((i) => i.href[0] === "/backup?c=es" && i.href[1] === "/backup")).toBe(true);
  });
});

describe("noise check", () => {
  it("reads a typical level, ignoring one bang", () => {
    expect(medianDb([0.001, 0.001, 0.9])).toBeCloseTo(-60, 0);
    expect(medianDb([])).toBe(-100);
    expect(noiseLevel(-60)).toBe("quiet");
    expect(noiseLevel(-40)).toBe("busy");
    expect(noiseLevel(-25)).toBe("loud");
  });
});

describe("backup versions", () => {
  const local = { "loopdeck.settings": {} };
  it("opens this version and an older file with no capsules", () => {
    expect(readBackup({ app: "loopdeck-london", v: 1, at: "x", local, capsules: {} }).ok).toBe(true);
    const old = readBackup({ app: "loopdeck-london", local });
    expect(old.ok && old.file.capsules).toEqual({});
  });
  it("refuses a newer file plainly, and anything else", () => {
    expect(readBackup({ app: "loopdeck-london", v: BACKUP_VERSION + 1, at: "x", local, capsules: {} })).toEqual({ ok: false, why: "newer" });
    expect(readBackup({ hello: 1 })).toEqual({ ok: false, why: "not" });
  });
  it("a bought key goes to a new phone with the file (the prices page says so)", () => {
    const out = mergeLocal({}, { "loopdeck.licence": { key: "LD-AAAA-BBBB" } });
    expect(out["loopdeck.licence"]).toEqual({ key: "LD-AAAA-BBBB" });
  });
  it("combines the review queue card by card, this phone's card winning", () => {
    const out = mergeLocal({ "loopdeck.more-review": [{ id: "a", box: 3 }] }, { "loopdeck.more-review": [{ id: "a", box: 0 }, { id: "b", box: 1 }] });
    expect(out["loopdeck.more-review"]).toEqual([{ id: "a", box: 3 }, { id: "b", box: 1 }]);
  });
});

describe("good enough vs mastered", () => {
  it("three states", () => {
    expect(goodEnough(60, "en")).toBeNull();
    expect(goodEnough(80, "en")).toMatch(/Good enough/);
    expect(goodEnough(80, "es")).toMatch(/basta/);
    expect(goodEnough(MASTERED, "es")).toMatch(/Dominada/);
  });
});

describe("error router and cold start", () => {
  it("turns not right first time go to review; repairs and right ones don't", () => {
    const play = { turns: [{ answers: ["a"] }, { answers: ["b"] }, { answers: ["c"] }] };
    expect(missedTurns(play, [{ first: true }, { first: false }, null])).toEqual([{ answers: ["b"] }]);
  });
  it("cold start mixes every hack, not just B1–B2", () => {
    for (const c of ["en", "es"] as const) expect(quickPool(c, true).length).toBeGreaterThan(quickPool(c).length);
  });
});
