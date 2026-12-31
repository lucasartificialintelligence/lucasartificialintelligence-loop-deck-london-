/**
 * The fourth set (31 Dec): the C1 nuance lab (#2), long conversations (#3), interpreting (#4), the debate club (#9),
 * newly arrived pupils (#11), the teen pack (#12), the primary course (#13), the KS3 plan (#17), the head of
 * department pack (#19), language week (#21) and audience pages (#30). Spain Spanish and London English, invented
 * names, no pupil names, no medical advice. Native review before schools.
 */
import type { Branch } from "@/content/more-2";

type C = "en" | "es";
type Two = { en: string; es: string };

// ---------- #2 The C1 nuance lab: register, softening, irony, idiom ----------
export type NuanceItem = { plain: string; better: string; why: string };
export const NUANCE: Record<C, { id: string; title: Two; intro: string; items: NuanceItem[] }[]> = {
  es: [
    {
      id: "soften",
      title: { en: "Softening: saying no without saying no", es: "Suavizar" },
      intro: "At C1 the skill is saying hard things gently. Hear the blunt line, then say the softer one.",
      items: [
        { plain: "No me gusta tu idea.", better: "No sé si acabo de verlo claro.", why: "«No acabo de…» hedges: I'm not quite convinced." },
        { plain: "Estás equivocado.", better: "Yo lo veo de otra manera, la verdad.", why: "Shift to your own view instead of their mistake." },
        { plain: "No puedo ir.", better: "Me encantaría, pero me pilla fatal.", why: "«Me pilla fatal»: it's really bad timing for me." },
        { plain: "Eso es caro.", better: "Se nos va un poco de presupuesto.", why: "Make the problem shared and smaller." },
        { plain: "Hazlo ahora.", better: "¿Te importaría echarle un vistazo cuando puedas?", why: "A question plus «cuando puedas» turns an order into a request." },
      ],
    },
    {
      id: "register",
      title: { en: "Register: the same thing, three ways", es: "Registro" },
      intro: "Say each idea casually, neutrally, then formally, as you would to a friend, a colleague and an official.",
      items: [
        { plain: "Tío, ni de broma.", better: "Lamentablemente, no va a ser posible.", why: "Casual → formal: «lamentablemente» and the impersonal «no va a ser posible»." },
        { plain: "¿Me lo pasas?", better: "¿Sería tan amable de enviármelo?", why: "«Sería tan amable de…» is the formal request." },
        { plain: "Vale, guay.", better: "De acuerdo, me parece estupendo.", why: "«Guay» is casual; «estupendo» works anywhere." },
        { plain: "Me he liado.", better: "He tenido un contratiempo.", why: "«Liarse» (to get tangled up) is casual; «contratiempo» is neutral to formal." },
        { plain: "Ya te digo.", better: "Coincido plenamente.", why: "Both agree strongly; the second fits a meeting." },
      ],
    },
    {
      id: "irony",
      title: { en: "Irony and understatement", es: "Ironía" },
      intro: "Spaniards often say the opposite to be funny. Hear the line and the real meaning, then say it with the right tone.",
      items: [
        { plain: "(It's pouring) Qué día más bonito, ¿eh?", better: "Qué día más bonito, ¿eh?", why: "Said flat and slow, it means the weather is awful." },
        { plain: "(Two hours late) Hombre, qué pronto.", better: "Hombre, qué pronto.", why: "«Qué pronto» to someone very late is teasing." },
        { plain: "(Huge bill) No está mal, no.", better: "No está mal, no.", why: "Understatement: it's a lot." },
        { plain: "(Bad film) Ha sido… diferente.", better: "Ha sido… diferente.", why: "The pause says you didn't like it." },
      ],
    },
    {
      id: "idiom",
      title: { en: "Idioms people actually use", es: "Expresiones" },
      intro: "A few idioms you'll hear every week, not the dusty ones from lists.",
      items: [
        { plain: "Es muy fácil.", better: "Está chupado.", why: "«Está chupado»: it's dead easy." },
        { plain: "Estoy muy ocupado.", better: "No paro.", why: "«No paro»: I never stop." },
        { plain: "Me da igual.", better: "Me da lo mismo, de verdad.", why: "Both mean you don't mind; add «de verdad» so it's friendly." },
        { plain: "Se ha enfadado mucho.", better: "Se ha puesto hecho una fiera.", why: "«Hecho una fiera»: furious (literally like a wild animal)." },
        { plain: "Lo he entendido.", better: "Me ha quedado clarísimo.", why: "Natural confirmation in meetings and chats." },
      ],
    },
  ],
  en: [
    {
      id: "soften",
      title: { en: "Softening", es: "Suavizar: decir que no sin decir que no" },
      intro: "En C1 lo difícil es decir cosas duras con suavidad. Escucha la frase directa y di la más suave.",
      items: [
        { plain: "I don't like your idea.", better: "I'm not sure I'm quite with you on that.", why: "«Not quite with you» suaviza mucho el desacuerdo." },
        { plain: "You're wrong.", better: "I see it a bit differently, to be honest.", why: "Habla de tu punto de vista, no de su error." },
        { plain: "I can't come.", better: "I'd love to, but it's really bad timing.", why: "Primero las ganas, luego el problema." },
        { plain: "That's expensive.", better: "It's a bit outside our budget.", why: "«A bit» y «our» lo hacen más pequeño y compartido." },
        { plain: "Do it now.", better: "Would you mind having a look when you get a chance?", why: "Pregunta + «when you get a chance» = petición, no orden." },
      ],
    },
    {
      id: "register",
      title: { en: "Register", es: "Registro: lo mismo de tres maneras" },
      intro: "Dilo informal, neutro y formal: a un amigo, a un compañero y a una institución.",
      items: [
        { plain: "No way, mate.", better: "Unfortunately, that won't be possible.", why: "Informal → formal: «unfortunately» y «won't be possible»." },
        { plain: "Can you send it?", better: "Would you be able to send it over?", why: "«Would you be able to…» es la petición educada." },
        { plain: "Cool, sorted.", better: "Great, that's all arranged.", why: "«Sorted» es muy informal; «arranged» vale en cualquier sitio." },
        { plain: "I messed up.", better: "I've made an error.", why: "«Messed up» es coloquial; «made an error» es neutro-formal." },
        { plain: "Tell me about it.", better: "I couldn't agree more.", why: "Las dos dicen «totalmente de acuerdo»; la segunda vale en una reunión." },
      ],
    },
    {
      id: "irony",
      title: { en: "Irony", es: "Ironía y quitar hierro (understatement)" },
      intro: "En Reino Unido se dice mucho lo contrario o se quita hierro. Escucha la frase y su sentido real, y dila con el tono adecuado.",
      items: [
        { plain: "(Está diluviando) Lovely weather, isn't it?", better: "Lovely weather, isn't it?", why: "Dicho plano y lento, significa que hace un tiempo horrible." },
        { plain: "(Llega dos horas tarde) Oh, nice of you to join us.", better: "Oh, nice of you to join us.", why: "Broma a quien llega muy tarde." },
        { plain: "(Una factura enorme) That's not ideal.", better: "That's not ideal.", why: "Quitar hierro: es un problemón." },
        { plain: "(Una peli mala) It was… interesting.", better: "It was… interesting.", why: "La pausa dice que no te gustó." },
      ],
    },
    {
      id: "idiom",
      title: { en: "Idioms", es: "Expresiones que se usan de verdad" },
      intro: "Expresiones que oirás cada semana en Londres, no las antiguas de las listas.",
      items: [
        { plain: "It's very easy.", better: "It's a piece of cake.", why: "«A piece of cake»: está chupado." },
        { plain: "I'm very busy.", better: "I'm snowed under.", why: "«Snowed under»: hasta arriba de trabajo." },
        { plain: "I don't mind.", better: "I'm easy, honestly.", why: "«I'm easy»: me da igual (en buen sentido)." },
        { plain: "She got very angry.", better: "She hit the roof.", why: "«Hit the roof»: se puso hecha una fiera." },
        { plain: "I understand.", better: "That makes total sense.", why: "Confirmación natural en reuniones y charlas." },
      ],
    },
  ],
};

