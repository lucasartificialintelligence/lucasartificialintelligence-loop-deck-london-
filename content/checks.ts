import type { Lesson } from "@/lib/types";

/**
 * The placement check and the spoken checkpoints. Field tests, not exams: the same earphones, the same voices, a score
 * at the end, and the readiness radar in Mi progreso. Checkpoint 3 (after module 12) comes with modules 9–12.
 */

/** Six spoken prompts, about a minute: modules 1–4, then 5–8, then a fast London line. Ids pl1–pl6 (lib/placement.ts). */
export const PLACEMENT: Lesson = {
  id: "placement",
  module: 0,
  track: "check",
  title: "Where do I start?",
  titleEs: "¿Por dónde empiezo?",
  goalEs: "Seis respuestas en voz alta, un minuto. Te decimos en qué módulo empezar para no aburrirte.",
  minutes: 3,
  segments: [
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Seis frases rápidas para ver por dónde empiezas. Contesta en voz alta después del sonido. Si no sabes, no pasa nada: di «otra vez» o sigue." },
    { id: "pl1", kind: "prompt", es: "Di que quieres información.", answers: [{ text: "I want information" }, { text: "I want some information" }, { text: "I'd like some information" }], think: 3, tags: ["cognate"] },
    { id: "pl2", kind: "prompt", es: "Di que vas a hablar hoy.", answers: [{ text: "I'm going to speak today" }, { text: "I'm gonna speak today", street: true }, { text: "I'm going to talk today" }], think: 3, tags: ["gonna", "e-before-s"] },
    { id: "pl3", kind: "prompt", es: "Di que tienes veintiocho años.", answers: [{ text: "I'm twenty eight" }, { text: "I'm 28" }, { text: "I'm twenty eight years old" }, { text: "I'm 28 years old" }], think: 3, tags: ["age"] },
    { id: "pl4", kind: "prompt", es: "Pide un té con leche para llevar.", answers: [{ text: "Can I get a tea with milk to take away" }, { text: "Can I get a tea with milk to take away please" }, { text: "Can I have a tea with milk to take away please" }], think: 3.5, tags: ["glottal-t", "linking"] },
    { id: "pl5", kind: "prompt", es: "Di que has estado en Londres.", answers: [{ text: "I've been to London" }, { text: "I have been to London" }], think: 3, tags: ["tense"] },
    { id: "pl6", kind: "decode", fast: "Wha' you gonna do Sa'urday?", answers: [{ text: "What are you going to do on Saturday" }, { text: "What are you gonna do on Saturday" }, { text: "What are you doing on Saturday" }], es: "¿Qué vas a hacer el sábado?", tags: ["gonna", "glottal-t"] },
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "Listo. Mira tu punto de partida en la pantalla." },
  ],
};

/** After modules 1–4: order, say your age and plans, and survive a café at speed. */
export const CHECKPOINT_1: Lesson = {
  id: "c1",
  module: 0,
  track: "check",
  title: "Street test 1: street survival",
  titleEs: "Prueba de calle 1: sobrevivir en la calle",
  goalEs: "Después de los módulos 1–4: pedir, decir tu edad y tus planes, y aguantar un café a tope. Se supera con un 70%.",
  minutes: 6,
  segments: [
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Prueba de calle uno. Sin ayudas en pantalla: solo tú y Londres. Contesta como en las lecciones." },
    { id: "q1", kind: "prompt", es: "Preséntate: di cómo te llamas y que tienes treinta años.", answers: [{ text: "I'm Lucia and I'm thirty" }, { text: "My name's Lucia and I'm thirty" }, { text: "Hi I'm Lucia I'm 30" }], think: 4, tags: ["age"] },
    { id: "q2", kind: "prompt", es: "Di que vas a estudiar inglés este año.", answers: [{ text: "I'm going to study English this year" }, { text: "I'm gonna study English this year", street: true }], think: 4, tags: ["gonna", "e-before-s", "th"] },
    { id: "q3", kind: "prompt", es: "Di que tienes que irte, que llegas tarde.", answers: [{ text: "I have to go I'm late" }, { text: "I've got to go I'm late" }, { text: "I've gotta go I'm late", street: true }], think: 3.5, tags: ["glottal-t"] },
    { id: "cd1", kind: "decode", fast: "Y'alrigh'? Wha' can I ge' you?", answers: [{ text: "Are you alright what can I get you" }, { text: "You alright what can I get you" }], es: "¿Qué tal? ¿Qué te pongo?", tags: ["glottal-t", "linking"] },
    { id: "cs1", kind: "street", line: "What can I get you?", hintEs: "Pide un café con leche de avena.", answers: [{ text: "Can I get a latte with oat milk please" }, { text: "Can I get an oat latte please" }, { text: "Can I have a coffee with oat milk please" }], keys: [["latte", "coffee", "flat white", "cappuccino"], ["oat"]], good: "Oat latte. Eat in or take away?", retry: "Sorry, what was that? Which milk?", think: 4, tags: ["linking"] },
    { id: "cs2", kind: "street", line: "Eat in or take away?", hintEs: "Para llevar.", answers: [{ text: "Take away please" }, { text: "To take away please" }], keys: [["take away", "takeaway", "to go"]], good: "Lovely. Four pound ten.", retry: "Having it here or taking it with you?", think: 3, tags: ["linking"] },
    { id: "cs3", kind: "street", line: "Four pound ten. Card's fine?", hintEs: "Di que sí, con tarjeta, y da las gracias.", answers: [{ text: "Yeah card's fine thanks" }, { text: "Card please thanks" }, { text: "Yes card thank you" }], keys: [["card", "contactless", "phone"], ["thanks", "thank", "cheers"]], good: "Cheers, have a good one!", retry: "Sorry, card or cash?", think: 3, tags: ["final-s", "th"] },
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "Fin de la prueba. Mira tu resultado en la pantalla." },
  ],
};

