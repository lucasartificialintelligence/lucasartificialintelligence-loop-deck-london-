/**
 * Teacher mode (19 Dec): class work without accounts or a server. The teacher picks calls and gets a link; pupils open
 * it, type only their number in the class, do the 1-minute calls, and send back a short result code. The teacher
 * pastes the codes into /tutor/work and sees a table by number. No names anywhere, nothing stored on a server: the
 * link carries the work, the code carries the results.
 */
import type { CallRecord } from "./call";

export type Work = { v: 1; /** the course: "en" London English, "es" Spanish */ c: "en" | "es"; /** hack ids of the calls */ s: string[]; /** a class label such as "9B" (never a pupil's name) */ l: string; /** set on (day number) */ t: number; /** cover lesson: minutes on the pupils' timer (19 Dec) */ m?: number };

export const MAX_CALLS = 8;
export const MAX_NUMBER = 60;
export const tidyLabel = (s: string) => s.replace(/[^\p{L}\p{N} ·\-/]/gu, "").trim().slice(0, 20);

const b64 = (s: string) => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64 = (s: string) => decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/"))));

export const today = () => Math.floor(Date.now() / 86_400_000);

export function encodeWork(w: Work): string {
  return b64(JSON.stringify({ v: 1, c: w.c, s: w.s.slice(0, MAX_CALLS), l: tidyLabel(w.l), t: w.t, ...(w.m ? { m: w.m } : {}) }));
}
export function decodeWork(code: string): Work | null {
  try {
    const w = JSON.parse(unb64(code)) as Work;
    if (w.v !== 1 || (w.c !== "en" && w.c !== "es") || !Array.isArray(w.s) || !w.s.length || w.s.length > MAX_CALLS || !w.s.every((x) => typeof x === "string" && /^[a-z0-9-]{1,40}$/i.test(x)) || typeof w.t !== "number") return null;
    const m = typeof w.m === "number" && w.m >= 5 && w.m <= 90 ? Math.round(w.m) : undefined;
    return { v: 1, c: w.c, s: w.s, l: tidyLabel(String(w.l ?? "")), t: w.t, ...(m ? { m } : {}) };
  } catch {
    return null;
  }
}

/** A short, stable id for a piece of work, so results match the right work. */
export function fnv(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193) >>> 0;
  return h >>> 0;
}
export const workId = (w: Work) => (fnv(encodeWork(w)) % 36 ** 4).toString(36).toUpperCase().padStart(4, "0");

/** One call's result for the code: done since the work was set, best lines from memory of lines. */
export type Item = { m: number; o: number } | null;
/** A piece of class work: a 1-minute call ("esh46") or a dictation of that scene ("d-esh46"). */
export const isDictation = (s: string) => s.startsWith("d-");
export const hackOf = (s: string) => (isDictation(s) ? s.slice(2) : s);
export function itemFrom(rec: CallRecord | null, w: Work): Item {
  if (!rec || Math.floor(Date.parse(rec.at) / 86_400_000) < w.t) return null;
  return { m: Math.max(0, Math.min(35, rec.memory)), o: Math.max(1, Math.min(35, rec.of)) };
}

const D = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
/**
 * The code a pupil sends: LD.<work id>.<number>.<results>.<check>, e.g. LD.K3X9.7.33-23-X.Q2. Each result is two
 * characters (from memory, of how many) or "X" (not done yet). The check catches typos, not determined cheats; this is
 * homework, not an exam.
 */
export function resultCode(w: Work, num: number, items: Item[]): string {
  const body = `LD.${workId(w)}.${num}.${items.map((x) => (x ? D[x.m]! + D[x.o]! : "X")).join("-")}`;
  const ck = fnv(body) % 1296;
  return `${body}.${D[Math.floor(ck / 36)]}${D[ck % 36]}`;
}

export type Parsed = { id: string; num: number; items: Item[] };
export function parseResult(code: string): Parsed | null {
  const m = code.trim().toUpperCase().match(/^LD\.([0-9A-Z]{4})\.(\d{1,2})\.((?:[0-9A-Z]{2}|X)(?:-(?:[0-9A-Z]{2}|X)){0,7})\.([0-9A-Z]{2})$/);
  if (!m) return null;
  const body = `LD.${m[1]}.${m[2]}.${m[3]}`;
  const ck = fnv(body) % 1296;
  if (m[4] !== `${D[Math.floor(ck / 36)]}${D[ck % 36]}`) return null;
  const num = Number(m[2]);
  if (num < 1 || num > MAX_NUMBER) return null;
  const items = m[3]!.split("-").map((x) => (x === "X" ? null : { m: D.indexOf(x[0]!), o: D.indexOf(x[1]!) }));
  return { id: m[1]!, num, items };
}

/** Why a pasted code couldn't be read (19 Dec, Gemini: "say which code failed and why"). */
export type Why = "cut" | "check" | "number";
export function whyBad(code: string): Why | null {
  const c = code.trim().toUpperCase();
  if (parseResult(c)) return null;
  const m = c.match(/^LD\.([0-9A-Z]{4})\.(\d{1,2})\.((?:[0-9A-Z]{2}|X)(?:-(?:[0-9A-Z]{2}|X)){0,7})\.([0-9A-Z]{2})$/);
  if (!m) return "cut";
  const n = Number(m[2]);
  return n < 1 || n > MAX_NUMBER ? "number" : "check";
}

/** Every LD.… code in pasted text (chat around them is ignored), read or with the reason it wasn't. */
export function readPasted(text: string): { good: Parsed[]; bad: { code: string; why: Why }[] } {
  const tokens = text.toUpperCase().match(/LD\.[0-9A-Z.\-]+/g) ?? [];
  const good: Parsed[] = [];
  const bad: { code: string; why: Why }[] = [];
  for (const raw of tokens) {
    const code = raw.replace(/[.\-]+$/, "");
    const p = parseResult(code);
    if (p) good.push(p);
    else bad.push({ code, why: whyBad(code) ?? "cut" });
  }
  return { good, bad };
}

/** Class numbers that haven't sent a code (needs the class size). */
export function missingNumbers(sent: number[], size: number): number[] {
  const have = new Set(sent);
  return Array.from({ length: Math.max(0, Math.min(MAX_NUMBER, size)) }, (_, i) => i + 1).filter((n) => !have.has(n));
}

/** "1–6, 8, 10–12": numbers as short ranges, for chasing who hasn't sent a code. */
export function ranges(ns: number[]): string {
  const out: string[] = [];
  for (let i = 0; i < ns.length; i++) {
    let j = i;
    while (j + 1 < ns.length && ns[j + 1] === ns[j]! + 1) j++;
    out.push(j > i ? `${ns[i]}–${ns[j]}` : `${ns[i]}`);
    i = j;
  }
  return out.join(", ");
}

/** The teacher's own record of the work they set, on their device only: the class label and size, never names. */
export const SET_KEY = "loopdeck.classwork.set";
export type SetWork = { id: string; code: string; w: Work; size?: number; archived?: boolean };
