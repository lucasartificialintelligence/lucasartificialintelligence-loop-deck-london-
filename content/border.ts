/**
 * Passport control (19 Dec): arrive, and answer the officer from your travel card. Spanish course: Bogotá, Medellín
 * or Mexico City, in Latin American Spanish (usted; "tiquete" in Colombia, "boleto" in Mexico). English course: UK
 * Border at Heathrow, Manchester or Edinburgh. A practice conversation, not a guide to real entry rules.
 */
import type { RolePlay, RoleTurn } from "./roleplays-types";

export type Card = { purpose: string; nights: string; stay: string; back: string; bag: string };
export type Trip = { id: string; city: string; country: string; flag: string; card: Card; play: RolePlay };

const turn = (say: string, means: string, answers: string[], keys: string[], whisper: string, reacts?: string[]): RoleTurn => ({ say, means, answers, keys, whisper, ...(reacts ? { reacts } : {}) });

function esTrip(id: string, city: string, country: string, flag: string, ticket: "tiquete" | "boleto", card: Card, a: { purpose: string[]; nights: string[]; stay: string[]; back: string[]; bag: string[] }, keys: { purpose: string[]; nights: string[]; stay: string[]; bag: string[] }, welcome: string): Trip {
  const play: RolePlay = {
    id: `border-es-${id}`,
    lang: "es",
    ui: "en",
    title: `Passport control: ${city}`,
    goal: "Answer the officer from your travel card: why you're here, how long, where you're staying, your return, your bag.",
    where: `${city} airport`,
    setting: "park",
    minutes: 2,
    icon: "🛂",
    toolkit: [],
    turns: [
      turn("Buenos días. Su pasaporte, por favor. ¿Cuál es el motivo de su viaje?", "Good morning. Your passport, please. What's the reason for your trip?", a.purpose, keys.purpose, `Say why you're here: «${a.purpose[0]}.»`, ["", "", ""]),
      turn("¿Cuánto tiempo se va a quedar?", "How long are you going to stay?", a.nights, keys.nights, `Say how long: «${a.nights[0]}.»`, ["", "", ""]),
      turn("¿Dónde se va a hospedar?", "Where are you going to stay?", a.stay, keys.stay, `Say where: «${a.stay[0]}.»`, ["", "", ""]),
      { ...turn(`¿Tiene ${ticket} de regreso?`, "Do you have a return ticket?", a.back, ["sí", "regreso", "aquí", "vuelvo"], `Say yes, and when: «${a.back[0]}.»`, ["Perfecto.", "Muy bien.", "Bien."]), curve: true },
      turn("¿Tiene algo que declarar?", "Do you have anything to declare?", a.bag, keys.bag, `Say what's in your bag: «${a.bag[0]}.»`, ["", "", ""]),
    ],
    bye: welcome,
  };
  return { id, city, country, flag, card, play };
}

function enTrip(id: string, city: string, flag: string, card: Card, a: { purpose: string[]; nights: string[]; stay: string[]; back: string[]; bag: string[] }, keys: { purpose: string[]; nights: string[]; stay: string[]; bag: string[] }): Trip {
  const play: RolePlay = {
    id: `border-en-${id}`,
    lang: "en",
    ui: "es",
    title: `Control de pasaportes: ${city}`,
    goal: "Contesta al agente con los datos de tu tarjeta: a qué vienes, cuánto tiempo, dónde te alojas, tu vuelta y tu equipaje.",
    where: `${city} airport`,
    setting: "park",
    minutes: 2,
    icon: "🛂",
    toolkit: [],
    turns: [
      turn("Morning. Passport, please. What's the purpose of your visit?", "Buenos días. El pasaporte, por favor. ¿Cuál es el motivo de su visita?", a.purpose, keys.purpose, `Di a qué vienes: «${a.purpose[0]}.»`, ["", "", ""]),
      turn("How long are you staying?", "¿Cuánto tiempo se queda?", a.nights, keys.nights, `Di cuánto tiempo: «${a.nights[0]}.»`, ["", "", ""]),
      turn("And where are you staying?", "¿Y dónde se aloja?", a.stay, keys.stay, `Di dónde: «${a.stay[0]}.»`, ["", "", ""]),
      { ...turn("Have you got a return ticket?", "¿Tiene billete de vuelta?", a.back, ["yes", "back", "return", "here"], `Di que sí y cuándo vuelves: «${a.back[0]}.»`, ["Lovely.", "Great.", "That's fine."]), curve: true },
      turn("Anything to declare?", "¿Algo que declarar?", a.bag, keys.bag, `Di qué llevas: «${a.bag[0]}.»`, ["", "", ""]),
    ],
    bye: "Thank you. Welcome to the UK.",
  };
  return { id, city, country: "UK", flag, card, play };
}