// ---------- #3 Long conversations with a mood meter ----------
/** Each option moves the other person's mood: +1 warmer, 0 neutral, -1 cooler. */
export type MoodBranch = Branch & { mood: Record<string, number[]> };
export const LONG: Record<C, MoodBranch[]> = {
  es: [
    {
      id: "es-long-flat",
      icon: "🏠",
      level: "B1",
      title: { en: "Sorting out a problem with your landlady", es: "Resolver un problema con la casera" },
      start: "a",
      mood: { a: [1, -1], b: [1, 0], c: [1, -1], d: [0, 1], e: [1, -1], f: [1, 0], g: [1, 0], h: [1, 0], i: [1, 1], j: [1, 0] },
      nodes: [
        { id: "a", them: "¿Sí? ¿Quién es?", options: [{ hint: "Greet her politely and say who you are", you: "Hola, buenas tardes. Soy Alex, el del segundo.", next: "b" }, { hint: "Go straight to the problem", you: "Hay un problema con el piso.", next: "b" }] },
        { id: "b", them: "Ah, hola. ¿Qué pasa?", options: [{ hint: "Explain: water coming through the ceiling", you: "Entra agua por el techo del baño desde ayer.", next: "c" }, { hint: "Say it's urgent", you: "Es urgente: hay una gotera en el baño.", next: "c" }] },
        { id: "c", them: "Vaya. ¿Mucha agua?", options: [{ hint: "Describe it calmly", you: "Bastante. He puesto un cubo, pero no para.", next: "d" }, { hint: "Complain it's the second time", you: "Sí, y es la segunda vez este mes.", next: "d" }] },
        { id: "d", them: "Uf, el fontanero no puede hasta el lunes.", options: [{ hint: "Say that's too late", you: "El lunes es demasiado tarde, la verdad.", next: "e" }, { hint: "Ask if there's any other option", you: "¿Habría alguna otra opción antes del lunes?", next: "e" }] },
        { id: "e", them: "Puedo llamar a otro, pero cobra más.", options: [{ hint: "Suggest she pays, it's her flat", you: "Entiendo, pero como es el piso, ¿lo cubriría usted?", next: "f" }, { hint: "Say you won't pay", you: "Yo no voy a pagar eso.", next: "f" }] },
        { id: "f", them: "Bueno, vale. Lo pago yo. ¿Puede estar usted en casa mañana?", options: [{ hint: "Say yes, from nine", you: "Sí, estaré a partir de las nueve.", next: "g" }, { hint: "Say only in the afternoon", you: "Solo por la tarde, después de las tres.", next: "g" }] },
        { id: "g", them: "Perfecto. Le digo que le llame antes.", options: [{ hint: "Thank her and give your number", you: "Muchas gracias. Mi número es el seis, uno, dos…", next: "h" }, { hint: "Thank her", you: "Genial, gracias.", next: "h" }] },
        { id: "h", them: "¿Algo más mientras estamos?", options: [{ hint: "Mention the heating is a bit weak", you: "Ya que estamos: la calefacción calienta poco.", next: "i" }, { hint: "Say no, that's all", you: "No, nada más, gracias.", next: "j" }] },
        { id: "i", them: "Vale, que lo mire también. ¿Algo más?", options: [{ hint: "Say that's all, thanks", you: "No, eso es todo. Muchas gracias por la rapidez.", next: "z" }, { hint: "Say thanks", you: "Nada más. Gracias.", next: "z" }] },
        { id: "j", them: "Pues nada, mañana se arregla.", options: [{ hint: "Thank her warmly", you: "Gracias de verdad. Hasta luego.", next: "z" }, { hint: "Say bye", you: "Vale. Adiós.", next: "z" }] },
        { id: "z", them: "Hasta luego, Alex.", end: "Done: you got it fixed by tomorrow and someone else paid. See how she felt on the meter." },
      ],
    },
    {
      id: "es-long-job",
      icon: "💼",
      level: "B2",
      title: { en: "A job interview at a hotel", es: "Una entrevista de trabajo en un hotel" },
      start: "a",
      mood: { a: [1, 0], b: [1, 0], c: [1, -1], d: [1, 0], e: [1, -1], f: [1, 0], g: [1, 0], h: [1, 0] },
      nodes: [
        { id: "a", them: "Buenos días. Siéntese. ¿Qué tal el viaje?", options: [{ hint: "Small talk: fine, a bit of traffic", you: "Muy bien, gracias. Un poco de tráfico, nada más.", next: "b" }, { hint: "Just say fine", you: "Bien.", next: "b" }] },
        { id: "b", them: "Cuénteme un poco de usted.", options: [{ hint: "Your experience in hotels", you: "Llevo tres años trabajando en recepción en Londres.", next: "c" }, { hint: "Your languages", you: "Hablo inglés y español, y un poco de francés.", next: "c" }] },
        { id: "c", them: "¿Por qué quiere trabajar aquí?", options: [{ hint: "Because of the hotel's reputation and the team", you: "Porque el hotel tiene muy buena fama y me encanta trabajar en equipo.", next: "d" }, { hint: "Because of the money", you: "Porque pagan bien.", next: "d" }] },
        { id: "d", them: "Un cliente se queja de su habitación. ¿Qué hace?", options: [{ hint: "Listen, apologise, offer a solution", you: "Le escucho, le pido disculpas y le ofrezco otra habitación si es posible.", next: "e" }, { hint: "Call the manager", you: "Llamo al encargado.", next: "e" }] },
        { id: "e", them: "¿Cuál es su mayor defecto?", options: [{ hint: "A real flaw and what you do about it", you: "A veces soy demasiado perfeccionista, pero estoy aprendiendo a delegar.", next: "f" }, { hint: "Say you have none", you: "No tengo defectos.", next: "f" }] },
        { id: "f", them: "¿Tiene alguna pregunta para nosotros?", options: [{ hint: "Ask about training", you: "Sí, ¿qué formación ofrecen al principio?", next: "g" }, { hint: "Ask about the shifts", you: "¿Cómo son los turnos?", next: "g" }] },
        { id: "g", them: "Hay dos semanas de formación y turnos rotativos.", options: [{ hint: "Say that sounds good", you: "Me parece muy bien.", next: "h" }, { hint: "Ask when they'll decide", you: "Perfecto. ¿Cuándo sabrán algo?", next: "h" }] },
        { id: "h", them: "Le llamamos esta semana. Gracias por venir.", options: [{ hint: "Thank them and say you look forward to it", you: "Gracias a ustedes. Quedo a la espera.", next: "z" }, { hint: "Say bye", you: "Vale, adiós.", next: "z" }] },
        { id: "z", them: "Que tenga un buen día.", end: "Done: a whole interview. The meter shows how the interviewer felt." },
      ],
    },
  ],
  en: [
    {
      id: "en-long-flat",
      icon: "🏠",
      level: "B1",
      title: { en: "Sorting out a problem with your landlady", es: "Resolver un problema con la casera" },
      start: "a",
      mood: { a: [1, -1], b: [1, 0], c: [1, -1], d: [0, 1], e: [1, -1], f: [1, 0], g: [1, 0], h: [1, 0], i: [1, 1], j: [1, 0] },
      nodes: [
        { id: "a", them: "Hello? Who's this?", options: [{ hint: "Saluda con educación y di quién eres", you: "Hi, good afternoon. It's Alex, from the second floor.", next: "b" }, { hint: "Ve directo al problema", you: "There's a problem with the flat.", next: "b" }] },
        { id: "b", them: "Oh, hi. What's up?", options: [{ hint: "Explica: entra agua por el techo", you: "Water's been coming through the bathroom ceiling since yesterday.", next: "c" }, { hint: "Di que es urgente", you: "It's urgent: there's a leak in the bathroom.", next: "c" }] },
        { id: "c", them: "Oh no. Is it bad?", options: [{ hint: "Descríbelo con calma", you: "Quite bad. I've put a bucket under it, but it won't stop.", next: "d" }, { hint: "Quéjate de que es la segunda vez", you: "Yes, and it's the second time this month.", next: "d" }] },
        { id: "d", them: "Ugh, the plumber can't come till Monday.", options: [{ hint: "Di que es demasiado tarde", you: "Monday's a bit too late, to be honest.", next: "e" }, { hint: "Pregunta si hay otra opción", you: "Is there any other option before Monday?", next: "e" }] },
        { id: "e", them: "I could call someone else, but he charges more.", options: [{ hint: "Sugiere que lo pague ella: es su piso", you: "I understand, but as it's the flat, would you be able to cover it?", next: "f" }, { hint: "Di que tú no pagas", you: "I'm not paying for that.", next: "f" }] },
        { id: "f", them: "Fine, I'll pay. Can you be in tomorrow?", options: [{ hint: "Di que sí, desde las nueve", you: "Yes, I'll be in from nine.", next: "g" }, { hint: "Di que solo por la tarde", you: "Only in the afternoon, after three.", next: "g" }] },
        { id: "g", them: "Perfect. I'll ask him to call you first.", options: [{ hint: "Da las gracias y tu número", you: "Thanks so much. My number's oh seven seven…", next: "h" }, { hint: "Da las gracias", you: "Great, thanks.", next: "h" }] },
        { id: "h", them: "Anything else while I've got you?", options: [{ hint: "Menciona que la calefacción calienta poco", you: "While we're at it: the heating's a bit weak.", next: "i" }, { hint: "Di que no, nada más", you: "No, that's everything, thanks.", next: "j" }] },
        { id: "i", them: "OK, I'll get him to look at that too. Anything else?", options: [{ hint: "Di que es todo, gracias", you: "No, that's all. Thanks for sorting it so quickly.", next: "z" }, { hint: "Da las gracias", you: "That's all. Thanks.", next: "z" }] },
        { id: "j", them: "Right, we'll get it fixed tomorrow.", options: [{ hint: "Da las gracias con calidez", you: "Thanks, I really appreciate it. Bye.", next: "z" }, { hint: "Despídete", you: "OK. Bye.", next: "z" }] },
        { id: "z", them: "Bye, Alex.", end: "Hecho: lo arreglan mañana y no pagas tú. Mira en el medidor cómo se sintió ella." },
      ],
    },
    {
      id: "en-long-job",
      icon: "💼",
      level: "B2",
      title: { en: "A job interview at a hotel", es: "Una entrevista de trabajo en un hotel" },
      start: "a",
      mood: { a: [1, 0], b: [1, 0], c: [1, -1], d: [1, 0], e: [1, -1], f: [1, 0], g: [1, 0], h: [1, 0] },
      nodes: [
        { id: "a", them: "Morning, take a seat. How was your journey?", options: [{ hint: "Charla: bien, algo de tráfico", you: "Fine, thanks. A bit of traffic, nothing major.", next: "b" }, { hint: "Di solo que bien", you: "Fine.", next: "b" }] },
        { id: "b", them: "Tell me a bit about yourself.", options: [{ hint: "Tu experiencia en hoteles", you: "I've been working on reception in Madrid for three years.", next: "c" }, { hint: "Tus idiomas", you: "I speak Spanish and English, and a bit of French.", next: "c" }] },
        { id: "c", them: "Why do you want to work here?", options: [{ hint: "Por la fama del hotel y el equipo", you: "The hotel has a great reputation, and I really enjoy working in a team.", next: "d" }, { hint: "Por el dinero", you: "Because the pay's good.", next: "d" }] },
        { id: "d", them: "A guest complains about their room. What do you do?", options: [{ hint: "Escuchar, disculparte, ofrecer solución", you: "I'd listen, apologise and offer another room if possible.", next: "e" }, { hint: "Llamar al encargado", you: "I'd call the manager.", next: "e" }] },
        { id: "e", them: "What's your biggest weakness?", options: [{ hint: "Un defecto real y qué haces al respecto", you: "I can be a bit of a perfectionist, but I'm learning to delegate.", next: "f" }, { hint: "Di que no tienes", you: "I don't have any.", next: "f" }] },
        { id: "f", them: "Have you got any questions for us?", options: [{ hint: "Pregunta por la formación", you: "Yes, what training do you offer at the start?", next: "g" }, { hint: "Pregunta por los turnos", you: "What are the shifts like?", next: "g" }] },
        { id: "g", them: "Two weeks' training, then rotating shifts.", options: [{ hint: "Di que te parece bien", you: "That sounds great.", next: "h" }, { hint: "Pregunta cuándo decidirán", you: "Perfect. When will you let me know?", next: "h" }] },
        { id: "h", them: "We'll call you this week. Thanks for coming in.", options: [{ hint: "Agradece y di que esperas noticias", you: "Thank you. I look forward to hearing from you.", next: "z" }, { hint: "Despídete", you: "OK, bye.", next: "z" }] },
        { id: "z", them: "Have a good day.", end: "Hecho: una entrevista entera. El medidor muestra cómo se sintió la entrevistadora." },
      ],
    },
  ],
};

