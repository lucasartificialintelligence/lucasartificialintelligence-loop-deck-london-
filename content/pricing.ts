/**
 * Prices (20 Dec, the owner: "create a pricing page on the website with all of this information"). The one place the
 * planned prices live, for /pricing (English course, page in Spanish) and /pricing?c=es (Spanish course, page in
 * English). Only what a buyer needs: what's free, what each plan costs and what it includes. Costs and margins stay in
 * the owner's pricing sheet, never here.
 *
 * Planned, not on sale: payments and paid services are off (PAID_SERVICES), and nothing here unlocks or charges
 * anything. When the owner switches on, the real prices come from Stripe on /unlock; keep these the same as Stripe's.
 */
export type Text = { en: string; es: string };
export type Course = "en" | "es";

export type Plan = {
  id: string;
  icon: string;
  name: Text;
  /** Pounds. null: priced later. */
  price: number | null;
  per: Text;
  who: Text;
  includes: Text[];
  /** Which course's page shows it; omitted: both. */
  course?: Course;
  /** Price is before VAT (schools). */
  exVat?: boolean;
  /** Highlighted as the pick of its group. */
  pick?: boolean;
  /** 27 Dec: the monthly plan's price, so a yearly plan can show what it saves. */
  monthly?: number;
  /** 27 Dec: a page of its own (the gift page), shown as a second button. */
  more?: { href: string; label: Text };
};

export type Group = { id: string; title: Text; intro: Text; plans: Plan[] };

const t = (en: string, es: string): Text => ({ en, es });

const YEAR = t("a year", "al año");
const MONTH = t("a month", "al mes");
const ONCE = t("once, for 12 months", "un pago, para 12 meses");
/** Plus, month by month (pounds). The yearly plan shows its saving against this. */
export const PLUS_MONTH = 4.99;
/** How many phones a family key covers (27 Dec). */
export const FAMILY_PHONES = 5;

/** What stays free, by course: the page shows the learner's own course. */
export const FREE: Record<Course, Text[]> = {
  en: [
    t("Every core lesson and street scene", "Todas las lecciones y las escenas de la calle"),
    t("Podcasts, karaoke and 6 short films, each in its own place", "Pódcasts, karaoke y 6 cortos, cada uno en un sitio distinto"),
    t("The classroom: 14 lessons with a teacher you can ask, and story chapters to listen to and repeat", "La clase: 14 lecciones con una profe a la que puedes preguntar, e historias para escuchar y repetir"),
    t("Directions, the London street (12 stops) and passport control (13 trips)", "Indicaciones, la calle de Londres (12 paradas) y el control de pasaportes (13 viajes)"),
    t("Storybooks to read with a child, in English with the Spanish a tap away", "Cuentos para leer con niños, en inglés con el español a un toque"),
    t("Role-plays, read-along stories and dictation", "Juegos de rol, lecturas y dictados"),
    t("Weekly tests, revision and your progress", "Tests semanales, repaso y tu progreso"),
    t("Stars and your achievements library", "Las estrellas y tu biblioteca de logros"),
    t("A taster of every exam practice", "Una muestra de cada práctica de examen"),
  ],
  es: [
    t("Every core lesson and street scene", "Todas las lecciones y las escenas de la calle"),
    t("Podcasts, karaoke and 6 short films, each in its own place", "Pódcasts, karaoke y 6 cortos, cada uno en un sitio distinto"),
    t("The classroom: 17 lessons with a teacher you can ask, and story chapters to listen to and repeat", "La clase: 17 lecciones con una profe a la que puedes preguntar, e historias para escuchar y repetir"),
    t("Directions, La Calle (12 stops) and passport control (19 trips)", "Indicaciones, La Calle (12 paradas) y el control de pasaportes (19 viajes)"),
    t("Storybooks to read with a child, in Spanish with the English a tap away", "Cuentos para leer con niños, en español con el inglés a un toque"),
    t("Role-plays, read-along stories and dictation", "Juegos de rol, lecturas y dictados"),
    t("Weekly tests, revision and your progress", "Tests semanales, repaso y tu progreso"),
    t("Stars and your achievements library", "Las estrellas y tu biblioteca de logros"),
    t("A taster of the GCSE and Spain exam practice", "Una muestra del GCSE y de los exámenes de España"),
  ],
};

