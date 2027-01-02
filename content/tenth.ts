/**
 * The tenth set (1 Jan 2027, late): content for 30 improvements. `es` = the Spain Spanish course (English screens),
 * `en` = the London English course (Spanish screens). Lines are [say, means]. Invented names; nothing vulgar; no
 * exam board's wording.
 */
import type { Branch, Node } from "@/content/eighth";

type C = "en" | "es";
export type L = [say: string, means: string];
export type LineSet = { id: string; title: string; note?: string; lines: L[] };

/* #2 Interrupt politely */
export const INTERRUPT: Record<C, LineSet[]> = {
  es: [
    { id: "in", title: "Getting a word in", lines: [["Perdona que te corte, pero…", "Sorry to cut in, but…"], ["Un momento, ¿puedo decir algo?", "Hang on, can I say something?"], ["Perdón, solo una cosa.", "Sorry, just one thing."], ["Si me permites…", "If I may…"]] },
    { id: "back", title: "Getting back on track", lines: [["Como iba diciendo…", "As I was saying…"], ["Volviendo a lo de antes…", "Going back to what we said…"], ["Déjame terminar, por favor.", "Let me finish, please."], ["Sigue, sigue, perdona.", "Go on, go on, sorry."]] },
  ],
  en: [
    { id: "in", title: "Meter baza", lines: [["Sorry, can I just jump in?", "Perdona, ¿puedo meter baza?"], ["Sorry to interrupt, but…", "Perdona que te interrumpa, pero…"], ["Can I just say something?", "¿Puedo decir una cosa?"], ["If I could just add…", "Si puedo añadir algo…"]] },
    { id: "back", title: "Volver al tema", lines: [["As I was saying…", "Como iba diciendo…"], ["Going back to what you said…", "Volviendo a lo que dijiste…"], ["Sorry, let me just finish.", "Perdona, déjame terminar."], ["No, go on, sorry.", "No, sigue, perdona."]] },
  ],
};

/* #5 Describe your day, hour by hour */
export const MY_DAY: Record<C, { time: string; cue: string; model: string }[]> = {
  es: [
    { time: "07:00", cue: "When do you get up?", model: "Me levanto a las siete." },
    { time: "07:30", cue: "What do you have for breakfast?", model: "Desayuno un café y una tostada." },
    { time: "08:15", cue: "How do you get to work?", model: "Voy al trabajo en metro." },
    { time: "13:00", cue: "Where do you have lunch?", model: "Como en un bar cerca de la oficina." },
    { time: "18:00", cue: "What do you do after work?", model: "Después del trabajo voy al gimnasio." },
    { time: "21:00", cue: "What do you do in the evening?", model: "Por la noche ceno y veo una serie." },
    { time: "23:00", cue: "When do you go to bed?", model: "Me acuesto a las once." },
  ],
  en: [
    { time: "07:00", cue: "¿A qué hora te levantas?", model: "I get up at seven." },
    { time: "07:30", cue: "¿Qué desayunas?", model: "I have a coffee and some toast." },
    { time: "08:15", cue: "¿Cómo vas al trabajo?", model: "I get the Tube to work." },
    { time: "13:00", cue: "¿Dónde comes?", model: "I grab lunch near the office." },
    { time: "18:00", cue: "¿Qué haces después del trabajo?", model: "After work I go to the gym." },
    { time: "21:00", cue: "¿Qué haces por la noche?", model: "In the evening I have dinner and watch something." },
    { time: "23:00", cue: "¿A qué hora te acuestas?", model: "I go to bed at eleven." },
  ],
};

