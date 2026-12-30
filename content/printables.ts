/**
 * Cut and make (28 Dec, the owner: "little things that people could cut out and create for their classrooms… a page
 * where people could download the prints"). Loop Deck's own designs, built for speaking: every piece you cut out is
 * something you then say out loud to a partner. Printed at true size on A4, black and white friendly, free.
 *
 * Each activity exists for both courses ("es": Spain Spanish, English instructions; "en": London English, Spanish
 * instructions). Phrases are everyday and short. Invented names only. Native review before a school pack: see the
 * owner-side list.
 */
export type Two = { en: string; es: string };

export type TopicId =
  | "meet"
  | "cafe"
  | "directions"
  | "everyday"
  | "grammar"
  | "shopping"
  | "doctor"
  | "station"
  | "hotel"
  | "school"
  | "weekends"
  | "time"
  | "weather"
  | "feelings"
  | "people"
  | "seasonal"
  | "classroom"
  | "sport"
  | "music"
  | "food"
  | "tech"
  | "travel";

/** Topics (28 Dec): how the index groups the pieces, and the app lesson that teaches and scores the same phrases. */
export const TOPICS: { id: TopicId; icon: string; title: Two; practise: { es?: string; en?: string } }[] = [
  { id: "meet", icon: "👋", title: { en: "Meeting people", es: "Conocer a gente" }, practise: { es: "/spanish/esx3", en: "/lesson/enf6" } },
  { id: "cafe", icon: "☕", title: { en: "At the café", es: "En la cafetería" }, practise: { es: "/spanish/es10", en: "/lesson/l04" } },
  { id: "directions", icon: "🗺️", title: { en: "Asking the way", es: "Preguntar el camino" }, practise: { es: "/spanish/es11", en: "/direcciones" } },
  { id: "everyday", icon: "💬", title: { en: "Everyday questions", es: "Preguntas de cada día" }, practise: { es: "/spanish/esf6", en: "/lesson/enf6" } },
  { id: "shopping", icon: "🛒", title: { en: "Shopping", es: "De compras" }, practise: { es: "/spanish/espack5", en: "/lesson/pack-checkout" } },
  { id: "doctor", icon: "🩺", title: { en: "At the doctor's or chemist's", es: "En el médico o la farmacia" }, practise: { es: "/spanish/esr1", en: "/lesson/rescue-gp" } },
  { id: "station", icon: "🚆", title: { en: "At the station", es: "En la estación" }, practise: { es: "/spanish/esr5", en: "/cine/en_cine_008_train" } },
  { id: "hotel", icon: "🏨", title: { en: "At the hotel", es: "En el hotel" }, practise: {} },
  { id: "school", icon: "🏫", title: { en: "At school", es: "En el colegio" }, practise: {} },
  { id: "weekends", icon: "🎉", title: { en: "Weekends and free time", es: "El fin de semana y el tiempo libre" }, practise: { es: "/spanish/esh64" } },
  { id: "time", icon: "🕒", title: { en: "Time, numbers and money", es: "La hora, los números y el dinero" }, practise: { es: "/spanish/eslab15", en: "/lesson/lab-numbers" } },
  { id: "weather", icon: "🌦️", title: { en: "Weather and clothes", es: "El tiempo y la ropa" }, practise: { es: "/spanish/espack4", en: "/lesson/pack-smalltalk" } },
  { id: "feelings", icon: "🙂", title: { en: "Feelings", es: "Los sentimientos" }, practise: { es: "/spanish/esh69", en: "/lesson/enh66" } },
  { id: "people", icon: "🧑‍🤝‍🧑", title: { en: "Describing people and family", es: "Describir a personas y la familia" }, practise: {} },
  { id: "grammar", icon: "🧩", title: { en: "Grammar out loud", es: "Gramática en voz alta" }, practise: { es: "/spanish/esh14" } },
  { id: "seasonal", icon: "🎄", title: { en: "Seasons and festivals", es: "Fiestas y temporadas" }, practise: {} },
  { id: "classroom", icon: "🧰", title: { en: "Classroom kit", es: "Kit para la clase" }, practise: {} },
  // Topic packs (30 Dec, second 30 #21).
  { id: "sport", icon: "⚽", title: { en: "Sport", es: "El deporte" }, practise: {} },
  { id: "music", icon: "🎵", title: { en: "Music", es: "La música" }, practise: { es: "/chants", en: "/chants" } },
  { id: "food", icon: "🍲", title: { en: "Food", es: "La comida" }, practise: {} },
  { id: "tech", icon: "📱", title: { en: "Phones and screens", es: "Móviles y pantallas" }, practise: {} },
  { id: "travel", icon: "✈️", title: { en: "Travel", es: "Los viajes" }, practise: { es: "/tracks", en: "/tracks" } },
];