export const BORDER: Record<"es" | "en", { title: string; trips: Trip[] }> = {
  es: {
    title: "Passport control",
    trips: [
      esTrip(
        "bogota", "Bogotá", "Colombia", "🇨🇴", "tiquete",
        { purpose: "Turismo", nights: "6 noches", stay: "Hotel en La Candelaria", back: "Regreso el 20 de marzo", bag: "Ropa y una cámara" },
        { purpose: ["Vengo de turismo", "Estoy de vacaciones", "Turismo"], nights: ["Seis noches", "Me quedo seis noches", "Seis noches, hasta el veinte"], stay: ["En un hotel en La Candelaria", "En un hotel, en La Candelaria", "En La Candelaria, en un hotel"], back: ["Sí, regreso el veinte de marzo", "Sí, aquí lo tiene", "Sí, el veinte de marzo"], bag: ["No, solo ropa y una cámara", "Nada que declarar", "No, solo cosas personales"] },
        { purpose: ["turismo", "vacaciones"], nights: ["seis", "noches"], stay: ["hotel", "candelaria"], bag: ["no", "nada", "ropa", "cámara", "personales"] },
        "Muy bien. ¡Bienvenido a Colombia!",
      ),
      esTrip(
        "medellin", "Medellín", "Colombia", "🇨🇴", "tiquete",
        { purpose: "Visitar a unos amigos", nights: "2 semanas", stay: "Casa de unos amigos en Laureles", back: "Regreso el 3 de abril", bag: "Un portátil y regalos" },
        { purpose: ["Vengo a visitar a unos amigos", "A visitar a unos amigos", "Vengo a ver a unos amigos"], nights: ["Dos semanas", "Me quedo dos semanas", "Unas dos semanas"], stay: ["En casa de unos amigos en Laureles", "En casa de unos amigos", "Con unos amigos, en Laureles"], back: ["Sí, regreso el tres de abril", "Sí, aquí lo tiene", "Sí, el tres de abril"], bag: ["Solo un portátil y unos regalos", "Nada que declarar, solo regalos", "No, solo cosas personales"] },
        { purpose: ["visitar", "amigos", "ver"], nights: ["dos", "semanas"], stay: ["casa", "amigos", "laureles"], bag: ["no", "nada", "portátil", "regalos", "personales"] },
        "Listo. ¡Bienvenido a Colombia, que disfrute!",
      ),
      esTrip(
        "cdmx", "Mexico City", "México", "🇲🇽", "boleto",
        { purpose: "Trabajo: una conferencia", nights: "4 noches", stay: "Hotel en la Roma", back: "Regreso el viernes", bag: "Un portátil y papeles de trabajo" },
        { purpose: ["Vengo por trabajo, a una conferencia", "Por trabajo", "Vengo a una conferencia"], nights: ["Cuatro noches", "Me quedo cuatro noches", "Cuatro noches, hasta el viernes"], stay: ["En un hotel en la Roma", "En un hotel, en la colonia Roma", "En la Roma, en un hotel"], back: ["Sí, regreso el viernes", "Sí, aquí lo tiene", "Sí, el viernes"], bag: ["Solo mi portátil y papeles de trabajo", "Nada que declarar", "No, solo cosas de trabajo"] },
        { purpose: ["trabajo", "conferencia"], nights: ["cuatro", "noches"], stay: ["hotel", "roma"], bag: ["no", "nada", "portátil", "papeles", "trabajo"] },
        "Muy bien. ¡Bienvenido a México!",
      ),
    ],
  },
  en: {
    title: "Control de pasaportes",
    trips: [
      enTrip(
        "heathrow", "London Heathrow", "🇬🇧",
        { purpose: "Holiday", nights: "5 nights", stay: "A hotel in Camden", back: "Flying back on Sunday", bag: "Clothes and a camera" },
        { purpose: ["I'm here on holiday", "Holiday", "Just a holiday"], nights: ["Five nights", "I'm staying for five nights", "Five nights, until Sunday"], stay: ["At a hotel in Camden", "A hotel in Camden", "In Camden, at a hotel"], back: ["Yes, I fly back on Sunday", "Yes, here it is", "Yes, on Sunday"], bag: ["No, just clothes and a camera", "Nothing to declare", "No, only personal things"] },
        { purpose: ["holiday"], nights: ["five", "nights"], stay: ["hotel", "camden"], bag: ["no", "nothing", "clothes", "camera", "personal"] },
      ),
      enTrip(
        "manchester", "Manchester", "🇬🇧",
        { purpose: "Studying: an English course", nights: "3 weeks", stay: "A student flat near the university", back: "Going home on the 28th", bag: "Books and a laptop" },
        { purpose: ["I'm here to study, on an English course", "To study English", "I'm doing an English course"], nights: ["Three weeks", "I'm staying for three weeks", "About three weeks"], stay: ["In a student flat near the university", "A student flat", "Near the university, in a student flat"], back: ["Yes, I go home on the twenty-eighth", "Yes, here it is", "Yes, on the twenty-eighth"], bag: ["Just books and a laptop", "Nothing to declare", "No, only personal things"] },
        { purpose: ["study", "studying", "course", "english"], nights: ["three", "weeks"], stay: ["student", "flat", "university"], bag: ["no", "nothing", "books", "laptop", "personal"] },
      ),
      enTrip(
        "edinburgh", "Edinburgh", "🇬🇧",
        { purpose: "Visiting family", nights: "10 days", stay: "My sister's house in Leith", back: "Flying back on the 15th", bag: "Presents for my family" },
        { purpose: ["I'm visiting my family", "To see my family", "Visiting family"], nights: ["Ten days", "I'm staying for ten days", "About ten days"], stay: ["At my sister's house in Leith", "With my sister, in Leith", "At my sister's"], back: ["Yes, I fly back on the fifteenth", "Yes, here it is", "Yes, on the fifteenth"], bag: ["Just some presents for my family", "Nothing to declare", "No, only presents"] },
        { purpose: ["family", "visiting", "see"], nights: ["ten", "days"], stay: ["sister", "leith"], bag: ["no", "nothing", "presents", "personal"] },
      ),
    ],
  },
};
