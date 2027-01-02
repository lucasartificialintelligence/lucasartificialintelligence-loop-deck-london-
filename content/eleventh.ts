/**
 * The eleventh set (2 Jan 2027): content. `es` = the Spain Spanish course (English screens), `en` = the London
 * English course (Spanish screens). Lines are [say, means]. Invented names; nothing vulgar; no medical doses; no
 * real account details; no exam board's wording.
 */
import type { Branch, Node } from "@/content/eighth";
import type { L, LineSet, Listen } from "@/content/tenth";

type C = "en" | "es";
type Ch = [keys: string[], next: string, model: string, gloss: string];
const conv = (id: string, title: string, nodes: Record<string, [string, string, Ch[]]>, bye: [string, string]): Branch => {
  const out: Record<string, Node> = {};
  for (const [k, [them, gloss, choices]] of Object.entries(nodes)) out[k] = { them, gloss, choices: choices.map(([keys, next, model, g]) => ({ keys, next, model, gloss: g })) };
  out.end = { them: bye[0], gloss: bye[1], choices: [], end: true };
  return { id, title, start: "a", nodes: out };
};

/* #1 Role-play with a twist: something goes wrong halfway */
export const TWISTS: Record<C, Branch[]> = {
  es: [
    conv("booking", "Your booking isn't there", {
      a: ["Buenas noches, ¿tiene reserva?", "Good evening, have you got a booking?", [[["sí", "reserva", "nombre"], "b", "Sí, a nombre de Harris, para dos.", "Yes, under Harris, for two."]]],
      b: ["Mmm… no la encuentro. ¿Seguro que era para hoy?", "Hmm… I can't find it. Are you sure it was for today?", [[["seguro", "sí", "hoy", "correo"], "c", "Sí, tengo el correo de confirmación aquí.", "Yes, I've got the confirmation email here."], [["no sé", "quizá", "mañana"], "c", "Vaya, no estoy seguro. ¿Puede mirar mañana?", "Oh, I'm not sure. Could you check tomorrow?"]]],
      c: ["Vale, lo siento mucho. Tengo una mesa en la terraza, ¿le va bien?", "OK, I'm so sorry. I've got a table on the terrace, is that OK?", [[["sí", "vale", "perfecto", "bien"], "end", "Sí, perfecto, gracias.", "Yes, perfect, thanks."], [["dentro", "frío", "no"], "end", "¿Hay algo dentro? Hace un poco de frío.", "Is there anything inside? It's a bit cold."]]],
    }, ["Ahora mismo se lo preparo.", "I'll get it ready for you now."]),
    conv("order", "The wrong order arrives", {
      a: ["Aquí tiene: una pizza de jamón.", "Here you are: a ham pizza.", [[["pedido", "pedí", "vegetal", "no es"], "b", "Perdone, yo pedí la vegetal.", "Sorry, I ordered the vegetable one."]]],
      b: ["¡Uy, perdone! ¿Se la cambio?", "Oops, sorry! Shall I change it?", [[["sí", "por favor", "cambie"], "c", "Sí, por favor.", "Yes, please."], [["no", "vale", "quedo"], "c", "No pasa nada, me quedo esta.", "It's fine, I'll keep this one."]]],
      c: ["Enseguida. Y el café se lo invitamos.", "Right away. And the coffee's on us.", [[["gracias", "muy amable"], "end", "¡Muy amable, gracias!", "That's very kind, thanks!"]]],
    }, ["¡Que aproveche!", "Enjoy your meal!"]),
  ],
  en: [
    conv("booking", "Tu reserva no aparece", {
      a: ["Good evening, have you got a booking?", "Buenas noches, ¿tiene reserva?", [[["yes", "booking", "name", "under"], "b", "Yes, it's under García, for two.", "Sí, a nombre de García, para dos."]]],
      b: ["Hmm, I can't see it. Are you sure it was for tonight?", "Mmm, no la veo. ¿Seguro que era para esta noche?", [[["sure", "yes", "tonight", "email"], "c", "Yes, I've got the confirmation email here.", "Sí, tengo aquí el correo de confirmación."], [["not sure", "maybe", "tomorrow"], "c", "Oh, I'm not sure. Could you check tomorrow?", "Vaya, no estoy seguro. ¿Puede mirar mañana?"]]],
      c: ["So sorry about that. I've got a table by the window, is that alright?", "Lo siento mucho. Tengo una mesa junto a la ventana, ¿le va bien?", [[["yes", "fine", "great", "perfect"], "end", "Yes, that's perfect, thanks.", "Sí, perfecto, gracias."], [["quiet", "else", "another"], "end", "Have you got anything a bit quieter?", "¿Tiene algo un poco más tranquilo?"]]],
    }, ["Lovely, follow me.", "Perfecto, acompáñenme."]),
    conv("order", "Te traen otro pedido", {
      a: ["Here you go: one chicken burger.", "Aquí tiene: una hamburguesa de pollo.", [[["ordered", "veggie", "not mine", "sorry"], "b", "Sorry, I ordered the veggie burger.", "Perdone, yo pedí la vegetariana."]]],
      b: ["Oh, I'm so sorry! Shall I swap it?", "¡Uy, perdone! ¿Se la cambio?", [[["yes", "please", "swap"], "c", "Yes, please.", "Sí, por favor."], [["no", "fine", "keep"], "c", "It's fine, I'll keep this one.", "No pasa nada, me quedo esta."]]],
      c: ["Of course. And the drinks are on us.", "Claro. Y las bebidas las invitamos.", [[["thanks", "kind"], "end", "That's really kind, thank you!", "¡Qué amables, gracias!"]]],
    }, ["Enjoy your meal!", "¡Que aproveche!"]),
  ],
};