/** After modules 5–8: worth it, polite requests, what you've done, and a delay to handle. */
export const CHECKPOINT_2: Lesson = {
  id: "c2",
  module: 0,
  track: "check",
  title: "Street test 2: London life and politeness",
  titleEs: "Prueba de calle 2: vida en Londres y educación",
  goalEs: "Después de los módulos 5–8: decir si algo vale la pena, pedir con educación, contar lo que has hecho y resolver un retraso. Se supera con un 70%.",
  minutes: 7,
  bed: "tube",
  segments: [
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Prueba de calle dos, con el ruido del metro de fondo. Sin ayudas en pantalla." },
    { id: "q1", kind: "prompt", es: "Di que la habitación es cara, pero que vale la pena.", answers: [{ text: "The room's expensive but it's worth it" }, { text: "The room is expensive but it's worth it" }, { text: "It's expensive but it's worth it" }], think: 4.5, tags: ["e-before-s", "glottal-t"] },
    { id: "q2", kind: "prompt", es: "Pregunta a la agencia, con educación, si les importaría arreglar la ducha.", answers: [{ text: "Would you mind fixing the shower" }, { text: "Would you mind fixing the shower please" }, { text: "Could you fix the shower please" }], think: 4.5, tags: ["polite"], tune: "fall-rise" },
    { id: "q3", kind: "prompt", es: "Pregunta a alguien si alguna vez ha estado en Camden.", answers: [{ text: "Have you ever been to Camden" }], think: 3.5, tags: ["tense", "linking"], tune: "rise" },
    { id: "q4", kind: "prompt", es: "Di que nunca has visto el Támesis de noche.", answers: [{ text: "I've never seen the Thames at night" }], think: 4, tags: ["tense", "th"] },
    { id: "cd1", kind: "decode", fast: "Severe delays on the Central line. Customers are advised to use alterna'ive routes.", answers: [{ text: "There are severe delays on the Central line use other routes" }, { text: "Severe delays on the Central line use alternative routes" }, { text: "Severe delays on the Central line" }], es: "Retrasos graves en la Central line: usad otras rutas.", tags: ["glottal-t", "final-s"] },
    { id: "cs1", kind: "street", line: "Sorry, everyone, this train's terminating here. All change, please.", hintEs: "El tren termina aquí. Pregunta a un empleado si esta es la forma de llegar a Oxford Circus.", answers: [{ text: "Excuse me is this the right way for Oxford Circus" }, { text: "Sorry how do I get to Oxford Circus" }, { text: "Is this the right way to Oxford Circus" }], keys: [["oxford"], ["way", "get", "how", "train", "platform"]], good: "Oxford Circus? Your best bet's the Victoria line, platform four.", retry: "Sorry, where did you say you're heading?", think: 4.5, tags: ["linking", "polite"] },
    { id: "cs2", kind: "street", line: "Victoria line, platform four. Is that alright?", hintEs: "Pregunta si vale la pena esperar o si es mejor caminar.", answers: [{ text: "Is it worth waiting or should I walk" }, { text: "Is it worth walking" }, { text: "Is it worth waiting" }], keys: [["worth", "walk", "wait", "waiting"]], good: "It's a twenty-minute walk. I'd get the train, to be honest.", retry: "Sorry, did you want to walk it?", think: 4, tags: ["glottal-t"] },
    { id: "cs3", kind: "street", line: "I'd get the train, to be honest.", hintEs: "Dale las gracias con un poco de londinense.", answers: [{ text: "Brilliant cheers" }, { text: "Thanks very much" }, { text: "Cheers thanks a lot" }], keys: [["thanks", "thank", "cheers", "brilliant"]], good: "No worries!", retry: "Sorry?", think: 2.5, tags: ["th"] },
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "Fin de la prueba. Tu resultado está en la pantalla, y tu radar en Mi progreso." },
  ],
};

