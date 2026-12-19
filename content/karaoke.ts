/**
 * Karaoke Room (19 Dec): songs written for Loop Deck. Words, tunes and chords are all original: no folk songs or hits
 * (several "traditional" ones are still in copyright as written or arranged), no audio files. The backing track and the
 * guide tune are played by the browser itself from the chords and notes below, so nothing is hosted and nothing costs.
 * Each line is two bars. Tunes are written as MIDI note:beats (0 = rest); a rap has no tune, just the beat.
 * Notes on lines are plain words, no grammar terms.
 */
export type Genre = "pop" | "folk" | "rap";
export type SongLine = { t: string; tr: string; note?: string; chords: [string, string]; mel?: string; chorus?: boolean };
export type Song = {
  id: string;
  lang: "es" | "en";
  title: string;
  genre: Genre;
  level: string;
  bpm: number;
  meter: 3 | 4;
  audience: "school_safe" | "consumer";
  blurb: string;
  lines: SongLine[];
};

// Tunes reused across songs of the same shape (each sums to 2 bars).
const POP = {
  v1: "64:1 64:1 67:1 64:1 62:2 59:1 0:1",
  v2: "60:1 60:1 64:1 67:1 65:2 0:2",
  v3: "64:1 67:1 67:1 69:1 67:2 62:1 0:1",
  v4: "64:1 64:1 62:1 60:1 62:3 0:1",
  c1: "72:1 72:1 72:1 74:1 71:3 0:1",
  c2: "72:1 71:1 69:1 67:1 69:2 64:2",
  c4: "69:1 69:1 71:1 71:1 72:3 0:1",
};
const WALTZ = {
  v1: "71:1 71:1 74:1 69:2 66:1",
  v2: "67:1 69:1 71:1 67:3",
  v3: "71:1 74:1 76:1 74:2 69:1",
  v4: "72:1 71:1 69:1 67:3",
  c1: "76:2 74:1 72:2 71:1",
  c2: "71:1 72:1 74:1 69:3",
  c4: "69:1 71:1 69:1 67:3",
};

