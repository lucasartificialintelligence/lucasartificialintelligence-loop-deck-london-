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
];

export const chapter = (id: string) => CHAPTERS.find((c) => c.id === id) ?? null;
export const chapterFor = (lessonId: string) => CHAPTERS.find((c) => c.lesson === lessonId) ?? null;