/* #6 Questions back: answer, then ask one in return */
export const ASK_BACK: Record<C, { they: string; back: string; means: string }[]> = {
  es: [
    { they: "Soy de Sevilla.", back: "¡Qué bien! ¿Y te gusta vivir aquí?", means: "Nice! And do you like living here?" },
    { they: "Trabajo en un hospital.", back: "¿Ah, sí? ¿Y qué haces allí?", means: "Oh really? And what do you do there?" },
    { they: "Este finde me voy a la playa.", back: "¡Qué suerte! ¿A cuál vas?", means: "Lucky you! Which one are you going to?" },
    { they: "Tengo dos hijos.", back: "¿Cuántos años tienen?", means: "How old are they?" },
    { they: "Estoy aprendiendo a cocinar.", back: "¿Qué es lo último que has hecho?", means: "What's the last thing you made?" },
  ],
  en: [
    { they: "I'm from Leeds.", back: "Oh nice, do you go back much?", means: "¡Qué bien! ¿Vuelves a menudo?" },
    { they: "I work in a hospital.", back: "Oh really? What do you do there?", means: "¿Ah, sí? ¿Y qué haces allí?" },
    { they: "I'm off to the coast this weekend.", back: "Lucky you! Where are you heading?", means: "¡Qué suerte! ¿A dónde vas?" },
    { they: "I've got two kids.", back: "How old are they?", means: "¿Cuántos años tienen?" },
    { they: "I'm learning to cook.", back: "What's the last thing you made?", means: "¿Qué es lo último que has hecho?" },
  ],
};

/* #7 Speed ladder: one sentence, four speeds */
export const SPEED_LINES: Record<C, string[]> = {
  es: ["¿Me pones un café con leche, por favor?", "Vamos a quedar el sábado por la tarde.", "No sé si me va a dar tiempo a llegar."],
  en: ["Could I get a cup of tea, please?", "Shall we meet up on Saturday afternoon?", "I'm not sure I'll make it in time."],
};
export const SPEEDS: { rate: number; en: string; es: string }[] = [
  { rate: 0.7, en: "Slow", es: "Despacio" },
  { rate: 0.95, en: "Normal", es: "Normal" },
  { rate: 1.2, en: "Fast", es: "Rápido" },
  { rate: 1.4, en: "Street speed", es: "Velocidad de calle" },
];

/* #8 Accent switch */
export const ACCENT_LINES: Record<C, L[]> = {
  es: [["¿Dónde está la estación?", "Where's the station?"], ["Me encanta esta ciudad.", "I love this city."], ["¿Cuánto cuesta el billete?", "How much is the ticket?"], ["Nos vemos mañana.", "See you tomorrow."]],
  en: [["Where's the station?", "¿Dónde está la estación?"], ["I really love this city.", "Me encanta esta ciudad."], ["How much is the ticket?", "¿Cuánto cuesta el billete?"], ["See you tomorrow.", "Hasta mañana."]],
};

/* #4 A story from four pictures (drawn with emoji, captions below, never over the picture) */
export const PICTURE_STORIES: Record<C, { id: string; title: string; panels: { pic: string; model: string; means: string }[] }[]> = {
  es: [
    { id: "rain", title: "The rainy day", panels: [{ pic: "🏠🚶", model: "Por la mañana, Leo sale de casa.", means: "In the morning, Leo leaves home." }, { pic: "🌧️☂️", model: "Empieza a llover y no tiene paraguas.", means: "It starts to rain and he hasn't got an umbrella." }, { pic: "☕🏪", model: "Entra en una cafetería para esperar.", means: "He goes into a café to wait." }, { pic: "🌤️😊", model: "Al final sale el sol y vuelve a casa contento.", means: "In the end the sun comes out and he goes home happy." }] },
    { id: "train", title: "The missed train", panels: [{ pic: "⏰😴", model: "Marta se despierta tarde.", means: "Marta wakes up late." }, { pic: "🏃🚉", model: "Corre a la estación.", means: "She runs to the station." }, { pic: "🚆💨", model: "El tren ya se ha ido.", means: "The train has already gone." }, { pic: "🚕👍", model: "Coge un taxi y llega a tiempo.", means: "She gets a taxi and arrives on time." }] },
  ],
  en: [
    { id: "rain", title: "El día de lluvia", panels: [{ pic: "🏠🚶", model: "In the morning, Leo leaves the house.", means: "Por la mañana, Leo sale de casa." }, { pic: "🌧️☂️", model: "It starts raining and he hasn't got an umbrella.", means: "Empieza a llover y no tiene paraguas." }, { pic: "☕🏪", model: "He goes into a café to wait.", means: "Entra en una cafetería a esperar." }, { pic: "🌤️😊", model: "In the end the sun comes out and he goes home happy.", means: "Al final sale el sol y vuelve contento." }] },
    { id: "train", title: "El tren perdido", panels: [{ pic: "⏰😴", model: "Marta wakes up late.", means: "Marta se despierta tarde." }, { pic: "🏃🚉", model: "She runs to the station.", means: "Corre a la estación." }, { pic: "🚆💨", model: "The train has already gone.", means: "El tren ya se ha ido." }, { pic: "🚕👍", model: "She gets a taxi and gets there on time.", means: "Coge un taxi y llega a tiempo." }] },
  ],
};