/** A drawn, invented face for guess-who and stand-up characters: no photos, no real people. */
export type Face = { name: string; hair: "short" | "long" | "curly" | "none"; glasses?: boolean; hat?: boolean; beard?: boolean; smile?: boolean; tone: 0 | 1 | 2 | 3 };

/** Shared by every piece: topic, level, the one outcome to tick, and one sound to watch (both in the course's reading language). */
type Base = { id: string; topic: TopicId; level: "A1" | "A2"; icon: string; title: Two; canNow: string; sound: string };

export type Printable = Base &
  (
    | { kind: "cube"; faces: [q: string, follow: string][] }
    | { kind: "spinner"; frame: string; items: string[]; script?: [who: string, line: string][]; problem?: [string, string] }
    | { kind: "slider"; before: string; after: string; items: string[]; map?: { places: string[]; phrases: string[]; here: string } }
    | { kind: "dominoes"; pairs: [q: string, a: string][] }
    | { kind: "tents"; cards: { role: string; situation: string; lines: string[]; goal: string }[] }
    | {
        kind: "sort";
        heads: [string, string];
        frames: [string, string];
        /** text, which side, and the one-line why (in the course's reading language). */
        cards: [text: string, side: 0 | 1, why: string][];
        /** Optional "tricky ones": words that take both, with a different meaning each way. */
        both?: { word: string; a: string; b: string }[];
      }
    /** Paper fortune teller: four colours on the outside, eight numbers, eight questions under the flaps. */
    | { kind: "fortune"; colours: [string, string, string, string]; questions: string[] }
    /** Flip book: three strips (who / does what / where or when), six each. */
    | { kind: "flipbook"; heads: [string, string, string]; cols: [string[], string[], string[]] }
    /** Two wheels: the outer ring (who) and the inner disc (does what); point both and say it. */
    | { kind: "wheel2"; frame: string; outer: string[]; inner: string[]; examples: [string, string][] }
    /** Clock face with hands to pin on, and times to say. */
    | { kind: "clock"; times: [h: number, m: number, said: string][] }
    /** Faces: twelve for guess-who, or four stand-up characters. */
    | { kind: "faces"; mode: "guess" | "stand"; people: Face[]; lines: string[] }
    /** Family tree: boxes to draw in, with the words. */
    | { kind: "tree"; boxes: string[]; lines: string[] }
    /** A drawn body with labels, for "it hurts". */
    | { kind: "body"; parts: string[]; lines: string[] }
    /** A board game: squares with challenges, a dice net and counters. */
    | { kind: "board"; squares: string[]; start: string; finish: string }
    /** Bingo: four 3×3 cards from the word list, and the caller's list. */
    | { kind: "bingo"; words: string[] }
    /** Play money (clearly marked), with price lines. */
    | { kind: "money"; currency: "€" | "£"; notes: number[]; coins: string[]; lines: string[] }
    /** A pocket map: places, street names, a you-are-here sticker, and the phrases. */
    | { kind: "map"; places: string[]; streets: string[]; phrases: string[]; here: string }
    /** Cards in a grid: tickets, labels, exit tickets, take-home cards, badges, phone scripts, menus, and more. */
    | { kind: "grid"; style: "card" | "ticket" | "label" | "badge" | "menu" | "phone" | "passport"; cols: number; rows: number; cards: { head?: string; lines: string[]; foot?: string; say?: string }[] }
    /** A poster for the wall: a heading and big lines with a small gloss. */
    | { kind: "poster"; heading: string; lines: [big: string, small: string][]; speak?: false }
  );

/** The rules on every sheet (28 Dec): listen first, full sentences, ask it back, say it again without looking. */
export const RULES: Two = {
  en: "Listen first · answer in a full sentence · ask it back · then say it again without looking",
  es: "Escucha primero · contesta con una frase completa · pregunta tú también · y dilo otra vez sin mirar",
};

