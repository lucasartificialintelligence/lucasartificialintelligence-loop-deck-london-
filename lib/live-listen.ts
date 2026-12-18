/**
 * Listening for a long answer (18 Dec), the way that works on Safari: one utterance at a time, back to back, each
 * round restarted the moment the phone stops (Safari's continuous mode caught 4 words in a minute on the owner's
 * Mac). Unfinished readings are kept, so nothing said is lost. Nothing is recorded.
 */
import { canRecognise, releaseMic } from "./listen";

type Alt = { transcript: string };
type SR = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<Alt>> }) => void) | null;
  onerror: ((e: { error?: string }) => void) | null;
  onend: (() => void) | null;
  onspeechstart: (() => void) | null;
  onspeechend: (() => void) | null;
};

export type LiveState = "on" | "hearing" | "denied" | "off";

// Leaving the page (Back, closing the tab, the phone locking) silences the voice at once (18 Dec, polish pass).
if (typeof window !== "undefined") window.addEventListener("pagehide", () => typeof speechSynthesis !== "undefined" && speechSynthesis.cancel());
export type Live = { finish(): Promise<string>; cancel(): void; usable: boolean };

export function liveListen(o: { lang: string; onText: (text: string) => void; onState: (s: LiveState) => void }): Live {
  const R = (typeof window !== "undefined" && ((window as unknown as { SpeechRecognition?: new () => SR }).SpeechRecognition || (window as unknown as { webkitSpeechRecognition?: new () => SR }).webkitSpeechRecognition)) as (new () => SR) | undefined;
  const usable = !!R && canRecognise();
  let over = false;
  let kept = "";
  let round = "";
  let rounds = 0;
  let live: SR | null = null;
  let endWait: (() => void) | null = null;
  let paused = false;
  const show = () => o.onText(`${kept} ${round}`.trim());
  const go = () => {
    if (over || paused || !R || rounds++ > 80) return;
    const rec = new R();
    live = rec;
    rec.lang = o.lang;
    rec.continuous = false;
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    rec.onspeechstart = () => o.onState("hearing");
    rec.onspeechend = () => o.onState("on");
    rec.onresult = (e) => {
      const said = Array.from(e.results)
        .map((r) => r[0]?.transcript ?? "")
        .join(" ")
        .replace(/\s+/g, " ")
        .trim();
      if (said && said !== round) {
        round = said;
        show();
      }
    };
    rec.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed" || e.error === "audio-capture") {
        rounds = 999;
        o.onState("denied");
      }
    };
    rec.onend = () => {
      if (round) kept = `${kept} ${round}`.trim();
      round = "";
      show();
      if (live === rec) live = null;
      if (over) return endWait?.();
      if (!paused && rounds < 80) setTimeout(go, 120);
    };
    try {
      rec.start();
      o.onState("on");
    } catch {
      setTimeout(go, 400);
    }
  };
  // Switching away mid-answer: pause listening (the phone can't hear a hidden page, and every restart would beep), and
  // pick up again when the page is back. What was said so far is kept; the clock carries on.
  const onHide = () => {
    if (document.visibilityState === "hidden") {
      if (paused || rounds >= 999) return;
      paused = true;
      try {
        live?.abort();
      } catch {
        /* already stopped */
      }
      o.onState("off");
    } else if (paused && !over) {
      paused = false;
      rounds = 0;
      go();
    }
  };
  const unhook = () => {
    if (typeof document !== "undefined") {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", onHide);
    }
  };
  if (usable) {
    releaseMic();
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", onHide);
    go();
  } else o.onState("off");
  return {
    usable,
    /** Stop, wait for the last words to land, and return everything heard. */
    async finish() {
      unhook();
      if (!over) {
        over = true;
        if (live) {
          await new Promise<void>((res) => {
            endWait = res;
            setTimeout(res, 1200);
            try {
              live!.stop();
            } catch {
              res();
            }
          });
        }
        if (round) kept = `${kept} ${round}`.trim();
        round = "";
      }
      o.onState("off");
      return kept.trim();
    },
    cancel() {
      unhook();
      over = true;
      try {
        live?.abort();
      } catch {
        /* already stopped */
      }
    },
  };
}
