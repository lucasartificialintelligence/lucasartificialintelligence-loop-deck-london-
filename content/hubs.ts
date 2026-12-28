/**
 * Five hubs instead of one long menu (26 Dec, #28). Every activity sits in one hub, with a big picture and one line on
 * what it's for. `en` is shown on the Spanish course (English UI), `es` on the English course (Spanish UI).
 * `es`/`en` in an href pair: [Spanish course href, English course href]; null = not on that course.
 */
export type HubId = "learn" | "speak" | "listen" | "exams" | "progress";
export type HubItem = { icon: string; href: [string | null, string | null]; title: { en: string; es: string }; line: { en: string; es: string } };
const i = (icon: string, es: string | null, en: string | null, tEn: string, tEs: string, lEn: string, lEs: string): HubItem => ({ icon, href: [es, en], title: { en: tEn, es: tEs }, line: { en: lEn, es: lEs } });

export const HUBS: Record<HubId, { icon: string; title: { en: string; es: string }; lead: { en: string; es: string }; items: HubItem[] }> = {
  learn: {
    icon: "🏫",
    title: { en: "Learn", es: "Aprender" },
    lead: { en: "Where the patterns are taught: lessons, the Classroom, sounds and letters.", es: "Donde se enseñan las frases modelo: lecciones, la clase, los sonidos y las letras." },
    items: [
      i("📘", "/spanish", "/", "Lessons", "Lecciones", "The spoken course, step by step, from your first words.", "El curso hablado, paso a paso, desde tus primeras palabras."),
      i("👩‍🏫", "/classroom?c=es", "/classroom", "Classroom", "La clase", "A teacher explains one pair at a time, then you say it and check it.", "Una profesora explica un par cada vez; luego lo dices y lo compruebas."),
      i("🔤", "/sounds/es", "/sounds/en", "Sounds", "Sonidos", "Every sound of the language, slowly, with your mouth in the picture.", "Todos los sonidos del idioma, despacio, con la boca en el dibujo."),
      i("🅰️", "/alphabet/es", "/alphabet/en", "Alphabet", "Alfabeto", "Spell your name, your street and your email out loud.", "Deletrea tu nombre, tu calle y tu correo en voz alta."),
      i("🔎", "/patterns?c=es", "/patterns", "Pattern index", "Índice de frases", "Every pattern on the course, searchable, with where it's taught.", "Todas las frases modelo del curso, con buscador y dónde se enseñan."),
      i("🔁", "/terminaciones?c=es", "/terminaciones", "Word switch", "Cambia la palabra", "Turn the words you know into the other language: -tion → -ción.", "Convierte palabras que ya sabes: -ción → -tion."),
      i("🛟", "/frases?c=es", "/frases", "Clutch phrases", "Frases clave", "The few phrases that get you out of trouble.", "Las pocas frases que te sacan de un apuro."),
      i("🎯", null, "/practice", "Practice", "Práctica", "", "Todo lo que se practica, en un sitio."),
    ],
  },
  speak: {
    icon: "🗣️",
    title: { en: "Speak", es: "Hablar" },
    lead: { en: "Out loud, in real situations: streets, stations, conversations that go off-script.", es: "En voz alta y en situaciones reales: calles, estaciones, conversaciones que se salen del guion." },
    items: [
      i("💬", "/natural?c=es", "/natural", "Natural conversations", "Conversaciones naturales", "Longer, faster talks that go off-script. B1 and up.", "Charlas más largas y rápidas que se salen del guion. B1 en adelante."),
      i("🧭", "/outandabout?c=es", "/outandabout", "Out and about", "Por ahí", "One module: directions, the street and passport control, with a final challenge.", "Un módulo: indicaciones, la calle y el control de pasaportes, con un reto final."),
      i("👂", "/mixups?c=es", "/mixups", "Sound mix-ups", "Sonidos que se confunden", "pero/perro, ship/sheep: hear the difference, then say it.", "ship/sheep, pero/perro: oye la diferencia y dila."),
      i("❓", "/tune?c=es", "/tune", "Question or statement?", "¿Pregunta o afirmación?", "The rise at the end that turns words into a question.", "La subida del final que convierte una frase en pregunta."),
      i("🇪🇸", "/spanish/eslife1", null, "Life in Spain: renting, the doctor, a job, the town hall", "", "Four packs for the moments of a new life in Spain.", ""),
      i("🎬", "/escenas?c=es", "/escenas", "Scenes", "Escenas", "Role-plays: the café, the flat, the shop, the phone.", "Escenas: la cafetería, el piso, la tienda, el teléfono."),
      i("🎓", "/advanced?c=es", "/advanced", "Advanced speaking (C1–C2)", "Inglés avanzado (C1–C2)", "Hold the floor, disagree well, read between the lines.", "No pierdas el hilo, discrepa bien, lee entre líneas."),
    ],
  },
  listen: {
    icon: "🎧",
    title: { en: "Listen and read", es: "Escuchar y leer" },
    lead: { en: "Films, podcasts, stories and books: real language at real speed, then say it back.", es: "Cortos, pódcasts, historias y cuentos: idioma real a velocidad real, y luego lo repites." },
    items: [
      i("🎞️", "/cine?c=es", "/cine", "Short films", "Cortos", "Twelve drawn films, each in its own place, with questions.", "Doce cortos dibujados, cada uno en su sitio, con preguntas."),
      i("📖", "/how-to-say", "/como-se-dice", "Spanish phrasebook", "Frases en inglés", "Hundreds of everyday phrases, each with audio and a lesson to say it out loud.", "Cientos de frases del día a día, con audio y una lección para decirlas en voz alta."),
      i("🌍", "/regional?c=es", "/regional", "Same thing, other places", "Lo mismo, en otros sitios", "Spain says ordenador, Mexico computadora: the words you'll hear from elsewhere.", "Londres dice lift, Nueva York elevator: las palabras que oirás a gente de otros sitios."),
      i("🎙️", "/podcasts?c=es", "/podcasts", "Podcasts", "Pódcasts", "Two hosts talk; you take a side and join in.", "Dos presentadores hablan; tú eliges bando y participas."),
      i("🎧", "/listen?c=es", "/listen", "Listening room", "Sala de escucha", "Film lines at three speeds, with gaps to fill.", "Frases de los cortos a tres velocidades, con huecos."),
      i("📻", "/chapters?c=es", "/chapters", "Audio stories", "Historias en audio", "A short story for every Classroom pair, to listen to and repeat.", "Una historia para cada par de la clase, para escuchar y repetir."),
      i("📖", "/leer?c=es", "/leer", "Read along", "Lee a la vez", "Stories that light up word by word as they're read.", "Historias que se iluminan palabra a palabra."),
      i("📚", "/cuentos?c=es", "/cuentos", "Storybooks", "Cuentos", "Seven animated books to read with a child.", "Siete cuentos animados para leer con niños."),
      i("🎤", "/karaoke?c=es", "/karaoke", "Karaoke", "Karaoke", "Original songs to sing along to.", "Canciones originales para cantar."),
    ],
  },
  exams: {
    icon: "📝",
    title: { en: "Exams and tests", es: "Exámenes y pruebas" },
    lead: { en: "Practice in the shape of real tests. Estimates only: the real marks come from your examiner.", es: "Práctica con la forma de pruebas reales. Solo estimaciones: la nota de verdad la pone tu examinador." },
    items: [
      i("👩‍🏫", "/teach?c=es", "/teach", "For teachers", "Para profesores", "Board mode, printable sheets, lesson plans and scheme matching. No pupil data.", "Modo pizarra, fichas, planes de clase y cruce con tu programa. Sin datos de alumnos."),
      i("✂️", "/make?c=es", "/make", "Cut and make", "Recorta y monta", "Printable cubes, spinners, pull-tabs, dominoes and role cards for class. Free.", "Cubos, ruletas, tiras, dominós y tarjetas de rol para imprimir. Gratis."),
      i("📍", "/placement?c=es", "/placement", "Where should I start?", "¿Por dónde empiezo?", "Five minutes, hear and say, to set your path.", "Cinco minutos, oír y decir, para ajustar tu camino."),
      i("🏫", "/gcse", null, "GCSE Spanish speaking & listening", "", "Practice in the shape of the GCSE speaking and listening tests.", ""),
      i("🏛️", "/citizenship?c=es", "/citizenship", "Living in Spain for good (CCSE, A2)", "Vivir en el Reino Unido (Life in the UK, B1)", "Practice for nationality by residence.", "Práctica para la residencia permanente y la ciudadanía."),
      i("🗓️", "/revision?c=es", "/revision", "Revision timetable", "Plan de repaso", "A plan up to your test date.", "Un plan hasta el día de tu prueba."),
    ],
  },
  progress: {
    icon: "📈",
    title: { en: "Your progress", es: "Tu progreso" },
    lead: { en: "Where you are and what's next. Kept on this phone only.", es: "Dónde estás y qué sigue. Se guarda solo en este móvil." },
    items: [
      i("☀️", "/today?c=es", "/today", "Today", "Hoy", "Your 15-minute plan for today.", "Tu plan de 15 minutos para hoy."),
      i("🧗", "/start?learn=es", "/start?learn=en", "Your path", "Tu camino", "Your steps, in order, for your level and goal.", "Tus pasos, en orden, para tu nivel y tu meta."),
      i("🗺️", "/map?c=es", "/map", "Course map (A1–C1)", "Mapa del curso (A1–C1)", "What you can do, stage by stage.", "Lo que sabes hacer, etapa a etapa."),
      i("📋", "/level?c=es", "/level", "Your level report", "Tu informe de nivel", "Stage by stage: how much you've done, how well, and what the next level needs.", "Etapa por etapa: cuánto has hecho, qué tal y lo que pide el siguiente nivel."),
      i("📈", "/report?c=es", "/report", "Your month", "Tu mes", "What you said this month, what got better and what's next. Print it or save it.", "Lo que has dicho este mes, lo que ha mejorado y lo siguiente. Imprímelo o guárdalo."),
      i("📲", "/backup?c=es", "/backup", "New phone", "Móvil nuevo", "Move all your progress to another phone with one file. No account.", "Lleva todo tu progreso a otro móvil con un archivo. Sin cuenta."),
      i("🔁", "/review?c=es", "/review", "Your review", "Tu repaso", "Lines you missed, back at the right time.", "Las frases que fallaste, de vuelta en el momento justo."),
      i("🗓️", "/weekly?c=es", "/weekly", "Weekly check", "Repaso semanal", "Can you now…? Five minutes a week.", "¿Ya sabes…? Cinco minutos a la semana."),
      i("⭐", "/stars?c=es", "/stars", "My stars", "Mis estrellas", "Everything you've finished, as stars.", "Todo lo que has terminado, en estrellas."),
      i("🆕", "/novedades?c=es", "/novedades", "What's new", "Novedades", "What's been added, newest first.", "Lo último que se ha añadido."),
    ],
  },
};
export const HUB_ORDER: HubId[] = ["learn", "speak", "listen", "exams", "progress"];
