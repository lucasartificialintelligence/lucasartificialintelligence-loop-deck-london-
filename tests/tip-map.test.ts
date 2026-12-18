import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { EN_TIPS, EN_TIP_CHAPTERS } from "../content/english-tips";
import { ES_TIPS, ES_TIP_CHAPTERS } from "../content/spanish-tips";

describe("hints & tips as a learning map (17 Dec)", () => {
  it("puts every English truco in exactly one chapter", () => {
    const ids = EN_TIP_CHAPTERS.flatMap((c) => c.ids).sort((a, b) => a - b);
    expect(ids).toEqual(EN_TIPS.map((_, i) => i + 1));
  });
  it("puts every Spanish hint & tip in exactly one chapter", () => {
    const ids = ES_TIP_CHAPTERS.flatMap((c) => c.ids).sort();
    expect(ids).toEqual(ES_TIPS.map((l) => l.id).sort());
  });
  it("shows progress, foldable chapters, the next one lit up, and a grid, on both tracks", () => {
    const list = readFileSync("components/TipList.tsx", "utf8");
    for (const s of ["tipprog-bar", "tiprow", "nextId", 'className={`tipcard2 pic ${state}`}', "repeat", "start"]) expect(list).toContain(s);
    expect(readFileSync("app/globals.css", "utf8")).toMatch(/\.tiprow \{[^}]*overflow-x: auto/);
    expect(readFileSync("app/page.tsx", "utf8")).toContain("<TipList");
    expect(readFileSync("app/spanish/page.tsx", "utf8")).toContain("<TipList");
  });
});

