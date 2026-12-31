/**
 * Makes the signing key for verifiable badges. Run it once on your own computer:
 *   npx tsx scripts/make-badge-key.ts
 * Copy the long line it prints into Vercel → Settings → Environment Variables as BADGE_SIGNING_KEY (Production),
 * then redeploy. Keep it secret and never commit it: anyone with it could issue Loop Deck badges. If it leaks, make a
 * new one; badges signed with the old key will then stop checking as valid.
 */
import { generateKeyPairSync } from "node:crypto";

const { privateKey } = generateKeyPairSync("ed25519");
console.log(privateKey.export({ format: "der", type: "pkcs8" }).toString("base64"));