/* #15 Email to speech: read aloud, then reply out loud */
export const EMAILS: Record<C, { id: string; from: string; body: string; means: string; reply: string; replyMeans: string }[]> = {
  es: [
    { id: "meeting", from: "Lucía (work)", body: "Hola, ¿podemos mover la reunión del jueves al viernes a las diez?", means: "Hi, can we move Thursday's meeting to Friday at ten?", reply: "Sí, claro, el viernes a las diez me va perfecto.", replyMeans: "Yes, of course, Friday at ten is perfect." },
    { id: "late", from: "Pablo (work)", body: "Lo siento, hoy llego un poco tarde por el tráfico.", means: "Sorry, I'm a bit late today because of the traffic.", reply: "No te preocupes, te esperamos.", replyMeans: "Don't worry, we'll wait for you." },
    { id: "order", from: "A shop", body: "Su pedido está listo. Puede recogerlo a partir de mañana.", means: "Your order is ready. You can pick it up from tomorrow.", reply: "Perfecto, gracias. Paso mañana por la tarde.", replyMeans: "Perfect, thanks. I'll come by tomorrow afternoon." },
  ],
  en: [
    { id: "meeting", from: "Sam (trabajo)", body: "Hi, could we move Thursday's meeting to Friday at ten?", means: "Hola, ¿podemos pasar la reunión del jueves al viernes a las diez?", reply: "Yes, of course, Friday at ten works for me.", replyMeans: "Sí, claro, el viernes a las diez me va bien." },
    { id: "late", from: "Priya (trabajo)", body: "Sorry, I'm running a bit late because of the trains.", means: "Perdona, llego un poco tarde por los trenes.", reply: "No worries, see you when you get here.", replyMeans: "Tranquila, nos vemos cuando llegues." },
    { id: "order", from: "Una tienda", body: "Your order is ready to collect from tomorrow.", means: "Su pedido se puede recoger a partir de mañana.", reply: "Great, thanks. I'll pop in tomorrow afternoon.", replyMeans: "Genial, gracias. Me paso mañana por la tarde." },
  ],
};

/* #16 Small talk by situation */
export const SMALL_TALK: Record<C, LineSet[]> = {
  es: [
    { id: "lift", title: "In the lift", lines: [["¿A qué planta vas?", "Which floor are you going to?"], ["¡Qué frío hace hoy!", "It's so cold today!"], ["¡Que tengas buen día!", "Have a good day!"]] },
    { id: "kitchen", title: "In the office kitchen", lines: [["¿Quieres un café?", "Do you want a coffee?"], ["¿Qué tal el fin de semana?", "How was your weekend?"], ["Uf, qué semana llevamos.", "Phew, what a week it's been."]] },
    { id: "meeting", title: "Before a meeting starts", lines: [["¿Esperamos a los demás?", "Shall we wait for the others?"], ["¿Me oís bien?", "Can you all hear me OK?"], ["Bueno, empezamos, ¿no?", "Right, shall we start?"]] },
  ],
  en: [
    { id: "lift", title: "En el ascensor", lines: [["Which floor?", "¿A qué planta?"], ["Bit chilly today, isn't it?", "Hace fresquito hoy, ¿eh?"], ["Have a good one!", "¡Que vaya bien!"]] },
    { id: "kitchen", title: "En la cocina de la oficina", lines: [["Do you want a tea while I'm making one?", "¿Quieres un té, que me estoy haciendo uno?"], ["Good weekend?", "¿Qué tal el finde?"], ["What a week, eh?", "Vaya semana, ¿eh?"]] },
    { id: "meeting", title: "Antes de una reunión", lines: [["Shall we give it a couple of minutes?", "¿Esperamos un par de minutos?"], ["Can everyone hear me OK?", "¿Me oís todos bien?"], ["Right, shall we get started?", "Bueno, ¿empezamos?"]] },
  ],
};

