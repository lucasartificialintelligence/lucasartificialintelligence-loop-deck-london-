import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { ES_TIPS, TIP_ING3, TIP_STORY, TIP_SHOULD, TIP_WAS, TIP_FIVE2, TIP_CRASH, TIP_PAIRS5, TIP_IT, TIP_OPINION, TIP_AL, TIP_ASK, TIP_BEEN, TIP_BEST, TIP_COMMANDS, TIP_COSA, TIP_FIVE, TIP_FOR, TIP_GOOD, TIP_HABER, TIP_QUE, TIP_PAIRS, TIP_PARA, TIP_PAST, TIP_SELF, TIP_STEER, TIP_YOU, TIP_YOUARE } from "../content/spanish-tips";
import { esLesson } from "../content/spanish";
import { gradeEs, type EsPrompt } from "../lib/spanish";
import { pathFor } from "../lib/profile";

const p = (id: string) => TIP_PAST.segments.find((s) => s.id === id) as EsPrompt;

describe("hints & tips: the 3-chunk past hack", () => {
  it("is a beginner hints-and-tips lesson with the formula card first", () => {
    expect(esLesson("esh1")).toBe(TIP_PAST);
    expect(TIP_PAST.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "past-tense", "1-minute-hack", "chunking"]));
    expect(TIP_PAST.card?.rows.map((r) => r.say)).toEqual(["Fui a", "Estaba", "Iba a"]);
    expect(TIP_PAST.card?.rule?.map((r) => r.to)).toEqual(["-ando", "-iendo", "-iendo"]);
    expect(readFileSync("app/spanish/[id]/page.tsx", "utf8")).toContain("<TipCard card={l.card} />");
  });

  it("drills every phrase and the -ando / -iendo swap out loud, with two new verbs", () => {
    const answers = TIP_PAST.segments.filter((s): s is EsPrompt => s.kind === "prompt").map((s) => s.answers[0]);
    for (const a of ["Fui a caminar", "Fui a correr", "Fui a la tienda", "Estaba caminando", "Estaba corriendo", "Iba a correr", "Iba a caminar", "Caminando", "Corriendo", "Abriendo", "Hablando", "Comiendo"]) expect(answers).toContain(a);
  });

  it("stays jargon-free", () => {
    const text = JSON.stringify(TIP_PAST).toLowerCase();
    for (const w of ["preterite", "imperfect", "gerund", "infinitive", "conjugat"]) expect(text).not.toContain(w);
  });

  it("names the estaba + unchanged word slip, and accepts cansado or cansada", () => {
    expect(gradeEs(p("p09"), ["estaba caminar"]).traps.map((t) => t.tag)).toContain("ing");
    expect(gradeEs(p("p09"), ["estaba caminando"]).score).toBeGreaterThanOrEqual(85);
    expect(gradeEs(p("p14"), ["iba a caminar en el parque pero estaba cansada"]).score).toBeGreaterThanOrEqual(85);
    expect(gradeEs(p("p14"), ["iba a caminar en el parque pero estaba cansado"]).traps).toEqual([]);
  });

  it("is offered to Spanish beginners after the foundation, and listed on /spanish", () => {
    expect(pathFor({ learn: "es", level: "beginner", goal: "conversation" }).map((s) => s.href)).toContain("/spanish/esh1");
    expect(readFileSync("app/spanish/page.tsx", "utf8")).toContain('id="tips"');
  });
});

