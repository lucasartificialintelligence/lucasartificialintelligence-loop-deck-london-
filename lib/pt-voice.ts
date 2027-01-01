/**
 * The Portuguese pilot's own voice and ears (1 Jan, the ninth set #25): lib/audio speaks only English and Spanish, so
 * this picks a Portugal Portuguese device voice if the phone has one (a Brazilian one otherwise, said plainly), and
 * listens with the pt-PT recogniser. Loop Deck keeps no recordings of your voice.
 */
import { listen } from "@/lib/listen";
import { score } from "@/lib/say-check";

export function ptVoice(): { voice: SpeechSynthesisVoice | null; kind: "pt-PT" | "pt-BR" | "none" } {
  if (typeof speechSynthesis === "undefined") return { voice: null, kind: "none" };
  const vs = speechSynthesis.getVoices();
  const pt = vs.find((v) => /^pt[-_]PT/i.test(v.lang));
  if (pt) return { voice: pt, kind: "pt-PT" };
  const br = vs.find((v) => /^pt/i.test(v.lang));
  return br ? { voice: br, kind: "pt-BR" } : { voice: null, kind: "none" };
}

export function speakPt(text: string, signal: AbortSignal, rate = 0.85): Promise<void> {
  return new Promise((done) => {
    const { voice } = ptVoice();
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

export async function hearPt(model: string, signal: AbortSignal) {
  const h = await listen({ ms: 3500 + model.split(/\s+/).length * 700, signal, lang: "pt-PT", expect: model.split(/\s+/).length });
  const r = score(model, h.text);
  return { heard: h.text, share: r.share, recognised: h.recognised };
}
