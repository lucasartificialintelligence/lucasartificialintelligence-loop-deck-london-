/**
 * The third 30 (30 Dec, evening): stress taps (#3), swap drills (#4), spot the mistake (#5), story retell (#6),
 * spelling out loud (#8), message replies (#9), "why" cards (#12), the weekly can-do diary (#16), the three-level
 * cards (#18), the conversation-club kit (#25) and the workplace packs (#26). Spain Spanish and London English,
 * invented names, no medical advice. Native review before schools.
 */
import { WORK_MORE } from "@/content/more-6";
import { WORK_PRO } from "@/content/work-pro";
type C = "en" | "es";

// ---------- #3 Stress: tap the word that carries the beat ----------
/** `stress`: the index of the word said strongest. `why`: the meaning the stress gives, in the learner's language. */
export const STRESS: Record<C, { line: string; stress: number; why: string }[]> = {
  es: [
    { line: "Yo no he dicho eso", stress: 0, why: "Stress on «yo»: someone said it, but not me." },
    { line: "Yo no he dicho eso", stress: 3, why: "Stress on «eso»: I said something, but not that." },
    { line: "¿Quieres un café?", stress: 2, why: "Stress on «café»: a coffee, or something else?" },
    { line: "Ella vive en Madrid", stress: 3, why: "Stress on «Madrid»: the place is the news." },
    { line: "Ella vive en Madrid", stress: 0, why: "Stress on «ella»: she does, not him." },
    { line: "Hoy no puedo", stress: 0, why: "Stress on «hoy»: today, no; another day, maybe." },
    { line: "Es muy caro", stress: 1, why: "Stress on «muy»: really expensive." },
    { line: "Te lo dije ayer", stress: 3, why: "Stress on «ayer»: I told you yesterday, not today." },
  ],
  en: [
    { line: "I didn't say that", stress: 0, why: "Acento en «I»: alguien lo dijo, pero yo no." },
    { line: "I didn't say that", stress: 3, why: "Acento en «that»: dije algo, pero no eso." },
    { line: "Do you want a tea?", stress: 4, why: "Acento en «tea»: ¿un té, u otra cosa?" },
    { line: "She lives in London", stress: 3, why: "Acento en «London»: la noticia es el sitio." },
    { line: "She lives in London", stress: 0, why: "Acento en «she»: ella, no él." },
    { line: "I can't today", stress: 2, why: "Acento en «today»: hoy no; otro día quizá." },
    { line: "It's really expensive", stress: 1, why: "Acento en «really»: carísimo." },
    { line: "I told you yesterday", stress: 3, why: "Acento en «yesterday»: te lo dije ayer, no hoy." },
  ],
};

// ---------- #4 Swap drills: one frame, many swaps, said fast ----------
export const SWAPS: Record<C, { id: string; frame: string; means: string; swaps: string[] }[]> = {
  es: [
    { id: "tienes", frame: "¿Tienes ___?", means: "Have you got ___?", swaps: ["un bolígrafo", "hora", "cambio", "una bolsa", "wifi", "un cargador", "hambre", "frío"] },
    { id: "quiero", frame: "Quiero ___, por favor.", means: "I'd like ___, please.", swaps: ["un café", "la cuenta", "agua", "una mesa para dos", "un billete", "pagar", "una tostada", "la carta"] },
    { id: "donde", frame: "¿Dónde está ___?", means: "Where's ___?", swaps: ["el baño", "la estación", "el museo", "mi maleta", "la salida", "la farmacia", "la parada", "el centro"] },
    { id: "voy-a", frame: "Mañana voy a ___.", means: "Tomorrow I'm going to ___.", swaps: ["trabajar", "estudiar", "ver a mi madre", "ir al gimnasio", "descansar", "cocinar", "salir", "llamarte"] },
  ],
  en: [
    { id: "got", frame: "Have you got ___?", means: "¿Tienes ___?", swaps: ["a pen", "the time", "any change", "a bag", "Wi-Fi", "a charger", "a minute", "an umbrella"] },
    { id: "could", frame: "Could I have ___, please?", means: "¿Me pones ___, por favor?", swaps: ["a coffee", "the bill", "some water", "a table for two", "a ticket", "a receipt", "some toast", "the menu"] },
    { id: "where", frame: "Where's ___?", means: "¿Dónde está ___?", swaps: ["the toilet", "the station", "the museum", "my suitcase", "the exit", "the chemist's", "the bus stop", "the city centre"] },
    { id: "going", frame: "Tomorrow I'm going to ___.", means: "Mañana voy a ___.", swaps: ["work", "study", "see my mum", "go to the gym", "have a rest", "cook", "go out", "call you"] },
  ],
};

