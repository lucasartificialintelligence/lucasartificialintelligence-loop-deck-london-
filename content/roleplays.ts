/**
 * End-of-level roleplays (the owner, 17 Dec: "AI roleplay at the end of each level", built free and scripted while
 * paid AI is on hold; London Mate is the AI version, switched off). A short scene with a clear goal, a toolkit of the
 * phrases taught, one curveball, and the learner's pace. `say` is the other person's line (in the language learnt);
 * `means` is it in the learner's language; `answers` are what counts (best match wins), `keys` any one of which also
 * counts (the curveball's beef / fish); `whisper` is the rescue in the learner's language.
 */
import type { RolePlay, RoleTurn } from "./roleplays-types";
import { EN_SCENES } from "./scenes-en";
import { ES_SCENES } from "./scenes-es";
import { BRANCHES } from "./branches";
export type { RolePlay, RoleTurn, Setting } from "./roleplays-types";

export const ROLEPLAYS: RolePlay[] = [
  {
    id: "dinner-en",
    lang: "en",
    ui: "es",
    title: "Salir a cenar en Londres",
    goal: "Pedir mesa, pedir la comida, salir del paso cuando no queda lo que querías, y pagar. Todo en voz alta, a tu ritmo.",
    where: "Un restaurante en Londres",
    minutes: 6,
    icon: "🍽️",
    toolkit: [
      { say: "A table for two, please.", means: "Una mesa para dos, por favor." },
      { say: "Can I have the…?", means: "¿Me pone el / la…?" },
      { say: "Sorry, could you say that slower?", means: "Perdona, ¿puede decirlo más despacio?" },
      { say: "Just the bill, please.", means: "Solo la cuenta, por favor." },
    ],
    turns: [
      { say: "Hi there! Table for how many?", means: "¡Hola! ¿Mesa para cuántos?", answers: ["A table for two please", "Table for two please", "For two please", "Two please", "Just two please"], keys: ["two", "one", "three", "four"], whisper: "Te pregunta para cuántos sois. Empieza: «A table for…»" },
      { say: "Lovely. What can I get you?", means: "Muy bien. ¿Qué le pongo?", answers: ["Can I have the chicken please", "Can I get the chicken please", "I'd like the chicken please", "The chicken please"], keys: ["chicken"], whisper: "Te pregunta qué quieres. Pide el pollo: «Can I have the chicken, please?»" },
      { say: "Oh, I'm so sorry, we're out of chicken today. Would you like the beef or the fish?", means: "Uy, lo siento, hoy no queda pollo. ¿Quiere la carne o el pescado?", answers: ["The fish please", "I'll have the fish please", "The beef please", "I'll have the beef please", "Fish please", "Beef please"], keys: ["fish", "beef"], whisper: "No queda pollo. Elige carne (beef) o pescado (fish): «The fish, please.»", curve: true, aside: "Oh no… the fish is lovely here, though." },
      { say: "Great choice. And anything to drink?", means: "Buena elección. ¿Y para beber?", answers: ["Just water please", "A glass of water please", "Can I have a water please", "Water please", "A Coke please"], keys: ["water", "coke", "juice", "beer", "wine", "tea", "coffee"], whisper: "Te pregunta qué quieres beber. Prueba: «Just water, please.»" },
      { say: "Here you go. How was everything?", means: "Aquí tiene. ¿Qué tal todo?", answers: ["It was lovely thanks", "It was really good thanks", "Delicious thank you", "Really nice thanks"], keys: ["lovely", "good", "delicious", "nice", "great"], whisper: "Te pregunta qué tal la comida. Di: «It was lovely, thanks.»", aside: "Mine was delicious!" },
      { say: "Can I get you anything else?", means: "¿Le traigo algo más?", answers: ["Just the bill please", "Can I have the bill please", "Could we get the bill please", "The bill please"], keys: ["bill"], whisper: "¿Algo más? Pide la cuenta: «Just the bill, please.»" },
      { say: "Are you paying together or separately?", means: "¿Pagan juntos o por separado?", answers: ["Together please", "Separately please", "Together", "Separately"], keys: ["together", "separately"], whisper: "Juntos (together) o por separado (separately): «Together, please.»", curve: true, aside: "I don't mind, you choose!" },
      { say: "And is that card or cash?", means: "¿Con tarjeta o en efectivo?", answers: ["Card please", "By card please", "Cash please", "Card"], keys: ["card", "cash"], whisper: "Tarjeta (card) o efectivo (cash): «Card, please.»" },
    ],
    bye: "Perfect. Thanks so much, and have a lovely evening!",
  },
  {
    id: "dinner-es",
    lang: "es",
    ui: "en",
    title: "Going out for dinner in Spain",
    goal: "Get a table, order, cope when they've run out of what you wanted, and pay. All out loud, at your own pace.",
    where: "A restaurant in Spain",
    minutes: 6,
    icon: "🍽️",
    toolkit: [
      { say: "Una mesa para dos, por favor.", means: "A table for two, please." },
      { say: "Quiero el…, por favor.", means: "I'd like the…, please." },
      { say: "Perdona, ¿puedes hablar más despacio?", means: "Sorry, can you speak more slowly?" },
      { say: "La cuenta, por favor.", means: "The bill, please." },
    ],
    turns: [
      { say: "¡Hola! ¿Para cuántos?", means: "Hi! For how many?", answers: ["Para dos, por favor", "Una mesa para dos, por favor", "Somos dos", "Para dos"], keys: ["dos", "uno", "tres", "cuatro"], whisper: "They're asking how many. Start with: «Para dos…»" },
      { say: "Muy bien. ¿Qué quieres tomar?", means: "Great. What would you like?", answers: ["Quiero el pollo, por favor", "El pollo, por favor", "Para mí, el pollo", "¿Me pones el pollo?"], keys: ["pollo"], whisper: "They're asking what you want. Order the chicken: «Quiero el pollo, por favor.»" },
      { say: "Ay, lo siento, hoy no queda pollo. ¿Quieres carne o pescado?", means: "Oh, sorry, there's no chicken left today. Would you like meat or fish?", answers: ["Pescado, por favor", "Carne, por favor", "El pescado, por favor", "La carne, por favor"], keys: ["pescado", "carne"], whisper: "No chicken left. Choose meat (carne) or fish (pescado): «Pescado, por favor.»", curve: true, aside: "¡Vaya! Pues el pescado aquí está buenísimo." },
      { say: "Perfecto. ¿Y para beber?", means: "Perfect. And to drink?", answers: ["Agua, por favor", "Un agua, por favor", "Una cerveza, por favor", "Un vino tinto, por favor"], keys: ["agua", "cerveza", "vino", "zumo", "café"], whisper: "They're asking about a drink. Try: «Agua, por favor.»" },
      { say: "Aquí tienes. ¿Qué tal todo?", means: "Here you go. How was everything?", answers: ["Muy bien, gracias", "Todo muy rico, gracias", "Muy rico, gracias", "Buenísimo, gracias"], keys: ["bien", "rico", "buenísimo", "bueno"], whisper: "They're asking how the food was. Say: «Muy rico, gracias.»", aside: "¡El mío estaba buenísimo!" },
      { say: "¿Quieres algo más?", means: "Anything else?", answers: ["La cuenta, por favor", "Nada más, la cuenta por favor", "¿Me traes la cuenta?", "No, gracias. La cuenta, por favor"], keys: ["cuenta"], whisper: "Anything else? Ask for the bill: «La cuenta, por favor.»" },
      { say: "¿Pagáis juntos o por separado?", means: "Are you paying together or separately?", answers: ["Juntos, por favor", "Por separado, por favor", "Juntos", "Por separado"], keys: ["juntos", "separado"], whisper: "Together (juntos) or separately (por separado): «Juntos, por favor.»", curve: true, aside: "Me da igual, ¡elige tú!" },
      { say: "¿Con tarjeta o en efectivo?", means: "Card or cash?", answers: ["Con tarjeta, por favor", "En efectivo", "Con tarjeta"], keys: ["tarjeta", "efectivo"], whisper: "Card (con tarjeta) or cash (en efectivo): «Con tarjeta, por favor.»" },
    ],
    bye: "¡Perfecto! Muchas gracias, ¡que tengas buena noche!",
  },
  // The gauntlet (18 Dec, night; Gemini's module 16): one coffee, four curveballs back to back. Recovery speed over perfection.
  {
    id: "gauntlet-en",
    lang: "en",
    ui: "es",
    title: "El reto: cuatro imprevistos, un café",
    goal: "Pide un café mientras todo cambia: el precio, la leche, una pregunta personal y las prisas. Recupérate rápido, no perfecto.",
    where: "Una cafetería en Londres",
    setting: "cafe",
    minutes: 3,
    icon: "⚡",
    toolkit: [
      { say: "Oh, then just the coffee, please.", means: "Uf, entonces solo el café, por favor." },
      { say: "Regular, please.", means: "Normal, por favor." },
      { say: "I'm in a bit of a rush.", means: "Tengo un poco de prisa." },
      { say: "Could I get it to take away?", means: "¿Me lo pones para llevar?" },
    ],
    turns: [
      { say: "Hiya, what can I get you?", means: "¡Hola! ¿Qué te pongo?", answers: ["A tea with milk and a croissant please", "Can I get a tea with milk please", "A latte please"], keys: ["tea", "latte", "coffee"], whisper: "Pide: «A tea with milk and a croissant, please.»" },
      { say: "Just so you know, croissants are four quid from today.", means: "Que sepas que desde hoy los cruasanes cuestan cuatro libras.", answers: ["Oh then just the coffee please", "Fair enough that's fine", "Four quid then no croissant thanks"], keys: ["just", "fine", "no"], whisper: "Decide rápido: «Oh, then just the coffee, please.»", curve: true, aside: "Four quid? Wow." },
      { say: "What milk? Regular, oat or soya?", means: "¿Qué leche? ¿Normal, de avena o de soja?", answers: ["Regular please", "Oat please", "Soya please"], keys: ["regular", "oat", "soya"], whisper: "Elige una: «Regular, please.»", curve: true, aside: "So many choices!" },
      { say: "You're not from round here, are you? Where are you from?", means: "Tú no eres de aquí, ¿no? ¿De dónde eres?", answers: ["No I'm from Madrid", "I'm Spanish what about you", "Madrid is it that obvious"], keys: ["from", "spanish", "obvious"], whisper: "Responde y sigue con buen rollo: «No, I'm from Madrid. Is it that obvious?»", curve: true, aside: "Ha, just a little bit!" },
      { say: "Sorry, the machine's playing up. It'll be ten minutes. Can you wait?", means: "Perdona, la máquina va mal. Serán diez minutos. ¿Puedes esperar?", answers: ["I'm in a bit of a rush could I get it to take away", "Sorry I can't I've got a train to catch", "That's fine I'll wait"], keys: ["rush", "away", "train", "wait"], whisper: "Las prisas: «I'm in a bit of a rush. Could I get it to take away?»", curve: true, aside: "We've got a train, remember!" },
      { say: "Sorted. That's three twenty.", means: "Listo. Son tres veinte.", answers: ["Card please", "Can I pay by phone", "Here you go"], keys: ["card", "phone", "here"], whisper: "Paga: «Card, please.»" },
    ],
    bye: "Cheers, have a good one!",
  },
  {
    id: "gauntlet-es",
    lang: "es",
    ui: "en",
    title: "The gauntlet: four curveballs, one coffee",
    goal: "Order a coffee while everything changes: the price, the milk, a personal question and a time crunch. Recover fast, not perfectly.",
    where: "A café in Spain",
    setting: "cafe",
    minutes: 3,
    icon: "⚡",
    toolkit: [
      { say: "Uf, entonces solo el café, por favor.", means: "Oh, then just the coffee, please." },
      { say: "Normal, por favor.", means: "Regular, please." },
      { say: "Tengo un poco de prisa.", means: "I'm in a bit of a rush." },
      { say: "¿Me lo pones para llevar?", means: "Could I have it to take away?" },
    ],
    turns: [
      { say: "¡Hola! ¿Qué te pongo?", means: "Hi! What can I get you?", answers: ["Un café con leche y un cruasán, por favor", "Un café con leche, por favor", "¿Me pones un café con leche?"], keys: ["café"], whisper: "Order: «Un café con leche y un cruasán, por favor.»" },
      { say: "Ah, que sepas que desde hoy el cruasán cuesta tres euros.", means: "Ah, just so you know, from today the croissant costs three euros.", answers: ["Uf, entonces solo el café, por favor", "Vale, no pasa nada", "¿Tres euros? Entonces sin cruasán"], keys: ["solo", "vale", "sin"], whisper: "Decide fast: «Uf, entonces solo el café, por favor.»", curve: true, aside: "¿Tres euros? ¡Madre mía!" },
      { say: "¿Con qué leche? ¿Normal, de avena, sin lactosa?", means: "What milk? Regular, oat, lactose-free?", answers: ["Normal, por favor", "De avena, por favor", "Sin lactosa, por favor"], keys: ["normal", "avena", "lactosa"], whisper: "Pick one: «Normal, por favor.»", curve: true, aside: "¡Cuántas leches hay ahora!" },
      { say: "Oye, tú no eres de aquí, ¿no? ¿De dónde eres?", means: "Hey, you're not from round here, are you? Where are you from?", answers: ["No, soy de Londres", "Soy inglés, ¿y tú?", "De Londres, ¿se nota?"], keys: ["soy", "londres", "nota"], whisper: "Answer and keep it light: «No, soy de Londres. ¿Se nota?»", curve: true, aside: "Jaja, ¡se nota un poquito!" },
      { say: "Uy, la cafetera va fatal. Son diez minutos. ¿Puedes esperar?", means: "Oops, the coffee machine's playing up. It's ten minutes. Can you wait?", answers: ["Uf, tengo prisa. ¿Me lo pones para llevar?", "No puedo, tengo que coger un tren", "Vale, espero, no pasa nada"], keys: ["prisa", "llevar", "tren", "espero"], whisper: "Time crunch: «Uf, tengo prisa. ¿Me lo pones para llevar?»", curve: true, aside: "¡Que perdemos el tren!" },
      { say: "Hecho. Son uno ochenta.", means: "Done. That's one eighty.", answers: ["Con tarjeta, por favor", "Aquí tienes", "¿Puedo pagar con el móvil?"], keys: ["tarjeta", "tienes", "móvil"], whisper: "Pay the bill: «Con tarjeta, por favor.»" },
    ],
    bye: "¡Gracias! ¡Que llegues a tiempo!",
  },
];

