/**
 * Classroom (19 Dec, the owner's request from a Gemini spec): a drawn teacher talks through one tricky pair at a time
 * with a small board, and you can put your hand up and ask. Answers come from a fixed list matched to your question,
 * so there is no AI and no cost (paid services are off). Plain words throughout: no grammar terms in anything a learner
 * reads or hears. Words in «» are said in the language being learned; the rest in the learner's own language.
 * Spanish course: soy/estoy, «fue», está abierto. English course (mirrors): I'm hungry, make/do, say/tell.
 * More lessons are in classroom-more.ts and classroom-clash.ts (20 Dec: hay/está, pedir/preguntar, muy/mucho, estaba/estuvo
 * and the English mirrors); each belongs to one of three tabs (Group).
 */
import { teachFor } from "./classroom-teach";
import { MORE } from "./classroom-more";
import { CLASH } from "./classroom-clash";

export type Row = { id: string; t: string; tr: string };
export type Column = { label: string; rows: Row[] };
export type Beat = { say: string; show: string[]; hl?: string[] };
export type Check = { q: string; o: string[]; a: number; why: string; hl: string[] };
export type Faq = { id: string; ask: string; keys: string[]; say: string; hl: string[]; more?: string };
/** The three tabs on the classroom page (19 Dec). */
export type Group = "foundations" | "past" | "local";
export type Lesson = { id: string; lang: "es" | "en"; group?: Group; title: string; level: string; board: Column[]; beats: Beat[]; checks: Check[]; faqs: Faq[]; extra?: Extra[];
  /** Only these sides are said out loud in "Say it" (a "sounds odd" side is never practised). */
  sayCols?: number[];
  /** The two columns aren't opposites (a sounds lesson): no "which side is it?" questions. */
  noSides?: true;
};
/** 21 Dec (the owner: "other examples as how it could be said"): more lines that aren't on the board, each with its side. */
export type Extra = { t: string; tr: string; col: number };

