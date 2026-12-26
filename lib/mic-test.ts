/**
 * The first-visit mic test (19 Dec, the owner: "make the mic reliable before anyone pays"). Ten seconds: say a short
 * line; if this device's usual way of listening hears no words, try the other way (words-only) and keep whichever
 * works. The result is remembered on this device (loopdeck.mictest), with whether you use earphones. Nothing heard is
 * kept: only "it worked", the way that worked, and the phone's reason if it didn't.
 */
import { canRecognise, inAppBrowser, listen, releaseMic, audioSession, setWordsOnly, speechOnly, wordsOnlyByDefault } from "./listen";

export const MICTEST_KEY = "loopdeck.mictest";
export type MicTest = { at: string; ok: boolean; path: "meter" | "words" | "none"; reason?: string; earphones?: boolean; /** 26 Dec (late): how noisy it was when tested. */ noise?: "quiet" | "busy" | "loud" };

export function loadMicTest(): MicTest | null {
  try {
    const v = localStorage.getItem(MICTEST_KEY);
    return v ? (JSON.parse(v) as MicTest) : null;
  } catch {
    return null;
  }
}
export function saveMicTest(t: MicTest): void {
  try {
    localStorage.setItem(MICTEST_KEY, JSON.stringify(t));
  } catch {
    /* private mode: the test still helped for this visit */
  }
}
export function noteEarphones(on: boolean): void {
  const t = loadMicTest();
  if (t) saveMicTest({ ...t, earphones: on });
}

/** The line to say, in the language you're learning. */
export const TEST_LINE: Record<"en" | "es", string> = { en: "Hello, good morning", es: "Hola, buenos días" };

/** Is there something the test still needs to do on this device? (Never tested, or the last test failed.) */
export const needsMicTest = () => canRecognise() && !inAppBrowser() && !loadMicTest()?.ok;

/**
 * Run it. `lang` is the language you're learning (es-ES / en-GB). `onStage("retry")` tells the page to ask you to say
 * it once more, the other way. Returns what to remember.
 */
export async function runMicTest(lang: string, signal: AbortSignal, onWords: (s: string) => void, onStage: (s: "first" | "retry") => void): Promise<MicTest & { heard: string }> {
  const at = new Date().toISOString();
  if (inAppBrowser()) return { at, ok: false, path: "none", reason: "in-app", heard: "" };
  if (!canRecognise()) return { at, ok: false, path: "none", reason: "no-recognition", heard: "" };
  const once = async () => {
    audioSession("play-and-record");
    try {
      const h = await listen({ ms: 6000, signal, lang, onWords });
      return { text: (h.text || "").trim(), error: h.error || "" };
    } catch (e) {
      return { text: "", error: (e as Error).name === "NotAllowedError" ? "not-allowed" : (e as Error).name || "error" };
    } finally {
      releaseMic();
      audioSession("playback");
    }
  };
  onStage("first");
  const usedWords = speechOnly();
  const a = await once();
  if (a.text) return { at, ok: true, path: usedWords ? "words" : "meter", heard: a.text };
  if (a.error === "not-allowed" || a.error === "service-not-allowed" || signal.aborted) return { at, ok: false, path: "none", reason: a.error || "aborted", heard: "" };
  // Heard no words the usual way: try words-only (as on phones), and keep it if that works.
  if (!usedWords) {
    setWordsOnly(true);
    onStage("retry");
    const b = await once();
    if (b.text) return { at, ok: true, path: "words", heard: b.text };
    if (!wordsOnlyByDefault()) setWordsOnly(false);
    return { at, ok: false, path: "none", reason: b.error || a.error || "no-speech", heard: "" };
  }
  return { at, ok: false, path: "none", reason: a.error || "no-speech", heard: "" };
}
