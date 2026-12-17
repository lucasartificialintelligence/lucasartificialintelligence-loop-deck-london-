import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { EN_TIPS, EN_TIP_CHAPTERS } from "../content/english-tips";
import { ES_TIPS, ES_TIP_CHAPTERS } from "../content/spanish-tips";

describe("hints & tips as a learning map (17 Dec)", () => {
  it("puts every English truco in exactly one chapter", () => {
    const ids = EN_TIP_CHAPTERS.flatMap((c) => c.ids).sort((a, b) => a - b);
    expect(ids).toEqual(EN_TIPS.map((_, i) => i + 1));
  });
  it("puts every Spanish hint & tip in exactly one chapter", () => {
    const ids = ES_TIP_CHAPTERS.flatMap((c) => c.ids).sort();
    expect(ids).toEqual(ES_TIPS.map((l) => l.id).sort());
  });
  it("shows progress, foldable chapters, the next one lit up, and a grid, on both tracks", () => {
    const list = readFileSync("components/TipList.tsx", "utf8");
    for (const s of ["tipprog-bar", "<details", "nextId", 'className={`tipcard2 ${state}`}', "repeat", "start"]) expect(list).toContain(s);
    expect(readFileSync("app/globals.css", "utf8")).toMatch(/\.tipgrid \{ grid-template-columns: 1fr 1fr; \}/);
    expect(readFileSync("app/page.tsx", "utf8")).toContain("<TipList");
    expect(readFileSync("app/spanish/page.tsx", "utf8")).toContain("<TipList");
  });
});