// ---------- #4 Interpreting: hear one language, say it in the other ----------
export const INTERPRET: { es: string; en: string; level: "A2" | "B1" | "B2" }[] = [
  { es: "¿A qué hora sale el próximo tren?", en: "What time's the next train?", level: "A2" },
  { es: "Tengo una reserva a nombre de García.", en: "I've got a booking under García.", level: "A2" },
  { es: "¿Me puede ayudar, por favor?", en: "Could you help me, please?", level: "A2" },
  { es: "No entiendo, ¿lo puede repetir?", en: "I don't understand, could you say it again?", level: "A2" },
  { es: "Mi hija es alérgica a los frutos secos.", en: "My daughter's allergic to nuts.", level: "A2" },
  { es: "El ascensor no funciona desde ayer.", en: "The lift hasn't worked since yesterday.", level: "B1" },
  { es: "¿Podríamos cambiar la cita al jueves?", en: "Could we move the appointment to Thursday?", level: "B1" },
  { es: "Llevo dos años viviendo en Londres.", en: "I've been living in London for two years.", level: "B1" },
  { es: "Si hubiera sabido, habría venido antes.", en: "If I'd known, I'd have come earlier.", level: "B2" },
  { es: "Me dijo que me llamaría, pero no lo hizo.", en: "She said she'd call me, but she didn't.", level: "B1" },
  { es: "Lo siento, ha habido un malentendido.", en: "Sorry, there's been a misunderstanding.", level: "B1" },
  { es: "Necesitamos una respuesta antes del viernes.", en: "We need an answer by Friday.", level: "B1" },
  { es: "Aunque llueva, vamos a salir.", en: "Even if it rains, we're going out.", level: "B2" },
  { es: "Es la primera vez que vengo a este barrio.", en: "It's the first time I've been to this area.", level: "B1" },
  { es: "¿Le importa que abra la ventana?", en: "Do you mind if I open the window?", level: "B1" },
  { es: "Ojalá pudiera quedarme más tiempo.", en: "I wish I could stay longer.", level: "B2" },
];