const BASE: Lesson[] = [
  {
    id: "es_ser_vs_estar_basics",
    lang: "es",
    title: "Soy or estoy?",
    level: "A1–A2",
    board: [
      {
        label: "soy / es: what someone or something is",
        rows: [
          { id: "s1", t: "Soy profesora.", tr: "I'm a teacher." },
          { id: "s2", t: "Es de Madrid.", tr: "She's from Madrid." },
          { id: "s3", t: "Es alto.", tr: "He's tall." },
        ],
      },
      {
        label: "estoy / está: how or where they are now",
        rows: [
          { id: "e1", t: "Estoy cansada.", tr: "I'm tired." },
          { id: "e2", t: "Está en casa.", tr: "She's at home." },
          { id: "e3", t: "Está contento hoy.", tr: "He's happy today." },
          { id: "e4", t: "Madrid está en España.", tr: "Madrid is in Spain." },
        ],
      },
    ],
    beats: [
      { say: "In Spanish there are two ways to say «I am». Listen: «Soy profesora». «Estoy cansada». In English both are «I am». Spanish picks a different word.", show: ["s1", "e1"], hl: ["s1", "e1"] },
      { say: "Use «soy» for what you are: your job, where you're from, what you're like. «Soy profesora». «Es de Madrid». «Es alto».", show: ["s1", "s2", "s3", "e1"], hl: ["s1", "s2", "s3"] },
      { say: "Use «estoy» for how you are right now, and for where you are. «Estoy cansada». «Está en casa». «Está contento hoy».", show: ["s1", "s2", "s3", "e1", "e2", "e3"], hl: ["e1", "e2", "e3"] },
      { say: "One to watch: where something is always takes «está», even when it never moves. «Madrid está en España».", show: ["s1", "s2", "s3", "e1", "e2", "e3", "e4"], hl: ["e4"] },
    ],
    extra: [
      { t: "Soy de Londres.", tr: "I'm from London.", col: 0 },
      { t: "Mi madre es médica.", tr: "My mum is a doctor.", col: 0 },
      { t: "Estoy en el tren.", tr: "I'm on the train.", col: 1 },
      { t: "Mi madre está enferma.", tr: "My mum is ill.", col: 1 },
    ],
    checks: [
      { q: "«Hoy ___ muy cansada.»", o: ["estoy", "soy"], a: 0, why: "How you feel today: «estoy».", hl: ["e1"] },
      { q: "«___ de Londres.»", o: ["Soy", "Estoy"], a: 0, why: "Where you're from: «soy».", hl: ["s2"] },
    ],
    faqs: [
      { id: "where", ask: "What about places?", keys: ["where", "place", "location", "city", "donde", "lugar", "sitio", "en casa"], say: "For where someone or something is, it's always «está»: «Está en casa». «Madrid está en España».", hl: ["e2", "e4"], more: "Another one: «El baño está al fondo», the toilet is at the back." },
      { id: "feel", ask: "What about feelings?", keys: ["feel", "feeling", "mood", "happy", "sad", "tired", "angry", "siento", "emocion", "cansado", "contento", "triste"], say: "How you feel right now takes «estoy»: «Estoy cansada». «Está contento hoy».", hl: ["e1", "e3"], more: "Another: «Estoy nerviosa», I'm nervous." },
      { id: "job", ask: "What about jobs?", keys: ["job", "work", "profession", "teacher", "doctor", "trabajo", "profesion", "oficio"], say: "Your job is what you are, so it's «soy»: «Soy profesora». «Es médico».", hl: ["s1"], more: "Another: «Somos estudiantes», we're students." },
      { id: "forever", ask: "Is it 'forever' versus 'for now'?", keys: ["permanent", "temporary", "forever", "always", "change", "permanente", "temporal", "siempre"], say: "That's a good start: «soy» for what something is, «estoy» for how it is now. But it isn't only about time. «Madrid está en España» never changes, and it still takes «está», because it's about where.", hl: ["e4", "s1"] },
      { id: "from", ask: "Where I'm from?", keys: ["from", "origin", "nationality", "de donde", "origen", "nacionalidad", "english", "spanish"], say: "Where you're from is part of who you are: «Soy de Leeds». «Es de Madrid».", hl: ["s2"], more: "And nationality too: «Soy inglés»." },
      { id: "example", ask: "Give me another example", keys: ["example", "another", "more", "ejemplo", "otro", "mas"], say: "Here's a pair: «Es simpático», he's a friendly person. «Está simpático hoy», he's being friendly today.", hl: ["s3", "e3"] },
      { id: "diff", ask: "So what's the difference?", keys: ["difference", "when", "which", "why", "diferencia", "cuando", "cual", "por que", "porque"], say: "Quick version: «soy» for what you are, your job, where you're from, what you're like. «Estoy» for how you are right now, and where you are.", hl: ["s1", "e1"] },
    ],
  },
  {
    id: "es_fue_ir_o_ser",
    lang: "es",
    title: "«Fue»: went or was?",
    level: "A2",
    board: [
      {
        label: "fue + a…: went somewhere",
        rows: [
          { id: "g1", t: "Fue a Madrid.", tr: "He went to Madrid." },
          { id: "g2", t: "Fue al cine.", tr: "She went to the cinema." },
          { id: "g3", t: "Fuimos a la playa.", tr: "We went to the beach." },
        ],
      },
      {
        label: "fue + what it was like: was",
        rows: [
          { id: "w1", t: "Fue un desastre.", tr: "It was a disaster." },
          { id: "w2", t: "Fue genial.", tr: "It was great." },
          { id: "w3", t: "La fiesta fue el sábado.", tr: "The party was on Saturday." },
        ],
      },
    ],
    beats: [
      { say: "Here's a surprise: «fue» can mean «went», and it can mean «was». Same word! «Fue a Madrid». «Fue genial».", show: ["g1", "w2"], hl: ["g1", "w2"] },
      { say: "If «a» or «al» comes straight after it, it's about going somewhere: «went». «Fue al cine». «Fuimos a la playa».", show: ["g1", "g2", "g3", "w2"], hl: ["g1", "g2", "g3"] },
      { say: "If it tells you what something was like, or when it was, it means «was». «Fue un desastre». «La fiesta fue el sábado».", show: ["g1", "g2", "g3", "w1", "w2", "w3"], hl: ["w1", "w2", "w3"] },
      { say: "The trick: look at the next word. «a» or «al»: someone went. Anything else: it was.", show: ["g1", "g2", "g3", "w1", "w2", "w3"], hl: ["g2", "w1"] },
    ],
    extra: [
      { t: "Fue al médico ayer.", tr: "He went to the doctor's yesterday.", col: 0 },
      { t: "Fueron a Sevilla en tren.", tr: "They went to Seville by train.", col: 0 },
      { t: "El examen fue difícil.", tr: "The exam was hard.", col: 1 },
      { t: "Fue un día muy largo.", tr: "It was a very long day.", col: 1 },
    ],
    checks: [
      { q: "«Ayer Ana fue al médico.» Went or was?", o: ["went", "was"], a: 0, why: "«fue al…»: going somewhere, so «went».", hl: ["g2"] },
      { q: "«La película fue aburrida.» Went or was?", o: ["was", "went"], a: 0, why: "It says what the film was like: «was».", hl: ["w1"] },
    ],
    faqs: [
      { id: "why", ask: "Why is it the same word?", keys: ["why", "same", "both", "por que", "mismo", "igual"], say: "It's just how Spanish grew: the words for «go» and «be» ended up sharing these forms. Spanish speakers never mix them up, because the next word gives it away.", hl: ["g1", "w1"] },
      { id: "tell", ask: "How do I tell them apart?", keys: ["tell", "know", "difference", "how", "apart", "como", "saber", "diferencia"], say: "Look at the next word. «fue a» or «fue al»: someone went. «fue genial», «fue el sábado»: it was.", hl: ["g2", "w2"] },
      { id: "me", ask: "How do I say 'I went'?", keys: ["i went", "i was", "fui", "me", "yo", "we", "you", "nosotros"], say: "«Fui»: I went, or I was. «Fuiste»: you went. «Fuimos»: we went. «Fui a Madrid». «Fui feliz allí», I was happy there.", hl: ["g3"], more: "Another: «Fuimos al concierto y fue increíble», we went to the concert and it was amazing." },
      { id: "era", ask: "What about «era»?", keys: ["era", "used to", "estaba", "solia", "antes"], say: "«Fue» is for something finished: the party, the trip. For how things used to be, Spanish uses «era»: «Era muy alto de niño», he was very tall as a child.", hl: ["w3"] },
      { id: "example", ask: "Give me another example", keys: ["example", "another", "more", "ejemplo", "otro", "mas"], say: "Both in one: «Fuimos a la playa y fue genial». We went to the beach and it was great.", hl: ["g3", "w2"] },
    ],
  },
  {
    id: "es_estar_estados_resultados",
    lang: "es",
    title: "«Está abierto»: how things are now",
    level: "A2–B1",
    board: [
      {
        label: "está: how it is right now",
        rows: [
          { id: "n1", t: "La tienda está abierta.", tr: "The shop is open." },
          { id: "n2", t: "La puerta está cerrada.", tr: "The door is closed." },
          { id: "n3", t: "El café está frío.", tr: "The coffee is cold." },
          { id: "n4", t: "Estoy lista.", tr: "I'm ready." },
        ],
      },
      {
        label: "es: what it is like",
        rows: [
          { id: "l1", t: "La tienda es grande.", tr: "The shop is big." },
          { id: "l2", t: "El café es colombiano.", tr: "The coffee is Colombian." },
          { id: "l3", t: "Es muy lista.", tr: "She's very clever." },
        ],
      },
    ],
    beats: [
      // 21 Dec (the owner: "it's not clearly explained"): one question, asked every time, built up slowly.
      { say: "English has one word for «is». Spanish has two: «está» and «es». To choose, ask yourself one question: am I saying how something is right now, or what it's like?", show: [] },
      { say: "How something is right now takes «está». «La tienda está abierta»: the shop is open. Right now. Tonight it will be closed.", show: ["n1"], hl: ["n1"] },
      { say: "The same with a door: «La puerta está cerrada». It's closed now, but someone could open it in a minute.", show: ["n1", "n2"], hl: ["n2"] },
      { say: "What something is like takes «es». «La tienda es grande»: the shop is big. It was big yesterday, and it will be big tomorrow.", show: ["n1", "n2", "l1"], hl: ["l1"] },
      { say: "Where something comes from is part of what it's like: «El café es colombiano». But if your coffee has gone cold, that's how it is right now: «El café está frío».", show: ["n1", "n2", "n3", "l1", "l2"], hl: ["l2", "n3"] },
      { say: "Now the clever part. The same word can change its meaning. «Estoy lista» means I'm ready, right now. «Es muy lista» means she's very clever: that's what she's like.", show: ["n1", "n2", "n3", "n4", "l1", "l2", "l3"], hl: ["n4", "l3"] },
      { say: "So, every time, ask: right now, or what it's like? Right now: «está». What it's like: «es».", show: ["n1", "n2", "n3", "n4", "l1", "l2", "l3"], hl: ["n1", "l1"] },
    ],
    extra: [
      { t: "La sopa está caliente.", tr: "The soup is hot.", col: 0 },
      { t: "Estoy cansado hoy.", tr: "I'm tired today.", col: 0 },
      { t: "El banco está cerrado.", tr: "The bank is closed.", col: 0 },
      { t: "Mi casa es pequeña.", tr: "My house is small.", col: 1 },
      { t: "Mi hermano es muy alto.", tr: "My brother is very tall.", col: 1 },
      { t: "La película es muy larga.", tr: "The film is very long.", col: 1 },
    ],
    checks: [
      { q: "«La farmacia ya ___ cerrada.»", o: ["está", "es"], a: 0, why: "Closed right now: «está».", hl: ["n2"] },
      { q: "«Mi hermano ___ muy listo: saca buenas notas.»", o: ["es", "está"], a: 0, why: "Clever is what he's like: «es listo».", hl: ["l3"] },
    ],
    faqs: [
      { id: "listo", ask: "Listo: ready or clever?", keys: ["listo", "lista", "ready", "clever", "smart", "inteligente"], say: "«Estoy listo»: I'm ready. «Es listo»: he's clever. The little word in front changes everything.", hl: ["n4", "l3"], more: "Same with «aburrido»: «Estoy aburrido», I'm bored. «Es aburrido», it's boring." },
      { id: "aburrido", ask: "Bored or boring?", keys: ["bored", "boring", "aburrido", "aburrida"], say: "«Estoy aburrido»: I'm bored, right now. «Es aburrido»: it's boring, that's what it's like.", hl: ["n4", "l3"] },
      { id: "open", ask: "Why «está abierto» and not «es»?", keys: ["open", "closed", "abierto", "cerrado", "why", "por que"], say: "Because open or closed is how the shop is right now: tomorrow morning it'll be different. So «está abierta», «está cerrada».", hl: ["n1", "n2"] },
      { id: "example", ask: "Give me another example", keys: ["example", "another", "more", "ejemplo", "otro", "mas"], say: "«La sopa está rica»: the soup tastes good, this soup, today. «La comida española es rica»: Spanish food is tasty, in general.", hl: ["n3", "l2"] },
    ],
  },

  // English course, for Spanish speakers: the mirror lessons.
  {
    id: "en_be_hungry_not_have",
    lang: "en",
    title: "«I'm hungry», no «I have hunger»",
    level: "A1–A2",
    board: [
      {
        label: "En español «tengo…», en inglés «I'm…»",
        rows: [
          { id: "h1", t: "I'm hungry.", tr: "Tengo hambre." },
          { id: "h2", t: "I'm cold.", tr: "Tengo frío." },
          { id: "h3", t: "I'm 20.", tr: "Tengo 20 años." },
          { id: "h4", t: "You're right.", tr: "Tienes razón." },
        ],
      },
      {
        label: "«I have…»: cosas que tienes",
        rows: [
          { id: "v1", t: "I have a car.", tr: "Tengo coche." },
          { id: "v2", t: "I have two brothers.", tr: "Tengo dos hermanos." },
          { id: "v3", t: "I have a cold.", tr: "Estoy resfriado." },
        ],
      },
    ],
    beats: [
      { say: "En español dices «tengo hambre». En inglés no: se dice «I'm hungry». Literalmente, «estoy hambriento».", show: ["h1"], hl: ["h1"] },
      { say: "Lo mismo con el frío, el calor y la edad: «I'm cold». «I'm hot». «I'm 20».", show: ["h1", "h2", "h3"], hl: ["h2", "h3"] },
      { say: "«I have» es para cosas que tienes: «I have a car». «I have two brothers».", show: ["h1", "h2", "h3", "v1", "v2"], hl: ["v1", "v2"] },
      { say: "Y una que sorprende: «tienes razón» es «You're right». Y «estoy resfriado» es «I have a cold». ¡Al revés!", show: ["h1", "h2", "h3", "h4", "v1", "v2", "v3"], hl: ["h4", "v3"] },
    ],
    extra: [
      { t: "I'm thirsty.", tr: "Tengo sed.", col: 0 },
      { t: "I'm 35.", tr: "Tengo 35 años.", col: 0 },
      { t: "I have a dog.", tr: "Tengo un perro.", col: 1 },
      { t: "I have a meeting at ten.", tr: "Tengo una reunión a las diez.", col: 1 },
    ],
    checks: [
      { q: "«Tengo 30 años.»", o: ["I'm 30.", "I have 30 years."], a: 0, why: "La edad va con «I'm».", hl: ["h3"] },
      { q: "«Tengo sed.»", o: ["I'm thirsty.", "I have thirsty."], a: 0, why: "Hambre, sed, frío: «I'm».", hl: ["h1"] },
    ],
    faqs: [
      { id: "age", ask: "¿Y la edad?", keys: ["age", "edad", "anos", "years", "old", "cuantos"], say: "La edad va con «I'm»: «I'm 20». O más largo: «I'm 20 years old». Nunca «I have 20 years».", hl: ["h3"] },
      { id: "afraid", ask: "¿Y «tengo miedo»?", keys: ["miedo", "afraid", "scared", "sueno", "sleepy", "prisa", "hurry"], say: "También con «I'm»: «I'm scared», tengo miedo. «I'm sleepy», tengo sueño. «I'm in a hurry», tengo prisa.", hl: ["h1", "h2"] },
      { id: "why", ask: "¿Por qué es diferente?", keys: ["por que", "porque", "why", "diferente", "different"], say: "En inglés, el hambre o el frío son cómo estás, no algo que tienes. Por eso «I'm hungry», como «estoy hambriento».", hl: ["h1"] },
      { id: "example", ask: "Dame otro ejemplo", keys: ["ejemplo", "otro", "mas", "example", "another", "more"], say: "«I'm hot», tengo calor. «I'm lucky», tengo suerte.", hl: ["h2"] },
    ],
  },
  {
    id: "en_make_or_do",
    lang: "en",
    title: "«Make» o «do»: los dos son «hacer»",
    level: "A2",
    board: [
      {
        label: "make: crear o producir algo",
        rows: [
          { id: "m1", t: "make a cake", tr: "hacer una tarta" },
          { id: "m2", t: "make a mistake", tr: "cometer un error" },
          { id: "m3", t: "make a phone call", tr: "hacer una llamada" },
          { id: "m4", t: "make a noise", tr: "hacer ruido" },
        ],
      },
      {
        label: "do: tareas y actividades",
        rows: [
          { id: "d1", t: "do your homework", tr: "hacer los deberes" },
          { id: "d2", t: "do the washing-up", tr: "fregar los platos" },
          { id: "d3", t: "do exercise", tr: "hacer ejercicio" },
          { id: "d4", t: "do your best", tr: "hacer lo que puedas" },
        ],
      },
    ],
    beats: [
      { say: "En español todo es «hacer». En inglés hay dos: «make» y «do».", show: ["m1", "d1"], hl: ["m1", "d1"] },
      { say: "«Make» es cuando creas algo que antes no estaba: «make a cake», «make a noise», «make a phone call».", show: ["m1", "m3", "m4", "d1"], hl: ["m1", "m3", "m4"] },
      { say: "«Do» es para tareas y actividades: «do your homework», «do the washing-up», «do exercise».", show: ["m1", "m3", "m4", "d1", "d2", "d3"], hl: ["d1", "d2", "d3"] },
      { say: "Dos que hay que aprender de memoria: «make a mistake», cometer un error, y «do your best», hacer lo que puedas.", show: ["m1", "m2", "m3", "m4", "d1", "d2", "d3", "d4"], hl: ["m2", "d4"] },
    ],
    extra: [
      { t: "make dinner", tr: "hacer la cena", col: 0 },
      { t: "make a decision", tr: "tomar una decisión", col: 0 },
      { t: "do the shopping", tr: "hacer la compra", col: 1 },
      { t: "do a course", tr: "hacer un curso", col: 1 },
    ],
    checks: [
      { q: "«Hago los deberes por la tarde.»", o: ["I do my homework in the afternoon.", "I make my homework in the afternoon."], a: 0, why: "Deberes son una tarea: «do».", hl: ["d1"] },
      { q: "«He cometido un error.»", o: ["I've made a mistake.", "I've done a mistake."], a: 0, why: "Un error se «make».", hl: ["m2"] },
    ],
    faqs: [
      { id: "bed", ask: "¿Y «hacer la cama»?", keys: ["cama", "bed"], say: "«Make the bed». Piensa que la cama queda hecha, creada otra vez.", hl: ["m1"] },
      { id: "shopping", ask: "¿Y «hacer la compra»?", keys: ["compra", "shopping", "compras"], say: "«Do the shopping». Es una tarea, como «do the washing-up».", hl: ["d2"] },
      { id: "rule", ask: "¿Hay una regla fácil?", keys: ["regla", "rule", "como se", "saber", "cuando", "diferencia", "difference"], say: "Pista rápida: si al final hay algo nuevo, una tarta, una llamada, un ruido, es «make». Si es una tarea o una actividad, es «do».", hl: ["m1", "d1"] },
      { id: "example", ask: "Dame otro ejemplo", keys: ["ejemplo", "otro", "mas", "example", "another", "more"], say: "«Make friends», hacer amigos. «Do the ironing», planchar.", hl: ["m4", "d2"] },
    ],
  },
  {
    id: "en_say_or_tell",
    lang: "en",
    title: "«Say» o «tell»: los dos son «decir»",
    level: "A2–B1",
    board: [
      {
        label: "say + lo que dices",
        rows: [
          { id: "y1", t: "She said it was late.", tr: "Dijo que era tarde." },
          { id: "y2", t: "Say hello to Ana.", tr: "Saluda a Ana." },
          { id: "y3", t: "What did he say?", tr: "¿Qué dijo?" },
        ],
      },
      {
        label: "tell + a quién se lo dices",
        rows: [
          { id: "t1", t: "She told me it was late.", tr: "Me dijo que era tarde." },
          { id: "t2", t: "Tell me the truth.", tr: "Dime la verdad." },
          { id: "t3", t: "Tell him a story.", tr: "Cuéntale un cuento." },
        ],
      },
    ],
    beats: [
      { say: "En español, «decir». En inglés, «say» y «tell». Escucha: «She said it was late». «She told me it was late».", show: ["y1", "t1"], hl: ["y1", "t1"] },
      { say: "«Tell» casi siempre lleva a la persona justo después: «told me», «tell him». «Tell me the truth».", show: ["y1", "t1", "t2", "t3"], hl: ["t1", "t2", "t3"] },
      { say: "«Say» va directo a lo que dices, sin la persona: «She said it was late». «What did he say?».", show: ["y1", "y3", "t1", "t2", "t3"], hl: ["y1", "y3"] },
      { say: "Truco: si puedes poner «me», «him» o «her» justo detrás, es «tell».", show: ["y1", "y2", "y3", "t1", "t2", "t3"], hl: ["t1", "y2"] },
    ],
    extra: [
      { t: "He said he was tired.", tr: "Dijo que estaba cansado.", col: 0 },
      { t: "Say it again, please.", tr: "Dilo otra vez, por favor.", col: 0 },
      { t: "He told me he was tired.", tr: "Me dijo que estaba cansado.", col: 1 },
      { t: "Tell me about your weekend.", tr: "Cuéntame qué tal el fin de semana.", col: 1 },
    ],
    checks: [
      { q: "«Me dijo su nombre.»", o: ["He told me his name.", "He said me his name."], a: 0, why: "Con la persona detrás («me»): «tell».", hl: ["t1"] },
      { q: "«¿Qué has dicho?»", o: ["What did you say?", "What did you tell?"], a: 0, why: "Sin persona: «say».", hl: ["y3"] },
    ],
    faqs: [
      { id: "say_to", ask: "¿Y «say to me»?", keys: ["say to", "to me", "decir a", "a mi"], say: "Se puede, pero es menos común: «She said to me…». Lo normal es «She told me…».", hl: ["t1"] },
      { id: "story", ask: "¿Y contar un cuento o un chiste?", keys: ["cuento", "chiste", "joke", "story", "historia", "mentira", "lie", "truth", "verdad"], say: "Siempre «tell»: «tell a story», «tell a joke», «tell the truth», «tell a lie».", hl: ["t2", "t3"] },
      { id: "rule", ask: "¿Hay una regla fácil?", keys: ["regla", "rule", "como se", "saber", "cuando", "diferencia", "difference"], say: "Si va la persona justo detrás, «tell me», «tell him», es «tell». Si no, «say».", hl: ["t1", "y1"] },
      { id: "example", ask: "Dame otro ejemplo", keys: ["ejemplo", "otro", "mas", "example", "another", "more"], say: "«Say sorry», pide perdón. «Tell me why», dime por qué.", hl: ["y2", "t2"] },
    ],
  },
];