/* #17 Complaint and refund ladder: polite → clear → firm */
export const COMPLAINTS: Record<C, { id: string; title: string; rungs: [L, L, L] }[]> = {
  es: [
    { id: "food", title: "The food is cold", rungs: [["Perdone, creo que la comida está un poco fría.", "Excuse me, I think the food's a bit cold."], ["¿Me la podría calentar, por favor?", "Could you warm it up for me, please?"], ["Lo siento, pero así no me la puedo comer. Quiero otro plato.", "I'm sorry, but I can't eat it like this. I'd like another dish."]] },
    { id: "refund", title: "It's broken", rungs: [["Hola, lo compré ayer y no funciona.", "Hi, I bought it yesterday and it doesn't work."], ["¿Me lo pueden cambiar?", "Can you exchange it for me?"], ["Si no se puede cambiar, quiero que me devuelvan el dinero.", "If it can't be exchanged, I'd like a refund."]] },
  ],
  en: [
    { id: "food", title: "La comida está fría", rungs: [["Sorry, I think my food's a bit cold.", "Perdone, creo que mi comida está un poco fría."], ["Could you warm it up for me, please?", "¿Me la podría calentar, por favor?"], ["I'm sorry, but I can't eat this. Could I have something else?", "Lo siento, pero no me lo puedo comer. ¿Me trae otra cosa?"]] },
    { id: "refund", title: "Está roto", rungs: [["Hi, I bought this yesterday and it doesn't work.", "Hola, lo compré ayer y no funciona."], ["Could I swap it for another one?", "¿Me lo cambian por otro?"], ["If you can't replace it, I'd like a refund, please.", "Si no me lo pueden cambiar, quiero que me devuelvan el dinero."]] },
  ],
};

/* #18 Overheard and #19 announcements: listen, then pick the gist */
export type Listen = { id: string; lines: { who: "a" | "b"; t: string }[]; q: string; options: string[]; answer: number };
export const OVERHEARD: Record<C, Listen[]> = {
  es: [
    { id: "plans", lines: [{ who: "a", t: "¿Al final vienes esta noche?" }, { who: "b", t: "No puedo, tengo que trabajar hasta tarde." }, { who: "a", t: "Vaya, pues otro día." }], q: "What's happening?", options: ["They're meeting tonight.", "One of them can't come because of work.", "They're arguing about money."], answer: 1 },
    { id: "lost", lines: [{ who: "a", t: "¿Has visto mis llaves?" }, { who: "b", t: "Creo que las dejaste en la cocina." }, { who: "a", t: "¡Ah, sí, aquí están!" }], q: "What was the problem?", options: ["Lost keys.", "A late bus.", "A broken phone."], answer: 0 },
  ],
  en: [
    { id: "plans", lines: [{ who: "a", t: "Are you still coming tonight?" }, { who: "b", t: "Can't, I'm stuck at work till late." }, { who: "a", t: "Ah, never mind, another time." }], q: "¿Qué pasa?", options: ["Quedan esta noche.", "Uno no puede ir por el trabajo.", "Discuten por dinero."], answer: 1 },
    { id: "lost", lines: [{ who: "a", t: "Have you seen my keys?" }, { who: "b", t: "I think you left them in the kitchen." }, { who: "a", t: "Oh yeah, here they are!" }], q: "¿Cuál era el problema?", options: ["Unas llaves perdidas.", "Un autobús que llega tarde.", "Un móvil roto."], answer: 0 },
  ],
};
export const ANNOUNCEMENTS: Record<C, Listen[]> = {
  es: [
    { id: "platform", lines: [{ who: "a", t: "El tren con destino Toledo efectuará su salida por la vía cinco." }], q: "Which platform for Toledo?", options: ["Three", "Five", "Nine"], answer: 1 },
    { id: "delay", lines: [{ who: "a", t: "El vuelo a Londres sale con un retraso de cuarenta minutos." }], q: "What's wrong with the London flight?", options: ["It's cancelled.", "It's forty minutes late.", "It's leaving early."], answer: 1 },
    { id: "shop", lines: [{ who: "a", t: "Señores clientes, la tienda cerrará en quince minutos." }], q: "What's happening?", options: ["The shop closes in fifteen minutes.", "There's a sale.", "A child is lost."], answer: 0 },
  ],
  en: [
    { id: "platform", lines: [{ who: "a", t: "The next train to Brighton will depart from platform seven." }], q: "¿De qué andén sale el tren a Brighton?", options: ["Del tres", "Del siete", "Del once"], answer: 1 },
    { id: "delay", lines: [{ who: "a", t: "We're sorry to announce that the 10:15 to Oxford is delayed by approximately twenty minutes." }], q: "¿Qué pasa con el tren a Oxford?", options: ["Está cancelado.", "Va con unos veinte minutos de retraso.", "Sale antes."], answer: 1 },
    { id: "shop", lines: [{ who: "a", t: "Customers are reminded that the store will be closing in fifteen minutes." }], q: "¿Qué anuncian?", options: ["Que la tienda cierra en quince minutos.", "Que hay rebajas.", "Que se ha perdido un niño."], answer: 0 },
  ],
};

