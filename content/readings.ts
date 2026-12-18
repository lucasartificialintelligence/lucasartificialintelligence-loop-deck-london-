/**
 * Read along (18 Dec, the owner: "for all three levels"): short stories, one line at a time, in the language you're
 * learning with your own language underneath. The same stories serve both courses: Spanish learners read the Spanish on
 * top, English learners read the English on top. Our own stories, drawn settings, the device's voice.
 */
import type { Setting } from "./roleplays-types";

export type ReadLevel = "beginner" | "intermediate" | "advanced";
export type Reading = {
  id: string;
  level: ReadLevel;
  setting: Setting;
  title: { es: string; en: string };
  /** Three words to guess before reading (meaning hidden until tapped). */
  keys: { es: string; en: string }[];
  lines: { es: string; en: string }[];
};

export const READINGS: Reading[] = [
  {
    id: "cafe-plaza",
    level: "beginner",
    setting: "cafe",
    title: { es: "Un café en la plaza", en: "A coffee in the square" },
    keys: [
      { es: "pido", en: "I order" },
      { es: "el camarero", en: "the waiter" },
      { es: "tarde", en: "late" },
    ],
    lines: [
      { es: "Son las diez de la mañana.", en: "It's ten in the morning." },
      { es: "Estoy en un café de la plaza.", en: "I'm in a café in the square." },
      { es: "Hace sol y hay mucha gente.", en: "It's sunny and there are lots of people." },
      { es: "El camarero me pregunta: «¿Qué te pongo?».", en: "The waiter asks me: \"What can I get you?\"" },
      { es: "Pido un café con leche y una tostada.", en: "I order a white coffee and a piece of toast." },
      { es: "Mi amiga Ana llega cinco minutos tarde.", en: "My friend Ana arrives five minutes late." },
      { es: "«¡Perdona! El autobús no venía», me dice.", en: "\"Sorry! The bus wasn't coming,\" she says." },
      { es: "Hablamos, nos reímos y pedimos otro café.", en: "We talk, we laugh and we order another coffee." },
    ],
  },
  {
    id: "piso-nuevo",
    level: "beginner",
    setting: "home",
    title: { es: "Mi piso nuevo", en: "My new flat" },
    keys: [
      { es: "el piso", en: "the flat" },
      { es: "los vecinos", en: "the neighbours" },
      { es: "me siento", en: "I feel" },
    ],
    lines: [
      { es: "Tengo un piso nuevo en el centro.", en: "I've got a new flat in the centre." },
      { es: "Es pequeño, pero tiene mucha luz.", en: "It's small, but it gets lots of light." },
      { es: "Hay un salón, una cocina y un dormitorio.", en: "There's a living room, a kitchen and a bedroom." },
      { es: "Mi parte favorita es el balcón.", en: "My favourite part is the balcony." },
      { es: "Por las mañanas, desayuno allí.", en: "In the mornings, I have breakfast there." },
      { es: "Los vecinos son muy simpáticos.", en: "The neighbours are really friendly." },
      { es: "La señora del segundo me trae fruta de su pueblo.", en: "The lady on the second floor brings me fruit from her village." },
      { es: "Ya me siento en casa.", en: "I already feel at home." },
    ],
  },
  {
    id: "domingo-parque",
    level: "beginner",
    setting: "park",
    title: { es: "El domingo en el parque", en: "Sunday in the park" },
    keys: [
      { es: "corre", en: "runs" },
      { es: "un banco", en: "a bench" },
      { es: "volvemos", en: "we go back" },
    ],
    lines: [
      { es: "Los domingos voy al parque con mi perro.", en: "On Sundays I go to the park with my dog." },
      { es: "Se llama Toby y tiene tres años.", en: "He's called Toby and he's three." },
      { es: "Toby corre detrás de las palomas.", en: "Toby runs after the pigeons." },
      { es: "Nunca coge ninguna.", en: "He never catches any." },
      { es: "Yo me siento en un banco y leo un libro.", en: "I sit on a bench and read a book." },
      { es: "A veces hablo con otros dueños de perros.", en: "Sometimes I chat to other dog owners." },
      { es: "A la una volvemos a casa a comer.", en: "At one o'clock we go back home for lunch." },
      { es: "Toby duerme toda la tarde.", en: "Toby sleeps all afternoon." },
    ],
  },
  {
    id: "tren-perdido",
    level: "intermediate",
    setting: "home",
    title: { es: "El día que perdí el tren", en: "The day I missed the train" },
    keys: [
      { es: "no sonó", en: "it didn't go off" },
      { es: "salí corriendo", en: "I ran out" },
      { es: "lo mismo", en: "the same thing" },
    ],
    lines: [
      { es: "El lunes pasado tenía una reunión importante a las nueve.", en: "Last Monday I had an important meeting at nine." },
      { es: "Puse la alarma, pero no sonó.", en: "I set the alarm, but it didn't go off." },
      { es: "Cuando me desperté, ya eran las ocho y media.", en: "When I woke up, it was already half past eight." },
      { es: "Me vestí en dos minutos y salí corriendo.", en: "I got dressed in two minutes and ran out of the door." },
      { es: "Llegué a la estación justo cuando el tren se iba.", en: "I got to the station just as the train was leaving." },
      { es: "Llamé a mi jefa y le expliqué lo que había pasado.", en: "I called my boss and explained what had happened." },
      { es: "Para mi sorpresa, se rio: a ella le había pasado lo mismo.", en: "To my surprise, she laughed: the same thing had happened to her." },
      { es: "Al final hicimos la reunión por videollamada.", en: "In the end we had the meeting on a video call." },
    ],
  },
  {
    id: "cena-sorpresa",
    level: "intermediate",
    setting: "restaurant",
    title: { es: "Una cena con sorpresa", en: "A dinner with a surprise" },
    keys: [
      { es: "se quedó sin palabras", en: "she was speechless" },
      { es: "llevaba", en: "it had (in it)" },
      { es: "nos la cambiaron", en: "they swapped it for us" },
    ],
    lines: [
      { es: "Para el cumpleaños de mi madre, reservamos mesa en su restaurante favorito.", en: "For my mum's birthday, we booked a table at her favourite restaurant." },
      { es: "Ella pensaba que íbamos a cenar solos.", en: "She thought it would be just the two of us." },
      { es: "Pero cuando entramos, estaba toda la familia esperando.", en: "But when we walked in, the whole family was waiting." },
      { es: "Se quedó sin palabras y luego se echó a llorar.", en: "She was speechless, and then she burst into tears." },
      { es: "El camarero nos trajo una tarta con velas.", en: "The waiter brought us a cake with candles." },
      { es: "Por desgracia, la tarta llevaba nueces, y mi tío es alérgico.", en: "Unfortunately, the cake had walnuts in it, and my uncle is allergic." },
      { es: "Nos la cambiaron sin problema por una de chocolate.", en: "They swapped it for a chocolate one, no problem." },
      { es: "Mi madre dice que fue el mejor cumpleaños de su vida.", en: "My mum says it was the best birthday of her life." },
    ],
  },
  {
    id: "vecino-cuarto",
    level: "intermediate",
    setting: "home",
    title: { es: "El vecino del cuarto", en: "The neighbour on the fourth floor" },
    keys: [
      { es: "al principio", en: "at first" },
      { es: "se me cayeron", en: "I dropped (them)" },
      { es: "desde entonces", en: "since then" },
    ],
    lines: [
      { es: "Llevo dos años viviendo en este edificio.", en: "I've been living in this building for two years." },
      { es: "Al principio no conocía a nadie.", en: "At first I didn't know anyone." },
      { es: "Un día se me cayeron las llaves en el ascensor.", en: "One day I dropped my keys in the lift." },
      { es: "El vecino del cuarto las encontró y me las subió.", en: "The neighbour on the fourth floor found them and brought them up to me." },
      { es: "Desde entonces, siempre charlamos un rato.", en: "Since then, we always have a little chat." },
      { es: "Está jubilado y sabe la historia de todo el barrio.", en: "He's retired and knows the history of the whole area." },
      { es: "Me ha enseñado más español que cualquier libro.", en: "He's taught me more Spanish than any book." },
      { es: "Si no fuera por él, el barrio no sería lo mismo.", en: "If it weren't for him, the area wouldn't be the same." },
    ],
  },
  {
    id: "otra-ciudad",
    level: "advanced",
    setting: "park",
    title: { es: "Lo que nadie te cuenta de mudarte", en: "What nobody tells you about moving" },
    keys: [
      { es: "echas de menos", en: "you miss" },
      { es: "sin embargo", en: "however" },
      { es: "sin que te des cuenta", en: "without you noticing" },
    ],
    lines: [
      { es: "Nadie te avisa de que mudarte a otra ciudad tiene algo de duelo.", en: "Nobody warns you that moving to another city feels a bit like grief." },
      { es: "Echas de menos cosas que antes ni siquiera notabas: el pan de la esquina, el ruido de tu calle.", en: "You miss things you never even noticed before: the bread from the corner shop, the noise of your street." },
      { es: "Los primeros meses, todo cuesta el doble: entender el autobús, hacer amigos, saber dónde comprar.", en: "For the first few months, everything takes twice the effort: the buses, making friends, knowing where to shop." },
      { es: "Sin embargo, llega un momento en que algo cambia sin que te des cuenta.", en: "However, there comes a point when something changes without you noticing." },
      { es: "Un día alguien te pregunta por una calle y, para tu sorpresa, sabes contestar.", en: "One day someone asks you the way and, to your surprise, you know the answer." },
      { es: "Ese día entiendes que la ciudad ya no es solo un sitio donde vives, sino tu sitio.", en: "That day you realise the city isn't just a place where you live any more: it's your place." },
      { es: "Lo curioso es que, cuando vuelves a tu ciudad de antes, también la ves con otros ojos.", en: "The funny thing is that when you go back to your old city, you see it with new eyes too." },
      { es: "Quizá eso sea lo mejor de mudarse: que te cambia la mirada.", en: "Maybe that's the best thing about moving: it changes the way you see things." },
    ],
  },
  {
    id: "entrevista",
    level: "advanced",
    setting: "cafe",
    title: { es: "La entrevista", en: "The interview" },
    keys: [
      { es: "lo cual", en: "which" },
      { es: "se me había ido de las manos", en: "had got out of hand" },
      { es: "sin dar pistas", en: "without giving anything away" },
    ],
    lines: [
      { es: "Me citaron para la entrevista en una cafetería, lo cual me pareció raro.", en: "They asked me to the interview at a café, which struck me as odd." },
      { es: "La directora llegó con un portátil y pidió un té sin mirar la carta.", en: "The director arrived with a laptop and ordered a tea without looking at the menu." },
      { es: "En vez de preguntarme por mi experiencia, me pidió que le contara un fracaso.", en: "Instead of asking about my experience, she asked me to tell her about a failure." },
      { es: "Dudé un segundo y luego le hablé del proyecto que se me había ido de las manos.", en: "I hesitated for a second, then told her about the project that had got out of hand." },
      { es: "Le expliqué qué había hecho mal y qué habría hecho de otra manera.", en: "I explained what I'd done wrong and what I'd have done differently." },
      { es: "Asintió y apuntó algo, sin dar pistas de lo que pensaba.", en: "She nodded and wrote something down, without giving anything away." },
      { es: "Al despedirnos, me dijo: «La mayoría me cuenta un éxito disfrazado. Usted no».", en: "As we said goodbye, she said: \"Most people tell me about a success in disguise. You didn't.\"" },
      { es: "Dos días después me llamaron para ofrecerme el puesto.", en: "Two days later they rang to offer me the job." },
    ],
  },
  {
    id: "fiesta-perdon",
    level: "advanced",
    setting: "party",
    title: { es: "Una fiesta, una discusión y un perdón", en: "A party, an argument and an apology" },
    keys: [
      { es: "por una tontería", en: "over something silly" },
      { es: "me pasé", en: "I went too far" },
      { es: "lo arreglamos", en: "we sort it out" },
    ],
    lines: [
      { es: "En la fiesta de Clara, Javi y yo acabamos discutiendo por una tontería.", en: "At Clara's party, Javi and I ended up arguing over something silly." },
      { es: "Él dijo que yo siempre llegaba tarde, y yo le contesté que él nunca escuchaba.", en: "He said I was always late, and I told him he never listened." },
      { es: "Lo peor no fue lo que dijimos, sino que lo dijimos delante de todos.", en: "The worst thing wasn't what we said, but that we said it in front of everyone." },
      { es: "Me fui antes de tiempo, con la sensación de haber estropeado la noche.", en: "I left early, feeling I'd ruined the evening." },
      { es: "A la mañana siguiente, le escribí: «¿Podemos hablar? Ayer me pasé».", en: "The next morning, I texted him: \"Can we talk? I went too far yesterday.\"" },
      { es: "Me respondió enseguida: «Yo también. ¿Un café y lo arreglamos?».", en: "He replied straight away: \"Me too. Coffee, and we sort it out?\"" },
      { es: "Nos reímos de lo absurdo que había sido todo.", en: "We laughed at how ridiculous the whole thing had been." },
      { es: "A veces pedir perdón cuesta menos de lo que pensamos.", en: "Sometimes saying sorry costs less than we think." },
    ],
  },
];

export const LEVEL_NAME = {
  en: { beginner: "Beginner · A1–A2", intermediate: "Intermediate · B1–B2", advanced: "Advanced · C1–C2" },
  es: { beginner: "Principiante · A1–A2", intermediate: "Intermedio · B1–B2", advanced: "Avanzado · C1–C2" },
} as const;

/** Words of a line with where each starts, so the device voice's word reports can light the right one. */
export function tokens(line: string): { w: string; at: number }[] {
  const out: { w: string; at: number }[] = [];
  const re = /\S+/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) out.push({ w: m[0], at: m.index });
  return out;
}
/** Which word a character position falls in. */
export function wordAtChar(line: string, ch: number): number {
  const t = tokens(line);
  let k = 0;
  for (let i = 0; i < t.length; i++) if (t[i]!.at <= ch) k = i;
  return k;
}
