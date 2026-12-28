import { describe, expect, it } from "vitest";
import { renameIds, SCHEMA_KEY, SCHEMA_VERSION, upgradeStorage } from "@/lib/storage-version";
import { eurosEs, normEs, numberEs } from "@/lib/spanish";

const mem = (init: Record<string, string> = {}) => {
  const m = new Map(Object.entries(init));
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), m };
};

describe("phone data version", () => {
  it("brings a new phone up to date once, and keeps it there", () => {
    const s = mem();
    expect(upgradeStorage(s)).toBe(SCHEMA_VERSION);
    expect(s.m.get(SCHEMA_KEY)).toBe(String(SCHEMA_VERSION));
    expect(upgradeStorage(s)).toBe(SCHEMA_VERSION);
  });
  it("a renamed lesson keeps every score", () => {
    const s = mem({ "loopdeck.es.attempts": JSON.stringify([{ lessonId: "old1", score: 80 }, { lessonId: "es02", score: 70 }]) });
    expect(renameIds(s, { old1: "es01" })).toBe(1);
    const xs = JSON.parse(s.m.get("loopdeck.es.attempts")!) as { lessonId: string; score: number }[];
    expect(xs).toEqual([{ lessonId: "es01", score: 80 }, { lessonId: "es02", score: 70 }]);
  });
  it("survives rubbish", () => {
    const s = mem({ "loopdeck.attempts": "{not json", [SCHEMA_KEY]: "0" });
    expect(() => renameIds(s, { a: "b" })).not.toThrow();
  });
});

describe("Spanish numbers and prices, as the recogniser writes them", () => {
  it("money in any form is the words you'd say", () => {
    expect(normEs("Son 3 €")).toBe("son tres euros");
    expect(normEs("€3, por favor")).toBe("tres euros por favor");
    expect(normEs("1,50 €")).toBe("un euro cincuenta");
    expect(normEs("2.50€")).toBe("dos euros cincuenta");
    expect(normEs("son tres euros")).toBe(normEs("Son 3 €"));
    expect(eurosEs("sin dinero")).toBe("sin dinero");
  });
  it("big numbers and years", () => {
    expect(numberEs(100)).toBe("cien");
    expect(numberEs(105)).toBe("ciento cinco");
    expect(numberEs(1998)).toBe("mil novecientos noventa y ocho");
    expect(numberEs(2026)).toBe("dos mil veintiseis".replace("seis", "séis"));
    expect(normEs("en 1998")).toBe("en mil novecientos noventa y ocho");
    expect(normEs("tengo 28 años")).toBe("tengo veintiocho anos");
  });
});

describe("where learners stop (shared scores only)", async () => {
  const { funnel } = await import("@/lib/insights");
  it("counts devices per lesson in order, with the drop from the one before", () => {
    const rows = [
      { device_id: "a", lesson_id: "l01" },
      { device_id: "a", lesson_id: "l01" },
      { device_id: "b", lesson_id: "l01" },
      { device_id: "a", lesson_id: "l02" },
    ];
    expect(funnel(rows, ["l01", "l02", "l03"])).toEqual([
      { lesson: "l01", devices: 2, drop: null },
      { lesson: "l02", devices: 1, drop: 50 },
      { lesson: "l03", devices: 0, drop: 100 },
    ]);
  });
});