// ---------- #9 Debate club ----------
export const MOTIONS: Record<C, string[]> = {
  es: ["Es mejor vivir en la ciudad que en el campo.", "Los móviles deberían prohibirse en los colegios.", "Todo el mundo debería aprender dos idiomas.", "Trabajar desde casa es mejor que ir a la oficina.", "Los coches deberían prohibirse en el centro de las ciudades.", "Viajar es la mejor forma de aprender."],
  en: ["It's better to live in a city than in the countryside.", "Phones should be banned in schools.", "Everyone should learn two languages.", "Working from home is better than going to the office.", "Cars should be banned from city centres.", "Travel is the best way to learn."],
};
export const FRAMES: Record<C, { stage: Two; lines: string[] }[]> = {
  es: [
    { stage: { en: "Open your case", es: "Abre" }, lines: ["En mi opinión, …", "Lo que defiendo es que …", "Hay tres razones principales."] },
    { stage: { en: "Give a reason and an example", es: "Razona" }, lines: ["En primer lugar, …", "Por ejemplo, …", "Esto demuestra que …"] },
    { stage: { en: "Answer back", es: "Rebate" }, lines: ["Entiendo lo que dices, pero …", "Eso no es del todo cierto, porque …", "Sí, pero no hay que olvidar que …"] },
    { stage: { en: "Close", es: "Cierra" }, lines: ["En resumen, …", "Por todo esto, creo que …", "Al final, lo importante es …"] },
  ],
  en: [
    { stage: { en: "Open", es: "Abre tu postura" }, lines: ["In my view, …", "What I'd argue is that …", "There are three main reasons."] },
    { stage: { en: "Reason", es: "Da una razón y un ejemplo" }, lines: ["First of all, …", "For example, …", "This shows that …"] },
    { stage: { en: "Rebut", es: "Rebate" }, lines: ["I see your point, but …", "That's not entirely true, because …", "Yes, but we mustn't forget that …"] },
    { stage: { en: "Close", es: "Cierra" }, lines: ["To sum up, …", "For all these reasons, I think …", "In the end, what matters is …"] },
  ],
};

