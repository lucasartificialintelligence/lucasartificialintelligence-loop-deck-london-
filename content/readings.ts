/**
 * Read along (18 Dec, the owner: "for all three levels"): short stories, one line at a time, in the language you're
 * learning with your own language underneath. The same stories serve both courses: Spanish learners read the Spanish on
 * top, English learners read the English on top. Our own stories, drawn settings, the device's voice.
 */
import type { Setting } from "./roleplays-types";

export type Cover = "cup" | "house" | "tree" | "train" | "candle" | "door" | "suitcase" | "briefcase" | "balloons" | "market" | "cake" | "music" | "rain" | "bike" | "beach" | "key" | "pot" | "plane" | "letter" | "laptop" | "garden";
export type ReadLevel = "beginner" | "intermediate" | "advanced";
export type Reading = {
  id: string;
  level: ReadLevel;
  setting: Setting;
  /** The picture on the story's cover (18 Dec): our own flat drawing, one per story. */
  cover: Cover;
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
    cover: "cup",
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
    cover: "house",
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
    cover: "tree",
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
    cover: "train",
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
    cover: "candle",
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
    cover: "door",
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
    cover: "suitcase",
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
    cover: "briefcase",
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
    cover: "balloons",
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
  {
    id: "mercado-sabado",
    level: "beginner",
    setting: "park",
    cover: "market",
    title: { es: "El mercado del sábado", en: "The Saturday market" },
    keys: [
      { es: "el mercado", en: "the market" },
      { es: "cuánto", en: "how much" },
      { es: "barato", en: "cheap" },
    ],
    lines: [
      { es: "Los sábados voy al mercado de mi barrio.", en: "On Saturdays I go to the market in my neighbourhood." },
      { es: "Hay fruta, verdura, pan y flores.", en: "There's fruit, vegetables, bread and flowers." },
      { es: "Primero compro tomates y un kilo de naranjas.", en: "First I buy tomatoes and a kilo of oranges." },
      { es: "Le pregunto al frutero: «¿Cuánto es?».", en: "I ask the greengrocer: \"How much is it?\"" },
      { es: "«Cuatro euros con cincuenta», me dice.", en: "\"Four euros fifty,\" he tells me." },
      { es: "¡Qué barato! En el supermercado es más caro.", en: "That's cheap! In the supermarket it's more expensive." },
      { es: "Al final compro también unas flores para mi madre.", en: "In the end I also buy some flowers for my mum." },
      { es: "Vuelvo a casa con las bolsas llenas y muy contento.", en: "I go home with full bags, really happy." },
    ],
  },
  {
    id: "cumple-abuela",
    level: "beginner",
    setting: "party",
    cover: "cake",
    title: { es: "El cumpleaños de la abuela", en: "Grandma's birthday" },
    keys: [
      { es: "cumple", en: "she's turning" },
      { es: "la tarta", en: "the cake" },
      { es: "las velas", en: "the candles" },
    ],
    lines: [
      { es: "Hoy es el cumpleaños de mi abuela Carmen.", en: "Today is my grandma Carmen's birthday." },
      { es: "Cumple ochenta años y está muy guapa.", en: "She's turning eighty and she looks lovely." },
      { es: "Toda la familia come en su casa.", en: "The whole family has lunch at her house." },
      { es: "Mi tío hace paella y mi madre trae la tarta.", en: "My uncle makes paella and my mum brings the cake." },
      { es: "Después de comer, apagamos las luces.", en: "After lunch, we turn off the lights." },
      { es: "Cantamos y ella sopla las velas.", en: "We sing and she blows out the candles." },
      { es: "Mi abuela dice: «¡Qué suerte tengo con esta familia!».", en: "My grandma says: \"I'm so lucky with this family!\"" },
      { es: "Yo pienso que la suerte es nuestra.", en: "I think we're the lucky ones." },
    ],
  },
  {
    id: "clase-baile",
    level: "beginner",
    setting: "party",
    cover: "music",
    title: { es: "Mi primera clase de baile", en: "My first dance class" },
    keys: [
      { es: "nervioso", en: "nervous" },
      { es: "los pies", en: "your feet" },
      { es: "otra vez", en: "again" },
    ],
    lines: [
      { es: "Hoy es mi primera clase de baile.", en: "Today is my first dance class." },
      { es: "Estoy un poco nervioso porque no sé bailar.", en: "I'm a bit nervous because I can't dance." },
      { es: "La profesora se llama Lucía y es muy paciente.", en: "The teacher is called Lucía and she's very patient." },
      { es: "Primero aprendemos un paso muy fácil.", en: "First we learn a really easy step." },
      { es: "Yo miro mis pies todo el tiempo.", en: "I look at my feet the whole time." },
      { es: "«¡Mírame a mí, no a los pies!», me dice Lucía.", en: "\"Look at me, not at your feet!\" Lucía tells me." },
      { es: "Al final de la clase, ya bailo un poco mejor.", en: "By the end of the class, I already dance a bit better." },
      { es: "La semana que viene vuelvo otra vez.", en: "Next week I'm coming back again." },
    ],
  },
  {
    id: "dia-lluvia",
    level: "beginner",
    setting: "park",
    cover: "rain",
    title: { es: "Un día de lluvia", en: "A rainy day" },
    keys: [
      { es: "llueve", en: "it's raining" },
      { es: "el paraguas", en: "the umbrella" },
      { es: "mojado", en: "wet" },
    ],
    lines: [
      { es: "Esta mañana salgo de casa sin paraguas.", en: "This morning I leave home without an umbrella." },
      { es: "A las nueve, de repente, llueve muchísimo.", en: "At nine, suddenly, it pours down." },
      { es: "Corro a la parada del autobús.", en: "I run to the bus stop." },
      { es: "Llego a la oficina completamente mojado.", en: "I get to the office completely soaked." },
      { es: "Mi compañera Elena se ríe y me da una toalla.", en: "My colleague Elena laughs and gives me a towel." },
      { es: "«Tengo un paraguas extra. Hoy es tuyo», me dice.", en: "\"I've got a spare umbrella. It's yours today,\" she tells me." },
      { es: "Por la tarde sale el sol, claro.", en: "In the afternoon the sun comes out, of course." },
      { es: "Mañana, el paraguas viene conmigo.", en: "Tomorrow, the umbrella's coming with me." },
    ],
  },
  {
    id: "bici-prestada",
    level: "intermediate",
    setting: "park",
    cover: "bike",
    title: { es: "La bici prestada", en: "The borrowed bike" },
    keys: [
      { es: "me prestó", en: "lent me" },
      { es: "se pinchó", en: "got a puncture" },
      { es: "menos mal", en: "thank goodness" },
    ],
    lines: [
      { es: "El domingo pasado, mi vecino Marcos me prestó su bici.", en: "Last Sunday, my neighbour Marcos lent me his bike." },
      { es: "Era una bici muy buena, casi nueva, y yo tenía mucho cuidado.", en: "It was a really good bike, almost new, and I was being very careful." },
      { es: "Fui por el río hasta el pueblo de al lado.", en: "I rode along the river to the next village." },
      { es: "A mitad de camino, la rueda de atrás se pinchó.", en: "Halfway there, the back wheel got a puncture." },
      { es: "No tenía herramientas ni sabía arreglarla.", en: "I had no tools and didn't know how to fix it." },
      { es: "Un ciclista que pasaba se paró y me ayudó a cambiar la cámara.", en: "A cyclist going past stopped and helped me change the inner tube." },
      { es: "Menos mal, porque estaba a diez kilómetros de casa.", en: "Thank goodness, because I was ten kilometres from home." },
      { es: "Le devolví la bici a Marcos con una caja de bombones.", en: "I gave Marcos his bike back with a box of chocolates." },
    ],
  },
  {
    id: "finde-playa",
    level: "intermediate",
    setting: "park",
    cover: "beach",
    title: { es: "Un fin de semana en la playa", en: "A weekend at the beach" },
    keys: [
      { es: "nos olvidamos", en: "we forgot" },
      { es: "a pesar de", en: "despite" },
      { es: "mereció la pena", en: "it was worth it" },
    ],
    lines: [
      { es: "En junio, mis amigos y yo alquilamos una casa cerca de la playa.", en: "In June, my friends and I rented a house near the beach." },
      { es: "El primer día nos olvidamos la crema solar en la casa.", en: "On the first day we forgot the sun cream at the house." },
      { es: "Por la noche, todos estábamos rojos como tomates.", en: "By the evening, we were all as red as tomatoes." },
      { es: "El segundo día hizo tanto viento que no pudimos bañarnos.", en: "On the second day it was so windy we couldn't go in the water." },
      { es: "Así que jugamos a las cartas y cocinamos juntos.", en: "So we played cards and cooked together." },
      { es: "El último día, por fin, el mar estaba perfecto.", en: "On the last day, at last, the sea was perfect." },
      { es: "A pesar de todo, fue uno de los mejores fines de semana del año.", en: "Despite everything, it was one of the best weekends of the year." },
      { es: "Mereció la pena, aunque todavía me duele la espalda.", en: "It was worth it, even though my back still hurts." },
    ],
  },
  {
    id: "sin-llaves",
    level: "intermediate",
    setting: "home",
    cover: "key",
    title: { es: "Me quedé fuera de casa", en: "Locked out" },
    keys: [
      { es: "las llaves", en: "the keys" },
      { es: "el cerrajero", en: "the locksmith" },
      { es: "por suerte", en: "luckily" },
    ],
    lines: [
      { es: "Era viernes por la noche y volvía a casa muy cansada.", en: "It was Friday night and I was coming home really tired." },
      { es: "Busqué las llaves en el bolso, pero no estaban.", en: "I looked for my keys in my bag, but they weren't there." },
      { es: "Las había dejado en la mesa del trabajo.", en: "I'd left them on my desk at work." },
      { es: "Llamé a un cerrajero, pero me pedía ciento cincuenta euros.", en: "I called a locksmith, but he wanted a hundred and fifty euros." },
      { es: "Por suerte, me acordé de que mi hermana tenía una copia.", en: "Luckily, I remembered that my sister had a spare." },
      { es: "Vive al otro lado de la ciudad, así que fui en metro.", en: "She lives on the other side of town, so I went by tube." },
      { es: "Cuando por fin entré en casa, era la una de la mañana.", en: "When I finally got into my flat, it was one in the morning." },
      { es: "Desde ese día, llevo una llave escondida en la cartera.", en: "Since that day, I keep a key hidden in my wallet." },
    ],
  },
  {
    id: "receta-abuela",
    level: "intermediate",
    setting: "home",
    cover: "pot",
    title: { es: "La receta de mi abuela", en: "My grandma's recipe" },
    keys: [
      { es: "la receta", en: "the recipe" },
      { es: "se me quemó", en: "I burnt it" },
      { es: "a ojo", en: "by eye" },
    ],
    lines: [
      { es: "Quería hacer las croquetas de mi abuela para mis amigos.", en: "I wanted to make my grandma's croquetas for my friends." },
      { es: "La llamé para pedirle la receta exacta.", en: "I rang her to ask for the exact recipe." },
      { es: "«¿Cuánta leche?», le pregunté. «La que pida la masa», me dijo.", en: "\"How much milk?\" I asked. \"As much as the mixture needs,\" she said." },
      { es: "Mi abuela nunca mide nada: lo hace todo a ojo.", en: "My grandma never measures anything: she does it all by eye." },
      { es: "La primera tanda se me quemó en cinco minutos.", en: "I burnt the first batch in five minutes." },
      { es: "La segunda salió blanda, pero comestible.", en: "The second came out soft, but edible." },
      { es: "Mis amigos dijeron que estaban buenísimas, por educación.", en: "My friends said they were delicious, to be polite." },
      { es: "El domingo voy a su casa a ver cómo las hace.", en: "On Sunday I'm going to her house to watch how she makes them." },
    ],
  },
  {
    id: "noche-aeropuerto",
    level: "advanced",
    setting: "cafe",
    cover: "plane",
    title: { es: "Una noche en el aeropuerto", en: "A night at the airport" },
    keys: [
      { es: "cancelaron", en: "they cancelled" },
      { es: "a regañadientes", en: "reluctantly" },
      { es: "sin querer", en: "without meaning to" },
    ],
    lines: [
      { es: "Cuando cancelaron mi vuelo a Lisboa, se oyó un suspiro colectivo en la puerta de embarque.", en: "When they cancelled my flight to Lisbon, a collective sigh went round the gate." },
      { es: "No quedaban hoteles libres, así que acepté, a regañadientes, pasar la noche allí.", en: "There were no hotels left, so I agreed, reluctantly, to spend the night there." },
      { es: "Una mujer mayor me ofreció la mitad de su bocadillo como si nos conociéramos de toda la vida.", en: "An older woman offered me half her sandwich as if we'd known each other all our lives." },
      { es: "Resultó que había sido azafata durante treinta años.", en: "It turned out she'd been a flight attendant for thirty years." },
      { es: "Me contó anécdotas tan disparatadas que se me olvidó por completo el cansancio.", en: "She told me such outrageous stories that I completely forgot how tired I was." },
      { es: "Hacia las cuatro, nos quedamos dormidas sin querer, apoyadas en las maletas.", en: "At around four, we nodded off without meaning to, leaning on our suitcases." },
      { es: "Por la mañana, cada una cogió su avión sin intercambiar siquiera el número.", en: "In the morning, we each caught our plane without even swapping numbers." },
      { es: "Aún hoy, cuando un vuelo se retrasa, me acuerdo de ella.", en: "Even now, when a flight is delayed, I think of her." },
    ],
  },
  {
    id: "carta-sin-enviar",
    level: "advanced",
    setting: "home",
    cover: "letter",
    title: { es: "La carta que nunca envié", en: "The letter I never sent" },
    keys: [
      { es: "me arrepiento", en: "I regret" },
      { es: "a lo mejor", en: "maybe" },
      { es: "por fin", en: "at last" },
    ],
    lines: [
      { es: "Ordenando un cajón, encontré una carta que escribí hace diez años.", en: "Tidying a drawer, I found a letter I wrote ten years ago." },
      { es: "Era para mi mejor amiga del colegio, con la que dejé de hablar sin motivo aparente.", en: "It was to my best friend from school, who I'd stopped talking to for no obvious reason." },
      { es: "En ella le pedía perdón por no haber ido a su boda.", en: "In it I apologised for not going to her wedding." },
      { es: "Nunca la envié: me daba vergüenza y pensé que ya era demasiado tarde.", en: "I never sent it: I was embarrassed and thought it was already too late." },
      { es: "Hoy sé que me arrepiento más de lo que no hice que de lo que hice.", en: "Today I know I regret what I didn't do more than what I did." },
      { es: "A lo mejor ni se acuerda de mí, pensé, pero la busqué igualmente.", en: "Maybe she doesn't even remember me, I thought, but I looked her up anyway." },
      { es: "Le mandé un mensaje corto, sin grandes explicaciones.", en: "I sent her a short message, without long explanations." },
      { es: "Me contestó esa misma noche: «Por fin. Te he echado de menos».", en: "She replied that same night: \"At last. I've missed you.\"" },
    ],
  },
  {
    id: "trabajar-casa",
    level: "advanced",
    setting: "home",
    cover: "laptop",
    title: { es: "Trabajar desde casa", en: "Working from home" },
    keys: [
      { es: "al principio", en: "at first" },
      { es: "desconectar", en: "to switch off" },
      { es: "echo de menos", en: "I miss" },
    ],
    lines: [
      { es: "Al principio, trabajar desde casa me parecía un sueño.", en: "At first, working from home seemed like a dream." },
      { es: "Nada de atascos, ni de madrugones, ni de reuniones eternas en la oficina.", en: "No traffic jams, no early starts, no endless meetings at the office." },
      { es: "Pero poco a poco, la mesa del salón se convirtió en mi despacho permanente.", en: "But little by little, the living-room table became my permanent office." },
      { es: "Contestaba correos a las once de la noche sin darme cuenta.", en: "I'd answer emails at eleven at night without noticing." },
      { es: "Me costaba muchísimo desconectar, porque el trabajo siempre estaba a dos metros.", en: "I found it really hard to switch off, because work was always two metres away." },
      { es: "Ahora tengo una regla: a las seis cierro el portátil y salgo a caminar.", en: "Now I have a rule: at six I close the laptop and go out for a walk." },
      { es: "Aun así, echo de menos los cafés con los compañeros.", en: "Even so, I miss the coffees with my colleagues." },
      { es: "Quizá lo ideal sea un término medio: dos días en casa y tres en la oficina.", en: "Maybe the ideal is a happy medium: two days at home and three at the office." },
    ],
  },
  {
    id: "huerto-barrio",
    level: "advanced",
    setting: "park",
    cover: "garden",
    title: { es: "El huerto del barrio", en: "The neighbourhood garden" },
    keys: [
      { es: "nos pusimos de acuerdo", en: "we agreed" },
      { es: "a cambio", en: "in return" },
      { es: "salir adelante", en: "to keep going" },
    ],
    lines: [
      { es: "Detrás de nuestro edificio había un solar abandonado lleno de basura.", en: "Behind our building there was an abandoned plot full of rubbish." },
      { es: "Un día, unos cuantos vecinos nos pusimos de acuerdo para limpiarlo.", en: "One day, a few of us neighbours agreed to clean it up." },
      { es: "Lo que empezó como una tarde de trabajo acabó convirtiéndose en un huerto.", en: "What started as an afternoon's work ended up becoming a vegetable garden." },
      { es: "Cada uno cuida una parcela y, a cambio, comparte lo que cosecha.", en: "Everyone looks after a plot and, in return, shares what they grow." },
      { es: "El señor Ramón, que vive solo, viene todas las mañanas a regar.", en: "Mr Ramón, who lives alone, comes every morning to water the plants." },
      { es: "Dice que el huerto le ha ayudado a salir adelante desde que enviudó.", en: "He says the garden has helped him keep going since he lost his wife." },
      { es: "Ahora nos saludamos por el nombre, cosa que antes no pasaba.", en: "Now we greet each other by name, which never used to happen." },
      { es: "Nunca pensé que unas lechugas pudieran unir tanto a un barrio.", en: "I never thought a few lettuces could bring a neighbourhood so close." },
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
