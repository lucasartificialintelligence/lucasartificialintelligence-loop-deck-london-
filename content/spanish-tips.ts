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

export const ES_TIPS: EsLesson[] = [TIP_PAST, TIP_HABER];
