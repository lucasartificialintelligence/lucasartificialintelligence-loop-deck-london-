/**
 * GCSE Spanish speaking and listening practice (19 Dec, the owner: "Spanish GCSE"). The shapes of the test as the
 * Department for Education's subject content sets them out (checked on gov.uk, 19 Dec): a role-play, reading a short
 * text aloud followed by a short unprepared conversation, talking about a picture then a short unprepared interaction,
 * and listening that includes dictation. No exam board named or copied: every card, text and clip here is written for
 * Loop Deck, and a teacher's own board wording stays in their own words.
 *
 * Practice only: the report is the phone's estimate of what it heard, never a mark or a grade.
 */
export type Tier = "F" | "H";
export type RoleTask = { en: string; say: string; keys: string[]; ask?: boolean; model: string };
export type RolePlay = { setting: string; other: string; tasks: RoleTask[] };
export type ListenQ = { q: string; o: string[]; a: number };
export type Theme = {
  id: string;
  title: string;
  es: string;
  scene: "picnic" | "station" | "classroom";
  role: Record<Tier, RolePlay>;
  read: Record<Tier, { text: string; qs: string[]; qsEn: string[] }>;
  photo: { describe: string; qs: Record<Tier, string[]>; qsEn: Record<Tier, string[]>; model: string };
  dictation: Record<Tier, string[]>;
  clip: Record<Tier, { text: string; qs: ListenQ[] }>;
};

