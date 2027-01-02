/**
 * The thirteenth set (2 Jan 2027): content. `es` = the Spain Spanish course (English screens), `en` = the London
 * English course (Spanish screens). Lines are [say, means]. Invented names; nothing vulgar; no medical advice; no
 * real account details.
 */
import type { L, LineSet, Listen } from "@/content/tenth";

type C = "en" | "es";

/* #1 Scenario cards: a place, a problem and a person, combined at random */
export const SCENARIO: Record<C, { places: string[]; problems: { p: string; lines: L[] }[]; people: string[] }> = {
  es: {
    places: ["At the chemist's", "At a café", "At the station", "In a shop", "At the hotel desk"],
    problems: [
      { p: "they've given you the wrong thing", lines: [["Perdone, creo que esto no es lo que pedí.", "Sorry, I don't think this is what I asked for."], ["¿Me lo puede cambiar?", "Could you change it for me?"]] },
      { p: "you're in a real hurry", lines: [["Lo siento, tengo mucha prisa.", "Sorry, I'm in a real hurry."], ["¿Puede ser rápido, por favor?", "Could it be quick, please?"]] },
      { p: "you've forgotten your wallet", lines: [["¡Vaya! Me he dejado la cartera.", "Oh no! I've left my wallet behind."], ["¿Puedo pagar con el móvil?", "Can I pay with my phone?"]] },
      { p: "you can't hear well", lines: [["Perdone, no le oigo bien.", "Sorry, I can't hear you well."], ["¿Puede hablar un poco más alto?", "Could you speak a bit louder?"]] },
    ],
    people: ["a very friendly assistant", "someone who speaks fast", "someone who's tired", "a manager"],
  },
  en: {
    places: ["En la farmacia", "En una cafetería", "En la estación", "En una tienda", "En la recepción del hotel"],
    problems: [
      { p: "te han dado otra cosa", lines: [["Sorry, I don't think this is what I asked for.", "Perdone, creo que esto no es lo que pedí."], ["Could you swap it for me, please?", "¿Me lo puede cambiar?"]] },
      { p: "tienes muchísima prisa", lines: [["Sorry, I'm in a bit of a rush.", "Perdone, tengo un poco de prisa."], ["Could we be quick, please?", "¿Podemos ir rápido, por favor?"]] },
      { p: "te has olvidado la cartera", lines: [["Oh no, I've left my wallet at home.", "Vaya, me he dejado la cartera en casa."], ["Can I pay with my phone?", "¿Puedo pagar con el móvil?"]] },
      { p: "no oyes bien", lines: [["Sorry, I can't hear you very well.", "Perdone, no le oigo bien."], ["Could you speak up a bit?", "¿Puede hablar un poco más alto?"]] },
    ],
    people: ["alguien muy simpático", "alguien que habla rapidísimo", "alguien cansado", "un encargado"],
  },
};

