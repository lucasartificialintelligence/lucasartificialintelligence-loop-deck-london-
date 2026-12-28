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

/** Shared by every piece: the one outcome to tick, and one sound to watch (both in the course's reading language). */
type Base = { id: string; icon: string; title: Two; canNow: string; sound: string };

export type Printable = Base &
  (
    | { kind: "cube"; faces: [q: string, follow: string][] }
    | { kind: "spinner"; frame: string; items: string[]; script: [who: string, line: string][]; problem: [string, string] }
    | { kind: "slider"; before: string; after: string; items: string[]; map: { places: string[]; phrases: string[]; here: string } }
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
};

const ES: Printable[] = [
  {
    id: "es-cube-meet",
    kind: "cube",
    icon: "🎲",
    title: { en: "Question cube: getting to know you", es: "Cubo de preguntas: conocerse" },
    canNow: "introduce myself and ask about someone",
    sound: "ll in «llamas» sounds like the y in «yes»",
    faces: [
      ["¿Cómo te llamas?", "¿Y de dónde eres?"],
      ["¿De dónde eres?", "¿De qué parte?"],
      ["¿Dónde vives?", "¿En una casa o en un piso?"],
      ["¿Qué te gusta hacer?", "¿Por qué?"],
      ["¿Tienes hermanos?", "¿Cuántos?"],
      ["¿Qué haces los fines de semana?", "¿Con quién?"],
    ],
  },
  {
    id: "es-spinner-cafe",
    kind: "spinner",
    icon: "☕",
    title: { en: "Café spinner: ordering", es: "Ruleta del café: pedir" },
    canNow: "order in a café, from hello to paying",
    sound: "«¿Me pone…?» goes up at the end: a polite question",
    frame: "¿Me pone ___, por favor?",
    items: ["un café con leche", "un café solo", "un té", "un agua sin gas", "un zumo de naranja", "una tostada", "un cruasán", "un bocadillo"],
    script: [
      ["Camarero", "Aquí tiene. ¿Algo más?"],
      ["Tú", "No, nada más, gracias. ¿Cuánto es?"],
      ["Camarero", "Son tres euros."],
    ],
    problem: ["Lo siento, no nos queda.", "Vale, pues un té, entonces."],
  },
  {
    id: "es-slider-places",
    kind: "slider",
    icon: "🗺️",
    title: { en: "Pull-tab and map: asking the way", es: "Tira y mapa: preguntar el camino" },
    canNow: "ask the way and follow directions",
    sound: "«¿Está lejos?» rises at the end",
    before: "Perdone, ¿cómo llego",
    after: "?",
    items: ["a la playa", "al cine", "al museo", "a la estación", "a la plaza", "al mercado"],
    map: {
      here: "Estás aquí",
      places: ["la plaza", "la estación", "el museo", "el mercado", "la playa", "el cine"],
      phrases: ["¿Está lejos? / ¿Está cerca?", "¿Puedo ir andando?", "Siga recto.", "Gire a la derecha.", "Gire a la izquierda.", "Está a la izquierda.", "Está a cinco minutos."],
    },
  },
  {
    id: "es-dominoes-basics",
    kind: "dominoes",
    icon: "🁫",
    title: { en: "Question dominoes: everyday questions", es: "Dominó de preguntas: preguntas de cada día" },
    canNow: "ask and answer everyday questions",
    sound: "d between vowels is soft, like th in «this»: «¿Dónde?», «nada»",
    pairs: [
      ["¿Qué hora es?", "Son las tres."],
      ["¿Cuántos años tienes?", "Tengo veinte años."],
      ["¿Dónde estás?", "Estoy en casa."],
      ["¿Qué tal estás?", "Muy bien, gracias."],
      ["¿De dónde eres?", "Soy de Londres."],
      ["¿Qué quieres tomar?", "Un café, por favor."],
      ["¿Hablas inglés?", "Sí, un poco."],
      ["¿Cómo te llamas?", "Me llamo Ana."],
    ],
  },
  {
    id: "es-tents-roles",
    kind: "tents",
    icon: "🎭",
    title: { en: "Role-play tent cards: café and directions", es: "Tarjetas de rol: café e indicaciones" },
    canNow: "handle a café and ask the way",
    sound: "r in «por favor»: one quick tap of the tongue",
    cards: [
      { role: "Cliente", situation: "A table for two, a coffee, one change, then the bill.", lines: ["Una mesa para dos, por favor.", "¿Me pone un café con leche?", "¿Puede ser sin azúcar?", "La cuenta, por favor."], goal: "Done when you: order · ask for one change · ask for the bill · say thanks" },
      { role: "Camarero", situation: "Seat them, take the order, say the price.", lines: ["¿Cuántos son?", "¿Qué le pongo?", "Claro, sin azúcar.", "Son tres euros."], goal: "Done when you: seat them · take the order · say the price" },
      { role: "Turista", situation: "Ask the way to the station.", lines: ["Perdone, ¿dónde está la estación?", "¿Está lejos?", "¿Cómo llego?", "Vale, gracias."], goal: "Done when you: ask where · ask how far · ask how · say you understand" },
      { role: "Vecino", situation: "Give the way; it's five minutes.", lines: ["Siga recto.", "Luego gire a la izquierda.", "No, a cinco minutos.", "De nada."], goal: "Done when you: give the way · say how far" },
    ],
  },
  {
    id: "es-sort-ser-estar",
    kind: "sort",
    icon: "🧩",
    title: { en: "Sorting mat: ser or estar?", es: "Clasificar: ¿ser o estar?" },
    canNow: "say who I am, and how and where I am",
    sound: "clear endings: «cansadO», «cansadA»",
    heads: ["SER", "ESTAR"],
    frames: ["Soy…", "Estoy…"],
    cards: [
      ["de Londres", 0, "where you're from"],
      ["cansado/a", 1, "how you feel right now"],
      ["profesor/a", 0, "your job"],
      ["en casa", 1, "where you are"],
      ["alto/a", 0, "what you're like"],
      ["contento/a", 1, "how you feel right now"],
      ["simpático/a", 0, "your personality"],
      ["enfermo/a", 1, "a state that will pass"],
      ["inglés/inglesa", 0, "your nationality"],
      ["en el tren", 1, "where you are"],
      ["estudiante", 0, "what you are"],
      ["de vacaciones", 1, "a situation for now"],
    ],
    both: [
      { word: "listo/a", a: "Soy listo = I'm clever", b: "Estoy listo = I'm ready" },
      { word: "aburrido/a", a: "Soy aburrido = I'm boring", b: "Estoy aburrido = I'm bored" },
      { word: "rico/a", a: "Soy rico = I'm rich", b: "Está rico = It's tasty" },
    ],
  },
];

