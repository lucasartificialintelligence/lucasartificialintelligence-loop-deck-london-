/**
 * The ninth set (1 Jan 2027): content for the learner drills. `es` = the Spain Spanish course (English screens),
 * `en` = the London English course (Spanish screens). Plain words only on screens: no grammar jargon. Invented names.
 */
type C = "en" | "es";

/* #1 Cognate booster: word endings that carry across, and the look-alikes that don't. */
export type Cognate = { from: string; to: string; ex: [string, string][] };
export const COGNATES: Record<C, { rules: Cognate[]; traps: [string, string, string][] }> = {
  es: {
    rules: [
      { from: "-tion", to: "-ción", ex: [["nation", "nación"], ["information", "información"], ["station", "estación"], ["reservation", "reserva"]] },
      { from: "-ty", to: "-dad", ex: [["city", "ciudad"], ["university", "universidad"], ["reality", "realidad"], ["quality", "calidad"]] },
      { from: "-ous", to: "-oso", ex: [["famous", "famoso"], ["delicious", "delicioso"], ["nervous", "nervioso"], ["curious", "curioso"]] },
      { from: "-ly", to: "-mente", ex: [["normally", "normalmente"], ["exactly", "exactamente"], ["really", "realmente"], ["finally", "finalmente"]] },
      { from: "-ist", to: "-ista", ex: [["tourist", "turista"], ["dentist", "dentista"], ["artist", "artista"], ["pianist", "pianista"]] },
      { from: "-ic", to: "-ico", ex: [["fantastic", "fantástico"], ["typical", "típico"], ["electric", "eléctrico"], ["romantic", "romántico"]] },
    ],
    traps: [
      ["embarrassed", "avergonzado", "«Embarazada» means pregnant."],
      ["actually", "en realidad", "«Actualmente» means nowadays."],
      ["library", "biblioteca", "«Librería» is a bookshop."],
      ["constipated", "estreñido", "«Constipado» means you've got a cold."],
      ["sensible", "sensato", "«Sensible» means sensitive."],
    ],
  },
  en: {
    rules: [
      { from: "-ción", to: "-tion", ex: [["nación", "nation"], ["información", "information"], ["estación", "station"], ["solución", "solution"]] },
      { from: "-dad", to: "-ty", ex: [["ciudad", "city"], ["universidad", "university"], ["realidad", "reality"], ["calidad", "quality"]] },
      { from: "-oso", to: "-ous", ex: [["famoso", "famous"], ["delicioso", "delicious"], ["nervioso", "nervous"], ["curioso", "curious"]] },
      { from: "-mente", to: "-ly", ex: [["normalmente", "normally"], ["exactamente", "exactly"], ["realmente", "really"], ["finalmente", "finally"]] },
      { from: "-ista", to: "-ist", ex: [["turista", "tourist"], ["dentista", "dentist"], ["artista", "artist"], ["pianista", "pianist"]] },
      { from: "-ico", to: "-ic", ex: [["fantástico", "fantastic"], ["típico", "typical"], ["eléctrico", "electric"], ["romántico", "romantic"]] },
    ],
    traps: [
      ["embarazada", "pregnant", "«Embarrassed» significa que te da vergüenza."],
      ["actualmente", "nowadays", "«Actually» significa en realidad."],
      ["librería", "bookshop", "«Library» es una biblioteca."],
      ["constipado", "I've got a cold", "«Constipated» es estreñido."],
      ["sensible", "sensitive", "«Sensible» en inglés significa sensato."],
    ],
  },
};