/* #5 Give instructions */
export const INSTRUCTIONS: Record<C, LineSet[]> = {
  es: [
    { id: "tortilla", title: "A recipe: tortilla", lines: [["Primero, pela y corta las patatas.", "First, peel and slice the potatoes."], ["Luego, fríelas despacio con la cebolla.", "Then fry them slowly with the onion."], ["Después, mézclalas con los huevos batidos.", "Next, mix them with the beaten eggs."], ["Por último, cuájala por los dos lados.", "Finally, cook it on both sides."]] },
    { id: "way", title: "Directions to your flat", lines: [["Sal del metro y gira a la izquierda.", "Come out of the metro and turn left."], ["Sigue recto hasta la farmacia.", "Go straight on to the chemist's."], ["Cruza la calle en el semáforo.", "Cross the road at the lights."], ["Es el portal verde, tercer piso.", "It's the green door, third floor."]] },
    { id: "machine", title: "How to use the coffee machine", lines: [["Pon una cápsula aquí.", "Put a capsule in here."], ["Cierra la tapa.", "Close the lid."], ["Pulsa el botón grande.", "Press the big button."], ["Espera a que pare.", "Wait until it stops."]] },
  ],
  en: [
    { id: "tea", title: "Una receta: un té como en Londres", lines: [["First, boil the kettle.", "Primero, hierve el agua."], ["Then put a tea bag in the mug.", "Luego, pon una bolsita en la taza."], ["Pour the water and leave it for three minutes.", "Echa el agua y déjalo tres minutos."], ["Finally, take the bag out and add a bit of milk.", "Por último, saca la bolsita y añade un poco de leche."]] },
    { id: "way", title: "Cómo llegar a tu casa", lines: [["Come out of the station and turn left.", "Sal de la estación y gira a la izquierda."], ["Go straight on until you see a chemist's.", "Sigue recto hasta ver una farmacia."], ["Cross at the lights.", "Cruza en el semáforo."], ["It's the blue door, second floor.", "Es la puerta azul, segundo piso."]] },
    { id: "machine", title: "Cómo usar la cafetera", lines: [["Pop a capsule in here.", "Mete una cápsula aquí."], ["Close the lid.", "Cierra la tapa."], ["Press the big button.", "Pulsa el botón grande."], ["Wait till it stops.", "Espera a que pare."]] },
  ],
};