const GROUP_OF: Record<string, Group> = {
  es_ser_vs_estar_basics: "foundations",
  es_estar_estados_resultados: "foundations",
  es_fue_ir_o_ser: "past",
  en_be_hungry_not_have: "foundations",
  en_make_or_do: "foundations",
  en_say_or_tell: "past",
};
// 26 Dec (#3): every explanation to the «Está abierto» standard (content/classroom-teach.ts).
export const LESSONS: Lesson[] = [...BASE.map((l) => ({ ...l, group: GROUP_OF[l.id] ?? l.group })), ...MORE, ...CLASH].map((l) => ({ ...l, beats: teachFor(l) }));
export const groupOf = (l: Lesson): Group => l.group ?? "foundations";

export const lesson = (id: string) => LESSONS.find((l) => l.id === id) ?? null;
export const lessonsFor = (lang: "es" | "en") => LESSONS.filter((l) => l.lang === lang);

const plain = (s: string) => ` ${s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9'\s]/g, " ").replace(/\s+/g, " ").trim()} `;

/** The best prepared answer for a question, or null. Longer key phrases count for more; "why"-type words alone
 *  only win when nothing more specific matches. */
export function matchFaq(l: Lesson, question: string): Faq | null {
  const q = plain(question);
  let best: Faq | null = null;
  let score = 0;
  for (const f of l.faqs) {
    let s = 0;
    for (const k of f.keys) {
      const w = plain(k);
      // Whole words; a longer word may also start a longer one ("pay" finds "paying", "feel" finds "feelings").
      const hit = q.includes(w) || (w.trim().length >= 3 && q.includes(w.trimEnd()));
      if (hit) s += w.trim().split(" ").length + (k.length > 5 ? 1 : 0);
    }
    if (s > score) {
      score = s;
      best = f;
    }
  }
  return score > 0 ? best : null;
}

