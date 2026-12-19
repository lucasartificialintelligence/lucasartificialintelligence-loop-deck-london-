import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : /\.(ts|tsx)$/.test(f) ? [p] : [];
  });

describe("no surprise bills (19 Dec, the owner)", () => {
  it("every file that calls a paid service checks the master switch", () => {
    const PAID = /api\.anthropic\.com|api\.openai\.com|api\.stripe\.com|SPEECHACE_KEY|api\.speechace|api\.elevenlabs|texttospeech\.googleapis|api\.resend\.com|api\.sendgrid|api\.twilio/;
    const offenders = [...files("app"), ...files("lib"), ...files("components")].filter((p) => {
      const s = readFileSync(p, "utf8");
      return PAID.test(s.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "")) && !/paidOn\(\)/.test(s);
    });
    expect(offenders).toEqual([]);
  });
  it("keys alone turn nothing on: PAID_SERVICES must be exactly «on»", async () => {
    const old = { ...process.env };
    process.env.ANTHROPIC_API_KEY = "sk-test";
    process.env.MATE_ON = "1";
    process.env.STRIPE_SECRET_KEY = "sk_test";
    process.env.PAYMENTS_ON = "1";
    const { paidOn } = await import("../lib/paid");
    delete process.env.PAID_SERVICES;
    expect(paidOn()).toBe(false);
    for (const v of ["1", "true", "ON", "yes", ""]) {
      process.env.PAID_SERVICES = v;
      expect(paidOn(), v).toBe(false);
    }
    process.env.PAID_SERVICES = "on";
    expect(paidOn()).toBe(true);
    process.env = old;
  });
  it("nothing paid is called from the browser", () => {
    const client = [...files("components"), ...files("app")].filter((p) => readFileSync(p, "utf8").startsWith('"use client"'));
    const direct = client.filter((p) => /https:\/\/api\.(anthropic|openai|stripe)\.com/.test(readFileSync(p, "utf8")));
    expect(direct).toEqual([]);
  });
});
