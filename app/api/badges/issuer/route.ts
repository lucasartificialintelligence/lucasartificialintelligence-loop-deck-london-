import { NextResponse } from "next/server";
import { ISSUER_ID, KEY_ID } from "@/lib/badge-credential";
import { publicJwk } from "@/lib/badge-sign";
import { SITE_URL } from "@/lib/site";

/** Loop Deck's issuer profile and public key, so any Open Badges checker can verify a badge without asking us. */
export function GET() {
  const jwk = publicJwk();
  return NextResponse.json({
    "@context": ["https://www.w3.org/ns/credentials/v2", "https://purl.imsglobal.org/spec/ob/v3p0/context-3.0.3.json"],
    id: ISSUER_ID,
    type: ["Profile"],
    name: "Loop Deck",
    url: SITE_URL,
    description: "Loop Deck issues completion badges for practice recorded on the learner's own device. They are not certificates or qualifications.",
    ...(jwk ? { verificationMethod: [{ id: KEY_ID, type: "JsonWebKey", controller: ISSUER_ID, publicKeyJwk: jwk }] } : {}),
  });
}