/** Short scene extensions of single hacks, at the same dinner table (the owner, 17 Dec: opt-in, scoped to the hack). */
const ext = (id: string, hack: string, lang: "en" | "es", title: string, goal: string, turns: RoleTurn[], bye: string): RolePlay => ({
  id,
  hack,
  lang,
  ui: lang === "en" ? "es" : "en",
  title,
  goal,
  where: lang === "en" ? "Cenando en Londres" : "Dinner in Spain",
  minutes: 3,
  icon: "🎬",
  toolkit: [],
  turns,
  bye,
});
const C = "companion" as const;

const FIRST_SCENES: RolePlay[] = [
  ext("scene-esh1", "esh1", "es", "In scene: talking about yesterday", "Use fui a, estaba and iba a in a real chat over dinner.", [
    { by: C, say: "¿Qué hiciste ayer?", means: "What did you do yesterday?", answers: ["Fui al cine", "Fui a la playa", "Fui a trabajar", "Fui al parque"], keys: ["fui"], whisper: "Say where you went with «Fui a…»: «Fui al cine.»" },
    { by: C, say: "¿Y qué estabas haciendo cuando te llamé?", means: "And what were you doing when I called you?", answers: ["Estaba comiendo", "Estaba trabajando", "Estaba caminando", "Estaba hablando con mi amigo"], keys: ["estaba"], whisper: "What you were doing: «Estaba» + -ando / -iendo: «Estaba comiendo.»" },
    { by: C, say: "¿Y por qué no viniste a la fiesta?", means: "And why didn't you come to the party?", answers: ["Iba a ir, pero estaba cansado", "Iba a ir, pero estaba cansada", "Iba a ir"], keys: ["iba"], whisper: "«Iba a…» is I was going to: «Iba a ir, pero estaba cansado.»", curve: true },
    { say: "¿Todo bien por aquí?", means: "Everything alright here?", answers: ["Sí, todo muy bien, gracias", "Muy bien, gracias"], keys: ["bien"], whisper: "Tell the waiter all's well: «Muy bien, gracias.»" },
  ], "¡Perfecto! Que aproveche."),
  ext("scene-esh7", "esh7", "es", "In scene: quick commands at the table", "Tell your companion what to do: mira, come, abre, habla.", [
    { by: C, say: "No encuentro la carta. ¿Dónde está?", means: "I can't find the menu. Where is it?", answers: ["Mira, está ahí", "Mira, ahí", "Mira"], keys: ["mira"], whisper: "Tell them to look: «Mira, está ahí.»" },
    { by: C, say: "¿Y qué hago con este pan?", means: "And what do I do with this bread?", answers: ["Cómelo", "Come", "Pruébalo"], keys: ["come", "cómelo", "pruébalo"], whisper: "Tell them to eat it: «Cómelo.»" },
    { by: C, say: "¡Uf, qué calor hace aquí!", means: "Phew, it's so hot in here!", answers: ["Abre la ventana", "Abre la puerta"], keys: ["abre"], whisper: "Tell them to open the window: «Abre la ventana.»", curve: true },
    { by: C, say: "Oye, te voy a contar un secreto…", means: "Hey, I'm going to tell you a secret…", answers: ["Habla, te escucho", "Habla", "Cuéntamelo"], keys: ["habla", "escucho", "cuéntamelo"], whisper: "Tell them to go on: «Habla, te escucho.»" },
  ], "¡Jaja! Vale, escucha…"),
  ext("scene-esh6", "esh6", "es", "In scene: para or por", "Para by default; por for how long and how much, in a real chat.", [
    { say: "¡Hola! ¿Una mesa para cuántos?", means: "Hi! A table for how many?", answers: ["Para dos, por favor", "Una mesa para dos, por favor"], keys: ["dos"], whisper: "A table for two: «Para dos, por favor.»" },
    { by: C, say: "¿Y este regalo? ¿Para quién es?", means: "And this present? Who's it for?", answers: ["Es para ti", "Es para mi madre", "Es para mi padre", "Es para mi amigo"], keys: ["para"], whisper: "Who it's for takes para: «Es para ti.»" },
    { by: C, say: "¿Cuánto pagaste por el regalo?", means: "How much did you pay for the present?", answers: ["Lo compré por veinte euros", "Pagué veinte euros", "Por veinte euros"], keys: ["por", "euros"], whisper: "A price takes por: «Lo compré por veinte euros.»", curve: true },
    { by: C, say: "¿Y cuánto tiempo caminaste hoy?", means: "And how long did you walk today?", answers: ["Caminé por dos horas", "Caminé por una hora", "Por dos horas"], keys: ["por", "horas", "hora"], whisper: "How long takes por: «Caminé por dos horas.»" },
  ], "¡Normal que tengas hambre!"),
  ext("scene-esh10", "esh10", "es", "In scene: the four ques", "What, than, that and so!, over dinner.", [
    { by: C, say: "¿Qué quieres beber?", means: "What do you want to drink?", answers: ["Quiero agua", "Quiero un vino", "Una cerveza, por favor"], keys: ["quiero", "agua", "vino", "cerveza"], whisper: "Say what you want: «Quiero agua.»" },
    { by: C, say: "¿Te gusta este restaurante?", means: "Do you like this restaurant?", answers: ["Creo que es muy bueno", "Sí, creo que es muy bueno", "Creo que es mejor que el otro"], keys: ["creo"], whisper: "Give your opinion with «Creo que…»: «Creo que es muy bueno.»" },
    { say: "¡Aquí tenéis la paella para dos!", means: "Here's the paella for two!", answers: ["¡Qué grande!", "¡Qué rica!", "¡Qué bien!"], keys: ["qué"], whisper: "React with ¡Qué…!: «¡Qué grande!»", curve: true },
    { by: C, say: "¿Es mejor que la paella de tu madre?", means: "Is it better than your mum's paella?", answers: ["Es mejor que la de mi madre", "No, la de mi madre es mejor", "Sí, es mejor que la de mi madre"], keys: ["mejor"], whisper: "Compare with «mejor que»: «Es mejor que la de mi madre.»" },
  ], "¡Jaja, no se lo digas!"),
  ext("scene-enh26", "enh26", "en", "En escena: hablar de ayer", "Usar I went, I was …ing e I was going to en una charla de verdad durante la cena.", [
    { by: C, say: "So what did you do yesterday?", means: "¿Y qué hiciste ayer?", answers: ["I went to the cinema", "I went to the park", "I went to work"], keys: ["went"], whisper: "Di adónde fuiste: «I went to the cinema.»" },
    { by: C, say: "And what were you doing when I called?", means: "¿Y qué estabas haciendo cuando te llamé?", answers: ["I was eating", "I was working", "I was walking"], keys: ["was"], whisper: "«I was» + -ing: «I was eating.»" },
    { by: C, say: "Why didn't you come to the party?", means: "¿Por qué no viniste a la fiesta?", answers: ["I was going to come but I was tired", "I was going to but I was tired", "I was tired"], keys: ["tired", "going"], whisper: "«I was going to…, but…»: «I was going to come, but I was tired.»", curve: true },
    { say: "Everything alright here?", means: "¿Todo bien por aquí?", answers: ["Yes, lovely, thanks", "Yes thanks", "It's lovely thanks"], keys: ["thanks", "lovely", "yes"], whisper: "Dile al camarero que todo bien: «Yes, lovely, thanks.»" },
  ], "Lovely. Enjoy the rest of your evening!"),
  ext("scene-enh35", "enh35", "en", "En escena: órdenes en la mesa", "Decirle a tu acompañante qué hacer: look, eat, open, tell me.", [
    { by: C, say: "I can't find the menu anywhere.", means: "No encuentro la carta por ningún sitio.", answers: ["Look, it's there", "Look, it's over there", "Look"], keys: ["look"], whisper: "Dile que mire: «Look, it's there.»" },
    { by: C, say: "What do I do with this bread?", means: "¿Qué hago con este pan?", answers: ["Eat it", "Try it"], keys: ["eat", "try"], whisper: "Dile que se lo coma: «Eat it.»" },
    { by: C, say: "Phew, it's so hot in here!", means: "¡Uf, qué calor hace aquí!", answers: ["Open the window", "Open the door"], keys: ["open"], whisper: "Dile que abra la ventana: «Open the window.»", curve: true },
    { by: C, say: "Can I tell you a secret?", means: "¿Te cuento un secreto?", answers: ["Go on, tell me", "Tell me", "Go on"], keys: ["tell", "go"], whisper: "Dile que lo cuente: «Go on, tell me.»" },
  ], "Okay, okay! Listen…"),
  ext("scene-enh6", "enh6", "en", "En escena: for y to", "For para alguien, cuánto tiempo y cuánto cuesta; to para una acción.", [
    { say: "Hi there! Table for how many?", means: "¡Hola! ¿Mesa para cuántos?", answers: ["A table for two please", "For two please"], keys: ["two"], whisper: "Una mesa para dos: «A table for two, please.»" },
    { by: C, say: "Ooh, a present! Who's it for?", means: "¡Uy, un regalo! ¿Para quién es?", answers: ["It's for you", "It's for my mum", "It's for my friend"], keys: ["for"], whisper: "Para alguien, for: «It's for you.»" },
    { by: C, say: "So why did you come to London?", means: "¿Y por qué viniste a Londres?", answers: ["I came to learn English", "I came to work", "I came to study"], keys: ["came"], whisper: "Para + acción es to, nunca for: «I came to learn English.»", curve: true },
    { by: C, say: "How long did you walk today?", means: "¿Cuánto tiempo caminaste hoy?", answers: ["I walked for two hours", "For two hours", "I walked for an hour"], keys: ["for", "hours", "hour"], whisper: "Cuánto tiempo, for: «I walked for two hours.»" },
  ], "Wow, no wonder you're hungry!"),
  ext("scene-enh36", "enh36", "en", "En escena: los cuatro «que»", "What, than, that y so, durante la cena.", [
    { by: C, say: "What do you want to drink?", means: "¿Qué quieres beber?", answers: ["I'd like some water", "Water please", "I'd like a Coke"], keys: ["water", "coke", "wine", "beer"], whisper: "Di qué quieres: «I'd like some water.»" },
    { by: C, say: "Do you like this place?", means: "¿Te gusta este sitio?", answers: ["I think it's really good", "Yes, I think it's great", "I think it's better than the other one"], keys: ["think"], whisper: "Opina con I think: «I think it's really good.»" },
    { say: "Here's your fish and chips!", means: "¡Aquí tiene su pescado con patatas!", answers: ["That's so big!", "So big!", "How big!", "Wow, that's so big"], keys: ["big"], whisper: "Reacciona: «That's so big!» (nunca «What big!»)", curve: true },
    { by: C, say: "Is it better than your mum's cooking?", means: "¿Está mejor que lo que cocina tu madre?", answers: ["It's better than my mum's", "No, my mum's is better", "Yes, it's better than my mum's"], keys: ["better"], whisper: "Compara con than: «It's better than my mum's.»" },
  ], "Ha! Don't tell her!"),
];

/** Every hack's scene (17 Dec: one per hack), the first eight at the dinner table, the rest in their own places. */
export const EXTENSIONS: RolePlay[] = [...FIRST_SCENES, ...EN_SCENES, ...ES_SCENES];
// Branching scenes (19 Dec): each turn gets its reactions, one per answer, from content/branches.ts.
for (const r of EXTENSIONS) BRANCHES[r.id]?.forEach((reacts, i) => r.turns[i] && (r.turns[i] = { ...r.turns[i]!, reacts }));

/** The scene extension for a hack, if it has one. */
export const sceneFor = (hack: string) => EXTENSIONS.find((r) => r.hack === hack);

export const rolePlay = (id: string) => ROLEPLAYS.find((r) => r.id === id) ?? EXTENSIONS.find((r) => r.id === id);
