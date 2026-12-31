/** Novedades / What's new: newest first. Shown in full on /novedades and, the latest few, beside the phrase-request form. */
/** `course`: only for that course ("es" = the Spanish course). `hrefEs`: the Spanish course's own page, when it differs. */
export type Item = { en: string; es: string; href?: string; hrefEs?: string; course?: "en" | "es" };

/** The link for a course: the Spanish course's own page, else the shared one with ?c=es. */
export const newsHref = (x: Item, course: "en" | "es") => (course === "es" ? (x.hrefEs ?? (x.href ? `${x.href}?c=es` : undefined)) : x.href);
export const newsFor = (course: "en" | "es") => NEWS.map((n) => ({ ...n, items: n.items.filter((x) => !x.course || x.course === course) })).filter((n) => n.items.length);
export const NEWS: { date: { en: string; es: string }; items: Item[] }[] = [
  {
    date: { en: "31 Dec 2026", es: "31 dic 2026" },
    items: [
      { en: "Miss a line and you get an instant fix-up: hear it built from the end, say each part, then try again.", es: "Si fallas una frase, te sale un arreglo rápido: la oyes construida desde el final, dices cada parte y vuelves a probar." },
      { en: "Phrase finder: type a situation and get every line that fits.", es: "Buscador de frases: escribe una situación y te salen todas las frases que encajan.", href: "/find" },
      { en: "Pair mode: two phones, one scene, one side each.", es: "Modo pareja: dos móviles, una escena, un lado cada uno.", href: "/pair" },
      { en: "New drills: pattern ladders, open answers, fast-speech decoding, phone menus, fillers, word partners and word families.", es: "Nuevos ejercicios: escaleras de estructuras, respuestas libres, habla rápida, menús telefónicos, muletillas, palabras que van juntas y familias de palabras.", href: "/pattern-ladder" },
      { en: "A trip countdown, a daily mix of lessons you've done, and a spoken journal.", es: "Cuenta atrás del viaje, una mezcla diaria de lo que ya has hecho y un diario hablado.", href: "/trip" },
      { en: "A wallet card for allergies and needs, in both languages.", es: "Una tarjeta para la cartera con alergias y necesidades, en los dos idiomas.", href: "/wallet-card" },
      { en: "See everything stored on this phone and delete any part; lite mode for slow connections; microphone help.", es: "Mira todo lo guardado en este móvil y borra lo que quieras; modo ligero para conexiones lentas; ayuda con el micrófono.", href: "/my-data" },
      { en: "Official exams, and completion badges that say completed, never certified.", es: "Exámenes oficiales e insignias que dicen completado, nunca certificado.", href: "/exams" },
    ],
  },
  {
    date: { en: "28 Dec 2026", es: "28 dic 2026" },
    items: [
      {
        en: "Quiet mode in every lesson: on a crowded bus or train, no mic. Say it to yourself, hear the model, mark how it went.",
        es: "Modo silencio en cada lección: en un bus o tren lleno, sin micro. Dilo para ti, escucha el modelo y marca cómo te salió.",
      },
      {
        en: "Your level report now says, in one line, what stands between you and the next badge, and roughly how long it takes.",
        es: "Tu informe de nivel dice ahora, en una línea, qué te falta para la próxima insignia y cuánto tiempo, más o menos.",
        href: "/level",
      },
      {
        en: "Prices and big numbers in Spanish answers: «3 €», «1,50 €» and «1998» count when you say them in words.",
        es: "Precios y números grandes: «3 €», «1,50 €» y «1998» cuentan cuando los dices en palabras.",
        course: "es",
      },
    ],
  },
  {
    date: { en: "27 Dec 2026", es: "27 dic 2026" },
    items: [
      {
        en: "64 new Spanish activities: rescue packs, labs, boss rounds, everyday verbs and six new conversations.",
        es: "64 actividades nuevas de español: packs de rescate, laboratorios, retos finales, verbos de cada día y seis conversaciones nuevas.",
        hrefEs: "/spanish",
        course: "es",
      },
      {
        en: "A phrasebook: hundreds of everyday phrases, each with audio and a lesson to practise it.",
        es: "Un libro de frases: cientos de frases de cada día, cada una con audio y una lección para practicarla.",
        href: "/como-se-dice",
        hrefEs: "/how-to-say",
      },
      {
        en: "Your course goal and badges: 80% of a stage earns its badge, kept in your library for good.",
        es: "Tu meta del curso e insignias: el 80 % de una etapa te da su insignia, guardada para siempre en tu biblioteca.",
        href: "/map",
      },
      { en: "The weekly 60-second challenge, with a picture of your result to share.", es: "El reto semanal de 60 segundos, con una imagen de tu resultado para compartir.", href: "/sesenta" },
    ],
  },
  {
    date: { en: "26 Dec 2026", es: "26 dic 2026" },
    items: [
      {
        en: "Course map: five stages from A1 to C1, what you'll be able to do at each, and ticks for what you've done.",
        es: "Mapa del curso: cinco etapas de A1 a C1, lo que sabrás hacer en cada una y ✓ en lo que ya has hecho.",
        href: "/map",
      },
      {
        en: "Where should you start? A five-minute hear-and-say check that sets your path.",
        es: "¿Por dónde empiezas? Una prueba de cinco minutos, de oír y decir, que ajusta tu camino.",
        href: "/placement",
      },
      {
        en: "Pattern index: every pattern on the course, searchable, with where it's taught.",
        es: "Índice de frases: todas las frases modelo del curso, con buscador y dónde se enseñan.",
        href: "/patterns",
      },
      {
        en: "Your review: lines you missed, film phrases and radar replies come back on a widening schedule.",
        es: "Tu repaso: las frases que fallaste, las de los cortos y las del radar vuelven cada vez más espaciadas.",
        href: "/review",
      },
      { en: "Weekly check: “Can you now…?” — six lines and one goal, five minutes.", es: "Repaso semanal: «¿Ya sabes…?», seis frases y una meta, cinco minutos.", href: "/weekly" },
      {
        en: "Every Classroom explanation rebuilt: one question to ask yourself, one line at a time, and «now say one of your own» at the end.",
        es: "Todas las explicaciones de la clase, rehechas: una pregunta que hacerte, frase a frase, y al final «ahora di una tuya».",
        href: "/classroom",
      },
      {
        en: "Sound mix-ups: pero/perro and friends, with tips, an ear test and a say-it check.",
        es: "Sonidos que se confunden: ship/sheep y compañía, con trucos, prueba de oído y prueba de voz.",
        href: "/mixups",
      },
      {
        en: "Listening room: film lines at three speeds with gaps to fill, and Spanish accents from Spain to Argentina.",
        es: "Sala de escucha: frases de los cortos a tres velocidades, con huecos para rellenar.",
        href: "/listen",
      },
      { en: "Question or statement? Hear and say the rise at the end.", es: "¿Pregunta o afirmación? Oye y di la subida del final.", href: "/tune" },
      {
        en: "Shadow mode on films, podcasts and Read along: a pause after each line to say it back.",
        es: "Modo Repetir en cortos, pódcasts y Lee a la vez: una pausa tras cada frase para repetirla.",
        href: "/cine",
      },
      { en: "Advanced speaking: a one-minute intro from your teacher on every skill.", es: "Inglés avanzado: una introducción de un minuto de tu profesora en cada habilidad.", href: "/advanced" },
      { en: "A story chapter for every Classroom pair: 31 stories to listen to and repeat.", es: "Una historia para cada par de la clase: 31 historias para escuchar y repetir.", href: "/chapters" },
      { en: "Six new storybooks with Nina, Grandad and Pip.", es: "Seis cuentos nuevos con Nina, el abuelo y Pip.", href: "/cuentos" },
      {
        en: "Natural conversations (B1+): longer, faster talks that go off-script, answered in your own words.",
        es: "Conversaciones naturales (B1+): charlas más largas y rápidas que se salen del guion, y tú contestas con tus palabras.",
        href: "/natural",
      },
      {
        en: "Twelve films per course: six new B1–B2 films in four new places — an office, a station, a clinic and a shop.",
        es: "Doce cortos por curso: seis nuevos de nivel B1–B2 en cuatro sitios nuevos: una oficina, una estación, un centro de salud y una tienda.",
        href: "/cine",
      },
    ],
  },
  {
    date: { en: "21 Dec 2026", es: "21 dic 2026" },
    items: [
      {
        en: "Story chapters: short stories built on a Classroom pair, to listen to or shadow line by line.",
        es: "Historias para escuchar y repetir: relatos cortos sobre un par de la clase, frase a frase.",
        href: "/chapters",
      },
      {
        en: "Classroom: explain, then questions, then one check at a time, then a recap. A phase bar, a cold check, three speeds and step-by-step.",
        es: "La clase: explicación, preguntas, práctica de una en una y repaso. Con barra de fases, práctica de memoria, tres velocidades y paso a paso.",
        href: "/classroom",
      },
      { en: "Four new Classroom pairs per course.", es: "Cuatro pares nuevos en la clase de cada curso.", href: "/classroom" },
      {
        en: "Say it without the word: banned words flagged as you speak, hints, a guided mode and your tries.",
        es: "Dilo sin la palabra: aviso al decir una palabra prohibida, pistas, modo guiado y tus intentos.",
        href: "/blind",
      },
      { en: "Subtext radar: how to tell, two replies, and say them out loud.", es: "El radar del subtexto: cómo darte cuenta, dos respuestas y dilas en voz alta.", href: "/radar" },
    ],
  },
  {
    date: { en: "20 Dec 2026", es: "20 dic 2026" },
    items: [
      {
        en: "Storybooks to read with a child: «¿Dónde está Pip? / Where's Pip?», read together or read to me.",
        es: "Cuentos para leer con niños: «¿Dónde está Pip? / Where's Pip?», leed juntos o léemelo.",
        href: "/cuentos",
      },
      { en: "Short films: six per course, each in its own place, with new characters.", es: "Cortos: seis por curso, cada uno en un sitio distinto y con personajes nuevos.", href: "/cine" },
      { en: "Passport control: 19 Spanish trips and 13 English ones.", es: "Control de pasaportes: 19 viajes en español y 13 en inglés.", href: "/aeropuerto" },
      { en: "La Calle: 12 stops along a street you scroll.", es: "La calle: 12 paradas en una calle que recorres.", href: "/calle" },
      { en: "Podcasts: take a side, join in, be a host, the hot seat.", es: "Pódcasts: elige bando, participa, sé presentador y el reto.", href: "/podcasts" },
      { en: "Prices: every plan on one page. Nothing is on sale yet.", es: "Precios: todos los planes en una página. Todavía no se vende nada.", href: "/pricing" },
    ],
  },
  {
    date: { en: "16 Dec 2026", es: "16 dic 2026" },
    items: [
      { en: "The 12 full modules, with Ana and Diego's story.", es: "Los 12 módulos completos, con la historia de Ana y Diego." },
      { en: "Pocket mode, the thumb bar and «Save for the Tube».", es: "Modo bolsillo, barra para el pulgar y «Guardar para el metro»." },
      { en: "Your accent on six axes, stamps per lesson and a countdown to your trip.", es: "Tu acento en seis ejes, sellos por lección y cuenta atrás para tu viaje." },
      { en: "Backups with a password and a PIN lock.", es: "Copias de seguridad con contraseña y bloqueo con PIN." },
    ],
  },
];