// ---------- #5 Spot the mistake: hear it wrong, say it right ----------
export const FIXES: Record<C, { wrong: string; right: string; why: string }[]> = {
  es: [
    { wrong: "Estoy embarazado de la confusión.", right: "Me da vergüenza la confusión.", why: "«Embarazada» means pregnant; embarrassed is «me da vergüenza»." },
    { wrong: "Soy cansado.", right: "Estoy cansado.", why: "How you feel right now takes estar." },
    { wrong: "Tengo veinte años viejo.", right: "Tengo veinte años.", why: "Age is just «tengo … años»." },
    { wrong: "Es una problema.", right: "Es un problema.", why: "«Problema» is masculine, despite the -a." },
    { wrong: "Estoy de Londres.", right: "Soy de Londres.", why: "Where you're from takes ser." },
    { wrong: "Veo María.", right: "Veo a María.", why: "Put the little «a» before a person." },
    { wrong: "Hay los libros en la mesa.", right: "Hay libros en la mesa.", why: "«Hay» goes with no «el/los»." },
    { wrong: "Soy profesor de un español.", right: "Soy profesor de español.", why: "No «un» before a subject or a job." },
    { wrong: "Estaba nadando ayer dos horas.", right: "Nadé dos horas ayer.", why: "A set stretch of time takes the «-é» past." },
    { wrong: "Gracias para todo.", right: "Gracias por todo.", why: "Thanks for something takes «por»." },
  ],
  en: [
    { wrong: "I have twenty years.", right: "I'm twenty.", why: "La edad va con «to be»: I'm twenty." },
    { wrong: "Actually I live in Madrid.", right: "At the moment I live in Madrid.", why: "«Actually» significa en realidad; actualmente es «at the moment»." },
    { wrong: "I am agree.", right: "I agree.", why: "«Agree» ya es un verbo: sin «am»." },
    { wrong: "She have a car.", right: "She has a car.", why: "Con she / he / it: «has»." },
    { wrong: "I'm very embarrassed, I'm going to have a baby.", right: "I'm pregnant, I'm going to have a baby.", why: "«Embarrassed» es tener vergüenza." },
    { wrong: "Yesterday I have gone to the cinema.", right: "Yesterday I went to the cinema.", why: "Con «yesterday», el pasado simple: went." },
    { wrong: "Is very cold.", right: "It's very cold.", why: "El inglés necesita «it»." },
    { wrong: "I am in London since May.", right: "I've been in London since May.", why: "Con «since», el «have been»." },
    { wrong: "Can you explain me?", right: "Can you explain it to me?", why: "Explain + algo + to me." },
    { wrong: "The people is nice.", right: "The people are nice.", why: "«People» es plural: are." },
  ],
};