/* #6 Tongue-twister warm-ups, per hard sound (traditional, or written for Loop Deck) */
export const TWISTERS: Record<C, LineSet[]> = {
  es: [
    { id: "rr", title: "The rolled rr", lines: [["Erre con erre, guitarra; erre con erre, barril.", "A traditional rhyme for rr."], ["El perro de Rosa corre por la carretera.", "Rosa's dog runs along the road."]] },
    { id: "j", title: "The breathy j", lines: [["Juan juega con el jarro de la jirafa.", "Juan plays with the giraffe's jug."], ["Mi hijo trajo ajo rojo.", "My son brought red garlic."]] },
    { id: "z", title: "The soft z and c (Spain)", lines: [["Cinco zapatos en la cocina.", "Five shoes in the kitchen."], ["Hace sol en Zaragoza y Cáceres.", "It's sunny in Zaragoza and Cáceres."]] },
  ],
  en: [
    { id: "th", title: "La th", lines: [["Three thin thinkers thought a thousand thoughts.", "Tres pensadores delgados pensaron mil cosas."], ["This and that, these and those.", "Esto y aquello, estos y esos."]] },
    { id: "h", title: "La h suave", lines: [["Harry's happy horse has a huge head.", "El caballo feliz de Harry tiene una cabeza enorme."], ["How high is the hill?", "¿Qué altura tiene la colina?"]] },
    { id: "v", title: "La v y la b", lines: [["Very busy bees visit violet vines.", "Abejas muy ocupadas visitan viñas violetas."], ["Vicky's van is very big.", "La furgoneta de Vicky es muy grande."]] },
  ],
};

/* #7 Say it kinder: a blunt line, then the polite one to say */
export const KINDER: Record<C, { blunt: string; kind: string; means: string }[]> = {
  es: [
    { blunt: "Dame agua.", kind: "¿Me pones un vaso de agua, por favor?", means: "Could I have a glass of water, please?" },
    { blunt: "Esto está mal.", kind: "Perdona, creo que aquí hay un error.", means: "Sorry, I think there's a mistake here." },
    { blunt: "No quiero ir.", kind: "Gracias, pero esta vez no puedo.", means: "Thanks, but I can't make it this time." },
    { blunt: "Habla más bajo.", kind: "¿Te importa hablar un poco más bajo?", means: "Would you mind speaking a little more quietly?" },
    { blunt: "Muévete.", kind: "Perdona, ¿me dejas pasar?", means: "Excuse me, could I get past?" },
  ],
  en: [
    { blunt: "Give me water.", kind: "Could I get a glass of water, please?", means: "¿Me pone un vaso de agua, por favor?" },
    { blunt: "This is wrong.", kind: "Sorry, I think there might be a mistake here.", means: "Perdone, creo que aquí hay un error." },
    { blunt: "I don't want to come.", kind: "Thanks, but I can't make it this time.", means: "Gracias, pero esta vez no puedo." },
    { blunt: "Be quiet.", kind: "Would you mind keeping it down a bit?", means: "¿Te importaría hablar un poco más bajo?" },
    { blunt: "Move.", kind: "Sorry, could I just squeeze past?", means: "Perdona, ¿me dejas pasar?" },
  ],
};

