/**
 * The course map (26 Dec, improvement #1: "no one document says what a learner can do after each stage"). Five stages
 * per course, A1 to C1, each a handful of can-do goals in plain words, and under each goal the activities that teach it.
 * Every activity in the menu hangs off at least one goal (tests/course-map.test.ts). Ticks come from what you've done
 * on this phone (lib/lab-progress and lib/seen), never from a server.
 *
 * Labels: `en` is shown on the Spanish course (English UI), `es` on the English course (Spanish UI).
 */
export type Two = { en: string; es: string };
export type CanDo = { id: string; goal: Two; links: { href: string; label: Two }[] };
export type Stage = { id: string; cefr: string; title: Two; blurb: Two; cando: CanDo[]; proof?: Two };

const t = (en: string, es: string): Two => ({ en, es });
const L = (href: string, en: string, es: string) => ({ href, label: t(en, es) });

/** The Spanish course: learning Spanish, labels in English (en) — `es` labels kept for symmetry. */
const ES: Stage[] = [
  {
    id: "a1",
    cefr: "A1",
    title: t("First words", "Primeras palabras"),
    blurb: t("The sounds, the letters and your first conversation.", "Los sonidos, las letras y tu primera conversación."),
    cando: [
      { id: "sounds", goal: t("Say every Spanish sound and spell your name", "Decir todos los sonidos del español y deletrear tu nombre"), links: [L("/sounds/es/1", "Vowels and rhythm", "Vocales y ritmo"), L("/sounds/es/3", "Tricky consonants", "Consonantes difíciles"), L("/alphabet/es/1", "The alphabet", "El alfabeto"), L("/classroom/es_sonidos", "R, rr, h and j", "R, rr, h y j")] },
      { id: "have", goal: t("Say what you want, need and have", "Decir lo que quieres, necesitas y tienes"), links: [L("/spanish/esf4", "Want, need and have", "Querer, necesitar y tener"), L("/spanish/esf5", "Being and going", "Ser, estar e ir"), L("/classroom/es_tener_hacer", "Tengo 30 años, hace frío", "Tengo 30 años, hace frío")] },
      { id: "first", goal: t("Have a short first conversation", "Tener una primera conversación corta"), links: [L("/spanish/es01", "Your first conversation", "Tu primera conversación"), L("/spanish/esf7", "Replies and repair phrases", "Respuestas y frases de rescate"), L("/classroom/es_ser_vs_estar_basics", "Soy or estoy?", "¿Soy o estoy?")] },
      { id: "cafe", goal: t("Order in a café and ask for the bill", "Pedir en una cafetería y pedir la cuenta"), links: [L("/classroom/es_pedir", "¿Me pone un café?", "¿Me pone un café?"), L("/cine/es_cine_002_cafe", "Film: Un café, por favor", "Corto: Un café, por favor"), L("/cuentos/donde_esta_pip?c=es", "Storybook: ¿Dónde está Pip?", "Cuento: ¿Dónde está Pip?")] },
    ],
  },
  {
    id: "a2",
    cefr: "A2",
    title: t("Everyday life", "La vida diaria"),
    blurb: t("Getting about, what you like, travel and the doctor's.", "Moverte, lo que te gusta, viajar y el médico."),
    cando: [
      { id: "where", goal: t("Ask where things are and follow directions", "Preguntar dónde están las cosas y seguir indicaciones"), links: [L("/classroom/es_hay_esta", "Hay or está?", "¿Hay o está?"), L("/direcciones?c=es", "Directions", "Indicaciones"), L("/cine/es_cine_001_perdido", "Film: Perdido en la ciudad", "Corto: Perdido en la ciudad"), L("/classroom/es_saber_conocer", "Sé or conozco?", "¿Sé o conozco?")] },
      { id: "likes", goal: t("Talk about what you like and how much", "Hablar de lo que te gusta y cuánto"), links: [L("/classroom/es_me_gusta", "Me gusta or me gustan?", "¿Me gusta o me gustan?"), L("/classroom/es_muy_mucho", "Muy or mucho?", "¿Muy o mucho?"), L("/spanish/esh19", "How to give an opinion", "Cómo dar tu opinión")] },
      { id: "travel", goal: t("Get through passport control and out into town", "Pasar el control de pasaportes y salir a la ciudad"), links: [L("/aeropuerto?c=es", "Passport control", "Control de pasaportes"), L("/calle?c=es", "La Calle", "La calle"), L("/cine/es_cine_003_foto", "Film: ¿Me hace una foto?", "Corto: ¿Me hace una foto?")] },
      { id: "doctor", goal: t("Say what hurts and for how long", "Decir qué te duele y desde cuándo"), links: [L("/classroom/es_medico", "Me duele la cabeza", "Me duele la cabeza"), L("/classroom/es_pedir_preguntar", "Pedir or preguntar?", "¿Pedir o preguntar?"), L("/classroom/es_estar_estados_resultados", "Estoy cansado, está roto", "Estoy cansado, está roto"), L("/cine/es_cine_006_mercado", "Film: En el mercado", "Corto: En el mercado"), L("/cine/es_cine_009_centro_salud", "Film: En el centro de salud", "Corto: En el centro de salud"), L("/spanish/eslife2", "Life in Spain: the health centre", "Vida en España: el centro de salud")] },
    ],
  },
  {
    id: "b1",
    cefr: "B1",
    title: t("On your own", "Por tu cuenta"),
    blurb: t("Stories, plans, problems and real listening.", "Historias, planes, problemas y escucha de verdad."),
    cando: [
      { id: "past", goal: t("Tell a story about something that happened", "Contar una historia de algo que pasó"), links: [L("/classroom/es_fui_iba", "Fui or iba?", "¿Fui o iba?"), L("/classroom/es_estaba_estuvo", "Estaba or estuvo?", "¿Estaba o estuvo?"), L("/chapters/es_cap_estaba_estuvo", "Audio story: Un sábado raro", "Historia: Un sábado raro"), L("/classroom/es_fue_ir_o_ser", "Fue: went or was?", "Fue: ¿ir o ser?"), L("/spanish/esh45", "A story with a hook", "Una historia con gancho")] },
      { id: "plans", goal: t("Make plans and change them politely", "Quedar y cambiar los planes con educación"), links: [L("/cine/es_cine_004_planes", "Film: ¿Quedamos el sábado?", "Corto: ¿Quedamos el sábado?"), L("/cine/es_cine_007_reunion", "Film: La fecha de entrega", "Corto: La fecha de entrega"), L("/spanish/esh26", "Stories and changing plans", "Historias y planes que cambian"), L("/classroom/es_tu_usted", "Dime or dígame?", "¿Dime o dígame?"), L("/classroom/es_por_para", "Por or para?", "¿Por o para?")] },
      { id: "problems", goal: t("Sort out a problem without losing your cool", "Resolver un problema sin perder la calma"), links: [L("/spanish/esh35", "Mix-ups and polite pushback", "Errores y quejas, con educación"), L("/spanish/esh41", "Real-life problems", "Problemas de verdad"), L("/cine/es_cine_005_movil", "Film: El móvil perdido", "Corto: El móvil perdido"), L("/cine/es_cine_008_tren", "Film: El tren cancelado", "Corto: El tren cancelado"), L("/cine/es_cine_010_devolucion", "Film: El móvil que no carga", "Corto: El móvil que no carga"), L("/spanish/eslife1", "Life in Spain: renting a flat", "Vida en España: alquilar un piso"), L("/spanish/eslife4", "Life in Spain: the town hall", "Vida en España: el ayuntamiento")] },
      { id: "listen", goal: t("Follow a podcast and join in", "Seguir un pódcast y participar"), links: [L("/podcasts?c=es", "Podcasts", "Pódcasts"), L("/spanish/esh43", "Keep the chat going", "Que no muera la charla"), L("/leer?c=es", "Read along", "Lee a la vez")] },
    ],
  },
  {
    id: "b2",
    cefr: "B2",
    title: t("Hold your own", "Defiéndete"),
    blurb: t("Keep the floor, argue your case, never get stuck.", "No pierdas el hilo, defiende tu idea, que nada te frene."),
    cando: [
      { id: "floor", goal: t("Keep talking for a minute and hold the floor", "Hablar un minuto seguido y no soltar la palabra"), links: [L("/spanish/esh34", "Buy thinking time", "Gana tiempo para pensar"), L("/hotseat?c=es", "60-second hot seat", "Reto de 60 segundos"), L("/interrupt?c=es", "Hold your turn", "No sueltes la palabra"), L("/spanish/eslife3", "Life in Spain: a job interview", "Vida en España: una entrevista de trabajo")] },
      { id: "argue", goal: t("Give an opinion and argue your case", "Dar tu opinión y defenderla"), links: [L("/spanish/esh44", "Making your case", "Defiende tu caso"), L("/spanish/esa4", "Arguing your point", "Defender tu opinión"), L("/pivot?c=es", "Concede and turn", "Concede y gira"), L("/cine/es_cine_011_piso", "Film: ¿A quién le toca?", "Corto: ¿A quién le toca?"), L("/cine/es_cine_012_mudanza", "Film: ¿Ciudad o costa?", "Corto: ¿Ciudad o costa?")] },
      { id: "around", goal: t("Get round a word you don't know", "Rodear una palabra que no te sale"), links: [L("/spanish/esh39", "When the word won't come", "Cuando no te sale la palabra"), L("/blind?c=es", "Say it without the word", "Dilo sin la palabra"), L("/repair?c=es", "Repair clinic", "Taller de arreglos"), L("/classroom/es_falsos_amigos", "False friends", "Falsos amigos")] },
      { id: "fast", goal: t("Cope with fast, real speech", "Entender el habla rápida y real"), links: [L("/spanish/esrs", "Fast speech", "Habla rápida"), L("/roleplay/gauntlet-es", "The gauntlet", "El reto"), L("/dialects?c=es", "Dialect room", "La sala de acentos")] },
    ],
  },
  {
    id: "c1",
    cefr: "C1",
    title: t("Fine shades", "Los matices"),
    blurb: t("Tone, subtext, and passing on what others said.", "El tono, lo que no se dice y contar lo que dijeron otros."),
    cando: [
      { id: "tone", goal: t("Say the same thing warmer or firmer", "Decir lo mismo más cálido o más firme"), links: [L("/spanish/esa1", "Same thing, three ways", "Lo mismo, de tres maneras"), L("/tone?c=es", "Tone dial", "El dial del tono")] },
      { id: "no", goal: t("Say no without saying no, and hear it when others do", "Decir que no sin decir no, y oírlo en los demás"), links: [L("/spanish/esa2", "Saying no without saying no", "Decir que no sin decir no"), L("/radar?c=es", "Subtext radar", "El radar del subtexto"), L("/spanish/esh40", "Reading the room", "Lee entre líneas")] },
      { id: "relay", goal: t("Pass on what others said and weigh it up", "Contar lo que dijeron otros y valorarlo"), links: [L("/briefing?c=es", "Pass it on", "Cuéntaselo"), L("/audit?c=es", "Claim audit", "Auditoría de versiones"), L("/ladder?c=es", "Devil's advocate ladder", "Escalera del abogado del diablo")] },
      { id: "module", goal: t("Finish the Advanced speaking module", "Terminar el módulo avanzado"), links: [L("/advanced?c=es", "Advanced speaking", "Español avanzado"), L("/roleplay/dinner-es", "End-of-level dinner", "La cena de final de nivel")] },
    ],
  },
];

