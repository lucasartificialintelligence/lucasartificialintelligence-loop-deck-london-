import { describe, expect, it } from "vitest";

/**
 * Phones (18 Dec, "too many people complaining the microphone isn't picking up their voices"): a fake recogniser that
 * behaves like Android Chrome, to check the words-only listener keeps what was said.
 */
type Res = { transcript: string; isFinal: boolean }[];
function fakePhone(script: Res[][]) {
  let round = 0;
  class FakeRec {
    lang = "";
    interimResults = false;
    continuous = false;
    maxAlternatives = 1;
    onresult: ((e: unknown) => void) | null = null;
    onend: (() => void) | null = null;
    onerror: ((e: { error?: string }) => void) | null = null;
    onspeechstart: (() => void) | null = null;
    stopped = false;
    start() {
      const events = script[round++] ?? [];
      setTimeout(() => {
        for (const ev of events) {
          if (ev.length) this.onspeechstart?.();
          const results = ev.map((r) => Object.assign([{ transcript: r.transcript, confidence: 0.9 }], { isFinal: r.isFinal }));
          this.onresult?.({ results });
        }
        if (!events.length) this.onerror?.({ error: "no-speech" });
        this.onend?.();
      }, 20);
    }
    stop() {
      this.stopped = true;
    }
  }
  const g = globalThis as unknown as Record<string, unknown>;
  g.window = { webkitSpeechRecognition: FakeRec };
  Object.defineProperty(globalThis, "navigator", { value: { userAgent: "Mozilla/5.0 (Linux; Android 14) Chrome/120 Mobile", maxTouchPoints: 5 }, configurable: true });
  return () => round;
}

describe("listening on phones (18 Dec)", () => {
  it("keeps the rest of the answer when a pause mid-sentence ends the recogniser", async () => {
    const rounds = fakePhone([[[{ transcript: "lo siento", isFinal: true }]], [[{ transcript: "pero el sábado no puedo", isFinal: true }]]]);
    const { listen } = await import("../lib/listen");
    const h = await listen({ ms: 8000, signal: new AbortController().signal, lang: "es-ES", expect: 7 });
    expect(h.text).toBe("lo siento pero el sábado no puedo");
    expect(rounds()).toBe(2);
  });
  it("keeps an unfinished reading when the phone ends without a final one", async () => {
    fakePhone([[[{ transcript: "quiero el pollo", isFinal: false }]]]);
    const { listen } = await import("../lib/listen");
    const h = await listen({ ms: 4000, signal: new AbortController().signal, lang: "es-ES" });
    expect(h.text).toBe("quiero el pollo");
  });
  it("doesn't keep someone waiting when a short answer was complete", async () => {
    fakePhone([[[{ transcript: "vale", isFinal: true }]], []]);
    const { listen } = await import("../lib/listen");
    const t0 = Date.now();
    const h = await listen({ ms: 8000, signal: new AbortController().signal, lang: "es-ES", expect: 3 });
    expect(h.text).toBe("vale");
    expect(h.error).toBeNull();
    expect(Date.now() - t0).toBeLessThan(3000);
  });
  it("still waits through thinking time (silence) before the answer comes", async () => {
    fakePhone([[], [], [[{ transcript: "can I have the bill please", isFinal: true }]]]);
    const { listen } = await import("../lib/listen");
    const h = await listen({ ms: 8000, signal: new AbortController().signal, lang: "en-GB", expect: 6 });
    expect(h.text).toBe("can I have the bill please");
  });
});

describe("forgiving matches (18 Dec)", () => {
  it("a dropped tiny word or one letter off still passes", async () => {
    const { spokenMatch } = await import("../lib/wordbank");
    expect(spokenMatch("lo siento pero sábado no puedo", "Lo siento, pero el sábado no puedo")).toBeGreaterThanOrEqual(0.9);
    expect(spokenMatch("vale ahora llamó", "Vale, ahora llamo")).toBeGreaterThanOrEqual(0.9);
    expect(spokenMatch("can I get the bill", "Can I get the bill?")).toBe(1);
    expect(spokenMatch("hello there", "Lo siento, pero el sábado no puedo")).toBeLessThan(0.3);
  });
});

describe("inside Instagram or WhatsApp (18 Dec)", () => {
  it("every page warns that the mic won't work and says how to open the real browser", async () => {
    const { readFileSync } = await import("node:fs");
    const h = readFileSync("components/SiteHeader.tsx", "utf8");
    expect(h).toContain("inAppBrowser()");
    expect(h).toContain("Open in browser");
    expect(h).toContain("Abrir en el navegador");
  });
});

