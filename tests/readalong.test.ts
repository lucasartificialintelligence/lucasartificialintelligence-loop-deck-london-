import { allCss } from "./css-all";
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { READINGS, tokens, wordAtChar } from "../content/readings";
import { lineFinished, progress, spill, words as spokenWords } from "../lib/follow";
import { checkGap, gapHint, gapIndexes, splitToken } from "../lib/gapfill";

describe("read along (18 Dec)", () => {
  it("has stories at all three levels, each line in both languages, with three key words", () => {
    for (const lv of ["beginner", "intermediate", "advanced"] as const) expect(READINGS.filter((r) => r.level === lv).length, lv).toBeGreaterThanOrEqual(3);
    for (const r of READINGS) {
      expect(r.keys.length, r.id).toBe(3);
      for (const k of r.keys) expect(r.lines.some((l) => l.es.toLowerCase().includes(k.es.toLowerCase().split(" ")[0]!)), `${r.id}: ${k.es}`).toBe(true);
      for (const l of r.lines) {
        expect(l.es.trim(), r.id).toBeTruthy();
        expect(l.en.trim(), r.id).toBeTruthy();
      }
    }
    expect(new Set(READINGS.map((r) => r.id)).size).toBe(READINGS.length);
  });
  it("lights the right word from the voice's position in the line", () => {
    const line = "Hola a todos.";
    expect(tokens(line).map((t) => t.w)).toEqual(["Hola", "a", "todos."]);
    expect(wordAtChar(line, 0)).toBe(0);
    expect(wordAtChar(line, 5)).toBe(1);
    expect(wordAtChar(line, 7)).toBe(2);
  });
  it("reports words from the device voice, and the reader is linked from both homes and the menu", () => {
    expect(readFileSync("lib/audio.ts", "utf8")).toContain("o.onWord?.(e.charIndex)");
    expect(readFileSync("app/page.tsx", "utf8")).toContain('href="/leer"');
    expect(readFileSync("app/spanish/page.tsx", "utf8")).toContain('href="/leer?c=es"');
    expect(readFileSync("components/SiteHeader.tsx", "utf8")).toContain("/leer?c=es");
  });
});

describe("read it aloud (18 Dec)", () => {
  it("marks every word of the line as written, from the best reading", async () => {
    const { gradeLine, wordsToPractise } = await import("../lib/readaloud");
    const line = "El camarero me pregunta: «¿Qué te pongo?».";
    const r = gradeLine(line, ["el camarero me pregunta que te pongo"]);
    expect(r.marks.length).toBe(7);
    expect(r.marks.every((m) => m === "ok")).toBe(true);
    expect(r.score).toBe(100);
    const r2 = gradeLine(line, ["el camarero pregunta qué te pongo", "el camarero me pregunta qué te pongo"]);
    expect(r2.score).toBe(100);
    const r3 = gradeLine("Tengo un piso nuevo en el centro.", ["tengo un peso nuevo"]);
    expect(r3.marks[2]).not.toBe("ok");
    expect(r3.marks[6]).toBe("missed");
    expect(wordsToPractise(["Tengo un piso nuevo en el centro."], [r3])).toContain("centro");
    const en = gradeLine("It's small, but it gets lots of light.", ["it's small but it gets lots of light"]);
    expect(en.score).toBe(100);
  });
});

