import type { EsLesson, EsSegment } from "@/lib/spanish";
import { ES_TIPS_MORE } from "./spanish-tips-more";

/**
 * Hints & tips for beginners (the owner's Gemini spec, 17 Dec): quick hacks that unlock a lot with a little. Lives in the
 * beginner part of the Spanish track, after the foundation path, and is offered to beginners on /start.
 *
 * The first one: talk about the past in a minute with three chunks, no verb endings to learn. Plain words only (no
 * "preterite", "imperfect" or "gerund"). Formula first (the card above the player), then each phrase drilled out loud,
 * the -ando / -iendo swap drilled as its own reps (with two new verbs to prove it transfers), then two combined sentences.
 */
const g = (id: string, text: string): EsSegment => ({ id, kind: "say", lang: "en", text });
const es = (id: string, text: string): EsSegment => ({ id, kind: "say", lang: "es", text });

export const TIP_PAST: EsLesson = {
  id: "esh1",
  module: 0,
  title: "Speak in the past in 1 minute (the 3-chunk hack)",
  goal: "Fui a, estaba and iba a: tell people what you did, were doing and were going to do, without learning any verb endings.",
  trains: "fui a + action or place, estaba + -ando / -iendo, iba a + action",
  minutes: 6,
  tags: ["beginner", "hints-and-tips", "past-tense", "1-minute-hack", "chunking"],
  card: {
    title: "The 3-chunk formula",
    rows: [
      { say: "Fui a", means: "I went to", then: "an action word, unchanged (caminar), or a place (a la tienda, al parque)" },
      { say: "Estaba", means: "I was …ing", then: "an -ing word: -ar → -ando, -er / -ir → -iendo" },
      { say: "Iba a", means: "I was going to", then: "an action word, unchanged (correr)" },
    ],
    rule: [
      { from: "-ar", to: "-ando", ex: "caminar → caminando" },
      { from: "-er", to: "-iendo", ex: "correr → corriendo" },
      { from: "-ir", to: "-iendo", ex: "abrir → abriendo" },
    ],
    note: "Fui is one smooth sound: \"fwee\". Iba a: \"EE-bah ah\". After estaba, never the unchanged word: estaba caminando, not estaba caminar.",
  },
  segments: [
    g("s01", "A quick hack. Three chunks let you talk about the past today, with no verb endings to learn."),
    g("s02", "Fui a: I went to. Estaba, with an -ing word: I was doing something. Iba a: I was going to."),
    es("s03", "Fui a. Estaba. Iba a."),

    g("s04", "Fui a. Say fui as one smooth sound: fwee. Then an action word, exactly as it is, or a place."),
    es("s05", "Fui a caminar. Fui a correr. Fui a la tienda."),
    { id: "p01", kind: "prompt", cue: "I went for a walk.", tip: "To walk: caminar.", answers: ["Fui a caminar"], think: 3 },
    { id: "p02", kind: "prompt", cue: "I went for a run.", tip: "To run: correr.", answers: ["Fui a correr"], think: 3 },
    { id: "p03", kind: "prompt", cue: "I went to the shop.", tip: "The shop: la tienda.", answers: ["Fui a la tienda"], think: 3 },

    g("s06", "Estaba means I was. It always takes an -ing word, and you can make one in five seconds. Words ending in -ar take -ando. Words ending in -er or -ir take -iendo."),
    es("s07", "Caminar, caminando. Correr, corriendo. Abrir, abriendo."),
    { id: "p04", kind: "prompt", cue: "Walking. From caminar.", answers: ["Caminando"], think: 3 },
    { id: "p05", kind: "prompt", cue: "Running. From correr.", answers: ["Corriendo"], think: 3 },
    { id: "p06", kind: "prompt", cue: "Opening. From abrir.", answers: ["Abriendo"], think: 3 },
    { id: "p07", kind: "prompt", cue: "A new one. Talking, from hablar.", answers: ["Hablando"], think: 3 },
    { id: "p08", kind: "prompt", cue: "And eating, from comer.", answers: ["Comiendo"], think: 3 },
    {
      id: "p09",
      kind: "prompt",
      cue: "I was walking.",
      answers: ["Estaba caminando"],
      think: 3,
      watch: [{ said: "estaba caminar", tag: "ing", fix: "After estaba, the -ing word: estaba caminando." }],
    },
    {
      id: "p10",
      kind: "prompt",
      cue: "I was running.",
      answers: ["Estaba corriendo"],
      think: 3,
      watch: [{ said: "estaba correr", tag: "ing", fix: "After estaba, the -ing word: estaba corriendo." }],
    },

    g("s08", "Iba a: EE-bah ah. I was going to. Then the action word, unchanged."),
    es("s09", "Iba a correr. Iba a caminar."),
    { id: "p11", kind: "prompt", cue: "I was going to run.", answers: ["Iba a correr"], think: 3 },
    { id: "p12", kind: "prompt", cue: "I was going to walk.", answers: ["Iba a caminar"], think: 3 },

    g("s10", "Now put them together."),
    { id: "p13", kind: "prompt", cue: "I went to the shop, and I was walking.", answers: ["Fui a la tienda y estaba caminando"], think: 5 },
    {
      id: "p14",
      kind: "prompt",
      cue: "I was going to walk in the park, but I was tired.",
      tip: "Tired: cansado if you're a man, cansada if you're a woman. But: pero.",
      answers: [
        "Iba a caminar en el parque pero estaba cansado",
        "Iba a caminar en el parque pero estaba cansada",
        "Iba a caminar por el parque pero estaba cansado",
        "Iba a caminar por el parque pero estaba cansada",
      ],
      think: 6,
    },
    g("s11", "That's the hack: fui a, estaba with -ando or -iendo, and iba a. You can tell a short story in the past today."),
  ],
};

/** The second hack: there was, there is, there will be, there would be. Every example is about the same match. */
export const TIP_HABER: EsLesson = {
  id: "esh2",
  module: 0,
  title: "4 essential words beginners overlook (there is, was, will be, would be)",
  goal: "Había, hay, habrá, habría: one word each, for one thing or many, all built around a football match.",
  trains: "había, hay, habrá, habría, the silent h, one word for singular and plural",
  minutes: 6,
  tags: ["beginner", "hints-and-tips", "haber", "habia-hay-habra-habria", "there-is-there-are", "1-minute-hack", "high-frequency"],
  card: {
    title: "The 4-timeline card",
    rows: [
      { say: "Había", means: "there was / there were", sound: "ah-BEE-ah: stress the bí" },
      { say: "Hay", means: "there is / there are", sound: "said exactly like the English word \"eye\"" },
      { say: "Habrá", means: "there will be", sound: "ah-BRAH: punch the last syllable" },
      { say: "Habría", means: "there would be", sound: "ah-BREE-ah: stress the brí" },
    ],
    rules: [
      "One word for one thing or many: hay un partido, hay dos partidos. Unlike there is and there are, these never change.",
      "The h is always silent: había is \"ah-BEE-ah\", never \"ha-BEE-ah\".",
    ],
  },
  segments: [
    g("s01", "Four little words you'll hear all the time, and they're easier than they look. Había, hay, habrá, habría: there was, there is, there will be, there would be."),
    g("s02", "Two rules. They never change, for one thing or for many. And the h is always silent."),
    es("s03", "Había. Hay. Habrá. Habría."),

    g("s04", "The past: había, there was or there were. Stress the middle: ah-BEE-ah."),
    es("s05", "Ayer había mucha gente en el partido."),
    { id: "p01", kind: "prompt", cue: "There was. Or there were.", answers: ["Había"], think: 3 },
    { id: "p02", kind: "prompt", cue: "Yesterday there were lots of people at the match.", tip: "Lots of people: mucha gente. The match: el partido.", answers: ["Ayer había mucha gente en el partido"], think: 5 },

    g("s06", "Now: hay, there is or there are. Say it exactly like the English word eye."),
    es("s07", "Hoy hay otro partido."),
    { id: "p03", kind: "prompt", cue: "There is. Or there are.", answers: ["Hay"], think: 3 },
    { id: "p04", kind: "prompt", cue: "Today there's another match.", tip: "Another match: otro partido.", answers: ["Hoy hay otro partido"], think: 4 },
    {
      id: "p05",
      kind: "prompt",
      cue: "Today there are two matches.",
      tip: "Still hay. Two matches: dos partidos.",
      answers: ["Hoy hay dos partidos"],
      think: 4,
      watch: [{ said: "hoy son dos partidos", tag: "never-changes", fix: "For there are, still hay: hoy hay dos partidos." }],
    },

    g("s08", "The future: habrá, there will be. Punch the end: ah-BRAH."),
    es("s09", "Mañana habrá un partido importante."),
    { id: "p06", kind: "prompt", cue: "There will be.", answers: ["Habrá"], think: 3 },
    { id: "p07", kind: "prompt", cue: "Tomorrow there'll be an important match.", tip: "Important: importante, after the word.", answers: ["Mañana habrá un partido importante"], think: 5 },

    g("s10", "And what could happen: habría, there would be. Stress the brí: ah-BREE-ah."),
    es("s11", "Habría más gente si las entradas fueran gratis."),
    { id: "p08", kind: "prompt", cue: "There would be.", answers: ["Habría"], think: 3 },
    {
      id: "p09",
      kind: "prompt",
      cue: "There would be more people if the tickets were free.",
      tip: "If the tickets were free: si las entradas fueran gratis. Learn it as one chunk.",
      answers: ["Habría más gente si las entradas fueran gratis"],
      think: 6,
    },

    g("s12", "Now the rule that catches everyone: they never change for many things."),
    {
      id: "p10",
      kind: "prompt",
      cue: "There were lots of fans.",
      tip: "Fans: aficionados. Still había, never habían.",
      answers: ["Había muchos aficionados"],
      think: 4,
      watch: [{ said: "habian", tag: "never-changes", fix: "Había never changes: había muchos aficionados." }],
    },
    {
      id: "p11",
      kind: "prompt",
      cue: "There will be lots of goals.",
      tip: "Goals: goles. Still habrá.",
      answers: ["Habrá muchos goles"],
      think: 4,
      watch: [{ said: "habran", tag: "never-changes", fix: "Habrá never changes: habrá muchos goles." }],
    },

    g("s13", "Last, a handy check-in after you explain something."),
    es("s14", "¿Entendiste?"),
    { id: "p12", kind: "prompt", cue: "Did you understand?", tip: "In Spain you'll also hear ¿lo has entendido?", answers: ["¿Entendiste?", "¿Lo entendiste?", "¿Lo has entendido?", "¿Has entendido?"], think: 3 },
    g("s16", "Now fill the gap. Había, hay, habrá or habría? Say the whole sentence."),
    { id: "p13", kind: "prompt", cue: "Ayer, gap, mucha gente en el partido. Yesterday there were lots of people at the match.", answers: ["Ayer había mucha gente en el partido"], think: 4, watch: [{ said: "habian", tag: "never-changes", fix: "Había never changes." }] },
    { id: "p14", kind: "prompt", cue: "Hoy, gap, otro partido. Today there's another match.", answers: ["Hoy hay otro partido"], think: 3 },
    { id: "p15", kind: "prompt", cue: "Mañana, gap, un partido importante. Tomorrow there'll be an important match.", answers: ["Mañana habrá un partido importante"], think: 4 },
    { id: "p16", kind: "prompt", cue: "Gap, más gente si las entradas fueran gratis. There would be more people if the tickets were free.", answers: ["Habría más gente si las entradas fueran gratis"], think: 6 },
    g("s15", "That's the set: había, hay, habrá, habría. One word each, for one thing or many, and a silent h."),
  ],
};

/** The third hack: steer the conversation onto something you've rehearsed. The other person's lines are heard in Spanish. */
export const TIP_STEER: EsLesson = {
  id: "esh3",
  module: 0,
  title: "Sound fluent before you are (the conversation steering trick)",
  goal: "Greet, drop a line that makes them ask ¿por qué?, then give the answer you've already practised: primero, también, y otra cosa.",
  trains: "a greeting, a curiosity hook, primero, también, y otra cosa, mejor and mejores",
  minutes: 7,
  tags: ["beginner", "hints-and-tips", "speaking-hack", "conversation-steering", "conversation-hack", "bait-and-payoff", "fluency-hack", "connectors", "1-minute-hack"],
  card: {
    title: "The 3-step conversation steering formula",
    lead: "Random questions catch beginners out. So don't wait for them: steer the chat onto a topic you've already rehearsed.",
    rows: [
      { say: "Greet", means: "say hello naturally", sound: "Hola, ¿cómo estás?" },
      { say: "Drop the hook", means: "a line that makes them ask ¿por qué?", sound: "Tu país es mejor que mi país." },
      { say: "Give your answer", means: "the part you've practised, in three beats", sound: "Primero… También… Y otra cosa…" },
    ],
    rules: ["Why it works: the hook makes them ask the question you're ready for. You sound fluent because you chose the topic."],
  },
  card2: {
    title: "Three connectors you can use anywhere",
    rows: [
      { say: "Primero…", means: "firstly…" },
      { say: "También…", means: "also…" },
      { say: "Y otra cosa…", means: "and another thing…" },
    ],
    rules: ["Mejor for one thing (la comida es mejor), mejores for more than one (las playas son mejores)."],
  },
  segments: [
    g("s01", "Here's a trick to sound fluent before you are. You don't wait for random questions. You steer the conversation to something you've practised. Three steps."),
    g("s02", "One: greet them. Two: drop a line that makes them ask why. Three: give the answer you've already got ready, in three beats. Let's build it."),

    g("s03", "Step one, the greeting."),
    { id: "p01", kind: "prompt", cue: "Hello, how are you?", answers: ["Hola, ¿cómo estás?"], think: 3 },
    es("s04", "¡Muy bien! ¿Y tú?"),

    g("s05", "Step two, the hook. Say something a bit bold about their country. They'll want to know why."),
    { id: "p02", kind: "prompt", cue: "Your country is better than my country.", tip: "Better than: mejor que.", answers: ["Tu país es mejor que mi país"], think: 5 },
    es("s06", "¿Por qué?"),
    g("s07", "There it is: ¿por qué? Why? And you're ready for it."),

    g("s08", "Step three, your answer, in three beats. First the three connectors on their own."),
    es("s09", "Primero. También. Y otra cosa."),
    { id: "p03", kind: "prompt", cue: "Firstly.", answers: ["Primero"], think: 2 },
    { id: "p04", kind: "prompt", cue: "Also.", answers: ["También"], think: 2 },
    { id: "p05", kind: "prompt", cue: "And another thing.", answers: ["Y otra cosa"], think: 2 },

    g("s10", "Now the three reasons."),
    { id: "p06", kind: "prompt", cue: "Firstly, your country has better food.", tip: "Has: tiene. Better food: mejor comida.", answers: ["Primero, tu país tiene mejor comida"], think: 5 },
    {
      id: "p07",
      kind: "prompt",
      cue: "Also, the beaches are better.",
      tip: "Beaches is more than one, so mejores.",
      answers: ["También las playas son mejores"],
      think: 5,
      watch: [{ said: "playas son mejor", tag: "mejores", fix: "More than one beach, so mejores: las playas son mejores." }],
    },
    { id: "p08", kind: "prompt", cue: "And another thing, I prefer the culture.", tip: "I prefer: prefiero.", answers: ["Y otra cosa, prefiero la cultura"], think: 5 },

    g("s11", "Mejor for one thing, mejores for more than one. Quick check."),
    { id: "p09", kind: "prompt", cue: "The food is better.", answers: ["La comida es mejor"], think: 3 },
    {
      id: "p10",
      kind: "prompt",
      cue: "The beaches are better.",
      answers: ["Las playas son mejores"],
      think: 3,
      watch: [{ said: "playas son mejor", tag: "mejores", fix: "More than one beach, so mejores: las playas son mejores." }],
    },

    g("s12", "Now the whole exchange, with energy. Greet them."),
    { id: "p11", kind: "prompt", cue: "Hello, how are you?", answers: ["Hola, ¿cómo estás?"], think: 3 },
    es("s13", "Bien, bien. ¿Y tú?"),
    { id: "p12", kind: "prompt", cue: "Drop the hook: your country is better than my country.", answers: ["Tu país es mejor que mi país"], think: 4 },
    es("s14", "¿Ah, sí? ¿Por qué?"),
    {
      id: "p13",
      kind: "prompt",
      cue: "All three reasons: the food, the beaches, and the culture.",
      tip: "Primero, también, y otra cosa.",
      answers: ["Primero, tu país tiene mejor comida. También las playas son mejores. Y otra cosa, prefiero la cultura"],
      think: 12,
    },
    g("s15", "That's the trick. Swap in any topic you love, rehearse your three beats, and steer every chat there."),
  ],
};

/** The fourth hack: el / la / lo with mejor and peor, a mirror. Coche and cerveza all the way through. */
const elLa = (said: string, fix: string) => ({ said, tag: "el-la-lo" as const, fix });
export const TIP_BEST: EsLesson = {
  id: "esh4",
  module: 0,
  title: "3 ways to say \"the best\" and 3 ways to say \"the worst\" (el / la / lo)",
  goal: "El mejor, la mejor, lo mejor, and the same three with peor: pick by the word you're talking about, or by none.",
  trains: "el / la / lo with mejor and peor, mejor and peor before the word",
  minutes: 6,
  tags: ["beginner", "hints-and-tips", "mejor", "peor", "articles", "el-mejor-la-mejor-lo-mejor", "el-peor-la-peor-lo-peor", "the-best-the-worst", "1-minute-hack"],
  card: {
    title: "The 3-way mirror",
    rows: [
      { say: "el mejor · el peor", means: "the best / the worst, for an el word", then: "el mejor coche · el peor coche" },
      { say: "la mejor · la peor", means: "the best / the worst, for a la word", then: "la mejor cerveza · la peor cerveza" },
      { say: "lo mejor · lo peor", means: "the best / the worst thing, no word named", then: "es lo mejor · es lo peor" },
    ],
    rules: [
      "Rule of thumb: a word ending in -a is usually a la word (la cerveza); most others are el words (el coche). A few break it, like el día and la mano: you'll pick those up as you go.",
      "Mejor and peor go before the word: el mejor coche, la peor cerveza.",
      "Say them: mejor is \"meh-HOR\", peor is \"peh-OR\" (two beats, stress on or).",
    ],
  },
  segments: [
    g("s01", "Three ways to say the best, and the same three for the worst. Once you've got one set, the other is free."),
    g("s02", "El for an el word, like el coche, the car. La for a la word, like la cerveza, the beer. And lo when you don't name anything: it's the best."),
    es("s03", "El mejor coche. La mejor cerveza. Es lo mejor."),

    g("s04", "Mejor: meh-HOR. It goes before the word. The best car."),
    { id: "p01", kind: "prompt", cue: "The best car.", tip: "Coche doesn't end in -a: el.", answers: ["El mejor coche"], think: 3, watch: [elLa("la mejor coche", "Coche is an el word: el mejor coche.")] },
    { id: "p02", kind: "prompt", cue: "The best beer.", tip: "Cerveza ends in -a: la.", answers: ["La mejor cerveza"], think: 3, watch: [elLa("el mejor cerveza", "Cerveza is a la word: la mejor cerveza.")] },
    { id: "p03", kind: "prompt", cue: "It's the best.", tip: "No word named, so lo.", answers: ["Es lo mejor"], think: 3, watch: [elLa("es el mejor", "Nothing is named, so lo: es lo mejor."), elLa("es la mejor", "Nothing is named, so lo: es lo mejor.")] },

    g("s05", "Now the mirror. Swap mejor for peor, the worst: peh-OR. Everything else stays."),
    es("s06", "El peor coche. La peor cerveza. Es lo peor."),
    { id: "p04", kind: "prompt", cue: "The worst car.", answers: ["El peor coche"], think: 3, watch: [elLa("la peor coche", "Coche is an el word: el peor coche.")] },
    { id: "p05", kind: "prompt", cue: "The worst beer.", answers: ["La peor cerveza"], think: 3, watch: [elLa("el peor cerveza", "Cerveza is a la word: la peor cerveza.")] },
    { id: "p06", kind: "prompt", cue: "It's the worst.", answers: ["Es lo peor"], think: 3, watch: [elLa("es el peor", "Nothing is named, so lo: es lo peor."), elLa("es la peor", "Nothing is named, so lo: es lo peor.")] },

    g("s07", "Now pick the right one. I'll give you two; say the right one."),
    { id: "p07", kind: "prompt", cue: "The best beer: el mejor, or la mejor?", answers: ["La mejor cerveza", "La mejor"], think: 4, watch: [elLa("el mejor", "Cerveza is a la word: la mejor cerveza.")] },
    { id: "p08", kind: "prompt", cue: "The worst car: el peor, or lo peor?", answers: ["El peor coche", "El peor"], think: 4, watch: [elLa("lo peor", "A word is named, coche, so el: el peor coche.")] },
    { id: "p09", kind: "prompt", cue: "It's the best, nothing named: la mejor, or lo mejor?", answers: ["Es lo mejor", "Lo mejor"], think: 4, watch: [elLa("la mejor", "Nothing is named, so lo: es lo mejor.")] },

    g("s08", "One more thing: mejor and peor go before the word. Not el coche mejor: el mejor coche."),
    {
      id: "p10",
      kind: "prompt",
      cue: "The best car, with mejor before the word.",
      answers: ["El mejor coche"],
      think: 3,
      watch: [{ said: "coche mejor", tag: "before", fix: "Mejor before the word: el mejor coche." }],
    },
    {
      id: "p11",
      kind: "prompt",
      cue: "The worst beer, with peor before the word.",
      answers: ["La peor cerveza"],
      think: 3,
      watch: [{ said: "cerveza peor", tag: "before", fix: "Peor before the word: la peor cerveza." }],
    },
    g("s10", "New words, same trick. Pick el, la or lo."),
    { id: "p20", kind: "prompt", cue: "The best dog. Perro doesn't end in -a.", answers: ["El mejor perro"], think: 3, watch: [elLa("la mejor perro", "Perro is an el word: el mejor perro."), elLa("lo mejor perro", "A word is named, perro, so el: el mejor perro.")] },
    { id: "p21", kind: "prompt", cue: "The best table. Mesa ends in -a.", answers: ["La mejor mesa"], think: 3, watch: [elLa("el mejor mesa", "Mesa is a la word: la mejor mesa.")] },
    { id: "p22", kind: "prompt", cue: "Gap, mejor perro. The best dog.", answers: ["El mejor perro"], think: 3 },
    { id: "p23", kind: "prompt", cue: "Gap, mejor mesa. The best table.", answers: ["La mejor mesa"], think: 3 },
    { id: "p24", kind: "prompt", cue: "Es, gap, mejor. It's the best.", answers: ["Es lo mejor"], think: 3, watch: [elLa("es el mejor", "Nothing is named, so lo: es lo mejor.")] },
    g("s09", "That's the mirror: el, la or lo, with mejor or peor. Six phrases from one idea."),
  ],
};

/** The fifth hack: four pairs where English has one word (time, take, leave, any). Practised by choosing in context. */
const pair = (said: string, fix: string) => ({ said, tag: "pair" as const, fix });
export const TIP_PAIRS: EsLesson = {
  id: "esh5",
  module: 0,
  title: "Stop confusing these 4 pairs of Spanish words",
  goal: "Time, take, leave and any are one word in English and two in Spanish. Learn which one by what you mean.",
  trains: "tiempo or vez, tomar or llevar, salir or dejar, cualquier or cualquiera",
  minutes: 8,
  tags: ["beginner", "hints-and-tips", "word-pairs", "vocabulary", "stop-confusing", "tiempo-vs-vez", "tomar-vs-llevar", "salir-vs-dejar", "cualquier-vs-cualquiera", "1-minute-hack"],
  card: {
    title: "The 4 pairs",
    rows: [
      { say: "tiempo · vez", means: "time: how much of it · time: one occasion", then: "no tengo tiempo · la próxima vez" },
      { say: "tomar · llevar", means: "take: a taxi, medicine, a drink · take something from A to B", then: "tomar un taxi · llevar la cerveza a la fiesta" },
      { say: "salir · dejar", means: "leave a place · leave something behind", then: "salir de la fiesta · dejar mi maleta" },
      { say: "cualquier · cualquiera", means: "any, with the thing named after it · any, on its own", then: "cualquier cerveza · ¿Qué cerveza? Cualquiera." },
    ],
    rules: [
      "Cualquier and cualquiera work like el mejor and lo mejor: name the thing and it's cualquier (cualquier cerveza); nothing named and it's cualquiera.",
      "Salir and llevar team up in stories: salir de casa, then llevar algo a casa de un amigo.",
      "In Spain you'll hear coger un taxi as often as tomar un taxi. Both are fine.",
    ],
  },
  segments: [
    g("s01", "Four words that are one word in English and two in Spanish: time, take, leave and any. The trick is to ask what you mean."),

    g("s02", "Time. Tiempo is how much time. Vez is one occasion: next time, this time."),
    es("s03", "No tengo tiempo. Necesito más tiempo. Iré la próxima vez."),
    { id: "p01", kind: "prompt", cue: "I don't have time.", answers: ["No tengo tiempo"], think: 3, watch: [pair("tengo vez", "How much time, so tiempo: no tengo tiempo.")] },
    { id: "p02", kind: "prompt", cue: "I need more time.", answers: ["Necesito más tiempo"], think: 3 },
    { id: "p03", kind: "prompt", cue: "I'll go next time.", tip: "I'll go: iré. Next: próxima.", answers: ["Iré la próxima vez"], think: 4, watch: [pair("proximo tiempo", "One occasion, so vez: la próxima vez.")] },

    g("s04", "Take. Tomar is your everyday take: a taxi, medicine, a drink. Llevar is taking something from one place to another."),
    es("s05", "Voy a tomar un taxi. Voy a tomar mi medicina. Voy a llevar la cerveza a la fiesta."),
    { id: "p04", kind: "prompt", cue: "I'm going to take a taxi.", answers: ["Voy a tomar un taxi", "Voy a coger un taxi"], think: 4 },
    { id: "p05", kind: "prompt", cue: "I'm going to take my medicine.", tip: "Medicine: medicina, or medicamento.", answers: ["Voy a tomar mi medicina", "Voy a tomar mi medicamento"], think: 4 },
    { id: "p06", kind: "prompt", cue: "I'm going to take the beer to the party.", tip: "From here to the party: llevar.", answers: ["Voy a llevar la cerveza a la fiesta"], think: 5, watch: [pair("tomar la cerveza a la fiesta", "From A to B, so llevar: voy a llevar la cerveza a la fiesta.")] },

    g("s06", "Leave. Salir is leaving a place. Dejar is leaving something behind."),
    es("s07", "Quiero salir de la fiesta. Voy a dejar mi maleta."),
    { id: "p07", kind: "prompt", cue: "I want to leave the party.", answers: ["Quiero salir de la fiesta", "Quiero irme de la fiesta"], think: 4, watch: [pair("dejar la fiesta", "Leaving a place, so salir: quiero salir de la fiesta.")] },
    { id: "p08", kind: "prompt", cue: "I'm going to leave my suitcase.", tip: "Suitcase: maleta.", answers: ["Voy a dejar mi maleta"], think: 4, watch: [pair("salir mi maleta", "Leaving something behind, so dejar: voy a dejar mi maleta.")] },

    g("s08", "Any. Cualquier when you name the thing straight after: any beer, any man, any woman. Cualquiera when it stands alone."),
    es("s09", "Cualquier cerveza. Cualquier hombre. Cualquier mujer. ¿Qué cerveza quieres? Cualquiera."),
    { id: "p09", kind: "prompt", cue: "Any beer.", answers: ["Cualquier cerveza"], think: 3, watch: [pair("cualquiera cerveza", "The thing is named, so cualquier: cualquier cerveza.")] },
    { id: "p10", kind: "prompt", cue: "Any woman.", answers: ["Cualquier mujer"], think: 3, watch: [pair("cualquiera mujer", "The person is named, so cualquier: cualquier mujer.")] },
    { id: "p17", kind: "prompt", cue: "Any man.", answers: ["Cualquier hombre"], think: 3, watch: [pair("cualquiera hombre", "The person is named, so cualquier: cualquier hombre.")] },
    es("s10", "¿Qué cerveza quieres?"),
    { id: "p11", kind: "prompt", cue: "Answer: any. Nothing named.", answers: ["Cualquiera"], think: 3 },

    g("s11", "Now choose. I give you the meaning; you pick the right word."),
    { id: "p12", kind: "prompt", cue: "This time I'll go. One occasion.", tip: "This time: esta vez.", answers: ["Esta vez iré", "Iré esta vez"], think: 4, watch: [pair("este tiempo", "One occasion, so vez: esta vez.")] },
    { id: "p13", kind: "prompt", cue: "I'm going to take a coffee to my friend.", tip: "To my friend: a mi amigo, or a mi amiga.", answers: ["Voy a llevar un café a mi amigo", "Voy a llevar un café a mi amiga"], think: 5, watch: [pair("tomar un cafe a mi", "From you to your friend, so llevar.")] },
    { id: "p14", kind: "prompt", cue: "I want to leave my bag here.", tip: "My bag: mi bolsa. Here: aquí.", answers: ["Quiero dejar mi bolsa aquí"], think: 4, watch: [pair("salir mi bolsa", "Leaving something behind, so dejar.")] },
    { id: "p15", kind: "prompt", cue: "Any taxi.", answers: ["Cualquier taxi"], think: 3, watch: [pair("cualquiera taxi", "The thing is named, so cualquier: cualquier taxi.")] },

    g("s12", "And a little story with two of them: leave the house, then take something to a friend's."),
    {
      id: "p16",
      kind: "prompt",
      cue: "I'm going to leave the house, and take a drink to a friend's place.",
      tip: "Leave the house: salir de casa. A drink: una bebida. To a friend's place: a casa de un amigo.",
      answers: ["Voy a salir de casa y llevar una bebida a casa de un amigo", "Voy a salir de casa y voy a llevar una bebida a casa de un amigo"],
      think: 8,
    },
    g("s13", "That's the four pairs. Before you pick a word, ask what you mean: how much or which occasion, take or carry, a place or a thing, named or alone."),
  ],
};

/** The sixth hack: para by default, por for how long and how much. */
const pp = (said: string, fix: string) => ({ said, tag: "para-por" as const, fix });
export const TIP_PARA: EsLesson = {
  id: "esh6",
  module: 0,
  title: "Para or por in under 1 minute (\"for\")",
  goal: "Both mean for. Use para by default; use por for how long something lasted and for how much it cost.",
  trains: "para by default, por for time spent and for prices",
  minutes: 6,
  tags: ["beginner", "hints-and-tips", "para-vs-por", "for-in-spanish", "prepositions", "1-minute-hack"],
  card: {
    title: "The quick-decision rule",
    lead: "Want to say \"for\"? When in doubt, para. Switch to por for just two things:",
    rows: [
      { say: "para", means: "the default", then: "una mesa para dos · es para mi padre · es para mi amigo" },
      { say: "por", means: "how long: time spent", then: "caminé por dos horas" },
      { say: "por", means: "how much: a price", then: "compré la cerveza por tres euros" },
    ],
    rules: [
      "There are more uses of por later on, but this gets you speaking right now. ¡Vamos!",
      "Time spent links to tiempo from the last hack: how much time, so por.",
      "In Spain people often drop it for time: caminé dos horas is fine too.",
    ],
  },
  segments: [
    g("s01", "Para and por can both mean for. Here's all you need today: para by default. Por for two things only: how long, and how much."),
    es("s02", "Una mesa para dos. Caminé por dos horas. Compré la cerveza por tres euros."),

    g("s03", "Para first, your default. A table for two. It's for my father. It's for my friend."),
    { id: "p01", kind: "prompt", cue: "A table for two.", answers: ["Una mesa para dos"], think: 3, watch: [pp("mesa por dos", "A table for two people: para. Una mesa para dos.")] },
    { id: "p02", kind: "prompt", cue: "It's for my father.", tip: "My father: mi padre.", answers: ["Es para mi padre"], think: 3, watch: [pp("es por mi padre", "A gift or thing for someone: para. Es para mi padre.")] },
    { id: "p03", kind: "prompt", cue: "It's for my friend.", answers: ["Es para mi amigo", "Es para mi amiga"], think: 3, watch: [pp("es por mi amigo", "For someone: para. Es para mi amigo."), pp("es por mi amiga", "For someone: para. Es para mi amiga.")] },

    g("s04", "Por for how long. I walked: caminé. Learn it as a chunk."),
    {
      id: "p04",
      kind: "prompt",
      cue: "I walked for two hours.",
      answers: ["Caminé por dos horas", "Caminé dos horas"],
      think: 4,
      watch: [pp("camine para dos horas", "How long, so por: caminé por dos horas.")],
    },

    g("s05", "And por for how much. I bought: compré."),
    {
      id: "p05",
      kind: "prompt",
      cue: "I bought the beer for three euros.",
      answers: ["Compré la cerveza por tres euros", "Compré la cerveza por tres dólares"],
      think: 5,
      watch: [pp("cerveza para tres", "A price, so por: compré la cerveza por tres euros.")],
    },
    {
      id: "p06",
      kind: "prompt",
      cue: "And in dollars: I bought the beer for three dollars.",
      answers: ["Compré la cerveza por tres dólares"],
      think: 4,
      watch: [pp("cerveza para tres", "A price, so por: por tres dólares.")],
    },

    g("s06", "Now choose. Ask yourself: is it how long, or how much? If not, para."),
    { id: "p07", kind: "prompt", cue: "A table for four.", answers: ["Una mesa para cuatro"], think: 3, watch: [pp("mesa por cuatro", "Not how long or how much, so para.")] },
    { id: "p08", kind: "prompt", cue: "The coffee is for my mother.", tip: "My mother: mi madre.", answers: ["El café es para mi madre"], think: 4, watch: [pp("es por mi madre", "For someone, so para: es para mi madre.")] },
    { id: "p09", kind: "prompt", cue: "I walked for an hour.", tip: "An hour: una hora.", answers: ["Caminé por una hora", "Caminé una hora"], think: 4, watch: [pp("camine para una hora", "How long, so por: caminé por una hora.")] },
    { id: "p10", kind: "prompt", cue: "I bought the coffee for two euros.", answers: ["Compré el café por dos euros"], think: 4, watch: [pp("cafe para dos euros", "How much, so por: por dos euros.")] },
    { id: "p11", kind: "prompt", cue: "This beer is for you.", tip: "For you: para ti.", answers: ["Esta cerveza es para ti"], think: 4, watch: [pp("es por ti", "A thing for someone, so para: es para ti.")] },
    g("s07", "That's it. Para unless it's how long or how much. There's more to por later, but this gets you talking now. ¡Vamos!"),
  ],
};

