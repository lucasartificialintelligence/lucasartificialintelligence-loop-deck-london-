/**
 * Six more Spanish hacks (27 Dec, growth #9: the Spanish course catches up with the English one's 69). Same shape as
 * the others: a card with the formula, each phrase said out loud, a curveball and two tones. Plain words only.
 */
import type { EsLesson, EsSegment } from "@/lib/spanish";

const g = (id: string, text: string): EsSegment => ({ id, kind: "say", lang: "en", text });
const es = (id: string, text: string): EsSegment => ({ id, kind: "say", lang: "es", text });
const p = (id: string, cue: string, answers: string[], think = 4): EsSegment => ({ id, kind: "prompt", cue, answers, think });

export const TIP_APETECE: EsLesson = {
  id: "esh64",
  module: 0,
  title: "Say what you feel like: me apetece, tengo ganas de, me da pereza",
  goal: "Say what you fancy, what you're looking forward to and what you can't be bothered to do.",
  trains: "me apetece, ¿te apetece…?, tengo ganas de, me da pereza",
  minutes: 5,
  tags: ["intermediate", "hints-and-tips", "feelings", "b1-b2"],
  card: {
    title: "What you feel like",
    lead: "Spain says me apetece all day long: for food, plans and everything in between.",
    rows: [
      { say: "Me apetece…", means: "I fancy… / I feel like…", lit: "to me it appeals…", then: "me apetece un café" },
      { say: "¿Te apetece…?", means: "Do you fancy…?", lit: "to you does it appeal…?", then: "¿te apetece salir?" },
      { say: "Tengo ganas de…", means: "I'm looking forward to… / I really want to…", lit: "I have wishes of…", then: "tengo ganas de verte" },
      { say: "Me da pereza…", means: "I can't be bothered to…", lit: "it gives me laziness…", then: "me da pereza cocinar" },
    ],
    rules: ["Me apetece works like me gusta: me apetecen unas patatas (more than one thing).", "Tengo ganas de + a doing word or a thing: tengo ganas de vacaciones."],
  },
  segments: [
    g("s01", "What you feel like, Spain's way. Me apetece: I fancy. ¿Te apetece?: do you fancy? Tengo ganas de: I'm looking forward to. Me da pereza: I can't be bothered."),
    es("s02", "Me apetece un café. ¿Te apetece salir? Tengo ganas de verte. Me da pereza cocinar."),
    p("p01", "I fancy a coffee.", ["Me apetece un café"]),
    p("p02", "Do you fancy going out tonight?", ["¿Te apetece salir esta noche?"]),
    p("p03", "I'm really looking forward to seeing you.", ["Tengo muchas ganas de verte", "Tengo ganas de verte"]),
    p("p04", "I can't be bothered to cook.", ["Me da pereza cocinar", "Me da mucha pereza cocinar"]),
    p("p05", "I fancy some chips.", ["Me apetecen unas patatas", "Me apetecen unas patatas fritas"], 5),
    g("s03", "Curveball: a friend asks, ¿qué te apetece hacer el sábado?"),
    p("p06", "I fancy going to the beach, but I can't be bothered to drive.", ["Me apetece ir a la playa, pero me da pereza conducir"], 6),
    g("s04", "Two tones: keen, then saying no kindly."),
    p("p07", "Keen: I really want to go!", ["¡Tengo muchas ganas de ir!", "¡Qué ganas de ir!"], 3),
    p("p08", "Kindly: I don't really feel like it today.", ["Hoy no me apetece mucho", "La verdad es que hoy no me apetece"], 4),
    g("s05", "What you feel like. Say one out loud today: ¿te apetece un café?"),
  ],
};

