import type { EsLesson, EsSegment } from "@/lib/spanish";
import type { Lesson, Segment } from "@/lib/types";

/**
 * The C1–C2 path (18 Dec, the owner's review: "stop thinking in topics… nuance, persuasion, speed and cultural
 * fluency"). Four lessons on each course: the same message in three registers, saying no without saying no, real or
 * wished-for (the instinct for "que tenga", taught without grammar words), and arguing a point. Plus the 60-second
 * hot seat (components/HotSeat.tsx).
 */
const g = (id: string, text: string): EsSegment => ({ id, kind: "say", lang: "en", text });
const es = (id: string, text: string): EsSegment => ({ id, kind: "say", lang: "es", text });
const p = (id: string, cue: string, answers: string[], think = 5): EsSegment => ({ id, kind: "prompt", cue, answers, think });

export const ESA_REGISTER: EsLesson = {
  id: "esa1",
  module: 0,
  title: "Same thing, three ways: friend, client, email",
  goal: "Say the same thing to a close friend, to a client and in a work email, so you never sound too stiff or too casual.",
  trains: "tú vs usted, le pido disculpas, quedo a la espera, tranqui",
  minutes: 8,
  card: {
    title: "Three voices for one message",
    lead: "Same news, three people: change the words, not just the tone.",
    rows: [
      { say: "Perdona, que llego tardísimo", means: "To a friend: sorry, I'm running really late" },
      { say: "Disculpe, voy a llegar unos minutos tarde", means: "To a client: I'm sorry, I'll be a few minutes late" },
      { say: "Le pido disculpas por el retraso", means: "In an email: I apologise for the delay" },
      { say: "Quedo a la espera de su respuesta", means: "In an email: I look forward to hearing from you" },
    ],
    rules: ["Friend: tú, short, warm (tranqui, fatal, tardísimo).", "Client: usted, disculpe, podría, cuando le venga bien.", "Email: no contractions of feeling; set phrases do the work (le pido disculpas, quedo a la espera)."],
  },
  segments: [
    g("s01", "One situation, three people. Each time I tell you who you're talking to; answer the way you'd really say it to them."),
    p("p01", "To a close friend: sorry, I'm running really late.", ["Perdona, que llego tardísimo", "Lo siento, voy fatal de tiempo", "Perdona, llego tarde"], 5),
    p("p02", "To a client: I'm sorry, I'm going to be a few minutes late.", ["Disculpe, voy a llegar unos minutos tarde", "Perdone, llegaré unos minutos tarde", "Disculpe, llegaré unos minutos tarde"], 6),
    p("p03", "In an email: I apologise for the delay.", ["Le pido disculpas por el retraso", "Disculpe el retraso", "Le ruego disculpe el retraso"], 5),
    p("p04", "To a friend: can you send me that later?", ["¿Me lo mandas luego?", "¿Me lo pasas luego?", "¿Luego me lo mandas?"], 4),
    p("p05", "To a client: could you send it to me when you can?", ["¿Me lo podría enviar cuando pueda?", "¿Podría enviármelo cuando le venga bien?", "¿Me lo podría mandar cuando pueda?"], 6),
    p("p06", "In an email: I look forward to hearing from you.", ["Quedo a la espera de su respuesta", "Quedo a la espera de sus noticias", "Quedo pendiente de su respuesta"], 5),
    p("p07", "To a friend: no worries, it's fine.", ["Tranqui, no pasa nada", "No te preocupes, no pasa nada", "Tranquilo, no pasa nada"], 4),
    p("p08", "To a client: don't worry, it's no problem at all.", ["No se preocupe, no hay ningún problema", "No se preocupe, no pasa nada", "No se preocupe, no es ningún problema"], 5),
    es("s02", "Perfecto. Tres registros, el mismo mensaje."),
    g("s03", "That's the C1 skill: not more words, the right words for the person in front of you."),
  ],
};