/* #2–7 Line sets */
const set = (id: string, title: string, lines: L[], note?: string): LineSet => ({ id, title, lines, ...(note ? { note } : {}) });
export const NEGOTIATE: Record<C, LineSet[]> = {
  es: [set("market", "At a market", [["¿Cuánto cuesta este?", "How much is this one?"], ["Es un poco caro. ¿Me lo deja en veinte?", "It's a bit expensive. Would you do it for twenty?"], ["Si me llevo dos, ¿me hace descuento?", "If I take two, will you give me a discount?"]]), set("rent", "The rent", [["¿El precio es negociable?", "Is the price negotiable?"], ["¿Y si firmo por un año?", "And if I sign for a year?"]]), set("pay", "A pay rise", [["Quería hablar de mi sueldo.", "I'd like to talk about my salary."], ["Este año he asumido más responsabilidades.", "This year I've taken on more responsibility."]])],
  en: [set("market", "En un mercadillo", [["How much is this one?", "¿Cuánto cuesta este?"], ["It's a bit pricey. Would you do twenty?", "Es un poco caro. ¿Me lo deja en veinte?"], ["If I take two, can you do me a deal?", "Si me llevo dos, ¿me hace un precio?"]]), set("rent", "El alquiler", [["Is there any room on the price?", "¿Hay margen en el precio?"], ["What if I sign for a year?", "¿Y si firmo por un año?"]]), set("pay", "Una subida de sueldo", [["Could we talk about my salary?", "¿Podemos hablar de mi sueldo?"], ["I've taken on a lot more this year.", "Este año he asumido mucho más."]])],
};
export const CAR_HIRE: Record<C, LineSet[]> = {
  es: [set("hire", "Hiring a car", [["Tengo una reserva para un coche.", "I've got a car booking."], ["¿El seguro está incluido?", "Is insurance included?"], ["¿Hay que devolverlo con el depósito lleno?", "Does it need to come back with a full tank?"]]), set("petrol", "At the petrol station", [["Lleno, por favor.", "Fill it up, please."], ["¿Qué surtidor?", "Which pump?"], ["¿Dónde está el aire para las ruedas?", "Where's the air for the tyres?"]])],
  en: [set("hire", "Alquilar un coche", [["Hi, I've got a car booked.", "Hola, tengo un coche reservado."], ["Is insurance included?", "¿El seguro está incluido?"], ["Does it need to come back full?", "¿Hay que devolverlo lleno?"]]), set("petrol", "En la gasolinera", [["Pump four, please.", "El surtidor cuatro, por favor."], ["Can I pay at the pump?", "¿Puedo pagar en el surtidor?"], ["Where can I check the tyres?", "¿Dónde puedo mirar las ruedas?"]])],
};
export const LOST: Record<C, LineSet[]> = {
  es: [set("lost", "Lost property", [["He perdido la mochila en el tren.", "I've lost my rucksack on the train."], ["Es negra, con una etiqueta roja.", "It's black, with a red tag."], ["¿Me avisan si aparece?", "Will you let me know if it turns up?"]]), set("theft", "Reporting a theft (not an emergency)", [["Vengo a denunciar un robo.", "I've come to report a theft."], ["Me han robado el móvil en el metro.", "My phone was stolen on the metro."], ["Necesito una copia de la denuncia para el seguro.", "I need a copy of the report for the insurance."]], "In an emergency in Spain, call 112.")],
  en: [set("lost", "Objetos perdidos", [["I've lost my rucksack on the train.", "He perdido la mochila en el tren."], ["It's black, with a red tag on it.", "Es negra, con una etiqueta roja."], ["Could you let me know if it turns up?", "¿Me avisan si aparece?"]]), set("theft", "Denunciar un robo (no urgente)", [["I'd like to report a theft.", "Quiero denunciar un robo."], ["My phone was taken on the Tube.", "Me han quitado el móvil en el metro."], ["I need a crime reference number for the insurance.", "Necesito un número de denuncia para el seguro."]], "En una urgencia en el Reino Unido, llama al 999. Si no es urgente, al 101.")],
};
export const LIFE_EVENTS: Record<C, LineSet[]> = {
  es: [set("congrats", "Good news", [["¡Enhorabuena!", "Congratulations!"], ["¡Felicidades por la boda!", "Congratulations on the wedding!"], ["Me alegro muchísimo por ti.", "I'm so happy for you."]]), set("sorry", "Sad news", [["Lo siento muchísimo.", "I'm so sorry."], ["Te acompaño en el sentimiento.", "My deepest sympathy."], ["Si necesitas algo, aquí estoy.", "If you need anything, I'm here."]]), set("well", "Someone's ill", [["¡Que te mejores!", "Get well soon!"], ["¿Cómo te encuentras?", "How are you feeling?"]])],
  en: [set("congrats", "Buenas noticias", [["Congratulations!", "¡Enhorabuena!"], ["Congratulations on the wedding!", "¡Felicidades por la boda!"], ["I'm so happy for you.", "Me alegro muchísimo por ti."]]), set("sorry", "Malas noticias", [["I'm so sorry.", "Lo siento muchísimo."], ["I'm sorry for your loss.", "Te acompaño en el sentimiento."], ["If there's anything I can do, just say.", "Si puedo hacer algo, dímelo."]]), set("well", "Alguien está enfermo", [["Get well soon!", "¡Que te mejores!"], ["How are you feeling?", "¿Cómo te encuentras?"]])],
};
export const COMPLIMENTS: Record<C, LineSet[]> = {
  es: [set("give", "Giving a compliment", [["¡Qué bien te queda!", "That really suits you!"], ["Te ha quedado buenísimo.", "It's turned out delicious."], ["Has hecho un trabajo estupendo.", "You've done a great job."]]), set("take", "Taking a compliment", [["¡Gracias, qué amable!", "Thanks, that's kind!"], ["¿Tú crees? ¡Gracias!", "Do you think so? Thanks!"]]), set("thanks", "Saying thank you properly", [["Muchísimas gracias por todo.", "Thank you so much for everything."], ["Te lo agradezco de verdad.", "I really appreciate it."]])],
  en: [set("give", "Hacer un cumplido", [["That really suits you!", "¡Qué bien te queda!"], ["This is delicious.", "Esto está buenísimo."], ["You did a brilliant job.", "Has hecho un trabajo estupendo."]]), set("take", "Aceptar un cumplido", [["Aw, thanks, that's kind of you!", "¡Ay, gracias, qué amable!"], ["Do you think so? Thank you!", "¿Tú crees? ¡Gracias!"]]), set("thanks", "Dar las gracias bien", [["Thanks so much for everything.", "Muchísimas gracias por todo."], ["I really appreciate it.", "Te lo agradezco de verdad."]])],
};
export const WEATHER_PLANS: Record<C, LineSet[]> = {
  es: [set("plans", "Weather and plans", [["Mañana va a llover, así que mejor vamos al museo.", "It's going to rain tomorrow, so we'd better go to the museum."], ["Si hace sol, comemos en la terraza.", "If it's sunny, we'll eat on the terrace."], ["Dicen que va a hacer mucho calor.", "They say it's going to be really hot."]])],
  en: [set("plans", "El tiempo y los planes", [["It's meant to rain tomorrow, so let's do the museum.", "Mañana va a llover, así que vamos al museo."], ["If it's sunny, we'll sit outside.", "Si hace sol, nos sentamos fuera."], ["Apparently it'll be freezing at the weekend.", "Dicen que el fin de semana va a hacer un frío que pela."]])],
};