export const TIP_YA: EsLesson = {
  id: "esh65",
  module: 0,
  title: "Already, still, no longer, not yet: ya, todavía, ya no, todavía no",
  goal: "Four little words that tell where things stand in time.",
  trains: "ya, todavía, ya no, todavía no, aún",
  minutes: 5,
  tags: ["intermediate", "hints-and-tips", "small-words", "b1-b2"],
  card: {
    title: "Where things stand",
    lead: "Four short words, and English needs a different one for each.",
    rows: [
      { say: "Ya", means: "Already / now", lit: "already", then: "ya he comido" },
      { say: "Todavía · aún", means: "Still", lit: "still", then: "todavía vivo aquí" },
      { say: "Ya no", means: "No longer / not any more", lit: "already not", then: "ya no fumo" },
      { say: "Todavía no · aún no", means: "Not yet", lit: "still not", then: "todavía no he terminado" },
    ],
    rules: ["Todavía and aún mean the same.", "Ya on its own often means 'yeah, I know'."],
  },
  segments: [
    g("s01", "Four little words. Ya: already. Todavía: still. Ya no: not any more. Todavía no: not yet."),
    es("s02", "Ya he comido. Todavía vivo aquí. Ya no fumo. Todavía no he terminado."),
    p("p01", "I've already eaten.", ["Ya he comido"]),
    p("p02", "I still live here.", ["Todavía vivo aquí", "Aún vivo aquí"]),
    p("p03", "I don't smoke any more.", ["Ya no fumo"]),
    p("p04", "I haven't finished yet.", ["Todavía no he terminado", "Aún no he terminado"]),
    p("p05", "Are you still at work?", ["¿Todavía estás en el trabajo?", "¿Sigues en el trabajo?", "¿Aún estás en el trabajo?"], 5),
    g("s03", "Curveball: your flatmate asks, ¿ya has hecho la compra?"),
    p("p06", "Not yet, I'm still in the office.", ["Todavía no, todavía estoy en la oficina", "Aún no, sigo en la oficina", "Todavía no, sigo en la oficina"], 6),
    g("s04", "Two tones: news, then a gentle 'I know'."),
    p("p07", "Great news: I don't work there any more!", ["¡Ya no trabajo allí!", "¡Ya no trabajo ahí!"], 3),
    p("p08", "Yeah, I know, I know.", ["Ya, ya lo sé", "Ya lo sé, ya"], 3),
    g("s05", "Where things stand. Say one out loud: todavía no."),
  ],
};

export const TIP_ECHAR: EsLesson = {
  id: "esh66",
  module: 0,
  title: "One verb, four meanings: echar de menos, echar una mano, echar un vistazo, echar la culpa",
  goal: "Miss someone, lend a hand, have a quick look and blame someone, all with echar.",
  trains: "echar de menos, echar una mano, echar un vistazo, echar la culpa",
  minutes: 5,
  tags: ["intermediate", "hints-and-tips", "verbs", "b1-b2"],
  card: {
    title: "Echar, four ways",
    lead: "Echar means to throw, but it's mostly used in four everyday phrases.",
    rows: [
      { say: "Echar de menos", means: "To miss (someone, something)", lit: "to throw of less", then: "te echo de menos" },
      { say: "Echar una mano", means: "To lend a hand", lit: "to throw a hand", then: "¿me echas una mano?" },
      { say: "Echar un vistazo", means: "To have a quick look", lit: "to throw a glance", then: "échale un vistazo" },
      { say: "Echar la culpa", means: "To blame", lit: "to throw the fault", then: "siempre me echas la culpa" },
    ],
    rules: ["Te echo de menos: I miss you. Spain says this; Latin America often says te extraño."],
  },
  segments: [
    g("s01", "Echar: to throw. But you'll mostly hear it in four phrases: miss, lend a hand, have a look, and blame."),
    es("s02", "Te echo de menos. ¿Me echas una mano? Échale un vistazo. Siempre me echas la culpa."),
    p("p01", "I miss you.", ["Te echo de menos"]),
    p("p02", "Can you give me a hand?", ["¿Me echas una mano?", "¿Me puedes echar una mano?"]),
    p("p03", "Have a quick look at it.", ["Échale un vistazo"]),
    p("p04", "You always blame me.", ["Siempre me echas la culpa"]),
    p("p05", "I miss my family.", ["Echo de menos a mi familia"], 5),
    g("s03", "Curveball: a colleague says, este informe no me convence, ¿qué opinas?"),
    p("p06", "Let me have a look and I'll give you a hand.", ["Déjame echarle un vistazo y te echo una mano", "Le echo un vistazo y te echo una mano"], 6),
    g("s04", "Two tones: warm, then firm."),
    p("p07", "Warm: we miss you a lot!", ["¡Te echamos mucho de menos!"], 3),
    p("p08", "Firm: don't blame me.", ["No me eches la culpa", "A mí no me eches la culpa"], 4),
    g("s05", "Echar, four ways. Say one out loud: ¿me echas una mano?"),
  ],
};

