import type { Lesson, PeelSegment, PromptSegment, RhythmSegment } from "@/lib/types";

/**
 * Five-minute ear labs, all in the same five stages:
 *   1. raw street hit (no text)  2. anchor hunt and the fused pieces revealed (peel)  3. groove: the beat
 *   4. speak and snap back (prompts with the model)  5. one thing to listen for today
 * Plus three special labs: spot the trap (minimal pairs), buying time out loud, and what they said vs what they meant.
 */

function fiveMin(o: { id: string; title: string; titleEs: string; goalEs: string; intro: string; peel: Omit<PeelSegment, "id" | "kind">; rhythm: Omit<RhythmSegment, "id" | "kind">; prompts: Omit<PromptSegment, "id" | "kind">[]; cue: string }): Lesson {
  return {
    id: o.id,
    module: 0,
    track: "lab",
    title: o.title,
    titleEs: o.titleEs,
    goalEs: o.goalEs,
    minutes: 5,
    segments: [
      { id: "s01", kind: "say", voice: "guide", lang: "es", text: `Laboratorio de cinco minutos. Auriculares puestos, cero apuntes. ${o.intro} No intentes traducir cada palabra: caza la idea.` },
      { id: "e01", kind: "peel", ...o.peel },
      { id: "r01", kind: "rhythm", ...o.rhythm },
      ...o.prompts.map((p, i): PromptSegment => ({ id: `p0${i + 1}`, kind: "prompt", ...p })),
      { id: "s02", kind: "say", voice: "guide", lang: "es", text: `Listo. Una sola cosa para hoy: ${o.cue}` },
    ],
  };
}

export const LAB_CUTS = fiveMin({
  id: "lab-cuts",
  title: "Glottal stops and street cuts",
  titleEs: "Cortes de garganta y ritmo de calle",
  goalEs: "Entender cómo Londres corta la «t» en frases rápidas y decirlo con ese mismo ritmo, en cinco minutos.",
  intro: "Primero, una frase real de Londres a velocidad de calle.",
  peel: { fast: "C'n I ge' a tea wi' milk?", full: "Can I get a tea with milk?", slow: "Can I – get a – tea – with milk?", es: "¿Me das un té con leche?", askEs: "¿Qué bebida ha pedido? Dilo.", anchors: ["tea with milk", "tea", "milk"], tags: ["glottal-t", "linking", "schwa"] },
  rhythm: { chunk: "can i GET a TEA with MILK", bpm: 88, tags: ["stress", "glottal-t"] },
  prompts: [
    { es: "¿Me das un té con leche?", answers: [{ text: "Can I get a tea with milk" }, { text: "Can I have a tea with milk" }], think: 3.5, tags: ["glottal-t", "linking"] },
    { es: "¿Me das un café con leche para llevar?", answers: [{ text: "Can I get a latte to take away" }, { text: "Can I get a white coffee to take away" }], think: 4.5, tags: ["glottal-t", "linking"] },
  ],
  cue: "cuando escuches inglés en la calle, en una serie o en un pódcast, fíjate en si la «t» final se corta suave en vez de sonar seca.",
});

export const LAB_REDUCTIONS = fiveMin({
  id: "lab-gonna",
  title: "Wanna, gonna, hafta",
  titleEs: "Wanna, gonna, hafta",
  goalEs: "Oír y decir las tres reducciones que más usa Londres: want to, going to y have to.",
  intro: "Una pregunta muy de Londres, a velocidad real.",
  peel: { fast: "D'you wanna grab somethin' to eat?", full: "Do you want to grab something to eat?", slow: "D'you – wanna – grab – something – to eat?", es: "¿Quieres pillar algo de comer?", askEs: "¿Qué te propone hacer? Di la palabra clave.", anchors: ["eat", "grab", "something to eat"], tags: ["wanna", "linking", "th"] },
  rhythm: { chunk: "i'm GONna HAFta GO", bpm: 90, tags: ["gonna", "stress"] },
  prompts: [
    { es: "¿Quieres comer algo?", answers: [{ text: "Do you want to eat something" }, { text: "Do you wanna grab something to eat", street: true }, { text: "Wanna grab something to eat", street: true }], think: 3.5, tags: ["wanna"] },
    { es: "Voy a tener que irme.", answers: [{ text: "I'm going to have to go" }, { text: "I'm gonna have to go", street: true }], think: 3.5, tags: ["gonna", "silent-h"] },
    { es: "Tengo que trabajar mañana.", answers: [{ text: "I have to work tomorrow" }, { text: "I've got to work tomorrow" }, { text: "I've gotta work tomorrow", street: true }], think: 3.5, tags: ["glottal-t"] },
  ],
  cue: "cuenta cuántos «gonna» y «wanna» oyes en un vídeo o una canción. Te sorprenderá.",
});

