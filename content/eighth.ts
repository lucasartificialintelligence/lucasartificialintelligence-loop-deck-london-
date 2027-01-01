/**
 * The eighth set (1 Jan): branching conversations (#1), intonation pairs (#11) and countdown plans for any date (#20).
 * "es" = the Spanish course (English screens), "en" = the London English course (Spanish screens). No AI: answers
 * are matched by keywords, and there is always a way on when nothing matches. Invented names only.
 */
type C = "en" | "es";

/* ---------- #1 Branching conversations ---------- */
export type Choice = { keys: string[]; next: string; model: string; gloss: string };
export type Node = { them: string; gloss: string; choices: Choice[]; end?: boolean };
export type Branch = { id: string; title: string; start: string; nodes: Record<string, Node> };

export const BRANCHES: Record<C, Branch[]> = {
  es: [
    {
      id: "cafe",
      title: "At a café in Madrid",
      start: "a",
      nodes: {
        a: { them: "¡Hola! ¿Qué te pongo?", gloss: "Hi! What can I get you?", choices: [
          { keys: ["café", "cortado", "con leche"], next: "coffee", model: "Un café con leche, por favor.", gloss: "A white coffee, please." },
          { keys: ["agua", "zumo", "té"], next: "other", model: "Un agua, por favor.", gloss: "A water, please." },
          { keys: ["carta", "qué tiene", "qué hay"], next: "menu", model: "¿Qué tiene?", gloss: "What have you got?" },
        ] },
        menu: { them: "Tenemos café, zumos y tostadas.", gloss: "We've got coffee, juices and toast.", choices: [
          { keys: ["tostada"], next: "toast", model: "Una tostada, por favor.", gloss: "Some toast, please." },
          { keys: ["café", "zumo"], next: "coffee", model: "Un zumo, por favor.", gloss: "A juice, please." },
        ] },
        coffee: { them: "Muy bien. ¿Algo de comer?", gloss: "Great. Anything to eat?", choices: [
          { keys: ["tostada", "croissant", "cruasán"], next: "toast", model: "Sí, una tostada.", gloss: "Yes, some toast." },
          { keys: ["no", "nada"], next: "pay", model: "No, nada más, gracias.", gloss: "No, nothing else, thanks." },
        ] },
        other: { them: "Aquí tienes. ¿Algo más?", gloss: "Here you are. Anything else?", choices: [
          { keys: ["no", "nada"], next: "pay", model: "No, gracias.", gloss: "No, thanks." },
          { keys: ["café"], next: "coffee", model: "Y un café, por favor.", gloss: "And a coffee, please." },
        ] },
        toast: { them: "¿Con tomate o con mantequilla?", gloss: "With tomato or butter?", choices: [
          { keys: ["tomate"], next: "pay", model: "Con tomate.", gloss: "With tomato." },
          { keys: ["mantequilla"], next: "pay", model: "Con mantequilla.", gloss: "With butter." },
        ] },
        pay: { them: "Vale. ¿Pagas con tarjeta?", gloss: "OK. Paying by card?", choices: [
          { keys: ["sí", "tarjeta"], next: "bye", model: "Sí, con tarjeta.", gloss: "Yes, by card." },
          { keys: ["efectivo", "no"], next: "bye", model: "No, en efectivo.", gloss: "No, cash." },
        ] },
        bye: { them: "Perfecto. ¡Que aproveche!", gloss: "Perfect. Enjoy!", choices: [], end: true },
      },
    },
    {
      id: "neighbour",
      title: "Meeting a neighbour",
      start: "a",
      nodes: {
        a: { them: "¡Hola! Eres nuevo en el edificio, ¿no?", gloss: "Hi! You're new in the building, aren't you?", choices: [
          { keys: ["sí", "nuevo", "nueva", "llegué"], next: "where", model: "Sí, llegué la semana pasada.", gloss: "Yes, I arrived last week." },
          { keys: ["no", "hace"], next: "long", model: "No, vivo aquí hace un año.", gloss: "No, I've lived here a year." },
        ] },
        where: { them: "¡Bienvenido! ¿De dónde eres?", gloss: "Welcome! Where are you from?", choices: [
          { keys: ["soy de", "inglaterra", "londres", "escocia", "irlanda"], next: "work", model: "Soy de Londres.", gloss: "I'm from London." },
        ] },
        long: { them: "¡Ah, perdona! ¿En qué piso vives?", gloss: "Oh, sorry! Which floor do you live on?", choices: [
          { keys: ["primero", "segundo", "tercero", "cuarto", "piso"], next: "work", model: "En el tercero.", gloss: "On the third." },
        ] },
        work: { them: "¿Y a qué te dedicas?", gloss: "And what do you do?", choices: [
          { keys: ["trabajo", "soy", "estudio"], next: "bye", model: "Trabajo en una oficina.", gloss: "I work in an office." },
        ] },
        bye: { them: "Encantada. Si necesitas algo, estoy en el segundo.", gloss: "Nice to meet you. If you need anything, I'm on the second floor.", choices: [], end: true },
      },
    },
  ],
  en: [
    {
      id: "cafe",
      title: "En una cafetería de Londres",
      start: "a",
      nodes: {
        a: { them: "Hiya, what can I get you?", gloss: "Hola, ¿qué te pongo?", choices: [
          { keys: ["coffee", "latte", "cappuccino", "americano"], next: "size", model: "Could I have a latte, please?", gloss: "¿Me pones un latte?" },
          { keys: ["tea"], next: "tea", model: "A tea, please.", gloss: "Un té, por favor." },
          { keys: ["what", "have", "menu"], next: "menu", model: "What have you got?", gloss: "¿Qué tenéis?" },
        ] },
        menu: { them: "We've got coffees, teas and some pastries.", gloss: "Tenemos cafés, tés y bollería.", choices: [
          { keys: ["coffee", "latte"], next: "size", model: "A latte, please.", gloss: "Un latte, por favor." },
          { keys: ["tea"], next: "tea", model: "A tea, please.", gloss: "Un té, por favor." },
        ] },
        size: { them: "Sure. Small or large?", gloss: "Claro. ¿Pequeño o grande?", choices: [
          { keys: ["small", "regular"], next: "here", model: "Small, please.", gloss: "Pequeño, por favor." },
          { keys: ["large", "big"], next: "here", model: "Large, please.", gloss: "Grande, por favor." },
        ] },
        tea: { them: "Milk and sugar?", gloss: "¿Con leche y azúcar?", choices: [
          { keys: ["milk", "yes", "please"], next: "here", model: "Just milk, please.", gloss: "Solo leche, por favor." },
          { keys: ["no", "black"], next: "here", model: "No, just black.", gloss: "No, solo." },
        ] },
        here: { them: "Eat in or take away?", gloss: "¿Para tomar aquí o para llevar?", choices: [
          { keys: ["here", "in"], next: "bye", model: "Eat in, please.", gloss: "Para tomar aquí." },
          { keys: ["take", "away", "go"], next: "bye", model: "To take away, please.", gloss: "Para llevar." },
        ] },
        bye: { them: "Lovely, that's with you in a sec.", gloss: "Perfecto, enseguida te lo doy.", choices: [], end: true },
      },
    },
    {
      id: "neighbour",
      title: "Conocer a un vecino",
      start: "a",
      nodes: {
        a: { them: "Hi! You've just moved in, haven't you?", gloss: "¡Hola! Te acabas de mudar, ¿no?", choices: [
          { keys: ["yes", "yeah", "just", "week"], next: "where", model: "Yes, I moved in last week.", gloss: "Sí, la semana pasada." },
          { keys: ["no", "year", "ages"], next: "long", model: "No, I've been here a year.", gloss: "No, llevo aquí un año." },
        ] },
        where: { them: "Welcome! Where are you from?", gloss: "¡Bienvenido! ¿De dónde eres?", choices: [
          { keys: ["from", "spain", "colombia", "mexico", "madrid"], next: "work", model: "I'm from Colombia.", gloss: "Soy de Colombia." },
        ] },
        long: { them: "Oh, sorry! Which flat are you in?", gloss: "¡Ay, perdona! ¿En qué piso estás?", choices: [
          { keys: ["flat", "number", "floor"], next: "work", model: "I'm in flat four.", gloss: "Estoy en el piso cuatro." },
        ] },
        work: { them: "And what do you do?", gloss: "¿Y a qué te dedicas?", choices: [
          { keys: ["work", "i'm a", "study", "nurse", "chef"], next: "bye", model: "I work in a hotel.", gloss: "Trabajo en un hotel." },
        ] },
        bye: { them: "Nice to meet you. Give me a knock if you need anything.", gloss: "Encantada. Llama a mi puerta si necesitas algo.", choices: [], end: true },
      },
    },
  ],
};
/** Which choice an answer matches (first keyword hit), or null. */
export function pickChoice(node: Node, said: string): Choice | null {
  const s = said.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const n = (k: string) => k.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return node.choices.find((c) => c.keys.some((k) => s.includes(n(k)))) ?? null;
}

