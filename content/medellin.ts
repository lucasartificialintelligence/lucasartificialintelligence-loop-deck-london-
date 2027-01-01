/**
 * The Medellín Life Pack (1 Jan): the practical Spanish you need there, built so every card ends in speech. Hear it,
 * say it, hear it fast, then say the problem line. Not a guidebook: short facts only where well known, no prices,
 * no distances, no opening hours (they change). Barrios are taught as words you'll hear, not rated for danger: the
 * safety lesson gives the words to ask a local. Paisa Spanish: usted with drivers and staff. A pilot, like the packs.
 */
type Pair = [es: string, en: string];
/** Where you'll hear it (1 Jan, review #15). */
export type Usage = "medellin" | "colombia" | "informal" | "spain";
export const USAGE_LABEL: Record<Usage, string> = { medellin: "Common in Medellín", colombia: "Common across Colombia", informal: "More informal", spain: "Spain usage" };
export type Card = { id: string; title: string; note?: string; hear: Pair; say: Pair; fast: Pair; problem: Pair; where?: Usage };
export type Group = { title: string; lines: Pair[]; fast?: Pair[] };
const c = (id: string, title: string, hear: Pair, say: Pair, fast: Pair, problem: Pair, note?: string): Card => ({ id, title, hear, say, fast, problem, note });

export const READY_FIRST: { title: string; href: string; why: string }[] = [
  { title: "Foundation", href: "/spanish/esf4", why: "The building blocks." },
  { title: "Repair phrases", href: "/repair?c=es", why: "«Más despacio», «¿otra vez?»." },
  { title: "Real speech", href: "/decode?c=es", why: "Hearing it at normal speed." },
  { title: "Café and tinto", href: "/real-life?c=es", why: "Ordering, paying." },
  { title: "Directions", href: "/direcciones?c=es", why: "Left, right, the corner." },
];

export const EAT: Card[] = [
  c("bandeja", "Bandeja paisa", ["Trae frijoles, arroz, chicharrón, chorizo, huevo y arepa.", "It comes with beans, rice, pork crackling, chorizo, egg and arepa."], ["Quiero una bandeja paisa, por favor.", "I'd like a bandeja paisa, please."], ["¿La bandeja completa o la mitad?", "The full plate or half?"], ["Sin chicharrón, por favor.", "No crackling, please."], "Common in Medellín, and big: many people share one."),
  c("arepa", "Arepas", ["La arepa de choclo es dulce, de maíz tierno.", "The arepa de choclo is sweet, made from young corn."], ["¿Tiene arepa de choclo?", "Have you got arepa de choclo?"], ["¿Con quesito o sola?", "With cheese or plain?"], ["¿Con qué la tiene?", "What does it come with?"]),
  c("empanada", "Empanadas", ["Las empanadas aquí son de maíz y fritas.", "Empanadas here are made of corn and fried."], ["Una de carne y una de queso, por favor.", "One meat and one cheese, please."], ["¿Con ají o sin ají?", "With chilli sauce or without?"], ["¿De qué son?", "What are they filled with?"]),
  c("ajiaco", "Ajiaco", ["El ajiaco es una sopa de pollo y papa.", "Ajiaco is a chicken and potato soup."], ["Un ajiaco, por favor.", "An ajiaco, please."], ["¿Le pongo aguacate?", "Shall I add avocado?"], ["¿Qué lleva?", "What's in it?"], "Originally from Bogotá; you'll find it in Medellín too."),
  c("mondongo", "Mondongo", ["El mondongo es una sopa de callos.", "Mondongo is a tripe soup."], ["Quiero probar el mondongo.", "I'd like to try the mondongo."], ["¿Le sirvo con arroz?", "Shall I serve it with rice?"], ["¿Es muy fuerte? Solo un poquito.", "Is it very strong? Just a little."]),
  c("tinto", "Tinto", ["Un tinto es un café solo pequeño.", "A tinto is a small black coffee."], ["Un tinto, por favor.", "A tinto, please."], ["¿Otro tintico?", "Another little coffee?"], ["Con leche, por favor. No, gracias, así está bien.", "With milk, please. No thanks, that's fine."], "Not wine: in Colombia, tinto is coffee."),
  c("jugo", "Juices", ["Los jugos se piden en agua o en leche.", "Juices come made with water or with milk."], ["Un jugo de lulo en agua, por favor.", "A lulo juice with water, please."], ["¿En agua o en leche?", "With water or with milk?"], ["Sin azúcar, por favor.", "No sugar, please."]),
  c("pan", "Bakery", ["En la panadería hay pan de bono y buñuelos.", "At the bakery there's pan de bono and buñuelos."], ["Me da dos buñuelos, por favor.", "Could I have two buñuelos, please?"], ["¿Para llevar o para comer aquí?", "To take away or to eat here?"], ["¿Tiene pan fresco?", "Have you got fresh bread?"]),
  c("calle", "Street food", ["En la calle venden mango con sal y limón.", "On the street they sell mango with salt and lime."], ["¿Cuánto cuesta?", "How much is it?"], ["¿Se lo preparo?", "Shall I make one for you?"], ["Solo estoy mirando, gracias.", "I'm just looking, thanks."]),
];

