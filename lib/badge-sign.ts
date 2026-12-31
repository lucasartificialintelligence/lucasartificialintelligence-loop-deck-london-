/**
 * Signing and checking verifiable badges (31 Dec). Server only. Off until the owner adds BADGE_SIGNING_KEY in Vercel
 * (an Ed25519 private key, made with `npx tsx scripts/make-badge-key.ts`); without it nothing is signed. Free: no paid
 * service involved. The format is a VC-JOSE "vc+jwt": the credential is the payload, signed with EdDSA.
 */
import { createPrivateKey, createPublicKey, sign, verify, type KeyObject } from "node:crypto";
import { KEY_ID } from "@/lib/badge-credential";

const b64u = (b: Buffer | string) => Buffer.from(b).toString("base64url");

export function signingKey(env = process.env.BADGE_SIGNING_KEY): KeyObject | null {
  if (!env) return null;
  try {
    const k = createPrivateKey({ key: Buffer.from(env, "base64"), format: "der", type: "pkcs8" });
    return k.asymmetricKeyType === "ed25519" ? k : null;
  } catch {
    return null;
  }
}

export function publicJwk(key: KeyObject | null = signingKey()) {
  if (!key) return null;
  return { ...(createPublicKey(key).export({ format: "jwk" }) as Record<string, string>), kid: KEY_ID, alg: "EdDSA", use: "sig" };
}

export function signCredential(cred: object, key: KeyObject): string {
  const head = b64u(JSON.stringify({ alg: "EdDSA", typ: "vc+jwt", cty: "vc", kid: KEY_ID }));
  const body = b64u(JSON.stringify(cred));
  const sig = sign(null, Buffer.from(`${head}.${body}`), key);
  return `${head}.${body}.${b64u(sig)}`;
}

export type Checked = { valid: true; credential: Record<string, unknown> } | { valid: false; reason: "format" | "signature" | "issuer" | "off" };

export function checkJwt(jwt: string, key: KeyObject | null = signingKey()): Checked {
  if (!key) return { valid: false, reason: "off" };
  const parts = String(jwt).trim().split(".");
  if (parts.length !== 3 || parts.some((p) => !/^[\w-]+$/.test(p))) return { valid: false, reason: "format" };
  try {
    const head = JSON.parse(Buffer.from(parts[0]!, "base64url").toString("utf8")) as { alg?: string; kid?: string };
    if (head.alg !== "EdDSA" || head.kid !== KEY_ID) return { valid: false, reason: "issuer" };
    const ok = verify(null, Buffer.from(`${parts[0]}.${parts[1]}`), createPublicKey(key), Buffer.from(parts[2]!, "base64url"));
    if (!ok) return { valid: false, reason: "signature" };
    return { valid: true, credential: JSON.parse(Buffer.from(parts[1]!, "base64url").toString("utf8")) };
  } catch {
    return { valid: false, reason: "format" };
  }
}
