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
  es_cine_002_cafe: [
    { href: "/lesson/esh31", label: "Order like a local, not «yo quiero»", why: "Ben orders with «Para mí, un café con leche, por favor»." },
    { href: "/lesson/esh35", label: "Politely fix a mix-up: the wrong dish, the wrong bill", why: "«Creo que hay un error»: the bill was another table's." },
  ],
  es_cine_003_foto: [
    { href: "/lesson/esh38", label: "Requests and favours: ¿te importaría…?", why: "Sam opens with «¿me puede hacer una foto?»." },
    { href: "/lesson/esh43", label: "Keep the chat going: ¿y tú?", why: "Paco keeps it going: «¿De dónde es usted?»." },
  ],
  es_cine_004_planes: [
    { href: "/lesson/esh37", label: "When plans change: ¿lo dejamos para…?", why: "Ben can't do Saturday: «es que no puedo»." },
    { href: "/lesson/esh29", label: "4 simple phrases: acabo de, iba a, estoy, voy a", why: "Say what you're doing at the weekend, like «va a hacer buen tiempo»." },
  ],
  es_cine_005_movil: [
    { href: "/lesson/esh51", label: "Level up se: se me ha olvidado, se me ha caído", why: "Things that get lost or left: «lo dejé en la mesa»." },
    { href: "/lesson/esh57", label: "Level up the street words: ¡menos mal!", why: "Tom's relief at the end: «¡Menos mal!»." },
  ],
  // 26 Dec (#21): the six new B1–B2 films.
  es_cine_007_reunion: [
    { href: "/lesson/esh35", label: "Mix-ups and polite pushback", why: "Tom pushes back with «no sé si me va a dar tiempo»." },
    { href: "/lesson/esh26", label: "Stories and changing plans", why: "The deadline moves and they make a new plan: «¿Y si te ayuda Carmen…?»" },
  ],
  es_cine_008_tren: [
    { href: "/lesson/esh41", label: "Real-life problems", why: "Tom keeps calm and asks «¿Hay alguna otra opción?»" },
    { href: "/lesson/esh34", label: "Buy thinking time", why: "Paco's «Déjeme mirar…» gives him a moment to think." },
  ],
  es_cine_009_centro_salud: [
    { href: "/classroom/es_medico", label: "Me duele la cabeza", why: "Tom says «me duele el pecho cuando toso»." },
    { href: "/lesson/esh41", label: "Real-life problems", why: "«Si no mejora en cinco días» — clear advice to follow." },
  ],
  es_cine_010_devolucion: [
    { href: "/lesson/esh35", label: "Mix-ups and polite pushback", why: "Lucía stays polite but firm: «Lo entiendo, pero lo necesito para trabajar»." },
    { href: "/lesson/esh44", label: "Make your case", why: "She backs it up: «Aquí tengo el tique»." },
  ],
  es_cine_011_piso: [
    { href: "/lesson/esh44", label: "Make your case", why: "Lucía opens with «Lo que pasa es que…»." },
    { href: "/lesson/esh19", label: "How to give an opinion", why: "Diego concedes: «Tienes razón en que yo no he limpiado mucho»." },
  ],
  es_cine_012_mudanza: [
    { href: "/lesson/esh19", label: "How to give an opinion", why: "Lucía weighs it up: «Por un lado, me encanta el mar»." },
    { href: "/lesson/esh44", label: "Make your case", why: "Tom disagrees kindly: «Lo veo de otra manera»." },
  ],
  es_cine_006_mercado: [
    { href: "/lesson/esh56", label: "Level up ordering: ¿qué me recomienda?", why: "Emma asks for «Medio kilo de fresas, por favor»." },
    { href: "/lesson/esh31", label: "Order like a local, not «yo quiero»", why: "Paco's «¿Algo más?» and her «nada más, gracias»." },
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
  en_cine_002_cafe: [
    { href: "/lesson/enh37", label: "Ordering like a native: can I get…?", why: "Sofía pide con «Could I have a latte, please?»." },
    { href: "/lesson/enh41", label: "Fix a mix-up politely: sorry, I think there's a mistake", why: "«I think there's a mistake»: era la cuenta de otra mesa." },
  ],
  en_cine_003_photo: [
    { href: "/lesson/enh44", label: "Requests and favours: would you mind…?", why: "Mateo empieza con «could you take a photo of me?»." },
    { href: "/lesson/enh49", label: "Keep the chat going: what about you?", why: "Priya sigue la charla: «Where are you from?»." },
  ],
  en_cine_004_plans: [
    { href: "/lesson/enh43", label: "When plans change: something's come up", why: "Sofía no puede el sábado: «I can't, sorry»." },
    { href: "/lesson/enh32", label: "4 simple phrases: I've just, I'm going to…", why: "Di qué vas a hacer el finde, como «It's meant to be sunny»." },
  ],
  en_cine_005_phone: [
    { href: "/lesson/enh57", label: "Level up 'drop myself': I dropped it, I forgot", why: "Cosas que se pierden o se olvidan: «I left it on the table»." },
    { href: "/lesson/enh63", label: "Level up street words: thank goodness!", why: "El alivio de Diego al final: «Thank goodness!»." },
  ],
  // 26 Dec (#21): the six new B1–B2 films.
  en_cine_007_deadline: [
    { href: "/lesson/enh41", label: "Errores y quejas, con educación", why: "Diego pone pegas: «I'm not sure I'll have time»." },
    { href: "/lesson/enh30", label: "Historias y planes que cambian", why: "Cambia la fecha y hacen otro plan: «What if Grace helps you with the charts?»" },
  ],
  en_cine_008_train: [
    { href: "/lesson/enh47", label: "Problemas de verdad", why: "Diego no pierde la calma: «Is there any other way?»" },
    { href: "/lesson/enh40", label: "Gana tiempo y no te quedes en blanco", why: "«Let me have a look…» da un momento para pensar." },
  ],
  en_cine_009_clinic: [
    { href: "/classroom/en_doctor", label: "«I've got a headache»: en el médico", why: "Diego dice «my chest hurts when I cough»." },
    { href: "/classroom/en_for_since", label: "¿For o since?", why: "«I've had a really bad cough for a week»." },
  ],
  en_cine_010_refund: [
    { href: "/lesson/enh41", label: "Errores y quejas, con educación", why: "Emma es educada pero firme: «I understand, but I need it for work»." },
    { href: "/lesson/enh50", label: "Defiende tu caso", why: "Y lo demuestra: «Here's the receipt»." },
  ],
  en_cine_011_chores: [
    { href: "/lesson/enh50", label: "Defiende tu caso", why: "Emma empieza con «The thing is…»." },
    { href: "/lesson/enh20", label: "Opiniones con matices", why: "Ben cede: «You're right that I haven't done much»." },
  ],
  en_cine_012_move: [
    { href: "/lesson/enh20", label: "Opiniones con matices", why: "Emma lo valora: «On the one hand, I love the sea»." },
    { href: "/lesson/enh50", label: "Defiende tu caso", why: "Diego discrepa con cariño: «I see it differently»." },
  ],
  en_cine_006_market: [
    { href: "/lesson/enh62", label: "Level up ordering: what would you recommend?", why: "Marta pide «Half a kilo of strawberries, please»." },
    { href: "/lesson/enh37", label: "Ordering like a native: can I get…?", why: "El «Anything else?» de Grace y su «that's everything, thanks»." },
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
