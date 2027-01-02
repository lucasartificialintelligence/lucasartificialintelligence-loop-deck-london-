/**
 * Voice and ears for a pilot language (2 Jan 2027: Italian, next to Portuguese). lib/audio speaks only English and
 * Spanish, so this picks the phone's own voice for the language if it has one, and listens with that language's
 * recogniser. Loop Deck keeps no recordings of your voice.
 */
import { listen } from "@/lib/listen";
import { score } from "@/lib/say-check";

export function pilotVoice(lang: string): SpeechSynthesisVoice | null {
  if (typeof speechSynthesis === "undefined") return null;
  const base = lang.slice(0, 2).toLowerCase();
  const vs = speechSynthesis.getVoices();
  return vs.find((v) => v.lang.replace("_", "-").toLowerCase() === lang.toLowerCase()) ?? vs.find((v) => v.lang.toLowerCase().startsWith(base)) ?? null;
}
export function speakIn(lang: string, text: string, signal: AbortSignal, rate = 0.85): Promise<void> {
  return new Promise((done) => {
    const voice = pilotVoice(lang);
    if (typeof speechSynthesis === "undefined" || !voice) return done();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = rate;
    u.onend = () => done();
    u.onerror = () => done();
    signal.addEventListener("abort", () => (speechSynthesis.cancel(), done()), { once: true });
    speechSynthesis.speak(u);
  });
}
export async function hearIn(lang: string, model: string, signal: AbortSignal) {
  const h = await listen({ ms: 3500 + model.split(/\s+/).length * 700, signal, lang, expect: model.split(/\s+/).length });
  return { heard: h.text, share: score(model, h.text).share };
}
