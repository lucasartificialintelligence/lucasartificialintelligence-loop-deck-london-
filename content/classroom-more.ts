/**
 * More classroom lessons (19 Dec, the owner's topic list from Gemini). Same shape as content/classroom.ts, plain words
 * only. Spanish course: tengo/hace, me gusta, false friends, fui/iba, por/para, saber/conocer, tú/usted, ordering,
 * the doctor's, the sounds. English course mirrors: false friends, there is / it's, I went / I was going, for/since,
 * polite asking, the doctor's, the sounds.
 */
import type { Lesson } from "./classroom";

export const MORE: Lesson[] = [
  // ——— Spanish course ———
  {
    id: "es_tener_hacer",
    lang: "es",
    group: "foundations",
    title: "Tengo 30 años, hace frío",
    level: "A1–A2",
    board: [
      {
        label: "tengo…: about you",
        rows: [
          { id: "t1", t: "Tengo 30 años.", tr: "I'm 30." },
          { id: "t2", t: "Tengo frío.", tr: "I'm cold." },
          { id: "t3", t: "Tengo hambre.", tr: "I'm hungry." },
          { id: "t4", t: "Tengo razón.", tr: "I'm right." },
        ],
      },
      {
        label: "hace…: the weather",
        rows: [
          { id: "w1", t: "Hace frío.", tr: "It's cold." },
          { id: "w2", t: "Hace sol.", tr: "It's sunny." },
          { id: "w3", t: "Hace buen tiempo.", tr: "The weather's nice." },
          { id: "w4", t: "Está nublado.", tr: "It's cloudy." },
        ],
      },
    ],
    beats: [
      { say: "English says «I am» for your age: I'm 30. Spanish says you have the years: «Tengo 30 años».", show: ["t1"], hl: ["t1"] },
      { say: "Same for hungry, cold and right: «Tengo hambre». «Tengo frío». «Tengo razón».", show: ["t1", "t2", "t3", "t4"], hl: ["t2", "t3", "t4"] },
      { say: "For the weather, Spanish says «hace»: «Hace frío». «Hace sol». «Hace buen tiempo».", show: ["t1", "t2", "t3", "t4", "w1", "w2", "w3"], hl: ["w1", "w2", "w3"] },
      { say: "Careful: «Tengo frío» is you feeling cold. «Hace frío» is the weather. And clouds take «está»: «Está nublado».", show: ["t1", "t2", "t3", "t4", "w1", "w2", "w3", "w4"], hl: ["t2", "w1", "w4"] },
    ],
    extra: [
      { t: "Tengo calor.", tr: "I'm hot.", col: 0 },
      { t: "Tengo sed.", tr: "I'm thirsty.", col: 0 },
      { t: "Hace calor.", tr: "It's hot.", col: 1 },
      { t: "Hace viento.", tr: "It's windy.", col: 1 },
    ],
    checks: [
      { q: "«I'm 25.»", o: ["Tengo 25 años.", "Soy 25 años."], a: 0, why: "Your age: «tengo… años».", hl: ["t1"] },
      { q: "«It's really hot today.»", o: ["Hoy hace mucho calor.", "Hoy es mucho calor."], a: 0, why: "The weather: «hace».", hl: ["w1"] },
    ],
    faqs: [
      { id: "age", ask: "How do I ask someone's age?", keys: ["age", "old", "years", "edad", "anos", "cuantos"], say: "Your age is something you have: «Tengo 30 años». To ask: «¿Cuántos años tienes?», how old are you?", hl: ["t1"] },
      { id: "cold", ask: "I'm cold or it's cold?", keys: ["cold", "hot", "frio", "calor", "difference", "diferencia", "me or"], say: "«Tengo calor»: I'm hot, me. «Hace calor»: it's hot, the weather.", hl: ["t2", "w1"] },
      { id: "rain", ask: "What about rain and snow?", keys: ["rain", "raining", "snow", "llueve", "lluvia", "nieve", "nieva"], say: "Rain and snow have their own words: «Llueve», it's raining. «Nieva», it's snowing.", hl: ["w2"] },
      { id: "example", ask: "Give me another example", keys: ["example", "another", "more", "ejemplo", "otro"], say: "«Tengo sed», I'm thirsty. «Tengo sueño», I'm sleepy. «Hace viento», it's windy.", hl: ["t3", "w3"] },
    ],
  },
  {
    id: "es_me_gusta",
    lang: "es",
    group: "foundations",
    title: "Me gusta or me gustan?",
    level: "A1–A2",
    board: [
      {
        label: "me gusta: one thing, or doing something",
        rows: [
          { id: "g1", t: "Me gusta el café.", tr: "I like coffee." },
          { id: "g2", t: "Me gusta bailar.", tr: "I like dancing." },
          { id: "g3", t: "Me encanta Madrid.", tr: "I love Madrid." },
        ],
      },
      {
        label: "me gustan: more than one",
        rows: [
          { id: "p1", t: "Me gustan los perros.", tr: "I like dogs." },
          { id: "p2", t: "Me encantan tus zapatos.", tr: "I love your shoes." },
          { id: "p3", t: "Me duelen los pies.", tr: "My feet hurt." },
        ],
      },
    ],
    beats: [
      { say: "«Me gusta» works back to front. It really means «it pleases me». So «Me gusta el café»: coffee pleases me.", show: ["g1"], hl: ["g1"] },
      { say: "If what you like is more than one, it changes: «Me gustan los perros». Dogs please me.", show: ["g1", "p1"], hl: ["p1"] },
      { say: "For doing things, keep «gusta»: «Me gusta bailar».", show: ["g1", "g2", "p1"], hl: ["g2"] },
      { say: "«Encanta», for love it, and «duele», for hurts, work the same way: «Me encantan tus zapatos». «Me duelen los pies».", show: ["g1", "g2", "g3", "p1", "p2", "p3"], hl: ["g3", "p2", "p3"] },
    ],
    extra: [
      { t: "Me gusta el mar.", tr: "I like the sea.", col: 0 },
      { t: "Me gusta leer.", tr: "I like reading.", col: 0 },
      { t: "Me gustan las fresas.", tr: "I like strawberries.", col: 1 },
      { t: "Me gustan tus gafas.", tr: "I like your glasses.", col: 1 },
    ],
    checks: [
      { q: "«___ las películas de miedo.»", o: ["Me gustan", "Me gusta"], a: 0, why: "Films, more than one: «me gustan».", hl: ["p1"] },
      { q: "«___ leer en la playa.»", o: ["Me gusta", "Me gustan"], a: 0, why: "Doing something: «me gusta».", hl: ["g2"] },
    ],
    faqs: [
      { id: "you", ask: "How do I say 'you like'?", keys: ["you like", "he likes", "she likes", "we like", "te gusta", "le gusta", "nos gusta", "you", "he", "she"], say: "Change the little word in front: «te gusta», you like. «le gusta», he or she likes. «nos gusta», we like. «¿Te gusta el café?»", hl: ["g1"] },
      { id: "why", ask: "Why is it back to front?", keys: ["why", "backwards", "back to front", "por que", "al reves"], say: "Because in Spanish the thing does the pleasing. «Me gustan los perros»: the dogs please me, so it follows the dogs.", hl: ["p1"] },
      { id: "not", ask: "How do I say I don't like it?", keys: ["not", "don't", "dont", "dislike", "hate", "no me", "odio"], say: "Just put «no» in front: «No me gusta el café». For really not liking it: «Odio el café», I hate coffee.", hl: ["g1"] },
      { id: "example", ask: "Give me another example", keys: ["example", "another", "more", "ejemplo", "otro"], say: "«Me interesa la historia», history interests me. «Me interesan los idiomas», languages interest me.", hl: ["g3", "p2"] },
    ],
  },
  {
    id: "es_falsos_amigos",
    lang: "es",
    group: "foundations",
    title: "Words that trick you",
    level: "A2–B1",
    board: [
      {
        label: "looks like English, but…",
        rows: [
          { id: "f1", t: "actualmente", tr: "nowadays (not 'actually')" },
          { id: "f2", t: "embarazada", tr: "pregnant (not 'embarrassed')" },
          { id: "f3", t: "constipado", tr: "got a cold (not 'constipated')" },
          { id: "f4", t: "librería", tr: "bookshop (not 'library')" },
        ],
      },
      {
        label: "what you meant to say",
        rows: [
          { id: "r1", t: "en realidad", tr: "actually" },
          { id: "r2", t: "me da vergüenza", tr: "I'm embarrassed" },
          { id: "r3", t: "estreñido", tr: "constipated" },
          { id: "r4", t: "biblioteca", tr: "library" },
        ],
      },
    ],
    beats: [
      { say: "Some Spanish words look English but mean something else. The famous one: «Estoy embarazada» means I'm pregnant, not embarrassed!", show: ["f2"], hl: ["f2"] },
      { say: "For embarrassed, say «Me da vergüenza».", show: ["f2", "r2"], hl: ["r2"] },
      { say: "«Actualmente» means nowadays. For actually, say «En realidad».", show: ["f1", "f2", "r1", "r2"], hl: ["f1", "r1"] },
      { say: "«Constipado» means you've got a cold. And a «librería» sells books: the library is «la biblioteca».", show: ["f1", "f2", "f3", "f4", "r1", "r2", "r3", "r4"], hl: ["f3", "f4", "r4"] },
    ],
    extra: [
      { t: "Voy a la librería a comprar un libro.", tr: "I'm going to the bookshop to buy a book.", col: 0 },
      { t: "Estoy constipado y tengo tos.", tr: "I've got a cold and a cough.", col: 0 },
      { t: "Estudio en la biblioteca.", tr: "I study in the library.", col: 1 },
      { t: "En realidad, no lo sé.", tr: "Actually, I don't know.", col: 1 },
    ],
    checks: [
      { q: "You want to say «Actually, I'm from Leeds».", o: ["En realidad, soy de Leeds.", "Actualmente, soy de Leeds."], a: 0, why: "Actually: «en realidad».", hl: ["r1"] },
      { q: "Where do you borrow books for free?", o: ["En la biblioteca", "En la librería"], a: 0, why: "Borrowing: «biblioteca». A «librería» sells them.", hl: ["r4"] },
    ],
    faqs: [
      { id: "more", ask: "Are there more?", keys: ["more", "other", "others", "list", "otros", "mas"], say: "Lots! «Éxito» is success; the exit is «la salida». «Carpeta» is a folder, not a carpet.", hl: ["f1"] },
      { id: "embarrassed", ask: "How do I say embarrassed?", keys: ["embarrass", "verguenza", "shy", "awkward"], say: "«Me da vergüenza», or «¡Qué vergüenza!», how embarrassing!", hl: ["r2"] },
      { id: "cold", ask: "What do I say if I've got a cold?", keys: ["cold", "flu", "constipado", "resfriado", "ill", "sick"], say: "«Estoy constipado» or «Estoy resfriado»: I've got a cold.", hl: ["f3"] },
      { id: "example", ask: "Give me another example", keys: ["example", "another", "ejemplo", "otro"], say: "«Sensible» means sensitive. For sensible, say «sensato».", hl: ["f2"] },
    ],
  },
  {
    id: "es_fui_iba",
    lang: "es",
    group: "past",
    title: "Fui or iba?",
    level: "A2–B1",
    board: [
      {
        label: "fui, comí: it happened, start to finish",
        rows: [
          { id: "c1", t: "Ayer fui al cine.", tr: "Yesterday I went to the cinema." },
          { id: "c2", t: "Comí paella.", tr: "I ate paella." },
          { id: "c3", t: "Llovió toda la tarde.", tr: "It rained all afternoon." },
        ],
      },
      {
        label: "iba, comía: used to, or was going on",
        rows: [
          { id: "b1", t: "De niño iba a la playa.", tr: "As a child I used to go to the beach." },
          { id: "b2", t: "Comía mucho chocolate.", tr: "I used to eat a lot of chocolate." },
          { id: "b3", t: "Llovía cuando salí.", tr: "It was raining when I went out." },
        ],
      },
    ],
    beats: [
      { say: "Spanish has two ways to talk about the past. «Fui» is one event, done and finished: «Ayer fui al cine».", show: ["c1"], hl: ["c1"] },
      { say: "«Iba» is what used to happen, again and again: «De niño iba a la playa».", show: ["c1", "b1"], hl: ["b1"] },
      { say: "It's also the background, what was going on: «Llovía cuando salí». It was raining when I went out.", show: ["c1", "c2", "b1", "b3"], hl: ["b3"] },
      { say: "A good test: if «used to» or «was …ing» fits in English, it's the «iba», «comía» kind.", show: ["c1", "c2", "c3", "b1", "b2", "b3"], hl: ["b1", "b2", "b3"] },
    ],
    extra: [
      { t: "El sábado comí con mis padres.", tr: "On Saturday I had lunch with my parents.", col: 0 },
      { t: "Vi la película dos veces.", tr: "I saw the film twice.", col: 0 },
      { t: "De pequeña vivía en Leeds.", tr: "When I was little I lived in Leeds.", col: 1 },
      { t: "Siempre jugaba al fútbol en el parque.", tr: "I always used to play football in the park.", col: 1 },
    ],
    checks: [
      { q: "«Cuando era pequeña, ___ al colegio andando.» (I used to walk to school.)", o: ["iba", "fui"], a: 0, why: "Used to, again and again: «iba».", hl: ["b1"] },
      { q: "«El sábado pasado ___ a Sevilla.»", o: ["fui", "iba"], a: 0, why: "One trip, finished: «fui».", hl: ["c1"] },
    ],
    faqs: [
      { id: "tell", ask: "How do I choose?", keys: ["how", "tell", "know", "which", "choose", "difference", "cuando", "diferencia"], say: "Ask yourself: is it one finished event, like a film last night? «Fui». Is it a habit, or the scene in the background? «Iba».", hl: ["c1", "b1"] },
      { id: "story", ask: "Can they go together?", keys: ["story", "both", "together", "same sentence", "historia", "juntos"], say: "In a story they team up: «Leía en el sofá cuando sonó el teléfono». I was reading on the sofa when the phone rang.", hl: ["b3", "c1"] },
      { id: "forms", ask: "How do I say it for you and we?", keys: ["you", "we", "they", "forms", "endings", "comias", "ibamos"], say: "«Comía», I used to eat. «Comías», you used to. «Comíamos», we used to. And «iba», «ibas», «íbamos».", hl: ["b2"] },
      { id: "example", ask: "Give me another example", keys: ["example", "another", "ejemplo", "otro"], say: "«Vivía en Londres cuando conocí a Ana». I was living in London when I met Ana.", hl: ["b3"] },
    ],
  },
  {
    id: "es_por_para",
    lang: "es",
    group: "past",
    title: "Por or para?",
    level: "A2–B1",
    board: [
      {
        label: "para: heading to a goal",
        rows: [
          { id: "a1", t: "Este regalo es para ti.", tr: "This present is for you." },
          { id: "a2", t: "Estudio para aprobar.", tr: "I study to pass." },
          { id: "a3", t: "Para el lunes.", tr: "By Monday." },
          { id: "a4", t: "Salgo para Madrid.", tr: "I'm leaving for Madrid." },
        ],
      },
      {
        label: "por: the reason, the swap, the way through",
        rows: [
          { id: "o1", t: "Gracias por todo.", tr: "Thanks for everything." },
          { id: "o2", t: "Paseo por el parque.", tr: "I walk through the park." },
          { id: "o3", t: "Lo compré por diez euros.", tr: "I bought it for ten euros." },
          { id: "o4", t: "Por la mañana.", tr: "In the morning." },
        ],
      },
    ],
    beats: [
      { say: "Both can mean «for», so think of an arrow. «Para» points ahead, to a goal: who it's for, what it's for. «Este regalo es para ti». «Estudio para aprobar».", show: ["a1", "a2"], hl: ["a1", "a2"] },
      { say: "It also points to a deadline, or where you're heading: «Para el lunes». «Salgo para Madrid».", show: ["a1", "a2", "a3", "a4"], hl: ["a3", "a4"] },
      { say: "«Por» looks back at the reason, or swaps one thing for another: «Gracias por todo». «Lo compré por diez euros».", show: ["a1", "a2", "a3", "a4", "o1", "o3"], hl: ["o1", "o3"] },
      { say: "And «por» is the way through, or a part of the day: «Paseo por el parque». «Por la mañana».", show: ["a1", "a2", "a3", "a4", "o1", "o2", "o3", "o4"], hl: ["o2", "o4"] },
    ],
    extra: [
      { t: "El tren sale para Sevilla.", tr: "The train leaves for Seville.", col: 0 },
      { t: "Es para mi madre.", tr: "It's for my mum.", col: 0 },
      { t: "Gracias por venir.", tr: "Thanks for coming.", col: 1 },
      { t: "Te llamo por la tarde.", tr: "I'll call you in the afternoon.", col: 1 },
    ],
    checks: [
      { q: "«Hay una llamada ___ ti.» (a call for you)", o: ["para", "por"], a: 0, why: "Who it's for: «para».", hl: ["a1"] },
      { q: "«Gracias ___ la ayuda.»", o: ["por", "para"], a: 0, why: "Thanks for a reason: «por».", hl: ["o1"] },
    ],
    faqs: [
      { id: "rule", ask: "Is there an easy rule?", keys: ["rule", "how", "tell", "which", "difference", "regla", "diferencia", "cuando"], say: "Arrow test: heading towards a goal, a person or a deadline: «para». Coming from a reason, a swap, or going through: «por».", hl: ["a1", "o1"] },
      { id: "time", ask: "What about times of day?", keys: ["time", "morning", "afternoon", "night", "deadline", "manana", "tarde", "noche"], say: "Parts of the day: «por la mañana», «por la tarde». A deadline: «para el viernes».", hl: ["o4", "a3"] },
      { id: "money", ask: "What about paying?", keys: ["money", "price", "pay", "euros", "swap", "exchange", "dinero", "precio", "pagar"], say: "Paying or swapping is «por»: «Lo compré por diez euros». «Te cambio mi bici por tu móvil».", hl: ["o3"] },
      { id: "example", ask: "Give me another example", keys: ["example", "another", "ejemplo", "otro"], say: "«Voy al gimnasio para estar en forma», to get fit. «Voy al gimnasio por las tardes», in the afternoons.", hl: ["a2", "o4"] },
    ],
  },
  {
    id: "es_saber_conocer",
    lang: "es",
    group: "past",
    title: "Saber or conocer?",
    level: "A2",
    board: [
      {
        label: "sé: facts, and how to do things",
        rows: [
          { id: "k1", t: "Sé la respuesta.", tr: "I know the answer." },
          { id: "k2", t: "Sé nadar.", tr: "I can swim." },
          { id: "k3", t: "No sé dónde está.", tr: "I don't know where it is." },
        ],
      },
      {
        label: "conozco: people, places and things you've come across",
        rows: [
          { id: "n1", t: "Conozco a Ana.", tr: "I know Ana." },
          { id: "n2", t: "Conozco Madrid.", tr: "I know Madrid." },
          { id: "n3", t: "¿Conoces este bar?", tr: "Do you know this bar?" },
          { id: "n4", t: "Conozco esa canción.", tr: "I know that song." },
        ],
      },
    ],
    beats: [
      { say: "English has one «know». Spanish has two. «Sé» is for facts: «Sé la respuesta». «No sé dónde está».", show: ["k1", "k3"], hl: ["k1", "k3"] },
      { say: "«Sé» before an action means you know how to do it: «Sé nadar». I can swim.", show: ["k1", "k2", "k3"], hl: ["k2"] },
      { say: "«Conozco» is for people and places you've met or been to: «Conozco a Ana». «Conozco Madrid».", show: ["k1", "k2", "k3", "n1", "n2"], hl: ["n1", "n2"] },
      { say: "And things you've come across: a song, a book, a bar. «Conozco esa canción». I know that song.", show: ["k1", "k2", "k3", "n1", "n2", "n4"], hl: ["n4"] },
      { say: "Notice the little «a» before a person: «Conozco a Ana». Not before a place: «Conozco Madrid».", show: ["k1", "k2", "k3", "n1", "n2", "n3", "n4"], hl: ["n1", "n2"] },
    ],
    extra: [
      { t: "¿Sabes cocinar?", tr: "Can you cook?", col: 0 },
      { t: "No sé su número.", tr: "I don't know her number.", col: 0 },
      { t: "¿Conoces a mi hermano?", tr: "Do you know my brother?", col: 1 },
      { t: "No conozco Barcelona.", tr: "I've never been to Barcelona.", col: 1 },
    ],
    checks: [
      { q: "«¿___ a mi hermano?»", o: ["Conoces", "Sabes"], a: 0, why: "A person: «conocer».", hl: ["n1"] },
      { q: "«No ___ cocinar.»", o: ["sé", "conozco"], a: 0, why: "How to do something: «saber».", hl: ["k2"] },
      { q: "«___ la contraseña.»", o: ["Conozco", "Sé"], a: 1, why: "A fact: «sé».", hl: ["k1"] },
      { q: "«___ Carlos del trabajo.»", o: ["Conozco", "Conozco a"], a: 1, why: "A person gets the little «a».", hl: ["n1"] },
      { q: "«___ muy bien Barcelona.»", o: ["Conozco", "Conozco a"], a: 0, why: "A place: no «a».", hl: ["n2"] },
      { q: "«No ___ a qué hora sale el tren.»", o: ["conozco", "sé"], a: 1, why: "A fact: «sé».", hl: ["k3"] },
    ],
    faqs: [
      { id: "tell", ask: "How do I choose?", keys: ["how", "tell", "which", "choose", "difference", "rule", "diferencia", "cuando"], say: "Quick test: facts and how to do things: «sé». People, places, things you're familiar with: «conozco».", hl: ["k1", "n1"] },
      { id: "meet", ask: "How do I say 'nice to meet you'?", keys: ["meet", "met", "nice to", "encantado", "conoci", "first time"], say: "«Conocer» also means meeting someone for the first time: «Conocí a Ana en Madrid». And «Encantada de conocerte», nice to meet you.", hl: ["n1"] },
      { id: "trap", ask: "Conozco a Madrid?", keys: ["a madrid", "little a", "the a", "an a", "why a", "place", "person", "persona", "lugar", "ciudad", "city"], say: "The little «a» goes before a person only: «Conozco a Carlos». A place has none: «Conozco Madrid», never «Conozco a Madrid».", hl: ["n1", "n2"] },
      { id: "can", ask: "Sé nadar or puedo nadar?", keys: ["can", "able", "puedo", "poder"], say: "«Sé nadar»: you know how. «Puedo nadar»: you're able to right now, say the pool's open.", hl: ["k2"] },
      { id: "example", ask: "Give me another example", keys: ["example", "another", "ejemplo", "otro"], say: "«¿Sabes dónde está la estación?» A fact. «¿Conoces a alguien en Sevilla?» A person.", hl: ["k3", "n3"] },
    ],
  },
  {
    id: "es_tu_usted",
    lang: "es",
    group: "local",
    title: "Dime or dígame?",
    level: "A2–B1",
    board: [
      {
        label: "tú: friends, family, people your age",
        rows: [
          { id: "u1", t: "¿Cómo estás?", tr: "How are you?" },
          { id: "u2", t: "Dime.", tr: "Tell me." },
          { id: "u3", t: "Ven aquí.", tr: "Come here." },
          { id: "u4", t: "Gira a la derecha.", tr: "Turn right." },
        ],
      },
      {
        label: "usted: strangers, older people, shops, the examiner",
        rows: [
          { id: "d1", t: "¿Cómo está?", tr: "How are you?" },
          { id: "d2", t: "Dígame.", tr: "Tell me / How can I help?" },
          { id: "d3", t: "Venga aquí.", tr: "Come here." },
          { id: "d4", t: "Gire a la derecha.", tr: "Turn right." },
        ],
      },
    ],
    beats: [
      { say: "Spanish has a friendly «you», «tú», and a polite one, «usted». «¿Cómo estás?» to a friend. «¿Cómo está?» to someone you don't know.", show: ["u1", "d1"], hl: ["u1", "d1"] },
      { say: "Asking someone to do something changes too. Friend: «Dime». Polite: «Dígame». That's how shops answer the phone.", show: ["u1", "u2", "d1", "d2"], hl: ["u2", "d2"] },
      { say: "In directions you'll hear both: «Gira a la derecha» is friendly, «Gire a la derecha» polite. The ending swaps: a becomes e.", show: ["u1", "u2", "u3", "u4", "d1", "d2", "d3", "d4"], hl: ["u4", "d4"] },
      { say: "When in doubt with a stranger, or in an exam, use «usted». In Spain, people your age will soon say «tutéame»: call me tú!", show: ["u1", "u2", "u3", "u4", "d1", "d2", "d3", "d4"], hl: ["d1"] },
    ],
    extra: [
      { t: "¿Tienes hora?", tr: "Have you got the time? (to a friend)", col: 0 },
      { t: "Perdona, ¿me ayudas?", tr: "Sorry, can you help me? (to a friend)", col: 0 },
      { t: "¿Tiene hora?", tr: "Have you got the time? (to a stranger)", col: 1 },
      { t: "Perdone, ¿me ayuda?", tr: "Excuse me, could you help me? (to a stranger)", col: 1 },
    ],
    checks: [
      { q: "To a friend: «___ aquí un momento.»", o: ["Ven", "Venga"], a: 0, why: "Friend: «ven». Polite: «venga».", hl: ["u3"] },
      { q: "To someone older, in the street: «Perdone, ¿me ___ la hora?»", o: ["dice", "dices"], a: 0, why: "Polite with a stranger: «usted», so «me dice».", hl: ["d2"] },
    ],
    faqs: [
      { id: "when", ask: "When do I use which?", keys: ["when", "who", "which", "strangers", "polite", "formal", "informal", "cuando", "quien"], say: "«Tú» for friends, family, children and people your age. «Usted» for older strangers, shop and office staff, and anywhere formal, like an exam.", hl: ["u1", "d1"] },
      { id: "plural", ask: "What about talking to a group?", keys: ["group", "all of you", "plural", "vosotros", "ustedes", "latin", "mexico", "america"], say: "For a group: in Spain «vosotros» is friendly and «ustedes» polite. In Latin America, «ustedes» covers everyone.", hl: ["d1"] },
      { id: "phone", ask: "Do you say «dígame» on the phone?", keys: ["phone", "telephone", "call", "answer", "telefono", "llamada", "descolgar"], say: "Yes! Answering the phone in Spain, «¿Dígame?» is the classic. Lots of people just say «¿Sí?» instead: it's just as polite, it's simply shorter. In an exam, either is fine; «¿Dígame?» shows a bit more.", hl: ["d2"] },
      { id: "exam", ask: "What about in a speaking exam?", keys: ["exam", "examiner", "test", "oral", "examen", "examinador"], say: "With an examiner, use «usted» unless they invite you to use «tú». «¿Puede repetir la pregunta, por favor?»", hl: ["d1"] },
      { id: "accent", ask: "Why does «dígame» have a little mark?", keys: ["accent", "mark", "tilde", "acento", "stress", "dash", "line"], say: "The little mark shows where the strong beat goes: «DÍ-ga-me». Without it you'd say «di-GA-me». «Dime» has no mark because it's short: «DI-me».", hl: ["d2", "u2"] },
      { id: "tutear", ask: "What does «tutéame» mean?", keys: ["tutear", "tuteame", "tutearme", "switch", "change"], say: "If someone says «Puedes tutearme», they're inviting you to use «tú». Go ahead!", hl: ["u1"] },
      { id: "example", ask: "Give me another example", keys: ["example", "another", "ejemplo", "otro"], say: "«Siéntate», sit down, to a friend. «Siéntese», to someone you've just met.", hl: ["u3", "d3"] },
    ],
  },
  {
    id: "es_pedir",
    lang: "es",
    group: "local",
    title: "¿Me pone un café?",
    level: "A1–A2",
    board: [
      {
        label: "how people really order",
        rows: [
          { id: "q1", t: "¿Me pone un café, por favor?", tr: "Could I have a coffee, please?" },
          { id: "q2", t: "Quería una mesa para dos.", tr: "I'd like a table for two." },
          { id: "q3", t: "¿Me trae la cuenta?", tr: "Could you bring me the bill?" },
          { id: "q4", t: "Para mí, la paella.", tr: "For me, the paella." },
        ],
      },
      {
        label: "word for word (sounds odd)",
        rows: [
          { id: "x1", t: "Yo quiero un café.", tr: "I want a coffee: plain, a bit blunt." },
          { id: "x2", t: "¿Puedo tener un café?", tr: "Can I have a coffee: sounds translated." },
          { id: "x3", t: "Dame la cuenta.", tr: "Give me the bill: too blunt for a waiter." },
        ],
      },
    ],
    beats: [
      { say: "In a Spanish café, the most natural way to order is «¿Me pone…?». «¿Me pone un café, por favor?»", show: ["q1"], hl: ["q1"] },
      { say: "Word for word from English, «¿Puedo tener un café?», sounds strange to Spanish ears.", show: ["q1", "x2"], hl: ["x2"] },
      { say: "«Quería» is soft and polite: «Quería una mesa para dos». And for the bill: «¿Me trae la cuenta?»", show: ["q1", "q2", "q3", "x2"], hl: ["q2", "q3"] },
      { say: "Choosing your food? «Para mí, la paella». Short and natural.", show: ["q1", "q2", "q3", "q4", "x1", "x2", "x3"], hl: ["q4"] },
    ],
    extra: [
      { t: "¿Me pone una caña?", tr: "Could I have a small beer?", col: 0 },
      { t: "¿Me cobra, por favor?", tr: "Could I pay, please?", col: 0 },
      { t: "Para mí, una tortilla.", tr: "An omelette for me.", col: 0 },
      { t: "Dame una cerveza.", tr: "Give me a beer. (sounds rude)", col: 1 },
    ],
    sayCols: [0],
    checks: [
      { q: "You want a beer at the bar.", o: ["¿Me pone una cerveza?", "¿Puedo tener una cerveza?"], a: 0, why: "«¿Me pone…?» is how people order.", hl: ["q1"] },
      { q: "You want the bill.", o: ["¿Me trae la cuenta, por favor?", "Dame la cuenta."], a: 0, why: "«¿Me trae…?» is polite; «dame» is blunt with a waiter.", hl: ["q3"] },
    ],
    faqs: [
      { id: "coffee", ask: "Solo, cortado or con leche?", keys: ["cortado", "solo", "con leche", "black", "milk", "white coffee", "types", "kinds"], say: "«Un café solo»: black. «Un cortado»: with a dash of milk. «Un café con leche»: about half milk.", hl: ["q1"] },
      { id: "water", ask: "How do I ask for tap water?", keys: ["water", "tap", "glass", "agua", "grifo", "vaso"], say: "«¿Me pone un vaso de agua?» A glass of water. Tap water is «agua del grifo».", hl: ["q1"] },
      { id: "card", ask: "How do I pay by card?", keys: ["card", "pay", "cash", "tarjeta", "pagar", "efectivo"], say: "«¿Puedo pagar con tarjeta?» Can I pay by card? «En efectivo»: in cash.", hl: ["q3"] },
      { id: "quiero", ask: "Is «quiero» rude?", keys: ["quiero", "want", "rude", "blunt", "maleducado"], say: "«Quiero un café» isn't rude, just plain. «¿Me pone…?» or «Quería…» sound friendlier.", hl: ["x1", "q2"] },
      { id: "example", ask: "Give me another example", keys: ["example", "another", "ejemplo", "otro"], say: "«¿Me pone otra, por favor?» Another one, please. «¿Nos trae la carta?» Could you bring us the menu?", hl: ["q1", "q3"] },
    ],
  },
  {
    id: "es_medico",
    lang: "es",
    group: "local",
    title: "Me duele la cabeza",
    level: "A2",
    board: [
      {
        label: "me duele + where",
        rows: [
          { id: "m1", t: "Me duele la cabeza.", tr: "I've got a headache." },
          { id: "m2", t: "Me duele la garganta.", tr: "My throat hurts." },
          { id: "m3", t: "Me duelen los oídos.", tr: "My ears hurt." },
        ],
      },
      {
        label: "how long, how you feel",
        rows: [
          { id: "h1", t: "Desde hace dos días.", tr: "For two days now." },
          { id: "h2", t: "Tengo fiebre.", tr: "I've got a temperature." },
          { id: "h3", t: "Estoy mareado.", tr: "I feel dizzy." },
          { id: "h4", t: "Tengo tos.", tr: "I've got a cough." },
        ],
      },
    ],
    beats: [
      { say: "At the doctor's, say what hurts with «me duele»: «Me duele la cabeza». My head hurts.", show: ["m1"], hl: ["m1"] },
      { say: "It works like «me gusta»: more than one becomes «duelen». «Me duelen los oídos».", show: ["m1", "m2", "m3"], hl: ["m3"] },
      { say: "For how long, say «desde hace»: «Desde hace dos días». It's been two days.", show: ["m1", "m2", "m3", "h1"], hl: ["h1"] },
      { say: "And how you feel: «Tengo fiebre». «Tengo tos». «Estoy mareado».", show: ["m1", "m2", "m3", "h1", "h2", "h3", "h4"], hl: ["h2", "h3", "h4"] },
    ],
    extra: [
      { t: "Me duele la espalda.", tr: "My back hurts.", col: 0 },
      { t: "Me duelen las rodillas.", tr: "My knees hurt.", col: 0 },
      { t: "Desde ayer.", tr: "Since yesterday.", col: 1 },
      { t: "Estoy muy cansada.", tr: "I'm very tired.", col: 1 },
    ],
    checks: [
      { q: "«My back hurts.»", o: ["Me duele la espalda.", "Tengo dolor la espalda."], a: 0, why: "«Me duele» plus where.", hl: ["m1"] },
      { q: "«I've had a cough for three days.»", o: ["Tengo tos desde hace tres días.", "Tengo tos por tres días."], a: 0, why: "How long it's been: «desde hace».", hl: ["h1"] },
    ],
    faqs: [
      { id: "pharmacy", ask: "What do I say at the chemist's?", keys: ["pharmacy", "chemist", "farmacia", "medicine", "medicina", "pastillas", "tablets"], say: "At the chemist's: «¿Tiene algo para el dolor de cabeza?» Have you got something for a headache?", hl: ["m1"] },
      { id: "emergency", ask: "What about an emergency?", keys: ["emergency", "ambulance", "urgent", "urgencias", "112", "help"], say: "In an emergency in Spain, call 112. A hospital's A and E is «urgencias».", hl: ["h2"] },
      { id: "dolor", ask: "Can I say «tengo dolor de…»?", keys: ["dolor", "pain", "tengo dolor"], say: "Yes: «Tengo dolor de cabeza» is fine too. «Me duele» is the most common.", hl: ["m1"] },
      { id: "example", ask: "Give me another example", keys: ["example", "another", "ejemplo", "otro"], say: "«Me duele el estómago desde ayer». My stomach has hurt since yesterday.", hl: ["m1", "h1"] },
    ],
  },
  {
    id: "es_sonidos",
    lang: "es",
    group: "local",
    title: "R, rr, h and j",
    level: "A1–A2",
    board: [
      {
        label: "the tricky sounds",
        rows: [
          { id: "s1", t: "pero · perro", tr: "but · dog" },
          { id: "s2", t: "hola", tr: "hello: the h is silent" },
          { id: "s3", t: "jamón", tr: "ham: j is a strong h, from the throat" },
          { id: "s4", t: "gente · gato", tr: "people · cat" },
        ],
      },
      {
        label: "say it",
        rows: [
          { id: "z1", t: "El perro de Roberto.", tr: "Roberto's dog." },
          { id: "z2", t: "Hasta luego.", tr: "See you later." },
          { id: "z3", t: "El jefe juega.", tr: "The boss is playing." },
          { id: "z4", t: "Vino y vaca.", tr: "Wine and cow: b and v sound the same." },
        ],
      },
    ],
    beats: [
      { say: "One r is a quick tap of the tongue: «pero». Two r's roll: «perro». «Pero» means but, «perro» means dog!", show: ["s1"], hl: ["s1"] },
      { say: "An r at the start of a word rolls too: «El perro de Roberto».", show: ["s1", "z1"], hl: ["z1"] },
      { say: "The h is always silent: «hola», «hasta luego». And j is a strong h, from the throat: «jamón», «el jefe juega».", show: ["s1", "s2", "s3", "z1", "z2", "z3"], hl: ["s2", "s3", "z3"] },
      { say: "G before e or i sounds like j: «gente». Before a, o or u it's hard: «gato». And b and v sound the same: «vino», «vaca».", show: ["s1", "s2", "s3", "s4", "z1", "z2", "z3", "z4"], hl: ["s4", "z4"] },
    ],
    extra: [
      { t: "Rosa corre por la carretera.", tr: "Rosa runs along the road.", col: 1 },
      { t: "Hoy hace mucho calor.", tr: "It's very hot today.", col: 1 },
      { t: "Juan juega en el jardín.", tr: "Juan plays in the garden.", col: 1 },
      { t: "La gente come en la playa.", tr: "People eat on the beach.", col: 1 },
    ],
    noSides: true,
    checks: [
      { q: "Which one means dog?", o: ["perro", "pero"], a: 0, why: "Two r's, rolled: «perro», dog.", hl: ["s1"] },
      { q: "How does «hola» start?", o: ["With the o: «ola»", "With an h sound"], a: 0, why: "The h is always silent.", hl: ["s2"] },
    ],
    faqs: [
      { id: "roll", ask: "How do I roll the r?", keys: ["roll", "rr", "trill", "how", "erre", "rodar"], say: "Put the tip of your tongue just behind your top teeth and let it buzz as you breathe out. Start with «tres» and «tren». If it won't roll yet, a single tap is still understood.", hl: ["s1"] },
      { id: "ll", ask: "How do I say ll?", keys: ["ll", "double l", "calle", "llamo", "pollo"], say: "In most of Spain «ll» sounds like the y in «yes»: «calle», «me llamo».", hl: ["z2"] },
      { id: "z", ask: "Why do some people say 'th'?", keys: ["th", "lisp", "z", "ce", "ci", "gracias", "zapato"], say: "In most of Spain, z, and c before e or i, sound like th in «think»: «gracias», «zapato». In Latin America and the Canaries they sound like s. Both are right.", hl: ["s4"] },
      { id: "example", ask: "Give me another example", keys: ["example", "another", "ejemplo", "otro"], say: "Try this: «Erre con erre, guitarra».", hl: ["s1", "z1"] },
    ],
  },

  // ——— English course, for Spanish speakers ———
  {
    id: "en_false_friends",
    lang: "en",
    group: "foundations",
    title: "Palabras que engañan",
    level: "A2–B1",
    board: [
      {
        label: "parece… pero significa",
        rows: [
          { id: "f1", t: "actually", tr: "en realidad (no «actualmente»)" },
          { id: "f2", t: "embarrassed", tr: "avergonzado (no «embarazada»)" },
          { id: "f3", t: "library", tr: "biblioteca (no «librería»)" },
          { id: "f4", t: "sensible", tr: "sensato (no «sensible»)" },
        ],
      },
      {
        label: "lo que querías decir",
        rows: [
          { id: "r1", t: "nowadays", tr: "actualmente" },
          { id: "r2", t: "pregnant", tr: "embarazada" },
          { id: "r3", t: "bookshop", tr: "librería" },
          { id: "r4", t: "sensitive", tr: "sensible" },
        ],
      },
    ],
    beats: [
      { say: "Hay palabras inglesas que parecen españolas pero no lo son. La más famosa: «embarrassed» significa avergonzado. Embarazada es «pregnant».", show: ["f2", "r2"], hl: ["f2", "r2"] },
      { say: "«Actually» es en realidad. Actualmente es «nowadays».", show: ["f1", "f2", "r1", "r2"], hl: ["f1", "r1"] },
      { say: "«Library» es la biblioteca. Una librería es «a bookshop».", show: ["f1", "f2", "f3", "r1", "r2", "r3"], hl: ["f3", "r3"] },
      { say: "Y «sensible» en inglés es sensato. Si eres sensible, di «sensitive».", show: ["f1", "f2", "f3", "f4", "r1", "r2", "r3", "r4"], hl: ["f4", "r4"] },
    ],
    extra: [
      { t: "Actually, I'm not sure.", tr: "En realidad, no estoy seguro.", col: 0 },
      { t: "I'm so embarrassed!", tr: "¡Qué vergüenza!", col: 0 },
      { t: "Nowadays everyone has a phone.", tr: "Hoy en día todo el mundo tiene móvil.", col: 1 },
      { t: "She's pregnant.", tr: "Está embarazada.", col: 1 },
    ],
    checks: [
      { q: "Quieres decir «En realidad, vivo en Málaga».", o: ["Actually, I live in Málaga.", "Nowadays, I live in Málaga."], a: 0, why: "En realidad: «actually».", hl: ["f1"] },
      { q: "«Estoy embarazada.»", o: ["I'm pregnant.", "I'm embarrassed."], a: 0, why: "Embarazada: «pregnant».", hl: ["r2"] },
    ],
    faqs: [
      { id: "more", ask: "¿Hay más?", keys: ["mas", "otros", "otras", "lista", "more", "others"], say: "¡Muchas! «Carpet» es alfombra; carpeta es «folder». «Exit» es la salida; éxito es «success».", hl: ["f1"] },
      { id: "cold", ask: "¿Y «constipado»?", keys: ["constipado", "resfriado", "cold", "constipated", "gripe"], say: "¡Cuidado! «I'm constipated» es estoy estreñido. Para un resfriado: «I've got a cold».", hl: ["f2"] },
      { id: "example", ask: "Dame otro ejemplo", keys: ["ejemplo", "otro", "example", "another"], say: "«Assist» es ayudar; asistir a clase es «attend». «I attend English classes».", hl: ["f3"] },
    ],
  },
  {
    id: "en_there_is_its",
    lang: "en",
    group: "foundations",
    title: "Hay = there is · hace frío = it's cold",
    level: "A1–A2",
    board: [
      {
        label: "hay → there is / there are",
        rows: [
          { id: "h1", t: "There's a bank near here.", tr: "Hay un banco cerca." },
          { id: "h2", t: "There are two beds.", tr: "Hay dos camas." },
          { id: "h3", t: "Is there a lift?", tr: "¿Hay ascensor?" },
        ],
      },
      {
        label: "el tiempo → it's…",
        rows: [
          { id: "i1", t: "It's cold.", tr: "Hace frío." },
          { id: "i2", t: "It's sunny.", tr: "Hace sol." },
          { id: "i3", t: "It's raining.", tr: "Está lloviendo." },
        ],
      },
    ],
    beats: [
      { say: "«Hay» en inglés son dos: «there is» para una cosa, «there are» para varias. «There's a bank near here». «There are two beds».", show: ["h1", "h2"], hl: ["h1", "h2"] },
      { say: "Para preguntar, se da la vuelta: «Is there a lift?». ¿Hay ascensor?", show: ["h1", "h2", "h3"], hl: ["h3"] },
      { say: "El tiempo en inglés va con «it's»: «It's cold». «It's sunny». Nunca «it makes cold».", show: ["h1", "h2", "h3", "i1", "i2"], hl: ["i1", "i2"] },
      { say: "Y la lluvia: «It's raining». Siempre con «it's» delante.", show: ["h1", "h2", "h3", "i1", "i2", "i3"], hl: ["i3"] },
    ],
    extra: [
      { t: "There's a chemist's on the corner.", tr: "Hay una farmacia en la esquina.", col: 0 },
      { t: "Is there a bus to the airport?", tr: "¿Hay un autobús al aeropuerto?", col: 0 },
      { t: "It's windy.", tr: "Hace viento.", col: 1 },
      { t: "It's very hot today.", tr: "Hoy hace mucho calor.", col: 1 },
    ],
    checks: [
      { q: "«Hay muchos turistas.»", o: ["There are a lot of tourists.", "There is a lot of tourists."], a: 0, why: "Varios: «there are».", hl: ["h2"] },
      { q: "«Hace calor.»", o: ["It's hot.", "It makes hot."], a: 0, why: "El tiempo: «it's».", hl: ["i1"] },
    ],
    faqs: [
      { id: "one", ask: "¿Cuándo «is» y cuándo «are»?", keys: ["is", "are", "uno", "varios", "muchos", "cual", "cuando"], say: "Una cosa: «there's». Varias: «there are». Para preguntar: «Is there…?», «Are there…?».", hl: ["h1", "h2"] },
      { id: "weather", ask: "¿Y el viento, la nieve…?", keys: ["viento", "nieve", "nublado", "wind", "snow", "cloud", "tiempo"], say: "«It's windy», hace viento. «It's cloudy», está nublado. «It's snowing», está nevando.", hl: ["i2"] },
      { id: "example", ask: "Dame otro ejemplo", keys: ["ejemplo", "otro", "example", "another"], say: "«Is there a chemist's near here?» ¿Hay una farmacia cerca? «It's freezing!» ¡Hace un frío que pela!", hl: ["h3", "i1"] },
    ],
  },
  {
    id: "en_went_was_going",
    lang: "en",
    group: "past",
    title: "I went o I was going?",
    level: "A2–B1",
    board: [
      {
        label: "I went, I ate: pasó y se acabó",
        rows: [
          { id: "c1", t: "Yesterday I went to the cinema.", tr: "Ayer fui al cine." },
          { id: "c2", t: "I ate paella.", tr: "Comí paella." },
          { id: "c3", t: "It rained all afternoon.", tr: "Llovió toda la tarde." },
        ],
      },
      {
        label: "used to… / was …ing",
        rows: [
          { id: "b1", t: "I used to go to the beach.", tr: "Iba a la playa (de costumbre)." },
          { id: "b2", t: "It was raining when I left.", tr: "Llovía cuando salí." },
          { id: "b3", t: "I was reading when he called.", tr: "Estaba leyendo cuando llamó." },
        ],
      },
    ],
    beats: [
      { say: "Para algo que pasó y terminó: «I went», «I ate». «Yesterday I went to the cinema».", show: ["c1", "c2"], hl: ["c1", "c2"] },
      { say: "Para lo que hacías de costumbre: «used to». «I used to go to the beach». Es tu «iba».", show: ["c1", "c2", "b1"], hl: ["b1"] },
      { say: "Para lo que estaba pasando de fondo: «was» y la palabra con -ing. «It was raining when I left».", show: ["c1", "c2", "b1", "b2"], hl: ["b2"] },
      { say: "Juntos en una historia: «I was reading when he called». Estaba leyendo cuando llamó.", show: ["c1", "c2", "c3", "b1", "b2", "b3"], hl: ["b3"] },
    ],
    extra: [
      { t: "Last night I watched a film.", tr: "Anoche vi una peli.", col: 0 },
      { t: "We had lunch at two.", tr: "Comimos a las dos.", col: 0 },
      { t: "I used to live in Madrid.", tr: "Antes vivía en Madrid.", col: 1 },
      { t: "It was snowing when we arrived.", tr: "Nevaba cuando llegamos.", col: 1 },
    ],
    checks: [
      { q: "«De pequeño, jugaba al fútbol.»", o: ["As a child, I used to play football.", "As a child, I was play football."], a: 0, why: "Costumbre: «used to».", hl: ["b1"] },
      { q: "«Ayer comí con Ana.»", o: ["Yesterday I had lunch with Ana.", "Yesterday I used to have lunch with Ana."], a: 0, why: "Una vez, y terminado: «had».", hl: ["c2"] },
    ],
    faqs: [
      { id: "went", ask: "¿Por qué «went» y no «goed»?", keys: ["went", "goed", "ate", "formas", "cambian", "raro"], say: "Muchas palabras comunes cambian del todo: go, went; eat, ate; see, saw; have, had. Merece la pena aprendérselas de memoria.", hl: ["c1"] },
      { id: "would", ask: "¿Y «would»?", keys: ["would", "solia", "used"], say: "«Used to» es lo más fácil para «solía» o «iba». También oirás «would»: «Every summer we would go to the beach».", hl: ["b1"] },
      { id: "example", ask: "Dame otro ejemplo", keys: ["ejemplo", "otro", "example", "another"], say: "«I was living in London when I met Ana». Vivía en Londres cuando conocí a Ana.", hl: ["b3"] },
    ],
  },
  {
    id: "en_for_since",
    lang: "en",
    group: "past",
    title: "«For» o «since»: los dos son «desde»",
    level: "A2–B1",
    board: [
      {
        label: "for + cuánto tiempo",
        rows: [
          { id: "o1", t: "for two years", tr: "desde hace dos años" },
          { id: "o2", t: "for a week", tr: "desde hace una semana" },
          { id: "o3", t: "I've lived here for ten years.", tr: "Vivo aquí desde hace diez años." },
        ],
      },
      {
        label: "since + cuándo empezó",
        rows: [
          { id: "s1", t: "since 2020", tr: "desde 2020" },
          { id: "s2", t: "since Monday", tr: "desde el lunes" },
          { id: "s3", t: "I've worked here since June.", tr: "Trabajo aquí desde junio." },
        ],
      },
    ],
    beats: [
      { say: "En español dices «desde» para las dos cosas. En inglés hay dos: «for» y «since».", show: ["o1", "s1"], hl: ["o1", "s1"] },
      { say: "«For» va con cuánto tiempo: «for two years», «for a week».", show: ["o1", "o2", "s1"], hl: ["o1", "o2"] },
      { say: "«Since» va con cuándo empezó: «since 2020», «since Monday».", show: ["o1", "o2", "s1", "s2"], hl: ["s1", "s2"] },
      { say: "Y fíjate: en inglés se dice «I've lived here», no «I live here». «I've lived here for ten years».", show: ["o1", "o2", "o3", "s1", "s2", "s3"], hl: ["o3", "s3"] },
    ],
    extra: [
      { t: "for three months", tr: "durante tres meses", col: 0 },
      { t: "I've known her for years.", tr: "La conozco desde hace años.", col: 0 },
      { t: "since last summer", tr: "desde el verano pasado", col: 1 },
      { t: "I've been here since nine.", tr: "Estoy aquí desde las nueve.", col: 1 },
    ],
    checks: [
      { q: "«Estudio inglés desde hace tres años.»", o: ["I've studied English for three years.", "I study English since three years."], a: 0, why: "Cuánto tiempo: «for», con «I've studied».", hl: ["o3"] },
      { q: "«Estoy aquí desde las ocho.»", o: ["I've been here since eight.", "I've been here for eight."], a: 0, why: "Cuándo empezó: «since».", hl: ["s1"] },
    ],
    faqs: [
      { id: "rule", ask: "¿Hay una regla fácil?", keys: ["regla", "cuando", "como", "diferencia", "cual", "rule"], say: "¿Puedes contarlo? Dos años, una semana: «for». ¿Es un momento en el calendario o en el reloj? 2020, el lunes, las ocho: «since».", hl: ["o1", "s1"] },
      { id: "ago", ask: "¿Y «hace dos años»?", keys: ["ago", "hace dos", "hace", "hace tres"], say: "Ojo: «hace dos años», sin «desde», es «two years ago»: «I came here two years ago».", hl: ["o1"] },
      { id: "example", ask: "Dame otro ejemplo", keys: ["ejemplo", "otro", "example", "another"], say: "«We've been friends since school». «We've been friends for twenty years».", hl: ["s2", "o2"] },
    ],
  },
  {
    id: "en_polite",
    lang: "en",
    group: "local",
    title: "«Could I have…?»: pedir con educación",
    level: "A1–A2",
    board: [
      {
        label: "lo natural en inglés",
        rows: [
          { id: "p1", t: "Could I have a coffee, please?", tr: "¿Me pone un café?" },
          { id: "p2", t: "Can I get the bill, please?", tr: "¿Me trae la cuenta?" },
          { id: "p3", t: "I'd like a table for two.", tr: "Quería una mesa para dos." },
          { id: "p4", t: "Would you mind closing the window?", tr: "¿Le importaría cerrar la ventana?" },
        ],
      },
      {
        label: "palabra por palabra (suena brusco)",
        rows: [
          { id: "x1", t: "Give me a coffee.", tr: "Dame un café: demasiado directo." },
          { id: "x2", t: "I want the bill.", tr: "Quiero la cuenta: brusco." },
        ],
      },
    ],
    beats: [
      { say: "En español «ponme un café» suena normal. En inglés, «Give me a coffee» suena muy brusco. Di: «Could I have a coffee, please?»", show: ["p1", "x1"], hl: ["p1", "x1"] },
      { say: "«Please» es casi obligatorio, y «thank you» también. «Can I get the bill, please?»", show: ["p1", "p2", "x1", "x2"], hl: ["p2"] },
      { say: "«I'd like» es educado: «I'd like a table for two».", show: ["p1", "p2", "p3", "x1", "x2"], hl: ["p3"] },
      { say: "Para pedir un favor: «Would you mind…?». «Would you mind closing the window?»", show: ["p1", "p2", "p3", "p4", "x1", "x2"], hl: ["p4"] },
    ],
    extra: [
      { t: "Could I have the menu, please?", tr: "¿Me trae la carta, por favor?", col: 0 },
      { t: "Could you help me, please?", tr: "¿Me puede ayudar, por favor?", col: 0 },
      { t: "I'd like two tickets, please.", tr: "Quería dos entradas, por favor.", col: 0 },
      { t: "Give me the menu.", tr: "Dame la carta. (suena brusco)", col: 1 },
    ],
    sayCols: [0],
    checks: [
      { q: "En una cafetería de Londres:", o: ["Could I have a tea, please?", "Give me a tea."], a: 0, why: "«Could I have…, please?» es lo natural.", hl: ["p1"] },
      { q: "Quieres la cuenta:", o: ["Can I get the bill, please?", "I want the bill."], a: 0, why: "Como pregunta, y con «please».", hl: ["p2"] },
    ],
    faqs: [
      { id: "cheers", ask: "¿Qué significa «cheers»?", keys: ["cheers", "ta", "gracias", "thanks"], say: "En Reino Unido «cheers» se usa mucho para dar las gracias, además de para brindar. En algunas zonas oirás «ta».", hl: ["p1"] },
      { id: "sorry", ask: "¿«Sorry» o «excuse me»?", keys: ["sorry", "excuse", "perdon", "disculpe", "perdone"], say: "«Excuse me» para llamar la atención o pasar. «Sorry» si chocas con alguien, o si no has oído: «Sorry?»", hl: ["p4"] },
      { id: "card", ask: "¿Cómo pido pagar con tarjeta?", keys: ["tarjeta", "card", "pagar", "pay", "contactless"], say: "«Can I pay by card?» En Reino Unido casi todo el mundo paga «contactless», sin contacto.", hl: ["p2"] },
      { id: "example", ask: "Dame otro ejemplo", keys: ["ejemplo", "otro", "example", "another"], say: "«Could you say that again, please?» ¿Puede repetirlo? «Could I have some water?» ¿Me pone agua?", hl: ["p1"] },
    ],
  },
  {
    id: "en_doctor",
    lang: "en",
    group: "local",
    title: "«I've got a headache»: en el médico",
    level: "A2",
    board: [
      {
        label: "me duele →",
        rows: [
          { id: "d1", t: "I've got a headache.", tr: "Me duele la cabeza." },
          { id: "d2", t: "My back hurts.", tr: "Me duele la espalda." },
          { id: "d3", t: "I've got a sore throat.", tr: "Me duele la garganta." },
        ],
      },
      {
        label: "más cosas",
        rows: [
          { id: "m1", t: "I've had it for two days.", tr: "Desde hace dos días." },
          { id: "m2", t: "I've got a temperature.", tr: "Tengo fiebre." },
          { id: "m3", t: "I feel dizzy.", tr: "Estoy mareado." },
        ],
      },
    ],
    beats: [
      { say: "Para algunos dolores, el inglés usa «I've got»: «I've got a headache». Me duele la cabeza.", show: ["d1"], hl: ["d1"] },
      { say: "Para otras partes, «hurts»: «My back hurts». Y la garganta: «I've got a sore throat».", show: ["d1", "d2", "d3"], hl: ["d2", "d3"] },
      { say: "Para cuánto tiempo: «I've had it for two days». Desde hace dos días.", show: ["d1", "d2", "d3", "m1"], hl: ["m1"] },
      { say: "Y cómo te encuentras: «I've got a temperature». «I feel dizzy».", show: ["d1", "d2", "d3", "m1", "m2", "m3"], hl: ["m2", "m3"] },
    ],
    extra: [
      { t: "My knee hurts.", tr: "Me duele la rodilla.", col: 0 },
      { t: "I've got a stomach ache.", tr: "Me duele la tripa.", col: 0 },
      { t: "I've had a cough for a week.", tr: "Tengo tos desde hace una semana.", col: 1 },
      { t: "I feel sick.", tr: "Tengo náuseas.", col: 1 },
    ],
    checks: [
      { q: "«Me duele la espalda.»", o: ["My back hurts.", "Me hurts the back."], a: 0, why: "Lo que duele, y luego «hurts».", hl: ["d2"] },
      { q: "«Tengo fiebre.»", o: ["I've got a temperature.", "I have fever."], a: 0, why: "En inglés británico: «a temperature».", hl: ["m2"] },
    ],
    faqs: [
      { id: "gp", ask: "¿Cómo pido cita?", keys: ["gp", "cita", "medico", "doctor", "appointment"], say: "En Reino Unido el médico de cabecera es el «GP». Para pedir cita: «I'd like to make an appointment».", hl: ["d1"] },
      { id: "emergency", ask: "¿Y en una emergencia?", keys: ["emergencia", "urgencias", "ambulancia", "999", "111", "emergency"], say: "En una emergencia en Reino Unido, llama al 999. Si no es urgente, al 111.", hl: ["m2"] },
      { id: "pharmacy", ask: "¿Y en la farmacia?", keys: ["farmacia", "chemist", "pharmacy", "pastillas", "medicina"], say: "La farmacia es «the chemist's» o «the pharmacy»: «Have you got anything for a cold?»", hl: ["d3"] },
      { id: "example", ask: "Dame otro ejemplo", keys: ["ejemplo", "otro", "example", "another"], say: "«I've got a stomach ache», me duele la tripa. «My knee hurts», me duele la rodilla.", hl: ["d1", "d2"] },
    ],
  },
  {
    id: "en_sounds",
    lang: "en",
    group: "local",
    title: "Th, -ed y letras que no suenan",
    level: "A1–A2",
    board: [
      {
        label: "sonidos difíciles",
        rows: [
          { id: "s1", t: "think · three", tr: "th: lengua entre los dientes" },
          { id: "s2", t: "ship · sheep", tr: "barco · oveja: i corta, i larga" },
          { id: "s3", t: "walked · played", tr: "suenan «wokt», «pleid»" },
        ],
      },
      {
        label: "letras que no suenan",
        rows: [
          { id: "z1", t: "knife", tr: "la k no suena" },
          { id: "z2", t: "Wednesday", tr: "suena «wensdei»" },
          { id: "z3", t: "island", tr: "la s no suena" },
        ],
      },
    ],
    beats: [
      { say: "La «th»: pon la lengua entre los dientes y sopla: «think», «three». ¡Es como la z de España!", show: ["s1"], hl: ["s1"] },
      { say: "La i corta y la larga cambian la palabra: «ship», barco, y «sheep», oveja.", show: ["s1", "s2"], hl: ["s2"] },
      { say: "Al final, -ed casi nunca se dice entera: «walked» suena «wokt», «played» suena «pleid».", show: ["s1", "s2", "s3"], hl: ["s3"] },
      { say: "Y hay letras que no suenan: «knife», «Wednesday», «island».", show: ["s1", "s2", "s3", "z1", "z2", "z3"], hl: ["z1", "z2", "z3"] },
    ],
    extra: [
      { t: "I think it's Thursday.", tr: "Creo que es jueves.", col: 0 },
      { t: "I walked to work and played tennis.", tr: "Fui andando al trabajo y jugué al tenis.", col: 0 },
      { t: "half an hour", tr: "media hora", col: 1 },
      { t: "Listen to me.", tr: "Escúchame.", col: 1 },
    ],
    noSides: true,
    checks: [
      { q: "¿Cómo suena «walked»?", o: ["«wokt»", "«wo-ked»"], a: 0, why: "La -ed no se dice entera.", hl: ["s3"] },
      { q: "¿Qué letra no suena en «knife»?", o: ["la k", "la f"], a: 0, why: "La k de delante es muda.", hl: ["z1"] },
    ],
    faqs: [
      { id: "this", ask: "¿Y la th de «this»?", keys: ["this", "that", "the", "they", "suave", "vibra"], say: "La th de «this» y «the» se hace igual, pero vibrando: como la d suave de «nada».", hl: ["s1"] },
      { id: "vowels", ask: "¿Por qué importa la i larga?", keys: ["vocal", "vocales", "larga", "corta", "live", "leave"], say: "Porque cambia la palabra: «ship», barco; «sheep», oveja. «Live», vivir; «leave», irse. Alarga bien la i larga.", hl: ["s2"] },
      { id: "ed", ask: "¿Cuándo se oye la -ed?", keys: ["ed", "wanted", "needed", "se oye", "cuando"], say: "Solo se oye «-id» después de t o d: «wanted», «needed». En lo demás, casi desaparece.", hl: ["s3"] },
      { id: "example", ask: "Dame otro ejemplo", keys: ["ejemplo", "otro", "example", "another"], say: "Prueba esta: «I think there are three trees».", hl: ["s1"] },
    ],
  },
];
