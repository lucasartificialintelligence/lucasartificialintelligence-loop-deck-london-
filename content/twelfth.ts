/**
 * The twelfth set (2 Jan 2027): content. `es` = the Spain Spanish course (English screens), `en` = the London
 * English course (Spanish screens). Lines are [say, means]. Invented names; nothing vulgar; no real account details.
 */
import type { LineSet, Listen } from "@/content/tenth";

type C = "en" | "es";

/* #1 Memory chain */
export const CHAIN: Record<C, { start: string; items: [string, string][] }> = {
  es: { start: "Fui al mercado y compré", items: [["pan", "bread"], ["leche", "milk"], ["tomates", "tomatoes"], ["queso", "cheese"], ["naranjas", "oranges"], ["aceite", "oil"]] },
  en: { start: "I went to the market and bought", items: [["some bread", "pan"], ["some milk", "leche"], ["tomatoes", "tomates"], ["cheese", "queso"], ["oranges", "naranjas"], ["a lemon", "un limón"]] },
};
export function chainLine(c: C, n: number): string {
  const xs = CHAIN[c].items.slice(0, n).map((x) => x[0]);
  const and = c === "es" ? " y " : " and ";
  const list = xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")}${and}${xs.at(-1)}`;
  return `${CHAIN[c].start} ${list}.`;
}

/* #2 Where is it? A drawn room: emoji placed on a grid, captions never over them */
export type Thing = { id: string; pic: string; x: number; y: number };
export const ROOM: Thing[] = [
  { id: "table", pic: "🪑", x: 50, y: 70 },
  { id: "cat", pic: "🐈", x: 50, y: 88 },
  { id: "lamp", pic: "💡", x: 85, y: 15 },
  { id: "plant", pic: "🪴", x: 12, y: 70 },
  { id: "book", pic: "📕", x: 50, y: 52 },
  { id: "window", pic: "🪟", x: 20, y: 18 },
];
export const WHERE: Record<C, { q: string; model: string; means: string }[]> = {
  es: [
    { q: "Where's the cat?", model: "El gato está debajo de la silla.", means: "The cat is under the chair." },
    { q: "Where's the book?", model: "El libro está encima de la silla.", means: "The book is on the chair." },
    { q: "Where's the plant?", model: "La planta está a la izquierda de la silla.", means: "The plant is to the left of the chair." },
    { q: "Where's the lamp?", model: "La lámpara está arriba, a la derecha.", means: "The lamp is up on the right." },
    { q: "Where's the window?", model: "La ventana está arriba, a la izquierda.", means: "The window is up on the left." },
  ],
  en: [
    { q: "¿Dónde está el gato?", model: "The cat is under the chair.", means: "El gato está debajo de la silla." },
    { q: "¿Dónde está el libro?", model: "The book is on the chair.", means: "El libro está encima de la silla." },
    { q: "¿Dónde está la planta?", model: "The plant is to the left of the chair.", means: "La planta está a la izquierda de la silla." },
    { q: "¿Dónde está la lámpara?", model: "The lamp is at the top on the right.", means: "La lámpara está arriba a la derecha." },
    { q: "¿Dónde está la ventana?", model: "The window is at the top on the left.", means: "La ventana está arriba a la izquierda." },
  ],
};

/* #3 Shopping-list relay */
export const LISTS: Record<C, string[][]> = {
  es: [["pan", "leche", "huevos"], ["manzanas", "arroz", "café", "agua"], ["patatas", "cebollas", "pollo", "yogures", "pasta"]],
  en: [["bread", "milk", "eggs"], ["apples", "rice", "coffee", "water"], ["potatoes", "onions", "chicken", "yoghurts", "pasta"]],
};