/* ---------- #11 Intonation pairs ---------- */
export const INTONATION: Record<C, { line: string; gloss: string; shape: "rise" | "fall"; note: string }[]> = {
  es: [
    { line: "Tienes hambre.", gloss: "You're hungry. (statement)", shape: "fall", note: "A statement falls at the end." },
    { line: "¿Tienes hambre?", gloss: "Are you hungry? (question)", shape: "rise", note: "A yes/no question rises: same words, different tune." },
    { line: "Vienes mañana.", gloss: "You're coming tomorrow.", shape: "fall", note: "Falls: you're telling." },
    { line: "¿Vienes mañana?", gloss: "Are you coming tomorrow?", shape: "rise", note: "Rises: you're asking." },
    { line: "¿Dónde vives?", gloss: "Where do you live?", shape: "fall", note: "Questions with a question word (dónde, qué) usually fall." },
  ],
  en: [
    { line: "You're coming.", gloss: "Vienes. (afirmación)", shape: "fall", note: "La afirmación baja al final." },
    { line: "You're coming?", gloss: "¿Vienes? (sorpresa o pregunta)", shape: "rise", note: "Sube: mismas palabras, otra música." },
    { line: "Is it far?", gloss: "¿Está lejos?", shape: "rise", note: "Las preguntas de sí/no suelen subir." },
    { line: "Where are you from?", gloss: "¿De dónde eres?", shape: "fall", note: "Con where, what, how… suele bajar." },
    { line: "It's lovely, isn't it?", gloss: "Es precioso, ¿verdad?", shape: "fall", note: "Si buscas que te den la razón, la coletilla baja." },
  ],
};

