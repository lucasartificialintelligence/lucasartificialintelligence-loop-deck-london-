import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { callerFor } from "../lib/callers";
import { echoTopic, echoLine, REPAIR, ECHO_TOPICS, echoWords } from "../lib/call-react";

describe("the call as a video call with a drawn caller (18 Dec)", () => {
  it("each scene always rings the same drawn person, named for the language of the call", () => {
    expect(callerFor("cafe-1", "es")).toEqual(callerFor("cafe-1", "es"));
    const es = new Set(Array.from({ length: 40 }, (_, i) => callerFor(`s${i}`, "es").name));
    const en = new Set(Array.from({ length: 40 }, (_, i) => callerFor(`s${i}`, "en").name));
    expect([...es].sort()).toEqual(["Dani", "Javi", "Lucía", "Marta"]);
    expect([...en].sort()).toEqual(["Ellie", "Priya", "Sam", "Tom"]);
  });
  it("is drawn and moved on the phone: no camera, no photo, nothing recorded", () => {
    const c = readFileSync("components/CallCharacter.tsx", "utf8");
    expect(c).not.toMatch(/getUserMedia|MediaRecorder|<video|<image|\.jpg|\.png/);
    expect(c).toContain("onVoice(");
    for (const s of ["listening", "help", "ok", "calling"]) expect(c).toContain(`"${s}"`);
    const f = readFileSync("components/CallFinale.tsx", "utf8");
    expect(f).toContain("<CallCharacter caller={caller} state={state} heard={heardNow} />");
    expect(f).toContain('className="call-you call-pip"');
    expect(f).toContain("No camera on either side");
  });
});

describe("a two-way call (18 Dec: 'it feels like a scripted bounce')", () => {
  it("the caller reacts to what you said, on both courses, with statements not questions", () => {
    expect(echoTopic("es", "Estaba en el metro, fatal")).toBe("transport");
    expect(echoTopic("es", "fui al cine con mi hermana")).toBe("film");
    expect(echoTopic("es", "Tuve que ir al médico")).toBe("doctor");
    expect(echoTopic("en", "I was stuck on the Tube")).toBe("transport");
    expect(echoTopic("en", "I'm absolutely knackered")).toBe("tired");
    expect(echoTopic("en", "yeah fine thanks")).toBeNull();
    // A word the caller just used doesn't count: no "Ah, work…" after "How was work?".
    expect(echoTopic("en", "work was fine", "How was work?")).toBeNull();
    for (const l of ["en", "es"] as const)
      for (const k of ECHO_TOPICS) {
        expect(echoWords(l, k).length).toBeGreaterThan(2);
        for (const i of [0, 1]) expect(echoLine(l, k, i)).not.toMatch(/\?/);
      }
    expect(REPAIR.es).toContain("¿Me oyes?");
    expect(REPAIR.en).toContain("cut out");
  });
  it("your turn shows what it heard, has Done and Type it, and a typed answer never counts as from memory", () => {
    const f = readFileSync("components/CallFinale.tsx", "utf8");
    expect(f).toContain("onWords: setHeardNow");
    expect(f).toContain("onClick={finishTurn}");
    expect(f).toContain("onClick={startTyping}");
    expect(f).toContain('res = go === 0 && !typedUsed.current ? "memory" : "helped"');
    expect(f).toContain("await say(REPAIR[play.lang], ts, 0.9)");
    expect(readFileSync("lib/listen.ts", "utf8")).toContain("o.onWords?.(interim)");
  });
  it("the caller nods once for something real, never a constant bob while listening", () => {
    const c = readFileSync("components/CallCharacter.tsx", "utf8");
    expect(c).not.toContain("Math.sin(t * 7)");
    expect(c).toContain("lv > 0.12");
    expect(c).toContain("nod1()");
  });
});

describe("the call on a laptop (18 Dec, the owner's Mac: 'Marta ignores me')", () => {
  it("the caller's own voice coming back is never scored, the end screen shows what was heard, and only the lines reached", async () => {
    const { isEcho } = await import("../lib/echo");
    expect(isEcho("qué te ha pasado hoy", "¡Vaya cara! ¿Qué te ha pasado hoy?", "Estaba en el metro cuando se paró", "es")).toBe(true);
    expect(isEcho("estaba en el metro", "¡Vaya cara! ¿Qué te ha pasado hoy?", "Estaba en el metro cuando se paró", "es")).toBe(false);
    const f = readFileSync("components/CallFinale.tsx", "utf8");
    expect(f).toContain("raw.filter((h) => !isEcho(h, spoken, tu.answers[0]!, play.lang))");
    expect(f).toContain("turns.slice(0, results.length).map(");
    expect(f).toContain("t.iHeard");
    expect(f).toContain("t.ended(results.length, turns.length)");
  });
});

describe("an early hang-up isn't a perfect call", () => {
  it("says only the count, and offers no street-speed rerun", async () => {
    const { callSummary } = await import("../lib/call");
    expect(callSummary(["memory"], "en", 3)).toBe("1 of 1 from memory.");
    expect(callSummary(["memory"], "es", 3)).toBe("1 de 1 de memoria.");
    expect(callSummary(["memory", "memory", "memory"], "en", 3)).toContain("perfect");
    expect(readFileSync("components/CallFinale.tsx", "utf8")).toContain("results.length === turns.length && results.every");
  });
});

describe("your own words on a call (18 Dec: it heard «Solo en la casa» and went straight to the script)", () => {
  it("the caller acknowledges first; a second go in your own words is accepted and shown next to the scene's way", async () => {
    const { ACK, ownWords } = await import("../lib/call-react");
    expect(ownWords("Solo en la casa")).toBe(true);
    expect(ownWords("eh")).toBe(false);
    for (const l of ["en", "es"] as const) for (const a of ACK[l]) expect(a).not.toMatch(/\?/);
    const f = readFileSync("components/CallFinale.tsx", "utf8");
    expect(f.indexOf("await say(react, ts, rate)")).toBeLessThan(f.lastIndexOf("await say(tu.answers[0]!, ts, 0.75)"));
    expect(f).toContain("setOwnBy(");
    expect(f).toContain("t.sceneWay");
  });
});
