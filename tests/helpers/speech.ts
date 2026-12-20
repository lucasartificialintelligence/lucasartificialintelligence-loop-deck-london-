/**
 * A stand-in for the phone's speech recogniser, for tests (20 Dec, "deterministic speech-stub test harness").
 * It plays back a script of what a real recogniser does, one listening round at a time:
 *   { text }      the words, as a final result (with optional alternatives, confidence and interim words first)
 *   { silence }   nothing heard this round (the recogniser's "no-speech": the learner is thinking)
 *   { error }     a failure such as "not-allowed" (mic refused) or "network"
 * Every round is recorded (language, continuous or not) so a test can check how listen() drove it.
 * No audio anywhere: it's words only, like the phone path itself.
 */
export type Step =
  | { text: string; alts?: string[]; confidence?: number; interim?: string[]; delay?: number; gap?: number }
  | { silence: true; delay?: number }
  | { error: string; delay?: number };

export type Round = { lang: string; continuous: boolean; interim: boolean };

const UA = {
  android: "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/131 Mobile Safari/537.36",
  iphone: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 Version/18.1 Mobile/15E148 Safari/604.1",
};

export function installSpeech(script: Step[], device: keyof typeof UA = "android"): { rounds: Round[] } {
  let n = 0;
  const rounds: Round[] = [];
  class Rec {
    lang = "";
    interimResults = false;
    continuous = true;
    maxAlternatives = 1;
    onresult: ((e: unknown) => void) | null = null;
    onerror: ((e: { error: string }) => void) | null = null;
    onend: (() => void) | null = null;
    onspeechstart: (() => void) | null = null;
    private ended = false;
    start() {
      rounds.push({ lang: this.lang, continuous: this.continuous, interim: this.interimResults });
      const step = script[Math.min(n++, script.length - 1)]!;
      const delay = step.delay ?? 15;
      setTimeout(() => {
        if (this.ended) return;
        if ("text" in step) {
          this.onspeechstart?.();
          // Words appearing as you speak (spaced `gap` ms apart, like a real voice), then the final reading.
          const interim = step.interim ?? [];
          const finish = () => {
            if (this.ended) return;
            const readings = [step.text, ...(step.alts ?? [])].map((t, i) => ({ transcript: t, confidence: i ? 0.4 : (step.confidence ?? 0.9) }));
            this.onresult?.({ results: [Object.assign(readings, { isFinal: true })] });
            this.end();
          };
          if (!step.gap) {
            for (const w of interim) this.onresult?.({ results: [Object.assign([{ transcript: w, confidence: 0 }], { isFinal: false })] });
            return finish();
          }
          interim.forEach((w, i) => setTimeout(() => !this.ended && this.onresult?.({ results: [Object.assign([{ transcript: w, confidence: 0 }], { isFinal: false })] }), i * step.gap!));
          setTimeout(finish, interim.length * step.gap);
          return;
        } else if ("error" in step) this.onerror?.({ error: step.error });
        else this.onerror?.({ error: "no-speech" });
        this.end();
      }, delay);
    }
    stop() {
      this.end();
    }
    abort() {
      this.end();
    }
    private end() {
      if (this.ended) return;
      this.ended = true;
      this.onend?.();
    }
  }
  const g = globalThis as unknown as Record<string, unknown>;
  g.window = { webkitSpeechRecognition: Rec, SpeechRecognition: Rec };
  Object.defineProperty(globalThis, "navigator", { value: { userAgent: UA[device], maxTouchPoints: 5 }, configurable: true });
  Object.defineProperty(globalThis, "document", { value: { visibilityState: "visible", addEventListener() {}, removeEventListener() {} }, configurable: true });
  return { rounds };
}