// ---------- #6 Story retell ----------
export const STORIES: Record<C, { id: string; title: string; text: string; keys: string[]; prompt: string }[]> = {
  es: [
    { id: "tren", title: "The late train", text: "El lunes, Pablo llegó tarde a la estación. El tren ya había salido. Compró un café, esperó cuarenta minutos y cogió el siguiente. Al final llegó a la reunión justo a tiempo.", keys: ["lunes", "tarde", "tren", "café", "siguiente", "reunión"], prompt: "Retell it: who, what went wrong, and how it ended." },
    { id: "llaves", title: "The keys", text: "Marta salió a correr y dejó las llaves dentro de casa. Llamó a su vecina, que tenía una copia. Por la noche invitó a la vecina a cenar para darle las gracias.", keys: ["correr", "llaves", "vecina", "copia", "cenar", "gracias"], prompt: "Retell it: what happened, who helped, what she did after." },
    { id: "cumple", title: "The birthday", text: "Era el cumpleaños de Luis. Sus amigos le prepararon una fiesta sorpresa en un bar. Luis pensaba que nadie se acordaba, y cuando entró, todos gritaron: ¡Felicidades!", keys: ["cumpleaños", "fiesta", "sorpresa", "bar", "nadie", "felicidades"], prompt: "Retell it: whose birthday, the plan, the surprise." },
    { id: "lluvia", title: "The rain", text: "Íbamos a la playa, pero empezó a llover. Nos quedamos en un museo toda la tarde y nos encantó. Ahora queremos volver, aunque haga sol.", keys: ["playa", "llover", "museo", "tarde", "encantó", "volver"], prompt: "Retell it: the plan, what changed, what they think now." },
  ],
  en: [
    { id: "train", title: "El tren", text: "On Monday, Paul got to the station late. The train had already gone. He bought a coffee, waited forty minutes and got the next one. In the end he made it to the meeting just in time.", keys: ["monday", "late", "train", "coffee", "next", "meeting"], prompt: "Cuéntalo tú: quién, qué salió mal y cómo terminó." },
    { id: "keys", title: "Las llaves", text: "Martha went for a run and left her keys inside. She called her neighbour, who had a spare. That evening she invited the neighbour round for dinner to say thank you.", keys: ["run", "keys", "neighbour", "spare", "dinner", "thank"], prompt: "Cuéntalo tú: qué pasó, quién ayudó y qué hizo después." },
    { id: "birthday", title: "El cumpleaños", text: "It was Louis's birthday. His friends planned a surprise party at a pub. Louis thought everyone had forgotten, and when he walked in, they all shouted: Happy birthday!", keys: ["birthday", "surprise", "party", "pub", "forgotten", "shouted"], prompt: "Cuéntalo tú: de quién era, el plan y la sorpresa." },
    { id: "rain", title: "La lluvia", text: "We were going to the beach, but it started to rain. We spent the whole afternoon in a museum and loved it. Now we want to go back, even if it's sunny.", keys: ["beach", "rain", "museum", "afternoon", "loved", "back"], prompt: "Cuéntalo tú: el plan, qué cambió y qué piensan ahora." },
  ],
};

// ---------- #8 Spell it out loud ----------
/** Letters as they're said, for the voice. Invented names, postcodes and emails. */
export const SPELL: Record<C, { word: string; letters: string[]; kind: string }[]> = {
  es: [
    { word: "GARCÍA", letters: ["ge", "a", "erre", "ce", "i con tilde", "a"], kind: "surname" },
    { word: "VEGA", letters: ["uve", "e", "ge", "a"], kind: "surname" },
    { word: "BOSCH", letters: ["be", "o", "ese", "ce", "hache"], kind: "surname" },
    { word: "JIMÉNEZ", letters: ["jota", "i", "eme", "e con tilde", "ene", "e", "zeta"], kind: "surname" },
    { word: "28013", letters: ["dos", "ocho", "cero", "uno", "tres"], kind: "postcode" },
    { word: "ana.ruiz@correo.es", letters: ["ana", "punto", "ruiz", "arroba", "correo", "punto", "es"], kind: "email" },
    { word: "QUIJANO", letters: ["cu", "u", "i", "jota", "a", "ene", "o"], kind: "surname" },
    { word: "HUERTA", letters: ["hache", "u", "e", "erre", "te", "a"], kind: "surname" },
  ],
  en: [
    { word: "SMITH", letters: ["S", "M", "I", "T", "H"], kind: "apellido" },
    { word: "JONES", letters: ["J", "O", "N", "E", "S"], kind: "apellido" },
    { word: "WRIGHT", letters: ["W", "R", "I", "G", "H", "T"], kind: "apellido" },
    { word: "HAYES", letters: ["H", "A", "Y", "E", "S"], kind: "apellido" },
    { word: "N1 9GU", letters: ["N", "one", "nine", "G", "U"], kind: "código postal" },
    { word: "ana.ruiz@mail.co.uk", letters: ["ana", "dot", "ruiz", "at", "mail", "dot", "co", "dot", "uk"], kind: "email" },
    { word: "GEE", letters: ["G", "double E"], kind: "apellido" },
    { word: "IVES", letters: ["I", "V", "E", "S"], kind: "apellido" },
  ],
};
export const SPELL_TIPS: Record<C, string[]> = {
  es: ["Spanish letters: a, be, ce, de, e, efe, ge, hache, i, jota, ka, ele, eme, ene, eñe, o, pe, cu, erre, ese, te, u, uve, uve doble, equis, i griega, zeta.", "b is «be», v is «uve»: they sound the same, so people say «be de Barcelona» or «uve de Valencia».", "@ is «arroba», . is «punto», - is «guion»."],
  en: ["Las vocales engañan: A «ei», E «ii», I «ai», O «ou», U «iu».", "G «yii» y J «yei» se confunden: di «G for golf», «J for jam».", "Dos letras iguales: «double L», «double E». @ es «at», . es «dot»."],
};