// ---------- #11 Newly arrived pupils: survival English for school (the English course) ----------
export const NEWCOMER: { head: string; lines: [en: string, es: string][] }[] = [
  { head: "Primer día", lines: [["Hi, I'm new.", "Hola, soy nuevo / nueva."], ["Where's my classroom?", "¿Dónde está mi clase?"], ["Which room is this?", "¿Qué aula es esta?"], ["Can you show me, please?", "¿Me lo enseñas, por favor?"]] },
  { head: "En clase", lines: [["Sorry, I don't understand.", "Perdona, no lo entiendo."], ["Can you say it again, please?", "¿Puedes repetirlo, por favor?"], ["Can I borrow a pen?", "¿Me dejas un boli?"], ["What page are we on?", "¿En qué página estamos?"], ["How do you say … in English?", "¿Cómo se dice … en inglés?"]] },
  { head: "Necesidades", lines: [["Can I go to the toilet, please?", "¿Puedo ir al baño, por favor?"], ["I don't feel well.", "No me encuentro bien."], ["I've lost my bag.", "He perdido la mochila."], ["Where's the office?", "¿Dónde está la secretaría?"]] },
  { head: "El recreo y el comedor", lines: [["Can I play?", "¿Puedo jugar?"], ["Where do we have lunch?", "¿Dónde comemos?"], ["Can I sit here?", "¿Me puedo sentar aquí?"], ["What's your name?", "¿Cómo te llamas?"]] },
  { head: "Pedir ayuda", lines: [["Can you help me, please?", "¿Me ayudas, por favor?"], ["Someone is being unkind to me.", "Alguien no me está tratando bien."], ["I need to talk to a teacher.", "Necesito hablar con un profesor."]] },
];