/* #20 Numbers in noise */
export const NOISY_NUMBERS: Record<C, string[]> = {
  es: ["vía siete", "tres euros cincuenta", "el veintidós", "a las nueve y cuarto", "planta cuatro", "quince minutos"],
  en: ["platform seven", "three pounds fifty", "the number twenty-two", "quarter past nine", "fourth floor", "fifteen minutes"],
};

/* #22 Can I do it? */
export const CAN_DO: Record<C, { id: string; can: string; href: string }[]> = {
  es: [
    { id: "order", can: "Order food and drink", href: "/conversations?c=es" },
    { id: "directions", can: "Ask for and follow directions", href: "/names-places?c=es" },
    { id: "problem", can: "Explain a problem and ask for help", href: "/complaint-ladder?c=es" },
    { id: "me", can: "Talk about myself for a minute", href: "/my-day?c=es" },
    { id: "phone", can: "Make a short phone call", href: "/phone-call?c=es" },
    { id: "small", can: "Make small talk", href: "/small-talk?c=es" },
    { id: "story", can: "Tell a short story", href: "/picture-story?c=es" },
    { id: "interview", can: "Answer interview questions", href: "/interview?c=es" },
  ],
  en: [
    { id: "order", can: "Pedir comida y bebida", href: "/conversations" },
    { id: "directions", can: "Preguntar y seguir indicaciones", href: "/names-places" },
    { id: "problem", can: "Explicar un problema y pedir ayuda", href: "/complaint-ladder" },
    { id: "me", can: "Hablar de mí durante un minuto", href: "/my-day" },
    { id: "phone", can: "Hacer una llamada corta", href: "/phone-call" },
    { id: "small", can: "Charlar de cosas sin importancia", href: "/small-talk" },
    { id: "story", can: "Contar una historia corta", href: "/picture-story" },
    { id: "interview", can: "Contestar preguntas de una entrevista", href: "/interview" },
  ],
};