/** The seventh hack: tell someone to do something. -ar → -a, -er / -ir → -e. */
const cmd = (said: string, fix: string) => ({ said, tag: "command" as const, fix });
export const TIP_COMMANDS: EsLesson = {
  id: "esh7",
  module: 0,
  title: "Tell someone to do something in under 30 seconds (quick commands)",
  goal: "Look! Listen! Eat! Open the door! Swap one ending on the doing word and you can tell anyone what to do.",
  trains: "-ar → -a, -er / -ir → -e, por favor to keep it polite",
  minutes: 5,
  tags: ["beginner", "hints-and-tips", "commands", "commands-in-spanish", "verbs", "30-second-hack"],
  card: {
    title: "The quick-swap formula",
    lead: "Take the doing word as you'd find it in the dictionary, and swap the ending:",
    rows: [
      { say: "-ar → -a", means: "the a stays", then: "mirar → ¡mira! · escuchar → ¡escucha!" },
      { say: "-er / -ir → -e", means: "it shifts to e", then: "comer → ¡come! · abrir → ¡abre!" },
    ],
    rules: [
      "Add por favor to keep it warm and polite: abre la puerta, por favor.",
      "This is the friendly way, for friends, family and kids.",
      "It works for most doing words. A few everyday ones break it (ven, pon, haz): you'll pick those up as you go.",
      "Next step: snap lo or la onto the end for \"it\": míralo, cómelo, ábrela. That's hack 22.",
    ],
  },
  segments: [
    g("s01", "Here's how to tell people to do things in Spanish in under 30 seconds. Take the doing word and swap one ending."),
    g("s02", "Words ending in -ar: swap it for -a. The a stays. Words ending in -er or -ir: swap it for -e."),
    es("s03", "Mirar, mira. Escuchar, escucha. Comer, come. Abrir, abre."),

    g("s04", "The -ar words first. Mirar, to look."),
    { id: "p01", kind: "prompt", cue: "Look!", answers: ["Mira"], think: 3, watch: [cmd("mirar", "Swap -ar for -a: ¡mira!")] },
    { id: "p02", kind: "prompt", cue: "Listen! From escuchar.", answers: ["Escucha"], think: 3, watch: [cmd("escuchar", "Swap -ar for -a: ¡escucha!")] },

    g("s05", "Now -er and -ir: swap for -e. Comer, to eat. Abrir, to open."),
    { id: "p03", kind: "prompt", cue: "Eat! From comer.", answers: ["Come"], think: 3, watch: [cmd("comer", "Swap -er for -e: ¡come!")] },
    { id: "p04", kind: "prompt", cue: "Open! From abrir.", answers: ["Abre"], think: 3, watch: [cmd("abrir", "Swap -ir for -e: ¡abre!"), cmd("abra", "For a friend, swap -ir for -e: ¡abre!")] },
    { id: "p05", kind: "prompt", cue: "Open the door.", tip: "The door: la puerta.", answers: ["Abre la puerta"], think: 3, watch: [cmd("abrir la puerta", "Swap -ir for -e: abre la puerta.")] },
    { id: "p06", kind: "prompt", cue: "Open the door, please.", answers: ["Abre la puerta, por favor"], think: 4 },

    g("s06", "Now words you haven't swapped yet. Same trick, on the fly."),
    { id: "p07", kind: "prompt", cue: "Talk! From hablar.", answers: ["Habla"], think: 3, watch: [cmd("hablar", "Swap -ar for -a: ¡habla!")] },
    { id: "p08", kind: "prompt", cue: "Drink! From beber.", answers: ["Bebe"], think: 3, watch: [cmd("beber", "Swap -er for -e: ¡bebe!")] },
    { id: "p09", kind: "prompt", cue: "Write! From escribir.", answers: ["Escribe"], think: 3, watch: [cmd("escribir", "Swap -ir for -e: ¡escribe!")] },
    { id: "p10", kind: "prompt", cue: "Look at this, please. This: esto.", answers: ["Mira esto, por favor"], think: 4 },
    { id: "p11", kind: "prompt", cue: "Listen to me, please. To me: me, on the end.", answers: ["Escúchame, por favor", "Escúchame por favor"], think: 4 },
    g("s07", "That's it: -ar to -a, -er and -ir to -e, and por favor to keep it friendly."),
  ],
};

/** The eighth hack: la cosa for any word you're missing. Describe it, or say what it's for. */
const laCosa = { said: "el cosa", tag: "el-la-lo" as const, fix: "Cosa ends in -a, so it's always la cosa." };
export const TIP_COSA: EsLesson = {
  id: "esh8",
  module: 0,
  title: "Never get stuck on a missing word (the la cosa hack)",
  goal: "Forgot the word, or never knew it? Say la cosa, the thing, and describe it, or say what it's for.",
  trains: "la cosa + what it looks like or where it is, la cosa para + action word",
  minutes: 6,
  tags: ["beginner", "hints-and-tips", "speaking-hack", "vocabulary-shortcut", "cosa", "la-cosa", "circumlocution-hack", "1-minute-hack"],
  card: {
    title: "Work smart, not hard: la cosa",
    lead: "You don't need thousands of words before you speak. When one's missing, say la cosa, the thing, and keep going:",
    rows: [
      { say: "la cosa + what it's like", means: "describe how it looks or where it is", then: "la cosa grande en el bosque (a tree)" },
      { say: "la cosa para + action word", means: "say what it's for", then: "la cosa para comer (a fork) · la cosa para beber (a straw)" },
    ],
    rules: [
      "Cosa ends in -a, so it's always la cosa, and las cosas for more than one. Describing words that end in -o switch to -a: blanca y negra. Ones ending in -e stay: grande.",
      "La cosa para uses para from the para or por hack, with the action word unchanged: comer, beber.",
    ],
  },
  segments: [
    g("s01", "Here's a hack so you never freeze mid-sentence. When you don't know a word, say la cosa, the thing, and describe it."),
    g("s02", "Two ways. Say what it looks like or where it is. Or say what it's for: la cosa para, then an action word."),
    es("s03", "La cosa grande en el bosque. La cosa para comer."),

    g("s04", "Way one: what it looks like, or where it is. You've forgotten tree. Big thing: cosa grande. In the forest: en el bosque."),
    { id: "p01", kind: "prompt", cue: "You've forgotten tree. Say: the big thing in the forest.", answers: ["La cosa grande en el bosque"], think: 5, watch: [laCosa] },
    g("s05", "Forgotten cow? White and black: blanca y negra, with -a, because it's la cosa. With milk: con leche."),
    { id: "p02", kind: "prompt", cue: "You've forgotten cow. Say: the white and black thing with milk.", answers: ["La cosa blanca y negra con leche"], think: 6, watch: [laCosa] },

    g("s06", "Way two: what it's for. La cosa para, then the action word as it is. That's para from the para hack."),
    { id: "p03", kind: "prompt", cue: "You've forgotten fork. Say: the thing for eating.", answers: ["La cosa para comer"], think: 4, watch: [laCosa, { said: "cosa por comer", tag: "para-por", fix: "What it's for: para. La cosa para comer." }] },
    { id: "p04", kind: "prompt", cue: "You've forgotten straw. Say: the thing for drinking.", answers: ["La cosa para beber"], think: 4, watch: [laCosa, { said: "cosa por beber", tag: "para-por", fix: "What it's for: para. La cosa para beber." }] },

    g("s07", "Now new ones. You don't know the word: use la cosa."),
    { id: "p05", kind: "prompt", cue: "A key. The thing for opening the door.", answers: ["La cosa para abrir la puerta"], think: 5, watch: [laCosa] },
    { id: "p06", kind: "prompt", cue: "A pen. The thing for writing.", answers: ["La cosa para escribir"], think: 4, watch: [laCosa] },
    { id: "p07", kind: "prompt", cue: "Lots of things for eating.", tip: "More than one: las cosas.", answers: ["Las cosas para comer", "Muchas cosas para comer"], think: 4 },
    { id: "p08", kind: "prompt", cue: "A sun. The big yellow thing in the sky.", tip: "Yellow: amarilla, with -a. The sky: el cielo.", answers: ["La cosa grande y amarilla en el cielo", "La cosa amarilla grande en el cielo"], think: 6, watch: [laCosa] },
    g("s08", "And with the quick commands hack: look at the thing for drinking. Mira, la cosa para beber."),
    { id: "p09", kind: "prompt", cue: "Look, the thing for drinking!", answers: ["Mira, la cosa para beber"], think: 4 },
    g("s09", "That's the hack. Learn the word cosa and never get stuck mid-sentence again."),
  ],
};

/** The ninth hack: five patterns English speakers translate word for word, and get wrong. */
export const TIP_FIVE: EsLesson = {
  id: "esh9",
  module: 0,
  title: "5 Spanish rules your teacher hasn't taught you",
  goal: "Ago, how big, the little a before a person, I've been doing it for, and I would: five patterns that sound natural straight away.",
  trains: "hace + time, ¿qué tan…? / ¿cómo de…?, a before a person, llevo + time + -ando / -iendo, the whole word + -ía",
  minutes: 9,
  tags: ["beginner", "hints-and-tips", "hace", "personal-a", "llevo", "would-hack", "1-minute-hack"],
  card: {
    title: "The 5 rules",
    rows: [
      { say: "hace + time", means: "ago: hace goes first", then: "hace una semana: a week ago" },
      { say: "¿qué tan…? · ¿cómo de…?", means: "how + big, expensive, far…", then: "¿qué tan grande es? · in Spain: ¿cómo de grande es?" },
      { say: "doing word + a + person", means: "a little a before a person", then: "invité a mi hermana · ayudé a mi hermano" },
      { say: "llevo + time + -ando / -iendo", means: "I've been doing it for…", then: "llevo dos semanas trabajando" },
      { say: "whole doing word + -ía", means: "I would…", then: "caminar → caminaría · comer → comería" },
    ],
    rules: [
      "¿Qué tan…? is what most of Latin America says, and everyone understands it. In Spain you'll mostly hear ¿cómo de grande es?, and for price, ¿cuánto cuesta? All three count here.",
      "Think of the little a as a speed bump between the doing word and the person.",
      "-ando / -iendo is the same swap as the past-tense hack: trabajar → trabajando, estudiar → estudiando.",
      "For would, don't chop the ending off: keep the whole word and glue -ía on. A few everyday ones break it (tendría, haría, podría).",
    ],
  },
  segments: [
    g("s01", "Five rules that stop you translating word for word. Each one takes a few seconds."),

    g("s02", "Rule one: ago. Spanish puts hace first, then the time. A week ago: hace una semana."),
    es("s03", "Hace una semana."),
    { id: "p01", kind: "prompt", cue: "A week ago.", answers: ["Hace una semana"], think: 3, watch: [{ said: "una semana hace", tag: "hace", fix: "Hace goes first: hace una semana." }] },
    { id: "p02", kind: "prompt", cue: "Two days ago.", tip: "Days: días.", answers: ["Hace dos días"], think: 3, watch: [{ said: "dos dias hace", tag: "hace", fix: "Hace goes first: hace dos días." }] },

    g("s04", "Rule two: how big, how expensive. Not cómo on its own: qué tan. In Spain you'll also hear cómo de. Both count."),
    es("s05", "¿Qué tan grande es? ¿Cómo de grande es?"),
    {
      id: "p03",
      kind: "prompt",
      cue: "How big is it?",
      answers: ["¿Qué tan grande es?", "¿Cómo de grande es?"],
      think: 3,
      watch: [{ said: "como es grande", tag: "how", fix: "For how big: ¿qué tan grande es?, or in Spain ¿cómo de grande es?" }],
    },
    {
      id: "p04",
      kind: "prompt",
      cue: "How expensive is it?",
      tip: "Expensive: caro.",
      answers: ["¿Qué tan caro es?", "¿Cómo de caro es?", "¿Cuánto cuesta?"],
      think: 3,
      watch: [{ said: "como es caro", tag: "how", fix: "For how expensive: ¿qué tan caro es?, or in Spain ¿cuánto cuesta?" }],
    },

    g("s06", "Rule three: when a doing word lands on a person, put a little a in between, like a speed bump. I invited: invité. I helped: ayudé."),
    es("s07", "Invité a mi hermana. Ayudé a mi hermano."),
    { id: "p05", kind: "prompt", cue: "I invited my sister.", answers: ["Invité a mi hermana"], think: 4, watch: [{ said: "invite mi hermana", tag: "personal-a", fix: "A person, so the little a: invité a mi hermana." }] },
    { id: "p06", kind: "prompt", cue: "I helped my brother.", answers: ["Ayudé a mi hermano"], think: 4, watch: [{ said: "ayude mi hermano", tag: "personal-a", fix: "A person, so the little a: ayudé a mi hermano." }] },
    { id: "p07", kind: "prompt", cue: "I invited my friend.", answers: ["Invité a mi amigo", "Invité a mi amiga"], think: 4, watch: [{ said: "invite mi amigo", tag: "personal-a", fix: "A person, so the little a: invité a mi amigo." }, { said: "invite mi amiga", tag: "personal-a", fix: "A person, so the little a: invité a mi amiga." }] },

    g("s08", "Rule four: I've been doing something for a while. Llevo, then the time, then the -ando or -iendo word you made in the past-tense hack."),
    es("s09", "Llevo dos semanas trabajando. Llevo tres horas estudiando."),
    { id: "p08", kind: "prompt", cue: "I've been working for two weeks.", tip: "Trabajar → trabajando.", answers: ["Llevo dos semanas trabajando", "Llevo trabajando dos semanas"], think: 5 },
    { id: "p09", kind: "prompt", cue: "I've been studying for three hours.", tip: "Estudiar → estudiando.", answers: ["Llevo tres horas estudiando", "Llevo estudiando tres horas"], think: 5 },
    { id: "p10", kind: "prompt", cue: "I've been waiting for an hour.", tip: "Esperar → esperando.", answers: ["Llevo una hora esperando", "Llevo esperando una hora"], think: 5 },

    g("s10", "Rule five: I would. No separate word for would. Keep the whole doing word, don't chop anything, and glue -ía on the end."),
    es("s11", "Caminar, caminaría. Comer, comería."),
    { id: "p11", kind: "prompt", cue: "I would walk. From caminar.", answers: ["Caminaría"], think: 3, watch: [{ said: "caminia", tag: "would", fix: "Keep the whole word: caminar + ía = caminaría." }] },
    { id: "p12", kind: "prompt", cue: "I would eat. From comer.", answers: ["Comería"], think: 3, watch: [{ said: "comia", tag: "would", fix: "Keep the whole word: comer + ía = comería." }] },
    { id: "p13", kind: "prompt", cue: "A new one. I would live. From vivir.", answers: ["Viviría"], think: 3 },

    g("s12", "Now mix them."),
    { id: "p14", kind: "prompt", cue: "A week ago I invited my sister.", answers: ["Hace una semana invité a mi hermana", "Invité a mi hermana hace una semana"], think: 5 },
    { id: "p15", kind: "prompt", cue: "I'd eat, but I've been working for three hours.", tip: "But: pero.", answers: ["Comería, pero llevo tres horas trabajando", "Comería pero llevo tres horas trabajando"], think: 6 },
    g("s13", "Five rules: hace first, qué tan or cómo de, the little a, llevo plus time, and the whole word plus -ía. Your teacher will be impressed."),
  ],
};

/** The tenth hack: the four everyday jobs of que. */
const keepQue = (said: string, fix: string) => ({ said, tag: "que" as const, fix });
export const TIP_QUE: EsLesson = {
  id: "esh10",
  module: 0,
  title: "The 4 main meanings of que",
  goal: "What, than, that, and so: one short word, four everyday jobs. Learn to hear which one it's doing.",
  trains: "¿qué…? for what, que for than and that, ¡qué…! for so",
  minutes: 7,
  tags: ["beginner", "hints-and-tips", "que", "que-meanings", "what-than-that-so", "high-frequency", "comparisons", "1-minute-hack"],
  card: {
    title: "The 4 jobs of que",
    rows: [
      { say: "¿Qué…?", means: "what, in a question", then: "¿Qué quieres?" },
      { say: "que", means: "than, comparing two things", then: "mi equipo es mejor que tu equipo" },
      { say: "que", means: "that, joining two parts", then: "creo que tengo razón" },
      { say: "¡Qué…!", means: "so…!, how…!", then: "¡Qué grande! ¡Qué caro!" },
    ],
    rules: [
      "Say it \"keh\": one short beat.",
      "In writing, the question and the exclamation take an accent: ¿qué?, ¡qué! Than and that don't: mejor que, creo que.",
      "English often drops that (I think I'm right). Spanish never drops que: creo que tengo razón.",
      "¡Qué grande! is the cousin of ¿qué tan grande es? from the last hack: one exclaims, the other asks.",
    ],
  },
  segments: [
    g("s01", "Que is one of the shortest words in Spanish, and one of the busiest. Four jobs: what, than, that, and so. Say it keh."),
    es("s02", "¿Qué quieres? Mi equipo es mejor que tu equipo. Creo que tengo razón. ¡Qué grande!"),

    g("s03", "Job one: what, in a question."),
    { id: "p01", kind: "prompt", cue: "What do you want?", answers: ["¿Qué quieres?"], think: 3 },
    { id: "p02", kind: "prompt", cue: "What have you got?", tip: "You have: tienes.", answers: ["¿Qué tienes?"], think: 3 },

    g("s04", "Job two: than, when you compare. Mejor que: better than."),
    {
      id: "p03",
      kind: "prompt",
      cue: "My team is better than your team.",
      tip: "Team: equipo.",
      answers: ["Mi equipo es mejor que tu equipo", "Mi equipo es mejor que el tuyo"],
      think: 5,
      watch: [keepQue("mejor de tu", "Than is que: mejor que tu equipo.")],
    },

    g("s05", "Job three: that, joining two parts. And here's the catch: English often drops that. Spanish never drops que."),
    { id: "p04", kind: "prompt", cue: "I think I'm right.", tip: "I think: creo. I'm right: tengo razón.", answers: ["Creo que tengo razón"], think: 4, watch: [keepQue("creo tengo", "Never drop que: creo que tengo razón.")] },
    { id: "p05", kind: "prompt", cue: "You know it's important.", tip: "You know: sabes.", answers: ["Sabes que es importante"], think: 4, watch: [keepQue("sabes es importante", "Never drop que: sabes que es importante.")] },

    g("s06", "Job four: so, or how, to make a describing word louder. Grande, big: ¡qué grande! So big!"),
    { id: "p06", kind: "prompt", cue: "So big!", answers: ["¡Qué grande!"], think: 2 },
    { id: "p07", kind: "prompt", cue: "So expensive! How expensive!", answers: ["¡Qué caro!"], think: 2 },

    g("s07", "Now spot the job. Each line needs que; you work out which one."),
    { id: "p08", kind: "prompt", cue: "What are you eating? Hint: comes.", answers: ["¿Qué comes?", "¿Qué estás comiendo?"], think: 4 },
    { id: "p09", kind: "prompt", cue: "Coffee is better than tea.", tip: "Coffee: el café. Tea: el té.", answers: ["El café es mejor que el té"], think: 4, watch: [keepQue("mejor de el te", "Than is que: mejor que el té.")] },
    { id: "p10", kind: "prompt", cue: "I think it's expensive.", answers: ["Creo que es caro"], think: 3, watch: [keepQue("creo es caro", "Never drop que: creo que es caro.")] },
    { id: "p11", kind: "prompt", cue: "So good!", tip: "Good: bueno.", answers: ["¡Qué bueno!"], think: 2 },
    { id: "p12", kind: "prompt", cue: "How expensive is it? Then: so expensive!", tip: "Ask with qué tan, or in Spain cómo de; then exclaim.", answers: ["¿Qué tan caro es? ¡Qué caro!", "¿Cómo de caro es? ¡Qué caro!"], think: 5 },
    g("s08", "Four jobs: what, than, that, so. And never drop it where English drops that."),
  ],
};

/** The eleventh hack: he sido or he estado. The same split as soy and estoy, from foundation step 5. */
const se = (said: string, fix: string) => ({ said, tag: "ser-estar" as const, fix });
export const TIP_BEEN: EsLesson = {
  id: "esh11",
  module: 0,
  title: "Two ways to say \"I have been\" (he sido or he estado)",
  goal: "He sido for who or what you've been; he estado for how you've been, where you've been, and what you've been doing.",
  trains: "he sido for jobs and who you are, he estado for how, where and what you've been doing",
  minutes: 6,
  tags: ["beginner", "hints-and-tips", "he-sido", "he-estado", "he-sido-vs-he-estado", "i-have-been", "present-perfect", "1-minute-hack"],
  card: {
    title: "Two ways to say \"I have been\"",
    rows: [
      { say: "He sido", means: "who or what you've been: a job, a role", then: "he sido profesor · he sido piloto · he sido cantante" },
      { say: "He estado", means: "how, where, or what you've been doing", then: "he estado feliz · he estado en Colombia · he estado estudiando español" },
    ],
    rules: [
      "The h is silent: he sido is \"eh SEE-doh\", he estado is \"eh ehs-TAH-doh\".",
      "It's the same split as soy and estoy from step 5 of the foundation: who you are, or how and where you are.",
      "What you've been doing uses the -ando / -iendo word from the past-tense hack: estudiando.",
      "Cantante and piloto are the same for a man or a woman. A woman teacher is profesora.",
    ],
  },
  segments: [
    g("s01", "Two ways to say I have been. He sido for who or what you've been. He estado for how, where, or what you've been doing. The h is silent: eh."),
    es("s02", "He sido profesor. He estado feliz."),

    g("s03", "He sido: jobs and roles. Who or what you've been."),
    { id: "p01", kind: "prompt", cue: "I have been a teacher.", tip: "Teacher: profesor, or profesora. No word for a.", answers: ["He sido profesor", "He sido profesora"], think: 3, watch: [se("he estado profesor", "A job, so he sido: he sido profesor.")] },
    { id: "p02", kind: "prompt", cue: "I have been a pilot.", tip: "Pilot: piloto.", answers: ["He sido piloto"], think: 3, watch: [se("he estado piloto", "A job, so he sido: he sido piloto.")] },
    { id: "p03", kind: "prompt", cue: "I have been a singer.", tip: "Singer: cantante.", answers: ["He sido cantante"], think: 3, watch: [se("he estado cantante", "A job, so he sido: he sido cantante.")] },

    g("s04", "He estado: how you've been, where you've been, or what you've been doing."),
    { id: "p04", kind: "prompt", cue: "I have been happy.", tip: "Happy: feliz.", answers: ["He estado feliz"], think: 3, watch: [se("he sido feliz", "How you've been, so he estado: he estado feliz.")] },
    { id: "p05", kind: "prompt", cue: "I have been in Colombia.", answers: ["He estado en Colombia"], think: 3, watch: [se("he sido en", "Where you've been, so he estado: he estado en Colombia.")] },
    { id: "p06", kind: "prompt", cue: "I have been studying Spanish.", tip: "Estudiar → estudiando.", answers: ["He estado estudiando español"], think: 4, watch: [se("he sido estudiando", "What you've been doing, so he estado: he estado estudiando español.")] },

    g("s05", "Now choose. Is it who or what? He sido. How, where, or doing? He estado."),
    { id: "p07", kind: "prompt", cue: "I have been tired.", tip: "Tired: cansado, or cansada.", answers: ["He estado cansado", "He estado cansada"], think: 3, watch: [se("he sido cansado", "How you've been, so he estado."), se("he sido cansada", "How you've been, so he estado.")] },
    { id: "p08", kind: "prompt", cue: "I have been a student.", tip: "Student: estudiante.", answers: ["He sido estudiante"], think: 3, watch: [se("he estado estudiante", "Who you've been, so he sido.")] },
    { id: "p09", kind: "prompt", cue: "I have been in Madrid.", answers: ["He estado en Madrid"], think: 3, watch: [se("he sido en", "Where you've been, so he estado.")] },
    { id: "p10", kind: "prompt", cue: "I have been working a lot.", tip: "Trabajar → trabajando. A lot: mucho.", answers: ["He estado trabajando mucho"], think: 4, watch: [se("he sido trabajando", "What you've been doing, so he estado.")] },
    { id: "p11", kind: "prompt", cue: "I've been a teacher, and I've been in Spain.", answers: ["He sido profesor y he estado en España", "He sido profesora y he estado en España"], think: 6 },
    g("s06", "That's it. He sido: who or what. He estado: how, where, or what you've been doing."),
  ],
};

/** The twelfth hack: bueno / bien and malo / mal, a mirror. The same four examples on both sides. */
const bb = (said: string, fix: string) => ({ said, tag: "bueno-bien" as const, fix });
export const TIP_GOOD: EsLesson = {
  id: "esh12",
  module: 0,
  title: "Bueno or bien, malo or mal, in under 60 seconds",
  goal: "Good or well, bad or badly: bueno and malo for a person or thing, bien and mal for how something's done.",
  trains: "bueno / malo for a person or thing, bien / mal for how it's done, buena / mala, estoy bien",
  minutes: 6,
  tags: ["beginner", "hints-and-tips", "bueno-bien", "malo-mal", "bien-vs-bueno", "mal-vs-malo", "good-vs-well", "word-pairs", "1-minute-hack"],
  card: {
    title: "The 4-way mirror",
    rows: [
      { say: "bueno · malo", means: "good · bad: what a person or thing is like", then: "el hombre es bueno · el equipo es malo" },
      { say: "bien · mal", means: "well · badly: how something's done", then: "ella canta bien · hablamos español mal" },
    ],
    rules: [
      "Bueno and malo match what they describe: la comida es buena, la cerveza es mala. Bien and mal never change.",
      "You'll also hear bien and mal with estar, for how someone feels or whether something's right: estoy bien, está mal.",
    ],
  },
  segments: [
    g("s01", "Good or well, bad or badly. Spanish splits them with one mirror rule."),
    g("s02", "Bueno and malo describe a person or a thing: what it's like. Bien and mal describe how something is done."),
    es("s03", "El hombre es bueno. Ella canta bien. El equipo es malo. Hablamos español mal."),

    g("s04", "Good, for a person or thing: bueno."),
    { id: "p01", kind: "prompt", cue: "The man is good.", answers: ["El hombre es bueno"], think: 3, watch: [bb("hombre es bien", "A person, what he's like: bueno.")] },
    { id: "p02", kind: "prompt", cue: "The team is good.", answers: ["El equipo es bueno"], think: 3, watch: [bb("equipo es bien", "A thing, what it's like: bueno.")] },
    g("s05", "Well, for how something's done: bien."),
    { id: "p03", kind: "prompt", cue: "She sings well.", tip: "She sings: ella canta.", answers: ["Ella canta bien"], think: 3, watch: [bb("canta bueno", "How she sings: bien. Ella canta bien.")] },
    { id: "p04", kind: "prompt", cue: "We speak Spanish well.", tip: "We speak: hablamos.", answers: ["Hablamos español bien", "Hablamos bien español", "Hablamos bien el español"], think: 4, watch: [bb("espanol bueno", "How we speak: bien.")] },

    g("s06", "Now the mirror: bad. Same rule. Malo for a person or thing; mal for how it's done."),
    { id: "p05", kind: "prompt", cue: "The man is bad.", answers: ["El hombre es malo"], think: 3, watch: [bb("hombre es mal", "A person, what he's like: malo.")] },
    { id: "p06", kind: "prompt", cue: "The team is bad.", answers: ["El equipo es malo"], think: 3, watch: [bb("equipo es mal", "A thing, what it's like: malo.")] },
    { id: "p07", kind: "prompt", cue: "She sings badly.", answers: ["Ella canta mal"], think: 3, watch: [bb("canta malo", "How she sings: mal. Ella canta mal.")] },
    { id: "p08", kind: "prompt", cue: "We speak Spanish badly.", answers: ["Hablamos español mal", "Hablamos mal español", "Hablamos mal el español"], think: 4, watch: [bb("espanol malo", "How we speak: mal.")] },

    g("s07", "Bueno and malo match what they describe. La comida, la cerveza: buena, mala. Bien and mal never change."),
    { id: "p09", kind: "prompt", cue: "The food is good.", tip: "La comida.", answers: ["La comida es buena"], think: 3, watch: [bb("comida es bien", "A thing, what it's like: buena.")] },
    { id: "p10", kind: "prompt", cue: "The beer is bad.", answers: ["La cerveza es mala"], think: 3, watch: [bb("cerveza es mal", "A thing, what it's like: mala.")] },

    g("s08", "One more you'll hear everywhere: with estar, for how you feel or whether something's right. Estoy bien. Está mal."),
    { id: "p11", kind: "prompt", cue: "I'm fine.", answers: ["Estoy bien"], think: 2, watch: [bb("estoy bueno", "How you feel: estoy bien.")] },
    { id: "p12", kind: "prompt", cue: "That's wrong.", answers: ["Está mal", "Eso está mal"], think: 2 },
    g("s09", "And if you want to remember it fast: bueno and malo describe a person or thing; bien and mal describe how an action is done."),
  ],
};

/** The thirteenth hack: tú, te, ti. Doing, receiving, or after para / de / por / en. */
const you = (said: string, fix: string) => ({ said, tag: "tu-te-ti" as const, fix });
export const TIP_YOU: EsLesson = {
  id: "esh13",
  module: 0,
  title: "3 ways to say \"you\" in 30 seconds (tú, te or ti)",
  goal: "Tú when you're doing it, te when it's done to you, ti after para, de, por and en.",
  trains: "tú for doing, te for receiving (before the doing word), ti after para, de, por, en",
  minutes: 6,
  tags: ["beginner", "hints-and-tips", "pronouns", "tu-te-ti", "ways-to-say-you", "30-second-hack"],
  card: {
    title: "3 ways to say \"you\"",
    rows: [
      { say: "Tú", means: "you, doing it", then: "tú caminas · tú hablas · tú comes" },
      { say: "Te", means: "you, getting it: goes before the doing word", then: "te compré la pizza · te di la cerveza" },
      { say: "Ti", means: "you, after para, de, por, en", then: "es para ti · viene de ti · es por ti · creo en ti" },
    ],
    rules: [
      "Tú with an accent is you; tu without is your (tu equipo, tu país from earlier hacks). Ti never has an accent.",
      "Te jumps in front: te compré la pizza, literally \"you I-bought the pizza\". Ti sits after para, de, por, en, just like English: para ti.",
      "Es para ti (it's for you) and es por ti (it's because of you): para and por again.",
      "Two things you'll meet: with con it's contigo, never con ti. And Spanish often drops tú: caminas on its own means you walk.",
    ],
  },
  segments: [
    g("s01", "Three ways to say you, in thirty seconds. Tú when you're doing it. Te when it's done to you. Ti after para, de, por and en."),
    es("s02", "Tú caminas. Te compré la pizza. Es para ti."),

    g("s03", "Tú: you, doing the action."),
    { id: "p01", kind: "prompt", cue: "You walk.", answers: ["Tú caminas", "Caminas"], think: 3 },
    { id: "p02", kind: "prompt", cue: "You talk.", answers: ["Tú hablas", "Hablas"], think: 3 },
    { id: "p03", kind: "prompt", cue: "You eat.", answers: ["Tú comes", "Comes"], think: 3 },

    g("s04", "Te: you, receiving it. And it jumps in front of the doing word. I bought: compré. I gave: di."),
    { id: "p04", kind: "prompt", cue: "I bought you the pizza.", answers: ["Te compré la pizza"], think: 4, watch: [you("tu compre", "You're getting it, so te: te compré la pizza."), you("compre tu", "Te goes in front: te compré la pizza.")] },
    { id: "p05", kind: "prompt", cue: "I gave you the beer.", answers: ["Te di la cerveza"], think: 4, watch: [you("tu di", "You're getting it, so te: te di la cerveza.")] },

    g("s05", "Ti: after para, de, por and en. No accent on ti."),
    { id: "p06", kind: "prompt", cue: "It's for you.", answers: ["Es para ti"], think: 3, watch: [you("para tu", "After para, it's ti: es para ti."), you("para te", "After para, it's ti: es para ti.")] },
    { id: "p07", kind: "prompt", cue: "It comes from you.", tip: "It comes: viene.", answers: ["Viene de ti"], think: 3, watch: [you("de tu", "After de, it's ti: viene de ti.")] },
    { id: "p08", kind: "prompt", cue: "It's because of you.", tip: "Because of: por, like in the para or por hack.", answers: ["Es por ti"], think: 3, watch: [you("por tu", "After por, it's ti: es por ti.")] },
    { id: "p09", kind: "prompt", cue: "I believe in you.", tip: "I believe: creo.", answers: ["Creo en ti"], think: 3, watch: [you("en tu", "After en, it's ti: creo en ti.")] },

    g("s06", "Now pick: tú, te or ti."),
    { id: "p10", kind: "prompt", cue: "This coffee is for you.", answers: ["Este café es para ti"], think: 4, watch: [you("para tu", "After para, ti.")] },
    { id: "p11", kind: "prompt", cue: "I bought you a coffee.", answers: ["Te compré un café"], think: 4, watch: [you("tu compre", "You're getting it, so te.")] },
    { id: "p12", kind: "prompt", cue: "You speak Spanish well.", tip: "From the last hack: bien.", answers: ["Tú hablas español bien", "Hablas bien español", "Tú hablas bien español", "Hablas español bien"], think: 4 },
    { id: "p13", kind: "prompt", cue: "With you. Remember the one that's different.", answers: ["Contigo"], think: 3, watch: [you("con ti", "With you is one word: contigo.")] },
    g("s07", "That's it. Tú does it, te gets it, ti comes after para, de, por and en. And with you: contigo."),
  ],
};

/** The fourteenth hack: eres or estás. The same split as he sido / he estado, now for "you are". */
const se2 = (said: string, fix: string) => ({ said, tag: "ser-estar" as const, fix });
export const TIP_YOUARE: EsLesson = {
  id: "esh14",
  module: 0,
  title: "Two ways to say \"you are\" in under 60 seconds (eres or estás)",
  goal: "Eres for who or what someone is; estás for how they are, where they are, and what they're doing right now.",
  trains: "eres for who or what, estás for how, where and doing, no un / una before a job",
  minutes: 6,
  tags: ["beginner", "hints-and-tips", "ser-vs-estar", "eres-estas", "eres-vs-estas", "you-are", "1-minute-hack"],
  card: {
    title: "Two ways to say \"you are\"",
    rows: [
      { say: "Eres", means: "who or what someone is: a job, a role, who they are", then: "eres piloto · eres profesor · eres un hombre · eres una mujer" },
      { say: "Estás", means: "how, where, or what they're doing now", then: "estás feliz · estás en España · estás caminando" },
    ],
    rules: [
      "No un or una before a job: eres piloto, not eres un piloto. Other words keep it: eres un hombre, eres una mujer.",
      "The same split as he sido and he estado: who or what, or how, where and doing.",
      "Estás caminando uses the -ando / -iendo word from the past-tense hack. And tú is usually left out: eres is enough.",
    ],
  },
  segments: [
    g("s01", "Two ways to say you are. Eres for who or what someone is. Estás for how they are, where they are, or what they're doing right now. Same split as he sido and he estado."),
    es("s02", "Eres piloto. Estás feliz."),

    g("s03", "Eres: who or what. And for a job, no un or una: eres piloto, you are a pilot."),
    { id: "p01", kind: "prompt", cue: "You are a pilot.", answers: ["Eres piloto"], think: 3, watch: [se2("estas piloto", "A job, so eres: eres piloto."), { said: "eres un piloto", tag: "job", fix: "No un before a job: eres piloto." }] },
    { id: "p02", kind: "prompt", cue: "You are a teacher.", answers: ["Eres profesor", "Eres profesora"], think: 3, watch: [se2("estas profesor", "A job, so eres: eres profesor."), { said: "eres un profesor", tag: "job", fix: "No un before a job: eres profesor." }] },
    { id: "p03", kind: "prompt", cue: "You are a man.", tip: "Not a job, so un stays.", answers: ["Eres un hombre"], think: 3, watch: [se2("estas un hombre", "Who you are, so eres.")] },
    { id: "p04", kind: "prompt", cue: "You are a woman.", answers: ["Eres una mujer"], think: 3, watch: [se2("estas una mujer", "Who you are, so eres.")] },

    g("s04", "Estás: how, where, or what someone's doing now."),
    { id: "p05", kind: "prompt", cue: "You are happy.", answers: ["Estás feliz"], think: 3 },
    { id: "p06", kind: "prompt", cue: "You are in Spain.", answers: ["Estás en España"], think: 3, watch: [se2("eres en", "Where you are, so estás: estás en España.")] },
    { id: "p07", kind: "prompt", cue: "You are walking.", answers: ["Estás caminando"], think: 3, watch: [se2("eres caminando", "What you're doing, so estás: estás caminando.")] },

    g("s05", "Now choose: eres or estás."),
    { id: "p08", kind: "prompt", cue: "You are tired.", answers: ["Estás cansado", "Estás cansada"], think: 3, watch: [se2("eres cansado", "How you are right now: estás."), se2("eres cansada", "How you are right now: estás.")] },
    { id: "p09", kind: "prompt", cue: "You are a singer.", answers: ["Eres cantante"], think: 3, watch: [se2("estas cantante", "A job, so eres."), { said: "eres un cantante", tag: "job", fix: "No un before a job: eres cantante." }] },
    { id: "p10", kind: "prompt", cue: "You are at home.", tip: "At home: en casa.", answers: ["Estás en casa"], think: 3, watch: [se2("eres en", "Where you are: estás.")] },
    { id: "p11", kind: "prompt", cue: "You are studying Spanish.", answers: ["Estás estudiando español"], think: 4, watch: [se2("eres estudiando", "What you're doing: estás.")] },
    { id: "p12", kind: "prompt", cue: "You're a teacher, and you're in Madrid.", answers: ["Eres profesor y estás en Madrid", "Eres profesora y estás en Madrid"], think: 5 },
    g("s06", "Eres: who or what. Estás: how, where, and doing. Hopefully that clears up eres and estás for good!"),
  ],
};

