/**
 * Cine (19 Dec, the owner: "what about watching animated films?"): short animated scenes drawn by Loop Deck itself —
 * its own characters and streets, nothing copied from any film. The phone's own voices speak the lines (no recordings,
 * no cost per play); subtitles follow along, a tap shows the translation, and before a few lines the film stops and
 * asks what comes next. One film per course, the two mirroring each other: Spanish in a Spanish old town, English in
 * London. Episode 1 is set in the town from Directions, with the same streets and landmarks.
 */
import type { HotPrompt } from "@/lib/hotseat";

export type Pose = "idle" | "wave" | "point-left" | "point-right" | "point-ahead" | "think" | "shrug" | "nod" | "laugh";
export type Look = { name: string; skin: string; hair: string; hairStyle: "bob" | "short" | "ponytail" | "curly"; jacket: string; trousers: string; beard?: boolean; glasses?: boolean; backpack?: boolean };
export type Beat = {
  who: "local" | "visitor";
  text: string;
  /** The translation into the learner's own language. */
  tr: string;
  pose?: Pose;
  /** Stop before this line: "what will they say next?" (options in the language being learned; a = the right one). */
  guess?: { o: string[]; a: number };
};
export type Film = {
  id: string;
  lang: "es" | "en";
  title: string;
  level: string;
  set: "oldtown" | "london";
  summary: string;
  cast: { local: Look & { voice: "a" | "b" }; visitor: Look & { voice: "a" | "b" } };
  /** Four phrases to listen out for. */
  phrases: { phrase: string; meaning: string }[];
  beats: Beat[];
  /** Each question points at the line that answers it, so it can be watched again from there. */
  checks: { q: string; o: string[]; a: number; at: number }[];
  hot: HotPrompt[];
};

const LUCIA: Look & { voice: "a" | "b" } = { name: "Lucía", skin: "#e3a77c", hair: "#3b2416", hairStyle: "bob", jacket: "#2a9d8f", trousers: "#264653", glasses: true, voice: "a" };
const TOM: Look & { voice: "a" | "b" } = { name: "Tom", skin: "#f2c9a6", hair: "#c4622d", hairStyle: "short", jacket: "#e76f51", trousers: "#3d5a80", backpack: true, voice: "b" };
const PRIYA: Look & { voice: "a" | "b" } = { name: "Priya", skin: "#b9825a", hair: "#1c1414", hairStyle: "ponytail", jacket: "#9d2449", trousers: "#2b2d42", voice: "a" };
const DIEGO: Look & { voice: "a" | "b" } = { name: "Diego", skin: "#d9a066", hair: "#2a1a10", hairStyle: "curly", jacket: "#588157", trousers: "#344e41", beard: true, backpack: true, voice: "b" };