export const TIP_HACE: EsLesson = {
  id: "esh67",
  module: 0,
  title: "Hace: the weather, how long ago, and what's needed (hace frío, hace dos años, hace falta)",
  goal: "Three jobs for one little word: the weather, time ago and what's needed.",
  trains: "hace frío / calor / sol, hace + time, hace falta",
  minutes: 5,
  tags: ["intermediate", "hints-and-tips", "small-words", "b1-b2"],
  card: {
    title: "Hace, three jobs",
    lead: "English says 'it's cold', 'two years ago' and 'you need'. Spanish says hace for all three.",
    rows: [
      { say: "Hace frío · hace calor · hace sol", means: "It's cold · hot · sunny", lit: "it makes cold", then: "hoy hace mucho calor" },
      { say: "Hace + time", means: "… ago", lit: "it makes two years", then: "llegué hace dos años" },
      { say: "Hace falta…", means: "You need… / it takes…", lit: "it makes lack", then: "no hace falta" },
    ],
    rules: ["Weather: hace, not es: hace frío, never es frío.", "No hace falta: there's no need, a friendly 'don't worry'."],
  },
  segments: [
    g("s01", "Hace has three jobs: the weather, how long ago, and what's needed."),
    es("s02", "Hoy hace mucho calor. Llegué hace dos años. No hace falta."),
    p("p01", "It's really hot today.", ["Hoy hace mucho calor", "Hace mucho calor hoy"]),
    p("p02", "It's cold and windy.", ["Hace frío y viento", "Hace frío y hace viento"]),
    p("p03", "I arrived two years ago.", ["Llegué hace dos años"]),
    p("p04", "I saw her a week ago.", ["La vi hace una semana"]),
    p("p05", "There's no need.", ["No hace falta"], 3),
    g("s03", "Curveball: a host asks, ¿te traigo algo más?"),
    p("p06", "No need, thanks. I've just eaten.", ["No hace falta, gracias. Acabo de comer"], 5),
    g("s04", "Two tones: chatting about the weather, then asking what's needed."),
    p("p07", "What lovely weather, eh?", ["¡Qué buen tiempo hace!, ¿eh?", "Qué buen tiempo hace, ¿eh?"], 3),
    p("p08", "Do I need to bring anything?", ["¿Hace falta llevar algo?", "¿Hace falta que lleve algo?"], 5),
    g("s05", "Hace, three jobs. Say one out loud: no hace falta."),
  ],
};

export const TIP_PONERSE: EsLesson = {
  id: "esh68",
  module: 0,
  title: "Getting and becoming: me pongo nervioso, me quedé dormido, se hace tarde",
  goal: "Say how you get, become or end up: nervous, asleep, late.",
  trains: "ponerse + feeling, quedarse + state, hacerse tarde",
  minutes: 5,
  tags: ["intermediate", "hints-and-tips", "verbs", "b1-b2"],
  card: {
    title: "Get, become, end up",
    lead: "English says 'get' for everything. Spanish picks a verb for the kind of change.",
    rows: [
      { say: "Ponerse + feeling", means: "To get (nervous, red, angry)", lit: "to put oneself", then: "me pongo nervioso" },
      { say: "Quedarse + state", means: "To end up (asleep, without…)", lit: "to stay oneself", then: "me quedé dormido" },
      { say: "Se hace tarde", means: "It's getting late", lit: "itself makes late", then: "se nos hace tarde" },
    ],
    rules: ["Ponerse is quick changes: me pongo rojo, se puso contenta.", "Quedarse is how you end up: me quedé sin batería."],
  },
  segments: [
    g("s01", "Get, become, end up. Ponerse for quick changes: nervous, red. Quedarse for how you end up: asleep, without battery. Se hace tarde: it's getting late."),
    es("s02", "Me pongo nervioso. Me quedé dormido. Se hace tarde."),
    p("p01", "I get nervous.", ["Me pongo nervioso", "Me pongo nerviosa"]),
    p("p02", "I overslept.", ["Me quedé dormido", "Me quedé dormida", "Me he quedado dormido", "Me he quedado dormida"]),
    p("p03", "It's getting late.", ["Se hace tarde", "Se está haciendo tarde"]),
    p("p04", "My phone's died.", ["Me he quedado sin batería", "Me quedé sin batería"]),
    p("p05", "She went red.", ["Se puso roja"], 3),
    g("s03", "Curveball: your boss says, ¿por qué has llegado tarde?"),
    p("p06", "Sorry, I overslept and my phone died.", ["Perdón, me quedé dormido y me quedé sin batería", "Perdón, me quedé dormida y me quedé sin batería", "Lo siento, me he quedado dormido y me he quedado sin batería"], 6),
    g("s04", "Two tones: honest, then light."),
    p("p07", "Honestly, I get very nervous before exams.", ["La verdad, me pongo muy nervioso antes de los exámenes", "La verdad, me pongo muy nerviosa antes de los exámenes"], 5),
    p("p08", "Light: right, it's getting late, I'm off!", ["Bueno, se hace tarde, ¡me voy!", "Bueno, que se hace tarde, me voy"], 4),
    g("s05", "Get, become, end up. Say one out loud: se hace tarde."),
  ],
};