describe("hints & tips: the 4 words (había, hay, habrá, habría)", () => {
  const q = (id: string) => TIP_HABER.segments.find((s) => s.id === id) as EsPrompt;

  it("follows the past hack, with the timeline card and the two rules", () => {
    expect(ES_TIPS.map((l) => l.id).slice(0, 2)).toEqual(["esh1", "esh2"]);
    expect(TIP_HABER.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "haber", "1-minute-hack", "high-frequency"]));
    expect(TIP_HABER.card?.rows.map((r) => r.say)).toEqual(["Había", "Hay", "Habrá", "Habría"]);
    expect(TIP_HABER.card?.rules?.join(" ")).toMatch(/never change/);
    expect(TIP_HABER.card?.rules?.join(" ")).toMatch(/silent/);
  });

  it("drills each word, its match-day example, and the check-in phrase", () => {
    const answers = TIP_HABER.segments.filter((s): s is EsPrompt => s.kind === "prompt").map((s) => s.answers[0]);
    for (const a of ["Había", "Hay", "Habrá", "Habría", "Ayer había mucha gente en el partido", "Hoy hay otro partido", "Mañana habrá un partido importante", "Habría más gente si las entradas fueran gratis", "¿Entendiste?"]) expect(answers).toContain(a);
    const sentences = TIP_HABER.segments.filter((s): s is EsPrompt => s.kind === "prompt" && s.answers[0]!.split(" ").length > 3);
    expect(sentences.every((s) => /partido|gente|aficionados|goles/.test(s.answers[0]!))).toBe(true);
  });

  it("names the plural slip, and stays jargon-free", () => {
    expect(gradeEs(q("p10"), ["habían muchos aficionados"]).traps.map((t) => t.tag)).toContain("never-changes");
    expect(gradeEs(q("p10"), ["había muchos aficionados"]).score).toBeGreaterThanOrEqual(85);
    const text = JSON.stringify(TIP_HABER).toLowerCase();
    for (const w of ["impersonal", "conditional", "subjunctive", "imperfect", "preterite"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: the conversation steering trick", () => {
  const r = (id: string) => TIP_STEER.segments.find((s) => s.id === id) as EsPrompt;
  const prompts = TIP_STEER.segments.filter((s): s is EsPrompt => s.kind === "prompt").map((s) => s.answers[0]!);

  it("comes third, with the strategy card first and the connectors card", () => {
    expect(ES_TIPS.map((l) => l.id).slice(0, 3)).toEqual(["esh1", "esh2", "esh3"]);
    expect(TIP_STEER.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "speaking-hack", "conversation-steering", "connectors"]));
    expect(TIP_STEER.card?.rows).toHaveLength(3);
    expect(TIP_STEER.card2?.rows.map((x) => x.say)).toEqual(["Primero…", "También…", "Y otra cosa…"]);
    expect(readFileSync("app/spanish/[id]/page.tsx", "utf8")).toContain("<TipCard card={l.card2} />");
  });

  it("walks the exchange in order, with ¿por qué? heard from the other person", () => {
    const order = ["Hola, ¿cómo estás?", "Tu país es mejor que mi país", "Primero, tu país tiene mejor comida", "También las playas son mejores", "Y otra cosa, prefiero la cultura"].map((a) => prompts.indexOf(a));
    expect(order.every((i, k) => i >= 0 && (k === 0 || i > order[k - 1]!))).toBe(true);
    expect(TIP_STEER.segments.some((s) => s.kind === "say" && s.lang === "es" && /por qué/i.test(s.text))).toBe(true);
    for (const c of ["Primero", "También", "Y otra cosa"]) expect(prompts).toContain(c);
  });

  it("checks mejor and mejores, and stays jargon-free", () => {
    expect(gradeEs(r("p10"), ["las playas son mejor"]).traps.map((t) => t.tag)).toContain("mejores");
    expect(gradeEs(r("p10"), ["las playas son mejores"]).score).toBeGreaterThanOrEqual(85);
    const text = JSON.stringify(TIP_STEER).toLowerCase();
    for (const w of ["comparative", "adjective", "plural agreement", "conjunction"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: the best and the worst (el / la / lo)", () => {
  const q = (id: string) => TIP_BEST.segments.find((s) => s.id === id) as EsPrompt;
  const answers = TIP_BEST.segments.filter((s): s is EsPrompt => s.kind === "prompt").map((s) => s.answers[0]!);

  it("comes fourth, with the mirror card, the rule of thumb and its exceptions", () => {
    expect(ES_TIPS.map((l) => l.id).slice(0, 4)).toEqual(["esh1", "esh2", "esh3", "esh4"]);
    expect(TIP_BEST.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "mejor", "peor", "articles", "1-minute-hack"]));
    expect(TIP_BEST.card?.rows.map((r) => r.say)).toEqual(["el mejor · el peor", "la mejor · la peor", "lo mejor · lo peor"]);
    const rules = TIP_BEST.card!.rules!.join(" ");
    for (const w of ["el día", "la mano", "before", "meh-HOR", "peh-OR"]) expect(rules).toContain(w);
  });

  it("drills all six, choosing between two, and mejor / peor before the word", () => {
    for (const a of ["El mejor coche", "La mejor cerveza", "Es lo mejor", "El peor coche", "La peor cerveza", "Es lo peor"]) expect(answers).toContain(a);
    expect(TIP_BEST.segments.filter((s): s is EsPrompt => s.kind === "prompt" && / or /.test(s.cue))).toHaveLength(3);
    expect(gradeEs(q("p10"), ["el coche mejor"]).traps.map((t) => t.tag)).toContain("before");
  });

  it("names el / la / lo slips, and passes the right ones", () => {
    expect(gradeEs(q("p02"), ["el mejor cerveza"]).traps.map((t) => t.tag)).toContain("el-la-lo");
    expect(gradeEs(q("p03"), ["es el mejor"]).traps.map((t) => t.tag)).toContain("el-la-lo");
    expect(gradeEs(q("p07"), ["la mejor cerveza"]).traps).toEqual([]);
    expect(gradeEs(q("p07"), ["la mejor cerveza"]).score).toBeGreaterThanOrEqual(85);
    expect(gradeEs(q("p09"), ["es lo mejor"]).traps).toEqual([]);
    // What learners see and hear (the tags, e.g. "articles", are for filing only).
    const text = JSON.stringify({ ...TIP_BEST, tags: [] }).toLowerCase();
    for (const w of ["article", "adjective", "neuter", "superlative"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: 4 pairs not to confuse", () => {
  const q = (id: string) => TIP_PAIRS.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_PAIRS.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes fifth, with the 4-pair card first", () => {
    expect(ES_TIPS.map((l) => l.id).slice(0, 5)).toEqual(["esh1", "esh2", "esh3", "esh4", "esh5"]);
    expect(TIP_PAIRS.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "word-pairs", "vocabulary", "1-minute-hack"]));
    expect(TIP_PAIRS.card?.rows.map((r) => r.say)).toEqual(["tiempo · vez", "tomar · llevar", "salir · dejar", "cualquier · cualquiera"]);
  });

  it("uses medicina or medicamento, never 'medicamenta'", () => {
    expect(JSON.stringify(TIP_PAIRS)).not.toContain("medicamenta");
    expect(all).toEqual(expect.arrayContaining(["Voy a tomar mi medicina", "Voy a tomar mi medicamento"]));
  });

  it("practises every example and choosing in context", () => {
    for (const a of ["No tengo tiempo", "Necesito más tiempo", "Iré la próxima vez", "Voy a tomar un taxi", "Voy a llevar la cerveza a la fiesta", "Quiero salir de la fiesta", "Voy a dejar mi maleta", "Cualquier cerveza", "Cualquier mujer", "Cualquiera"]) expect(all).toContain(a);
    expect(TIP_PAIRS.segments.findIndex((s) => s.id === "s11")).toBeGreaterThan(0);
  });

  it("names the wrong word of a pair", () => {
    expect(gradeEs(q("p06"), ["voy a tomar la cerveza a la fiesta"]).traps.map((t) => t.tag)).toContain("pair");
    expect(gradeEs(q("p09"), ["cualquiera cerveza"]).traps.map((t) => t.tag)).toContain("pair");
    expect(gradeEs(q("p07"), ["quiero dejar la fiesta"]).traps.map((t) => t.tag)).toContain("pair");
    expect(gradeEs(q("p04"), ["voy a coger un taxi"]).score).toBeGreaterThanOrEqual(85);
    const text = JSON.stringify({ ...TIP_PAIRS, tags: [] }).toLowerCase();
    for (const w of ["noun", "adjective", "apocop", "verb"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: para or por", () => {
  const q = (id: string) => TIP_PARA.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_PARA.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes sixth, with the quick-decision card first", () => {
    expect(ES_TIPS.map((l) => l.id).slice(0, 6)).toEqual(["esh1", "esh2", "esh3", "esh4", "esh5", "esh6"]);
    expect(TIP_PARA.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "para-vs-por", "prepositions", "1-minute-hack"]));
    expect(TIP_PARA.card?.rows.map((r) => r.say)).toEqual(["para", "por", "por"]);
    expect(TIP_PARA.card?.lead).toMatch(/When in doubt, para/);
    expect(TIP_PARA.card?.rules?.join(" ")).toMatch(/more uses/);
  });

  it("drills the examples and choosing across tables, people, time and prices", () => {
    for (const a of ["Una mesa para dos", "Es para mi padre", "Es para mi amigo", "Caminé por dos horas", "Compré la cerveza por tres dólares", "Una mesa para cuatro", "Compré el café por dos euros"]) expect(all).toContain(a);
  });

  it("names para / por slips and accepts the Spain way of saying time spent", () => {
    expect(gradeEs(q("p01"), ["una mesa por dos"]).traps.map((t) => t.tag)).toContain("para-por");
    expect(gradeEs(q("p04"), ["caminé para dos horas"]).traps.map((t) => t.tag)).toContain("para-por");
    expect(gradeEs(q("p10"), ["compré el café para dos euros"]).traps.map((t) => t.tag)).toContain("para-por");
    expect(gradeEs(q("p04"), ["caminé dos horas"]).score).toBeGreaterThanOrEqual(85);
    const text = JSON.stringify({ ...TIP_PARA, tags: [] }).toLowerCase();
    for (const w of ["preposition", "preterite", "duration", "exchange"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: quick commands", () => {
  const q = (id: string) => TIP_COMMANDS.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_COMMANDS.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes seventh, with the quick-swap card, por favor and the honest caveat", () => {
    expect(ES_TIPS.map((l) => l.id).slice(0, 7)).toEqual(["esh1", "esh2", "esh3", "esh4", "esh5", "esh6", "esh7"]);
    expect(TIP_COMMANDS.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "commands", "verbs", "30-second-hack"]));
    expect(TIP_COMMANDS.card?.rows.map((r) => r.say)).toEqual(["-ar → -a", "-er / -ir → -e"]);
    const rules = TIP_COMMANDS.card!.rules!.join(" ");
    expect(rules).toContain("por favor");
    expect(rules).toMatch(/ven, pon, haz/);
  });

  it("opens with the full hook, drills each swap and the door, then new words", () => {
    expect((TIP_COMMANDS.segments[0] as { text: string }).text).toMatch(/^Here's how to tell people to do things in Spanish in under 30 seconds/);
    for (const a of ["Mira", "Escucha", "Come", "Abre", "Abre la puerta", "Habla", "Bebe", "Escribe"]) expect(all).toContain(a);
  });

  it("names the unchanged word, and stays jargon-free", () => {
    expect(gradeEs(q("p01"), ["mirar"]).traps.map((t) => t.tag)).toContain("command");
    expect(gradeEs(q("p05"), ["abre la puerta"]).score).toBeGreaterThanOrEqual(85);
    const text = JSON.stringify({ ...TIP_COMMANDS, tags: [] }).toLowerCase();
    for (const w of ["imperative", "infinitive", "affirmative", "tú form", "verb"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: the la cosa hack", () => {
  const q = (id: string) => TIP_COSA.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_COSA.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes eighth, with the two templates, the -a note and the para link", () => {
    expect(ES_TIPS.map((l) => l.id).slice(0, 8)).toEqual(["esh1", "esh2", "esh3", "esh4", "esh5", "esh6", "esh7", "esh8"]);
    expect(TIP_COSA.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "speaking-hack", "vocabulary-shortcut", "cosa", "1-minute-hack"]));
    expect(TIP_COSA.card?.rows.map((r) => r.say)).toEqual(["la cosa + what it's like", "la cosa para + action word"]);
    const rules = TIP_COSA.card!.rules!.join(" ");
    for (const w of ["las cosas", "blanca y negra", "para or por"]) expect(rules).toContain(w);
  });

  it("describes tree, cow, fork and straw, then new words, and closes with the hook", () => {
    for (const a of ["La cosa grande en el bosque", "La cosa blanca y negra con leche", "La cosa para comer", "La cosa para beber", "La cosa para abrir la puerta", "La cosa para escribir"]) expect(all).toContain(a);
    const last = TIP_COSA.segments[TIP_COSA.segments.length - 1] as { text: string };
    expect(last.text).toMatch(/Learn the word cosa and never get stuck mid-sentence again/);
  });

  it("catches el cosa and a describing word left in -o", () => {
    expect(gradeEs(q("p03"), ["el cosa para comer"]).traps.map((t) => t.tag)).toContain("el-la-lo");
    expect(gradeEs(q("p02"), ["la cosa blanco y negro con leche"]).traps.map((t) => t.tag)).toContain("gender");
    expect(gradeEs(q("p03"), ["la cosa para comer"]).score).toBeGreaterThanOrEqual(85);
    const text = JSON.stringify({ ...TIP_COSA, tags: [] }).toLowerCase();
    for (const w of ["circumlocution", "noun", "infinitive", "adjective"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: 5 rules your teacher hasn't taught you", () => {
  const q = (id: string) => TIP_FIVE.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_FIVE.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes ninth, with the 5-rule card and its notes", () => {
    expect(ES_TIPS.map((l) => l.id).slice(0, 9)).toEqual(["esh1", "esh2", "esh3", "esh4", "esh5", "esh6", "esh7", "esh8", "esh9"]);
    expect(TIP_FIVE.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "hace", "personal-a", "llevo", "would-hack", "1-minute-hack"]));
    expect(TIP_FIVE.card?.rows).toHaveLength(5);
    const rules = TIP_FIVE.card!.rules!.join(" ");
    for (const w of ["¿cómo de grande es?", "speed bump", "trabajando", "don't chop"]) expect(rules).toContain(w);
  });

  it("drills all 8 examples", () => {
    for (const a of ["Hace una semana", "¿Qué tan grande es?", "¿Qué tan caro es?", "Invité a mi hermana", "Ayudé a mi hermano", "Llevo dos semanas trabajando", "Llevo tres horas estudiando", "Caminaría", "Comería"]) expect(all).toContain(a);
  });

  it("accepts Spain's way, and names each slip", () => {
    expect(gradeEs(q("p03"), ["¿cómo de grande es?"]).score).toBeGreaterThanOrEqual(85);
    expect(gradeEs(q("p04"), ["¿cuánto cuesta?"]).score).toBeGreaterThanOrEqual(85);
    expect(gradeEs(q("p08"), ["llevo trabajando dos semanas"]).score).toBeGreaterThanOrEqual(85);
    expect(gradeEs(q("p05"), ["invité mi hermana"]).traps.map((t) => t.tag)).toContain("personal-a");
    expect(gradeEs(q("p01"), ["una semana hace"]).traps.map((t) => t.tag)).toContain("hace");
    expect(gradeEs(q("p11"), ["caminía"]).traps.map((t) => t.tag)).toContain("would");
    const text = JSON.stringify({ ...TIP_FIVE, tags: [] }).toLowerCase();
    for (const w of ["conditional", "infinitive", "adjective", "direct object", "gerund"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: the 4 meanings of que", () => {
  const q = (id: string) => TIP_QUE.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_QUE.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes tenth, with the 4-job card, the accent note and the link to qué tan", () => {
    expect(ES_TIPS.map((l) => l.id).slice(0, 10)).toEqual(["esh1", "esh2", "esh3", "esh4", "esh5", "esh6", "esh7", "esh8", "esh9", "esh10"]);
    expect(TIP_QUE.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "que", "high-frequency", "comparisons", "1-minute-hack"]));
    expect(TIP_QUE.card?.rows).toHaveLength(4);
    const rules = TIP_QUE.card!.rules!.join(" ");
    for (const w of ["keh", "accent", "never drops que", "qué tan"]) expect(rules).toContain(w);
  });

  it("drills all seven examples, then a spot-the-job round", () => {
    for (const a of ["¿Qué quieres?", "¿Qué tienes?", "Mi equipo es mejor que tu equipo", "Creo que tengo razón", "Sabes que es importante", "¡Qué grande!", "¡Qué caro!"]) expect(all).toContain(a);
    expect(TIP_QUE.segments.some((s) => s.kind === "say" && /spot the job/i.test(s.text))).toBe(true);
    expect(JSON.stringify(TIP_QUE)).not.toMatch(/That so/);
  });

  it("names a dropped que and 'mejor de'", () => {
    expect(gradeEs(q("p04"), ["creo tengo razón"]).traps.map((t) => t.tag)).toContain("que");
    expect(gradeEs(q("p03"), ["mi equipo es mejor de tu equipo"]).traps.map((t) => t.tag)).toContain("que");
    expect(gradeEs(q("p04"), ["creo que tengo razón"]).score).toBeGreaterThanOrEqual(85);
    const text = JSON.stringify({ ...TIP_QUE, tags: [] }).toLowerCase();
    for (const w of ["conjunction", "relative pronoun", "clause", "adjective", "comparative"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: he sido or he estado", () => {
  const q = (id: string) => TIP_BEEN.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_BEEN.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes eleventh, with the two-way card, the silent h and the links back", () => {
    expect(ES_TIPS.map((l) => l.id).slice(0, 11)).toEqual(["esh1", "esh2", "esh3", "esh4", "esh5", "esh6", "esh7", "esh8", "esh9", "esh10", "esh11"]);
    expect(TIP_BEEN.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "he-sido", "he-estado", "present-perfect", "1-minute-hack"]));
    expect(TIP_BEEN.card?.rows.map((r) => r.say)).toEqual(["He sido", "He estado"]);
    const rules = TIP_BEEN.card!.rules!.join(" ");
    for (const w of ["silent", "soy and estoy", "estudiando", "profesora"]) expect(rules).toContain(w);
  });

  it("drills all six examples, then a choosing round", () => {
    for (const a of ["He sido profesor", "He sido piloto", "He sido cantante", "He estado feliz", "He estado en Colombia", "He estado estudiando español", "He sido profesora"]) expect(all).toContain(a);
    expect(all).toEqual(expect.arrayContaining(["He estado cansado", "He sido estudiante", "He estado en Madrid"]));
  });

  it("names the wrong one, and stays jargon-free", () => {
    expect(gradeEs(q("p04"), ["he sido feliz"]).traps.map((t) => t.tag)).toContain("ser-estar");
    expect(gradeEs(q("p01"), ["he estado profesor"]).traps.map((t) => t.tag)).toContain("ser-estar");
    expect(gradeEs(q("p01"), ["he sido profesora"]).score).toBeGreaterThanOrEqual(85);
    const text = JSON.stringify({ ...TIP_BEEN, tags: [] }).toLowerCase();
    for (const w of ["present perfect", "participle", "auxiliary", "ser vs"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: bueno or bien, malo or mal", () => {
  const q = (id: string) => TIP_GOOD.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_GOOD.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes twelfth, with the mirror card, buena / mala and the estar note", () => {
    expect(ES_TIPS.map((l) => l.id).slice(0, 12)).toEqual(["esh1", "esh2", "esh3", "esh4", "esh5", "esh6", "esh7", "esh8", "esh9", "esh10", "esh11", "esh12"]);
    expect(TIP_GOOD.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "bueno-bien", "malo-mal", "word-pairs", "1-minute-hack"]));
    expect(TIP_GOOD.card?.rows.map((r) => r.say)).toEqual(["bueno · malo", "bien · mal"]);
    const rules = TIP_GOOD.card!.rules!.join(" ");
    for (const w of ["buena", "never change", "estoy bien"]) expect(rules).toContain(w);
  });

  it("drills all eight examples and closes with the hook", () => {
    for (const a of ["El hombre es bueno", "El equipo es bueno", "Ella canta bien", "Hablamos español bien", "El hombre es malo", "El equipo es malo", "Ella canta mal", "Hablamos español mal"]) expect(all).toContain(a);
    const last = TIP_GOOD.segments[TIP_GOOD.segments.length - 1] as { text: string };
    expect(last.text).toMatch(/^And if you want to remember it fast/);
  });

  it("names the classic slip, and stays jargon-free", () => {
    expect(gradeEs(q("p03"), ["ella canta bueno"]).traps.map((t) => t.tag)).toContain("bueno-bien");
    expect(gradeEs(q("p05"), ["el hombre es mal"]).traps.map((t) => t.tag)).toContain("bueno-bien");
    expect(gradeEs(q("p04"), ["hablamos bien español"]).score).toBeGreaterThanOrEqual(85);
    const text = JSON.stringify({ ...TIP_GOOD, tags: [] }).toLowerCase();
    for (const w of ["adjective", "adverb", "agreement"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: tú, te or ti", () => {
  const q = (id: string) => TIP_YOU.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_YOU.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes thirteenth, with the 3-way card and its notes", () => {
    expect(ES_TIPS.map((l) => l.id).slice(0, 13)).toEqual(["esh1", "esh2", "esh3", "esh4", "esh5", "esh6", "esh7", "esh8", "esh9", "esh10", "esh11", "esh12", "esh13"]);
    expect(TIP_YOU.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "pronouns", "tu-te-ti", "30-second-hack"]));
    expect(TIP_YOU.card?.rows.map((r) => r.say)).toEqual(["Tú", "Te", "Ti"]);
    const rules = TIP_YOU.card!.rules!.join(" ");
    for (const w of ["your", "never has an accent", "jumps in front", "es por ti", "contigo"]) expect(rules).toContain(w);
  });

  it("drills all nine examples, then a picking round", () => {
    for (const a of ["Tú caminas", "Tú hablas", "Tú comes", "Te compré la pizza", "Te di la cerveza", "Es para ti", "Viene de ti", "Es por ti", "Creo en ti"]) expect(all).toContain(a);
    expect(all).toEqual(expect.arrayContaining(["Este café es para ti", "Te compré un café", "Contigo"]));
  });

  it("names 'para tú', 'tú compré' and 'con ti', and stays jargon-free", () => {
    expect(gradeEs(q("p06"), ["es para tú"]).traps.map((t) => t.tag)).toContain("tu-te-ti");
    expect(gradeEs(q("p04"), ["tú compré la pizza"]).traps.map((t) => t.tag)).toContain("tu-te-ti");
    expect(gradeEs(q("p13"), ["con ti"]).traps.map((t) => t.tag)).toContain("tu-te-ti");
    expect(gradeEs(q("p01"), ["caminas"]).score).toBeGreaterThanOrEqual(85);
    const text = JSON.stringify({ ...TIP_YOU, tags: [] }).toLowerCase();
    for (const w of ["pronoun", "subject", "object", "preposition"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: eres or estás", () => {
  const q = (id: string) => TIP_YOUARE.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_YOUARE.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes fourteenth, with the two-way card and the job tip", () => {
    expect(ES_TIPS.map((l) => l.id).slice(0, 14)).toEqual(["esh1", "esh2", "esh3", "esh4", "esh5", "esh6", "esh7", "esh8", "esh9", "esh10", "esh11", "esh12", "esh13", "esh14"]);
    expect(TIP_YOUARE.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "ser-vs-estar", "eres-estas", "1-minute-hack"]));
    expect(TIP_YOUARE.card?.rows.map((r) => r.say)).toEqual(["Eres", "Estás"]);
    const rules = TIP_YOUARE.card!.rules!.join(" ");
    for (const w of ["No un or una before a job", "he sido", "-ando"]) expect(rules).toContain(w);
  });

  it("drills all seven examples, a choosing round, and closes with the hook", () => {
    for (const a of ["Eres piloto", "Eres profesor", "Eres un hombre", "Eres una mujer", "Estás feliz", "Estás en España", "Estás caminando"]) expect(all).toContain(a);
    const last = TIP_YOUARE.segments[TIP_YOUARE.segments.length - 1] as { text: string };
    expect(last.text).toMatch(/Hopefully that clears up eres and estás for good!/);
  });

  it("names the wrong one and 'un' before a job, and stays jargon-free", () => {
    expect(gradeEs(q("p06"), ["eres en España"]).traps.map((t) => t.tag)).toContain("ser-estar");
    expect(gradeEs(q("p01"), ["eres un piloto"]).traps.map((t) => t.tag)).toContain("job");
    expect(gradeEs(q("p03"), ["eres un hombre"]).traps).toEqual([]);
    expect(gradeEs(q("p07"), ["estás caminando"]).score).toBeGreaterThanOrEqual(85);
    const text = JSON.stringify({ ...TIP_YOUARE, tags: [] }).toLowerCase();
    for (const w of ["copula", "permanent", "temporary", "progressive"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: me, te, se, nos", () => {
  const q = (id: string) => TIP_SELF.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_SELF.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes fifteenth, with the clarification card and its notes", () => {
    expect(ES_TIPS.map((l) => l.id)[14]).toBe("esh15");
    expect(TIP_SELF.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "reflexive-verbs", "me-te-se-nos", "1-minute-hack"]));
    expect(TIP_SELF.card?.rows.map((r) => r.say)).toEqual(["me", "te", "se", "nos"]);
    expect(TIP_SELF.card?.lead).toMatch(/who did you shave/);
    const rules = TIP_SELF.card!.rules!.join(" ");
    for (const w of ["himself, herself and themselves", "right in front", "bañaron al perro"]) expect(rules).toContain(w);
  });

  it("drills me afeité, se bañaron, the contrast and every little word", () => {
    for (const a of ["Me afeité", "Se bañaron", "Bañaron al perro", "Te afeitaste", "Se afeitó", "Se bañó", "Nos bañamos"]) expect(all).toContain(a);
    expect(gradeEs(q("p01"), ["me afeité"]).score).toBeGreaterThanOrEqual(85);
    expect(gradeEs(q("p01"), ["afeité"]).score).toBeLessThan(85);
  });

  it("stays jargon-free", () => {
    // The owner titled it with the grammar word; everything the learner hears and practises stays plain.
    const text = JSON.stringify({ ...TIP_SELF, tags: [], title: "" }).toLowerCase();
    for (const w of ["reflexive", "pronoun", "infinitive", "-se verb"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: why ¿, and how to ask questions", () => {
  const all = TIP_ASK.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes sixteenth, with the why-¿ card and an honest note on what the phone can hear", () => {
    expect(ES_TIPS.map((l) => l.id)[15]).toBe("esh16");
    expect(TIP_ASK.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "questions", "punctuation", "intonation", "1-minute-hack"]));
    const rules = TIP_ASK.card!.rules!.join(" ");
    for (const w of ["warns you at the start", "long questions", "texts", "can't hear the rise"]) expect(rules).toContain(w);
    expect((TIP_ASK.segments[0] as { text: string }).text).toMatch(/come across upside-down question marks/);
  });

  it("drills both pairs as statement and question, then a long question and new ones", () => {
    for (const a of ["Puedo jugar", "¿Puedo jugar?", "Tienes un perro", "¿Tienes un perro?", "¿Quieres venir a la fiesta conmigo esta noche?", "¿Tienes tiempo?"]) expect(all).toContain(a);
    const text = JSON.stringify({ ...TIP_ASK, tags: [] }).toLowerCase();
    for (const w of ["intonation", "inversion", "auxiliary", "interrogative"]) expect(text).not.toContain(w);
  });

  it("shows beginners only the next hint & tip on the start path, with a link to all", () => {
    const fp = readFileSync("components/FoundationPath.tsx", "utf8");
    expect(fp).toContain("nextTip");
    expect(fp).toContain('"/spanish#tips"');
  });
});

describe("hints & tips: who it's done for (me, te, le, nos, les)", () => {
  const q = (id: string) => TIP_FOR.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_FOR.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes seventeenth, with the word-order card and its notes", () => {
    expect(ES_TIPS.map((l) => l.id)[16]).toBe("esh17");
    expect(TIP_FOR.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "me-te-le-nos-les", "word-order", "1-minute-hack"]));
    expect(TIP_FOR.card?.rows.map((r) => r.say)).toEqual(["me", "te", "le", "nos", "les"]);
    const rules = TIP_FOR.card!.rules!.join(" ");
    for (const w of ["him and her", "him I bought the beer", "te compré la pizza", "caramelos"]) expect(rules).toContain(w);
  });

  it("drills both examples from the base phrase, then le or les", () => {
    for (const a of ["Compré la cerveza", "Le compré la cerveza", "Di los dulces", "Les di los dulces", "Le di los dulces", "Les compré la cerveza", "Te compré la pizza"]) expect(all).toContain(a);
    expect(gradeEs(q("p04"), ["les di los caramelos"]).score).toBeGreaterThanOrEqual(85);
  });

  it("names the little word after the doing word, and le for les", () => {
    expect(gradeEs(q("p02"), ["compré le la cerveza"]).traps.map((t) => t.tag)).toContain("in-front");
    expect(gradeEs(q("p04"), ["le di los dulces"]).traps.length).toBeGreaterThan(0);
    const text = JSON.stringify({ ...TIP_FOR, tags: [] }).toLowerCase();
    for (const w of ["indirect", "object", "pronoun"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: what al means", () => {
  const q = (id: string) => TIP_AL.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_AL.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes after who it's done for, with the melt card, a la, del and the refresher", () => {
    expect(ES_TIPS.map((l) => l.id)[17]).toBe("esh18");
    expect(TIP_AL.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "al", "contractions", "articles", "1-minute-hack"]));
    expect(TIP_AL.card?.rows.map((r) => r.say)).toEqual(["a + el = al", "a la", "de + el = del"]);
    const rules = TIP_AL.card!.rules!.join(" ");
    for (const w of ["stoppity-starty", "el parque", "la playa", "Fui a"]) expect(rules).toContain(w);
  });

  it("contrasts la places and el places, then del", () => {
    for (const a of ["Fui a la playa", "Fui a la fiesta", "Fui al parque", "Voy al estadio", "Salgo del parque"]) expect(all).toContain(a);
  });

  it("names 'a el' and 'de el', and stays jargon-free", () => {
    expect(gradeEs(q("p03"), ["fui a el parque"]).traps.map((t) => t.tag)).toContain("al");
    expect(gradeEs(q("p09"), ["salgo de el parque"]).traps.map((t) => t.tag)).toContain("al");
    expect(gradeEs(q("p03"), ["fui al parque"]).score).toBeGreaterThanOrEqual(85);
    const text = JSON.stringify({ ...TIP_AL, tags: [] }).toLowerCase();
    for (const w of ["contraction", "definite article", "masculine", "feminine"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: how to give an opinion", () => {
  const q = (id: string) => TIP_OPINION.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_OPINION.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes after al, with the 2-step card and the keep-the-de warning", () => {
    expect(ES_TIPS.map((l) => l.id)[18]).toBe("esh19");
    expect(TIP_OPINION.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "opinions", "conversation-hacks", "agree-disagree", "1-minute-hack"]));
    expect(TIP_OPINION.card?.rows).toHaveLength(2);
    const rules = TIP_OPINION.card!.rules!.join(" ");
    for (const w of ["Keep the de", "estar", "Para mí has an accent", "que", "El mejor país"]) expect(rules).toContain(w);
  });

  it("drills each chunk and builds the full Mexico answer, with the missing es fixed", () => {
    for (const a of ["Estoy de acuerdo", "No estoy de acuerdo", "Para mí", "Pienso que", "En mi opinión", "Para mí, México es el mejor país", "Pienso que la comida es muy rica"]) expect(all).toContain(a);
    expect(all.some((a) => /comida muy rica/.test(a))).toBe(false);
    expect(gradeEs(q("p08"), ["pienso que la comida muy rica"]).traps.length).toBeGreaterThan(0);
    expect(gradeEs(q("p09"), ["y en mi opinión la gente es súper amable"]).score).toBeGreaterThanOrEqual(85);
  });

  it("names 'estoy acuerdo' and 'soy de acuerdo', and stays jargon-free", () => {
    expect(gradeEs(q("p01"), ["estoy acuerdo"]).traps.map((t) => t.tag)).toContain("de-acuerdo");
    expect(gradeEs(q("p01"), ["soy de acuerdo"]).traps.map((t) => t.tag)).toContain("ser-estar");
    const text = JSON.stringify({ ...TIP_OPINION, tags: [] }).toLowerCase();
    for (const w of ["subjunctive", "conjunction", "clause", "verb phrase"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: two ways to say it (lo or la)", () => {
  const q = (id: string) => TIP_IT.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_IT.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes after the opinion builder, with the 2-way card and its notes", () => {
    expect(ES_TIPS.map((l) => l.id)[19]).toBe("esh20");
    expect(TIP_IT.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "lo-la", "pronouns", "gender", "1-minute-hack"]));
    expect(TIP_IT.card?.rows.map((r) => r.say)).toEqual(["-lo", "-la"]);
    const rules = TIP_IT.card!.rules!.join(" ");
    for (const w of ["lo compro", "the best and the worst", "el piso", "la cosa"]) expect(rules).toContain(w);
  });

  it("converts both full phrases, then quick swaps and the one-word case", () => {
    for (const a of ["Quiero comprar el apartamento", "Quiero comprarlo", "Quiero comprar la casa", "Quiero comprarla", "Quiero beberlo", "Quiero abrirla", "Lo compro", "La compro"]) expect(all).toContain(a);
  });

  it("names the wrong one, accepts lo quiero comprar, and stays jargon-free", () => {
    expect(gradeEs(q("p02"), ["quiero comprarla"]).traps.map((t) => t.tag)).toContain("lo-la");
    expect(gradeEs(q("p04"), ["quiero comprarlo"]).traps.map((t) => t.tag)).toContain("lo-la");
    expect(gradeEs(q("p02"), ["lo quiero comprar"]).score).toBeGreaterThanOrEqual(85);
    const text = JSON.stringify({ ...TIP_IT, tags: [] }).toLowerCase();
    for (const w of ["clitic", "infinitive", "direct object", "masculine", "feminine"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: 5 more pairs", () => {
  const q = (id: string) => TIP_PAIRS5.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_PAIRS5.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes after lo or la, with the 5-pair cheat sheet (enseñar spelt right)", () => {
    expect(ES_TIPS.map((l) => l.id)[20]).toBe("esh21");
    expect(TIP_PAIRS5.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "word-pairs", "troubleshooting", "vocabulary", "1-minute-hack"]));
    expect(TIP_PAIRS5.card?.rows.map((r) => r.say)).toEqual(["divertido · gracioso", "sombrero · gorra", "mucho · muy", "buscar · encontrar", "aprender · enseñar"]);
    expect(JSON.stringify(TIP_PAIRS5)).not.toContain("ññ");
    expect(TIP_PAIRS5.card!.rules!.join(" ")).toContain("never buscar por");
  });

  it("drills every pair and the four example sentences", () => {
    for (const a of ["Comí mucho", "Estoy muy cansado", "Estoy muy cansada", "Quiero buscar mis llaves", "Quiero encontrar mis llaves", "La fiesta es divertida", "Mi amigo es gracioso", "Llevo una gorra", "Llevo un sombrero", "Quiero aprender español", "Quiero enseñar inglés"]) expect(all).toContain(a);
  });

  it("names the classic mix-ups", () => {
    expect(gradeEs(q("p08"), ["quiero buscar por mis llaves"]).traps.map((t) => t.tag)).toContain("pair");
    expect(gradeEs(q("p06"), ["estoy mucho cansado"]).traps.map((t) => t.tag)).toContain("pair");
    expect(gradeEs(q("p11"), ["quiero aprender inglés"]).traps.map((t) => t.tag)).toContain("pair");
    const text = JSON.stringify({ ...TIP_PAIRS5, tags: [] }).toLowerCase();
    for (const w of ["adverb", "adjective", "quantifier", "intensifier"]) expect(text).not.toContain(w);
  });
});

