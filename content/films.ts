/**
 * Cine (19 Dec, the owner: "what about watching animated films?"): short animated scenes drawn by Loop Deck itself —
 * its own characters and streets, nothing copied from any film. The phone's own voices speak the lines (no recordings,
 * no cost per play); subtitles follow along, a tap shows the translation, and before a few lines the film stops and
 * asks what comes next. Six films per course since 20 Dec, each pair mirroring the other: Spanish in a Spanish old town, English in
 * London. Episode 1 is set in the town from Directions, with the same streets and landmarks.
 */
import type { HotPrompt } from "@/lib/hotseat";

export type Pose = "idle" | "wave" | "point-left" | "point-right" | "point-ahead" | "think" | "shrug" | "nod" | "laugh";
export type Look = { name: string; skin: string; hair: string; hairStyle: "bob" | "short" | "ponytail" | "curly"; jacket: string; trousers: string; beard?: boolean; glasses?: boolean; backpack?: boolean;
  /** 20 Dec: so the characters don't all look alike. Height is a scale (1 = usual); workers get an apron or uniform. */
  height?: number;
  outfit?: "apron" | "uniform" | "coat" | "skirt";
  apron?: string;
  hat?: "cap" | "beanie" | "sunhat";
  hatColour?: string;
};
export type Beat = {
  who: "local" | "visitor";
  text: string;
  /** The translation into the learner's own language. */
  tr: string;
  pose?: Pose;
  /** Stop before this line: "what will they say next?" (options in the language being learned; a = the right one). */
  guess?: { o: string[]; a: number };
  /** Something happens on screen with this line: a camera flash. */
  fx?: "flash";
};
export type Film = {
  id: string;
  lang: "es" | "en";
  title: string;
  level: string;
  /** Where it happens: each film has its own place (20 Dec). */
  set: "oldtown" | "london" | "cafe" | "market" | "plaza" | "riverside" | "park" | "hotel" | "home" | "office" | "station" | "clinic" | "shop";
  summary: string;
  cast: { local: Look & { voice: "a" | "b"; sex: "f" | "m" }; visitor: Look & { voice: "a" | "b"; sex: "f" | "m" } };
  /** Four phrases to listen out for. */
  phrases: { phrase: string; meaning: string }[];
  beats: Beat[];
  /** Each question points at the line that answers it, so it can be watched again from there. */
  checks: { q: string; o: string[]; a: number; at: number }[];
  hot: HotPrompt[];
};

const LUCIA: Look & { voice: "a" | "b"; sex: "f" | "m" } = { name: "Lucía", skin: "#e3a77c", hair: "#3b2416", hairStyle: "bob", jacket: "#2a9d8f", trousers: "#264653", glasses: true, voice: "a", sex: "f" };
const TOM: Look & { voice: "a" | "b"; sex: "f" | "m" } = { name: "Tom", skin: "#f2c9a6", hair: "#c4622d", hairStyle: "short", jacket: "#e76f51", trousers: "#3d5a80", backpack: true, voice: "b", sex: "m" };
const PRIYA: Look & { voice: "a" | "b"; sex: "f" | "m" } = { name: "Priya", skin: "#b9825a", hair: "#1c1414", hairStyle: "ponytail", jacket: "#9d2449", trousers: "#2b2d42", voice: "a", sex: "f" };
const DIEGO: Look & { voice: "a" | "b"; sex: "f" | "m" } = { name: "Diego", skin: "#d9a066", hair: "#2a1a10", hairStyle: "curly", jacket: "#588157", trousers: "#344e41", beard: true, backpack: true, voice: "b", sex: "m" };

// 20 Dec (the owner: "it says short films, but there's only one film"): five more each, the same everyday stories in
// both courses, so a class can watch them side by side. More faces, so it isn't always the same two people.
const CARMEN: Look & { voice: "a" | "b"; sex: "f" | "m" } = { name: "Carmen", skin: "#c68a5c", hair: "#1b1b1b", hairStyle: "ponytail", jacket: "#e9c46a", trousers: "#264653", voice: "a", sex: "f" };
const BEN: Look & { voice: "a" | "b"; sex: "f" | "m" } = { name: "Ben", skin: "#f1c9a5", hair: "#e3b860", hairStyle: "short", jacket: "#457b9d", trousers: "#2b2d42", glasses: true, voice: "b", sex: "m" };
const PACO: Look & { voice: "a" | "b"; sex: "f" | "m" } = { name: "Paco", skin: "#d9a066", hair: "#6b4423", hairStyle: "short", jacket: "#bc6c25", trousers: "#283618", beard: true, voice: "a", sex: "m" };
const SAM: Look & { voice: "a" | "b"; sex: "f" | "m" } = { name: "Sam", skin: "#8d5a3b", hair: "#120c09", hairStyle: "short", jacket: "#06d6a0", trousers: "#344e41", backpack: true, voice: "b", sex: "m" };
const EMMA: Look & { voice: "a" | "b"; sex: "f" | "m" } = { name: "Emma", skin: "#ffdbac", hair: "#a0522d", hairStyle: "bob", jacket: "#8338ec", trousers: "#22223b", voice: "b", sex: "f" };
const OLLIE: Look & { voice: "a" | "b"; sex: "f" | "m" } = { name: "Ollie", skin: "#ffdbac", hair: "#e3b860", hairStyle: "short", jacket: "#264653", trousers: "#2b2d42", voice: "a", sex: "m" };
const SOFIA: Look & { voice: "a" | "b"; sex: "f" | "m" } = { name: "Sofía", skin: "#e0ac69", hair: "#2b1b12", hairStyle: "curly", jacket: "#f4a261", trousers: "#3d405b", backpack: true, voice: "b", sex: "f" };
const MATEO: Look & { voice: "a" | "b"; sex: "f" | "m" } = { name: "Mateo", skin: "#c68a5c", hair: "#120c09", hairStyle: "short", jacket: "#0077b6", trousers: "#344e41", backpack: true, voice: "b", sex: "m" };
const GRACE: Look & { voice: "a" | "b"; sex: "f" | "m" } = { name: "Grace", skin: "#6f4e37", hair: "#1b1b1b", hairStyle: "curly", jacket: "#2a9d8f", trousers: "#3d405b", outfit: "apron", apron: "#e9edc9", hat: "cap", hatColour: "#d62828", height: 1.06, voice: "a", sex: "f" };
const MARTA: Look & { voice: "a" | "b"; sex: "f" | "m" } = { name: "Marta", skin: "#a1665e", hair: "#3b2416", hairStyle: "curly", jacket: "#f15bb5", trousers: "#3d405b", voice: "b", sex: "f" };

