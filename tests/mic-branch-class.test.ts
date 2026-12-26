import { allCss } from "./css-all";
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { EXTENSIONS } from "../content/roleplays";
import { BRANCHES } from "../content/branches";
import { reactionFor } from "../lib/branch";
import { classLink, decodeWork, encodeWork, itemFrom, parseResult, resultCode, tidyLabel, workId, type Work } from "../lib/class-work";

describe("the 10-second mic test (19 Dec)", () => {
  it("tries this device's way of listening, switches to words-only when that hears nothing, and remembers what worked", () => {
    const m = readFileSync("lib/mic-test.ts", "utf8");
    expect(m).toContain("setWordsOnly(true)");
    expect(m).toContain('onStage("retry")');
    expect(m).toContain('MICTEST_KEY = "loopdeck.mictest"');
    expect(m).toContain("if (!wordsOnlyByDefault()) setWordsOnly(false)");
    // Nothing heard is kept: only whether it worked, the way that worked and the phone's reason.
    expect(m).toContain('saveMicTest(t: MicTest)');
    expect(readFileSync("components/MicTest.tsx", "utf8")).toContain("saveMicTest({ at: r.at, ok: r.ok, path: r.path, reason: r.reason, ...(n ? { noise: n.level } : {}) })");
    expect(readFileSync("lib/listen.ts", "utf8")).toContain("export function setWordsOnly(on: boolean)");
  });
  it("appears before the call, the hot seat and the path, and on the sound check, in both courses", () => {
    expect(readFileSync("components/CallFinale.tsx", "utf8")).toContain('<MicTest first ui={ui} learn={play.lang} />');
    expect(readFileSync("components/HotSeat.tsx", "utf8")).toContain("<MicTest first");
    expect(readFileSync("app/start/page.tsx", "utf8")).toContain("<MicTest first");
    expect(readFileSync("app/sound-check/page.tsx", "utf8")).toContain('<MicTest ui="es" learn="en" />');
  });
});

describe("branching scenes (19 Dec)", () => {
  const byId = new Map(EXTENSIONS.map((r) => [r.id, r]));
  it("every branch belongs to a real scene, with one reaction per answer of each turn", () => {
    expect(Object.keys(BRANCHES).length).toBeGreaterThanOrEqual(26);
    for (const [id, turns] of Object.entries(BRANCHES)) {
      const r = byId.get(id);
      expect(r, id).toBeTruthy();
      expect(turns.length, id).toBeLessThanOrEqual(r!.turns.length);
      turns.forEach((reacts, i) => expect(reacts.length, `${id} turn ${i}`).toBe(r!.turns[i]!.answers.length));
    }
    for (const id of ["scene-esh46", "scene-enh52", "scene-esh1", "scene-enh26"]) expect(BRANCHES[id], id).toBeTruthy();
  });
  it("reactions are short statements, never questions; a changed next line only where there is a next line", () => {
    for (const [id, turns] of Object.entries(BRANCHES))
      turns.forEach((reacts, i) =>
        reacts.forEach((b) => {
          const r = typeof b === "string" ? b : b.r;
          expect(r, `${id} ${i}: ${r}`).not.toMatch(/\?/);
          expect(r.split(/\s+/).length, r).toBeLessThanOrEqual(10);
          if (typeof b !== "string" && b.then) expect(byId.get(id)!.turns[i + 1], id).toBeTruthy();
        }),
      );
  });
  it("the answer you give picks the reaction, and the taxi changes the next line", () => {
    const what = byId.get("scene-esh46")!;
    expect(reactionFor(what.turns[0]!, "Estaba en el metro cuando se paró")?.r).toBe("¡Qué horror, el metro!");
    expect(reactionFor(what.turns[0]!, "Primero perdí el tren y luego llovió")?.r).toContain("Tren y lluvia");
    expect(reactionFor(what.turns[1]!, "Al final cogí un taxi")?.then).toContain("¿Llegaste?");
    expect(reactionFor(what.turns[0]!, "algo que no está en la lista")).toBeNull();
    expect(reactionFor(byId.get("scene-esh8")!.turns[0]!, "Las llaves")).toBeNull(); // "" = the next line already reacts
    const call = readFileSync("components/CallFinale.tsx", "utf8");
    expect(call).toContain("reactionFor(tu, top.best)");
    expect(call).toContain("thenFor.get(tu.say) ?? tu.say");
    expect(readFileSync("components/RolePlay.tsx", "utf8")).toContain("reactionFor(turn, j.best)");
  });
});