/** Split a teacher line into parts: «…» is said in the language being learned, the rest in the learner's own. */
export function parts(say: string, target: "es" | "en"): { t: string; lang: "es" | "en" }[] {
  const own = target === "es" ? "en" : "es";
  return say
    .split(/(«[^»]+»)/)
    .map((p) => p.trim())
    // 21 Dec (the owner: "full stop, full stop, full stop"): a bit that's only punctuation is never spoken.
    .filter((p) => /[\p{L}\p{N}]/u.test(p))
    .map((p) => (p.startsWith("«") ? { t: p.slice(1, -1), lang: target } : { t: p, lang: own }));
}

/** 20 Dec: question words that say nothing about the lesson itself. */
const STOP = new Set(
  "what why how when where which who the and for with this that you your can say does mean means about are was were not but its it's use used then than there their they have has had our out get got just like more some any also into from them would could should will one two lot lots ask asking question please thanks thank que como cuando donde cual quien los las una unos unas del por que porque con para mas pero sin dice decir significa puedo puede esto esta este eso esa ese".split(" "),
);

/**
 * 20 Dec (the owner: no more "I don't have an answer" wall). When no prepared answer fits, find the line on the board
 * the question is about, if any: the one sharing the most words with it. Never guesses beyond the board.
 */
export function rowFor(l: Lesson, question: string): { row: Row; col: Column } | null {
  const words = [...new Set(plain(question).trim().split(" "))].filter((w) => w.length >= 3 && !STOP.has(w));
  if (!words.length) return null;
  let best: { row: Row; col: Column } | null = null;
  let score = 0;
  for (const col of l.board)
    for (const row of col.rows) {
      const have = new Set(plain(row.t).trim().split(" "));
      const s = words.reduce((n, w) => n + (have.has(w) ? (w.length >= 5 ? 2 : 1) : 0), 0);
      if (s > score) {
        score = s;
        best = { row, col };
      }
    }
  return best;
}