export const ESA_SOFT_NO: EsLesson = {
  id: "esa2",
  module: 0,
  title: "Saying no without saying no",
  goal: "Turn down, disagree and push back the Spanish way: warm, indirect, and still clear.",
  trains: "me viene fatal, yo lo veo de otra manera, no es exactamente así, no es que no quiera",
  minutes: 8,
  card: {
    title: "Soft, but clear",
    lead: "A flat «no» sounds cold. Wrap it: a softener, a reason, another option.",
    rows: [
      { say: "Me temo que mañana me viene fatal", means: "I'm afraid tomorrow's really bad for me" },
      { say: "Yo lo veo más bien de otra manera", means: "I see it rather differently" },
      { say: "No es exactamente así", means: "That's not quite right" },
      { say: "No es que no quiera, es que no puedo", means: "It's not that I don't want to, I just can't" },
    ],
    rules: ["Start soft: me temo que, la verdad es que, con todo el respeto.", "Give a reason, even a tiny one.", "Offer another day or another way: ¿lo dejamos para otro día?"],
  },
  segments: [
    g("s01", "Direct English «no» can land hard in Spanish. Each time, say the soft version: it's still a clear no."),
    p("p01", "I'm afraid tomorrow is really bad for me.", ["Me temo que mañana me viene fatal", "Mañana me viene fatal, la verdad", "Me temo que mañana no me viene bien"], 5),
    p("p02", "I see it rather differently.", ["Yo lo veo más bien de otra manera", "Yo lo veo de otra manera", "Yo lo veo un poco distinto"], 5),
    p("p03", "That's not quite right.", ["No es exactamente así", "No es del todo así", "No es exactamente eso"], 4),
    p("p04", "I'd love to, but this week is impossible.", ["Me encantaría, pero esta semana es imposible", "Me encantaría, pero esta semana lo tengo imposible", "Me encantaría, pero esta semana me es imposible"], 6),
    p("p05", "Let me think about it.", ["Déjame que lo piense", "Déjame pensarlo", "Lo pienso y te digo"], 4),
    p("p06", "Shall we leave it for another day?", ["¿Lo dejamos para otro día?", "¿Qué tal otro día?", "¿Lo dejamos para otro momento?"], 4),
    p("p07", "With all due respect, I don't agree.", ["Con todo el respeto, no estoy de acuerdo", "Con todo respeto, no estoy de acuerdo", "Con el debido respeto, no estoy de acuerdo"], 5),
    p("p08", "It's not that I don't want to, it's that I can't.", ["No es que no quiera, es que no puedo", "No es que no quiera, es que de verdad no puedo"], 5),
    es("s02", "Muy bien. Un no con cariño sigue siendo un no."),
    g("s03", "Next time you need to say no, try: a softener, a reason, another option."),
  ],
};

export const ESA_REAL_OR_WISH: EsLesson = {
  id: "esa3",
  module: 0,
  title: "Real or wished-for: que tiene or que tenga",
  goal: "Feel the difference between what already exists and what you're still hoping for: tengo un piso que tiene… vs busco un piso que tenga….",
  trains: "busco un piso que tenga, cuando llegue, aunque llueva, quiero que vengas, ojalá",
  minutes: 8,
  card: {
    title: "Is it real yet?",
    lead: "If it's real and you know it, the normal form. If you're still looking, wishing, or it hasn't happened yet, the e/a swap.",
    rows: [
      { say: "Tengo un piso que tiene terraza", means: "I've got a flat that has a terrace (it exists)" },
      { say: "Busco un piso que tenga terraza", means: "I'm looking for a flat that has a terrace (not found yet)" },
      { say: "Cuando llegue a casa, te llamo", means: "When I get home, I'll call you (hasn't happened yet)" },
      { say: "Aunque llueva, salimos", means: "Even if it rains, we're going out (maybe it won't)" },
    ],
    rules: ["Real, known, every day: que tiene, cuando llego, aunque llueve.", "Not yet, maybe, wished: que tenga, cuando llegue, aunque llueva.", "Quiero que…, espero que…, ojalá…: always the wished-for form."],
  },
  segments: [
    g("s01", "Pairs today. First the real version, then the not-yet version. Listen for the little swap at the end of the word."),
    p("p01", "I've got a flat that has a terrace.", ["Tengo un piso que tiene terraza"], 5),
    p("p02", "I'm looking for a flat that has a terrace.", ["Busco un piso que tenga terraza", "Estoy buscando un piso que tenga terraza"], 5),
    p("p03", "When I get home, I always have a coffee.", ["Cuando llego a casa, siempre me tomo un café", "Cuando llego a casa, siempre tomo un café"], 6),
    p("p04", "When I get home, I'll call you.", ["Cuando llegue a casa, te llamo", "Cuando llegue a casa, te llamaré"], 5),
    p("p05", "Even though it's raining, we're going out.", ["Aunque llueve, salimos", "Aunque está lloviendo, salimos", "Aunque llueve, vamos a salir"], 5),
    p("p06", "Even if it rains, we're going out.", ["Aunque llueva, salimos", "Aunque llueva, vamos a salir"], 5),
    p("p07", "I want you to come.", ["Quiero que vengas", "Quiero que vengáis"], 3),
    p("p08", "I hope it goes well for you.", ["Espero que te vaya bien", "Ojalá te vaya bien", "Espero que te salga bien"], 4),
    es("s02", "Muy bien. Lo real, y lo que todavía no lo es."),
    g("s03", "Your test from now on: is it real yet? If not, swap the ending."),
  ],
};