describe("watched slips are whole words", () => {
  it("never cuts a word short, so whole-word matching can catch every slip", () => {
    for (const l of ES_TIPS)
      for (const s of l.segments)
        if (s.kind === "prompt") for (const w of s.watch ?? []) expect(w.said, `${l.id} ${s.id}`).not.toMatch(/\b(amig|cansad|mi amig)$/);
  });
  it("catches the ones that were cut short before", () => {
    const at = (id: string, p: string) => ES_TIPS.find((l) => l.id === id)!.segments.find((s) => s.id === p) as EsPrompt;
    expect(gradeEs(at("esh6", "p03"), ["es por mi amigo"]).traps.length).toBeGreaterThan(0);
    expect(gradeEs(at("esh9", "p07"), ["invité mi amiga"]).traps.length).toBeGreaterThan(0);
    expect(gradeEs(at("esh11", "p07"), ["he sido cansada"]).traps.length).toBeGreaterThan(0);
    expect(gradeEs(at("esh14", "p08"), ["eres cansado"]).traps.length).toBeGreaterThan(0);
  });
});

describe("hints & tips: a year of Spanish in 90 seconds", () => {
  const q = (id: string) => TIP_CRASH.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_CRASH.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes after the 5 pairs, with the 5-rule card pointing back to each full hack", () => {
    expect(ES_TIPS.map((l) => l.id)[21]).toBe("esh22");
    expect(TIP_CRASH.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "commands", "es-esta", "questions", "lo-la", "90-second-hack"]));
    expect(TIP_CRASH.card?.rows).toHaveLength(5);
    expect(TIP_CRASH.card!.rules!.join(" ")).toContain("COM-pra-lo");
  });

  it("drills the question pair, es / está, commands, and command + it the most", () => {
    for (const a of ["Quieres salir", "¿Quieres salir?", "Pablo es un hombre", "La casa es grande", "Natalia está bien", "El baño está ahí", "El perro está comiendo", "Escucha", "Come", "Compra", "Cómpralo", "Cómprala"]) expect(all).toContain(a);
    const itCommands = TIP_CRASH.segments.filter((s): s is EsPrompt => s.kind === "prompt" && /(lo|la)$/.test(s.answers[0]!) && /^[A-ZÁÉÍÓÚ]/.test(s.answers[0]!) && !/ /.test(s.answers[0]!));
    expect(itCommands.length).toBeGreaterThanOrEqual(5);
    const last = TIP_CRASH.segments[TIP_CRASH.segments.length - 1] as { text: string };
    expect(last.text).toMatch(/jump into the next tip/);
  });

  it("names es / está and lo / la slips, and stays jargon-free", () => {
    expect(gradeEs(q("p04"), ["la casa está grande"]).traps.map((t) => t.tag)).toContain("ser-estar");
    expect(gradeEs(q("p11"), ["cómprala"]).traps.map((t) => t.tag)).toContain("lo-la");
    expect(gradeEs(q("p12"), ["cómprala"]).score).toBeGreaterThanOrEqual(85);
    const text = JSON.stringify({ ...TIP_CRASH, tags: [] }).toLowerCase();
    for (const w of ["imperative", "copula", "enclitic", "pronoun"]) expect(text).not.toContain(w);
  });
});