// ---------- #9 Message replies ----------
export const MESSAGES: Record<C, { from: string; msg: string; reply: string; hint: string }[]> = {
  es: [
    { from: "Lucía", msg: "¿Quedamos mañana a las 7?", reply: "Vale, perfecto. ¿Dónde quedamos?", hint: "Say yes and ask where." },
    { from: "Marcos", msg: "Llego 10 min tarde, lo siento 🙏", reply: "No pasa nada, te espero.", hint: "Tell him it's fine, you'll wait." },
    { from: "Inés", msg: "¿Has visto mis llaves?", reply: "No, lo siento. ¿Has mirado en la cocina?", hint: "Say no and suggest the kitchen." },
    { from: "Mamá", msg: "¿Vienes a comer el domingo?", reply: "Sí, claro. ¿Llevo algo?", hint: "Say yes and offer to bring something." },
    { from: "Jefa", msg: "¿Puedes hacer el turno del sábado?", reply: "Lo siento, el sábado no puedo. ¿Y el domingo?", hint: "Say you can't on Saturday; offer Sunday." },
    { from: "Pablo", msg: "¡Feliz cumple! 🎉", reply: "¡Muchas gracias! ¿Te vienes a celebrarlo?", hint: "Thank him and invite him." },
    { from: "Casero", msg: "Mañana paso a mirar la caldera.", reply: "Vale, gracias. ¿A qué hora?", hint: "Say OK and ask what time." },
    { from: "Ana", msg: "No me encuentro bien, hoy no voy.", reply: "Vaya, lo siento. ¡Que te mejores!", hint: "Say you're sorry and hope she feels better." },
  ],
  en: [
    { from: "Amy", msg: "Shall we meet tomorrow at 7?", reply: "Yeah, sounds good. Where shall we meet?", hint: "Di que sí y pregunta dónde." },
    { from: "Ben", msg: "Running 10 mins late, sorry 🙏", reply: "No worries, I'll wait.", hint: "Dile que no pasa nada, que esperas." },
    { from: "Chloe", msg: "Have you seen my keys?", reply: "No, sorry. Have you looked in the kitchen?", hint: "Di que no y sugiere la cocina." },
    { from: "Mum", msg: "Are you coming for lunch on Sunday?", reply: "Yes, of course. Shall I bring anything?", hint: "Di que sí y ofrécete a llevar algo." },
    { from: "Manager", msg: "Can you do the Saturday shift?", reply: "Sorry, I can't do Saturday. What about Sunday?", hint: "Di que el sábado no puedes; ofrece el domingo." },
    { from: "Sam", msg: "Happy birthday! 🎉", reply: "Thanks so much! Do you fancy coming out to celebrate?", hint: "Dale las gracias e invítale." },
    { from: "Landlord", msg: "I'll pop round tomorrow to look at the boiler.", reply: "OK, thanks. What time?", hint: "Di que vale y pregunta a qué hora." },
    { from: "Jo", msg: "Not feeling great, not coming in today.", reply: "Oh no, sorry to hear that. Get well soon!", hint: "Di que lo sientes y que se mejore." },
  ],
};

