import { describe, expect, it } from "vitest";
import { NATURAL, talksFor } from "../content/natural";
import { ownLine } from "../lib/say-check";
import { SEX_OF } from "../lib/cast";
import { readFileSync } from "node:fs";

describe("natural conversations (26 Dec, #22)", () => {
  it("six per course, mirrored, each with off-script turns", () => {
    expect(talksFor("es")).toHaveLength(6);
    expect(talksFor("en")).toHaveLength(6);
    for (const c of NATURAL) {
      expect(c.turns.length, c.id).toBeGreaterThanOrEqual(4);
      expect(c.turns.some((t) => t.curve), c.id).toBe(true);
      expect(SEX_OF[c.who], c.who).toBe(c.sex);
    }
  });
  it("every sample answer counts as a good answer", () => {
    for (const c of NATURAL) for (const t of c.turns) expect(ownLine(t.model, t.keys).used, `${c.id}: ${t.model}`).not.toBeNull();
  });
  it("the Spanish B1+ stage is no longer 'being written'", () => expect(readFileSync("components/Horizon.tsx", "utf8")).not.toMatch(/Being written now/));
});