export const FILMS: Film[] = [
  {
    id: "es_cine_001_perdido",
    lang: "es",
    title: "Perdido en la ciudad",
    level: "A2–B1",
    set: "oldtown",
    summary: "Tom is visiting a Spanish town and can't find the cathedral. Lucía gives him directions, and a tip for afterwards.",
    cast: { local: LUCIA, visitor: TOM },
    phrases: [
      { phrase: "Creo que me he perdido.", meaning: "I think I'm lost." },
      { phrase: "Unos diez minutos andando.", meaning: "About ten minutes on foot." },
      { phrase: "Siga todo recto hasta…", meaning: "Go straight on to…" },
      { phrase: "Está enfrente.", meaning: "It's opposite." },
    ],
    beats: [
      { who: "visitor", text: "Perdone, ¿me puede ayudar? Creo que me he perdido.", tr: "Excuse me, can you help me? I think I'm lost.", pose: "wave" },
      { who: "local", text: "¡Claro! ¿Adónde quiere ir?", tr: "Of course! Where do you want to go?", pose: "nod" },
      { who: "visitor", text: "Busco la catedral. ¿Está lejos?", tr: "I'm looking for the cathedral. Is it far?", pose: "think" },
      { who: "local", text: "No, está cerca. Unos diez minutos andando.", tr: "No, it's close. About ten minutes on foot.", pose: "shrug" },
      { who: "local", text: "Siga todo recto por esta calle hasta el semáforo.", tr: "Go straight on along this street to the traffic lights.", pose: "point-ahead" },
      { who: "visitor", text: "¿Hasta el semáforo? Vale.", tr: "To the traffic lights? OK.", pose: "nod" },
      {
        who: "local",
        text: "Allí, gire a la izquierda, en la calle del Sol.",
        tr: "There, turn left into calle del Sol.",
        pose: "point-left",
        guess: { o: ["Allí, gire a la izquierda.", "Allí, compre una entrada.", "Allí, espere el autobús."], a: 0 },
      },
      { who: "visitor", text: "Calle del Sol… ¿Y luego?", tr: "Calle del Sol… And then?", pose: "think" },
      { who: "local", text: "Luego cruce la plaza. La catedral está enfrente, al lado del teatro.", tr: "Then cross the square. The cathedral is opposite, next to the theatre.", pose: "point-right" },
      { who: "visitor", text: "¡Perfecto! ¿Y hay una cafetería por allí? Necesito un café.", tr: "Perfect! And is there a café near there? I need a coffee.", pose: "laugh" },
      {
        who: "local",
        text: "Sí, en la plaza hay una muy buena. Pruebe el chocolate con churros.",
        tr: "Yes, there's a very good one in the square. Try the hot chocolate with churros.",
        pose: "nod",
        guess: { o: ["No, aquí no hay catedral.", "Sí, en la plaza hay una muy buena.", "Sí, a las ocho de la mañana."], a: 1 },
      },
      { who: "visitor", text: "¡Qué buena idea! Muchísimas gracias.", tr: "What a good idea! Thank you so much.", pose: "wave" },
      { who: "local", text: "De nada. ¡Que lo pase bien!", tr: "You're welcome. Have a good time!", pose: "wave" },
    ],
    checks: [
      { q: "¿Qué busca Tom?", o: ["La estación", "La catedral", "El teatro"], a: 1, at: 2 },
      { q: "¿Dónde gira a la izquierda?", o: ["En la plaza", "En el puente", "En el semáforo"], a: 2, at: 6 },
      { q: "¿Qué le recomienda Lucía?", o: ["El chocolate con churros", "Un taxi", "El museo"], a: 0, at: 10 },
    ],
    hot: [
      { prompt: "Explica cómo llegar de tu casa a tu cafetería favorita.", model: "Sales de casa y sigues todo recto hasta el semáforo. Allí giras a la izquierda. La cafetería está enfrente del parque, al lado de una farmacia.", cues: ["sigue todo recto", "gira a la…", "está enfrente de", "al lado de"] },
      { prompt: "Cuenta una vez que te perdiste en una ciudad.", model: "Una vez me perdí en Madrid. Busqué la estación, pero no la encontraba. Al final pregunté a una señora y me ayudó.", cues: ["me perdí", "buscaba…", "pregunté a…", "al final"] },
    ],
  },
  {
    id: "en_cine_001_lost",
    lang: "en",
    title: "Lost in London",
    level: "A2–B1",
    set: "london",
    summary: "Diego está de visita en Londres y no encuentra la estación. Priya le explica cómo llegar, y le da un consejo para después.",
    cast: { local: PRIYA, visitor: DIEGO },
    phrases: [
      { phrase: "I think I'm lost.", meaning: "Creo que me he perdido." },
      { phrase: "It's about a ten-minute walk.", meaning: "Son unos diez minutos andando." },
      { phrase: "Go straight down this road…", meaning: "Sigue todo recto por esta calle…" },
      { phrase: "It's opposite the bank.", meaning: "Está enfrente del banco." },
    ],
    beats: [
      { who: "visitor", text: "Excuse me, could you help me? I think I'm lost.", tr: "Perdona, ¿me puedes ayudar? Creo que me he perdido.", pose: "wave" },
      { who: "local", text: "Of course! Where are you trying to get to?", tr: "¡Claro! ¿Adónde quieres ir?", pose: "nod" },
      { who: "visitor", text: "I'm looking for the station. Is it far?", tr: "Busco la estación. ¿Está lejos?", pose: "think" },
      { who: "local", text: "Not really. It's about a ten-minute walk.", tr: "No mucho. Son unos diez minutos andando.", pose: "shrug" },
      { who: "local", text: "Go straight down this road until you get to the traffic lights.", tr: "Sigue todo recto por esta calle hasta el semáforo.", pose: "point-ahead" },
      { who: "visitor", text: "The traffic lights? OK.", tr: "¿Hasta el semáforo? Vale.", pose: "nod" },
      {
        who: "local",
        text: "Then turn left into Church Road.",
        tr: "Luego gira a la izquierda en Church Road.",
        pose: "point-left",
        guess: { o: ["Then turn left into Church Road.", "Then buy a ticket.", "Then wait for the bus."], a: 0 },
      },
      { who: "visitor", text: "Church Road… and then?", tr: "Church Road… ¿y luego?", pose: "think" },
      { who: "local", text: "Keep going past the park. The station's on your right, opposite the bank.", tr: "Sigue y pasa el parque. La estación está a la derecha, enfrente del banco.", pose: "point-right" },
      { who: "visitor", text: "Brilliant! Is there anywhere to get a coffee near there?", tr: "¡Genial! ¿Hay algún sitio para tomar un café por allí?", pose: "laugh" },
      {
        who: "local",
        text: "There's a lovely little café right outside. Try the carrot cake.",
        tr: "Hay una cafetería pequeña muy maja justo enfrente. Prueba la tarta de zanahoria.",
        pose: "nod",
        guess: { o: ["No, there's no station here.", "There's a lovely little café right outside.", "Yes, at eight in the morning."], a: 1 },
      },
      { who: "visitor", text: "Good idea! Thanks so much.", tr: "¡Buena idea! Muchas gracias.", pose: "wave" },
      { who: "local", text: "No worries. Enjoy your day!", tr: "De nada. ¡Que pases un buen día!", pose: "wave" },
    ],
    checks: [
      { q: "What is Diego looking for?", o: ["The cathedral", "The station", "The bank"], a: 1, at: 2 },
      { q: "Where does he turn left?", o: ["At the park", "At the station", "At the traffic lights"], a: 2, at: 6 },
      { q: "What does Priya suggest?", o: ["The carrot cake", "A taxi", "The museum"], a: 0, at: 10 },
    ],
    hot: [
      { prompt: "Explain how to get from your home to your favourite café.", model: "From my house, you go straight on to the traffic lights and turn left. The café's opposite the park, next to a chemist's.", cues: ["go straight on", "turn left/right", "it's opposite", "next to"] },
      { prompt: "Tell me about a time you got lost in a city.", model: "Once I got lost in London. I was looking for the station, but I couldn't find it. In the end I asked a woman and she helped me.", cues: ["I got lost", "I was looking for…", "I asked…", "in the end"] },
    ],
  },
];

export const film = (id: string) => FILMS.find((f) => f.id === id) ?? null;
export const films = (lang: "es" | "en") => FILMS.filter((f) => f.lang === lang);

// Progress on this device only.
const KEY = "loopdeck.films";
export type FilmProgress = Record<string, { watched?: string; hot?: string }>;
export function loadFilms(): FilmProgress {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "{}") as FilmProgress;
    return v && typeof v === "object" ? v : {};
  } catch {
    return {};
  }
}
export function markFilm(id: string, what: "watched" | "hot"): FilmProgress {
  const p = loadFilms();
  p[id] = { ...p[id], [what]: new Date().toISOString() };
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* private mode */
  }
  return p;
}