// ---------- #12 "Why" cards, one per common slip, jargon-free ----------
export const WHY: Record<C, Record<string, { why: string; say: string[] }>> = {
  es: {
    "false-friend": { why: "Some Spanish words look like English ones but mean something else. «Embarazada» is pregnant, «actualmente» is at the moment, «librería» is a bookshop.", say: ["Me da vergüenza.", "Actualmente vivo en Londres.", "Voy a la librería."] },
    "ser-estar": { why: "Use ser for what something is (who, what, where from). Use estar for how it is right now and where it is.", say: ["Soy de Leeds.", "Estoy cansado.", "El museo está aquí."] },
    gender: { why: "Every Spanish noun is el or la. Most -o words are el and most -a words are la, but learn the odd ones with their word: el problema, la mano.", say: ["El problema es este.", "La mano.", "Un día bonito."] },
    age: { why: "In Spanish you «have» years: tengo veinte años. Never «soy veinte».", say: ["Tengo treinta años.", "¿Cuántos años tienes?", "Mi hija tiene cinco."] },
    hay: { why: "«Hay» means there is and there are, one word for both, and it never takes el or la straight after.", say: ["Hay un bar aquí.", "Hay muchas personas.", "¿Hay wifi?"] },
    "para-por": { why: "Para points to a goal or a person it's for. Por is the reason, the swap or the route: gracias por, por la mañana.", say: ["Es para ti.", "Gracias por todo.", "Paso por el parque."] },
    "personal-a": { why: "When you do something to a person, put a little «a» in front of them.", say: ["Veo a María.", "Llamo a mi madre.", "Conozco a tu hermano."] },
    hace: { why: "For «ago», Spanish puts hace in front: hace dos días.", say: ["Llegué hace dos días.", "Hace un año.", "¿Hace cuánto?"] },
    job: { why: "No un or una before a job: soy profesora, not soy una profesora.", say: ["Soy enfermero.", "Es abogada.", "Quiero ser médico."] },
    "bueno-bien": { why: "Bueno describes a thing (un buen café). Bien describes how it's done or how you are (lo haces bien, estoy bien).", say: ["Es un buen libro.", "Estoy bien.", "Hablas muy bien."] },
    "de-acuerdo": { why: "Agreeing needs three words: estoy de acuerdo. «Estoy acuerdo» is missing the de.", say: ["Estoy de acuerdo.", "No estoy de acuerdo.", "¿Estás de acuerdo?"] },
    que: { why: "English often drops «that»; Spanish never drops que.", say: ["Creo que sí.", "Dice que viene.", "Espero que estés bien."] },
    was: { why: "Era / estaba paints the background. Fui / estuve tells a finished stretch: estuve dos horas.", say: ["Estaba cansado.", "Estuve dos horas.", "Era un día bonito."] },
    al: { why: "a + el squeeze into al, and de + el into del.", say: ["Voy al cine.", "Vengo del trabajo.", "Al lado del banco."] },
    "acabo-de": { why: "«I've just…» is acabo de + the plain doing word.", say: ["Acabo de llegar.", "Acabo de comer.", "Acaba de salir."] },
  },
  en: {
    schwa: { why: "En inglés, muchas vocales sin acento se relajan en un sonido corto y neutro, como una «e» muy floja: «a» en «a coffee», «er» en «teacher».", say: ["a cup of tea", "teacher", "banana"] },
    gonna: { why: "En el habla, «going to» suele sonar «gonna». Entenderlo te ayuda; decirlo es opcional.", say: ["I'm going to call you.", "What are you going to do?", "It's going to rain."] },
    wanna: { why: "«Want to» suena a menudo «wanna». Para hablar, «want to» siempre está bien.", say: ["Do you want to come?", "I want to go home.", "Where do you want to eat?"] },
    "glottal-t": { why: "En Londres, la t en medio o al final de palabra a veces casi desaparece: «wa'er». Es normal oírla así.", say: ["water", "a bit of butter", "not a lot"] },
    "silent-h": { why: "La h inglesa suena, como un suspiro suave: «house», «hello». No es la j española.", say: ["Hello, how are you?", "my house", "I'm happy"] },
    "e-before-s": { why: "En inglés, la s puede empezar la palabra sin «e» delante: «school», no «eschool».", say: ["school", "Spain", "street"] },
    "final-s": { why: "La -s final cuenta: marca plural o «he/she». «He works», «two books».", say: ["He works here.", "two books", "She likes it."] },
    "final-consonant": { why: "En inglés, las consonantes finales se pronuncian: «bed», «cat», «dog».", say: ["bed", "good night", "big dog"] },
    th: { why: "La th suena con la lengua entre los dientes: «think» (como la z de Madrid) y «this» (más suave).", say: ["thank you", "this one", "Thursday"] },
    linking: { why: "En inglés las palabras se unen: «an apple» suena «anapple». Une el final de una con el principio de la siguiente.", say: ["an apple", "turn it off", "pick it up"] },
    stress: { why: "En la frase, las palabras importantes van fuertes y las pequeñas débiles. Marca la que lleva la noticia.", say: ["I want a TEA.", "It's in LONDON.", "I didn't say THAT."] },
    "dark-l": { why: "La l al final de palabra suena más oscura, casi una «u» suave: «well», «milk».", say: ["well", "milk", "people"] },
    diphthong: { why: "Muchas vocales inglesas se deslizan: «day» es «dei», «go» es «gou».", say: ["day", "go home", "nice time"] },
    age: { why: "La edad va con «to be»: «I'm twenty», no «I have twenty years».", say: ["I'm twenty.", "How old are you?", "She's five."] },
    cognate: { why: "Muchas palabras se parecen al español pero cambian el acento: «hotel» con acento al final, «comfortable» con tres sílabas.", say: ["hotel", "comfortable", "vegetables"] },
    tense: { why: "«I did» para un momento terminado (yesterday). «I've done» para algo con efecto ahora o sin fecha.", say: ["I went yesterday.", "I've been to London.", "I've lost my keys."] },
    polite: { why: "En inglés se pide con «could» o «can I», más «please». «I want» suena brusco.", say: ["Could I have a coffee, please?", "Can I pay by card?", "Could you help me?"] },
    "false-friend": { why: "Palabras que parecen españolas y no lo son: «actually» es en realidad, «embarrassed» es tener vergüenza, «library» es biblioteca.", say: ["At the moment I live here.", "I'm embarrassed.", "the library"] },
    "silent-letter": { why: "Algunas letras no suenan: la k de «know», la w de «write», la b de «climb».", say: ["I know.", "write it down", "Wednesday"] },
    "b-v": { why: "En inglés, b y v son distintas: la v con los dientes en el labio de abajo.", say: ["very good", "a van", "a big bag"] },
    "weak-form": { why: "Las palabras pequeñas se dicen débiles: «to» suena «tə», «for» suena «fə», «can» suena «kən».", say: ["I want to go.", "It's for you.", "I can swim."] },
  },
};

