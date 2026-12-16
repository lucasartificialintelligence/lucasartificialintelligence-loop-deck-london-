/**
 * Guest links for voice actors: a friend recording Diego gets a link that lets them record Diego's lines in one lesson
 * until it expires, and nothing else: no PIN, no editing, no other voice. The token is the grant plus an HMAC-SHA256
 * signature keyed with the studio PIN, so changing the PIN cancels every guest link.
 */
export type Grant = { l: string; v: string; exp: number };

const b64 = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64 = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

async function sign(secret: string, body: string): Promise<string> {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(`loopdeck-guest:${secret}`), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64(new Uint8Array(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(body))));
}

export async function makeToken(secret: string, g: Grant): Promise<string> {
  const body = b64(new TextEncoder().encode(JSON.stringify(g)));
  return `${body}.${await sign(secret, body)}`;
}

/** The grant, if the token is genuine and unexpired. */
export async function readToken(secret: string, token: string | null | undefined, now = Date.now()): Promise<Grant | null> {
  if (!secret || !token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const want = await sign(secret, body);
  if (want.length !== sig.length) return null;
  let d = 0;
  for (let i = 0; i < want.length; i++) d |= want.charCodeAt(i) ^ sig.charCodeAt(i);
  if (d) return null;
  try {
    const g = JSON.parse(new TextDecoder().decode(unb64(body))) as Grant;
    return typeof g.l === "string" && typeof g.v === "string" && g.exp > now ? g : null;
  } catch {
    return null;
  }
}