describe("tip cards", () => {
  it("never number their own rows (the list numbers them already)", () => {
    for (const l of ES_TIPS) for (const c of [l.card, l.card2]) for (const r of c?.rows ?? []) expect(`${r.say} ${r.means}`, l.id).not.toMatch(/(^|\s)\d\.\s/);
  });
});

describe("hints & tips: 5 more rules (words running together, and I will)", () => {
  const q = (id: string) => TIP_FIVE2.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_FIVE2.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes after the crash course, with both new rules first and an honest note", () => {
    expect(ES_TIPS.map((l) => l.id)[22]).toBe("esh23");
    expect(TIP_FIVE2.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "connected-speech", "future-will-hack", "would-hack", "que-tan", "hace", "al", "1-minute-hack"]));
    expect(TIP_FIVE2.card?.rows.map((r) => r.means.split(":")[0])).toEqual(["new", "new", "refresher", "refresher", "refresher"]);
    const rules = TIP_FIVE2.card!.rules!.join(" ");
    for (const w of ["silent", "Latin America", "checks your words", "tendré"]) expect(rules).toContain(w);
  });

  it("plays dondestá and mijo slow then fast, and drills caminaré vs caminaría", () => {
    const says = TIP_FIVE2.segments.filter((s) => s.kind === "say" && s.lang === "es") as { text: string; rate?: number }[];
    expect(says.some((s) => s.text === "¿Dónde está?" && s.rate === 0.8)).toBe(true);
    expect(says.some((s) => s.text === "¿Dónde está?" && s.rate === 1.15)).toBe(true);
    expect(says.some((s) => s.text === "Mi hijo." && s.rate === 1.15)).toBe(true);
    for (const a of ["¿Dónde está?", "Mi hijo", "Caminaré", "Caminaría", "¿Qué tan grande es?", "Hace tres semanas", "Fui al parque"]) expect(all).toContain(a);
  });

  it("names will / would swaps, and stays jargon-free", () => {
    expect(gradeEs(q("p04"), ["caminaría"]).traps.map((t) => t.tag)).toContain("would");
    expect(gradeEs(q("p05"), ["caminaré"]).traps.map((t) => t.tag)).toContain("would");
    expect(gradeEs(q("p04"), ["caminaré"]).score).toBeGreaterThanOrEqual(85);
    const text = JSON.stringify({ ...TIP_FIVE2, tags: [] }).toLowerCase();
    for (const w of ["synalepha", "conditional", "future tense", "inflection"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: 4 ways to say I was", () => {
  const q = (id: string) => TIP_WAS.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_WAS.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes after the 5 more rules, with the grid card and the durante / por note", () => {
    expect(ES_TIPS.map((l) => l.id)[23]).toBe("esh24");
    expect(TIP_WAS.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "past-tense", "ser-vs-estar", "era-fui-estaba-estuve", "1-minute-hack"]));
    expect(TIP_WAS.card?.rows.map((r) => r.say)).toEqual(["Era", "Fui", "Estaba", "Estuve"]);
    const rules = TIP_WAS.card!.rules!.join(" ");
    for (const w of ["durante", "Por dos horas works too", "era piloto", "-ando"]) expect(rules).toContain(w);
  });

  it("drills every example and its timed twin", () => {
    for (const a of ["Era piloto", "Era estudiante", "Fui piloto durante dos años", "Fui estudiante durante cinco meses", "Estaba feliz", "Estaba en Colombia", "Estaba caminando", "Estuve feliz durante cinco minutos", "Estuve en Colombia durante seis semanas", "Estuve caminando durante dos horas"]) expect(all).toContain(a);
    expect(gradeEs(q("p10"), ["estuve caminando por dos horas"]).score).toBeGreaterThanOrEqual(85);
    expect(gradeEs(q("p10"), ["estuve caminando dos horas"]).score).toBeGreaterThanOrEqual(85);
  });

  it("names the no-set-time word used with durante, and stays jargon-free", () => {
    expect(gradeEs(q("p03"), ["era piloto durante dos años"]).traps.map((t) => t.tag)).toContain("was");
    expect(gradeEs(q("p09"), ["estaba en colombia durante seis semanas"]).traps.map((t) => t.tag)).toContain("was");
    expect(gradeEs(q("p06"), ["era en colombia"]).traps.map((t) => t.tag)).toContain("ser-estar");
    const text = JSON.stringify({ ...TIP_WAS, tags: [] }).toLowerCase();
    for (const w of ["preterite", "imperfect", "aspect", "tense"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: I should have, I could have", () => {
  const q = (id: string) => TIP_SHOULD.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_SHOULD.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes after I was, with the formula card and its notes", () => {
    expect(ES_TIPS.map((l) => l.id)[24]).toBe("esh25");
    expect(TIP_SHOULD.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "deberia-haber", "podria-haber", "ado-ido", "1-minute-hack"]));
    expect(TIP_SHOULD.card?.rows.map((r) => r.say)).toEqual(["debería haber…", "podría haber…", "-ar → -ado", "-er / -ir → -ido"]);
    const rules = TIP_SHOULD.card!.rules!.join(" ");
    for (const w of ["to… form", "-ía", "tendría que haber", "hecho"]) expect(rules).toContain(w);
  });

  it("drills the swap, all four examples, then new words", () => {
    for (const a of ["Ganado", "Respondido", "Debería haber ganado", "Podría haber ganado", "Debería haber respondido", "Podría haber respondido", "Podría haber comido más", "Podría haber vivido en España"]) expect(all).toContain(a);
    expect(gradeEs(q("p03"), ["tendría que haber ganado"]).score).toBeGreaterThanOrEqual(85);
  });

  it("names the unchanged word after haber, and stays jargon-free", () => {
    expect(gradeEs(q("p03"), ["debería haber ganar"]).traps.map((t) => t.tag)).toContain("ado");
    const text = JSON.stringify({ ...TIP_SHOULD, tags: [] }).toLowerCase();
    for (const w of ["participle", "conditional perfect", "auxiliary", "tense"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: tell a story and share gossip", () => {
  const q = (id: string) => TIP_STORY.segments.find((s) => s.id === id) as EsPrompt;
  const all = TIP_STORY.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);

  it("comes after should / could have, with the 3-part formula card", () => {
    expect(ES_TIPS.map((l) => l.id).slice(-43, -6)).toEqual(["esh26", "esh28", "esh29", "esh30", "esh31", "esh32", "esh33", "esh34", "esh35", "esh36", "esh37", "esh38", "esh39", "esh40", "esh41", "esh42", "esh43", "esh44", "esh45", "esh46", "esh47", "esh48", "esh49", "esh50", "esh51", "esh52", "esh53", "esh54", "esh55", "esh56", "esh57", "esh58", "esh59", "esh60", "esh61", "esh62", "esh63"]);
    expect(TIP_STORY.tags).toEqual(expect.arrayContaining(["beginner", "hints-and-tips", "storytelling", "past-tense", "me-dijo-le-dije", "1-minute-hack"]));
    expect(TIP_STORY.card?.rows.map((r) => r.say)).toEqual(["primero · después · al final", "fui a · estaba · iba a", "me dijo · le dije"]);
    expect(TIP_STORY.card!.rules!.join(" ")).toContain("¡Qué locura!");
  });

  it("drills every block, the story line by line with ¡qué locura!, then the whole story", () => {
    for (const a of ["Primero", "Después", "Al final", "Fui a una fiesta", "Estaba hablando con mi amigo", "Iba a bailar", "Me dijo", "Le dije", "Me dijo que Natalia tiene novio", "Le dije: ¡qué locura!", "Pero estaba cansado", "Al final, fui a casa"]) expect(all).toContain(a);
    expect(all.some((a) => a.startsWith("Primero, fui a una fiesta. Y estaba"))).toBe(true);
    const last = TIP_STORY.segments[TIP_STORY.segments.length - 1] as { text: string };
    expect(last.text).toMatch(/jump into the next tip/);
  });

  it("names dijo / dije swaps, and stays jargon-free", () => {
    expect(gradeEs(q("p08"), ["le dijo"]).traps.map((t) => t.tag)).toContain("dijo");
    expect(gradeEs(q("p07"), ["me dije"]).traps.map((t) => t.tag)).toContain("dijo");
    const text = JSON.stringify({ ...TIP_STORY, tags: [] }).toLowerCase();
    for (const w of ["preterite", "imperfect", "indirect", "tense"]) expect(text).not.toContain(w);
  });
});

describe("hints & tips: past, present and future -ing", () => {
  const q = (id: string) => TIP_ING3.segments.find((s) => s.id === id) as EsPrompt;
  it("sits between should / could have and the story, which builds on it", () => {
    const ids = ES_TIPS.map((l) => l.id);
    expect(ids.indexOf("esh27")).toBe(ids.indexOf("esh26") - 1);
    expect(ids.indexOf("esh27")).toBe(ids.indexOf("esh25") + 1);
    expect(TIP_ING3.card?.rows.map((r) => r.say.split(" ")[0])).toEqual(["estaba", "estoy", "estaré"]);
  });
  it("drills the three sentences, then swaps time and action", () => {
    const all = TIP_ING3.segments.filter((s): s is EsPrompt => s.kind === "prompt").flatMap((s) => s.answers);
    for (const a of ["Ayer estaba trabajando", "Hoy estoy aprendiendo español", "Mañana estaré viajando", "Mañana estaré trabajando", "Ayer estaba comiendo", "Mañana estaré bailando"]) expect(all).toContain(a);
    expect(gradeEs(q("p01"), ["ayer estoy trabajando"]).traps.map((t) => t.tag)).toContain("when");
    const text = JSON.stringify({ ...TIP_ING3, tags: [] }).toLowerCase();
    for (const w of ["progressive", "indicative", "aspect", "tense"]) expect(text).not.toContain(w);
  });
});

describe("module 31: probar vs intentar (and try vs try to)", () => {
  it("teaches probar with things and intentar with actions, in both courses", async () => {
    const { ES_TIPS, ES_TIP_CHAPTERS } = await import("../content/spanish-tips");
    const { EN_TIPS } = await import("../content/english-tips");
    const es = ES_TIPS.find((l) => l.id === "esh28")!;
    const said = es.segments.flatMap((s) => ("answers" in s ? s.answers : []));
    for (const a of ["Quiero probar la comida", "Quiero probar la cerveza", "Quiero intentar conducir", "Quiero intentar hablar español", "Quiero intentar nadar"]) expect(said).toContain(a);
    expect(said.some((a) => /intentar a /.test(a))).toBe(false);
    expect(ES_TIP_CHAPTERS.find((c) => c.ids.includes("esh28"))?.title).toBe("Word pairs not to confuse");
    const en = EN_TIPS.find((l) => l.id === "enh31")!;
    const ans = en.segments.flatMap((s) => (s.kind === "prompt" ? s.answers.map((a) => a.text) : []));
    for (const a of ["I want to try the food", "I want to try the beer", "I want to try to drive", "I want to try to speak English", "I want to try to swim"]) expect(ans).toContain(a);
  });
});

describe("module 32: acabo de, iba a, estoy, voy a (and the English mirror)", () => {
  it("builds the four phrases into the full combo, in both courses", async () => {
    const { ES_TIPS } = await import("../content/spanish-tips");
    const { EN_TIPS } = await import("../content/english-tips");
    const es = ES_TIPS.find((l) => l.id === "esh29")!;
    const said = es.segments.flatMap((s) => ("answers" in s ? s.answers : []));
    for (const a of ["Acabo de comer", "Iba a correr", "Estoy cansado", "Voy a estudiar", "Acabo de comer, e iba a correr, pero estoy cansado, así que voy a estudiar español"]) expect(said).toContain(a);
    // The spec's transcript typo ("acab de") never reaches the course.
    expect(JSON.stringify(es)).not.toMatch(/acab de/);
    const en = EN_TIPS.find((l) => l.id === "enh32")!;
    const ans = en.segments.flatMap((s) => (s.kind === "prompt" ? s.answers.map((a) => a.text) : []));
    for (const a of ["I've just eaten", "I was going to run", "I'm tired", "I'm going to study", "I've just eaten and I was going to run but I'm tired so I'm going to study Spanish"]) expect(ans).toContain(a);
    expect(JSON.stringify(en.card)).not.toMatch(/participio|perífrasis|pretérito/i);
  });
});

describe("module 33: había, hay, habrá, habría (no duplicate; English mirror added)", () => {
  it("adds a fill-the-gap round to hack 2 and teaches there is / are / was / were in English", async () => {
    const { ES_TIPS } = await import("../content/spanish-tips");
    const { EN_TIPS } = await import("../content/english-tips");
    expect(ES_TIPS.filter((l) => l.title.includes("there is")).length).toBe(1);
    const es = ES_TIPS.find((l) => l.id === "esh2")!;
    expect(es.segments.filter((s) => "cue" in s && /gap/i.test(String(s.cue))).length).toBe(4);
    const en = EN_TIPS.find((l) => l.id === "enh33")!;
    const ans = en.segments.flatMap((s) => (s.kind === "prompt" ? s.answers.map((a) => a.text) : []));
    for (const a of ["There were lots of people at the match yesterday", "There's another match today", "There are two matches today", "There'll be an important match tomorrow", "There would be more people if the tickets were free"]) expect(ans).toContain(a);
    expect(JSON.stringify(en)).not.toMatch(/subjuntivo|condicional|impersonal/i);
  });
});

describe("module 48: the general se (the spec's missing 18)", () => {
  it("teaches se puede as the old-fashioned one, with a spot round", async () => {
    const { ES_TIPS } = await import("../content/spanish-tips");
    const { EN_TIPS } = await import("../content/english-tips");
    const es = ES_TIPS.find((l) => l.id === "esh30")!;
    const said = es.segments.flatMap((s) => ("answers" in s ? s.answers : []));
    for (const a of ["¿Se puede entrar?", "¿Se puede comer aquí?", "No se puede fumar aquí", "¿Puedo entrar?"]) expect(said).toContain(a);
    expect(JSON.stringify(es.card)).not.toMatch(/impersonal|passive|pronoun/i);
    const en = EN_TIPS.find((l) => l.id === "enh18")!;
    const ans = en.segments.flatMap((s) => (s.kind === "prompt" ? s.answers.map((a) => a.text) : []));
    for (const a of ["Can people go in", "Can people eat here", "Is it okay to eat here"]) expect(ans).toContain(a);
  });
});

