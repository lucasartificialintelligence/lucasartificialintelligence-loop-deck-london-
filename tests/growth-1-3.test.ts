import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { GROUPS, yearSaving, PLUS_MONTH, FAMILY_PHONES, plansFor } from "@/content/pricing";
import { grantFor, skus } from "@/lib/licence";
import { FAMILY_DEVICES, type PaidPack } from "@/lib/paid-packs";

const PACKS: PaidPack[] = [
  { id: "a", label: { en: "A", es: "A" }, routes: ["/a"] },
  { id: "b", label: { en: "B", es: "B" }, routes: ["/b"] },
];
import { stageAllows } from "@/lib/payment-stage";

describe("1. Plus yearly shows its saving", () => {
  const plus = GROUPS[0]!.plans.find((p) => p.id === "plus-year")!;
  it("against 12 months of monthly", () => {
    expect(yearSaving(plus, "en")).toBe(`£3.25 a month · ${Math.round((1 - 39 / (PLUS_MONTH * 12)) * 100)}% less than paying monthly`);
    expect(yearSaving(plus, "es")).toMatch(/3,25 £ al mes · un 35 % menos/);
  });
  it("nothing for plans without a monthly price", () => {
    for (const g of GROUPS) for (const p of g.plans) if (!p.monthly) expect(yearSaving(p, "en")).toBeNull();
  });
});

describe("2–3. Family key and gifts", () => {
  it("the family key unlocks everything on 5 phones; the page says the same number", () => {
    expect(skus(PACKS)).toContain("family-bundle");
    const g = grantFor("family-bundle", PACKS);
    expect(g && g.kind === "solo" && g.maxDevices).toBe(FAMILY_DEVICES);
    expect(FAMILY_PHONES).toBe(FAMILY_DEVICES);
  });
  it("both courses' price pages show the family and gift plans, with a link to the gift card", () => {
    for (const c of ["en", "es"] as const) {
      const g = plansFor(c).find((x) => x.id === "gifts")!;
      expect(g.plans.map((p) => p.id)).toEqual(["family-year", "gift-year"]);
      expect(g.plans[1]!.more?.href).toBe("/gift");
    }
  });
  it("nothing can be sold while payments are off, gifts and family included", () => {
    for (const sku of ["family-bundle", "complete-bundle"]) expect(stageAllows(sku, {})).toBe(false);
  });
  it("a gift never tops up the buyer's key and comes back to the card, not to /unlock", () => {
    const r = readFileSync("app/api/checkout/route.ts", "utf8");
    expect(r).toMatch(/gift \? undefined : target/);
    expect(readFileSync("lib/stripe.ts", "utf8")).toMatch(/gift \? `\$\{origin\}\/gift\/card/);
    // The key is never put in the address bar, and the session id is taken out of it.
    const card = readFileSync("app/gift/card/page.tsx", "utf8");
    expect(card).toMatch(/replaceState\(null, "", "\/gift\/card"\)/);
    expect(card).not.toMatch(/activateKey/);
  });
});