/* #5 Clarify at work, #6 services, #7 official calls, #17 asking the teacher for help */
export const CLARIFY: Record<C, LineSet[]> = {
  es: [{ id: "vague", title: "When instructions are vague", lines: [["¿Para cuándo lo necesitas?", "When do you need it by?"], ["¿Te refieres al informe de ventas?", "Do you mean the sales report?"], ["¿Lo hago así o prefieres otra cosa?", "Shall I do it like this, or would you prefer something else?"], ["A ver si lo he entendido: ¿primero esto y luego aquello?", "Let me check I've got it: this first, then that?"]] }],
  en: [{ id: "vague", title: "Cuando las instrucciones no están claras", lines: [["When do you need it by?", "¿Para cuándo lo necesitas?"], ["Do you mean the sales report?", "¿Te refieres al informe de ventas?"], ["Shall I do it like this, or would you rather something else?", "¿Lo hago así o prefieres otra cosa?"], ["Just to check I've got it: this first, then that?", "Para ver si lo he entendido: ¿primero esto y luego aquello?"]] }],
};
export const SERVICES: Record<C, LineSet[]> = {
  es: [
    { id: "hair", title: "At the hairdresser's", lines: [["Quería cortarme un poco las puntas.", "I'd like a little off the ends."], ["No muy corto, por favor.", "Not too short, please."], ["¿Cuánto es?", "How much is it?"]] },
    { id: "gym", title: "At the gym", lines: [["¿A qué hora es la clase de yoga?", "What time is the yoga class?"], ["¿Hay que reservar?", "Do you have to book?"], ["Es mi primera vez.", "It's my first time."]] },
    { id: "dry", title: "At the dry cleaner's", lines: [["¿Para cuándo estaría?", "When would it be ready?"], ["Tiene una mancha aquí.", "It's got a stain here."], ["Vengo a recoger un abrigo.", "I'm here to pick up a coat."]] },
  ],
  en: [
    { id: "hair", title: "En la peluquería", lines: [["Just a trim, please.", "Solo las puntas, por favor."], ["Not too short, please.", "No muy corto, por favor."], ["How much do I owe you?", "¿Cuánto le debo?"]] },
    { id: "gym", title: "En el gimnasio", lines: [["What time's the yoga class?", "¿A qué hora es la clase de yoga?"], ["Do I need to book?", "¿Hay que reservar?"], ["It's my first time.", "Es mi primera vez."]] },
    { id: "dry", title: "En la tintorería", lines: [["When will it be ready?", "¿Para cuándo estará?"], ["There's a stain just here.", "Tiene una mancha aquí."], ["I'm here to collect a coat.", "Vengo a recoger un abrigo."]] },
  ],
};
export const OFFICIAL: Record<C, LineSet[]> = {
  es: [
    { id: "town", title: "The town hall", lines: [["Quería pedir cita previa para empadronarme.", "I'd like an appointment to register my address."], ["¿Qué documentos tengo que traer?", "What documents do I need to bring?"], ["¿Se puede hacer por internet?", "Can it be done online?"]] },
    { id: "bins", title: "Rubbish and recycling", lines: [["¿Qué día pasa el camión de la basura?", "Which day does the rubbish lorry come?"], ["¿Dónde se tira el vidrio?", "Where does glass go?"], ["El contenedor está lleno.", "The bin is full."]] },
  ],
  en: [
    { id: "council", title: "El ayuntamiento (the council)", lines: [["Hi, I'm calling about my council tax.", "Hola, llamo por el impuesto municipal."], ["I've just moved in and need to register.", "Me acabo de mudar y tengo que registrarme."], ["Can I do it online?", "¿Se puede hacer por internet?"]] },
    { id: "bins", title: "La basura y el reciclaje", lines: [["Which day are the bins collected?", "¿Qué día recogen la basura?"], ["Which bin does glass go in?", "¿En qué contenedor va el vidrio?"], ["My bin wasn't collected this week.", "Esta semana no han recogido mi basura."]] },
  ],
};
export const TEACHER_HELP: Record<C, LineSet[]> = {
  es: [
    { id: "maths", title: "Maths", lines: [["No entiendo este paso.", "I don't understand this step."], ["¿Me lo puedes explicar otra vez?", "Could you explain it again?"]] },
    { id: "science", title: "Science", lines: [["¿Qué significa esta palabra?", "What does this word mean?"], ["¿Lo hago solo o en pareja?", "Do I do it alone or in pairs?"]] },
    { id: "history", title: "History", lines: [["¿De qué año es esta fuente?", "What year is this source from?"], ["¿Cuántas causas tengo que dar?", "How many causes do I need to give?"]] },
    { id: "geography", title: "Geography", lines: [["¿Dónde está en el mapa?", "Where is it on the map?"], ["¿Puedo usar un ejemplo de España?", "Can I use an example from Spain?"]] },
  ],
  en: [
    { id: "maths", title: "Matemáticas", lines: [["I don't understand this step.", "No entiendo este paso."], ["Could you explain it again, please?", "¿Me lo puedes explicar otra vez?"]] },
    { id: "science", title: "Ciencias", lines: [["What does this word mean?", "¿Qué significa esta palabra?"], ["Do I do this on my own or in pairs?", "¿Lo hago solo o en pareja?"]] },
    { id: "history", title: "Historia", lines: [["What year is this source from?", "¿De qué año es esta fuente?"], ["How many causes do I need to give?", "¿Cuántas causas tengo que dar?"]] },
    { id: "geography", title: "Geografía", lines: [["Where is it on the map?", "¿Dónde está en el mapa?"], ["Can I use an example from Spain?", "¿Puedo usar un ejemplo de España?"]] },
  ],
};

