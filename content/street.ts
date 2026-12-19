/**
 * The street (19 Dec): one illustrated street per course, three drawn characters to talk to. Each conversation is a
 * short scene played through the call engine (it hears you, reacts, ignores its own voice, lets you type).
 * Spanish course: «La Calle», in Spanish. English course: a London high street, in English. Our own scenes.
 */
import type { RolePlay } from "./roleplays-types";

export type Place = { id: "cafe" | "station" | "corner"; name: string; who: string; x: number; play: RolePlay };

const es = (id: string, title: string, goal: string, setting: RolePlay["setting"], icon: string, turns: RolePlay["turns"], bye: string): RolePlay => ({ id: `street-es-${id}`, lang: "es", ui: "en", title, goal, where: "La Calle", setting, minutes: 1, icon, toolkit: [], turns, bye });
const en = (id: string, title: string, goal: string, setting: RolePlay["setting"], icon: string, turns: RolePlay["turns"], bye: string): RolePlay => ({ id: `street-en-${id}`, lang: "en", ui: "es", title, goal, where: "The High Street", setting, minutes: 1, icon, toolkit: [], turns, bye });

export const STREET: Record<"es" | "en", { name: string; places: Place[] }> = {
  es: {
    name: "La Calle",
    places: [
      {
        id: "cafe",
        name: "Café Sol",
        who: "the waiter",
        x: 330,
        play: es("cafe", "At Café Sol", "Order a drink and something to eat, then ask how much it is.", "cafe", "☕", [
          { say: "¡Hola! ¿Qué te pongo?", means: "Hi! What can I get you?", answers: ["Un café con leche, por favor", "Un zumo de naranja, por favor", "Una tostada y un café, por favor"], keys: ["café", "zumo", "tostada", "por favor"], whisper: "Order a drink: «Un café con leche, por favor.»" },
          { say: "¿Algo más? Tenemos churros y tostadas.", means: "Anything else? We've got churros and toast.", answers: ["Sí, unos churros, por favor", "Una tostada con tomate, por favor", "No, nada más, gracias"], keys: ["churros", "tostada", "nada más"], whisper: "Add a snack, or say that's all: «Unos churros, por favor.»" },
          { say: "Aquí tienes. ¡Que aproveche!", means: "Here you are. Enjoy!", answers: ["Gracias. ¿Cuánto es?", "¿Me cobras, por favor?", "La cuenta, por favor"], keys: ["cuánto", "cobras", "cuenta"], whisper: "Ask how much it is: «¿Cuánto es?»" },
        ], "Son tres euros cincuenta. ¡Gracias, hasta luego!"),
      },
      {
        id: "station",
        name: "Estación",
        who: "the ticket seller",
        x: 800,
        play: es("station", "At the station", "Buy a return ticket and find out when the train leaves.", "park", "🚆", [
          { say: "Buenos días. ¿Adónde va?", means: "Good morning. Where are you going?", answers: ["Un billete de ida y vuelta a Toledo, por favor", "Ida y vuelta a Toledo, por favor", "A Toledo, ida y vuelta"], keys: ["ida y vuelta", "toledo", "billete"], whisper: "Ask for a return ticket: «Un billete de ida y vuelta a Toledo, por favor.»" },
          { say: "Muy bien. Son doce euros. ¿Algo más?", means: "Fine. That's twelve euros. Anything else?", answers: ["¿A qué hora sale el tren?", "¿A qué hora sale?", "¿De qué andén sale?"], keys: ["hora", "sale", "andén"], whisper: "Ask when it leaves: «¿A qué hora sale el tren?»" },
          { say: "Sale a las diez y cuarto, del andén tres.", means: "It leaves at a quarter past ten, from platform three.", answers: ["Vale, a las diez y cuarto. Gracias", "Perfecto, muchas gracias", "Del andén tres. Gracias"], keys: ["gracias", "diez", "andén", "perfecto"], whisper: "Check the time and say thanks: «Vale, a las diez y cuarto. Gracias.»" },
        ], "¡Buen viaje!"),
      },
      {
        id: "corner",
        name: "La esquina",
        who: "a passer-by",
        x: 1250,
        play: es("corner", "On the corner", "Ask where something is, check the way, and say thanks.", "park", "🧭", [
          { say: "¿Te puedo ayudar? Pareces perdido.", means: "Can I help you? You look lost.", answers: ["Sí, ¿dónde está la farmacia?", "Perdona, ¿dónde está el hotel?", "¿Hay una farmacia por aquí?"], keys: ["dónde", "farmacia", "hotel", "hay"], whisper: "Ask where something is: «¿Dónde está la farmacia?»" },
          { say: "Sigue todo recto y gira a la derecha.", means: "Go straight on and turn right.", answers: ["¿Todo recto y a la derecha?", "Vale, todo recto y luego a la derecha", "¿Está lejos?"], keys: ["recto", "derecha", "lejos"], whisper: "Say it back to check: «Todo recto y a la derecha.»" },
          { say: "Eso es. Está a cinco minutos andando.", means: "That's it. It's five minutes' walk.", answers: ["Muchas gracias", "Genial, gracias", "Gracias, muy amable"], keys: ["gracias", "amable", "genial"], whisper: "Thank them: «Gracias, muy amable.»" },
        ], "¡De nada! ¡Que vaya bien!"),
      },
    ],
  },
  en: {
    name: "The High Street",
    places: [
      {
        id: "cafe",
        name: "Corner Café",
        who: "el camarero",
        x: 330,
        play: en("cafe", "En el café", "Pide una bebida, algo de comer, y di si es para llevar.", "cafe", "☕", [
          { say: "Hiya, what can I get you?", means: "Hola, ¿qué te pongo?", answers: ["A white coffee, please", "Can I get a tea, please?", "A latte, please"], keys: ["coffee", "tea", "latte", "please"], whisper: "Pide una bebida: «A white coffee, please.»" },
          { say: "Anything to eat with that?", means: "¿Algo de comer con eso?", answers: ["A croissant, please", "Yeah, a toastie, please", "No, that's all, thanks"], keys: ["croissant", "toastie", "that's all"], whisper: "Añade algo o di que ya está: «No, that's all, thanks.»" },
          { say: "Lovely. Eat in or take away?", means: "Muy bien. ¿Para tomar aquí o para llevar?", answers: ["Take away, please", "Eat in, please", "To take away, thanks"], keys: ["take away", "eat in"], whisper: "Di que es para llevar: «Take away, please.»" },
        ], "That's four pounds twenty. Cheers!"),
      },
      {
        id: "station",
        name: "Station",
        who: "el taquillero",
        x: 800,
        play: en("station", "En la estación", "Compra un billete de ida y vuelta y pregunta a qué hora sale el tren.", "park", "🚆", [
          { say: "Morning! Where to?", means: "¡Buenos días! ¿Adónde?", answers: ["A return to Brighton, please", "Can I get a return to Brighton?", "Return to Brighton, please"], keys: ["return", "brighton"], whisper: "Pide un billete de ida y vuelta: «A return to Brighton, please.»" },
          { say: "That's twenty-two pounds. Anything else?", means: "Son veintidós libras. ¿Algo más?", answers: ["What time's the next train?", "When does it leave?", "Which platform is it?"], keys: ["time", "leave", "platform"], whisper: "Pregunta la hora: «What time's the next train?»" },
          { say: "Ten fifteen, platform three.", means: "A las diez y cuarto, andén tres.", answers: ["Ten fifteen, great, thanks", "Platform three. Cheers", "Brilliant, thank you"], keys: ["thanks", "cheers", "thank you", "fifteen"], whisper: "Repite la hora y da las gracias: «Ten fifteen, great, thanks.»" },
        ], "Have a good trip!"),
      },
      {
        id: "corner",
        name: "The corner",
        who: "un peatón",
        x: 1250,
        play: en("corner", "En la esquina", "Pregunta dónde está algo, comprueba el camino y da las gracias.", "park", "🧭", [
          { say: "You alright? You look a bit lost.", means: "¿Todo bien? Pareces un poco perdido.", answers: ["Yeah, where's the chemist?", "Excuse me, where's the hotel?", "Is there a chemist near here?"], keys: ["where", "chemist", "hotel", "near"], whisper: "Pregunta dónde está algo: «Excuse me, where's the chemist?»" },
          { say: "Go straight on, then take the second right.", means: "Sigue recto y luego coge la segunda a la derecha.", answers: ["Straight on, then second right?", "OK, straight on and second right", "Is it far?"], keys: ["straight", "right", "far"], whisper: "Repítelo para comprobar: «Straight on, then second right?»" },
          { say: "That's it. It's about five minutes' walk.", means: "Eso es. Está a unos cinco minutos andando.", answers: ["Thanks a lot", "Brilliant, thanks", "Cheers, that's really kind"], keys: ["thanks", "cheers", "kind"], whisper: "Da las gracias: «Cheers, that's really kind.»" },
        ], "No worries. Take care!"),
      },
    ],
  },
};