/* #10 Radio-style news (invented) and #11 listening for feelings */
export const NEWS: Record<C, Listen[]> = {
  es: [
    { id: "weather", lines: [{ who: "a", t: "Buenos días. Hoy se esperan lluvias en el norte y mucho calor en el sur, con hasta treinta grados en Sevilla." }], q: "Where will it be hot?", options: ["In the north", "In the south", "Everywhere"], answer: 1 },
    { id: "metro", lines: [{ who: "a", t: "La línea dos del metro estará cerrada este fin de semana por obras. Habrá autobuses gratuitos." }], q: "What will there be instead of line two?", options: ["Free buses", "Taxis", "Nothing"], answer: 0 },
    { id: "festival", lines: [{ who: "a", t: "El festival de música del barrio empieza el viernes y la entrada es gratis para todos." }], q: "How much is the festival?", options: ["Ten euros", "It's free", "Only for children"], answer: 1 },
  ],
  en: [
    { id: "weather", lines: [{ who: "a", t: "Good morning. It'll be wet in the north today, but the south stays dry and bright, with highs of twenty-two." }], q: "¿Dónde no va a llover?", options: ["En el norte", "En el sur", "En ningún sitio"], answer: 1 },
    { id: "tube", lines: [{ who: "a", t: "Part of the Northern line will be closed this weekend for engineering works. Replacement buses will run." }], q: "¿Qué habrá en lugar del metro?", options: ["Autobuses", "Taxis", "Nada"], answer: 0 },
    { id: "market", lines: [{ who: "a", t: "The new market on the high street opens on Saturday, with free entry and live music all afternoon." }], q: "¿Cuánto cuesta entrar?", options: ["Cinco libras", "Es gratis", "Solo para socios"], answer: 1 },
  ],
};
export const FEELINGS: Record<C, Listen[]> = {
  es: [
    { id: "f1", lines: [{ who: "b", t: "¡No me lo puedo creer, me han dado el trabajo!" }], q: "How does he feel?", options: ["Delighted", "Annoyed", "Bored"], answer: 0 },
    { id: "f2", lines: [{ who: "a", t: "Otra vez tarde… llevo cuarenta minutos esperando." }], q: "How does she feel?", options: ["Happy", "Annoyed", "Scared"], answer: 1 },
    { id: "f3", lines: [{ who: "b", t: "Ya, claro, y yo soy el rey de España." }], q: "What's he doing?", options: ["Telling the truth", "Joking, not believing it", "Asking for help"], answer: 1 },
  ],
  en: [
    { id: "f1", lines: [{ who: "b", t: "I can't believe it, I got the job!" }], q: "¿Cómo se siente?", options: ["Contentísimo", "Molesto", "Aburrido"], answer: 0 },
    { id: "f2", lines: [{ who: "a", t: "Late again… I've been waiting forty minutes." }], q: "¿Cómo se siente?", options: ["Contenta", "Molesta", "Asustada"], answer: 1 },
    { id: "f3", lines: [{ who: "b", t: "Oh yeah, and I'm the King of England." }], q: "¿Qué hace?", options: ["Dice la verdad", "Bromea: no se lo cree", "Pide ayuda"], answer: 1 },
  ],
};