// ---------- #12 The teen pack ----------
export const TEEN: Record<C, { id: string; icon: string; title: string; lines: [string, string][] }[]> = {
  es: [
    { id: "gaming", icon: "🎮", title: "Gaming", lines: [["¿Echamos una partida?", "Shall we play a game?"], ["Me han eliminado.", "I got knocked out."], ["¡Qué paquete!", "What a noob! (friendly)"], ["Vamos en equipo.", "Let's team up."], ["Se me ha colgado.", "It's frozen on me."]] },
    { id: "social", icon: "📱", title: "Social life", lines: [["¿Quedamos el sábado?", "Shall we meet on Saturday?"], ["Te escribo luego.", "I'll message you later."], ["Qué fuerte.", "No way! / That's wild."], ["Me da mucha vergüenza.", "It's so embarrassing."], ["Mola mucho.", "It's really cool."]] },
    { id: "school", icon: "🏫", title: "School life", lines: [["Tenemos examen mañana.", "We've got a test tomorrow."], ["¿Has hecho los deberes?", "Have you done the homework?"], ["El profe nos ha puesto un montón.", "The teacher's given us loads."], ["Me ha salido fatal.", "It went really badly."], ["¡Por fin es viernes!", "Finally, it's Friday!"]] },
    { id: "feelings", icon: "💭", title: "Feelings", lines: [["Estoy agobiado.", "I'm stressed out."], ["Paso.", "I'm not bothered."], ["Me hace ilusión.", "I'm excited about it."], ["Estoy de bajón.", "I'm feeling down."], ["¿Estás bien?", "Are you OK?"]] },
  ],
  en: [
    { id: "gaming", icon: "🎮", title: "Videojuegos", lines: [["Fancy a game?", "¿Echamos una partida?"], ["I got knocked out.", "Me han eliminado."], ["Let's squad up.", "Vamos en equipo."], ["It's lagging.", "Va a tirones."], ["GG, well played.", "Buena partida."]] },
    { id: "social", icon: "📱", title: "Vida social", lines: [["Wanna meet up on Saturday?", "¿Quedamos el sábado?"], ["I'll text you later.", "Te escribo luego."], ["No way!", "¡Qué fuerte!"], ["That's so cringe.", "Qué vergüenza."], ["It's well good.", "Mola mucho. (Londres)"]] },
    { id: "school", icon: "🏫", title: "El instituto", lines: [["We've got a test tomorrow.", "Tenemos examen mañana."], ["Have you done the homework?", "¿Has hecho los deberes?"], ["Sir's given us loads.", "El profe nos ha puesto un montón."], ["It went really badly.", "Me ha salido fatal."], ["Finally, it's Friday!", "¡Por fin es viernes!"]] },
    { id: "feelings", icon: "💭", title: "Cómo te sientes", lines: [["I'm so stressed.", "Estoy agobiado."], ["I'm not bothered.", "Paso."], ["I can't wait!", "¡Qué ganas!"], ["I'm feeling a bit down.", "Estoy de bajón."], ["Are you OK?", "¿Estás bien?"]] },
  ],
};

// ---------- #13 Primary: teacher-led, picture-led, songs ----------
export const PRIMARY: Record<C, { id: string; icon: string; title: string; words: [pic: string, word: string][]; song: string[]; game: string }[]> = {
  es: [
    { id: "colours", icon: "🎨", title: "Colours", words: [["🔴", "rojo"], ["🔵", "azul"], ["🟢", "verde"], ["🟡", "amarillo"], ["⚫", "negro"], ["⚪", "blanco"]], song: ["Rojo, azul,", "verde y amarillo,", "negro y blanco,", "¡qué bonito!"], game: "Teacher holds up a colour card; the class shouts the colour. Then 'Simón dice: toca algo azul'." },
    { id: "animals", icon: "🐶", title: "Animals", words: [["🐶", "el perro"], ["🐱", "el gato"], ["🐟", "el pez"], ["🐦", "el pájaro"], ["🐴", "el caballo"], ["🐮", "la vaca"]], song: ["El perro, guau,", "el gato, miau,", "la vaca, mu,", "¿y tú? ¿y tú?"], game: "Make the noise; the class says the animal. Then the class makes the noise when you say the word." },
    { id: "numbers", icon: "🔢", title: "Numbers 1–10", words: [["1️⃣", "uno"], ["2️⃣", "dos"], ["3️⃣", "tres"], ["4️⃣", "cuatro"], ["5️⃣", "cinco"], ["🔟", "diez"]], song: ["Uno, dos, tres,", "salta otra vez,", "cuatro y cinco,", "¡doy un brinco!"], game: "Clap a number; the class says it. Then 'grupos de tres' — children make groups of that number." },
    { id: "body", icon: "🙂", title: "My body", words: [["👀", "los ojos"], ["👃", "la nariz"], ["👄", "la boca"], ["👂", "las orejas"], ["✋", "las manos"], ["🦶", "los pies"]], song: ["Cabeza, hombros,", "manos y pies,", "ojos, nariz,", "¡y otra vez!"], game: "Point and say; the class copies. Then speed it up." },
    { id: "hello", icon: "👋", title: "Hello!", words: [["👋", "hola"], ["😀", "¿qué tal?"], ["👍", "bien"], ["🙏", "gracias"], ["👋", "adiós"], ["🙂", "me llamo…"]], song: ["Hola, hola,", "¿qué tal estás?", "Muy bien, gracias,", "¡y tú, qué tal!"], game: "Pass a soft ball: whoever catches it says 'Hola, me llamo…' and throws it on." },
    { id: "food", icon: "🍎", title: "Food", words: [["🍎", "la manzana"], ["🍌", "el plátano"], ["🍞", "el pan"], ["🥛", "la leche"], ["🧀", "el queso"], ["🍪", "la galleta"]], song: ["Una manzana,", "un plátano,", "pan con queso,", "¡qué rico, mmm!"], game: "A pretend shop: 'Una manzana, por favor' — 'Aquí tienes' — 'Gracias'." },
  ],
  en: [
    { id: "colours", icon: "🎨", title: "Los colores", words: [["🔴", "red"], ["🔵", "blue"], ["🟢", "green"], ["🟡", "yellow"], ["⚫", "black"], ["⚪", "white"]], song: ["Red and blue,", "green and yellow,", "black and white,", "hello, hello!"], game: "La maestra enseña una tarjeta de color y la clase dice el color. Luego «Simon says: touch something blue»." },
    { id: "animals", icon: "🐶", title: "Los animales", words: [["🐶", "a dog"], ["🐱", "a cat"], ["🐟", "a fish"], ["🐦", "a bird"], ["🐴", "a horse"], ["🐮", "a cow"]], song: ["A dog says woof,", "a cat says miaow,", "a cow says moo,", "and what about you?"], game: "Haz el sonido y la clase dice el animal. Luego al revés." },
    { id: "numbers", icon: "🔢", title: "Los números 1–10", words: [["1️⃣", "one"], ["2️⃣", "two"], ["3️⃣", "three"], ["4️⃣", "four"], ["5️⃣", "five"], ["🔟", "ten"]], song: ["One, two, three,", "jump with me,", "four and five,", "we're alive!"], game: "Da palmadas y la clase dice el número. Luego «groups of three»: hacen grupos de ese número." },
    { id: "body", icon: "🙂", title: "Mi cuerpo", words: [["👀", "eyes"], ["👃", "nose"], ["👄", "mouth"], ["👂", "ears"], ["✋", "hands"], ["🦶", "feet"]], song: ["Eyes and nose,", "hands and feet,", "mouth and ears,", "and repeat!"], game: "Señala y dilo; la clase copia. Luego más rápido." },
    { id: "hello", icon: "👋", title: "¡Hola!", words: [["👋", "hello"], ["😀", "how are you?"], ["👍", "fine"], ["🙏", "thank you"], ["👋", "goodbye"], ["🙂", "my name's…"]], song: ["Hello, hello,", "how are you?", "I'm fine, thank you,", "how about you?"], game: "Pasa una pelota blanda: quien la coge dice «Hello, my name's…» y la lanza." },
    { id: "food", icon: "🍎", title: "La comida", words: [["🍎", "an apple"], ["🍌", "a banana"], ["🍞", "bread"], ["🥛", "milk"], ["🧀", "cheese"], ["🍪", "a biscuit"]], song: ["An apple, please,", "a banana too,", "bread and cheese,", "yummy, thank you!"], game: "Una tienda de mentira: «An apple, please» — «Here you are» — «Thank you»." },
  ],
};