/** Where a conversation's result is kept (the call engine's record), and the street's stamps. */
export const streetIds = (c: "es" | "en") => STREET[c].places.map((p) => p.play.id);

/** What each character says to your answer (branching, as in the scenes): one per answer, "" when the next line reacts. */
const REACTS: Record<string, string[][]> = {
  "street-es-cafe": [["Marchando un café con leche.", "Un zumo, marchando.", "Muy bien, tostada y café."], ["Son caseros, ¡te van a encantar!", "Buena elección.", "Perfecto."]],
  "street-es-station": [["Toledo, muy bonito.", "Muy bien.", "Vale, ida y vuelta."]],
  "street-es-corner": [["Ah, la farmacia está cerca.", "Ah, el hotel no está lejos.", "Sí, hay una cerca."]],
  "street-en-cafe": [["One white coffee, coming up.", "Tea, no problem.", "One latte, coming up."], ["Good choice, they're fresh.", "Lovely, I'll pop it in.", "No worries."]],
  "street-en-station": [["Brighton, lovely.", "No problem.", "Sure thing."]],
  "street-en-corner": [["Oh, the chemist's just round here.", "Oh, the hotel's not far.", "Yeah, there's one close by."]],
};
// Every line gets its written reactions, or blanks: a street character never falls back on the general reactions
// (a ticket seller musing about traffic after "what time's the train?").
for (const c of ["es", "en"] as const)
  for (const p of STREET[c].places) p.play.turns = p.play.turns.map((tu, i) => ({ ...tu, reacts: REACTS[p.play.id]?.[i] ?? tu.answers.map(() => "") }));