describe("read it aloud in the reader (18 Dec)", () => {
  it("is step 4 on both courses, marks words, ends with a report, and calls itself the phone's estimate", () => {
    const c = readFileSync("components/ReadAlong.tsx", "utf8");
    expect(c).toContain('"🎤 Read it aloud"');
    expect(c).toContain('"🎤 Léelo en voz alta"');
    expect(c).toContain("mark-${results[i]!.marks[j]}");
    expect(c).toContain("wordsToPractise(");
    expect(c).toContain("not a certificate");
    expect(c).toContain("Silence is not a score");
    expect(c).toContain("no guarda grabaciones");
    expect(c).not.toMatch(/MediaRecorder|getUserMedia\(/);
  });
});

describe("fill the gaps (18 Dec)", () => {
  it("blanks 1–3 real words on every line of every story, both courses, never a name", () => {
    for (const r of READINGS)
      for (const l of r.lines)
        for (const lang of ["es", "en"] as const) {
          const g = gapIndexes(l[lang], lang, r.level);
          expect(g.length, `${r.id}: ${l[lang]}`).toBeGreaterThanOrEqual(1);
          expect(g.length).toBeLessThanOrEqual(3);
          for (const j of g) {
            const w = splitToken(tokens(l[lang])[j]!.w).word;
            expect(w.length, w).toBeGreaterThanOrEqual(4);
            expect(j === 0 || !/^\p{Lu}/u.test(w), w).toBe(true);
          }
        }
  });
  it("marks right, right-but-the-accent, and not yet; ignores capitals and punctuation", () => {
    expect(checkGap("Mañana", "mañana")).toBe("ok");
    expect(checkGap("manana", "mañana")).toBe("accent");
    expect(checkGap("reimos", "reímos")).toBe("accent");
    expect(checkGap("tostada.", "tostada")).toBe("ok");
    expect(checkGap("tostadas", "tostada")).toBe("wrong");
    expect(checkGap("", "tostada")).toBe("wrong");
    expect(checkGap("wasn’t", "wasn't")).toBe("ok");
  });
  it("splits punctuation off and hints with the first letter", () => {
    expect(splitToken("«¿Qué")).toEqual({ lead: "«¿", word: "Qué", tail: "" });
    expect(splitToken("pongo?».")).toEqual({ lead: "", word: "pongo", tail: "?»." });
    expect(gapHint("tostada")).toBe("t······");
  });
  it("is step 5 in the reader on both courses, with no grammar words", () => {
    const c = readFileSync("components/ReadAlong.tsx", "utf8");
    expect(c).toContain('"Fill the gaps"');
    expect(c).toContain('"Rellena los huecos"');
    expect(c).not.toMatch(/verb|preposition|subjunctive|tense|tiempo verbal|preposición/i);
  });
});

describe("read it aloud is manual (18 Dec)", () => {
  it("reads one line per tap, has hear and read buttons per line, and plays a tapped word slowly", () => {
    const c = readFileSync("components/ReadAlong.tsx", "utf8");
    expect(c).toContain("const readAloud = async (from: number, only = true)");
    expect(c).toContain("t.hearLine");
    expect(c).toContain("t.readLine");
    expect(c).toContain("hearWord(tk.w, true)");
    expect(c).toContain("slow ? 0.75");
  });
});

describe("follow me as I read: the logic", () => {
  const line = "Son las diez de la mañana.";
  it("waits while the line is half read, moves on when its end is said", () => {
    expect(lineFinished(progress(line, spokenWords("son las diez")), 0)).toBe(false);
    expect(lineFinished(progress(line, spokenWords("son las diez de la manana")), 0)).toBe(true);
  });
  it("moves on after a pause only once a fair part was said, never on silence", () => {
    expect(lineFinished(progress(line, spokenWords("son las diez")), 2000)).toBe(true);
    expect(lineFinished(progress(line, spokenWords("son")), 2000)).toBe(false);
    expect(lineFinished(progress(line, []), 5000)).toBe(false);
  });
  it("carries words read past the end into the next line", () => {
    expect(spill(line, spokenWords("son las diez de la mañana estoy en un"))).toEqual(["estoy", "en", "un"]);
  });
  it("opens on reading aloud with one start button, and keeps listening after browser pauses", () => {
    const c = readFileSync("components/ReadAlong.tsx", "utf8");
    expect(c).toContain("useState(3)");
    expect(c).toContain("follow(0)");
    expect(c).toContain("sr.continuous = true");
    expect(c).toContain("keep what this line already heard and listen again");
  });
});

describe("the bookshelf (18 Dec)", () => {
  it("has at least 18 stories, six or more per level, each with its own cover", () => {
    expect(READINGS.length).toBeGreaterThanOrEqual(18);
    for (const lv of ["beginner", "intermediate", "advanced"] as const) expect(READINGS.filter((r) => r.level === lv).length, lv).toBeGreaterThanOrEqual(6);
    expect(new Set(READINGS.map((r) => r.cover)).size).toBe(READINGS.length);
    for (const r of READINGS) expect(r.lines.length, r.id).toBe(8);
    const c = readFileSync("components/StoryCover.tsx", "utf8");
    for (const r of READINGS) expect(c, r.cover).toContain(`case "${r.cover}":`);
    expect(readFileSync("app/leer/page.tsx", "utf8")).toContain("<StoryCover");
  });
});

describe("the alphabet shelf (18 Dec)", () => {
  it("shows every session as a picture card with its letters as blocks, on both alphabets", () => {
    const c = readFileSync("app/alphabet/[lang]/page.tsx", "utf8");
    expect(c).toContain("<AlphabetCover");
    expect(c).toContain('className="bookshelf alphashelf"');
    expect(readFileSync("components/AlphabetCover.tsx", "utf8")).not.toMatch(/<image|https?:\/\//);
  });
});

describe("the sounds shelf (18 Dec)", () => {
  it("shows every sound session as a picture card, on both courses", () => {
    const c = readFileSync("app/sounds/[lang]/page.tsx", "utf8");
    expect(c).toContain("<SoundCover");
    expect(c).toContain("bookshelf");
    expect(readFileSync("components/SoundCover.tsx", "utf8")).not.toMatch(/<image|https?:\/\//);
  });
});

describe("clutch phrases as a field guide (18 Dec)", () => {
  it("has a cover when empty and a picture card per saved phrase", () => {
    const c = readFileSync("app/frases/page.tsx", "utf8");
    expect(c).toContain("<GuideCover");
    expect(c).toContain("<PhraseBand");
    expect(c).toContain("toggleClutch(x)");
    expect(readFileSync("components/ClutchCover.tsx", "utf8")).not.toMatch(/<image|https?:\/\//);
  });
});

describe("the starting questions as picture cards (18 Dec)", () => {
  it("draws a cover for every language, level and goal", async () => {
    const { LEVELS, GOALS } = await import("../lib/profile");
    const c = readFileSync("components/ChoiceCover.tsx", "utf8");
    for (const k of ["learn-en", "learn-es", ...Object.keys(LEVELS), ...Object.keys(GOALS)]) expect(c, k).toContain(`case "${k}":`);
    expect(readFileSync("app/start/page.tsx", "utf8")).toContain("<PicChoice");
    expect(c).not.toMatch(/<image|https?:\/\//);
  });
});

describe("animated scene covers (18 Dec)", () => {
  it("every scene card has a moving cover of its place, and motion stops for reduced-motion users", () => {
    expect(readFileSync("app/escenas/page.tsx", "utf8")).toContain("<SceneCover");
    const c = readFileSync("components/SceneCover.tsx", "utf8");
    for (const s of ["park", "party", "pub", "cafe", "home"]) expect(c, s).toContain(`case "${s}":`);
    expect(c).not.toMatch(/<image|https?:\/\//);
    expect(allCss()).toContain("@media (prefers-reduced-motion: reduce) { .scene-cover * { animation: none !important; } }");
  });
});

describe("sound and alphabet sessions (18 Dec)", () => {
  it("open with an animated cover, and the how-it-works says repeat after me, not translate", () => {
    for (const f of ["app/sounds/[lang]/[group]/page.tsx", "app/alphabet/[lang]/[group]/page.tsx"]) expect(readFileSync(f, "utf8"), f).toContain("<SessionHero");
    expect(readFileSync("components/AlphabetPlayer.tsx", "utf8")).toContain('kind={set === "sounds" ? "sounds" : "letters"}');
    const m = readFileSync("components/MicCheck.tsx", "utf8");
    expect(readFileSync("lib/howto.ts", "utf8")).toContain("You hear a Spanish word, slowly."); // the steps moved to lib/howto.ts (18 Dec)
    expect(m).toContain("{steps.map(");
  });
});

describe("path steps with scene covers (18 Dec)", () => {
  it("every intermediate and advanced step on both courses gets a place and an icon", async () => {
    const { pathFor } = await import("../lib/profile");
    const { stepLook } = await import("../lib/step-look");
    for (const learn of ["en", "es"] as const)
      for (const level of ["intermediate", "advanced"] as const)
        for (const s of pathFor({ learn, level, goal: "fluent" })) {
          const l = stepLook(s.href);
          expect(["restaurant", "cafe", "pub", "home", "park", "party"], s.href).toContain(l.setting);
          expect(l.icon.length, s.href).toBeGreaterThan(0);
        }
    expect(readFileSync("app/start/page.tsx", "utf8")).toContain("<SceneCover {...stepLook(s.href)}");
  });
});

describe("also at your level, with pictures (18 Dec)", () => {
  it("the three boxes and every lesson and scene inside them have covers", () => {
    const c = readFileSync("app/start/page.tsx", "utf8");
    expect(c).toContain('<ChoiceCover kind="intermediate" />');
    expect(c).toContain('<ChoiceCover kind="fluent" />');
    expect(c).toContain('id="path-jump"');
    expect(c.match(/fstep pic later mini/g)?.length).toBe(2);
  });
});

describe("hints & tips cards with pictures (18 Dec)", () => {
  it("every hack card has a moving scene cover", () => {
    expect(readFileSync("components/TipList.tsx", "utf8")).toContain("<SceneCover setting={stepLook(i.href).setting}");
  });
});

describe("foundation steps with pictures (18 Dec)", () => {
  it("every foundation step on both courses gets a cover with something to show", async () => {
    const { FOUNDATION } = await import("../lib/foundation");
    const { foundationLook } = await import("../lib/foundation-look");
    for (const lang of ["en", "es"] as const)
      for (const s of FOUNDATION[lang]) {
        const l = foundationLook(s, lang);
        if (l.kind === "sound") expect(l.words.length, `${lang} ${s.n}`).toBeGreaterThan(0);
        if (l.kind === "letters") expect(l.letters.length).toBeGreaterThan(0);
      }
    expect(readFileSync("components/FoundationPath.tsx", "utf8")).toContain("fstep pic ${state}");
  });
});

describe("conversations as long moving banners (18 Dec)", () => {
  it("each Spanish conversation gets its own kind of place", async () => {
    const { ES_LESSONS } = await import("../content/spanish");
    const { wideKindFor } = await import("../lib/wide-kind");
    const kinds = ES_LESSONS.map((l) => wideKindFor(l.title));
    expect(new Set(kinds).size, kinds.join(",")).toBe(ES_LESSONS.length);
    expect(readFileSync("app/spanish/page.tsx", "utf8")).toContain('className="convocard"');
  });
});

describe("lessons start without a frozen wait (18 Dec)", () => {
  it("warms the device voice while idle and says 'getting the voice ready' until it speaks", () => {
    const a = readFileSync("lib/audio.ts", "utf8");
    expect(a).toContain("export function warmVoice(");
    expect(a).toContain("u.volume = 0;");
    const sp = readFileSync("components/SpanishPlayer.tsx", "utf8");
    expect(sp).toContain('useEffect(() => warmVoice("es"), [])');
    expect(sp).toContain("Getting the voice ready");
    expect(readFileSync("components/Player.tsx", "utf8")).toContain("warmVoice(\"en\"");
    expect(readFileSync("app/spanish/[id]/page.tsx", "utf8")).toContain('className="lessonbanner"');
  });
});
