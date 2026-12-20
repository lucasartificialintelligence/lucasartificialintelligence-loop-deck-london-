/**
 * Voice flows, end to end without a microphone (20 Dec). Each case plays back what a real phone recogniser returns
 * (lower case, no accents, numbers as digits, a stray "um", the wrong language, only an unfinished reading) through
 * listen() and then through the real checker the screen uses. If a change breaks the way spoken answers are heard
 * or judged, CI fails here before it ships.
 */
import { beforeEach, describe, expect, it } from "vitest";
import { installSpeech, type Step } from "./helpers/speech";
import { LESSON_01 } from "../content/lesson-01";
import { ES_01 } from "../content/spanish";
import { LESSONS } from "../content/classroom";
import { THEMES } from "../content/gcse";
import { scoreAttempt } from "../lib/score";
import { gradeEs } from "../lib/spanish";
import { voiceCommand, tierOf } from "../lib/drill";
import { isEcho } from "../lib/echo";
import { modelHits } from "../lib/talk";
import { matchFaq } from "../content/classroom";
import { roleOk } from "../lib/gcse";
import type { PromptSegment } from "../lib/types";
import type { EsPrompt } from "../lib/spanish";
import { missedBit } from "../lib/missed";

const enPrompt = (id: string) => LESSON_01.segments.find((s) => s.id === id) as PromptSegment;
const esPrompt = (id: string) => ES_01.segments.find((s) => s.id === id) as EsPrompt;

/** Hear one answer through listen() with a scripted recogniser. */
async function hear(script: Step[], lang = "en-GB", device: "android" | "iphone" = "android") {
  const { rounds } = installSpeech(script, device);
  const { listen } = await import("../lib/listen");
  const live: string[] = [];
  const h = await listen({ ms: 4000, signal: new AbortController().signal, lang, onWords: (w) => live.push(w) });
  return { h, rounds, live };
}

beforeEach(() => {
  // Each case starts with a clean device: no saved "words only" choice, no previous recogniser.
  delete (globalThis as Record<string, unknown>).window;
});

describe("listening itself", () => {
  it("waits through the thinking silence, then returns the words, in the course's language", async () => {
    const { h, rounds } = await hear([{ silence: true }, { text: "hola un cafe con leche por favor" }], "es-ES");
    expect(h.text).toBe("hola un cafe con leche por favor");
    expect(h.error).toBeNull();
    expect(rounds.every((r) => r.lang === "es-ES")).toBe(true);
    expect(rounds.every((r) => !r.continuous && r.interim)).toBe(true);
  });

  it("shows the words as they come, and keeps the phone's alternatives", async () => {
    const { h, live } = await hear([{ text: "ola un café con leche por favor", alts: ["hola un café con leche por favor"], interim: ["ola un", "ola un café con"] }], "es-ES");
    expect(live[0]).toBe("ola un");
    expect(h.alts).toContain("hola un café con leche por favor");
  });

  it("keeps an unfinished reading when the phone ends without a final one", async () => {
    const { h } = await hear([{ text: "", interim: ["puedo pagar con tarjeta"] }], "es-ES");
    expect(h.text).toBe("puedo pagar con tarjeta");
  });

  it("a refused mic stops at once with a reason in both languages", async () => {
    const { h, rounds } = await hear([{ error: "not-allowed" }]);
    expect(h.text).toBe("");
    expect(h.error).toBe("not-allowed");
    expect(rounds).toHaveLength(1);
    const { micReason } = await import("../lib/listen");
    expect(micReason("not-allowed", "en").length).toBeGreaterThan(20);
    expect(micReason("not-allowed", "es").length).toBeGreaterThan(20);
  });

  it("silence the whole way through says so (it doesn't pretend it heard something)", async () => {
    const { h } = await hear([{ silence: true }]);
    expect(h.text).toBe("");
    expect(h.voiced).toBe(0);
    expect(h.error).toBe("no-speech");
  });

  it("works the same on an iPhone", async () => {
    const { h } = await hear([{ text: "I want information" }], "en-GB", "iphone");
    expect(h.text).toBe("I want information");
  });
});

