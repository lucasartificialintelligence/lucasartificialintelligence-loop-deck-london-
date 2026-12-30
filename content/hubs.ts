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
      i("🧭", "/tracks?c=es", "/tracks", "Tracks for your goal", "Caminos según tu objetivo", "A holiday, moving, a job or study: a path built for it.", "Vacaciones, mudarte, un trabajo o estudiar: un camino hecho para eso."),
      i("🧭", "/culture?c=es", "/culture", "Culture in a minute", "Cultura en un minuto", "Small habits that help you fit in, each with a line to say.", "Costumbres pequeñas para encajar, cada una con una frase."),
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
      i("🔀", "/branch?c=es", "/branch", "Choose-your-path conversations", "Conversaciones con caminos", "You choose what to say, and the conversation goes your way.", "Tú eliges qué decir, y la conversación sigue tu camino."),
      i("⚔️", "/boss?c=es", "/boss", "Boss levels", "Niveles finales", "Ten mixed lines from a whole stage, against the clock.", "Diez frases mezcladas de toda una etapa, contra reloj."),
      i("🥁", "/chants?c=es", "/chants", "Chants to a beat", "Ritmos para repetir", "Original call-and-response chants: say it back on the beat.", "Ritmos originales: repítelo al compás."),
      i("🚫", "/taboo?c=es", "/taboo", "Say it without the word", "Dilo sin la palabra", "A group game for the table or the board.", "Un juego de grupo para la mesa o la pizarra."),
      i("🌍", "/real-life?c=es", "/real-life", "Real life", "La vida real", "Problems to sort out, work, moving abroad: short spoken scenes.", "Problemas que resolver, el trabajo, mudarse: escenas habladas cortas."),
      i("🌞", "/day?c=es", "/day", "A day in the city", "Un día en la ciudad", "Eight scenes from breakfast to the evening, one after the other.", "Ocho escenas del desayuno a la noche, una detrás de otra."),
      i("🏋️", "/gym?c=es", "/gym", "Speaking gym", "Gimnasio para hablar", "Shadowing, three ways to say it, number sprints.", "Sombra, tres formas de decirlo, sprints de números."),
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
      i("📻", "/series?c=es", "/series", "The flat: an audio series", "El piso: una serie de audio", "Six short episodes, then your turn to speak.", "Seis episodios cortos y luego te toca hablar."),
      i("🔊", "/voices?c=es", "/voices", "Voice check", "Prueba de voces", "Hear every voice on your phone and pick the most natural.", "Escucha cada voz del móvil y elige la más natural."),
      i("☕", "/gym/noise?c=es", "/gym/noise", "Real speech, real noise", "Habla real, ruido real", "Hear it in a busy café, a street or a station.", "Escúchalo en una cafetería, la calle o una estación."),
      i("🔍", "/gym/spot?c=es", "/gym/spot", "Spot the difference", "Encuentra la diferencia", "Two versions of a story: say what changed.", "Dos versiones de una historia: di qué cambió."),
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
      i("📅", "/my-week?c=es", "/my-week", "My week", "Mi semana", "Plan a little each day; print it for the fridge.", "Planea un poco cada día; imprímelo para la nevera."),
      i("🌡️", "/slips?c=es", "/slips", "Your slip map", "Tu mapa de tropiezos", "Which habits trip you up most, from your answers.", "Qué hábitos te hacen tropezar más, según tus respuestas."),
      i("👪", "/family?c=es", "/family", "Family profiles", "Perfiles de la familia", "Up to four people on one phone, chosen by picture.", "Hasta cuatro personas en un móvil, elegidas por dibujo."),
      i("👵", "/together?c=es", "/together", "Learning together", "Aprender juntos", "Ideas for two generations practising at home.", "Ideas para practicar en casa entre dos generaciones."),
      i("⭐", "/my-phrases?c=es", "/my-phrases", "My phrases", "Mis frases", "Save the lines you want for your own life.", "Guarda las frases que quieres para tu vida."),
      i("🌱", "/comeback?c=es", "/comeback", "Comeback warm-up", "Calentamiento para volver", "Back after a break? Five minutes, starting with old wins.", "¿Vuelves tras un descanso? Cinco minutos, empezando por lo que ya sabías."),
      i("🎉", "/events?c=es", "/events", "Seasonal challenges", "Retos de temporada", "60 seconds with the season's phrases.", "60 segundos con las frases de la temporada."),
      i("🏅", "/certificate?c=es", "/certificate", "Certificates", "Certificados", "One for every stage badge. Not an official qualification.", "Uno por cada insignia de etapa. No es un título oficial."),
      i("⬇️", "/offline?c=es", "/offline", "Offline", "Sin conexión", "Save the whole course on your phone.", "Guarda todo el curso en el móvil."),
      i("♿", "/accessibility?c=es", "/accessibility", "Accessibility", "Accesibilidad", "Easy-read text, bigger buttons, calm motion, more contrast.", "Lectura fácil, botones grandes, sin movimiento, más contraste."),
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