/** What you need, how to make it, how to play: shown above every sheet. The reading language is the course's. */
export const HOW: Record<Printable["kind"], { need: Two; make: Two[]; play: Two[]; mins: number }> = {
  cube: {
    mins: 15,
    need: { en: "Scissors, glue or tape. Thin card works best.", es: "Tijeras, pegamento o celo. Mejor en cartulina fina." },
    make: [
      { en: "Cut along the dashed outline.", es: "Recorta por la línea discontinua." },
      { en: "Fold every dotted line, tabs inwards.", es: "Dobla todas las líneas de puntos, con las pestañas hacia dentro." },
      { en: "Glue the tabs to make a cube.", es: "Pega las pestañas para formar un cubo." },
    ],
    play: [
      { en: "In pairs: roll the cube and ask your partner the question on top.", es: "En parejas: lanza el cubo y hazle a tu compañero la pregunta de arriba." },
      { en: "Your partner answers in a full sentence (not one word). Then ask the follow-up under the question.", es: "Tu compañero contesta con una frase completa (no una palabra). Luego haz la pregunta de debajo." },
      { en: "Your partner asks it back to you, then rolls.", es: "Tu compañero te la hace a ti y luego lanza." },
    ],
  },
  spinner: {
    mins: 10,
    need: { en: "Scissors, a pencil and a paperclip.", es: "Tijeras, un lápiz y un clip." },
    make: [
      { en: "Cut out the circle.", es: "Recorta el círculo." },
      { en: "Put the pencil tip through a paperclip on the centre dot.", es: "Pon la punta del lápiz dentro de un clip, sobre el punto del centro." },
    ],
    play: [
      { en: "Flick the paperclip. Say the sentence at the top with the word it lands on.", es: "Gira el clip. Di la frase de arriba con la palabra donde se pare." },
      { en: "Your partner answers as the waiter with the lines in the box, through to paying. Swap after three goes.", es: "Tu compañero contesta como camarero con las frases del recuadro, hasta pagar. Cambiad cada tres turnos." },
      { en: "Once in a while the waiter says the problem line instead, and you change your order.", es: "De vez en cuando el camarero dice la frase del problema y tú cambias lo que pides." },
    ],
  },
  slider: {
    mins: 10,
    need: { en: "Scissors. A craft knife for the two slits (an adult does this). Two pages: the pull-tab and the map.", es: "Tijeras. Un cúter para las dos ranuras (lo hace un adulto). Dos páginas: la tira y el mapa." },
    make: [
      { en: "Cut out the frame and the strip.", es: "Recorta el marco y la tira." },
      { en: "Cut the two short slits on the frame.", es: "Corta las dos ranuras cortas del marco." },
      { en: "Thread the strip through the slits.", es: "Pasa la tira por las ranuras." },
    ],
    play: [
      { en: "Pull the strip to a new word and say the whole sentence out loud.", es: "Mueve la tira a otra palabra y di la frase entera en voz alta." },
      { en: "Your partner gives the way on the map (page 2), using the phrases there. Follow it with your finger.", es: "Tu compañero te explica el camino en el mapa (página 2) con las frases de allí. Síguelo con el dedo." },
      { en: "Swap: your partner pulls and asks.", es: "Cambiad: tu compañero mueve la tira y pregunta." },
    ],
  },
  dominoes: {
    mins: 10,
    need: { en: "Scissors. One set per group of 3 or 4.", es: "Tijeras. Un juego por grupo de 3 o 4." },
    make: [{ en: "Cut out the cards along the dashed lines.", es: "Recorta las tarjetas por las líneas discontinuas." }],
    play: [
      { en: "Deal the cards. The first player reads out their question.", es: "Reparte las tarjetas. El primero lee su pregunta en voz alta." },
      { en: "Whoever has the answer says it as a full sentence, then asks the same question back to the asker, who answers too.", es: "Quien tenga la respuesta la dice con una frase completa y le devuelve la pregunta al que preguntó, que también contesta." },
      { en: "Then they read out their own question. The chain ends back at the start.", es: "Luego lee su propia pregunta. La cadena vuelve al principio." },
    ],
  },
  tents: {
    mins: 15,
    need: { en: "Scissors. One card per learner.", es: "Tijeras. Una tarjeta por alumno." },
    make: [
      { en: "Cut out the cards and fold each one along the middle.", es: "Recorta las tarjetas y dobla cada una por la mitad." },
      { en: "Stand it up: your partner sees who you are, you see your lines.", es: "Ponla de pie: tu compañero ve quién eres y tú ves tus frases." },
    ],
    play: [
      { en: "Act out the scene with your partner, using your lines. You're done when you've ticked the goal on your card.", es: "Representa la escena con tu compañero con tus frases. Acabas cuando cumples el objetivo de tu tarjeta." },
      { en: "Then turn the card face down and do it again from memory.", es: "Luego pon la tarjeta boca abajo y hazlo otra vez de memoria." },
    ],
  },
  sort: {
    mins: 15,
    need: { en: "Scissors. One mat and one set of cards per pair.", es: "Tijeras. Un tapete y un juego de tarjetas por pareja." },
    make: [{ en: "Cut out the twelve cards.", es: "Recorta las doce tarjetas." }],
    play: [
      { en: "Take a card, say the full sentence out loud, then place it on its side of the mat.", es: "Coge una tarjeta, di la frase completa en voz alta y ponla en su lado del tapete." },
      { en: "Your partner checks with the answers at the bottom of the mat (fold them under first).", es: "Tu compañero lo comprueba con las respuestas de abajo (dóblalas hacia atrás antes)." },
    ],
  },

  fortune: {
    mins: 15,
    need: { en: "Scissors and a square of paper (the sheet). Felt tips if you like.", es: "Tijeras y el cuadrado de papel (la hoja). Rotuladores si quieres." },
    make: [
      { en: "Cut out the square. Fold it in half both ways and open it again.", es: "Recorta el cuadrado. Dóblalo por la mitad en los dos sentidos y ábrelo." },
      { en: "Fold the four corners to the middle, printed side down. Turn it over and fold the corners to the middle again.", es: "Dobla las cuatro esquinas al centro, con lo impreso hacia abajo. Dale la vuelta y vuelve a doblar las esquinas al centro." },
      { en: "Fold in half, push your fingers under the colour flaps and open it into a point.", es: "Dóblalo por la mitad, mete los dedos bajo las solapas de colores y ábrelo en punta." },
    ],
    play: [
      { en: "Your partner picks a colour: spell it out loud as you open and close it.", es: "Tu compañero elige un color: deletréalo en voz alta mientras abres y cierras." },
      { en: "They pick a number, then another. Lift that flap and ask the question under it.", es: "Elige un número y luego otro. Levanta esa solapa y hazle la pregunta de debajo." },
      { en: "They answer in a full sentence and ask it back.", es: "Contesta con una frase completa y te la devuelve." },
    ],
  },
  flipbook: {
    mins: 10,
    need: { en: "Scissors and a stapler.", es: "Tijeras y una grapadora." },
    make: [
      { en: "Cut out the 18 cards.", es: "Recorta las 18 tarjetas." },
      { en: "Stack each column (who / what / when) and staple the three stacks side by side at the top, on a strip of card.", es: "Apila cada columna (quién / qué / cuándo) y grapa los tres montones uno al lado del otro por arriba, sobre una tira de cartulina." },
    ],
    play: [
      { en: "Flip any card to make a new sentence and say it out loud. Change the verb so it fits the person!", es: "Pasa cualquier tarjeta para hacer una frase nueva y dila en voz alta. ¡Cambia el verbo para que encaje con la persona!" },
      { en: "Your partner asks a question about it (¿Cuándo? ¿Con quién? / When? Who with?).", es: "Tu compañero te hace una pregunta sobre ella (When? Who with? / ¿Cuándo? ¿Con quién?)." },
    ],
  },
  wheel2: {
    mins: 15,
    need: { en: "Scissors and a paper fastener (split pin).", es: "Tijeras y un encuadernador." },
    make: [
      { en: "Cut out the ring and the small disc.", es: "Recorta el aro y el disco pequeño." },
      { en: "Put the disc in the middle of the ring and pin both through the centre dot.", es: "Pon el disco en el centro del aro y sujeta los dos por el punto del centro." },
    ],
    play: [
      { en: "Turn the disc. The word on the disc under the arrow and the person on the ring at the top make a sentence: say it.", es: "Gira el disco. La palabra del disco bajo la flecha y la persona del aro de arriba forman una frase: dila." },
      { en: "Your partner checks with the examples and turns it for the next one.", es: "Tu compañero lo comprueba con los ejemplos y gira para la siguiente." },
    ],
  },
  clock: {
    mins: 10,
    need: { en: "Scissors, a paper fastener, thin card.", es: "Tijeras, un encuadernador, cartulina fina." },
    make: [
      { en: "Cut out the clock and the two hands. Pin the hands through the centre.", es: "Recorta el reloj y las dos agujas. Sujétalas por el centro." },
    ],
    play: [
      { en: "Set a time and ask «¿Qué hora es?» / «What time is it?». Your partner says it.", es: "Pon una hora y pregunta «What time is it?» / «¿Qué hora es?». Tu compañero la dice." },
      { en: "Then your partner reads a time from the list for you to set.", es: "Luego tu compañero lee una hora de la lista y tú la pones." },
    ],
  },
  faces: {
    mins: 10,
    need: { en: "Scissors. For stand-up characters: thin card.", es: "Tijeras. Para los personajes de pie: cartulina fina." },
    make: [
      { en: "Cut out the cards (or the characters and their stands, and fold the stand back).", es: "Recorta las tarjetas (o los personajes y su base, y dobla la base hacia atrás)." },
    ],
    play: [
      { en: "Guess who: each player secretly picks a face. Take turns asking yes/no questions until someone guesses.", es: "¿Quién es?: cada uno elige una cara en secreto. Por turnos, haced preguntas de sí o no hasta adivinar." },
      { en: "Stand-up characters: give each one a voice and act out a scene with the lines.", es: "Personajes de pie: dale voz a cada uno y representad una escena con las frases." },
    ],
  },
  tree: {
    mins: 15,
    need: { en: "Pencils or felt tips.", es: "Lápices o rotuladores." },
    make: [{ en: "Draw a face in each box: a real family or an invented one, as you like.", es: "Dibuja una cara en cada casilla: una familia real o inventada, como quieras." }],
    play: [
      { en: "Point and say who each person is and one thing about them.", es: "Señala y di quién es cada persona y una cosa sobre ella." },
      { en: "Your partner asks one question about someone; you answer.", es: "Tu compañero pregunta algo sobre alguien y tú contestas." },
    ],
  },
  body: {
    mins: 10,
    need: { en: "Nothing: just the sheet. Scissors if you want the word cards separate.", es: "Nada: solo la hoja. Tijeras si quieres las palabras sueltas." },
    make: [{ en: "Optional: cut out the word cards and match them to the body.", es: "Opcional: recorta las palabras y ponlas en el cuerpo." }],
    play: [
      { en: "Point to a part and say it hurts, as at the doctor's. Your partner asks one question.", es: "Señala una parte y di que te duele, como en el médico. Tu compañero hace una pregunta." },
      { en: "Swap: now you're the doctor or the pharmacist.", es: "Cambiad: ahora tú eres el médico o el farmacéutico." },
    ],
  },
  board: {
    mins: 10,
    need: { en: "Scissors, glue for the dice, a counter each.", es: "Tijeras, pegamento para el dado, una ficha cada uno." },
    make: [
      { en: "Cut out and build the dice; cut out the counters.", es: "Recorta y monta el dado; recorta las fichas." },
    ],
    play: [
      { en: "Roll and move. Do the challenge on your square out loud, in a full sentence.", es: "Tira y avanza. Haz en voz alta el reto de tu casilla, con una frase completa." },
      { en: "If you can't, go back one square. First to the finish wins.", es: "Si no puedes, retrocede una casilla. Gana quien llegue primero." },
    ],
  },
  bingo: {
    mins: 5,
    need: { en: "Scissors and a pencil each.", es: "Tijeras y un lápiz cada uno." },
    make: [{ en: "Cut out the four bingo cards. The caller keeps the list.", es: "Recorta los cuatro cartones. Quien canta se queda la lista." }],
    play: [
      { en: "The caller says each word in a sentence. Cross it off if you have it.", es: "Quien canta dice cada palabra en una frase. Táchala si la tienes." },
      { en: "Three in a row: shout it, then read your three words back out loud.", es: "Tres en raya: grítalo y luego lee tus tres palabras en voz alta." },
    ],
  },
  money: {
    mins: 10,
    need: { en: "Scissors.", es: "Tijeras." },
    make: [{ en: "Cut out the play notes and coins.", es: "Recorta los billetes y monedas de juguete." }],
    play: [
      { en: "One of you sells, one buys. Ask the price, pay, and count the change out loud.", es: "Uno vende y otro compra. Pregunta el precio, paga y cuenta el cambio en voz alta." },
    ],
  },
  map: {
    mins: 10,
    need: { en: "Scissors. A coin or counter as you.", es: "Tijeras. Una moneda o ficha para ti." },
    make: [{ en: "Cut out the map and fold it in four, like a real one.", es: "Recorta el mapa y dóblalo en cuatro, como uno de verdad." }],
    play: [
      { en: "Start on the star. Ask the way to a place; your partner gives it with the phrases.", es: "Empieza en la estrella. Pregunta cómo llegar a un sitio; tu compañero te lo explica con las frases." },
      { en: "Move your coin as you listen. Did you get there?", es: "Mueve la moneda mientras escuchas. ¿Has llegado?" },
    ],
  },
  grid: {
    mins: 5,
    need: { en: "Scissors.", es: "Tijeras." },
    make: [{ en: "Cut out the cards along the dashed lines.", es: "Recorta las tarjetas por las líneas discontinuas." }],
    play: [{ en: "Use each card out loud, as it says. Full sentences, and ask it back.", es: "Usa cada tarjeta en voz alta, como dice. Frases completas, y pregunta tú también." }],
  },
  poster: {
    mins: 1,
    need: { en: "A4 or A3 paper (print at 141% for A3).", es: "Papel A4 o A3 (imprime al 141 % para A3)." },
    make: [{ en: "Print and put it up where everyone can see it.", es: "Imprímelo y ponlo donde todos lo vean." }],
    play: [{ en: "Point to a line and the class says it together, then one pupil says it alone.", es: "Señala una frase: la clase la dice a la vez y luego un alumno solo." }],
  },
};