export const ESA_ARGUE: EsLesson = {
  id: "esa4",
  module: 0,
  title: "Arguing your point: dicho esto, por mucho que, aun así",
  goal: "Hold your side in a real debate, working from home vs the office, with the joining words natives use to build an argument.",
  trains: "lo que pasa es que, sin embargo, dicho esto, por mucho que, aun así, en resumen",
  minutes: 9,
  card: {
    title: "The shape of an argument",
    lead: "Point, but, however much, even so, sum up: six phrases carry a whole debate.",
    rows: [
      { say: "Lo que pasa es que…", means: "The thing is…" },
      { say: "Dicho esto, depende del trabajo", means: "Having said that, it depends on the job" },
      { say: "Por mucho que te guste tu casa…", means: "However much you like your home…" },
      { say: "Aun así, yo elegiría dos días en casa", means: "Even so, I'd choose two days at home" },
    ],
    rules: ["Lo que pasa es que: your main point.", "Sin embargo / dicho esto: turn it round.", "Por mucho que + the wished-for form: por mucho que te guste.", "En resumen: land it."],
  },
  segments: [
    g("s01", "The debate: working from home or in the office. Build the argument line by line, out loud."),
    p("p01", "The thing is, working from home saves a lot of time.", ["Lo que pasa es que trabajar desde casa ahorra mucho tiempo", "Lo que pasa es que trabajando desde casa ahorras mucho tiempo"], 7),
    p("p02", "However, you lose touch with the team.", ["Sin embargo, pierdes el contacto con el equipo", "Sin embargo, te pierdes el contacto con el equipo"], 5),
    p("p03", "Having said that, it depends on the job.", ["Dicho esto, depende del trabajo", "Dicho esto, depende del puesto"], 4),
    p("p04", "However much you like your home, you need to get out.", ["Por mucho que te guste tu casa, necesitas salir", "Por mucho que te guste tu casa, hace falta salir"], 7),
    p("p05", "Even so, I'd choose two days at home.", ["Aun así, yo elegiría dos días en casa", "Aun así, me quedaría con dos días en casa"], 5),
    p("p06", "I take your point, but it's not that simple.", ["Entiendo lo que dices, pero no es tan sencillo", "Te entiendo, pero no es tan fácil", "Entiendo lo que dices, pero no es tan fácil"], 6),
    p("p07", "On the one hand you save time, and on the other you feel alone.", ["Por un lado ahorras tiempo y por otro te sientes solo", "Por un lado ahorras tiempo, pero por otro te sientes solo"], 7),
    p("p08", "To sum up, the best thing is a mix.", ["En resumen, lo mejor es una mezcla", "En resumen, lo mejor es combinar las dos cosas"], 5),
    es("s02", "Muy bien argumentado."),
    g("s03", "Use two of these in your next real conversation: dicho esto, and aun así."),
  ],
};

export const ES_ADVANCED: EsLesson[] = [ESA_REGISTER, ESA_SOFT_NO, ESA_REAL_OR_WISH, ESA_ARGUE];