/* #2 Build it longer: each step adds a piece to the same sentence. */
export const BUILD_LONGER: Record<C, { id: string; steps: [string, string][] }[]> = {
  es: [
    { id: "coffee", steps: [["Quiero un café.", "I want a coffee."], ["Quiero un café con leche.", "I want a white coffee."], ["Quiero un café con leche, por favor.", "…please."], ["Quiero un café con leche y una tostada, por favor.", "…and a piece of toast, please."], ["Quiero un café con leche y una tostada, por favor, para llevar.", "…to take away."]] },
    { id: "weekend", steps: [["Voy a Madrid.", "I'm going to Madrid."], ["Voy a Madrid el sábado.", "…on Saturday."], ["Voy a Madrid el sábado con mi hermana.", "…with my sister."], ["Voy a Madrid el sábado con mi hermana porque es su cumpleaños.", "…because it's her birthday."]] },
    { id: "work", steps: [["Trabajo en un hotel.", "I work in a hotel."], ["Trabajo en un hotel en el centro.", "…in the centre."], ["Trabajo en un hotel en el centro desde hace dos años.", "…for two years."], ["Trabajo en un hotel en el centro desde hace dos años, y me gusta mucho.", "…and I really like it."]] },
  ],
  en: [
    { id: "coffee", steps: [["I'd like a coffee.", "Quiero un café."], ["I'd like a white coffee.", "…con leche."], ["I'd like a white coffee, please.", "…por favor."], ["I'd like a white coffee and a croissant, please.", "…y un cruasán."], ["I'd like a white coffee and a croissant to take away, please.", "…para llevar."]] },
    { id: "weekend", steps: [["I'm going to Brighton.", "Voy a Brighton."], ["I'm going to Brighton on Saturday.", "…el sábado."], ["I'm going to Brighton on Saturday with my sister.", "…con mi hermana."], ["I'm going to Brighton on Saturday with my sister because it's her birthday.", "…porque es su cumpleaños."]] },
    { id: "work", steps: [["I work in a hotel.", "Trabajo en un hotel."], ["I work in a hotel in the centre.", "…en el centro."], ["I've worked in a hotel in the centre for two years.", "…desde hace dos años."], ["I've worked in a hotel in the centre for two years, and I really like it.", "…y me gusta mucho."]] },
  ],
};

/* #3 El or la? (es) · A or an? (en): quick-fire. The answer is the whole little phrase, said out loud. */
export const QUICKFIRE: Record<C, { word: string; answer: string; tip: string }[]> = {
  es: [
    { word: "mesa", answer: "la mesa", tip: "Most words ending in -a take la." },
    { word: "libro", answer: "el libro", tip: "Most words ending in -o take el." },
    { word: "día", answer: "el día", tip: "One to learn: el día." },
    { word: "mano", answer: "la mano", tip: "One to learn: la mano." },
    { word: "problema", answer: "el problema", tip: "Words ending in -ma are often el." },
    { word: "estación", answer: "la estación", tip: "Words ending in -ción take la." },
    { word: "ciudad", answer: "la ciudad", tip: "Words ending in -dad take la." },
    { word: "coche", answer: "el coche", tip: "Learn it with el: el coche." },
    { word: "calle", answer: "la calle", tip: "Learn it with la: la calle." },
    { word: "agua", answer: "el agua", tip: "El agua, but it's still agua fría." },
    { word: "mapa", answer: "el mapa", tip: "One to learn: el mapa." },
    { word: "foto", answer: "la foto", tip: "Short for la fotografía." },
  ],
  en: [
    { word: "apple", answer: "an apple", tip: "An antes de un sonido de vocal." },
    { word: "banana", answer: "a banana", tip: "A antes de un sonido de consonante." },
    { word: "hour", answer: "an hour", tip: "La h no suena: an hour." },
    { word: "house", answer: "a house", tip: "Aquí la h sí suena: a house." },
    { word: "university", answer: "a university", tip: "Suena «iu»: a university." },
    { word: "umbrella", answer: "an umbrella", tip: "Suena «a»: an umbrella." },
    { word: "European", answer: "a European", tip: "Suena «iu»: a European." },
    { word: "honest man", answer: "an honest man", tip: "La h no suena: an honest man." },
    { word: "egg", answer: "an egg", tip: "Vocal: an egg." },
    { word: "one-way ticket", answer: "a one-way ticket", tip: "Suena «uan»: a one-way ticket." },
    { word: "MP", answer: "an MP", tip: "Suena «em»: an MP." },
    { word: "uniform", answer: "a uniform", tip: "Suena «iu»: a uniform." },
  ],
};

