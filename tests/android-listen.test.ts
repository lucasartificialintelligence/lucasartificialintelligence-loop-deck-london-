import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

/** A pretend Android recogniser: the first time it hears nothing (the learner is thinking), the second time the words. */
function fakeAndroid(script: ({ text: string } | { error: string })[]) {
  let n = 0;
  const starts: boolean[] = [];
  class Rec {
    lang = "";
    interimResults = true;
    continuous = true;
    maxAlternatives = 1;
    onresult: ((e: unknown) => void) | null = null;
    onerror: ((e: { error: string }) => void) | null = null;
    onend: (() => void) | null = null;
    start() {
      starts.push(this.continuous);
      const step = script[Math.min(n++, script.length - 1)]!;
      setTimeout(() => {
        if ("text" in step) this.onresult?.({ results: [[{ transcript: step.text, confidence: 0.9 }]] });
        else this.onerror?.({ error: step.error });
        this.onend?.();
      }, 20);
    }
    stop() {}
  }
  const g = globalThis as unknown as Record<string, unknown>;
  g.window = { webkitSpeechRecognition: Rec };
  Object.defineProperty(globalThis, "navigator", { value: { userAgent: "Mozilla/5.0 (Linux; Android 14; Pixel 8) Chrome/131 Mobile" }, configurable: true });
  return starts;
}