/**
 * 21 Dec (the owner: "there needs to be more tests"): every lesson gets more questions than its own few. Each line on
 * the board, and each extra example, becomes "which side is it?", with the two sides as the answers. A steady shuffle,
 * the same every time, so a class sees the same order.
 */
export function moreChecks(l: Lesson, max = 6): Check[] {
  if (l.board.length !== 2 || l.noSides) return [];
  const sides = l.board.map((c) => {
    const [head, ...rest] = c.label.split(":");
    return rest.length ? `${head!.trim()}: ${rest.join(":").trim()}` : c.label;
  });
  const lines = [
    ...l.board.flatMap((c, col) => c.rows.map((r) => ({ t: r.t, tr: r.tr, col, hl: [r.id] }))),
    ...(l.extra ?? []).map((x) => ({ t: x.t, tr: x.tr, col: x.col, hl: [] as string[] })),
  ];
  // The extras first (new to the learner), then the board, mixed by a fixed step.
  const order = [...lines.filter((x) => !x.hl.length), ...lines.filter((x) => x.hl.length)];
  // A step that shares no factor with the count visits every line once (5 alone repeats itself when there are 10).
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  const step = [5, 3, 7, 11, 13].find((x) => gcd(x, order.length) === 1) ?? 1;
  const mixed = order.map((_, k) => order[(k * step) % order.length]!);
  return mixed.slice(0, max).map((x) => ({ q: `«${x.t}»`, o: sides, a: x.col, why: `${sides[x.col]}: «${x.t}», ${x.tr}`, hl: x.hl }));
}
/** The lines to say out loud in "Say it": the board, then the extra examples. */
export const sayLines = (l: Lesson) => {
  const ok = (col: number) => !l.sayCols || l.sayCols.includes(col);
  return [
    ...l.board.flatMap((c, col) => (ok(col) ? c.rows.map((r) => ({ id: r.id, t: r.t, tr: r.tr })) : [])),
    ...(l.extra ?? []).flatMap((x, k) => (ok(x.col) ? [{ id: `x${k}`, t: x.t, tr: x.tr }] : [])),
  ];
};
