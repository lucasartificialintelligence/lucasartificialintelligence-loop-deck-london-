import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { UK_QUIZ, ES_QUIZ, MOCK, FACTS, TALK } from "../content/citizenship";
import { mark, pickTest } from "../lib/quiz";
import { checkTalk } from "../lib/talk";

describe("citizenship practice (19 Dec)", () => {
  it("question banks: valid answers, the test's option shapes (UK 4 or true/false, CCSE 3 or true/false), no repeats", () => {
    for (const [bank, sizes] of [[UK_QUIZ, [2, 4]], [ES_QUIZ, [2, 3]]] as const) {
      expect(new Set(bank.map((q) => q.q)).size).toBe(bank.length);
      for (const q of bank) {
        expect(sizes as readonly number[], q.q).toContain(q.o.length);
        expect(q.a, q.q).toBeGreaterThanOrEqual(0);
        expect(q.a, q.q).toBeLessThan(q.o.length);
        expect(new Set(q.o).size, q.q).toBe(q.o.length);
        expect(q.qx.length && q.why.length && q.topic.length, q.q).toBeTruthy();
      }
    }
  });
  it("the practice test is the official length and pass mark (GOV.UK 24/45/75%; Cervantes 25/45/15), with enough questions", () => {
    expect(MOCK.en).toEqual({ n: 24, mins: 45, pass: 18 });
    expect(MOCK.es).toEqual({ n: 25, mins: 45, pass: 15 });
    expect(UK_QUIZ.length).toBeGreaterThanOrEqual(30);
    expect(ES_QUIZ.length).toBeGreaterThanOrEqual(30);
  });
  it("picks distinct questions and marks them, listing topics to go over", () => {
    const p = pickTest(UK_QUIZ, 24, 42);
    expect(new Set(p).size).toBe(24);
    expect(pickTest(UK_QUIZ, 24, 42)).toEqual(p);
    const all = Object.fromEntries(p.map((i) => [i, UK_QUIZ[i]!.a]));
    expect(mark(UK_QUIZ, p, all, 18)).toMatchObject({ right: 24, of: 24, passed: true, review: [] });
    const none = mark(UK_QUIZ, p, {}, 18);
    expect(none.right).toBe(0);
    expect(none.passed).toBe(false);
    expect(none.review.length).toBeGreaterThan(0);
  });
  it("speaking checks: kept going, why, when, joined, in both languages", () => {
    expect(checkTalk("I usually go to the park because my kids love it and it's near", "en", 10)).toMatchObject({ enough: true, why: true, when: true, join: true });
    expect(checkTalk("London", "en", 20)).toMatchObject({ enough: false, why: false, when: false, join: false });
    expect(checkTalk("El fin de semana pasado fui a Granada porque quería ver la Alhambra y comer tapas", "es", 15)).toMatchObject({ enough: true, why: true, when: true, join: true });
  });
  it("speaking topics: three questions each, one model answer each", () => {
    for (const c of ["en", "es"] as const) for (const tp of TALK[c].topics) expect(tp.one.length, tp.id).toBe(tp.asks.length);
  });
  it("honest: official sources only, no prices, not legal advice, no grammar words for learners, nothing sent", () => {
    for (const c of ["en", "es"] as const) for (const f of FACTS[c]) for (const s of f.sources) expect(s.href).toMatch(/^https:\/\/(www\.gov\.uk|agenda\.cervantes\.es|examenes\.cervantes\.es)\//);
    const files = ["content/citizenship.ts", "components/CivicsQuiz.tsx", "components/ExamTalk.tsx", "app/citizenship/page.tsx"].map((f) => readFileSync(f, "utf8")).join("\n");
    expect(files).not.toMatch(/£\s?\d|€\s?\d|\d+\s?(€|euros)\b|price_|pass_grant|Stripe/i);
    expect(files).not.toMatch(/fetch\(|MediaRecorder|keepAudio/);
    const page = readFileSync("app/citizenship/page.tsx", "utf8");
    expect(page).toContain("not legal advice");
    expect(page).toContain("no asesoramiento legal");
    const talk = readFileSync("components/ExamTalk.tsx", "utf8");
    expect(talk).not.toMatch(/\b(verb|tense|grammar|pretérito|gramática|past simple|conjugat)/i);
    expect(readFileSync("content/citizenship.ts", "utf8")).toContain("none is copied from an official");
  });
});

describe("asking the examiner to repeat (19 Dec)", () => {
  it("hears a clear request, not an answer that starts with the same words", async () => {
    const { repeatAsk } = await import("../lib/talk");
    for (const x of ["Perdón, ¿puede repetir?", "¿Puede repetir, por favor?", "más despacio por favor", "Sorry, could you say that again?", "Could you repeat the question?", "pardon"]) expect(repeatAsk(x), x).toBe(true);
    for (const x of ["Fui otra vez a Granada", "What I like is the park", "soy de Manchester y trabajo en una oficina"]) expect(repeatAsk(x), x).toBe(false);
    expect(readFileSync("components/ExamTalk.tsx", "utf8")).toContain("repeatAsk(w) && d.abort()");
  });
});

describe("speaking practice, made interactive (19 Dec)", () => {
  it("marks the model answer's words you said, ignoring accents and capitals", async () => {
    const { modelHits } = await import("../lib/talk");
    const hits = modelHits("Soy de Leeds y trabajo en un hospital.", "soy de leeds y trabajo en una tienda");
    expect(hits.filter((h) => h.hit).map((h) => h.word)).toEqual(["Soy", "de", "Leeds", "y", "trabajo", "en"]);
    expect(modelHits("Normalmente me levanto a las siete.", "normalmente")[0]!.hit).toBe(true);
  });
  it("has a mic you can see, a typed answer, a follow-up and say-it-after-me", async () => {
    const { readFileSync } = await import("node:fs");
    const src = readFileSync("components/ExamTalk.tsx", "utf8");
    for (const s of ["<MicWave", "answerNow", "sendTyped", "FOLLOW", "shadow", "micReason"]) expect(src).toContain(s);
  });
});
