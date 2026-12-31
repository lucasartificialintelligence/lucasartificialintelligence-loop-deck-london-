import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { CARD_ITEMS, CROSS, DECODE, FAMILIES, FILLERS, JOURNAL, LADDERS, MENUS, OFFICES, OPEN, PARENTS_ABROAD, PARENTS_EVENING, PARTNERS, PASSPORT, STANDARDS } from "@/content/more-5";
import { phraseIndex } from "@/lib/phrase-index";
import { SCENES } from "@/content/real-life";
import { NEWS } from "@/content/news";

describe("the fifth set (31 Dec)", () => {
  it("#1 the fix-up builds a missed line from its end", async () => {
    const { backChain } = await import("@/components/MakePlay");
    expect(backChain("Quiero una mesa para dos personas")).toEqual(["dos personas", "para dos personas", "Quiero una mesa para dos personas"]);
    expect(backChain("Hola")).toEqual(["Hola"]);
    expect(readFileSync("components/MakePlay.tsx", "utf8")).toContain("last < 60 && backChain(target).length > 1");
  });

  it("#2 ladders: five steps in order on both courses", () => {
    for (const c of ["es", "en"] as const) for (const l of LADDERS[c]) expect(l.steps.map((s) => s.kind)).toEqual(["repeat", "swap", "change", "ask", "free"]);
    expect(LADDERS.es.length).toBe(LADDERS.en.length);
  });

  it("#3 open answers find the tools in a free answer, accents and case aside", async () => {
    const { checkOpen } = await import("@/components/More5");
    const r = checkOpen("El SÁBADO fui a la playa y luego comí paella", OPEN.es[0]!.checks);
    expect(r.map((x) => x.ok)).toEqual([true, true, true]);
    const n = checkOpen("playa", OPEN.es[0]!.checks);
    expect(n.every((x) => !x.ok)).toBe(true);
    expect(OPEN.es.length).toBe(OPEN.en.length);
  });

  it("#4 #5 decoder and phone menus are answerable", () => {
    for (const c of ["es", "en"] as const) {
      for (const d of DECODE[c]) for (const w of d.wrong) expect(w).not.toBe(d.said);
      for (const m of MENUS[c]) {
        expect(m.options.some((o) => o.key === m.answer), m.id).toBe(true);
        expect(m.voice).toContain(c === "es" ? "pulse" : "press");
      }
    }
  });

  it("#6 the journal keeps counts only", () => {
    const s = readFileSync("components/More5.tsx", "utf8");
    const j = s.slice(s.indexOf("export function Journal"), s.indexOf("/* ---------- #7"));
    expect(j).toMatch(/put\(key, next\)/);
    expect(j).not.toMatch(/put\([^)]*said/);
    expect(JOURNAL.es.length).toBe(JOURNAL.en.length);
  });

  it("#7–9 fillers, partners and families mirror across courses", () => {
    expect(FILLERS.es.length).toBe(FILLERS.en.length);
    expect(PARTNERS.es.length).toBe(PARTNERS.en.length);
    for (const p of [...PARTNERS.es, ...PARTNERS.en]) expect(p.right).not.toBe(p.wrong);
    expect(FAMILIES.es.length).toBe(FAMILIES.en.length);
  });

  it("#10 pair mode splits every scene into two sides that take turns", async () => {
    const { pairLines } = await import("@/components/More5");
    for (const c of ["es", "en"] as const)
      for (const s of SCENES[c]) {
        const a = pairLines(c, s.id, "A");
        const b = pairLines(c, s.id, "B");
        expect(a.length).toBe(b.length);
        for (let k = 0; k < a.length; k++) expect(a[k]!.mine).toBe(!b[k]!.mine);
      }
  });

  it("#11 the trip plan ends with the travel day", async () => {
    const { tripPlan } = await import("@/components/More5");
    const p = tripPlan("es", 10);
    expect(p).toHaveLength(10);
    expect(p[9]!.href).toContain("/wallet-card");
    expect(tripPlan("en", 1)).toHaveLength(1);
  });

  it("#12 the phrase finder finds lines by situation in either language", async () => {
    const { findPhrases } = await import("@/components/More5");
    const idx = phraseIndex("es");
    expect(idx.length).toBeGreaterThan(800);
    expect(findPhrases(idx, "tarjeta").length).toBeGreaterThan(0);
    expect(findPhrases(idx, "card declined").length).toBeGreaterThan(0);
    expect(findPhrases(idx, "x")).toEqual([]);
    expect(findPhrases(idx, "tren cancelado")[0]!.t.toLowerCase()).toMatch(/tren|cancelad/);
    for (const h of idx.slice(0, 200)) expect(h.href).toMatch(/^\//);
  });

  it("#13 the daily mix takes turns across lessons", async () => {
    const { mixLines } = await import("@/components/More5");
    const m = mixLines("es", ["es01", "es02", "es03"], () => 0.5, 9);
    expect(m.length).toBe(9);
    for (let k = 1; k < m.length; k++) expect(m[k]!.from).not.toBe(m[k - 1]!.from);
  });

  it("#15 marking standards: one sample per band, written for Loop Deck", () => {
    for (const c of ["es", "en"] as const) for (const p of STANDARDS[c]) expect(p.samples.map((s) => s.band).sort()).toEqual([1, 2, 3, 4]);
    expect(readFileSync("components/More5.tsx", "utf8")).toContain("they aren't pupils");
  });

  it("#16–18 #23 #24 phrase packs mirror across courses", () => {
    for (const g of [CROSS, PARENTS_EVENING, OFFICES, PARENTS_ABROAD]) expect(g.es.map((x) => x.lines.length)).toEqual(g.en.map((x) => x.lines.length));
    expect(PASSPORT.es.length).toBe(PASSPORT.en.length);
    expect(readFileSync("app/offices/page.tsx", "utf8")).toContain("Phrases only");
  });

  it("#22 the wallet card gives no doses and says it isn't medical advice", () => {
    for (const x of CARD_ITEMS) expect(`${x.en} ${x.es}`).not.toMatch(/\d+\s?(mg|ml)|every \d|cada \d/i);
    const s = readFileSync("components/More5.tsx", "utf8");
    expect(s).toContain("it isn't medical advice");
    expect(s).toContain("call 112");
    expect(s).toContain("llama al 999");
  });

  it("#25 the privacy dashboard sorts every Loop Deck key into a group", async () => {
    const { groupKeys } = await import("@/components/More5");
    const g = groupKeys(["loopdeck.attempts", "loopdeck.course-badges", "loopdeck.decks", "loopdeck.journal.es", "loopdeck.teach.log", "loopdeck.voice.es", "loopdeck.weird", "other.app"]);
    expect(g.answers).toEqual(["loopdeck.attempts"]);
    expect(g.progress).toEqual(["loopdeck.course-badges"]);
    expect(g.phrases).toEqual(["loopdeck.decks"]);
    expect(g.plans).toEqual(["loopdeck.journal.es"]);
    expect(g.teacher).toEqual(["loopdeck.teach.log"]);
    expect(g.settings).toEqual(["loopdeck.voice.es"]);
    expect(g.other).toEqual(["loopdeck.weird"]);
  });

  it("#26 lite mode follows the learner's choice or the phone's data saver", () => {
    expect(readFileSync("components/ProductExtras.tsx", "utf8")).toContain('classList.toggle("lite", lite || save)');
    expect(readFileSync("app/globals.css", "utf8")).toContain("body.lite");
  });

  it("#19 share buttons use the services' own pages, with no script loaded", () => {
    const s = readFileSync("components/TeacherMore3.tsx", "utf8");
    expect(s).toContain("https://classroom.google.com/share?url=");
    expect(s).toContain("https://teams.microsoft.com/share?href=");
    expect(s).not.toContain("launcher.js");
  });

  it("#14 what's new lists today's additions", () => {
    expect(NEWS[0]!.date.en).toBe("31 Dec 2026");
    expect(NEWS[0]!.items.length).toBeGreaterThan(5);
  });
});