describe("English course: what the phone returns, judged by the lesson's scorer", () => {
  const judge = async (heard: string, id = "p02") => {
    const { h } = await hear([{ text: heard }]);
    return scoreAttempt({ lessonId: LESSON_01.id, prompt: enPrompt(id), heard: h.text, ms: 1800, pauses: 0, rhythm: null });
  };
  it("the right words in any case or punctuation are right", async () => {
    expect((await judge("I want information")).scores.accuracy).toBe(100);
    expect((await judge("i Want Information.")).scores.accuracy).toBe(100);
    expect((await judge("I want some information")).scores.accuracy).toBe(100);
  });
  it("a thinking sound before the answer doesn't count against it", async () => {
    expect((await judge("um I want information")).scores.accuracy).toBe(100);
  });
  it("a missing or wrong word costs something; answering in Spanish is not a pass", async () => {
    expect((await judge("I want formation")).scores.accuracy).toBeLessThan(100);
    expect(tierOf((await judge("quiero información")).scores.accuracy)).toBe("miss");
  });
});

describe("Spanish course: what the phone returns, judged by the lesson's scorer", () => {
  const grade = async (script: Step[], id = "p01") => {
    const { h } = await hear(script, "es-ES");
    return gradeEs(esPrompt(id), h.alts.length ? h.alts : [h.text]);
  };
  it("no accents and no capitals still count as right", async () => {
    expect(tierOf((await grade([{ text: "hola un cafe con leche por favor" }])).score)).toBe("clean");
    expect(tierOf((await grade([{ text: "soy ingles soy de londres" }], "p09")).score)).toBe("clean");
  });
  it("a better alternative reading rescues a misheard first word", async () => {
    expect(tierOf((await grade([{ text: "ola un café con leche por favor", alts: ["hola un café con leche por favor"] }])).score)).toBe("clean");
  });
  it("numbers come back as digits from the phone and still count", async () => {
    expect(tierOf((await grade([{ text: "tengo 28 años" }], "p07")).score)).toBe("clean");
  });
  it("half the sentence isn't a clean answer", async () => {
    expect(tierOf((await grade([{ text: "un café por favor" }])).score)).not.toBe("clean");
  });
});

describe("voice commands, echoes and the other speaking screens", () => {
  it("hears 'again' and 'slower' in both languages", () => {
    expect(voiceCommand("otra vez")).toBe("again");
    expect(voiceCommand("again please")).toBe("again");
    expect(voiceCommand("más despacio")).toBe("slower");
    expect(voiceCommand("slower")).toBe("slower");
  });
  it("knows the guide's English voice coming back is not the learner's Spanish", () => {
    expect(isEcho("this is where the station is", "This is where the station is", "¿Dónde está la estación?", "es")).toBe(true);
    expect(isEcho("dónde está la estación", "This is where the station is", "¿Dónde está la estación?", "es")).toBe(false);
  });
  it("classroom: a question asked out loud, without accents, finds its answer", async () => {
    const { h } = await hear([{ text: "se usa digame por telefono" }], "es-ES");
    expect(matchFaq(LESSONS.find((l) => l.id === "es_tu_usted")!, h.text)?.id).toBe("phone");
  });
  it("GCSE role-play: a spoken answer without accents and with digits still lands", async () => {
    const task = THEMES.find((t) => t.id === "travel")!.role.F.tasks[0]!;
    const { h } = await hear([{ text: "tengo una habitacion para 2 noches" }], "es-ES");
    expect(roleOk(task, h.text)).toBe(true);
  });
  it("karaoke / reading aloud: the words caught light up even without accents", async () => {
    const { h } = await hear([{ text: "estoy de vacaciones con gafas de sol" }], "es-ES");
    expect(modelHits("¡Estoy de vacaciones! Con gafas de sol", h.text).every((w) => w.hit)).toBe(true);
  });
  it("reading aloud: words the phone returns without their little marks still light up", async () => {
    const { h } = await hear([{ text: "donde esta la estacion" }], "es-ES");
    expect(modelHits("¿Dónde está la estación?", h.text).every((w) => w.hit)).toBe(true);
  });
});