/* #8 Story continuation */
export const CONTINUE: Record<C, { start: string; model: string; means: string }[]> = {
  es: [
    { start: "Eran las nueve de la noche y Sara oyó un ruido en la cocina.", model: "Fue a mirar y vio que el gato había tirado un vaso.", means: "She went to look and saw the cat had knocked over a glass." },
    { start: "El tren se paró de repente en medio del campo.", model: "Nadie sabía qué pasaba, así que Tom preguntó al revisor.", means: "Nobody knew what was happening, so Tom asked the conductor." },
    { start: "Al abrir la puerta, Ana encontró un paquete sin nombre.", model: "Dentro había una carta de una vieja amiga.", means: "Inside there was a letter from an old friend." },
  ],
  en: [
    { start: "It was nine at night when Sara heard a noise in the kitchen.", model: "She went to look and saw the cat had knocked over a glass.", means: "Fue a mirar y vio que el gato había tirado un vaso." },
    { start: "The train suddenly stopped in the middle of nowhere.", model: "Nobody knew what was going on, so Tom asked the guard.", means: "Nadie sabía qué pasaba, así que Tom le preguntó al revisor." },
    { start: "When Ana opened the door, she found a parcel with no name on it.", model: "Inside there was a letter from an old friend.", means: "Dentro había una carta de una vieja amiga." },
  ],
};

/* #9 Graded listening ladder: one story, three levels */
export const GRADED: Record<C, { level: string; item: Listen }[]> = {
  es: [
    { level: "A1", item: { id: "g1", lines: [{ who: "a", t: "Leo va a la panadería. Compra pan. Vuelve a casa." }], q: "What does Leo buy?", options: ["Bread", "Milk", "Fruit"], answer: 0 } },
    { level: "A2", item: { id: "g2", lines: [{ who: "a", t: "Leo fue a la panadería, pero no quedaba pan, así que compró unas magdalenas." }], q: "Why did Leo buy muffins?", options: ["He prefers them", "There was no bread left", "They were cheaper"], answer: 1 } },
    { level: "B1", item: { id: "g3", lines: [{ who: "a", t: "Cuando Leo llegó a la panadería, ya no quedaba pan, así que, aunque no le apetecían mucho, acabó llevándose unas magdalenas para no volver con las manos vacías." }], q: "How did Leo feel about the muffins?", options: ["He really wanted them", "He didn't much fancy them", "He hated them"], answer: 1 } },
  ],
  en: [
    { level: "A1", item: { id: "g1", lines: [{ who: "a", t: "Leo goes to the bakery. He buys bread. He goes home." }], q: "¿Qué compra Leo?", options: ["Pan", "Leche", "Fruta"], answer: 0 } },
    { level: "A2", item: { id: "g2", lines: [{ who: "a", t: "Leo went to the bakery, but there wasn't any bread left, so he bought some muffins." }], q: "¿Por qué compró magdalenas?", options: ["Le gustan más", "No quedaba pan", "Eran más baratas"], answer: 1 } },
    { level: "B1", item: { id: "g3", lines: [{ who: "a", t: "By the time Leo got to the bakery, they'd sold out of bread, so, even though he didn't really fancy them, he ended up getting some muffins rather than going home empty-handed." }], q: "¿Qué le parecían las magdalenas?", options: ["Le apetecían mucho", "No le apetecían mucho", "Las odiaba"], answer: 1 } },
  ],
};

