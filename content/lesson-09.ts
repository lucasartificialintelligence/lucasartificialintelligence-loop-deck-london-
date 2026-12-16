import type { Lesson } from "@/lib/types";

/**
 * Lesson 9: British understatement. Feedback at work: what Londoners say vs what they mean (subtext segments), and
 * how to answer in the same key: Not bad, Fair enough, I'll bear that in mind, Cheers. The flat tune that means a lot.
 */
export const LESSON_09: Lesson = {
  id: "l09",
  module: 9,
  title: "British understatement",
  titleEs: "La ironía británica",
  goalEs: "Entender lo que un británico quiere decir de verdad cuando habla suave, y contestar igual de suave en el trabajo.",
  minutes: 18,
  segments: [
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Hoy estás en tu primera reunión de trabajo en Londres. Tu jefa te da su opinión. Ojo: en Londres, lo que se dice y lo que se quiere decir no siempre coinciden." },
    { id: "rc1", kind: "recall", count: 2 },
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "En Latinoamérica somos directos y cálidos. Aquí se suaviza todo. No es falsedad: es educación. Vamos a aprender a leerla." },
    { id: "t01", kind: "subtext", line: "That's quite interesting.", saidEs: "Eso es bastante interesante.", meantEs: "No estoy de acuerdo, o no me convence nada.", tune: "fall-rise", tags: ["polite"] },
    { id: "t02", kind: "subtext", line: "With all due respect…", saidEs: "Con todo respeto…", meantEs: "Creo que estás equivocado, y te lo voy a decir.", tags: ["polite"] },
    { id: "t03", kind: "subtext", line: "Not bad at all.", saidEs: "Nada mal.", meantEs: "¡Está muy bien! Es un elogio de verdad.", tune: "fall", tags: ["polite", "glottal-t"] },
    { id: "s03", kind: "say", voice: "guide", lang: "es", text: "¿Ves? «Not bad» es un elogio. Si te dicen «not bad», sonríe. Ahora tú." },
    { id: "p01", kind: "prompt", es: "Tu compañero te enseña su trabajo y está muy bien. Díselo a la británica.", answers: [{ text: "Not bad at all" }, { text: "That's not bad at all" }, { text: "Not bad" }], think: 3, tags: ["polite", "glottal-t"], tune: "fall" },
    { id: "t04", kind: "subtext", line: "I'll bear that in mind.", saidEs: "Lo tendré en cuenta.", meantEs: "Probablemente no lo voy a hacer, pero gracias.", tags: ["polite"] },
    { id: "t05", kind: "subtext", line: "Are you sure?", saidEs: "¿Estás seguro?", meantEs: "Por favor, no lo hagas. Creo que es mala idea.", tune: "rise", tags: ["polite"] },
    { id: "s04", kind: "say", voice: "guide", lang: "es", text: "Cuando no estás de acuerdo pero aceptas, lo más británico del mundo: Fair enough. Vale, es razonable." },
    { id: "p02", kind: "prompt", es: "Te explican por qué no puede ser. Acepta, a la británica.", answers: [{ text: "Fair enough" }, { text: "Fair enough that makes sense" }], think: 2.5, tags: ["polite"], tune: "fall", twist: { es: "Te dicen que la reunión se cambia al jueves. Acepta, a la británica.", answers: [{ text: "Fair enough" }, { text: "Fair enough Thursday it is" }] } },
    { id: "s05", kind: "say", voice: "b", lang: "en", text: "No. I don't agree. Your idea is bad." },
    { id: "s06", kind: "say", voice: "guide", lang: "es", text: "Diego tiene razón en el fondo, pero en Londres eso suena a ataque. Mejor: I see what you mean, but… Entiendo lo que dices, pero…" },
    {
      id: "p03",
      kind: "prompt",
      es: "Entiendo lo que dices, pero no estoy seguro.",
      answers: [{ text: "I see what you mean but I'm not sure" }, { text: "I see what you mean but I'm not so sure" }],
      think: 4,
      tags: ["polite", "linking"],
      tune: "fall-rise",
      grow: [
        { es: "Entiendo lo que dices, pero no estoy seguro de que funcione.", answers: [{ text: "I see what you mean but I'm not sure it'll work" }, { text: "I see what you mean but I'm not sure it will work" }] },
        { es: "Entiendo lo que dices, pero no estoy seguro de que funcione con este cliente.", answers: [{ text: "I see what you mean but I'm not sure it'll work with this client" }, { text: "I see what you mean but I'm not sure it will work with this client" }] },
      ],
    },
    { id: "r01", kind: "rhythm", chunk: "i SEE what you MEAN, but", bpm: 84, tags: ["stress", "polite"] },
    { id: "s07", kind: "say", voice: "guide", lang: "es", text: "Y «cheers»: gracias, de pasada. Plano es rutina, como al recoger un café. Con la voz que sube, es gratitud de verdad." },
    { id: "t06", kind: "subtext", line: "Cheers.", saidEs: "Gracias.", meantEs: "Dicho plano: un gracias de rutina, nada más.", tags: ["polite"] },
    { id: "t07", kind: "subtext", line: "Oh, cheers!", saidEs: "¡Ay, gracias!", meantEs: "Con la voz que sube: gracias de verdad, me has alegrado el día.", tune: "rise", tags: ["polite"] },
    { id: "p04", kind: "prompt", es: "Un compañero te trae un café sin pedírselo. Dale las gracias de verdad.", answers: [{ text: "Oh cheers" }, { text: "Oh cheers that's really kind" }, { text: "Cheers that's really nice of you" }], think: 3, tags: ["polite", "th"], tune: "rise" },
    { id: "s08", kind: "say", voice: "local", lang: "en", text: "Right, it's the weather again, innit? Absolutely chucking it down." },
    { id: "d01", kind: "decode", fast: "Absolu'ly chuckin' i' down.", answers: [{ text: "It's absolutely chucking it down" }, { text: "Absolutely chucking it down" }, { text: "It's raining a lot" }], es: "Está diluviando.", tags: ["glottal-t"] },
    { id: "s09", kind: "say", voice: "guide", lang: "es", text: "«Innit» es «isn't it»: ¿verdad? Muy de Londres, informal. Entiéndelo siempre; úsalo solo con amigos." },
    { id: "p05", kind: "prompt", es: "Dale la razón: hace un tiempo horrible, ¿verdad?", answers: [{ text: "The weather's terrible isn't it" }, { text: "It's awful isn't it" }, { text: "Awful weather innit", street: true }], think: 3.5, tags: ["polite", "linking"], tune: "fall" },
    { id: "pr1", kind: "pair", a: { en: "It's a bit cold", es: "hace un poco de frío" }, b: { en: "It's a bit old", es: "es un poco viejo" }, tags: ["final-consonant", "dark-l"] },
    { id: "rc2", kind: "recall", count: 2 },
    { id: "s10", kind: "say", voice: "guide", lang: "es", text: "Muy bien. Ya lees entre líneas. Próximo: «lo que quiero decir es…», en una entrevista de trabajo." },
    { id: "s11", kind: "say", voice: "a", lang: "en", text: "Not bad for a Monday. Cheers, everyone!" },
  ],
};
