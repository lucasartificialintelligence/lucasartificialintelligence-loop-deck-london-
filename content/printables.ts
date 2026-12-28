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

export type Printable =
  | { id: string; kind: "cube"; icon: string; title: Two; faces: string[] }
  | { id: string; kind: "spinner"; icon: string; title: Two; frame: string; items: string[] }
  | { id: string; kind: "slider"; icon: string; title: Two; before: string; after: string; items: string[] }
  | { id: string; kind: "dominoes"; icon: string; title: Two; pairs: [q: string, a: string][] }
  | { id: string; kind: "tents"; icon: string; title: Two; cards: { role: string; situation: string; lines: string[] }[] }
  | {
      id: string;
      kind: "sort";
      icon: string;
      title: Two;
      heads: [string, string];
      frames: [string, string];
      /** text, which side, and the one-line why (in the course's reading language). */
      cards: [text: string, side: 0 | 1, why: string][];
      /** Optional "tricky ones": words that take both, with a different meaning each way (28 Dec). */
      both?: { word: string; a: string; b: string }[];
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
      { en: "Your partner answers in a full sentence, then rolls for you.", es: "Tu compañero contesta con una frase completa y luego lo lanza para ti." },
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
      { en: "Your partner answers as the waiter. Swap after three goes.", es: "Tu compañero contesta como camarero. Cambiad cada tres turnos." },
    ],
  },
  slider: {
    mins: 10,
    need: { en: "Scissors. A craft knife for the two slits (an adult does this).", es: "Tijeras. Un cúter para las dos ranuras (lo hace un adulto)." },
    make: [
      { en: "Cut out the frame and the strip.", es: "Recorta el marco y la tira." },
      { en: "Cut the two short slits on the frame.", es: "Corta las dos ranuras cortas del marco." },
      { en: "Thread the strip through the slits.", es: "Pasa la tira por las ranuras." },
    ],
    play: [
      { en: "Pull the strip to a new word and say the whole sentence out loud.", es: "Mueve la tira a otra palabra y di la frase entera en voz alta." },
      { en: "Your partner answers. Then your partner pulls and asks.", es: "Tu compañero contesta. Luego él mueve la tira y pregunta." },
    ],
  },
  dominoes: {
    mins: 10,
    need: { en: "Scissors. One set per group of 3 or 4.", es: "Tijeras. Un juego por grupo de 3 o 4." },
    make: [{ en: "Cut out the cards along the dashed lines.", es: "Recorta las tarjetas por las líneas discontinuas." }],
    play: [
      { en: "Deal the cards. The first player reads out their question.", es: "Reparte las tarjetas. El primero lee su pregunta en voz alta." },
      { en: "Whoever has the answer says it, then reads out their own question. The chain ends back at the start.", es: "Quien tenga la respuesta la dice y luego lee su pregunta. La cadena vuelve al principio." },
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
      { en: "Act out the scene with your partner, using your three lines.", es: "Representa la escena con tu compañero, usando tus tres frases." },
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
    faces: ["¿Cómo te llamas?", "¿De dónde eres?", "¿Dónde vives?", "¿Qué te gusta hacer?", "¿Tienes hermanos?", "¿Qué haces los fines de semana?"],
  },
  {
    id: "es-spinner-cafe",
    kind: "spinner",
    icon: "☕",
    title: { en: "Café spinner: ordering", es: "Ruleta del café: pedir" },
    frame: "¿Me pone ___, por favor?",
    items: ["un café con leche", "un té", "un agua con gas", "un zumo de naranja", "una tostada", "un cruasán", "una caña", "un bocadillo"],
  },
  {
    id: "es-slider-places",
    kind: "slider",
    icon: "🗺️",
    title: { en: "Pull-tab: where do you want to go?", es: "Tira deslizante: ¿adónde quieres ir?" },
    before: "Quiero ir",
    after: ". ¿Está lejos?",
    items: ["a la playa", "al cine", "al museo", "a la estación", "al centro", "al mercado"],
  },
  {
    id: "es-dominoes-basics",
    kind: "dominoes",
    icon: "🁫",
    title: { en: "Question dominoes: everyday questions", es: "Dominó de preguntas: preguntas de cada día" },
    pairs: [
      ["¿Qué hora es?", "Son las tres."],
      ["¿Cuánto cuesta?", "Cinco euros."],
      ["¿Dónde está el baño?", "Al fondo, a la derecha."],
      ["¿Qué tal estás?", "Muy bien, gracias."],
      ["¿De dónde eres?", "Soy de Londres."],
      ["¿Qué quieres tomar?", "Un café, por favor."],
      ["¿Hablas inglés?", "Un poco."],
      ["¿Cómo te llamas?", "Me llamo Ana."],
    ],
  },
  {
    id: "es-tents-roles",
    kind: "tents",
    icon: "🎭",
    title: { en: "Role-play tent cards: café and directions", es: "Tarjetas de rol: café e indicaciones" },
    cards: [
      { role: "Cliente", situation: "A table for two, a coffee, then the bill.", lines: ["Una mesa para dos, por favor.", "¿Me pone un café con leche?", "La cuenta, por favor."] },
      { role: "Camarero", situation: "Seat them, take the order, say the price.", lines: ["¿Cuántos son?", "¿Qué le pongo?", "Son tres euros."] },
      { role: "Turista", situation: "Ask the way to the station.", lines: ["Perdone, ¿dónde está la estación?", "¿Está lejos?", "Muchas gracias."] },
      { role: "Vecino", situation: "Give the way; it's five minutes.", lines: ["Siga recto y gire a la izquierda.", "No, a cinco minutos.", "De nada."] },
    ],
  },
  {
    id: "es-sort-ser-estar",
    kind: "sort",
    icon: "🧩",
    title: { en: "Sorting mat: ser or estar?", es: "Clasificar: ¿ser o estar?" },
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
    faces: ["What's your name?", "Where are you from?", "Where do you live?", "What do you like doing?", "Have you got any brothers or sisters?", "What do you do at the weekend?"],
  },
  {
    id: "en-spinner-cafe",
    kind: "spinner",
    icon: "☕",
    title: { en: "Café spinner: ordering", es: "Ruleta del café: pedir" },
    frame: "Could I have ___, please?",
    items: ["a cup of tea", "a coffee", "a sparkling water", "an orange juice", "some toast", "a croissant", "a sandwich", "a glass of tap water"],
  },
  {
    id: "en-slider-places",
    kind: "slider",
    icon: "🗺️",
    title: { en: "Pull-tab: asking the way", es: "Tira deslizante: preguntar el camino" },
    before: "Excuse me, how do I get to",
    after: "?",
    items: ["the station", "the museum", "the market", "the bank", "the hospital", "the post office"],
  },
  {
    id: "en-dominoes-basics",
    kind: "dominoes",
    icon: "🁫",
    title: { en: "Question dominoes: everyday questions", es: "Dominó de preguntas: preguntas de cada día" },
    pairs: [
      ["What time is it?", "It's three o'clock."],
      ["How much is it?", "Five pounds."],
      ["Where's the toilet?", "Down there, on the right."],
      ["How are you?", "Fine, thanks."],
      ["Where are you from?", "I'm from Madrid."],
      ["What would you like?", "A tea, please."],
      ["Do you speak Spanish?", "A little."],
      ["What's your name?", "I'm Ana."],
    ],
  },
  {
    id: "en-tents-roles",
    kind: "tents",
    icon: "🎭",
    title: { en: "Role-play tent cards: café and directions", es: "Tarjetas de rol: café e indicaciones" },
    cards: [
      { role: "Customer", situation: "Una mesa para dos, un té y luego la cuenta.", lines: ["A table for two, please.", "Could I have a cup of tea?", "Can I have the bill, please?"] },
      { role: "Waiter", situation: "Sienta a los clientes, toma nota y di el precio.", lines: ["How many of you?", "What can I get you?", "That's three pounds fifty."] },
      { role: "Tourist", situation: "Pregunta cómo llegar a la estación.", lines: ["Excuse me, where's the station?", "Is it far?", "Thanks a lot."] },
      { role: "Local", situation: "Explica el camino: son cinco minutos.", lines: ["Go straight on and turn left.", "No, about five minutes.", "No worries."] },
    ],
  },
  {
    id: "en-sort-make-do",
    kind: "sort",
    icon: "🧩",
    title: { en: "Sorting mat: make or do?", es: "Clasificar: ¿make o do?" },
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
