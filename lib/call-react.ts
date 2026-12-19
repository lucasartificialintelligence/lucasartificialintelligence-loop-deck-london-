/**
 * The caller reacts to what you actually said (18 Dec: "it feels like a scripted bounce, not a two-way call").
 * After a good answer, if you mentioned something the caller can react to (the Tube, work, a film, your sister…), they
 * say a few words about it before the next line. Matched on the phone, from the words heard; nothing is kept.
 * Reactions are short statements, never questions: the next line of the call is the question.
 */
export type EchoTopic = "transport" | "work" | "doctor" | "film" | "people" | "food" | "active" | "rest" | "weather" | "tired" | "shopping" | "study";

const WORDS: Record<"en" | "es", Record<EchoTopic, string[]>> = {
  es: {
    transport: ["metro", "autobus", "bus", "tren", "trafico", "atasco", "coche"],
    work: ["trabajo", "oficina", "jefe", "jefa", "reunion", "curro"],
    doctor: ["medico", "medica", "dentista", "hospital", "farmacia"],
    film: ["cine", "pelicula", "serie", "concierto", "teatro"],
    people: ["amigos", "amigas", "amigo", "amiga", "hermana", "hermano", "madre", "padre", "familia", "novio", "novia", "primos"],
    food: ["comer", "comida", "cenar", "cena", "restaurante", "tapas", "cafe", "bar", "paella"],
    active: ["playa", "parque", "pasear", "paseo", "correr", "gimnasio", "futbol", "nadar", "bici"],
    rest: ["dormir", "dormi", "descansar", "descanse", "sofa", "siesta"],
    weather: ["lluvia", "llovia", "llueve", "frio", "calor"],
    tired: ["cansado", "cansada", "agotado", "agotada", "reventado", "reventada"],
    shopping: ["compras", "tienda", "supermercado", "mercado", "rebajas"],
    study: ["estudiar", "estudie", "examen", "clase", "curso", "universidad"],
  },
  en: {
    transport: ["tube", "bus", "train", "traffic", "underground", "overground", "cab", "uber"],
    work: ["work", "office", "boss", "meeting", "meetings", "shift"],
    doctor: ["doctor", "doctors", "dentist", "hospital", "pharmacy", "chemist", "gp"],
    film: ["cinema", "film", "movie", "series", "concert", "theatre", "gig"],
    people: ["friend", "friends", "mate", "mates", "sister", "brother", "mum", "dad", "family", "boyfriend", "girlfriend", "cousins"],
    food: ["lunch", "dinner", "restaurant", "pub", "coffee", "cafe", "curry", "brunch", "takeaway"],
    active: ["park", "walk", "beach", "run", "running", "gym", "football", "swim", "swimming", "cycling"],
    rest: ["sleep", "slept", "sofa", "rest", "nap", "chill", "chilled", "lie-in"],
    weather: ["rain", "raining", "rained", "cold", "freezing", "hot", "weather"],
    tired: ["tired", "exhausted", "knackered", "shattered"],
    shopping: ["shopping", "shop", "shops", "supermarket", "market", "sales"],
    study: ["study", "studying", "studied", "exam", "exams", "class", "course", "uni"],
  },
};

const SAY: Record<"en" | "es", Record<EchoTopic, string[]>> = {
  es: {
    transport: ["Uf, el transporte… qué rollo.", "Ya, moverse por la ciudad es una aventura."],
    work: ["Ya, el trabajo… te entiendo.", "Uf, el curro, qué me vas a contar."],
    doctor: ["Vaya, espero que todo bien.", "Ah, vale. Espero que no sea nada."],
    film: ["¡Anda, qué buen plan!", "¡Qué bien, me encanta!"],
    people: ["¡Qué bien, en buena compañía!", "Ah, qué bonito."],
    food: ["¡Mmm, qué rico!", "¡Ay, qué hambre me está dando!"],
    active: ["¡Qué bien, con energía!", "¡Mira tú, qué activa la cosa!"],
    rest: ["Bien hecho, a veces hace falta.", "Totalmente, hay que descansar."],
    weather: ["Ya, el tiempo está loquísimo.", "Uf, ni me hables del tiempo."],
    tired: ["Pobre… a descansar un poco.", "Normal, con el día que llevas."],
    shopping: ["Ah, de compras. ¡Qué bien!", "Anda, de tiendas."],
    study: ["¡Ánimo con eso!", "Uf, estudiar… mucho ánimo."],
  },
  en: {
    transport: ["Oh, the Tube… nightmare.", "Ugh, getting around London is a mission."],
    work: ["Ah, work… I hear you.", "Oh, work. Say no more."],
    doctor: ["Oh dear, hope you're all right.", "Ah, OK. Hope it's nothing serious."],
    film: ["Ooh, nice plan.", "Oh, lovely, I love that."],
    people: ["Aw, lovely. Good company.", "Ah, that's nice."],
    food: ["Ooh, sounds tasty.", "Now I'm hungry."],
    active: ["Nice, keeping active.", "Look at you, busy busy."],
    rest: ["Fair enough, we all need that.", "Good shout, honestly."],
    weather: ["Typical London weather.", "Ugh, don't get me started on the weather."],
    tired: ["Aw, get some rest.", "No wonder, after a day like that."],
    shopping: ["Ah, a bit of shopping.", "Ooh, retail therapy."],
    study: ["Good luck with that.", "Ooh, fingers crossed for you."],
  },
};

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z\s-]/g, " ");

/** What you talked about, if anything the caller can react to. Words the caller themselves just said don't count. */
export function echoTopic(lang: "en" | "es", heard: string, callerLine = ""): EchoTopic | null {
  const said = new Set(norm(heard).split(/\s+/).filter(Boolean));
  const theirs = new Set(norm(callerLine).split(/\s+/).filter(Boolean));
  for (const [topic, words] of Object.entries(WORDS[lang]) as [EchoTopic, string[]][]) {
    if (words.some((w) => said.has(w) && !theirs.has(w))) return topic;
  }
  return null;
}

/** The caller's few words about it. `turn` picks between two wordings, so a long call doesn't repeat itself. */
export function echoLine(lang: "en" | "es", topic: EchoTopic, turn = 0): string {
  const xs = SAY[lang][topic];
  return xs[turn % xs.length]!;
}

/** What the caller says when the line goes quiet, before saying their line again. */
export const REPAIR: Record<"en" | "es", string> = {
  es: "¿Hola? ¿Me oyes? Se ha cortado un poco. Te decía…",
  en: "Hello? You still there? You cut out a bit. I was saying…",
};

export const ECHO_TOPICS = Object.keys(WORDS.en) as EchoTopic[];
export const echoWords = (lang: "en" | "es", topic: EchoTopic) => WORDS[lang][topic];

/**
 * When you answer in your own words (18 Dec, the owner's Mac: it heard «Solo en la casa» and Marta went straight to
 * "Here's one way"): the caller acknowledges you first, like a person would. Short, neutral, never a question.
 */
export const ACK: Record<"en" | "es", string[]> = {
  es: ["Ah, vale.", "Ya, ya.", "Vaya…", "Mmm, entiendo."],
  en: ["Ah, right.", "Oh, OK.", "Fair enough.", "Mm, I see."],
};
/** A real attempt in your own words: at least two words. One word or a cough isn't. */
export const ownWords = (heard: string) => heard.trim().split(/\s+/).filter((w) => /\p{L}/u.test(w)).length >= 2;