// ---------- #17 KS3: three years, Years 7–9 (England; the Spanish course) ----------
export const KS3: { year: 7 | 8 | 9; terms: { title: string; focus: string; topics: string[]; scenes: string[] }[] }[] = [
  {
    year: 7,
    terms: [
      { title: "Autumn 1 · Me and my world", focus: "Greetings, name, age, where you're from", topics: ["meet", "people"], scenes: [] },
      { title: "Autumn 2 · School", focus: "Subjects, opinions with because", topics: ["school"], scenes: [] },
      { title: "Spring 1 · Free time", focus: "Hobbies, likes and dislikes", topics: ["weekends", "sport"], scenes: [] },
      { title: "Spring 2 · Food", focus: "Ordering in a café, numbers and prices", topics: ["cafe", "food"], scenes: ["es-day-1-breakfast"] },
      { title: "Summer 1 · Where I live", focus: "Town, directions, there is / there are", topics: ["directions"], scenes: ["es-day-3-way"] },
      { title: "Summer 2 · Celebrations", focus: "Dates, festivals, the near future", topics: ["seasonal"], scenes: [] },
    ],
  },
  {
    year: 8,
    terms: [
      { title: "Autumn 1 · Holidays", focus: "Past holidays: the preterite", topics: ["travel"], scenes: ["es-twist-train"] },
      { title: "Autumn 2 · Shopping and clothes", focus: "Shops, sizes, comparisons", topics: ["shopping"], scenes: ["es-twist-card"] },
      { title: "Spring 1 · Health", focus: "Body, feeling ill, at the chemist's (no doses)", topics: ["feelings", "doctor"], scenes: ["es-day-7-chemist"] },
      { title: "Spring 2 · Tech and media", focus: "Phones, screens, opinions", topics: ["tech", "music"], scenes: [] },
      { title: "Summer 1 · Weather and the outdoors", focus: "Weather, plans with ir a", topics: ["weather"], scenes: [] },
      { title: "Summer 2 · Time", focus: "Daily routine, telling the time", topics: ["time"], scenes: [] },
    ],
  },
  {
    year: 9,
    terms: [
      { title: "Autumn 1 · Who I am", focus: "Family, relationships, describing people", topics: ["people"], scenes: [] },
      { title: "Autumn 2 · My town, then and now", focus: "Imperfect vs preterite", topics: ["directions", "grammar"], scenes: [] },
      { title: "Spring 1 · Future plans", focus: "Jobs, ambitions, the future", topics: ["school"], scenes: ["es-work-hospitality"] },
      { title: "Spring 2 · Problems and solutions", focus: "Complaints, coping when things go wrong", topics: ["shopping"], scenes: ["es-twist-noschange"] },
      { title: "Summer 1 · Spain today", focus: "Culture, customs, opinions with reasons", topics: ["weekends"], scenes: [] },
      { title: "Summer 2 · Speaking showcase", focus: "Prepared talk and spontaneous questions", topics: ["grammar"], scenes: [] },
    ],
  },
];

// ---------- #19 Head of department pack ----------
export const HOD: { head: string; items: string[] }[] = [
  { head: "Observation: what to look for (15 minutes)", items: ["How many minutes did pupils spend speaking out loud? Aim for a third of the lesson.", "Did every pupil speak, or only volunteers? Cold call by number, not by name.", "Was the new language heard before it was seen?", "Did pupils say whole phrases, not single words?", "Was there a moment of spontaneous speech (an unplanned question)?", "Was the support taken away by the end (from reading to saying from memory)?"] },
  { head: "Coaching conversation", items: ["What went well? Start with one strength.", "One thing to try next lesson, small and specific.", "Which Loop Deck piece would help? Link it.", "Agree a date to look again."] },
  { head: "Department review (half-termly)", items: ["Which topics did each group cover? Use the teaching log, by group code.", "Which pieces worked best? Keep a shortlist.", "What did pupils find hardest? Use the why cards and slip patterns.", "What will we print and prepare for next half-term?", "Any accessibility needs: easy-read prints, big screen, screen-reader mode."] },
  { head: "Never in this pack", items: ["Pupil names or marks against names.", "Safeguarding concerns: follow your school's procedure.", "Recordings of pupils."] },
];