// ——— The English course: the same four, for Spanish speakers learning English ———
const gEn = (id: string, text: string): Segment => ({ id, kind: "say", voice: "guide", lang: "es", text });
const pEn = (id: string, es: string, answers: string[], think = 5, mistakes?: { said: string; fix: string }[]): Segment => ({ id, kind: "prompt", es, answers: answers.map((text) => ({ text })), think, tags: ["polite"], ...(mistakes ? { mistakes } : {}) });
const adv = (id: string, title: string, titleEs: string, goalEs: string, minutes: number, segments: Segment[]): Lesson => ({ id, module: 0, track: "lab", title, titleEs, goalEs, minutes, segments });

export const ENA_REGISTER = adv("ena1", "Same thing, three ways: friend, client, email", "Lo mismo, de tres maneras: amigo, cliente, email", "Decir lo mismo a un amigo, a un cliente y en un email de trabajo, sin sonar ni demasiado tieso ni demasiado informal.", 8, [
  gEn("s01", "Una situación, tres personas. Cada vez te digo con quién hablas; contesta como se lo dirías de verdad."),
  pEn("p01", "A un amigo: perdona, llego tardísimo.", ["Sorry I'm running really late", "Sorry I'm going to be really late", "Sorry I'm really late"], 4),
  pEn("p02", "A un cliente: disculpe, voy a llegar unos minutos tarde.", ["I'm sorry I'm going to be a few minutes late", "Apologies I'll be a few minutes late", "I'm sorry I'll be a few minutes late"], 6),
  pEn("p03", "En un email: le pido disculpas por el retraso.", ["I apologise for the delay", "Please accept my apologies for the delay", "Apologies for the delay"], 5),
  pEn("p04", "A un amigo: ¿me lo mandas luego?", ["Can you send it to me later", "Can you send me it later", "Can you send it over later"], 4),
  pEn("p05", "A un cliente: ¿me lo podría enviar cuando pueda?", ["Could you send it to me when you get a chance", "Would you mind sending it when you can", "Could you send it to me when you can"], 6),
  pEn("p06", "En un email: quedo a la espera de su respuesta.", ["I look forward to hearing from you", "I look forward to your reply"], 5),
  pEn("p07", "A un amigo: tranqui, no pasa nada.", ["No worries it's fine", "Don't worry about it", "No worries"], 3),
  pEn("p08", "A un cliente: no se preocupe, no hay ningún problema.", ["Please don't worry it's no problem at all", "Don't worry it's not a problem at all", "That's absolutely fine"], 5),
  gEn("s02", "Perfecto: tres registros, el mismo mensaje. Eso es el nivel C1: no más palabras, sino las palabras justas para cada persona."),
]);

export const ENA_SOFT_NO = adv("ena2", "Saying no without saying no", "Decir que no sin decir no", "Rechazar, discrepar y poner pegas a la británica: con suavidad, de forma indirecta y aun así claro.", 8, [
  gEn("s01", "En Reino Unido, un «no» seco suena muy duro. Di siempre la versión suave: sigue siendo un no claro."),
  pEn("p01", "Me temo que mañana me viene fatal.", ["I'm afraid tomorrow's really bad for me", "I'm afraid tomorrow doesn't really work for me", "Tomorrow's not great for me I'm afraid"], 5),
  pEn("p02", "Yo lo veo de otra manera.", ["I see it a bit differently", "I'd see it slightly differently", "I see it differently"], 4),
  pEn("p03", "No es exactamente así.", ["That's not quite right", "It's not quite like that"], 4),
  pEn("p04", "Me encantaría, pero esta semana es imposible.", ["I'd love to but this week's impossible", "I'd love to but this week's a nightmare", "I'd love to but this week is impossible"], 5),
  pEn("p05", "Déjame que lo piense.", ["Let me think about it", "Let me have a think", "I'll have a think"], 3),
  pEn("p06", "¿Lo dejamos para otro día?", ["Shall we leave it for another day", "Can we do another day", "Maybe another time"], 4),
  pEn("p07", "Con todo respeto, no estoy de acuerdo.", ["With respect I don't agree", "With all due respect I don't agree", "With respect I'm not sure I agree"], 5),
  pEn("p08", "No es que no quiera, es que no puedo.", ["It's not that I don't want to it's that I can't", "It's not that I don't want to I just can't"], 5),
  gEn("s02", "Muy bien. La fórmula británica: algo que suaviza, una razón y otra opción."),
]);

