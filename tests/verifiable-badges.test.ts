/** Verifiable completion badges (31 Dec): signed Open Badges 3.0, adults only, nothing stored, never "certified". */
import { describe, expect, it } from "vitest";
import { generateKeyPairSync } from "node:crypto";
import { readFileSync } from "node:fs";
import { achievementFor, buildCredential, checkRequest, cleanName, MILESTONE_NAMES, NOT_SUPERVISED } from "@/lib/badge-credential";
import { checkJwt, publicJwk, signCredential, signingKey } from "@/lib/badge-sign";
import { milestones } from "@/components/More3";

const key = generateKeyPairSync("ed25519").privateKey;
const env = key.export({ format: "der", type: "pkcs8" }).toString("base64");

describe("verifiable badges", () => {
  it("are off with no key, and a wrong kind of key turns nothing on", () => {
    expect(signingKey(undefined)).toBeNull();
    expect(signingKey("not a key")).toBeNull();
    const rsa = generateKeyPairSync("rsa", { modulusLength: 1024 }).privateKey.export({ format: "der", type: "pkcs8" }).toString("base64");
    expect(signingKey(rsa)).toBeNull();
    expect(signingKey(env)).not.toBeNull();
    expect(checkJwt("a.b.c", null)).toEqual({ valid: false, reason: "off" });
  });

  it("only sign badges Loop Deck has, for adults, with a sensible date and name", () => {
    const ok = { course: "es", badge: "boss-a1", at: "2026-12-02T10:00:00Z", adult: true };
    expect(checkRequest(ok).ok).toBe(true);
    expect(checkRequest({ ...ok, adult: false })).toEqual({ ok: false, error: "adult" });
    expect(checkRequest({ ...ok, badge: "stage-zz" })).toEqual({ ok: false, error: "badge" });
    expect(checkRequest({ ...ok, badge: "ms-made-up" })).toEqual({ ok: false, error: "badge" });
    expect(checkRequest({ ...ok, at: "2099-01-01" })).toEqual({ ok: false, error: "date" });
    expect(checkRequest({ ...ok, name: "<script>" })).toEqual({ ok: false, error: "name" });
    expect(cleanName("  María  José  ")).toBe("María José");
    expect(cleanName("Seán O'Neill-Ruiz")).toBe("Seán O'Neill-Ruiz");
  });

  it("the milestone names match the milestones learners see", () => {
    const ms = milestones("es", { answers: 0, spokenSecs: 0, boss: 0, scenesNoHint: 0, phrases: 0, weeks: 0 });
    expect(Object.keys(MILESTONE_NAMES).sort()).toEqual(ms.map((m) => m.id).sort());
    for (const m of ms) expect(MILESTONE_NAMES[m.id]).toEqual({ en: m.en, es: m.es });
  });

  it("signs an Open Badges 3.0 credential that checks as genuine, and catches any change", () => {
    const c = checkRequest({ course: "es", badge: "stage-a1", at: "2026-12-01T10:00:00Z", adult: true, name: "Ana Ruiz" });
    if (!c.ok) throw new Error("bad");
    const cred = buildCredential(c.req, c.a, "00000000-0000-4000-8000-000000000000", new Date("2026-12-31T12:00:00Z"));
    expect(cred.type).toEqual(["VerifiableCredential", "OpenBadgeCredential"]);
    expect(cred["@context"][1]).toContain("ob/v3p0");
    const jwt = signCredential(cred, key);
    const r = checkJwt(jwt, key);
    expect(r.valid).toBe(true);
    if (r.valid) expect(JSON.stringify(r.credential)).toContain("Ana Ruiz");
    const [h, p, s] = jwt.split(".");
    const forged = Buffer.from(Buffer.from(p!, "base64url").toString().replace("Ana Ruiz", "Someone Else")).toString("base64url");
    expect(checkJwt(`${h}.${forged}.${s}`, key)).toEqual({ valid: false, reason: "signature" });
    const other = generateKeyPairSync("ed25519").privateKey;
    expect(checkJwt(jwt, other)).toEqual({ valid: false, reason: "signature" });
    expect(publicJwk(key)).toMatchObject({ kty: "OKP", crv: "Ed25519", alg: "EdDSA" });
    expect(JSON.stringify(publicJwk(key))).not.toContain('"d"');
  });

  it("says completed, never certified, and says it wasn't supervised", () => {
    for (const c of ["es", "en"] as const)
      for (const id of ["stage-a1", "boss-a1", ...Object.keys(MILESTONE_NAMES).map((m) => `ms-${m}`)]) {
        const a = achievementFor(c, id)!;
        expect(a.title.en).toMatch(/^Completed: /);
        expect(a.title.es).toMatch(/^Completado: /);
        const cred = JSON.stringify(buildCredential({ course: c, badge: id, at: "2026-12-01T10:00:00Z", adult: true }, a, "x"));
        expect(cred).toContain(c === "es" ? NOT_SUPERVISED.en : NOT_SUPERVISED.es);
        for (const m of cred.match(/[^."]*certif[^."]*/gi) ?? []) expect(m).toMatch(/not a certificate|no es un certificado/);
      }
  });

  it("the routes store nothing and the key never reaches the browser", () => {
    for (const f of ["app/api/badges/issue/route.ts", "app/api/badges/verify/route.ts", "app/api/badges/issuer/route.ts"]) {
      const s = readFileSync(f, "utf8");
      expect(s, f).not.toMatch(/supabase|admin\(|insert\(|localStorage|console\.log/);
    }
    for (const f of ["components/Badges.tsx", "components/VerifyBadge.tsx"]) expect(readFileSync(f, "utf8")).not.toContain("BADGE_SIGNING_KEY");
    expect(readFileSync("components/Badges.tsx", "utf8")).toContain("I'm 18 or over");
    expect(readFileSync(".gitignore", "utf8")).toMatch(/\.env/);
  });
});

describe("the owner's key page", () => {
  it("makes the key in the browser and never sends it", () => {
    const s = readFileSync("components/BadgeKey.tsx", "utf8");
    expect(s).toContain('crypto.subtle.generateKey({ name: "Ed25519" }');
    expect(s).not.toMatch(/fetch\(|localStorage|sendBeacon/);
    expect(readFileSync("app/studio/badge-key/page.tsx", "utf8")).toContain("index: false");
  });
});
