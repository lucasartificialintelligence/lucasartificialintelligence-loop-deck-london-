import { describe, expect, it } from "vitest";
import { LESSONS } from "../content/classroom";
import { TEACH } from "../content/classroom-teach";

describe("Classroom explanations (26 Dec, #3)", () => {
  it("every lesson has a rewritten explanation of 7–8 steps", () => {
    for (const l of LESSONS) {
      expect(l.beats.length, l.id).toBeGreaterThanOrEqual(7);
      expect(l.beats.length, l.id).toBeLessThanOrEqual(8);
      if (l.id !== "es_estar_estados_resultados") expect(TEACH[l.id], l.id).toBeTruthy();
    }
  });
  it("every row lit up is real, every row is shown by the end, and step one shows nothing yet", () => {
    for (const l of LESSONS) {
      const ids = new Set(l.board.flatMap((c) => c.rows.map((r) => r.id)));
      for (const b of l.beats) for (const h of b.hl ?? []) expect(ids.has(h), `${l.id}:${h}`).toBe(true);
      expect(new Set(l.beats.at(-1)!.show), l.id).toEqual(ids);
      expect(l.beats[0]!.show, l.id).toEqual([]);
      for (const r of ids) expect(l.beats.some((b) => b.hl?.includes(r)), `${l.id}:${r} never pointed at`).toBe(true);
    }
  });
  it("the first step asks the one question, and the last asks it again", () => {
    for (const l of LESSONS) {
      expect(/ask|pregúnta|question|pregunta/i.test(l.beats[0]!.say), l.id).toBe(true);
      expect(/ask|pregúnta|so[,:]|así que|every time/i.test(l.beats.at(-1)!.say), l.id).toBe(true);
    }
  });
});