export const TIP_DAR: EsLesson = {
  id: "esh69",
  module: 0,
  title: "Feelings with dar: me da igual, me da miedo, me da pena, date prisa",
  goal: "Say you don't mind, you're scared, you feel sorry, and tell someone to hurry.",
  trains: "me da igual, me da miedo, me da pena, me da vergüenza, date prisa",
  minutes: 5,
  tags: ["intermediate", "hints-and-tips", "feelings", "b1-b2"],
  card: {
    title: "It gives me…",
    lead: "Spanish often says a feeling 'gives' itself to you: me da miedo, it gives me fear.",
    rows: [
      { say: "Me da igual", means: "I don't mind / it's all the same to me", lit: "it gives me equal", then: "me da igual, tú eliges" },
      { say: "Me da miedo", means: "It scares me", lit: "it gives me fear", then: "me dan miedo los perros" },
      { say: "Me da pena", means: "I feel sorry / it's a shame", lit: "it gives me sorrow", then: "me da pena irme" },
      { say: "Date prisa", means: "Hurry up", lit: "give yourself hurry", then: "¡date prisa, que perdemos el tren!" },
    ],
    rules: ["More than one thing: me dan miedo las arañas.", "Me da igual can sound cold: add tú eliges to make it kind."],
  },
  segments: [
    g("s01", "Feelings that 'give' themselves to you. Me da igual: I don't mind. Me da miedo: it scares me. Me da pena: I feel sorry. And date prisa: hurry up."),
    es("s02", "Me da igual. Me dan miedo los perros. Me da pena irme. ¡Date prisa!"),
    p("p01", "I don't mind, you choose.", ["Me da igual, tú eliges", "Me da igual, elige tú"]),
    p("p02", "Flying scares me.", ["Me da miedo volar"]),
    p("p03", "It's a shame to leave.", ["Me da pena irme", "Qué pena irme", "Me da pena marcharme"]),
    p("p04", "I'm embarrassed to sing.", ["Me da vergüenza cantar"]),
    p("p05", "Hurry up!", ["¡Date prisa!", "Date prisa"], 3),
    g("s03", "Curveball: a friend asks, ¿pizza o sushi?"),
    p("p06", "I don't mind, but hurry up, I'm starving.", ["Me da igual, pero date prisa, que tengo mucha hambre", "Me da igual, pero date prisa, que me muero de hambre"], 6),
    g("s04", "Two tones: kind, then urgent."),
    p("p07", "Kind: I feel sorry for him.", ["Me da pena", "Me da pena por él"], 3),
    p("p08", "Urgent: hurry up, we're going to miss the train!", ["¡Date prisa, que perdemos el tren!", "¡Date prisa, que vamos a perder el tren!"], 4),
    g("s05", "It gives me… Say one out loud: me da igual."),
  ],
};

export const ES_TIPS_MORE: EsLesson[] = [TIP_APETECE, TIP_YA, TIP_ECHAR, TIP_HACE, TIP_PONERSE, TIP_DAR];