/** Words that show a question is being asked (the phone gives no question marks). */
export const ASK_WORDS = ["que", "cuando", "donde", "adonde", "cuanto", "cuanta", "cuantos", "cuantas", "como", "cual", "quien", "por que", "hay", "puedo", "puede", "tienes", "tiene", "te gusta", "le gusta", "a que hora", "vas", "va", "eres", "es"];
const NUMBERS = ["uno", "una", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece", "catorce", "quince", "veinte", "treinta"];

export const THEMES: Theme[] = [
  {
    id: "family",
    title: "Me, my family and friends",
    es: "Yo, mi familia y mis amigos",
    scene: "picnic",
    role: {
      F: {
        setting: "You're chatting to your Spanish friend about your family and friends.", other: "your friend",
        tasks: [
          { en: "Say how many people there are in your family.", say: "¿Cuántas personas hay en tu familia?", keys: ["somos", "hay", "personas", "familia", ...NUMBERS], model: "Somos cuatro: mi madre, mi padre, mi hermana y yo." },
          { en: "Describe one person in your family (one detail).", say: "¿Cómo es alguien de tu familia?", keys: ["es", "alto", "alta", "bajo", "baja", "simpatico", "simpatica", "divertido", "divertida", "pelo", "ojos", "madre", "padre", "hermano", "hermana"], model: "Mi hermana es alta y muy divertida." },
          { en: "Say what you do with your friends at the weekend.", say: "¿Qué haces con tus amigos el fin de semana?", keys: ["salimos", "jugamos", "vamos", "vemos", "juego", "voy", "veo", "hablamos", "fin de semana"], model: "Los sábados vamos al cine o jugamos al fútbol." },
          { en: "Give your opinion of your best friend, with a reason.", say: "¿Qué opinas de tu mejor amigo o amiga?", keys: ["porque", "creo que", "pienso que", "me gusta", "me cae bien", "es"], model: "Me cae muy bien porque es muy graciosa." },
          { en: "Ask your friend a question about their family.", say: "¿Tienes alguna pregunta para mí?", keys: [], ask: true, model: "¿Tienes hermanos?" },
        ],
      },
      H: {
        setting: "You're chatting to your Spanish friend about family and friendship.", other: "your friend",
        tasks: [
          { en: "Say what you did with your family last weekend.", say: "¿Qué hiciste con tu familia el fin de semana pasado?", keys: ["fuimos", "fui", "comimos", "visitamos", "vimos", "hicimos", "jugamos", "pasamos", "estuvimos"], model: "El sábado pasado fuimos a casa de mis abuelos y comimos juntos." },
          { en: "Describe your best friend's personality and why you get on.", say: "¿Cómo es tu mejor amigo o amiga?", keys: ["porque", "nos llevamos", "me llevo", "es", "simpatico", "simpatica", "leal", "gracioso", "graciosa"], model: "Es leal y muy graciosa; nos llevamos bien porque nos gustan las mismas cosas." },
          { en: "Say what you will do together next summer.", say: "¿Qué vais a hacer juntos el verano que viene?", keys: ["vamos a", "voy a", "iremos", "haremos", "que viene", "proximo", "me gustaria"], model: "El verano que viene vamos a ir a un festival de música." },
          { en: "Give your opinion of social media for friendships, with a reason.", say: "¿Qué piensas de las redes sociales para la amistad?", keys: ["porque", "creo que", "pienso que", "en mi opinion", "redes"], model: "Creo que son útiles porque puedes hablar con amigos que viven lejos." },
          { en: "Ask your friend a question about their friends.", say: "¿Quieres preguntarme algo?", keys: [], ask: true, model: "¿Cómo conociste a tu mejor amiga?" },
        ],
      },
    },
    read: {
      F: {
        text: "Me llamo Lucía y vivo con mi madre y mi hermano pequeño. Mi hermano se llama Jorge y tiene ocho años. Es muy gracioso, pero a veces es un poco pesado. Los sábados vamos juntos al parque con nuestro perro.",
        qs: ["¿Con quién vives?", "¿Cómo es tu mejor amigo o amiga?", "¿Qué te gusta hacer con tu familia?"],
        qsEn: ["Who do you live with?", "What's your best friend like?", "What do you like doing with your family?"],
      },
      H: {
        text: "Mis abuelos viven en un pueblo cerca de Granada y siempre pasamos el verano con ellos. El año pasado mi abuela me enseñó a cocinar una tortilla de patatas riquísima. Creo que las familias deberían pasar más tiempo juntas, aunque todos estemos muy ocupados. Para mí, comer juntos los domingos es lo más importante.",
        qs: ["¿Qué haces normalmente con tus abuelos?", "¿Qué hiciste el verano pasado?", "¿Crees que es importante pasar tiempo en familia? ¿Por qué?"],
        qsEn: ["What do you usually do with your grandparents?", "What did you do last summer?", "Do you think it's important to spend time as a family? Why?"],
      },
    },
    photo: {
      describe: "Describe the picture: who is there, where they are, and what they're doing.",
      qs: { F: ["¿Te gusta comer al aire libre? ¿Por qué?", "¿Qué haces con tu familia los domingos?"], H: ["¿Qué hiciste la última vez que saliste con tu familia?", "En el futuro, ¿cómo te gustaría celebrar tu cumpleaños?"] },
        qsEn: { F: ["Do you like eating outdoors? Why?", "What do you do with your family on Sundays?"], H: ["What did you do the last time you went out with your family?", "In the future, how would you like to celebrate your birthday?"] },
      model: "En la foto hay una familia en un parque. Están comiendo en el césped y hace sol. Parecen contentos.",
    },
    dictation: {
      F: ["Mi hermana tiene doce años.", "Vivimos cerca del colegio.", "Los domingos comemos con mis abuelos."],
      H: ["Mi mejor amiga se mudó a Valencia el año pasado.", "Hablamos por videollamada casi todas las noches.", "Sin embargo, la echo mucho de menos."],
    },
    clip: {
      F: {
        text: "Hola, soy Marcos. Tengo catorce años y vivo en Sevilla con mis padres y mis dos hermanas. No tengo mascotas, pero me encantan los perros. Los viernes por la tarde juego al fútbol con mis amigos.",
        qs: [
          { q: "How old is Marcos?", o: ["14", "4", "40"], a: 0 },
          { q: "How many sisters has he got?", o: ["Two", "One", "Three"], a: 0 },
          { q: "Has he got a pet?", o: ["No, but he loves dogs", "Yes, a dog", "Yes, a cat"], a: 0 },
          { q: "When does he play football?", o: ["Friday afternoons", "Saturday mornings", "Friday mornings"], a: 0 },
        ],
      },
      H: {
        text: "Me llamo Elena. El año pasado mis padres se separaron y ahora vivo con mi madre entre semana. Paso los fines de semana con mi padre, que vive a media hora en tren. Al principio fue difícil, pero ahora me llevo genial con los dos.",
        qs: [
          { q: "Who does Elena live with during the week?", o: ["Her mother", "Her father", "Her grandparents"], a: 0 },
          { q: "How far away does her father live?", o: ["Half an hour by train", "An hour by bus", "Half an hour on foot"], a: 0 },
          { q: "How does she feel now?", o: ["She gets on really well with both", "It's still very hard", "She prefers her father's house"], a: 0 },
        ],
      },
    },
  },
  {
    id: "travel",
    title: "Holidays and travel",
    es: "Las vacaciones y los viajes",
    scene: "station",
    role: {
      F: {
        setting: "You're at the reception of a hotel in Spain. The receptionist will speak first.", other: "the receptionist",
        tasks: [
          { en: "Say you have a room booked, and for how many nights.", say: "Buenas tardes. ¿En qué puedo ayudarle?", keys: ["habitacion", "reserva", "reservado", "reservada", "noche", "noches"], model: "Tengo una habitación reservada para tres noches." },
          { en: "Say who you are travelling with.", say: "¿Con quién viaja?", keys: ["con", "familia", "padres", "madre", "padre", "amigo", "amiga", "amigos", "solo", "sola"], model: "Viajo con mis padres." },
          { en: "Say what you want to visit in the town.", say: "¿Qué le gustaría visitar?", keys: ["visitar", "ver", "museo", "playa", "catedral", "centro", "castillo", "quiero", "me gustaria"], model: "Quiero visitar la catedral y el museo." },
          { en: "Give your opinion of the town so far, with a reason.", say: "¿Qué le parece la ciudad?", keys: ["porque", "me gusta", "me encanta", "bonita", "bonito", "preciosa", "es"], model: "Me encanta porque es muy bonita y tranquila." },
          { en: "Ask a question about breakfast.", say: "¿Tiene alguna pregunta?", keys: ["desayuno"], ask: true, model: "¿A qué hora es el desayuno?" },
        ],
      },
      H: {
        setting: "You're talking to the owner of a small hotel in Spain about travel. The owner will speak first.", other: "the hotel owner",
        tasks: [
          { en: "Say where you went on holiday last year and how you travelled.", say: "¿Adónde fue de vacaciones el año pasado?", keys: ["fui", "fuimos", "viaje", "viajamos", "ano pasado", "avion", "tren", "coche", "autobus", "barco"], model: "El año pasado fuimos a Francia en tren." },
          { en: "Describe a problem you had during the trip.", say: "¿Tuvo algún problema?", keys: ["problema", "perdi", "perdimos", "retraso", "se rompio", "no funcionaba", "llovio", "estaba", "olvide"], model: "Sí, el tren llegó con retraso y perdimos el autobús." },
          { en: "Say which you prefer, beach or city holidays, and why.", say: "¿Qué prefiere, la playa o la ciudad?", keys: ["prefiero", "porque", "playa", "ciudad", "me gusta mas"], model: "Prefiero la ciudad porque hay más cosas que hacer." },
          { en: "Say where you will go next year.", say: "¿Y el año que viene?", keys: ["ire", "iremos", "voy a", "vamos a", "que viene", "proximo", "me gustaria"], model: "El año que viene vamos a ir a Italia." },
          { en: "Ask a question about transport in the area.", say: "¿Tiene alguna pregunta para mí?", keys: ["autobus", "tren", "metro", "transporte", "taxi", "estacion"], ask: true, model: "¿Hay un autobús al centro?" },
        ],
      },
    },
    read: {
      F: {
        text: "En verano voy de vacaciones a la playa con mi familia. Normalmente vamos a Málaga en coche. Me encanta nadar en el mar y comer helado de chocolate. Por la noche paseamos por el puerto y miramos los barcos.",
        qs: ["¿Adónde vas de vacaciones normalmente?", "¿Prefieres la playa o la montaña? ¿Por qué?", "¿Qué te gusta comer de vacaciones?"],
        qsEn: ["Where do you usually go on holiday?", "Do you prefer the beach or the mountains? Why?", "What do you like eating on holiday?"],
      },
      H: {
        text: "El verano pasado hicimos un viaje en tren por el norte de España. Visitamos Bilbao, Santander y Oviedo, y probamos muchos platos típicos. Lo mejor fue el paisaje verde, aunque llovió casi todos los días. El año que viene me gustaría volver con mis amigos y hacer el Camino de Santiago.",
        qs: ["¿Qué tipo de vacaciones prefieres y por qué?", "Háblame de un viaje que hiciste.", "¿Cómo serían tus vacaciones ideales?"],
        qsEn: ["What kind of holiday do you prefer, and why?", "Tell me about a trip you went on.", "What would your ideal holiday be like?"],
      },
    },
    photo: {
      describe: "Describe the picture: who is there, where they are, and what they're doing.",
      qs: { F: ["¿Te gusta viajar en tren? ¿Por qué?", "¿Adónde fuiste el verano pasado?"], H: ["¿Cuál es el mejor transporte para las vacaciones y por qué?", "¿Qué harás el próximo verano?"] },
        qsEn: { F: ["Do you like travelling by train? Why?", "Where did you go last summer?"], H: ["What's the best way to travel on holiday, and why?", "What will you do next summer?"] },
      model: "En la foto hay dos personas en una estación de tren. Tienen maletas y están esperando el tren. Creo que se van de vacaciones.",
    },
    dictation: {
      F: ["El tren sale a las diez.", "Quiero una habitación doble.", "La playa está muy cerca."],
      H: ["El vuelo llegó con dos horas de retraso.", "No había nadie en la oficina de turismo.", "Por suerte, el hotel era tranquilo y limpio."],
    },
    clip: {
      F: {
        text: "Atención, por favor. El tren con destino a Madrid sale del andén número tres a las once y cuarto. No hay cafetería en este tren. Gracias.",
        qs: [
          { q: "Where is the train going?", o: ["Madrid", "Málaga", "Murcia"], a: 0 },
          { q: "Which platform?", o: ["3", "13", "2"], a: 0 },
          { q: "What time does it leave?", o: ["11:15", "11:45", "10:15"], a: 0 },
          { q: "What isn't there on this train?", o: ["A café", "Wi-fi", "A toilet"], a: 0 },
        ],
      },
      H: {
        text: "Buenas tardes. Le llamo del hotel Sol. Lo siento, pero hay un problema con su reserva: la habitación con vistas al mar no está libre hasta el martes. Le podemos ofrecer una habitación interior esta noche, con el desayuno incluido y sin coste adicional.",
        qs: [
          { q: "Why is the hotel calling?", o: ["A problem with the booking", "To confirm the price", "To change the arrival time"], a: 0 },
          { q: "When is the sea-view room free?", o: ["Tuesday", "Thursday", "Tonight"], a: 0 },
          { q: "What do they offer tonight?", o: ["An inside room with breakfast included", "A refund", "A room in another hotel"], a: 0 },
          { q: "Does it cost more?", o: ["No", "Yes, a little", "Only breakfast"], a: 0 },
        ],
      },
    },
  },
  {
    id: "school",
    title: "School and future plans",
    es: "El insti y el futuro",
    scene: "classroom",
    role: {
      F: {
        setting: "You're talking to your Spanish exchange partner about school.", other: "your exchange partner",
        tasks: [
          { en: "Say what your favourite subject is.", say: "¿Cuál es tu asignatura favorita?", keys: ["favorita", "me gusta", "prefiero", "ingles", "matematicas", "historia", "ciencias", "arte", "dibujo", "musica", "educacion fisica", "geografia", "espanol"], model: "Mi asignatura favorita es el inglés." },
          { en: "Say what time school starts.", say: "¿A qué hora empiezan las clases?", keys: ["empieza", "empiezan", "a las", "ocho", "nueve", "media", "cuarto"], model: "Las clases empiezan a las ocho y media." },
          { en: "Describe your uniform.", say: "¿Llevas uniforme?", keys: ["uniforme", "llevo", "llevamos", "camisa", "corbata", "falda", "pantalones", "jersey", "chaqueta", "zapatos"], model: "Sí, llevo una camisa blanca, un jersey azul y pantalones negros." },
          { en: "Give your opinion of school lunch, with a reason.", say: "¿Qué te parece la comida del insti?", keys: ["porque", "comida", "buena", "mala", "rica", "me gusta", "no me gusta"], model: "No me gusta mucho porque es un poco sosa." },
          { en: "Ask your partner a question about their school.", say: "¿Tienes alguna pregunta para mí?", keys: ["insti", "instituto", "colegio", "clases", "uniforme", "profesores", "asignatura"], ask: true, model: "¿Llevas uniforme en tu instituto?" },
        ],
      },
      H: {
        setting: "You're talking to your Spanish exchange partner about school and the future.", other: "your exchange partner",
        tasks: [
          { en: "Say what you did at school yesterday.", say: "¿Qué hiciste ayer en el insti?", keys: ["ayer", "hice", "tuve", "estudie", "aprendi", "fui", "jugue", "hicimos", "tuvimos"], model: "Ayer tuve un examen de ciencias y después jugué al baloncesto." },
          { en: "Say one rule at your school and what you think of it.", say: "¿Hay alguna norma que no te guste?", keys: ["prohibido", "no se puede", "hay que", "tenemos que", "norma", "regla", "porque"], model: "Está prohibido usar el móvil, y creo que es justo porque así nos concentramos." },
          { en: "Say what you will do after your exams.", say: "¿Qué vas a hacer después de los exámenes?", keys: ["voy a", "ire", "despues", "que viene", "estudiar", "trabajar", "descansar", "viajar"], model: "Después de los exámenes voy a descansar y trabajar en una tienda." },
          { en: "Say what job you would like and why.", say: "¿En qué te gustaría trabajar?", keys: ["me gustaria", "quiero", "ser", "trabajar", "porque"], model: "Me gustaría ser enfermera porque quiero ayudar a la gente." },
          { en: "Ask your partner a question about their plans.", say: "¿Quieres preguntarme algo?", keys: ["vas a", "quieres", "te gustaria", "planes", "futuro", "universidad"], ask: true, model: "¿Qué quieres estudiar en la universidad?" },
        ],
      },
    },
    read: {
      F: {
        text: "Mi instituto es grande y moderno. Las clases empiezan a las ocho y media y terminan a las tres. Mi asignatura favorita es la historia porque el profesor es muy simpático. No me gusta el uniforme, pero es práctico.",
        qs: ["¿Qué asignaturas estudias?", "¿Qué haces durante el recreo?", "¿Te gustan los deberes? ¿Por qué?"],
        qsEn: ["What subjects do you study?", "What do you do at break time?", "Do you like homework? Why?"],
      },
      H: {
        text: "Este año tengo mucho estrés por los exámenes, así que intento organizarme bien. Estudio un poco cada tarde y los fines de semana hago deporte para desconectar. Cuando termine el instituto, quiero estudiar idiomas en la universidad, porque me encantaría trabajar en el extranjero. Mi sueño es vivir un año en Sudamérica.",
        qs: ["¿Cómo te preparas para los exámenes?", "¿Qué cambiarías de tu instituto?", "¿Qué planes tienes para el futuro?"],
        qsEn: ["How do you prepare for exams?", "What would you change about your school?", "What plans do you have for the future?"],
      },
    },
    photo: {
      describe: "Describe the picture: who is there, where they are, and what they're doing.",
      qs: { F: ["¿Te gusta trabajar en grupo? ¿Por qué?", "¿Qué hiciste ayer en clase?"], H: ["¿Es importante aprender idiomas? ¿Por qué?", "¿Cómo será tu vida dentro de diez años?"] },
        qsEn: { F: ["Do you like working in a group? Why?", "What did you do in class yesterday?"], H: ["Is it important to learn languages? Why?", "What will your life be like in ten years' time?"] },
      model: "En la foto hay unos alumnos en una clase. La profesora está escribiendo en la pizarra y los alumnos están trabajando en grupo.",
    },
    dictation: {
      F: ["La clase de inglés es a las nueve.", "Tengo muchos deberes hoy.", "Mi profesora de música es simpática."],
      H: ["El año que viene haré el bachillerato de ciencias.", "Me gustaría trabajar como enfermera en un hospital.", "Lo más difícil es encontrar tiempo para todo."],
    },
    clip: {
      F: {
        text: "Hola, soy Sara. En mi instituto las clases empiezan a las ocho. Tenemos un recreo de veinte minutos a las once. No llevamos uniforme. Mi asignatura favorita es la química.",
        qs: [
          { q: "When do classes start?", o: ["8:00", "9:00", "8:30"], a: 0 },
          { q: "How long is break?", o: ["20 minutes", "10 minutes", "30 minutes"], a: 0 },
          { q: "What about uniform?", o: ["They don't wear one", "Every day", "Only on Fridays"], a: 0 },
          { q: "What's her favourite subject?", o: ["Chemistry", "Music", "History"], a: 0 },
        ],
      },
      H: {
        text: "Soy Daniel. Cuando acabe el instituto, no voy a ir a la universidad enseguida. Primero quiero trabajar un año en el restaurante de mi tío para ahorrar dinero. Después me gustaría estudiar ingeniería, aunque mis padres prefieren que estudie medicina.",
        qs: [
          { q: "What will Daniel do first?", o: ["Work for a year", "Go straight to university", "Travel"], a: 0 },
          { q: "Where?", o: ["His uncle's restaurant", "A hospital", "A hotel"], a: 0 },
          { q: "Why?", o: ["To save money", "To learn to cook", "His parents asked him to"], a: 0 },
          { q: "What would his parents prefer him to study?", o: ["Medicine", "Engineering", "Law"], a: 0 },
        ],
      },
    },
  },
];

export const theme = (id: string) => THEMES.find((t) => t.id === id) ?? THEMES[0]!;