export const FILMS: Film[] = [
  {
    id: "es_cine_001_perdido",
    lang: "es",
    title: "Perdido en la ciudad",
    level: "A2–B1",
    set: "oldtown",
    summary: "Tom is visiting a Spanish town and can't find the cathedral. Lucía gives him directions, and a tip for afterwards.",
    cast: { local: LUCIA, visitor: TOM },
    phrases: [
      { phrase: "Creo que me he perdido.", meaning: "I think I'm lost." },
      { phrase: "Unos diez minutos andando.", meaning: "About ten minutes on foot." },
      { phrase: "Siga todo recto hasta…", meaning: "Go straight on to…" },
      { phrase: "Está enfrente.", meaning: "It's opposite." },
    ],
    beats: [
      { who: "visitor", text: "Perdone, ¿me puede ayudar? Creo que me he perdido.", tr: "Excuse me, can you help me? I think I'm lost.", pose: "wave" },
      { who: "local", text: "¡Claro! ¿Adónde quiere ir?", tr: "Of course! Where do you want to go?", pose: "nod" },
      { who: "visitor", text: "Busco la catedral. ¿Está lejos?", tr: "I'm looking for the cathedral. Is it far?", pose: "think" },
      { who: "local", text: "No, está cerca. Unos diez minutos andando.", tr: "No, it's close. About ten minutes on foot.", pose: "shrug" },
      { who: "local", text: "Siga todo recto por esta calle hasta el semáforo.", tr: "Go straight on along this street to the traffic lights.", pose: "point-ahead" },
      { who: "visitor", text: "¿Hasta el semáforo? Vale.", tr: "To the traffic lights? OK.", pose: "nod" },
      {
        who: "local",
        text: "Allí, gire a la izquierda, en la calle del Sol.",
        tr: "There, turn left into calle del Sol.",
        pose: "point-left",
        guess: { o: ["Allí, gire a la izquierda.", "Allí, compre una entrada.", "Allí, espere el autobús."], a: 0 },
      },
      { who: "visitor", text: "Calle del Sol… ¿Y luego?", tr: "Calle del Sol… And then?", pose: "think" },
      { who: "local", text: "Luego cruce la plaza. La catedral está enfrente, al lado del teatro.", tr: "Then cross the square. The cathedral is opposite, next to the theatre.", pose: "point-right" },
      { who: "visitor", text: "¡Perfecto! ¿Y hay una cafetería por allí? Necesito un café.", tr: "Perfect! And is there a café near there? I need a coffee.", pose: "laugh" },
      {
        who: "local",
        text: "Sí, en la plaza hay una muy buena. Pruebe el chocolate con churros.",
        tr: "Yes, there's a very good one in the square. Try the hot chocolate with churros.",
        pose: "nod",
        guess: { o: ["No, aquí no hay catedral.", "Sí, en la plaza hay una muy buena.", "Sí, a las ocho de la mañana."], a: 1 },
      },
      { who: "visitor", text: "¡Qué buena idea! Muchísimas gracias.", tr: "What a good idea! Thank you so much.", pose: "wave" },
      { who: "local", text: "De nada. ¡Que lo pase bien!", tr: "You're welcome. Have a good time!", pose: "wave" },
    ],
    checks: [
      { q: "¿Qué busca Tom?", o: ["La estación", "La catedral", "El teatro"], a: 1, at: 2 },
      { q: "¿Dónde gira a la izquierda?", o: ["En la plaza", "En el puente", "En el semáforo"], a: 2, at: 6 },
      { q: "¿Qué le recomienda Lucía?", o: ["El chocolate con churros", "Un taxi", "El museo"], a: 0, at: 10 },
    ],
    hot: [
      { prompt: "Explica cómo llegar de tu casa a tu cafetería favorita.", model: "Sales de casa y sigues todo recto hasta el semáforo. Allí giras a la izquierda. La cafetería está enfrente del parque, al lado de una farmacia.", cues: ["sigue todo recto", "gira a la…", "está enfrente de", "al lado de"] },
      { prompt: "Cuenta una vez que te perdiste en una ciudad.", model: "Una vez me perdí en Madrid. Busqué la estación, pero no la encontraba. Al final pregunté a una señora y me ayudó.", cues: ["me perdí", "buscaba…", "pregunté a…", "al final"] },
    ],
  },
  {
    id: "en_cine_001_lost",
    lang: "en",
    title: "Lost in London",
    level: "A2–B1",
    set: "london",
    summary: "Diego está de visita en Londres y no encuentra la estación. Priya le explica cómo llegar, y le da un consejo para después.",
    cast: { local: PRIYA, visitor: DIEGO },
    phrases: [
      { phrase: "I think I'm lost.", meaning: "Creo que me he perdido." },
      { phrase: "It's about a ten-minute walk.", meaning: "Son unos diez minutos andando." },
      { phrase: "Go straight down this road…", meaning: "Sigue todo recto por esta calle…" },
      { phrase: "It's opposite the bank.", meaning: "Está enfrente del banco." },
    ],
    beats: [
      { who: "visitor", text: "Excuse me, could you help me? I think I'm lost.", tr: "Perdona, ¿me puedes ayudar? Creo que me he perdido.", pose: "wave" },
      { who: "local", text: "Of course! Where are you trying to get to?", tr: "¡Claro! ¿Adónde quieres ir?", pose: "nod" },
      { who: "visitor", text: "I'm looking for the station. Is it far?", tr: "Busco la estación. ¿Está lejos?", pose: "think" },
      { who: "local", text: "Not really. It's about a ten-minute walk.", tr: "No mucho. Son unos diez minutos andando.", pose: "shrug" },
      { who: "local", text: "Go straight down this road until you get to the traffic lights.", tr: "Sigue todo recto por esta calle hasta el semáforo.", pose: "point-ahead" },
      { who: "visitor", text: "The traffic lights? OK.", tr: "¿Hasta el semáforo? Vale.", pose: "nod" },
      {
        who: "local",
        text: "Then turn left into Church Road.",
        tr: "Luego gira a la izquierda en Church Road.",
        pose: "point-left",
        guess: { o: ["Then turn left into Church Road.", "Then buy a ticket.", "Then wait for the bus."], a: 0 },
      },
      { who: "visitor", text: "Church Road… and then?", tr: "Church Road… ¿y luego?", pose: "think" },
      { who: "local", text: "Keep going past the park. The station's on your right, opposite the bank.", tr: "Sigue y pasa el parque. La estación está a la derecha, enfrente del banco.", pose: "point-right" },
      { who: "visitor", text: "Brilliant! Is there anywhere to get a coffee near there?", tr: "¡Genial! ¿Hay algún sitio para tomar un café por allí?", pose: "laugh" },
      {
        who: "local",
        text: "There's a lovely little café right outside. Try the carrot cake.",
        tr: "Hay una cafetería pequeña muy maja justo enfrente. Prueba la tarta de zanahoria.",
        pose: "nod",
        guess: { o: ["No, there's no station here.", "There's a lovely little café right outside.", "Yes, at eight in the morning."], a: 1 },
      },
      { who: "visitor", text: "Good idea! Thanks so much.", tr: "¡Buena idea! Muchas gracias.", pose: "wave" },
      { who: "local", text: "No worries. Enjoy your day!", tr: "De nada. ¡Que pases un buen día!", pose: "wave" },
    ],
    checks: [
      { q: "What is Diego looking for?", o: ["The cathedral", "The station", "The bank"], a: 1, at: 2 },
      { q: "Where does he turn left?", o: ["At the park", "At the station", "At the traffic lights"], a: 2, at: 6 },
      { q: "What does Priya suggest?", o: ["The carrot cake", "A taxi", "The museum"], a: 0, at: 10 },
    ],
    hot: [
      { prompt: "Explain how to get from your home to your favourite café.", model: "From my house, you go straight on to the traffic lights and turn left. The café's opposite the park, next to a chemist's.", cues: ["go straight on", "turn left/right", "it's opposite", "next to"] },
      { prompt: "Tell me about a time you got lost in a city.", model: "Once I got lost in London. I was looking for the station, but I couldn't find it. In the end I asked a woman and she helped me.", cues: ["I got lost", "I was looking for…", "I asked…", "in the end"] },
    ],
  },
  {
    id: "es_cine_002_cafe",
    lang: "es",
    title: "Un café, por favor",
    level: "A1–A2",
    set: "cafe",
    summary: "Ben sits down in a busy café one morning. Carmen takes his order, and there's a small mix-up with the bill.",
    cast: { local: { ...CARMEN, outfit: "apron", apron: "#fefae0", voice: "a" }, visitor: { ...BEN, voice: "b" } },
    phrases: [
      { phrase: "¿Qué le pongo?", meaning: "What can I get you?" },
      { phrase: "Para mí, un café con leche.", meaning: "A white coffee for me." },
      { phrase: "¿Algo de comer?", meaning: "Anything to eat?" },
      { phrase: "¿Me trae la cuenta?", meaning: "Could you bring me the bill?" },
    ],
    beats: [
      { who: "local", text: "¡Buenos días! ¿Qué le pongo?", tr: "Good morning! What can I get you?", pose: "wave" },
      { who: "visitor", text: "Buenos días. Para mí, un café con leche, por favor.", tr: "Good morning. A white coffee for me, please.", pose: "nod" },
      { who: "local", text: "Muy bien. ¿Algo de comer?", tr: "Very good. Anything to eat?", pose: "idle" },
      { who: "visitor", text: "Sí, ¿qué tienen?", tr: "Yes, what have you got?", pose: "think" },
      { who: "local", text: "Tenemos tostadas, cruasanes y tortilla de patatas.", tr: "We've got toast, croissants and Spanish omelette.", pose: "point-right" },
      { who: "visitor", text: "Pues una tostada con tomate, por favor.", tr: "Then toast with tomato, please.", pose: "nod", guess: { o: ["Pues una tostada con tomate, por favor.", "Pues un billete de ida y vuelta.", "Pues una habitación doble."], a: 0 } },
      { who: "local", text: "¡Marchando!", tr: "Coming right up!", pose: "laugh" },
      { who: "visitor", text: "Perdone, ¿me trae la cuenta, por favor?", tr: "Excuse me, could you bring me the bill, please?", pose: "wave" },
      { who: "local", text: "Son cuatro euros con cincuenta.", tr: "That's four euros fifty.", pose: "idle" },
      { who: "visitor", text: "¿Cuatro cincuenta? Creo que hay un error: solo he tomado un café y una tostada.", tr: "Four fifty? I think there's a mistake: I've only had a coffee and toast.", pose: "think" },
      { who: "local", text: "¡Ay, perdone! Es la cuenta de otra mesa. Son tres euros.", tr: "Oh, sorry! That's another table's bill. It's three euros.", pose: "shrug", guess: { o: ["¡Ay, perdone! Es la cuenta de otra mesa.", "Sí, la catedral está enfrente.", "No, el tren sale a las ocho."], a: 0 } },
      { who: "visitor", text: "No pasa nada. Aquí tiene, quédese con el cambio.", tr: "No problem. Here you go, keep the change.", pose: "nod" },
      { who: "local", text: "¡Muchas gracias! ¡Que tenga un buen día!", tr: "Thank you very much! Have a good day!", pose: "wave" },
    ],
    checks: [
      { q: "¿Qué toma Ben para beber?", o: ["Un zumo", "Un café con leche", "Un té"], a: 1, at: 1 },
      { q: "¿Qué come?", o: ["Una tostada con tomate", "Tortilla", "Un cruasán"], a: 0, at: 5 },
      { q: "¿Cuánto paga al final?", o: ["Cuatro euros con cincuenta", "Tres euros", "Cinco euros"], a: 1, at: 10 },
    ],
    hot: [
      { prompt: "Pide tu desayuno ideal en una cafetería.", model: "Para mí, un café con leche y una tostada con tomate, por favor. Y un zumo de naranja, si tienen.", cues: ["para mí…", "¿tienen…?", "por favor", "la cuenta"] },
      { prompt: "Explica un error con una cuenta y cómo lo resolviste.", model: "Una vez en un restaurante me cobraron dos postres, pero solo comí uno. Se lo dije al camarero y lo cambió enseguida.", cues: ["me cobraron…", "se lo dije a…", "lo cambió", "al final"] },
    ],
  },
  {
    id: "es_cine_003_foto",
    lang: "es",
    title: "¿Me hace una foto?",
    level: "A1–A2",
    set: "plaza",
    summary: "Sam asks Paco to take a photo in the square. They end up chatting about where they're from.",
    cast: { local: { ...PACO, hat: "sunhat", height: 0.94, voice: "a" }, visitor: { ...SAM, hat: "cap", hatColour: "#06d6a0", height: 1.08, voice: "b" } },
    phrases: [
      { phrase: "¿Me puede hacer una foto?", meaning: "Could you take a photo of me?" },
      { phrase: "Un poco más a la izquierda.", meaning: "A bit more to the left." },
      { phrase: "¿De dónde es?", meaning: "Where are you from?" },
      { phrase: "¡Que disfrute del viaje!", meaning: "Enjoy your trip!" },
    ],
    beats: [
      { who: "visitor", text: "Perdone, ¿me puede hacer una foto?", tr: "Excuse me, could you take a photo of me?", pose: "wave" },
      { who: "local", text: "¡Claro! ¿Con la catedral detrás?", tr: "Of course! With the cathedral behind you?", pose: "nod" },
      { who: "visitor", text: "Sí, por favor. Hay que pulsar aquí.", tr: "Yes, please. You press here.", pose: "point-right" },
      { who: "local", text: "Un poco más a la izquierda… ¡Perfecto! Una, dos y… ¡tres!", tr: "A bit more to the left… Perfect! One, two and… three!", pose: "point-left", fx: "flash" },
      { who: "visitor", text: "¡Muchas gracias! ¿Ha salido bien?", tr: "Thanks a lot! Did it come out well?", pose: "think" },
      { who: "local", text: "Sí, ha salido muy bien. ¿De dónde es usted?", tr: "Yes, it came out really well. Where are you from?", pose: "nod", guess: { o: ["Sí, ha salido muy bien.", "No, el museo está cerrado.", "Sí, un café con leche."], a: 0 } },
      { who: "visitor", text: "Soy de Mánchester, en Inglaterra. ¿Y usted es de aquí?", tr: "I'm from Manchester, in England. And are you from here?", pose: "idle" },
      { who: "local", text: "Sí, nací aquí, en el casco antiguo. ¿Es su primera vez en España?", tr: "Yes, I was born here, in the old town. Is it your first time in Spain?", pose: "shrug" },
      { who: "visitor", text: "No, es la tercera vez. Me encanta la comida.", tr: "No, it's the third time. I love the food.", pose: "laugh" },
      { who: "local", text: "Entonces tiene que probar las tapas del bar de la esquina. Son las mejores.", tr: "Then you have to try the tapas at the bar on the corner. They're the best.", pose: "point-right", guess: { o: ["Entonces tiene que probar las tapas del bar de la esquina.", "Entonces tiene que comprar un billete de tren.", "Entonces tiene que ir al médico."], a: 0 } },
      { who: "visitor", text: "¡Gracias por el consejo!", tr: "Thanks for the tip!", pose: "nod" },
      { who: "local", text: "De nada. ¡Que disfrute del viaje!", tr: "You're welcome. Enjoy your trip!", pose: "wave" },
    ],
    checks: [
      { q: "¿Qué hay detrás de Sam en la foto?", o: ["La catedral", "El mar", "La estación"], a: 0, at: 1 },
      { q: "¿De dónde es Sam?", o: ["De Londres", "De Mánchester", "De Madrid"], a: 1, at: 6 },
      { q: "¿Qué le recomienda Paco?", o: ["Las tapas del bar de la esquina", "Un museo", "Un hotel"], a: 0, at: 9 },
    ],
    hot: [
      { prompt: "Habla de una foto que te gusta mucho: dónde, con quién y por qué.", model: "Mi foto favorita es de la playa, el verano pasado, con mi hermana. Me gusta porque estábamos muy contentas y el mar era precioso.", cues: ["es de…", "con…", "me gusta porque…", "el verano pasado"] },
      { prompt: "Presenta tu ciudad a un turista en treinta segundos.", model: "Soy de Leeds, en el norte de Inglaterra. Tiene un mercado muy bonito y muchos parques. Si vas, tienes que probar el pescado con patatas.", cues: ["soy de…", "tiene…", "tienes que…", "lo mejor es…"] },
    ],
  },
  {
    id: "es_cine_004_planes",
    lang: "es",
    title: "¿Quedamos el sábado?",
    level: "A2",
    set: "park",
    summary: "On an evening walk in the park, Lucía and Ben try to find a time to meet at the weekend. Saturday is tricky.",
    cast: { local: { ...LUCIA, outfit: "coat", jacket: "#9d4edd", voice: "a" }, visitor: { ...BEN, outfit: "coat", jacket: "#495057", hat: "beanie", voice: "b" } },
    phrases: [
      { phrase: "¿Quedamos el sábado?", meaning: "Shall we meet on Saturday?" },
      { phrase: "Es que no puedo.", meaning: "The thing is, I can't." },
      { phrase: "¿Te viene bien…?", meaning: "Does … suit you?" },
      { phrase: "¡Hecho!", meaning: "Deal!" },
    ],
    beats: [
      { who: "local", text: "Oye, Ben, ¿quedamos el sábado?", tr: "Hey Ben, shall we meet on Saturday?", pose: "wave" },
      { who: "visitor", text: "El sábado… es que no puedo. Trabajo por la mañana.", tr: "Saturday… the thing is, I can't. I'm working in the morning.", pose: "think" },
      { who: "local", text: "¿Y por la tarde? ¿Te viene bien a las seis?", tr: "And in the afternoon? Does six suit you?", pose: "idle" },
      { who: "visitor", text: "A las seis tengo clase de guitarra. ¿Qué tal el domingo?", tr: "I've got a guitar lesson at six. What about Sunday?", pose: "shrug" },
      { who: "local", text: "El domingo como con mis padres, pero estoy libre después.", tr: "On Sunday I'm having lunch with my parents, but I'm free afterwards.", pose: "nod" },
      { who: "visitor", text: "Vale. ¿Y qué hacemos?", tr: "OK. And what shall we do?", pose: "think" },
      { who: "local", text: "Podemos ir al cine o dar un paseo por el río.", tr: "We could go to the cinema or go for a walk by the river.", pose: "point-ahead", guess: { o: ["Podemos ir al cine o dar un paseo.", "Podemos pagar la cuenta.", "Podemos alquilar un coche."], a: 0 } },
      { who: "visitor", text: "Mejor el paseo, que va a hacer buen tiempo.", tr: "The walk's better, it's going to be nice weather.", pose: "laugh" },
      { who: "local", text: "¡Hecho! ¿Dónde quedamos?", tr: "Deal! Where shall we meet?", pose: "nod" },
      { who: "visitor", text: "En la plaza, delante de la fuente, a las cinco.", tr: "In the square, in front of the fountain, at five.", pose: "point-right", guess: { o: ["En la plaza, delante de la fuente, a las cinco.", "En el aeropuerto, a medianoche.", "En el banco, mañana."], a: 0 } },
      { who: "local", text: "Perfecto. Si llueve, te mando un mensaje.", tr: "Perfect. If it rains, I'll send you a message.", pose: "nod" },
      { who: "visitor", text: "¡Genial! Hasta el domingo.", tr: "Great! See you on Sunday.", pose: "wave" },
    ],
    checks: [
      { q: "¿Por qué no puede Ben el sábado por la mañana?", o: ["Trabaja", "Va al médico", "Viaja"], a: 0, at: 1 },
      { q: "¿Qué hace Lucía el domingo?", o: ["Come con sus padres", "Va al cine", "Trabaja"], a: 0, at: 4 },
      { q: "¿Dónde quedan?", o: ["En el cine", "Delante de la fuente", "En el río"], a: 1, at: 9 },
    ],
    hot: [
      { prompt: "Invita a un amigo a hacer algo este fin de semana y quedad.", model: "¿Te apetece ir al mercado el sábado? Podemos quedar a las once en la plaza y luego comer algo.", cues: ["¿te apetece…?", "podemos…", "quedamos a las…", "en…"] },
      { prompt: "Cuenta qué hiciste el fin de semana pasado.", model: "El sábado trabajé por la mañana y por la tarde fui al cine con una amiga. El domingo comí con mi familia.", cues: ["el sábado…", "por la tarde…", "fui…", "comí…"] },
    ],
  },
  {
    id: "es_cine_005_movil",
    lang: "es",
    title: "El móvil perdido",
    level: "A2–B1",
    set: "hotel",
    summary: "Back at his hotel late at night, Tom can't find his phone. Carmen on reception helps him retrace his steps, and they work out where he left it.",
    cast: { local: { ...CARMEN, outfit: "uniform", jacket: "#1d3557", trousers: "#1d3557", voice: "a" }, visitor: { ...TOM, voice: "b" } },
    phrases: [
      { phrase: "No encuentro mi móvil.", meaning: "I can't find my phone." },
      { phrase: "¿Dónde lo vio por última vez?", meaning: "Where did you last see it?" },
      { phrase: "Lo dejé en la mesa.", meaning: "I left it on the table." },
      { phrase: "¡Menos mal!", meaning: "Thank goodness!" },
    ],
    beats: [
      { who: "visitor", text: "Perdone, no encuentro mi móvil. ¿Lo ha visto?", tr: "Excuse me, I can't find my phone. Have you seen it?", pose: "think" },
      { who: "local", text: "Aquí no lo he visto. ¿Dónde lo vio por última vez?", tr: "I haven't seen it here. Where did you last see it?", pose: "shrug" },
      { who: "visitor", text: "Lo usé en la estación para mirar el mapa.", tr: "I used it at the station to look at the map.", pose: "think" },
      { who: "local", text: "¿Y después de la estación?", tr: "And after the station?", pose: "idle" },
      { who: "visitor", text: "Después fui a la cafetería de la plaza y pedí un zumo.", tr: "Afterwards I went to the café in the square and ordered a juice.", pose: "point-right" },
      { who: "local", text: "¿Pagó con el móvil?", tr: "Did you pay with your phone?", pose: "think" },
      { who: "visitor", text: "¡Sí! Pagué con el móvil… y luego lo dejé en la mesa.", tr: "Yes! I paid with my phone… and then I left it on the table.", pose: "shrug", guess: { o: ["¡Sí! Pagué con el móvil… y luego lo dejé en la mesa.", "No, fui a la playa.", "Sí, compré un billete."], a: 0 } },
      { who: "local", text: "Pues seguro que está allí. Lo guardan detrás de la barra.", tr: "Then it's sure to be there. They keep things behind the bar.", pose: "point-right" },
      { who: "visitor", text: "¿Usted cree? ¡Qué nervios!", tr: "Do you think so? I'm so nervous!", pose: "think" },
      { who: "local", text: "Tranquilo. Si quiere, llamo yo a la cafetería.", tr: "Don't worry. If you like, I'll call the café.", pose: "nod", guess: { o: ["Tranquilo. Si quiere, llamo yo.", "Lo siento, está cerrado para siempre.", "No, el móvil es mío."], a: 0 } },
      { who: "visitor", text: "¿De verdad? ¡Muchas gracias!", tr: "Really? Thank you so much!", pose: "wave" },
      { who: "local", text: "… Sí, lo tienen. Está detrás de la barra.", tr: "… Yes, they've got it. It's behind the bar.", pose: "laugh" },
      { who: "visitor", text: "¡Menos mal! Voy ahora mismo.", tr: "Thank goodness! I'm going right now.", pose: "wave" },
    ],
    checks: [
      { q: "¿Para qué usó Tom el móvil en la estación?", o: ["Para llamar", "Para mirar el mapa", "Para pagar"], a: 1, at: 2 },
      { q: "¿Qué pidió en la cafetería?", o: ["Un café", "Un zumo", "Agua"], a: 1, at: 4 },
      { q: "¿Dónde está el móvil?", o: ["En la estación", "Detrás de la barra", "En el hotel"], a: 1, at: 11 },
    ],
    hot: [
      { prompt: "Cuenta una vez que perdiste algo. ¿Lo encontraste?", model: "El año pasado perdí las llaves en el autobús. Llamé a la empresa de autobuses y al día siguiente las recogí. ¡Menos mal!", cues: ["perdí…", "llamé a…", "al día siguiente", "menos mal"] },
      { prompt: "Explica a alguien qué hacer si pierde el móvil.", model: "Primero, piensa dónde lo usaste por última vez. Luego vuelve allí y pregunta. Si no está, llama a tu número desde otro teléfono.", cues: ["primero…", "luego…", "si no está…", "pregunta"] },
    ],
  },
  {
    id: "es_cine_006_mercado",
    lang: "es",
    title: "En el mercado",
    level: "A1–A2",
    set: "market",
    summary: "Emma buys fruit at a market stall. Paco tells her what's good today, and she learns to ask for half a kilo.",
    cast: { local: { ...PACO, outfit: "apron", apron: "#e9edc9", hat: "cap", hatColour: "#2a9d8f", voice: "a" }, visitor: { ...EMMA, outfit: "skirt", trousers: "#e76f51", height: 0.95, voice: "b" } },
    phrases: [
      { phrase: "Medio kilo de fresas.", meaning: "Half a kilo of strawberries." },
      { phrase: "¿Están maduros?", meaning: "Are they ripe?" },
      { phrase: "¿Algo más?", meaning: "Anything else?" },
      { phrase: "Nada más, gracias.", meaning: "Nothing else, thanks." },
    ],
    beats: [
      { who: "local", text: "¡Hola! ¿Qué te pongo?", tr: "Hi! What can I get you?", pose: "wave" },
      { who: "visitor", text: "Hola. Medio kilo de fresas, por favor.", tr: "Hi. Half a kilo of strawberries, please.", pose: "point-ahead" },
      { who: "local", text: "Aquí tienes. Son de Huelva, muy dulces.", tr: "Here you go. They're from Huelva, very sweet.", pose: "nod" },
      { who: "visitor", text: "¿Y los melocotones? ¿Están maduros?", tr: "And the peaches? Are they ripe?", pose: "think" },
      { who: "local", text: "Estos sí, para comer hoy. Estos otros, para el fin de semana.", tr: "These ones, yes, for eating today. These others, for the weekend.", pose: "point-left" },
      { who: "visitor", text: "Pues dos para hoy, por favor.", tr: "Then two for today, please.", pose: "nod", guess: { o: ["Pues dos para hoy, por favor.", "Pues una habitación doble.", "Pues dos billetes de tren."], a: 0 } },
      { who: "local", text: "¿Algo más?", tr: "Anything else?", pose: "idle" },
      { who: "visitor", text: "¿Tiene aguacates?", tr: "Have you got avocados?", pose: "think" },
      { who: "local", text: "Hoy no, lo siento. Llegan mañana por la mañana.", tr: "Not today, sorry. They arrive tomorrow morning.", pose: "shrug", guess: { o: ["Hoy no, lo siento. Llegan mañana.", "Sí, el tren sale a las ocho.", "No, la catedral está cerrada."], a: 0 } },
      { who: "visitor", text: "Vale, pues nada más, gracias. ¿Cuánto es?", tr: "OK, nothing else then, thanks. How much is it?", pose: "nod" },
      { who: "local", text: "Son tres euros con veinte.", tr: "That's three euros twenty.", pose: "idle" },
      { who: "visitor", text: "Aquí tiene. ¡Hasta mañana!", tr: "Here you go. See you tomorrow!", pose: "wave" },
      { who: "local", text: "¡Hasta mañana! Te guardo los aguacates.", tr: "See you tomorrow! I'll keep the avocados for you.", pose: "laugh" },
    ],
    checks: [
      { q: "¿Cuántas fresas compra Emma?", o: ["Un kilo", "Medio kilo", "Dos kilos"], a: 1, at: 1 },
      { q: "¿Por qué no compra aguacates?", o: ["Son caros", "Llegan mañana", "No le gustan"], a: 1, at: 8 },
      { q: "¿Cuánto paga?", o: ["Tres euros con veinte", "Dos euros", "Cinco euros"], a: 0, at: 10 },
    ],
    hot: [
      { prompt: "Haz la compra para una cena con amigos: di qué necesitas y cuánto.", model: "Necesito un kilo de tomates, medio kilo de queso y dos barras de pan. Y fruta para el postre: unas fresas.", cues: ["un kilo de…", "medio kilo de…", "¿tiene…?", "nada más"] },
      { prompt: "Describe tu mercado o supermercado favorito.", model: "Mi supermercado favorito está cerca de casa. Es pequeño, pero tiene fruta muy buena y la gente es muy simpática.", cues: ["está…", "tiene…", "me gusta porque…", "siempre compro…"] },
    ],
  },
  {
    id: "en_cine_002_cafe",
    lang: "en",
    title: "A coffee, please",
    level: "A1–A2",
    set: "cafe",
    summary: "Sofía entra en una cafetería llena una mañana. Ollie le toma nota, y hay un pequeño lío con la cuenta.",
    cast: { local: { ...OLLIE, outfit: "apron", apron: "#264653", height: 1.07, voice: "a" }, visitor: { ...SOFIA, voice: "b" } },
    phrases: [
      { phrase: "What can I get you?", meaning: "¿Qué te pongo?" },
      { phrase: "Could I have…, please?", meaning: "¿Me pones…, por favor?" },
      { phrase: "Anything to eat?", meaning: "¿Algo de comer?" },
      { phrase: "Could I have the bill, please?", meaning: "¿Me traes la cuenta, por favor?" },
    ],
    beats: [
      { who: "local", text: "Morning! What can I get you?", tr: "¡Buenos días! ¿Qué te pongo?", pose: "wave" },
      { who: "visitor", text: "Morning. Could I have a latte, please?", tr: "Buenos días. ¿Me pones un café con leche, por favor?", pose: "nod" },
      { who: "local", text: "Sure. Anything to eat?", tr: "Claro. ¿Algo de comer?", pose: "idle" },
      { who: "visitor", text: "Yes, what have you got?", tr: "Sí, ¿qué tenéis?", pose: "think" },
      { who: "local", text: "We've got toast, croissants and bacon sandwiches.", tr: "Tenemos tostadas, cruasanes y bocadillos de beicon.", pose: "point-right" },
      { who: "visitor", text: "I'll have some toast, please.", tr: "Tomaré una tostada, por favor.", pose: "nod", guess: { o: ["I'll have some toast, please.", "I'll have a return ticket.", "I'll have a double room."], a: 0 } },
      { who: "local", text: "Coming right up!", tr: "¡Marchando!", pose: "laugh" },
      { who: "visitor", text: "Excuse me, could I have the bill, please?", tr: "Perdona, ¿me traes la cuenta, por favor?", pose: "wave" },
      { who: "local", text: "That's six pounds fifty.", tr: "Son seis libras cincuenta.", pose: "idle" },
      { who: "visitor", text: "Six fifty? I think there's a mistake. I only had a latte and some toast.", tr: "¿Seis cincuenta? Creo que hay un error. Solo he tomado un café con leche y una tostada.", pose: "think" },
      { who: "local", text: "Oh, sorry! That's the other table's. It's four pounds.", tr: "¡Ay, perdona! Es la de la otra mesa. Son cuatro libras.", pose: "shrug", guess: { o: ["Oh, sorry! That's the other table's.", "Yes, the station's on your right.", "No, the train leaves at eight."], a: 0 } },
      { who: "visitor", text: "No worries. Here you go, keep the change.", tr: "No pasa nada. Toma, quédate con el cambio.", pose: "nod" },
      { who: "local", text: "Thanks very much! Have a good one!", tr: "¡Muchas gracias! ¡Que vaya bien!", pose: "wave" },
    ],
    checks: [
      { q: "What does Sofía drink?", o: ["A tea", "A latte", "A juice"], a: 1, at: 1 },
      { q: "What does she eat?", o: ["Toast", "A bacon sandwich", "A croissant"], a: 0, at: 5 },
      { q: "How much does she pay in the end?", o: ["Six pounds fifty", "Four pounds", "Five pounds"], a: 1, at: 10 },
    ],
    hot: [
      { prompt: "Order your perfect breakfast in a café.", model: "Could I have a latte and some toast, please? And an orange juice, if you've got one.", cues: ["could I have…?", "have you got…?", "please", "the bill"] },
      { prompt: "Tell me about a mistake with a bill and how you sorted it out.", model: "Once in a restaurant they charged me for two desserts, but I only had one. I told the waiter and he changed it straight away.", cues: ["they charged me…", "I told…", "he changed it", "in the end"] },
    ],
  },
  {
    id: "en_cine_003_photo",
    lang: "en",
    title: "Could you take a photo?",
    level: "A1–A2",
    set: "riverside",
    summary: "Mateo le pide a Priya que le haga una foto junto al río. Acaban charlando de dónde son.",
    cast: { local: { ...PRIYA, outfit: "coat", jacket: "#e9c46a", voice: "a" }, visitor: { ...MATEO, hat: "cap", hatColour: "#0077b6", voice: "b" } },
    phrases: [
      { phrase: "Could you take a photo of me?", meaning: "¿Me puedes hacer una foto?" },
      { phrase: "A bit to the left.", meaning: "Un poco a la izquierda." },
      { phrase: "Where are you from?", meaning: "¿De dónde eres?" },
      { phrase: "Enjoy your trip!", meaning: "¡Disfruta del viaje!" },
    ],
    beats: [
      { who: "visitor", text: "Excuse me, could you take a photo of me?", tr: "Perdona, ¿me puedes hacer una foto?", pose: "wave" },
      { who: "local", text: "Sure! With the bridge behind you?", tr: "¡Claro! ¿Con el puente detrás?", pose: "nod" },
      { who: "visitor", text: "Yes, please. You just press here.", tr: "Sí, por favor. Solo tienes que pulsar aquí.", pose: "point-right" },
      { who: "local", text: "A bit to the left… perfect! One, two… three!", tr: "Un poco a la izquierda… ¡perfecto! Una, dos… ¡tres!", pose: "point-left", fx: "flash" },
      { who: "visitor", text: "Thanks so much! Did it come out OK?", tr: "¡Muchas gracias! ¿Ha salido bien?", pose: "think" },
      { who: "local", text: "Yeah, it's a great one. Where are you from?", tr: "Sí, ha salido genial. ¿De dónde eres?", pose: "nod", guess: { o: ["Yeah, it's a great one.", "No, the museum's closed.", "Yes, a latte, please."], a: 0 } },
      { who: "visitor", text: "I'm from Valencia, in Spain. Are you from London?", tr: "Soy de Valencia, en España. ¿Tú eres de Londres?", pose: "idle" },
      { who: "local", text: "Born and bred! Is this your first time here?", tr: "¡De toda la vida! ¿Es tu primera vez aquí?", pose: "shrug" },
      { who: "visitor", text: "No, it's my third time. I love the markets.", tr: "No, es la tercera. Me encantan los mercados.", pose: "laugh" },
      { who: "local", text: "Then you've got to try the food market by the river. It's the best.", tr: "Entonces tienes que probar el mercado de comida junto al río. Es el mejor.", pose: "point-right", guess: { o: ["Then you've got to try the food market by the river.", "Then you've got to buy a train ticket.", "Then you've got to see a doctor."], a: 0 } },
      { who: "visitor", text: "Thanks for the tip!", tr: "¡Gracias por el consejo!", pose: "nod" },
      { who: "local", text: "No worries. Enjoy your trip!", tr: "De nada. ¡Disfruta del viaje!", pose: "wave" },
    ],
    checks: [
      { q: "What's behind Mateo in the photo?", o: ["The bridge", "The sea", "The station"], a: 0, at: 1 },
      { q: "Where's Mateo from?", o: ["Madrid", "Valencia", "London"], a: 1, at: 6 },
      { q: "What does Priya recommend?", o: ["The food market by the river", "A museum", "A hotel"], a: 0, at: 9 },
    ],
    hot: [
      { prompt: "Tell me about a photo you really like: where, who with and why.", model: "My favourite photo is from the beach last summer, with my sister. I like it because we were really happy and the sea was beautiful.", cues: ["it's from…", "with…", "I like it because…", "last summer"] },
      { prompt: "Introduce your town to a tourist in thirty seconds.", model: "I'm from Seville, in the south of Spain. It's got a beautiful cathedral and lots of parks. If you go, you've got to try the tapas.", cues: ["I'm from…", "it's got…", "you've got to…", "the best thing is…"] },
    ],
  },
  {
    id: "en_cine_004_plans",
    lang: "en",
    title: "Are you free on Saturday?",
    level: "A2",
    set: "park",
    summary: "Dando un paseo por el parque al atardecer, Ollie y Sofía intentan encontrar un momento para quedar el fin de semana. El sábado es complicado.",
    cast: { local: { ...OLLIE, outfit: "coat", jacket: "#6c584c", hat: "beanie", hatColour: "#2a9d8f", voice: "a" }, visitor: { ...SOFIA, outfit: "coat", jacket: "#bc4749", voice: "b" } },
    phrases: [
      { phrase: "Are you free on Saturday?", meaning: "¿Estás libre el sábado?" },
      { phrase: "I can't, sorry.", meaning: "No puedo, lo siento." },
      { phrase: "Does six work for you?", meaning: "¿Te va bien a las seis?" },
      { phrase: "Sounds good!", meaning: "¡Me parece bien!" },
    ],
    beats: [
      { who: "local", text: "Hey Sofía, are you free on Saturday?", tr: "Oye, Sofía, ¿estás libre el sábado?", pose: "wave" },
      { who: "visitor", text: "Saturday… I can't, sorry. I'm working in the morning.", tr: "El sábado… no puedo, lo siento. Trabajo por la mañana.", pose: "think" },
      { who: "local", text: "What about the afternoon? Does six work for you?", tr: "¿Y por la tarde? ¿Te va bien a las seis?", pose: "idle" },
      { who: "visitor", text: "I've got a guitar lesson at six. How about Sunday?", tr: "A las seis tengo clase de guitarra. ¿Qué tal el domingo?", pose: "shrug" },
      { who: "local", text: "I'm having lunch with my parents on Sunday, but I'm free after that.", tr: "El domingo como con mis padres, pero después estoy libre.", pose: "nod" },
      { who: "visitor", text: "OK. So what shall we do?", tr: "Vale. ¿Y qué hacemos?", pose: "think" },
      { who: "local", text: "We could see a film or go for a walk by the river.", tr: "Podemos ver una peli o dar un paseo por el río.", pose: "point-ahead", guess: { o: ["We could see a film or go for a walk.", "We could pay the bill.", "We could hire a car."], a: 0 } },
      { who: "visitor", text: "Let's do the walk. It's meant to be sunny.", tr: "Mejor el paseo. Dicen que va a hacer sol.", pose: "laugh" },
      { who: "local", text: "Sounds good! Where shall we meet?", tr: "¡Me parece bien! ¿Dónde quedamos?", pose: "nod" },
      { who: "visitor", text: "By the fountain in the square, at five.", tr: "Junto a la fuente de la plaza, a las cinco.", pose: "point-right", guess: { o: ["By the fountain in the square, at five.", "At the airport, at midnight.", "At the bank, tomorrow."], a: 0 } },
      { who: "local", text: "Perfect. If it rains, I'll text you.", tr: "Perfecto. Si llueve, te mando un mensaje.", pose: "nod" },
      { who: "visitor", text: "Great! See you Sunday.", tr: "¡Genial! Hasta el domingo.", pose: "wave" },
    ],
    checks: [
      { q: "Why can't Sofía meet on Saturday morning?", o: ["She's working", "She's at the doctor's", "She's travelling"], a: 0, at: 1 },
      { q: "What's Ollie doing on Sunday?", o: ["Having lunch with his parents", "Going to the cinema", "Working"], a: 0, at: 4 },
      { q: "Where are they meeting?", o: ["At the cinema", "By the fountain", "By the river"], a: 1, at: 9 },
    ],
    hot: [
      { prompt: "Invite a friend to do something this weekend and arrange where to meet.", model: "Do you fancy going to the market on Saturday? We could meet at eleven in the square and get some lunch after.", cues: ["do you fancy…?", "we could…", "let's meet at…", "in/by…"] },
      { prompt: "Tell me what you did last weekend.", model: "On Saturday I worked in the morning, and in the afternoon I went to the cinema with a friend. On Sunday I had lunch with my family.", cues: ["on Saturday…", "in the afternoon…", "I went…", "I had…"] },
    ],
  },
  {
    id: "en_cine_005_phone",
    lang: "en",
    title: "The lost phone",
    level: "A2–B1",
    set: "hotel",
    summary: "De vuelta en el hotel por la noche, Diego no encuentra su móvil. Emma, en recepción, le ayuda a repasar dónde ha estado, y descubren dónde se lo dejó.",
    cast: { local: { ...EMMA, outfit: "uniform", jacket: "#1d3557", trousers: "#1d3557", voice: "a" }, visitor: { ...DIEGO, voice: "b" } },
    phrases: [
      { phrase: "I can't find my phone.", meaning: "No encuentro mi móvil." },
      { phrase: "Where did you last have it?", meaning: "¿Dónde lo tuviste por última vez?" },
      { phrase: "I left it on the table.", meaning: "Lo dejé en la mesa." },
      { phrase: "Thank goodness!", meaning: "¡Menos mal!" },
    ],
    beats: [
      { who: "visitor", text: "Sorry, I can't find my phone. Have you seen it?", tr: "Perdona, no encuentro mi móvil. ¿Lo has visto?", pose: "think" },
      { who: "local", text: "Not in here, no. Where did you last have it?", tr: "Aquí no. ¿Dónde lo tuviste por última vez?", pose: "shrug" },
      { who: "visitor", text: "I used it at the station to look at the map.", tr: "Lo usé en la estación para mirar el mapa.", pose: "think" },
      { who: "local", text: "And after the station?", tr: "¿Y después de la estación?", pose: "idle" },
      { who: "visitor", text: "Then I went to the café on the corner and got a juice.", tr: "Luego fui a la cafetería de la esquina y pedí un zumo.", pose: "point-right" },
      { who: "local", text: "Did you pay with your phone?", tr: "¿Pagaste con el móvil?", pose: "think" },
      { who: "visitor", text: "Yes! I paid with my phone… and then I left it on the table.", tr: "¡Sí! Pagué con el móvil… y luego lo dejé en la mesa.", pose: "shrug", guess: { o: ["Yes! I paid with my phone… and then I left it on the table.", "No, I went to the beach.", "Yes, I bought a ticket."], a: 0 } },
      { who: "local", text: "Then I bet it's there. They usually keep things behind the counter.", tr: "Entonces seguro que está allí. Suelen guardar las cosas detrás del mostrador.", pose: "point-right" },
      { who: "visitor", text: "Do you think so? I'm so worried!", tr: "¿Tú crees? ¡Qué nervios!", pose: "think" },
      { who: "local", text: "Don't worry. I can ring the café for you, if you like.", tr: "Tranquilo. Si quieres, llamo yo a la cafetería.", pose: "nod", guess: { o: ["Don't worry. I can ring the café for you.", "Sorry, it's closed for good.", "No, the phone's mine."], a: 0 } },
      { who: "visitor", text: "Really? Thanks so much!", tr: "¿De verdad? ¡Muchas gracias!", pose: "wave" },
      { who: "local", text: "… Yes, they've got it. It's behind the counter.", tr: "… Sí, lo tienen. Está detrás del mostrador.", pose: "laugh" },
      { who: "visitor", text: "Thank goodness! I'll go now.", tr: "¡Menos mal! Voy ahora mismo.", pose: "wave" },
    ],
    checks: [
      { q: "What did Diego use his phone for at the station?", o: ["To make a call", "To look at the map", "To pay"], a: 1, at: 2 },
      { q: "What did he get at the café?", o: ["A coffee", "A juice", "Water"], a: 1, at: 4 },
      { q: "Where's the phone?", o: ["At the station", "Behind the counter", "At the hotel"], a: 1, at: 11 },
    ],
    hot: [
      { prompt: "Tell me about a time you lost something. Did you find it?", model: "Last year I lost my keys on the bus. I rang the bus company and picked them up the next day. Thank goodness!", cues: ["I lost…", "I rang…", "the next day", "thank goodness"] },
      { prompt: "Tell someone what to do if they lose their phone.", model: "First, think where you last had it. Then go back and ask. If it isn't there, ring your number from another phone.", cues: ["first…", "then…", "if it isn't there…", "ask"] },
    ],
  },
  {
    id: "en_cine_006_market",
    lang: "en",
    title: "At the market",
    level: "A1–A2",
    set: "market",
    summary: "Marta compra fruta en un puesto del mercado. Grace le dice qué está bueno hoy, y aprende a pedir medio kilo.",
    cast: { local: { ...GRACE, voice: "a" }, visitor: { ...MARTA, outfit: "skirt", trousers: "#264653", height: 0.94, voice: "b" } },
    phrases: [
      { phrase: "Half a kilo of…, please.", meaning: "Medio kilo de…, por favor." },
      { phrase: "Are they ripe?", meaning: "¿Están maduros?" },
      { phrase: "Anything else?", meaning: "¿Algo más?" },
      { phrase: "That's everything, thanks.", meaning: "Nada más, gracias." },
    ],
    beats: [
      { who: "local", text: "Morning! What are you after today?", tr: "¡Buenos días! ¿Qué buscas hoy?", pose: "wave" },
      { who: "visitor", text: "Hi. Half a kilo of strawberries, please.", tr: "Hola. Medio kilo de fresas, por favor.", pose: "point-ahead" },
      { who: "local", text: "There you go. They're from Kent, lovely and sweet.", tr: "Aquí tienes. Son de Kent, muy dulces.", pose: "nod" },
      { who: "visitor", text: "And the peaches? Are they ripe?", tr: "¿Y los melocotones? ¿Están maduros?", pose: "think" },
      { who: "local", text: "These ones are ready today. Those are for the weekend.", tr: "Estos están para hoy. Esos, para el fin de semana.", pose: "point-left" },
      { who: "visitor", text: "Two for today, then, please.", tr: "Pues dos para hoy, por favor.", pose: "nod", guess: { o: ["Two for today, then, please.", "A double room, then.", "Two train tickets, then."], a: 0 } },
      { who: "local", text: "Anything else?", tr: "¿Algo más?", pose: "idle" },
      { who: "visitor", text: "Have you got any avocados?", tr: "¿Tienes aguacates?", pose: "think" },
      { who: "local", text: "Not today, sorry. They're coming in tomorrow morning.", tr: "Hoy no, lo siento. Llegan mañana por la mañana.", pose: "shrug", guess: { o: ["Not today, sorry. They're coming in tomorrow.", "Yes, the train leaves at eight.", "No, the cathedral's closed."], a: 0 } },
      { who: "visitor", text: "OK, that's everything, thanks. How much is it?", tr: "Vale, nada más, gracias. ¿Cuánto es?", pose: "nod" },
      { who: "local", text: "That's three pounds twenty.", tr: "Son tres libras veinte.", pose: "idle" },
      { who: "visitor", text: "Here you go. See you tomorrow!", tr: "Aquí tienes. ¡Hasta mañana!", pose: "wave" },
      { who: "local", text: "See you tomorrow! I'll save you some avocados.", tr: "¡Hasta mañana! Te guardo unos aguacates.", pose: "laugh" },
    ],
    checks: [
      { q: "How many strawberries does Marta buy?", o: ["A kilo", "Half a kilo", "Two kilos"], a: 1, at: 1 },
      { q: "Why doesn't she buy avocados?", o: ["They're expensive", "They're coming tomorrow", "She doesn't like them"], a: 1, at: 8 },
      { q: "How much does she pay?", o: ["Three pounds twenty", "Two pounds", "Five pounds"], a: 0, at: 10 },
    ],
    hot: [
      { prompt: "Do the shopping for a dinner with friends: say what you need and how much.", model: "I need a kilo of tomatoes, half a kilo of cheese and two loaves of bread. And some fruit for pudding: strawberries.", cues: ["a kilo of…", "half a kilo of…", "have you got…?", "that's everything"] },
      { prompt: "Describe your favourite market or supermarket.", model: "My favourite supermarket is near my house. It's small, but the fruit is really good and the people are lovely.", cues: ["it's…", "it's got…", "I like it because…", "I always buy…"] },
    ],
  },
  // 26 Dec (#21): six more films per course, B1–B2, with a returning cast and four new places.
  {
    id: "es_cine_007_reunion",
    lang: "es",
    title: "La fecha de entrega",
    level: "B1",
    set: "office",
    summary: "At work, Lucía tells Tom the deadline has moved forward. Tom pushes back, politely, and they find a way to make it work.",
    cast: { local: { ...LUCIA, outfit: "coat", jacket: "#264653", voice: "a" }, visitor: { ...TOM, jacket: "#e76f51", voice: "b" } },
    phrases: [{ phrase: "Me temo que…", meaning: "I'm afraid that…" }, { phrase: "No sé si me va a dar tiempo.", meaning: "I'm not sure I'll have time." }, { phrase: "¿Y si…?", meaning: "What if…?" }, { phrase: "Me parece bien.", meaning: "That sounds fine to me." }],
    beats: [
      { who: "local", text: "Tom, ¿tienes un momento? Tengo que contarte algo.", tr: "Tom, have you got a moment? I need to tell you something.", pose: "wave" },
      { who: "visitor", text: "Claro, dime. ¿Pasa algo?", tr: "Of course, go on. Is something wrong?", pose: "think" },
      { who: "local", text: "Me temo que el cliente quiere el informe para el jueves, no para el lunes.", tr: "I'm afraid the client wants the report by Thursday, not Monday.", pose: "shrug", guess: { o: ["Me temo que el cliente quiere el informe para el jueves, no para el lunes.", "Me temo que el cliente se ha ido de vacaciones.", "Me temo que no hay café en la oficina."], a: 0 } },
      { who: "visitor", text: "¿Para el jueves? Uf, no sé si me va a dar tiempo.", tr: "By Thursday? Oof, I'm not sure I'll have time.", pose: "think" },
      { who: "local", text: "Lo entiendo. Ya tienes mucho trabajo esta semana.", tr: "I understand. You've already got a lot on this week.", pose: "nod" },
      { who: "visitor", text: "Exacto. Y todavía estoy esperando los datos de ventas.", tr: "Exactly. And I'm still waiting for the sales figures.", pose: "shrug" },
      { who: "local", text: "¿Y si te ayuda Carmen con la parte de los gráficos?", tr: "What if Carmen helps you with the charts?", pose: "point-right", guess: { o: ["¿Y si cancelamos la reunión del cliente?", "¿Y si te ayuda Carmen con la parte de los gráficos?", "¿Y si vamos a comer ahora mismo?"], a: 1 } },
      { who: "visitor", text: "Eso ayudaría mucho. Pero necesito los datos mañana como muy tarde.", tr: "That would help a lot. But I need the figures by tomorrow at the latest.", pose: "nod" },
      { who: "local", text: "Hablo yo con el equipo de ventas esta tarde.", tr: "I'll talk to the sales team this afternoon.", pose: "nod" },
      { who: "visitor", text: "Perfecto. Entonces, ¿te mando un borrador el miércoles por la noche?", tr: "Perfect. So shall I send you a draft on Wednesday night?", pose: "point-ahead", guess: { o: ["Perfecto. Entonces me voy de vacaciones el miércoles.", "Perfecto. Entonces no hago el informe.", "Perfecto. Entonces, ¿te mando un borrador el miércoles por la noche?"], a: 2 } },
      { who: "local", text: "Me parece bien. Y gracias por ser tan flexible.", tr: "That sounds fine to me. And thanks for being so flexible.", pose: "laugh" },
      { who: "visitor", text: "De nada. Pero el viernes me voy a casa a las tres, ¿eh?", tr: "No problem. But on Friday I'm going home at three, OK?", pose: "laugh" },
    ],
    checks: [{ q: "¿Para cuándo quiere el informe el cliente?", o: ["Para el lunes", "Para el jueves", "Para el viernes"], a: 1, at: 2 }, { q: "¿Qué está esperando Tom?", o: ["Los datos de ventas", "Un correo de Carmen", "Su ordenador nuevo"], a: 0, at: 5 }, { q: "¿Cuándo manda Tom el borrador?", o: ["El martes", "El miércoles por la noche", "El jueves por la mañana"], a: 1, at: 9 }],
    hot: [{ prompt: "Tu jefa te pide algo para mañana y no te da tiempo. Explícalo con educación y propón otra cosa.", model: "Me temo que mañana no me va a dar tiempo, porque tengo dos reuniones. ¿Y si lo termino el viernes por la mañana?", cues: ["me temo que…", "porque…", "¿y si…?"] }],
  },
  {
    id: "es_cine_008_tren",
    lang: "es",
    title: "El tren cancelado",
    level: "B1",
    set: "station",
    summary: "Tom's train to Valencia is cancelled. At the station, Paco helps him find another way, and Tom keeps calm.",
    cast: { local: { ...PACO, outfit: "uniform", jacket: "#1d3557", trousers: "#1d3557", voice: "a" }, visitor: { ...TOM, outfit: "coat", jacket: "#6c757d", backpack: true, voice: "b" } },
    phrases: [{ phrase: "Lo siento mucho.", meaning: "I'm really sorry." }, { phrase: "¿Hay alguna otra opción?", meaning: "Is there any other option?" }, { phrase: "Tendría que…", meaning: "I'd have to…" }, { phrase: "Menos mal.", meaning: "Thank goodness." }],
    beats: [
      { who: "visitor", text: "Perdone, mi tren a Valencia sale en la pantalla como cancelado.", tr: "Excuse me, my train to Valencia is showing as cancelled on the screen.", pose: "point-right" },
      { who: "local", text: "Sí, lo siento mucho. Hay un problema en la vía.", tr: "Yes, I'm really sorry. There's a problem on the line.", pose: "shrug" },
      { who: "visitor", text: "Vaya. Tengo una reunión allí a las cuatro. ¿Hay alguna otra opción?", tr: "Oh dear. I've got a meeting there at four. Is there any other option?", pose: "think", guess: { o: ["Vaya. Tengo una reunión allí a las cuatro. ¿Hay alguna otra opción?", "Vaya. Pues me quedo aquí a vivir.", "Vaya. ¿Me vende un billete a París?"], a: 0 } },
      { who: "local", text: "Hay un autobús que sale a la una, pero tarda cuatro horas.", tr: "There's a bus at one, but it takes four hours.", pose: "idle" },
      { who: "visitor", text: "Entonces llegaría tarde. ¿Y el siguiente tren?", tr: "Then I'd arrive late. And the next train?", pose: "think" },
      { who: "local", text: "El siguiente sale a las doce y media, pero va lleno.", tr: "The next one leaves at half twelve, but it's full.", pose: "shrug" },
      { who: "visitor", text: "¿Y si voy de pie? Tendría que llegar como sea.", tr: "What if I stand? I have to get there somehow.", pose: "think" },
      { who: "local", text: "Déjeme mirar… Ha quedado libre un asiento en primera.", tr: "Let me look… A seat's just come free in first class.", pose: "point-ahead", guess: { o: ["Déjeme mirar… No hay nada hasta mañana.", "Déjeme mirar… Ha quedado libre un asiento en primera.", "Déjeme mirar… El tren es solo para perros."], a: 1 } },
      { who: "visitor", text: "¿Cuánto cuesta el cambio?", tr: "How much does the change cost?", pose: "think" },
      { who: "local", text: "Nada. Como el tren se ha cancelado, no paga usted la diferencia.", tr: "Nothing. As the train was cancelled, you don't pay the difference.", pose: "nod", guess: { o: ["Doscientos euros, y sin asiento.", "Cincuenta euros, pero solo los martes.", "Nada. Como el tren se ha cancelado, no paga usted la diferencia."], a: 2 } },
      { who: "visitor", text: "Menos mal. Muchísimas gracias, de verdad.", tr: "Thank goodness. Thank you so much, really.", pose: "laugh" },
      { who: "local", text: "A usted. Vía tres, y ¡buena suerte con la reunión!", tr: "You're welcome. Platform three, and good luck with the meeting!", pose: "wave" },
    ],
    checks: [{ q: "¿Por qué se ha cancelado el tren?", o: ["Hay una huelga", "Hay un problema en la vía", "No hay conductor"], a: 1, at: 1 }, { q: "¿A qué hora es la reunión de Tom?", o: ["A las cuatro", "A la una", "A las doce y media"], a: 0, at: 2 }, { q: "¿Cuánto paga Tom por el cambio?", o: ["Doscientos euros", "Nada", "Cuatro euros"], a: 1, at: 9 }],
    hot: [{ prompt: "Tu vuelo se ha cancelado. Explica tu problema y pide otra opción.", model: "Perdone, mi vuelo se ha cancelado y mañana tengo que estar en Madrid. ¿Hay alguna otra opción, aunque salga más tarde?", cues: ["perdone…", "tengo que…", "¿hay alguna otra opción?"] }],
  },
  {
    id: "es_cine_009_centro_salud",
    lang: "es",
    title: "En el centro de salud",
    level: "B1",
    set: "clinic",
    summary: "Tom has had a bad cough for a week. At the walk-in clinic, Carmen asks the right questions and gives him clear advice.",
    cast: { local: { ...CARMEN, outfit: "uniform", jacket: "#2a9d8f", trousers: "#2a9d8f", voice: "a" }, visitor: { ...TOM, jacket: "#457b9d", voice: "b" } },
    phrases: [{ phrase: "¿Qué le pasa?", meaning: "What's the matter?" }, { phrase: "Desde hace una semana.", meaning: "For a week now." }, { phrase: "Me cuesta dormir.", meaning: "I find it hard to sleep." }, { phrase: "Si no mejora…", meaning: "If it doesn't get better…" }],
    beats: [
      { who: "local", text: "Buenas tardes. Siéntese, por favor. ¿Qué le pasa?", tr: "Good afternoon. Please sit down. What's the matter?", pose: "wave" },
      { who: "visitor", text: "Tengo una tos muy fuerte desde hace una semana.", tr: "I've had a really bad cough for a week.", pose: "think" },
      { who: "local", text: "¿Tiene fiebre o le duele algo?", tr: "Have you got a temperature, or does anything hurt?", pose: "think", guess: { o: ["¿Tiene fiebre o le duele algo?", "¿Tiene hambre o quiere un café?", "¿Tiene coche o viene andando?"], a: 0 } },
      { who: "visitor", text: "Fiebre no, pero me duele el pecho cuando toso.", tr: "No temperature, but my chest hurts when I cough.", pose: "shrug" },
      { who: "local", text: "¿Y por las noches? ¿Duerme bien?", tr: "And at night? Do you sleep well?", pose: "idle" },
      { who: "visitor", text: "La verdad es que me cuesta dormir. Toso mucho.", tr: "To be honest, I find it hard to sleep. I cough a lot.", pose: "shrug" },
      { who: "local", text: "¿Fuma o ha estado cerca de alguien enfermo?", tr: "Do you smoke, or have you been near anyone ill?", pose: "think" },
      { who: "visitor", text: "No fumo, pero mi compañero de trabajo estaba resfriado.", tr: "I don't smoke, but my workmate had a cold.", pose: "think", guess: { o: ["No fumo, pero mi gato fuma mucho.", "No fumo, pero mi compañero de trabajo estaba resfriado.", "No fumo, pero mañana me caso."], a: 1 } },
      { who: "local", text: "Parece un virus. Beba mucha agua y descanse unos días.", tr: "It looks like a virus. Drink plenty of water and rest for a few days.", pose: "nod" },
      { who: "visitor", text: "¿Y si no mejora?", tr: "And if it doesn't get better?", pose: "think" },
      { who: "local", text: "Si no mejora en cinco días, o si le cuesta respirar, vuelva enseguida.", tr: "If it doesn't get better in five days, or if you find it hard to breathe, come back straight away.", pose: "point-ahead", guess: { o: ["Si no mejora en cinco días, cómprese un perro.", "Si no mejora, váyase de vacaciones.", "Si no mejora en cinco días, o si le cuesta respirar, vuelva enseguida."], a: 2 } },
      { who: "visitor", text: "Muy bien. Muchas gracias por todo.", tr: "Fine. Thank you very much for everything.", pose: "nod" },
    ],
    checks: [{ q: "¿Desde cuándo tiene tos Tom?", o: ["Desde ayer", "Desde hace una semana", "Desde hace un mes"], a: 1, at: 1 }, { q: "¿Qué le duele a Tom?", o: ["La cabeza", "El pecho", "La garganta"], a: 1, at: 3 }, { q: "¿Cuándo tiene que volver?", o: ["Mañana", "Si no mejora en cinco días", "Dentro de un mes"], a: 1, at: 10 }],
    hot: [{ prompt: "Llamas al médico. Explica qué te pasa, desde cuándo y cómo duermes.", model: "Hola, llamo porque me duele mucho la garganta desde hace tres días. Tengo un poco de fiebre y me cuesta dormir.", cues: ["me duele…", "desde hace…", "me cuesta…"] }],
  },
  {
    id: "es_cine_010_devolucion",
    lang: "es",
    title: "El móvil que no carga",
    level: "B1–B2",
    set: "shop",
    summary: "Lucía bought a phone that won't charge. Back at the shop, the assistant offers a repair; Lucía stays polite but firm and asks for a new one.",
    cast: { local: { ...SOFIA, outfit: "apron", apron: "#e63946", voice: "b" }, visitor: { ...LUCIA, jacket: "#8338ec", voice: "a" } },
    phrases: [{ phrase: "Quería devolver…", meaning: "I'd like to return…" }, { phrase: "No funciona bien.", meaning: "It doesn't work properly." }, { phrase: "Preferiría…", meaning: "I'd rather…" }, { phrase: "Lo entiendo, pero…", meaning: "I understand, but…" }],
    beats: [
      { who: "local", text: "Buenos días. ¿En qué puedo ayudarle?", tr: "Good morning. How can I help?", pose: "wave" },
      { who: "visitor", text: "Hola. Compré este móvil hace una semana y no carga.", tr: "Hello. I bought this phone a week ago and it won't charge.", pose: "point-right" },
      { who: "local", text: "Vaya. ¿Ha probado con otro cargador?", tr: "Oh dear. Have you tried another charger?", pose: "think", guess: { o: ["Vaya. ¿Ha probado con otro cargador?", "Vaya. ¿Ha probado a tirarlo al río?", "Vaya. ¿Quiere comprar otro más caro?"], a: 0 } },
      { who: "visitor", text: "Sí, con tres distintos. No funciona bien.", tr: "Yes, with three different ones. It doesn't work properly.", pose: "shrug" },
      { who: "local", text: "Podemos mandarlo a reparar. Tarda unas dos semanas.", tr: "We can send it off for repair. It takes about two weeks.", pose: "idle" },
      { who: "visitor", text: "Lo entiendo, pero lo necesito para trabajar. Preferiría uno nuevo.", tr: "I understand, but I need it for work. I'd rather have a new one.", pose: "think", guess: { o: ["Lo entiendo, pero me encanta esperar.", "Lo entiendo, pero lo necesito para trabajar. Preferiría uno nuevo.", "Lo entiendo, pero no me gusta el color."], a: 1 } },
      { who: "local", text: "Normalmente solo cambiamos los móviles el primer día.", tr: "Normally we only swap phones on the first day.", pose: "shrug" },
      { who: "visitor", text: "Ya, pero tiene un problema desde el primer día. Aquí tengo el tique.", tr: "I know, but it's had a problem from day one. I've got the receipt here.", pose: "point-right" },
      { who: "local", text: "Déjeme hablar con mi encargado un momento.", tr: "Let me talk to my manager for a moment.", pose: "nod" },
      { who: "local", text: "Muy bien. Le damos uno nuevo, sin problema.", tr: "Right. We'll give you a new one, no problem.", pose: "laugh", guess: { o: ["Lo siento, no podemos hacer nada.", "Le regalamos una funda en vez de eso.", "Muy bien. Le damos uno nuevo, sin problema."], a: 2 } },
      { who: "visitor", text: "Muchas gracias. Se lo agradezco mucho.", tr: "Thank you very much. I really appreciate it.", pose: "laugh" },
      { who: "local", text: "A usted. Y perdone las molestias.", tr: "Thank you. And sorry for the trouble.", pose: "wave" },
    ],
    checks: [{ q: "¿Cuál es el problema del móvil?", o: ["No carga", "No tiene cámara", "Es muy lento"], a: 0, at: 1 }, { q: "¿Cuánto tarda la reparación?", o: ["Un día", "Dos semanas", "Un mes"], a: 1, at: 4 }, { q: "¿Qué tiene Lucía para demostrarlo?", o: ["El tique", "Una foto", "Una carta"], a: 0, at: 7 }],
    hot: [{ prompt: "Devuelve algo que compraste y que no funciona. Sé educado pero firme.", model: "Hola, quería devolver estos auriculares. Los compré el sábado y no funcionan bien. Lo entiendo, pero preferiría que me devolvieran el dinero.", cues: ["quería devolver…", "no funciona…", "preferiría…"] }],
  },
  {
    id: "es_cine_011_piso",
    lang: "es",
    title: "¿A quién le toca?",
    level: "B1–B2",
    set: "home",
    summary: "Lucía and her flatmate Diego don't agree about the housework. They talk it through, give a little each, and make a plan.",
    cast: { local: { ...DIEGO, jacket: "#588157", voice: "b" }, visitor: { ...LUCIA, jacket: "#f4a261", voice: "a" } },
    phrases: [{ phrase: "¿Podemos hablar un momento?", meaning: "Can we talk for a moment?" }, { phrase: "Tienes razón en que…", meaning: "You're right that…" }, { phrase: "Lo que pasa es que…", meaning: "The thing is…" }, { phrase: "¿Qué te parece si…?", meaning: "How about if…?" }],
    beats: [
      { who: "visitor", text: "Diego, ¿podemos hablar un momento? Es sobre la limpieza.", tr: "Diego, can we talk for a moment? It's about the cleaning.", pose: "think" },
      { who: "local", text: "Claro. ¿Qué pasa?", tr: "Of course. What's up?", pose: "idle" },
      { who: "visitor", text: "Lo que pasa es que esta semana he limpiado yo la cocina tres veces.", tr: "The thing is, this week I've cleaned the kitchen three times.", pose: "shrug", guess: { o: ["Lo que pasa es que esta semana he limpiado yo la cocina tres veces.", "Lo que pasa es que me voy a vivir a Marte.", "Lo que pasa es que no me gusta la cocina."], a: 0 } },
      { who: "local", text: "Tienes razón en que yo no he limpiado mucho. He trabajado hasta tarde.", tr: "You're right that I haven't cleaned much. I've been working late.", pose: "nod" },
      { who: "visitor", text: "Lo entiendo, pero así no es justo.", tr: "I understand, but this way it isn't fair.", pose: "think" },
      { who: "local", text: "Vale. ¿Qué te parece si hacemos una lista?", tr: "OK. How about if we make a list?", pose: "point-ahead", guess: { o: ["Vale. ¿Qué te parece si no limpiamos nunca?", "Vale. ¿Qué te parece si hacemos una lista?", "Vale. ¿Qué te parece si te vas tú?"], a: 1 } },
      { who: "visitor", text: "Buena idea. Yo hago la cocina los lunes y los jueves.", tr: "Good idea. I'll do the kitchen on Mondays and Thursdays.", pose: "nod" },
      { who: "local", text: "Y yo el baño y la basura. Los fines de semana, a medias.", tr: "And I'll do the bathroom and the bins. Weekends, half and half.", pose: "nod" },
      { who: "visitor", text: "Perfecto. Y si uno no puede, se lo dice al otro con tiempo.", tr: "Perfect. And if one of us can't, we tell the other in good time.", pose: "point-right" },
      { who: "local", text: "Hecho. Perdona, de verdad. No me había dado cuenta.", tr: "Deal. Sorry, really. I hadn't realised.", pose: "shrug", guess: { o: ["Hecho. Pero el baño lo haces tú.", "Hecho. Empiezo el año que viene.", "Hecho. Perdona, de verdad. No me había dado cuenta."], a: 2 } },
      { who: "visitor", text: "No pasa nada. Gracias por escucharme.", tr: "It's fine. Thanks for listening to me.", pose: "laugh" },
      { who: "local", text: "Y esta noche cocino yo. ¿Pasta?", tr: "And tonight I'm cooking. Pasta?", pose: "laugh" },
    ],
    checks: [{ q: "¿Cuántas veces ha limpiado Lucía la cocina?", o: ["Una", "Tres", "Ninguna"], a: 1, at: 2 }, { q: "¿Por qué no ha limpiado Diego?", o: ["Ha trabajado hasta tarde", "Estaba de viaje", "Estaba enfermo"], a: 0, at: 3 }, { q: "¿Qué hace Diego esta noche?", o: ["Limpia la cocina", "Cocina", "Sale con amigos"], a: 1, at: 11 }],
    hot: [{ prompt: "Hay un problema con tu compañero de piso. Explica qué pasa y propón una solución.", model: "Lo que pasa es que siempre hay mucho ruido por la noche y no puedo dormir. ¿Qué te parece si a partir de las once ponemos la música más baja?", cues: ["lo que pasa es que…", "¿qué te parece si…?"] }],
  },
  {
    id: "es_cine_012_mudanza",
    lang: "es",
    title: "¿Ciudad o costa?",
    level: "B2",
    set: "riverside",
    summary: "Tom and Lucía are thinking of moving. She wants the city; he dreams of the coast. They weigh it up, disagree kindly, and land on a plan.",
    cast: { local: { ...LUCIA, outfit: "coat", jacket: "#9d4edd", voice: "a" }, visitor: { ...TOM, outfit: "coat", jacket: "#495057", hat: "beanie", voice: "b" } },
    phrases: [{ phrase: "Por un lado… por otro…", meaning: "On the one hand… on the other…" }, { phrase: "Lo veo de otra manera.", meaning: "I see it differently." }, { phrase: "No es mala idea, pero…", meaning: "It's not a bad idea, but…" }, { phrase: "¿Lo pensamos con calma?", meaning: "Shall we think it over calmly?" }],
    beats: [
      { who: "local", text: "Tom, he estado pensando en lo de mudarnos.", tr: "Tom, I've been thinking about moving.", pose: "think" },
      { who: "visitor", text: "Yo también. ¿Y si nos vamos a la costa? Al lado del mar.", tr: "Me too. What if we go to the coast? By the sea.", pose: "laugh" },
      { who: "local", text: "Por un lado, me encanta el mar. Por otro, allí hay poco trabajo.", tr: "On the one hand, I love the sea. On the other, there's not much work there.", pose: "shrug", guess: { o: ["Por un lado, me encanta el mar. Por otro, allí hay poco trabajo.", "Por un lado, me encanta el mar. Por otro, el agua está fría.", "Por un lado, no sé nadar. Por otro, tampoco."], a: 0 } },
      { who: "visitor", text: "Lo veo de otra manera. Yo puedo trabajar desde casa.", tr: "I see it differently. I can work from home.", pose: "nod" },
      { who: "local", text: "Tú sí, pero yo necesito ir a la oficina.", tr: "You can, but I need to go to the office.", pose: "point-right" },
      { who: "visitor", text: "Vale, tienes razón. ¿Y una ciudad pequeña, cerca del mar?", tr: "OK, you're right. What about a small city, near the sea?", pose: "think", guess: { o: ["Vale, tienes razón. ¿Y si vivimos en un barco?", "Vale, tienes razón. ¿Y una ciudad pequeña, cerca del mar?", "Vale, tienes razón. Me voy solo."], a: 1 } },
      { who: "local", text: "No es mala idea, pero los pisos allí son caros.", tr: "It's not a bad idea, but flats there are expensive.", pose: "shrug" },
      { who: "visitor", text: "Más caros que aquí, no. Lo he mirado.", tr: "Not more expensive than here. I've looked.", pose: "laugh" },
      { who: "local", text: "¿En serio? Entonces me interesa. ¿Tiene tren a la ciudad?", tr: "Really? Then I'm interested. Is there a train to the city?", pose: "think" },
      { who: "visitor", text: "Sí, cada media hora. Cuarenta minutos.", tr: "Yes, every half hour. Forty minutes.", pose: "nod" },
      { who: "local", text: "Bueno, ¿lo pensamos con calma? Podemos ir a verla el sábado.", tr: "Well, shall we think it over calmly? We could go and see it on Saturday.", pose: "point-ahead", guess: { o: ["Bueno, mejor no hablamos más.", "Bueno, me mudo mañana.", "Bueno, ¿lo pensamos con calma? Podemos ir a verla el sábado."], a: 2 } },
      { who: "visitor", text: "¡Hecho! Y si llueve, por lo menos vemos el mar.", tr: "Deal! And if it rains, at least we'll see the sea.", pose: "laugh" },
    ],
    checks: [{ q: "¿Dónde quiere vivir Tom?", o: ["En el centro", "En la costa", "En el campo"], a: 1, at: 1 }, { q: "¿Por qué duda Lucía?", o: ["Hay poco trabajo", "Hace frío", "No le gusta el mar"], a: 0, at: 2 }, { q: "¿Cada cuánto hay tren?", o: ["Cada hora", "Cada media hora", "Dos veces al día"], a: 1, at: 9 }],
    hot: [{ prompt: "Discute con un amigo: ¿es mejor vivir en el centro o en las afueras? Da razones y cede un poco.", model: "Por un lado, en el centro lo tienes todo cerca. Por otro, es caro y hay ruido. Tienes razón en que las afueras son más tranquilas, pero yo prefiero el centro.", cues: ["por un lado…", "por otro…", "tienes razón en que…, pero…"] }],
  },
  {
    id: "en_cine_007_deadline",
    lang: "en",
    title: "The deadline",
    level: "B1",
    set: "office",
    summary: "En el trabajo, Emma le dice a Diego que la fecha de entrega se ha adelantado. Diego pone pegas con educación y encuentran una solución.",
    cast: { local: { ...EMMA, outfit: "coat", jacket: "#264653", voice: "b" }, visitor: { ...DIEGO, jacket: "#e76f51", voice: "a" } },
    phrases: [{ phrase: "I'm afraid…", meaning: "Me temo que…" }, { phrase: "I'm not sure I'll have time.", meaning: "No sé si me va a dar tiempo." }, { phrase: "What if…?", meaning: "¿Y si…?" }, { phrase: "That works for me.", meaning: "Me parece bien." }],
    beats: [
      { who: "local", text: "Diego, have you got a minute? I need to tell you something.", tr: "Diego, ¿tienes un minuto? Tengo que contarte algo.", pose: "wave" },
      { who: "visitor", text: "Sure, go ahead. Is everything OK?", tr: "Claro, dime. ¿Va todo bien?", pose: "think" },
      { who: "local", text: "I'm afraid the client wants the report by Thursday, not Monday.", tr: "Me temo que el cliente quiere el informe para el jueves, no para el lunes.", pose: "shrug", guess: { o: ["I'm afraid the client wants the report by Thursday, not Monday.", "I'm afraid the client has gone on holiday.", "I'm afraid there's no coffee left."], a: 0 } },
      { who: "visitor", text: "Thursday? I'm not sure I'll have time.", tr: "¿El jueves? No sé si me va a dar tiempo.", pose: "think" },
      { who: "local", text: "I get it. You've already got a lot on this week.", tr: "Lo entiendo. Ya tienes mucho trabajo esta semana.", pose: "nod" },
      { who: "visitor", text: "Exactly. And I'm still waiting for the sales figures.", tr: "Exacto. Y todavía estoy esperando los datos de ventas.", pose: "shrug" },
      { who: "local", text: "What if Grace helps you with the charts?", tr: "¿Y si Grace te ayuda con los gráficos?", pose: "point-right", guess: { o: ["What if we cancel the client meeting?", "What if Grace helps you with the charts?", "What if we go for lunch right now?"], a: 1 } },
      { who: "visitor", text: "That'd help a lot. But I need the figures by tomorrow at the latest.", tr: "Eso ayudaría mucho. Pero necesito los datos mañana como muy tarde.", pose: "nod" },
      { who: "local", text: "I'll talk to the sales team this afternoon.", tr: "Hablo yo con el equipo de ventas esta tarde.", pose: "nod" },
      { who: "visitor", text: "Great. So shall I send you a draft on Wednesday evening?", tr: "Genial. Entonces, ¿te mando un borrador el miércoles por la noche?", pose: "point-ahead", guess: { o: ["Great. So I'll go on holiday on Wednesday.", "Great. So I won't do the report.", "Great. So shall I send you a draft on Wednesday evening?"], a: 2 } },
      { who: "local", text: "That works for me. And thanks for being so flexible.", tr: "Me parece bien. Y gracias por ser tan flexible.", pose: "laugh" },
      { who: "visitor", text: "No problem. But on Friday I'm leaving at three, OK?", tr: "De nada. Pero el viernes me voy a las tres, ¿eh?", pose: "laugh" },
    ],
    checks: [{ q: "When does the client want the report?", o: ["Monday", "Thursday", "Friday"], a: 1, at: 2 }, { q: "What is Diego waiting for?", o: ["The sales figures", "An email from Grace", "A new laptop"], a: 0, at: 5 }, { q: "When will Diego send a draft?", o: ["Tuesday", "Wednesday evening", "Thursday morning"], a: 1, at: 9 }],
    hot: [{ prompt: "Tu jefe te pide algo para mañana y no te da tiempo. Explícalo con educación y propón otra cosa.", model: "I'm afraid I won't have time tomorrow, because I've got two meetings. What if I finish it on Friday morning?", cues: ["I'm afraid…", "because…", "What if…?"] }],
  },
  {
    id: "en_cine_008_train",
    lang: "en",
    title: "The cancelled train",
    level: "B1",
    set: "station",
    summary: "El tren de Diego a Manchester se cancela. En la estación, Sam le ayuda a encontrar otra opción, y Diego mantiene la calma.",
    cast: { local: { ...SAM, outfit: "uniform", jacket: "#1d3557", trousers: "#1d3557", voice: "b" }, visitor: { ...DIEGO, outfit: "coat", jacket: "#6c757d", backpack: true, voice: "a" } },
    phrases: [{ phrase: "I'm really sorry.", meaning: "Lo siento mucho." }, { phrase: "Is there any other way?", meaning: "¿Hay alguna otra opción?" }, { phrase: "I'd have to…", meaning: "Tendría que…" }, { phrase: "Thank goodness.", meaning: "Menos mal." }],
    beats: [
      { who: "visitor", text: "Excuse me, my train to Manchester says cancelled on the board.", tr: "Perdone, mi tren a Mánchester sale como cancelado en el panel.", pose: "point-right" },
      { who: "local", text: "Yes, I'm really sorry. There's a problem on the line.", tr: "Sí, lo siento mucho. Hay un problema en la vía.", pose: "shrug" },
      { who: "visitor", text: "Oh no. I've got a meeting there at four. Is there any other way?", tr: "Vaya. Tengo una reunión allí a las cuatro. ¿Hay alguna otra opción?", pose: "think", guess: { o: ["Oh no. I've got a meeting there at four. Is there any other way?", "Oh no. I'll just live here then.", "Oh no. Can I have a ticket to Paris?"], a: 0 } },
      { who: "local", text: "There's a coach at one, but it takes four hours.", tr: "Hay un autobús a la una, pero tarda cuatro horas.", pose: "idle" },
      { who: "visitor", text: "Then I'd be late. What about the next train?", tr: "Entonces llegaría tarde. ¿Y el siguiente tren?", pose: "think" },
      { who: "local", text: "The next one's at half twelve, but it's full.", tr: "El siguiente sale a las doce y media, pero va lleno.", pose: "shrug" },
      { who: "visitor", text: "What if I stand? I'd have to get there somehow.", tr: "¿Y si voy de pie? Tendría que llegar como sea.", pose: "think" },
      { who: "local", text: "Let me have a look… A seat's just come free in first class.", tr: "Déjeme mirar… Ha quedado libre un asiento en primera.", pose: "point-ahead", guess: { o: ["Let me have a look… There's nothing until tomorrow.", "Let me have a look… A seat's just come free in first class.", "Let me have a look… The train is only for dogs."], a: 1 } },
      { who: "visitor", text: "How much does it cost to change?", tr: "¿Cuánto cuesta el cambio?", pose: "think" },
      { who: "local", text: "Nothing. Your train was cancelled, so you don't pay the difference.", tr: "Nada. Su tren se canceló, así que no paga la diferencia.", pose: "nod", guess: { o: ["Two hundred pounds, and no seat.", "Fifty pounds, but only on Tuesdays.", "Nothing. Your train was cancelled, so you don't pay the difference."], a: 2 } },
      { who: "visitor", text: "Thank goodness. Thank you so much, really.", tr: "Menos mal. Muchísimas gracias, de verdad.", pose: "laugh" },
      { who: "local", text: "You're welcome. Platform three, and good luck with the meeting!", tr: "De nada. Andén tres, ¡y suerte con la reunión!", pose: "wave" },
    ],
    checks: [{ q: "Why is the train cancelled?", o: ["A strike", "A problem on the line", "No driver"], a: 1, at: 1 }, { q: "What time is Diego's meeting?", o: ["At four", "At one", "At half twelve"], a: 0, at: 2 }, { q: "How much does Diego pay to change?", o: ["Two hundred pounds", "Nothing", "Four pounds"], a: 1, at: 9 }],
    hot: [{ prompt: "Tu vuelo se ha cancelado. Explica el problema y pide otra opción.", model: "Excuse me, my flight's been cancelled and I need to be in Leeds tomorrow. Is there any other way, even if it's later?", cues: ["Excuse me…", "I need to…", "Is there any other way?"] }],
  },
  {
    id: "en_cine_009_clinic",
    lang: "en",
    title: "At the walk-in clinic",
    level: "B1",
    set: "clinic",
    summary: "Diego tiene una tos fuerte desde hace una semana. En el centro de salud, Grace le hace las preguntas justas y le da consejos claros.",
    cast: { local: { ...GRACE, outfit: "uniform", jacket: "#2a9d8f", trousers: "#2a9d8f", voice: "a" }, visitor: { ...DIEGO, jacket: "#457b9d", voice: "b" } },
    phrases: [{ phrase: "What seems to be the problem?", meaning: "¿Qué le pasa?" }, { phrase: "I've had it for a week.", meaning: "Desde hace una semana." }, { phrase: "I can't sleep.", meaning: "No puedo dormir." }, { phrase: "If it doesn't get better…", meaning: "Si no mejora…" }],
    beats: [
      { who: "local", text: "Good afternoon. Have a seat. What seems to be the problem?", tr: "Buenas tardes. Siéntese. ¿Qué le pasa?", pose: "wave" },
      { who: "visitor", text: "I've had a really bad cough for a week.", tr: "Tengo una tos muy fuerte desde hace una semana.", pose: "think" },
      { who: "local", text: "Have you got a temperature, or does anything hurt?", tr: "¿Tiene fiebre o le duele algo?", pose: "think", guess: { o: ["Have you got a temperature, or does anything hurt?", "Are you hungry, or would you like a coffee?", "Did you come by car or on foot?"], a: 0 } },
      { who: "visitor", text: "No temperature, but my chest hurts when I cough.", tr: "Fiebre no, pero me duele el pecho cuando toso.", pose: "shrug" },
      { who: "local", text: "And at night? Are you sleeping OK?", tr: "¿Y por las noches? ¿Duerme bien?", pose: "idle" },
      { who: "visitor", text: "Not really. I can't sleep because I cough so much.", tr: "La verdad es que no. No puedo dormir porque toso mucho.", pose: "shrug" },
      { who: "local", text: "Do you smoke, or have you been near anyone ill?", tr: "¿Fuma o ha estado cerca de alguien enfermo?", pose: "think" },
      { who: "visitor", text: "I don't smoke, but my colleague had a cold.", tr: "No fumo, pero mi compañero estaba resfriado.", pose: "think", guess: { o: ["I don't smoke, but my cat does.", "I don't smoke, but my colleague had a cold.", "I don't smoke, but I'm getting married tomorrow."], a: 1 } },
      { who: "local", text: "It looks like a virus. Drink plenty of water and rest for a few days.", tr: "Parece un virus. Beba mucha agua y descanse unos días.", pose: "nod" },
      { who: "visitor", text: "And what if it doesn't get better?", tr: "¿Y si no mejora?", pose: "think" },
      { who: "local", text: "If it doesn't get better in five days, or you find it hard to breathe, come straight back.", tr: "Si no mejora en cinco días, o le cuesta respirar, vuelva enseguida.", pose: "point-ahead", guess: { o: ["If it doesn't get better in five days, buy a dog.", "If it doesn't get better, go on holiday.", "If it doesn't get better in five days, or you find it hard to breathe, come straight back."], a: 2 } },
      { who: "visitor", text: "OK. Thanks very much for your help.", tr: "Muy bien. Muchas gracias por su ayuda.", pose: "nod" },
    ],
    checks: [{ q: "How long has Diego had the cough?", o: ["Since yesterday", "A week", "A month"], a: 1, at: 1 }, { q: "What hurts?", o: ["His head", "His chest", "His throat"], a: 1, at: 3 }, { q: "When should he come back?", o: ["Tomorrow", "If it's not better in five days", "In a month"], a: 1, at: 10 }],
    hot: [{ prompt: "Llamas al médico. Explica qué te pasa, desde cuándo y cómo duermes.", model: "Hello, I'm calling because I've had a sore throat for three days. I've got a slight temperature and I can't sleep.", cues: ["I've had… for…", "I've got…", "I can't…"] }],
  },
  {
    id: "en_cine_010_refund",
    lang: "en",
    title: "The phone that won't charge",
    level: "B1–B2",
    set: "shop",
    summary: "Emma compró un móvil que no carga. En la tienda le ofrecen repararlo; Emma es educada pero firme y pide uno nuevo.",
    cast: { local: { ...OLLIE, outfit: "apron", apron: "#e63946", voice: "a" }, visitor: { ...EMMA, jacket: "#8338ec", voice: "b" } },
    phrases: [{ phrase: "I'd like to return…", meaning: "Quería devolver…" }, { phrase: "It doesn't work properly.", meaning: "No funciona bien." }, { phrase: "I'd rather…", meaning: "Preferiría…" }, { phrase: "I understand, but…", meaning: "Lo entiendo, pero…" }],
    beats: [
      { who: "local", text: "Hi there. How can I help?", tr: "Hola. ¿En qué le puedo ayudar?", pose: "wave" },
      { who: "visitor", text: "Hi. I bought this phone a week ago and it won't charge.", tr: "Hola. Compré este móvil hace una semana y no carga.", pose: "point-right" },
      { who: "local", text: "Oh dear. Have you tried another charger?", tr: "Vaya. ¿Ha probado con otro cargador?", pose: "think", guess: { o: ["Oh dear. Have you tried another charger?", "Oh dear. Have you tried throwing it in the river?", "Oh dear. Do you want a more expensive one?"], a: 0 } },
      { who: "visitor", text: "Yes, three different ones. It doesn't work properly.", tr: "Sí, con tres distintos. No funciona bien.", pose: "shrug" },
      { who: "local", text: "We can send it off for repair. It takes about two weeks.", tr: "Podemos mandarlo a reparar. Tarda unas dos semanas.", pose: "idle" },
      { who: "visitor", text: "I understand, but I need it for work. I'd rather have a new one.", tr: "Lo entiendo, pero lo necesito para trabajar. Preferiría uno nuevo.", pose: "think", guess: { o: ["I understand, but I love waiting.", "I understand, but I need it for work. I'd rather have a new one.", "I understand, but I don't like the colour."], a: 1 } },
      { who: "local", text: "We usually only swap phones on the day you buy them.", tr: "Normalmente solo cambiamos los móviles el día de la compra.", pose: "shrug" },
      { who: "visitor", text: "I know, but it's had a problem from day one. Here's the receipt.", tr: "Ya, pero tiene un problema desde el primer día. Aquí tiene el tique.", pose: "point-right" },
      { who: "local", text: "Let me have a word with my manager.", tr: "Déjeme hablar con mi encargado.", pose: "nod" },
      { who: "local", text: "OK. We'll give you a new one, no problem.", tr: "Vale. Le damos uno nuevo, sin problema.", pose: "laugh", guess: { o: ["Sorry, there's nothing we can do.", "We'll give you a free phone case instead.", "OK. We'll give you a new one, no problem."], a: 2 } },
      { who: "visitor", text: "Thanks so much. I really appreciate it.", tr: "Muchas gracias. Se lo agradezco mucho.", pose: "laugh" },
      { who: "local", text: "No worries. Sorry for the trouble.", tr: "De nada. Perdone las molestias.", pose: "wave" },
    ],
    checks: [{ q: "What's wrong with the phone?", o: ["It won't charge", "No camera", "It's slow"], a: 0, at: 1 }, { q: "How long does a repair take?", o: ["A day", "Two weeks", "A month"], a: 1, at: 4 }, { q: "What does Emma show?", o: ["The receipt", "A photo", "A letter"], a: 0, at: 7 }],
    hot: [{ prompt: "Devuelve algo que compraste y no funciona. Sé educado pero firme.", model: "Hi, I'd like to return these headphones. I bought them on Saturday and they don't work properly. I understand, but I'd rather have my money back.", cues: ["I'd like to return…", "It doesn't work…", "I'd rather…"] }],
  },
  {
    id: "en_cine_011_chores",
    lang: "en",
    title: "Whose turn is it?",
    level: "B1–B2",
    set: "home",
    summary: "Emma y su compañero de piso, Ben, no se ponen de acuerdo con las tareas de casa. Lo hablan, ceden un poco y hacen un plan.",
    cast: { local: { ...BEN, jacket: "#588157", voice: "b" }, visitor: { ...EMMA, jacket: "#f4a261", voice: "a" } },
    phrases: [{ phrase: "Can we have a quick chat?", meaning: "¿Podemos hablar un momento?" }, { phrase: "You're right that…", meaning: "Tienes razón en que…" }, { phrase: "The thing is…", meaning: "Lo que pasa es que…" }, { phrase: "How about if…?", meaning: "¿Qué te parece si…?" }],
    beats: [
      { who: "visitor", text: "Ben, can we have a quick chat? It's about the cleaning.", tr: "Ben, ¿podemos hablar un momento? Es sobre la limpieza.", pose: "think" },
      { who: "local", text: "Sure. What's up?", tr: "Claro. ¿Qué pasa?", pose: "idle" },
      { who: "visitor", text: "The thing is, I've cleaned the kitchen three times this week.", tr: "Lo que pasa es que esta semana he limpiado yo la cocina tres veces.", pose: "shrug", guess: { o: ["The thing is, I've cleaned the kitchen three times this week.", "The thing is, I'm moving to Mars.", "The thing is, I don't like kitchens."], a: 0 } },
      { who: "local", text: "You're right that I haven't done much. I've been working late.", tr: "Tienes razón en que no he hecho mucho. He trabajado hasta tarde.", pose: "nod" },
      { who: "visitor", text: "I get that, but it's not really fair.", tr: "Lo entiendo, pero así no es justo.", pose: "think" },
      { who: "local", text: "OK. How about if we make a rota?", tr: "Vale. ¿Qué te parece si hacemos un turno?", pose: "point-ahead", guess: { o: ["OK. How about if we never clean?", "OK. How about if we make a rota?", "OK. How about if you move out?"], a: 1 } },
      { who: "visitor", text: "Good idea. I'll do the kitchen on Mondays and Thursdays.", tr: "Buena idea. Yo hago la cocina los lunes y los jueves.", pose: "nod" },
      { who: "local", text: "And I'll do the bathroom and the bins. Weekends, half each.", tr: "Y yo el baño y la basura. Los fines de semana, a medias.", pose: "nod" },
      { who: "visitor", text: "Perfect. And if one of us can't, we say so in good time.", tr: "Perfecto. Y si uno no puede, avisa con tiempo.", pose: "point-right" },
      { who: "local", text: "Deal. Sorry, honestly. I hadn't noticed.", tr: "Hecho. Perdona, de verdad. No me había dado cuenta.", pose: "shrug", guess: { o: ["Deal. But you're doing the bathroom.", "Deal. I'll start next year.", "Deal. Sorry, honestly. I hadn't noticed."], a: 2 } },
      { who: "visitor", text: "It's fine. Thanks for listening.", tr: "No pasa nada. Gracias por escucharme.", pose: "laugh" },
      { who: "local", text: "And I'm cooking tonight. Pasta?", tr: "Y esta noche cocino yo. ¿Pasta?", pose: "laugh" },
    ],
    checks: [{ q: "How many times has Emma cleaned the kitchen?", o: ["Once", "Three times", "Never"], a: 1, at: 2 }, { q: "Why hasn't Ben cleaned?", o: ["He's been working late", "He was away", "He was ill"], a: 0, at: 3 }, { q: "What is Ben doing tonight?", o: ["Cleaning", "Cooking", "Going out"], a: 1, at: 11 }],
    hot: [{ prompt: "Hay un problema con tu compañero de piso. Explica qué pasa y propón una solución.", model: "The thing is, there's a lot of noise at night and I can't sleep. How about if we turn the music down after eleven?", cues: ["The thing is…", "How about if…?"] }],
  },
  {
    id: "en_cine_012_move",
    lang: "en",
    title: "City or coast?",
    level: "B2",
    set: "plaza",
    summary: "Diego y Emma piensan mudarse. Ella quiere la ciudad; él sueña con la costa. Lo valoran, discrepan con cariño y llegan a un plan.",
    cast: { local: { ...EMMA, outfit: "coat", jacket: "#9d4edd", voice: "b" }, visitor: { ...DIEGO, outfit: "coat", jacket: "#495057", hat: "beanie", voice: "a" } },
    phrases: [{ phrase: "On the one hand… on the other…", meaning: "Por un lado… por otro…" }, { phrase: "I see it differently.", meaning: "Lo veo de otra manera." }, { phrase: "That's not a bad idea, but…", meaning: "No es mala idea, pero…" }, { phrase: "Shall we sleep on it?", meaning: "¿Lo consultamos con la almohada?" }],
    beats: [
      { who: "local", text: "Diego, I've been thinking about moving.", tr: "Diego, he estado pensando en lo de mudarnos.", pose: "think" },
      { who: "visitor", text: "Me too. What if we move to the coast? By the sea.", tr: "Yo también. ¿Y si nos vamos a la costa? Al lado del mar.", pose: "laugh" },
      { who: "local", text: "On the one hand, I love the sea. On the other, there aren't many jobs there.", tr: "Por un lado, me encanta el mar. Por otro, allí hay poco trabajo.", pose: "shrug", guess: { o: ["On the one hand, I love the sea. On the other, there aren't many jobs there.", "On the one hand, I love the sea. On the other, it's wet.", "On the one hand, I can't swim. On the other, me neither."], a: 0 } },
      { who: "visitor", text: "I see it differently. I can work from home.", tr: "Lo veo de otra manera. Yo puedo trabajar desde casa.", pose: "nod" },
      { who: "local", text: "You can, but I need to go into the office.", tr: "Tú sí, pero yo tengo que ir a la oficina.", pose: "point-right" },
      { who: "visitor", text: "OK, fair enough. What about a small town near the sea?", tr: "Vale, tienes razón. ¿Y un pueblo pequeño cerca del mar?", pose: "think", guess: { o: ["OK, fair enough. What if we live on a boat?", "OK, fair enough. What about a small town near the sea?", "OK, fair enough. I'll go on my own."], a: 1 } },
      { who: "local", text: "That's not a bad idea, but houses there are expensive.", tr: "No es mala idea, pero las casas allí son caras.", pose: "shrug" },
      { who: "visitor", text: "Not more expensive than here. I've checked.", tr: "Más caras que aquí, no. Lo he mirado.", pose: "laugh" },
      { who: "local", text: "Really? Then I'm interested. Is there a train into the city?", tr: "¿En serio? Entonces me interesa. ¿Hay tren a la ciudad?", pose: "think" },
      { who: "visitor", text: "Yes, every half hour. Forty minutes.", tr: "Sí, cada media hora. Cuarenta minutos.", pose: "nod" },
      { who: "local", text: "Well, shall we sleep on it? We could go and see it on Saturday.", tr: "Bueno, ¿lo consultamos con la almohada? Podemos ir a verlo el sábado.", pose: "point-ahead", guess: { o: ["Well, let's not talk about it again.", "Well, I'm moving tomorrow.", "Well, shall we sleep on it? We could go and see it on Saturday."], a: 2 } },
      { who: "visitor", text: "Deal! And if it rains, at least we'll see the sea.", tr: "¡Hecho! Y si llueve, por lo menos vemos el mar.", pose: "laugh" },
    ],
    checks: [{ q: "Where does Diego want to live?", o: ["In the centre", "On the coast", "In the country"], a: 1, at: 1 }, { q: "Why isn't Emma sure?", o: ["Not many jobs", "It's cold", "She doesn't like the sea"], a: 0, at: 2 }, { q: "How often is there a train?", o: ["Every hour", "Every half hour", "Twice a day"], a: 1, at: 9 }],
    hot: [{ prompt: "Discute con un amigo: ¿mejor vivir en el centro o en las afueras? Da razones y cede un poco.", model: "On the one hand, in the centre everything's close. On the other, it's expensive and noisy. You're right that the suburbs are quieter, but I'd rather live in the centre.", cues: ["On the one hand…", "On the other…", "You're right that…, but…"] }],
  },
];

export const film = (id: string) => FILMS.find((f) => f.id === id) ?? null;
export const films = (lang: "es" | "en") => FILMS.filter((f) => f.lang === lang);

// Progress on this device only.
const KEY = "loopdeck.films";
export type FilmProgress = Record<string, { watched?: string; hot?: string }>;
export function loadFilms(): FilmProgress {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "{}") as FilmProgress;
    return v && typeof v === "object" ? v : {};
  } catch {
    return {};
  }
}
export function markFilm(id: string, what: "watched" | "hot"): FilmProgress {
  const p = loadFilms();
  p[id] = { ...p[id], [what]: new Date().toISOString() };
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* private mode */
  }
  return p;
}