describe("just this bit (20 Dec): retry only the words that didn't come out", () => {
  const W = (s: string, bad: number[] = [], near: number[] = []) => s.split(" ").map((word, i) => ({ word, status: bad.includes(i) ? ("missed" as const) : near.includes(i) ? ("near" as const) : ("ok" as const) }));
  it("one missed word comes with its neighbour; two close words come together", () => {
    expect(missedBit(W("voy a tomar un café cerca de la estación", [5]))).toBe("cerca de");
    expect(missedBit(W("voy a tomar un café cerca de la estación", [8]))).toBe("la estación");
    expect(missedBit(W("i want some information", [2, 3]))).toBe("some information");
  });
  it("nothing to do when it was right, or when too much went wrong", () => {
    expect(missedBit(W("i want information"))).toBeNull();
    expect(missedBit(W("voy a tomar un café cerca de la estación", [1, 4, 7]))).toBeNull();
  });
  it("end to end: one word didn't come out, and the bit to practise is exactly that part", async () => {
    // Asked "Can I pay by card?", said "cash": nearly right, one word off.
    const { h } = await hear([{ text: "puedo pagar con efectivo" }], "es-ES");
    const r = gradeEs(esPrompt("p04"), [h.text]);
    expect(tierOf(r.score)).not.toBe("clean");
    expect(r.score).toBeGreaterThanOrEqual(40);
    expect(missedBit(r.words)).toBe("con tarjeta");
  });
  it("a near-miss on one word in a long sentence is already clean: no extra step", async () => {
    const { h } = await hear([{ text: "voy a tomar un cafe serca de la estacion" }], "es-ES");
    expect(tierOf(gradeEs(esPrompt("p02"), [h.text]).score)).toBe("clean");
  });
  it("both lesson players use it, and the Spanish one doesn't save it as a score", () => {
    const { readFileSync } = require("node:fs") as typeof import("node:fs");
    expect(readFileSync("components/Player.tsx", "utf8")).toContain("missedBit(attempt.words)");
    const es = readFileSync("components/SpanishPlayer.tsx", "utf8");
    expect(es).toContain("missedBit(result.words)");
    expect(es.slice(es.indexOf("missedBit(result.words)"), es.indexOf("if (result) saveAttempt")).includes("saveAttempt")).toBe(false);
  });
});

describe("the wave line (20 Dec)", () => {
  it("on the words-only path the level rises when speech is heard and words arrive, and stays low otherwise", async () => {
    installSpeech([{ text: "fui al cine", interim: ["fui", "fui al", "fui al cine"], delay: 400, gap: 300 }], "android");
    const { onMic } = await import("../lib/audio");
    const levels: number[] = [];
    const off = onMic((l) => levels.push(l));
    const { listen } = await import("../lib/listen");
    const h = await listen({ ms: 4000, signal: new AbortController().signal, lang: "es-ES" });
    off();
    expect(h.text).toBe("fui al cine");
    const waiting = levels.slice(0, 3);
    expect(Math.max(...waiting)).toBeLessThan(0.05);
    expect(Math.max(...levels)).toBeGreaterThan(0.2);
  });
  it("an 'aborted' listen is explained truthfully, not blamed on another app", async () => {
    const { micReason } = await import("../lib/listen");
    expect(micReason("aborted", "en")).not.toMatch(/another app/i);
    expect(micReason("aborted", "en")).toMatch(/cut off/);
  });
  it("the role-play stops its own voice before listening, retries once after a cut-off, and shows the wave", () => {
    const { readFileSync } = require("node:fs") as typeof import("node:fs");
    const src = readFileSync("components/RolePlay.tsx", "utf8");
    expect(src).toContain("speechSynthesis?.cancel()");
    expect(src).toMatch(/h\?\.error === "aborted"/);
    expect(src).toContain("<MicWave");
  });
});