/** Barrios and towns: names you'll hear, what they're known for, and how to ask. "visitors" = many visitors go. */
export const AREAS: { name: string; known: string; kind: "everyday" | "visitors" }[] = [
  { name: "El Centro", known: "The busy city centre: shops, markets, Plaza Botero.", kind: "visitors" },
  { name: "La Candelaria", known: "The official name of the central district.", kind: "everyday" },
  { name: "El Poblado", known: "Restaurants, bars and hotels; where many visitors stay.", kind: "visitors" },
  { name: "Laureles", known: "Leafy and flat: cafés and local restaurants.", kind: "visitors" },
  { name: "Comuna 13", known: "Street art, outdoor escalators, guided tours.", kind: "visitors" },
  { name: "Envigado", known: "Its own town in the south of the valley, known for food.", kind: "everyday" },
  { name: "Sabaneta", known: "A small town in the south, busy in the evenings.", kind: "everyday" },
  { name: "Itagüí", known: "A town in the south-west of the valley.", kind: "everyday" },
  { name: "Bello", known: "A town in the north of the valley.", kind: "everyday" },
  { name: "Manrique", known: "A hillside area in the north-east, with a tango tradition.", kind: "everyday" },
  { name: "Aranjuez", known: "A residential area in the north-east.", kind: "everyday" },
  { name: "Castilla", known: "A residential area in the north-west.", kind: "everyday" },
  { name: "Robledo", known: "A residential area in the west.", kind: "everyday" },
  { name: "Belén", known: "A large residential area in the south-west.", kind: "everyday" },
];
export const AREA_ASK: Pair[] = [
  ["¿Me lleva a {x}?", "Can you take me to {x}?"],
  ["¿Queda lejos de aquí?", "Is it far from here?"],
  ["¿Es seguro por ahí a esta hora?", "Is it safe around there at this time?"],
  ["¿Cuánto me cobra?", "How much will you charge me?"],
];
export const AREA_HEAR = (x: string): Pair => [`¿Para dónde va? ¿Para ${x}? Listo, súbase.`, `Where are you going? ${x}? OK, get in.`];

export const COMUNA13 = {
  facts: "Comuna 13 is famous for its street art, its outdoor escalators and its community tours. Most visitors go with a recognised local guide, in the daytime. It's a neighbourhood where people live, not a party spot.",
  say: [["Quiero ir a Comuna 13.", "I want to go to Comuna 13."], ["¿Es con guía?", "Is it with a guide?"], ["¿A qué hora sale el tour?", "What time does the tour leave?"], ["¿Dónde quedan los murales?", "Where are the murals?"], ["¿Dónde están las escaleras?", "Where are the escalators?"], ["Quiero ver el arte.", "I want to see the art."], ["¿Me puede llevar?", "Can you take me?"], ["¿Es seguro a esta hora?", "Is it safe at this time?"]] as Pair[],
  fast: [["Las escaleras están más arriba.", "The escalators are further up."], ["El tour sale allá.", "The tour leaves from over there."], ["Por aquí, por favor.", "This way, please."], ["Cuidado con el escalón.", "Mind the step."], ["Es famoso por el arte.", "It's famous for the art."], ["Los murales están allá.", "The murals are over there."]] as Pair[],
};

