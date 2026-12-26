/**
 * Out and about (26 Dec, #30): Directions, La Calle and passport control, made into one module like Advanced speaking:
 * three units, each with a goal you can feel, steps in order, and a final challenge. Links to the same activities on
 * each course. `en` shown on the Spanish course, `es` on the English one.
 */
import type { Two } from "./advanced-module";
export type OStep = { href: [string, string]; icon: string; name: Two; what: Two; final?: true };
export type OUnit = { n: number; icon: string; title: Two; can: Two; steps: OStep[] };
const t = (en: string, es: string): Two => ({ en, es });

export const OUT_MODULE = {
  title: t("Out and about", "Por ahí"),
  level: "A2–B1",
  intro: t("Three units for a day out in a new city: arrive, find your way, and get things done on the street. Each ends with a challenge that puts it together.", "Tres unidades para un día en una ciudad nueva: llegar, orientarte y resolver cosas en la calle. Cada una termina con un reto que lo junta todo."),
};

export const OUT_UNITS: OUnit[] = [
  {
    n: 1,
    icon: "🛂",
    title: t("Arrive", "Llega"),
    can: t("Get through passport control and onto the right train, even when it's cancelled.", "Pasar el control de pasaportes y coger el tren bueno, aunque lo cancelen."),
    steps: [
      { href: ["/aeropuerto?c=es", "/aeropuerto"], icon: "🛂", name: t("Passport control", "Control de pasaportes"), what: t("Answer the officer's questions, trip by trip.", "Contesta al agente, viaje a viaje.") },
      { href: ["/cine/es_cine_008_tren", "/cine/en_cine_008_train"], icon: "🚆", name: t("Final challenge: the cancelled train", "Reto final: el tren cancelado"), what: t("Keep calm and find another way.", "No pierdas la calma y busca otra opción."), final: true },
    ],
  },
  {
    n: 2,
    icon: "🧭",
    title: t("Find your way", "Oriéntate"),
    can: t("Ask the way, follow the answer, and say where things are.", "Preguntar por dónde se va, entender la respuesta y decir dónde están las cosas."),
    steps: [
      { href: ["/classroom/es_hay_esta", "/classroom/en_there_is_its"], icon: "👩‍🏫", name: t("Hay or está?", "Hay = there is"), what: t("There's one, or where a particular one is.", "Que algo hay, o dónde está.") },
      { href: ["/direcciones?c=es", "/direcciones"], icon: "🗺️", name: t("Directions", "Indicaciones"), what: t("Follow spoken directions through the streets.", "Sigue indicaciones habladas por las calles.") },
      { href: ["/cine/es_cine_001_perdido", "/cine/en_cine_001_lost"], icon: "🎞️", name: t("Final challenge: Lost in the city", "Reto final: perdido en la ciudad"), what: t("Watch, answer, then ask the way yourself.", "Mírala, contesta y luego pregunta tú."), final: true },
    ],
  },
  {
    n: 3,
    icon: "🛍️",
    title: t("Get things done", "Resuelve"),
    can: t("Order, buy, ask, and sort out a problem on the street.", "Pedir, comprar, preguntar y arreglar un problema en la calle."),
    steps: [
      { href: ["/classroom/es_pedir", "/classroom/en_polite"], icon: "☕", name: t("¿Me pone un café?", "Could I have…?"), what: t("Order like a local.", "Pide como un local.") },
      { href: ["/calle?c=es", "/calle"], icon: "🏙️", name: t("La Calle", "La calle de Londres"), what: t("Twelve stops along a street you scroll.", "Doce paradas en una calle que recorres.") },
      { href: ["/cine/es_cine_010_devolucion", "/cine/en_cine_010_refund"], icon: "📱", name: t("Final challenge: the phone that won't charge", "Reto final: el móvil que no carga"), what: t("Polite but firm: get what you need.", "Educado pero firme: consigue lo que necesitas."), final: true },
    ],
  },
];
