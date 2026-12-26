import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { stage, stageAllows } from "../lib/payment-stage";

describe("payments in stages (26 Dec, #47)", () => {
  it("off unless the owner sets a stage", () => {
    expect(stage({})).toBe("off");
    expect(stage({ PAYMENTS_STAGE: "yes" })).toBe("off");
    expect(stageAllows("cohort-25", { STRIPE_SECRET_KEY: "sk_live_x" })).toBe(false);
  });
  it("test mode only with a test key; live stages never with one", () => {
    expect(stageAllows("credits-150", { PAYMENTS_STAGE: "test", STRIPE_SECRET_KEY: "sk_test_x" })).toBe(true);
    expect(stageAllows("credits-150", { PAYMENTS_STAGE: "test", STRIPE_SECRET_KEY: "sk_live_x" })).toBe(false);
    expect(stageAllows("cohort-25", { PAYMENTS_STAGE: "schools", STRIPE_SECRET_KEY: "sk_test_x" })).toBe(false);
  });
  it("schools sells only the class licence; cards sells everything", () => {
    expect(stageAllows("cohort-25", { PAYMENTS_STAGE: "schools", STRIPE_SECRET_KEY: "sk_live_x" })).toBe(true);
    expect(stageAllows("credits-150", { PAYMENTS_STAGE: "schools", STRIPE_SECRET_KEY: "sk_live_x" })).toBe(false);
    expect(stageAllows("credits-150", { PAYMENTS_STAGE: "cards", STRIPE_SECRET_KEY: "sk_live_x" })).toBe(true);
  });
  it("the checkout checks the stage before anything is sold", () => expect(readFileSync("app/api/checkout/route.ts", "utf8")).toContain("stageAllows(sku)"));
});
