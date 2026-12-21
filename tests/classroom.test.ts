import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { LESSONS, groupOf, lesson, lessonsFor, matchFaq, moreChecks, parts, rowFor, sayLines } from "../content/classroom";
import { levelOf } from "../lib/activity-level";
import { spanishTrack } from "../lib/track";

describe("Classroom (19 Dec)", () => {
  it("both courses, every tab filled, ids say the course and are unique", () => {
    expect(lessonsFor("es").length).toBe(17);
    expect(lessonsFor("en").length).toBe(14);
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(LESSONS.length);
    for (const c of ["es", "en"] as const) for (const g of ["foundations", "past", "local"] as const) expect(lessonsFor(c).filter((l) => groupOf(l) === g).length, `${c} ${g}`).toBeGreaterThan(1);
    for (const l of LESSONS) expect(l.id.startsWith(`${l.lang}_`)).toBe(true);
  });
  it("every beat, check and answer points at rows that exist; beats only show what's on the board", () => {
    for (const l of LESSONS) {
      const ids = new Set(l.board.flatMap((c) => c.rows.map((r) => r.id)));
      for (const b of l.beats) for (const id of [...b.show, ...(b.hl ?? [])]) expect(ids.has(id), `${l.id} ${id}`).toBe(true);
      for (const b of l.beats) for (const id of b.hl ?? []) expect(b.show.includes(id), `${l.id} hl ${id} not shown`).toBe(true);
      for (const c of l.checks) {
        expect(c.a).toBeLessThan(c.o.length);
        for (const id of c.hl) expect(ids.has(id)).toBe(true);
      }
      for (const f of l.faqs) for (const id of f.hl) expect(ids.has(id), `${l.id} faq ${f.id}`).toBe(true);
    }
  });
  it("plain words: no grammar terms in anything a learner hears or reads", () => {
    const JARGON = /\b(verb|verbo|preterite|pret[eé]rito|imperfect|imperfecto|participle|participio|conjugat|conjug|infinitive|infinitivo|subjunctive|subjuntivo|tense|tiempo verbal|copula|adjective|adjetivo|noun|sustantivo|pronoun|pronombre)\b/i;
    for (const l of LESSONS) {
      const text = JSON.stringify([l.title, l.board, l.beats, l.checks, l.faqs]);
      expect(text.match(JARGON)?.[0] ?? null, l.id).toBeNull();
    }
  });
  it("finds the prepared answer for common questions, in either language, and admits when it has none", () => {
    const se = LESSONS.find((l) => l.id === "es_ser_vs_estar_basics")!;
    expect(matchFaq(se, "What about when I talk about where something is?")?.id).toBe("where");
    expect(matchFaq(se, "¿y con los sentimientos, si estoy triste?")?.id).toBe("feel");
    expect(matchFaq(se, "is it permanent vs temporary?")?.id).toBe("forever");
    expect(matchFaq(se, "zzz qqq")).toBeNull();
    const fue = LESSONS.find((l) => l.id === "es_fue_ir_o_ser")!;
    expect(matchFaq(fue, "how do I say I went?")?.id).toBe("me");
    expect(matchFaq(fue, "why is it the same word?")?.id).toBe("why");
    const tell = LESSONS.find((l) => l.id === "en_say_or_tell")!;
    expect(matchFaq(tell, "¿y para contar un chiste?")?.id).toBe("story");
    // 20 Dec: the «a» before a person, not a place.
    const know = LESSONS.find((l) => l.id === "es_saber_conocer")!;
    expect(matchFaq(know, "Conozco a Madrid?")?.id).toBe("trap");
    expect(matchFaq(know, "why is there an a?")?.id).toBe("trap");
    expect(know.checks.length).toBe(6);
  });
  it("splits a line into the learner's language and «quoted» words in the language being learned", () => {
    expect(parts("Listen: «Soy profesora». Same.", "es")).toEqual([
      { t: "Listen:", lang: "en" },
      { t: "Soy profesora", lang: "es" },
      { t: ". Same.", lang: "en" },
    ]);
  });
  it("no AI, nothing sent; menus, level badge and the Spanish menu on Spanish lessons", () => {
    const src = readFileSync("components/Classroom.tsx", "utf8");
    expect(src).not.toMatch(/fetch\(|api\.anthropic/);
    const head = readFileSync("components/SiteHeader.tsx", "utf8");
    expect(head).toContain('href="/classroom?c=es"');
    expect(head).toContain('href="/classroom"');
    expect(levelOf("/classroom/es_fue_ir_o_ser")).toBeTruthy();
    expect(spanishTrack("/classroom/es_fue_ir_o_ser", null)).toBe(true);
    expect(spanishTrack("/classroom/en_make_or_do", null)).toBe(false);
  });
});

describe("Classroom, more lessons (19 Dec)", () => {
  it("each lesson's quick answers can be found by asking in plain words", () => {
    const ask = (id: string, q: string) => matchFaq(LESSONS.find((l) => l.id === id)!, q)?.id;
    expect(ask("es_por_para", "what about paying for something?")).toBe("money");
    expect(ask("es_saber_conocer", "how do I say nice to meet you")).toBe("meet");
    expect(ask("es_me_gusta", "how do I say I don't like it")).toBe("not");
    expect(ask("es_medico", "what if it's an emergency")).toBe("emergency");
    expect(ask("es_sonidos", "how do I roll the r")).toBe("roll");
    expect(ask("en_for_since", "¿y hace dos años?")).toBe("ago");
    expect(ask("en_polite", "¿qué significa cheers?")).toBe("cheers");
    // 20 Dec: the new pairs
    expect(ask("es_hay_esta", "how do I say there isn't any milk")).toBe("none");
    expect(ask("es_pedir_preguntar", "how do I order food in a restaurant")).toBe("order");
    expect(ask("es_muy_mucho", "why is it mucho calor?")).toBe("hot");
    expect(ask("es_estaba_estuvo", "can I say la fiesta estuvo genial")).toBe("verdict");
    expect(ask("en_been_went", "¿por qué no se dice I've been yesterday?")).toBe("yesterday");
    expect(ask("en_bored_boring", "¿y emocionado?")).toBe("excited");
    // Foundations is a full row of four twice on a computer
    expect(lessonsFor("es").filter((l) => groupOf(l) === "foundations").length).toBe(8);
  });
  it("every board line has its translation and each beat has something to say", () => {
    for (const l of LESSONS) {
      for (const c of l.board) for (const r of c.rows) expect(r.tr.trim().length, `${l.id} ${r.id}`).toBeGreaterThan(0);
      for (const b of l.beats) expect(b.say.includes("«"), `${l.id}: a beat with no example`).toBe(true);
    }
  });
});

describe("Classroom, drawn (19 Dec)", () => {
  it("answers the phone, exam and coffee questions", () => {
    const ask = (id: string, q: string) => matchFaq(LESSONS.find((l) => l.id === id)!, q)?.id;
    expect(ask("es_tu_usted", "¿Se usa dígame por teléfono?")).toBe("phone");
    expect(ask("es_tu_usted", "what about with the examiner in my oral exam?")).toBe("exam");
    expect(ask("es_pedir", "what's a cortado?")).toBe("coffee");
  });
  it("the teacher is drawn in the classroom, no audio or video files, no AI", () => {
    const src = readFileSync("components/Classroom.tsx", "utf8") + readFileSync("components/ClassScene.tsx", "utf8");
    expect(src).toContain("<ClassScene");
    expect(src).not.toMatch(/\.mp4|\.webm|fetch\(/);
  });
});

describe("Classroom polish (19 Dec)", () => {
  it("try it aloud uses the on-device check, says it's an estimate, keeps nothing", () => {
    const src = readFileSync("components/Classroom.tsx", "utf8");
    expect(src).toContain("modelHits(");
    expect(src).toMatch(/estimate, not a mark/);
    expect(src).not.toMatch(/fetch\(/);
    // Your own take only when "keep my last answer" is on, never in school mode, and only in memory.
    expect(src).toMatch(/keepAudio: mayKeep/);
    expect(src).toMatch(/keepTake && typeof MediaRecorder !== "undefined" && !\/\[\?&\]school=1/);
    expect(src).toContain("URL.revokeObjectURL(takeUrl.current)");
  });
  it("the phone answer explains ¿Sí?", () => {
    const l = LESSONS.find((x) => x.id === "es_tu_usted")!;
    expect(l.faqs.find((f) => f.id === "phone")!.say).toMatch(/just as polite/);
  });
});

describe("Strong beats (19 Dec)", () => {
  it("splits Spanish words and marks the strong beat from the spelling", async () => {
    const { syllables } = await import("../lib/syllables");
    const show = (w: string) => {
      const s = syllables(w);
      return s.parts.map((p, i) => (i === s.strong && s.parts.length > 1 ? p.toUpperCase() : p)).join("·");
    };
    for (const [w, want] of [["dígame", "DÍ·ga·me"], ["dime", "DI·me"], ["ahora", "a·HO·ra"], ["ciudad", "ciu·DAD"], ["día", "DÍ·a"], ["aeropuerto", "a·e·ro·PUER·to"], ["guitarra", "gui·TA·rra"], ["construir", "cons·TRUIR"], ["vacaciones", "va·ca·CIO·nes"], ["hoy", "hoy"]] as const) expect(show(w)).toBe(want);
  });
  it("answers the little-mark question", () => {
    const l = LESSONS.find((x) => x.id === "es_tu_usted")!;
    expect(matchFaq(l, "¿Por qué lleva tilde?")?.id).toBe("accent");
    expect(matchFaq(l, "is it formal?")?.id).toBe("when");
  });
});

describe("Classroom, third pass (19 Dec)", () => {
  it("raising your hand starts listening; a slim bar keeps the board in sight; four questions at first", () => {
    const src = readFileSync("components/Classroom.tsx", "utf8");
    expect(src).toMatch(/if \(rec\) setTimeout\(\(\) => void askOutLoud\(\), 0\)/);
    expect(src).toContain("IntersectionObserver");
    expect(src).toContain('qs.slice(0, phase === "questions" ? 3 : 4)'); // 20 Dec: three starters after the explanation
  });
  it("20 Dec: explain, then questions, then one check at a time, then a recap; ticks only from marked answers", () => {
    const src = readFileSync("components/Classroom.tsx", "utf8");
    // after the last beat she asks for questions, not straight into the checks
    expect(src).toMatch(/\n    toQuestions\(ac\);\n  \};/);
    for (const p of ['"questions"', '"recap"', "checks[cur]", "toRecap"]) expect(src).toContain(p);
    // step pills: heard (tint) for the explanation, ✓/✕ only from an answer
    expect(src).toContain('"heard"');
    expect(src).toMatch(/done \? \(ans\[n\] === c\.a \? "right" : "wrong"\)/);
    // the old dead end is gone
    expect(src).not.toContain("I don't have a ready answer");
  });
  it("20 Dec: a question with no prepared answer points at the board line it's about, never a guess", () => {
    const th = lesson("es_tener_hacer")!;
    expect(rowFor(th, "what about hace sol?")?.row.id).toBe("w2");
    expect(rowFor(th, "and tengo hambre?")?.row.id).toBe("t3");
    expect(rowFor(th, "why why why")).toBeNull();
    expect(rowFor(th, "zzz qqq")).toBeNull();
    const he = lesson("es_hay_esta")!;
    expect(rowFor(he, "las llaves?")?.row.id).toBe("e3");
  });
  it("21 Dec: a phase bar, a cold check with the board hidden, three speeds, and step-by-step", () => {
    const src = readFileSync("components/Classroom.tsx", "utf8");
    expect(src).toContain("cls-phases");
    expect(src).toMatch(/const cold = phase === "checks" && ans\[cur\] === undefined/);
    expect(src).toContain("show.includes(r.id) && !cold");
    expect(src).toContain("useState(0.9)"); // 21 Dec: calmer by default, 0.8 / 0.9 / 1
    expect(src).toContain("stepRef.current && k < l.beats.length - 1");
  });
  it("21 Dec: the teacher is a woman's voice in both languages, punctuation is never read out, and «Está abierto» is explained step by step", () => {
    const src = readFileSync("components/Classroom.tsx", "utf8");
    expect(src).not.toMatch(/voice: "a", flavour:/);
    expect((src.match(/voice: "a", sex: "f"/g) ?? []).length).toBeGreaterThanOrEqual(3);
    expect(parts("Listen: «La tienda está abierta». «La puerta está cerrada».", "es").map((p) => p.t)).toEqual(["Listen:", "La tienda está abierta", "La puerta está cerrada"]);
    for (const l of LESSONS) for (const b of l.beats) for (const p of parts(b.say, l.lang)) expect(/[\p{L}\p{N}]/u.test(p.t), `${l.id}: «${p.t}»`).toBe(true);
    const audio = readFileSync("lib/audio.ts", "utf8");
    expect(audio).toContain("function ofSex(");
    expect(lesson("es_estar_estados_resultados")!.beats.length).toBeGreaterThanOrEqual(6);
  });
  it("21 Dec: say every line yourself, more questions in every lesson, and new examples", () => {
    for (const l of LESSONS) {
      const more = moreChecks(l);
      if (l.board.length === 2 && !l.noSides) expect(more.length, l.id).toBeGreaterThanOrEqual(4);
      if (l.noSides) expect(more.length, l.id).toBe(0);
      if (!l.noSides && l.board.length === 2) expect(more.length, l.id).toBe(Math.min(6, l.board.flatMap((c) => c.rows).length + (l.extra?.length ?? 0)));
      for (const c of more) {
        expect(c.o.length).toBe(2);
        expect(c.a === 0 || c.a === 1).toBe(true);
        expect(c.why).toContain(c.q.replace(/[«»]/g, ""));
      }
      expect(new Set(more.map((c) => c.q)).size).toBe(more.length);
      expect(sayLines(l).length, l.id).toBeGreaterThanOrEqual(4);
    }
    const ea = lesson("es_estar_estados_resultados")!;
    expect(ea.extra!.length).toBeGreaterThanOrEqual(6);
    // the extra examples are on the right side: «está» lines on the left, «es» on the right
    for (const x of ea.extra!) expect(/(^|\s)(está|estoy)(\s|$)/i.test(x.t) ? 0 : 1, x.t).toBe(x.col);
    const src = readFileSync("components/Classroom.tsx", "utf8");
    expect(src).toContain('phase === "speak"');
    expect(src).toContain("modelHits(ln.t, heardIt)");
    expect(src).not.toMatch(/keepAudio: true|localStorage\.setItem\([^)]*said/);
  });
  it("21 Dec: every lesson has at least four new examples, on both sides, translated, never said on a 'sounds odd' side", () => {
    for (const l of LESSONS) {
      const ex = l.extra ?? [];
      expect(ex.length, l.id).toBeGreaterThanOrEqual(4);
      for (const x of ex) {
        expect(x.tr.trim().length, `${l.id}: ${x.t}`).toBeGreaterThan(0);
        expect(x.col < l.board.length, `${l.id}: ${x.t}`).toBe(true);
        // not already on the board
        expect(l.board.flatMap((c) => c.rows.map((r) => r.t)), `${l.id}: ${x.t}`).not.toContain(x.t);
      }
      if (!l.noSides) for (const col of [0, 1]) expect(ex.some((x) => x.col === col) || l.sayCols?.length === 1, `${l.id} side ${col}`).toBe(true);
    }
    for (const id of ["es_pedir", "en_polite"]) {
      const l = lesson(id)!;
      const said = sayLines(l).map((x) => x.t);
      for (const r of l.board[1]!.rows) expect(said, id).not.toContain(r.t);
      for (const x of l.extra!.filter((x) => x.col === 1)) expect(said, id).not.toContain(x.t);
    }
    // a spot check that the sides are right where they're easy to test
    const se = lesson("es_ser_vs_estar_basics")!;
    for (const x of se.extra!) expect(/(^|\s)(estoy|está)(\s|$)/i.test(x.t) ? 1 : 0, x.t).toBe(x.col);
    const hh = lesson("es_tener_hacer")!;
    for (const x of hh.extra!) expect(x.t.startsWith("Hace") ? 1 : 0, x.t).toBe(x.col);
  });
});
