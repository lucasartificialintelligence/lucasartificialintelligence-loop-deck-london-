import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { STREET } from "../content/street";

describe("La Calle / the street (20 Dec)", () => {
  const src = readFileSync("components/Street.tsx", "utf8");
  it("the bubbles bounce on an inner group, so they stay over the characters", () => {
    expect(src).not.toMatch(/className=\{`bubble[^`]*`\} transform=/);
    expect(src).toMatch(/<g transform=\{`translate\(\$\{p\.x \+ 18\} 236\)`\}>\s*\n\s*<g className=\{`bubble/);
  });
  it("says what to do next, the stamps walk you there, and you're labelled", () => {
    expect(src).toContain("street-next");
    expect(src).toContain("onClick={() => goTalk(p)}");
    expect(src).toContain("{t.you}");
  });
  it("three places on each course, nothing recorded or sent", () => {
    for (const c of ["es", "en"] as const) expect(STREET[c].places.length).toBe(3);
    expect(src).not.toMatch(/fetch\(|MediaRecorder/);
  });
});