/** The English course: learning English, labels in Spanish (es). */
const EN: Stage[] = [
  {
    id: "a1",
    cefr: "A1",
    title: t("First words", "Primeras palabras"),
    blurb: t("The sounds, the letters and your first conversation.", "Los sonidos, las letras y tu primera conversación."),
    cando: [
      { id: "sounds", goal: t("Say every English sound and spell your name", "Decir todos los sonidos del inglés y deletrear tu nombre"), links: [L("/sounds/en/1", "Vowels and rhythm", "Vocales y ritmo"), L("/sounds/en/3", "Tricky consonants", "Consonantes difíciles"), L("/alphabet/en/1", "The alphabet", "El alfabeto"), L("/classroom/en_sounds", "Th, -ed and silent letters", "Th, -ed y letras que no suenan")] },
      { id: "have", goal: t("Say what you want, need and have", "Decir lo que quieres, necesitas y tienes"), links: [L("/lesson/enf4", "Want, need and have", "Querer, necesitar y tener"), L("/lesson/enf5", "Being and going", "Ser, estar e ir"), L("/classroom/en_be_hungry_not_have", "I'm hungry, not I have hunger", "«I'm hungry», no «I have hunger»")] },
      { id: "first", goal: t("Have a short first conversation", "Tener una primera conversación corta"), links: [L("/lesson/l01", "Module 1: your first conversation", "Módulo 1: tu primera conversación"), L("/lesson/enf7", "Replies and repair phrases", "Respuestas y frases de rescate"), L("/classroom/en_make_or_do", "Make or do?", "¿Make o do?")] },
      { id: "cafe", goal: t("Order in a café and ask for the bill", "Pedir en una cafetería y pedir la cuenta"), links: [L("/classroom/en_polite", "Could I have…?", "«Could I have…?»"), L("/cine/en_cine_002_cafe", "Film: A coffee, please", "Corto: A coffee, please"), L("/cuentos/donde_esta_pip", "Storybook: Where's Pip?", "Cuento: Where's Pip?")] },
    ],
  },
  {
    id: "a2",
    cefr: "A2",
    title: t("Everyday life", "La vida diaria"),
    blurb: t("Getting about, what you like, travel and the doctor's.", "Moverte, lo que te gusta, viajar y el médico."),
    cando: [
      { id: "where", goal: t("Ask where things are and follow directions", "Preguntar dónde están las cosas y seguir indicaciones"), links: [L("/classroom/en_there_is_its", "There is, it's cold", "Hay = there is, hace frío = it's cold"), L("/direcciones", "Directions", "Indicaciones"), L("/cine/en_cine_001_lost", "Film: Lost in London", "Corto: Lost in London")] },
      { id: "likes", goal: t("Talk about what you like and how much", "Hablar de lo que te gusta y cuánto"), links: [L("/classroom/en_very_a_lot", "Very or a lot?", "¿Very o a lot?"), L("/classroom/en_bored_boring", "Bored or boring?", "¿Bored o boring?"), L("/lesson/enh20", "How to give an opinion", "Cómo dar tu opinión")] },
      { id: "travel", goal: t("Get through passport control and out into town", "Pasar el control de pasaportes y salir a la ciudad"), links: [L("/aeropuerto", "Passport control", "Control de pasaportes"), L("/calle", "The High Street", "La calle"), L("/cine/en_cine_003_photo", "Film: Could you take a photo?", "Corto: Could you take a photo?")] },
      { id: "doctor", goal: t("Say what hurts and for how long", "Decir qué te duele y desde cuándo"), links: [L("/classroom/en_doctor", "I've got a headache", "«I've got a headache»"), L("/classroom/en_for_since", "For or since?", "¿For o since?"), L("/classroom/en_ask_ask_for", "Ask or ask for?", "¿Ask o ask for?"), L("/cine/en_cine_006_market", "Film: At the market", "Corto: At the market"), L("/cine/en_cine_009_clinic", "Film: At the walk-in clinic", "Corto: At the walk-in clinic")] },
    ],
  },
  {
    id: "b1",
    cefr: "B1",
    title: t("On your own", "Por tu cuenta"),
    blurb: t("Stories, plans, problems and real listening.", "Historias, planes, problemas y escucha de verdad."),
    cando: [
      { id: "past", goal: t("Tell a story about something that happened", "Contar una historia de algo que pasó"), links: [L("/classroom/en_went_was_going", "I went or I was going?", "¿I went o I was going?"), L("/classroom/en_been_went", "I've been or I went?", "¿I've been o I went?"), L("/chapters/en_cap_been_went", "Audio story: Eight months in London", "Historia: Eight months in London"), L("/lesson/enh51", "A story with a hook", "Una historia con gancho")] },
      { id: "plans", goal: t("Make plans and change them politely", "Quedar y cambiar los planes con educación"), links: [L("/cine/en_cine_004_plans", "Film: Are you free on Saturday?", "Corto: Are you free on Saturday?"), L("/cine/en_cine_007_deadline", "Film: The deadline", "Corto: The deadline"), L("/lesson/enh43", "When plans change", "Cuando cambian los planes"), L("/classroom/en_say_or_tell", "Say or tell?", "¿Say o tell?")] },
      { id: "problems", goal: t("Sort out a problem without losing your cool", "Resolver un problema sin perder la calma"), links: [L("/lesson/enh41", "Fix a mix-up politely", "Arregla un error con educación"), L("/lesson/enh47", "Real-life problems", "Problemas de verdad"), L("/cine/en_cine_005_phone", "Film: The lost phone", "Corto: The lost phone"), L("/cine/en_cine_008_train", "Film: The cancelled train", "Corto: The cancelled train"), L("/cine/en_cine_010_refund", "Film: The phone that won't charge", "Corto: The phone that won't charge")] },
      { id: "listen", goal: t("Follow a podcast and join in", "Seguir un pódcast y participar"), links: [L("/podcasts", "Podcasts", "Pódcasts"), L("/lesson/enh49", "Keep the chat going", "Que no muera la charla"), L("/leer", "Read along", "Lee a la vez")] },
    ],
  },
  {
    id: "b2",
    cefr: "B2",
    title: t("Hold your own", "Defiéndete"),
    blurb: t("Keep the floor, argue your case, never get stuck.", "No pierdas el hilo, defiende tu idea, que nada te frene."),
    cando: [
      { id: "floor", goal: t("Keep talking for a minute and hold the floor", "Hablar un minuto seguido y no soltar la palabra"), links: [L("/lesson/enh40", "Buy thinking time", "Gana tiempo para pensar"), L("/hotseat", "60-second hot seat", "Reto de 60 segundos"), L("/interrupt", "Hold your turn", "No sueltes la palabra")] },
      { id: "argue", goal: t("Give an opinion and argue your case", "Dar tu opinión y defenderla"), links: [L("/lesson/enh50", "Make your case", "Defiende tu caso"), L("/lesson/ena4", "Arguing your point", "Defender tu opinión"), L("/pivot", "Concede and turn", "Concede y gira"), L("/cine/en_cine_011_chores", "Film: Whose turn is it?", "Corto: Whose turn is it?"), L("/cine/en_cine_012_move", "Film: City or coast?", "Corto: City or coast?")] },
      { id: "around", goal: t("Get round a word you don't know", "Rodear una palabra que no te sale"), links: [L("/lesson/enh45", "When the word won't come", "Cuando no te sale la palabra"), L("/blind", "Say it without the word", "Dilo sin la palabra"), L("/repair", "Repair clinic", "Taller de arreglos"), L("/classroom/en_false_friends", "False friends", "Falsos amigos")] },
      { id: "fast", goal: t("Cope with fast, real speech", "Entender el habla rápida y real"), links: [L("/lesson/lab-mle", "Fast London English", "Inglés rápido"), L("/roleplay/gauntlet-en", "The gauntlet", "El reto"), L("/dialects", "Dialect room", "La sala de acentos")] },
    ],
  },
  {
    id: "c1",
    cefr: "C1",
    title: t("Fine shades", "Los matices"),
    blurb: t("Tone, subtext, and passing on what others said.", "El tono, lo que no se dice y contar lo que dijeron otros."),
    cando: [
      { id: "tone", goal: t("Say the same thing warmer or firmer", "Decir lo mismo más cálido o más firme"), links: [L("/lesson/ena1", "Same thing, three ways", "Lo mismo, de tres maneras"), L("/tone", "Tone dial", "El dial del tono")] },
      { id: "no", goal: t("Say no without saying no, and hear it when others do", "Decir que no sin decir no, y oírlo en los demás"), links: [L("/lesson/ena2", "Saying no without saying no", "Decir que no sin decir no"), L("/radar", "Subtext radar", "El radar del subtexto"), L("/lesson/enh46", "Read between the lines", "Lee entre líneas")] },
      { id: "relay", goal: t("Pass on what others said and weigh it up", "Contar lo que dijeron otros y valorarlo"), links: [L("/briefing", "Pass it on", "Cuéntaselo"), L("/audit", "Claim audit", "Auditoría de versiones"), L("/ladder", "Devil's advocate ladder", "Escalera del abogado del diablo")] },
      { id: "module", goal: t("Finish the Advanced speaking module", "Terminar el módulo avanzado"), links: [L("/advanced", "Advanced speaking", "Inglés avanzado"), L("/roleplay/dinner-en", "End-of-level dinner", "La cena de final de nivel")] },
    ],
  },
];

