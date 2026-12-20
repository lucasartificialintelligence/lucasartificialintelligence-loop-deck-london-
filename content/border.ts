/**
 * Passport control (19 Dec): arrive, and answer the officer from your travel card. Spanish course (20 Dec: ten trips): Spain
 * (Madrid, Barcelona, Seville) and Latin America (Bogotá, Medellín, Mexico City, Buenos Aires, Santiago, Lima, San
 * José), each officer with the country's words (usted throughout; the return ticket is "billete" in Spain, "tiquete" in
 * Colombia and Costa Rica, "boleto" in Mexico, "pasaje" in Argentina, Chile and Peru). English course (nine trips): UK
 * Border at Heathrow, Gatwick, Manchester, Birmingham, Liverpool, Cardiff, Edinburgh and Glasgow, and Irish
 * immigration at Dublin (English-speaking officers). Not Belfast: flights from Great Britain usually have no passport desk. No Puerto Rico: arrivals
 * there go through US border control, a different conversation. A practice conversation, not a guide to real entry rules.
 */
import type { RolePlay, RoleTurn } from "./roleplays-types";

export type Card = { purpose: string; nights: string; stay: string; back: string; bag: string };
/** region: a filter label, in the page's language (the Spanish course's page is in English, and the other way round). */
export type Trip = { id: string; city: string; country: string; flag: string; region: string; card: Card; play: RolePlay };

/** The officer's words where they differ by country: the return ticket, and "stay" (hospedarse / alojarse). */
type Words = { ticket: "tiquete" | "boleto" | "billete" | "pasaje"; stay: "hospedar" | "alojar" };
const COLOMBIA: Words = { ticket: "tiquete", stay: "hospedar" };
const MEXICO: Words = { ticket: "boleto", stay: "hospedar" };
const SPAIN: Words = { ticket: "billete", stay: "alojar" };
const SOUTHERN_CONE: Words = { ticket: "pasaje", stay: "alojar" };
const PERU: Words = { ticket: "pasaje", stay: "hospedar" };
const COSTA_RICA: Words = { ticket: "tiquete", stay: "hospedar" };
const CARIBBEAN_CENTRAL: Words = { ticket: "boleto", stay: "hospedar" };
const ANDES: Words = { ticket: "pasaje", stay: "hospedar" };

const turn = (say: string, means: string, answers: string[], keys: string[], whisper: string, reacts?: string[]): RoleTurn => ({ say, means, answers, keys, whisper, ...(reacts ? { reacts } : {}) });

function esTrip(id: string, city: string, country: string, flag: string, region: string, w: Words, card: Card, a: { purpose: string[]; nights: string[]; stay: string[]; back: string[]; bag: string[] }, keys: { purpose: string[]; nights: string[]; stay: string[]; bag: string[] }, welcome: string): Trip {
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
      turn(`¿Dónde se va a ${w.stay}?`, "Where are you going to stay?", a.stay, keys.stay, `Say where: «${a.stay[0]}.»`, ["", "", ""]),
      { ...turn(`¿Tiene ${w.ticket} de ${w.ticket === "billete" ? "vuelta" : "regreso"}?`, "Do you have a return ticket?", a.back, ["sí", "regreso", "vuelta", "aquí", "vuelvo"], `Say yes, and when: «${a.back[0]}.»`, ["Perfecto.", "Muy bien.", "Bien."]), curve: true },
      turn("¿Tiene algo que declarar?", "Do you have anything to declare?", a.bag, keys.bag, `Say what's in your bag: «${a.bag[0]}.»`, ["", "", ""]),
    ],
    bye: welcome,
  };
  return { id, city, country, flag, region, card, play };
}

function enTrip(id: string, city: string, flag: string, region: string, card: Card, a: { purpose: string[]; nights: string[]; stay: string[]; back: string[]; bag: string[] }, keys: { purpose: string[]; nights: string[]; stay: string[]; bag: string[] }, where: { country: string; bye: string } = { country: "UK", bye: "Thank you. Welcome to the UK." }): Trip {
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
    bye: where.bye,
  };
  return { id, city, country: where.country, flag, region, card, play };
}

const SPAIN_R = "Spain";
// 20 Dec (19 trips): Latin America split in two so the filters stay short.
const SOUTH = "South America";
const LATAM = "Mexico, Central America & Caribbean";
const LONDON = "Londres";
const REST_UK = "Resto del Reino Unido";
const IRELAND = "Irlanda";
const EUROPE = "Europa";