describe("the course pages look alive (17 Dec: 'not eye-catching')", () => {
  it("has a hero, section heads with icons, coloured chapters and a coloured timeline", () => {
    for (const f of ["app/page.tsx", "app/spanish/page.tsx"]) {
      const s = readFileSync(f, "utf8");
      expect(s, f).toContain('className="homehero');
      expect(s, f).toContain('className="sechead"');
    }
    for (const c of [...EN_TIP_CHAPTERS, ...ES_TIP_CHAPTERS]) expect(c.color).toMatch(/^#[0-9a-f]{6}$/);
    expect(readFileSync("components/FoundationPath.tsx", "utf8")).toContain("data-stage={stage}");
    expect(readFileSync("app/globals.css", "utf8")).toContain('.fpath .fstage[data-stage="blocks"]');
  });
});

describe("computers get the whole screen (17 Dec: 'this is a computer, not a mobile phone')", () => {
  it("widens the course homes on big screens and turns rows into grids", () => {
    const css = readFileSync("app/globals.css", "utf8");
    expect(css).toMatch(/@media \(min-width: 1000px\)[\s\S]*main:has\(\.homehero\) \{ max-width: 1240px/);
    expect(css).toMatch(/main:has\(\.homehero\) \.tiprow \{ grid-auto-flow: row/);
    expect(css).toMatch(/main:has\(\.homehero\) \.fpath \.fstage \{ display: grid/);
  });
});

describe("a picture on every hack card (17 Dec: 'could we put icons on the boxes')", () => {
  it("has an icon for every hack on both tracks, and the card shows it", async () => {
    const { TIP_ICONS } = await import("../lib/tip-icons");
    const { ES_TIPS } = await import("../content/spanish-tips");
    const { EN_TIPS } = await import("../content/english-tips");
    for (const l of [...ES_TIPS, ...EN_TIPS]) expect(TIP_ICONS[l.id], l.id).toBeTruthy();
    const t = readFileSync("components/TipList.tsx", "utf8");
    expect(t).toContain("TIP_ICONS[i.id]");
    expect(t).not.toContain('className="tiptag"');
  });
});

describe("inside a lesson (17 Dec: 'improve the layout and design when entering the course boxes')", () => {
  it("opens with a coloured header, puts cards and player side by side on computers, and ends with a next card", async () => {
    for (const f of ["app/lesson/[id]/page.tsx", "app/spanish/[id]/page.tsx"]) {
      const s = readFileSync(f, "utf8");
      expect(s, f).toContain("<LessonHero");
      expect(s, f).toContain('className="lessonplay"');
      expect(s, f).toContain("<NextCard");
    }
    const css = readFileSync("app/globals.css", "utf8");
    expect(css).toMatch(/\.lessonlayout:not\(\.solo\) \{ grid-template-columns/);
    expect(css).toMatch(/\.lessonlayout:not\(\.solo\) \.lessonplay \{ position: sticky/);
    const { tipLook } = await import("../lib/tip-look");
    expect(tipLook("enh7")?.icon).toBe("⏰");
    expect(tipLook("esh30")?.chapter).toBe("The small words that matter");
  });
});

describe("the tip card, redesigned (17 Dec)", () => {
  it("shows examples as chips, rules in a box, and labels in the learner's own language", () => {
    const t = readFileSync("components/TipCard.tsx", "utf8");
    expect(t).toContain('className="tipchip"');
    expect(t).toContain('className="tiprules-box"');
    expect(t).toMatch(/en: \{ formula: "La fórmula", sayIt: "Pronúncialo:"/);
  });
});

describe("before an activity, and calmer voices (17 Dec)", () => {
  it("explains what you'll achieve on every lesson page", () => {
    for (const f of ["app/lesson/[id]/page.tsx", "app/spanish/[id]/page.tsx"]) expect(readFileSync(f, "utf8"), f).toContain("<LessonPlan ");
    expect(readFileSync("components/LessonPlan.tsx", "utf8")).toContain("Lo que vas a conseguir");
  });
  it("slows every device voice, keeps natural pitch, and puts Google's UK male last", () => {
    const a = readFileSync("lib/audio.ts", "utf8");
    expect(a).toContain("export const CALM = 0.85;");
    expect(a).toContain("u.pitch = 1;");
    expect(a).toMatch(/Google UK English Male\/i\.test\(x\.name\) \? 4/);
  });
});

describe("Quick ear: listen and pick (17 Dec)", () => {
  it("is on both lesson pages, with a speaker on every choice and a full-width check bar", () => {
    for (const f of ["app/lesson/[id]/page.tsx", "app/spanish/[id]/page.tsx"]) expect(readFileSync(f, "utf8"), f).toContain("<EarCheck ");
    const e = readFileSync("components/EarCheck.tsx", "utf8");
    expect(e).toContain('className={`earcheck-bar');
    expect(e).toContain('className="earopt-spk"');
    expect(e).not.toMatch(/duolingo|owl|búho/i);
  });
});

describe("listen and select: close choices and the mock-up layout (17 Dec)", () => {
  it("makes close wrong choices by swapping one small word, and shows the choices from the start", async () => {
    const src = readFileSync("components/EarCheck.tsx", "utf8");
    expect(src).toContain("useEffect(() => {\n    if (pool.length >= 2) setRound(makeRound(pool, lang));");
    const { swaps, makeRound } = await import("../lib/earcheck");
    expect(swaps("I bought him the beer", "en")).toEqual(expect.arrayContaining(["I bought her the beer", "I bought them the beer", "I bought us the beer"]));
    // Never ungrammatical choices (17 Dec: "Are it okay to eat here").
    expect(swaps("Is it okay to eat here", "en")).not.toContain("Are it okay to eat here");
    expect(swaps("Le compré la cerveza", "es")).toEqual(expect.arrayContaining(["Les compré la cerveza", "Te compré la cerveza"]));
    expect(swaps("El mejor coche", "es")).not.toContain("La mejor coche");
    const r = makeRound(["I bought him the beer", "Tell me"], "en");
    expect(r.options).toContain(r.target);
    expect(new Set(r.options).size).toBe(r.options.length);
  });
  it("uses words-only listening on every phone and explains iPhone dictation and in-app browsers", () => {
    const l = readFileSync("lib/listen.ts", "utf8");
    expect(l).toContain("isMobile() || macSafari() || store()?.getItem(WORDS_ONLY)");
    expect(l).toContain("Activar dictado");
    expect(readFileSync("components/MicCheck.tsx", "utf8")).toContain("env.inApp &&");
  });
});

describe("misheard answers aren't scored (17 Dec: 'Oí: Delete character', 0% words, 100% fluency)", () => {
  it("asks again once when not one word matched, and fluency is 0 without any of the answer", async () => {
    const p = readFileSync("components/Player.tsx", "utf8");
    expect(p).toContain('return "unclear";');
    expect(p).toContain("No te he entendido bien. Otra vez:");
    const { scoreAttempt } = await import("../lib/score");
    const a = scoreAttempt({ lessonId: "x", prompt: { id: "p", kind: "prompt", es: "x", answers: [{ text: "I gave them the sweets" }], tags: [], think: 3 } as never, heard: "Delete character", ms: 900, pauses: 0, rhythm: null });
    expect(a.scores.flow).toBe(0);
  });
});

describe("step by step: nothing moves behind the learner's back (17 Dec)", () => {
  it("waits for Hablar before listening and for Siguiente / Repetir after the result, on computers by default", () => {
    const p = readFileSync("components/Player.tsx", "utf8");
    expect(p).toContain('if (stepRef.current && kind === "prompt") await waitGate("speak", signal);');
    expect(p).toContain('const v = await waitGate("next", signal);');
    expect(p).toContain("stepRef.current = s.stepMode ?? desk;");
    expect(p).toContain("🎙️ Hablar");
    expect(p).toContain("↺ Repetir");
  });
});

describe("the Spanish sentence stays on screen (17 Dec)", () => {
  it("shows the cue being answered and says Tu turno while waiting", () => {
    const p = readFileSync("components/Player.tsx", "utf8");
    expect(p).toContain("setCue(es);");
    expect(p).toMatch(/Di en inglés:\s*<\/span>\{" "\}\s*\{cue\}/);
    expect(p).toContain('gate === "speak" ? "Tu turno"');
  });
});

describe("where you are, and one control bar (17 Dec)", () => {
  it("shows 'Frase n de N' with dots, and hides the thumb bar on computers", () => {
    expect(readFileSync("components/Player.tsx", "utf8")).toContain("`Frase ${pos.n} de ${pos.of} · `");
    expect(readFileSync("app/globals.css", "utf8")).toContain("main:has(.lessonlayout) .transport { display: none; }");
  });
});

describe("Build the sentence: word tiles (17 Dec)", () => {
  it("deals the sentence's words plus traps, never in order, and checks the build", async () => {
    const { makeTiles, isRight, tileWords, spokenMatch } = await import("../lib/wordbank");
    expect(tileWords("¿Se puede comer aquí?")).toEqual(["Se", "puede", "comer", "aquí"]);
    let seed = 1;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const tiles = makeTiles("Can I eat here?", ["Can I go in?", "You can't smoke here"], 2, rnd);
    const ws = tiles.map((x) => x.w);
    for (const w of ["Can", "I", "eat", "here"]) expect(ws).toContain(w);
    expect(ws.length).toBe(6);
    expect(ws.slice(0, 4).join(" ")).not.toBe("Can I eat here");
    expect(isRight(["can", "I", "eat", "here"], "Can I eat here?")).toBe(true);
    expect(isRight(["I", "can", "eat", "here"], "Can I eat here?")).toBe(false);
    expect(isRight(["Se", "puede", "comer", "aqui"], "¿Se puede comer aquí?")).toBe(true);
    expect(spokenMatch("can I eat here", "Can I eat here?")).toBe(1);
  });
  it("is on both lesson pages", () => {
    for (const f of ["app/lesson/[id]/page.tsx", "app/spanish/[id]/page.tsx"]) expect(readFileSync(f, "utf8"), f).toContain("<WordBuilder ");
  });
});

describe("what makes Loop Deck different, on the course homes (17 Dec)", () => {
  it("says hands-free, you say every answer, and your mistakes come back, without naming any competitor", () => {
    for (const f of ["app/page.tsx", "app/spanish/page.tsx"]) {
      const s = readFileSync(f, "utf8");
      expect(s, f).toContain('className="homehero-proof"');
      expect(s, f).not.toMatch(/duolingo|babbel|busuu/i);
      // Android needs the screen on while listening, so the promise is "no need to look", not "phone in your pocket".
      const proof = s.slice(s.indexOf('className="homehero-proof"'), s.indexOf("</ul>", s.indexOf('className="homehero-proof"')));
      expect(proof, f).not.toMatch(/bolsillo|pocket/i);
    }
  });
});

describe("end-of-level roleplay: going out for dinner (17 Dec)", () => {
  it("has a scene for each course, judges forgivingly, and lets 'sorry? / más despacio' replay without a score", async () => {
    const { ROLEPLAYS } = await import("../content/roleplays");
    const { judge, asksAgain, OK } = await import("../lib/roleplay");
    expect(ROLEPLAYS.map((r) => r.id)).toEqual(["dinner-en", "dinner-es", "gauntlet-en", "gauntlet-es"]);
    for (const r of ROLEPLAYS) {
      expect(r.turns.length).toBeGreaterThanOrEqual(6);
      expect(r.turns.some((t) => t.curve)).toBe(true);
      expect(r.toolkit.length).toBe(4);
    }
    const en = ROLEPLAYS[0]!;
    expect(judge(en.turns[2]!, "the fish please").score).toBeGreaterThanOrEqual(OK);
    expect(judge(en.turns[2]!, "um fish").score).toBeGreaterThanOrEqual(OK);
    expect(judge(en.turns[2]!, "hello").score).toBeLessThan(OK);
    expect(judge(ROLEPLAYS[1]!.turns[5]!, "la cuenta por favor").score).toBeGreaterThanOrEqual(OK);
    expect(asksAgain("sorry?")).toBe(true);
    expect(asksAgain("más despacio por favor")).toBe(true);
    expect(asksAgain("can I have the chicken please")).toBe(false);
  });
  it("is linked from both course homes", () => {
    expect(readFileSync("app/page.tsx", "utf8")).toContain('href="/roleplay/dinner-en"');
    expect(readFileSync("app/spanish/page.tsx", "utf8")).toContain('href="/roleplay/dinner-es"');
  });
});

describe("summary decks: the learner's own and the teacher's (17 Dec)", () => {
  it("builds deck content from lessons and roleplays, with practice, slips and pair work", async () => {
    const { deckFromRolePlay, deckFromEsLesson, deckFromEnLesson } = await import("../lib/deck");
    const { ROLEPLAYS } = await import("../content/roleplays");
    const { ES_TIPS } = await import("../content/spanish-tips");
    const { EN_TIPS } = await import("../content/english-tips");
    const r = deckFromRolePlay(ROLEPLAYS[0]!);
    expect(r.roleplay?.turns.some((t) => t.curve)).toBe(true);
    const es = deckFromEsLesson(ES_TIPS.find((l) => l.id === "esh28")!, null);
    expect(es.prompts.some((p) => p.answer === "Quiero intentar nadar")).toBe(true);
    expect(es.slips.length).toBeGreaterThan(0);
    const en = deckFromEnLesson(EN_TIPS.find((l) => l.id === "enh31")!, null);
    expect(en.ui).toBe("es");
    expect(en.slips.some((x) => /try drive/.test(x.said))).toBe(true);
  });
  it("is one click from every lesson and roleplay, prints one slide per page, and keeps learners' data out of the teacher's", () => {
    for (const f of ["app/lesson/[id]/page.tsx", "app/spanish/[id]/page.tsx", "components/RolePlay.tsx"]) expect(readFileSync(f, "utf8"), f).toContain("/resumen/");
    expect(readFileSync("app/globals.css", "utf8")).toContain("break-after: page");
    expect(readFileSync("components/ResumenDeck.tsx", "utf8")).toContain("useEffect(() => setMine(teacher ? null : readMine(d)), [d, teacher]);");
  });
});

describe("the illustrated dinner scene (17 Dec)", () => {
  it("draws the scene in the roleplay, the waiter leads, the companion reacts, the meaning always shows, nothing auto-advances", () => {
    const r = readFileSync("components/RolePlay.tsx", "utf8");
    expect(r).toContain("<DinnerScene");
    expect(r).toContain('who === "companion" ? "b" : waiterVoice');
    expect(r).toContain('className="rp-ref"');
    expect(r).not.toContain("showMeans");
    // Turns advance only from the learner's button.
    expect(r.match(/begin\(k \+ 1\)/g)?.length).toBeGreaterThanOrEqual(1);
    expect(r).not.toMatch(/setTimeout\([^)]*begin/);
    const d = readFileSync("components/DinnerScene.tsx", "utf8");
    expect(d).toContain("onVoice(");
    expect(d).toContain('companion === "woman"');
  });
  it("gives the companion asides at the curveballs in both scenes", async () => {
    const { ROLEPLAYS } = await import("../content/roleplays");
    for (const r of ROLEPLAYS) expect(r.turns.filter((t) => t.curve).every((t) => !!t.aside)).toBe(true);
  });
});

describe("opt-in scene extensions for single hacks (17 Dec)", () => {
  it("has a short scene for the past, commands, para/por (for/to) and que, on both courses, each with a curveball", async () => {
    const { EXTENSIONS, sceneFor, rolePlay } = await import("../content/roleplays");
    // The first eight; since the evening of 17 Dec every hack has one (tests/scenes-all.test.ts).
    for (const h of ["enh26", "enh35", "enh36", "enh6", "esh1", "esh10", "esh6", "esh7"]) expect(EXTENSIONS.some((r) => r.hack === h)).toBe(true);
    for (const r of EXTENSIONS) {
      expect(r.turns.some((t) => t.curve)).toBe(true);
      expect(r.turns.some((t) => t.by === "companion")).toBe(true);
      expect(rolePlay(r.id)).toBe(r);
    }
    expect(sceneFor("esh1")?.id).toBe("scene-esh1");
    expect(sceneFor("esh2")?.id).toBe("scene-esh2");
  });
  it("never starts from the main card: a 🎬 badge on the grid, and an optional card after the drill", () => {
    expect(readFileSync("components/TipList.tsx", "utf8")).toContain('className="tipscene"');
    for (const f of ["app/lesson/[id]/page.tsx", "app/spanish/[id]/page.tsx"]) expect(readFileSync(f, "utf8"), f).toContain("sceneFor(l.id) && <NextCard");
  });
});