// ---------- #21 Language week kit ----------
export const WEEK: { day: string; assembly: string; staff: { es: string; en: string }; challenge: string }[] = [
  { day: "Monday", assembly: "Why languages? Three surprising places Spanish and English take you.", staff: { es: "¡Buenos días!", en: "Good morning!" }, challenge: "Every class learns one greeting and uses it all day." },
  { day: "Tuesday", assembly: "A two-minute chant for the whole hall.", staff: { es: "¿Qué tal?", en: "How are you?" }, challenge: "Chant-off: each class performs a chant at lunchtime." },
  { day: "Wednesday", assembly: "Food around the Spanish-speaking world.", staff: { es: "¡Que aproveche!", en: "Enjoy your meal!" }, challenge: "Café role-play stall at lunch: order in Spanish, get a sticker." },
  { day: "Thursday", assembly: "Say it without the word: staff vs pupils.", staff: { es: "¡Muy bien!", en: "Well done!" }, challenge: "Taboo tournament in form time." },
  { day: "Friday", assembly: "Showcase: the best of the week.", staff: { es: "¡Buen fin de semana!", en: "Have a good weekend!" }, challenge: "Everyone says one new phrase to someone at home." },
];

// ---------- #30 Audience pages ----------
export const AUDIENCES: { id: string; icon: string; title: Two; lead: Two; points: Two[]; links: { href: string; label: Two }[] }[] = [
  {
    id: "adults",
    icon: "🧑",
    title: { en: "For adult learners", es: "Para adultos que aprenden" },
    lead: { en: "Speak from day one, in short sessions that fit your life.", es: "Habla desde el primer día, en sesiones cortas que encajan en tu vida." },
    points: [
      { en: "You speak in every lesson; nothing is silent reading.", es: "Hablas en cada lección; nada es lectura en silencio." },
      { en: "Real-life scenes: the café, the doctor's, a cancelled train.", es: "Escenas reales: la cafetería, el médico, un tren cancelado." },
      { en: "Your progress stays on your phone. Loop Deck keeps no recordings of your voice.", es: "Tu progreso se queda en tu móvil. Loop Deck no guarda grabaciones de tu voz." },
    ],
    links: [
      { href: "/start", label: { en: "Start in a minute", es: "Empieza en un minuto" } },
      { href: "/tracks", label: { en: "Tracks for your goal", es: "Caminos según tu objetivo" } },
      { href: "/real-life", label: { en: "Real-life scenes", es: "Escenas reales" } },
    ],
  },
  {
    id: "teachers",
    icon: "🧑‍🏫",
    title: { en: "For teachers", es: "Para profesores" },
    lead: { en: "Ready speaking lessons, printables and tools for the board. No pupil accounts.", es: "Clases de expresión oral listas, materiales para imprimir y herramientas para la pizarra. Sin cuentas de alumnos." },
    points: [
      { en: "130 cut-and-make pieces, each with a lesson plan and three levels.", es: "130 piezas de Recorta y monta, cada una con plan de clase y tres niveles." },
      { en: "Cold call by number, mock speaking tests, QR homework.", es: "Preguntar por número, simulacros orales, deberes con QR." },
      { en: "Nothing about a child is stored.", es: "No se guarda nada sobre ningún niño." },
    ],
    links: [
      { href: "/teach", label: { en: "Teacher tools", es: "Herramientas" } },
      { href: "/make", label: { en: "Cut and make", es: "Recorta y monta" } },
      { href: "/teach/builder", label: { en: "Lesson builder", es: "Creador de clases" } },
    ],
  },
  {
    id: "schools",
    icon: "🏫",
    title: { en: "For schools", es: "Para centros" },
    lead: { en: "A speaking-first language programme a whole department can share.", es: "Un programa de idiomas centrado en hablar que todo un departamento puede compartir." },
    points: [
      { en: "A three-year plan for Years 7–9, a term plan and a whole-school print pack.", es: "Un plan de tres años (7.º–9.º), un plan trimestral y un pack de impresión para el centro." },
      { en: "Parent letters in two languages; a pack for newly arrived pupils.", es: "Cartas a las familias en dos idiomas; un pack para alumnos recién llegados." },
      { en: "Privacy by design: no child accounts, no recordings kept, seat codes only.", es: "Privacidad desde el diseño: sin cuentas de niños, sin grabaciones, solo códigos de puesto." },
    ],
    links: [
      { href: "/teach/ks3", label: { en: "Years 7–9 plan", es: "Plan 7.º–9.º" } },
      { href: "/schools", label: { en: "Schools", es: "Centros" } },
      { href: "/teach/department", label: { en: "Head of department pack", es: "Pack para jefatura" } },
    ],
  },
  {
    id: "workplaces",
    icon: "🏢",
    title: { en: "For workplaces", es: "Para empresas" },
    lead: { en: "Phrases staff actually need at work, practised out loud.", es: "Las frases que el personal necesita en el trabajo, practicadas en voz alta." },
    points: [
      { en: "Hospitality and front-desk packs.", es: "Packs de hostelería y recepción." },
      { en: "Real-life work scenes: serving, care, on site, the office.", es: "Escenas de trabajo: atender, cuidar, la obra, la oficina." },
      { en: "A conversation-club kit for staff sessions.", es: "Un kit de club de conversación para sesiones de equipo." },
    ],
    links: [
      { href: "/work/hospitality", label: { en: "Hospitality pack", es: "Pack de hostelería" } },
      { href: "/work/reception", label: { en: "Front-desk pack", es: "Pack de recepción" } },
      { href: "/club", label: { en: "Conversation club", es: "Club de conversación" } },
    ],
  },
];