/* ---------- #20 Countdown to any date ---------- */
export type EventKind = "interview" | "trip" | "move" | "exam" | "meeting";
export const EVENTS: Record<EventKind, { en: string; es: string }> = {
  interview: { en: "A job interview", es: "Una entrevista de trabajo" },
  trip: { en: "A trip", es: "Un viaje" },
  move: { en: "Moving there", es: "Una mudanza" },
  exam: { en: "A speaking exam", es: "Un examen oral" },
  meeting: { en: "An important meeting or call", es: "Una reunión o llamada importante" },
};
type Step = { title: string; href: string };
export const EVENT_STEPS: Record<C, Record<EventKind, Step[]>> = {
  es: {
    interview: [{ title: "Repair phrases", href: "/repair?c=es" }, { title: "Job interview pack", href: "/life/interview-es" }, { title: "A 30-second opinion", href: "/opinion?c=es" }, { title: "Asking questions", href: "/ask?c=es" }, { title: "Your workplace pack", href: "/work/hospitality?c=es" }, { title: "Say it another way", href: "/another-way?c=es" }, { title: "Review everything you missed", href: "/review?c=es" }],
    trip: [{ title: "Repair phrases", href: "/repair?c=es" }, { title: "Café and ordering", href: "/real-life?c=es" }, { title: "Numbers at speed", href: "/numbers?c=es" }, { title: "Directions", href: "/direcciones?c=es" }, { title: "Asking questions", href: "/ask?c=es" }, { title: "A bad phone line", href: "/bad-line?c=es" }, { title: "Review everything you missed", href: "/review?c=es" }],
    move: [{ title: "Repair phrases", href: "/repair?c=es" }, { title: "Offices and paperwork", href: "/offices?c=es" }, { title: "Meeting a neighbour", href: "/conversations?c=es" }, { title: "Numbers: phone numbers and dates", href: "/numbers?c=es" }, { title: "Madrid Life Pack", href: "/life/madrid" }, { title: "Politeness ladder", href: "/polite?c=es" }, { title: "Review everything you missed", href: "/review?c=es" }],
    exam: [{ title: "Repair phrases", href: "/repair?c=es" }, { title: "A 30-second opinion", href: "/opinion?c=es" }, { title: "Describe the picture", href: "/describe?c=es" }, { title: "Say it another way", href: "/another-way?c=es" }, { title: "Fillers: buy time", href: "/fillers?c=es" }, { title: "Official exams: what they ask", href: "/exams?c=es" }, { title: "Review everything you missed", href: "/review?c=es" }],
    meeting: [{ title: "Repair phrases", href: "/repair?c=es" }, { title: "A bad phone line", href: "/bad-line?c=es" }, { title: "Politeness ladder", href: "/polite?c=es" }, { title: "A 30-second opinion", href: "/opinion?c=es" }, { title: "Numbers at speed", href: "/numbers?c=es" }, { title: "Fillers: buy time", href: "/fillers?c=es" }, { title: "Review everything you missed", href: "/review?c=es" }],
  },
  en: {
    interview: [{ title: "Frases de rescate", href: "/repair" }, { title: "Entrevista de trabajo en el Reino Unido", href: "/life/interview-en" }, { title: "Tu opinión en 30 segundos", href: "/opinion" }, { title: "Hacer preguntas", href: "/ask" }, { title: "Tu pack de trabajo", href: "/work/reception" }, { title: "Dilo de otra forma", href: "/another-way" }, { title: "Repasa todo lo que fallaste", href: "/review" }],
    trip: [{ title: "Frases de rescate", href: "/repair" }, { title: "La cafetería y pedir", href: "/real-life" }, { title: "Números rápidos", href: "/numbers" }, { title: "Direcciones", href: "/direcciones" }, { title: "Hacer preguntas", href: "/ask" }, { title: "Mala línea", href: "/bad-line" }, { title: "Repasa todo lo que fallaste", href: "/review" }],
    move: [{ title: "Frases de rescate", href: "/repair" }, { title: "Vivir en Londres", href: "/life/london" }, { title: "Conocer a un vecino", href: "/conversations" }, { title: "Números: teléfonos y fechas", href: "/numbers" }, { title: "Trámites y oficinas", href: "/offices" }, { title: "Escalera de cortesía", href: "/polite" }, { title: "Repasa todo lo que fallaste", href: "/review" }],
    exam: [{ title: "Frases de rescate", href: "/repair" }, { title: "Tu opinión en 30 segundos", href: "/opinion" }, { title: "Describe la imagen", href: "/describe" }, { title: "Dilo de otra forma", href: "/another-way" }, { title: "Muletillas para ganar tiempo", href: "/fillers" }, { title: "Exámenes oficiales: qué piden", href: "/exams" }, { title: "Repasa todo lo que fallaste", href: "/review" }],
    meeting: [{ title: "Frases de rescate", href: "/repair" }, { title: "Mala línea", href: "/bad-line" }, { title: "Escalera de cortesía", href: "/polite" }, { title: "Tu opinión en 30 segundos", href: "/opinion" }, { title: "Números rápidos", href: "/numbers" }, { title: "Muletillas para ganar tiempo", href: "/fillers" }, { title: "Repasa todo lo que fallaste", href: "/review" }],
  },
};
/**
 * The plan worked back from the date: the last 7 days follow the event's steps one a day; before that, one step a
 * week, in the same order, so the week before is a second lap. Returns today's step index, days left, and the phase.
 */
export function countdown(date: string, today = new Date()): { daysLeft: number; phase: "past" | "final" | "weekly"; todayStep: number } | null {
  const t = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const d = Date.parse(`${date}T00:00:00Z`);
  if (Number.isNaN(d)) return null;
  const left = Math.round((d - t) / 86_400_000);
  if (left < 0) return { daysLeft: left, phase: "past", todayStep: -1 };
  if (left <= 6) return { daysLeft: left, phase: "final", todayStep: 6 - left };
  const weeksLeft = Math.ceil((left - 6) / 7);
  return { daysLeft: left, phase: "weekly", todayStep: Math.max(0, 7 - weeksLeft) % 7 };
}