/* #4 Wishes and asks (es: "Quiero que…", "Espero que…") · "If…" sentences (en). Said, not written. */
export const WISH_IF: Record<C, { prompt: string; answer: string }[]> = {
  es: [
    { prompt: "I want you to come.", answer: "Quiero que vengas." },
    { prompt: "I hope you're well.", answer: "Espero que estés bien." },
    { prompt: "I want you to call me.", answer: "Quiero que me llames." },
    { prompt: "It's important that you rest.", answer: "Es importante que descanses." },
    { prompt: "I'm glad you're here.", answer: "Me alegro de que estés aquí." },
    { prompt: "I don't think it's open.", answer: "No creo que esté abierto." },
    { prompt: "Tell him to wait.", answer: "Dile que espere." },
    { prompt: "When you arrive, text me.", answer: "Cuando llegues, mándame un mensaje." },
  ],
  en: [
    { prompt: "Si llueve, me quedo en casa.", answer: "If it rains, I'll stay at home." },
    { prompt: "Si tengo tiempo, te llamo.", answer: "If I have time, I'll call you." },
    { prompt: "Si tuviera dinero, viajaría más.", answer: "If I had money, I'd travel more." },
    { prompt: "Si fuera tú, lo preguntaría.", answer: "If I were you, I'd ask." },
    { prompt: "Si calientas agua, hierve.", answer: "If you heat water, it boils." },
    { prompt: "Si lo hubiera sabido, habría venido.", answer: "If I'd known, I'd have come." },
    { prompt: "Si ves a Sam, dile hola.", answer: "If you see Sam, say hello." },
    { prompt: "Si no te gusta, devuélvelo.", answer: "If you don't like it, take it back." },
  ],
};

/* #5 Signs: drawn as styled boxes (no pictures), read aloud. */
export type Sign = { id: string; text: string; style: "red" | "blue" | "green" | "yellow" | "white" | "tube"; gloss: string };
export const SIGNS: Record<C, Sign[]> = {
  es: [
    { id: "salida", text: "SALIDA", style: "green", gloss: "Exit" },
    { id: "prohibido", text: "PROHIBIDO EL PASO", style: "red", gloss: "No entry" },
    { id: "empujar", text: "EMPUJAR", style: "white", gloss: "Push" },
    { id: "tirar", text: "TIRAR", style: "white", gloss: "Pull" },
    { id: "aseos", text: "ASEOS", style: "blue", gloss: "Toilets" },
    { id: "cerrado", text: "CERRADO POR VACACIONES", style: "yellow", gloss: "Closed for the holidays" },
    { id: "rebajas", text: "REBAJAS", style: "red", gloss: "Sale" },
    { id: "anden", text: "ANDÉN 3", style: "blue", gloss: "Platform 3" },
    { id: "ocupado", text: "OCUPADO", style: "red", gloss: "Engaged (toilet)" },
    { id: "horario", text: "ABIERTO DE 9 A 14", style: "white", gloss: "Open 9 till 2" },
  ],
  en: [
    { id: "way-out", text: "WAY OUT", style: "tube", gloss: "Salida" },
    { id: "mind-gap", text: "MIND THE GAP", style: "yellow", gloss: "Cuidado con el hueco" },
    { id: "no-entry", text: "NO ENTRY", style: "red", gloss: "Prohibido el paso" },
    { id: "push", text: "PUSH", style: "white", gloss: "Empujar" },
    { id: "pull", text: "PULL", style: "white", gloss: "Tirar" },
    { id: "toilets", text: "TOILETS", style: "blue", gloss: "Aseos" },
    { id: "sale", text: "SALE NOW ON", style: "red", gloss: "Rebajas ya" },
    { id: "platform", text: "PLATFORM 4", style: "blue", gloss: "Andén 4" },
    { id: "out-of-order", text: "OUT OF ORDER", style: "yellow", gloss: "No funciona" },
    { id: "keep-left", text: "KEEP LEFT", style: "tube", gloss: "Mantente a la izquierda" },
  ],
};