/* #10 Radio phone-in */
export const PHONE_IN: Record<C, { item: Listen; reply: L }[]> = {
  es: [
    { item: { id: "p1", lines: [{ who: "b", t: "Hola, llamo desde Valencia. ¿Qué planes recomiendan para un día de lluvia?" }], q: "What does the caller want?", options: ["Ideas for a rainy day", "A restaurant", "Train times"], answer: 0 }, reply: ["Le recomiendo el museo de ciencias.", "I'd recommend the science museum."] },
    { item: { id: "p2", lines: [{ who: "a", t: "Buenas tardes, soy Marta. Quería saber a qué hora empieza el concierto del sábado." }], q: "What does Marta ask?", options: ["The price", "The start time", "The place"], answer: 1 }, reply: ["Empieza a las nueve de la noche.", "It starts at nine in the evening."] },
  ],
  en: [
    { item: { id: "p1", lines: [{ who: "b", t: "Hi, I'm calling from Croydon. What would you suggest for a rainy day out?" }], q: "¿Qué quiere el oyente?", options: ["Ideas para un día de lluvia", "Un restaurante", "Horarios de tren"], answer: 0 }, reply: ["I'd suggest the Science Museum.", "Le recomiendo el Museo de la Ciencia."] },
    { item: { id: "p2", lines: [{ who: "a", t: "Afternoon, it's Kate here. I just wanted to know what time the concert starts on Saturday." }], q: "¿Qué pregunta Kate?", options: ["El precio", "La hora", "El sitio"], answer: 1 }, reply: ["It kicks off at nine in the evening.", "Empieza a las nueve de la noche."] },
  ],
};

/* #11 Echo dictation */
export const ECHO: Record<C, string[]> = {
  es: ["El autobús llega a las ocho y cuarto.", "Mi hermana vive cerca del parque.", "No me acuerdo de dónde he dejado las llaves.", "Si tienes tiempo, llámame esta tarde."],
  en: ["The bus gets in at quarter past eight.", "My sister lives near the park.", "I can't remember where I put my keys.", "If you've got time, give me a ring this afternoon."],
};

/* #12 Stress that changes meaning */
export const STRESS: Record<C, { line: string; stress: string; means: string }[]> = {
  es: [
    { line: "Yo no dije que él lo cogió.", stress: "YO", means: "Someone else said it, not me." },
    { line: "Yo no dije que él lo cogió.", stress: "ÉL", means: "I said someone took it, just not him." },
    { line: "¿Vienes tú o viene ella?", stress: "TÚ", means: "I'm asking about you in particular." },
  ],
  en: [
    { line: "I didn't say he took it.", stress: "I", means: "Lo dijo otra persona, no yo." },
    { line: "I didn't say he took it.", stress: "SAY", means: "No lo dije, quizá lo insinué." },
    { line: "I didn't say he took it.", stress: "HE", means: "Dije que alguien lo cogió, pero no él." },
    { line: "I didn't say he took it.", stress: "TOOK", means: "Quizá lo tomó prestado, no que se lo llevara." },
  ],
};