export const LAB_H = fiveMin({
  id: "lab-h",
  title: "Silent h and real h",
  titleEs: "La h muda y la h de verdad",
  goalEs: "La h inglesa es solo aire, nunca una jota; y en algunas palabras no suena. Oírla y decirla.",
  intro: "Escucha cómo suena la h en una frase rápida.",
  peel: { fast: "'Ave you 'ad your 'olidays yet?", full: "Have you had your holidays yet?", slow: "Have you – had your – holidays – yet?", es: "¿Ya te has ido de vacaciones?", askEs: "¿De qué te pregunta? Di la palabra clave.", anchors: ["holidays", "holiday"], tags: ["silent-h", "linking"] },
  rhythm: { chunk: "HAVE you HAD your HOLidays", bpm: 84, tags: ["silent-h", "stress"] },
  prompts: [
    { es: "Tengo hambre.", answers: [{ text: "I'm hungry" }], think: 2.5, tags: ["silent-h"], reset: "Antes: pon la mano delante de la boca y empaña un cristal imaginario. Esa es la h: solo aire.", mistake: { said: "I'm jungry", fix: "Sin jota: solo aire. Hungry." } },
    { es: "¿Me ayudas?", answers: [{ text: "Can you help me" }, { text: "Could you help me" }], think: 3, tags: ["silent-h", "linking"] },
    { es: "Una hora, si te soy sincero.", answers: [{ text: "An hour to be honest" }, { text: "One hour to be honest" }], think: 3.5, tags: ["silent-h"] },
  ],
  cue: "fíjate en la h de «hello», «have», «here»: un soplo. Y en «hour» y «honest», ninguna.",
});

export const LAB_L = fiveMin({
  id: "lab-l",
  title: "Dark L and sliding vowels",
  titleEs: "La l oscura y las vocales que se deslizan",
  goalEs: "La l del final con la lengua atrás (feel, milk) y las vocales que se mueven (no, day, my).",
  intro: "Una frase con l oscura y vocales que se deslizan.",
  peel: { fast: "I'll feel a lo' be'er when I'm 'ome.", full: "I'll feel a lot better when I'm home.", slow: "I'll feel – a lot – better – when I'm – home", es: "Me sentiré mucho mejor cuando esté en casa.", askEs: "¿Dónde se sentirá mejor? Di la palabra.", anchors: ["home"], tags: ["dark-l", "diphthong", "glottal-t"] },
  rhythm: { chunk: "i'll FEEL a lot BETter at HOME", bpm: 84, tags: ["dark-l", "stress"] },
  prompts: [
    { es: "Leche, por favor.", answers: [{ text: "Milk please" }, { text: "Some milk please" }], think: 2.5, tags: ["dark-l"], reset: "Antes: deja caer la mandíbula y lleva la lengua hacia atrás, como si fueras a decir «u». Esa es la l de Londres." },
    { es: "Me siento bien.", answers: [{ text: "I feel well" }, { text: "I feel good" }, { text: "I feel fine" }], think: 2.5, tags: ["dark-l", "diphthong"] },
    { es: "No, hoy no.", answers: [{ text: "No not today" }], think: 2.5, tags: ["diphthong", "glottal-t"], reset: "Antes: suelta la mandíbula. «No» no es «no» español: la boca se mueve, nəʊ." },
  ],
  cue: "escucha cómo dicen «no», «go» y «home» en Londres: la vocal se desliza, nunca es una «o» cerrada.",
});

export const LAB_CONTRACTIONS = fiveMin({
  id: "lab-street",
  title: "Fast street contractions",
  titleEs: "Contracciones rápidas de la calle",
  goalEs: "Las frases que en la calle se comprimen tanto que parecen otra cosa: d'you reckon, it's gonna, y'know.",
  intro: "Una pregunta de las de todos los días, a velocidad de calle.",
  peel: { fast: "D'yuh reckon it's gonna rain?", full: "Do you reckon it's going to rain?", slow: "D'yuh – reckon – it's gonna – rain?", es: "¿Crees que va a llover?", askEs: "¿Qué palabra clave has cazado al final?", anchors: ["rain"], clutter: "tube", tags: ["gonna", "linking", "schwa"] },
  rhythm: { chunk: "d'you RECKon it's gonna RAIN", bpm: 88, tags: ["stress", "gonna"] },
  prompts: [
    { es: "¿Crees que va a llover?", answers: [{ text: "Do you think it's going to rain" }, { text: "Do you reckon it's gonna rain", street: true }], think: 3.5, tags: ["gonna", "linking"] },
    { es: "Creo que sí, ya sabes cómo es Londres.", answers: [{ text: "I think so you know what London's like" }, { text: "I reckon so you know what London's like", street: true }], think: 4.5, tags: ["th", "linking"] },
  ],
  cue: "cuando oigas «reckon», piensa «think»: es lo mismo, y en Londres lo oirás a diario.",
});

