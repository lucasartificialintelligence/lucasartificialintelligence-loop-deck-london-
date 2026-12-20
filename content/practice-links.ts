/**
 * "Practise what you heard" (20 Dec): from a podcast, film or song straight into the lessons that teach what's in it.
 * Chosen by hand from the actual lines (checked against the transcripts), so every link points at something the
 * learner just heard. The "why" is in the learner's own language: English for the Spanish course, Spanish for the
 * English course. Tests check every target exists.
 */
export type PracticeLink = { href: string; label: string; why: string };

export const PRACTICE: Record<string, PracticeLink[]> = {
  // —— Spanish course (taught in English)
  es_pod_001_finanzas: [
    { href: "/lesson/esh34", label: "Buy thinking time: a ver, bueno, es que…", why: "Dani starts his reason with «Es que a medias parece justo…»." },
    { href: "/lesson/esh50", label: "Level up que: lo que…", why: "«…en proporción a lo que gana cada uno»: lo que = what." },
    { href: "/lesson/esh44", label: "Make your case: lo justo sería…, entiendo, pero…", why: "The whole chat is two people arguing what's fair: now argue it yourself." },
  ],
  es_pod_002_roles: [
    { href: "/lesson/esh38", label: "Requests and favours: ¿te importaría…?", why: "«Ayudaba, sí, echaba una mano…»: asking for (and offering) help at home." },
    { href: "/lesson/esh59", label: "Level up the pairs: saber or conocer, llevar or traer", why: "«Saber que falta leche…» and «sin llevar la cuenta»." },
    { href: "/lesson/esh54", label: "Level up opinions: tienes razón en parte, pero…", why: "Agreeing and disagreeing about who does what." },
  ],
  es_pod_003_familia: [
    { href: "/lesson/esh48", label: "Level up para and por: por eso, por si acaso…", why: "«Por eso los domingos, toda la familia deja el móvil…»." },
    { href: "/lesson/esh54", label: "Level up opinions: tienes razón en parte, pero…", why: "Lucía answers «Tienes razón», then adds her own view." },
    { href: "/lesson/esh59", label: "Level up the pairs: llevar or traer", why: "«Los llevo al colegio a las nueve»: llevar = take somewhere." },
  ],
  es_cine_001_perdido: [
    { href: "/lesson/esh7", label: "Tell someone to do something (quick commands)", why: "Lucía's directions: «Siga todo recto…», «gire a la izquierda»." },
    { href: "/lesson/esh38", label: "Requests and favours: ¿te importaría…?", why: "Tom opens with «Perdone, ¿me puede ayudar?»." },
    { href: "/direcciones?c=es", label: "Directions: give and follow them by voice", why: "Now find your own way round a Spanish town." },
  ],
  es_kar_vacaciones: [
    { href: "/lesson/esh14", label: "Two ways to say «you are»: eres or estás", why: "The song's soy de… / estoy en…: where you're from vs where you are." },
    { href: "/lesson/esh29", label: "4 simple phrases: acabo de, iba a, estoy, voy a", why: "Say what you're doing on holiday, not just where you are." },
  ],
  es_kar_plaza: [
    { href: "/lesson/esh7", label: "Tell someone to do something (quick commands)", why: "The song gives directions, like the Directions game." },
    { href: "/direcciones?c=es", label: "Directions: give and follow them by voice", why: "The same words, now on a map." },
  ],
  es_kar_erre: [
    { href: "/classroom/es_sonidos", label: "Classroom: the sounds that trip people up", why: "pero / perro, the silent h and the j, with the teacher." },
    { href: "/lesson/esh23", label: "5 more rules: words running together", why: "How the sounds join up when you speak fast." },
  ],

  // —— English course (taught in Spanish)
  en_pod_001_money: [
    { href: "/lesson/enh40", label: "Buy thinking time: well, the thing is…", why: "«Well, at first…» y «The thing is, fifty-fifty sounds fair…»." },
    { href: "/lesson/enh36", label: "Que in English: what, than, that, so", why: "«I earn quite a lot less than my partner»: than = que al comparar." },
    { href: "/lesson/enh49", label: "Keep the chat going: what about you?", why: "Cierran con «And what about you, listeners?»." },
  ],
  en_pod_002_roles: [
    { href: "/lesson/enh56", label: "Level up que: the one who…", why: "«I was the one who remembered everything»: el que / la que." },
    { href: "/lesson/enh61", label: "Level up questions: …, isn't it?", why: "«That's the hardest bit, isn't it?»: el ¿verdad? del inglés." },
    { href: "/lesson/enh65", label: "Level up the pairs: make or do", why: "«That makes sense» y las tareas: do the housework." },
  ],
  en_pod_003_family: [
    { href: "/lesson/enh65", label: "Level up the pairs: bring or take", why: "«I take them to school» y «bringing up kids»." },
    { href: "/lesson/enh40", label: "Buy thinking time: well, let me think…", why: "«Well, we get up at seven…»: well para empezar a contar." },
    { href: "/lesson/enh20", label: "Give your opinion", why: "«I love that.» Da tu opinión sobre las pantallas." },
  ],
  en_cine_001_lost: [
    { href: "/lesson/enh35", label: "Commands in 30 seconds", why: "Las indicaciones de Priya: «Go straight down this road…»." },
    { href: "/lesson/enh44", label: "Requests and favours: would you mind…?", why: "Diego empieza con «Excuse me, could you help me?»." },
    { href: "/direcciones", label: "Directions: da y sigue indicaciones con la voz", why: "Ahora encuentra tú el camino en Londres." },
  ],
  en_kar_weekend: [
    { href: "/lesson/enh29", label: "Was, am, will be + -ing", why: "Lo que haces el finde, con -ing." },
    { href: "/lesson/enh32", label: "4 simple phrases: I've just, I'm going to…", why: "Cuenta tus planes del finde." },
  ],
  en_kar_station: [
    { href: "/lesson/enh35", label: "Commands in 30 seconds", why: "La canción da indicaciones, como el juego de Directions." },
    { href: "/direcciones", label: "Directions: da y sigue indicaciones con la voz", why: "Las mismas palabras, ahora en un mapa." },
  ],
  en_kar_think: [
    { href: "/lesson/enh2", label: "Pronunciation shortcuts", why: "La th, las -ed y las letras mudas, paso a paso." },
    { href: "/lesson/enh28", label: "Sounds and -ing together", why: "Los sonidos de la canción, ahora en frases." },
  ],
};

export const practiceFor = (id: string): PracticeLink[] => PRACTICE[id] ?? [];