/* #13 Reading maths aloud */
export const MATHS_ALOUD: [written: string, en: string, es: string][] = [
  ["x² + 3", "x squared plus three", "equis al cuadrado más tres"],
  ["¾", "three quarters", "tres cuartos"],
  ["0.25", "nought point two five", "cero coma veinticinco"],
  ["2x = 10", "two x equals ten", "dos equis igual a diez"],
  ["√16 = 4", "the square root of sixteen is four", "la raíz cuadrada de dieciséis es cuatro"],
  ["15%", "fifteen per cent", "quince por ciento"],
  ["3 × 4 = 12", "three times four is twelve", "tres por cuatro son doce"],
  ["a ≠ b", "a is not equal to b", "a es distinto de b"],
];

/* #14 Science method, spoken */
export const METHOD: [en: string, es: string][] = [
  ["My hypothesis is that… because…", "Mi hipótesis es que… porque…"],
  ["First, we measured…", "Primero, medimos…"],
  ["We kept … the same to make it a fair test.", "Mantuvimos … igual para que fuera una prueba justa."],
  ["The results show that…", "Los resultados muestran que…"],
  ["In conclusion, my hypothesis was right / wrong because…", "En conclusión, mi hipótesis era correcta / incorrecta porque…"],
  ["Next time, I would…", "La próxima vez…"],
];

/* #16 Explain it to a friend in 30 seconds */
export const EXPLAIN: { subject: string; idea: [string, string]; prompts: [string, string][]; model: [string, string] }[] = [
  { subject: "science", idea: ["photosynthesis", "la fotosíntesis"], prompts: [["plants", "plantas"], ["sunlight", "luz del sol"], ["food", "comida"]], model: ["Plants use sunlight to make their own food.", "Las plantas usan la luz del sol para fabricar su comida."] },
  { subject: "geography", idea: ["erosion", "la erosión"], prompts: [["water", "agua"], ["wears away", "desgasta"], ["rock", "roca"]], model: ["Erosion is when water or wind slowly wears away rock.", "La erosión es cuando el agua o el viento desgastan la roca poco a poco."] },
  { subject: "history", idea: ["a primary source", "una fuente primaria"], prompts: [["from the time", "de la época"], ["letter", "carta"], ["evidence", "prueba"]], model: ["A primary source comes from the time, like a letter from the war.", "Una fuente primaria es de la época, como una carta de la guerra."] },
  { subject: "maths", idea: ["a percentage", "un porcentaje"], prompts: [["out of a hundred", "de cada cien"], ["half", "mitad"], ["fifty", "cincuenta"]], model: ["A percentage means out of a hundred, so half is fifty per cent.", "Un porcentaje es de cada cien, así que la mitad es el cincuenta por ciento."] },
];

/* #18 Phrase map: places on a drawn city, each with its own lines */
export const MAP_PLACES: Record<C, { id: string; pic: string; x: number; y: number; name: string; href: string; lines: string[] }[]> = {
  es: [
    { id: "cafe", pic: "☕", x: 20, y: 25, name: "Café", href: "/conversations?c=es", lines: ["Un café con leche, por favor.", "¿Me trae la cuenta, por favor?", "Gracias, ¡hasta luego!"] },
    { id: "station", pic: "🚉", x: 75, y: 25, name: "Station", href: "/announcements?c=es", lines: ["¿De qué vía sale el tren?", "Un billete de ida y vuelta, por favor.", "¿A qué hora sale el próximo?"] },
    { id: "doctor", pic: "🩺", x: 20, y: 72, name: "Doctor's", href: "/doctor?c=es", lines: ["Me duele la garganta desde hace tres días.", "¿Es algo grave?", "¿Cuándo tengo que volver?"] },
    { id: "shop", pic: "🛍️", x: 50, y: 50, name: "Shop", href: "/complaint-ladder?c=es", lines: ["¿Cuánto cuesta este?", "¿Lo tiene en otra talla?", "¿Puedo pagar con tarjeta?"] },
    { id: "work", pic: "💼", x: 78, y: 72, name: "Work", href: "/small-talk?c=es", lines: ["¿Qué tal el fin de semana?", "¿Para cuándo lo necesitas?", "¿Me oís bien?"] },
  ],
  en: [
    { id: "cafe", pic: "☕", x: 20, y: 25, name: "Cafetería", href: "/conversations", lines: ["Could I have a tea, please?", "Could we get the bill, please?", "Cheers, thanks!"] },
    { id: "station", pic: "🚉", x: 75, y: 25, name: "Estación", href: "/announcements", lines: ["Which platform does it leave from?", "A return, please.", "What time's the next one?"] },
    { id: "doctor", pic: "🩺", x: 20, y: 72, name: "Médico", href: "/doctor", lines: ["I've had a sore throat for three days.", "Is it anything serious?", "When should I come back?"] },
    { id: "shop", pic: "🛍️", x: 50, y: 50, name: "Tienda", href: "/complaint-ladder", lines: ["How much is this one?", "Have you got it in another size?", "Can I pay by card?"] },
    { id: "work", pic: "💼", x: 78, y: 72, name: "Trabajo", href: "/small-talk", lines: ["Good weekend?", "When do you need it by?", "Can everyone hear me OK?"] },
  ],
};