export const MOVE: Group[] = [
  { title: "Metro", lines: [["¿Este va para el centro?", "Does this one go to the centre?"], ["¿En qué estación me bajo?", "Which station do I get off at?"], ["¿A qué hora cierra el metro?", "What time does the metro close?"], ["¿Dónde recargo la tarjeta?", "Where do I top up the card?"]], fast: [["Se baja en la próxima.", "You get off at the next one."], ["Tiene que hacer transbordo.", "You have to change lines."]] },
  { title: "Metrocable", lines: [["¿Este cable va para arriba?", "Does this cable car go up?"], ["¿Es la última estación?", "Is it the last station?"], ["¿Dónde se toma el cable?", "Where do you get the cable car?"]], fast: [["El cable sale de la estación del metro.", "The cable car leaves from the metro station."]] },
  { title: "Bus", lines: [["¿Pasa por Laureles?", "Does it go through Laureles?"], ["¿Me deja en la esquina?", "Will you drop me at the corner?"], ["¿Cuánto es?", "How much is it?"]], fast: [["Sí, súbase.", "Yes, get on."], ["No, ese no pasa por allá.", "No, that one doesn't go there."]] },
  { title: "Taxi or ride app", lines: [["Me lleva a El Poblado, por favor.", "Take me to El Poblado, please."], ["¿Puede ir más despacio?", "Can you go more slowly?"], ["Por aquí, por favor.", "This way, please."], ["¿Cuánto me cobra?", "How much will you charge me?"], ["Aquí está bien, gracias.", "Here's fine, thanks."]], fast: [["¿Por dónde quiere que me vaya?", "Which way do you want me to go?"], ["Hay mucho tráfico por la avenida.", "There's a lot of traffic on the avenue."]] },
  { title: "Directions", lines: [["¿Queda cerca?", "Is it near?"], ["¿Se puede caminar?", "Can you walk it?"], ["¿A la derecha o a la izquierda?", "To the right or to the left?"]], fast: [["Más arriba, en la esquina.", "Further up, on the corner."], ["Al final de la calle, a la izquierda.", "At the end of the street, on the left."], ["Siga derecho dos cuadras.", "Go straight on two blocks."]] },
];