/* #6 Names and places that aren't said the way they're written. */
export const NAMES: Record<C, { say: string; sounds: string; tip: string }[]> = {
  es: [
    { say: "Cádiz", sounds: "KAH-deeth", tip: "The stress is on the first part; the z is a soft th." },
    { say: "Jerez", sounds: "heh-RETH", tip: "The j is a breathy h." },
    { say: "Zaragoza", sounds: "tha-ra-GO-tha", tip: "Both z's are a soft th in Spain." },
    { say: "Valladolid", sounds: "ba-ya-do-LEED", tip: "ll sounds like y; v like a soft b." },
    { say: "Jaén", sounds: "ha-EN", tip: "The accent puts the weight at the end." },
    { say: "Girona", sounds: "hee-RO-na", tip: "g before i is a breathy h." },
    { say: "Javier", sounds: "ha-BYEHR", tip: "Breathy j, soft v." },
    { say: "Guillermo", sounds: "gee-YEHR-mo", tip: "The u is silent; ll is y." },
    { say: "Begoña", sounds: "beh-GO-nya", tip: "ñ is ny, as in canyon." },
    { say: "Íñigo", sounds: "EE-nyee-go", tip: "The weight is on the very first sound." },
  ],
  en: [
    { say: "Leicester Square", sounds: "LES-ter", tip: "«Leicester» suena «Lester»: la mitad no se dice." },
    { say: "Marylebone", sounds: "MAR-li-bun", tip: "Casi nadie dice todas las letras." },
    { say: "Southwark", sounds: "SUTH-uk", tip: "La w no suena." },
    { say: "Greenwich", sounds: "GREN-ich", tip: "La w no suena y la primera parte es corta." },
    { say: "Holborn", sounds: "HO-bun", tip: "La l no suena." },
    { say: "Gloucester Road", sounds: "GLOS-ter", tip: "Como Leicester: «Gloster»." },
    { say: "Thames", sounds: "TEMZ", tip: "La th suena como una t." },
    { say: "Tottenham Court Road", sounds: "TOT-num", tip: "«Tottenham» en dos golpes." },
    { say: "Siobhan", sounds: "shi-VAWN", tip: "Un nombre irlandés: nada se dice como se escribe." },
    { say: "Niamh", sounds: "NEEV", tip: "Otro nombre irlandés muy común en Londres." },
  ],
};

/* #7 A casual ladder: the same idea, polite → casual → very casual. Nothing vulgar. */
export type Rung = { idea: string; mild: string; casual: string; very: string };
export const SLANG_LADDER: Record<C, Rung[]> = {
  en: [
    { idea: "gracias", mild: "Thank you.", casual: "Thanks.", very: "Cheers." },
    { idea: "amigo", mild: "my friend", casual: "mate", very: "bruv" },
    { idea: "cansadísimo", mild: "I'm very tired.", casual: "I'm shattered.", very: "I'm knackered." },
    { idea: "dinero", mild: "money", casual: "cash", very: "dosh" },
    { idea: "muy bueno", mild: "It's very good.", casual: "It's brilliant.", very: "It's well good." },
    { idea: "mirar", mild: "Let me look.", casual: "Let me have a look.", very: "Let's have a butcher's." },
    { idea: "estar harto", mild: "I'm annoyed.", casual: "I'm fed up.", very: "I'm proper fed up." },
    { idea: "de acuerdo", mild: "All right.", casual: "OK, fine.", very: "Sound." },
  ],
  es: [
    { idea: "great", mild: "Es estupendo.", casual: "¡Qué guay!", very: "¡Mola mogollón!" },
    { idea: "friend", mild: "mi amigo", casual: "un colega", very: "tío" },
    { idea: "exhausted", mild: "Estoy muy cansado.", casual: "Estoy hecho polvo.", very: "Estoy reventado." },
    { idea: "money", mild: "dinero", casual: "pasta", very: "pelas" },
    { idea: "work", mild: "el trabajo", casual: "el curro", very: "currar a tope" },
    { idea: "a lot", mild: "mucho", casual: "un montón", very: "mogollón" },
    { idea: "annoyed", mild: "Estoy enfadado.", casual: "Estoy mosqueado.", very: "Estoy rayado." },
    { idea: "OK", mild: "De acuerdo.", casual: "Vale.", very: "Vale, guay." },
  ],
};