const EN: Printable[] = [
  {
    id: "en-cube-meet",
    kind: "cube",
    icon: "🎲",
    title: { en: "Question cube: getting to know you", es: "Cubo de preguntas: conocerse" },
    canNow: "presentarme y preguntar a alguien",
    sound: "«What's your name?»: «what's» suena «wots», muy corto",
    faces: [
      ["What's your name?", "And where are you from?"],
      ["Where are you from?", "Which part?"],
      ["Where do you live?", "In a house or a flat?"],
      ["What do you like doing?", "Why?"],
      ["Have you got any brothers or sisters?", "How many?"],
      ["What do you do at the weekend?", "Who with?"],
    ],
  },
  {
    id: "en-spinner-cafe",
    kind: "spinner",
    icon: "☕",
    title: { en: "Café spinner: ordering", es: "Ruleta del café: pedir" },
    canNow: "pedir en una cafetería, del saludo a pagar",
    sound: "«Could I have…?» sube al final; «could» suena «kud»",
    frame: "Could I have ___, please?",
    items: ["a cup of tea", "a coffee", "a black coffee", "a sparkling water", "an orange juice", "some toast", "a croissant", "a sandwich"],
    script: [
      ["Waiter", "Here you go. Anything else?"],
      ["You", "No, that's all, thanks. How much is that?"],
      ["Waiter", "That's three pounds fifty."],
    ],
    problem: ["Sorry, we've run out.", "OK, a cup of tea, then."],
  },
  {
    id: "en-slider-places",
    kind: "slider",
    icon: "🗺️",
    title: { en: "Pull-tab and map: asking the way", es: "Tira y mapa: preguntar el camino" },
    canNow: "preguntar el camino y seguir indicaciones",
    sound: "«get to» se junta: «ge-tə»",
    before: "Excuse me, how do I get to",
    after: "?",
    items: ["the station", "the museum", "the market", "the square", "the bank", "the cinema"],
    map: {
      here: "You are here",
      places: ["the square", "the station", "the museum", "the market", "the bank", "the cinema"],
      phrases: ["Is it far? / Is it near here?", "Can I walk there?", "Go straight on.", "Turn right.", "Turn left.", "It's on the left.", "It's about five minutes."],
    },
  },
  {
    id: "en-dominoes-basics",
    kind: "dominoes",
    icon: "🁫",
    title: { en: "Question dominoes: everyday questions", es: "Dominó de preguntas: preguntas de cada día" },
    canNow: "hacer y contestar preguntas de cada día",
    sound: "«the»: la lengua entre los dientes",
    pairs: [
      ["What time is it?", "It's three o'clock."],
      ["How old are you?", "I'm twenty."],
      ["Where are you?", "I'm at home."],
      ["How are you?", "Fine, thanks."],
      ["Where are you from?", "I'm from Madrid."],
      ["What would you like?", "A tea, please."],
      ["Do you speak Spanish?", "Yes, a little."],
      ["What's your name?", "I'm Ana."],
    ],
  },
  {
    id: "en-tents-roles",
    kind: "tents",
    icon: "🎭",
    title: { en: "Role-play tent cards: café and directions", es: "Tarjetas de rol: café e indicaciones" },
    canNow: "desenvolverme en una cafetería y preguntar el camino",
    sound: "«thanks»: la th con la lengua entre los dientes",
    cards: [
      { role: "Customer", situation: "Una mesa para dos, un té, un cambio y la cuenta.", lines: ["A table for two, please.", "Could I have a cup of tea?", "With milk, please.", "Can I have the bill, please?"], goal: "Lo has hecho si: pides · pides un cambio · pides la cuenta · das las gracias" },
      { role: "Waiter", situation: "Sienta a los clientes, toma nota y di el precio.", lines: ["How many of you?", "What can I get you?", "Sure, with milk.", "That's three pounds fifty."], goal: "Lo has hecho si: los sientas · tomas nota · dices el precio" },
      { role: "Tourist", situation: "Pregunta cómo llegar a la estación.", lines: ["Excuse me, where's the station?", "Is it far?", "How do I get there?", "OK, thanks."], goal: "Lo has hecho si: preguntas dónde · si está lejos · cómo llegar · dices que lo entiendes" },
      { role: "Local", situation: "Explica el camino: son cinco minutos.", lines: ["Go straight on.", "Then turn left.", "No, about five minutes.", "No worries."], goal: "Lo has hecho si: explicas el camino · dices a qué distancia está" },
    ],
  },
  {
    id: "en-sort-make-do",
    kind: "sort",
    icon: "🧩",
    title: { en: "Sorting mat: make or do?", es: "Clasificar: ¿make o do?" },
    canNow: "hablar de tareas y actividades",
    sound: "«make» suena «meik»; «do» suena «du»",
    heads: ["MAKE", "DO"],
    frames: ["I make…", "I do…"],
    cards: [
      ["a cake", 0, "creas algo"],
      ["my homework", 1, "una tarea"],
      ["a mistake", 0, "expresión fija: make a mistake"],
      ["the shopping", 1, "una tarea de casa"],
      ["a phone call", 0, "expresión fija: make a call"],
      ["the washing-up", 1, "una tarea de casa"],
      ["friends", 0, "expresión fija: make friends"],
      ["exercise", 1, "una actividad"],
      ["a decision", 0, "expresión fija: make a decision"],
      ["the cleaning", 1, "una tarea de casa"],
      ["a noise", 0, "produces algo"],
      ["my best", 1, "expresión fija: do your best"],
    ],
  },
];
export const PRINTABLES: Record<"en" | "es", Printable[]> = { es: ES, en: EN };
export const printableById = (id: string) => [...ES, ...EN].find((p) => p.id === id) ?? null;
export const courseOfPrintable = (id: string): "en" | "es" => (id.startsWith("es-") ? "es" : "en");