/* #17–19, #21 Life admin: the doctor's (no advice, no doses), renting, the bank (no real details), volunteering */
export const LIFE_ADMIN: Record<"doctor" | "renting" | "bank" | "volunteering", Record<C, LineSet[]>> = {
  doctor: {
    es: [
      { id: "symptoms", title: "Saying what's wrong", note: "For practice only: no medical advice here. In an emergency in Spain, call 112.", lines: [["Me duele la garganta desde hace tres días.", "My throat has hurt for three days."], ["Tengo fiebre y estoy muy cansado.", "I've got a temperature and I'm very tired."], ["Me mareo cuando me levanto.", "I feel dizzy when I stand up."], ["Soy alérgico a la penicilina.", "I'm allergic to penicillin."]] },
      { id: "ask", title: "Questions to ask", lines: [["¿Es algo grave?", "Is it serious?"], ["¿Cuándo tengo que volver?", "When should I come back?"], ["¿Me lo puede escribir, por favor?", "Could you write it down for me, please?"], ["¿Puede hablar más despacio?", "Could you speak more slowly?"]] },
    ],
    en: [
      { id: "symptoms", title: "Decir qué te pasa", note: "Solo para practicar: aquí no hay consejos médicos. En una urgencia en el Reino Unido, llama al 999; si no es urgente, al NHS 111.", lines: [["I've had a sore throat for three days.", "Me duele la garganta desde hace tres días."], ["I've got a temperature and I'm really tired.", "Tengo fiebre y estoy muy cansado."], ["I feel dizzy when I stand up.", "Me mareo al levantarme."], ["I'm allergic to penicillin.", "Soy alérgico a la penicilina."]] },
      { id: "ask", title: "Preguntas que hacer", lines: [["Is it anything serious?", "¿Es algo grave?"], ["When should I come back?", "¿Cuándo tengo que volver?"], ["Could you write that down for me?", "¿Me lo puede escribir?"], ["Could you say that more slowly, please?", "¿Puede decirlo más despacio?"]] },
    ],
  },
  renting: {
    es: [
      { id: "landlord", title: "Calling the landlord", lines: [["Hola, le llamo porque no funciona la calefacción.", "Hi, I'm calling because the heating isn't working."], ["Hay una gotera en el baño.", "There's a leak in the bathroom."], ["¿Cuándo puede venir alguien a mirarlo?", "When can someone come and look at it?"], ["Estaré en casa por la tarde.", "I'll be home in the afternoon."]] },
      { id: "bills", title: "Bills and readings", lines: [["Quería dar la lectura del contador.", "I'd like to give a meter reading."], ["Creo que la factura está mal.", "I think the bill is wrong."], ["¿Puedo pagar por domiciliación?", "Can I pay by direct debit?"], ["¿Cuándo vence el pago?", "When is the payment due?"]] },
    ],
    en: [
      { id: "landlord", title: "Llamar al casero", lines: [["Hi, I'm calling because the heating's not working.", "Hola, le llamo porque no funciona la calefacción."], ["There's a leak in the bathroom.", "Hay una gotera en el baño."], ["When could someone come and have a look?", "¿Cuándo puede venir alguien a mirarlo?"], ["I'll be in all afternoon.", "Estaré en casa toda la tarde."]] },
      { id: "bills", title: "Facturas y contadores", lines: [["I'd like to give a meter reading.", "Quería dar la lectura del contador."], ["I think there's a mistake on my bill.", "Creo que hay un error en la factura."], ["Can I pay by direct debit?", "¿Puedo pagar por domiciliación?"], ["When's the payment due?", "¿Cuándo hay que pagar?"]] },
    ],
  },
  bank: {
    es: [
      { id: "account", title: "Opening an account", note: "Practice only: never say or type real card numbers, PINs or passwords to anyone who calls you.", lines: [["Quería abrir una cuenta.", "I'd like to open an account."], ["¿Qué documentos necesito?", "What documents do I need?"], ["¿Hay comisiones?", "Are there any fees?"], ["¿Puedo usar la app del banco?", "Can I use the bank's app?"]] },
      { id: "lost", title: "A lost card", lines: [["He perdido mi tarjeta.", "I've lost my card."], ["Quiero bloquearla, por favor.", "I'd like to block it, please."], ["¿Cuándo me llega la nueva?", "When will the new one arrive?"], ["Hay un cargo que no reconozco.", "There's a payment I don't recognise."]] },
    ],
    en: [
      { id: "account", title: "Abrir una cuenta", note: "Solo para practicar: nunca digas ni escribas números de tarjeta, PIN o contraseñas reales a quien te llame.", lines: [["I'd like to open an account, please.", "Quería abrir una cuenta."], ["What documents do I need to bring?", "¿Qué documentos tengo que traer?"], ["Are there any fees?", "¿Hay comisiones?"], ["Can I manage it on the app?", "¿Lo puedo llevar desde la app?"]] },
      { id: "lost", title: "Una tarjeta perdida", lines: [["I've lost my card.", "He perdido mi tarjeta."], ["Could you cancel it, please?", "¿Me la pueden cancelar?"], ["When will the new one come?", "¿Cuándo llega la nueva?"], ["There's a payment I don't recognise.", "Hay un pago que no reconozco."]] },
    ],
  },
  volunteering: {
    es: [
      { id: "join", title: "Joining in", lines: [["Me gustaría ayudar como voluntario.", "I'd like to help as a volunteer."], ["¿Qué días necesitáis gente?", "Which days do you need people?"], ["Puedo venir los sábados por la mañana.", "I can come on Saturday mornings."], ["¿Hay un club de lectura en la biblioteca?", "Is there a book club at the library?"]] },
    ],
    en: [
      { id: "join", title: "Apuntarse", lines: [["I'd love to help out as a volunteer.", "Me gustaría ayudar como voluntario."], ["Which days do you need people?", "¿Qué días necesitáis gente?"], ["I can do Saturday mornings.", "Puedo los sábados por la mañana."], ["Is there a book club at the library?", "¿Hay un club de lectura en la biblioteca?"]] },
    ],
  },
};

