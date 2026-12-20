import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { FREE, GROUPS, money, plansFor } from "../content/pricing";

const page = readFileSync("app/pricing/page.tsx", "utf8");
const all = JSON.stringify(GROUPS) + JSON.stringify(FREE) + page;

describe("prices page (20 Dec)", () => {
  it("each course sees its own exams and the shared plans", () => {
    const ids = (c: "en" | "es") => plansFor(c).flatMap((g) => g.plans.map((p) => p.id));
    expect(ids("en")).toContain("uk-pass");
    expect(ids("en")).not.toContain("spain-pass");
    expect(ids("es")).toEqual(expect.arrayContaining(["spain-pass", "gcse-pass"]));
    expect(ids("es")).not.toContain("uk-pass");
    for (const c of ["en", "es"] as const) {
      expect(ids(c)).toEqual(expect.arrayContaining(["plus-year", "plus-month", "bundle", "tutor", "school-s", "school-m", "school-l"]));
      expect(new Set(ids(c)).size).toBe(ids(c).length);
    }
  });
  it("prices match the owner's pricing sheet", () => {
    const p = Object.fromEntries(GROUPS.flatMap((g) => g.plans.map((x) => [x.id, x.price])));
    expect(p).toMatchObject({ "plus-year": 39, "plus-month": 4.99, bundle: 59, "uk-pass": 19.99, "spain-pass": 29.99, "gcse-pass": 19.99, "credits-150": 4.99, "credits-400": 9.99, tutor: 59, "school-s": 295, "school-m": 495, "school-l": 795 });
    expect(money(4.99, "en")).toBe("£4.99");
    expect(money(4.99, "es")).toBe("4,99 £");
    expect(money(39, "en")).toBe("£39");
  });
  it("every line is in both languages, and schools are before VAT", () => {
    for (const g of GROUPS) for (const pl of g.plans) for (const x of [pl.name, pl.who, pl.per, ...pl.includes]) expect(x.en && x.es, pl.id).toBeTruthy();
    for (const id of ["school-s", "school-m", "school-l"]) expect(GROUPS.flatMap((g) => g.plans).find((p) => p.id === id)!.exVat).toBe(true);
  });
  it("honest: planned until paid services are on, no pupil AI, no pass promise, no names it mustn't use", () => {
    expect(page).toContain("paidOn()");
    expect(page).toMatch(/Nothing is on sale yet/);
    expect(page).toMatch(/Todavía no se vende nada/);
    expect(page).toMatch(/doesn't promise a pass/);
    expect(page).toMatch(/not a certificate/);
    expect(JSON.stringify(GROUPS)).toMatch(/no AI and no recordings/);
    expect(all).not.toMatch(/duolingo|babbel|busuu|michel thomas|AQA|Edexcel|OCR|WJEC|official question|real exam|guarantee|margin|cost to us|most popular|más elegido/i);
  });
  it("Prices sits in the top bar of both courses, not only in the More menu (20 Dec)", () => {
    const head = readFileSync("components/SiteHeader.tsx", "utf8");
    expect(head).toMatch(/nav-price[^>]*>Prices</);
    expect(head).toMatch(/nav-price[^>]*>Precios</);
  });
});
