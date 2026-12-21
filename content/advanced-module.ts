/**
 * Advanced speaking (21 Dec, the owner: "small separate things… I need to offer modules with actual depth and value").
 * The eleven C1–C2 labs, made into one module of three units. Each unit has a goal you can feel in a real conversation,
 * skills in an order that builds, and a final challenge that uses all of them at once. Labels in the learner's own
 * language: en = shown on the Spanish course (English UI), es = shown on the English course (Spanish UI).
 */
export type Two = { en: string; es: string };
export type ModStep = { href: string; icon: string; name: Two; what: Two; final?: true };
export type Unit = { id: string; n: number; icon: string; title: Two; can: Two; why: Two; steps: ModStep[] };

const t = (en: string, es: string): Two => ({ en, es });

export const MODULE = {
  title: t("Advanced speaking: hold your own", "Inglés avanzado: defiéndete en cualquier conversación"),
  level: "C1–C2",
  intro: t(
    "Three units for the moments that matter: talking at length without losing the thread, disagreeing without falling out, and hearing what people really mean. Each skill takes about 10 minutes; each unit ends with a final challenge that puts its skills together.",
    "Tres unidades para los momentos que importan: hablar un buen rato sin perder el hilo, discrepar sin pelearte y entender lo que la gente quiere decir de verdad. Cada habilidad lleva unos 10 minutos; cada unidad termina con un reto final que lo junta todo.",
  ),
};

export const UNITS: Unit[] = [
  {
    id: "u1",
    n: 1,
    icon: "🎙️",
    title: t("Hold the floor", "No pierdas el hilo"),
    can: t("Talk for a minute without freezing, get round a missing word, fix your own slips, and keep going when someone cuts in.", "Hablar un minuto sin quedarte en blanco, rodear una palabra que no te sale, corregirte sobre la marcha y seguir aunque te interrumpan."),
    why: t("Most advanced learners know enough words. What stops them is freezing mid-sentence.", "Casi todos los que tienen nivel avanzado saben palabras de sobra. Lo que les frena es quedarse en blanco a mitad de frase."),
    steps: [
      { href: "/briefing", icon: "📣", name: t("Pass it on", "Cuéntaselo"), what: t("Hear a message once, pass it on in your own words.", "Escucha un mensaje una vez y cuéntalo con tus palabras.") },
      { href: "/hotseat", icon: "⏱️", name: t("60-second hot seat", "Reto de 60 segundos"), what: t("A topic, a timer: keep talking for a full minute.", "Un tema y un reloj: habla un minuto entero.") },
      { href: "/blind", icon: "🙊", name: t("Say it without the word", "Dilo sin la palabra"), what: t("Three key words banned: get the idea across anyway.", "Tres palabras prohibidas: transmite la idea igualmente.") },
      { href: "/repair", icon: "🩹", name: t("Repair clinic", "Taller de arreglos"), what: t("Catch your own slip and fix it smoothly, mid-sentence.", "Date cuenta de tu error y arréglalo con naturalidad.") },
      { href: "/interrupt", icon: "✋", name: t("Final challenge: Hold your turn", "Reto final: No sueltes la palabra"), what: t("Talk on a topic while someone cuts in: keep the floor and finish.", "Habla de un tema mientras alguien te corta: no sueltes la palabra y termina."), final: true },
    ],
  },
  {
    id: "u2",
    n: 2,
    icon: "⚖️",
    title: t("Disagree without falling out", "Discrepa sin pelearte"),
    can: t("Pitch your tone just right, give ground without losing the point, and argue a side you don't hold.", "Ajustar el tono justo, ceder un poco sin perder tu idea y defender una postura que no es la tuya."),
    why: t("At work and with friends, how you say no matters as much as what you say.", "En el trabajo y con amigos, cómo dices que no importa tanto como lo que dices."),
    steps: [
      { href: "/tone", icon: "🎚️", name: t("Tone dial", "El dial del tono"), what: t("Say a blunt or grovelling message one notch warmer, or firmer.", "Di un mensaje brusco o demasiado sumiso un punto más cálido, o más firme.") },
      { href: "/pivot", icon: "↪️", name: t("Concede and turn", "Concede y gira"), what: t("Agree with part of it, then turn to your own point.", "Dale la razón en una parte y luego gira hacia tu idea.") },
      { href: "/ladder", icon: "🪜", name: t("Final challenge: Devil's advocate ladder", "Reto final: Escalera del abogado del diablo"), what: t("Argue a side, then the other, climbing step by step.", "Defiende una postura y luego la contraria, escalón a escalón."), final: true },
    ],
  },
  {
    id: "u3",
    n: 3,
    icon: "🔎",
    title: t("Read between the lines", "Lee entre líneas"),
    can: t("Hear the soft no behind a polite phrase, tell what two people actually agree on, and follow different accents.", "Oír el «no» suave detrás de una frase educada, distinguir en qué coinciden de verdad dos personas y entender acentos distintos."),
    why: t("Fluent speakers rarely say things straight. Understanding them is half of sounding fluent yourself.", "La gente que habla con soltura rara vez lo dice todo claro. Entenderla es la mitad de sonar con soltura tú."),
    steps: [
      { href: "/radar", icon: "📡", name: t("Subtext radar", "El radar del subtexto"), what: t("A polite line: what do they really mean? Then reply out loud.", "Una frase educada: ¿qué quiere decir de verdad? Luego responde en voz alta.") },
      { href: "/audit", icon: "🧾", name: t("Claim audit", "Auditoría de versiones"), what: t("Two sides of a story: sort what both say from what only one does.", "Dos versiones de una historia: separa lo que dicen los dos de lo que dice solo uno.") },
      { href: "/dialects", icon: "🌍", name: t("Final challenge: Dialect room", "Reto final: La sala de acentos"), what: t("Voices from different places: tell where each one is from.", "Voces de distintos sitios: averigua de dónde es cada una."), final: true },
    ],
  },
];

export const ALL_STEPS = UNITS.flatMap((u) => u.steps.map((s, k) => ({ ...s, unit: u, k })));
/** Where a lab sits in the module, for the bar on its page. */
export const placeOf = (href: string) => {
  const i = ALL_STEPS.findIndex((s) => s.href === href);
  if (i < 0) return null;
  return { here: ALL_STEPS[i]!, prev: ALL_STEPS[i - 1] ?? null, next: ALL_STEPS[i + 1] ?? null, i, total: ALL_STEPS.length };
};
