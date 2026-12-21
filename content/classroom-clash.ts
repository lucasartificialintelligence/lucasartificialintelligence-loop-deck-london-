/**
 * More classroom pairs (20 Dec, the owner: more clashes in Foundations and Past & contrast). Only pairs Classroom
 * didn't already teach: por/para, saber/conocer, listo/aburrido and fue/era already have lessons.
 * Spanish course: hay/está, pedir/preguntar, muy/mucho (Foundations), estaba/estuvo (Past & contrast).
 * English course mirrors: ask/ask for, very/a lot, bored/boring (Foundations), I've been / I went (Past & contrast).
 * Plain words only, like the rest: no grammar terms.
 */
import type { Lesson } from "./classroom";

export const CLASH: Lesson[] = [
  // ——— Spanish course ———
  {
    id: "es_hay_esta",
    lang: "es",
    group: "foundations",
    title: "Hay or está?",
    level: "A1–A2",
    board: [
      {
        label: "hay: there is, there are",
        rows: [
          { id: "h1", t: "Hay un baño arriba.", tr: "There's a toilet upstairs." },
          { id: "h2", t: "¿Hay una farmacia por aquí?", tr: "Is there a chemist's near here?" },
          { id: "h3", t: "Hay muchos turistas.", tr: "There are lots of tourists." },
        ],
      },
      {
        label: "está, están: where it is",
        rows: [
          { id: "e1", t: "El baño está arriba.", tr: "The toilet is upstairs." },
          { id: "e2", t: "¿Dónde está la farmacia?", tr: "Where's the chemist's?" },
          { id: "e3", t: "Las llaves están en la mesa.", tr: "The keys are on the table." },
        ],
      },
    ],
    beats: [
      { say: "To say there's one, or to ask if there is, Spanish uses «hay»: «Hay un baño arriba».", show: ["h1"], hl: ["h1"] },
      { say: "Once you know which one you mean, the toilet, the chemist's, it's «está»: «El baño está arriba».", show: ["h1", "e1"], hl: ["e1"] },
      { say: "Quick test: «un», «una», «muchos» or a number go with «hay». «el», «la» or «mis» go with «está»: «¿Hay una farmacia por aquí?», «¿Dónde está la farmacia?».", show: ["h1", "h2", "e1", "e2"], hl: ["h2", "e2"] },
      { say: "«Hay» never changes, one or lots: «Hay muchos turistas». «Está» becomes «están» for more than one: «Las llaves están en la mesa».", show: ["h1", "h2", "h3", "e1", "e2", "e3"], hl: ["h3", "e3"] },
    ],
    extra: [
      { t: "Hay un supermercado en la esquina.", tr: "There's a supermarket on the corner.", col: 0 },
      { t: "¿Hay wifi?", tr: "Is there wifi?", col: 0 },
      { t: "El supermercado está en la esquina.", tr: "The supermarket is on the corner.", col: 1 },
      { t: "¿Dónde están los servicios?", tr: "Where are the toilets?", col: 1 },
    ],
    checks: [
      { q: "«Is there a cashpoint near here?»", o: ["¿Hay un cajero por aquí?", "¿Está un cajero por aquí?"], a: 0, why: "Asking if there is one, «un»: «hay».", hl: ["h2"] },
      { q: "«Where's the station?»", o: ["¿Dónde está la estación?", "¿Dónde hay la estación?"], a: 0, why: "The station, you know which one: «está».", hl: ["e2"] },
      { q: "«There are three bedrooms.»", o: ["Hay tres dormitorios.", "Están tres dormitorios."], a: 0, why: "A number: «hay», and it never changes.", hl: ["h3"] },
    ],
    faqs: [
      { id: "where", ask: "How do I ask where something is?", keys: ["where", "donde", "find", "location", "located"], say: "«¿Dónde está…?» for one thing: «¿Dónde está el baño?». «¿Dónde están…?» for more: «¿Dónde están los servicios?».", hl: ["e2"] },
      { id: "none", ask: "How do I say there isn't any?", keys: ["isn't", "aren't", "no hay", "none", "any", "not"], say: "Put «no» in front: «No hay leche», there's no milk. «No hay problema», no problem.", hl: ["h1"] },
      { id: "was", ask: "What about 'there was'?", keys: ["there was", "there were", "habia", "was", "were"], say: "«Había»: «Había mucha gente», there were lots of people. Like «hay», it never changes.", hl: ["h3"] },
      { id: "example", ask: "Give me another example", keys: ["example", "another", "more", "ejemplo", "otro"], say: "Both together: «Hay un bar en la esquina. El bar está abierto hasta las doce». There's a bar on the corner. The bar's open till twelve.", hl: ["h1", "e1"] },
    ],
  },
  {
    id: "es_pedir_preguntar",
    lang: "es",
    group: "foundations",
    title: "Pedir or preguntar?",
    level: "A2",
    board: [
      {
        label: "pedir: ask for something",
        rows: [
          { id: "p1", t: "Pido la cuenta.", tr: "I ask for the bill." },
          { id: "p2", t: "Pidió un café.", tr: "She ordered a coffee." },
          { id: "p3", t: "Te pido un favor.", tr: "I'm asking you a favour." },
        ],
      },
      {
        label: "preguntar: ask a question",
        rows: [
          { id: "q1", t: "Pregunto la hora.", tr: "I ask what time it is." },
          { id: "q2", t: "Le pregunté su nombre.", tr: "I asked him his name." },
          { id: "q3", t: "Pregunta si hay mesa.", tr: "Ask if there's a table." },
        ],
      },
    ],
    beats: [
      { say: "English uses «ask» for two jobs. Spanish splits them. When you want something, it's «pedir»: «Pido la cuenta».", show: ["p1"], hl: ["p1"] },
      { say: "When you want an answer, it's «preguntar»: «Pregunto la hora».", show: ["p1", "q1"], hl: ["q1"] },
      { say: "In a bar or a restaurant, «pedir» is also to order: «Pidió un café».", show: ["p1", "p2", "q1"], hl: ["p2"] },
      { say: "So ask yourself: am I after a thing, or a favour? «Pedir». Information? «Preguntar»: «Pregunta si hay mesa».", show: ["p1", "p2", "p3", "q1", "q2", "q3"], hl: ["p3", "q3"] },
    ],
    extra: [
      { t: "Voy a pedir la carta.", tr: "I'm going to ask for the menu.", col: 0 },
      { t: "Pidió ayuda.", tr: "She asked for help.", col: 0 },
      { t: "¿Puedo preguntarte algo?", tr: "Can I ask you something?", col: 1 },
      { t: "Pregúntale dónde vive.", tr: "Ask him where he lives.", col: 1 },
    ],
    checks: [
      { q: "«She asked for the menu.»", o: ["Pidió la carta.", "Preguntó la carta."], a: 0, why: "She wanted a thing: «pedir».", hl: ["p1"] },
      { q: "«He asked me where I live.»", o: ["Me preguntó dónde vivo.", "Me pidió dónde vivo."], a: 0, why: "He wanted an answer: «preguntar».", hl: ["q2"] },
      { q: "«We ordered two beers.»", o: ["Pedimos dos cervezas.", "Preguntamos dos cervezas."], a: 0, why: "Ordering is «pedir».", hl: ["p2"] },
    ],
    faqs: [
      { id: "order", ask: "How do I order food?", keys: ["order", "ordering", "restaurant", "bar", "food", "comida", "waiter", "camarero"], say: "«Pedir»: «Voy a pedir la paella». In a bar people often just say «¿Me pone un café?».", hl: ["p2"] },
      { id: "favour", ask: "How do I ask a favour?", keys: ["favour", "favor", "help", "ayuda"], say: "«¿Te puedo pedir un favor?», can I ask you a favour? Or «¿Me haces un favor?».", hl: ["p3"] },
      { id: "question", ask: "How do I say 'can I ask you something'?", keys: ["ask you something", "a question", "pregunta", "something"], say: "«¿Te puedo hacer una pregunta?»: in Spanish you make a question, «hacer una pregunta».", hl: ["q1"] },
      { id: "example", ask: "Give me another example", keys: ["example", "another", "more", "ejemplo", "otro"], say: "Both in one: «Le pedí el número y le pregunté a qué hora cierra». I asked him for the number and asked what time it closes.", hl: ["p1", "q2"] },
    ],
  },
  {
    id: "es_muy_mucho",
    lang: "es",
    group: "foundations",
    title: "Muy or mucho?",
    level: "A1–A2",
    board: [
      {
        label: "muy: very",
        rows: [
          { id: "m1", t: "Estoy muy cansado.", tr: "I'm very tired." },
          { id: "m2", t: "Es muy caro.", tr: "It's very expensive." },
          { id: "m3", t: "Habla muy rápido.", tr: "She speaks very fast." },
        ],
      },
      {
        label: "mucho: a lot, lots of",
        rows: [
          { id: "u1", t: "Trabajo mucho.", tr: "I work a lot." },
          { id: "u2", t: "Tengo mucho trabajo.", tr: "I've got lots of work." },
          { id: "u3", t: "Hay muchas personas.", tr: "There are lots of people." },
        ],
      },
    ],
    beats: [
      { say: "«Muy» means very. It goes in front of a word that says what something is like: «Estoy muy cansado». «Es muy caro».", show: ["m1", "m2"], hl: ["m1", "m2"] },
      { say: "«Mucho» means a lot: «Trabajo mucho», I work a lot.", show: ["m1", "m2", "u1"], hl: ["u1"] },
      { say: "In front of a thing, «mucho» means lots of, and it changes to match: «mucho trabajo», «muchas personas».", show: ["m1", "m2", "u1", "u2", "u3"], hl: ["u2", "u3"] },
      { say: "The classic slip is «muy gracias». It's «muchas gracias»: lots of thanks. And never «mucho cansado»: «muy cansado».", show: ["m1", "m2", "m3", "u1", "u2", "u3"], hl: ["m1", "u3"] },
    ],
    extra: [
      { t: "Es muy simpática.", tr: "She's very nice.", col: 0 },
      { t: "Hace muy buen tiempo.", tr: "The weather's really nice.", col: 0 },
      { t: "Llueve mucho.", tr: "It rains a lot.", col: 1 },
      { t: "Tengo mucha hambre.", tr: "I'm really hungry.", col: 1 },
    ],
    checks: [
      { q: "«It's very hot today.»", o: ["Hoy hace mucho calor.", "Hoy hace muy calor."], a: 0, why: "Heat is a thing in Spanish, so «mucho»: lots of heat.", hl: ["u2"] },
      { q: "«Thank you very much.»", o: ["Muchas gracias.", "Muy gracias."], a: 0, why: "Thanks are things: «muchas gracias».", hl: ["u3"] },
      { q: "«She's very nice.»", o: ["Es muy simpática.", "Es mucho simpática."], a: 0, why: "What she's like: «muy».", hl: ["m2"] },
    ],
    faqs: [
      { id: "hot", ask: "Why «mucho calor» and not «muy calor»?", keys: ["calor", "frio", "hot", "cold", "hambre", "hungry", "sed"], say: "Because heat, cold and hunger are things in Spanish: «Hace mucho calor». «Tengo mucha hambre». Lots of heat, lots of hunger.", hl: ["u2"] },
      { id: "thanks", ask: "Why «muchas gracias»?", keys: ["gracias", "thanks", "thank"], say: "«Gracias» are thanks, things, so it's «muchas»: «Muchas gracias».", hl: ["u3"] },
      { id: "too", ask: "How do I say 'too much'?", keys: ["too", "demasiado"], say: "«Demasiado»: «Es demasiado caro», it's too expensive. «Trabajas demasiado», you work too much.", hl: ["m2"] },
      { id: "example", ask: "Give me another example", keys: ["example", "another", "more", "ejemplo", "otro"], say: "«Me gusta mucho Madrid. Es una ciudad muy bonita». I like Madrid a lot. It's a very pretty city.", hl: ["u1", "m2"] },
    ],
  },
  {
    id: "es_estaba_estuvo",
    lang: "es",
    group: "past",
    title: "Estaba or estuvo?",
    level: "A2–B1",
    board: [
      {
        label: "estaba: the scene, what it was like",
        rows: [
          { id: "a1", t: "Estaba en casa cuando llamaste.", tr: "I was at home when you called." },
          { id: "a2", t: "El restaurante estaba lleno.", tr: "The restaurant was full." },
          { id: "a3", t: "Estaba cansada.", tr: "I was tired." },
        ],
      },
      {
        label: "estuvo: a stretch of time, now over",
        rows: [
          { id: "b1", t: "Estuvo en casa dos horas.", tr: "He was at home for two hours." },
          { id: "b2", t: "Estuve en Madrid tres días.", tr: "I was in Madrid for three days." },
          { id: "b3", t: "La comida estuvo genial.", tr: "The meal was great." },
        ],
      },
    ],
    beats: [
      { say: "«Estaba» sets the scene: where you were, how things were, while something else happened. «Estaba en casa cuando llamaste».", show: ["a1"], hl: ["a1"] },
      { say: "«Estuvo» wraps up a stretch of time with a clear end: «Estuvo en casa dos horas». Two hours, then done.", show: ["a1", "b1"], hl: ["b1"] },
      { say: "A clue: «dos horas», «tres días», «todo el día» usually bring «estuve» or «estuvo»: «Estuve en Madrid tres días».", show: ["a1", "b1", "b2"], hl: ["b2"] },
      { say: "Describing how something was? «El restaurante estaba lleno». Summing the whole thing up once it's over? «La comida estuvo genial».", show: ["a1", "a2", "a3", "b1", "b2", "b3"], hl: ["a2", "b3"] },
    ],
    extra: [
      { t: "La calle estaba muy tranquila.", tr: "The street was very quiet.", col: 0 },
      { t: "Estaba en el tren cuando me llamaste.", tr: "I was on the train when you called me.", col: 0 },
      { t: "Estuvimos en la playa todo el día.", tr: "We were on the beach all day.", col: 1 },
      { t: "La fiesta estuvo genial.", tr: "The party was great.", col: 1 },
    ],
    checks: [
      { q: "«I was in Paris for a week.»", o: ["Estuve en París una semana.", "Estaba en París una semana."], a: 0, why: "A week, start to finish: «estuve».", hl: ["b2"] },
      { q: "«I was in the shower when the phone rang.»", o: ["Estaba en la ducha cuando sonó el teléfono.", "Estuve en la ducha cuando sonó el teléfono."], a: 0, why: "The scene when something happened: «estaba».", hl: ["a1"] },
      { q: "«The street was very quiet.»", o: ["La calle estaba muy tranquila.", "La calle estuvo muy tranquila."], a: 0, why: "Describing what it was like: «estaba».", hl: ["a2"] },
    ],
    faqs: [
      { id: "forms", ask: "How do I say it for me, you and we?", keys: ["i was", "you were", "we were", "estuve", "estuviste", "estabas", "forms"], say: "«Estaba», «estabas», «estábamos». And «estuve», «estuviste», «estuvimos»: «Estuvimos en la playa todo el día».", hl: ["a3", "b2"] },
      { id: "verdict", ask: "Can I say «la fiesta estuvo bien»?", keys: ["fiesta", "party", "bien", "genial", "how was", "que tal"], say: "Yes: once it's over and you're summing it up, «estuvo». «¿Qué tal la fiesta?» «Estuvo genial».", hl: ["b3"] },
      { id: "fue", ask: "What about «fue» and «era»?", keys: ["fue", "era", "ser"], say: "Same idea with the other «to be»: «Fue genial», it was great, all over. «Era alto», he was tall, a description. There's a lesson on «fue» in this tab.", hl: ["b3", "a2"] },
      { id: "example", ask: "Give me another example", keys: ["example", "another", "more", "ejemplo", "otro"], say: "Both in one: «Estaba cansada, pero estuve en la fiesta hasta las dos». I was tired, but I was at the party until two.", hl: ["a3", "b2"] },
    ],
  },

  // ——— English course ———
  {
    id: "en_ask_ask_for",
    lang: "en",
    group: "foundations",
    title: "«Ask» o «ask for»: preguntar y pedir",
    level: "A2",
    board: [
      {
        label: "ask for: pedir algo",
        rows: [
          { id: "p1", t: "Can I ask for the bill?", tr: "¿Puedo pedir la cuenta?" },
          { id: "p2", t: "She asked for a glass of water.", tr: "Pidió un vaso de agua." },
          { id: "p3", t: "He asked me for help.", tr: "Me pidió ayuda." },
        ],
      },
      {
        label: "ask: preguntar",
        rows: [
          { id: "q1", t: "Can I ask you something?", tr: "¿Te puedo preguntar una cosa?" },
          { id: "q2", t: "She asked me my name.", tr: "Me preguntó mi nombre." },
          { id: "q3", t: "Ask if they've got a table.", tr: "Pregunta si tienen mesa." },
        ],
      },
    ],
    beats: [
      { say: "En español son dos palabras. En inglés es «ask» para las dos, pero cambia un detalle. Para pedir algo: «ask for». «Can I ask for the bill?»", show: ["p1"], hl: ["p1"] },
      { say: "Para preguntar, solo «ask»: «Can I ask you something?»", show: ["p1", "q1"], hl: ["q1"] },
      { say: "La persona va justo detrás de «ask»: «He asked me for help». «She asked me my name».", show: ["p1", "p3", "q1", "q2"], hl: ["p3", "q2"] },
      { say: "Para pedir comida, lo normal es «order» o «Can I have…?»: «We ordered two pizzas». Pero «ask for the bill» se oye mucho.", show: ["p1", "p2", "p3", "q1", "q2", "q3"], hl: ["p1", "p2"] },
    ],
    extra: [
      { t: "Can I ask for the menu?", tr: "¿Puedo pedir la carta?", col: 0 },
      { t: "She asked for more time.", tr: "Pidió más tiempo.", col: 0 },
      { t: "Can I ask a question?", tr: "¿Puedo hacer una pregunta?", col: 1 },
      { t: "He asked me where I live.", tr: "Me preguntó dónde vivo.", col: 1 },
    ],
    checks: [
      { q: "«Pidió un café.»", o: ["She asked for a coffee.", "She asked a coffee."], a: 0, why: "Pedir algo: «ask for».", hl: ["p2"] },
      { q: "«Le pregunté dónde vive.»", o: ["I asked him where he lives.", "I asked for him where he lives."], a: 0, why: "Preguntar: solo «ask».", hl: ["q2"] },
      { q: "«Me pidió ayuda.»", o: ["He asked me for help.", "He asked me help."], a: 0, why: "Pedir algo: «for» delante de lo que pides.", hl: ["p3"] },
    ],
    faqs: [
      { id: "order", ask: "¿Cómo pido en un restaurante?", keys: ["restaurante", "comida", "order", "bar", "camarero", "pedir comida"], say: "Lo normal es «Can I have…?» o «Could I get…?»: «Can I have a coffee, please?»", hl: ["p2"] },
      { id: "favour", ask: "¿Y pedir un favor?", keys: ["favor", "favour", "ayuda", "help"], say: "«Can I ask you a favour?» O más fácil: «Could you do me a favour?»", hl: ["p3"] },
      { id: "question", ask: "¿Y «hacer una pregunta»?", keys: ["pregunta", "question", "hacer una"], say: "«Ask a question», nunca «make a question»: «Can I ask a question?»", hl: ["q1"] },
      { id: "example", ask: "Dame otro ejemplo", keys: ["ejemplo", "otro", "mas", "example", "another"], say: "Las dos juntas: «I asked for the menu and asked what was good». Pedí la carta y pregunté qué estaba bueno.", hl: ["p1", "q2"] },
    ],
  },
  {
    id: "en_very_a_lot",
    lang: "en",
    group: "foundations",
    title: "«Very» o «a lot»: muy y mucho",
    level: "A1–A2",
    board: [
      {
        label: "very: muy",
        rows: [
          { id: "v1", t: "I'm very tired.", tr: "Estoy muy cansado." },
          { id: "v2", t: "It's very expensive.", tr: "Es muy caro." },
          { id: "v3", t: "Thank you very much.", tr: "Muchas gracias." },
        ],
      },
      {
        label: "a lot, lots of: mucho",
        rows: [
          { id: "l1", t: "I work a lot.", tr: "Trabajo mucho." },
          { id: "l2", t: "I've got lots of work.", tr: "Tengo mucho trabajo." },
          { id: "l3", t: "There are a lot of people.", tr: "Hay mucha gente." },
          { id: "l4", t: "I like it a lot.", tr: "Me gusta mucho." },
        ],
      },
    ],
    beats: [
      { say: "«Very» es «muy», delante de una palabra que dice cómo es algo: «I'm very tired».", show: ["v1"], hl: ["v1"] },
      { say: "«Mucho» después de lo que haces es «a lot», y va al final: «I work a lot». «I like it a lot».", show: ["v1", "l1", "l4"], hl: ["l1", "l4"] },
      { say: "Delante de una cosa: «lots of» o «a lot of». «I've got lots of work». «There are a lot of people».", show: ["v1", "l1", "l2", "l3", "l4"], hl: ["l2", "l3"] },
      { say: "Ojo: «Muchas gracias» es «Thank you very much». Y «me gusta mucho» nunca es «I like it very»: es «I like it a lot».", show: ["v1", "v2", "v3", "l1", "l2", "l3", "l4"], hl: ["v3", "l4"] },
    ],
    extra: [
      { t: "It's very cold.", tr: "Hace mucho frío.", col: 0 },
      { t: "She's very nice.", tr: "Es muy simpática.", col: 0 },
      { t: "It rains a lot.", tr: "Llueve mucho.", col: 1 },
      { t: "There's a lot of traffic.", tr: "Hay mucho tráfico.", col: 1 },
    ],
    checks: [
      { q: "«Hace mucho calor.»", o: ["It's very hot.", "It's a lot hot."], a: 0, why: "En inglés el calor dice cómo está el día: «very hot».", hl: ["v1"] },
      { q: "«Me gusta mucho.»", o: ["I like it a lot.", "I very like it."], a: 0, why: "Después de lo que haces: «a lot», al final.", hl: ["l4"] },
      { q: "«Hay mucho tráfico.»", o: ["There's a lot of traffic.", "There's very traffic."], a: 0, why: "Delante de una cosa: «a lot of».", hl: ["l3"] },
    ],
    faqs: [
      { id: "much", ask: "¿Y «much»?", keys: ["much", "how much", "not much"], say: "«Much» sale sobre todo con «not» y en preguntas: «Not much», no mucho. «How much is it?», ¿cuánto es?", hl: ["l1"] },
      { id: "too", ask: "¿Y «demasiado»?", keys: ["demasiado", "too"], say: "«Too»: «It's too expensive», es demasiado caro. «Too much», demasiado.", hl: ["v2"] },
      { id: "so", ask: "¿Y «tan»?", keys: ["tan", "so", "such"], say: "«So»: «It's so beautiful!», ¡es tan bonito!", hl: ["v2"] },
      { id: "example", ask: "Dame otro ejemplo", keys: ["ejemplo", "otro", "mas", "example", "another"], say: "«I like London a lot. It's a very big city». Me gusta mucho Londres. Es una ciudad muy grande.", hl: ["l4", "v2"] },
    ],
  },
  {
    id: "en_bored_boring",
    lang: "en",
    group: "foundations",
    title: "«Bored» o «boring»: aburrido",
    level: "A2",
    board: [
      {
        label: "-ed: cómo te sientes",
        rows: [
          { id: "d1", t: "I'm bored.", tr: "Estoy aburrido." },
          { id: "d2", t: "She's tired.", tr: "Está cansada." },
          { id: "d3", t: "We're interested.", tr: "Nos interesa." },
          { id: "d4", t: "I'm confused.", tr: "Estoy confundido." },
        ],
      },
      {
        label: "-ing: cómo es la cosa",
        rows: [
          { id: "g1", t: "The film is boring.", tr: "La película es aburrida." },
          { id: "g2", t: "The trip was tiring.", tr: "El viaje fue cansado." },
          { id: "g3", t: "It's very interesting.", tr: "Es muy interesante." },
          { id: "g4", t: "It's confusing.", tr: "Es confuso." },
        ],
      },
    ],
    beats: [
      { say: "En español, «aburrido» sirve para las dos: estar aburrido y ser aburrido. En inglés cambia el final. Cómo te sientes tú: «I'm bored».", show: ["d1"], hl: ["d1"] },
      { say: "Cómo es lo que te hace sentir así: «The film is boring».", show: ["d1", "g1"], hl: ["g1"] },
      { say: "Pasa con muchas palabras: «tired» y «tiring», «interested» e «interesting».", show: ["d1", "d2", "d3", "g1", "g2", "g3"], hl: ["d2", "g2", "d3", "g3"] },
      { say: "Ojo con «I'm boring»: es «soy aburrido», ¡nadie quiere decir eso de sí mismo! Lo normal es «I'm bored».", show: ["d1", "d2", "d3", "d4", "g1", "g2", "g3", "g4"], hl: ["d1", "g1"] },
    ],
    extra: [
      { t: "I'm so tired.", tr: "Estoy cansadísimo.", col: 0 },
      { t: "We were very surprised.", tr: "Nos sorprendimos mucho.", col: 0 },
      { t: "The meeting was boring.", tr: "La reunión fue aburrida.", col: 1 },
      { t: "The news is surprising.", tr: "La noticia es sorprendente.", col: 1 },
    ],
    checks: [
      { q: "«Estoy muy cansada.»", o: ["I'm very tired.", "I'm very tiring."], a: 0, why: "Cómo te sientes: «-ed».", hl: ["d2"] },
      { q: "«La clase fue interesante.»", o: ["The class was interesting.", "The class was interested."], a: 0, why: "Cómo era la clase: «-ing».", hl: ["g3"] },
      { q: "«Estoy confundido.»", o: ["I'm confused.", "I'm confusing."], a: 0, why: "Cómo te sientes: «-ed».", hl: ["d4"] },
    ],
    faqs: [
      { id: "excited", ask: "¿Y «emocionado»?", keys: ["emocionado", "emocionante", "excited", "exciting"], say: "«I'm excited», estoy emocionado. «It's exciting», es emocionante.", hl: ["d1", "g1"] },
      { id: "scared", ask: "¿Y el miedo?", keys: ["miedo", "scared", "scary", "asustado"], say: "«I'm scared», tengo miedo. «It's scary», da miedo.", hl: ["d1"] },
      { id: "rule", ask: "¿Hay una regla fácil?", keys: ["regla", "rule", "como se", "cuando", "diferencia", "difference"], say: "«-ed» para la persona y lo que siente: «I'm bored». «-ing» para lo que lo causa: «It's boring».", hl: ["d1", "g1"] },
      { id: "example", ask: "Dame otro ejemplo", keys: ["ejemplo", "otro", "mas", "example", "another"], say: "«The museum was amazing and we were amazed». El museo era increíble y nos quedamos maravillados.", hl: ["g3", "d3"] },
    ],
  },
  {
    id: "en_been_went",
    lang: "en",
    group: "past",
    title: "«I've been» o «I went»: he estado y fui",
    level: "A2–B1",
    board: [
      {
        label: "I went: con cuándo (ayer, en 2019)",
        rows: [
          { id: "w1", t: "I went to Madrid last year.", tr: "Fui a Madrid el año pasado." },
          { id: "w2", t: "We saw that film on Friday.", tr: "Vimos esa peli el viernes." },
          { id: "w3", t: "She lived in Paris in 2015.", tr: "Vivió en París en 2015." },
        ],
      },
      {
        label: "I've been: alguna vez, hasta hoy",
        rows: [
          { id: "b1", t: "I've been to Madrid.", tr: "He estado en Madrid." },
          { id: "b2", t: "Have you ever seen it?", tr: "¿La has visto alguna vez?" },
          { id: "b3", t: "She's lived here for years.", tr: "Vive aquí desde hace años." },
        ],
      },
    ],
    beats: [
      { say: "Si dices cuándo, ayer, el viernes, en 2019, va la forma corta: «I went to Madrid last year».", show: ["w1"], hl: ["w1"] },
      { say: "Si no importa cuándo, solo que te ha pasado alguna vez: «I've been to Madrid».", show: ["w1", "b1"], hl: ["b1"] },
      { say: "Para «alguna vez», «Have you ever…?»: «Have you ever seen it?». Y si la respuesta dice cuándo, vuelve la corta: «We saw that film on Friday».", show: ["w1", "w2", "b1", "b2"], hl: ["b2", "w2"] },
      { say: "Ojo con lo que sigue hasta hoy: «She's lived here for years», y todavía vive aquí. «She lived in Paris in 2015»: eso ya se acabó.", show: ["w1", "w2", "w3", "b1", "b2", "b3"], hl: ["b3", "w3"] },
    ],
    extra: [
      { t: "I went to Rome in 2019.", tr: "Fui a Roma en 2019.", col: 0 },
      { t: "We met last week.", tr: "Nos conocimos la semana pasada.", col: 0 },
      { t: "I've never been to Scotland.", tr: "Nunca he estado en Escocia.", col: 1 },
      { t: "We've known each other for years.", tr: "Nos conocemos desde hace años.", col: 1 },
    ],
    checks: [
      { q: "«Fui a Londres en 2020.»", o: ["I went to London in 2020.", "I've been to London in 2020."], a: 0, why: "Dices cuándo: la forma corta.", hl: ["w1"] },
      { q: "«¿Has estado alguna vez en Escocia?»", o: ["Have you ever been to Scotland?", "Were you ever to Scotland?"], a: 0, why: "Alguna vez: «Have you ever been…?».", hl: ["b2"] },
      { q: "«Vivo aquí desde 2018.»", o: ["I've lived here since 2018.", "I live here since 2018."], a: 0, why: "Desde un momento hasta hoy: «I've lived».", hl: ["b3"] },
    ],
    faqs: [
      { id: "gone", ask: "¿«Been to» o «gone to»?", keys: ["gone", "been to", "se ha ido", "ido"], say: "«He's been to Rome»: ha estado y ya ha vuelto. «He's gone to Rome»: se ha ido y ahora está allí.", hl: ["b1"] },
      { id: "just", ask: "¿Y «acabo de»?", keys: ["acabo", "acabar", "just"], say: "«I've just…»: «I've just arrived», acabo de llegar.", hl: ["b1"] },
      { id: "yesterday", ask: "¿Por qué no «I've been yesterday»?", keys: ["yesterday", "ayer", "last", "fecha", "cuando"], say: "Porque «yesterday» dice cuándo, y con cuándo va la corta: «I went yesterday».", hl: ["w1"] },
      { id: "example", ask: "Dame otro ejemplo", keys: ["ejemplo", "otro", "mas", "example", "another"], say: "«I've been to Spain three times. The last time, I went to Valencia». He estado en España tres veces. La última vez fui a Valencia.", hl: ["b1", "w1"] },
    ],
  },
];