export const BORDER: Record<"es" | "en", { title: string; trips: Trip[] }> = {
  es: {
    title: "Passport control",
    trips: [
      esTrip(
        "bogota", "Bogotá", "Colombia", "🇨🇴", SOUTH, COLOMBIA,
        { purpose: "Turismo", nights: "6 noches", stay: "Hotel en La Candelaria", back: "20 de marzo", bag: "Ropa y una cámara" },
        { purpose: ["Vengo de turismo", "Estoy de vacaciones", "Turismo"], nights: ["Seis noches", "Me quedo seis noches", "Seis noches, hasta el veinte"], stay: ["En un hotel en La Candelaria", "En un hotel, en La Candelaria", "En La Candelaria, en un hotel"], back: ["Sí, regreso el veinte de marzo", "Sí, aquí lo tiene", "Sí, el veinte de marzo"], bag: ["No, solo ropa y una cámara", "Nada que declarar", "No, solo cosas personales"] },
        { purpose: ["turismo", "vacaciones"], nights: ["seis", "noches"], stay: ["hotel", "candelaria"], bag: ["no", "nada", "ropa", "cámara", "personales"] },
        "Muy bien. ¡Bienvenido a Colombia!",
      ),
      esTrip(
        "medellin", "Medellín", "Colombia", "🇨🇴", SOUTH, COLOMBIA,
        { purpose: "Visitar a unos amigos", nights: "2 semanas", stay: "Casa de unos amigos en Laureles", back: "3 de abril", bag: "Un portátil y regalos" },
        { purpose: ["Vengo a visitar a unos amigos", "A visitar a unos amigos", "Vengo a ver a unos amigos"], nights: ["Dos semanas", "Me quedo dos semanas", "Unas dos semanas"], stay: ["En casa de unos amigos en Laureles", "En casa de unos amigos", "Con unos amigos, en Laureles"], back: ["Sí, regreso el tres de abril", "Sí, aquí lo tiene", "Sí, el tres de abril"], bag: ["Solo un portátil y unos regalos", "Nada que declarar, solo regalos", "No, solo cosas personales"] },
        { purpose: ["visitar", "amigos", "ver"], nights: ["dos", "semanas"], stay: ["casa", "amigos", "laureles"], bag: ["no", "nada", "portátil", "regalos", "personales"] },
        "Listo. ¡Bienvenido a Colombia, que disfrute!",
      ),
      esTrip(
        "cdmx", "Mexico City", "México", "🇲🇽", LATAM, MEXICO,
        { purpose: "Trabajo: una conferencia", nights: "4 noches", stay: "Hotel en la Roma", back: "El viernes", bag: "Un portátil y papeles de trabajo" },
        { purpose: ["Vengo por trabajo, a una conferencia", "Por trabajo", "Vengo a una conferencia"], nights: ["Cuatro noches", "Me quedo cuatro noches", "Cuatro noches, hasta el viernes"], stay: ["En un hotel en la Roma", "En un hotel, en la colonia Roma", "En la Roma, en un hotel"], back: ["Sí, regreso el viernes", "Sí, aquí lo tiene", "Sí, el viernes"], bag: ["Solo mi portátil y papeles de trabajo", "Nada que declarar", "No, solo cosas de trabajo"] },
        { purpose: ["trabajo", "conferencia"], nights: ["cuatro", "noches"], stay: ["hotel", "roma"], bag: ["no", "nada", "portátil", "papeles", "trabajo"] },
        "Muy bien. ¡Bienvenido a México!",
      ),
      esTrip(
        "madrid", "Madrid", "España", "🇪🇸", SPAIN_R, SPAIN,
        { purpose: "Estudios: un curso de español", nights: "4 semanas", stay: "Una residencia de estudiantes en Moncloa", back: "30 de julio", bag: "Libros y un portátil" },
        { purpose: ["Vengo a estudiar, a un curso de español", "Por estudios", "Vengo a hacer un curso de español"], nights: ["Cuatro semanas", "Me quedo cuatro semanas", "Un mes, más o menos"], stay: ["En una residencia de estudiantes en Moncloa", "En una residencia de estudiantes", "En Moncloa, en una residencia"], back: ["Sí, vuelvo el treinta de julio", "Sí, aquí lo tiene", "Sí, el treinta de julio"], bag: ["No, solo libros y un portátil", "Nada que declarar", "No, solo cosas personales"] },
        { purpose: ["estudiar", "estudios", "curso"], nights: ["cuatro", "semanas", "mes"], stay: ["residencia", "estudiantes", "moncloa"], bag: ["no", "nada", "libros", "portátil", "personales"] },
        "Muy bien. ¡Bienvenido a España!",
      ),
      esTrip(
        "barcelona", "Barcelona", "España", "🇪🇸", SPAIN_R, SPAIN,
        { purpose: "Turismo: un festival de música", nights: "5 noches", stay: "Un hostal en Gràcia", back: "El lunes", bag: "Ropa y unos auriculares" },
        { purpose: ["Vengo de turismo, a un festival de música", "Turismo", "Vengo a un festival"], nights: ["Cinco noches", "Me quedo cinco noches", "Cinco noches, hasta el lunes"], stay: ["En un hostal en Gràcia", "En un hostal", "En Gràcia, en un hostal"], back: ["Sí, vuelvo el lunes", "Sí, aquí lo tiene", "Sí, el lunes"], bag: ["No, solo ropa y unos auriculares", "Nada que declarar", "No, solo cosas personales"] },
        { purpose: ["turismo", "festival", "música", "vacaciones"], nights: ["cinco", "noches"], stay: ["hostal", "gràcia", "gracia"], bag: ["no", "nada", "ropa", "auriculares", "personales"] },
        "Vale, gracias. ¡Que disfrute del festival!",
      ),
      esTrip(
        "sevilla", "Seville", "España", "🇪🇸", SPAIN_R, SPAIN,
        { purpose: "Vacaciones en familia", nights: "1 semana", stay: "Un apartamento en Triana", back: "El sábado", bag: "Ropa y cosas para los niños" },
        { purpose: ["Venimos de vacaciones en familia", "De vacaciones", "Vacaciones con mi familia"], nights: ["Una semana", "Nos quedamos una semana", "Una semana, hasta el sábado"], stay: ["En un apartamento en Triana", "En un apartamento", "En Triana, en un apartamento"], back: ["Sí, volvemos el sábado", "Sí, aquí lo tiene", "Sí, el sábado"], bag: ["No, solo ropa y cosas para los niños", "Nada que declarar", "No, solo cosas personales"] },
        { purpose: ["vacaciones", "familia", "turismo"], nights: ["una", "semana"], stay: ["apartamento", "triana"], bag: ["no", "nada", "ropa", "niños", "personales"] },
        "Muy bien. ¡Bienvenidos a Sevilla!",
      ),
      esTrip(
        "buenosaires", "Buenos Aires", "Argentina", "🇦🇷", SOUTH, SOUTHERN_CONE,
        { purpose: "Turismo: tango y cultura", nights: "10 noches", stay: "Un hotel en San Telmo", back: "12 de noviembre", bag: "Ropa y unos zapatos de baile" },
        { purpose: ["Vengo de turismo, por el tango", "Turismo", "Vengo de vacaciones"], nights: ["Diez noches", "Me quedo diez noches", "Diez noches, hasta el doce"], stay: ["En un hotel en San Telmo", "En un hotel", "En San Telmo, en un hotel"], back: ["Sí, regreso el doce de noviembre", "Sí, aquí lo tiene", "Sí, el doce de noviembre"], bag: ["No, solo ropa y unos zapatos de baile", "Nada que declarar", "No, solo cosas personales"] },
        { purpose: ["turismo", "tango", "vacaciones"], nights: ["diez", "noches"], stay: ["hotel", "telmo"], bag: ["no", "nada", "ropa", "zapatos", "personales"] },
        "Bien. ¡Bienvenido a la Argentina!",
      ),
      esTrip(
        "santiago", "Santiago", "Chile", "🇨🇱", SOUTH, SOUTHERN_CONE,
        { purpose: "Senderismo en la cordillera", nights: "8 días", stay: "Un hostal en Bellavista", back: "2 de diciembre", bag: "Botas y ropa de montaña. Nada de comida" },
        { purpose: ["Vengo a hacer senderismo", "Turismo, senderismo en la cordillera", "Vengo de vacaciones, a la montaña"], nights: ["Ocho días", "Me quedo ocho días", "Ocho días, hasta el dos"], stay: ["En un hostal en Bellavista", "En un hostal", "En Bellavista, en un hostal"], back: ["Sí, regreso el dos de diciembre", "Sí, aquí lo tiene", "Sí, el dos de diciembre"], bag: ["No, solo botas y ropa de montaña, nada de comida", "Nada que declarar", "No, no llevo comida"] },
        { purpose: ["senderismo", "turismo", "montaña", "cordillera", "vacaciones"], nights: ["ocho", "días"], stay: ["hostal", "bellavista"], bag: ["no", "nada", "botas", "ropa", "comida"] },
        "Ya, perfecto. ¡Bienvenido a Chile!",
      ),
      esTrip(
        "lima", "Lima", "Perú", "🇵🇪", SOUTH, PERU,
        { purpose: "Un curso de cocina", nights: "2 semanas", stay: "Un hotel en Miraflores", back: "18 de mayo", bag: "Ropa y libros de recetas" },
        { purpose: ["Vengo a hacer un curso de cocina", "Por un curso de cocina", "Vengo a estudiar cocina"], nights: ["Dos semanas", "Me quedo dos semanas", "Unas dos semanas"], stay: ["En un hotel en Miraflores", "En un hotel", "En Miraflores, en un hotel"], back: ["Sí, regreso el dieciocho de mayo", "Sí, aquí lo tiene", "Sí, el dieciocho de mayo"], bag: ["No, solo ropa y libros de recetas", "Nada que declarar", "No, solo cosas personales"] },
        { purpose: ["curso", "cocina", "estudiar"], nights: ["dos", "semanas"], stay: ["hotel", "miraflores"], bag: ["no", "nada", "ropa", "libros", "recetas", "personales"] },
        "Muy bien. ¡Bienvenido al Perú!",
      ),
      esTrip(
        "sanjose", "San José", "Costa Rica", "🇨🇷", LATAM, COSTA_RICA,
        { purpose: "Ecoturismo", nights: "9 noches", stay: "Un hotel ecológico en Monteverde", back: "25 de febrero", bag: "Prismáticos y ropa de lluvia" },
        { purpose: ["Vengo de ecoturismo", "Turismo, a ver la naturaleza", "Vengo de vacaciones"], nights: ["Nueve noches", "Me quedo nueve noches", "Nueve noches, hasta el veinticinco"], stay: ["En un hotel ecológico en Monteverde", "En un hotel en Monteverde", "En Monteverde"], back: ["Sí, regreso el veinticinco de febrero", "Sí, aquí lo tiene", "Sí, el veinticinco de febrero"], bag: ["No, solo prismáticos y ropa de lluvia", "Nada que declarar", "No, solo cosas personales"] },
        { purpose: ["ecoturismo", "turismo", "naturaleza", "vacaciones"], nights: ["nueve", "noches"], stay: ["hotel", "monteverde"], bag: ["no", "nada", "prismáticos", "ropa", "personales"] },
        "¡Pura vida! Bienvenido a Costa Rica.",
      ),
      esTrip(
        "montevideo", "Montevideo", "Uruguay", "🇺🇾", SOUTH, SOUTHERN_CONE,
        { purpose: "Turismo: el carnaval", nights: "6 noches", stay: "Un hotel en la Ciudad Vieja", back: "15 de febrero", bag: "Ropa y una cámara" },
        { purpose: ["Vengo de turismo, por el carnaval", "Turismo", "Vengo de vacaciones"], nights: ["Seis noches", "Me quedo seis noches", "Seis noches, hasta el quince"], stay: ["En un hotel en la Ciudad Vieja", "En un hotel", "En la Ciudad Vieja"], back: ["Sí, regreso el quince de febrero", "Sí, aquí lo tiene", "Sí, el quince de febrero"], bag: ["No, solo ropa y una cámara", "Nada que declarar", "No, solo cosas personales"] },
        { purpose: ["turismo", "carnaval", "vacaciones"], nights: ["seis", "noches"], stay: ["hotel", "ciudad vieja"], bag: ["no", "nada", "ropa", "cámara", "personales"] },
        "Bien. ¡Bienvenido a Uruguay!",
      ),
      esTrip(
        "asuncion", "Asunción", "Paraguay", "🇵🇾", SOUTH, ANDES,
        { purpose: "Visitar a mi familia", nights: "2 semanas", stay: "La casa de mis tíos", back: "3 de agosto", bag: "Regalos para mi familia" },
        { purpose: ["Vengo a visitar a mi familia", "A ver a mi familia", "De visita familiar"], nights: ["Dos semanas", "Me quedo dos semanas", "Unas dos semanas"], stay: ["En casa de mis tíos", "Con mis tíos", "En la casa de mis tíos"], back: ["Sí, regreso el tres de agosto", "Sí, aquí lo tiene", "Sí, el tres de agosto"], bag: ["Solo regalos para mi familia", "Nada que declarar", "No, solo regalos y ropa"] },
        { purpose: ["familia", "visitar", "visita"], nights: ["dos", "semanas"], stay: ["tíos", "casa"], bag: ["no", "nada", "regalos", "ropa"] },
        "Muy bien. ¡Bienvenido a Paraguay!",
      ),
      esTrip(
        "quito", "Quito", "Ecuador", "🇪🇨", SOUTH, ANDES,
        { purpose: "Turismo: las Galápagos", nights: "10 días", stay: "Un hostal en el centro histórico", back: "20 de junio", bag: "Ropa y crema solar" },
        { purpose: ["Vengo de turismo, a las Galápagos", "Turismo", "Vengo de vacaciones"], nights: ["Diez días", "Me quedo diez días", "Diez días, hasta el veinte"], stay: ["En un hostal en el centro histórico", "En un hostal", "En el centro histórico"], back: ["Sí, regreso el veinte de junio", "Sí, aquí lo tiene", "Sí, el veinte de junio"], bag: ["No, solo ropa y crema solar", "Nada que declarar", "No, solo cosas personales"] },
        { purpose: ["turismo", "galápagos", "vacaciones"], nights: ["diez", "días"], stay: ["hostal", "centro"], bag: ["no", "nada", "ropa", "crema", "personales"] },
        "Muy bien. ¡Bienvenido al Ecuador!",
      ),
      esTrip(
        "lapaz", "La Paz", "Bolivia", "🇧🇴", SOUTH, SOUTHERN_CONE,
        { purpose: "Voluntariado en una escuela", nights: "1 mes", stay: "Una familia de acogida", back: "30 de septiembre", bag: "Libros y ropa de abrigo" },
        { purpose: ["Vengo a hacer un voluntariado en una escuela", "Voluntariado", "Vengo a ayudar en una escuela"], nights: ["Un mes", "Me quedo un mes", "Un mes, más o menos"], stay: ["Con una familia de acogida", "En casa de una familia", "Con una familia"], back: ["Sí, regreso el treinta de septiembre", "Sí, aquí lo tiene", "Sí, el treinta de septiembre"], bag: ["Libros y ropa de abrigo", "Nada que declarar", "No, solo libros y ropa"] },
        { purpose: ["voluntariado", "escuela", "ayudar"], nights: ["un", "mes"], stay: ["familia", "acogida", "casa"], bag: ["no", "nada", "libros", "ropa"] },
        "Gracias. ¡Bienvenido a Bolivia!",
      ),
      esTrip(
        "habana", "La Habana", "Cuba", "🇨🇺", LATAM, ANDES,
        { purpose: "Turismo: música y baile", nights: "1 semana", stay: "Una casa particular en La Habana Vieja", back: "12 de marzo", bag: "Ropa y unos regalos" },
        { purpose: ["Vengo de turismo, por la música y el baile", "Turismo", "Vengo de vacaciones"], nights: ["Una semana", "Me quedo una semana", "Una semana, hasta el doce"], stay: ["En una casa particular en La Habana Vieja", "En una casa particular", "En La Habana Vieja"], back: ["Sí, regreso el doce de marzo", "Sí, aquí lo tiene", "Sí, el doce de marzo"], bag: ["No, solo ropa y unos regalos", "Nada que declarar", "No, solo cosas personales"] },
        { purpose: ["turismo", "música", "baile", "vacaciones"], nights: ["una", "semana"], stay: ["casa", "particular", "habana vieja"], bag: ["no", "nada", "ropa", "regalos", "personales"] },
        "Bienvenido a Cuba.",
      ),
      esTrip(
        "santodomingo", "Santo Domingo", "República Dominicana", "🇩🇴", LATAM, CARIBBEAN_CENTRAL,
        { purpose: "Una boda", nights: "5 noches", stay: "Un hotel en la Zona Colonial", back: "8 de mayo", bag: "Un traje y un regalo" },
        { purpose: ["Vengo a una boda", "Por una boda", "A la boda de un amigo"], nights: ["Cinco noches", "Me quedo cinco noches", "Cinco noches, hasta el ocho"], stay: ["En un hotel en la Zona Colonial", "En un hotel", "En la Zona Colonial"], back: ["Sí, regreso el ocho de mayo", "Sí, aquí lo tiene", "Sí, el ocho de mayo"], bag: ["Solo un traje y un regalo", "Nada que declarar", "No, solo cosas personales"] },
        { purpose: ["boda"], nights: ["cinco", "noches"], stay: ["hotel", "zona colonial"], bag: ["no", "nada", "traje", "regalo", "personales"] },
        "¡Bienvenido a la República Dominicana!",
      ),
      esTrip(
        "guatemala", "Guatemala", "Guatemala", "🇬🇹", LATAM, CARIBBEAN_CENTRAL,
        { purpose: "Estudios: un curso de español en Antigua", nights: "3 semanas", stay: "Con una familia en Antigua", back: "25 de octubre", bag: "Libros y ropa" },
        { purpose: ["Vengo a estudiar español en Antigua", "Por estudios", "Vengo a hacer un curso de español"], nights: ["Tres semanas", "Me quedo tres semanas", "Unas tres semanas"], stay: ["Con una familia en Antigua", "En casa de una familia", "En Antigua, con una familia"], back: ["Sí, regreso el veinticinco de octubre", "Sí, aquí lo tiene", "Sí, el veinticinco de octubre"], bag: ["No, solo libros y ropa", "Nada que declarar", "No, solo cosas personales"] },
        { purpose: ["estudiar", "estudios", "curso", "español"], nights: ["tres", "semanas"], stay: ["familia", "antigua"], bag: ["no", "nada", "libros", "ropa", "personales"] },
        "Muy bien. ¡Bienvenido a Guatemala!",
      ),
      esTrip(
        "panama", "Panama City", "Panamá", "🇵🇦", LATAM, CARIBBEAN_CENTRAL,
        { purpose: "Trabajo: una reunión", nights: "3 noches", stay: "Un hotel cerca del Casco Viejo", back: "14 de abril", bag: "Un portátil y documentos de trabajo" },
        { purpose: ["Vengo por trabajo, a una reunión", "Por trabajo", "Vengo a una reunión"], nights: ["Tres noches", "Me quedo tres noches", "Tres noches, hasta el catorce"], stay: ["En un hotel cerca del Casco Viejo", "En un hotel", "Cerca del Casco Viejo"], back: ["Sí, regreso el catorce de abril", "Sí, aquí lo tiene", "Sí, el catorce de abril"], bag: ["Solo un portátil y documentos de trabajo", "Nada que declarar", "No, solo cosas de trabajo"] },
        { purpose: ["trabajo", "reunión"], nights: ["tres", "noches"], stay: ["hotel", "casco viejo"], bag: ["no", "nada", "portátil", "documentos", "trabajo"] },
        "Bienvenido a Panamá.",
      ),
      esTrip(
        "sansalvador", "San Salvador", "El Salvador", "🇸🇻", LATAM, CARIBBEAN_CENTRAL,
        { purpose: "Surf en la costa", nights: "8 días", stay: "Un hostal en la playa de El Tunco", back: "2 de diciembre", bag: "Una tabla de surf y ropa" },
        { purpose: ["Vengo a hacer surf", "Turismo, a hacer surf", "Vengo de vacaciones, a la playa"], nights: ["Ocho días", "Me quedo ocho días", "Ocho días, hasta el dos"], stay: ["En un hostal en El Tunco", "En un hostal en la playa", "En El Tunco"], back: ["Sí, regreso el dos de diciembre", "Sí, aquí lo tiene", "Sí, el dos de diciembre"], bag: ["Solo una tabla de surf y ropa", "Nada que declarar", "No, solo cosas personales"] },
        { purpose: ["surf", "turismo", "playa", "vacaciones"], nights: ["ocho", "días"], stay: ["hostal", "tunco", "playa"], bag: ["no", "nada", "tabla", "ropa", "personales"] },
        "¡Bienvenido a El Salvador!",
      ),
    ],
  },
  en: {
    title: "Control de pasaportes",
    trips: [
      enTrip(
        "heathrow", "London Heathrow", "🇬🇧", LONDON,
        { purpose: "Holiday", nights: "5 nights", stay: "A hotel in Camden", back: "Sunday", bag: "Clothes and a camera" },
        { purpose: ["I'm here on holiday", "Holiday", "Just a holiday"], nights: ["Five nights", "I'm staying for five nights", "Five nights, until Sunday"], stay: ["At a hotel in Camden", "A hotel in Camden", "In Camden, at a hotel"], back: ["Yes, I fly back on Sunday", "Yes, here it is", "Yes, on Sunday"], bag: ["No, just clothes and a camera", "Nothing to declare", "No, only personal things"] },
        { purpose: ["holiday"], nights: ["five", "nights"], stay: ["hotel", "camden"], bag: ["no", "nothing", "clothes", "camera", "personal"] },
      ),
      enTrip(
        "manchester", "Manchester", "🇬🇧", REST_UK,
        { purpose: "Studying: an English course", nights: "3 weeks", stay: "A student flat near the university", back: "The 28th", bag: "Books and a laptop" },
        { purpose: ["I'm here to study, on an English course", "To study English", "I'm doing an English course"], nights: ["Three weeks", "I'm staying for three weeks", "About three weeks"], stay: ["In a student flat near the university", "A student flat", "Near the university, in a student flat"], back: ["Yes, I go home on the twenty-eighth", "Yes, here it is", "Yes, on the twenty-eighth"], bag: ["Just books and a laptop", "Nothing to declare", "No, only personal things"] },
        { purpose: ["study", "studying", "course", "english"], nights: ["three", "weeks"], stay: ["student", "flat", "university"], bag: ["no", "nothing", "books", "laptop", "personal"] },
      ),
      enTrip(
        "edinburgh", "Edinburgh", "🇬🇧", REST_UK,
        { purpose: "Visiting family", nights: "10 days", stay: "My sister's house in Leith", back: "The 15th", bag: "Presents for my family" },
        { purpose: ["I'm visiting my family", "To see my family", "Visiting family"], nights: ["Ten days", "I'm staying for ten days", "About ten days"], stay: ["At my sister's house in Leith", "With my sister, in Leith", "At my sister's"], back: ["Yes, I fly back on the fifteenth", "Yes, here it is", "Yes, on the fifteenth"], bag: ["Just some presents for my family", "Nothing to declare", "No, only presents"] },
        { purpose: ["family", "visiting", "see"], nights: ["ten", "days"], stay: ["sister", "leith"], bag: ["no", "nothing", "presents", "personal"] },
      ),
      enTrip(
        "gatwick", "London Gatwick", "🇬🇧", LONDON,
        { purpose: "A wedding", nights: "1 week", stay: "My cousin's flat in Brixton", back: "Saturday", bag: "A suit and a present" },
        { purpose: ["I'm here for a wedding", "A wedding", "My cousin's wedding"], nights: ["One week", "I'm staying for a week", "A week, until Saturday"], stay: ["At my cousin's flat in Brixton", "With my cousin, in Brixton", "At my cousin's"], back: ["Yes, I fly back on Saturday", "Yes, here it is", "Yes, on Saturday"], bag: ["Just a suit and a present", "Nothing to declare", "No, only personal things"] },
        { purpose: ["wedding"], nights: ["one", "week", "a week"], stay: ["cousin", "brixton"], bag: ["no", "nothing", "suit", "present", "personal"] },
      ),
      enTrip(
        "birmingham", "Birmingham", "🇬🇧", REST_UK,
        { purpose: "Work: a job interview", nights: "2 nights", stay: "A hotel near New Street", back: "Wednesday", bag: "A laptop and a suit" },
        { purpose: ["I'm here for a job interview", "Work, a job interview", "For work"], nights: ["Two nights", "I'm staying for two nights", "Two nights, until Wednesday"], stay: ["At a hotel near New Street", "A hotel near New Street", "Near New Street, at a hotel"], back: ["Yes, I fly back on Wednesday", "Yes, here it is", "Yes, on Wednesday"], bag: ["Just a laptop and a suit", "Nothing to declare", "No, only work things"] },
        { purpose: ["work", "interview", "job"], nights: ["two", "nights"], stay: ["hotel", "new street"], bag: ["no", "nothing", "laptop", "suit", "personal"] },
      ),
      enTrip(
        "liverpool", "Liverpool", "🇬🇧", REST_UK,
        { purpose: "A football match", nights: "3 nights", stay: "A B&B near the stadium", back: "Monday", bag: "Clothes and a scarf" },
        { purpose: ["I'm here to watch a football match", "Football", "To see a match"], nights: ["Three nights", "I'm staying for three nights", "Three nights, until Monday"], stay: ["At a B&B near the stadium", "A B&B", "Near the stadium, at a B&B"], back: ["Yes, I fly back on Monday", "Yes, here it is", "Yes, on Monday"], bag: ["Just clothes and a scarf", "Nothing to declare", "No, only personal things"] },
        { purpose: ["football", "match"], nights: ["three", "nights"], stay: ["b&b", "bed and breakfast", "stadium"], bag: ["no", "nothing", "clothes", "scarf", "personal"] },
      ),
      enTrip(
        "cardiff", "Cardiff", "🇬🇧", REST_UK,
        { purpose: "Visiting a friend at university", nights: "4 nights", stay: "My friend's flat in Cathays", back: "Friday", bag: "Clothes and some presents" },
        { purpose: ["I'm visiting a friend at university", "To see a friend", "Visiting a friend"], nights: ["Four nights", "I'm staying for four nights", "Four nights, until Friday"], stay: ["At my friend's flat in Cathays", "With my friend, in Cathays", "At my friend's"], back: ["Yes, I fly back on Friday", "Yes, here it is", "Yes, on Friday"], bag: ["Just clothes and some presents", "Nothing to declare", "No, only personal things"] },
        { purpose: ["friend", "visiting", "see", "university"], nights: ["four", "nights"], stay: ["friend", "cathays", "flat"], bag: ["no", "nothing", "clothes", "presents", "personal"] },
      ),
      enTrip(
        "glasgow", "Glasgow", "🏴󠁧󠁢󠁳󠁣󠁴󠁿", REST_UK,
        { purpose: "A concert", nights: "2 nights", stay: "A hotel in the West End", back: "Sunday", bag: "Clothes and a raincoat" },
        { purpose: ["I'm here for a concert", "A concert", "To see a band"], nights: ["Two nights", "I'm staying for two nights", "Two nights, until Sunday"], stay: ["At a hotel in the West End", "A hotel in the West End", "In the West End, at a hotel"], back: ["Yes, I fly back on Sunday", "Yes, here it is", "Yes, on Sunday"], bag: ["Just clothes and a raincoat", "Nothing to declare", "No, only personal things"] },
        { purpose: ["concert", "band", "gig", "music"], nights: ["two", "nights"], stay: ["hotel", "west end"], bag: ["no", "nothing", "clothes", "raincoat", "personal"] },
      ),
      enTrip(
        "dublin", "Dublin", "🇮🇪", IRELAND,
        { purpose: "A family weekend", nights: "3 nights", stay: "My aunt's house in Rathmines", back: "Monday", bag: "Clothes and some presents" },
        { purpose: ["I'm visiting family for the weekend", "Visiting family", "A family weekend"], nights: ["Three nights", "I'm staying for three nights", "Three nights, until Monday"], stay: ["At my aunt's house in Rathmines", "With my aunt, in Rathmines", "At my aunt's"], back: ["Yes, I fly back on Monday", "Yes, here it is", "Yes, on Monday"], bag: ["Just clothes and some presents", "Nothing to declare", "No, only personal things"] },
        { purpose: ["family", "visiting", "weekend", "aunt"], nights: ["three", "nights"], stay: ["aunt", "rathmines", "house"], bag: ["no", "nothing", "clothes", "presents", "personal"] },
        { country: "Irlanda", bye: "Thanks very much. Welcome to Ireland." },
      ),
      enTrip(
        "paris", "Paris", "🇫🇷", EUROPE,
        { purpose: "A conference", nights: "3 nights", stay: "A hotel near the Gare du Nord", back: "Thursday", bag: "A laptop and a suit" },
        { purpose: ["I'm here for a conference", "A conference", "For work, a conference"], nights: ["Three nights", "I'm staying for three nights", "Three nights, until Thursday"], stay: ["At a hotel near the Gare du Nord", "A hotel near the station", "Near the Gare du Nord"], back: ["Yes, I fly back on Thursday", "Yes, here it is", "Yes, on Thursday"], bag: ["Just a laptop and a suit", "Nothing to declare", "No, only work things"] },
        { purpose: ["conference", "work"], nights: ["three", "nights"], stay: ["hotel", "gare du nord", "station"], bag: ["no", "nothing", "laptop", "suit"] },
        { country: "Francia", bye: "Merci. Welcome to France." },
      ),
      enTrip(
        "berlin", "Berlin", "🇩🇪", EUROPE,
        { purpose: "Visiting a friend", nights: "5 nights", stay: "My friend's flat in Kreuzberg", back: "Tuesday", bag: "Clothes and a present" },
        { purpose: ["I'm visiting a friend", "To see a friend", "Visiting a friend"], nights: ["Five nights", "I'm staying for five nights", "Five nights, until Tuesday"], stay: ["At my friend's flat in Kreuzberg", "With my friend, in Kreuzberg", "At my friend's"], back: ["Yes, I fly back on Tuesday", "Yes, here it is", "Yes, on Tuesday"], bag: ["Just clothes and a present", "Nothing to declare", "No, only personal things"] },
        { purpose: ["friend", "visiting", "see"], nights: ["five", "nights"], stay: ["friend", "kreuzberg", "flat"], bag: ["no", "nothing", "clothes", "present", "personal"] },
        { country: "Alemania", bye: "Danke. Welcome to Germany." },
      ),
      enTrip(
        "rome", "Rome", "🇮🇹", EUROPE,
        { purpose: "Holiday", nights: "1 week", stay: "A B&B near the Colosseum", back: "Saturday", bag: "Clothes and a guidebook" },
        { purpose: ["I'm on holiday", "Holiday", "Tourism"], nights: ["One week", "I'm staying for a week", "A week, until Saturday"], stay: ["At a B&B near the Colosseum", "A B&B", "Near the Colosseum"], back: ["Yes, I fly back on Saturday", "Yes, here it is", "Yes, on Saturday"], bag: ["Just clothes and a guidebook", "Nothing to declare", "No, only personal things"] },
        { purpose: ["holiday", "tourism", "tourist"], nights: ["one", "week", "a week"], stay: ["b&b", "bed and breakfast", "colosseum"], bag: ["no", "nothing", "clothes", "guidebook", "personal"] },
        { country: "Italia", bye: "Grazie. Welcome to Italy." },
      ),
      enTrip(
        "lisbon", "Lisbon", "🇵🇹", EUROPE,
        { purpose: "Work: a meeting", nights: "2 nights", stay: "A hotel in Baixa", back: "Friday", bag: "My laptop and some documents" },
        { purpose: ["I'm here for work, a meeting", "Work", "For a meeting"], nights: ["Two nights", "I'm staying for two nights", "Two nights, until Friday"], stay: ["At a hotel in Baixa", "A hotel in Baixa", "In Baixa, at a hotel"], back: ["Yes, I fly back on Friday", "Yes, here it is", "Yes, on Friday"], bag: ["Just my laptop and some documents", "Nothing to declare", "No, only work things"] },
        { purpose: ["work", "meeting"], nights: ["two", "nights"], stay: ["hotel", "baixa"], bag: ["no", "nothing", "laptop", "documents", "work"] },
        { country: "Portugal", bye: "Obrigado. Welcome to Portugal." },
      ),
    ],
  },
};