/* #13 Science practical phrases, safety first; #14 maths word problems read aloud; #16 subject quiz by voice */
export const PRACTICAL: L[] = [
  ["Put your goggles on before you start.", "Ponte las gafas antes de empezar."],
  ["Tie long hair back.", "Recógete el pelo largo."],
  ["Stand up while you use the Bunsen burner.", "Quédate de pie mientras usas el mechero Bunsen."],
  ["Measure 20 millilitres of water.", "Mide veinte mililitros de agua."],
  ["Heat it gently and stir.", "Caliéntalo despacio y remueve."],
  ["Record the temperature every minute.", "Anota la temperatura cada minuto."],
  ["Tell the teacher straight away if anything spills.", "Avisa al profesor enseguida si se derrama algo."],
  ["Wash your hands at the end.", "Lávate las manos al final."],
];
export const WORD_PROBLEMS: { problem: [string, string]; working: [string, string] }[] = [
  { problem: ["Sam buys three pens at two pounds each. How much does he spend?", "Sam compra tres bolis a dos libras cada uno. ¿Cuánto gasta?"], working: ["Three times two is six, so six pounds.", "Tres por dos son seis, así que seis libras."] },
  { problem: ["A train leaves at ten past nine and takes forty minutes. When does it arrive?", "Un tren sale a las nueve y diez y tarda cuarenta minutos. ¿A qué hora llega?"], working: ["Ten past nine plus forty minutes is ten to ten.", "Las nueve y diez más cuarenta minutos son las diez menos diez."] },
  { problem: ["A jacket costs eighty pounds with twenty-five per cent off. What's the new price?", "Una chaqueta cuesta ochenta libras con un veinticinco por ciento de descuento. ¿Cuál es el precio nuevo?"], working: ["A quarter of eighty is twenty, so sixty pounds.", "Un cuarto de ochenta es veinte, así que sesenta libras."] },
  { problem: ["A rectangle is six centimetres long and four wide. What's its area?", "Un rectángulo mide seis centímetros de largo y cuatro de ancho. ¿Cuál es su área?"], working: ["Six times four is twenty-four square centimetres.", "Seis por cuatro son veinticuatro centímetros cuadrados."] },
];

