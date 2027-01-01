/**
 * The seventh set (1 Jan): content for the new drills (asking, numbers, opinions, another way, politeness, describe
 * the picture, bad line), teacher starters and speaking mats, and the trip crash course. "es" = the Spanish course
 * (explained in English); "en" = the London English course (explained in Spanish). Invented names only.
 */
type C = "en" | "es";
type Pair = [string, string];

/* #3 Asking, not answering: you hear the answer; you ask the question that gets it. */
export const ASK: Record<C, { answer: Pair; ask: Pair }[]> = {
  es: [
    { answer: ["Son las tres.", "It's three o'clock."], ask: ["¿Qué hora es?", "What time is it?"] },
    { answer: ["Cuesta diez euros.", "It costs ten euros."], ask: ["¿Cuánto cuesta?", "How much is it?"] },
    { answer: ["Está al final de la calle.", "It's at the end of the street."], ask: ["¿Dónde está?", "Where is it?"] },
    { answer: ["Me llamo Marta.", "My name's Marta."], ask: ["¿Cómo te llamas?", "What's your name?"] },
    { answer: ["Soy de Sevilla.", "I'm from Seville."], ask: ["¿De dónde eres?", "Where are you from?"] },
    { answer: ["Sale a las ocho.", "It leaves at eight."], ask: ["¿A qué hora sale?", "What time does it leave?"] },
    { answer: ["Sí, hay uno al lado.", "Yes, there's one next door."], ask: ["¿Hay una farmacia por aquí?", "Is there a chemist's near here?"] },
    { answer: ["Trabajo en un hotel.", "I work in a hotel."], ask: ["¿En qué trabajas?", "What do you do?"] },
  ],
  en: [
    { answer: ["It's half past three.", "Son las tres y media."], ask: ["What time is it?", "¿Qué hora es?"] },
    { answer: ["It's four pounds fifty.", "Son cuatro libras cincuenta."], ask: ["How much is it?", "¿Cuánto es?"] },
    { answer: ["It's just round the corner.", "Está a la vuelta de la esquina."], ask: ["Where is it?", "¿Dónde está?"] },
    { answer: ["I'm Sam.", "Soy Sam."], ask: ["What's your name?", "¿Cómo te llamas?"] },
    { answer: ["I'm from Leeds.", "Soy de Leeds."], ask: ["Where are you from?", "¿De dónde eres?"] },
    { answer: ["It goes from platform two.", "Sale del andén dos."], ask: ["Which platform is it?", "¿De qué andén sale?"] },
    { answer: ["Yes, there's one opposite.", "Sí, hay una enfrente."], ask: ["Is there a chemist near here?", "¿Hay una farmacia por aquí?"] },
    { answer: ["I'm a nurse.", "Soy enfermera."], ask: ["What do you do?", "¿A qué te dedicas?"] },
  ],
};