/**
 * The exit task for each stage (27 Dec, review #7): one 30-second thing to say out loud, no notes. If you can do it,
 * you're ready for the next stage. A guide for you, not a test anyone marks.
 */
const PROOF: Two[] = [
  t("Say hello, your name and where you're from, then order a coffee. Thirty seconds, no notes.", "Saluda, di tu nombre y de dónde eres y pide un café. Treinta segundos, sin apuntes."),
  t("Ask the way to a chemist's, repeat the directions back, then say what hurts and since when.", "Pregunta cómo llegar a una farmacia, repite las indicaciones y di qué te duele y desde cuándo."),
  t("Tell a 30-second story about last weekend, with one thing that went wrong.", "Cuenta en 30 segundos qué hiciste el fin de semana pasado, con algo que salió mal."),
  t("Talk for a minute on a topic, and keep going when someone cuts in.", "Habla un minuto sobre un tema y sigue aunque alguien te interrumpa."),
  t("Pass on what two people said, and say no politely without saying no.", "Cuenta lo que dijeron dos personas y di que no con educación, sin decir no."),
];
for (const c of [ES, EN]) c.forEach((s, i) => (s.proof = PROOF[i]));

export const COURSE_MAP: Record<"en" | "es", Stage[]> = { es: ES, en: EN };
/** What kind of activity a link is, for the badge (27 Dec, review #9). */
export function kindOf(href: string, ui: "en" | "es"): { icon: string; label: string } {
  const p = href.split("?")[0]!;
  const L = (icon: string, en: string, es: string) => ({ icon, label: ui === "en" ? en : es });
  if (p.startsWith("/cine/")) return L("🎞️", "Film", "Corto");
  if (p.startsWith("/chapters/")) return L("📻", "Audio story", "Historia");
  if (p.startsWith("/cuentos/")) return L("📚", "Storybook", "Cuento");
  if (p.startsWith("/classroom/")) return L("👩‍🏫", "Class", "Clase");
  if (/^\/(spanish|lesson)\//.test(p)) return L("📘", "Lesson", "Lección");
  if (/^\/(sounds|alphabet)\//.test(p)) return L("🔤", "Sounds", "Sonidos");
  if (p.startsWith("/roleplay/")) return L("🎬", "Scene", "Escena");
  if (/^\/(podcasts|leer)/.test(p)) return L("🎧", "Listen", "Escucha");
  return L("🗣️", "Speak", "Habla");
}
export const allLinks = (c: "en" | "es") => COURSE_MAP[c].flatMap((s) => s.cando.flatMap((d) => d.links.map((l) => l.href)));
