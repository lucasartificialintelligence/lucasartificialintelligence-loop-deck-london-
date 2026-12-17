/**
 * End-of-level roleplays (the owner, 17 Dec: "AI roleplay at the end of each level", built free and scripted while
 * paid AI is on hold; London Mate is the AI version, switched off). A short scene with a clear goal, a toolkit of the
 * phrases taught, one curveball, and the learner's pace. `say` is the other person's line (in the language learnt);
 * `means` is it in the learner's language; `answers` are what counts (best match wins), `keys` any one of which also
 * counts (the curveball's beef / fish); `whisper` is the rescue in the learner's language.
 */
export type RoleTurn = { say: string; means: string; answers: string[]; keys?: string[]; whisper: string; curve?: boolean; /** The companion's gentle aside after the waiter's line (the language learnt). */ aside?: string };
export type RolePlay = {
  id: string;
  lang: "en" | "es";
  ui: "en" | "es";
  title: string;
  goal: string;
  where: string;
  minutes: number;
  icon: string;
  toolkit: { say: string; means: string }[];
  turns: RoleTurn[];
  bye: string;
};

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
];

export const rolePlay = (id: string) => ROLEPLAYS.find((r) => r.id === id);