/** Spot the trap: pairs that sound almost the same. One is played; say which. */
export const LAB_PAIRS: Lesson = {
  id: "lab-pairs",
  module: 0,
  track: "lab",
  title: "Spot the trap",
  titleEs: "Caza la trampa",
  goalEs: "Frases casi iguales que confunden al oído hispano: ship/sheep, live/leave, can/can't. Oyes una; dices cuál.",
  minutes: 6,
  segments: [
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Laboratorio de trampas para el oído. Vas a oír una de dos frases casi iguales. Repite la que oigas: así se afina el oído, por contraste." },
    { id: "m01", kind: "pair", a: { en: "I've got a bit of a cold", es: "estoy un poco resfriado" }, b: { en: "I've got a bit of gold", es: "tengo un poco de oro" }, tags: ["final-consonant", "schwa"] },
    { id: "m02", kind: "pair", a: { en: "Can I get it to take away?", es: "¿me lo pones para llevar?" }, b: { en: "Can I get it today?", es: "¿me lo puedes dar hoy?" }, tags: ["linking", "schwa"] },
    { id: "m03", kind: "pair", a: { en: "I live here", es: "vivo aquí" }, b: { en: "I leave here", es: "me voy de aquí" }, tags: ["diphthong"] },
    { id: "m04", kind: "pair", a: { en: "Look at the ship", es: "mira el barco" }, b: { en: "Look at the sheep", es: "mira la oveja" }, tags: ["diphthong"] },
    { id: "m05", kind: "pair", a: { en: "I can come", es: "puedo venir" }, b: { en: "I can't come", es: "no puedo venir" }, tags: ["stress", "glottal-t"] },
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "Truco para can y can't en Londres: «can» casi desaparece, k'n; «can't» se oye largo y fuerte, kaant." },
    { id: "m06", kind: "pair", a: { en: "It's a bad idea", es: "es mala idea" }, b: { en: "It's a bed idea", es: "es una idea de cama (no tiene sentido)" }, tags: ["diphthong"] },
    { id: "m07", kind: "pair", a: { en: "Thanks a lot", es: "muchas gracias" }, b: { en: "Tanks a lot", es: "un montón de tanques" }, tags: ["th"] },
    { id: "s03", kind: "say", voice: "guide", lang: "es", text: "Repite este laboratorio cuando quieras: te sale una frase distinta cada vez." },
  ],
};

/** Buying time out loud: stallers as first-class moves, so silence never feels awkward. */
export const LAB_STALL: Lesson = {
  id: "lab-stall",
  module: 0,
  track: "lab",
  title: "Buying time out loud",
  titleEs: "Ganar tiempo sin quedarte callado",
  goalEs: "Las frases que usan los londinenses para pensar en voz alta: let me think, hold on, what I mean is, the thing is.",
  minutes: 6,
  segments: [
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "En una conversación real nadie espera cinco segundos callado. Se gana tiempo en voz alta. Hoy aprendes cuatro maneras, y la app no te las cuenta como error." },
    { id: "p01", kind: "prompt", es: "Déjame pensar.", answers: [{ text: "Let me think" }, { text: "Let me see" }], think: 2.5, tags: ["th"] },
    { id: "p02", kind: "prompt", es: "Espera, ¿cómo se dice…?", answers: [{ text: "Hold on how do you say" }, { text: "Hang on how do you say", street: true }], think: 3, tags: ["silent-h"] },
    { id: "p03", kind: "prompt", es: "Lo que quiero decir es…", answers: [{ text: "What I mean is" }], think: 2.5, tags: ["linking"] },
    { id: "p04", kind: "prompt", es: "La cosa es que…", answers: [{ text: "The thing is" }], think: 2.5, tags: ["th"] },
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "Ahora úsalas de verdad. Empieza cada respuesta con una de ellas, y luego contesta." },
    { id: "p05", kind: "prompt", es: "Te preguntan dónde vives. Gana tiempo y contesta: vivo en Brixton.", answers: [{ text: "Let me think I live in Brixton" }, { text: "I live in Brixton" }], think: 4, tags: ["th"] },
    { id: "p06", kind: "prompt", es: "No te sale «fregona». Di: espera, ¿cómo se dice…? lo que usas para limpiar el suelo.", answers: [{ text: "Hold on how do you say the thing you use to clean the floor" }, { text: "Hang on how do you say the thing for cleaning the floor" }], think: 6, tags: ["silent-h", "th"] },
    { id: "p07", kind: "prompt", es: "Explica: la cosa es que trabajo hasta tarde.", answers: [{ text: "The thing is I work late" }, { text: "The thing is I'm working late" }], think: 4, tags: ["th", "linking"] },
    { id: "s03", kind: "say", voice: "guide", lang: "es", text: "Con esto, el silencio ya no te da miedo. Úsalas en London Mate y en las simulaciones." },
  ],
};

