import { describe, expect, it } from "vitest";
import { allPhrases, clean, findPhrase, phrasesFor, related, slugify, splitContext } from "@/lib/phrase-pages";
import sitemap from "@/app/sitemap";
import { spanishTrack } from "@/lib/track";

describe("7. Phrase pages search engines can find", () => {
  it("hundreds of pages on each course, every slug unique and readable", () => {
    for (const c of ["en", "es"] as const) {
      const xs = phrasesFor(c);
      expect(xs.length).toBeGreaterThan(300);
      expect(new Set(xs.map((p) => p.slug)).size).toBe(xs.length);
      for (const p of xs) expect(p.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });
  it("only real phrases: no drill instructions, gap fills or long lines", () => {
    expect(clean("Open! From abrir.", "Abre")).toBe(false);
    expect(clean("¿Cómo se dice 'conversación'?", "conversation")).toBe(false);
    expect(clean("I want to try the food.", "Quiero probar la comida")).toBe(true);
    for (const p of allPhrases()) expect(p.from).not.toMatch(/\bfrom [a-z]+\b|gap|hueco/i);
  });
  it("a context like 'In a shop:' is kept apart from the phrase", () => {
    expect(splitContext("In a shop: could you wrap it for me?")).toEqual({ context: "In a shop", text: "could you wrap it for me?" });
  });
  it("a question stays a question in the answer", () => {
    const qs = allPhrases().filter((p) => p.from.endsWith("?"));
    expect(qs.length).toBeGreaterThan(20);
    for (const p of qs) expect(p.to.endsWith("?")).toBe(true);
  });
  it("each page links to its lesson and to others from it; the sitemap lists them all", () => {
    const p = phrasesFor("es")[0]!;
    expect(findPhrase("es", p.slug)).toEqual(p);
    expect(p.lesson.href).toMatch(/^\/spanish\//);
    for (const r of related(p)) expect(r.lesson.id).toBe(p.lesson.id);
    const urls = sitemap().map((u) => u.url);
    expect(urls.filter((u) => u.includes("/how-to-say/")).length).toBe(phrasesFor("es").length);
    expect(urls.filter((u) => u.includes("/como-se-dice/")).length).toBe(phrasesFor("en").length);
    expect(slugify("¿Dónde está el baño?")).toBe("donde-esta-el-bano");
    // The menu shows the right course on each phrasebook.
    expect(spanishTrack("/how-to-say/i-want-water", null)).toBe(true);
    expect(spanishTrack("/como-se-dice/tengo-hambre", null)).toBe(false);
  });
});