export const PLACES: Card[] = [
  c("botero", "Plaza Botero", ["La plaza tiene estatuas de Botero, en el centro.", "The square has Botero statues, in the centre."], ["Quiero ir a Plaza Botero.", "I want to go to Plaza Botero."], ["Está al lado del museo.", "It's next to the museum."], ["¿Me puede dejar ahí?", "Can you drop me there?"]),
  c("antioquia", "Museo de Antioquia", ["Es un museo de arte e historia.", "It's an art and history museum."], ["¿Cuánto cuesta la entrada?", "How much is the entrance?"], ["La taquilla está a la derecha.", "The ticket office is on the right."], ["¿Está abierto hoy?", "Is it open today?"]),
  c("explora", "Parque Explora", ["Es un museo de ciencia.", "It's a science museum."], ["Quiero ir a Parque Explora.", "I want to go to Parque Explora."], ["Se compra la boleta en la entrada.", "You buy the ticket at the entrance."], ["¿Cuánto tiempo se queda uno?", "How long do people stay?"]),
  c("botanico", "Jardín Botánico", ["Es un jardín grande, con plantas y un lago.", "It's a big garden, with plants and a lake."], ["¿El jardín queda cerca del metro?", "Is the garden near the metro?"], ["Se baja en la estación Universidad.", "You get off at Universidad station."], ["¿Dónde está la salida?", "Where's the exit?"]),
  c("poblado", "El Poblado", ["Es una zona de restaurantes y bares.", "It's an area of restaurants and bars."], ["¿Me recomienda un restaurante?", "Can you recommend a restaurant?"], ["Por aquí hay muchos, siga derecho.", "There are lots round here, go straight on."], ["¿Tiene mesa para dos?", "Have you got a table for two?"]),
  c("laureles", "Laureles", ["Es un barrio de cafés y restaurantes locales.", "It's an area of cafés and local restaurants."], ["Busco un café tranquilo.", "I'm looking for a quiet café."], ["Hay uno bueno en la segunda cuadra.", "There's a good one on the second block."], ["¿Tienen wifi?", "Have you got wifi?"]),
  c("envigado", "Envigado", ["Envigado es otro municipio, con buena comida.", "Envigado is another town, with good food."], ["¿Me lleva al parque de Envigado?", "Can you take me to Envigado's main square?"], ["Eso queda al sur.", "That's to the south."], ["¿Dónde se come bien por aquí?", "Where's good to eat round here?"]),
  c("sabaneta", "Sabaneta", ["Sabaneta es un pueblo pequeño con mucho ambiente de noche.", "Sabaneta is a small town that's lively at night."], ["¿Vamos a Sabaneta esta noche?", "Shall we go to Sabaneta tonight?"], ["El parque se llena los fines de semana.", "The square fills up at weekends."], ["¿A qué hora volvemos?", "What time are we coming back?"]),
  c("cable", "Metrocable views", ["Desde el cable se ve toda la ciudad.", "From the cable car you can see the whole city."], ["¿Este cable tiene buena vista?", "Does this cable car have a good view?"], ["Bájese en la última estación.", "Get off at the last station."], ["¿Me toma una foto?", "Could you take a photo of me?"]),
  c("c13", "Comuna 13", ["Es famoso por el arte y las escaleras.", "It's famous for the art and the escalators."], ["Quiero ver el arte.", "I want to see the art."], ["Los murales están allá.", "The murals are over there."], ["¿Dónde están los murales?", "Where are the murals?"]),
];

export const SAFETY = {
  lines: [["¿Es seguro por aquí?", "Is it safe around here?"], ["¿A esta hora?", "At this time?"], ["¿Hay mucha gente?", "Are there lots of people?"], ["¿Me recomienda ir?", "Would you recommend going?"], ["¿Es mejor con guía?", "Is it better with a guide?"], ["¿Puede esperarme?", "Can you wait for me?"], ["Mejor me voy.", "I'd better go."], ["No, gracias.", "No, thanks."], ["Quiero irme.", "I want to leave."], ["Más despacio, por favor.", "More slowly, please."]] as Pair[],
  notes: ["Ask a local or your driver before walking into a barrio you don't know.", "Don't treat every barrio as dangerous, or every one as a tourist spot: ask.", "Comuna 13 is normally visited as a guided tour, in the daytime."],
};

export const SECTIONS = [
  { id: "eat", title: "Eat in Medellín" },
  { id: "areas", title: "Barrios and areas" },
  { id: "c13", title: "Comuna 13" },
  { id: "move", title: "Metro, cable and taxi" },
  { id: "places", title: "Places to visit" },
  { id: "bridge", title: "Paisa listening bridge" },
  { id: "safety", title: "Safety and repair" },
];

/** Where each food is usually heard (1 Jan, review #15). */
const WHERE: Record<string, Usage> = {"bandeja": "medellin", "arepa": "colombia", "empanada": "colombia", "ajiaco": "colombia", "mondongo": "colombia", "tinto": "colombia", "jugo": "colombia", "pan": "colombia", "calle": "colombia"};
for (const c of EAT) c.where = WHERE[c.id];

/** The lines that get you through any menu (1 Jan, review #17): ask what's in it, leave things out, pay. */
export const FOOD_SURVIVAL: Pair[] = [
  ["¿Qué trae?", "What does it come with?"],
  ["¿Qué lleva?", "What's in it?"],
  ["Sin cebolla, por favor.", "No onion, please."],
  ["Sin chicharrón, por favor.", "No crackling, please."],
  ["Soy alérgico al maní.", "I'm allergic to peanuts."],
  ["¿Tiene algo sin carne?", "Have you got anything without meat?"],
  ["¿Cuánto es?", "How much is it?"],
  ["La cuenta, por favor.", "The bill, please."],
];