/* #8 Voicemails: hear it, say back the key detail */
export const VOICEMAILS: Record<C, { id: string; message: string; ask: string; detail: string }[]> = {
  es: [
    { id: "dentist", message: "Hola, le llamamos de la clínica dental. Su cita ha cambiado al jueves a las cuatro. Gracias.", ask: "When is the new appointment?", detail: "el jueves a las cuatro" },
    { id: "parcel", message: "Buenas, soy el repartidor. He dejado el paquete con su vecina del segundo.", ask: "Where's the parcel?", detail: "con la vecina del segundo" },
    { id: "friend", message: "¡Hola! Soy Lucía. Quedamos en la plaza a las ocho, ¿vale? ¡Hasta luego!", ask: "Where and when are you meeting?", detail: "en la plaza a las ocho" },
  ],
  en: [
    { id: "dentist", message: "Hi, this is the dental surgery. Your appointment has moved to Thursday at four. Thanks.", ask: "¿Cuándo es la nueva cita?", detail: "Thursday at four" },
    { id: "parcel", message: "Hiya, it's the delivery driver. I've left your parcel with your neighbour at number twelve.", ask: "¿Dónde está el paquete?", detail: "with the neighbour at number twelve" },
    { id: "friend", message: "Hi! It's Priya. Let's meet outside the station at eight, OK? See you later!", ask: "¿Dónde y cuándo quedáis?", detail: "outside the station at eight" },
  ],
};

/* #9 Overlap (quick back-and-forth in café noise), #10 sports commentary, #11 follow the directions */
export const OVERLAP: Record<C, Listen[]> = {
  es: [
    { id: "o1", lines: [{ who: "a", t: "¿Vienes?" }, { who: "b", t: "Sí, sí, espera." }, { who: "a", t: "¡Que perdemos el tren!" }, { who: "b", t: "¡Ya voy!" }], q: "What's the hurry?", options: ["They'll miss the train.", "The shop is closing.", "It's raining."], answer: 0 },
    { id: "o2", lines: [{ who: "a", t: "Yo pago." }, { who: "b", t: "No, no, hoy invito yo." }, { who: "a", t: "Bueno, la próxima es mía." }], q: "Who pays today?", options: ["The first speaker", "The second speaker", "They split it"], answer: 1 },
  ],
  en: [
    { id: "o1", lines: [{ who: "a", t: "You coming?" }, { who: "b", t: "Yeah, yeah, hang on." }, { who: "a", t: "We'll miss the train!" }, { who: "b", t: "I'm coming!" }], q: "¿Por qué tienen prisa?", options: ["Van a perder el tren.", "Cierra la tienda.", "Está lloviendo."], answer: 0 },
    { id: "o2", lines: [{ who: "a", t: "I'll get this." }, { who: "b", t: "No, no, it's on me today." }, { who: "a", t: "Fine, next one's mine." }], q: "¿Quién paga hoy?", options: ["El primero", "El segundo", "A medias"], answer: 1 },
  ],
};
export const SPORTS: Record<C, Listen[]> = {
  es: [
    { id: "s1", lines: [{ who: "b", t: "¡Gol, gol, gol! El equipo local marca en el último minuto. Dos a uno." }], q: "What's the score?", options: ["One-one", "Two-one", "Three-two"], answer: 1 },
    { id: "s2", lines: [{ who: "b", t: "Tarjeta roja para el número diez. Su equipo se queda con diez jugadores." }], q: "What happened?", options: ["A goal", "A red card", "A penalty"], answer: 1 },
  ],
  en: [
    { id: "s1", lines: [{ who: "b", t: "And it's in! A last-minute winner for the home side. Two-one it finishes." }], q: "¿Cómo terminó?", options: ["Uno a uno", "Dos a uno", "Tres a dos"], answer: 1 },
    { id: "s2", lines: [{ who: "b", t: "Straight red for the number ten. They're down to ten men." }], q: "¿Qué ha pasado?", options: ["Un gol", "Una tarjeta roja", "Un penalti"], answer: 1 },
  ],
};
export type Place = { id: string; pic: string; x: number; y: number };
export const TOWN: Place[] = [
  { id: "station", pic: "🚉", x: 10, y: 80 },
  { id: "cafe", pic: "☕", x: 50, y: 80 },
  { id: "park", pic: "🌳", x: 90, y: 80 },
  { id: "library", pic: "📚", x: 10, y: 20 },
  { id: "church", pic: "⛪", x: 50, y: 20 },
  { id: "market", pic: "🛒", x: 90, y: 20 },
];
export const ROUTES: Record<C, Listen[]> = {
  es: [
    { id: "r1", lines: [{ who: "a", t: "Sal de la estación, sigue recto y es el segundo sitio a la derecha." }], q: "Where do you end up?", options: ["The café", "The park", "The library"], answer: 1 },
    { id: "r2", lines: [{ who: "a", t: "Desde la estación, sube todo recto hacia el norte." }], q: "Where do you end up?", options: ["The library", "The market", "The church"], answer: 0 },
  ],
  en: [
    { id: "r1", lines: [{ who: "a", t: "Come out of the station, go straight on, and it's the second place on your right." }], q: "¿A dónde llegas?", options: ["A la cafetería", "Al parque", "A la biblioteca"], answer: 1 },
    { id: "r2", lines: [{ who: "a", t: "From the station, head straight up, north." }], q: "¿A dónde llegas?", options: ["A la biblioteca", "Al mercado", "A la iglesia"], answer: 0 },
  ],
};

