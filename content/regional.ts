/**
 * Same thing, other places (26 Dec, late, Gemini's "dialect lens"). Both courses teach one variety: Spain Spanish and
 * London English. People you meet will often use another word for the same thing. These pairs do two jobs:
 *
 *   1. On /regional (?c=es) the learner sees and hears both words, so the other one isn't a surprise.
 *   2. When an answer should have the home word and the learner says the other one, it still counts (lib/wordbank
 *      spokenMatch), and the scene says so: "«computadora» is Latin American; in Spain, «ordenador»".
 *
 * A variant only ever stands in for its home word when the expected answer contains that home word, so "tomar un café"
 * or "the line is busy" are never touched. Pairs whose meaning flips between places are left out on purpose (UK chips
 * are US fries, and US chips are UK crisps, so only the safe direction is listed).
 */
export type RegionalPair = { home: string; other: string[]; means: { en: string; es: string }; /** A short heads-up shown on the card. */ tip?: { en: string; es: string }; /** Used for checking answers only, not shown as its own card (a form of a word already shown). */ quiet?: true };

/** Spanish: home = Spain; other = common in Latin America (some also heard in parts of Spain). */
export const ES_REGIONAL: RegionalPair[] = [
  { home: "ordenador", other: ["computadora", "computador"], means: { en: "computer", es: "ordenador" } },
  { home: "móvil", other: ["celular"], means: { en: "mobile phone", es: "móvil" } },
  { home: "zumo", other: ["jugo"], means: { en: "juice", es: "zumo" } },
  { home: "coche", other: ["carro", "auto"], means: { en: "car", es: "coche" } },
  { home: "conducir", other: ["manejar"], means: { en: "to drive", es: "conducir" } },
  { home: "aparcar", other: ["estacionar", "parquear"], means: { en: "to park", es: "aparcar" } },
  { home: "gafas", other: ["lentes", "anteojos"], means: { en: "glasses", es: "gafas" } },
  { home: "patatas", other: ["papas"], means: { en: "potatoes", es: "patatas" } },
  { home: "billete", other: ["boleto"], means: { en: "ticket", es: "billete" } },
  { home: "piso", other: ["departamento", "apartamento"], means: { en: "flat", es: "piso" } },
  { home: "coger", other: ["tomar"], means: { en: "to take (a bus, a train)", es: "coger (el autobús)" }, tip: { en: "In parts of Latin America coger is rude slang. There, tomar is the safe choice.", es: "En partes de Latinoamérica coger es una palabra malsonante. Allí, mejor tomar." } },
  { home: "coger", other: ["agarrar"], means: { en: "to grab, to pick up", es: "coger (con la mano)" }, tip: { en: "Same heads-up: in much of Latin America, say agarrar.", es: "Lo mismo: en gran parte de Latinoamérica, di agarrar." } },
  { home: "autobús", other: ["colectivo", "guagua"], means: { en: "bus", es: "autobús" } },
  { home: "piscina", other: ["alberca", "pileta"], means: { en: "swimming pool", es: "piscina" } },
  { home: "nevera", other: ["heladera", "refrigerador", "refri"], means: { en: "fridge", es: "nevera" } },
  { home: "chaqueta", other: ["chamarra", "campera"], means: { en: "jacket", es: "chaqueta" } },
  { home: "melocotón", other: ["durazno"], means: { en: "peach", es: "melocotón" } },
  { home: "fresas", other: ["frutillas"], means: { en: "strawberries", es: "fresas" } },
  { home: "enfadado", other: ["enojado"], means: { en: "angry (enfadada, enojada for a woman)", es: "enfadado/a" } },
  { home: "enfadada", other: ["enojada"], means: { en: "angry", es: "enfadada" }, quiet: true },
  { home: "chuches", other: ["dulces", "golosinas"], means: { en: "sweets", es: "chuches" } },
  { home: "tarta", other: ["torta", "pastel"], means: { en: "cake", es: "tarta" } },
  { home: "vale", other: ["dale", "okey", "ok"], means: { en: "OK", es: "vale" } },
  { home: "ahora mismo", other: ["ahorita"], means: { en: "right now", es: "ahora mismo" } },
  { home: "camarero", other: ["mesero", "mozo"], means: { en: "waiter", es: "camarero" } },
  { home: "bolígrafo", other: ["pluma", "lapicera"], means: { en: "pen", es: "bolígrafo" } },
];

/** English: home = London (British); other = American English. */
export const EN_REGIONAL: RegionalPair[] = [
  { home: "flat", other: ["apartment"], means: { en: "flat", es: "piso" } },
  { home: "lift", other: ["elevator"], means: { en: "lift", es: "ascensor" } },
  { home: "queue", other: ["line"], means: { en: "queue", es: "cola, fila" } },
  { home: "mobile", other: ["cell phone", "cellphone", "cell"], means: { en: "mobile", es: "móvil" } },
  { home: "bill", other: ["check"], means: { en: "the bill", es: "la cuenta" } },
  { home: "pavement", other: ["sidewalk"], means: { en: "pavement", es: "acera" } },
  { home: "tube", other: ["subway"], means: { en: "the Tube", es: "el metro" } },
  { home: "holiday", other: ["vacation"], means: { en: "holiday", es: "vacaciones" } },
  { home: "rubbish", other: ["trash", "garbage"], means: { en: "rubbish", es: "basura" } },
  { home: "return", other: ["round trip", "round-trip"], means: { en: "a return (ticket)", es: "ida y vuelta" } },
  { home: "chips", other: ["fries", "french fries"], means: { en: "chips (hot, with fish)", es: "patatas fritas (de freidora)" } },
  { home: "crisps", other: ["chips"], means: { en: "crisps (in a bag)", es: "patatas fritas de bolsa" } },
  { home: "biscuits", other: ["cookies"], means: { en: "biscuits", es: "galletas" } },
  { home: "biscuit", other: ["cookie"], means: { en: "biscuit", es: "galleta" }, quiet: true },
  { home: "petrol", other: ["gas", "gasoline"], means: { en: "petrol", es: "gasolina" } },
  { home: "toilet", other: ["restroom", "bathroom"], means: { en: "toilet, loo", es: "baño (toilet o loo)" } },
  { home: "loo", other: ["restroom", "bathroom"], means: { en: "loo", es: "baño" }, quiet: true },
  { home: "trousers", other: ["pants"], means: { en: "trousers", es: "pantalones" } },
  { home: "autumn", other: ["fall"], means: { en: "autumn", es: "otoño" } },
  { home: "film", other: ["movie"], means: { en: "film", es: "película" } },
  { home: "cinema", other: ["movie theater", "movies"], means: { en: "cinema", es: "cine" } },
  { home: "motorway", other: ["highway", "freeway"], means: { en: "motorway", es: "autopista" } },
  { home: "postcode", other: ["zip code", "zip"], means: { en: "postcode", es: "código postal" } },
  { home: "takeaway", other: ["takeout"], means: { en: "takeaway", es: "comida para llevar" } },
  { home: "sweets", other: ["candy"], means: { en: "sweets", es: "chuches" } },
  { home: "jumper", other: ["sweater"], means: { en: "jumper", es: "jersey" } },
  { home: "mum", other: ["mom"], means: { en: "mum", es: "mamá" } },
  { home: "football", other: ["soccer"], means: { en: "football", es: "fútbol" } },
];

export const REGIONAL: Record<"en" | "es", RegionalPair[]> = { es: ES_REGIONAL, en: EN_REGIONAL };