describe("teacher mode (19 Dec): class work with numbers, no names, no server", () => {
  const w: Work = { v: 1, c: "es", s: ["esh46", "esh1"], l: "9B", t: 20_000 };
  it("the link carries the work and nothing else, and refuses anything odd", () => {
    const code = encodeWork(w);
    expect(decodeWork(code)).toEqual(w);
    expect(decodeWork("not-a-code")).toBeNull();
    expect(decodeWork(encodeWork({ ...w, s: [] }))).toBeNull();
    expect(tidyLabel("9B <script>")).toBe("9B script");
    expect(tidyLabel("a".repeat(40)).length).toBe(20);
    expect(workId(w)).toMatch(/^[0-9A-Z]{4}$/);
  });
  it("a pupil's code round-trips, catches typos, and holds only a number and results", () => {
    const at = new Date(20_001 * 86_400_000).toISOString();
    const items = [itemFrom({ memory: 3, of: 3, at }, w), itemFrom(null, w)];
    const code = resultCode(w, 7, items);
    expect(code).toMatch(/^LD\.[0-9A-Z]{4}\.7\.33-X\.[0-9A-Z]{2}$/);
    expect(parseResult(code)).toEqual({ id: workId(w), num: 7, items: [{ m: 3, o: 3 }, null] });
    expect(parseResult(` ${code.toLowerCase()} `)).not.toBeNull();
    expect(parseResult(code.replace(".7.", ".8."))).toBeNull();
    expect(parseResult(resultCode(w, 0, items))).toBeNull();
  });
  it("a call done before the work was set doesn't count", () => {
    expect(itemFrom({ memory: 3, of: 3, at: new Date(19_999 * 86_400_000).toISOString() }, w)).toBeNull();
  });
  it("pupils type a number, never a name; nothing is sent by the app", () => {
    const p = readFileSync("components/ClassWork.tsx", "utf8");
    expect(p).toContain("never your name");
    expect(p).not.toMatch(/fetch\(/);
    expect(readFileSync("components/ClassWorkBuilder.tsx", "utf8")).not.toMatch(/fetch\(/);
  });
});

describe("teacher mode, round 2 (19 Dec)", () => {
  it("reads codes out of chat, says why a code failed, and finds who hasn't sent one", async () => {
    const { readPasted, missingNumbers, ranges, whyBad, resultCode, workId } = await import("../lib/class-work");
    const w = { v: 1 as const, c: "es" as const, s: ["esh46"], l: "9B", t: 1 };
    const good = resultCode(w, 7, [{ m: 3, o: 3 }]);
    const r = readPasted(`hi miss here is mine ${good}.\nand ${good.slice(0, -2)}ZZ\nLD.AB`);
    expect(r.good.map((p) => p.num)).toEqual([7]);
    expect(r.good[0]!.id).toBe(workId(w));
    expect(r.bad.map((b) => b.why)).toEqual(["check", "cut"]);
    expect(whyBad(resultCode(w, 70, [null]))).toBe("number");
    expect(missingNumbers([2, 7, 3], 8)).toEqual([1, 4, 5, 6, 8]);
    expect(ranges([1, 4, 5, 6, 8])).toBe("1, 4–6, 8");
  });
  it("names stay out: the teacher sees numbers, the pupil's message carries only class, number and code", () => {
    const b = readFileSync("components/ClassWorkBuilder.tsx", "utf8");
    expect(b).not.toMatch(/pupilName|studentName|classList|roster|names?Key|\.names/i);
    expect(readFileSync("lib/class-work.ts", "utf8")).toContain("the class label and size, never names");
    expect(readFileSync("components/ClassWork.tsx", "utf8")).toContain("msg: (label: string, n: number, code: string) =>");
  });
});

describe("dictation, cover lessons, Classroom, asking to repeat (19 Dec)", () => {
  it("marks dictation word by word: right, an accent slip, wrong, missing; one missed word doesn't sink the rest", async () => {
    const { markDictation, dictationLines } = await import("../lib/dictation");
    expect(markDictation("Estaba en el metro cuando se paró", "Estaba en el metro cuando se paró.").right).toBe(true);
    const a = markDictation("estaba en el metro cuando se paro", "Estaba en el metro cuando se paró");
    expect(a.right).toBe(true);
    expect(a.slips).toBe(1);
    expect(a.marks.find((m) => m.mark === "accent")?.word).toBe("paró");
    const b = markDictation("estaba en metro cuando se paró", "Estaba en el metro cuando se paró");
    expect(b.right).toBe(false);
    expect(b.marks.filter((m) => m.mark === "missing").map((m) => m.word)).toEqual(["el"]);
    expect(b.marks.filter((m) => m.mark === "ok").length).toBe(6);
    const c = markDictation("I was on the tub when it stopped", "I was on the tube when it stopped");
    expect(c.marks.find((m) => m.mark === "wrong")?.word).toBe("tube");
    expect(dictationLines([{ answers: ["Hola"] }, { answers: ["Hola"] }, { answers: ["Adiós"] }])).toEqual(["Hola", "Adiós"]);
  });
  it("class work can hold dictations and a cover-lesson timer, carried in the link", () => {
    const w = { v: 1 as const, c: "es" as const, s: ["esh46", "d-esh46"], l: "9B", t: 1, m: 25 };
    expect(decodeWork(encodeWork(w))).toEqual(w);
    expect(decodeWork(encodeWork({ ...w, m: 500 }))?.m).toBeUndefined();
    const p = readFileSync("components/ClassWork.tsx", "utf8");
    expect(p).toContain("/dictado/${hackOf(h)}");
    expect(p).toContain("startTimer");
    const b = readFileSync("components/ClassWorkBuilder.tsx", "utf8");
    expect(b).toContain("https://classroom.google.com/share?url=${encodeURIComponent(link)}");
    expect(b).toContain("No Spanish needed to run it");
    expect(b).not.toMatch(/apis\.google\.com/); // the plain share link: no Google script on the page
  });
  it("asking for a repeat in a call is praised, not counted against you; no recordings anywhere", () => {
    const c = readFileSync("components/CallFinale.tsx", "utf8");
    expect(c).toContain("setAsked((n) => n + 1)");
    for (const f of ["components/Dictation.tsx", "components/ClassWork.tsx", "lib/dictation.ts"]) expect(readFileSync(f, "utf8"), f).not.toMatch(/MediaRecorder|getUserMedia/);
  });
});

describe("schools round 2 (19 Dec): short links, levels, notes, templates, dictation tips", () => {
  it("links are short, carry the level and the teacher's own note, and old long links still open", () => {
    const w = { v: 1 as const, c: "es" as const, s: ["esh46", "d-esh46", "esh1"], l: "9B", t: 20806, m: 25, x: "stretch" as const, n: "Higher, Theme 2" };
    const code = encodeWork(w);
    expect(code).toBe("2~es~g1y~25~t~1a.d1a.1~9B~Higher,_Theme_2");
    expect(classLink("https://x.app", code, "es")).toBe("https://x.app/clase?c=es&w=2~es~g1y~25~t~1a.d1a.1~9B~Higher,_Theme_2");
    expect(decodeWork(code)).toEqual(w);
    expect(decodeWork(encodeWork({ ...w, x: "support" }))?.x).toBe("support");
    expect(decodeWork("eyJ2IjoxLCJjIjoiZXMiLCJzIjpbImVzaDQ2IiwiZXNoMSJdLCJsIjoiOUIiLCJ0IjoyMDgwNn0")?.s).toEqual(["esh46", "esh1"]);
    expect(decodeWork("2~es~g1y~~~1a~9B")?.s).toEqual(["esh46"]);
    expect(decodeWork("2~es~g1y~~~zzzzz~9B")).toBeNull();
    expect(decodeWork("2~fr~g1y~~~1a")).toBeNull();
  });
  it("stretch hides the starter and the second hearing; support keeps the starter and adds replays", () => {
    expect(readFileSync("components/CallFinale.tsx", "utf8")).toContain('level === "stretch" ? true : level === "support" ? false');
    const d = readFileSync("components/Dictation.tsx", "utf8");
    expect(d).toContain('lvl === "stretch" ? 0 : lvl === "support" ? 3 : 2');
    expect(readFileSync("components/ClassWork.tsx", "utf8")).toContain("level=${w.x}");
    expect(readFileSync("components/ClassWorkBuilder.tsx", "utf8")).toContain("/tutor/work?from=");
  });
  it("dictation tips say why a word slipped, in plain words", async () => {
    const { tipFor } = await import("../lib/dictation");
    expect(tipFor("esperé", "espere", "es", "en")).toContain("accent mark");
    expect(tipFor("hora", "ora", "es", "en")).toContain("h is silent");
    expect(tipFor("vamos", "bamos", "es", "es")).toContain("b y la v");
    expect(tipFor("perro", "pero", "es", "en")).toContain("rr");
    expect(tipFor("stopped", "stopp", "en", "es")).toContain("-ed");
    expect(tipFor("think", "fink", "en", "es")).toContain("th");
    expect(tipFor("casa", "perro", "es", "en")).toBeNull();
  });
});

describe("marking and slides (19 Dec)", () => {
  it("dictation codes carry accent slips; a draft mark is right over possible across the work done", async () => {
    const { draftMark } = await import("../lib/class-work");
    const w = { v: 1 as const, c: "es" as const, s: ["esh46", "d-esh46"], l: "9B", t: 1 };
    const code = resultCode(w, 4, [{ m: 2, o: 3 }, { m: 4, o: 4, s: 2 }]);
    expect(code).toMatch(/\.23-442\./);
    expect(parseResult(code)?.items).toEqual([{ m: 2, o: 3 }, { m: 4, o: 4, s: 2 }]);
    expect(parseResult(resultCode(w, 4, [{ m: 3, o: 3 }, null]))?.items).toEqual([{ m: 3, o: 3 }, null]);
    expect(draftMark([{ m: 2, o: 3 }, { m: 4, o: 4 }])).toBe(86);
    expect(draftMark([null, null])).toBeNull();
  });
  it("slides come from the class link, show starters only below Stretch, answers only in the teacher view, and no names", () => {
    const c = readFileSync("components/ClassSlides.tsx", "utf8");
    expect(c).toContain('work.x !== "stretch"');
    expect(c).toContain("{teacher ? (");
    expect(c).toContain("never your name");
    expect(readFileSync("app/tutor/work/slides/page.tsx", "utf8")).toContain("decodeWork(code)");
    expect(readFileSync("components/ClassWorkBuilder.tsx", "utf8")).toContain("/tutor/work/slides?");
  });
  it("no pupil's work goes to an AI or a server", () => {
    for (const f of ["components/ClassWork.tsx", "components/ClassWorkBuilder.tsx", "components/ClassSlides.tsx", "components/Dictation.tsx"]) {
      const s = readFileSync(f, "utf8");
      expect(s, f).not.toMatch(/fetch\(|api\.anthropic|\/api\/spar/);
    }
  });
});

describe("scheme of work and the teacher's own lines (19 Dec)", () => {
  it("the teacher's own dictation lines travel in the link and become a task after the scene tasks", async () => {
    const { tasksOf, ownKey } = await import("../lib/class-work");
    const w = { v: 1 as const, c: "es" as const, s: ["esh46"], l: "9B", t: 1, d: ["Me gusta ir al cine con mis amigos.", "¿Dónde está la estación?"] };
    const back = decodeWork(encodeWork(w));
    expect(back?.d).toEqual(w.d);
    expect(tasksOf(back!)).toEqual(["esh46", "own"]);
    expect(ownKey(back!)).toMatch(/^own\.[0-9A-Z]{4}$/);
    const onlyOwn = decodeWork(encodeWork({ ...w, s: [] }));
    expect(onlyOwn?.s).toEqual([]);
    expect(tasksOf(onlyOwn!)).toEqual(["own"]);
    const r = parseResult(resultCode(back!, 2, [{ m: 3, o: 3 }, { m: 1, o: 2, s: 1 }]));
    expect(r?.items.length).toBe(2);
  });
  it("matches a plan's units to scenes by topic, on the device, in both courses", async () => {
    const { readPlan, matchRow, expand } = await import("../lib/sow");
    const rows = readPlan("Unit 1\tMy family and friends\n\nUnit 2\tFree time: films, music, sport");
    expect(rows.map((r) => r.unit)).toEqual(["Unit 1", "Unit 2"]);
    expect(expand("films").has("pelicula")).toBe(true);
    const scenes = EXTENSIONS.filter((r) => r.hack).map((r) => ({ hack: r.hack!, lang: r.lang, title: r.title, goal: r.goal, body: r.turns.map((t) => `${t.say} ${t.means} ${t.answers.join(" ")}`).join(" ") }));
    const m = matchRow(rows[1]!.text, scenes, "es");
    expect(m.length).toBeGreaterThan(0);
    expect(m.every((x) => x.hack.startsWith("esh") && x.score >= 4)).toBe(true);
    expect(matchRow("zzz qqq", scenes, "es")).toEqual([]);
    expect(readFileSync("components/PlanMatcher.tsx", "utf8")).not.toMatch(/fetch\(/);
  });
});

describe("the street (19 Dec)", () => {
  it("each course has one street with twelve characters, each a short scene with one reaction per answer where written", async () => {
    const { STREET } = await import("../content/street");
    for (const c of ["es", "en"] as const) {
      const s = STREET[c];
      // 20 Dec: twelve stops; the first three as before.
      expect(s.places.map((p) => p.id).slice(0, 3)).toEqual(["cafe", "station", "corner"]);
      expect(s.places.length).toBe(12);
      expect(new Set(s.places.map((p) => p.id)).size).toBe(12);
      for (const p of s.places) {
        expect(p.play.lang).toBe(c);
        expect(p.play.turns.length).toBe(3);
        for (const tu of p.play.turns) {
          expect(tu.answers.length).toBeGreaterThan(1);
          if (tu.reacts) expect(tu.reacts.length).toBe(tu.answers.length);
          if (tu.reacts) for (const r of tu.reacts) expect(typeof r === "string" ? r : r.r).not.toMatch(/\?/);
        }
      }
    }
  });
  it("is single-player, runs on the call engine, and always uses the 1-minute call so a stamp is saved", () => {
    const s = readFileSync("components/Street.tsx", "utf8");
    expect(s).toContain("<CallFinale play={open.play}");
    expect(s).toContain("no chat, no other players, nothing to buy");
    expect(s).not.toMatch(/fetch\(|WebSocket|getUserMedia/);
    expect(readFileSync("components/CallFinale.tsx", "utf8")).toContain("if ((n === 3 || n === 5) && !embedded) setLen(n);");
  });
});

describe("the street as class work (19 Dec)", () => {
  it("travels in the short link and reports stamps out of 3", () => {
    const w = { v: 1 as const, c: "es" as const, s: ["st", "esh46"], l: "9B", t: 1 };
    const code = encodeWork(w);
    expect(code).toBe("2~es~1~~~st.1a~9B");
    expect(decodeWork(code)?.s).toEqual(["st", "esh46"]);
    expect(parseResult(resultCode(w, 3, [{ m: 2, o: 3 }, null]))?.items[0]).toEqual({ m: 2, o: 3 });
    expect(readFileSync("components/ClassWork.tsx", "utf8")).toContain("streetIds(w.c)");
    expect(readFileSync("components/SiteHeader.tsx", "utf8")).toContain('href="/calle?c=es"');
  });
});

describe("marking in one module (19 Dec spec)", () => {
  it("keeps each pupil's best code, reads messy pastes, and all marking comes from lib/marking", async () => {
    const { bestByPupil, readPasted, draftMark } = await import("../lib/marking");
    const w = { v: 1 as const, c: "es" as const, s: ["esh46", "d-esh46"], l: "9B", t: 1 };
    const low = resultCode(w, 7, [{ m: 1, o: 3 }, null]);
    const high = resultCode(w, 7, [{ m: 3, o: 3 }, { m: 4, o: 4, s: 1 }]);
    const mess = `  hi miss!! 7   ${high.toLowerCase()}\n\n\n7 - ${low}  \n  number 9: ${resultCode(w, 9, [null, { m: 2, o: 4 }])}.`;
    const { good, bad } = readPasted(mess);
    expect(bad).toEqual([]);
    const { byWork, repeats } = bestByPupil(good);
    const kept = byWork.get(good[0]!.id)!;
    expect(kept.get(7)!.items[0]).toEqual({ m: 3, o: 3 });
    expect(repeats.get(good[0]!.id)).toEqual([7]);
    expect(draftMark(kept.get(9)!.items)).toBe(50);
    expect(readFileSync("components/ClassWorkBuilder.tsx", "utf8")).toContain('from "@/lib/marking"');
    expect(readFileSync("components/Dictation.tsx", "utf8")).toContain('from "@/lib/marking"');
  });
});

describe("passport control (19 Dec)", () => {
  it("nineteen trips on the Spanish course, thirteen on the English, five questions each, answered from the travel card", async () => {
    const { BORDER } = await import("../content/border");
    // 20 Dec: 19 Spanish-speaking trips; 13 in English (UK, Ireland, and Paris, Berlin, Rome, Lisbon).
    expect(BORDER.es.trips.length).toBe(19);
    expect(BORDER.en.trips.length).toBe(13);
    expect(BORDER.en.trips.find((t) => t.id === "paris")!.play.bye).toContain("Welcome to France");
    expect(readFileSync("components/Border.tsx", "utf8")).toContain("/aeropuerto?trip=${x.id}");
    const dub = BORDER.en.trips.find((t) => t.id === "dublin")!;
    expect(dub.country).toBe("Irlanda");
    expect(dub.play.bye).toContain("Welcome to Ireland");
    for (const c of ["es", "en"] as const) {
      expect(new Set(BORDER[c].trips.map((t) => t.id)).size).toBe(BORDER[c].trips.length);
      expect(new Set(BORDER[c].trips.map((t) => t.region)).size).toBe(c === "es" ? 3 : 4);
      for (const tr of BORDER[c].trips) {
        expect(tr.play.lang).toBe(c);
        expect(tr.play.turns.length).toBe(5);
        for (const tu of tr.play.turns) {
          expect(tu.answers.length).toBe(3);
          expect(tu.reacts?.length).toBe(3);
        }
      }
    }
    // Regional words: Colombia "tiquete", Mexico "boleto".
    expect(BORDER.es.trips.find((t) => t.id === "bogota")!.play.turns[3]!.say).toContain("tiquete");
    expect(BORDER.es.trips.find((t) => t.id === "cdmx")!.play.turns[3]!.say).toContain("boleto");
    // 20 Dec: Spain says "billete de vuelta" and "alojar"; Argentina, Chile and Peru "pasaje"; Costa Rica "tiquete".
    const say = (id: string, n: number) => BORDER.es.trips.find((t) => t.id === id)!.play.turns[n]!.say;
    expect(say("madrid", 3)).toContain("billete de vuelta");
    expect(say("madrid", 2)).toContain("alojar");
    expect(say("bogota", 2)).toContain("hospedar");
    for (const id of ["buenosaires", "santiago", "lima"]) expect(say(id, 3)).toContain("pasaje de regreso");
    expect(say("sanjose", 3)).toContain("tiquete");
    // Each card's details are in its answers, so reading the card aloud is the right answer.
    for (const c of ["es", "en"] as const)
      for (const t of BORDER[c].trips) for (const tu of t.play.turns) expect(tu.keys?.length ?? 0, `${t.id}: ${tu.say}`).toBeGreaterThan(0);
  });
  it("says it's practice, not entry rules; officer speed is a choice; nothing recorded", () => {
    const b = readFileSync("components/Border.tsx", "utf8");
    expect(b).toContain("check the official rules for your own trip");
    expect(b).toContain("rate: hurry ? 1.15 : 0.9");
    expect(b).not.toMatch(/fetch\(|MediaRecorder|getUserMedia/);
  });
});

describe("asking for a repeat, in Spanish too (19 Dec)", () => {
  it("«¿Puede repetir, por favor?» and «repita» count as asking, not as an answer", async () => {
    const { asksAgain } = await import("../lib/roleplay");
    for (const x of ["puede repetir por favor", "¿Me lo repite?", "repita, por favor", "más despacio, por favor", "sorry, could you say that again"]) expect(asksAgain(x), x).toBe(true);
    expect(asksAgain("vengo a visitar a unos amigos")).toBe(false);
  });
});

describe("repeats, full sentences, asking, pair sheet, prep (19 Dec)", () => {
  it("one word where a sentence is wanted gets a nudge; short models and 'sorry?' don't", async () => {
    const { oneWord } = await import("../lib/roleplay");
    expect(oneWord("Vacaciones", "Vengo de vacaciones")).toBe(true);
    expect(oneWord("holiday", "I'm here on holiday")).toBe(true);
    expect(oneWord("Vengo de vacaciones", "Vengo de vacaciones")).toBe(false);
    expect(oneWord("Sí", "Sí, gracias")).toBe(false);
    expect(oneWord("Sorry?", "I'm here on holiday")).toBe(false);
  });
  it("the call has two repeats per line, shared by the button and asking aloud; nudge words are jargon-free", () => {
    const c = readFileSync("components/CallFinale.tsx", "utf8");
    expect(c).toContain("const REPEATS = 2;");
    expect(c).toContain('if (a === "repeat" && !takeRepeat()) return;');
    expect(c).toContain("asksAgain(heard[0]) && takeRepeat()");
    expect(c).toContain("Repeat (${n} left)");
    expect(c).toContain("Repetir (quedan ${n})");
    expect(c).not.toMatch(/fuller: "[^"]*\b(verb|verbo|grammar|gramática)\b/i);
  });
  it("hears a question: openers and a typed ?, in both languages", async () => {
    const { isQuestion, ASK } = await import("../lib/ask");
    for (const q of ["dónde están los baños", "a qué hora sale el tren", "cuánto cuesta", "puedo pagar con tarjeta", "por qué no", "¿Vamos?"]) expect(isQuestion(q, "es"), q).toBe(true);
    for (const q of ["los baños están allí", "me llamo Ana", "cuesta cinco euros"]) expect(isQuestion(q, "es"), q).toBe(false);
    for (const q of ["where are the toilets", "what time does it leave", "can I pay by card", "how much is it"]) expect(isQuestion(q, "en"), q).toBe(true);
    for (const q of ["the toilets are there", "I'm here on holiday", "five pounds"]) expect(isQuestion(q, "en"), q).toBe(false);
    for (const c of ["es", "en"] as const) for (const p of ASK[c].prompts) expect(isQuestion(p.one, c), p.one).toBe(true);
  });
  it("the pair sheet finds every class scene, the street and the passport desk, and hides the example answers", async () => {
    const { sheetFor, taskOf } = await import("../lib/pair-sheet");
    const { classCalls } = await import("../lib/class-calls");
    for (const c of classCalls()) expect(sheetFor(c.hack), c.hack).not.toBeNull();
    expect(sheetFor("border-es-bogota")?.card).toBeTruthy();
    expect(sheetFor("street-en-cafe")).not.toBeNull();
    expect(sheetFor("nope")).toBeNull();
    expect(taskOf("Say where: «A hotel in Camden.»")).toBe("Say where");
    expect(taskOf("Give your opinion with «Creo que…»: «Creo que es muy bueno.»")).toBe("Give your opinion with «Creo que…»");
  });
  it("passport control: read the card aloud first (skippable), and a pair sheet link; prep timer in the teacher's words", () => {
    const b = readFileSync("components/Border.tsx", "utf8");
    expect(b).toContain("const READ_SECS = 60;");
    expect(b).toContain("/tutor/sheet?s=");
    const p = readFileSync("components/PrepTimer.tsx", "utf8");
    expect(p).not.toMatch(/AQA|Edexcel|OCR|WJEC|Eduqas/);
    expect(p).toContain("loopdeck.prepnote");
    expect(readFileSync("components/ClassWorkBuilder.tsx", "utf8")).toContain("/tutor/sheet?s=");
  });
});

describe("a third 'sorry?' isn't taken as an answer (19 Dec)", () => {
  it("no acknowledgement when the learner asks again with no repeats left", () => {
    expect(readFileSync("components/CallFinale.tsx", "utf8")).toContain("ownWords(heard[0]) && !asksAgain(heard[0])");
    expect(readFileSync("components/Border.tsx", "utf8")).toContain("Math.floor(prep / 60)");
  });
});

describe("the pair sheet prints (19 Dec)", () => {
  it("shows itself under the cover-sheet print rule, and the builder link doesn't borrow the cover sheet's class", () => {
    const css = allCss();
    expect(css).toContain(".pair-sheet, .pair-sheet * { visibility: visible !important; }");
    expect(readFileSync("components/ClassWorkBuilder.tsx", "utf8")).toContain('className="cw-pair"');
  });
});