/* #10 Real-world missions: get ready here, do it out there, say how it went. */
export const MISSIONS: Record<C, { id: string; title: string; where: string; lines: string[] }[]> = {
  es: [
    { id: "coffee", title: "Order a coffee in Spanish", where: "A Spanish café or bar, or a Spanish-speaking friend", lines: ["Un café con leche, por favor.", "¿Cuánto es?", "Gracias, ¡hasta luego!"] },
    { id: "ask-name", title: "Ask someone's name and where they're from", where: "A language exchange or class", lines: ["¿Cómo te llamas?", "¿De dónde eres?", "Encantado."] },
    { id: "voice-note", title: "Send a 20-second voice note", where: "A friend who speaks Spanish", lines: ["¡Hola! ¿Qué tal?", "Esta semana he estado muy liado.", "¿Quedamos el sábado?"] },
    { id: "phone", title: "Phone to ask if something's open", where: "A Spanish shop or restaurant, if you're there", lines: ["Hola, ¿están abiertos hoy?", "¿Hasta qué hora?", "Muchas gracias."] },
    { id: "compliment", title: "Give a compliment", where: "Anyone you chat to in Spanish", lines: ["¡Qué bonito!", "Me encanta tu…", "Está riquísimo."] },
  ],
  en: [
    { id: "coffee", title: "Pide un café en inglés", where: "Cualquier cafetería en Londres", lines: ["Could I get a latte, please?", "Can I pay by card?", "Cheers, thanks!"] },
    { id: "directions", title: "Pregunta cómo llegar a algún sitio", where: "Personal de una estación o una tienda", lines: ["Excuse me, how do I get to the station?", "Is it far?", "Thanks so much."] },
    { id: "small-talk", title: "Habla del tiempo con alguien", where: "Un compañero de trabajo o un vecino", lines: ["Lovely day, isn't it?", "Bit chilly this morning.", "Have a good one!"] },
    { id: "phone", title: "Llama para preguntar un horario", where: "Una tienda, la biblioteca o el centro de salud", lines: ["Hi, what time do you close today?", "Are you open on Sunday?", "Great, thank you."] },
    { id: "return", title: "Devuelve o cambia algo en una tienda", where: "Una tienda, con el tique", lines: ["Hi, I'd like to return this, please.", "I've got the receipt.", "Could I swap it for a different size?"] },
  ],
};

/* #11 Confidence check: topics rated before and after a short practice. */
export const CONF_TOPICS: Record<C, { id: string; title: string; lines: string[] }[]> = {
  es: [
    { id: "cafe", title: "Ordering food and drink", lines: ["Un café con leche, por favor.", "¿Me trae la cuenta?", "Sin hielo, por favor."] },
    { id: "me", title: "Talking about yourself", lines: ["Me llamo Sam y soy de Leeds.", "Trabajo en una oficina.", "Vivo aquí desde hace un año."] },
    { id: "directions", title: "Asking the way", lines: ["¿Dónde está la estación?", "¿Está lejos?", "¿Me lo repites, por favor?"] },
    { id: "plans", title: "Making plans", lines: ["¿Quedamos el viernes?", "¿A qué hora te va bien?", "Vale, nos vemos allí."] },
  ],
  en: [
    { id: "cafe", title: "Pedir comida y bebida", lines: ["Could I have a tea, please?", "Could we get the bill?", "No ice, thanks."] },
    { id: "me", title: "Hablar de ti", lines: ["I'm Ana and I'm from Seville.", "I work in a hotel.", "I've lived here for a year."] },
    { id: "directions", title: "Preguntar el camino", lines: ["Where's the station?", "Is it far?", "Sorry, could you say that again?"] },
    { id: "plans", title: "Hacer planes", lines: ["Are you free on Friday?", "What time suits you?", "Great, see you there."] },
  ],
};