/* #13 Label the diagram: drawn with simple shapes; numbered parts */
export const DIAGRAMS: { id: string; title: [string, string]; parts: { n: number; x: number; y: number; es: string; en: string }[] }[] = [
  { id: "cell", title: ["La célula", "The cell"], parts: [{ n: 1, x: 50, y: 50, es: "el núcleo", en: "the nucleus" }, { n: 2, x: 88, y: 50, es: "la membrana", en: "the membrane" }, { n: 3, x: 30, y: 72, es: "el citoplasma", en: "the cytoplasm" }] },
  { id: "volcano", title: ["El volcán", "The volcano"], parts: [{ n: 1, x: 50, y: 18, es: "la nube de ceniza", en: "the ash cloud" }, { n: 2, x: 50, y: 38, es: "el cráter", en: "the crater" }, { n: 3, x: 66, y: 60, es: "la lava", en: "the lava" }, { n: 4, x: 50, y: 88, es: "la cámara magmática", en: "the magma chamber" }] },
  { id: "circuit", title: ["El circuito", "The circuit"], parts: [{ n: 1, x: 18, y: 50, es: "la pila", en: "the battery" }, { n: 2, x: 50, y: 14, es: "la bombilla", en: "the bulb" }, { n: 3, x: 82, y: 50, es: "el interruptor", en: "the switch" }, { n: 4, x: 50, y: 86, es: "el cable", en: "the wire" }] },
];

/* #14 History timeline: hear the date, say what happened */
export const TIMELINE: { year: string; es: string; en: string }[] = [
  { year: "1066", es: "La batalla de Hastings.", en: "The Battle of Hastings." },
  { year: "1348", es: "Llega la peste negra a Inglaterra.", en: "The Black Death reaches England." },
  { year: "1588", es: "Inglaterra derrota a la Armada española.", en: "England defeats the Spanish Armada." },
  { year: "1914", es: "Empieza la Primera Guerra Mundial.", en: "The First World War begins." },
  { year: "1989", es: "Cae el muro de Berlín.", en: "The Berlin Wall falls." },
];

/* #15 Compass and map */
export const COMPASS: { id: string; pic: string; x: number; y: number; es: string; en: string; where: [string, string] }[] = [
  { id: "church", pic: "⛪", x: 50, y: 12, es: "La iglesia está en el norte.", en: "The church is in the north.", where: ["la iglesia", "the church"] },
  { id: "beach", pic: "🏖️", x: 50, y: 88, es: "La playa está en el sur.", en: "The beach is in the south.", where: ["la playa", "the beach"] },
  { id: "farm", pic: "🐄", x: 88, y: 50, es: "La granja está en el este.", en: "The farm is in the east.", where: ["la granja", "the farm"] },
  { id: "forest", pic: "🌲", x: 12, y: 50, es: "El bosque está en el oeste.", en: "The forest is in the west.", where: ["el bosque", "the forest"] },
];

/* #21 Three goals for the week (ideas to pick from, or write your own) */
export const GOAL_IDEAS: Record<C, string[]> = {
  es: ["Order something in Spanish", "Do three 5-minute sessions", "Finish one conversation", "Try the bedtime recap twice"],
  en: ["Pedir algo en inglés", "Hacer tres sesiones de 5 minutos", "Terminar una conversación", "Probar dos veces el repaso de la noche"],
};

/* #30 Portuguese numbers and prices (the pilot) */
export const PT_NUMBERS: { pt: string; en: string; sounds: string }[] = [
  { pt: "Quatro, cinco, seis.", en: "Four, five, six.", sounds: "KWAH-troo, SEENG-koo, saysh" },
  { pt: "Sete, oito, nove, dez.", en: "Seven, eight, nine, ten.", sounds: "SET, OY-too, NOV, desh" },
  { pt: "Vinte euros.", en: "Twenty euros.", sounds: "VEENT EH-oo-roosh" },
  { pt: "Um euro e cinquenta.", en: "One euro fifty.", sounds: "oong EH-oo-roo ee seen-KWEN-tuh" },
  { pt: "Quanto é ao todo?", en: "How much is it altogether?", sounds: "KWAN-too eh ow TOH-doo" },
  { pt: "Tem troco de cinquenta?", en: "Have you got change for fifty?", sounds: "tayng TROH-koo duh seen-KWEN-tuh" },
];
