/**
 * One shared "say it and I'll check the words" helper (26 Dec, #13): the placement, the review queue, the weekly check
 * and "say one of your own" all use this, so the microphone behaves and is described the same way everywhere.
 * Only words are compared. Loop Deck keeps no recordings of your voice (the browser's speech recognition may send
 * the audio to its maker to turn it into words — see /privacidad).
 */
import { canRecognise, listen } from "@/lib/listen";
import { modelHits } from "@/lib/talk";

export type SayResult = { heard: string; hits: { word: string; hit: boolean }[]; share: number; ok: boolean; recognised: boolean };

/** How much of the model was said, 0–1, ignoring punctuation-only bits. */
export function score(model: string, heard: string, pass = 0.6): Omit<SayResult, "recognised"> {
  const hits = modelHits(model, heard).filter((h) => /[\p{L}\p{N}]/u.test(h.word));
  const share = hits.length ? hits.filter((h) => h.hit).length / hits.length : 0;
  return { heard, hits, share, ok: share >= pass };
}

export const micOk = () => canRecognise();
/** The recogniser's language for a course or interface language: the one place it is decided (#13). */
export const recLang = (lang: string) => (lang === "es" ? "es-ES" : "en-GB");

/** Listen once and score against the model. Falls back to an empty result if the browser can't hear. */
export async function sayCheck(model: string, course: "en" | "es", o: { signal: AbortSignal; ms?: number; onWords?: (w: string) => void; pass?: number }): Promise<SayResult> {
  if (!canRecognise()) return { ...score(model, "", o.pass), recognised: false };
  const h = await listen({ ms: o.ms ?? Math.min(12000, 3500 + model.split(/\s+/).length * 600), signal: o.signal, lang: recLang(course), expect: model.split(/\s+/).length, onWords: o.onWords });
  return { ...score(model, h.text, o.pass), recognised: h.recognised };
}

/** The same honest line about the microphone, in both interface languages (#45). */
export const MIC_NOTE = {
  en: "Only the words are checked. Loop Deck keeps no recordings of your voice; your browser's speech recognition may send the audio to its maker to turn it into words.",
  es: "Solo se comprueban las palabras. Loop Deck no guarda grabaciones de tu voz; el reconocimiento de voz del navegador puede enviar el audio a su fabricante para pasarlo a texto.",
};

/** Listen to whatever the learner says (for "say one of your own"). Empty text if the browser can't hear. */
export async function hearFree(course: "en" | "es", o: { signal: AbortSignal; ms?: number; onWords?: (w: string) => void }): Promise<string> {
  if (!canRecognise()) return "";
  const h = await listen({ ms: o.ms ?? 9000, signal: o.signal, lang: recLang(course), expect: 8, onWords: o.onWords });
  return (h.text || "").trim();
}

const fold = (s: string) => ` ${s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^\p{L}\p{N}'\s]/gu, " ").replace(/\s+/g, " ").trim()} `;

/** Did they use the pattern, in a line of their own? (#4) Keys are short phrases; any one is enough. */
export function ownLine(said: string, keys: string[], copies: string[] = []): { used: string | null; words: number; copied: boolean } {
  const f = fold(said);
  const used = keys.find((k) => f.includes(fold(k))) ?? null;
  const copied = copies.some((c) => fold(c).trim() === f.trim());
  return { used, words: f.trim() ? f.trim().split(" ").length : 0, copied };
}