/* #13 January reset: thirty small things, one a day, no streak. Each links to something that already exists. */
export const RESET_DAYS: [href: string, en: string, es: string][] = [
  ["/start", "Pick your goal", "Elige tu objetivo"],
  ["/today", "Do today's five minutes", "Haz los cinco minutos de hoy"],
  ["/review", "Clear your review queue", "Vacía tu repaso"],
  ["/conversations", "Have one conversation", "Ten una conversación"],
  ["/cognates", "Learn six word endings", "Aprende seis terminaciones"],
  ["/build-longer", "Build one sentence longer", "Alarga una frase"],
  ["/numbers", "Say ten numbers", "Di diez números"],
  ["/quickfire", "Do a quick-fire round", "Haz una ronda rápida"],
  ["/signs", "Read five signs aloud", "Lee cinco carteles en voz alta"],
  ["/names-places", "Say five place names", "Di cinco nombres de lugares"],
  ["/polite", "Climb the polite ladder", "Sube la escalera de cortesía"],
  ["/ask", "Ask five questions", "Haz cinco preguntas"],
  ["/opinion", "Give a 30-second opinion", "Da una opinión de 30 segundos"],
  ["/missions", "Get ready for a real mission", "Prepárate para una misión real"],
  ["/story-choice", "Steer a story", "Dirige una historia"],
  ["/wish-if", "Do the wishes or if drill", "Haz el ejercicio de deseos o del «if»"],
  ["/describe", "Describe a picture", "Describe un dibujo"],
  ["/another-way", "Say it another way", "Dilo de otra forma"],
  ["/bad-line", "Understand a bad line", "Entiende una llamada con ruido"],
  ["/confidence", "Check your confidence", "Mide tu confianza"],
  ["/coach", "Look at your coach notes", "Mira las notas del entrenador"],
  ["/bedtime", "Listen to a bedtime recap", "Escucha el repaso de la noche"],
  ["/time-to-lock", "See how fast you lock lines in", "Mira lo rápido que fijas frases"],
  ["/swap-roles", "Swap roles", "Cambia de papel"],
  ["/countdown", "Plan towards a date", "Planifica hacia una fecha"],
  ["/work", "Try your job's phrases", "Prueba las frases de tu trabajo"],
  ["/life", "Open a life pack", "Abre un pack de vida"],
  ["/review", "Clear your review queue again", "Vacía tu repaso otra vez"],
  ["/report", "Look at your month", "Mira tu mes"],
  ["/tutor-handover", "Print a page for a tutor or friend", "Imprime una hoja para un profesor o amigo"],
];