describe("listening on Android phones (17 Dec: 'it keeps saying I don't understand')", () => {
  it("gives the recogniser the mic alone, waits through the thinking silence, and returns the words", async () => {
    const starts = fakeAndroid([{ error: "no-speech" }, { text: "can I have a tea with milk please" }]);
    const { listen, speechOnly } = await import("../lib/listen");
    expect(speechOnly()).toBe(true);
    const h = await listen({ ms: 3000, signal: new AbortController().signal, lang: "en-GB" });
    expect(h.text).toBe("can I have a tea with milk please");
    expect(h.voiced).toBeGreaterThanOrEqual(10);
    expect(h.error).toBeNull();
    expect(starts).toEqual([false, false]);
  });

  it("stops at once if the mic is refused, and says so", async () => {
    fakeAndroid([{ error: "not-allowed" }]);
    const { listen } = await import("../lib/listen");
    const h = await listen({ ms: 3000, signal: new AbortController().signal });
    expect(h.text).toBe("");
    expect(h.voiced).toBe(0);
    expect(h.error).toBe("not-allowed");
  });

  it("keeps the screen on in every player, and doesn't tell Android users to lock the phone", () => {
    for (const f of ["components/Player.tsx", "components/AlphabetPlayer.tsx", "components/SpanishPlayer.tsx"]) expect(readFileSync(f, "utf8"), f).toContain("keepAwake(");
    expect(readFileSync("components/Player.tsx", "utf8")).toContain('android ? "Escuchando · deja la pantalla encendida"');
  });

  it("doesn't beep in a loop: a recogniser that keeps ending at once is restarted at most six times", async () => {
    const starts = fakeAndroid([{ error: "no-speech" }]);
    const { listen } = await import("../lib/listen");
    const h = await listen({ ms: 60000, signal: new AbortController().signal });
    expect(h.text).toBe("");
    expect(starts.length).toBeLessThanOrEqual(6);
  });

  it("doesn't start the mic at all when the learner has left the app", async () => {
    const starts = fakeAndroid([{ text: "hola" }]);
    Object.defineProperty(globalThis, "document", { value: { visibilityState: "hidden" }, configurable: true });
    const { listen } = await import("../lib/listen");
    const h = await listen({ ms: 3000, signal: new AbortController().signal });
    expect(starts.length).toBe(0);
    expect(h.error).toBe("hidden");
    delete (globalThis as Record<string, unknown>).document;
  });

  it("stops the lesson when you leave the app on Android (17 Dec: 'it keeps on beeping')", () => {
    expect(readFileSync("components/Player.tsx", "utf8")).toContain("keepAwake(() => pause())");
    for (const f of ["components/AlphabetPlayer.tsx", "components/SpanishPlayer.tsx"]) expect(readFileSync(f, "utf8"), f).toContain("keepAwake(() => stop())");
    expect(readFileSync("lib/awake.ts", "utf8")).toMatch(/else if \(onLeave && \/Android\/i/);
  });
});

describe("fairer scoring for sounds and letters (17 Dec: 'I'm an English speaker and I'm getting 10%')", () => {
  it("counts a word said twice or inside a short phrase, and scores near misses by the closest word", async () => {
    const { SOUNDS } = await import("../lib/sounds");
    const { letterScore } = await import("../lib/alphabet");
    const all = SOUNDS.es.flatMap((g) => g.letters);
    const mesa = all.find((l) => l.ch === "mesa")!;
    const amigos = all.find((l) => l.ch === "los amigos")!;
    expect(letterScore(mesa, ["mesa mesa mesa"], 0.8).score).toBeGreaterThanOrEqual(70);
    expect(letterScore(mesa, ["la mesa"], 0.8).score).toBeGreaterThanOrEqual(70);
    expect(letterScore(mesa, ["me sa"], 0.8).score).toBeGreaterThanOrEqual(70);
    expect(letterScore(amigos, ["los amigos"], 0.8).score).toBeGreaterThanOrEqual(70);
    expect(letterScore(amigos, ["amigos"], 0.8).score).toBeLessThan(70);
    // A near miss inside a phrase is "nearly", not the 10% floor.
    expect(letterScore(mesa, ["it was messa I think so"], 0.8).score).toBeGreaterThanOrEqual(30);
    // Something unrelated still scores low.
    expect(letterScore(mesa, ["television"], 0.8).score).toBeLessThan(30);
  });

  it("never lets Chrome's translator change the letters, and says why the phone heard nothing", async () => {
    const a = readFileSync("components/AlphabetPlayer.tsx", "utf8");
    expect(a).toContain('" word" : ""}`} lang={v.speak} translate="no"');
    expect(a).toContain('className="alpha-row" translate="no"');
    expect(a).toContain("micReason(r.error, v.ui)");
    const { micReason } = await import("../lib/listen");
    expect(micReason("no-speech", "en")).toContain("silence");
    expect(micReason("language-not-supported", "es")).toContain("Ajustes");
    expect(micReason("weird-thing", "en")).toContain("weird-thing");
  });
});

describe("the microphone on customers' phones (17 Dec: 'it is imperative that it is fixed')", () => {
  it("tries again when the phone briefly takes the mic back, instead of giving up", async () => {
    const starts = fakeAndroid([{ error: "aborted" }, { text: "hola buenos días" }]);
    const { listen } = await import("../lib/listen");
    const h = await listen({ ms: 5000, signal: new AbortController().signal, lang: "es-ES" });
    expect(h.text).toBe("hola buenos días");
    expect(starts.length).toBe(2);
  });

  it("quietens the app's own audio while listening, and brings it back", () => {
    const s = readFileSync("lib/listen.ts", "utf8");
    expect(s).toContain("const restore = await quietForMic();");
    expect(s).toMatch(/finally \{[\s\S]*restore\(\);/);
    expect(s).toContain("c!.suspend()");
    expect(readFileSync("components/Player.tsx", "utf8")).toContain("trackMedia(silence.current)");
  });

  it("switches a phone to words-only listening after two voice-but-no-words answers", () => {
    const s = readFileSync("lib/listen.ts", "utf8");
    expect(s).toMatch(/if \(n >= 2\) s\.setItem\(WORDS_ONLY, "1"\)/);
    expect(s).toContain('store()?.getItem(WORDS_ONLY) === "1"');
  });

  it("explains the lesson and offers a mic test before every player starts", () => {
    for (const f of ["components/Player.tsx", "components/SpanishPlayer.tsx", "components/AlphabetPlayer.tsx"]) expect(readFileSync(f, "utf8"), f).toContain("<MicCheck ");
    const m = readFileSync("components/MicCheck.tsx", "utf8");
    expect(m).toContain("micReason(state.reason, ui)");
    expect(m).not.toMatch(/no se envía a ningún sitio|nothing is sent/i);
  });
});

describe("honest about the voice (17 Dec)", () => {
  it("never claims the voice never leaves the phone, since the browser's speech service may process it on its servers", () => {
    for (const f of ["app/reto/page.tsx", "app/sound-check/page.tsx", "app/privacidad/page.tsx", "app/capsule/page.tsx", "components/SpanishPlayer.tsx", "components/Player.tsx", "components/MicCheck.tsx"]) {
      expect(readFileSync(f, "utf8"), f).not.toMatch(/no se envía a ningún|on this phone and never leaves|no sale de él|ningún servidor/);
    }
    expect(readFileSync("app/privacidad/page.tsx", "utf8")).toContain("reconocimiento de voz de tu navegador");
  });
});

