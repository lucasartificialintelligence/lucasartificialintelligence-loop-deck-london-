/**
 * For teachers (30 Dec): a term-by-term plan (#21), cover lessons (#25) and a short CPD course (#24). Built from the
 * topics, cut-and-make pieces and real-life scenes. No exam-board claims (the teacher's own words go in "Match your
 * scheme"); the CPD course is for the teacher's own development and is not accredited.
 */
import type { TopicId } from "@/content/printables";
import type { Scene } from "@/content/real-life";

export type Two = { en: string; es: string };
/** Six half-terms. Seasonal packs sit where the season falls. */
export const TERM_PLAN: { id: string; title: Two; topics: TopicId[]; scenes: Scene["group"][]; stage: "A1" | "A2"; seasonal?: Two }[] = [
  { id: "ht1", title: { en: "Autumn 1 · Hello", es: "Otoño 1 · Hola" }, topics: ["meet", "everyday", "classroom"], scenes: [], stage: "A1" },
  { id: "ht2", title: { en: "Autumn 2 · Eating out and the time", es: "Otoño 2 · Comer fuera y la hora" }, topics: ["cafe", "time", "food"], scenes: ["day"], stage: "A1", seasonal: { en: "Winter festivals (December)", es: "Fiestas de invierno (diciembre)" } },
  { id: "ht3", title: { en: "Spring 1 · Getting around", es: "Primavera 1 · Moverse" }, topics: ["directions", "weather", "travel"], scenes: ["day"], stage: "A1" },
  { id: "ht4", title: { en: "Spring 2 · Shopping and feelings", es: "Primavera 2 · Compras y sentimientos" }, topics: ["shopping", "feelings", "tech"], scenes: ["twist"], stage: "A1", seasonal: { en: "Spring festivals (March–April)", es: "Fiestas de primavera (marzo–abril)" } },
  { id: "ht5", title: { en: "Summer 1 · Travel and staying healthy", es: "Verano 1 · Viajar y la salud" }, topics: ["station", "hotel", "doctor"], scenes: ["twist"], stage: "A2" },
  { id: "ht6", title: { en: "Summer 2 · Free time and people", es: "Verano 2 · Tiempo libre y personas" }, topics: ["weekends", "people", "school", "grammar", "sport", "music"], scenes: ["work", "moving"], stage: "A2", seasonal: { en: "Summer (June–July)", es: "El verano (junio–julio)" } },
];

