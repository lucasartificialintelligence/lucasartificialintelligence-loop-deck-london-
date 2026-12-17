import type { EsLesson, EsSegment } from "@/lib/spanish";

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
  tags: ["beginner", "hints-and-tips", "haber", "1-minute-hack", "high-frequency"],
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
  tags: ["beginner", "hints-and-tips", "speaking-hack", "conversation-steering", "connectors"],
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
  tags: ["beginner", "hints-and-tips", "mejor", "peor", "articles", "1-minute-hack"],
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
    g("s09", "That's the mirror: el, la or lo, with mejor or peor. Six phrases from one idea."),
  ],
};

export const ES_TIPS: EsLesson[] = [TIP_PAST, TIP_HABER, TIP_STEER, TIP_BEST];
