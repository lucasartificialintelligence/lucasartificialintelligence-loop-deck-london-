import { describe, expect, it } from "vitest";
import { LESSON_01 } from "../content/lesson-01";
import { ALL_LESSONS } from "../lib/lessons-list";
import type { Lesson } from "../lib/types";
import { diffLessons, duplicates, estimateRuntime, flagMatrix, impact, orphanStems, publishGate, tagCoverage } from "../lib/studio-tools";
import { crc32, zip } from "../lib/zip";
import { makeToken, readToken } from "../lib/guest-token";
import { fadeEdges, loudnessOutliers, noiseFloorDb, trimBounds } from "../lib/studio-audio";
import { recordable } from "../lib/validate";

describe("studio checks", () => {
  it("estimates a lesson's running time near its stated minutes", () => {
    const s = estimateRuntime(LESSON_01);
    expect(s).toBeGreaterThan(LESSON_01.minutes * 60 * 0.4);
    expect(s).toBeLessThan(LESSON_01.minutes * 60 * 2.5);
  });
  it("maps every habit to the modules that practise it", () => {
    const c = tagCoverage(ALL_LESSONS);
    expect(c.rows.length).toBeGreaterThan(5);
    expect(c.modules).toContain(1);
  });
  it("finds lines repeated across lessons", () => {
    const copy: Lesson = { ...LESSON_01, id: "copy" };
    expect(duplicates([LESSON_01, copy]).length).toBeGreaterThan(0);
    expect(duplicates([LESSON_01]).length).toBe(0);
  });
  it("won't publish an x-ray or rhythm line without a recording", () => {
    const l: Lesson = { ...LESSON_01, segments: [{ id: "x1", kind: "xray", fast: "gonna", slow: "go – na", full: "going to", es: "ir a", tags: [] }, { id: "r1", kind: "rhythm", chunk: "i'm GONna GO", bpm: 90, tags: [] }] };
    expect(publishGate(l, [])).toEqual(["x1.fast", "r1"]);
    expect(publishGate(l, ["x1.fast", "r1"])).toEqual([]);
  });
  it("shows what a draft changes", () => {
    const after: Lesson = { ...LESSON_01, title: "New", segments: [...LESSON_01.segments.slice(1), { id: "zz", kind: "sfx", sound: "bell" }] };
    const d = diffLessons(LESSON_01, after);
    expect(d.added).toEqual(["zz"]);
    expect(d.removed).toEqual([LESSON_01.segments[0]!.id]);
    expect(d.meta).toEqual(["title"]);
  });
  it("finds recordings no line uses", () => {
    const ids = recordable(LESSON_01).map((x) => x.id);
    expect(orphanStems(LESSON_01, [...ids, "gone.1"])).toEqual(["gone.1"]);
  });
  it("ranks by attempts × how far below 85", () => {
    expect(impact({ lesson: "l", segment: "s", attempts: 40, average: 70, flagged: 0, topFlag: null })).toBeGreaterThan(impact({ lesson: "l", segment: "t", attempts: 5, average: 40, flagged: 0, topFlag: null }));
  });
  it("builds the lesson × habit matrix", () => {
    const m = flagMatrix([{ lesson_id: "l01", flags: [{ tag: "th" }, { tag: "th" }] }, { lesson_id: "l02", flags: [{ tag: "schwa" }] }]);
    expect(m.cell.l01?.th).toBe(2);
    expect(m.tags[0]).toBe("th");
  });
});

describe("ZIP export", () => {
  it("has the standard CRC-32", () => {
    expect(crc32(new TextEncoder().encode("123456789")).toString(16)).toBe("cbf43926");
  });
  it("writes a valid stored archive", () => {
    const z = zip([{ name: "a.txt", data: new TextEncoder().encode("hi") }]);
    const v = new DataView(z.buffer);
    expect(v.getUint32(0, true)).toBe(0x04034b50);
    expect(v.getUint32(z.length - 22, true)).toBe(0x06054b50);
    expect(v.getUint16(z.length - 22 + 10, true)).toBe(1);
  });
});

describe("guest links", () => {
  it("lets the right voice in until it expires, and not with another PIN", async () => {
    const t = await makeToken("1234", { l: "l01", v: "b", exp: Date.now() + 60_000 });
    expect((await readToken("1234", t))?.v).toBe("b");
    expect(await readToken("9999", t)).toBeNull();
    expect(await readToken("1234", t, Date.now() + 120_000)).toBeNull();
    expect(await readToken("1234", t.replace(/^./, "x"))).toBeNull();
  });
});

describe("take clean-up", () => {
  const rate = 24000;
  const take = () => {
    const x = new Float32Array(rate * 3);
    for (let i = 0; i < x.length; i++) x[i] = 0.001 * Math.sin(i);
    for (let i = rate; i < rate * 2; i++) x[i] = 0.1 * Math.sin(i / 7);
    return x;
  };
  it("keeps 80 ms before and 120 ms after the speech", () => {
    const b = trimBounds(take(), rate);
    expect(rate - b.start).toBeLessThanOrEqual(rate * 0.09);
    expect(b.end - 2 * rate).toBeLessThanOrEqual(rate * 0.13);
    expect(b.end - 2 * rate).toBeGreaterThanOrEqual(rate * 0.1);
  });
  it("fades the edges to silence", () => {
    const x = fadeEdges(new Float32Array(rate).fill(0.5), rate);
    expect(x[0]).toBe(0);
    expect(Math.abs(x[x.length - 1]!)).toBe(0);
    expect(x[rate / 2]).toBe(0.5);
  });
  it("measures the room's noise", () => {
    expect(noiseFloorDb(take(), rate)).toBeLessThan(-50);
  });
  it("finds recordings louder or quieter than the rest", () => {
    const r = loudnessOutliers([{ id: "a", rmsDb: -16 }, { id: "b", rmsDb: -16.5 }, { id: "c", rmsDb: -22 }]);
    expect(r.off.map((o) => o.id)).toEqual(["c"]);
  });
});