/** The fifteenth hack: me, te, se, nos when you do something to yourself. Shaving and bathing all the way through. */
export const TIP_SELF: EsLesson = {
  id: "esh15",
  module: 0,
  title: "Reflexive verbs in Spanish explained simply (me, te, se, nos)",
  goal: "I shaved, they bathed: when something could be done to you or to someone else, Spanish adds a small word in front to say it was to yourself.",
  trains: "me, te, se, nos before the doing word; me afeité, se bañaron; se for him, her and them",
  minutes: 6,
  tags: ["beginner", "hints-and-tips", "reflexive-verbs", "me-te-se-nos", "me-te-se-nos-se", "1-minute-hack"],
  card: {
    title: "To yourself, or to someone else?",
    lead: "In English, I shaved means myself. In Spanish, afeité on its own makes people ask: who did you shave? So add a small word in front:",
    rows: [
      { say: "me", means: "myself", then: "me afeité: I shaved" },
      { say: "te", means: "yourself", then: "te afeitaste: you shaved" },
      { say: "se", means: "himself, herself, themselves", then: "se bañaron: they bathed" },
      { say: "nos", means: "ourselves", then: "nos bañamos: we bathed" },
    ],
    rules: [
      "Six English words, four Spanish ones: se does the work of himself, herself and themselves.",
      "Like te from the tú, te, ti hack, these go right in front of the doing word: me afeité, se bañaron.",
      "See the difference: bañaron al perro, they bathed the dog. Se bañaron, they bathed themselves.",
    ],
  },
  segments: [
    g("s01", "In English, I shaved means I shaved myself. In Spanish, afeité on its own leaves people wondering: who did you shave? So you add a little word in front: me."),
    es("s02", "Me afeité. Se bañaron."),

    g("s03", "Me: myself. I shaved: me afeité."),
    { id: "p01", kind: "prompt", cue: "I shaved.", tip: "Me in front: me afeité.", answers: ["Me afeité"], think: 3 },
    g("s04", "Se: themselves. They bathed: se bañaron."),
    { id: "p02", kind: "prompt", cue: "They bathed.", tip: "Se in front: se bañaron.", answers: ["Se bañaron"], think: 3 },
    g("s05", "And when it's done to someone else, the little word goes. They bathed the dog: bañaron al perro."),
    { id: "p03", kind: "prompt", cue: "They bathed the dog.", tip: "The dog: al perro. No se, it wasn't themselves.", answers: ["Bañaron al perro"], think: 4 },

    g("s06", "Now each little word. Te for yourself: you shaved, te afeitaste. Learn the end of each as a chunk."),
    { id: "p04", kind: "prompt", cue: "You shaved.", tip: "Te afeitaste.", answers: ["Te afeitaste"], think: 3 },
    { id: "p05", kind: "prompt", cue: "He shaved.", tip: "Se afeitó. Se for him.", answers: ["Se afeitó", "Él se afeitó"], think: 3 },
    { id: "p06", kind: "prompt", cue: "She bathed.", tip: "Se bañó. Se for her too.", answers: ["Se bañó", "Ella se bañó"], think: 3 },
    { id: "p07", kind: "prompt", cue: "We bathed.", tip: "Nos bañamos.", answers: ["Nos bañamos"], think: 3 },

    g("s07", "Last: which little word? Listen to who did it."),
    { id: "p08", kind: "prompt", cue: "I shaved this morning.", tip: "This morning: esta mañana.", answers: ["Me afeité esta mañana", "Esta mañana me afeité"], think: 4 },
    { id: "p09", kind: "prompt", cue: "They bathed in the sea.", tip: "In the sea: en el mar.", answers: ["Se bañaron en el mar"], think: 4 },
    g("s09", "Fill the gap: who got shaved, who got bathed? Say the whole sentence."),
    { id: "p10", kind: "prompt", cue: "Gap, afeité. I shaved, myself.", answers: ["Me afeité"], think: 3 },
    { id: "p11", kind: "prompt", cue: "Gap, bañaron. They bathed, themselves.", answers: ["Se bañaron"], think: 3 },
    { id: "p12", kind: "prompt", cue: "Gap, bañamos. We bathed, ourselves.", answers: ["Nos bañamos"], think: 3 },
    g("s08", "That's it: me, te, se, nos, right in front, whenever you did it to yourself."),
  ],
};

/** The sixteenth hack: questions are the same words with a rising voice, and ¿ warns you at the start. */
export const TIP_ASK: EsLesson = {
  id: "esh16",
  module: 0,
  title: "Why Spanish uses upside-down question marks (¿) and how to ask questions",
  goal: "Same words, same order, a rising voice. The ¿ at the start tells you to ask, from the very first word.",
  trains: "statement or question with the same words, a rising voice, why ¿ comes first",
  minutes: 5,
  tags: ["beginner", "hints-and-tips", "questions", "asking-questions", "upside-down-question-mark", "intonation-hack", "punctuation", "intonation", "1-minute-hack"],
  card: {
    title: "Why ¿ exists",
    lead: "English flips the words (I can play → can I play?) or adds do (you have → do you have?). Spanish changes nothing but your voice:",
    rows: [
      { say: "Puedo jugar.", means: "I can play", sound: "flat, then down at the end" },
      { say: "¿Puedo jugar?", means: "Can I play?", sound: "same words, voice rising at the end" },
      { say: "Tienes un perro. · ¿Tienes un perro?", means: "You have a dog. · Do you have a dog?", then: "no do, no flip: just the voice" },
    ],
    rules: [
      "With no flip and no do at the start, a reader wouldn't know it's a question until the last word. So ¿ warns you at the start: ask from word one.",
      "It matters most in long questions: ¿Quieres venir a la fiesta conmigo esta noche?",
      "In quick texts people sometimes skip the ¿. In proper writing, and when you read out loud, keep it.",
      "Honest note: the phone checks your words, and it can't hear the rise in your voice yet. Copy the Spanish voice: that's what people will hear.",
    ],
  },
  segments: [
    g("s01", "You've probably come across upside-down question marks in Spanish. Here's why they're there, and how to ask any question in a second."),
    g("s02", "English flips the words, or adds do. Spanish doesn't. Same words, same order: only your voice changes. It rises at the end."),
    es("s03", "Puedo jugar."),
    es("s04", "¿Puedo jugar?"),
    g("s05", "Hear that? Same words. The second one goes up at the end. Say the statement, then the question."),
    { id: "p01", kind: "prompt", cue: "I can play. A plain statement.", answers: ["Puedo jugar"], think: 3 },
    { id: "p02", kind: "prompt", cue: "Can I play? Same words: lift your voice at the end.", answers: ["¿Puedo jugar?"], think: 3 },
    es("s06", "Tienes un perro. ¿Tienes un perro?"),
    { id: "p03", kind: "prompt", cue: "You have a dog.", answers: ["Tienes un perro"], think: 3 },
    { id: "p04", kind: "prompt", cue: "Do you have a dog? No do in Spanish: just the rising voice.", answers: ["¿Tienes un perro?"], think: 3 },

    g("s07", "So why the upside-down mark? Without a flip or a do at the start, you wouldn't know it's a question until the end. The ¿ tells you up front: start asking now. It matters most in long questions."),
    es("s08", "¿Quieres venir a la fiesta conmigo esta noche?"),
    { id: "p05", kind: "prompt", cue: "Do you want to come to the party with me tonight? Ask from the first word.", tip: "With me: conmigo. Tonight: esta noche.", answers: ["¿Quieres venir a la fiesta conmigo esta noche?"], think: 7 },

    g("s09", "Now turn statements into questions, with words from earlier hacks."),
    { id: "p06", kind: "prompt", cue: "Do you have time?", tip: "Tiempo, from the 4 pairs hack.", answers: ["¿Tienes tiempo?"], think: 3 },
    { id: "p07", kind: "prompt", cue: "Is there a bar nearby?", tip: "Hay, from the 4 words hack. Nearby: cerca.", answers: ["¿Hay un bar cerca?"], think: 3 },
    { id: "p08", kind: "prompt", cue: "Are you in Spain?", tip: "Estás, from eres or estás.", answers: ["¿Estás en España?"], think: 3 },
    g("s10", "That's it: same words, rising voice, and the ¿ is your warning to ask from the start."),
  ],
};

/** The seventeenth hack: who it's done for. Me, te, le, nos, les, in front of the doing word. */
const front = (said: string, fix: string) => ({ said, tag: "in-front" as const, fix });
const lesFix = (said: string, fix: string) => ({ said, tag: "tu-te-ti" as const, fix });
const SWEETS = ["dulces", "caramelos", "chuches"];
export const TIP_FOR: EsLesson = {
  id: "esh17",
  module: 0,
  title: "Say who it's done for in 1 minute (me, te, le, nos, les)",
  goal: "I bought him the beer, I gave them the sweets: pick the person's little word and put it in front of the doing word.",
  trains: "me, te, le, nos, les in front of the doing word; le for him or her; le or les",
  minutes: 6,
  tags: ["beginner", "hints-and-tips", "me-te-le-nos-les", "indirect-object-hack", "word-order-hack", "word-order", "1-minute-hack"],
  card: {
    title: "Who it's for: the little word goes in front",
    rows: [
      { say: "me", means: "me", then: "me compró la cerveza: he bought me the beer" },
      { say: "te", means: "you", then: "te compré la pizza: I bought you the pizza" },
      { say: "le", means: "him or her", then: "le compré la cerveza: I bought him the beer" },
      { say: "nos", means: "us", then: "nos dio los dulces: she gave us the sweets" },
      { say: "les", means: "them", then: "les di los dulces: I gave them the sweets" },
    ],
    rules: [
      "Six English words, five Spanish ones: le does the work of him and her.",
      "It feels backwards at first: le compré la cerveza is literally \"him I bought the beer\". Say it that way in your head and it sticks.",
      "Same place as te compré la pizza from the tú, te, ti hack, and me afeité from the reflexive hack: right in front.",
      "In Spain, sweets are often caramelos or chuches. All three count here.",
    ],
  },
  segments: [
    g("s01", "Here's how to say who something's for. Pick the person's little word, and put it in front of the doing word."),
    g("s02", "Me: me. Te: you. Le: him or her. Nos: us. Les: them."),
    es("s03", "Compré la cerveza. Le compré la cerveza."),
    g("s04", "I bought the beer: compré la cerveza. For him? Le, in front: le compré la cerveza. Literally, him I bought the beer."),
    { id: "p01", kind: "prompt", cue: "I bought the beer.", answers: ["Compré la cerveza"], think: 3 },
    { id: "p02", kind: "prompt", cue: "I bought him the beer.", answers: ["Le compré la cerveza"], think: 4, watch: [front("compre le", "Le goes in front: le compré la cerveza.")] },
    es("s05", "Di los dulces. Les di los dulces."),
    g("s06", "I gave the sweets: di los dulces. To them? Les, in front: les di los dulces."),
    { id: "p03", kind: "prompt", cue: "I gave the sweets.", answers: SWEETS.map((w) => `Di los ${w}`), think: 3 },
    { id: "p04", kind: "prompt", cue: "I gave them the sweets.", answers: SWEETS.map((w) => `Les di los ${w}`), think: 4, watch: [front("di les", "Les goes in front: les di los dulces."), lesFix("le di los", "Them is les, with an s: les di los dulces.")] },

    g("s07", "Le covers him and her. So: I bought her the beer is the same, le compré la cerveza."),
    { id: "p05", kind: "prompt", cue: "I bought her the beer.", answers: ["Le compré la cerveza"], think: 3 },

    g("s08", "Now le or les. One person, le. More than one, les."),
    { id: "p06", kind: "prompt", cue: "I gave him the sweets.", answers: SWEETS.map((w) => `Le di los ${w}`), think: 3, watch: [lesFix("les di", "One person, so le: le di los dulces.")] },
    { id: "p07", kind: "prompt", cue: "I bought them the beer.", answers: ["Les compré la cerveza"], think: 3, watch: [lesFix("le compre", "Them is les: les compré la cerveza.")] },
    { id: "p08", kind: "prompt", cue: "I bought you the pizza. From the tú, te, ti hack.", answers: ["Te compré la pizza"], think: 3 },
    { id: "p09", kind: "prompt", cue: "She gave us the sweets. She gave: dio.", answers: SWEETS.map((w) => `Nos dio los ${w}`), think: 4 },
    { id: "p10", kind: "prompt", cue: "He bought me a coffee. He bought: compró.", answers: ["Me compró un café"], think: 4 },
    g("s09", "That's it: me, te, le, nos, les, right in front. Him I bought the beer: le compré la cerveza."),
  ],
};

/** The al hack: a + el = al (and de + el = del), because "a el" is too stoppity-starty. A la stays. */
const al = (said: string, fix: string) => ({ said, tag: "al" as const, fix });
export const TIP_AL: EsLesson = {
  id: "esh18",
  module: 0,
  title: "What al means in Spanish (a + el = al)",
  goal: "Fui al parque, not fui a el parque: a and el melt into al. A la stays as it is. And de + el is del.",
  trains: "a + el = al, a la stays, de + el = del",
  minutes: 5,
  tags: ["beginner", "hints-and-tips", "al", "al-contraction", "el-vs-la", "to-the-in-spanish", "contractions", "articles", "1-minute-hack"],
  card: {
    title: "The melt rule",
    rows: [
      { say: "a + el = al", means: "to the, before an el word", then: "fui al parque · voy al estadio" },
      { say: "a la", means: "to the, before a la word: stays two words", then: "fui a la playa · fui a la fiesta" },
      { say: "de + el = del", means: "from the, of the: the same melt", then: "salgo del parque" },
    ],
    rules: [
      "Why: a el is too stoppity-starty, two vowels crashing. So Spanish melts them into al. A la already flows, so it stays.",
      "Refresher from the best and the worst: el before words not ending in -a (el parque), la before words ending in -a (la playa).",
      "Fui a is from the past-tense hack: fui al parque, I went to the park.",
    ],
  },
  segments: [
    g("s01", "What does al mean? It's just a and el, to the, melted together. Fui a el parque is too stoppity-starty, too blocky. So: fui al parque."),
    es("s02", "Fui a la playa. Fui al parque."),

    g("s03", "La words first. A la flows fine, so it stays as two words."),
    { id: "p01", kind: "prompt", cue: "I went to the beach.", tip: "The beach: la playa.", answers: ["Fui a la playa"], think: 3 },
    { id: "p02", kind: "prompt", cue: "I went to the party.", tip: "The party: la fiesta.", answers: ["Fui a la fiesta"], think: 3 },

    g("s04", "Now el words. A and el melt: al."),
    { id: "p03", kind: "prompt", cue: "I went to the park.", tip: "The park: el parque. A + el: al.", answers: ["Fui al parque"], think: 3, watch: [al("a el parque", "A + el melts: fui al parque.")] },
    { id: "p04", kind: "prompt", cue: "I'm going to the stadium.", tip: "I'm going: voy. The stadium: el estadio.", answers: ["Voy al estadio"], think: 3, watch: [al("a el estadio", "A + el melts: voy al estadio.")] },

    g("s05", "Now choose: al, or a la? Listen for el or la."),
    { id: "p05", kind: "prompt", cue: "I'm going to the cinema.", tip: "The cinema: el cine.", answers: ["Voy al cine"], think: 3, watch: [al("a el cine", "A + el melts: voy al cine.")] },
    { id: "p06", kind: "prompt", cue: "I'm going to the shop.", tip: "The shop: la tienda.", answers: ["Voy a la tienda"], think: 3 },
    { id: "p07", kind: "prompt", cue: "I went to the bar.", tip: "The bar: el bar.", answers: ["Fui al bar"], think: 3, watch: [al("a el bar", "A + el melts: fui al bar.")] },
    { id: "p08", kind: "prompt", cue: "I went to the station.", tip: "The station: la estación.", answers: ["Fui a la estación"], think: 3 },

    g("s06", "Bonus: the twin. De and el, from the, melt the same way: del."),
    es("s07", "Salgo del parque."),
    { id: "p09", kind: "prompt", cue: "I'm leaving the park. I'm leaving: salgo de.", answers: ["Salgo del parque"], think: 4, watch: [al("de el parque", "De + el melts: salgo del parque.")] },
    { id: "p10", kind: "prompt", cue: "I'm coming from the stadium. I'm coming: vengo de.", answers: ["Vengo del estadio"], think: 4, watch: [al("de el estadio", "De + el melts: vengo del estadio.")] },
    g("s08", "Combine or keep separate? I give you the pieces; you say it the right way."),
    { id: "p11", kind: "prompt", cue: "Fui a, plus la playa.", answers: ["Fui a la playa"], think: 3, watch: [{ said: "fui al playa", tag: "al", fix: "La word: a la stays apart. Fui a la playa." }] },
    { id: "p12", kind: "prompt", cue: "Fui a, plus el parque.", answers: ["Fui al parque"], think: 3, watch: [{ said: "fui a el parque", tag: "al", fix: "A and el melt: fui al parque." }] },
    { id: "p13", kind: "prompt", cue: "Voy a, plus el estadio.", answers: ["Voy al estadio"], think: 3, watch: [{ said: "voy a el estadio", tag: "al", fix: "A and el melt: voy al estadio." }] },
    { id: "p14", kind: "prompt", cue: "Fui a, plus la fiesta.", answers: ["Fui a la fiesta"], think: 3 },
    g("s07b", "That's it: a and el make al, de and el make del, and a la stays as it is."),
  ],
};

/** The opinion builder: agree or disagree, then an opinion starter. Plug and play. */
const acuerdo = [
  { said: "estoy acuerdo", tag: "de-acuerdo" as const, fix: "Keep the de: estoy de acuerdo." },
  { said: "soy de acuerdo", tag: "ser-estar" as const, fix: "Where you stand uses estar: estoy de acuerdo." },
];
const KIND = ["superamable", "súper amable", "super amable"];
export const TIP_OPINION: EsLesson = {
  id: "esh19",
  module: 0,
  title: "How to give an opinion in Spanish (plug-and-play conversation builder)",
  goal: "Agree or disagree, then start your opinion: para mí, pienso que, en mi opinión. Chain them and you sound fluent straight away.",
  trains: "estoy de acuerdo / no estoy de acuerdo, para mí, pienso que, en mi opinión, chaining reasons",
  minutes: 7,
  tags: ["beginner", "hints-and-tips", "opinions", "giving-opinions", "estoy-de-acuerdo", "conversation-builder", "conversation-hacks", "agree-disagree", "1-minute-hack"],
  card: {
    title: "The 2-step opinion formula",
    rows: [
      { say: "Estoy de acuerdo. · No estoy de acuerdo.", means: "I agree. · I don't agree." },
      { say: "Para mí… · Pienso que… · En mi opinión…", means: "For me… · I think that… · In my opinion…" },
    ],
    rules: [
      "Keep the de: estoy de acuerdo, never estoy acuerdo. And it's estoy, not soy: where you stand uses estar, like how you feel.",
      "Para mí has an accent (me), unlike mi (my) in en mi opinión. Pienso que uses que from the 4 meanings of que: never drop it.",
      "El mejor país comes from the best and the worst. Chain your reasons like the steering trick: primero, también, y otra cosa.",
    ],
  },
  segments: [
    g("s01", "Here's a plug-and-play way to give your opinion. Step one: agree or disagree. Step two: start your opinion with one of three starters."),
    es("s02", "Estoy de acuerdo. No estoy de acuerdo."),
    { id: "p01", kind: "prompt", cue: "I agree.", answers: ["Estoy de acuerdo"], think: 3, watch: acuerdo },
    { id: "p02", kind: "prompt", cue: "I don't agree.", answers: ["No estoy de acuerdo"], think: 3, watch: acuerdo },

    g("s03", "Now the three starters. For me: para mí. I think that: pienso que. In my opinion: en mi opinión."),
    es("s04", "Para mí. Pienso que. En mi opinión."),
    { id: "p03", kind: "prompt", cue: "For me…", answers: ["Para mí"], think: 2 },
    { id: "p04", kind: "prompt", cue: "I think that…", answers: ["Pienso que"], think: 2, watch: [{ said: "pienso la", tag: "que", fix: "Never drop que: pienso que…" }] },
    { id: "p05", kind: "prompt", cue: "In my opinion…", answers: ["En mi opinión"], think: 2 },

    g("s05", "Now put it together. Someone says this. Agree, and build your answer one line at a time."),
    es("s06", "México es el mejor país."),
    { id: "p06", kind: "prompt", cue: "I agree.", answers: ["Estoy de acuerdo"], think: 2, watch: acuerdo },
    { id: "p07", kind: "prompt", cue: "For me, Mexico is the best country.", answers: ["Para mí, México es el mejor país"], think: 4 },
    { id: "p08", kind: "prompt", cue: "I think that the food is very tasty.", tip: "Very tasty: muy rica. Don't forget es.", answers: ["Pienso que la comida es muy rica"], think: 4, watch: [{ said: "comida muy rica", tag: "que", fix: "Keep the es: la comida es muy rica." }] },
    { id: "p09", kind: "prompt", cue: "And in my opinion, the people are super kind.", tip: "The people: la gente. Super kind: superamable.", answers: KIND.map((k) => `Y en mi opinión, la gente es ${k}`), think: 5 },

    g("s07", "Now the whole answer in one go, from memory."),
    es("s08", "México es el mejor país."),
    {
      id: "p10",
      kind: "prompt",
      cue: "All four: agree, for me it's the best country, the food is very tasty, and the people are super kind.",
      answers: KIND.map((k) => `Estoy de acuerdo. Para mí, México es el mejor país. Pienso que la comida es muy rica. Y en mi opinión, la gente es ${k}`),
      think: 14,
    },

    g("s09", "And if you don't agree? Same formula. Try: I don't agree. For me, Spain is the best country."),
    { id: "p11", kind: "prompt", cue: "I don't agree. For me, Spain is the best country.", answers: ["No estoy de acuerdo. Para mí, España es el mejor país"], think: 6, watch: acuerdo },
    g("s10", "That's the builder: agree or disagree, then para mí, pienso que, en mi opinión. Plug in any topic."),
  ],
};

/** "It" for things: -lo for an el thing, -la for a la thing, glued onto the unchanged doing word. */
const lola = (said: string, fix: string) => ({ said, tag: "lo-la" as const, fix });
export const TIP_IT: EsLesson = {
  id: "esh20",
  module: 0,
  title: "Two ways to say \"it\" for things (lo or la)",
  goal: "Quiero comprarlo, quiero comprarla: drop the thing and glue -lo or -la onto the doing word. El thing, -lo; la thing, -la.",
  trains: "-lo for an el thing, -la for a la thing, glued onto the unchanged doing word; lo / la in front with one doing word",
  minutes: 6,
  tags: ["beginner", "hints-and-tips", "lo-la", "lo-vs-la", "saying-it-in-spanish", "direct-object-hack", "pronouns", "gender", "1-minute-hack"],
  card: {
    title: "Two ways to say \"it\"",
    rows: [
      { say: "-lo", means: "it, for an el thing (usually not ending in -a)", then: "quiero comprar el apartamento → quiero comprarlo" },
      { say: "-la", means: "it, for a la thing (usually ending in -a)", then: "quiero comprar la casa → quiero comprarla" },
    ],
    rules: [
      "With two doing words (quiero comprar), glue it onto the end of the second one, unchanged: comprarlo, comprarla. Lo quiero comprar is fine too.",
      "With only one doing word, it steps in front instead: lo compro, la compro. Same place as le compré la cerveza.",
      "El or la is the rule from the best and the worst, and from al: el apartamento, la casa. In Spain a flat is often el piso: still -lo.",
      "With la cosa from the la cosa hack: quiero comprar la cosa → quiero comprarla.",
    ],
  },
  segments: [
    g("s01", "Two ways to say it, for things. If the thing is an el word, it's lo. If it's a la word, it's la. And you glue it onto the end of the doing word."),
    es("s02", "Quiero comprar el apartamento. Quiero comprarlo."),
    es("s03", "Quiero comprar la casa. Quiero comprarla."),

    g("s04", "El apartamento first. Say the full sentence, then swap the apartment for lo."),
    { id: "p01", kind: "prompt", cue: "I want to buy the apartment.", answers: ["Quiero comprar el apartamento", "Quiero comprar el piso"], think: 4 },
    { id: "p02", kind: "prompt", cue: "I want to buy it. The apartment.", answers: ["Quiero comprarlo", "Lo quiero comprar"], think: 3, watch: [lola("comprarla", "Apartamento is an el word, so -lo: quiero comprarlo.")] },
    g("s05", "Now la casa: a la word, so -la."),
    { id: "p03", kind: "prompt", cue: "I want to buy the house.", answers: ["Quiero comprar la casa"], think: 4 },
    { id: "p04", kind: "prompt", cue: "I want to buy it. The house.", answers: ["Quiero comprarla", "La quiero comprar"], think: 3, watch: [lola("comprarlo", "Casa is a la word, so -la: quiero comprarla.")] },

    g("s06", "Quick swaps. I tell you the thing; you say I want to buy it, with -lo or -la."),
    { id: "p05", kind: "prompt", cue: "The car. El coche. I want to buy it.", answers: ["Quiero comprarlo", "Lo quiero comprar"], think: 3, watch: [lola("comprarla", "El coche: -lo. Quiero comprarlo.")] },
    { id: "p06", kind: "prompt", cue: "The beer. La cerveza. I want to buy it.", answers: ["Quiero comprarla", "La quiero comprar"], think: 3, watch: [lola("comprarlo", "La cerveza: -la. Quiero comprarla.")] },
    { id: "p07", kind: "prompt", cue: "The coffee. El café. I want to drink it. Drink: beber.", answers: ["Quiero beberlo", "Lo quiero beber"], think: 3, watch: [lola("beberla", "El café: -lo. Quiero beberlo.")] },
    { id: "p08", kind: "prompt", cue: "The door. La puerta. I want to open it. Open: abrir.", answers: ["Quiero abrirla", "La quiero abrir"], think: 3, watch: [lola("abrirlo", "La puerta: -la. Quiero abrirla.")] },

    g("s07", "And with just one doing word, it steps in front: lo compro, la compro."),
    { id: "p09", kind: "prompt", cue: "I'll buy it. The apartment. I buy: compro.", answers: ["Lo compro"], think: 3, watch: [lola("la compro", "Apartamento: lo. Lo compro.")] },
    { id: "p10", kind: "prompt", cue: "I'll buy it. The house.", answers: ["La compro"], think: 3, watch: [lola("lo compro", "Casa: la. La compro.")] },
    g("s08", "That's it: -lo for el things, -la for la things, glued on the end, or in front when there's only one doing word."),
  ],
};

/** Five more pairs beginners mix up: fun / funny, hat / cap, a lot / very, look for / find, learn / teach. */
export const TIP_PAIRS5: EsLesson = {
  id: "esh21",
  module: 0,
  title: "Stop confusing these 5 pairs of Spanish words",
  goal: "Fun or funny, hat or cap, a lot or very, look for or find, learn or teach: five pairs where beginners pick one word for both.",
  trains: "divertido / gracioso, sombrero / gorra, mucho / muy, buscar / encontrar, aprender / enseñar",
  minutes: 8,
  tags: ["beginner", "hints-and-tips", "word-pairs", "stop-confusing", "divertido-vs-gracioso", "sombrero-vs-gorra", "mucho-vs-muy", "buscar-vs-encontrar", "aprender-vs-ensenar", "troubleshooting", "vocabulary", "1-minute-hack"],
  card: {
    title: "The 5-pair cheat sheet",
    rows: [
      { say: "divertido · gracioso", means: "fun · funny", then: "una fiesta divertida · un amigo gracioso" },
      { say: "sombrero · gorra", means: "hat · cap", then: "un sombrero de sol · una gorra de béisbol" },
      { say: "mucho · muy", means: "a lot · very", then: "comí mucho · estoy muy cansado" },
      { say: "buscar · encontrar", means: "look for · find", then: "quiero buscar mis llaves · quiero encontrar mis llaves" },
      { say: "aprender · enseñar", means: "learn · teach", then: "quiero aprender español · quiero enseñar inglés" },
    ],
    rules: [
      "Mucho goes with doing or things: comí mucho. Muy boosts a describing word: muy cansado (muy cansada for a woman). Like ¡qué caro! from the que hack.",
      "Buscar already means look for: buscar mis llaves, never buscar por mis llaves.",
      "A fun party (divertida) isn't a funny comedian (gracioso). And learning goes one way, teaching the other.",
    ],
  },
  segments: [
    g("s01", "Five pairs where English speakers pick one favourite word and use it for both. Let's lock them in."),

    g("s02", "One: fun is divertido. Funny, making you laugh, is gracioso. A fun party: una fiesta divertida, with -a for la fiesta."),
    { id: "p01", kind: "prompt", cue: "The party is fun.", answers: ["La fiesta es divertida"], think: 3, watch: [pair("fiesta es graciosa", "Fun is divertida: la fiesta es divertida.")] },
    { id: "p02", kind: "prompt", cue: "My friend is funny.", answers: ["Mi amigo es gracioso", "Mi amiga es graciosa"], think: 3, watch: [pair("amigo es divertido", "Funny, making you laugh: gracioso.")] },

    g("s03", "Two: a hat is un sombrero. A cap is una gorra. Don't call every cap a sombrero. I'm wearing: llevo."),
    { id: "p03", kind: "prompt", cue: "I'm wearing a cap.", answers: ["Llevo una gorra"], think: 3, watch: [pair("llevo un sombrero", "A cap is una gorra.")] },
    { id: "p04", kind: "prompt", cue: "I'm wearing a hat.", answers: ["Llevo un sombrero"], think: 3, watch: [pair("llevo una gorra", "A hat is un sombrero.")] },

    g("s04", "Three: a lot is mucho. Very is muy, right before a describing word."),
    es("s05", "Comí mucho. Estoy muy cansado."),
    { id: "p05", kind: "prompt", cue: "I ate a lot.", tip: "I ate: comí.", answers: ["Comí mucho"], think: 3, watch: [pair("comi muy", "A lot is mucho: comí mucho.")] },
    { id: "p06", kind: "prompt", cue: "I'm very tired.", answers: ["Estoy muy cansado", "Estoy muy cansada"], think: 3, watch: [pair("mucho cansado", "Very is muy: estoy muy cansado."), pair("mucho cansada", "Very is muy: estoy muy cansada.")] },
    { id: "p07", kind: "prompt", cue: "It's very expensive.", answers: ["Es muy caro"], think: 3, watch: [pair("mucho caro", "Very is muy: es muy caro.")] },

    g("s06", "Four: buscar is to look for. The for is already inside it. Encontrar is to find."),
    es("s07", "Quiero buscar mis llaves. Quiero encontrar mis llaves."),
    { id: "p08", kind: "prompt", cue: "I want to look for my keys.", tip: "My keys: mis llaves.", answers: ["Quiero buscar mis llaves"], think: 4, watch: [pair("buscar por", "Buscar already means look for: quiero buscar mis llaves.")] },
    { id: "p09", kind: "prompt", cue: "I want to find my keys.", answers: ["Quiero encontrar mis llaves"], think: 4, watch: [pair("quiero buscar mis", "Find is encontrar: quiero encontrar mis llaves.")] },

    g("s08", "Five: aprender is to learn. Enseñar is to teach. Opposite directions."),
    { id: "p10", kind: "prompt", cue: "I want to learn Spanish.", answers: ["Quiero aprender español"], think: 3, watch: [pair("ensenar espanol", "Learn is aprender: quiero aprender español.")] },
    { id: "p11", kind: "prompt", cue: "I want to teach English.", answers: ["Quiero enseñar inglés"], think: 3, watch: [pair("aprender ingles", "Teach is enseñar: quiero enseñar inglés.")] },
    { id: "p12", kind: "prompt", cue: "Can you teach me? Te from earlier: me, in front.", answers: ["¿Me enseñas?", "¿Puedes enseñarme?", "¿Me puedes enseñar?"], think: 4 },
    g("s09", "Five pairs: divertido or gracioso, sombrero or gorra, mucho or muy, buscar or encontrar, aprender or enseñar."),
  ],
};