// ---------- #16 Weekly can-do diary ----------
export const CANDO_WEEK: Record<C, string[]> = {
  es: ["I can introduce myself and ask someone's name.", "I can order food and drink and pay.", "I can ask the way and understand a simple answer.", "I can talk about my week: what I did and what I'll do.", "I can say what I like and give one reason.", "I can cope when someone doesn't understand me.", "I can make a short phone call.", "I can tell a short story about something that happened."],
  en: ["Puedo presentarme y preguntar el nombre.", "Puedo pedir comida y bebida y pagar.", "Puedo preguntar el camino y entender una respuesta sencilla.", "Puedo hablar de mi semana: qué hice y qué haré.", "Puedo decir qué me gusta y dar una razón.", "Puedo salir del paso cuando no me entienden.", "Puedo hacer una llamada corta.", "Puedo contar una historia corta de algo que pasó."],
};

// ---------- #18 Three levels for every printable ----------
export const STRETCH: Record<C, string[]> = {
  es: ["Add a reason: … porque …", "Add a time: … ayer / mañana / el fin de semana …", "Ask a follow-up question back: ¿Y tú?", "Say it in the past: … ayer …", "Disagree politely: No estoy seguro; creo que …"],
  en: ["Añade una razón: … because …", "Añade un momento: … yesterday / tomorrow / at the weekend …", "Devuelve otra pregunta: What about you?", "Dilo en pasado: … yesterday …", "Discrepa con educación: I'm not sure; I think …"],
};

