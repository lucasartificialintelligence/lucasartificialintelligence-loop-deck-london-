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
  set: "oldtown" | "london" | "cafe" | "market" | "plaza" | "riverside" | "park" | "hotel" | "home";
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