export const GROUPS: Group[] = [
  {
    id: "learners",
    title: t("For learners", "Para quien aprende"),
    intro: t("More to learn, for adults (18+). Cancel any time.", "Más para aprender, para adultos (18+). Cancelas cuando quieras."),
    plans: [
      {
        id: "plus-year", icon: "⭐", name: t("Plus", "Plus"), price: 39, per: YEAR, pick: true, monthly: PLUS_MONTH,
        who: t("Learners who want more", "Para quien quiere más"),
        includes: [
          t("Everything free", "Todo lo gratis"),
          t(
            "The Advanced speaking module (C1–C2): 3 units, 11 skills. Hold the floor (Pass it on, the hot seat, Say it without the word…), disagree without falling out, and read between the lines (Subtext radar…)",
            "El módulo de inglés avanzado (C1–C2): 3 unidades, 11 habilidades. No pierdas el hilo (Cuéntaselo, el reto de 60 segundos, Dilo sin la palabra…), discrepa sin pelearte y lee entre líneas (el radar del subtexto…)",
          ),
          t("The UK life packs: arrival, housing, work, shops, the office, an emergency call", "Los packs de la vida en el Reino Unido: la llegada, la vivienda, el trabajo, las tiendas, la oficina, una llamada de emergencia"),
          t("60 London Mate replies a month, once it's switched on", "60 respuestas de London Mate al mes, cuando se active"),
          t("New packs as they land", "Los packs nuevos según salen"),
        ],
        course: "en",
      },
      {
        id: "plus-year", icon: "⭐", name: t("Plus", "Plus"), price: 39, per: YEAR, pick: true, monthly: PLUS_MONTH,
        who: t("Learners who want more", "Para quien quiere más"),
        includes: [
          t("Everything free", "Todo lo gratis"),
          t(
            "The Advanced speaking module (C1–C2): 3 units, 11 skills. Hold the floor (Pass it on, the hot seat, Say it without the word…), disagree without falling out, and read between the lines (Subtext radar…)",
            "El módulo de inglés avanzado (C1–C2): 3 unidades, 11 habilidades. No pierdas el hilo (Cuéntaselo, el reto de 60 segundos, Dilo sin la palabra…), discrepa sin pelearte y lee entre líneas (el radar del subtexto…)",
          ),
          t("New packs as they land", "Los packs nuevos según salen"),
        ],
        course: "es",
      },
      {
        id: "plus-month", icon: "🗓️", name: t("Plus, monthly", "Plus, mensual"), price: PLUS_MONTH, per: MONTH,
        who: t("Try Plus a month at a time", "Prueba Plus mes a mes"),
        includes: [t("Everything in Plus", "Todo lo de Plus")],
      },
      {
        id: "bundle", icon: "🎁", name: t("Complete", "Completo"), price: 59, per: YEAR,
        who: t("Plus and the exam practice together", "Plus y la práctica de exámenes juntos"),
        includes: [t("Everything in Plus", "Todo lo de Plus"), t("Every exam pass for your course", "Todos los pases de examen de tu curso")],
      },
    ],
  },
  {
    id: "gifts",
    title: t("Families and gifts", "Familias y regalos"),
    intro: t(
      "One key for the whole household, or a year of Plus wrapped up for someone else. Keys are for adults (18+); a family key can be shared with anyone at home.",
      "Una clave para toda la casa, o un año de Plus para regalar. Las claves son para adultos (18+); la clave familiar se comparte con quien viva en casa.",
    ),
    plans: [
      {
        id: "family-year", icon: "🏠", name: t("Family", "Familia"), price: 69, per: YEAR, pick: true,
        who: t(`Plus on up to ${FAMILY_PHONES} phones in one home`, `Plus en hasta ${FAMILY_PHONES} móviles de la misma casa`),
        includes: [
          t("Everything in Plus, on every phone", "Todo lo de Plus, en cada móvil"),
          t("Each phone keeps its own progress: nobody sees anyone else's", "Cada móvil guarda su propio progreso: nadie ve el de los demás"),
          t("Both courses: learn English or Spanish, whoever wants which", "Los dos cursos: inglés o español, cada uno el que quiera"),
        ],
      },
      {
        id: "gift-year", icon: "🎁", name: t("Gift a year of Plus", "Regala un año de Plus"), price: 39, per: t("once", "un pago"),
        who: t("For a friend, a partner, a colleague", "Para un amigo, tu pareja, un compañero"),
        includes: [
          t("A gift card to print or send, with the key on it", "Una tarjeta para imprimir o enviar, con la clave"),
          t("They type the key on their phone: no account, no email", "Escriben la clave en su móvil: sin cuenta, sin correo"),
          t("The key waits until they're ready to start", "La clave espera hasta que quieran empezar"),
        ],
        more: { href: "/gift", label: t("See the gift card", "Ver la tarjeta") },
      },
    ],
  },
  {
    id: "exams",
    title: t("Exam practice", "Práctica de exámenes"),
    intro: t(
      "Pay once for the time up to your test. Independent practice: every question is our own.",
      "Pagas una vez para el tiempo hasta tu examen. Práctica independiente: todas las preguntas son nuestras.",
    ),
    plans: [
      {
        id: "uk-pass", icon: "🇬🇧", name: t("UK settlement pass", "Pase Reino Unido"), price: 19.99, per: ONCE, course: "en", pick: true,
        who: t("Moving to the UK for good", "Para quedarte en el Reino Unido"),
        includes: [
          t("Every Life in the UK practice question", "Todas las preguntas de práctica de «Life in the UK»"),
          t("Timed practice tests", "Tests de práctica con tiempo"),
          t("B1 speaking and listening practice", "Práctica de inglés B1 para hablar y escuchar"),
          t("A revision timetable up to your test", "Un plan de repaso hasta tu examen"),
        ],
      },
      {
        id: "spain-pass", icon: "🇪🇸", name: t("Spain nationality pass", "Pase España"), price: 29.99, per: ONCE, course: "es", pick: true,
        who: t("Applying for Spanish nationality", "Para la nacionalidad española"),
        includes: [
          t("Every CCSE practice question", "Todas las preguntas de práctica del CCSE"),
          t("Timed practice tests", "Tests de práctica con tiempo"),
          t("Spanish A2 speaking practice, DELE A2 style", "Práctica oral de español A2, al estilo del DELE A2"),
          t("A revision timetable up to your test", "Un plan de repaso hasta tu examen"),
        ],
      },
      {
        id: "gcse-pass", icon: "🎓", name: t("GCSE Spanish year pass", "Pase GCSE de español"), price: 19.99, per: ONCE, course: "es",
        who: t("Bought by a parent for a teenager", "Lo compra un padre o una madre para su hijo"),
        includes: [
          t("The full GCSE Spanish speaking and listening practice", "Toda la práctica oral y de comprensión del GCSE de español"),
          t("A report of what to practise next", "Un informe de qué practicar después"),
          t("Helping at home, for parents who don't speak Spanish", "Ayuda en casa, para padres que no hablan español"),
          t("No AI, and Loop Deck keeps no recordings of what your child says", "Sin IA, y Loop Deck no guarda grabaciones de lo que dice"),
        ],
      },
    ],
  },
  {
    id: "credits",
    title: t("AI credits", "Créditos de IA"),
    intro: t(
      "London Mate is a conversation with an AI Londoner. Each reply uses one credit, and you only pay for what you buy: no surprise bills.",
      "London Mate es una conversación con un londinense de IA. Cada respuesta gasta un crédito, y solo pagas lo que compras: sin sorpresas.",
    ),
    plans: [
      {
        id: "credits-150", icon: "💬", name: t("150 credits", "150 créditos"), price: 4.99, per: t("once", "un pago"), course: "en",
        who: t("About 18 full conversations", "Unas 18 conversaciones completas"),
        includes: [t("A credit comes back if a reply fails", "Si una respuesta falla, recuperas el crédito"), t("They don't run out at the end of the month", "No caducan a final de mes")],
      },
      {
        id: "credits-400", icon: "💬", name: t("400 credits", "400 créditos"), price: 9.99, per: t("once", "un pago"), course: "en", pick: true,
        who: t("Better value for regular talkers", "Mejor precio si hablas a menudo"),
        includes: [t("A credit comes back if a reply fails", "Si una respuesta falla, recuperas el crédito"), t("They don't run out at the end of the month", "No caducan a final de mes")],
      },
    ],
  },
  {
    id: "teachers",
    title: t("Tutors and schools", "Profesores y colegios"),
    intro: t(
      "Pupils join with a numbered seat code: no names, no accounts, no AI and no recordings. A free pilot term is open to a few schools (see Schools).",
      "Los alumnos entran con un código numerado: sin nombres, sin cuentas, sin IA y sin grabaciones. Hay un trimestre piloto gratis para unos pocos colegios (ver Colegios).",
    ),
    plans: [
      {
        id: "tutor", icon: "🧑‍🏫", name: t("Tutor plan", "Plan de profesor"), price: 59, per: YEAR,
        who: t("Private tutors and small classes (18+)", "Profesores particulares y grupos pequeños (18+)"),
        includes: [
          t("Lesson plans, prep, worksheets and results decks", "Planes de clase, preparación, fichas y resultados"),
          t("One class of 25 seat codes", "Un grupo de 25 códigos de alumno"),
          t("Extra classes of 25 for £29 a year", "Grupos extra de 25 por 29 £ al año"),
        ],
      },
      {
        id: "school-s", icon: "🏫", name: t("Small school", "Colegio pequeño"), price: 295, per: YEAR, exVat: true,
        who: t("Up to 300 pupils", "Hasta 300 alumnos"),
        includes: [
          t("Unlimited teachers and pupils", "Profesores y alumnos ilimitados"),
          t("Teacher mode: school-safe content only", "Modo profesor: solo contenido apto para el colegio"),
          t("Classroom lessons, short films and story chapters to show on the board", "Lecciones de la clase, cortos e historias para proyectar en la pizarra"),
          t("Paid by invoice", "Se paga por factura"),
        ],
      },
      {
        id: "school-m", icon: "🏫", name: t("Medium school", "Colegio mediano"), price: 495, per: YEAR, exVat: true, pick: true,
        who: t("301 to 900 pupils", "De 301 a 900 alumnos"),
        includes: [t("Everything in a small school", "Todo lo del colegio pequeño"), t("GCSE Spanish practice for every class", "Práctica del GCSE de español para todas las clases")],
      },
      {
        id: "school-l", icon: "🏫", name: t("Large school", "Colegio grande"), price: 795, per: YEAR, exVat: true,
        who: t("Over 900 pupils", "Más de 900 alumnos"),
        includes: [t("Everything in a medium school", "Todo lo del colegio mediano"), t("Groups of schools: 15% off each school", "Grupos de colegios: un 15 % menos por colegio")],
      },
    ],
  },
];

/** The plans a course's page shows, group by group (empty groups dropped). */
export function plansFor(course: Course): Group[] {
  return GROUPS.map((g) => ({ ...g, plans: g.plans.filter((p) => !p.course || p.course === course) })).filter((g) => g.plans.length);
}

export function money(p: number | null, lang: "en" | "es"): string {
  if (p === null) return lang === "es" ? "Precio próximamente" : "Price to come";
  const n = Number.isInteger(p) ? String(p) : p.toFixed(2);
  return lang === "es" ? `${n.replace(".", ",")} £` : `£${n}`;
}

/** "£3.25 a month · 35% less than monthly" for a yearly plan with a monthly price; null otherwise. */
export function yearSaving(p: Plan, lang: "en" | "es"): string | null {
  if (!p.monthly || !p.price || p.per.en !== "a year") return null;
  const perMonth = p.price / 12;
  const pct = Math.round((1 - p.price / (p.monthly * 12)) * 100);
  if (pct <= 0) return null;
  const m = money(Math.round(perMonth * 100) / 100, lang);
  return lang === "es" ? `${m} al mes · un ${pct} % menos que pagando mes a mes` : `${m} a month · ${pct}% less than paying monthly`;
}