import { EN_CORE } from "@/content/printables-en";
import { ES_CORE } from "@/content/printables-es";
import { EN_MORE } from "@/content/printables-en-more";
import { ES_MORE } from "@/content/printables-es-more";
import { EN_PACKS, ES_PACKS } from "@/content/printables-packs";

const ES = [...ES_CORE, ...ES_MORE, ...ES_PACKS];
const EN = [...EN_CORE, ...EN_MORE, ...EN_PACKS];
export const PRINTABLES: Record<"en" | "es", Printable[]> = { es: ES, en: EN };
export const printableById = (id: string) => [...ES, ...EN].find((p) => p.id === id) ?? null;
export const courseOfPrintable = (id: string): "en" | "es" => (id.startsWith("es-") ? "es" : "en");
export const topicOf = (id: TopicId) => TOPICS.find((t) => t.id === id)!;
/** How many A4 pages a piece prints on. */
export const pagesOf = (p: Printable) => (p.kind === "sort" || (p.kind === "slider" && p.map) || p.kind === "board" || p.kind === "wheel2" ? 2 : 1);
/** Every phrase in the target language a piece uses: for the on-screen voice, the listening game and the key. */
export function phrasesOf(p: Printable): string[] {
  switch (p.kind) {
    case "cube":
      return p.faces.flatMap(([q, f]) => [q, f]).filter((x) => x && !/^[★✎]/.test(x));
    case "spinner":
      return [...p.items.map((it) => p.frame.replace("___", it)), ...(p.script ?? []).map((x) => x[1]), ...(p.problem ?? [])];
    case "slider":
      return [...p.items.map((it) => `${p.before} ${it}${p.after}`), ...(p.map?.phrases ?? [])];
    case "dominoes":
      return p.pairs.flat();
    case "tents":
      return p.cards.flatMap((c) => c.lines);
    case "sort":
      return p.cards.map((c) => `${p.frames[c[1]].replace("…", "")} ${c[0].split("/")[0]}`);
    case "fortune":
      return p.questions;
    case "flipbook":
      return p.cols[0].map((a, i) => `${a} ${p.cols[1][i]} ${p.cols[2][i]}`);
    case "wheel2":
      return p.examples.map((e) => e[1]);
    case "clock":
      return p.times.map((t) => t[2]);
    case "faces":
    case "tree":
    case "body":
    case "money":
      return p.lines;
    case "board":
      return []; // the squares are instructions, in the reading language
    case "bingo":
      return p.words;
    case "map":
      return p.phrases;
    case "grid":
      if (p.style === "label") return p.cards.map((c) => c.lines[0] ?? "").filter(Boolean);
      if (p.style === "menu") return p.cards.flatMap((c) => c.lines.map((l) => l.split("|")[0]!));
      return p.cards.map((c) => c.say ?? "").filter(Boolean);
    case "poster":
      return p.speak === false ? [] : p.lines.map((l) => l[0]);
  }
}
