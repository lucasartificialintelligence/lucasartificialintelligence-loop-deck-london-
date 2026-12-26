import { describe, expect, it } from "vitest";
import { YOUR_OWN } from "../content/your-own";
import { LESSONS } from "../content/classroom";
import { ownLine } from "../lib/say-check";

describe("say one of your own (26 Dec, #4)", () => {
  it("every Classroom lesson ends with one, and its own example passes", () => {
    for (const l of LESSONS) {
      const o = YOUR_OWN[l.id];
      expect(o, l.id).toBeTruthy();
      const r = ownLine(o!.example, o!.keys);
      expect(r.used, `${l.id}: ${o!.example}`).not.toBeNull();
      expect(r.words).toBeGreaterThanOrEqual(3);
    }
  });
  it("copying a board line doesn't count as your own", () => {
    expect(ownLine("Estoy cansada.", ["estoy"], ["Estoy cansada."]).copied).toBe(true);
    expect(ownLine("Hoy estoy muy cansada", ["estoy"], ["Estoy cansada."]).copied).toBe(false);
  });
});