export const SONGS: Song[] = [
  {
    id: "es_kar_vacaciones",
    lang: "es",
    title: "Estoy de vacaciones",
    genre: "pop",
    level: "A1–A2",
    bpm: 104,
    meter: 4,
    audience: "school_safe",
    blurb: "A sunny pop song: where you're from, where you are, and what you do all day on holiday.",
    lines: [
      { t: "Hoy no trabajo, hoy no madrugo,", tr: "No work today, no early start,", note: "«Madrugar»: to get up really early. One word in Spanish!", chords: ["C", "G"], mel: POP.v1 },
      { t: "el sol me espera en la playa.", tr: "the sun's waiting for me on the beach.", chords: ["Am", "F"], mel: POP.v2 },
      { t: "Soy de Leeds, pero estoy en Málaga,", tr: "I'm from Leeds, but I'm in Málaga,", note: "«Soy de»: where you're from. «Estoy en»: where you are now.", chords: ["C", "G"], mel: POP.v3 },
      { t: "y la oficina… ¿qué oficina?", tr: "and the office… what office?", note: "Said with a shrug: a very Spanish joke.", chords: ["Am", "G"], mel: POP.v4 },
      { t: "¡Estoy de vacaciones!", tr: "I'm on holiday!", note: "«De vacaciones»: on holiday. It's always more than one holiday in Spanish.", chords: ["F", "G"], mel: POP.c1, chorus: true },
      { t: "Con gafas de sol y canciones,", tr: "With sunglasses and songs,", note: "«Gafas de sol»: sunglasses. Word for word, glasses of sun.", chords: ["C", "Am"], mel: POP.c2, chorus: true },
      { t: "¡estoy de vacaciones!", tr: "I'm on holiday!", chords: ["F", "G"], mel: POP.c1, chorus: true },
      { t: "Y hoy no hay preocupaciones.", tr: "And today there are no worries.", note: "«Hay»: there is, there are. One little word for both.", chords: ["F", "C"], mel: POP.c4, chorus: true },
      { t: "Por la mañana, un café con leche,", tr: "In the morning, a milky coffee,", note: "«Por la mañana»: in the morning.", chords: ["C", "G"], mel: POP.v1 },
      { t: "por la tarde, siesta y mar.", tr: "in the afternoon, a nap and the sea.", chords: ["Am", "F"], mel: POP.v2 },
      { t: "Por la noche bailo en la plaza,", tr: "At night I dance in the square,", chords: ["C", "G"], mel: POP.v3 },
      { t: "¡y mañana, vuelta a empezar!", tr: "and tomorrow, all over again!", note: "«Vuelta a empezar»: back to the start, all over again.", chords: ["Am", "G"], mel: POP.v4 },
      { t: "¡Estoy de vacaciones!", tr: "I'm on holiday!", chords: ["F", "G"], mel: POP.c1, chorus: true },
      { t: "Con gafas de sol y canciones,", tr: "With sunglasses and songs,", chords: ["C", "Am"], mel: POP.c2, chorus: true },
      { t: "¡estoy de vacaciones!", tr: "I'm on holiday!", chords: ["F", "G"], mel: POP.c1, chorus: true },
      { t: "Y hoy no hay preocupaciones.", tr: "And today there are no worries.", chords: ["F", "C"], mel: POP.c4, chorus: true },
    ],
  },
  {
    id: "es_kar_plaza",
    lang: "es",
    title: "La plaza de mi pueblo",
    genre: "folk",
    level: "A1–A2",
    bpm: 132,
    meter: 3,
    audience: "school_safe",
    blurb: "A gentle waltz that gives directions to a village square, using the same words as the Directions game.",
    lines: [
      { t: "Sales de casa, giras a la izquierda,", tr: "You leave home, you turn left,", note: "«Giras»: you turn. The same words as in Directions.", chords: ["G", "D"], mel: WALTZ.v1 },
      { t: "sigues recto hasta la fuente,", tr: "you go straight on to the fountain,", chords: ["C", "G"], mel: WALTZ.v2 },
      { t: "y allí, enfrente de la iglesia,", tr: "and there, opposite the church,", note: "«Enfrente de»: opposite.", chords: ["G", "D"], mel: WALTZ.v3 },
      { t: "está la plaza con su gente.", tr: "is the square with all its people.", note: "«Está»: for where something is.", chords: ["C", "G"], mel: WALTZ.v4 },
      { t: "Ay, la plaza de mi pueblo,", tr: "Oh, the square in my village,", note: "«Pueblo»: a village or small town.", chords: ["Em", "C"], mel: WALTZ.c1, chorus: true },
      { t: "con su banco y su naranjo,", tr: "with its bench and its orange tree,", note: "«Banco» is a bench here, not a bank!", chords: ["G", "D"], mel: WALTZ.c2, chorus: true },
      { t: "donde todos se conocen", tr: "where everyone knows each other", note: "«Se conocen»: they know each other. «Conocer» is for people.", chords: ["Em", "C"], mel: WALTZ.c1, chorus: true },
      { t: "y la tarde pasa despacio.", tr: "and the afternoon goes by slowly.", chords: ["D", "G"], mel: WALTZ.c4, chorus: true },
    ],
  },
  {
    id: "es_kar_erre",
    lang: "es",
    title: "Erre con ritmo",
    genre: "rap",
    level: "A1–A2",
    bpm: 88,
    meter: 4,
    audience: "school_safe",
    blurb: "A pronunciation rap: tap the r, roll the rr, keep the h silent and scratch the j.",
    lines: [
      { t: "Pero no es perro, perro no es pero,", tr: "«But» isn't «dog», «dog» isn't «but»,", note: "One r taps, two r's roll: «pero», «perro».", chords: ["Am", "Am"] },
      { t: "una erre suave, dos erres de acero.", tr: "one soft r, two r's of steel.", note: "«Acero»: steel.", chords: ["F", "G"] },
      { t: "Ramón corre rápido por la carretera,", tr: "Ramón runs fast along the road,", note: "An r at the start of a word rolls too: «Ramón», «rápido».", chords: ["Am", "Am"] },
      { t: "rueda la rueda, gira la rueda.", tr: "the wheel rolls, the wheel turns.", note: "Roll the first r of «rueda».", chords: ["F", "G"] },
      { t: "La hache no suena: hola, hasta luego,", tr: "The h is silent: hello, see you later,", note: "Never say the h: «ola», «asta luego».", chords: ["Am", "Am"], chorus: true },
      { t: "la jota rasca: ¡ajo, jefe, juego!", tr: "the j scratches: garlic, boss, game!", note: "J is a strong h, from the throat.", chords: ["F", "G"], chorus: true },
    ],
  },

  // English course, for Spanish speakers
  {
    id: "en_kar_weekend",
    lang: "en",
    title: "Weekend in London",
    genre: "pop",
    level: "A2",
    bpm: 108,
    meter: 4,
    audience: "school_safe",
    blurb: "Una canción pop sobre planes de fin de semana en Londres: el tren, el mercadillo y los amigos.",
    lines: [
      { t: "On Saturday morning I'm taking the train,", tr: "El sábado por la mañana cojo el tren,", note: "«I'm taking»: un plan ya decidido va con -ing.", chords: ["C", "G"], mel: POP.v1 },
      { t: "I've packed an umbrella in case of the rain.", tr: "He metido un paraguas por si llueve.", note: "«In case of»: por si.", chords: ["Am", "F"], mel: POP.v2 },
      { t: "There's a market on Sunday, a show at eight,", tr: "Hay un mercadillo el domingo, un espectáculo a las ocho,", note: "«There's»: hay (para una cosa).", chords: ["C", "G"], mel: POP.v3 },
      { t: "and I'm meeting my friends, so I can't be late!", tr: "y he quedado con mis amigos, ¡no puedo llegar tarde!", note: "«I'm meeting my friends»: he quedado con mis amigos.", chords: ["Am", "G"], mel: POP.v4 },
      { t: "It's a weekend in London,", tr: "Es un fin de semana en Londres,", chords: ["F", "G"], mel: POP.c1, chorus: true },
      { t: "with a red bus and a cup of tea,", tr: "con un autobús rojo y una taza de té,", chords: ["C", "Am"], mel: POP.c2, chorus: true },
      { t: "it's a weekend in London,", tr: "es un fin de semana en Londres,", chords: ["F", "G"], mel: POP.c1, chorus: true },
      { t: "and the city's waiting for me!", tr: "¡y la ciudad me está esperando!", note: "«The city's»: the city is, dicho rápido.", chords: ["F", "C"], mel: POP.c4, chorus: true },
    ],
  },
  {
    id: "en_kar_station",
    lang: "en",
    title: "Where's the station?",
    genre: "folk",
    level: "A1–A2",
    bpm: 132,
    meter: 3,
    audience: "school_safe",
    blurb: "Un vals tranquilo para pedir indicaciones en inglés, con las mismas palabras del juego de Directions.",
    lines: [
      { t: "Excuse me, I'm sorry, I think that I'm lost,", tr: "Perdone, lo siento, creo que me he perdido,", note: "«Excuse me» para llamar la atención; «sorry» para disculparte.", chords: ["G", "D"], mel: WALTZ.v1 },
      { t: "I'm looking for the station, can you help me, please?", tr: "Busco la estación, ¿me puede ayudar, por favor?", chords: ["C", "G"], mel: WALTZ.v2 },
      { t: "Go straight down this road and turn left at the lights,", tr: "Siga todo recto y gire a la izquierda en el semáforo,", note: "«At the lights»: en el semáforo. En inglés va en plural.", chords: ["G", "D"], mel: WALTZ.v3 },
      { t: "it's next to the bank, you'll see it all right.", tr: "está al lado del banco, ya lo verá.", note: "«Next to»: al lado de.", chords: ["C", "G"], mel: WALTZ.v4 },
      { t: "Thank you so much, you're ever so kind,", tr: "Muchísimas gracias, es usted muy amable,", note: "«Ever so»: muy. Muy británico.", chords: ["Em", "C"], mel: WALTZ.c1, chorus: true },
      { t: "I'll leave all my worries behind,", tr: "dejaré atrás todas mis preocupaciones,", note: "«I'll»: I will, lo que vas a hacer.", chords: ["G", "D"], mel: WALTZ.c2, chorus: true },
      { t: "straight on, then left, and it's there in plain sight,", tr: "todo recto, luego a la izquierda, y allí está, a la vista,", chords: ["Em", "C"], mel: WALTZ.c1, chorus: true },
      { t: "thank you, goodbye, and have a good night!", tr: "¡gracias, adiós, y que pase buena noche!", chords: ["D", "G"], mel: WALTZ.c4, chorus: true },
    ],
  },
  {
    id: "en_kar_think",
    lang: "en",
    title: "Th-th-think",
    genre: "rap",
    level: "A1–A2",
    bpm: 88,
    meter: 4,
    audience: "school_safe",
    blurb: "Un rap de pronunciación: la th, la -ed que casi no suena y las letras mudas.",
    lines: [
      { t: "Think about three things, thank you, Thursday,", tr: "Piensa en tres cosas: gracias, jueves,", note: "Th: lengua entre los dientes, como la z de España.", chords: ["Am", "Am"] },
      { t: "this and that and the weather on Thursday.", tr: "esto y aquello y el tiempo del jueves.", note: "La th de «this» vibra, como la d suave de «nada».", chords: ["F", "G"] },
      { t: "I walked, I talked, I played, I stayed,", tr: "Caminé, hablé, jugué, me quedé,", note: "La -ed casi no suena: «wokt», «tokt», «pleid».", chords: ["Am", "Am"] },
      { t: "I wanted, I needed, I waited all day.", tr: "Quise, necesité, esperé todo el día.", note: "Solo se oye «-id» después de t o d.", chords: ["F", "G"] },
      { t: "Knife and knee, the k's asleep,", tr: "Cuchillo y rodilla: la k está dormida,", note: "Kn-: la k no suena.", chords: ["Am", "Am"], chorus: true },
      { t: "a ship and a sheep and a long, long sleep.", tr: "un barco, una oveja y un largo, largo sueño.", note: "I corta en «ship», i larga en «sheep» y «sleep».", chords: ["F", "G"], chorus: true },
    ],
  },
];

export const song = (id: string) => SONGS.find((s) => s.id === id) ?? null;
export const songsFor = (lang: "es" | "en", school = false) => SONGS.filter((s) => s.lang === lang && (!school || s.audience === "school_safe"));

/** Beats in a tune string ("64:1 0:2" → 3). */
export const tuneBeats = (mel: string) => mel.trim().split(/\s+/).reduce((n, p) => n + Number(p.split(":")[1] ?? 0), 0);

/** The chorus: the first run of chorus lines (index range, end exclusive). */
export function chorusRange(s: Song): [number, number] | null {
  const a = s.lines.findIndex((l) => l.chorus);
  if (a < 0) return null;
  let b = a;
  while (b < s.lines.length && s.lines[b]!.chorus) b++;
  return [a, b];
}
