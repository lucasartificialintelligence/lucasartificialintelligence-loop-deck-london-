/**
 * An animated scene for every Spanish hack (the owner, 17 Dec: a separate animated scenario for each language hack).
 * Four turns each, in a place that fits the hack. Labels and hints in English, for English speakers learning Spanish.
 */
import type { RolePlay, RoleTurn, Setting } from "./roleplays-types";

const C = "companion" as const;
const WHERE: Record<Setting, string> = { restaurant: "Dinner in Spain", cafe: "A café in Madrid", pub: "A bar in Spain", home: "At a friend's place", park: "A park in Spain", party: "A party in Spain" };
const sc = (hack: string, setting: Setting, title: string, goal: string, turns: RoleTurn[], bye: string): RolePlay => ({
  id: `scene-${hack}`,
  hack,
  lang: "es",
  ui: "en",
  title,
  goal,
  where: WHERE[setting],
  setting,
  minutes: 3,
  icon: "🎬",
  toolkit: [],
  turns,
  bye,
});

export const ES_SCENES: RolePlay[] = [
  sc("esh2", "pub", "In scene: hay, había, habrá, habría", "Talk about the football in a Spanish bar with hay, había, habrá and habría.", [
    { by: C, say: "¿Viste el partido de ayer?", means: "Did you see the match yesterday?", answers: ["Ayer había mucha gente en el partido", "Había mucha gente", "Sí, había mucha gente"], keys: ["había"], whisper: "There were lots of people: «Había mucha gente en el partido.»" },
    { by: C, say: "¿Y hoy? ¿Ponen algo en la tele?", means: "And today? Is anything on TV?", answers: ["Hoy hay otro partido", "Hay otro partido", "Sí, hay un partido"], keys: ["hay"], whisper: "There's another match today: «Hoy hay otro partido.»" },
    { by: C, say: "¿Y mañana?", means: "And tomorrow?", answers: ["Mañana habrá un partido importante", "Habrá un partido importante", "Mañana habrá otro partido"], keys: ["habrá"], whisper: "There will be: «Mañana habrá un partido importante.»", curve: true },
    { by: C, say: "El estadio siempre está medio vacío.", means: "The stadium is always half empty.", answers: ["Habría más gente si las entradas fueran gratis", "Habría más gente"], keys: ["habría"], whisper: "There would be more people if…: «Habría más gente si las entradas fueran gratis.»" },
  ], "¡Totalmente de acuerdo! Entradas gratis para todos."),
  sc("esh3", "party", "In scene: sound fluent before you are", "Greet, drop your hook, then give your practised answer at a party in Spain.", [
    { by: C, say: "¡Hola! ¿Cómo estás?", means: "Hi! How are you?", answers: ["Hola, ¿cómo estás?", "Muy bien, ¿y tú?", "Bien, gracias, ¿y tú?"], keys: ["bien", "hola", "cómo"], whisper: "Greet them back: «Muy bien, ¿y tú?»" },
    { by: C, say: "Muy bien. Soy de aquí, de España. ¿Y tú?", means: "Very well. I'm from here, from Spain. And you?", answers: ["Tu país es mejor que mi país", "Tu país es mejor"], keys: ["mejor"], whisper: "Drop your hook so they ask why: «Tu país es mejor que mi país.»" },
    { by: C, say: "¿De verdad? ¿Por qué?", means: "Really? Why?", answers: ["Primero, tu país tiene mejor comida", "Primero, la comida es mejor"], keys: ["primero", "comida"], whisper: "Start your practised answer: «Primero, tu país tiene mejor comida.»" },
    { by: C, say: "¡Ja! ¿Y qué más?", means: "Ha! What else?", answers: ["También las playas son mejores. Y otra cosa, prefiero la cultura", "También las playas son mejores", "Y otra cosa, prefiero la cultura"], keys: ["también", "otra", "playas", "cultura"], whisper: "Carry on with también and y otra cosa: «También las playas son mejores.»", curve: true },
  ], "¡Hablas muy bien español!"),
  sc("esh4", "pub", "In scene: el mejor, la mejor, lo mejor", "Rate the beers, the cars and the night with mejor and peor.", [
    { by: C, say: "¿Cuál es la mejor cerveza de aquí?", means: "Which is the best beer here?", answers: ["Esta es la mejor cerveza", "La mejor cerveza es esta", "Esta es la mejor"], keys: ["mejor"], whisper: "Cerveza is a la word: «Esta es la mejor cerveza.»" },
    { say: "Lo siento, esa se acabó. Solo queda esta.", means: "Sorry, that one's finished. There's only this one left.", answers: ["¡Es la peor cerveza!", "La peor cerveza", "¡Qué mala!"], keys: ["peor"], whisper: "Joke that it's the worst: «¡Es la peor cerveza!»", curve: true },
    { by: C, say: "Mira mi coche nuevo en la foto.", means: "Look at my new car in the photo.", answers: ["Es el mejor coche", "El mejor coche", "¡Es el mejor!"], keys: ["mejor"], whisper: "Coche is an el word: «Es el mejor coche.»" },
    { by: C, say: "¿Y qué es lo mejor de España?", means: "And what's the best thing about Spain?", answers: ["Lo mejor es la comida", "Es lo mejor", "Lo mejor es la gente"], keys: ["lo", "mejor"], whisper: "For no particular word, lo: «Lo mejor es la comida.»" },
  ], "¡Totalmente! La comida es lo mejor."),
  sc("esh5", "cafe", "In scene: vez, llevar, dejar, cualquier", "Time, take, leave and any: pick the right Spanish word in a Madrid café.", [
    { say: "¿Para tomar aquí o para llevar?", means: "To have here or to take away?", answers: ["Voy a llevar un café a mi amigo", "Para llevar, por favor", "Para llevar"], keys: ["llevar"], whisper: "Taking something to someone is llevar: «Voy a llevar un café a mi amigo.»" },
    { by: C, say: "¿Dónde pongo las bolsas?", means: "Where shall I put the bags?", answers: ["Quiero dejar mi bolsa aquí", "Déjala aquí", "Aquí"], keys: ["dejar", "déjala", "aquí"], whisper: "Leaving something somewhere is dejar: «Quiero dejar mi bolsa aquí.»" },
    { by: C, say: "Hay tres taxis fuera. ¿Cuál cogemos?", means: "There are three taxis outside. Which one shall we take?", answers: ["Cualquier taxi", "Cualquiera", "Cualquier taxi está bien"], keys: ["cualquier", "cualquiera"], whisper: "Any one at all is cualquier: «Cualquier taxi.»", curve: true },
    { by: C, say: "La última vez pagué yo…", means: "Last time I paid…", answers: ["Esta vez pago yo", "Esta vez iré yo", "Vale, esta vez pago yo"], keys: ["vez"], whisper: "This time is esta vez: «Esta vez pago yo.»" },
  ], "¡Gracias! La próxima vez, invito yo."),
  sc("esh8", "home", "In scene: la cosa", "Forgot the word? Say la cosa and describe it, in a friend's kitchen.", [
    { by: C, say: "¿Qué necesitas?", means: "What do you need?", answers: ["La cosa para abrir la puerta", "La cosa para abrir", "Las llaves"], keys: ["cosa"], whisper: "Say what it's for: «La cosa para abrir la puerta.»" },
    { by: C, say: "¡Las llaves! Toma. ¿Y ahora?", means: "The keys! Here. And now?", answers: ["La cosa para beber", "Mira, la cosa para beber", "Un vaso"], keys: ["cosa", "beber", "vaso"], whisper: "Describe it: «La cosa para beber.»" },
    { by: C, say: "Un vaso, claro. ¿Y para la lista de la compra?", means: "A glass, of course. And for the shopping list?", answers: ["La cosa para escribir", "Un bolígrafo", "La cosa para escribir, por favor"], keys: ["cosa", "escribir"], whisper: "What it's for: «La cosa para escribir.»", curve: true },
    { by: C, say: "Un bolígrafo. ¡Hace mucho calor hoy!", means: "A pen. It's really hot today!", answers: ["Sí, la cosa grande y amarilla en el cielo", "La cosa amarilla en el cielo", "El sol"], keys: ["cosa", "cielo", "sol"], whisper: "Describe the sun: «La cosa grande y amarilla en el cielo.»" },
  ], "¡El sol! Jaja, hablas genial."),
  sc("esh9", "cafe", "In scene: 5 rules your teacher hasn't taught you", "Hace, qué tan grande, llevo… -ando and -ía, over coffee.", [
    { by: C, say: "¿Cuándo llegaste a Madrid?", means: "When did you arrive in Madrid?", answers: ["Hace una semana", "Hace tres semanas", "Hace un mes"], keys: ["hace"], whisper: "Ago is hace, at the front: «Hace una semana.»" },
    { by: C, say: "Pareces cansado. ¿Qué pasa?", means: "You look tired. What's up?", answers: ["Llevo tres horas trabajando", "Llevo dos horas estudiando", "Llevo todo el día trabajando"], keys: ["llevo"], whisper: "I've been doing it for: «Llevo tres horas trabajando.»" },
    { by: C, say: "Si tuvieras un millón de euros, ¿qué harías?", means: "If you had a million euros, what would you do?", answers: ["Viviría en España", "Viajaría", "Compraría una casa"], keys: ["viviría", "viajaría", "compraría"], whisper: "Would is -ía on the end: «Viviría en España.»", curve: true },
    { by: C, say: "¿Quieres algo de comer?", means: "Do you want something to eat?", answers: ["Comería, pero llevo tres horas trabajando", "Comería algo", "Sí, comería"], keys: ["comería"], whisper: "I would eat: «Comería algo.»" },
  ], "¡Pues venga, pedimos algo!"),
  sc("esh11", "pub", "In scene: he sido or he estado", "He sido for who you've been, he estado for how and where, in a bar.", [
    { by: C, say: "¿Has estado en España antes?", means: "Have you been to Spain before?", answers: ["He estado en Madrid", "Sí, he estado en Barcelona", "He estado en España"], keys: ["estado"], whisper: "Where you've been, he estado: «He estado en Madrid.»" },
    { by: C, say: "¿En qué has trabajado?", means: "What have you worked as?", answers: ["He sido profesor", "He sido estudiante", "He sido camarero"], keys: ["sido"], whisper: "Who you've been, he sido: «He sido profesor.»" },
    { by: C, say: "¡Tienes mala cara!", means: "You look rough!", answers: ["He estado cansado", "He estado trabajando mucho", "He estado enfermo"], keys: ["estado"], whisper: "How you've been, he estado: «He estado trabajando mucho.»", curve: true },
    { by: C, say: "¿Y cómo has estado este año?", means: "And how have you been this year?", answers: ["He estado bien", "He estado muy bien", "He estado feliz"], keys: ["estado"], whisper: "How you've been, he estado: «He estado bien.»" },
  ], "¡Me alegro! Otra ronda."),
  sc("esh12", "party", "In scene: bueno or bien", "Bueno for what something is like, bien for how it's done, at a karaoke party.", [
    { by: C, say: "¿Qué tal la comida?", means: "How's the food?", answers: ["La comida es buena", "Está muy buena", "Es muy buena"], keys: ["buena"], whisper: "What the food is like: «La comida es buena.»" },
    { by: C, say: "Mira, Natalia está cantando. ¿Qué te parece?", means: "Look, Natalia's singing. What do you think?", answers: ["Canta bien", "Canta muy bien", "Natalia canta bien"], keys: ["bien"], whisper: "How she sings: «Canta muy bien.»" },
    { by: C, say: "¡Te toca! ¿Cantas tú?", means: "Your turn! Will you sing?", answers: ["Canto mal", "No, canto muy mal", "Canto fatal"], keys: ["mal", "fatal"], whisper: "How you sing: «Canto mal.»", curve: true },
    { by: C, say: "¿Y la cerveza?", means: "And the beer?", answers: ["La cerveza es mala", "Es mala", "Está buena"], keys: ["mala", "buena"], whisper: "What it's like: «La cerveza es mala.»" },
  ], "¡Jaja! Pues bebe agua."),
  sc("esh13", "restaurant", "In scene: tú, te or ti", "Tú, te and ti over a dinner for two.", [
    { by: C, say: "¿Esta pizza es para mí?", means: "Is this pizza for me?", answers: ["Sí, te compré la pizza", "Es para ti", "Te compré la pizza"], keys: ["te", "ti"], whisper: "Te compré: «Te compré la pizza.»" },
    { by: C, say: "Estoy nervioso por el examen de mañana.", means: "I'm nervous about tomorrow's exam.", answers: ["Creo en ti", "Yo creo en ti"], keys: ["ti"], whisper: "After en, ti: «Creo en ti.»" },
    { say: "Este café es de parte de la casa.", means: "This coffee is on the house.", answers: ["Este café es para ti", "Para ti", "Es para ti"], keys: ["ti"], whisper: "Pass it on: «Este café es para ti.»", curve: true },
    { by: C, say: "¿Mañana vienes conmigo al cine?", means: "Are you coming to the cinema with me tomorrow?", answers: ["Sí, voy contigo", "Contigo", "Voy contigo"], keys: ["contigo"], whisper: "With you is contigo: «Sí, voy contigo.»" },
  ], "¡Qué bien! Hasta mañana."),
  sc("esh14", "party", "In scene: eres or estás", "Eres for who someone is, estás for how and where they are, at a party.", [
    { by: C, say: "Adivina mi trabajo: canto en un grupo.", means: "Guess my job: I sing in a band.", answers: ["Eres cantante", "¿Eres cantante?"], keys: ["eres", "cantante"], whisper: "Who someone is, eres: «Eres cantante.»" },
    { by: C, say: "¡Sí! ¿Y cómo me ves esta noche?", means: "Yes! And how do I look tonight?", answers: ["Estás feliz", "Estás muy feliz", "Estás cansado"], keys: ["estás"], whisper: "How they are, estás: «Estás feliz.»" },
    { by: C, say: "Llama mi madre. ¿Dónde le digo que estoy?", means: "My mum's calling. Where do I tell her I am?", answers: ["Estás en casa", "Dile que estás en casa", "Estás en una fiesta"], keys: ["estás"], whisper: "Where they are, estás: «Estás en casa.»", curve: true },
    { by: C, say: "¿Y qué estoy haciendo ahora?", means: "And what am I doing now?", answers: ["Estás bailando", "Estás bailando mal", "Estás cantando"], keys: ["estás", "bailando", "cantando"], whisper: "What they're doing, estás: «Estás bailando.»" },
  ], "¡Ven a bailar conmigo!"),
  sc("esh15", "home", "In scene: me, te, se", "I shaved, they bathed: the little word in front when it's done to yourself.", [
    { by: C, say: "¡Buenos días! ¡Qué guapo estás hoy!", means: "Morning! You look great today!", answers: ["Me afeité esta mañana", "Me afeité", "Gracias, me afeité"], keys: ["afeité"], whisper: "I shaved: «Me afeité esta mañana.»" },
    { by: C, say: "¿A qué hora te despertaste?", means: "What time did you wake up?", answers: ["Me desperté a las siete", "Me desperté temprano", "A las siete"], keys: ["desperté"], whisper: "I woke up: «Me desperté a las siete.»" },
    { by: C, say: "¿Y dónde están los niños?", means: "And where are the kids?", answers: ["Se bañaron en el mar", "Se bañaron", "Se están bañando"], keys: ["bañaron", "bañando"], whisper: "They bathed: «Se bañaron en el mar.»", curve: true },
    { by: C, say: "¿Y nosotros? ¿Vamos a la playa?", means: "And us? Shall we go to the beach?", answers: ["Sí, nos bañamos", "Vamos, nos bañamos", "Nos bañamos"], keys: ["bañamos"], whisper: "We'll have a swim: «Sí, nos bañamos.»" },
  ], "¡Venga, a la playa!"),
  sc("esh16", "pub", "In scene: asking questions with ¿?", "Same words, a rising voice: ask real questions in a bar.", [
    { by: C, say: "Vivo con mi perro, Max.", means: "I live with my dog, Max.", answers: ["¿Tienes un gato también?", "¿Tienes fotos?", "¿Tienes un perro?"], keys: ["tienes"], whisper: "Raise your voice at the end: «¿Tienes un gato también?»" },
    { by: C, say: "Esta noche hay una fiesta en mi casa.", means: "There's a party at my place tonight.", answers: ["¿Quieres venir a la fiesta conmigo?", "¿Puedo ir?", "¿Puedo ir contigo?"], keys: ["quieres", "puedo"], whisper: "Ask if you can come: «¿Puedo ir?»" },
    { by: C, say: "Tengo hambre…", means: "I'm hungry…", answers: ["¿Hay un bar cerca?", "¿Hay un restaurante cerca?", "¿Quieres comer algo?"], keys: ["hay", "quieres"], whisper: "Is there a…?: «¿Hay un bar cerca?»", curve: true },
    { by: C, say: "Sí, hay uno al lado. ¿Vamos ahora?", means: "Yes, there's one next door. Shall we go now?", answers: ["¿Tienes tiempo?", "Vale, ¿tienes tiempo?", "Sí, vamos"], keys: ["tienes", "vamos"], whisper: "Check they've got time: «¿Tienes tiempo?»" },
  ], "¡Claro! Vamos."),
  sc("esh17", "restaurant", "In scene: me, te, le, nos, les", "Say who it's for: I bought him the beer, she gave us the sweets.", [
    { by: C, say: "¿Quién pagó la cerveza de mi hermano?", means: "Who paid for my brother's beer?", answers: ["Le compré la cerveza", "Yo le compré la cerveza", "Le compré una cerveza"], keys: ["le"], whisper: "To him is le, in front: «Le compré la cerveza.»" },
    { by: C, say: "¿Y la pizza de antes?", means: "And the pizza earlier?", answers: ["Te compré la pizza", "Te la compré yo"], keys: ["te"], whisper: "For you is te: «Te compré la pizza.»" },
    { say: "Los niños de la mesa de al lado tienen caramelos.", means: "The kids at the next table have got sweets.", answers: ["Les di los dulces", "Les compré los dulces", "Nos dio los dulces"], keys: ["les", "nos"], whisper: "To them is les: «Les di los dulces.»", curve: true },
    { by: C, say: "¿Y el café de esta mañana?", means: "And this morning's coffee?", answers: ["Me compró un café", "Mi amigo me compró un café", "Me lo compró mi amigo"], keys: ["me"], whisper: "For me is me: «Me compró un café.»" },
  ], "¡Qué generosos sois!"),
  sc("esh18", "park", "In scene: al and del", "Fui al parque, vengo del estadio: a + el is al, de + el is del.", [
    { by: C, say: "¿Qué hiciste el sábado?", means: "What did you do on Saturday?", answers: ["Fui al parque", "Fui a la playa", "Fui a la fiesta"], keys: ["al", "fui"], whisper: "A + el melts into al: «Fui al parque.»" },
    { by: C, say: "¿De dónde vienes ahora?", means: "Where have you come from now?", answers: ["Vengo del estadio", "Vengo del trabajo", "Vengo del gimnasio"], keys: ["del", "vengo"], whisper: "De + el is del: «Vengo del estadio.»" },
    { by: C, say: "¡Empieza a llover!", means: "It's starting to rain!", answers: ["Voy a casa", "Me voy a casa", "Vamos al bar"], keys: ["casa", "bar"], whisper: "Head somewhere: «Vamos al bar.»", curve: true },
    { by: C, say: "¿Y mañana adónde vas?", means: "And where are you going tomorrow?", answers: ["Voy al estadio", "Voy a la playa", "Voy al cine"], keys: ["voy"], whisper: "Where you're going, with al: «Voy al estadio.»" },
  ], "¡Qué bien! Pásalo genial."),
  sc("esh19", "pub", "In scene: give your opinion", "Agree or disagree, then para mí, pienso que, en mi opinión.", [
    { by: C, say: "Para mí, España es el mejor país del mundo.", means: "For me, Spain is the best country in the world.", answers: ["Estoy de acuerdo", "No estoy de acuerdo", "Estoy de acuerdo, para mí España es el mejor país"], keys: ["acuerdo"], whisper: "Agree or disagree first: «Estoy de acuerdo.»" },
    { by: C, say: "¿Y cuál es el mejor país para ti?", means: "And which is the best country for you?", answers: ["Para mí, México es el mejor país", "Para mí, España es el mejor país", "Para mí, Inglaterra"], keys: ["para", "mí"], whisper: "Start with para mí: «Para mí, México es el mejor país.»" },
    { by: C, say: "¿Por qué? ¿Por la comida?", means: "Why? Because of the food?", answers: ["Pienso que la comida es muy rica", "Pienso que la comida es mejor", "Sí, pienso que la comida es muy rica"], keys: ["pienso"], whisper: "Carry on with pienso que: «Pienso que la comida es muy rica.»", curve: true },
    { by: C, say: "¿Y la gente?", means: "And the people?", answers: ["En mi opinión, la gente es superamable", "En mi opinión, la gente es muy simpática"], keys: ["opinión"], whisper: "Finish with en mi opinión: «En mi opinión, la gente es superamable.»" },
  ], "¡Me has convencido!"),
  sc("esh20", "cafe", "In scene: lo or la", "Glue -lo or -la onto the doing word: quiero comprarla, quiero beberlo.", [
    { by: C, say: "Mira esta taza. ¿Te gusta?", means: "Look at this mug. Do you like it?", answers: ["Quiero comprarla", "Sí, quiero comprarla", "La compro"], keys: ["comprarla", "compro"], whisper: "Taza is a la word: «Quiero comprarla.»" },
    { say: "Su café, ¿lo quiere con leche?", means: "Your coffee, do you want it with milk?", answers: ["Sí, quiero beberlo con leche", "Lo quiero con leche", "Sí, con leche"], keys: ["lo", "beberlo", "leche"], whisper: "Café is an el word: «Lo quiero con leche.»" },
    { by: C, say: "No puedo abrir esta botella.", means: "I can't open this bottle.", answers: ["Quiero abrirla", "Yo la abro", "Dámela, yo la abro"], keys: ["abrirla", "abro"], whisper: "Botella is a la word: «Yo la abro.»", curve: true },
    { by: C, say: "¿Y este libro? ¿Lo compras?", means: "And this book? Will you buy it?", answers: ["Lo compro", "Sí, lo compro", "Quiero comprarlo"], keys: ["lo", "comprarlo", "compro"], whisper: "Libro is an el word: «Lo compro.»" },
  ], "¡Perfecto! Vamos a pagar."),
  sc("esh21", "home", "In scene: 5 pairs not to confuse", "Buscar or encontrar, aprender or enseñar, at home.", [
    { by: C, say: "¿Qué haces?", means: "What are you doing?", answers: ["Quiero buscar mis llaves", "Busco mis llaves", "Estoy buscando mis llaves"], keys: ["buscar", "busco", "buscando"], whisper: "Look for is buscar: «Estoy buscando mis llaves.»" },
    { by: C, say: "¿Y? ¿Están en la mesa?", means: "And? Are they on the table?", answers: ["No puedo encontrar mis llaves", "No las encuentro", "Quiero encontrar mis llaves"], keys: ["encontrar", "encuentro"], whisper: "Find is encontrar: «No puedo encontrar mis llaves.»" },
    { by: C, say: "¡Aquí están! Oye, quiero aprender inglés.", means: "Here they are! Hey, I want to learn English.", answers: ["Quiero enseñar inglés", "Yo te enseño inglés", "Te enseño"], keys: ["enseñar", "enseño"], whisper: "Teach is enseñar: «Yo te enseño inglés.»", curve: true },
    { by: C, say: "¡Genial! ¿Y tú qué quieres aprender?", means: "Great! And what do you want to learn?", answers: ["Quiero aprender español", "¿Me enseñas español?", "Español"], keys: ["aprender", "enseñas", "español"], whisper: "Learn is aprender: «Quiero aprender español.»" },
  ], "¡Trato hecho!"),
  sc("esh22", "home", "In scene: a year of Spanish in 90 seconds", "Quick commands, and command + it: cómpralo, ábrela, at home.", [
    { by: C, say: "¡Llaman a la puerta!", means: "Someone's at the door!", answers: ["Ábrela", "Abre la puerta", "Ábrela, por favor"], keys: ["ábrela", "abre"], whisper: "Open it (la puerta): «¡Ábrela!»" },
    { by: C, say: "Es una pizza. ¡Qué hambre!", means: "It's a pizza. I'm starving!", answers: ["Cómela", "Cómela ya", "Come"], keys: ["cómela", "come"], whisper: "Eat it (la pizza): «¡Cómela!»" },
    { by: C, say: "¡Escucha! ¿Es nuestra canción?", means: "Listen! Is it our song?", answers: ["Escúchala", "Sí, escúchala", "Escucha"], keys: ["escúchala", "escucha"], whisper: "Listen to it (la canción): «¡Escúchala!»", curve: true },
    { by: C, say: "No hay pan.", means: "There's no bread.", answers: ["Cómpralo", "Cómpralo mañana", "Compra pan"], keys: ["cómpralo", "compra"], whisper: "Buy it (el pan): «¡Cómpralo!»" },
  ], "¡Vale, vale! Lo compro."),
  sc("esh23", "cafe", "In scene: caminaré and caminaría", "I will next to I would, plus qué tan, hace and al, in a café.", [
    { by: C, say: "¿Qué harás el año que viene?", means: "What will you do next year?", answers: ["Hablaré español", "Viajaré a España", "Hablaré español muy bien"], keys: ["hablaré", "viajaré"], whisper: "I will: «Hablaré español.»" },
    { by: C, say: "¿Y si pudieras vivir en cualquier sitio?", means: "And if you could live anywhere?", answers: ["Viviría en España", "Viviría en Madrid", "Viviría aquí"], keys: ["viviría"], whisper: "I would: «Viviría en España.»" },
    { by: C, say: "Me he comprado un piso.", means: "I've bought a flat.", answers: ["¿Qué tan grande es?", "¿Es grande?", "¡Qué bien! ¿Qué tan grande es?"], keys: ["grande", "tan"], whisper: "How big: «¿Qué tan grande es?»", curve: true },
    { by: C, say: "¿Cuándo empezaste a estudiar español?", means: "When did you start learning Spanish?", answers: ["Hace tres semanas", "Hace un año", "Hace dos meses"], keys: ["hace"], whisper: "Ago is hace: «Hace tres semanas.»" },
  ], "¡Pues hablas genial!"),
  sc("esh24", "pub", "In scene: era, fui, estaba, estuve", "Four ways to say I was, swapping stories in a bar.", [
    { by: C, say: "¿Qué hacías antes de venir aquí?", means: "What did you do before coming here?", answers: ["Era profesor", "Era estudiante", "Era camarero"], keys: ["era"], whisper: "Who you were: «Era profesor.»" },
    { by: C, say: "¿Y durante cuánto tiempo?", means: "And for how long?", answers: ["Fui profesor durante diez años", "Fui profesor durante cinco años", "Durante diez años"], keys: ["fui", "durante"], whisper: "With how long, fui: «Fui profesor durante diez años.»" },
    { by: C, say: "¿Dónde estabas la semana pasada? ¡No te vi!", means: "Where were you last week? I didn't see you!", answers: ["Estaba en Madrid", "Estuve en Madrid durante tres días", "Estaba en casa"], keys: ["estaba", "estuve"], whisper: "Where you were: «Estaba en Madrid.»", curve: true },
    { by: C, say: "¿Y ayer por la tarde?", means: "And yesterday afternoon?", answers: ["Estuve caminando durante dos horas", "Estaba caminando", "Estuve trabajando"], keys: ["estuve", "estaba"], whisper: "Doing something, and for how long: «Estuve caminando durante dos horas.»" },
  ], "¡Qué energía!"),
  sc("esh25", "pub", "In scene: debería haber, podría haber", "I should have, I could have: after the match, in a bar.", [
    { by: C, say: "¡Hemos perdido otra vez!", means: "We've lost again!", answers: ["Deberíamos haber ganado", "Podríamos haber ganado", "Debería haber ganado"], keys: ["deberíamos", "podríamos", "ganado"], whisper: "We should have won: «Deberíamos haber ganado.»" },
    { by: C, say: "¿Por qué no viniste al partido?", means: "Why didn't you come to the match?", answers: ["Debería haber salido antes", "Debería haber venido", "Podría haber venido"], keys: ["debería", "podría"], whisper: "I should have: «Debería haber venido.»" },
    { by: C, say: "¿Y por qué no contestaste mi mensaje?", means: "And why didn't you answer my message?", answers: ["Podría haber respondido", "Debería haber respondido", "Lo siento, debería haber respondido"], keys: ["respondido"], whisper: "I could have answered: «Lo siento, debería haber respondido.»", curve: true },
    { by: C, say: "Bueno, ¿qué tal el examen?", means: "Anyway, how was the exam?", answers: ["Debería haber estudiado", "Debería haber estudiado más", "Podría haber estudiado más"], keys: ["estudiado"], whisper: "I should have studied: «Debería haber estudiado más.»" },
  ], "¡Jaja! La próxima vez."),
  sc("esh26", "party", "In scene: tell a story and some gossip", "Primero, después, al final; me dijo, le dije: the gossip from the party.", [
    { by: C, say: "¿Qué tal la fiesta del viernes?", means: "How was Friday's party?", answers: ["Primero, fui a una fiesta", "Primero, estaba hablando con mi amigo", "Muy bien"], keys: ["primero", "fui", "estaba"], whisper: "Start with primero: «Primero, estaba hablando con mi amigo.»" },
    { by: C, say: "¿Y qué te dijo?", means: "And what did he tell you?", answers: ["Me dijo que Natalia tiene novio", "Me dijo un secreto"], keys: ["dijo"], whisper: "He told me that: «Me dijo que Natalia tiene novio.»" },
    { by: C, say: "¡No me digas! ¿Y tú qué le dijiste?", means: "No way! And what did you tell him?", answers: ["Le dije: ¡qué locura!", "Le dije que qué locura"], keys: ["dije", "locura"], whisper: "I told him: «Le dije: ¡qué locura!»", curve: true },
    { by: C, say: "¿Y luego?", means: "And then?", answers: ["Después, iba a bailar, pero estaba cansado", "Al final, fui a casa", "Después iba a bailar"], keys: ["después", "final", "casa"], whisper: "Finish with después and al final: «Al final, fui a casa.»" },
  ], "¡Qué historia!"),
  sc("esh27", "cafe", "In scene: estaba, estoy, estaré", "Yesterday, today and tomorrow with the -ing word, over coffee.", [
    { by: C, say: "¡Ayer no te vi!", means: "I didn't see you yesterday!", answers: ["Ayer estaba trabajando", "Estaba trabajando", "Ayer estaba estudiando"], keys: ["estaba"], whisper: "Yesterday I was…: «Ayer estaba trabajando.»" },
    { by: C, say: "¿Y hoy qué haces?", means: "And what are you doing today?", answers: ["Hoy estoy aprendiendo español", "Estoy estudiando", "Hoy estoy estudiando"], keys: ["estoy"], whisper: "Today I'm…: «Hoy estoy aprendiendo español.»" },
    { by: C, say: "¿Quedamos mañana?", means: "Shall we meet tomorrow?", answers: ["Mañana estaré viajando", "Lo siento, mañana estaré trabajando", "Mañana estaré trabajando"], keys: ["estaré"], whisper: "Tomorrow I'll be…: «Mañana estaré viajando.»", curve: true },
    { by: C, say: "¿Y el sábado por la noche?", means: "And Saturday night?", answers: ["Estaré bailando", "El sábado estaré bailando", "Estaré en una fiesta"], keys: ["estaré"], whisper: "What you'll be doing, estaré: «El sábado estaré bailando.»" },
  ], "¡Pues nos vemos en la fiesta!"),
  sc("esh28", "restaurant", "In scene: probar or intentar", "Probar a thing, intentar an action: trying new things at dinner.", [
    { say: "¿Ha probado nuestra paella?", means: "Have you tried our paella?", answers: ["No, quiero probar la paella", "Quiero probarla", "Quiero probar la comida"], keys: ["probar", "probarla"], whisper: "Try a thing, probar: «Quiero probar la paella.»" },
    { by: C, say: "¿Qué quieres hacer este verano?", means: "What do you want to do this summer?", answers: ["Quiero intentar nadar", "Quiero intentar hacer surf", "Quiero intentar conducir"], keys: ["intentar"], whisper: "Try to do something, intentar: «Quiero intentar nadar.»" },
    { say: "¿Quiere probar esta cerveza artesana?", means: "Would you like to try this craft beer?", answers: ["Sí, quiero probar la cerveza", "Sí, quiero probarla", "Vale, la pruebo"], keys: ["probar", "probarla", "pruebo"], whisper: "Try a thing, probar: «Sí, quiero probar la cerveza.»", curve: true },
    { by: C, say: "¡Tu español está mejorando mucho!", means: "Your Spanish is really improving!", answers: ["Intento hablar español todos los días", "Quiero intentar hablar español", "Gracias, lo intento"], keys: ["intento", "intentar"], whisper: "I try to speak: «Intento hablar español todos los días.»" },
  ], "¡Se nota!"),
  sc("esh29", "park", "In scene: acabo de, iba a, estoy, voy a", "Just now, the plan, how you feel, what's next: your afternoon in one sentence.", [
    { by: C, say: "¿Quieres un bocadillo?", means: "Do you want a sandwich?", answers: ["No, gracias, acabo de comer", "Acabo de comer"], keys: ["acabo"], whisper: "I've just eaten: «No, gracias, acabo de comer.»" },
    { by: C, say: "¿Vamos a correr?", means: "Shall we go for a run?", answers: ["Iba a correr, pero estoy cansado", "Iba a correr, pero estoy cansada", "Iba a correr"], keys: ["iba"], whisper: "I was going to: «Iba a correr, pero estoy cansado.»" },
    { by: C, say: "Entonces, ¿qué vas a hacer?", means: "So what are you going to do?", answers: ["Voy a dormir", "Voy a estudiar español", "Voy a ir a casa"], keys: ["voy"], whisper: "I'm going to: «Voy a dormir.»", curve: true },
    { by: C, say: "¡Cuéntame toda tu tarde en una frase!", means: "Tell me your whole afternoon in one sentence!", answers: ["Acabo de comer, e iba a correr, pero estoy cansado, así que voy a estudiar español", "Acabo de comer, e iba a correr, pero estoy cansada, así que voy a dormir"], keys: ["acabo", "iba", "voy"], whisper: "Join all four: «Acabo de comer, e iba a correr, pero estoy cansado, así que voy a dormir.»" },
  ], "¡Perfecto! Vete a dormir."),
  sc("esh30", "cafe", "In scene: se puede", "Se is people in general: can one pay by card, can one eat here?", [
    { say: "Hola, ¿qué te pongo?", means: "Hi, what can I get you?", answers: ["¿Se puede pagar con tarjeta?", "Un café, por favor. ¿Se puede pagar con tarjeta?"], keys: ["tarjeta", "puede"], whisper: "Can one pay by card?: «¿Se puede pagar con tarjeta?»" },
    { say: "Claro. ¿Para tomar aquí?", means: "Sure. To have here?", answers: ["¿Se puede comer aquí?", "Sí, ¿se puede comer aquí?"], keys: ["comer", "puede"], whisper: "Can one eat here?: «¿Se puede comer aquí?»" },
    { by: C, say: "¡Uf! Voy a fumar un cigarro.", means: "Phew! I'm going to have a cigarette.", answers: ["No se puede fumar aquí", "Aquí no se puede fumar"], keys: ["fumar", "puede"], whisper: "You can't smoke here: «No se puede fumar aquí.»", curve: true },
    { by: C, say: "Vale, vale. ¿Y esa puerta? ¿El baño?", means: "Okay, okay. And that door? The toilet?", answers: ["¿Se puede entrar?", "¿Puedo entrar?", "Pregunta: ¿se puede entrar?"], keys: ["entrar"], whisper: "Can one go in?: «¿Se puede entrar?»" },
  ], "¡Sí, es el baño!"),
  sc("esh31", "cafe", "In scene: stop saying yo quiero", "Order like a local in a Madrid café with ¿me das…?, ¿me pones…? and ¿tendrás…?.", [
    { say: "¡Hola! ¿Qué te pongo?", means: "Hi! What can I get you?", answers: ["¿Me pones un café con leche?", "¿Me das un café con leche?", "¿Me pones un café?"], keys: ["pones", "das"], whisper: "Order the natural way, not yo quiero: «¿Me pones un café con leche?»" },
    { by: C, say: "Tengo hambre. ¡Pide algo de comer, que yo no sé cómo!", means: "I'm hungry. Order something to eat, I don't know how!", answers: ["¿Me pones dos tostadas?", "¿Me das una tostada?", "¿Me pones una tostada?"], keys: ["pones", "das"], whisper: "Ask the waiter for toast: «¿Me pones dos tostadas?»" },
    { say: "Aquí tenéis. ¿Algo más?", means: "Here you go. Anything else?", answers: ["¿Tendrás salsa picante?", "¿Tendrás tomate?", "¿Tendrás aceite?"], keys: ["tendrás"], whisper: "Softly ask if they've got something: «¿Tendrás salsa picante?»", curve: true, aside: "¡A mí me encanta el picante!" },
    { by: C, say: "Yo quiero un zumo… ¿Cómo lo pido sin decir «yo quiero»?", means: "I want a juice… How do I order it without saying «yo quiero»?", answers: ["¿Me das un zumo de naranja, por favor?", "¿Me pones un zumo de naranja?", "¿Me das un zumo, por favor?"], keys: ["das", "pones"], whisper: "Upgrade yo quiero: «¿Me das un zumo de naranja, por favor?»" },
  ], "¡Marchando! Ahora mismo os lo traigo."),
  sc("esh32", "park", "In scene: 10 everyday commands", "Relájate, olvídalo, déjalo, apúrate: calm your friend down, then run for the bus.", [
    { by: C, say: "¡Uf! Mañana tengo un examen y estoy nerviosísimo.", means: "Ugh! I've got an exam tomorrow and I'm so nervous.", answers: ["Relájate", "Relájate, todo va a ir bien", "Tranquilo, relájate"], keys: ["relájate", "relajate"], whisper: "Tell them to relax, with -te on the end: «Relájate.»" },
    { by: C, say: "Perdona, se me olvidó traer tu libro.", means: "Sorry, I forgot to bring your book.", answers: ["Olvídalo", "No pasa nada, olvídalo", "Olvídalo, no importa"], keys: ["olvídalo", "olvidalo"], whisper: "Tell them to forget it, with -lo on the end: «Olvídalo.»" },
    { by: C, say: "¿Y esta botella rota? La recojo…", means: "And this broken bottle? I'll pick it up…", answers: ["¡Déjalo!", "Déjalo, no la toques", "Déjala"], keys: ["déjalo", "dejalo", "déjala", "dejala"], whisper: "Tell them to leave it: «¡Déjalo!»", curve: true },
    { by: C, say: "¡El autobús sale en dos minutos y no encuentro mis llaves!", means: "The bus leaves in two minutes and I can't find my keys!", answers: ["¡Apúrate!", "¡Venga, vamos!", "¡Date prisa!"], keys: ["apúrate", "apurate", "venga", "prisa"], whisper: "Tell them to hurry up: «¡Apúrate!»" },
  ], "¡Ya voy, ya voy! ¡Corre!"),
  sc("esh33", "cafe", "In scene: entiendo or comprendo", "Over coffee: get the problem (entiendo), stop the fast waiter (no entiendo), and be there for your friend (te comprendo).", [
    { by: C, say: "Mira, el problema es que mi jefe quiere que trabaje el sábado.", means: "Look, the problem is my boss wants me to work on Saturday.", answers: ["Entiendo el problema", "Ah, entiendo", "Entiendo"], keys: ["entiendo"], whisper: "Show you get it, the everyday way: «Entiendo el problema.»" },
    { say: "¿Y el bocadillo lo queréis con pan integral o blanco?", means: "And do you want the sandwich on wholemeal or white bread?", answers: ["Perdona, no entiendo", "No entiendo. Más despacio, por favor", "Perdona, ¿más despacio?"], keys: ["entiendo", "despacio"], whisper: "The waiter's too fast. Say you don't understand: «Perdona, no entiendo.»", curve: true },
    { by: C, say: "Y encima, mi abuela está en el hospital… Estoy muy triste.", means: "And on top of that, my grandma's in hospital… I'm really sad.", answers: ["Te comprendo", "Comprendo cómo te sientes", "Lo comprendo"], keys: ["comprendo"], whisper: "The deeper one, with feeling: «Te comprendo.»" },
    { by: C, say: "Gracias. ¿Entiendes por qué no quiero trabajar el sábado?", means: "Thanks. Do you understand why I don't want to work on Saturday?", answers: ["Sí, lo entiendo", "Claro que lo entiendo", "Lo comprendo perfectamente"], keys: ["entiendo", "comprendo"], whisper: "Yes, you get it: «Sí, lo entiendo.»" },
  ], "Gracias por escucharme. Eres un sol."),
  sc("esh34", "party", "In scene: buy thinking time", "At a party, tricky questions come fast. Keep the floor with bueno, es que, digamos and o sea.", [
    { by: C, say: "¿Y tú qué opinas de la comida inglesa?", means: "And what do you think of English food?", answers: ["Bueno, depende", "A ver, depende", "Pues, más o menos"], keys: ["bueno", "depende", "pues", "ver"], whisper: "Buy a second, then answer: «Bueno, depende.»" },
    { by: C, say: "¿Por qué llegaste tan tarde?", means: "Why did you get here so late?", answers: ["Es que había mucho tráfico", "Es que estaba trabajando", "Es que perdí el autobús"], keys: ["tráfico", "trabajando", "autobús"], whisper: "Start your excuse with es que: «Es que había mucho tráfico.»" },
    { by: C, say: "¡Rápido! ¿Cuánto cuesta un piso en Londres?", means: "Quick! How much is a flat in London?", answers: ["A ver, digamos dos mil libras", "Digamos dos mil libras al mes", "Pues, digamos mucho"], keys: ["digamos"], whisper: "Buy time, then guess: «A ver, digamos dos mil libras.»", curve: true, tones: [{ tone: "polite", say: "A ver, déjame pensar… digamos dos mil libras", means: "Let's see, let me think… let's say two thousand pounds", reply: "Uf, ¡qué caro!" }, { tone: "firm", say: "Digamos dos mil libras, como mínimo", means: "Let's say two thousand pounds, at least", reply: "¿Como mínimo? ¡Madre mía!" }, { tone: "casual", say: "Pues… ¡un riñón, tío!", means: "Well… an arm and a leg, mate!", reply: "¡Jajaja! Ya me imagino." }] },
    { by: C, say: "¿Y te gusta vivir allí?", means: "And do you like living there?", answers: ["O sea, no está mal", "Bueno, más o menos", "Pues sí, me encanta"], keys: ["sea", "bueno", "pues"], whisper: "Soften it: «O sea, no está mal.»" },
  ], "¡Jaja! Hablas como un español."),
  sc("esh35", "restaurant", "In scene: the wrong dish", "The waiter brings the wrong dish, then a bill that's too high. Fix both, politely.", [
    { say: "Aquí tenéis: ¡la carne!", means: "Here you go: the meat!", answers: ["Perdona, creo que hay un error", "Perdone, creo que hay un error", "Perdona, esto no es lo que pedí"], keys: ["error", "pedí"], whisper: "Politely flag it: «Perdona, creo que hay un error.»" },
    { say: "¿Ah, sí? ¿Qué pediste?", means: "Oh really? What did you order?", answers: ["Pedí el pescado, no la carne", "Pedí el pescado", "El pescado, no la carne"], keys: ["pescado"], whisper: "Say what you ordered: «Pedí el pescado, no la carne.»" },
    { by: C, say: "¿Y no le vas a pedir que te lo cambie?", means: "Aren't you going to ask him to change it?", answers: ["Perdona, ¿me lo podrías cambiar?", "¿Me lo podrías cambiar?", "¿Me lo puedes cambiar?"], keys: ["cambiar"], whisper: "Ask the waiter for the fix: «Perdona, ¿me lo podrías cambiar?»" },
    { say: "Aquí tenéis la cuenta: noventa euros.", means: "Here's the bill: ninety euros.", answers: ["¿Puedes revisar la cuenta?", "Perdona, no tomamos el vino", "¿Podrías revisar la cuenta?"], keys: ["revisar", "vino"], whisper: "Ask them to check the bill: «¿Puedes revisar la cuenta?»", curve: true, aside: "¿Noventa? ¡Pero si no tomamos el vino!", tones: [{ tone: "polite", say: "Perdona, ¿podrías revisar la cuenta? Creo que hay un error", means: "Sorry, could you check the bill? I think there's a mistake", reply: "¡Claro! Ahora mismo lo miro." }, { tone: "firm", say: "Esto no está bien: no tomamos el vino", means: "This isn't right: we didn't have the wine", reply: "Tiene razón, disculpe. Lo quito ahora mismo." }, { tone: "casual", say: "Oye, ¿y este vino? ¡Si no lo pedimos!", means: "Hey, what's this wine? We didn't even order it!", reply: "¡Uy, qué despiste! Perdona, ahora lo cambio." }] },
  ], "¡Tienes razón, perdón! Son setenta. Y el postre, invita la casa."),
  sc("esh36", "home", "In scene: what do you mean?", "Your friend rambles about the weekend and their cat. Check what they mean and pull it back on track.", [
    { by: C, say: "El sábado no puedo… bueno, el finde, ya sabes.", means: "I can't do Saturday… well, the weekend, you know.", answers: ["¿Te refieres al sábado?", "¿Te refieres al finde?", "O sea, ¿no vienes?"], keys: ["refieres", "sea"], whisper: "Check what they mean: «¿Te refieres al finde?»" },
    { by: C, say: "Sí… es que mi gato está malo, y el veterinario dice que come demasiado, y…", means: "Yes… it's that my cat's ill, and the vet says he eats too much, and…", answers: ["O sea, ¿lo que quieres decir es que no vienes?", "O sea, ¿que no vienes?", "Entonces, ¿no vienes?"], keys: ["sea", "vienes"], whisper: "Check you've got it: «O sea, ¿lo que quieres decir es que no vienes?»" },
    { by: C, say: "¡Ay, perdona! Me he liado. ¿De qué estábamos hablando?", means: "Oh, sorry! I got sidetracked. What were we talking about?", answers: ["Bueno, a lo que iba: la fiesta", "A lo que iba, la fiesta del sábado", "El caso es que la fiesta es el sábado"], keys: ["iba", "caso"], whisper: "Bring it back: «Bueno, a lo que iba: la fiesta.»", curve: true, tones: [{ tone: "polite", say: "Bueno, a lo que iba: la fiesta del sábado", means: "Anyway, as I was saying: Saturday's party", reply: "¡Ah, sí, la fiesta! Perdona." }, { tone: "firm", say: "Vale, pero centrémonos: la fiesta", means: "OK, but let's focus: the party", reply: "Vale, vale, me centro." }, { tone: "casual", say: "¡Tío, la fiesta! Que te vas por las ramas", means: "Mate, the party! You're going off on a tangent", reply: "¡Jaja, es verdad! La fiesta." }] },
    { by: C, say: "Vale, vale. ¿Y al final qué pasó con tus llaves ayer?", means: "OK, OK. And in the end, what happened with your keys yesterday?", answers: ["Total, que me fui a casa", "El caso es que perdí las llaves", "Total, que las encontré"], keys: ["total", "caso"], whisper: "Get to the point: «Total, que me fui a casa.»" },
  ], "¡Jaja! Vale, nos vemos en la fiesta."),
  sc("esh37", "park", "In scene: plans change", "You have to cancel the cinema, find another day, and give your friend some advice.", [
    { by: C, say: "Oye, ¿seguimos con el plan del cine esta tarde?", means: "Hey, are we still on for the cinema this afternoon?", answers: ["Lo siento, me ha surgido algo", "Perdona, me ha surgido algo", "Lo siento, me surgió algo"], keys: ["surgido", "surgió"], whisper: "Cancel the classic way: «Lo siento, me ha surgido algo.»" },
    { by: C, say: "Vaya… ¿y cuándo quedamos?", means: "Oh well… so when shall we meet?", answers: ["¿Lo dejamos para el lunes?", "¿Podemos cambiarlo al viernes?", "¿Lo dejamos para mañana?"], keys: ["dejamos", "cambiarlo"], whisper: "Suggest another day: «¿Lo dejamos para el lunes?»" },
    { by: C, say: "El lunes tampoco puedo. ¡Y encima me duele mucho la cabeza!", means: "I can't do Monday either. And on top of that, I've got a terrible headache!", answers: ["Yo que tú, iría al médico", "Yo que tú, me iría a casa", "Lo mejor sería descansar"], keys: ["iría", "mejor"], whisper: "Give advice: «Yo que tú, iría al médico.»", curve: true, tones: [{ tone: "polite", say: "Yo que tú, iría al médico", means: "If I were you, I'd go to the doctor", reply: "Sí, creo que tienes razón." }, { tone: "firm", say: "Lo mejor sería ir al médico hoy mismo", means: "The best thing would be to go to the doctor today", reply: "Vale, vale, ahora pido cita." }, { tone: "casual", say: "Tío, vete a casa y descansa", means: "Mate, go home and rest", reply: "Sí, me voy al sofá." }] },
    { by: C, say: "Tienes razón. Entonces, ¿cuándo te viene bien?", means: "You're right. So when suits you?", answers: ["¿Qué tal el sábado?", "El sábado me viene bien", "¿Lo dejamos para el sábado?"], keys: ["sábado"], whisper: "Offer a day: «¿Qué tal el sábado?»" },
  ], "¡Perfecto! El sábado, cine. ¡Y palomitas!"),
];