/** CPD: five short modules, read in about ten minutes each. */
export const CPD: { id: string; title: Two; body: Two[]; tryIt: Two; think: Two }[] = [
  {
    id: "why",
    title: { en: "1 · Why speaking first", es: "1 · Por qué primero hablar" },
    body: [
      { en: "Learners who say a phrase out loud, early and often, remember it better and use it sooner than learners who only read and write it.", es: "Quien dice una frase en voz alta, pronto y a menudo, la recuerda mejor y la usa antes que quien solo la lee y la escribe." },
      { en: "Speaking first doesn't mean no reading: it means the sound comes before the spelling, and every task ends in someone saying something.", es: "Primero hablar no significa no leer: significa que el sonido va antes que la ortografía, y que cada tarea acaba con alguien diciendo algo." },
    ],
    tryIt: { en: "In your next lesson, count how many minutes each pupil spends speaking. Aim to double it.", es: "En tu próxima clase, cuenta cuántos minutos habla cada alumno. Intenta doblarlo." },
    think: { en: "Which of your activities could end with pupils saying the answer to a partner, not writing it?", es: "¿Cuáles de tus actividades podrían acabar con los alumnos diciendo la respuesta a un compañero, en vez de escribirla?" },
  },
  {
    id: "pairs",
    title: { en: "2 · Running a pair activity", es: "2 · Cómo llevar una actividad en parejas" },
    body: [
      { en: "Model it first with one pupil at the front. Then give the rules: listen first, answer in a full sentence, ask it back, then say it again without looking.", es: "Muéstralo primero con un alumno delante. Luego da las reglas: escuchar primero, contestar con una frase completa, preguntar también y decirlo otra vez sin mirar." },
      { en: "Keep it short (5–10 minutes), swap roles halfway, and walk round listening, not correcting every word.", es: "Que sea corto (5–10 minutos), cambiad de papel a la mitad y pasea escuchando, sin corregir cada palabra." },
    ],
    tryIt: { en: "Use one cut-and-make piece with the speaking strip at the bottom. Ask pairs to tick the self-check honestly.", es: "Usa una pieza de Recorta y monta con la franja para hablar. Pide a las parejas que marquen su autoevaluación con sinceridad." },
    think: { en: "What signal will you use to swap roles, so nobody stops talking to ask?", es: "¿Qué señal usarás para cambiar de papel, para que nadie deje de hablar para preguntar?" },
  },
  {
    id: "correct",
    title: { en: "3 · Correcting without stopping the talk", es: "3 · Corregir sin cortar la conversación" },
    body: [
      { en: "Recast: say the sentence back correctly and let them repeat it. It keeps the conversation going and gives the right model.", es: "Reformula: repite la frase bien dicha y deja que la repitan. Mantiene la conversación y da el modelo correcto." },
      { en: "Save one common mistake for the end of the activity and fix it with the whole class, out loud.", es: "Guarda un error frecuente para el final de la actividad y corrígelo con toda la clase, en voz alta." },
    ],
    tryIt: { en: "During one activity, only recast. Note the three most common slips for the end.", es: "Durante una actividad, solo reformula. Apunta los tres fallos más frecuentes para el final." },
    think: { en: "When does a correction help more than it costs in confidence?", es: "¿Cuándo ayuda más una corrección de lo que cuesta en confianza?" },
  },
  {
    id: "estimate",
    title: { en: "4 · Using the phone's estimate honestly", es: "4 · Usar con sinceridad la estimación del móvil" },
    body: [
      { en: "Speech recognition gets things wrong, especially with accents, noise and children's voices. Treat its score as a rough estimate, never a mark.", es: "El reconocimiento de voz se equivoca, sobre todo con acentos, ruido y voces de niños. Trata su nota como una estimación aproximada, nunca como una calificación." },
      { en: "Use it for practice and motivation: say it, see the estimate, say it again better. Assess speaking with your own ears.", es: "Úsala para practicar y motivar: dilo, mira la estimación, dilo otra vez mejor. Evalúa la expresión oral con tus propios oídos." },
    ],
    tryIt: { en: "Let pupils try a line three times with the 🎙️ check, then ask a partner to judge the fourth try instead.", es: "Deja que los alumnos prueben una frase tres veces con el 🎙️ y que un compañero juzgue el cuarto intento." },
    think: { en: "How will you explain to pupils why the phone sometimes marks a good answer down?", es: "¿Cómo explicarás a los alumnos por qué a veces el móvil puntúa mal una buena respuesta?" },
  },
  {
    id: "plan",
    title: { en: "5 · Planning a 25-minute speaking lesson", es: "5 · Planificar una clase de 25 minutos para hablar" },
    body: [
      { en: "Warm-up (3 min): three phrases, class repeats. Show it (3 min): one round at the front. Make it (5–15 min). Speak (10 min). Wrap-up (3 min): each pupil says one thing they can now say.", es: "Calentamiento (3 min): tres frases, la clase repite. Muéstralo (3 min): una ronda delante. Móntalo (5–15 min). A hablar (10 min). Cierre (3 min): cada alumno dice una cosa que ya sabe decir." },
      { en: "Every cut-and-make piece has this plan written out, and a teacher's key, ready to print.", es: "Cada pieza de Recorta y monta tiene este plan escrito, y una clave para el profesor, lista para imprimir." },
    ],
    tryIt: { en: "Plan next week's lesson around one topic from the term plan.", es: "Planifica la clase de la semana que viene en torno a un tema del plan trimestral." },
    think: { en: "Which part of the 25 minutes do your pupils find hardest, and why?", es: "¿Qué parte de los 25 minutos les cuesta más a tus alumnos, y por qué?" },
  },
];
