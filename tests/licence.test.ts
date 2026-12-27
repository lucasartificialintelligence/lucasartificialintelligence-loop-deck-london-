import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { canBind, canDebit, grantFor, hashKey, isKeyFormat, kindOf, newKey, priceEnv, publicView, skus, tidyKey, verifyStripeSignature, type Licence } from "../lib/licence";
import { PAID_PACKS, packFor, type PaidPack } from "../lib/paid-packs";

const PACKS: PaidPack[] = [
  { id: "uk-survival", label: { en: "UK survival", es: "Supervivencia" }, routes: ["/lesson/rescue-*"], free: ["/lesson/rescue-gp"] },
  { id: "workplace", label: { en: "Workplace", es: "Trabajo" }, routes: ["/hotseat"] },
];

const lic = (o: Partial<Licence> = {}): Licence => ({ key_hash: "h", kind: "solo", packs: [], credits: 5, max_devices: 3, devices: [], voucher_codes: null, parent_hash: null, revoked: false, expires_at: null, ...o });

async function sign(body: string, secret: string, t: number) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const s = await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(`${t}.${body}`));
  return `t=${t},v1=${[...new Uint8Array(s)].map((x) => x.toString(16).padStart(2, "0")).join("")}`;
}

describe("licence keys without accounts (19 Dec)", () => {
  it("makes readable keys of each kind, with no look-alike characters, and never the same twice", () => {
    const keys = Array.from({ length: 300 }, () => newKey());
    for (const k of keys) {
      expect(k).toMatch(/^LD-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
      expect(k.slice(3)).not.toMatch(/[01OIL]/);
      expect(isKeyFormat(k)).toBe(true);
    }
    expect(new Set(keys).size).toBe(keys.length);
    expect(kindOf(newKey("cohort_admin"))).toBe("cohort_admin");
    expect(kindOf(newKey("student_voucher"))).toBe("student_voucher");
    expect(isKeyFormat(" ld-abcd-efgh ")).toBe(true);
    expect(tidyKey(" ld-abcd–efgh ")).toBe("LD-ABCD-EFGH");
    expect(isKeyFormat("LD-ABCD-EFG0")).toBe(false);
    expect(isKeyFormat("hello")).toBe(false);
  });
  it("keeps only a hash: the same for the same key however it's typed, and never containing the key", async () => {
    const h = await hashKey("LD-ABCD-EFGH");
    expect(h).toMatch(/^[a-f0-9]{64}$/);
    expect(await hashKey(" ld-abcd-efgh ")).toBe(h);
    expect(h).not.toContain("ABCD");
    expect(await hashKey("LD-ABCD-EFGJ")).not.toBe(h);
  });
  it("accepts only Stripe's real signature: right secret, same body, recent", async () => {
    const body = JSON.stringify({ id: "evt_1", type: "checkout.session.completed" });
    const now = 1_800_000_000;
    const good = await sign(body, "whsec_test", now);
    expect(await verifyStripeSignature(body, good, "whsec_test", now)).toBe(true);
    expect(await verifyStripeSignature(body, good, "whsec_other", now)).toBe(false);
    expect(await verifyStripeSignature(body + " ", good, "whsec_test", now)).toBe(false);
    expect(await verifyStripeSignature(body, good, "whsec_test", now + 301)).toBe(false);
    expect(await verifyStripeSignature(body, null, "whsec_test", now)).toBe(false);
    expect(await verifyStripeSignature(body, good, "", now)).toBe(false);
  });
  it("maps what's bought to what it gives; prices live in Stripe, not here", () => {
    expect(grantFor("credits-150", PACKS)).toEqual({ kind: "topup", credits: 150 });
    expect(grantFor("pack-uk-survival", PACKS)).toEqual({ kind: "solo", packs: ["uk-survival"], credits: 15, maxDevices: 3 });
    expect(grantFor("complete-bundle", PACKS)).toEqual({ kind: "solo", packs: ["uk-survival", "workplace"], credits: 30, maxDevices: 3 });
    expect(grantFor("cohort-25", PACKS)).toEqual({ kind: "cohort", packs: ["uk-survival", "workplace"], seats: 25 });
    expect(grantFor("pack-nope", PACKS)).toBeNull();
    expect(skus(PACKS)).toEqual(["credits-150", "cohort-25", "pack-uk-survival", "pack-workplace", "complete-bundle", "family-bundle"]);
    expect(priceEnv("pack-uk-survival")).toBe("STRIPE_PRICE_PACK_UK_SURVIVAL");
    expect(readFileSync("lib/stripe.ts", "utf8")).not.toMatch(/unit_amount:\s*\d|£\s*\d/);
  });
  it("caps devices, refuses cancelled or expired keys, and spends credits only from a device on the key", () => {
    expect(canBind(null, "d1")).toBe("unknown");
    expect(canBind(lic(), "d1")).toBe(true);
    expect(canBind(lic({ devices: ["a", "b", "c"] }), "d1")).toBe("full");
    expect(canBind(lic({ devices: ["a", "b", "d1"] }), "d1")).toBe(true);
    expect(canBind(lic({ revoked: true }), "d1")).toBe("revoked");
    expect(canBind(lic({ expires_at: "2020-01-01T00:00:00Z" }), "d1")).toBe("expired");
    expect(canBind(lic({ kind: "student_voucher", max_devices: 1, devices: ["p1"] }), "p2")).toBe("full");
    expect(canDebit(lic({ devices: ["d1"] }), "d1")).toBe(true);
    expect(canDebit(lic({ devices: [] }), "d1")).toBe(false);
    expect(canDebit(lic({ devices: ["d1"], credits: 0 }), "d1")).toBe(false);
    const v = publicView(lic({ devices: ["d1", "d2"] }));
    expect("key_hash" in v).toBe(false);
    expect(v.devices).toBe(2);
  });
  it("gates only the pages in a paid pack, keeps tasters free, and nothing is paid by default", () => {
    expect(PAID_PACKS).toEqual([]);
    expect(packFor("/hotseat")).toBeNull();
    expect(packFor("/hotseat", PACKS)?.id).toBe("workplace");
    expect(packFor("/hotseat?c=es", PACKS)?.id).toBe("workplace");
    expect(packFor("/lesson/rescue-flat", PACKS)?.id).toBe("uk-survival");
    expect(packFor("/lesson/rescue-gp", PACKS)).toBeNull();
    expect(packFor("/lesson/l01", PACKS)).toBeNull();
  });
});

describe("the paid layer is off until the owner switches it on", () => {
  it("needs PAYMENTS_ON, both Stripe keys and Supabase; metered AI takes a credit first and gives it back on failure", () => {
    const srv = readFileSync("lib/licence-server.ts", "utf8");
    expect(srv).toContain('process.env.PAYMENTS_ON === "1" && !!process.env.STRIPE_SECRET_KEY && !!process.env.STRIPE_WEBHOOK_SECRET && !!admin()');
    const spar = readFileSync("app/api/spar/route.ts", "utf8");
    expect(spar.indexOf("await debit(lic, dev, 1)")).toBeLessThan(spar.indexOf('fetch("https://api.anthropic.com/v1/messages"'));
    expect(spar).toContain("if (metered) await refund(lic, 1)");
    expect(spar).toContain('fallback: "scripted"');
    const hook = readFileSync("app/api/webhooks/stripe/route.ts", "utf8");
    expect(hook.indexOf("verifyStripeSignature(")).toBeLessThan(hook.indexOf("JSON.parse(body)"));
  });
  it("the database keeps hashes, refuses public reads, and does the device cap and the debit atomically", () => {
    const sql = readFileSync("supabase/schema.sql", "utf8");
    for (const x of ["create table if not exists licences", "alter table licences enable row level security", "create or replace function activate_licence", "create or replace function debit_credits", "credits >= p_n", "check (credits >= 0)", "create or replace function release_device"]) expect(sql, x).toContain(x);
    expect(sql).not.toMatch(/licences[^;]*\bemail\b/);
  });
  it("pupils' seats carry no AI credits, and a purchase never uses the shared-scores device id", () => {
    expect(readFileSync("lib/licence-server.ts", "utf8")).toContain('kind: "student_voucher", packs: g.packs, credits: 0, max_devices: 1');
    const ent = readFileSync("lib/entitlements.ts", "utf8");
    expect(ent).toContain('"loopdeck.licdevice"');
    expect(ent).not.toContain('"loopdeck.device"');
    expect(readFileSync("app/privacidad/page.tsx", "utf8")).toContain("Comprar");
  });
});