/* #29 Italian starter (a pilot, like Portuguese) */
export const IT_UNITS: { id: string; title: string; lines: { pt: string; en: string; sounds: string }[] }[] = [
  { id: "hello", title: "Hello and goodbye", lines: [{ pt: "Buongiorno!", en: "Good morning!", sounds: "bwon-JOR-no" }, { pt: "Come sta?", en: "How are you? (polite)", sounds: "KOH-meh stah" }, { pt: "Bene, grazie.", en: "Fine, thanks.", sounds: "BEH-neh, GRAHT-see-eh" }, { pt: "Piacere.", en: "Nice to meet you.", sounds: "pya-CHEH-reh" }, { pt: "Arrivederci!", en: "Goodbye!", sounds: "ah-ree-veh-DEHR-chee" }] },
  { id: "cafe", title: "At the bar", lines: [{ pt: "Un caffè, per favore.", en: "An espresso, please.", sounds: "oon kahf-FEH, pehr fah-VOH-reh" }, { pt: "Un cornetto alla crema.", en: "A custard croissant.", sounds: "oon kor-NET-toh AHL-lah KREH-mah" }, { pt: "Quanto costa?", en: "How much is it?", sounds: "KWAHN-toh KOH-stah" }, { pt: "Posso pagare con la carta?", en: "Can I pay by card?", sounds: "POHS-soh pah-GAH-reh kon lah KAR-tah" }, { pt: "Il conto, per favore.", en: "The bill, please.", sounds: "eel KON-toh, pehr fah-VOH-reh" }] },
  { id: "around", title: "Getting around", lines: [{ pt: "Dov'è la stazione?", en: "Where's the station?", sounds: "doh-VEH lah staht-SYOH-neh" }, { pt: "È lontano?", en: "Is it far?", sounds: "eh lon-TAH-noh" }, { pt: "Sempre dritto.", en: "Straight on.", sounds: "SEM-preh DREET-toh" }, { pt: "A destra.", en: "On the right.", sounds: "ah DEH-strah" }, { pt: "A sinistra.", en: "On the left.", sounds: "ah see-NEE-strah" }] },
  { id: "help", title: "When you're stuck", lines: [{ pt: "Scusi.", en: "Excuse me.", sounds: "SKOO-zee" }, { pt: "Non capisco.", en: "I don't understand.", sounds: "non kah-PEE-skoh" }, { pt: "Può ripetere, per favore?", en: "Could you repeat that, please?", sounds: "pwoh ree-PEH-teh-reh, pehr fah-VOH-reh" }, { pt: "Più piano, per favore.", en: "More slowly, please.", sounds: "pyoo PYAH-noh, pehr fah-VOH-reh" }, { pt: "Parla inglese?", en: "Do you speak English?", sounds: "PAR-lah een-GLEH-zeh" }] },
];

/* #30 Portuguese listening quizzes (pilot) */
export const PT_LISTEN: { id: string; text: string; q: string; options: string[]; answer: number }[] = [
  { id: "l1", text: "O comboio para o Porto parte da linha três.", q: "Which platform for Porto?", options: ["One", "Three", "Five"], answer: 1 },
  { id: "l2", text: "A loja fecha às sete da tarde.", q: "When does the shop close?", options: ["At five", "At seven", "At nine"], answer: 1 },
  { id: "l3", text: "Desculpe, o café está fechado hoje.", q: "What's the problem?", options: ["The café is closed today", "There's no milk", "It's too expensive"], answer: 0 },
];
