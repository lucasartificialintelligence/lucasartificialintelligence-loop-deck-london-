import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { BOOKS } from "../content/storybooks";

const reader = readFileSync("components/StoryBook.tsx", "utf8");

describe("Storybooks (20 Dec, a test)", () => {
  it("every line, word and choice is written in both languages", () => {
    for (const b of BOOKS) {
      for (const x of [b.title, b.blurb, b.bark]) expect(x.es.trim() && x.en.trim(), b.id).toBeTruthy();
      for (const p of b.pages) {
        expect(p.lines.length, p.id).toBeGreaterThan(0);
        for (const l of [...p.lines, ...p.words]) {
          expect(l.es.trim().length, `${p.id}: ${l.en}`).toBeGreaterThan(0);
          expect(l.en.trim().length, `${p.id}: ${l.es}`).toBeGreaterThan(0);
        }
        for (const o of p.choice?.options ?? []) expect(o.label.es && o.label.en).toBeTruthy();
      }
    }
  });
  it("every page can be reached, every link goes somewhere, and every way through has an end", () => {
    for (const b of BOOKS) {
      const ids = new Set(b.pages.map((p) => p.id));
      expect(ids.has(b.start)).toBe(true);
      const seen = new Set<string>();
      const walk = (id: string, depth: number): void => {
        expect(depth, "no loops").toBeLessThan(30);
        const p = b.pages.find((x) => x.id === id);
        expect(p, id).toBeTruthy();
        seen.add(id);
        const outs = [...(p!.next ? [p!.next] : []), ...(p!.choice?.options.map((o) => o.to) ?? [])];
        for (const o of outs) expect(ids.has(o), `${id} → ${o}`).toBe(true);
        for (const o of outs) walk(o, depth + 1);
      };
      walk(b.start, 0);
      expect([...ids].filter((i) => !seen.has(i))).toEqual([]);
      expect(b.pages.some((p) => !p.next && !p.choice)).toBe(true);
    }
  });
  it("calm and private: no microphone, nothing saved or sent, nothing plays until someone taps", () => {
    expect(reader).not.toMatch(/SpeechRecognition|getUserMedia|listen\(/);
    expect(reader).not.toMatch(/localStorage|sessionStorage|fetch\(|indexedDB/);
    expect(reader).toContain('useState<"together" | "tome">("together")');
    expect(readFileSync("content/storybooks.ts", "utf8")).not.toMatch(/flat white/i);
  });
  it("the words are under or beside the picture, never on it, and the menu has it in both courses", () => {
    expect(reader).toContain("sb-picture");
    expect(reader).not.toMatch(/<text[^>]*>\s*\{(l|page\.lines)/);
    const head = readFileSync("components/SiteHeader.tsx", "utf8");
    expect(head).toContain('href="/cuentos?c=es"');
    expect(head).toContain('href="/cuentos"');
  });
});
