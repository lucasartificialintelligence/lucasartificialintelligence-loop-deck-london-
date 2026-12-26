/**
 * Clash chapters (21 Dec, the owner said yes): a short story built around one Classroom pair, read along line by line.
 * Every line has both languages; the words for each side of the pair are marked, so you hear the contrast in a real
 * story instead of a rule. Two ways to use it: Listen, or Shadow (each line twice, then a pause to say it yourself).
 * Plain words only, no grammar terms. Nothing is recorded: the pause is for you, the phone doesn't listen.
 */
export type ChapterLine = { t: string; tr: string; a?: string[]; b?: string[] };
export type Chapter = {
  id: string;
  lang: "es" | "en";
  /** The Classroom lesson it goes with. */
  lesson: string;
  title: string;
  /** CEFR, as on every other card (26 Dec, #9). */
  level: string;
  intro: string;
  /** What each side of the pair is for, in the learner's own language, with an example. */
  sides: { a: { name: string; what: string }; b: { name: string; what: string } };
  lines: ChapterLine[];
};

export const CHAPTERS: Chapter[] = [
  {
    id: "es_cap_estaba_estuvo",
    lang: "es",
    lesson: "es_estaba_estuvo",
    title: "Un sábado raro",
    level: "A2–B1",
    intro: "Lucía tells you about last Saturday: a lost cat, a long queue and a very good lunch. Listen for «estaba» (the scene) and «estuve, estuvo» (a stretch of time, now over).",
    sides: {
      a: { name: "estaba", what: "the scene, what it was like" },
      b: { name: "estuve, estuvo", what: "a stretch of time, now over" },
    },
    lines: [
      { t: "El sábado pasado fue un día un poco raro.", tr: "Last Saturday was a slightly strange day." },
      { t: "Por la mañana estaba en casa, tranquila, leyendo en el sofá.", tr: "In the morning I was at home, relaxed, reading on the sofa.", a: ["estaba"] },
      { t: "Fuera estaba nublado y hacía un poco de frío.", tr: "Outside it was cloudy and a bit cold.", a: ["estaba"] },
      { t: "De repente sonó el teléfono. Era mi amiga Carmen.", tr: "Suddenly the phone rang. It was my friend Carmen." },
      { t: "Estaba muy nerviosa: «¡Mi gato no está! ¿Puedes venir?»", tr: "She was really worked up: \"My cat's gone! Can you come?\"", a: ["Estaba"] },
      { t: "Fui a su casa en bici. Estuve allí toda la mañana.", tr: "I cycled to her house. I was there all morning.", b: ["Estuve"] },
      { t: "Buscamos al gato por todas partes: en el jardín, en el garaje, debajo de las camas.", tr: "We looked for the cat everywhere: in the garden, in the garage, under the beds." },
      { t: "Carmen estaba cada vez más preocupada.", tr: "Carmen was more and more worried.", a: ["estaba"] },
      { t: "A la una, por fin, lo encontramos. ¡Estaba dentro de la lavadora, durmiendo!", tr: "At one o'clock we finally found him. He was inside the washing machine, asleep!", a: ["Estaba"] },
      { t: "Nos reímos muchísimo. Estuvimos un buen rato sin poder parar.", tr: "We laughed so much. We were at it for ages and couldn't stop.", b: ["Estuvimos"] },
      { t: "Después fuimos a comer a un restaurante del centro.", tr: "Then we went for lunch at a restaurant in the centre." },
      { t: "El restaurante estaba lleno y había una cola enorme.", tr: "The restaurant was full and there was a huge queue.", a: ["estaba"] },
      { t: "Estuvimos en la cola cuarenta minutos.", tr: "We were in the queue for forty minutes.", b: ["Estuvimos"] },
      { t: "Pero mereció la pena: la comida estuvo buenísima.", tr: "But it was worth it: the meal was delicious.", b: ["estuvo"] },
      { t: "Por la tarde estuve dos horas en el parque con mi hermano.", tr: "In the afternoon I was in the park with my brother for two hours.", b: ["estuve"] },
      { t: "Hacía sol y el parque estaba lleno de familias.", tr: "It was sunny and the park was full of families.", a: ["estaba"] },
      { t: "Cuando volví a casa, estaba cansadísima.", tr: "When I got home, I was exhausted.", a: ["estaba"] },
      { t: "Miré el móvil: tenía un mensaje de Carmen.", tr: "I looked at my phone: I had a message from Carmen." },
      { t: "«El gato ha vuelto a la lavadora. Creo que le gusta.»", tr: "\"The cat's gone back into the washing machine. I think he likes it.\"" },
      { t: "Al final, el día estuvo genial.", tr: "In the end, the day was great.", b: ["estuvo"] },
    ],
  },
  {
    id: "en_cap_been_went",
    lang: "en",
    lesson: "en_been_went",
    title: "Eight months in London",
    level: "A2–B1",
    intro: "Mateo, de Valencia, te cuenta su vida en Londres. Fíjate en «I went» (con cuándo: ayer, en 2015) y en «I've been, I've lived» (alguna vez, o hasta hoy).",
    sides: {
      a: { name: "I went, I saw…", what: "con cuándo: ayer, el año pasado, en 2015" },
      b: { name: "I've been, I've lived…", what: "alguna vez, o desde entonces hasta hoy" },
    },
    lines: [
      { t: "I've been to London five times now.", tr: "Ya he estado en Londres cinco veces.", b: ["I've been"] },
      { t: "The first time, I went with my school, in 2015.", tr: "La primera vez fui con el colegio, en 2015.", a: ["I went"] },
      { t: "We saw the river and the big clock, and it rained every day.", tr: "Vimos el río y el reloj grande, y llovió todos los días.", a: ["We saw", "it rained"] },
      { t: "I've loved the city ever since.", tr: "Desde entonces me encanta la ciudad.", b: ["I've loved"] },
      { t: "Last year, I went back for a job interview.", tr: "El año pasado volví para una entrevista de trabajo.", a: ["I went back"] },
      { t: "I got the job! So now I've lived here for eight months.", tr: "¡Me dieron el trabajo! Así que ya llevo ocho meses viviendo aquí.", a: ["I got"], b: ["I've lived"] },
      { t: "I've made some really good friends.", tr: "He hecho muy buenos amigos.", b: ["I've made"] },
      { t: "Have you ever tried a full English breakfast? I have.", tr: "¿Has probado alguna vez un desayuno inglés completo? Yo sí.", b: ["Have you ever tried", "I have"] },
      { t: "I tried my first one on a Sunday in March.", tr: "Probé el primero un domingo de marzo.", a: ["I tried"] },
      { t: "It was huge. I didn't eat again until dinner!", tr: "Era enorme. ¡No volví a comer hasta la cena!", a: ["It was", "I didn't eat"] },
      { t: "I've never got used to the weather.", tr: "Nunca me he acostumbrado al tiempo.", b: ["I've never got used"] },
      { t: "Yesterday it rained, then it was sunny, then it rained again.", tr: "Ayer llovió, luego hizo sol y luego volvió a llover.", a: ["it rained", "it was"] },
      { t: "My mum has just booked her flights.", tr: "Mi madre acaba de reservar los vuelos.", b: ["has just booked"] },
      { t: "She's never been to England.", tr: "Nunca ha estado en Inglaterra.", b: ["She's never been"] },
      { t: "She rang me last night and asked a hundred questions.", tr: "Me llamó anoche e hizo cien preguntas.", a: ["She rang", "asked"] },
      { t: "\"Have you found a good restaurant yet?\" \"Yes, Mum, I've found three.\"", tr: "«¿Ya has encontrado un buen restaurante?» «Sí, mamá, he encontrado tres.»", b: ["Have you found", "I've found"] },
      { t: "When she comes, I'll show her everything I've discovered.", tr: "Cuando venga, le enseñaré todo lo que he descubierto.", b: ["I've discovered"] },
      { t: "And I'll tell her about the day I went to the wrong airport.", tr: "Y le contaré el día que fui al aeropuerto equivocado.", a: ["I went"] },
      { t: "But that's another story.", tr: "Pero esa es otra historia." },
    ],
  },
  // 26 Dec (#19): more story chapters, one per Classroom pair, written a few at a time.
  {
    id: "es_cap_soy_estoy",
    lang: "es",
    lesson: "es_ser_vs_estar_basics",
    title: "El primer día de Marta",
    level: "A1–A2",
    intro: "Marta starts a new job in Sevilla. Listen for «soy, es» (what someone is) and «estoy, está» (how or where they are right now).",
    sides: {
      a: { name: "soy, es", what: "what someone or something is" },
      b: { name: "estoy, está", what: "how or where they are now" },
    },
    lines: [
      { t: "Hola, me llamo Marta. Soy profesora de inglés.", tr: "Hi, my name's Marta. I'm an English teacher.", a: ["Soy"] },
      { t: "Soy de Valencia, pero hoy estoy en Sevilla.", tr: "I'm from Valencia, but today I'm in Seville.", a: ["Soy"], b: ["estoy"] },
      { t: "Es mi primer día en una escuela nueva.", tr: "It's my first day at a new school.", a: ["Es"] },
      { t: "Estoy un poco nerviosa, la verdad.", tr: "I'm a bit nervous, to be honest.", b: ["Estoy"] },
      { t: "La escuela es grande y muy bonita.", tr: "The school is big and very pretty.", a: ["es"] },
      { t: "Está en el centro, cerca del río.", tr: "It's in the centre, near the river.", b: ["Está"] },
      { t: "El director se llama Paco. Es alto y muy simpático.", tr: "The head is called Paco. He's tall and very friendly.", a: ["Es"] },
      { t: "Hoy está contento: tiene una profesora nueva.", tr: "He's happy today: he's got a new teacher.", b: ["está"] },
      { t: "A las once estoy cansada, pero estoy bien.", tr: "By eleven I'm tired, but I'm fine.", b: ["estoy", "estoy"] },
      { t: "Mis alumnos son muy buenos.", tr: "My students are really good.", a: ["son"] },
      { t: "Al final del día, estoy en casa, en el sofá.", tr: "At the end of the day, I'm at home, on the sofa.", b: ["estoy"] },
      { t: "Soy feliz. Es un buen trabajo.", tr: "I'm happy. It's a good job.", a: ["Soy", "Es"] },
    ],
  },
  {
    id: "es_cap_me_gusta",
    lang: "es",
    lesson: "es_me_gusta",
    title: "Lo que le gusta a Diego",
    level: "A1–A2",
    intro: "Diego tells you what he likes, and what he loves. Listen for «me gusta» (one thing, or doing something) and «me gustan» (more than one).",
    sides: {
      a: { name: "gusta, encanta", what: "one thing, or doing something" },
      b: { name: "gustan, encantan", what: "more than one" },
    },
    lines: [
      { t: "Me llamo Diego y vivo en Madrid.", tr: "My name's Diego and I live in Madrid." },
      { t: "Me gusta mucho mi barrio.", tr: "I really like my neighbourhood.", a: ["gusta"] },
      { t: "Por la mañana me gusta tomar un café en la plaza.", tr: "In the morning I like having a coffee in the square.", a: ["gusta"] },
      { t: "Me gustan los cafés pequeños, con poca gente.", tr: "I like small cafés, with not many people.", b: ["gustan"] },
      { t: "Me encanta el pan de la panadería de la esquina.", tr: "I love the bread from the bakery on the corner.", a: ["encanta"] },
      { t: "Y me encantan sus croissants de chocolate.", tr: "And I love their chocolate croissants.", b: ["encantan"] },
      { t: "Los sábados me gusta jugar al fútbol con mis amigos.", tr: "On Saturdays I like playing football with my friends.", a: ["gusta"] },
      { t: "No me gustan los lunes. ¡A nadie le gustan!", tr: "I don't like Mondays. Nobody does!", b: ["gustan", "gustan"] },
      { t: "Después del partido, me duelen las piernas.", tr: "After the match, my legs hurt.", b: ["duelen"] },
      { t: "Pero me gusta descansar en casa con música.", tr: "But I like resting at home with music.", a: ["gusta"] },
      { t: "Me encantan las canciones de los años ochenta.", tr: "I love songs from the eighties.", b: ["encantan"] },
      { t: "¿Y a ti? ¿Qué te gusta?", tr: "What about you? What do you like?", a: ["gusta"] },
    ],
  },
  {
    id: "en_cap_make_do",
    lang: "en",
    lesson: "en_make_or_do",
    title: "Sunday at Grace's",
    level: "A1–A2",
    intro: "Grace cuenta su domingo en casa. Fíjate en «make» (crear algo nuevo) y «do» (tareas y actividades).",
    sides: {
      a: { name: "make", what: "crear algo que antes no estaba" },
      b: { name: "do", what: "tareas y actividades" },
    },
    lines: [
      { t: "On Sunday I stay at home and do lots of jobs.", tr: "El domingo me quedo en casa y hago muchas tareas.", b: ["do"] },
      { t: "First I make a cup of tea.", tr: "Primero me hago una taza de té.", a: ["make"] },
      { t: "Then I do the washing-up from last night.", tr: "Luego friego los platos de anoche.", b: ["do"] },
      { t: "My son Ollie does his homework at the kitchen table.", tr: "Mi hijo Ollie hace los deberes en la mesa de la cocina.", b: ["does"] },
      { t: "He makes a lot of noise with his pencil!", tr: "¡Hace mucho ruido con el lápiz!", a: ["makes"] },
      { t: "At eleven I do some exercise in the park.", tr: "A las once hago un poco de ejercicio en el parque.", b: ["do"] },
      { t: "Then I make a phone call to my mum.", tr: "Luego llamo a mi madre por teléfono.", a: ["make"] },
      { t: "In the afternoon we make a big chocolate cake.", tr: "Por la tarde hacemos una tarta de chocolate grande.", a: ["make"] },
      { t: "Ollie makes a mistake: he puts in salt, not sugar!", tr: "Ollie se equivoca: ¡echa sal, no azúcar!", a: ["makes"] },
      { t: "It's OK. He did his best.", tr: "No pasa nada. Hizo lo que pudo.", b: ["did"] },
      { t: "In the evening I do nothing at all.", tr: "Por la noche no hago absolutamente nada.", b: ["do"] },
      { t: "Sunday is for making cakes and doing nothing.", tr: "El domingo es para hacer tartas y no hacer nada.", a: ["making"], b: ["doing"] },
    ],
  },
  {
    id: "en_cap_for_since",
    lang: "en",
    lesson: "en_for_since",
    title: "Ten years in Leeds",
    level: "A2–B1",
    intro: "Sofía vive en Leeds desde hace diez años. Fíjate en «for» (cuánto tiempo) y «since» (cuándo empezó).",
    sides: {
      a: { name: "for", what: "cuánto tiempo" },
      b: { name: "since", what: "cuándo empezó" },
    },
    lines: [
      { t: "I'm from Bilbao, but I've lived in Leeds for ten years.", tr: "Soy de Bilbao, pero vivo en Leeds desde hace diez años.", a: ["for"] },
      { t: "I've lived in this flat since 2019.", tr: "Vivo en este piso desde 2019.", b: ["since"] },
      { t: "I've worked at the hospital for six years.", tr: "Trabajo en el hospital desde hace seis años.", a: ["for"] },
      { t: "My friend Emma has worked there since June.", tr: "Mi amiga Emma trabaja allí desde junio.", b: ["since"] },
      { t: "We've known each other for six months.", tr: "Nos conocemos desde hace seis meses.", a: ["for"] },
      { t: "I've had my dog, Pip, since Christmas.", tr: "Tengo a mi perro, Pip, desde Navidad.", b: ["since"] },
      { t: "It's been raining since Monday!", tr: "¡Lleva lloviendo desde el lunes!", b: ["since"] },
      { t: "I haven't seen the sun for a week.", tr: "No veo el sol desde hace una semana.", a: ["for"] },
      { t: "I've been learning to cook for two years.", tr: "Llevo dos años aprendiendo a cocinar.", a: ["for"] },
      { t: "And I've made paella every Sunday since then.", tr: "Y desde entonces hago paella todos los domingos.", b: ["since"] },
      { t: "My sister has visited me three times since I moved here.", tr: "Mi hermana me ha visitado tres veces desde que me mudé aquí.", b: ["since"] },
      { t: "Leeds has been my home for a long time now.", tr: "Leeds es mi casa desde hace mucho tiempo.", a: ["for"] },
    ],
  },
];

export const chapter = (id: string) => CHAPTERS.find((c) => c.id === id) ?? null;
export const chapterFor = (lessonId: string) => CHAPTERS.find((c) => c.lesson === lessonId) ?? null;