/** After modules 9–12: understatement, buying time, a story, and a whole pub conversation. */
export const CHECKPOINT_3: Lesson = {
  id: "c3",
  module: 0,
  track: "check",
  title: "Street test 3: full London flow",
  titleEs: "Prueba de calle 3: Londres de verdad",
  goalEs: "Después de los módulos 9–12: leer la ironía, ganar tiempo, contar una historia y aguantar una conversación entera en un pub. Se supera con un 70%.",
  minutes: 8,
  bed: "cafe",
  segments: [
    { id: "sx1", kind: "sfx", sound: "pub" },
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Prueba de calle tres, la última. Un pub lleno. Sin ayudas en pantalla." },
    { id: "cd1", kind: "decode", fast: "Not bad a' all, tha'.", answers: [{ text: "That's not bad at all" }, { text: "Not bad at all that" }], es: "Eso está muy bien (un elogio de verdad).", tags: ["glottal-t", "polite"] },
    { id: "q1", kind: "prompt", es: "No estás de acuerdo, pero con educación británica: entiendo lo que dices, pero no estoy seguro.", answers: [{ text: "I see what you mean but I'm not sure" }, { text: "I see what you mean but I'm not so sure" }], think: 4.5, tags: ["polite"], tune: "fall-rise" },
    { id: "q2", kind: "prompt", es: "Gana tiempo y explícate: déjame pensar… lo que quiero decir es que me gusta Londres, pero es cara.", answers: [{ text: "Let me think what I mean is I like London but it's expensive" }, { text: "Let me think what I mean is I love London but it's expensive" }], think: 6, tags: ["th", "linking", "e-before-s"] },
    { id: "q3", kind: "prompt", es: "Cuenta: estaba en el autobús, se paró, y yo en plan: ¿en serio?", answers: [{ text: "So I was on the bus and then it stopped and I was like are you serious" }, { text: "I was on the bus it stopped and I was like are you serious" }], think: 6, tags: ["tense", "linking"] },
    { id: "cs1", kind: "street", line: "Alright? Fancy another one? It's my round.", hintEs: "Te ofrece otra ronda. Acepta y pide algo.", answers: [{ text: "Go on then I'll have a lemonade" }, { text: "Yeah go on a pint please" }, { text: "Yes please just a soda" }], keys: [["go on", "yes", "yeah", "please"], ["pint", "lemonade", "soda", "water", "cider", "coke", "one", "same"]], good: "Sorted. So what do you do?", retry: "Another drink, yeah?", think: 4, tags: ["polite"] },
    { id: "cs2", kind: "street", line: "So what do you do, then?", hintEs: "¿A qué te dedicas? Contesta y gana tiempo si hace falta.", answers: [{ text: "I work in a café in Shoreditch" }, { text: "The thing is I'm looking for a job" }, { text: "Let me think I'm a student at the moment" }], keys: [["work", "job", "student", "study", "looking", "café", "cafe"]], good: "Nice. Anyway, I've got to head off. Great chatting!", retry: "What's your job?", think: 5, tags: ["th", "tense"] },
    { id: "cs3", kind: "street", line: "Anyway, I've got to head off. Great chatting!", hintEs: "Se va. Despídete con un poco de Londres.", answers: [{ text: "Cheers you too see you soon" }, { text: "No worries great to meet you" }, { text: "Thanks see you around" }], keys: [["cheers", "thanks", "worries", "bye", "see", "night"]], good: "Night!", retry: "See you, yeah?", think: 3, tags: ["polite"] },
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "Fin de la prueba. Tu resultado está en la pantalla, y tu radar en Mi progreso." },
  ],
};