/* #15 Coach patterns: what the phone heard vs the line, for common slips. Pure, tested. */
export type Slip = { id: string; title: string; tip: string; drill: string[] };
export const SLIPS: Record<C, Slip[]> = {
  es: [
    { id: "ser-estar", title: "soy / estoy", tip: "Estoy for how and where you are right now; soy for who you are.", drill: ["Estoy cansado.", "Estoy en casa.", "Soy de Leeds."] },
    { id: "el-la", title: "el / la", tip: "Learn each word with its el or la, as one sound.", drill: ["la mesa", "el problema", "la ciudad"] },
    { id: "age", title: "Saying your age", tip: "In Spanish you have years: tengo treinta años.", drill: ["Tengo treinta años.", "¿Cuántos años tienes?", "Mi hija tiene cinco años."] },
    { id: "gustar", title: "me gusta / me gustan", tip: "Me gustan when it's more than one thing.", drill: ["Me gusta el café.", "Me gustan los perros.", "¿Te gustan las películas?"] },
  ],
  en: [
    { id: "age", title: "«I have 30 years»", tip: "En inglés la edad se «es»: I'm thirty.", drill: ["I'm thirty.", "How old are you?", "My daughter's five."] },
    { id: "s", title: "La -s de he / she", tip: "Con he, she o it, la acción lleva -s: she works.", drill: ["She works in a bank.", "He lives in Hackney.", "It takes ten minutes."] },
    { id: "people", title: "people is / people are", tip: "People son varias personas: people are.", drill: ["People are really friendly.", "The people here are nice.", "Lots of people are coming."] },
    { id: "make-do", title: "make / do", tip: "Do para tareas; make para crear algo.", drill: ["I do my homework.", "I make dinner.", "Can you do me a favour?"] },
  ],
};

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim();
/** Which slips the phone heard: the line said one thing, the words heard another. */
export function slipsIn(course: C, target: string, heard: string): string[] {
  const t = ` ${norm(target)} `;
  const h = ` ${norm(heard)} `;
  if (!h.trim() || t === h) return [];
  const out: string[] = [];
  if (course === "es") {
    if ((/ (estoy|estas|esta|estamos) /.test(t) && / (soy|eres|es|somos) /.test(h) && !/ (soy|eres|es|somos) /.test(t)) || (/ (soy|eres|somos) /.test(t) && / (estoy|estas|estamos) /.test(h))) out.push("ser-estar");
    const arts = (s: string) => [...s.matchAll(/ (el|la) ([a-z]+)/g)].map((m) => [m[1], m[2]] as const);
    const ta = arts(t);
    if (arts(h).some(([a, w]) => ta.some(([b, v]) => v === w && a !== b))) out.push("el-la");
    if (/ tengo [a-z0-9]+ anos /.test(t) && / soy [a-z0-9]+( anos)? /.test(h)) out.push("age");
    if (/ me gustan /.test(t) && / me gusta /.test(h) && !/ me gustan /.test(h)) out.push("gustar");
  } else {
    if (/ (i'm|i am) [a-z0-9]+ /.test(t) && / i have [a-z0-9]+ years /.test(h)) out.push("age");
    const v = t.match(/ (he|she|it) ([a-z]+s) /);
    if (v && new RegExp(` ${v[1]} ${v[2]!.replace(/e?s$/, "")}e? `).test(h)) out.push("s");
    if (/ people are /.test(t) && / people is /.test(h)) out.push("people");
    if ((/ make /.test(t) && / do /.test(h) && !/ do /.test(t)) || (/ do /.test(t) && / make /.test(h) && !/ make /.test(t))) out.push("make-do");
  }
  return out;
}

/* #12 Bedtime recap: five minutes of today's misses, said twice with a gap, no microphone. */
export function bedtimeLines(log: { c: C; t: string; s: number; at: string }[], course: C, today: string, max = 12): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const e of [...log].reverse()) if (e.c === course && e.at.slice(0, 10) === today && e.s < 60 && !seen.has(e.t)) {
    seen.add(e.t);
    out.push(e.t);
  }
  return out.slice(0, max);
}

/* #14 Time to lock: how many tries each line took to lock in (two clean answers in a row). */
export function triesToLock(answers: { key: string; score: number }[], clean = 85): { lines: { key: string; tries: number }[]; average: number | null } {
  const by = new Map<string, number[]>();
  for (const a of answers) by.set(a.key, [...(by.get(a.key) ?? []), a.score]);
  const lines: { key: string; tries: number }[] = [];
  for (const [key, xs] of by) {
    for (let i = 1; i < xs.length; i++) if (xs[i]! >= clean && xs[i - 1]! >= clean) {
      lines.push({ key, tries: i + 1 });
      break;
    }
  }
  const average = lines.length ? Math.round((lines.reduce((a, l) => a + l.tries, 0) / lines.length) * 10) / 10 : null;
  return { lines: lines.sort((a, b) => a.tries - b.tries), average };
}