/* #3 Phone-call simulator (with a voicemail) and #14 job interviews, on the conversation engine */
type Ch = [keys: string[], next: string, model: string, gloss: string];
const conv = (id: string, title: string, nodes: Record<string, [string, string, Ch[]]>, bye: [string, string]): Branch => {
  const out: Record<string, Node> = {};
  for (const [k, [them, gloss, choices]] of Object.entries(nodes)) out[k] = { them, gloss, choices: choices.map(([keys, next, model, g]) => ({ keys, next, model, gloss: g })) };
  out.end = { them: bye[0], gloss: bye[1], choices: [], end: true };
  return { id, title, start: "a", nodes: out };
};
export const PHONE_CALLS: Record<C, Branch[]> = {
  es: [
    conv("dentist", "Phoning the dentist", {
      a: ["Clínica dental Sonrisa, ¿dígame?", "Sonrisa dental clinic, hello?", [[["cita", "hora"], "b", "Hola, quería pedir cita, por favor.", "Hi, I'd like to make an appointment, please."]]],
      b: ["¿Para qué día le viene bien?", "What day suits you?", [[["lunes", "martes", "miércoles", "jueves", "viernes"], "c", "El martes, si puede ser.", "Tuesday, if possible."]]],
      c: ["Perdone, se corta… ¿me oye?", "Sorry, you're breaking up… can you hear me?", [[["oigo", "sí", "repetir", "repita"], "d", "Sí, le oigo. ¿Me lo repite, por favor?", "Yes, I can hear you. Could you repeat that, please?"]]],
      d: ["El martes a las cinco. ¿Su nombre?", "Tuesday at five. Your name?", [[["me llamo", "soy", "nombre"], "end", "Me llamo Sam Taylor.", "My name's Sam Taylor."]]],
    }, ["Perfecto, apuntado. ¡Hasta el martes!", "Perfect, booked. See you Tuesday!"]),
  ],
  en: [
    conv("dentist", "Llamar al dentista", {
      a: ["Good morning, Bright Smile Dental.", "Buenos días, clínica dental Bright Smile.", [[["appointment", "book"], "b", "Hi, I'd like to book an appointment, please.", "Hola, quería pedir cita."]]],
      b: ["What day suits you?", "¿Qué día le viene bien?", [[["monday", "tuesday", "wednesday", "thursday", "friday"], "c", "Tuesday, if possible.", "El martes, si puede ser."]]],
      c: ["Sorry, you're breaking up… can you hear me?", "Perdone, se corta… ¿me oye?", [[["hear", "yes", "repeat", "again"], "d", "Yes, I can hear you. Could you repeat that?", "Sí, le oigo. ¿Me lo repite?"]]],
      d: ["Tuesday at five. Can I take your name?", "El martes a las cinco. ¿Su nombre?", [[["name", "i'm", "it's"], "end", "It's Ana García.", "Ana García."]]],
    }, ["Lovely, you're booked in. See you Tuesday!", "Perfecto, apuntada. ¡Hasta el martes!"]),
  ],
};
export const VOICEMAIL: Record<C, L[]> = {
  es: [["Hola, soy Sam. Te llamo por lo del sábado.", "Hi, it's Sam. I'm calling about Saturday."], ["Llámame cuando puedas.", "Call me when you can."], ["¡Hasta luego!", "Bye for now!"]],
  en: [["Hi, it's Ana. I'm calling about Saturday.", "Hola, soy Ana. Te llamo por lo del sábado."], ["Give me a ring when you get a chance.", "Llámame cuando puedas."], ["Speak soon, bye!", "Hablamos, ¡adiós!"]],
};