export const ENA_WHEN = adv("ena3", "When I get home, never when I will get", "Cuando llegue: «when I get», nunca «when I will get»", "Lo que en español va con «que tenga», «cuando llegue» o «quiero que vengas» en inglés va de otra forma: las trampas de siempre, una a una.", 8, [
  gEn("s01", "En español cambias la terminación cuando algo aún no es real. En inglés no: tiene sus propias trampas. Vamos a por ellas."),
  pEn("p01", "Busco un piso que tenga terraza.", ["I'm looking for a flat with a terrace", "I'm looking for a flat that has a terrace"], 5),
  pEn("p02", "Cuando llegue a casa, te llamo.", ["When I get home I'll call you", "I'll call you when I get home", "I'll ring you when I get home"], 5, [{ said: "When I will get home I will call you", fix: "Después de «when», sin «will»: when I get home, I'll call you." }]),
  pEn("p03", "Aunque llueva, salimos.", ["Even if it rains we're going out", "We're going out even if it rains"], 5),
  pEn("p04", "Aunque llueve, salimos.", ["Even though it's raining we're going out", "We're going out even though it's raining"], 5),
  pEn("p05", "Quiero que vengas.", ["I want you to come"], 3, [{ said: "I want that you come", fix: "En inglés no hay «that» aquí: I want you to come." }]),
  pEn("p06", "Espero que te vaya bien.", ["I hope it goes well", "I hope it goes well for you", "Hope it goes well"], 4),
  pEn("p07", "Ojalá estuvieras aquí.", ["I wish you were here"], 4, [{ said: "Ojalá you are here", fix: "Para un deseo imposible ahora: I wish you were here." }]),
  pEn("p08", "Si lo hubiera sabido, te lo habría dicho.", ["If I'd known I would have told you", "If I had known I'd have told you", "If I'd known I'd have told you"], 6, [{ said: "If I would have known I would have told you", fix: "Sin «would» después de «if»: if I'd known, I'd have told you." }]),
  gEn("s02", "Muy bien. Tu prueba a partir de hoy: después de «when» y de «if», nada de «will» ni «would»."),
]);

export const ENA_ARGUE = adv("ena4", "Arguing your point: having said that, even so", "Defender tu opinión: having said that, even so", "Mantener tu postura en un debate de verdad (teletrabajo u oficina) con las palabras que usan los nativos para construir un argumento.", 8, [
  gEn("s01", "El debate: trabajar desde casa o en la oficina. Construye el argumento frase a frase, en voz alta."),
  pEn("p01", "Lo que pasa es que trabajar desde casa ahorra mucho tiempo.", ["The thing is working from home saves a lot of time", "The thing is working from home saves loads of time"], 6),
  pEn("p02", "Sin embargo, pierdes el contacto con el equipo.", ["However you lose touch with the team", "Mind you you lose touch with the team"], 5),
  pEn("p03", "Dicho esto, depende del trabajo.", ["Having said that it depends on the job", "That said it depends on the job"], 4),
  pEn("p04", "Por mucho que te guste tu casa, necesitas salir.", ["However much you like your home you need to get out", "No matter how much you like your home you need to get out"], 7),
  pEn("p05", "Aun así, yo elegiría dos días en casa.", ["Even so I'd go for two days at home", "Even so I'd choose two days at home"], 5),
  pEn("p06", "Te entiendo, pero no es tan sencillo.", ["I take your point but it's not that simple", "I see what you mean but it's not that simple"], 6),
  pEn("p07", "Por un lado ahorras tiempo y por otro te sientes solo.", ["On the one hand you save time and on the other you feel lonely", "On the one hand you save time but on the other you feel isolated"], 7),
  pEn("p08", "En resumen, lo mejor es una mezcla.", ["All in all the best thing is a mix", "To sum up the best thing is a mix", "In short the best thing is a mix"], 5),
  gEn("s02", "Muy bien argumentado. Usa dos de estas en tu próxima conversación: having said that, y even so."),
]);

export const EN_ADVANCED: Lesson[] = [ENA_REGISTER, ENA_SOFT_NO, ENA_WHEN, ENA_ARGUE];