/** What they said vs what they meant: British subtext and the tunes that carry it. */
export const LAB_SUBTEXT: Lesson = {
  id: "lab-subtext",
  module: 0,
  track: "lab",
  title: "What they said vs what they meant",
  titleEs: "Lo que dicen y lo que quieren decir",
  goalEs: "Las frases británicas que significan otra cosa, y el tono que lo delata.",
  minutes: 6,
  segments: [
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Decodificador cultural. Oyes una frase británica, piensas qué quiere decir de verdad, y te lo cuento." },
    { id: "t01", kind: "subtext", line: "That's quite interesting.", saidEs: "Es bastante interesante.", meantEs: "No estoy nada de acuerdo.", tune: "fall-rise", tags: ["polite"] },
    { id: "t02", kind: "subtext", line: "With all due respect…", saidEs: "Con todo respeto…", meantEs: "Estás equivocado.", tags: ["polite"] },
    { id: "t03", kind: "subtext", line: "No worries, mate.", saidEs: "Sin problema, tío.", meantEs: "Todo bien, de verdad. (O: deja de pedir perdón.)", tags: ["polite"] },
    { id: "t04", kind: "subtext", line: "Are you sure?", saidEs: "¿Estás seguro?", meantEs: "Por favor, no lo hagas.", tune: "rise", tags: ["polite"] },
    { id: "t05", kind: "subtext", line: "I'll bear that in mind.", saidEs: "Lo tendré en cuenta.", meantEs: "No lo voy a hacer.", tags: ["polite"] },
    { id: "t06", kind: "subtext", line: "Not bad.", saidEs: "No está mal.", meantEs: "Está muy bien.", tune: "fall", tags: ["polite"] },
    { id: "t07", kind: "subtext", line: "We'll see.", saidEs: "Ya veremos.", meantEs: "Probablemente no.", tune: "fall-rise", tags: ["polite"] },
    { id: "t08", kind: "subtext", line: "I might join you later.", saidEs: "Igual me uno luego.", meantEs: "Seguramente no vendré.", tags: ["polite"] },
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "Una cosa para hoy: cuando un británico diga «quite», escucha el tono. Muchas veces significa menos de lo que parece." },
  ],
};

export const LABS_2: Lesson[] = [LAB_CUTS, LAB_REDUCTIONS, LAB_H, LAB_L, LAB_CONTRACTIONS, LAB_PAIRS, LAB_STALL, LAB_SUBTEXT];

/** Shadow and groove: London phrases learned like a groove on an instrument. Listen, speak along, then solo. */
export const LAB_GROOVE: Lesson = {
  id: "lab-groove",
  module: 0,
  track: "lab",
  title: "Shadow and groove",
  titleEs: "Sombra y ritmo",
  goalEs: "Cuatro frases de Londres aprendidas como un ritmo en un instrumento: escuchas con el pulso, hablas a la vez y luego solo.",
  minutes: 7,
  segments: [
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Laboratorio de sombra. El inglés de Londres es un ritmo: las sílabas fuertes caen en el golpe. Como aprender un groove: primero escuchas, luego tocas a la vez, luego solo." },
    { id: "g01", kind: "shadow", chunk: "can i GET a TEA with MILK", bpm: 88, tags: ["glottal-t", "stress"] },
    { id: "g02", kind: "shadow", chunk: "it's NOT WORTH WAITing", bpm: 84, tags: ["glottal-t", "stress"] },
    { id: "g03", kind: "shadow", chunk: "i'm GONna be LATE", bpm: 90, tags: ["gonna", "stress"] },
    { id: "g04", kind: "shadow", chunk: "would you MIND CHECKing", bpm: 84, tags: ["polite", "stress"] },
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "Una cosa para hoy: tararea una frase de una canción en inglés y fíjate en qué sílabas caen en el golpe." },
  ],
};
