import { beforeEach, describe, expect, it } from "vitest";
import { addCards, dueCards, grade, readCards } from "../lib/review";

const mem: Record<string, string> = {};
beforeEach(() => {
  for (const k of Object.keys(mem)) delete mem[k];
  (globalThis as { localStorage?: unknown }).localStorage = { getItem: (k: string) => mem[k] ?? null, setItem: (k: string, v: string) => (mem[k] = v), removeItem: (k: string) => delete mem[k] };
});
const card = (model: string) => ({ course: "es" as const, prompt: "I'm tired", model, from: "Soy or estoy?", href: "/classroom/x", src: "class" as const });

describe("review queue (26 Dec, #5)", () => {
  it("adds once, ignoring accents and punctuation", () => {
    addCards([card("Estoy cansado."), card("estoy cansado")]);
    expect(readCards()).toHaveLength(1);
  });
  it("right pushes it further away, wrong brings it back tomorrow", () => {
    const now = Date.parse("2026-12-26T10:00:00Z");
    addCards([card("Estoy cansado")], { now });
    expect(dueCards("es", now)).toHaveLength(1);
    const id = readCards()[0]!.id;
    grade(id, true, now);
    expect(dueCards("es", now)).toHaveLength(0);
    expect(dueCards("es", now + 1.1 * 86_400_000)).toHaveLength(1);
    grade(id, true, now);
    expect(dueCards("es", now + 1.1 * 86_400_000)).toHaveLength(0);
    grade(id, false, now);
    expect(readCards()[0]!.box).toBe(0);
    expect(dueCards("es", now + 1.1 * 86_400_000)).toHaveLength(1);
  });
  it("keeps the courses apart", () => {
    addCards([card("Estoy cansado")]);
    expect(dueCards("en")).toHaveLength(0);
  });
});