// ---------- #25 Conversation-club kit ----------
export const CLUB: Record<C, { title: string; mins: number; how: string; say?: string[] }[]> = {
  es: [
    { title: "Welcome and names", mins: 10, how: "Name badges with first names only (adults). Each person says their name, where they're from and one thing they like.", say: ["Me llamo…", "Soy de…", "Me gusta…"] },
    { title: "Question cube in fours", mins: 15, how: "Print the question cube from Cut and make. Roll, answer, ask the next person.", say: ["¿Y tú?", "¿De verdad?", "¡Qué bien!"] },
    { title: "Role-play swap", mins: 15, how: "Pairs pick a real-life scene; play it, then swap roles with the 🔄 button.", say: ["¿Me pone…?", "¿Cuánto es?", "Perdona, ¿cómo?"] },
    { title: "Say it without the word", mins: 10, how: "Tables of four play the taboo game on one phone.", say: ["Es una cosa que…", "Se usa para…", "¡Casi!"] },
    { title: "One thing I learned", mins: 5, how: "Each person says one phrase they'll use this week.", say: ["Esta semana voy a decir…"] },
  ],
  en: [
    { title: "Bienvenida y nombres", mins: 10, how: "Etiquetas con el nombre de pila (adultos). Cada uno dice su nombre, de dónde es y algo que le gusta.", say: ["My name's…", "I'm from…", "I like…"] },
    { title: "El cubo de preguntas en grupos de cuatro", mins: 15, how: "Imprime el cubo de Recorta y monta. Lanza, contesta y pregunta al siguiente.", say: ["What about you?", "Really?", "That's great!"] },
    { title: "Rol con cambio de papeles", mins: 15, how: "Por parejas, elegid una escena real; jugadla y cambiad los papeles con el botón 🔄.", say: ["Could I have…?", "How much is it?", "Sorry, could you say that again?"] },
    { title: "Dilo sin la palabra", mins: 10, how: "Mesas de cuatro juegan al tabú con un móvil.", say: ["It's a thing that…", "You use it to…", "Nearly!"] },
    { title: "Una cosa que he aprendido", mins: 5, how: "Cada persona dice una frase que usará esta semana.", say: ["This week I'm going to say…"] },
  ],
};