/** The 90-second crash course: five rules at once, with command + it (cómpralo / cómprala) as the new piece. */
const isEs = (said: string, fix: string) => ({ said, tag: "ser-estar" as const, fix });
export const TIP_CRASH: EsLesson = {
  id: "esh22",
  module: 0,
  title: "A year's worth of Spanish lessons in under 90 seconds (5-in-1 crash course)",
  goal: "Tú first, questions by tone, es or está, quick commands, and command + it: cómpralo, cómprala.",
  trains: "tú first, ¿…? by tone, es / está, -ar → -a and -er / -ir → -e, command + -lo / -la",
  minutes: 7,
  tags: ["beginner", "hints-and-tips", "commands", "es-esta", "questions", "lo-la", "mega-recap", "es-vs-esta", "commands-plus-it", "90-second-hack"],
  card: {
    title: "5 rules in 90 seconds",
    rows: [
      { say: "tú", means: "you: learn tú first, usted later", then: "the tú, te, ti hack" },
      { say: "¿Quieres salir?", means: "a question: same words, rising voice", then: "the ¿ hack" },
      { say: "es · está", means: "is: what it is · how, where, or doing", then: "la casa es grande · el perro está comiendo" },
      { say: "-ar → -a · -er / -ir → -e", means: "telling someone to do something", then: "escucha · come" },
      { say: "compra → cómpralo / cómprala", means: "do it: glue -lo or -la on the end", then: "cómpralo (el apartamento) · cómprala (la casa)" },
    ],
    rules: [
      "New today: rule 5. The command, then -lo for an el thing or -la for a la thing, glued on: cómpralo, cómprala.",
      "The accent on cómpralo just keeps the beat where it was in compra: COM-pra-lo. It sounds the same.",
      "Usted is the polite you for strangers and older people. Tú first gets you speaking now.",
    ],
  },
  segments: [
    g("s01", "A year's worth of Spanish in under ninety seconds. Five rules. Number one: there are two ways to say you, tú and usted. Learn tú first and thank yourself later."),

    g("s02", "Two: a question uses the same words as a statement. Only your voice changes."),
    es("s03", "Quieres salir. ¿Quieres salir?"),
    { id: "p01", kind: "prompt", cue: "You want to go out.", answers: ["Quieres salir"], think: 3 },
    { id: "p02", kind: "prompt", cue: "Do you want to go out? Lift your voice at the end.", answers: ["¿Quieres salir?"], think: 3 },

    g("s04", "Three: two ways to say is. Es for what someone or something is. Está for how, where, or what it's doing."),
    { id: "p03", kind: "prompt", cue: "Pablo is a man.", answers: ["Pablo es un hombre"], think: 3, watch: [isEs("pablo esta un", "What he is: es. Pablo es un hombre.")] },
    { id: "p04", kind: "prompt", cue: "The house is big.", answers: ["La casa es grande"], think: 3, watch: [isEs("casa esta grande", "What it's like: es. La casa es grande.")] },
    { id: "p05", kind: "prompt", cue: "Natalia is okay.", answers: ["Natalia está bien"], think: 3, watch: [isEs("natalia es bien", "How she is: está. Natalia está bien.")] },
    { id: "p06", kind: "prompt", cue: "The bathroom is there.", tip: "There: ahí.", answers: ["El baño está ahí", "El baño está allí"], think: 3, watch: [isEs("bano es ahi", "Where it is: está. El baño está ahí.")] },
    { id: "p07", kind: "prompt", cue: "The dog is eating.", tip: "Comer → comiendo.", answers: ["El perro está comiendo"], think: 3, watch: [isEs("perro es comiendo", "What it's doing: está.")] },

    g("s05", "Four: telling someone to do something. Swap -ar for -a, and -er or -ir for -e."),
    { id: "p08", kind: "prompt", cue: "Listen! From escuchar.", answers: ["Escucha"], think: 2, watch: [cmd("escuchar", "Swap -ar for -a: ¡escucha!")] },
    { id: "p09", kind: "prompt", cue: "Eat! From comer.", answers: ["Come"], think: 2, watch: [cmd("comer", "Swap -er for -e: ¡come!")] },
    { id: "p10", kind: "prompt", cue: "Buy! From comprar.", answers: ["Compra"], think: 2, watch: [cmd("comprar", "Swap -ar for -a: ¡compra!")] },

    g("s06", "Five, the new one: do it. Take the command and glue on -lo for an el thing, or -la for a la thing. The beat stays where it was: COM-pra-lo."),
    es("s07", "Compra. Cómpralo. Cómprala."),
    { id: "p11", kind: "prompt", cue: "Buy it! The apartment: el apartamento.", answers: ["Cómpralo"], think: 3, watch: [lola("comprala", "El apartamento: -lo. ¡Cómpralo!")] },
    { id: "p12", kind: "prompt", cue: "Buy it! The house: la casa.", answers: ["Cómprala"], think: 3, watch: [lola("compralo", "La casa: -la. ¡Cómprala!")] },
    { id: "p13", kind: "prompt", cue: "Eat it! The sandwich: el bocadillo.", answers: ["Cómelo"], think: 3, watch: [lola("comela", "El bocadillo: -lo. ¡Cómelo!")] },
    { id: "p14", kind: "prompt", cue: "Open it! The door: la puerta.", answers: ["Ábrela"], think: 3, watch: [lola("abrelo", "La puerta: -la. ¡Ábrela!")] },
    { id: "p15", kind: "prompt", cue: "Listen to it! The song: la canción.", answers: ["Escúchala"], think: 3, watch: [lola("escuchalo", "La canción: -la. ¡Escúchala!")] },
    g("s08", "Five rules in ninety seconds. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Five more rules: two new (words running together, and -é for "I will"), three refreshers (qué tan, hace, al). */
const fast = (id: string, text: string): EsSegment => ({ id, kind: "say", lang: "es", text, rate: 1.15 });
const slow = (id: string, text: string): EsSegment => ({ id, kind: "say", lang: "es", text, rate: 0.8 });
export const TIP_FIVE2: EsLesson = {
  id: "esh23",
  module: 0,
  title: "5 more Spanish rules your teacher hasn't taught you (words running together, and \"I will\")",
  goal: "Why natives sound so fast (dondestá, mijo), and caminaré for I will next to caminaría for I would. Plus qué tan, hace and al again.",
  trains: "words running together, the whole word + -é for I will, -ía for I would, ¿qué tan…?, hace + time, al",
  minutes: 8,
  tags: ["beginner", "hints-and-tips", "connected-speech", "future-will-hack", "would-hack", "que-tan", "hace", "al", "1-minute-hack"],
  card: {
    title: "5 more rules",
    rows: [
      { say: "dondestá · mijo", means: "new: when one word ends how the next begins, they run together", then: "¿dónde está? → dondestá · mi hijo → mijo" },
      { say: "caminaré · caminaría", means: "new: I will is the whole word + -é; I would is + -ía", then: "caminar → caminaré, caminaría" },
      { say: "¿qué tan…?", means: "refresher: how + big, expensive", then: "¿qué tan grande es? · in Spain: ¿cómo de grande es?" },
      { say: "hace + time", means: "refresher: ago", then: "hace tres semanas" },
      { say: "a + el = al", means: "refresher: never a el", then: "fui al parque" },
    ],
    rules: [
      "Mi hijo becomes mijo because the h is silent: the i of mi meets the i of hijo. You'll hear mijo mostly in Latin America, but words run together like this everywhere.",
      "Honest note: the phone writes dondestá as ¿dónde está?, so it checks your words, not the run-together sound. Copy the fast version: that's what you'll hear on the street.",
      "Will and would both keep the whole word: caminaré, caminaría. A few everyday ones break it (tendré, haré, podré).",
    ],
  },
  segments: [
    g("s01", "Five more rules your teacher hasn't taught you. Two are new: why native speakers sound so fast, and how to say I will. Three are quick refreshers."),

    g("s02", "New rule: words running together. When one word ends with the sound the next one starts with, they melt into one. Listen: slow, then fast."),
    slow("s03", "¿Dónde está?"),
    fast("s04", "¿Dónde está?"),
    g("s05", "Dondestá. Say it fast, like one word."),
    { id: "p01", kind: "prompt", cue: "Where is it? Fast, like one word: dondestá.", answers: ["¿Dónde está?"], think: 2 },
    g("s06", "Now mi hijo, my son. The h is silent, so the two i sounds meet: mijo."),
    slow("s07", "Mi hijo."),
    fast("s08", "Mi hijo."),
    { id: "p02", kind: "prompt", cue: "My son. Run it together: mijo.", answers: ["Mi hijo"], think: 2 },
    fast("s09", "¿Dónde está mi hijo?"),
    { id: "p03", kind: "prompt", cue: "Where's my son? All of it, fast.", answers: ["¿Dónde está mi hijo?"], think: 3 },

    g("s10", "New rule: I will. Like I would, there's no separate word. Keep the whole doing word and glue on -é. Caminar: caminaré, I will walk. And caminaría, I would walk."),
    es("s11", "Caminaré. Caminaría."),
    { id: "p04", kind: "prompt", cue: "I will walk.", answers: ["Caminaré"], think: 3, watch: [{ said: "caminaria", tag: "would", fix: "I will is -é: caminaré. Caminaría is I would." }] },
    { id: "p05", kind: "prompt", cue: "I would walk.", answers: ["Caminaría"], think: 3, watch: [{ said: "caminare", tag: "would", fix: "I would is -ía: caminaría. Caminaré is I will." }] },
    { id: "p06", kind: "prompt", cue: "I will eat. From comer.", answers: ["Comeré"], think: 3, watch: [{ said: "comeria", tag: "would", fix: "I will is -é: comeré." }] },
    { id: "p07", kind: "prompt", cue: "I will speak Spanish. From hablar.", answers: ["Hablaré español"], think: 3 },
    { id: "p08", kind: "prompt", cue: "I would live in Spain. From vivir.", answers: ["Viviría en España"], think: 4, watch: [{ said: "vivire en", tag: "would", fix: "I would is -ía: viviría." }] },

    g("s12", "Quick refreshers. How big is it?"),
    { id: "p09", kind: "prompt", cue: "How big is it?", answers: ["¿Qué tan grande es?", "¿Cómo de grande es?"], think: 3, watch: [{ said: "como es grande", tag: "how", fix: "¿Qué tan grande es?, or in Spain ¿cómo de grande es?" }] },
    { id: "p10", kind: "prompt", cue: "Three weeks ago.", answers: ["Hace tres semanas"], think: 3, watch: [{ said: "tres semanas hace", tag: "hace", fix: "Hace goes first: hace tres semanas." }] },
    { id: "p11", kind: "prompt", cue: "I went to the park.", answers: ["Fui al parque"], think: 3, watch: [{ said: "a el parque", tag: "al", fix: "A + el melts: fui al parque." }] },
    g("s13", "Five rules: words run together, -é for will, -ía for would, qué tan, hace, and al. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Four ways to say "I was": who / how-where-doing (as he sido / he estado) × no set time / a set stretch (durante…). */
const was = (said: string, fix: string) => ({ said, tag: "was" as const, fix });
const se3 = (said: string, fix: string) => ({ said, tag: "ser-estar" as const, fix });
/** "for two years": durante, por, or nothing (Spain often drops it). */
const forTime = (start: string, time: string) => [`${start} durante ${time}`, `${start} por ${time}`, `${start} ${time}`];
export const TIP_WAS: EsLesson = {
  id: "esh24",
  module: 0,
  title: "4 ways to say \"I was\" in Spanish (era, fui, estaba, estuve)",
  goal: "Who you were, or how, where and what you were doing; and whether you say how long. Four words, one simple grid.",
  trains: "era / fui for who you were, estaba / estuve for how, where and doing, durante + a set stretch of time",
  minutes: 8,
  tags: ["beginner", "hints-and-tips", "past-tense", "ser-vs-estar", "era-fui-estaba-estuve", "1-minute-hack"],
  card: {
    title: "The \"I was\" grid",
    lead: "Same split as he sido / he estado and eres / estás. Then one switch: do you say how long?",
    rows: [
      { say: "Era", means: "who or what you were: no set time", then: "era piloto · era estudiante" },
      { say: "Fui", means: "who or what you were: for a set stretch", then: "fui piloto durante dos años" },
      { say: "Estaba", means: "how, where, or doing: no set time", then: "estaba feliz · estaba en Colombia · estaba caminando" },
      { say: "Estuve", means: "how, where, or doing: for a set stretch", then: "estuve en Colombia durante seis semanas" },
    ],
    rules: [
      "The signal is durante + how long: durante dos años, durante cinco minutos. Hear it and pick fui or estuve.",
      "Por dos horas works too (from the para or por hack), and in Spain people often drop it: estuve dos horas. Durante is the clearest.",
      "No un or una before a job, like eres piloto: era piloto. Estaba caminando uses -ando from the past in 1 minute hack.",
    ],
  },
  segments: [
    g("s01", "Four ways to say I was. Don't panic: it's the split you know from he sido and he estado, plus one switch. Did you say how long?"),
    g("s02", "Who you were: era, or fui when you say how long. How, where, or doing: estaba, or estuve when you say how long. The signal is durante, for, plus a stretch of time."),

    g("s03", "Who you were. No set time: era."),
    { id: "p01", kind: "prompt", cue: "I was a pilot.", answers: ["Era piloto"], think: 3, watch: [se3("estaba piloto", "A job: era piloto.")] },
    { id: "p02", kind: "prompt", cue: "I was a student.", answers: ["Era estudiante"], think: 3, watch: [se3("estaba estudiante", "Who you were: era estudiante.")] },
    g("s04", "Now say how long, with durante: fui."),
    { id: "p03", kind: "prompt", cue: "I was a pilot for two years.", answers: forTime("Fui piloto", "dos años"), think: 5, watch: [was("era piloto durante", "A set stretch, so fui: fui piloto durante dos años.")] },
    { id: "p04", kind: "prompt", cue: "I was a student for five months.", answers: forTime("Fui estudiante", "cinco meses"), think: 5, watch: [was("era estudiante durante", "A set stretch, so fui: fui estudiante durante cinco meses.")] },

    g("s05", "How, where, or doing. No set time: estaba."),
    { id: "p05", kind: "prompt", cue: "I was happy.", answers: ["Estaba feliz"], think: 3 },
    { id: "p06", kind: "prompt", cue: "I was in Colombia.", answers: ["Estaba en Colombia"], think: 3, watch: [se3("era en colombia", "Where you were: estaba en Colombia.")] },
    { id: "p07", kind: "prompt", cue: "I was walking.", answers: ["Estaba caminando"], think: 3, watch: [se3("era caminando", "What you were doing: estaba caminando.")] },
    g("s06", "Now say how long: estuve."),
    { id: "p08", kind: "prompt", cue: "I was happy for five minutes.", answers: forTime("Estuve feliz", "cinco minutos"), think: 5, watch: [was("estaba feliz durante", "A set stretch, so estuve: estuve feliz durante cinco minutos.")] },
    { id: "p09", kind: "prompt", cue: "I was in Colombia for six weeks.", answers: forTime("Estuve en Colombia", "seis semanas"), think: 5, watch: [was("estaba en colombia durante", "A set stretch, so estuve: estuve en Colombia durante seis semanas.")] },
    { id: "p10", kind: "prompt", cue: "I was walking for two hours.", answers: forTime("Estuve caminando", "dos horas"), think: 5, watch: [was("estaba caminando durante", "A set stretch, so estuve: estuve caminando durante dos horas.")] },

    g("s07", "Now twins. The same sentence, with and without how long. Listen for durante."),
    { id: "p11", kind: "prompt", cue: "I was a teacher.", answers: ["Era profesor", "Era profesora"], think: 3 },
    { id: "p12", kind: "prompt", cue: "I was a teacher for ten years.", tip: "Ten: diez.", answers: [...forTime("Fui profesor", "diez años"), ...forTime("Fui profesora", "diez años")], think: 5, watch: [was("era profesor durante", "A set stretch, so fui."), was("era profesora durante", "A set stretch, so fui.")] },
    { id: "p13", kind: "prompt", cue: "I was in Madrid.", answers: ["Estaba en Madrid"], think: 3 },
    { id: "p14", kind: "prompt", cue: "I was in Madrid for three days.", answers: forTime("Estuve en Madrid", "tres días"), think: 5, watch: [was("estaba en madrid durante", "A set stretch, so estuve.")] },
    g("s08", "That's the grid. Who, or how, where, doing. Then: did you say how long? Era, fui, estaba, estuve."),
  ],
};

/** I should have / I could have: debería haber, podría haber + -ado / -ido. */
const ado = (said: string, fix: string) => ({ said, tag: "ado" as const, fix });
/** Should have: debería haber, or (Spain, just as common) tendría que haber. */
const should = (x: string) => [`Debería haber ${x}`, `Tendría que haber ${x}`];
export const TIP_SHOULD: EsLesson = {
  id: "esh25",
  module: 0,
  title: "How to say \"I should have\" and \"I could have\" in under 60 seconds (debería haber / podría haber)",
  goal: "Debería haber for I should have, podría haber for I could have. Then the doing word with -ado or -ido: ganado, respondido.",
  trains: "debería haber, podría haber, -ar → -ado, -er / -ir → -ido",
  minutes: 6,
  tags: ["beginner", "hints-and-tips", "deberia-haber", "podria-haber", "ado-ido", "1-minute-hack"],
  card: {
    title: "Should have, could have",
    rows: [
      { say: "debería haber…", means: "I should have…", then: "debería haber ganado" },
      { say: "podría haber…", means: "I could have…", then: "podría haber ganado" },
      { say: "-ar → -ado", means: "the doing word, after haber", then: "ganar → ganado" },
      { say: "-er / -ir → -ido", means: "the doing word, after haber", then: "responder → respondido · vivir → vivido" },
    ],
    rules: [
      "Start from the to… form: ganar, swap -ar for -ado: ganado. Responder, swap -er for -ido: respondido.",
      "Debería and podría end in -ía, like caminaría from the 5 rules hack. Just treat debería haber and podría haber as ready-made starters.",
      "In Spain you'll hear tendría que haber as often as debería haber: tendría que haber ganado. Both count here.",
      "Most doing words follow -ado / -ido. A few common ones don't (hacer → hecho, decir → dicho): you'll pick them up as you go.",
    ],
  },
  segments: [
    g("s01", "Here's how to talk about missed chances. Two starters: debería haber, I should have. Podría haber, I could have. Then the doing word with a new ending."),
    g("s02", "The ending: start from the to form. -ar becomes -ado. -er or -ir becomes -ido. Ganar, ganado. Responder, respondido."),
    es("s03", "Ganar, ganado. Responder, respondido."),

    g("s04", "First, just the swap."),
    { id: "p01", kind: "prompt", cue: "Ganar, to win. Swap -ar for -ado.", answers: ["Ganado"], think: 3 },
    { id: "p02", kind: "prompt", cue: "Responder, to respond. Swap -er for -ido.", answers: ["Respondido"], think: 3 },

    g("s05", "Now with the starters."),
    es("s06", "Debería haber ganado. Podría haber ganado."),
    { id: "p03", kind: "prompt", cue: "I should have won.", answers: should("ganado"), think: 4, watch: [ado("haber ganar", "After haber, -ado: debería haber ganado.")] },
    { id: "p04", kind: "prompt", cue: "I could have won.", answers: ["Podría haber ganado"], think: 4, watch: [ado("haber ganar", "After haber, -ado: podría haber ganado.")] },
    { id: "p05", kind: "prompt", cue: "I should have responded.", answers: should("respondido"), think: 4, watch: [ado("haber responder", "After haber, -ido: debería haber respondido.")] },
    { id: "p06", kind: "prompt", cue: "I could have responded.", answers: ["Podría haber respondido"], think: 4, watch: [ado("haber responder", "After haber, -ido: podría haber respondido.")] },

    g("s07", "Now new words, on the fly."),
    { id: "p07", kind: "prompt", cue: "I should have studied. From estudiar.", answers: should("estudiado"), think: 4, watch: [ado("haber estudiar", "After haber, -ado: estudiado.")] },
    { id: "p08", kind: "prompt", cue: "I could have eaten more. From comer. More: más.", answers: ["Podría haber comido más"], think: 4, watch: [ado("haber comer", "After haber, -ido: comido.")] },
    { id: "p09", kind: "prompt", cue: "I should have left earlier. From salir. Earlier: antes.", answers: should("salido antes"), think: 5, watch: [ado("haber salir", "After haber, -ido: salido.")] },
    { id: "p10", kind: "prompt", cue: "I could have lived in Spain. From vivir.", answers: ["Podría haber vivido en España"], think: 5, watch: [ado("haber vivir", "After haber, -ido: vivido.")] },
    g("s08", "That's it: debería haber, podría haber, and -ado or -ido. Now you can talk about every missed chance."),
  ],
};

/** Tell a story and share gossip: story words, three past starters, me dijo / le dije. One party story. */
const dijo = (said: string, fix: string) => ({ said, tag: "dijo" as const, fix });
export const TIP_STORY: EsLesson = {
  id: "esh26",
  module: 0,
  title: "Tell a story and share gossip in Spanish in under 1 minute",
  goal: "Primero, después, al final; fui a, estaba, iba a; and me dijo, le dije. Enough to tell a real story tonight.",
  trains: "primero, después, al final, fui a, estaba, iba a, me dijo, le dije",
  minutes: 8,
  tags: ["beginner", "hints-and-tips", "storytelling", "past-tense", "me-dijo-le-dije", "1-minute-hack"],
  card: {
    title: "The story and gossip formula",
    rows: [
      { say: "primero · después · al final", means: "story words: first · afterwards · in the end" },
      { say: "fui a · estaba · iba a", means: "past starters: I went to · I was · I was going to", then: "fui a una fiesta · estaba hablando con mi amigo · iba a bailar" },
      { say: "me dijo · le dije", means: "gossip: he or she told me · I told him or her", then: "me dijo que Natalia tiene novio · le dije: ¡qué locura!" },
    ],
    rules: [
      "Every past starter is from an earlier hack: fui a and iba a from the past in 1 minute, estaba from the I was grid.",
      "Me dijo and le dije use the little words from who it's done for: me is to me, le is to him or her. Dijo is he or she; dije is I.",
      "¡Qué locura!: what madness! It's the ¡qué…! from the 4 meanings of que.",
    ],
  },
  segments: [
    g("s01", "How to tell a story, and share some gossip, in Spanish in under a minute. Three building blocks."),

    g("s02", "First, your story words. Primero, first. Después, afterwards. Al final, in the end."),
    { id: "p01", kind: "prompt", cue: "First.", answers: ["Primero"], think: 2 },
    { id: "p02", kind: "prompt", cue: "Afterwards.", answers: ["Después"], think: 2 },
    { id: "p03", kind: "prompt", cue: "In the end.", answers: ["Al final"], think: 2 },

    g("s03", "Next, three past starters. Fui a, I went to. Estaba, I was. Iba a, I was going to."),
    { id: "p04", kind: "prompt", cue: "I went to a party.", answers: ["Fui a una fiesta"], think: 3 },
    { id: "p05", kind: "prompt", cue: "I was speaking with my friend.", tip: "Hablar → hablando.", answers: ["Estaba hablando con mi amigo", "Estaba hablando con mi amiga"], think: 4, watch: [{ said: "estaba hablar", tag: "ing", fix: "After estaba, the -ando word: estaba hablando." }] },
    { id: "p06", kind: "prompt", cue: "I was going to dance.", tip: "To dance: bailar.", answers: ["Iba a bailar"], think: 3 },

    g("s04", "And what's a good story without gossip? Me dijo: he or she told me. Le dije: I told him or her."),
    { id: "p07", kind: "prompt", cue: "He told me.", answers: ["Me dijo"], think: 2, watch: [dijo("me dije", "He told me: me dijo. Dije is I.")] },
    { id: "p08", kind: "prompt", cue: "I told him.", answers: ["Le dije"], think: 2, watch: [dijo("le dijo", "I told him: le dije. Dijo is he or she.")] },

    g("s05", "Now the whole story, line by line. Listen first."),
    es("s06", "Primero, fui a una fiesta. Y estaba hablando con mi amigo. Me dijo que Natalia tiene novio. Le dije: ¡qué locura! Después, iba a bailar. Pero estaba cansado. Al final, fui a casa."),
    { id: "p09", kind: "prompt", cue: "First, I went to a party.", answers: ["Primero, fui a una fiesta"], think: 3 },
    { id: "p10", kind: "prompt", cue: "And I was speaking with my friend.", answers: ["Y estaba hablando con mi amigo", "Y estaba hablando con mi amiga"], think: 3 },
    { id: "p11", kind: "prompt", cue: "He told me that Natalia has a boyfriend.", tip: "Boyfriend: novio. Keep que.", answers: ["Me dijo que Natalia tiene novio"], think: 4, watch: [dijo("me dije", "He told me: me dijo.")] },
    { id: "p12", kind: "prompt", cue: "I told him: what madness!", answers: ["Le dije: ¡qué locura!", "Le dije que qué locura"], think: 3, watch: [dijo("le dijo", "I told him: le dije.")] },
    { id: "p13", kind: "prompt", cue: "Afterwards, I was going to dance.", answers: ["Después, iba a bailar"], think: 3 },
    { id: "p14", kind: "prompt", cue: "But I was tired.", answers: ["Pero estaba cansado", "Pero estaba cansada"], think: 3 },
    { id: "p15", kind: "prompt", cue: "In the end, I went home.", tip: "Home: a casa.", answers: ["Al final, fui a casa", "Al final, me fui a casa"], think: 3 },

    g("s07", "Now the whole story, from memory. Take your time."),
    {
      id: "p16",
      kind: "prompt",
      cue: "The party story: the party, your friend, Natalia's boyfriend, what madness, dancing, tired, home.",
      answers: [
        "Primero, fui a una fiesta. Y estaba hablando con mi amigo. Me dijo que Natalia tiene novio. Le dije: ¡qué locura! Después, iba a bailar. Pero estaba cansado. Al final, fui a casa",
        "Primero, fui a una fiesta. Y estaba hablando con mi amiga. Me dijo que Natalia tiene novio. Le dije: ¡qué locura! Después, iba a bailar. Pero estaba cansada. Al final, fui a casa",
      ],
      think: 25,
    },
    g("s08", "And it's that simple. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Was, am, will be + -ing: estaba, estoy, estaré with -ando / -iendo. Yesterday, today, tomorrow. */
const when = (said: string, fix: string) => ({ said, tag: "when" as const, fix });
export const TIP_ING3: EsLesson = {
  id: "esh27",
  module: 0,
  title: "Past, present and future \"-ing\" in 3 phrases (estaba, estoy, estaré)",
  goal: "Ayer estaba trabajando, hoy estoy aprendiendo español, mañana estaré viajando: one -ing word, three time anchors.",
  trains: "estaba / estoy / estaré + -ando or -iendo, ayer / hoy / mañana",
  minutes: 6,
  tags: ["beginner", "hints-and-tips", "past-present-future", "estaba-estoy-estare", "ando-iendo", "1-minute-hack"],
  card: {
    title: "Time travel with -ing",
    rows: [
      { say: "estaba + -ando / -iendo", means: "I was …ing: yesterday", then: "ayer estaba trabajando" },
      { say: "estoy + -ando / -iendo", means: "I am …ing: today", then: "hoy estoy aprendiendo español" },
      { say: "estaré + -ando / -iendo", means: "I will be …ing: tomorrow", then: "mañana estaré viajando" },
    ],
    rules: [
      "The -ing word is the swap from the past in 1 minute hack: trabajar → trabajando, aprender → aprendiendo, viajar → viajando.",
      "Estaré has the -é of caminaré from the 5 more rules hack: will. Just use the three as ready-made anchors.",
      "For plans, Spanish often keeps it short: mañana viajo. Estaré viajando means you'll be in the middle of it.",
    ],
  },
  segments: [
    g("s01", "Past, present and future -ing, in three phrases. Estaba: I was. Estoy: I am. Estaré: I will be. Then the -ando or -iendo word."),
    es("s02", "Ayer estaba trabajando. Hoy estoy aprendiendo español. Mañana estaré viajando."),
    { id: "p01", kind: "prompt", cue: "Yesterday I was working.", answers: ["Ayer estaba trabajando", "Estaba trabajando ayer"], think: 4, watch: [when("ayer estoy", "Yesterday: estaba."), { said: "estaba trabajar", tag: "ing", fix: "The -ando word: estaba trabajando." }] },
    { id: "p02", kind: "prompt", cue: "Today I'm learning Spanish.", answers: ["Hoy estoy aprendiendo español", "Estoy aprendiendo español hoy"], think: 4, watch: [when("hoy estaba", "Today: estoy.")] },
    { id: "p03", kind: "prompt", cue: "Tomorrow I'll be travelling.", answers: ["Mañana estaré viajando", "Estaré viajando mañana"], think: 4, watch: [when("manana estoy viajando", "Tomorrow: estaré viajando.")] },

    g("s03", "Now swap the time, keep the action."),
    { id: "p04", kind: "prompt", cue: "Today I'm working.", answers: ["Hoy estoy trabajando"], think: 3 },
    { id: "p05", kind: "prompt", cue: "Tomorrow I'll be working.", answers: ["Mañana estaré trabajando"], think: 3, watch: [when("manana estoy", "Tomorrow: estaré.")] },
    { id: "p06", kind: "prompt", cue: "Yesterday I was learning Spanish.", answers: ["Ayer estaba aprendiendo español"], think: 4 },

    g("s04", "Now swap the action, keep the time. Make the -ing word yourself."),
    { id: "p07", kind: "prompt", cue: "Yesterday I was eating. From comer.", answers: ["Ayer estaba comiendo"], think: 3 },
    { id: "p08", kind: "prompt", cue: "Today I'm studying. From estudiar.", answers: ["Hoy estoy estudiando"], think: 3 },
    { id: "p09", kind: "prompt", cue: "Tomorrow I'll be dancing. From bailar.", answers: ["Mañana estaré bailando"], think: 3 },
    g("s05", "Three anchors, one -ing word: estaba, estoy, estaré. Yesterday, today, tomorrow."),
  ],
};

/** "To try", two ways (module 31): probar a thing (test it, taste it), intentar an action (attempt it). */
export const TIP_TRY: EsLesson = {
  id: "esh28",
  module: 0,
  title: "2 ways to say \"to try\" in Spanish (probar vs intentar)",
  goal: "Quiero probar la comida, quiero intentar conducir: probar a thing, intentar an action. Five sentences, ready tonight.",
  trains: "quiero probar + a thing, quiero intentar + an action",
  minutes: 5,
  tags: ["beginner", "hints-and-tips", "probar-vs-intentar", "to-try", "1-minute-hack"],
  card: {
    title: "Probar or intentar?",
    lead: "English has one \"try\". Spanish picks by what comes next.",
    rows: [
      { say: "probar + a thing", means: "to try: test it, taste it, try it on", then: "quiero probar la comida · quiero probar la cerveza" },
      { say: "intentar + an action", means: "to try to do something", then: "quiero intentar conducir · quiero intentar hablar español · quiero intentar nadar" },
    ],
    rules: [
      "Probar works for anything you test: food, a drink, clothes, an app, a car.",
      "After intentar, the action follows straight on: no extra word for \"to\". Intentar nadar, not intentar a nadar.",
      "Quiero, I want, opens both, so you can plug in a new thing or a new action at once.",
    ],
  },
  segments: [
    g("s01", "Two ways to say to try in Spanish. Probar, when you test or taste a thing. Intentar, when you attempt an action."),
    es("s02", "Quiero probar la comida. Quiero intentar conducir."),

    g("s03", "First, testing things. Probar, then the thing."),
    { id: "p01", kind: "prompt", cue: "I want to try the food.", tip: "Food: la comida.", answers: ["Quiero probar la comida"], think: 3, watch: [pair("intentar la comida", "A thing to taste: probar la comida.")] },
    { id: "p02", kind: "prompt", cue: "I want to try the beer.", tip: "Beer: la cerveza.", answers: ["Quiero probar la cerveza"], think: 3, watch: [pair("intentar la cerveza", "A thing to taste: probar la cerveza.")] },

    g("s04", "Now attempting actions. Intentar, then the action straight after. No extra word for to."),
    { id: "p03", kind: "prompt", cue: "I want to try to drive.", tip: "To drive: conducir.", answers: ["Quiero intentar conducir"], think: 3, watch: [pair("probar conducir", "An action to attempt: intentar conducir."), pair("intentar a conducir", "Straight on: intentar conducir.")] },
    { id: "p04", kind: "prompt", cue: "I want to try to speak Spanish.", answers: ["Quiero intentar hablar español"], think: 4, watch: [pair("probar hablar", "An action to attempt: intentar hablar."), pair("intentar a hablar", "Straight on: intentar hablar.")] },
    { id: "p05", kind: "prompt", cue: "I want to try to swim.", tip: "To swim: nadar.", answers: ["Quiero intentar nadar"], think: 3, watch: [pair("probar nadar", "An action to attempt: intentar nadar."), pair("intentar a nadar", "Straight on: intentar nadar.")] },

    g("s05", "Now fill the gap. Probar or intentar? Say the whole sentence."),
    { id: "p06", kind: "prompt", cue: "Quiero, gap, nadar. I want to try to swim.", answers: ["Quiero intentar nadar"], think: 3, watch: [pair("probar nadar", "Swimming is an action: intentar.")] },
    { id: "p07", kind: "prompt", cue: "Quiero, gap, la cerveza. I want to try the beer.", answers: ["Quiero probar la cerveza"], think: 3, watch: [pair("intentar la cerveza", "Beer is a thing: probar.")] },
    { id: "p08", kind: "prompt", cue: "Quiero, gap, conducir. I want to try to drive.", answers: ["Quiero intentar conducir"], think: 3, watch: [pair("probar conducir", "Driving is an action: intentar.")] },
    { id: "p09", kind: "prompt", cue: "Quiero, gap, la comida. I want to try the food.", answers: ["Quiero probar la comida"], think: 3, watch: [pair("intentar la comida", "Food is a thing: probar.")] },
    { id: "p10", kind: "prompt", cue: "Quiero, gap, hablar español. I want to try to speak Spanish.", answers: ["Quiero intentar hablar español"], think: 4, watch: [pair("probar hablar", "Speaking is an action: intentar.")] },
    g("s06", "A thing: probar. An action: intentar. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Four everyday starters in one combo (module 32): acabo de, iba a, estoy, voy a. */
const just = (said: string, fix: string) => ({ said, tag: "acabo-de" as const, fix });
export const TIP_COMBO: EsLesson = {
  id: "esh29",
  module: 0,
  title: "Speak Spanish using 4 simple phrases (acabo de, iba a, estoy, voy a)",
  goal: "Acabo de comer, e iba a correr, pero estoy cansado, así que voy a estudiar español: just now, the plan, how you feel, what's next.",
  trains: "acabo de, iba a, estoy, voy a, pero, así que",
  minutes: 6,
  tags: ["beginner", "hints-and-tips", "acabo-de", "iba-a", "estoy", "voy-a", "1-minute-hack"],
  card: {
    title: "The 4-phrase combo",
    lead: "What just happened, what you planned, how you feel, what's next.",
    rows: [
      { say: "acabo de + doing word", means: "I've just…", then: "acabo de comer: I've just eaten" },
      { say: "iba a + doing word", means: "I was going to…", then: "iba a correr: I was going to run" },
      { say: "estoy + how you feel", means: "I am…", then: "estoy cansado (a woman: cansada): I'm tired" },
      { say: "voy a + doing word", means: "I'm going to…", then: "voy a estudiar: I'm going to study" },
    ],
    rules: [
      "After acabo de, iba a and voy a, the doing word stays exactly as you find it in the dictionary: comer, correr, estudiar.",
      "Stitch them with pero (but) and así que (so).",
      "Y (and) turns into e before a word starting with an i sound: e iba a correr. Say y iba and you'll still be understood (and marked right).",
    ],
  },
  segments: [
    g("s01", "Speak Spanish using four simple phrases. Acabo de: I've just. Iba a: I was going to. Estoy: I am. Voy a: I'm going to."),
    es("s02", "Acabo de comer. Iba a correr. Estoy cansado. Voy a estudiar."),

    g("s03", "One at a time. Acabo de, then the doing word, just as it is."),
    { id: "p01", kind: "prompt", cue: "I've just eaten.", tip: "To eat: comer.", answers: ["Acabo de comer"], think: 3, watch: [just("acabo comer", "Keep de: acabo de comer."), just("acabo de comido", "The plain word: acabo de comer."), just("acabo de comiendo", "The plain word: acabo de comer.")] },
    { id: "p02", kind: "prompt", cue: "I was going to run.", tip: "To run: correr. Iba sounds like EE-bah.", answers: ["Iba a correr"], think: 3, watch: [just("iba correr", "Keep the little a: iba a correr.")] },
    { id: "p03", kind: "prompt", cue: "I'm tired.", tip: "Tired: cansado, or cansada.", answers: ["Estoy cansado", "Estoy cansada"], think: 2, watch: [{ said: "soy cansado", tag: "ser-estar", fix: "How you feel right now: estoy cansado." }, { said: "soy cansada", tag: "ser-estar", fix: "How you feel right now: estoy cansada." }] },
    { id: "p04", kind: "prompt", cue: "I'm going to study.", tip: "To study: estudiar.", answers: ["Voy a estudiar"], think: 3, watch: [just("voy estudiar", "Keep a: voy a estudiar.")] },

    g("s04", "Now swap the doing word. Same starters."),
    { id: "p05", kind: "prompt", cue: "I've just arrived.", tip: "To arrive: llegar.", answers: ["Acabo de llegar"], think: 3, watch: [just("acabo llegar", "Keep de: acabo de llegar.")] },
    { id: "p06", kind: "prompt", cue: "I was going to call you.", tip: "To call you: llamarte.", answers: ["Iba a llamarte", "Te iba a llamar"], think: 3 },
    { id: "p07", kind: "prompt", cue: "I'm going to sleep.", tip: "To sleep: dormir.", answers: ["Voy a dormir"], think: 3 },
    { id: "p11", kind: "prompt", cue: "I was going to study.", answers: ["Iba a estudiar"], think: 3, watch: [just("iba estudiar", "Keep the little a: iba a estudiar.")] },

    g("s05", "Now the whole combo, with pero, but, and así que, so. Listen first."),
    slow("s06", "Acabo de comer, e iba a correr, pero estoy cansado, así que voy a estudiar español."),
    { id: "p08", kind: "prompt", cue: "I've just eaten, and I was going to run.", tip: "And before iba: e.", answers: ["Acabo de comer, e iba a correr", "Acabo de comer e iba a correr", "Acabo de comer y iba a correr"], think: 4 },
    { id: "p09", kind: "prompt", cue: "But I'm tired, so I'm going to study Spanish.", answers: ["Pero estoy cansado, así que voy a estudiar español", "Pero estoy cansada, así que voy a estudiar español"], think: 5 },
    {
      id: "p10",
      kind: "prompt",
      cue: "All of it: I've just eaten, and I was going to run, but I'm tired, so I'm going to study Spanish.",
      answers: [
        "Acabo de comer, e iba a correr, pero estoy cansado, así que voy a estudiar español",
        "Acabo de comer, e iba a correr, pero estoy cansada, así que voy a estudiar español",
        "Acabo de comer y iba a correr, pero estoy cansado, así que voy a estudiar español",
        "Acabo de comer y iba a correr, pero estoy cansada, así que voy a estudiar español",
      ],
      think: 10,
      watch: [just("acabo comer", "Keep de: acabo de comer.")],
    },
    g("s08", "Now build your own line, from memory. To rest: descansar."),
    { id: "p12", kind: "prompt", cue: "I've just arrived, I'm tired, so I'm going to rest.", tip: "To rest: descansar.", answers: ["Acabo de llegar, estoy cansado, así que voy a descansar", "Acabo de llegar, estoy cansada, así que voy a descansar", "Acabo de llegar y estoy cansado, así que voy a descansar", "Acabo de llegar y estoy cansada, así que voy a descansar"], think: 8, watch: [just("acabo llegar", "Keep de: acabo de llegar."), just("voy descansar", "Keep the little a: voy a descansar.")] },
    g("s07", "Four starters, one real day. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** The general se (module 48, the spec's missing 18): se as the old-fashioned "one". ¿Se puede entrar? */
export const TIP_SE: EsLesson = {
  id: "esh30",
  module: 0,
  title: "One main meaning of se in under 60 seconds (the old-fashioned \"one\" trick)",
  goal: "¿Se puede entrar? Can one go in? Se is the old-fashioned one: people in general, not a person you name.",
  trains: "se puede, se + doing word for people in general",
  minutes: 5,
  tags: ["beginner", "hints-and-tips", "se-meaning", "impersonal-se", "can-one-enter", "1-minute-hack"],
  card: {
    title: "The se decoder",
    lead: "When se isn't about a named person, read it as the old-fashioned English \"one\".",
    rows: [
      { say: "¿Se puede entrar?", means: "Can one go in?", then: "everyday English: can we go in? · can people go in?" },
      { say: "¿Se puede comer aquí?", means: "Can one eat here?", then: "everyday English: can you eat here? · can people eat here?" },
      { say: "No se puede fumar", means: "One can't smoke", then: "everyday English: you can't smoke here" },
    ],
    rules: [
      "Se puede + any doing word, just as you find it in the dictionary: se puede entrar, se puede comer, se puede pagar con tarjeta.",
      "Put no in front for a rule: no se puede.",
      "Se has other jobs too, like me afeité, se bañaron from the reflexive hack. This is the one for people in general.",
    ],
  },
  segments: [
    g("s01", "You'll see se everywhere in Spanish. One of its main jobs: the old-fashioned English one. Can one go in? Can one eat here?"),
    es("s02", "¿Se puede entrar? ¿Se puede comer aquí?"),
    g("s03", "Read se as one, then say it in everyday English. Your turn: ask the question."),
    { id: "p01", kind: "prompt", cue: "Can one go in? Can we go in?", tip: "To go in: entrar.", answers: ["¿Se puede entrar?"], think: 3, watch: [{ said: "puedo entrar", tag: "pair", fix: "For people in general, se: ¿se puede entrar?" }] },
    { id: "p02", kind: "prompt", cue: "Can one eat here? Can people eat here?", tip: "Here: aquí.", answers: ["¿Se puede comer aquí?"], think: 3 },
    g("s04", "Now with no: the rule for everyone."),
    { id: "p03", kind: "prompt", cue: "One can't smoke here. You can't smoke here.", tip: "To smoke: fumar.", answers: ["No se puede fumar aquí"], think: 4 },
    { id: "p04", kind: "prompt", cue: "Can one pay by card?", tip: "To pay by card: pagar con tarjeta.", answers: ["¿Se puede pagar con tarjeta?"], think: 4 },
    g("s05", "Spot the general se. One person named, or people in general? Say the Spanish."),
    { id: "p05", kind: "prompt", cue: "People in general: can one go in?", answers: ["¿Se puede entrar?"], think: 3 },
    { id: "p06", kind: "prompt", cue: "Just me: can I go in?", tip: "Puedo: I can.", answers: ["¿Puedo entrar?"], think: 3 },
    { id: "p07", kind: "prompt", cue: "People in general: can one eat here?", answers: ["¿Se puede comer aquí?"], think: 3 },
    g("s06", "Se as one: se puede, no se puede. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

export const TIP_ORDER: EsLesson = {
  id: "esh31",
  module: 0,
  title: "Stop saying “yo quiero”: 3 phrases to sound way more fluent when ordering",
  goal: "¿Me das…?, ¿me pones…? and ¿tendrás…?: three everyday ways to order that sound natural, not like a textbook.",
  trains: "¿me das un/una…?, ¿me pones…?, ¿tendrás…?",
  minutes: 5,
  tags: ["beginner", "hints-and-tips", "ordering-food", "sound-more-fluent", "stop-saying-yo-quiero", "1-minute-hack"],
  card: {
    title: "3 ordering upgrades",
    lead: "\"Yo quiero un café\" works, but it sounds stiff. Swap in one of these.",
    rows: [
      { say: "¿Me das un/una…?", means: "Can I get a…?", then: "¿Me das un café, por favor? · polite, and understood everywhere" },
      { say: "¿Me pones…?", means: "Can I get…?", then: "¿Me pones dos tacos de pollo? · casual, at cafés, bars and taco stands" },
      { say: "¿Tendrás…?", means: "Do you happen to have…?", then: "¿Tendrás salsa picante? · a softer way to ask if they've got it" },
    ],
    rules: [
      "Un or una: most words ending in -a take una (una cerveza, una tostada); most others take un (un café, un zumo).",
      "¿Me pones…? is everywhere in Spain and widely understood elsewhere; ¿me das…? works in every Spanish-speaking country.",
      "Add por favor at the end and you're as polite as you need to be.",
    ],
  },
  segments: [
    g("s01", "Yo quiero un café gets you a coffee, but it sounds like a textbook. Here are three ways people really order."),
    es("s02", "¿Me das un café, por favor? ¿Me pones dos tacos de pollo? ¿Tendrás salsa picante?"),
    g("s03", "Upgrade one: ¿me das…? Can I get…? Polite, and it works everywhere. Your turn."),
    { id: "p01", kind: "prompt", cue: "Can I get a coffee, please?", tip: "A coffee: un café.", answers: ["¿Me das un café, por favor?", "¿Me das un café?"], think: 3, watch: [{ said: "quiero un café", tag: "pair", fix: "Sound more natural: ¿me das un café, por favor?" }] },
    { id: "p02", kind: "prompt", cue: "Can I get a beer, please?", tip: "Cerveza ends in -a: una.", answers: ["¿Me das una cerveza, por favor?", "¿Me das una cerveza?"], think: 3, watch: [{ said: "me das un cerveza", tag: "gender", fix: "Cerveza ends in -a: una cerveza." }] },
    g("s04", "Upgrade two: ¿me pones…? The casual one for cafés, bars and taco stands."),
    { id: "p03", kind: "prompt", cue: "Can I get two chicken tacos?", tip: "Chicken tacos: tacos de pollo.", answers: ["¿Me pones dos tacos de pollo?", "¿Me pones dos tacos de pollo, por favor?"], think: 4 },
    { id: "p04", kind: "prompt", cue: "Can I get a glass of water?", tip: "A glass of water: un vaso de agua.", answers: ["¿Me pones un vaso de agua?", "¿Me pones un vaso de agua, por favor?"], think: 4 },
    g("s05", "Upgrade three: ¿tendrás…? Do you happen to have…? Softer than asking straight out."),
    { id: "p05", kind: "prompt", cue: "Do you happen to have any hot sauce?", tip: "Hot sauce: salsa picante.", answers: ["¿Tendrás salsa picante?"], think: 3 },
    { id: "p06", kind: "prompt", cue: "Do you happen to have a table for two?", answers: ["¿Tendrás una mesa para dos?"], think: 4 },
    g("s06", "Mixed round. I say it the stiff way; you upgrade it."),
    { id: "p07", kind: "prompt", cue: "Upgrade «yo quiero un café»: ask for a coffee the natural way.", answers: ["¿Me das un café?", "¿Me pones un café?", "¿Me das un café, por favor?", "¿Me pones un café, por favor?"], think: 3, watch: [{ said: "quiero", tag: "pair", fix: "Drop yo quiero: ¿me das un café? or ¿me pones un café?" }] },
    { id: "p08", kind: "prompt", cue: "Do you happen to have bread?", tip: "Bread: pan.", answers: ["¿Tendrás pan?"], think: 3 },
    { id: "p09", kind: "prompt", cue: "Can I get a slice of tortilla? (Tortilla ends in -a.)", answers: ["¿Me das una tortilla?", "¿Me pones una tortilla?", "¿Me pones un pincho de tortilla?"], think: 3 },
    g("s07", "¿Me das…?, ¿me pones…?, ¿tendrás…?: no more yo quiero. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Ten everyday commands you'll hear all day (module 58), building on the quick-swap commands (hack 7). */
export const TIP_TEN: EsLesson = {
  id: "esh32",
  module: 0,
  title: "10 essential Spanish commands you need to know (venga, fíjate, olvídalo and more)",
  goal: "Venga, diga, relájate, espérate, fíjate, olvídalo, imagínate, apúrate, vete, déjalo: ten you'll hear every single day.",
  trains: "ten everyday commands, with -te (yourself) and -lo (it) on the end",
  minutes: 6,
  tags: ["beginner", "hints-and-tips", "10-essential-commands", "everyday-phrases", "command-plus-te-lo", "1-minute-hack"],
  card: {
    title: "The 10 everyday commands",
    lead: "Lots of them snap -te (yourself) or -lo (it) right onto the end.",
    rows: [
      { say: "Venga · Diga", means: "Come on · Tell me, go ahead", then: "¿Diga? is how people answer the phone in Spain" },
      { say: "Olvídalo · Déjalo", means: "Forget it · Leave it", then: "-lo on the end: it" },
      { say: "Relájate · Espérate · Fíjate", means: "Relax · Wait · Check it out, look", then: "-te on the end: yourself" },
      { say: "Imagínate · Apúrate · Vete", means: "Imagine (that)! · Hurry up · Go away, leave", then: "-te on the end: yourself" },
    ],
    rules: [
      "Venga is everywhere in Spain; in Latin America you'll hear dale or vamos. Apúrate is Latin American; in Spain people say date prisa.",
      "Diga is the polite one, for strangers and the phone. With a friend: dime.",
      "Vete is blunt: go away! Use it with a smile, or not at all.",
    ],
  },
  segments: [
    g("s01", "Ten commands you'll hear every single day in Spanish. Notice how many end in -te, yourself, or -lo, it."),
    es("s02", "Venga. Diga. Olvídalo. Déjalo."),
    g("s03", "Group one: on their own, or with -lo for it. Your turn."),
    { id: "p01", kind: "prompt", cue: "Come on!", answers: ["Venga", "Vamos", "Dale"], think: 2 },
    { id: "p02", kind: "prompt", cue: "Go ahead, tell me. Politely, or on the phone.", answers: ["Diga", "¿Diga?", "Dígame"], think: 2 },
    { id: "p03", kind: "prompt", cue: "Forget it.", answers: ["Olvídalo"], think: 3, watch: [cmd("olvida", "Snap -lo on for it: olvídalo.")] },
    { id: "p04", kind: "prompt", cue: "Leave it.", answers: ["Déjalo"], think: 3, watch: [cmd("deja", "Snap -lo on for it: déjalo.")] },
    es("s04", "Relájate. Espérate. Fíjate. Imagínate. Apúrate. Vete."),
    g("s05", "Group two: -te on the end, for yourself."),
    { id: "p05", kind: "prompt", cue: "Relax!", answers: ["Relájate", "Relájate, tranquilo", "Relájate, tranquila"], think: 3, watch: [cmd("relaja", "Snap -te on: relájate.")] },
    { id: "p06", kind: "prompt", cue: "Wait!", answers: ["Espérate", "Espera"], think: 3 },
    { id: "p07", kind: "prompt", cue: "Check it out! Look at that!", answers: ["Fíjate"], think: 3, watch: [cmd("fija", "Snap -te on: fíjate.")] },
    { id: "p08", kind: "prompt", cue: "Imagine that!", answers: ["Imagínate"], think: 3, watch: [cmd("imagina", "Snap -te on: imagínate.")] },
    { id: "p09", kind: "prompt", cue: "Hurry up!", answers: ["Apúrate", "Date prisa"], think: 3, watch: [cmd("apura", "Snap -te on: apúrate.")] },
    { id: "p10", kind: "prompt", cue: "Go away!", answers: ["Vete", "Vete ya"], think: 2 },
    g("s06", "Rapid fire. I give you the moment; you give the command."),
    { id: "p11", kind: "prompt", cue: "Your friend is panicking before an exam.", answers: ["Relájate", "Tranquilo, relájate", "Tranquila, relájate"], think: 3 },
    { id: "p12", kind: "prompt", cue: "Someone says sorry for something tiny.", answers: ["Olvídalo", "No pasa nada, olvídalo"], think: 3 },
    { id: "p13", kind: "prompt", cue: "Your friend is about to pick up some broken glass.", answers: ["Déjalo", "¡Déjalo!"], think: 3 },
    { id: "p14", kind: "prompt", cue: "The bus is leaving and your friend is still tying their shoes.", answers: ["Apúrate", "Date prisa", "Venga, apúrate"], think: 3 },
    { id: "p15", kind: "prompt", cue: "The phone rings in Madrid. Answer it.", answers: ["¿Diga?", "Diga", "¿Dígame?"], think: 2 },
    { id: "p16", kind: "prompt", cue: "Your friend starts walking off before you're ready.", answers: ["Espérate", "Espera"], think: 2 },
    g("s07", "Ten commands, and the little -te and -lo on the end. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Understanding at two depths (module 60). */
export const TIP_GET: EsLesson = {
  id: "esh33",
  module: 0,
  title: "Entiendo vs comprendo: the subtle difference that makes you sound advanced",
  goal: "Both mean I understand. Entiendo is your everyday default; comprendo leans deeper, often with feeling: te comprendo.",
  trains: "entiendo, no entiendo, comprendo, te comprendo",
  minutes: 4,
  tags: ["beginner", "hints-and-tips", "entiendo-vs-comprendo", "subtle-nuances", "1-minute-hack"],
  card: {
    title: "Two depths of understanding",
    lead: "Think understand vs comprehend in English: one is everyday, the other runs deeper.",
    rows: [
      { say: "Entiendo", means: "I understand · I get it", then: "entiendo el problema · no entiendo: your everyday default" },
      { say: "Comprendo", means: "I really understand · I comprehend", then: "comprendo el problema · te comprendo: deeper, often with feeling" },
    ],
    rules: [
      "When in doubt, entiendo. Lots of people use the two almost the same way, so you're never wrong with entiendo.",
      "Te comprendo, with feeling: when a friend tells you something hard, it says \"I really get how you feel\".",
      "No h in comprendo, even though English has comprehend.",
    ],
  },
  segments: [
    g("s01", "Entiendo and comprendo both mean I understand. Entiendo is your everyday one. Comprendo runs a little deeper, like comprehend in English."),
    es("s02", "Entiendo el problema. Comprendo el problema. Te comprendo."),
    g("s03", "First, the everyday one. Entiendo."),
    { id: "p01", kind: "prompt", cue: "I understand.", answers: ["Entiendo"], think: 2 },
    { id: "p02", kind: "prompt", cue: "I understand the problem.", tip: "The problem: el problema.", answers: ["Entiendo el problema"], think: 3 },
    { id: "p03", kind: "prompt", cue: "I don't understand.", tip: "No in front.", answers: ["No entiendo", "No lo entiendo"], think: 2 },
    g("s04", "Now the deeper one. Comprendo. No h, even though English says comprehend."),
    { id: "p04", kind: "prompt", cue: "I truly understand the problem.", answers: ["Comprendo el problema"], think: 3, watch: [{ said: "comprehendo", tag: "false-friend", fix: "No h in Spanish: comprendo." }] },
    { id: "p05", kind: "prompt", cue: "Your friend tells you something hard. I really understand you.", tip: "You, in front: te.", answers: ["Te comprendo", "Te entiendo"], think: 3 },
    { id: "p06", kind: "prompt", cue: "I understand how you feel.", tip: "How you feel: cómo te sientes.", answers: ["Comprendo cómo te sientes", "Entiendo cómo te sientes"], think: 4 },
    g("s05", "Match the moment. Everyday, or deeper? Say it in Spanish."),
    { id: "p07", kind: "prompt", cue: "The waiter talks too fast. Sorry, I don't understand. Slower, please.", tip: "Slower: más despacio.", answers: ["Perdona, no entiendo. Más despacio, por favor", "Perdón, no entiendo. Más despacio, por favor", "No entiendo. Más despacio, por favor"], think: 5 },
    { id: "p08", kind: "prompt", cue: "You get the directions someone gave you. I understand.", answers: ["Entiendo", "Vale, entiendo", "Lo entiendo"], think: 2 },
    { id: "p09", kind: "prompt", cue: "Your friend's grandma is in hospital. I really understand you.", answers: ["Te comprendo", "Lo comprendo"], think: 3 },
    { id: "p10", kind: "prompt", cue: "Ask: do you understand?", answers: ["¿Entiendes?", "¿Lo entiendes?", "¿Me entiendes?"], think: 2 },
    g("s06", "Entiendo for every day, comprendo when it runs deeper. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** B1–B2 (17 Dec, intermediate path): buy thinking time instead of freezing. */
export const TIP_FILLERS: EsLesson = {
  id: "esh34",
  module: 0,
  title: "Buy thinking time in Spanish: a ver, bueno, es que, o sea, digamos",
  goal: "Don't go silent while you build a sentence: five little starters that keep the floor and sound natural.",
  trains: "a ver, bueno, pues, es que, o sea, digamos, depende",
  minutes: 5,
  tags: ["intermediate", "hints-and-tips", "fillers", "buying-time", "b1-b2"],
  card: {
    title: "Keep the floor",
    lead: "Natives don't answer instantly either. They fill the gap with these.",
    rows: [
      { say: "A ver… · Bueno… · Pues…", means: "Let's see… · Well… · Well, so…", lit: "to see… · good… · well then…", then: "bueno, no sé · pues depende" },
      { say: "Es que…", means: "The thing is…", lit: "is that…", then: "es que no tengo tiempo: the classic start to an excuse" },
      { say: "O sea…", means: "I mean…", lit: "or be…", then: "o sea, no está mal: to rephrase or soften" },
      { say: "Digamos…", means: "Let's say…", lit: "let's say…", then: "digamos unos veinte euros: a rough guess" },
    ],
    rules: [
      "One per sentence. Stack them all and you sound nervous, not fluent.",
      "Pues is everywhere in Spain; in Mexico you'll also hear este… while people think.",
      "Depende (it depends) is the perfect honest answer to a hard question, followed by de: depende del día.",
    ],
  },
  segments: [
    g("s01", "At B1 and B2 the problem isn't the words. It's freezing while you build the sentence. Here are five little starters natives use to buy time."),
    es("s02", "A ver… Bueno… Es que… O sea… Digamos…"),
    g("s03", "First, starting a reply. A ver, bueno, pues."),
    { id: "p01", kind: "prompt", cue: "Let's see… what time is it?", answers: ["A ver, ¿qué hora es?"], think: 3 },
    { id: "p02", kind: "prompt", cue: "Well, I don't know.", answers: ["Bueno, no sé", "Pues no sé", "Pues, no lo sé", "Bueno, no lo sé"], think: 3 },
    { id: "p03", kind: "prompt", cue: "Well, it depends.", answers: ["Bueno, depende", "Pues depende", "Pues, depende"], think: 2 },
    g("s04", "Es que: the thing is. The way everyone starts an excuse."),
    { id: "p04", kind: "prompt", cue: "The thing is, I don't have time.", answers: ["Es que no tengo tiempo"], think: 3 },
    { id: "p05", kind: "prompt", cue: "The thing is, I was going to come, but I was tired.", answers: ["Es que iba a venir, pero estaba cansado", "Es que iba a venir, pero estaba cansada"], think: 5 },
    g("s05", "O sea to rephrase, digamos for a rough guess."),
    { id: "p06", kind: "prompt", cue: "I mean, it's not bad.", answers: ["O sea, no está mal"], think: 3 },
    { id: "p07", kind: "prompt", cue: "Let's say about twenty euros.", answers: ["Digamos unos veinte euros", "Digamos veinte euros"], think: 3 },
    g("s06", "Real moments. Buy a second, then answer."),
    { id: "p08", kind: "prompt", cue: "Someone asks why you're late. The thing is, there was a lot of traffic.", answers: ["Es que había mucho tráfico"], think: 4 },
    { id: "p09", kind: "prompt", cue: "Did you like the film? Well, more or less.", answers: ["Bueno, más o menos", "Pues, más o menos", "A ver, más o menos"], think: 3 },
    { id: "p10", kind: "prompt", cue: "How much is a flat here? Let's see… let's say a thousand euros.", answers: ["A ver, digamos mil euros", "A ver, digamos unos mil euros", "Digamos mil euros"], think: 4 },
    g("s08", "Curveball: a question you can't answer at all. Buy time, then be honest."),
    { id: "p11", kind: "prompt", cue: "They ask something you don't know at all. Let's see… no idea.", answers: ["A ver, ni idea", "Pues ni idea", "Bueno, ni idea"], think: 3 },
    g("s09", "Two tones: the same answer to a mate and to your boss."),
    { id: "p12", kind: "prompt", cue: "To a mate: no idea.", answers: ["Ni idea", "Pues ni idea"], think: 2 },
    { id: "p13", kind: "prompt", cue: "To your boss: honestly, I'm not sure.", tip: "Honestly: la verdad.", answers: ["La verdad, no estoy seguro", "La verdad, no estoy segura", "La verdad, no lo sé"], think: 3 },
    g("s07", "A ver, bueno, es que, o sea, digamos: no more freezing. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** B1–B2 (17 Dec, intermediate path): a wrong order or a wrong bill, fixed politely. */
export const TIP_FIX: EsLesson = {
  id: "esh35",
  module: 0,
  title: "Politely fix a mix-up in Spanish: the wrong dish, the wrong bill",
  goal: "Perdona, creo que hay un error; esto no es lo que pedí; ¿me lo podrías cambiar?: push back without getting flustered.",
  trains: "creo que hay un error, lo que pedí, ¿me lo podrías cambiar?, ¿puedes revisar la cuenta?",
  minutes: 5,
  tags: ["intermediate", "hints-and-tips", "complaints", "mix-ups", "polite-pushback", "b1-b2"],
  card: {
    title: "Fix it, politely",
    lead: "Soft start, say what's wrong, ask for the fix.",
    rows: [
      { say: "Perdona, creo que hay un error", means: "Sorry, I think there's a mistake", lit: "sorry, I-believe that there-is a mistake", then: "perdone, with a stranger you'd call usted" },
      { say: "Esto no es lo que pedí", means: "This isn't what I ordered", lit: "this not is the-thing that I-ordered", then: "pedí el pescado, no la carne" },
      { say: "¿Me lo podrías cambiar?", means: "Could you change it for me?", lit: "to-me it you-could change?", then: "podrías (could you) is softer than puedes (can you)" },
      { say: "¿Puedes revisar la cuenta?", means: "Could you check the bill?", lit: "can-you check the bill?", then: "no tomamos el vino: we didn't have the wine" },
    ],
    rules: [
      "Perdona and creo que soften everything: you're pointing out a mistake, not starting a fight.",
      "Lo que pedí: what I ordered. Keep the little lo.",
      "Finish friendly: no pasa nada. It happens.",
    ],
  },
  segments: [
    g("s01", "The waiter brings the wrong dish, or the bill's too high. At B1 and B2 you want to fix it calmly, in three steps: a soft start, what's wrong, and the fix."),
    es("s02", "Perdona, creo que hay un error. Esto no es lo que pedí. ¿Me lo podrías cambiar?"),
    g("s03", "The soft start."),
    { id: "p01", kind: "prompt", cue: "Sorry, I think there's a mistake.", answers: ["Perdona, creo que hay un error", "Perdone, creo que hay un error"], think: 3 },
    g("s04", "What's wrong."),
    { id: "p02", kind: "prompt", cue: "This isn't what I ordered.", answers: ["Esto no es lo que pedí"], think: 3, watch: [{ said: "no es que pedi", tag: "lo-la", fix: "Keep the little lo: esto no es lo que pedí." }] },
    { id: "p03", kind: "prompt", cue: "I ordered the fish, not the meat.", answers: ["Pedí el pescado, no la carne"], think: 3 },
    { id: "p04", kind: "prompt", cue: "We didn't have the wine.", answers: ["No tomamos el vino", "No pedimos el vino"], think: 3 },
    g("s05", "The fix. Podrías is softer than puedes."),
    { id: "p05", kind: "prompt", cue: "Could you change it for me?", answers: ["¿Me lo podrías cambiar?", "¿Me lo puedes cambiar?", "¿Podrías cambiármelo?"], think: 3 },
    { id: "p06", kind: "prompt", cue: "Could you check the bill?", answers: ["¿Puedes revisar la cuenta?", "¿Podrías revisar la cuenta?"], think: 3 },
    { id: "p07", kind: "prompt", cue: "No problem, it happens.", answers: ["No pasa nada", "No pasa nada, puede pasar"], think: 2 },
    g("s06", "All together now."),
    { id: "p08", kind: "prompt", cue: "Sorry, I think there's a mistake: I ordered the fish, not the meat.", answers: ["Perdona, creo que hay un error: pedí el pescado, no la carne", "Perdone, creo que hay un error: pedí el pescado, no la carne"], think: 6 },
    g("s08", "Curveball: the waiter changes the plan."),
    { id: "p09", kind: "prompt", cue: "The fish is sold out. OK, what do you recommend?", tip: "Recommend: recomendar.", answers: ["Vale, ¿qué me recomiendas?", "Vale, ¿qué me recomienda?", "Bueno, ¿qué me recomiendas?"], think: 3 },
    g("s09", "Two tones: you forgot something. To a friend, then to a host or a colleague."),
    { id: "p10", kind: "prompt", cue: "To a friend: oops, I forgot!", answers: ["¡Uy, se me olvidó!", "Uy, se me olvidó", "¡Ay, se me olvidó!"], think: 2 },
    { id: "p11", kind: "prompt", cue: "To a host: sorry, it completely slipped my mind.", tip: "Slipped my mind: se me pasó.", answers: ["Perdón, se me pasó por completo", "Perdone, se me pasó por completo", "Perdona, se me pasó por completo"], think: 4 },
    g("s07", "Soft start, what's wrong, the fix. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** B1–B2 (17 Dec): check what they mean, and get back on track after a tangent. */
export const TIP_TRACK: EsLesson = {
  id: "esh36",
  module: 0,
  title: "Keep the conversation on track: ¿te refieres a…?, a lo que iba, el caso es que",
  goal: "Check what someone means instead of just saying no entiendo, and pull a story back to the point after a tangent.",
  trains: "¿te refieres a…?, o sea, ¿lo que quieres decir es que…?, a lo que iba, el caso es que, total, que",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "clarifying", "back-on-track", "b1-b2"],
  card: {
    title: "On the same page, and back on track",
    lead: "Two jobs: check what they mean, and get back to your point.",
    rows: [
      { say: "¿Te refieres a…?", means: "Do you mean…?", lit: "you-refer to…?", then: "¿te refieres al sábado?" },
      { say: "O sea, ¿lo que quieres decir es que…?", means: "So what you're saying is…?", lit: "or be, the-thing that you-want to-say is that…?", then: "o sea, ¿que no vienes?" },
      { say: "Bueno, a lo que iba…", means: "Anyway, as I was saying…", lit: "good, to the-thing that I-was-going…", then: "back to your point after a tangent" },
      { say: "El caso es que… · Total, que…", means: "The point is… · So anyway…", lit: "the case is that… · total, that…", then: "total, que me fui a casa" },
    ],
    rules: [
      "Checking what they mean beats no entiendo: it shows you got most of it.",
      "Total, que… is very spoken: perfect for wrapping up a long story.",
      "O sea, like digamos, is a filler: one now and then sounds natural; in every sentence it's too much.",
    ],
  },
  segments: [
    g("s01", "At B1 and B2 you understand most of it. Now: check what they really mean, and get the conversation back on track."),
    es("s02", "¿Te refieres al sábado? O sea, ¿que no vienes? Bueno, a lo que iba…"),
    g("s03", "Check what they mean."),
    { id: "p01", kind: "prompt", cue: "Do you mean Saturday?", answers: ["¿Te refieres al sábado?"], think: 3, watch: [{ said: "te refieres a el", tag: "al", fix: "A + el melts into al: ¿te refieres al sábado?" }] },
    { id: "p02", kind: "prompt", cue: "Do you mean the new restaurant?", answers: ["¿Te refieres al restaurante nuevo?"], think: 4 },
    { id: "p03", kind: "prompt", cue: "So what you're saying is that you're not coming?", answers: ["O sea, ¿lo que quieres decir es que no vienes?", "O sea, ¿que no vienes?"], think: 5 },
    { id: "p04", kind: "prompt", cue: "So you're not coming? Short and spoken.", answers: ["O sea, ¿no vienes?", "O sea, ¿que no vienes?"], think: 3 },
    g("s04", "Now get back on track."),
    { id: "p05", kind: "prompt", cue: "Anyway, as I was saying…", answers: ["Bueno, a lo que iba", "A lo que iba"], think: 3 },
    { id: "p06", kind: "prompt", cue: "The point is, I lost my keys.", answers: ["El caso es que perdí las llaves", "El caso es que perdí mis llaves"], think: 4 },
    { id: "p07", kind: "prompt", cue: "So anyway, I went home.", answers: ["Total, que me fui a casa", "Total, que fui a casa"], think: 3 },
    g("s05", "Curveball: your friend goes off on a tangent about their cat. Bring it back to the party."),
    { id: "p08", kind: "prompt", cue: "Anyway, as I was saying: the party.", answers: ["Bueno, a lo que iba: la fiesta", "Bueno, a lo que iba, la fiesta", "A lo que iba, la fiesta"], think: 4 },
    g("s06", "Two tones: a friend, then a colleague."),
    { id: "p09", kind: "prompt", cue: "To a friend: wait, what do you mean?", answers: ["Espera, ¿qué quieres decir?", "¿Qué quieres decir?"], think: 3 },
    { id: "p10", kind: "prompt", cue: "To a colleague: sorry, could you explain what you mean?", answers: ["Perdona, ¿me puedes explicar qué quieres decir?", "Perdona, ¿me podrías explicar qué quieres decir?", "Perdone, ¿podría explicar a qué se refiere?"], think: 5 },
    g("s07", "Check what they mean, then back to your point. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** B1–B2 (17 Dec): plans change, and advice. */
export const TIP_PLANS: EsLesson = {
  id: "esh37",
  module: 0,
  title: "When plans change: me ha surgido algo, ¿lo dejamos para…?, yo que tú…",
  goal: "Cancel or move a plan without sounding abrupt, and give advice like a native: yo que tú, lo mejor sería.",
  trains: "me ha surgido algo, ¿lo dejamos para…?, ¿podemos cambiarlo a…?, yo que tú + -ía, lo mejor sería",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "changing-plans", "giving-advice", "b1-b2"],
  card: {
    title: "Plans change",
    lead: "Cancel softly, offer another day, and give advice.",
    rows: [
      { say: "Me ha surgido algo", means: "Something's come up", lit: "to-me has come-up something", then: "no details needed: that's normal" },
      { say: "¿Lo dejamos para…? · ¿Podemos cambiarlo a…?", means: "Shall we leave it till…? · Can we move it to…?", lit: "it we-leave for…? · can-we change-it to…?", then: "¿lo dejamos para el lunes?" },
      { say: "Yo que tú…", means: "If I were you…", lit: "I that you…", then: "yo que tú, iría al médico" },
      { say: "Lo mejor sería…", means: "The best thing would be…", lit: "the best would-be…", then: "lo mejor sería llamar antes" },
    ],
    rules: [
      "Me ha surgido algo is the Spain way; in Latin America you'll often hear me surgió algo.",
      "After yo que tú, use the -ía word, I would: iría, llamaría, compraría (hack 9).",
      "Lo siento muchísimo softens any change of plan.",
    ],
  },
  segments: [
    g("s01", "Plans change. At B1 and B2 you want to cancel or move a plan without sounding abrupt, and give advice like a native."),
    es("s02", "Lo siento, me ha surgido algo. ¿Lo dejamos para el lunes? Yo que tú, iría al médico."),
    g("s03", "Cancel softly, then offer another day."),
    { id: "p01", kind: "prompt", cue: "Sorry, something's come up.", answers: ["Lo siento, me ha surgido algo", "Perdona, me ha surgido algo", "Lo siento, me surgió algo"], think: 3 },
    { id: "p02", kind: "prompt", cue: "Shall we leave it till Monday?", answers: ["¿Lo dejamos para el lunes?"], think: 3 },
    { id: "p03", kind: "prompt", cue: "Can we move it to Friday?", answers: ["¿Podemos cambiarlo al viernes?", "¿Lo podemos cambiar al viernes?"], think: 4 },
    { id: "p04", kind: "prompt", cue: "I'm going to be ten minutes late.", answers: ["Voy a llegar diez minutos tarde", "Llego diez minutos tarde"], think: 4 },
    g("s04", "Now advice. Yo que tú, then the -ía word."),
    { id: "p05", kind: "prompt", cue: "If I were you, I'd go to the doctor.", answers: ["Yo que tú, iría al médico"], think: 4, watch: [{ said: "yo que tu voy", tag: "would", fix: "After yo que tú, the -ía word: iría." }] },
    { id: "p06", kind: "prompt", cue: "If I were you, I'd call first.", answers: ["Yo que tú, llamaría antes", "Yo que tú, llamaría primero"], think: 4 },
    { id: "p07", kind: "prompt", cue: "The best thing would be to take a taxi.", answers: ["Lo mejor sería coger un taxi", "Lo mejor sería tomar un taxi"], think: 4 },
    g("s05", "Curveball: your friend can't do Monday either."),
    { id: "p08", kind: "prompt", cue: "So when suits you?", tip: "Suits you: te viene bien.", answers: ["Entonces, ¿cuándo te viene bien?", "¿Cuándo te viene bien?"], think: 3 },
    g("s06", "Two tones: a friend, then your boss."),
    { id: "p09", kind: "prompt", cue: "To a friend: I can't make it, something's come up.", answers: ["No puedo, me ha surgido algo", "No puedo ir, me ha surgido algo"], think: 4 },
    { id: "p10", kind: "prompt", cue: "To your boss: I'm so sorry, could we move the meeting?", answers: ["Lo siento mucho, ¿podríamos cambiar la reunión?", "Disculpe, ¿podríamos cambiar la reunión?"], think: 5 },
    g("s07", "Cancel softly, offer a new day, and give advice. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** B1–B2 (18 Dec): requests, favours and negotiating terms. */
export const TIP_FAVOURS: EsLesson = {
  id: "esh38",
  module: 0,
  title: "Requests and favours: ¿te importaría…?, me vendría mejor…, lo siento, pero no puedo",
  goal: "Ask for help, move a plan to what suits you, and say no to a favour while keeping it warm.",
  trains: "¿te importaría…?, ¿me harías un favor?, me vendría mejor…, a ver si podemos…, lo siento, pero no puedo",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "requests", "favours", "negotiating", "b1-b2"],
  card: {
    title: "Ask, adjust, say no warmly",
    lead: "Not too blunt, not too sorry.",
    rows: [
      { say: "¿Te importaría…?", means: "Would you mind…?", lit: "to-you would-it-matter…?", then: "¿te importaría cerrar la ventana?" },
      { say: "¿Me harías un favor?", means: "Could you do me a favour?", lit: "to-me would-you-do a favour?", then: "everyday: ¿me haces un favor?" },
      { say: "Me vendría mejor…", means: "…would suit me better", lit: "to-me would-come better…", then: "me vendría mejor el jueves" },
      { say: "Lo siento, pero no puedo…", means: "I'm sorry, but I can't…", lit: "I-feel-it, but no I-can…", then: "+ another option: ¿qué tal el viernes?" },
    ],
    rules: [
      "After ¿te importaría…?, the doing word as you'd find it in the dictionary: ¿te importaría ayudarme?",
      "Say no warmly: sorry, a reason, and another option. A flat no sounds rude.",
      "A ver si podemos… is a soft way to propose a deal: a ver si podemos quedar antes.",
    ],
  },
  segments: [
    g("s01", "At B1 and B2 you ask for things, adjust plans and sometimes say no. Here's how to do it without being too blunt or too sorry."),
    es("s02", "¿Te importaría ayudarme? Me vendría mejor el jueves. Lo siento, pero el sábado no puedo."),
    g("s03", "Asking."),
    { id: "p01", kind: "prompt", cue: "Would you mind closing the window?", tip: "To close: cerrar.", answers: ["¿Te importaría cerrar la ventana?"], think: 3, watch: [{ said: "importaria a cerrar", tag: "pair", fix: "No a: ¿te importaría cerrar la ventana?" }] },
    { id: "p02", kind: "prompt", cue: "Could you do me a favour?", answers: ["¿Me harías un favor?", "¿Me haces un favor?"], think: 3 },
    { id: "p03", kind: "prompt", cue: "Would you mind helping me with the suitcase?", answers: ["¿Te importaría ayudarme con la maleta?"], think: 4 },
    g("s04", "Adjusting the plan."),
    { id: "p04", kind: "prompt", cue: "Thursday would suit me better.", answers: ["Me vendría mejor el jueves"], think: 3 },
    { id: "p05", kind: "prompt", cue: "Let's see if we can meet earlier.", answers: ["A ver si podemos quedar antes"], think: 4 },
    g("s05", "Saying no, warmly: sorry, then another option."),
    { id: "p06", kind: "prompt", cue: "I'm sorry, but I can't on Saturday.", answers: ["Lo siento, pero el sábado no puedo", "Lo siento, pero no puedo el sábado"], think: 4 },
    { id: "p07", kind: "prompt", cue: "How about Friday?", answers: ["¿Qué tal el viernes?"], think: 2 },
    g("s06", "Curveball: they say yes, with a catch. Vale, pero tiene que ser antes de las cinco."),
    { id: "p08", kind: "prompt", cue: "OK, at four, then?", answers: ["Vale, ¿a las cuatro, entonces?", "Vale, entonces a las cuatro"], think: 3 },
    g("s07", "Two tones: a friend, then a neighbour you don't know well."),
    { id: "p09", kind: "prompt", cue: "To a friend: can you lend me your charger?", answers: ["¿Me dejas tu cargador?", "¿Me dejas el cargador?"], think: 3 },
    { id: "p10", kind: "prompt", cue: "To a neighbour: would you mind keeping my parcel for me?", tip: "Polite you: le importaría.", answers: ["¿Le importaría guardarme el paquete?", "¿Te importaría guardarme el paquete?"], think: 4 },
    g("s08", "Ask, adjust, say no warmly. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** B1–B2 (18 Dec): word rescue, when the word won't come. */
export const TIP_RESCUE: EsLesson = {
  id: "esh39",
  module: 0,
  title: "When the word won't come: es una especie de…, sirve para…, el sitio donde…",
  goal: "Describe anything on the fly instead of freezing or switching to English, and refine it when they guess wrong.",
  trains: "no me sale la palabra, es una especie de, sirve para, es el sitio donde, la persona que, no exactamente, es más bien",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "circumlocution", "word-rescue", "b1-b2"],
  card: {
    title: "Rescue the word",
    lead: "La cosa (hack 8), grown up: what it's like, what it's for, where it lives.",
    rows: [
      { say: "No me sale la palabra, pero…", means: "The word won't come, but…", lit: "not to-me comes-out the word, but…", then: "honest, and it buys you a second" },
      { say: "Es una especie de…", means: "It's a kind of…", lit: "is a kind of…", then: "es una especie de sartén grande" },
      { say: "Sirve para…", means: "It's for…", lit: "it-serves for…", then: "sirve para abrir latas" },
      { say: "Es el sitio donde… · la persona que…", means: "It's the place where… · the person who…", lit: "is the place where… · the person that…", then: "la persona que arregla las tuberías" },
    ],
    rules: [
      "Describe it three ways: what it's like, what it's for, where you find it.",
      "When they guess wrong: no exactamente, es más bien… (not exactly, it's more like…).",
      "Don't switch to English: keep describing until they get it.",
    ],
  },
  segments: [
    g("s01", "At B1 and B2 you'll still forget words. The skill is describing them, fast, without switching to English."),
    es("s02", "No me sale la palabra, pero es una especie de sartén grande. Sirve para hacer paella."),
    g("s03", "Describe it."),
    { id: "p01", kind: "prompt", cue: "The word won't come, but it's a kind of big pan.", tip: "Pan: sartén.", answers: ["No me sale la palabra, pero es una especie de sartén grande"], think: 6 },
    { id: "p02", kind: "prompt", cue: "It's for opening tins.", tip: "Tins: latas.", answers: ["Sirve para abrir latas"], think: 3 },
    { id: "p03", kind: "prompt", cue: "It's the place where they fix cars.", answers: ["Es el sitio donde arreglan los coches", "Es el sitio donde arreglan coches"], think: 4 },
    { id: "p04", kind: "prompt", cue: "It's the person who fixes the pipes.", tip: "Pipes: tuberías.", answers: ["Es la persona que arregla las tuberías"], think: 4 },
    { id: "p05", kind: "prompt", cue: "It's like a coat, but for the rain.", answers: ["Es como un abrigo, pero para la lluvia"], think: 4 },
    g("s04", "Curveball: they guess wrong. Refine it."),
    { id: "p06", kind: "prompt", cue: "Not exactly; it's more like a big cup.", answers: ["No exactamente, es más bien una taza grande", "No exactamente; es más bien una taza grande"], think: 4 },
    { id: "p07", kind: "prompt", cue: "They guess paraguas. No, it's more like a jacket for the rain.", answers: ["No, es más bien una chaqueta para la lluvia", "No exactamente, es más bien una chaqueta para la lluvia"], think: 5 },
    g("s05", "Two tones: a friend, then a shop assistant."),
    { id: "p08", kind: "prompt", cue: "To a friend: ugh, what's it called?", answers: ["Uf, ¿cómo se llama?", "¿Cómo se llama?", "¿Cómo se llamaba?"], think: 2 },
    { id: "p09", kind: "prompt", cue: "To a shop assistant: excuse me, I'm looking for something to hang pictures.", tip: "To hang pictures: colgar cuadros.", answers: ["Perdone, busco algo para colgar cuadros", "Disculpe, busco algo para colgar cuadros"], think: 5 },
    g("s06", "What it's like, what it's for, where it lives. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** B1–B2 (18 Dec): reading the room. */
export const TIP_ROOM: EsLesson = {
  id: "esh40",
  module: 0,
  title: "Read the room: bueno, ya veremos; tú sabrás; tampoco es para tanto",
  goal: "Catch when someone isn't saying what they mean, a polite brush-off, a warning, a dry joke, and answer the feeling.",
  trains: "ya veremos, tú sabrás, tampoco es para tanto, no sé yo, ¿no te apetece?, ¿tú qué harías?",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "tone", "subtext", "b1-b2"],
  card: {
    title: "What they say vs what they mean",
    lead: "The words are easy. The meaning is in the tone.",
    rows: [
      { say: "Bueno, ya veremos", means: "Well, we'll see", lit: "good, now we'll-see", then: "often means: probably not" },
      { say: "Tú sabrás", means: "It's up to you", lit: "you will-know", then: "often means: I'd think twice" },
      { say: "Hombre, tampoco es para tanto", means: "Come on, it's not that big a deal", lit: "man, neither is it for so-much", then: "calming down, or brushing it off" },
      { say: "No sé yo…", means: "I'm not so sure…", lit: "not know I…", then: "polite doubt" },
      { say: "Como tú veas", means: "Whatever you think", lit: "as you see", then: "often means: I'm not keen, but fine" },
      { say: "Bueno, sí, pero…", means: "Well, yes, but…", lit: "good, yes, but…", then: "the real answer comes after the pero" },
    ],
    rules: [
      "Ya veremos after an invitation often means no: don't push, offer another day.",
      "Tú sabrás sounds neutral but it's a warning: ask ¿tú qué harías? (what would you do?).",
      "Answer the feeling, not just the words: ¿no te apetece? (don't you fancy it?).",
    ],
  },
  segments: [
    g("s01", "At B1 and B2 you understand the words. Now catch what people really mean, and answer at the right level."),
    es("s02", "Bueno, ya veremos. Tú sabrás. Hombre, tampoco es para tanto. No sé yo…"),
    g("s03", "First, say them with the right tone."),
    { id: "p01", kind: "prompt", cue: "Well, we'll see.", answers: ["Bueno, ya veremos", "Ya veremos"], think: 2 },
    { id: "p02", kind: "prompt", cue: "It's up to you. Your call.", answers: ["Tú sabrás"], think: 2 },
    { id: "p03", kind: "prompt", cue: "Come on, it's not that big a deal.", answers: ["Hombre, tampoco es para tanto", "Tampoco es para tanto"], think: 3 },
    { id: "p04", kind: "prompt", cue: "I'm not so sure…", answers: ["No sé yo", "Uf, no sé yo"], think: 2 },
    g("s04", "Now answer what they really mean."),
    { id: "p05", kind: "prompt", cue: "You invite a friend; they say «bueno, ya veremos». Don't push: no worries, another day.", answers: ["No pasa nada, otro día", "Vale, no pasa nada, otro día"], think: 3 },
    { id: "p06", kind: "prompt", cue: "They say «tú sabrás» about your plan. Ask: what would you do?", answers: ["¿Tú qué harías?", "¿Y tú qué harías?"], think: 3 },
    { id: "p07", kind: "prompt", cue: "They sound unenthusiastic. Ask: don't you fancy it?", answers: ["¿No te apetece?"], think: 2 },
    g("s05", "Curveball: they brush off something that hurt you."),
    { id: "p08", kind: "prompt", cue: "Calmly: I know, but it matters to me.", answers: ["Ya, pero a mí me importa", "Bueno, pero para mí es importante"], think: 4 },
    g("s06", "Two tones: a friend's wild plan, then your boss's new idea."),
    { id: "p09", kind: "prompt", cue: "To a friend: hmm, I'm not so sure…", answers: ["Uf, no sé yo", "No sé yo"], think: 2 },
    { id: "p10", kind: "prompt", cue: "To your boss: I'm not sure it's the best idea.", answers: ["No estoy seguro de que sea la mejor idea", "No estoy segura de que sea la mejor idea"], think: 5 },
    g("s07", "Hear the tone, answer the feeling. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** B1–B2 (18 Dec): high-friction real life: landlords, repairs, refunds, being passed on. */
export const TIP_ADMIN: EsLesson = {
  id: "esh41",
  module: 0,
  title: "Real-life problems: le explico…, necesito que alguien venga hoy, ¿con quién tengo que hablar?",
  goal: "Explain a problem clearly, say what you need next, and stay calm when you're passed from one person to another.",
  trains: "le llamo porque, le explico, necesito que alguien venga, ¿con quién tengo que hablar?, ¿me lo puede poner por escrito?",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "admin", "repairs", "refunds", "b1-b2"],
  card: {
    title: "Problem, need, next step",
    lead: "Landlords, call centres, stations: say it in one line, then ask for what you need.",
    rows: [
      { say: "Le llamo porque…", means: "I'm calling because…", lit: "to-you I-call because…", then: "le llamo porque la caldera no funciona" },
      { say: "Necesito que alguien venga hoy", means: "I need someone to come today", lit: "I-need that someone come today", then: "learn it as one chunk" },
      { say: "¿Con quién tengo que hablar?", means: "Who do I need to speak to?", lit: "with who I-have that to-speak?", then: "when they say eso no me toca a mí" },
      { say: "¿Me lo puede poner por escrito?", means: "Can you put that in writing?", lit: "to-me it can-you put in writing?", then: "for refunds and promises" },
    ],
    rules: [
      "Use usted with landlords, receptionists and call centres: le llamo, ¿me puede ayudar?",
      "Problem, then what you need, then when: la caldera no funciona; necesito que alguien venga hoy.",
      "Eso no me toca a mí (that's not my job) isn't a dead end: ask who it is, calmly.",
    ],
  },
  segments: [
    g("s01", "The boiler breaks, the train's cancelled, you've been charged twice. At B1 and B2 you sort it out in Spanish: problem, need, next step."),
    es("s02", "Le llamo porque la caldera no funciona. Necesito que alguien venga hoy."),
    g("s03", "The problem, in one line."),
    { id: "p01", kind: "prompt", cue: "Let me explain: the boiler isn't working.", tip: "Boiler: caldera.", answers: ["Le explico: la caldera no funciona", "Le explico, la caldera no funciona"], think: 4 },
    { id: "p02", kind: "prompt", cue: "There's been no hot water since Monday.", answers: ["No hay agua caliente desde el lunes"], think: 4 },
    { id: "p03", kind: "prompt", cue: "My train's been cancelled. What are my options?", answers: ["Me han cancelado el tren. ¿Qué opciones tengo?"], think: 5 },
    { id: "p04", kind: "prompt", cue: "They've charged me twice.", answers: ["Me han cobrado dos veces"], think: 3 },
    g("s04", "What you need, and who."),
    { id: "p05", kind: "prompt", cue: "I need someone to come today.", answers: ["Necesito que alguien venga hoy"], think: 4 },
    { id: "p06", kind: "prompt", cue: "Who do I need to speak to?", answers: ["¿Con quién tengo que hablar?"], think: 3 },
    { id: "p07", kind: "prompt", cue: "Can you put that in writing?", answers: ["¿Me lo puede poner por escrito?"], think: 4 },
    g("s05", "Curveball: they say eso no me toca a mí."),
    { id: "p08", kind: "prompt", cue: "Calmly: I understand. So who can fix it?", answers: ["Entiendo. Entonces, ¿quién lo puede arreglar?", "Entiendo. ¿Quién me lo puede solucionar, entonces?"], think: 5 },
    g("s06", "Two tones: your flatmate, then the landlord."),
    { id: "p09", kind: "prompt", cue: "To your flatmate: the boiler's broken again!", answers: ["¡La caldera se ha vuelto a romper!", "¡Otra vez se ha roto la caldera!"], think: 4 },
    { id: "p10", kind: "prompt", cue: "To the landlord: good morning, I'm calling because the boiler isn't working.", answers: ["Buenos días, le llamo porque la caldera no funciona"], think: 5 },
    g("s07", "Problem, need, next step, and get it in writing. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** B1–B2 (18 Dec, night): on the phone, no face, no gestures. */
export const TIP_PHONE: EsLesson = {
  id: "esh42",
  module: 0,
  title: "On the phone: le llamo para…, ¿me lo puede repetir?, ¿de parte de quién?",
  goal: "Make a real call: say why you're ringing, ask for a repeat, give your name, and check the key detail before you hang up.",
  trains: "le llamo para, ¿me lo puede repetir?, más despacio, ¿de parte de quién?, no se oye bien, se ha cortado, entonces…",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "phone", "calls", "b1-b2"],
  card: {
    title: "Ring, ask, check",
    lead: "No face, no hands: the words do all the work.",
    rows: [
      { say: "Hola, le llamo para…", means: "Hello, I'm calling to…", lit: "hello, to-you I-call for…", then: "le llamo para pedir cita" },
      { say: "¿Me lo puede repetir, por favor?", means: "Could you repeat that, please?", lit: "to-me it can-you repeat, for favour?", then: "+ un poco más despacio" },
      { say: "¿De parte de quién?", means: "Who's calling?", lit: "from part of who?", then: "you answer: de parte de + your name" },
      { say: "No se oye bien · se ha cortado", means: "I can't hear well · it cut out", lit: "not itself hears well · itself has cut", then: "te llamo ahora (I'll call you back)" },
    ],
    rules: [
      "Say why you're calling in your first line: le llamo para + what you want.",
      "Numbers and times come fast: ask for a repeat. It's normal, not rude.",
      "Before hanging up, say the key detail back: entonces, el martes a las diez.",
    ],
  },
  segments: [
    g("s01", "Phone calls feel harder than face to face: no gestures, no lips to read. A few fixed lines carry you through."),
    es("s02", "Hola, le llamo para pedir cita. ¿Me lo puede repetir, por favor? Entonces, el martes a las diez."),
    g("s03", "Opening the call."),
    { id: "p01", kind: "prompt", cue: "Hello, I'm calling to make an appointment.", tip: "Appointment: cita.", answers: ["Hola, le llamo para pedir cita", "Hola, llamo para pedir cita", "Buenos días, le llamo para pedir cita"], think: 4 },
    { id: "p02", kind: "prompt", cue: "They ask ¿de parte de quién?. Say: it's Sam.", answers: ["De parte de Sam", "Soy Sam"], think: 3 },
    g("s04", "When it goes too fast, or the line is bad."),
    { id: "p03", kind: "prompt", cue: "Could you repeat that, please?", answers: ["¿Me lo puede repetir, por favor?", "¿Puede repetirlo, por favor?"], think: 3 },
    { id: "p04", kind: "prompt", cue: "A bit more slowly, please.", answers: ["Un poco más despacio, por favor"], think: 3 },
    { id: "p05", kind: "prompt", cue: "Sorry, I can't hear you very well.", answers: ["Perdone, no le oigo bien", "Perdona, no te oigo bien", "Lo siento, no se oye bien"], think: 4 },
    { id: "p06", kind: "prompt", cue: "It cut out. I'll call you back.", answers: ["Se ha cortado. Te llamo ahora", "Se ha cortado, le llamo ahora", "Se ha cortado. Ahora te llamo"], think: 4 },
    g("s05", "Check the detail before you hang up."),
    { id: "p07", kind: "prompt", cue: "So, Tuesday at ten.", answers: ["Entonces, el martes a las diez", "Vale, el martes a las diez"], think: 3 },
    g("s06", "Curveball: they put you on hold, and someone new picks up. ¿Me puede explicar otra vez qué necesita?"),
    { id: "p08", kind: "prompt", cue: "Yes, of course: I'm calling to change my appointment.", answers: ["Sí, claro, le llamo para cambiar la cita", "Sí, claro, llamo para cambiar la cita"], think: 4 },
    g("s07", "Two tones: a friend, then an office."),
    { id: "p09", kind: "prompt", cue: "To a friend: shall I call you in five minutes?", answers: ["¿Te llamo en cinco minutos?"], think: 3 },
    { id: "p10", kind: "prompt", cue: "To an office: could you put me through to reception?", tip: "Put me through: pasar con.", answers: ["¿Me puede pasar con recepción?", "¿Me pasa con recepción, por favor?"], think: 4 },
    g("s08", "Ring, ask, check. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** B1–B2 (18 Dec, night): keep a chat going, in pairs and in groups (Gemini's group-dynamics module, merged in). */
export const TIP_FLOW: EsLesson = {
  id: "esh43",
  module: 0,
  title: "Keep the chat going: ¿y tú?, perdón que me meta, cambiando de tema, bueno, os dejo",
  goal: "Keep a conversation alive, join a lively group without barging in, steer away from a dead topic, and leave warmly.",
  trains: "¿y tú?, ¿y eso?, perdón que me meta, a propósito, cambiando de tema, bueno, te dejo, os dejo, que…",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "small-talk", "groups", "b1-b2"],
  card: {
    title: "In, around, and out",
    lead: "Answering well isn't enough: the chat has to keep going.",
    rows: [
      { say: "¿Y tú? · ¿Y eso?", means: "And you? · How come?", lit: "and you? · and that?", then: "one question back keeps it alive" },
      { say: "Perdón que me meta, pero…", means: "Sorry to jump in, but…", lit: "pardon that I myself-put-in, but…", then: "joining a lively group" },
      { say: "A propósito… · cambiando de tema…", means: "Speaking of which… · changing the subject…", lit: "on purpose… · changing of topic…", then: "away from a dead or awkward topic" },
      { say: "Bueno, os dejo, que…", means: "Right, I'll leave you to it, I've got to…", lit: "good, you-all I-leave, that…", then: "os dejo, que mañana madrugo" },
    ],
    rules: [
      "After you answer, throw a question back: ¿y tú? or ¿y eso?",
      "In a group, don't wait for total silence: it never comes. Perdón que me meta + your point.",
      "Leave warmly, with a reason: bueno, os dejo, que… (to one person: te dejo). Just walking off sounds rude.",
    ],
  },
  segments: [
    g("s01", "At B1 and B2 you can answer questions. The next step is keeping the chat going, joining in, and getting out smoothly."),
    es("s02", "Acabo de volver de Lisboa. ¿Y tú? Perdón que me meta, pero yo también he estado. Bueno, os dejo, que mañana madrugo."),
    g("s03", "Throw it back."),
    { id: "p01", kind: "prompt", cue: "I've just come back from Lisbon. And you?", tip: "Just come back: acabo de volver.", answers: ["Acabo de volver de Lisboa. ¿Y tú?"], think: 5, watch: [{ said: "he justo vuelto", tag: "acabo-de", fix: "Just done it: acabo de volver." }] },
    { id: "p02", kind: "prompt", cue: "How come?", answers: ["¿Y eso?"], think: 2 },
    g("s04", "Jumping in, and changing topic."),
    { id: "p03", kind: "prompt", cue: "Sorry to jump in, but I've been there too.", answers: ["Perdón que me meta, pero yo también he estado", "Perdona que me meta, pero yo también he estado allí"], think: 5 },
    { id: "p04", kind: "prompt", cue: "Speaking of which, have you all seen the new film?", answers: ["A propósito, ¿habéis visto la nueva película?", "A propósito, ¿habéis visto la película nueva?"], think: 5 },
    { id: "p05", kind: "prompt", cue: "Changing the subject, what are you all doing this weekend?", answers: ["Cambiando de tema, ¿qué hacéis este finde?", "Cambiando de tema, ¿qué hacéis este fin de semana?"], think: 5 },
    g("s05", "Getting out, warmly."),
    { id: "p06", kind: "prompt", cue: "Right, I'll leave you to it, I'm up early tomorrow.", tip: "Get up early: madrugar.", answers: ["Bueno, os dejo, que mañana madrugo", "Bueno, os dejo que mañana madrugo"], think: 5 },
    g("s06", "Curveball: they pull you into a side debate. ¿Y tú qué dices, playa o montaña?"),
    { id: "p07", kind: "prompt", cue: "Well, it depends. And you?", answers: ["Pues depende. ¿Y tú?", "Bueno, depende. ¿Y tú?"], think: 3 },
    g("s07", "Two tones: a friend, then your boss."),
    { id: "p08", kind: "prompt", cue: "To a friend: right, I'll let you go.", answers: ["Bueno, te dejo"], think: 2 },
    { id: "p09", kind: "prompt", cue: "To your boss: sorry to interrupt.", tip: "Polite you: le.", answers: ["Perdone que le interrumpa", "Perdona que te interrumpa"], think: 4 },
    g("s08", "In, around, and out. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** B1–B2 (18 Dec, night): making your case and negotiating a fix (Gemini's module 12). */
export const TIP_CASE: EsLesson = {
  id: "esh44",
  module: 0,
  title: "Make your case: lo que quiero es…, lo justo sería…, al menos…, entiendo, pero…",
  goal: "Go past explaining what went wrong: ask for a clear outcome, offer a middle ground, and hold firm when you get a weak offer.",
  trains: "lo que quiero es, lo justo sería, si no es posible, al menos, entiendo, pero, se lo agradezco, pero, prefiero",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "negotiating", "refunds", "b1-b2"],
  card: {
    title: "Ask for the outcome",
    lead: "Not the whole backstory: what you want next.",
    rows: [
      { say: "Lo que quiero es…", means: "What I'd like is…", lit: "the-thing that I-want is…", then: "lo que quiero es un reembolso" },
      { say: "Lo justo sería…", means: "The fair thing would be…", lit: "the fair would-be…", then: "lo justo sería devolverme el dinero" },
      { say: "Si no es posible, al menos…", means: "If that's not possible, at least…", lit: "if not is possible, at-the less…", then: "al menos un descuento" },
      { say: "Entiendo, pero…", means: "I understand, but…", lit: "I-understand, but…", then: "hold firm, calmly" },
    ],
    rules: [
      "Say what you want in your first sentence. The backstory can come later, if they ask.",
      "Offer a middle ground before they do: si no es posible, al menos…",
      "When they say no, don't get louder: entiendo, pero… and say again what you want.",
    ],
  },
  segments: [
    g("s01", "Pushback says something's wrong. Making your case says what should happen next: a refund, a swap, a new date."),
    es("s02", "Lo que quiero es un reembolso. Lo justo sería devolverme el dinero. Si no es posible, al menos un descuento."),
    g("s03", "Say the outcome."),
    { id: "p01", kind: "prompt", cue: "What I'd like is a refund.", tip: "Refund: un reembolso.", answers: ["Lo que quiero es un reembolso", "Lo que quiero es que me devuelvan el dinero"], think: 4 },
    { id: "p02", kind: "prompt", cue: "The fair thing would be to give me my money back.", answers: ["Lo justo sería devolverme el dinero"], think: 4 },
    { id: "p03", kind: "prompt", cue: "Could you swap it for another one?", answers: ["¿Me la puede cambiar por otra?", "¿Podría cambiármela por otra?"], think: 4 },
    g("s04", "The middle ground."),
    { id: "p04", kind: "prompt", cue: "If that's not possible, at least a discount.", answers: ["Si no es posible, al menos un descuento", "Si no se puede, al menos un descuento"], think: 4 },
    { id: "p05", kind: "prompt", cue: "Could you give me until Friday?", answers: ["¿Me podrías dar hasta el viernes?", "¿Me puedes dar hasta el viernes?"], think: 3 },
    g("s05", "Holding firm."),
    { id: "p06", kind: "prompt", cue: "I understand, but the jacket arrived torn.", tip: "Torn: rota.", answers: ["Entiendo, pero la chaqueta llegó rota"], think: 4 },
    g("s06", "Curveball: a weak offer. Le podemos dar un vale de diez euros."),
    { id: "p07", kind: "prompt", cue: "I appreciate it, but I'd prefer the refund.", answers: ["Se lo agradezco, pero prefiero el reembolso", "Gracias, pero prefiero el reembolso"], think: 4 },
    g("s07", "Two tones: a friend, then a shop."),
    { id: "p08", kind: "prompt", cue: "To a friend: come on, at least half each?", answers: ["Venga, ¿al menos a medias?"], think: 3 },
    { id: "p09", kind: "prompt", cue: "In a shop: could I speak to the manager?", tip: "Manager: el encargado.", answers: ["¿Podría hablar con el encargado?", "¿Puedo hablar con el encargado?"], think: 4 },
    g("s08", "Ask for the outcome, offer a middle ground, hold firm. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** B1–B2 (18 Dec, night): a story with a hook, a twist and an ending (Gemini's module 14). */
export const TIP_HOOK: EsLesson = {
  id: "esh45",
  module: 0,
  title: "Tell it with a hook: no te lo vas a creer, resulta que…, lo peor es que…, total, que…",
  goal: "Turn a messy day into a story people want to hear: a hook first, a twist, the best bit, and a clean ending.",
  trains: "no te lo vas a creer, resulta que, lo bueno es que, lo peor es que, total, que, al final, espera, que hay más",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "storytelling", "b1-b2"],
  card: {
    title: "Hook, twist, landing",
    lead: "Stories and changing plans, the next step: people stay with you.",
    rows: [
      { say: "No te lo vas a creer…", means: "You won't believe it…", lit: "not to-you it you're-going to believe…", then: "the hook: one line, then straight in" },
      { say: "Resulta que…", means: "It turns out…", lit: "it-results that…", then: "the twist" },
      { say: "Lo bueno es que… · lo peor es que…", means: "The good thing is… · the worst thing is…", lit: "the good is that… · the worst is that…", then: "pick out the best bit" },
      { say: "Total, que… · al final…", means: "So anyway… · in the end…", lit: "total, that… · at-the end…", then: "land the ending" },
    ],
    rules: [
      "Start with the hook, not the background. Twenty seconds of setup and they've stopped listening.",
      "Two or three details are enough. Then: total, que… and get to the end.",
      "If they interrupt, answer in a few words and carry on: espera, que hay más.",
    ],
  },
  segments: [
    g("s01", "You can already say what happened. Now make people want to hear it: hook, twist, ending."),
    es("s02", "No te vas a creer lo que me pasó ayer. Resulta que cancelaron el tren. Total, que cogí un taxi. ¡Y al final me dieron el trabajo!"),
    g("s03", "The hook and the twist."),
    { id: "p01", kind: "prompt", cue: "You won't believe what happened to me yesterday.", answers: ["No te vas a creer lo que me pasó ayer", "No te lo vas a creer, ayer me pasó una cosa"], think: 5 },
    { id: "p02", kind: "prompt", cue: "It turns out they cancelled the train.", answers: ["Resulta que cancelaron el tren", "Resulta que el tren estaba cancelado"], think: 4 },
    { id: "p03", kind: "prompt", cue: "The worst thing is I had an interview.", answers: ["Lo peor es que tenía una entrevista"], think: 4 },
    g("s04", "Landing it."),
    { id: "p04", kind: "prompt", cue: "So anyway, I got a taxi.", tip: "Get a taxi: coger un taxi.", answers: ["Total, que cogí un taxi"], think: 3 },
    { id: "p05", kind: "prompt", cue: "And in the end, they gave me the job!", answers: ["¡Y al final me dieron el trabajo!", "Y al final me dieron el trabajo"], think: 4 },
    g("s05", "Curveball: your friend cuts in. Espera, espera, ¿y el taxi cuánto te costó?"),
    { id: "p06", kind: "prompt", cue: "Sixty euros, but the good thing is they gave me the job.", answers: ["Sesenta euros, pero lo bueno es que me dieron el trabajo"], think: 5 },
    g("s06", "Two tones: friends, then at work."),
    { id: "p07", kind: "prompt", cue: "To friends: wait, there's more!", answers: ["¡Espera, que hay más!", "Espera, que hay más"], think: 3 },
    { id: "p08", kind: "prompt", cue: "At work: to cut a long story short, it went well.", answers: ["Para no alargarme, salió bien", "Resumiendo, salió bien"], think: 4 },
    g("s07", "Hook, twist, landing. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/* ---- Level up (18 Dec): B1–B2 follow-ups to the beginner hacks, same topic, one step harder. ---- */

/** Level up of esh1 (the past in 3 chunks): a whole day, with what was going on and what happened. */
export const TIP_LV_PAST: EsLesson = {
  id: "esh46",
  module: 0,
  title: "Level up the past: estaba… cuando…, ya había…, al final…",
  goal: "Tell a whole day, not one fact: what was going on, what suddenly happened, what had already happened, and how it ended.",
  trains: "estaba + -ando cuando, primero, luego, después, ya había, al final",
  minutes: 7,
  tags: ["intermediate", "hints-and-tips", "level-up", "past", "b1-b2"],
  card: {
    title: "The scene, then the event",
    lead: "Hack 1 gave you the past in three chunks. Now you set the scene and drop the event into it.",
    rows: [
      { say: "Estaba + -ando… cuando…", means: "I was …-ing when…", lit: "I-was cooking when…", then: "estaba cocinando cuando llamaste" },
      { say: "Primero… luego… después…", means: "First… then… after that…", lit: "first… then… after…", then: "the order of the day" },
      { say: "Ya había…", means: "I'd already…", lit: "already I-had…", then: "cuando llegué, ya se había ido" },
      { say: "Al final…", means: "In the end…", lit: "at-the end…", then: "al final no fuimos" },
    ],
    rules: [
      "Estaba + -ando paints what was going on; the short past drops in what happened: estaba duchándome cuando sonó el timbre.",
      "Ya había + -ado: one step further back. Cuando llegué, el tren ya había salido.",
      "Link the day with primero, luego, después, al final: no long pauses between events.",
    ],
  },
  segments: [
    g("s01", "Hack 1 gave you the past in three chunks. At B1 you tell a whole day: what was going on, what happened, and how it ended."),
    es("s02", "Estaba cocinando cuando llamaste. Primero fui al banco, luego al súper. Cuando llegué, el tren ya había salido. Al final cogí un taxi."),
    g("s03", "What was going on, and what happened."),
    { id: "p01", kind: "prompt", cue: "I was cooking when you called.", answers: ["Estaba cocinando cuando llamaste", "Estaba cocinando cuando me llamaste"], think: 4 },
    { id: "p02", kind: "prompt", cue: "I was having a shower when the doorbell rang.", tip: "Doorbell: el timbre. Rang: sonó.", answers: ["Estaba duchándome cuando sonó el timbre", "Me estaba duchando cuando sonó el timbre"], think: 5 },
    g("s04", "The order of the day."),
    { id: "p03", kind: "prompt", cue: "First I went to the bank, then to the supermarket.", answers: ["Primero fui al banco, luego al súper", "Primero fui al banco y luego al supermercado", "Primero fui al banco, luego al supermercado"], think: 5 },
    { id: "p04", kind: "prompt", cue: "After that, I met Ana for a coffee.", tip: "Met: quedé con.", answers: ["Después quedé con Ana para tomar un café", "Después quedé con Ana para un café"], think: 5 },
    g("s05", "One step further back: ya había."),
    { id: "p05", kind: "prompt", cue: "When I arrived, the train had already left.", answers: ["Cuando llegué, el tren ya había salido", "Cuando llegué el tren ya se había ido"], think: 5, watch: [{ said: "ya ha salido", tag: "ado", fix: "Further back in the past: ya había salido." }] },
    { id: "p06", kind: "prompt", cue: "In the end, I got a taxi.", answers: ["Al final cogí un taxi", "Al final tomé un taxi"], think: 3 },
    g("s06", "Curveball: your friend jumps in. Espera, ¿y por qué no me llamaste?"),
    { id: "p07", kind: "prompt", cue: "Because my phone had already died.", tip: "Died (battery): se había quedado sin batería.", answers: ["Porque el móvil ya se había quedado sin batería", "Porque ya no tenía batería"], think: 6 },
    g("s07", "Two tones: to a friend, then at work."),
    { id: "p08", kind: "prompt", cue: "To a friend: you won't believe it, I was asleep when they rang!", answers: ["No te lo vas a creer, ¡estaba dormido cuando llamaron!", "No te lo vas a creer, estaba dormida cuando llamaron"], think: 5 },
    { id: "p09", kind: "prompt", cue: "At work: I was finishing the report when the system went down.", tip: "Went down: se cayó.", answers: ["Estaba terminando el informe cuando se cayó el sistema"], think: 6 },
    g("s08", "The scene, then the event. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Level up of esh2 (there is, was, will be, would be). */
export const TIP_LV_HABER: EsLesson = {
  id: "esh47",
  module: 0,
  title: "Level up hay and había: hubo, tiene que haber, puede que haya",
  goal: "Go past hay and había: set a scene, report one event, and say what must be there or might be there.",
  trains: "había, hubo, tiene que haber, puede que haya, debe de haber",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "level-up", "hay", "b1-b2"],
  card: {
    title: "Scene, event, guess",
    lead: "Hack 2 gave you hay, había, habrá, habría. Four more ways to use the same word.",
    rows: [
      { say: "Había…", means: "There was / there were (the scene)", lit: "there-was…", then: "había mucha gente" },
      { say: "Hubo…", means: "There was (one thing happened)", lit: "there-was (once)…", then: "hubo un accidente en la M-30" },
      { say: "Tiene que haber…", means: "There has to be…", lit: "it-has that to-be-there…", then: "tiene que haber otra forma" },
      { say: "Puede que haya…", means: "There might be…", lit: "it-can that there-be…", then: "puede que haya sitio" },
    ],
    rules: [
      "Había sets the scene (how it was); hubo reports one thing that happened (a crash, a problem, a party).",
      "Tiene que haber when you're sure something exists: tiene que haber un baño por aquí.",
      "Puede que haya when you're not sure. Haya, not hay, after puede que.",
    ],
  },
  segments: [
    g("s01", "You know hay and había. At B1 the same word does more: report an event, insist, or guess."),
    es("s02", "Había mucha gente. Hubo un problema con las entradas. Tiene que haber otra forma. Puede que haya sitio."),
    g("s03", "The scene, and the event."),
    { id: "p01", kind: "prompt", cue: "There were loads of people at the concert.", answers: ["Había muchísima gente en el concierto", "Había mucha gente en el concierto"], think: 4 },
    { id: "p02", kind: "prompt", cue: "There was a problem with the tickets.", answers: ["Hubo un problema con las entradas"], think: 4 },
    { id: "p03", kind: "prompt", cue: "There was an accident on the motorway.", answers: ["Hubo un accidente en la autopista"], think: 4 },
    g("s04", "Sure, or not sure."),
    { id: "p04", kind: "prompt", cue: "There has to be another way.", answers: ["Tiene que haber otra forma", "Tiene que haber otra manera"], think: 4 },
    { id: "p05", kind: "prompt", cue: "There must be a toilet round here.", answers: ["Tiene que haber un baño por aquí", "Debe de haber un baño por aquí"], think: 4 },
    { id: "p06", kind: "prompt", cue: "There might be room at the back.", tip: "Room: sitio.", answers: ["Puede que haya sitio al fondo", "Puede que haya sitio atrás"], think: 5, watch: [{ said: "puede que hay", tag: "hay", fix: "After puede que: haya. Puede que haya sitio." }] },
    g("s05", "Curveball: the waiter says it's full. Lo siento, está todo lleno."),
    { id: "p07", kind: "prompt", cue: "Isn't there anything outside?", answers: ["¿No hay nada fuera?", "¿No hay nada en la terraza?"], think: 3 },
    g("s06", "Two tones: a friend, then a hotel."),
    { id: "p08", kind: "prompt", cue: "To a friend: there must be a bar open somewhere!", answers: ["¡Tiene que haber algún bar abierto!", "Tiene que haber un bar abierto en algún sitio"], think: 5 },
    { id: "p09", kind: "prompt", cue: "At a hotel: might there be a room for tonight?", answers: ["¿Puede que haya una habitación para esta noche?", "¿Habría una habitación para esta noche?"], think: 5 },
    g("s07", "Scene, event, guess. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Level up of esh6 (para or por): the fixed phrases people use every day. */
export const TIP_LV_PARA: EsLesson = {
  id: "esh48",
  module: 0,
  title: "Level up para and por: por si acaso, por lo menos, para el lunes, por eso",
  goal: "Stop working para and por out each time: learn the fixed phrases natives use without thinking.",
  trains: "por si acaso, por fin, por lo menos, por eso, para el lunes, para nada, para mí",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "level-up", "para-por", "b1-b2"],
  card: {
    title: "Phrases, not rules",
    lead: "Hack 6 gave you the rule. These come ready-made: learn them whole.",
    rows: [
      { say: "Por si acaso", means: "Just in case", lit: "for if by-chance", then: "llévate un paraguas, por si acaso" },
      { say: "Por lo menos · por fin", means: "At least · at last", lit: "for the less · for end", then: "por fin es viernes" },
      { say: "Para el lunes", means: "By Monday", lit: "for the Monday", then: "lo necesito para el lunes" },
      { say: "Por eso · para nada", means: "That's why · not at all", lit: "for that · for nothing", then: "¿te molesta? para nada" },
    ],
    rules: [
      "A deadline is para: lo necesito para el viernes (by Friday).",
      "Por eso links a reason to what you did: llovía, por eso no fui.",
      "Para nada is a strong, friendly no: ¿te molesta? para nada.",
    ],
  },
  segments: [
    g("s01", "Hack 6 gave you the rule for para and por. Natives don't work it out: they use ready-made phrases. Here are the ones you'll hear every day."),
    es("s02", "Llévate un paraguas, por si acaso. Por fin es viernes. Lo necesito para el lunes. Llovía, por eso no fui."),
    g("s03", "Just in case, at least, at last."),
    { id: "p01", kind: "prompt", cue: "Take an umbrella, just in case.", answers: ["Llévate un paraguas, por si acaso", "Coge un paraguas por si acaso"], think: 4 },
    { id: "p02", kind: "prompt", cue: "At least it's not raining.", answers: ["Por lo menos no llueve", "Al menos no está lloviendo", "Por lo menos no está lloviendo"], think: 3 },
    { id: "p03", kind: "prompt", cue: "At last, it's Friday!", answers: ["¡Por fin es viernes!", "Por fin es viernes"], think: 3 },
    g("s04", "Deadlines and reasons."),
    { id: "p04", kind: "prompt", cue: "I need it by Monday.", answers: ["Lo necesito para el lunes"], think: 3, watch: [{ said: "por el lunes", tag: "para-por", fix: "A deadline is para: para el lunes." }] },
    { id: "p05", kind: "prompt", cue: "It was raining, that's why I didn't go.", answers: ["Llovía, por eso no fui", "Estaba lloviendo, por eso no fui"], think: 4 },
    g("s05", "Curveball: they ask if they're bothering you. ¿Te molesta si pongo música?"),
    { id: "p06", kind: "prompt", cue: "Not at all!", answers: ["¡Para nada!", "Para nada", "No, para nada"], think: 2 },
    g("s06", "Two tones: a friend, then your boss."),
    { id: "p07", kind: "prompt", cue: "To a friend: for me, the best bit was the food.", answers: ["Para mí, lo mejor fue la comida"], think: 4 },
    { id: "p08", kind: "prompt", cue: "To your boss: I'll have it ready by Thursday.", answers: ["Lo tendré listo para el jueves", "Lo tengo listo para el jueves"], think: 5 },
    g("s07", "Phrases, not rules. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Level up of esh7 (quick commands): telling people what not to do, and softening. */
export const TIP_LV_CMD: EsLesson = {
  id: "esh49",
  module: 0,
  title: "Level up commands: no te preocupes, no me digas, déjame…, ¿me pasas…?",
  goal: "Tell people what not to do, reassure them, and turn a bossy command into a friendly ask.",
  trains: "no te preocupes, no te vayas, no lo toques, no me digas, déjame, ¿me pasas…?",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "level-up", "commands", "b1-b2"],
  card: {
    title: "Don't, let me, and the soft ask",
    lead: "Hack 7 gave you ven, dime, mira. The don'ts change shape, and the friendliest command is often a question.",
    rows: [
      { say: "No te preocupes · no te vayas", means: "Don't worry · don't go", lit: "no yourself worry · no yourself go", then: "the end changes after no" },
      { say: "No lo toques", means: "Don't touch it", lit: "no it touch", then: "no lo toques, que quema" },
      { say: "¡No me digas!", means: "No way! (surprise)", lit: "no to-me tell", then: "not an order: it's a reaction" },
      { say: "Déjame… · ¿me pasas…?", means: "Let me… · could you pass me…?", lit: "leave-me… · to-me you-pass…?", then: "déjame ayudarte · ¿me pasas la sal?" },
    ],
    rules: [
      "With no in front, the ending changes: ven → no vengas, vete → no te vayas, tócalo → no lo toques.",
      "¡No me digas! is a reaction (no way!), not a command.",
      "Between friends, a question is friendlier than a command: ¿me pasas la sal? rather than pásame la sal.",
    ],
  },
  segments: [
    g("s01", "Hack 7 gave you quick commands. Now: telling people what not to do, reassuring them, and asking without sounding bossy."),
    es("s02", "No te preocupes. No te vayas todavía. No lo toques, que quema. ¡No me digas! Déjame ayudarte. ¿Me pasas la sal?"),
    g("s03", "Don't: the ending changes."),
    { id: "p01", kind: "prompt", cue: "Don't worry.", answers: ["No te preocupes"], think: 2 },
    { id: "p02", kind: "prompt", cue: "Don't go yet.", answers: ["No te vayas todavía", "No te vayas aún"], think: 3, watch: [{ said: "no vete", tag: "command", fix: "With no, the ending changes: no te vayas." }] },
    { id: "p03", kind: "prompt", cue: "Don't touch it, it's hot.", tip: "It burns: quema.", answers: ["No lo toques, que quema", "No lo toques, está caliente"], think: 4 },
    g("s04", "Reactions and offers."),
    { id: "p04", kind: "prompt", cue: "No way! (when someone tells you big news)", answers: ["¡No me digas!", "No me digas"], think: 2 },
    { id: "p05", kind: "prompt", cue: "Let me help you.", answers: ["Déjame ayudarte", "Deja que te ayude"], think: 3 },
    g("s05", "The soft ask."),
    { id: "p06", kind: "prompt", cue: "Could you pass me the salt?", answers: ["¿Me pasas la sal?", "¿Me pasas la sal, por favor?"], think: 3 },
    g("s06", "Curveball: your friend panics. ¡Ay, que se me ha olvidado el pasaporte!"),
    { id: "p07", kind: "prompt", cue: "Don't panic, we've still got time.", tip: "Panic: agobiarse.", answers: ["No te agobies, todavía tenemos tiempo", "Tranquilo, todavía tenemos tiempo"], think: 5 },
    g("s07", "Two tones: a friend, then someone you don't know."),
    { id: "p08", kind: "prompt", cue: "To a friend: don't tell anyone!", answers: ["¡No se lo digas a nadie!", "No se lo cuentes a nadie"], think: 4 },
    { id: "p09", kind: "prompt", cue: "To a stranger, politely: don't worry, it's fine.", tip: "Polite you: no se preocupe.", answers: ["No se preocupe, no pasa nada", "No se preocupe, está bien"], think: 4 },
    g("s08", "Don't, let me, and the soft ask. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Level up of esh10 (the meanings of que): lo que, el que, que + a wish, más… que. */
export const TIP_LV_QUE: EsLesson = {
  id: "esh50",
  module: 0,
  title: "Level up que: lo que…, el que…, ¡que te mejores!, más… que…",
  goal: "Use que the way natives do at B1: 'what I need', 'the one who', good wishes, and comparisons.",
  trains: "lo que, el que, la que, ¡que te mejores!, ¡que lo pases bien!, más… que, menos… que",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "level-up", "que", "b1-b2"],
  card: {
    title: "What, the one, the wish, than",
    lead: "Hack 10 gave you four meanings of que. Four more you'll use every day.",
    rows: [
      { say: "Lo que…", means: "What… (the thing that)", lit: "the-thing that…", then: "lo que necesito es dormir" },
      { say: "El que · la que", means: "The one who / the one that", lit: "the that", then: "el que lleva gafas" },
      { say: "¡Que te mejores! · ¡que lo pases bien!", means: "Get well soon! · Have fun!", lit: "that you get-better! · that it you-spend well!", then: "a wish starts with que" },
      { say: "Más… que · menos… que", means: "More… than · less… than", lit: "more… that · less… that", then: "es más caro que el otro" },
    ],
    rules: [
      "'What' in the middle of a sentence is lo que: no sé lo que quiero. Never qué there.",
      "A good wish starts with que and the ending changes: ¡que te mejores!, ¡que tengas buen viaje!",
      "'Than' is que: más alto que yo.",
    ],
  },
  segments: [
    g("s01", "Hack 10 gave you four meanings of que. Here are four more: what, the one who, good wishes, and than."),
    es("s02", "Lo que necesito es dormir. Es el que lleva gafas. ¡Que te mejores! Es más caro que el otro."),
    g("s03", "What, and the one who."),
    { id: "p01", kind: "prompt", cue: "What I need is a holiday.", answers: ["Lo que necesito son unas vacaciones", "Lo que necesito es irme de vacaciones"], think: 5, watch: [{ said: "que necesito es", tag: "que", fix: "'What' in the middle: lo que. Lo que necesito…" }] },
    { id: "p02", kind: "prompt", cue: "I don't know what I want.", answers: ["No sé lo que quiero", "No sé qué quiero"], think: 3 },
    { id: "p03", kind: "prompt", cue: "My brother is the one with glasses.", tip: "Wears: lleva.", answers: ["Mi hermano es el que lleva gafas"], think: 4 },
    g("s04", "Good wishes."),
    { id: "p04", kind: "prompt", cue: "Get well soon!", answers: ["¡Que te mejores!", "Que te mejores"], think: 2 },
    { id: "p05", kind: "prompt", cue: "Have a good trip!", answers: ["¡Que tengas buen viaje!", "¡Buen viaje!", "Que tengas buen viaje"], think: 3 },
    g("s05", "Than."),
    { id: "p06", kind: "prompt", cue: "This one is more expensive than the other one.", answers: ["Este es más caro que el otro"], think: 4 },
    g("s06", "Curveball: the shop assistant asks which one. ¿Cuál quiere, la roja o la azul?"),
    { id: "p07", kind: "prompt", cue: "The one that's cheaper.", answers: ["La que sea más barata", "La que es más barata", "La más barata"], think: 4 },
    g("s07", "Two tones: a friend, then a colleague."),
    { id: "p08", kind: "prompt", cue: "To a friend: have a great time tonight!", answers: ["¡Que lo pases genial esta noche!", "Que lo pases bien esta noche"], think: 4 },
    { id: "p09", kind: "prompt", cue: "To a colleague: what worries me is the deadline.", tip: "Deadline: el plazo.", answers: ["Lo que me preocupa es el plazo"], think: 5 },
    g("s08", "What, the one, the wish, than. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Level up of esh15 (me, te, se): accidents that 'happen to you'. */
export const TIP_LV_SE: EsLesson = {
  id: "esh51",
  module: 0,
  title: "Level up se: se me ha olvidado, se me ha caído, se me ha roto",
  goal: "Talk about little accidents the Spanish way, where it 'happened to you': forgot, dropped, broke, lost.",
  trains: "se me ha olvidado, se me ha caído, se me ha roto, se me ha perdido, se te ha caído",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "level-up", "se", "b1-b2"],
  card: {
    title: "It happened to me",
    lead: "Hack 15 gave you me, te, se. At B1, se + me turns 'I dropped it' into 'it fell on me': not quite your fault.",
    rows: [
      { say: "Se me ha olvidado", means: "I forgot (it slipped my mind)", lit: "itself to-me has forgotten", then: "se me ha olvidado tu nombre" },
      { say: "Se me ha caído", means: "I dropped it", lit: "itself to-me has fallen", then: "se me ha caído el móvil" },
      { say: "Se me ha roto · se me ha perdido", means: "It broke on me · I've lost it", lit: "itself to-me has broken · lost", then: "se me ha roto la pantalla" },
      { say: "Se te ha caído…", means: "You've dropped…", lit: "itself to-you has fallen", then: "¡oye, se te ha caído algo!" },
    ],
    rules: [
      "Se + me (te, le) + ha + the doing word: se me ha olvidado, se te ha caído.",
      "The thing that fell or broke leads the ending: se me han caído las llaves (two or more things: han).",
      "It sounds softer than 'I dropped it': it happened to you, you didn't do it on purpose.",
    ],
  },
  segments: [
    g("s01", "Hack 15 gave you me, te, se. Here's the Spanish way of talking about little accidents: it happened to you."),
    es("s02", "Se me ha olvidado tu nombre. Se me ha caído el móvil y se me ha roto la pantalla. ¡Oye, se te ha caído algo!"),
    g("s03", "Forgot, dropped."),
    { id: "p01", kind: "prompt", cue: "I've forgotten your name.", answers: ["Se me ha olvidado tu nombre", "Se me olvidó tu nombre"], think: 4 },
    { id: "p02", kind: "prompt", cue: "I've dropped my phone.", answers: ["Se me ha caído el móvil", "Se me cayó el móvil"], think: 4 },
    { id: "p03", kind: "prompt", cue: "I've dropped my keys.", tip: "Two or more things: han.", answers: ["Se me han caído las llaves", "Se me cayeron las llaves"], think: 4 },
    g("s04", "Broke, lost."),
    { id: "p04", kind: "prompt", cue: "My screen has broken.", answers: ["Se me ha roto la pantalla", "Se me rompió la pantalla"], think: 4 },
    { id: "p05", kind: "prompt", cue: "I've lost my ticket.", answers: ["Se me ha perdido el billete", "He perdido el billete"], think: 4 },
    g("s05", "For someone else."),
    { id: "p06", kind: "prompt", cue: "Hey, you've dropped something!", answers: ["¡Oye, se te ha caído algo!", "Oye, se te ha caído algo"], think: 3 },
    g("s06", "Curveball: the waiter brings the bill. ¿Me deja su tarjeta?"),
    { id: "p07", kind: "prompt", cue: "Oh no, I've left my wallet at home!", tip: "Left (behind): se me ha quedado.", answers: ["¡Ay, se me ha quedado la cartera en casa!", "Se me ha olvidado la cartera en casa"], think: 6 },
    g("s07", "Two tones: a friend, then your boss."),
    { id: "p08", kind: "prompt", cue: "To a friend: sorry, it completely slipped my mind!", answers: ["¡Perdona, se me ha olvidado por completo!", "Perdona, se me olvidó por completo"], think: 4 },
    { id: "p09", kind: "prompt", cue: "To your boss: I'm sorry, the file has been deleted.", tip: "Deleted: borrado.", answers: ["Lo siento, se me ha borrado el archivo", "Lo siento, se ha borrado el archivo"], think: 5 },
    g("s08", "It happened to me. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Level up of esh17 (me, te, le for who it's for): two at once, te lo, se lo, dámelo. */
export const TIP_LV_LOLE: EsLesson = {
  id: "esh52",
  module: 0,
  title: "Level up 'who it's for': te lo mando, se lo digo, dámelo",
  goal: "Say 'it to you' and 'it to him' in one breath: te lo mando, se lo digo, dámelo, ¿me lo puedes…?",
  trains: "te lo, me lo, se lo, dámelo, díselo, ¿me lo puedes…?",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "level-up", "lo-le", "b1-b2"],
  card: {
    title: "Two little words, one breath",
    lead: "Hack 17 gave you me, te, le. Now add lo: who it's for comes first, then the thing.",
    rows: [
      { say: "Te lo… · me lo…", means: "…it to you · …it to me", lit: "to-you it… · to-me it…", then: "te lo mando ahora" },
      { say: "Se lo…", means: "…it to him / her / you (polite)", lit: "to-him it…", then: "le + lo never meet: se lo digo" },
      { say: "Dámelo · díselo", means: "Give it to me · tell him", lit: "give-me-it · tell-him-it", then: "joined on the end of a command" },
      { say: "¿Me lo puedes…?", means: "Can you… it for me?", lit: "to-me it you-can…?", then: "¿me lo puedes mandar?" },
    ],
    rules: [
      "Who it's for first, then the thing: te lo doy (to you, it), not lo te doy.",
      "Le and lo never sit together: le lo becomes se lo. Se lo digo = I'll tell him.",
      "On a command, both join the end: dámelo, díselo, mándamelo.",
    ],
  },
  segments: [
    g("s01", "Hack 17 gave you me, te, le. Now put two together: 'it to you', 'it to him', in one breath."),
    es("s02", "Te lo mando ahora. Se lo digo mañana. Dámelo. ¿Me lo puedes repetir?"),
    g("s03", "It to you, it to me."),
    { id: "p01", kind: "prompt", cue: "I'll send it to you now.", answers: ["Te lo mando ahora", "Ahora te lo mando"], think: 3 },
    { id: "p02", kind: "prompt", cue: "Can you send it to me?", answers: ["¿Me lo puedes mandar?", "¿Me lo mandas?", "¿Puedes mandármelo?"], think: 4 },
    g("s04", "It to him: se lo."),
    { id: "p03", kind: "prompt", cue: "I'll tell him tomorrow.", answers: ["Se lo digo mañana", "Mañana se lo digo"], think: 3, watch: [{ said: "le lo digo", tag: "lo-la", fix: "Le and lo never meet: se lo digo." }] },
    { id: "p04", kind: "prompt", cue: "I've already given it to her.", answers: ["Ya se lo he dado", "Ya se lo di"], think: 4 },
    g("s05", "On a command, on the end."),
    { id: "p05", kind: "prompt", cue: "Give it to me.", answers: ["Dámelo", "Dámela"], think: 2 },
    { id: "p06", kind: "prompt", cue: "Tell him!", answers: ["¡Díselo!", "Díselo"], think: 2 },
    g("s06", "Curveball: your friend wants the photos. ¿Y las fotos de la boda?"),
    { id: "p07", kind: "prompt", cue: "I'll send them to you tonight.", tip: "Them (photos): las.", answers: ["Te las mando esta noche", "Esta noche te las mando"], think: 4 },
    g("s07", "Two tones: a friend, then a shop."),
    { id: "p08", kind: "prompt", cue: "To a friend: lend it to me, go on!", answers: ["¡Déjamelo, venga!", "Venga, déjamelo"], think: 3 },
    { id: "p09", kind: "prompt", cue: "In a shop: could you wrap it for me?", tip: "Wrap: envolver.", answers: ["¿Me lo puede envolver?", "¿Me lo envuelve, por favor?"], think: 4 },
    g("s08", "Two little words, one breath. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Level up of esh29 (acabo de, iba a, estoy, voy a): the next four. */
export const TIP_LV_FOUR: EsLesson = {
  id: "esh53",
  module: 0,
  title: "Level up the 4 phrases: llevo… -ando, estoy a punto de, acababa de, iba a… pero",
  goal: "Say how long you've been doing something, what you're about to do, what you'd just done, and the plan that fell through.",
  trains: "llevo + time + -ando, estoy a punto de, acababa de, iba a… pero al final",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "level-up", "phrases", "b1-b2"],
  card: {
    title: "The next four",
    lead: "Hack 29 gave you acabo de, iba a, estoy, voy a. Here are the four that come next.",
    rows: [
      { say: "Llevo + time + -ando", means: "I've been …-ing for…", lit: "I-carry two years living", then: "llevo dos años viviendo aquí" },
      { say: "Estoy a punto de…", means: "I'm about to…", lit: "I-am at point of…", then: "estoy a punto de salir" },
      { say: "Acababa de… cuando…", means: "I had just… when…", lit: "I-was-finishing of… when…", then: "acababa de llegar cuando llamaste" },
      { say: "Iba a…, pero al final…", means: "I was going to…, but in the end…", lit: "I-was-going to…, but at-the end…", then: "iba a ir, pero al final no pude" },
    ],
    rules: [
      "How long: llevo + the time + -ando. Llevo una hora esperando: shorter and more natural than hace una hora que espero.",
      "Estoy a punto de + the doing word as in the dictionary: estoy a punto de salir.",
      "Iba a… pero al final…: the plan, then what really happened.",
    ],
  },
  segments: [
    g("s01", "Hack 29 gave you four phrases. Here are the next four: how long, about to, had just, and the plan that fell through."),
    es("s02", "Llevo dos años viviendo aquí. Estoy a punto de salir. Acababa de llegar cuando llamaste. Iba a ir, pero al final no pude."),
    g("s03", "How long."),
    { id: "p01", kind: "prompt", cue: "I've been living here for two years.", answers: ["Llevo dos años viviendo aquí", "Llevo dos años aquí"], think: 4 },
    { id: "p02", kind: "prompt", cue: "I've been waiting for an hour.", answers: ["Llevo una hora esperando"], think: 3 },
    g("s04", "About to, and had just."),
    { id: "p03", kind: "prompt", cue: "I'm about to leave.", answers: ["Estoy a punto de salir", "Estoy a punto de irme"], think: 3 },
    { id: "p04", kind: "prompt", cue: "I had just arrived when you called.", answers: ["Acababa de llegar cuando llamaste", "Acababa de llegar cuando me llamaste"], think: 5 },
    g("s05", "The plan that fell through."),
    { id: "p05", kind: "prompt", cue: "I was going to go, but in the end I couldn't.", answers: ["Iba a ir, pero al final no pude"], think: 5 },
    g("s06", "Curveball: your friend asks you out now. ¿Te vienes a tomar algo?"),
    { id: "p06", kind: "prompt", cue: "I'd love to, but I'm about to go into a meeting.", answers: ["Me encantaría, pero estoy a punto de entrar en una reunión", "Me encantaría, pero estoy a punto de entrar a una reunión"], think: 6 },
    g("s07", "Two tones: a friend, then at work."),
    { id: "p07", kind: "prompt", cue: "To a friend: I've been trying to call you all day!", answers: ["¡Llevo todo el día intentando llamarte!", "Llevo todo el día intentando llamarte"], think: 5 },
    { id: "p08", kind: "prompt", cue: "At work: I was going to send it, but in the end I waited.", answers: ["Iba a enviarlo, pero al final esperé", "Iba a mandarlo, pero al final esperé"], think: 5 },
    g("s08", "The next four. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Level up of esh19 (giving an opinion): agree in part, disagree strongly, see it both ways. */
export const TIP_LV_OPINION: EsLesson = {
  id: "esh54",
  module: 0,
  title: "Level up opinions: tienes razón en parte, pero…, depende de cómo lo mires, para nada",
  goal: "Go past 'I agree / I don't': agree in part, push back hard but politely, and see both sides.",
  trains: "tienes razón en parte, pero; no estoy nada de acuerdo; depende de cómo lo mires; por un lado… por otro; lo que pasa es que",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "level-up", "opinions", "b1-b2"],
  card: {
    title: "Shades of yes and no",
    lead: "Hack 19 gave you estoy de acuerdo and para mí. Real arguments live in between.",
    rows: [
      { say: "Tienes razón en parte, pero…", means: "You're partly right, but…", lit: "you-have reason in part, but…", then: "the polite way to disagree" },
      { say: "No estoy nada de acuerdo", means: "I don't agree at all", lit: "not I-am nothing of agreement", then: "strong, but not rude" },
      { say: "Depende de cómo lo mires", means: "It depends how you look at it", lit: "it-depends on how it you-look", then: "buys time and sounds wise" },
      { say: "Por un lado… por otro…", means: "On the one hand… on the other…", lit: "for one side… for other…", then: "both sides, then your view" },
    ],
    rules: [
      "Disagree in two steps: what's right in their view, then pero and yours. Tienes razón en parte, pero…",
      "Strong no: no estoy nada de acuerdo. Nada makes it stronger, not rude.",
      "Lo que pasa es que… gives the real reason behind your view.",
    ],
  },
  segments: [
    g("s01", "Hack 19 gave you agree, disagree and para mí. Real conversations are in between: partly agreeing, pushing back, seeing both sides."),
    es("s02", "Tienes razón en parte, pero es muy caro. No estoy nada de acuerdo. Depende de cómo lo mires. Por un lado es bonito, por otro está lejos."),
    g("s03", "Partly, and not at all."),
    { id: "p01", kind: "prompt", cue: "You're partly right, but it's very expensive.", answers: ["Tienes razón en parte, pero es muy caro"], think: 5 },
    { id: "p02", kind: "prompt", cue: "I don't agree at all.", answers: ["No estoy nada de acuerdo", "No estoy de acuerdo para nada"], think: 3, watch: [{ said: "no soy de acuerdo", tag: "de-acuerdo", fix: "Estar: no estoy nada de acuerdo." }] },
    g("s04", "Both sides."),
    { id: "p03", kind: "prompt", cue: "It depends how you look at it.", answers: ["Depende de cómo lo mires"], think: 4 },
    { id: "p04", kind: "prompt", cue: "On the one hand it's pretty, on the other it's far away.", answers: ["Por un lado es bonito, por otro está lejos", "Por un lado es bonito, pero por otro está lejos"], think: 6 },
    g("s05", "The real reason."),
    { id: "p05", kind: "prompt", cue: "The thing is, I don't have time.", answers: ["Lo que pasa es que no tengo tiempo"], think: 4 },
    g("s06", "Curveball: they push back. Ya, pero todo el mundo dice que es lo mejor."),
    { id: "p06", kind: "prompt", cue: "Maybe, but that doesn't mean it's true.", tip: "That doesn't mean: eso no quiere decir que.", answers: ["Puede ser, pero eso no quiere decir que sea verdad", "Puede, pero eso no significa que sea verdad"], think: 6 },
    g("s07", "Two tones: a friend, then a meeting."),
    { id: "p07", kind: "prompt", cue: "To a friend: no way, you're totally wrong!", answers: ["¡Qué va, no tienes razón para nada!", "¡Qué va, estás totalmente equivocado!"], think: 4 },
    { id: "p08", kind: "prompt", cue: "In a meeting: I see your point, but I see it differently.", tip: "I see it differently: yo lo veo de otra manera.", answers: ["Entiendo tu punto, pero yo lo veo de otra manera", "Entiendo lo que dices, pero yo lo veo de otra manera"], think: 6 },
    g("s08", "Shades of yes and no. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Level up of esh16 (asking questions): the soft, indirect questions people actually use. */
export const TIP_LV_ASK: EsLesson = {
  id: "esh55",
  module: 0,
  title: "Level up questions: ¿sabes si…?, ¿te importa si…?, ¿verdad?, me gustaría saber…",
  goal: "Ask without sounding like a form: soft questions, checking you're right, and asking permission.",
  trains: "¿sabes si…?, ¿sabes dónde…?, ¿te importa si…?, …, ¿verdad?, …, ¿no?, me gustaría saber si…",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "level-up", "questions", "b1-b2"],
  card: {
    title: "Soft questions",
    lead: "Hack 16 gave you ¿ and the question words. Natives wrap most questions in something softer.",
    rows: [
      { say: "¿Sabes si…? · ¿sabes dónde…?", means: "Do you know if…? · do you know where…?", lit: "you-know if…? · you-know where…?", then: "¿sabes si abren mañana?" },
      { say: "¿Te importa si…?", means: "Do you mind if…?", lit: "to-you matters if…?", then: "¿te importa si abro la ventana?" },
      { say: "…, ¿verdad? · …, ¿no?", means: "…, isn't it? · …, right?", lit: "…, truth? · …, no?", then: "es aquí, ¿verdad?" },
      { say: "Me gustaría saber si…", means: "I'd like to know if…", lit: "to-me it-would-please to-know if…", then: "very polite: offices, shops" },
    ],
    rules: [
      "Inside ¿sabes…?, the question word keeps its accent: ¿sabes dónde está?",
      "To check you're right, add ¿verdad? or ¿no? at the end: vienes mañana, ¿no?",
      "¿Te importa si…? is asking permission: ¿te importa si me siento aquí?",
    ],
  },
  segments: [
    g("s01", "Hack 16 gave you questions. Here's how natives soften them: do you know if, do you mind if, isn't it."),
    es("s02", "¿Sabes si abren mañana? ¿Te importa si abro la ventana? Es aquí, ¿verdad? Me gustaría saber si hay plazas."),
    g("s03", "Do you know…?"),
    { id: "p01", kind: "prompt", cue: "Do you know if they're open tomorrow?", answers: ["¿Sabes si abren mañana?", "¿Sabes si está abierto mañana?"], think: 4 },
    { id: "p02", kind: "prompt", cue: "Do you know where the station is?", answers: ["¿Sabes dónde está la estación?"], think: 4 },
    g("s04", "Asking permission."),
    { id: "p03", kind: "prompt", cue: "Do you mind if I open the window?", answers: ["¿Te importa si abro la ventana?"], think: 4 },
    { id: "p04", kind: "prompt", cue: "Do you mind if I sit here?", answers: ["¿Te importa si me siento aquí?", "¿Le importa si me siento aquí?"], think: 4 },
    g("s05", "Checking you're right."),
    { id: "p05", kind: "prompt", cue: "It's here, isn't it?", answers: ["Es aquí, ¿verdad?", "Es aquí, ¿no?"], think: 3 },
    { id: "p06", kind: "prompt", cue: "You're coming tomorrow, right?", answers: ["Vienes mañana, ¿no?", "Vienes mañana, ¿verdad?"], think: 3 },
    g("s06", "Curveball: the receptionist asks what you need. ¿Qué necesitaba?"),
    { id: "p07", kind: "prompt", cue: "I'd like to know if there are any places left.", tip: "Places: plazas.", answers: ["Me gustaría saber si quedan plazas", "Me gustaría saber si hay plazas"], think: 5 },
    g("s07", "Two tones: a friend, then a stranger."),
    { id: "p08", kind: "prompt", cue: "To a friend: you've seen it, haven't you?", answers: ["La has visto, ¿no?", "Lo has visto, ¿verdad?"], think: 3 },
    { id: "p09", kind: "prompt", cue: "To a stranger: excuse me, do you know if this bus goes to the centre?", answers: ["Perdone, ¿sabe si este autobús va al centro?", "Perdona, ¿sabes si este autobús va al centro?"], think: 6 },
    g("s08", "Soft questions. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Level up of esh31 (ordering without yo quiero): special requests. */
export const TIP_LV_ORDER: EsLesson = {
  id: "esh56",
  module: 0,
  title: "Level up ordering: ¿me lo pone sin…?, ¿qué me recomienda?, ¿nos trae…?",
  goal: "Order like a regular: change a dish, ask what's good, check what's in it, and get the waiter's attention politely.",
  trains: "¿me lo pone sin…?, ¿qué me recomienda?, ¿lleva…?, ¿lo hay sin…?, ¿nos trae…?, cuando pueda",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "level-up", "ordering", "b1-b2"],
  card: {
    title: "Order like a regular",
    lead: "Hack 31 gave you ¿me pones…? and para mí. Now change the dish and ask questions.",
    rows: [
      { say: "¿Me lo pone sin…?", means: "Could I have it without…?", lit: "to-me it you-put without…?", then: "¿me lo pone sin cebolla?" },
      { say: "¿Qué me recomienda?", means: "What do you recommend?", lit: "what to-me you-recommend?", then: "the regular's question" },
      { say: "¿Lleva…? · ¿lo hay sin…?", means: "Has it got…? · do you have it without…?", lit: "it-carries…? · it there-is without…?", then: "¿lleva frutos secos?" },
      { say: "¿Nos trae…, cuando pueda?", means: "Could you bring us…, when you get a chance?", lit: "to-us you-bring…, when you-can?", then: "¿nos trae la cuenta, cuando pueda?" },
    ],
    rules: [
      "Changing a dish: ¿me lo pone sin…? (it = the dish) or con… aparte (on the side).",
      "Allergies: ¿lleva…? is 'has it got…?'. Say it clearly: soy alérgico a…",
      "Cuando pueda (when you get a chance) makes any request polite.",
    ],
  },
  segments: [
    g("s01", "Hack 31 gave you ordering without yo quiero. Now order like a regular: change the dish, ask questions, and get the bill politely."),
    es("s02", "¿Qué me recomienda? ¿Me lo pone sin cebolla? ¿Lleva frutos secos? ¿Nos trae la cuenta, cuando pueda?"),
    g("s03", "Asking first."),
    { id: "p01", kind: "prompt", cue: "What do you recommend?", answers: ["¿Qué me recomienda?", "¿Qué me recomiendas?"], think: 3 },
    { id: "p02", kind: "prompt", cue: "Has it got nuts in it?", tip: "Nuts: frutos secos.", answers: ["¿Lleva frutos secos?"], think: 3 },
    g("s04", "Changing the dish."),
    { id: "p03", kind: "prompt", cue: "Could I have it without onion?", answers: ["¿Me lo pone sin cebolla?", "¿Me lo pones sin cebolla?"], think: 4 },
    { id: "p04", kind: "prompt", cue: "With the sauce on the side, please.", answers: ["Con la salsa aparte, por favor"], think: 4 },
    { id: "p05", kind: "prompt", cue: "Do you have it without gluten?", answers: ["¿Lo hay sin gluten?", "¿Lo tienen sin gluten?"], think: 4 },
    g("s05", "Curveball: there's a problem. Lo siento, la salsa ya lleva cebolla."),
    { id: "p06", kind: "prompt", cue: "No problem, then I'll have the grilled fish.", tip: "Grilled: a la plancha.", answers: ["No pasa nada, entonces el pescado a la plancha", "Vale, pues el pescado a la plancha"], think: 5 },
    g("s06", "Getting the bill, politely."),
    { id: "p07", kind: "prompt", cue: "Could you bring us the bill, when you get a chance?", answers: ["¿Nos trae la cuenta, cuando pueda?", "¿Nos traes la cuenta cuando puedas?"], think: 5 },
    g("s07", "Two tones: a bar you know, then a smart restaurant."),
    { id: "p08", kind: "prompt", cue: "In your local bar: give me the usual!", tip: "The usual: lo de siempre.", answers: ["¡Ponme lo de siempre!", "Lo de siempre, por favor"], think: 3 },
    { id: "p09", kind: "prompt", cue: "In a smart restaurant: I'm allergic to seafood.", answers: ["Soy alérgico al marisco", "Soy alérgica al marisco"], think: 4 },
    g("s08", "Order like a regular. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Level up of esh32 (10 everyday commands): the street reactions that make you sound local. */
export const TIP_LV_REACT: EsLesson = {
  id: "esh57",
  module: 0,
  title: "Level up the street words: ¡qué va!, ¡menos mal!, ¡anda ya!, ¡ojo!, tú mismo",
  goal: "React like a local in a word or two: no way, thank goodness, come off it, careful, your call.",
  trains: "¡qué va!, ¡menos mal!, ¡anda ya!, ¡ojo!, tú mismo, ¡qué fuerte!, ¡vaya!",
  minutes: 5,
  tags: ["intermediate", "hints-and-tips", "level-up", "reactions", "b1-b2"],
  card: {
    title: "React in two words",
    lead: "Hack 32 gave you venga, fíjate, olvídalo. These are the reactions that fill every Spanish conversation.",
    rows: [
      { say: "¡Qué va!", means: "No way! / Not at all!", lit: "what goes!", then: "¿estás cansado? ¡qué va!" },
      { say: "¡Menos mal!", means: "Thank goodness!", lit: "less bad!", then: "¡menos mal que has venido!" },
      { say: "¡Anda ya! · ¡qué fuerte!", means: "Come off it! · That's crazy!", lit: "walk already! · how strong!", then: "disbelief · shock" },
      { say: "¡Ojo! · tú mismo", means: "Careful! · your call", lit: "eye! · you yourself", then: "¡ojo, que resbala!" },
    ],
    rules: [
      "¡Qué va! is a friendly no: ¿te molesta? ¡qué va!",
      "¡Menos mal que…! + what you're glad about: ¡menos mal que no llovió!",
      "Tú mismo is 'your call', with a hint of 'I'd think twice'.",
    ],
  },
  segments: [
    g("s01", "Hack 32 gave you everyday commands. Here are the two-word reactions you'll hear in every Spanish conversation."),
    es("s02", "¿Estás cansado? ¡Qué va! ¡Menos mal que has venido! ¡Anda ya! ¡Qué fuerte! ¡Ojo, que resbala! Tú mismo."),
    g("s03", "Yes, no, and phew."),
    { id: "p01", kind: "prompt", cue: "Are you tired? No, not at all!", answers: ["¡Qué va!", "Qué va, para nada"], think: 2 },
    { id: "p02", kind: "prompt", cue: "Thank goodness you came!", answers: ["¡Menos mal que has venido!", "Menos mal que viniste"], think: 4 },
    g("s04", "Disbelief and shock."),
    { id: "p03", kind: "prompt", cue: "Come off it!", answers: ["¡Anda ya!", "¡Venga ya!"], think: 2 },
    { id: "p04", kind: "prompt", cue: "That's crazy! (shocking news)", answers: ["¡Qué fuerte!", "¡Qué fuerte me parece!"], think: 2 },
    g("s05", "Warnings."),
    { id: "p05", kind: "prompt", cue: "Careful, it's slippery!", tip: "Slippery: resbala.", answers: ["¡Ojo, que resbala!", "Cuidado, que resbala"], think: 3 },
    { id: "p06", kind: "prompt", cue: "Your call. (I'd think twice)", answers: ["Tú mismo", "Tú misma", "Tú sabrás"], think: 2 },
    g("s06", "Curveball: your friend says the concert's cancelled. Oye, han cancelado el concierto."),
    { id: "p07", kind: "prompt", cue: "No way! Seriously?", answers: ["¡Anda ya! ¿En serio?", "¡Qué dices! ¿En serio?", "¡No me digas! ¿En serio?"], think: 3 },
    g("s07", "Two tones: with friends, then more careful."),
    { id: "p08", kind: "prompt", cue: "With friends: thank goodness it didn't rain!", answers: ["¡Menos mal que no llovió!", "Menos mal que no ha llovido"], think: 4 },
    { id: "p09", kind: "prompt", cue: "More careful: what a shame, really.", answers: ["¡Qué pena, de verdad!", "Qué lástima, de verdad"], think: 3 },
    g("s08", "React in two words. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Level up of esh4 (el / la / lo mejor): the very best, by far, -ísimo. */
export const TIP_LV_BEST: EsLesson = {
  id: "esh58",
  module: 0,
  title: "Level up the best: lo mejor de todo, el más… del mundo, -ísimo, de lejos",
  goal: "Go past el mejor: the best thing of all, the most… in the world, really really good, and by far.",
  trains: "lo mejor de todo, lo más importante es, el más… del mundo, -ísimo, de lejos",
  minutes: 5,
  tags: ["intermediate", "hints-and-tips", "level-up", "best", "b1-b2"],
  card: {
    title: "Turn it up",
    lead: "Hack 4 gave you el, la, lo mejor. Here's how to turn it all the way up.",
    rows: [
      { say: "Lo mejor de todo · lo más importante es…", means: "The best thing of all · the most important thing is…", lit: "the best of all · the most important is…", then: "lo mejor de todo es la gente" },
      { say: "El más… del mundo", means: "The most… in the world", lit: "the most… of-the world", then: "el sitio más bonito del mundo" },
      { say: "-ísimo", means: "Really, really…", lit: "good-est", then: "buenísimo, carísimo, lejísimos" },
      { say: "De lejos", means: "By far", lit: "from far", then: "es el mejor, de lejos" },
    ],
    rules: [
      "'In the world' is del mundo, not en el mundo: el más alto del mundo.",
      "-ísimo goes on the end, and swallows the last vowel: bueno → buenísimo, caro → carísimo.",
      "Lo más + a describing word = the most … thing: lo más difícil es empezar.",
    ],
  },
  segments: [
    g("s01", "Hack 4 gave you el mejor and lo peor. At B1 you turn it up: the best thing of all, the most in the world, really really, by far."),
    es("s02", "Lo mejor de todo es la gente. Es el sitio más bonito del mundo. La comida está buenísima. Es el mejor, de lejos."),
    g("s03", "The best of all."),
    { id: "p01", kind: "prompt", cue: "The best thing of all is the people.", answers: ["Lo mejor de todo es la gente"], think: 4 },
    { id: "p02", kind: "prompt", cue: "The most important thing is to start.", answers: ["Lo más importante es empezar"], think: 4 },
    { id: "p03", kind: "prompt", cue: "It's the prettiest place in the world.", answers: ["Es el sitio más bonito del mundo", "Es el lugar más bonito del mundo"], think: 5, watch: [{ said: "en el mundo", tag: "mejores", fix: "In the world: del mundo." }] },
    g("s04", "Really, really, and by far."),
    { id: "p04", kind: "prompt", cue: "The food is really, really good.", answers: ["La comida está buenísima"], think: 3 },
    { id: "p05", kind: "prompt", cue: "It's ridiculously expensive.", answers: ["Es carísimo", "Está carísimo"], think: 2 },
    { id: "p06", kind: "prompt", cue: "It's the best, by far.", answers: ["Es el mejor, de lejos", "Es la mejor, de lejos"], think: 3 },
    g("s05", "Curveball: your friend disagrees. ¿El mejor? Pues a mí no me gustó nada."),
    { id: "p07", kind: "prompt", cue: "Seriously? For me it's the best restaurant in the city.", answers: ["¿En serio? Para mí es el mejor restaurante de la ciudad"], think: 6 },
    g("s06", "Two tones: a friend, then a review."),
    { id: "p08", kind: "prompt", cue: "To a friend: it was the worst film in the world!", answers: ["¡Fue la peor película del mundo!", "Era la peor película del mundo"], think: 4 },
    { id: "p09", kind: "prompt", cue: "In a review: the most surprising thing was the service.", tip: "Surprising: sorprendente.", answers: ["Lo más sorprendente fue el servicio"], think: 5 },
    g("s07", "Turn it up. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Level up of the pairs hacks (esh5, esh21, esh28): the B1 pairs that still trip people up. */
export const TIP_LV_PAIRS: EsLesson = {
  id: "esh59",
  module: 0,
  title: "Level up the pairs: quedar or quedarse, llevar or traer, pedir or preguntar, saber or conocer",
  goal: "Sort out the four pairs that still catch people at B1: meet up or stay, bring or take, ask for or ask, know a fact or know a person.",
  trains: "quedar / quedarse, llevar / traer, pedir / preguntar, saber / conocer",
  minutes: 7,
  tags: ["intermediate", "hints-and-tips", "level-up", "pairs", "b1-b2"],
  card: {
    title: "Four pairs, sorted",
    lead: "The pairs hacks gave you tiempo / vez, tomar / llevar, buscar / encontrar. These are the B1 ones.",
    rows: [
      { say: "Quedar · quedarse", means: "Meet up · stay", lit: "to-arrange · to-stay-oneself", then: "quedamos a las 8 · me quedo en casa" },
      { say: "Traer · llevar", means: "Bring (here) · take (there)", lit: "to-bring · to-carry", then: "tráelo aquí · llévalo allí" },
      { say: "Pedir · preguntar", means: "Ask for something · ask a question", lit: "to-request · to-question", then: "pedir la cuenta · preguntar la hora" },
      { say: "Saber · conocer", means: "Know a fact, or how to · know a person or place", lit: "to-know · to-be-familiar", then: "sé nadar · conozco a Ana" },
    ],
    rules: [
      "Quedar con alguien = meet up with someone; quedarse = stay (at home, behind, the night).",
      "Traer comes towards you, llevar goes away from you: ¿me traes agua? · te llevo a casa.",
      "Pedir is for things (pedir un favor); preguntar is for information (preguntar dónde está).",
    ],
  },
  segments: [
    g("s01", "The pairs hacks sorted out tiempo and vez, tomar and llevar. Here are the four pairs that still catch people at B1."),
    es("s02", "Quedamos a las ocho, pero yo me quedo hasta tarde. ¿Me traes agua? Te llevo a casa. Pide la cuenta y pregunta la hora. Sé nadar y conozco a Ana."),
    g("s03", "Meet up, or stay."),
    { id: "p01", kind: "prompt", cue: "Shall we meet at eight?", answers: ["¿Quedamos a las ocho?"], think: 3 },
    { id: "p02", kind: "prompt", cue: "I'm staying at home tonight.", answers: ["Me quedo en casa esta noche", "Esta noche me quedo en casa"], think: 4, watch: [{ said: "quedo en casa", tag: "pair", fix: "Stay is quedarse: me quedo en casa." }] },
    g("s04", "Bring, or take."),
    { id: "p03", kind: "prompt", cue: "Can you bring me some water?", answers: ["¿Me traes agua?", "¿Me puedes traer agua?"], think: 3 },
    { id: "p04", kind: "prompt", cue: "I'll take you home.", answers: ["Te llevo a casa"], think: 3, watch: [{ said: "te traigo a casa", tag: "pair", fix: "Away from here: te llevo a casa." }] },
    g("s05", "Ask for, or ask; know, or know."),
    { id: "p05", kind: "prompt", cue: "Ask for the bill, and ask what time it is.", answers: ["Pide la cuenta y pregunta qué hora es", "Pide la cuenta y pregunta la hora"], think: 5 },
    { id: "p06", kind: "prompt", cue: "I know how to swim, and I know Ana.", answers: ["Sé nadar y conozco a Ana"], think: 4, watch: [{ said: "sé a ana", tag: "pair", fix: "A person: conozco a Ana." }] },
    g("s06", "Curveball: your friend changes the plan. Mejor quedamos en mi casa, ¿no?"),
    { id: "p07", kind: "prompt", cue: "Perfect, I'll bring dessert.", answers: ["Perfecto, yo llevo el postre", "Perfecto, llevo el postre"], think: 4 },
    g("s07", "Two tones: a friend, then a stranger."),
    { id: "p08", kind: "prompt", cue: "To a friend: do you know Marta? She's lovely.", answers: ["¿Conoces a Marta? Es un encanto", "¿Conoces a Marta? Es muy maja"], think: 4 },
    { id: "p09", kind: "prompt", cue: "To a stranger: sorry, could I ask you something?", answers: ["Perdone, ¿le puedo preguntar una cosa?", "Perdona, ¿te puedo preguntar algo?"], think: 4 },
    g("s08", "Four pairs, sorted. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Level up of es / está, bueno / bien, he sido / he estado (esh11, esh12, esh14): the words that change meaning. */
export const TIP_LV_ESTA: EsLesson = {
  id: "esh60",
  module: 0,
  title: "Level up es and está: words that change meaning (es listo / está listo, es rico / está rico)",
  goal: "Learn the describing words whose meaning flips between es and está, so you never call someone boring when they're bored.",
  trains: "listo, aburrido, rico, malo, abierto, cansado, with es and está",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "level-up", "ser-estar", "b1-b2"],
  card: {
    title: "Same word, two meanings",
    lead: "The 'you are' hacks gave you eres for who and estás for how. With some words, picking the wrong one changes the meaning.",
    rows: [
      { say: "Es listo · está listo", means: "He's clever · he's ready", lit: "is clever · is-now ready", then: "¿estás listo? ¡vámonos!" },
      { say: "Es aburrido · está aburrido", means: "He's boring · he's bored", lit: "is boring · is-now bored", then: "the classic mix-up" },
      { say: "Es rico · está rico", means: "He's rich · it's tasty", lit: "is rich · is-now tasty", then: "¡qué rico está esto!" },
      { say: "Es malo · está malo", means: "He's bad / nasty · he's ill", lit: "is bad · is-now ill", then: "hoy no viene, está malo" },
    ],
    rules: [
      "Es = what someone or something is like; está = how they are right now.",
      "¿Estás aburrido? asks if they're bored. ¿Eres aburrido? asks if they're boring.",
      "Food you're eating está rica (tastes good); a person who has money es rico.",
    ],
  },
  segments: [
    g("s01", "You know eres for who someone is and estás for how they are. With some words, the wrong one changes the meaning completely."),
    es("s02", "Pablo es muy listo, pero nunca está listo a tiempo. La película es aburrida, por eso estoy aburrido. ¡Qué rico está esto!"),
    g("s03", "Clever, or ready."),
    { id: "p01", kind: "prompt", cue: "Are you ready? Let's go!", answers: ["¿Estás listo? ¡Vámonos!", "¿Estás lista? ¡Vámonos!"], think: 3 },
    { id: "p02", kind: "prompt", cue: "My sister is very clever.", answers: ["Mi hermana es muy lista"], think: 3 },
    g("s04", "Boring, or bored."),
    { id: "p03", kind: "prompt", cue: "I'm bored.", answers: ["Estoy aburrido", "Estoy aburrida"], think: 2, watch: [{ said: "soy aburrido", tag: "ser-estar", fix: "Soy aburrido = I'm boring! Bored: estoy aburrido." }] },
    { id: "p04", kind: "prompt", cue: "The film is boring.", answers: ["La película es aburrida"], think: 3 },
    g("s05", "Rich or tasty, nasty or ill."),
    { id: "p05", kind: "prompt", cue: "This is delicious!", answers: ["¡Qué rico está esto!", "¡Esto está riquísimo!", "Esto está muy rico"], think: 3 },
    { id: "p06", kind: "prompt", cue: "He isn't coming today, he's ill.", answers: ["Hoy no viene, está malo", "Hoy no viene porque está malo"], think: 4 },
    g("s06", "Curveball: your friend teases you. ¿Por qué pones esa cara? ¿Eres aburrido o qué?"),
    { id: "p07", kind: "prompt", cue: "I'm not boring, I'm tired!", answers: ["¡No soy aburrido, estoy cansado!", "No soy aburrida, estoy cansada"], think: 5 },
    g("s07", "Two tones: a friend, then a host."),
    { id: "p08", kind: "prompt", cue: "To a friend: are you ready yet?", answers: ["¿Estás listo ya?", "¿Ya estás lista?"], think: 3 },
    { id: "p09", kind: "prompt", cue: "To your host: everything is delicious, thank you.", answers: ["Está todo riquísimo, gracias", "Está todo muy rico, muchas gracias"], think: 4 },
    g("s08", "Same word, two meanings. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Level up of esh25 (debería haber / podría haber): if I'd known, I would have. */
export const TIP_LV_IF: EsLesson = {
  id: "esh61",
  module: 0,
  title: "Level up regrets: si lo hubiera sabido…, habría…, ojalá hubiera…",
  goal: "Talk about what would have happened: if I'd known, I'd have…, and wishing it had gone differently.",
  trains: "si lo hubiera sabido, no habría…, ojalá hubiera…, si hubieras venido",
  minutes: 6,
  tags: ["intermediate", "hints-and-tips", "level-up", "regrets", "b1-b2"],
  card: {
    title: "If only",
    lead: "Hack 25 gave you debería haber and podría haber. Now the whole 'if' sentence.",
    rows: [
      { say: "Si lo hubiera sabido…", means: "If I'd known…", lit: "if it I-had known…", then: "the 'if' half" },
      { say: "…no habría venido", means: "…I wouldn't have come", lit: "…not I-would-have come", then: "the 'then' half" },
      { say: "Ojalá hubiera…", means: "I wish I had…", lit: "God-willing I-had…", then: "ojalá hubiera ido" },
      { say: "Si hubieras venido…", means: "If you'd come…", lit: "if you-had come…", then: "te habría encantado" },
    ],
    rules: [
      "Two halves: si + hubiera + -ado, then habría + -ado. Si lo hubiera sabido, no habría venido.",
      "Ojalá hubiera + -ado = I wish I had: ojalá hubiera estudiado más.",
      "In fast speech, many people say habría in both halves. Learn hubiera for the 'if' half: it always sounds right.",
    ],
  },
  segments: [
    g("s01", "Hack 25 gave you should have and could have. Now the whole sentence: if I'd known, I would have."),
    es("s02", "Si lo hubiera sabido, no habría venido. Ojalá hubiera ido. Si hubieras venido, te habría encantado."),
    g("s03", "If I'd known."),
    { id: "p01", kind: "prompt", cue: "If I'd known, I wouldn't have come.", answers: ["Si lo hubiera sabido, no habría venido"], think: 6, watch: [{ said: "si lo habría sabido", tag: "would", fix: "The 'if' half: si lo hubiera sabido." }] },
    { id: "p02", kind: "prompt", cue: "If I'd left earlier, I'd have caught the train.", tip: "Caught: cogido.", answers: ["Si hubiera salido antes, habría cogido el tren"], think: 7 },
    g("s04", "If you'd…"),
    { id: "p03", kind: "prompt", cue: "If you'd come, you'd have loved it.", answers: ["Si hubieras venido, te habría encantado"], think: 6 },
    g("s05", "I wish."),
    { id: "p04", kind: "prompt", cue: "I wish I'd gone.", answers: ["Ojalá hubiera ido"], think: 3 },
    { id: "p05", kind: "prompt", cue: "I wish I'd studied more.", answers: ["Ojalá hubiera estudiado más"], think: 4 },
    g("s06", "Curveball: your friend says it wasn't so great. Tampoco te perdiste mucho, eh."),
    { id: "p06", kind: "prompt", cue: "Well, if I'd been there, I'd have had fun anyway.", tip: "Anyway: igualmente.", answers: ["Bueno, si hubiera estado allí, me lo habría pasado bien igualmente", "Si hubiera estado, me lo habría pasado bien igualmente"], think: 7 },
    g("s07", "Two tones: a friend, then work."),
    { id: "p07", kind: "prompt", cue: "To a friend: if you'd told me, I'd have helped you!", answers: ["¡Si me lo hubieras dicho, te habría ayudado!", "Si me lo hubieras dicho, te habría ayudado"], think: 6 },
    { id: "p08", kind: "prompt", cue: "At work: if we'd had more time, we'd have finished it.", answers: ["Si hubiéramos tenido más tiempo, lo habríamos terminado"], think: 7 },
    g("s08", "If only. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Level up of the rules hacks (esh9, esh22, esh23, esh18): five B1 rules nobody tells you. */
export const TIP_LV_RULES: EsLesson = {
  id: "esh62",
  module: 0,
  title: "5 B1 rules your teacher hasn't taught you: cuando llegue, suelo, vuelvo a, al llegar, ojalá",
  goal: "Five small rules that make B1 Spanish sound natural: when you arrive, I usually, again, on arriving, and I hope.",
  trains: "cuando llegue, cuando puedas, suelo + doing word, volver a + doing word, al + doing word, ojalá",
  minutes: 7,
  tags: ["intermediate", "hints-and-tips", "level-up", "rules", "b1-b2"],
  card: {
    title: "Five B1 rules",
    lead: "The rules hacks gave you hace, llevo, al and more. Here are five for B1.",
    rows: [
      { say: "Cuando llegue · cuando puedas", means: "When I arrive · when you can", lit: "when I-arrive (soon) · when you-can (soon)", then: "talking about later: the ending changes" },
      { say: "Suelo + doing word", means: "I usually…", lit: "I-am-used-to…", then: "suelo cenar tarde" },
      { say: "Vuelvo a + doing word", means: "I… again", lit: "I-return to…", then: "vuelvo a llamarte luego" },
      { say: "Al + doing word · ojalá", means: "On …-ing / when · I hope", lit: "at-the arrive · God-willing", then: "al llegar, llámame · ¡ojalá!" },
    ],
    rules: [
      "Cuando about later changes the ending: cuando llegue (not cuando llego), cuando puedas.",
      "Suelo + the doing word as in the dictionary = I usually: suelo ir andando.",
      "Al + the doing word = when / as soon as: al llegar, al salir.",
    ],
  },
  segments: [
    g("s01", "The rules hacks gave you hace, llevo and al. Here are five more rules that make B1 Spanish sound natural."),
    es("s02", "Cuando llegue, te llamo. Suelo cenar tarde. Vuelvo a llamarte luego. Al salir, cierra la puerta. ¡Ojalá haga sol!"),
    g("s03", "Rule 1: when, about later."),
    { id: "p01", kind: "prompt", cue: "When I arrive, I'll call you.", answers: ["Cuando llegue, te llamo", "Cuando llegue te llamaré"], think: 4, watch: [{ said: "cuando llego", tag: "when", fix: "About later: cuando llegue." }] },
    { id: "p02", kind: "prompt", cue: "Call me when you can.", answers: ["Llámame cuando puedas"], think: 3 },
    g("s04", "Rules 2 and 3: usually, and again."),
    { id: "p03", kind: "prompt", cue: "I usually have dinner late.", answers: ["Suelo cenar tarde"], think: 3 },
    { id: "p04", kind: "prompt", cue: "I'll call you again later.", answers: ["Vuelvo a llamarte luego", "Te vuelvo a llamar luego"], think: 4 },
    g("s05", "Rules 4 and 5: on …-ing, and I hope."),
    { id: "p05", kind: "prompt", cue: "When you leave, close the door.", answers: ["Al salir, cierra la puerta"], think: 4 },
    { id: "p06", kind: "prompt", cue: "I hope it's sunny!", answers: ["¡Ojalá haga sol!", "Ojalá haga sol"], think: 3 },
    g("s06", "Curveball: your friend asks when you'll be home. ¿A qué hora llegas?"),
    { id: "p07", kind: "prompt", cue: "I don't know, I'll message you when I get out.", answers: ["No sé, te escribo cuando salga", "No lo sé, te mando un mensaje cuando salga"], think: 5 },
    g("s07", "Two tones: a friend, then a colleague."),
    { id: "p08", kind: "prompt", cue: "To a friend: I hope you get the job!", answers: ["¡Ojalá te den el trabajo!", "Ojalá consigas el trabajo"], think: 4 },
    { id: "p09", kind: "prompt", cue: "To a colleague: I'll send it to you when I've finished.", answers: ["Te lo mando cuando termine", "Te lo envío cuando acabe"], think: 5 },
    g("s08", "Five B1 rules. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

/** Level up of esh30 (se for 'one'): what people say, what you can tell, how long it takes. */
export const TIP_LV_SEDICE: EsLesson = {
  id: "esh63",
  module: 0,
  title: "Level up se for people in general: se dice que, se nota que, se tarda, ¿cómo se dice…?",
  goal: "Talk about what people say, what you can tell, and how long things take, without saying who.",
  trains: "se dice que, se nota que, se tarda, ¿cómo se dice…?, se vende, no se sabe",
  minutes: 5,
  tags: ["intermediate", "hints-and-tips", "level-up", "se", "b1-b2"],
  card: {
    title: "No one in particular",
    lead: "Hack 30 gave you se puede. The same se talks about everyone and no one.",
    rows: [
      { say: "Se dice que…", means: "They say that… / people say…", lit: "itself says that…", then: "se dice que va a nevar" },
      { say: "Se nota que…", means: "You can tell that…", lit: "itself notices that…", then: "se nota que estás cansado" },
      { say: "Se tarda…", means: "It takes… (time)", lit: "itself delays…", then: "se tarda una hora en tren" },
      { say: "¿Cómo se dice…? · no se sabe", means: "How do you say…? · nobody knows", lit: "how itself says…? · not itself knows", then: "¿cómo se dice 'jumper'?" },
    ],
    rules: [
      "Se + the doing word = people in general: se dice, se come bien aquí.",
      "Se tarda + time + en = how long it takes: se tarda media hora en llegar.",
      "Se nota is great for kindness and teasing: se nota que te gusta.",
    ],
  },
  segments: [
    g("s01", "Hack 30 gave you se puede. The same little se lets you talk about people in general: what they say, what you can tell, how long it takes."),
    es("s02", "Se dice que va a nevar. Se nota que estás cansado. Se tarda una hora en tren. ¿Cómo se dice 'jumper' en español?"),
    g("s03", "What people say, what you can tell."),
    { id: "p01", kind: "prompt", cue: "They say it's going to snow.", answers: ["Se dice que va a nevar", "Dicen que va a nevar"], think: 4 },
    { id: "p02", kind: "prompt", cue: "You can tell you're tired.", answers: ["Se nota que estás cansado", "Se nota que estás cansada"], think: 4 },
    g("s04", "How long it takes."),
    { id: "p03", kind: "prompt", cue: "It takes an hour by train.", answers: ["Se tarda una hora en tren"], think: 4 },
    { id: "p04", kind: "prompt", cue: "How long does it take to get there?", answers: ["¿Cuánto se tarda en llegar?"], think: 4 },
    g("s05", "Asking and not knowing."),
    { id: "p05", kind: "prompt", cue: "How do you say 'jumper' in Spanish?", answers: ["¿Cómo se dice 'jumper' en español?", "¿Cómo se dice jumper en español?"], think: 4 },
    { id: "p06", kind: "prompt", cue: "Nobody knows yet.", answers: ["Todavía no se sabe", "No se sabe todavía", "Aún no se sabe"], think: 3 },
    g("s06", "Curveball: your friend asks about the new restaurant. ¿Qué tal el sitio nuevo?"),
    { id: "p07", kind: "prompt", cue: "They say you eat really well there.", answers: ["Dicen que se come muy bien", "Se dice que se come muy bien"], think: 5 },
    g("s07", "Two tones: teasing a friend, then politely."),
    { id: "p08", kind: "prompt", cue: "Teasing a friend: you can tell you like her!", answers: ["¡Se nota que te gusta!", "Se nota que te gusta"], think: 3 },
    { id: "p09", kind: "prompt", cue: "Politely: excuse me, how do you say this in Spanish?", answers: ["Perdone, ¿cómo se dice esto en español?", "Perdona, ¿cómo se dice esto en español?"], think: 4 },
    g("s08", "No one in particular. And if you want to keep levelling up your Spanish fast, jump into the next tip!"),
  ],
};

export const ES_TIPS: EsLesson[] = [TIP_PAST, TIP_HABER, TIP_STEER, TIP_BEST, TIP_PAIRS, TIP_PARA, TIP_COMMANDS, TIP_COSA, TIP_FIVE, TIP_QUE, TIP_BEEN, TIP_GOOD, TIP_YOU, TIP_YOUARE, TIP_SELF, TIP_ASK, TIP_FOR, TIP_AL, TIP_OPINION, TIP_IT, TIP_PAIRS5, TIP_CRASH, TIP_FIVE2, TIP_WAS, TIP_SHOULD, TIP_ING3, TIP_STORY, TIP_TRY, TIP_COMBO, TIP_SE, TIP_ORDER, TIP_TEN, TIP_GET, TIP_FILLERS, TIP_FIX, TIP_TRACK, TIP_PLANS, TIP_FAVOURS, TIP_RESCUE, TIP_ROOM, TIP_ADMIN, TIP_PHONE, TIP_FLOW, TIP_CASE, TIP_HOOK, TIP_LV_PAST, TIP_LV_HABER, TIP_LV_PARA, TIP_LV_CMD, TIP_LV_QUE, TIP_LV_SE, TIP_LV_LOLE, TIP_LV_FOUR, TIP_LV_OPINION, TIP_LV_ASK, TIP_LV_ORDER, TIP_LV_REACT, TIP_LV_BEST, TIP_LV_PAIRS, TIP_LV_ESTA, TIP_LV_IF, TIP_LV_RULES, TIP_LV_SEDICE, ...ES_TIPS_MORE];

/** The hints & tips, grouped into chapters for the list (the owner's review, 17 Dec: a learning map, not a wall). */
export const ES_TIP_CHAPTERS: { title: string; tag: string; icon: string; color: string; ids: string[] }[] = [
  { title: "Level up: the basics at B1–B2", tag: "Level up", icon: "🚀", color: "#22d3ee", ids: ["esh46", "esh47", "esh48", "esh49", "esh50", "esh51", "esh52", "esh53", "esh54", "esh55", "esh56", "esh57", "esh58", "esh59", "esh60", "esh61", "esh62", "esh63"] },
  { title: "Doing words and time", tag: "Verbs", icon: "⏱️", color: "#14b8a6", ids: ["esh1", "esh7", "esh9", "esh11", "esh14", "esh15", "esh22", "esh23", "esh24", "esh25", "esh27", "esh29", "esh32"] },
  { title: "The small words that matter", tag: "Key words", icon: "🔑", color: "#f59e0b", ids: ["esh2", "esh4", "esh6", "esh10", "esh12", "esh13", "esh17", "esh18", "esh20", "esh30"] },
  { title: "Word pairs not to confuse", tag: "Word pairs", icon: "🧩", color: "#8b7bff", ids: ["esh5", "esh21", "esh28"] },
  { title: "Everyday verbs and feelings", tag: "Verbs+", icon: "🎨", color: "#f472b6", ids: ["esh64", "esh65", "esh66", "esh67", "esh68", "esh69"] },
  { title: "Conversation", tag: "Speaking", icon: "💬", color: "#38bdf8", ids: ["esh3", "esh8", "esh16", "esh19", "esh26", "esh31", "esh33", "esh34", "esh35", "esh36", "esh37", "esh38", "esh39", "esh40", "esh41", "esh42", "esh43", "esh44", "esh45"] },
];

/** B1–B2 pocket cheat sheets (17 Dec): the steps of the intermediate path. */
const RECAPS: Record<string, import("@/lib/types").Recap> = {
  esh34: { formula: "Es que + your reason: es que no tengo tiempo.", natural: "Fast speech: a ver sounds like one word, «aver»; o sea runs into «osea».", ojo: "One filler per sentence. Bueno, pues, o sea all at once sounds nervous, not fluent." },
  esh35: { formula: "Perdona, creo que hay un error + what's wrong + ¿me lo podrías cambiar?", natural: "Fast speech: ¿me lo podrías…? runs together: «melopodrías».", ojo: "Lo que pedí, what I ordered: keep the little lo." },
  esh26: { formula: "Primero… después… al final: three beats for any story.", natural: "Fast speech: me dijo que blends into «medijoque».", ojo: "I told him is le dije. Le dijo means he told him." },
  esh36: { formula: "¿Te refieres a…? · o sea, ¿lo que quieres decir es que…?", natural: "Fast speech: a lo que iba runs into «alokiba».", ojo: "A + el = al: ¿te refieres al sábado?, never a el." },
  esh37: { formula: "Me ha surgido algo + ¿lo dejamos para…?", natural: "Fast speech: yo que tú runs into «yoketú».", ojo: "Yo que tú + the -ía word: iría, llamaría. Never yo que tú voy." },
  esh38: { formula: "¿Te importaría + doing word? · me vendría mejor…", natural: "Fast speech: ¿te importaría…? runs into «teimportaría»; ¿me haces un favor? is the everyday one.", ojo: "Say no warmly: lo siento + a reason + another option. A flat no sounds rude." },
  esh39: { formula: "Es una especie de… · sirve para… · es el sitio donde…", natural: "Fast speech: no me sale runs into «nomesale»; es una especie de, «esunaespeciede».", ojo: "Don't switch to English: describe it. When they guess wrong: no exactamente, es más bien…" },
  esh40: { formula: "Ya veremos = probably not · tú sabrás = I'd think twice", natural: "Tone does the work: a long «bueeeno» and a shrug say more than the words.", ojo: "Don't take ya veremos as a yes, or tú sabrás as approval: answer the feeling." },
  esh41: { formula: "Le llamo porque… · necesito que alguien venga hoy · ¿con quién tengo que hablar?", natural: "Fast speech: ¿con quién tengo que hablar? runs into «conkién tengo kablar».", ojo: "Eso no me toca a mí isn't a dead end: ask who it is, calmly, and get it in writing." },
  esh42: { formula: "Le llamo para… · ¿me lo puede repetir? · entonces, + the key detail", natural: "Fast speech: ¿dígame? is how offices answer; ¿de parte de quién? runs into «departedekién».", ojo: "Numbers come fast on the phone: ask for a repeat, and say the time back before you hang up." },
  esh43: { formula: "¿Y tú? · perdón que me meta · cambiando de tema · bueno, os dejo, que…", natural: "Fast speech: perdón que me meta runs into «perdónkememeta»; os dejo, «osdejo».", ojo: "Don't wait for total silence to join in, and don't just walk off: os dejo + a reason." },
  esh44: { formula: "Lo que quiero es… · lo justo sería… · si no es posible, al menos…", natural: "Fast speech: lo que quiero es runs into «lokiero es».", ojo: "Say the outcome first. The backstory comes later, if they ask." },
  esh45: { formula: "No te lo vas a creer · resulta que… · total, que… · al final…", natural: "Fast speech: no te lo vas a creer runs into «notelovasacreer».", ojo: "Hook first. Twenty seconds of background and they've stopped listening." },
  esh46: { formula: "Estaba + -ando cuando… · ya había… · al final…", natural: "Fast speech: estaba runs into «staba»: «staba cocinando cuando llamaste».", ojo: "Further back is ya había: cuando llegué, ya había salido. Not ya ha salido." },
  esh47: { formula: "Había (the scene) · hubo (one event) · tiene que haber · puede que haya", natural: "Fast speech: puede que haya runs into «puekeaya».", ojo: "After puede que: haya, not hay." },
  esh48: { formula: "Por si acaso · por lo menos · por fin · para el lunes · por eso · para nada", natural: "Fast speech: por si acaso runs into «porsiacaso».", ojo: "A deadline is para: para el lunes (by Monday)." },
  esh49: { formula: "No te preocupes · no te vayas · no lo toques · déjame… · ¿me pasas…?", natural: "Fast speech: no te preocupes runs into «notepreocupes».", ojo: "With no in front, the ending changes: vete → no te vayas." },
  esh50: { formula: "Lo que… · el que… · ¡que te mejores! · más… que…", natural: "Fast speech: lo que runs into «loke».", ojo: "'What' in the middle of a sentence is lo que, never qué alone: no sé lo que quiero." },
  esh51: { formula: "Se me ha olvidado · se me ha caído · se me ha roto · se te ha caído", natural: "Fast speech: se me ha runs into «semea».", ojo: "Two or more things: se me han caído las llaves." },
  esh52: { formula: "Te lo mando · se lo digo · dámelo · ¿me lo puedes…?", natural: "Fast speech: te lo mando runs into «telomando».", ojo: "Le and lo never meet: se lo digo, never le lo digo." },
  esh53: { formula: "Llevo + time + -ando · estoy a punto de · acababa de · iba a…, pero al final", natural: "Fast speech: estoy a punto de runs into «stoyapuntode».", ojo: "How long: llevo dos años viviendo aquí." },
  esh54: { formula: "Tienes razón en parte, pero… · no estoy nada de acuerdo · depende de cómo lo mires", natural: "Fast speech: depende de cómo lo mires runs into «depende-de-cómo-lo-mires», one breath.", ojo: "Estar, not ser: no estoy de acuerdo." },
  esh55: { formula: "¿Sabes si…? · ¿te importa si…? · …, ¿verdad? · me gustaría saber si…", natural: "Fast speech: ¿te importa si…? runs into «teimportasi».", ojo: "Inside ¿sabes…?, dónde and qué keep their accents: ¿sabes dónde está?" },
  esh56: { formula: "¿Qué me recomienda? · ¿me lo pone sin…? · ¿lleva…? · ¿nos trae…, cuando pueda?", natural: "Fast speech: ¿me lo pone? runs into «melopone».", ojo: "Allergies: say it before you order: soy alérgico a…" },
  esh57: { formula: "¡Qué va! · ¡menos mal! · ¡anda ya! · ¡qué fuerte! · ¡ojo! · tú mismo", natural: "Fast speech: ¡menos mal que…! runs into «menosmalke».", ojo: "¡Qué va! is a friendly no, not 'what goes'." },
  esh58: { formula: "Lo mejor de todo · lo más… es · el más… del mundo · -ísimo · de lejos", natural: "Fast speech: lo mejor de todo runs into «lomejordetodo».", ojo: "In the world: del mundo, not en el mundo." },
  esh59: { formula: "Quedar / quedarse · traer / llevar · pedir / preguntar · saber / conocer", natural: "Fast speech: ¿quedamos? is the everyday way to suggest meeting.", ojo: "A person you know: conozco a Ana (with a). A fact: sé que…" },
  esh60: { formula: "Es listo / está listo · es aburrido / está aburrido · es rico / está rico · es malo / está malo", natural: "Fast speech: ¡qué rico está! is what you say at every Spanish table.", ojo: "Soy aburrido = I'm boring. Bored: estoy aburrido." },
  esh61: { formula: "Si lo hubiera sabido, no habría… · ojalá hubiera… · si hubieras…", natural: "Fast speech: si lo hubiera sabido runs into «silohubierasabido».", ojo: "The 'if' half takes hubiera, never habría." },
  esh62: { formula: "Cuando llegue · suelo… · vuelvo a… · al salir · ojalá", natural: "Fast speech: cuando llegue te llamo runs into «cuandollegue-tellamo».", ojo: "About later: cuando llegue, not cuando llego." },
  esh64: { formula: "Me apetece… · ¿te apetece…? · tengo ganas de… · me da pereza…", natural: "Fast speech: ¿te apetece? runs into «teapetece».", ojo: "More than one thing: me apetecen unas patatas." },
  esh65: { formula: "Ya · todavía (aún) · ya no · todavía no (aún no)", natural: "Fast speech: todavía no runs into «todavíano».", ojo: "Not yet is todavía no, never ya no." },
  esh66: { formula: "Echar de menos · echar una mano · echar un vistazo · echar la culpa", natural: "Fast speech: te echo de menos runs into «teechodemenos».", ojo: "Missing a person takes a: echo de menos a mi madre." },
  esh67: { formula: "Hace frío / calor / sol · hace + time · hace falta", natural: "Fast speech: hace falta runs into «hacefalta».", ojo: "Weather is hace, never es: hace frío." },
  esh68: { formula: "Me pongo + feeling · me quedé + state · se hace tarde", natural: "Fast speech: me quedé dormido runs into «mekedédormío».", ojo: "Woman: me quedé dormida, me pongo nerviosa." },
  esh69: { formula: "Me da igual · me da miedo · me da pena · ¡date prisa!", natural: "Fast speech: me da igual runs into «medaigual».", ojo: "More than one thing: me dan miedo los perros." },
  esh63: { formula: "Se dice que · se nota que · se tarda · ¿cómo se dice…? · no se sabe", natural: "Fast speech: ¿cómo se dice? runs into «comosedice».", ojo: "How long it takes: se tarda + time + en: se tarda una hora en llegar." },
  esh19: { formula: "(No) estoy de acuerdo + para mí / pienso que / en mi opinión.", natural: "Soften it: depende, or por un lado… por otro lado.", ojo: "Estoy de acuerdo, never soy de acuerdo." },
};
for (const l of ES_TIPS) if (RECAPS[l.id]) l.recap = RECAPS[l.id];