/** #14 One interview per job, from the same shape with the job's own name in it. */
export function interviewFor(course: C, job: string): Branch {
  return course === "es"
    ? conv(`int-${job}`, `Interview: ${job}`, {
        a: ["Buenos días, siéntese. ¿Por qué quiere este trabajo?", "Good morning, have a seat. Why do you want this job?", [[["me gusta", "porque", "me encanta"], "b", "Porque me gusta trabajar con gente.", "Because I like working with people."]]],
        b: ["¿Tiene experiencia?", "Do you have experience?", [[["sí", "años", "trabajé"], "c", "Sí, he trabajado dos años en algo parecido.", "Yes, I've worked for two years in something similar."], [["no", "poca"], "c", "No mucha, pero aprendo rápido.", "Not much, but I learn fast."]]],
        c: ["¿Cuál es su punto fuerte?", "What's your strong point?", [[["responsable", "puntual", "equipo", "trabajador"], "d", "Soy muy responsable y trabajo bien en equipo.", "I'm very reliable and I work well in a team."]]],
        d: ["¿Tiene alguna pregunta para nosotros?", "Do you have any questions for us?", [[["horario", "cuándo", "empezar", "turno"], "end", "Sí, ¿cuál sería el horario?", "Yes, what would the hours be?"]]],
      }, ["Muy bien, le llamaremos esta semana.", "Very good, we'll call you this week."])
    : conv(`int-${job}`, `Entrevista: ${job}`, {
        a: ["Hi, thanks for coming in. So, why do you want this job?", "Hola, gracias por venir. ¿Por qué quieres este trabajo?", [[["like", "love", "because", "enjoy"], "b", "Because I really enjoy working with people.", "Porque me gusta mucho trabajar con gente."]]],
        b: ["Have you got any experience?", "¿Tienes experiencia?", [[["yes", "years", "worked"], "c", "Yes, I've worked in something similar for two years.", "Sí, llevo dos años en algo parecido."], [["no", "not"], "c", "Not much, but I'm a quick learner.", "No mucha, pero aprendo rápido."]]],
        c: ["What would you say is your main strength?", "¿Cuál dirías que es tu punto fuerte?", [[["reliable", "team", "hard", "organised"], "d", "I'm reliable and I work well in a team.", "Soy responsable y trabajo bien en equipo."]]],
        d: ["Great. Any questions for us?", "Genial. ¿Alguna pregunta?", [[["hours", "shifts", "start", "when"], "end", "Yes, what would the hours be?", "Sí, ¿cuál sería el horario?"]]],
      }, ["Lovely, we'll be in touch this week.", "Perfecto, te diremos algo esta semana."]);
}

/* #11 Homework and exam instruction words, for pupils new to English (and the Spanish for English speakers) */
export const COMMAND_WORDS: [en: string, es: string, tip: string][] = [
  ["Describe", "Describe", "Say what it is like. No need to say why."],
  ["Explain", "Explica", "Say why or how, with because."],
  ["Compare", "Compara", "Say what is the same and what is different."],
  ["Evaluate", "Valora", "Give both sides, then your judgement."],
  ["Justify", "Justifica", "Give reasons and evidence for your answer."],
  ["Annotate", "Anota", "Add short notes with arrows on the picture or text."],
  ["Calculate", "Calcula", "Work out a number. Show your working."],
  ["Suggest", "Sugiere", "Give a sensible idea; there can be more than one answer."],
  ["Outline", "Resume", "Give the main points briefly."],
  ["Identify", "Identifica", "Name or point out; one or two words can be enough."],
];

/* #10 Subject sentence-builders */
export const BUILDERS: Record<string, L[]> = {
  maths: [["The answer is… because…", "La respuesta es… porque…"], ["First I…, then I…", "Primero…, luego…"], ["I think it's… because…", "Creo que es… porque…"]],
  science: [["The graph shows that…", "El gráfico muestra que…"], ["As the temperature increases, …", "Cuando sube la temperatura, …"], ["My prediction is that…", "Mi predicción es que…"]],
  history: [["This source suggests that…", "Esta fuente sugiere que…"], ["One cause was…", "Una causa fue…"], ["On the other hand, …", "Por otro lado, …"]],
  geography: [["The map shows…", "El mapa muestra…"], ["One advantage is…", "Una ventaja es…"], ["For example, in…", "Por ejemplo, en…"]],
  art: [["In my work, I used…", "En mi obra, he usado…"], ["The colours make me feel…", "Los colores me hacen sentir…"], ["Next time I would…", "La próxima vez…"]],
  music: [["The piece sounds…", "La pieza suena…"], ["The tempo is…", "El tempo es…"], ["I can hear…", "Oigo…"]],
  pe: [["My team did well because…", "Mi equipo lo hizo bien porque…"], ["I need to improve my…", "Tengo que mejorar mi…"], ["Before exercise, we…", "Antes del ejercicio, …"]],
  computing: [["The program works by…", "El programa funciona…"], ["The bug was…", "El error era…"], ["To stay safe online, …", "Para estar seguro en internet, …"]],
  re: [["I think… because…", "Creo que… porque…"], ["Some people believe…", "Algunas personas creen…"], ["On the other hand, …", "Por otro lado, …"]],
};