/* #15 A newcomer's first week at a UK school (for the pupil and their buddy) */
export const FIRST_WEEK: { day: string; dia: string; goal: [string, string]; lines: L[] }[] = [
  { day: "Monday", dia: "Lunes", goal: ["Say hello and your name.", "Saluda y di tu nombre."], lines: [["Hi, I'm new.", "Hola, soy nuevo/a."], ["Where's my classroom?", "¿Dónde está mi clase?"], ["Can you help me, please?", "¿Me ayudas, por favor?"]] },
  { day: "Tuesday", dia: "Martes", goal: ["Ask for the toilet and the canteen.", "Pregunta por el baño y el comedor."], lines: [["Can I go to the toilet, please?", "¿Puedo ir al baño, por favor?"], ["Where's the canteen?", "¿Dónde está el comedor?"], ["What time is lunch?", "¿A qué hora es la comida?"]] },
  { day: "Wednesday", dia: "Miércoles", goal: ["Say when you don't understand.", "Di cuando no entiendes."], lines: [["Sorry, I don't understand.", "Perdona, no entiendo."], ["Can you say it again, please?", "¿Puedes repetirlo, por favor?"], ["What does this word mean?", "¿Qué significa esta palabra?"]] },
  { day: "Thursday", dia: "Jueves", goal: ["Ask for things you need in class.", "Pide lo que necesitas en clase."], lines: [["Can I borrow a pencil?", "¿Me dejas un lápiz?"], ["Which page are we on?", "¿En qué página estamos?"], ["Is this homework?", "¿Esto son deberes?"]] },
  { day: "Friday", dia: "Viernes", goal: ["Chat with a classmate.", "Habla con un compañero."], lines: [["What's your favourite subject?", "¿Cuál es tu asignatura favorita?"], ["Do you want to play at break?", "¿Quieres jugar en el recreo?"], ["See you on Monday!", "¡Hasta el lunes!"]] },
];

/* #27 Homework by code: a fixed menu; the code is the list of item numbers, nothing about anyone */
export const HOMEWORK_MENU: { href: string; en: string; es: string }[] = [
  { href: "/subjects", en: "School subjects", es: "Asignaturas" },
  { href: "/subjects/command-words", en: "Instruction words", es: "Palabras de las preguntas" },
  { href: "/review", en: "Your review", es: "Tu repaso" },
  { href: "/conversations", en: "A conversation", es: "Una conversación" },
  { href: "/quickfire", en: "Quick-fire round", es: "Ronda rápida" },
  { href: "/build-longer", en: "Build it longer", es: "Alárgala" },
  { href: "/signs", en: "Read signs aloud", es: "Lee carteles" },
  { href: "/numbers", en: "Numbers at speed", es: "Números rápidos" },
  { href: "/picture-story", en: "Story from pictures", es: "Historia con dibujos" },
  { href: "/my-day", en: "Describe your day", es: "Describe tu día" },
  { href: "/ask-back", en: "Ask one back", es: "Pregunta tú también" },
  { href: "/announcements", en: "Announcements", es: "Anuncios" },
  { href: "/overheard", en: "Overheard", es: "Conversaciones al vuelo" },
  { href: "/twisters", en: "Tongue twisters", es: "Trabalenguas" },
  { href: "/say-it-kinder", en: "Say it kinder", es: "Dilo con más tacto" },
  { href: "/subjects/quiz", en: "Subject word quiz", es: "Concurso de palabras" },
];
/** "HW-3-7-12" → the menu items; unknown or repeated numbers are dropped. The code carries no personal data. */
export function encodeHomework(items: number[]): string {
  return `HW-${[...new Set(items)].filter((n) => n >= 1 && n <= HOMEWORK_MENU.length).sort((a, b) => a - b).join("-")}`;
}
export function decodeHomework(code: string): number[] {
  const m = code.trim().toUpperCase().match(/^HW((?:-\d{1,2})+)$/);
  if (!m) return [];
  return [...new Set(m[1]!.split("-").filter(Boolean).map(Number))].filter((n) => n >= 1 && n <= HOMEWORK_MENU.length);
}

/* #23 Quiet milestones */
export const MILESTONES = [10, 50, 100, 250, 500, 1000, 2500];
export function milestonesReached(lines: number): { at: number; done: boolean }[] {
  return MILESTONES.map((at) => ({ at, done: lines >= at }));
}
