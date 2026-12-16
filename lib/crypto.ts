/**
 * Optional passphrase protection, on the phone, with the browser's own cryptography (no library): backups encrypted
 * with AES-GCM under a key stretched from the passphrase (PBKDF2, 200,000 rounds, SHA-256), and the progress lock's PIN
 * kept only as a salted hash.
 */
const enc = new TextEncoder();
const dec = new TextDecoder();
const b64 = (b: ArrayBuffer | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(b instanceof Uint8Array ? b : new Uint8Array(b))));
const unb64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function keyFrom(pass: string, salt: Uint8Array): Promise<CryptoKey> {
  const base = await crypto.subtle.importKey("raw", enc.encode(pass), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt: salt as BufferSource, iterations: 200_000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}

export type Sealed = { sealed: 1; salt: string; iv: string; data: string };

export async function seal(text: string, pass: string): Promise<Sealed> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv as BufferSource }, await keyFrom(pass, salt), enc.encode(text));
  return { sealed: 1, salt: b64(salt), iv: b64(iv), data: b64(data) };
}

/** The text back, or null with the wrong passphrase. */
export async function unseal(s: Sealed, pass: string): Promise<string | null> {
  try {
    const out = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(s.iv) as BufferSource }, await keyFrom(pass, unb64(s.salt)), unb64(s.data) as BufferSource);
    return dec.decode(out);
  } catch {
    return null;
  }
}

export const isSealed = (x: unknown): x is Sealed => !!x && (x as Sealed).sealed === 1 && typeof (x as Sealed).data === "string";

/** A PIN as a salted SHA-256 hash ("salt:hash"). */
export async function hashPin(pin: string, salt = b64(crypto.getRandomValues(new Uint8Array(12)))): Promise<string> {
  const h = await crypto.subtle.digest("SHA-256", enc.encode(`${salt}:${pin}`));
  return `${salt}:${b64(h)}`;
}
export async function pinMatches(pin: string, stored: string): Promise<boolean> {
  const [salt] = stored.split(":");
  return (await hashPin(pin, salt)) === stored;
}