/* #4 Numbers at speed: generated, so there's always a new one. */
export type NumKind = "price" | "time" | "phone" | "date";
const ES_N = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
const EN_N = ["oh", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
const EN_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const ES_MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
/** A number item: what's said, and what to type (digits). r is a random function, so tests can fix it. */
export function numberItem(c: C, kind: NumKind, r: () => number = Math.random): { say: string; type: string } {
  const n = (max: number) => Math.floor(r() * max);
  if (kind === "price") {
    const a = 1 + n(49);
    const b = [0, 20, 50, 75, 95][n(5)]!;
    return c === "es" ? { say: b ? `${a} euros con ${b}` : `${a} euros`, type: b ? `${a},${String(b).padStart(2, "0")}` : `${a}` } : { say: b ? `${a} pounds ${b}` : `${a} pounds`, type: b ? `${a}.${String(b).padStart(2, "0")}` : `${a}` };
  }
  if (kind === "time") {
    const h = 1 + n(12);
    const m = [0, 15, 30, 45, 10, 20][n(6)]!;
    return { say: c === "es" ? (m ? `las ${h} y ${m}` : `las ${h} en punto`) : m ? `${h} ${m}` : `${h} o'clock`, type: `${h}:${String(m).padStart(2, "0")}` };
  }
  if (kind === "phone") {
    const d = Array.from({ length: 9 }, () => n(10));
    const words = d.map((x) => (c === "es" ? ES_N : EN_N)[x]).join(" ");
    return { say: words, type: d.join("") };
  }
  const day = 1 + n(28);
  const mo = n(12);
  return { say: c === "es" ? `el ${day} de ${ES_MONTHS[mo]}` : `the ${day}${day % 10 === 1 && day !== 11 ? "st" : day % 10 === 2 && day !== 12 ? "nd" : day % 10 === 3 && day !== 13 ? "rd" : "th"} of ${EN_MONTHS[mo]}`, type: `${day}/${mo + 1}` };
}
export const sameNumber = (a: string, b: string) => a.replace(/[\s.,:/-]/g, "") === b.replace(/[\s.,:/-]/g, "");

/* #6 Thirty-second opinion: a question, a starter and the reason words we listen for. */
export const OPINIONS: Record<C, { q: Pair; starter: string; because: string[] }[]> = {
  es: [
    { q: ["¿Prefieres la playa o la montaña?", "Beach or mountains?"], starter: "Prefiero… porque…", because: ["porque", "ya que", "como"] },
    { q: ["¿Es mejor vivir en el centro?", "Is it better to live in the centre?"], starter: "Creo que… porque…", because: ["porque", "ya que", "como"] },
    { q: ["¿Te gusta cocinar?", "Do you like cooking?"], starter: "Sí / No, porque…", because: ["porque", "ya que", "como"] },
    { q: ["¿Coche o transporte público?", "Car or public transport?"], starter: "Para mí… porque…", because: ["porque", "ya que", "como"] },
  ],
  en: [
    { q: ["Is London a good place to live?", "¿Londres es un buen sitio para vivir?"], starter: "I think… because…", because: ["because", "since", "cos", "as"] },
    { q: ["Working from home or the office?", "¿Teletrabajo u oficina?"], starter: "I'd rather… because…", because: ["because", "since", "cos", "as"] },
    { q: ["Tea or coffee?", "¿Té o café?"], starter: "Definitely… because…", because: ["because", "since", "cos", "as"] },
    { q: ["Should shops open on Sundays?", "¿Las tiendas deberían abrir los domingos?"], starter: "Personally… because…", because: ["because", "since", "cos", "as"] },
  ],
};
export const gaveReason = (c: C, said: string) => OPINIONS[c][0]!.because.some((w) => new RegExp(`\\b${w}\\b`, "i").test(said));

/* #7 Say it another way: now → yesterday → tomorrow. */
export const ANOTHER: Record<C, { now: Pair; past: string; future: string }[]> = {
  es: [
    { now: ["Como en casa.", "I eat at home."], past: "Ayer comí en casa.", future: "Mañana voy a comer en casa." },
    { now: ["Trabajo hasta las seis.", "I work until six."], past: "Ayer trabajé hasta las seis.", future: "Mañana voy a trabajar hasta las seis." },
    { now: ["Voy al gimnasio.", "I go to the gym."], past: "Ayer fui al gimnasio.", future: "Mañana voy a ir al gimnasio." },
    { now: ["Hablo con mi madre.", "I talk to my mum."], past: "Ayer hablé con mi madre.", future: "Mañana voy a hablar con mi madre." },
    { now: ["Tengo una reunión.", "I have a meeting."], past: "Ayer tuve una reunión.", future: "Mañana voy a tener una reunión." },
  ],
  en: [
    { now: ["I walk to work.", "Voy andando al trabajo."], past: "Yesterday I walked to work.", future: "Tomorrow I'm going to walk to work." },
    { now: ["I eat at home.", "Como en casa."], past: "Yesterday I ate at home.", future: "Tomorrow I'm going to eat at home." },
    { now: ["I see my friends.", "Veo a mis amigos."], past: "Yesterday I saw my friends.", future: "Tomorrow I'm going to see my friends." },
    { now: ["I have a meeting.", "Tengo una reunión."], past: "Yesterday I had a meeting.", future: "Tomorrow I'm going to have a meeting." },
    { now: ["I get the bus.", "Cojo el autobús."], past: "Yesterday I got the bus.", future: "Tomorrow I'm going to get the bus." },
  ],
};

/* #8 Politeness ladder: direct → polite → very polite. */
export const POLITE: Record<C, { en: string; steps: [string, string, string] }[]> = {
  es: [
    { en: "Asking for water", steps: ["Agua.", "¿Me pone un agua, por favor?", "¿Sería tan amable de traerme un agua?"] },
    { en: "Asking someone to move", steps: ["Muévete.", "¿Me dejas pasar?", "Perdone, ¿le importaría dejarme pasar?"] },
    { en: "Asking for help", steps: ["Ayúdame.", "¿Me ayudas, por favor?", "¿Podría ayudarme, por favor?"] },
    { en: "Saying no", steps: ["No.", "No, gracias.", "Muchas gracias, pero de momento no."] },
  ],
  en: [
    { en: "Pedir agua", steps: ["Water.", "Can I have some water, please?", "Would you mind bringing me some water?"] },
    { en: "Pedir paso", steps: ["Move.", "Can I just get past?", "Sorry, would you mind if I squeezed past?"] },
    { en: "Pedir ayuda", steps: ["Help me.", "Could you help me, please?", "I'm so sorry to bother you, but could you possibly help me?"] },
    { en: "Decir que no", steps: ["No.", "No, thanks.", "That's really kind, but I'm alright for now, thanks."] },
  ],
};

/* #9 Describe the picture: a drawn scene (no text on it) and the words we listen for. */
export const PICTURES: Record<C, { id: string; scene: "park" | "cafe" | "station"; prompt: string; words: string[] }[]> = {
  es: [
    { id: "park", scene: "park", prompt: "Describe the park: who's there, what's happening, the weather.", words: ["perro", "árbol", "sol", "banco", "niño", "niña", "parque", "hace"] },
    { id: "cafe", scene: "cafe", prompt: "Describe the café: the people, the table, what they're drinking.", words: ["café", "mesa", "taza", "camarero", "camarera", "hay", "bebe", "sentad"] },
    { id: "station", scene: "station", prompt: "Describe the station: the train, the clock, the people waiting.", words: ["tren", "reloj", "andén", "maleta", "espera", "hay", "gente", "son las"] },
  ],
  en: [
    { id: "park", scene: "park", prompt: "Describe el parque: quién hay, qué pasa, qué tiempo hace.", words: ["dog", "tree", "sun", "bench", "child", "kid", "park", "sunny"] },
    { id: "cafe", scene: "cafe", prompt: "Describe la cafetería: la gente, la mesa, qué beben.", words: ["coffee", "table", "cup", "waiter", "there's", "there are", "drinking", "sitting"] },
    { id: "station", scene: "station", prompt: "Describe la estación: el tren, el reloj, la gente esperando.", words: ["train", "clock", "platform", "suitcase", "waiting", "there's", "people", "o'clock"] },
  ],
};
export const wordsUsed = (said: string, words: string[]) => words.filter((w) => said.toLowerCase().includes(w.toLowerCase()));

/* #10 A bad phone line: lines you'd hear on a call or an intercom. */
export const BAD_LINE: Record<C, Pair[]> = {
  es: [["Le llamo de la clínica para confirmar su cita.", "I'm calling from the clinic to confirm your appointment."], ["¿Me oye? Se corta un poco.", "Can you hear me? It's breaking up a bit."], ["Suba al tercero, la puerta de la izquierda.", "Come up to the third floor, the door on the left."], ["Su pedido llega mañana por la mañana.", "Your order arrives tomorrow morning."]],
  en: [["Hi, it's the surgery calling about your appointment.", "Hola, le llamo del centro de salud por su cita."], ["Sorry, you're breaking up a bit.", "Perdona, se te corta un poco."], ["Come up to the second floor, first door on the right.", "Sube a la segunda planta, primera puerta a la derecha."], ["Your parcel's coming between ten and twelve.", "Su paquete llega entre las diez y las doce."]],
};

/* #20 Five-minute starters for teachers. */
export const STARTERS: Record<C, { title: string; how: string; lines: string[] }[]> = {
  es: [
    { title: "Numbers relay", how: "Seat 1 says a price, seat 2 says it back and adds one. Keep it moving.", lines: ["Cuesta cinco euros.", "Son las tres y media."] },
    { title: "Ask me anything", how: "Show an answer; the class asks the question that gets it.", lines: ["Soy de Madrid.", "Sale a las ocho."] },
    { title: "Three ways to ask", how: "Direct, polite, very polite: seats take one each.", lines: ["Agua.", "¿Me pone un agua, por favor?"] },
    { title: "Yesterday and tomorrow", how: "Say a line; next seat says it for yesterday; next for tomorrow.", lines: ["Como en casa.", "Ayer comí en casa."] },
    { title: "Thirty-second opinion", how: "One question; pairs take 30 seconds each, with one «porque».", lines: ["¿Playa o montaña?", "Prefiero… porque…"] },
  ],
  en: [
    { title: "Relevo de números", how: "El asiento 1 dice un precio, el 2 lo repite y suma uno.", lines: ["It's five pounds.", "It's half past three."] },
    { title: "Pregúntame", how: "Muestra una respuesta; la clase hace la pregunta.", lines: ["I'm from Leeds.", "It leaves at eight."] },
    { title: "Tres formas de pedir", how: "Directo, educado, muy educado: un asiento cada uno.", lines: ["Water.", "Could I have some water, please?"] },
    { title: "Ayer y mañana", how: "Una frase; el siguiente la dice en pasado; el otro en futuro.", lines: ["I walk to work.", "Yesterday I walked to work."] },
    { title: "Opinión en 30 segundos", how: "Una pregunta; parejas de 30 segundos, con un «because».", lines: ["Tea or coffee?", "I think… because…"] },
  ],
};

/* #21 Speaking mats per topic: prompts, starters, connectors. */
export const MATS: Record<C, { id: string; topic: string; prompts: string[]; starters: string[]; connectors: string[] }[]> = {
  es: [
    { id: "me", topic: "About me", prompts: ["¿Cómo te llamas?", "¿De dónde eres?", "¿Qué te gusta hacer?"], starters: ["Me llamo…", "Soy de…", "Me gusta…"], connectors: ["y", "pero", "también", "porque"] },
    { id: "food", topic: "Food", prompts: ["¿Qué comes normalmente?", "¿Cuál es tu comida favorita?", "¿Sabes cocinar?"], starters: ["Normalmente como…", "Mi comida favorita es…", "Sé hacer…"], connectors: ["además", "sin embargo", "por eso", "porque"] },
    { id: "town", topic: "My town", prompts: ["¿Cómo es tu ciudad?", "¿Qué hay?", "¿Qué falta?"], starters: ["Mi ciudad es…", "Hay…", "No hay…"], connectors: ["también", "pero", "en cambio", "por ejemplo"] },
    { id: "holidays", topic: "Holidays", prompts: ["¿Adónde fuiste?", "¿Qué hiciste?", "¿Adónde vas a ir?"], starters: ["Fui a…", "Visité…", "Voy a ir a…"], connectors: ["primero", "luego", "después", "al final"] },
  ],
  en: [
    { id: "me", topic: "Sobre mí", prompts: ["What's your name?", "Where are you from?", "What do you like doing?"], starters: ["I'm…", "I'm from…", "I like…"], connectors: ["and", "but", "also", "because"] },
    { id: "food", topic: "La comida", prompts: ["What do you usually eat?", "What's your favourite food?", "Can you cook?"], starters: ["I usually have…", "My favourite is…", "I can make…"], connectors: ["also", "however", "so", "because"] },
    { id: "town", topic: "Mi ciudad", prompts: ["What's your town like?", "What is there?", "What's missing?"], starters: ["It's…", "There's…", "There isn't…"], connectors: ["also", "but", "whereas", "for example"] },
    { id: "holidays", topic: "Vacaciones", prompts: ["Where did you go?", "What did you do?", "Where are you going next?"], starters: ["I went to…", "I visited…", "I'm going to…"], connectors: ["first", "then", "after that", "in the end"] },
  ],
};

/* #27 The 7-day crash course before a trip: the same fixed sessions, finishing the day you fly. */
export const CRASH: Record<C, { title: string; href: string }[]> = {
  es: [
    { title: "Repair phrases: slower, again, I don't understand", href: "/repair?c=es" },
    { title: "Café and ordering", href: "/real-life?c=es" },
    { title: "Numbers at speed: prices and times", href: "/numbers?c=es" },
    { title: "Directions", href: "/direcciones?c=es" },
    { title: "Asking questions", href: "/ask?c=es" },
    { title: "Phone calls on a bad line", href: "/bad-line?c=es" },
    { title: "Review: everything you missed this week", href: "/review?c=es" },
  ],
  en: [
    { title: "Frases de rescate: más despacio, otra vez, no entiendo", href: "/repair" },
    { title: "La cafetería y pedir", href: "/real-life" },
    { title: "Números rápidos: precios y horas", href: "/numbers" },
    { title: "Direcciones", href: "/direcciones" },
    { title: "Hacer preguntas", href: "/ask" },
    { title: "Llamadas con mala línea", href: "/bad-line" },
    { title: "Repaso: todo lo que fallaste esta semana", href: "/review" },
  ],
};
/** Day 1…7 for a flight date, or null if it's more than a week away or gone. */
export function crashDay(fly: string, today = new Date()): number | null {
  const t = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const f = Date.parse(`${fly}T00:00:00Z`);
  if (Number.isNaN(f)) return null;
  const left = Math.round((f - t) / 86_400_000);
  return left >= 0 && left <= 6 ? 7 - left : null;
}