// ---------- #26 Workplace packs ----------
export const WORK: Record<C, { id: string; icon: string; title: string; note: string; groups: { head: string; lines: [string, string][] }[] }[]> = {
  es: [
    {
      id: "hospitality",
      icon: "🍽️",
      title: "Hospitality: a bar or restaurant in Spain",
      note: "For staff working front of house. Polite «usted» with customers.",
      groups: [
        { head: "Greeting and seating", lines: [["Buenas noches, ¿cuántos son?", "Good evening, how many of you?"], ["Pasen, por aquí.", "Come in, this way."], ["¿Tienen reserva?", "Have you got a booking?"]] },
        { head: "Taking the order", lines: [["¿Qué les pongo?", "What can I get you?"], ["¿Algo para beber?", "Anything to drink?"], ["El plato del día es…", "The dish of the day is…"], ["¿Alguna alergia?", "Any allergies?"]] },
        { head: "Problems", lines: [["Perdone la espera.", "Sorry for the wait."], ["Ahora mismo lo cambio.", "I'll change it right away."], ["Voy a preguntar en cocina.", "I'll ask in the kitchen."]] },
        { head: "The bill", lines: [["¿Les traigo la cuenta?", "Shall I bring the bill?"], ["¿Con tarjeta o en efectivo?", "Card or cash?"], ["¡Gracias, que vaya bien!", "Thanks, have a good evening!"]] },
      ],
    },
    {
      id: "reception",
      icon: "🏥",
      title: "Front desk at a health centre in Spain",
      note: "For reception and admin only: appointments and directions. Never give medical advice; staff pass health questions to a nurse or doctor.",
      groups: [
        { head: "At the desk", lines: [["Buenos días, ¿en qué puedo ayudarle?", "Good morning, how can I help?"], ["¿Tiene cita?", "Have you got an appointment?"], ["¿Me dice su nombre y su fecha de nacimiento?", "Can you tell me your name and date of birth?"]] },
        { head: "Appointments", lines: [["La primera cita libre es el martes a las diez.", "The first free appointment is Tuesday at ten."], ["¿Le viene bien?", "Does that suit you?"], ["Siéntese, por favor; ahora le llaman.", "Please take a seat; they'll call you shortly."]] },
        { head: "Passing it on", lines: [["Eso se lo tiene que decir la enfermera.", "The nurse will need to tell you that."], ["Le paso con la enfermera.", "I'll put you through to the nurse."], ["Si es urgente, llame al 112.", "If it's an emergency, call 112."]] },
      ],
    },
  ],
  en: [
    {
      id: "hospitality",
      icon: "🍽️",
      title: "Hostelería: un bar o restaurante en Londres",
      note: "Para quien atiende en sala. En inglés, la educación va en «could» y «please».",
      groups: [
        { head: "Recibir y sentar", lines: [["Hi there, table for how many?", "Hola, ¿mesa para cuántos?"], ["Come this way.", "Por aquí."], ["Have you got a booking?", "¿Tienen reserva?"]] },
        { head: "Tomar nota", lines: [["What can I get you?", "¿Qué les pongo?"], ["Anything to drink?", "¿Algo de beber?"], ["Today's special is…", "El plato del día es…"], ["Any allergies I should know about?", "¿Alguna alergia que deba saber?"]] },
        { head: "Problemas", lines: [["Sorry about the wait.", "Perdone la espera."], ["I'll change that for you straight away.", "Ahora mismo se lo cambio."], ["Let me check with the kitchen.", "Voy a preguntar en cocina."]] },
        { head: "La cuenta", lines: [["Shall I bring the bill?", "¿Les traigo la cuenta?"], ["Card or cash?", "¿Con tarjeta o en efectivo?"], ["Thanks, have a lovely evening!", "¡Gracias, que pasen buena noche!"]] },
      ],
    },
    {
      id: "reception",
      icon: "🏥",
      title: "Recepción de una consulta médica (GP) en Reino Unido",
      note: "Solo para recepción y administración: citas e indicaciones. Nunca des consejos médicos; las preguntas de salud se pasan a enfermería o al médico.",
      groups: [
        { head: "En el mostrador", lines: [["Morning, how can I help?", "Buenos días, ¿en qué puedo ayudarle?"], ["Have you got an appointment?", "¿Tiene cita?"], ["Can I take your name and date of birth?", "¿Me dice su nombre y fecha de nacimiento?"]] },
        { head: "Citas", lines: [["The next free appointment is Tuesday at ten.", "La primera cita libre es el martes a las diez."], ["Does that work for you?", "¿Le viene bien?"], ["Take a seat; they'll call you shortly.", "Siéntese; ahora le llaman."]] },
        { head: "Pasarlo a quien toca", lines: [["The nurse will need to answer that.", "Eso se lo tiene que contestar la enfermera."], ["I'll put you through to the nurse.", "Le paso con la enfermera."], ["If it's an emergency, call 999.", "Si es una emergencia, llame al 999."]] },
      ],
    },
  ],
};

// 31 Dec, the sixth set #12: four more workplace packs in both courses.
WORK.es.push(...WORK_MORE.es);
WORK.en.push(...WORK_MORE.en);
// 1 Jan, the eighth set #14: ten more professions in both courses.
WORK.es.push(...WORK_PRO.es);
WORK.en.push(...WORK_PRO.en);