describe("the app hearing itself (18 Dec, Mac screenshot: «This is where»)", () => {
  it("treats the app's own last line as an echo, never as your answer", async () => {
    const { isEcho } = await import("../lib/echo");
    // The screenshot: expecting Spanish, the recogniser turned the English guide's echo into «This is where».
    expect(isEcho("this is where", "The thing is, I don't have time.", "Es que no tengo tiempo", "es")).toBe(true);
    expect(isEcho("no sé", "Well, I don't know.", "Bueno, no sé", "es")).toBe(false);
    expect(isEcho("the thing is I don't have time", "The thing is, I don't have time.", "Es que no tengo tiempo")).toBe(true);
    expect(isEcho("es que no tengo tiempo", "The thing is, I don't have time.", "Es que no tengo tiempo")).toBe(false);
    expect(isEcho("pues depende", "Well, it depends.", "Pues depende")).toBe(false);
  });
  it("never opens the mic while the device voice is still speaking, and the Spanish course waits for you on a computer", async () => {
    const { readFileSync } = await import("node:fs");
    const l = readFileSync("lib/listen.ts", "utf8");
    expect(l).toContain("speechSynthesis.speaking");
    expect(l).toContain("setTimeout(r, 450)");
    const p = readFileSync("components/SpanishPlayer.tsx", "utf8");
    expect(p).toContain('isMobile() ? "free" : "step"');
    expect(p).toContain("waitForYou(c.signal)");
    expect(p).toContain("🎙️ Your turn: speak now");
    expect(p).toContain('isEcho(heard.text, lastSaid.current, p.answers[0]!, "es")');
    // A blocked mic no longer ends the lesson silently: it says so and switches to grading yourself.
    expect(p).toContain("micDead.current = true");
    expect(p).toContain("return turn(p, signal, wrap)");
  });
});

describe("the English course matches (18 Dec)", () => {
  it("has the same one-tap step-by-step switch and the same echo filter, the other way round", async () => {
    const { isEcho } = await import("../lib/echo");
    expect(isEcho("es que no tengo tiempo", "Es que no tengo tiempo.", "The thing is I don't have time", "en")).toBe(true);
    expect(isEcho("the thing is I don't have time", "Es que no tengo tiempo.", "The thing is I don't have time", "en")).toBe(false);
    const { readFileSync } = await import("node:fs");
    const p = readFileSync("components/Player.tsx", "utf8");
    expect(p).toContain("update({ stepMode: true })");
    expect(p).toContain('isEcho(said, lastSpoken.current, p.answers[0]?.text ?? "", "en")');
  });
});

describe("first visit, a way out, a cleaner top bar (18 Dec, the owner's screenshot)", () => {
  it("asks for the mic on Start, re-listens when the first answer was lost to the permission question, and always shows Exit", async () => {
    const { readFileSync } = await import("node:fs");
    const r = readFileSync("components/RolePlay.tsx", "utf8");
    expect(r).toContain("if (i === 0) void primeMic();");
    expect(r).toContain("!warmed.current && !h?.text.trim()");
    expect(r).toContain('className="rp-exit"');
    for (const f of ["components/CallFinale.tsx", "components/SpanishPlayer.tsx"]) expect(readFileSync(f, "utf8"), f).toContain("void primeMic();");
    const h = readFileSync("components/SiteHeader.tsx", "utf8");
    expect(h.match(/className="navmore"/g)?.length).toBe(2);
  });
});

describe("the right menu for the course you're in (18 Dec)", () => {
  it("Spanish scenes, calls, maps and ?c=es pages show the Spanish course's menu", async () => {
    const { spanishTrack } = await import("../lib/track");
    expect(spanishTrack("/roleplay/scene-esh53", null)).toBe(true);
    expect(spanishTrack("/roleplay/dinner-es", null)).toBe(true);
    expect(spanishTrack("/llamada/esh41", null)).toBe(true);
    expect(spanishTrack("/escenas", null, "es")).toBe(true);
    expect(spanishTrack("/roleplay/scene-enh44", null)).toBe(false);
    expect(spanishTrack("/llamada/enh50", null)).toBe(false);
    expect(spanishTrack("/", null)).toBe(false);
  });
});
