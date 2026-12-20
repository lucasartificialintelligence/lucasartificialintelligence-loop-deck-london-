/**
 * The street (19 Dec; twelve stops from 20 Dec, the owner: "pack as many interactive stops in as possible"): one
 * illustrated street per course, a drawn character at every stop. Each conversation is a
 * short scene played through the call engine (it hears you, reacts, ignores its own voice, lets you type).
 * Spanish course: «La Calle», in Spanish. English course: a London high street, in English. Our own scenes.
 */
import type { RolePlay } from "./roleplays-types";

export type PlaceId = "cafe" | "station" | "corner" | "pharmacy" | "bakery" | "hotel" | "clothes" | "bank" | "hairdresser" | "icecream" | "tourist" | "clinic";
/** x: where the character stands. Places after the corner are drawn as shops along a longer street (20 Dec). */
export type Place = { id: PlaceId; name: string; who: string; x: number; play: RolePlay };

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
      {
        id: "pharmacy",
        name: "Farmacia",
        who: "the pharmacist",
        x: 1530,
        play: es("pharmacy", "At the chemist", "Say what's wrong, since when, and ask how to take it.", "home", "💊", [
          { say: "Buenas tardes. ¿Qué le pasa?", means: "Good afternoon. What's the matter?", answers: ["Me duele mucho la cabeza", "Tengo un resfriado", "Tengo alergia, me pican los ojos"], keys: ["duele", "cabeza", "resfriado", "alergia", "pican"], whisper: "Say what hurts: «Me duele mucho la cabeza.»" },
          { say: "¿Desde cuándo?", means: "Since when?", answers: ["Desde ayer", "Desde hace dos días", "Desde esta mañana"], keys: ["desde", "ayer", "días", "mañana"], whisper: "Say since when: «Desde hace dos días.»" },
          { say: "Le doy esto. Lea el prospecto, por favor.", means: "I'll give you this. Please read the leaflet.", answers: ["¿Cuántas puedo tomar al día?", "Vale, ¿cuánto es?", "Gracias. ¿Y si no mejora?"], keys: ["cuántas", "día", "cuánto", "mejora", "gracias"], whisper: "Ask how many a day: «¿Cuántas puedo tomar al día?»" },
        ], "Lo pone en el prospecto. Si no mejora en unos días, vaya al médico. ¡Que se mejore!"),
      },
      {
        id: "bakery",
        name: "Panadería",
        who: "the baker",
        x: 1850,
        play: es("bakery", "At the bakery", "Ask for bread, pick something else when it's run out, and pay.", "cafe", "🥖", [
          { say: "¡Buenos días! ¿Qué te pongo?", means: "Morning! What can I get you?", answers: ["Una barra de pan, por favor", "Dos croissants, por favor", "Medio kilo de magdalenas, por favor"], keys: ["barra", "pan", "croissants", "magdalenas"], whisper: "Ask for bread: «Una barra de pan, por favor.»" },
          { say: "Lo siento, las napolitanas se han acabado. ¿Quieres otra cosa?", means: "Sorry, the chocolate pastries have run out. Want something else?", answers: ["Vale, pues un croissant", "No pasa nada, solo el pan", "¿Tienes ensaimadas?"], keys: ["croissant", "pasa", "solo", "tienes"], whisper: "Pick something else: «Vale, pues un croissant.»" },
          { say: "Son dos euros con diez. ¿Efectivo o tarjeta?", means: "That's two euros ten. Cash or card?", answers: ["Con tarjeta, por favor", "En efectivo", "¿Puedo pagar con el móvil?"], keys: ["tarjeta", "efectivo", "móvil"], whisper: "Say how you'll pay: «Con tarjeta, por favor.»" },
        ], "¡Gracias! ¡Que pases un buen día!"),
      },
      {
        id: "hotel",
        name: "Hotel",
        who: "the receptionist",
        x: 2230,
        play: es("hotel", "At the hotel", "Check in, ask about breakfast or the wifi, and mention a problem.", "home", "🛎️", [
          { say: "Buenas noches, bienvenido. ¿Tiene una reserva?", means: "Good evening, welcome. Have you got a booking?", answers: ["Sí, tengo una reserva para dos noches", "Sí, a nombre de Alex Martín", "No, ¿tiene una habitación libre?"], keys: ["reserva", "noches", "nombre", "habitación"], whisper: "Say you've booked: «Sí, tengo una reserva para dos noches.»" },
          { say: "Perfecto. Habitación doscientos cuatro. ¿Necesita algo más?", means: "Perfect. Room two hundred and four. Do you need anything else?", answers: ["¿A qué hora es el desayuno?", "¿Cuál es la contraseña del wifi?", "¿Hay ascensor?"], keys: ["desayuno", "wifi", "contraseña", "ascensor"], whisper: "Ask about breakfast: «¿A qué hora es el desayuno?»" },
          { say: "El desayuno es de siete a diez, y el wifi está en la tarjeta.", means: "Breakfast is from seven to ten, and the wifi is on the card.", answers: ["Perfecto, gracias", "Muy bien. Una cosa: no hay agua caliente", "Genial, muchas gracias"], keys: ["gracias", "agua caliente", "perfecto", "genial"], whisper: "Thank them, or mention a problem: «No hay agua caliente.»" },
        ], "Ahora mismo lo miramos. ¡Que disfrute de su estancia!"),
      },
      {
        id: "clothes",
        name: "Tienda de ropa",
        who: "the shop assistant",
        x: 2610,
        play: es("clothes", "In the clothes shop", "Ask for your size, try it on and say how it fits.", "park", "👕", [
          { say: "Hola, ¿te puedo ayudar?", means: "Hi, can I help you?", answers: ["¿Tienes esta camiseta en la talla M?", "¿La tienes en azul?", "Solo estoy mirando, gracias"], keys: ["talla", "azul", "mirando", "camiseta"], whisper: "Ask for your size: «¿Tienes esta camiseta en la talla M?»" },
          { say: "Sí, aquí la tienes. ¿Te la quieres probar?", means: "Yes, here you are. Do you want to try it on?", answers: ["Sí, ¿dónde están los probadores?", "Sí, por favor", "No, me la llevo"], keys: ["probadores", "sí", "llevo"], whisper: "Ask for the changing rooms: «¿Dónde están los probadores?»" },
          { say: "¿Qué tal te queda?", means: "How does it fit?", answers: ["Me queda pequeña. ¿Tienes una L?", "Me queda bien, me la llevo", "¿Puedo cambiarla si no me queda bien?"], keys: ["pequeña", "bien", "llevo", "cambiarla"], whisper: "Say how it fits: «Me queda pequeña. ¿Tienes una L?»" },
        ], "Claro. Guarda el tique: tienes treinta días para cambiarla."),
      },
      {
        id: "bank",
        name: "Banco",
        who: "the bank clerk",
        x: 2990,
        play: es("bank", "At the bank", "Explain what's happened to your card, show your passport and ask what's next.", "home", "🏦", [
          { say: "Buenos días. ¿En qué puedo ayudarle?", means: "Good morning. How can I help you?", answers: ["El cajero se ha quedado con mi tarjeta", "He perdido la cartera", "Mi tarjeta no funciona"], keys: ["cajero", "tarjeta", "perdido", "cartera", "funciona"], whisper: "Explain the problem: «El cajero se ha quedado con mi tarjeta.»" },
          { say: "Vaya. ¿Me enseña su pasaporte, por favor?", means: "Oh dear. Can you show me your passport, please?", answers: ["Sí, aquí lo tiene", "Un momento, aquí está", "Claro, tome"], keys: ["aquí", "tiene", "momento", "tome"], whisper: "Hand it over: «Sí, aquí lo tiene.»" },
          { say: "Ya está. Le bloqueo la tarjeta y le mandamos una nueva.", means: "Done. I'll block the card and we'll send you a new one.", answers: ["¿Cuándo llega la nueva?", "Muchas gracias", "¿Puedo sacar dinero hoy?"], keys: ["cuándo", "llega", "gracias", "sacar", "dinero"], whisper: "Ask when the new one comes: «¿Cuándo llega la nueva?»" },
        ], "En unos cinco días. Mientras tanto, puede sacar dinero aquí en la ventanilla."),
      },
      {
        id: "hairdresser",
        name: "Peluquería",
        who: "the hairdresser",
        x: 3370,
        play: es("hairdresser", "At the hairdresser's", "Ask for a trim, say how much, and chat a little.", "home", "💇", [
          { say: "¡Hola! ¿Qué te hacemos hoy?", means: "Hi! What are we doing today?", answers: ["Solo cortar las puntas, por favor", "Quiero cortarme el pelo", "Un corte corto, por favor"], keys: ["puntas", "cortar", "corte", "pelo"], whisper: "Ask for a trim: «Solo cortar las puntas, por favor.»" },
          { say: "¿Cuánto te quito? ¿Un dedo?", means: "How much shall I take off? About a finger's width?", answers: ["Sí, un dedo más o menos", "Un poco más, por favor", "Muy poco, por favor"], keys: ["dedo", "poco", "más"], whisper: "Say how much: «Sí, un dedo más o menos.»" },
          { say: "¿Y qué tal el día? ¿Vienes de trabajar?", means: "And how's your day? Have you come from work?", answers: ["Sí, vengo del trabajo", "No, hoy tengo el día libre", "Estoy de vacaciones"], keys: ["trabajo", "libre", "vacaciones"], whisper: "Chat a little: «No, hoy tengo el día libre.»" },
        ], "¡Qué bien! Pues ya está. ¿Te gusta cómo ha quedado?"),
      },
      {
        id: "icecream",
        name: "Heladería",
        who: "the ice-cream seller",
        x: 3750,
        play: es("icecream", "At the ice-cream shop", "Choose a cone or a tub, pick a flavour, and sort out the change.", "park", "🍦", [
          { say: "¡Hola! ¿Cucurucho o tarrina?", means: "Hi! Cone or tub?", answers: ["Un cucurucho, por favor", "Una tarrina pequeña", "Una tarrina mediana, por favor"], keys: ["cucurucho", "tarrina"], whisper: "Choose: «Un cucurucho, por favor.»" },
          { say: "¿De qué sabor?", means: "Which flavour?", answers: ["De chocolate", "De fresa y limón", "¿Qué me recomiendas?"], keys: ["chocolate", "fresa", "limón", "recomiendas"], whisper: "Pick a flavour: «De chocolate.»" },
          { say: "Dos cincuenta. ¿Tienes suelto?", means: "Two fifty. Have you got change?", answers: ["Sí, toma, justo", "Solo tengo un billete de veinte", "Lo siento, no tengo suelto"], keys: ["toma", "justo", "billete", "suelto"], whisper: "Answer about change: «Solo tengo un billete de veinte.»" },
        ], "No pasa nada. Aquí tienes el cambio. ¡Que lo disfrutes!"),
      },
      {
        id: "tourist",
        name: "Turismo",
        who: "the tourist office",
        x: 4130,
        play: es("tourist", "At the tourist office", "Ask what to see, buy tickets and find the bus stop.", "park", "🗺️", [
          { say: "Hola, ¿qué busca?", means: "Hello, what are you looking for?", answers: ["¿Qué me recomienda ver hoy?", "¿Tiene un mapa de la ciudad?", "¿A qué hora abre el museo?"], keys: ["recomienda", "mapa", "museo", "abre"], whisper: "Ask for ideas: «¿Qué me recomienda ver hoy?»" },
          { say: "El museo está muy bien. Abre de diez a seis. ¿Quiere entradas?", means: "The museum is great. It's open from ten to six. Do you want tickets?", answers: ["Sí, dos entradas, por favor", "¿Hay descuento para estudiantes?", "¿Cómo llego en autobús?"], keys: ["entradas", "descuento", "estudiantes", "autobús"], whisper: "Buy tickets: «Sí, dos entradas, por favor.»" },
          { say: "Aquí tiene. Y el autobús número cinco le deja en la puerta.", means: "Here you are. And the number five bus drops you at the door.", answers: ["Perfecto, muchas gracias", "¿Dónde está la parada?", "Genial, gracias"], keys: ["gracias", "parada", "perfecto", "genial"], whisper: "Ask where the stop is: «¿Dónde está la parada?»" },
        ], "Justo enfrente. ¡Que disfrute de la visita!"),
      },
      {
        id: "clinic",
        name: "Centro de salud",
        who: "the receptionist",
        x: 4510,
        play: es("clinic", "At the health centre", "Ask to see a doctor today, say what's wrong and since when, and give your name.", "home", "🩺", [
          { say: "Buenos días. ¿Tiene cita?", means: "Good morning. Have you got an appointment?", answers: ["No, pero necesito ver a un médico hoy", "Quería pedir una cita urgente", "No, es urgente"], keys: ["médico", "cita", "urgente", "hoy"], whisper: "Ask to be seen today: «Necesito ver a un médico hoy.»" },
          { say: "¿Qué le pasa?", means: "What's the matter?", answers: ["Tengo fiebre desde hace tres días", "Me duele mucho la garganta", "Me he cortado la mano"], keys: ["fiebre", "duele", "garganta", "cortado"], whisper: "Say what's wrong and since when: «Tengo fiebre desde hace tres días.»" },
          { say: "Puede venir hoy a las cinco. ¿Me dice su nombre?", means: "You can come today at five. Can you tell me your name?", answers: ["Sí, me llamo Alex Martín", "A las cinco, perfecto", "Muchas gracias"], keys: ["llamo", "cinco", "gracias", "perfecto"], whisper: "Give your name: «Me llamo Alex Martín.»" },
        ], "Muy bien, hasta las cinco. Si se encuentra peor antes, no espere: vaya a urgencias."),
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
      {
        id: "pharmacy",
        name: "Chemist",
        who: "la farmacéutica",
        x: 1530,
        play: en("pharmacy", "En la farmacia", "Di qué te pasa, desde cuándo, y pregunta cómo tomarlo.", "home", "💊", [
          { say: "Hiya, how can I help?", means: "Hola, ¿en qué te ayudo?", answers: ["I've got a really bad headache", "I've got a cold", "I've got hay fever, my eyes are itchy"], keys: ["headache", "cold", "hay fever", "itchy"], whisper: "Di qué te pasa: «I've got a really bad headache.»" },
          { say: "How long have you had it?", means: "¿Desde cuándo lo tienes?", answers: ["Since yesterday", "For two days", "Since this morning"], keys: ["since", "yesterday", "days", "morning"], whisper: "Di desde cuándo: «For two days.»" },
          { say: "Try these. Have a read of the leaflet.", means: "Prueba estas. Léete el prospecto.", answers: ["How many can I take a day?", "OK, how much are they?", "Thanks. What if it doesn't get better?"], keys: ["how many", "day", "how much", "better", "thanks"], whisper: "Pregunta cuántas al día: «How many can I take a day?»" },
        ], "It's all on the leaflet. If it's no better in a few days, see a doctor. Feel better soon!"),
      },
      {
        id: "bakery",
        name: "Bakery",
        who: "la panadera",
        x: 1850,
        play: en("bakery", "En la panadería", "Pide pan, elige otra cosa si se ha acabado, y paga.", "cafe", "🥖", [
          { say: "Morning! What can I get you?", means: "¡Buenos días! ¿Qué te pongo?", answers: ["A loaf of bread, please", "Two croissants, please", "Four sausage rolls, please"], keys: ["loaf", "bread", "croissants", "sausage rolls"], whisper: "Pide pan: «A loaf of bread, please.»" },
          { say: "Sorry, we've run out of croissants. Anything else?", means: "Lo siento, se nos han acabado los cruasanes. ¿Algo más?", answers: ["Oh, a pain au chocolat then", "No worries, just the bread", "Have you got any scones?"], keys: ["then", "just", "scones", "pain au chocolat"], whisper: "Elige otra cosa: «No worries, just the bread.»" },
          { say: "That's two pounds forty. Card or cash?", means: "Son dos libras cuarenta. ¿Tarjeta o efectivo?", answers: ["Card, please", "Cash", "Can I pay with my phone?"], keys: ["card", "cash", "phone"], whisper: "Di cómo pagas: «Card, please.»" },
        ], "Lovely, thanks. Have a good day!"),
      },
      {
        id: "hotel",
        name: "Hotel",
        who: "el recepcionista",
        x: 2230,
        play: en("hotel", "En el hotel", "Haz el check-in, pregunta por el desayuno o el wifi, y avisa de un problema.", "home", "🛎️", [
          { say: "Evening! Checking in?", means: "¡Buenas noches! ¿Viene a registrarse?", answers: ["Yes, I've got a booking for two nights", "Yes, the name's Alex Martin", "No, have you got any rooms free?"], keys: ["booking", "nights", "name", "rooms"], whisper: "Di que tienes reserva: «Yes, I've got a booking for two nights.»" },
          { say: "Lovely, room two-oh-four. Anything else?", means: "Muy bien, habitación doscientos cuatro. ¿Algo más?", answers: ["What time's breakfast?", "What's the wifi password?", "Is there a lift?"], keys: ["breakfast", "wifi", "password", "lift"], whisper: "Pregunta por el desayuno: «What time's breakfast?»" },
          { say: "Breakfast's seven till ten, and the wifi's on your key card.", means: "El desayuno es de siete a diez, y el wifi está en tu tarjeta.", answers: ["Perfect, thanks", "Great. Oh, and there's no hot water", "Brilliant, thank you"], keys: ["thanks", "hot water", "perfect", "brilliant"], whisper: "Da las gracias o avisa de un problema: «There's no hot water.»" },
        ], "Sorry about that, I'll get someone to look at it. Enjoy your stay!"),
      },
      {
        id: "clothes",
        name: "Clothes shop",
        who: "la dependienta",
        x: 2610,
        play: en("clothes", "En la tienda de ropa", "Pide tu talla, pruébatelo y di qué tal te queda.", "park", "👕", [
          { say: "Hi there, you alright?", means: "Hola, ¿todo bien?", answers: ["Have you got this in a medium?", "Have you got it in blue?", "Just looking, thanks"], keys: ["medium", "blue", "looking"], whisper: "Pide tu talla: «Have you got this in a medium?»" },
          { say: "Here you go. Do you want to try it on?", means: "Aquí tienes. ¿Te lo quieres probar?", answers: ["Yes, where are the changing rooms?", "Yes, please", "No, I'll take it"], keys: ["changing rooms", "yes", "take it"], whisper: "Pregunta por los probadores: «Where are the changing rooms?»" },
          { say: "How is it?", means: "¿Qué tal te queda?", answers: ["It's a bit small. Have you got a large?", "It fits, I'll take it", "Can I bring it back if it doesn't fit?"], keys: ["small", "large", "fits", "take it", "bring it back"], whisper: "Di qué tal te queda: «It's a bit small. Have you got a large?»" },
        ], "Course. Keep the receipt and you can bring it back within thirty days."),
      },
      {
        id: "bank",
        name: "Bank",
        who: "el empleado del banco",
        x: 2990,
        play: en("bank", "En el banco", "Explica qué ha pasado con tu tarjeta, enseña tu documentación y pregunta qué pasa ahora.", "home", "🏦", [
          { say: "Hi, how can I help today?", means: "Hola, ¿en qué puedo ayudarte hoy?", answers: ["The cash machine's kept my card", "I've lost my wallet", "My card isn't working"], keys: ["cash machine", "card", "lost", "wallet", "working"], whisper: "Explica el problema: «The cash machine's kept my card.»" },
          { say: "Oh no. Have you got some ID with you?", means: "Vaya. ¿Llevas algún documento de identidad?", answers: ["Yes, here's my passport", "Just a sec, here you go", "Yes, my driving licence"], keys: ["passport", "here", "licence"], whisper: "Enséñale tu documentación: «Yes, here's my passport.»" },
          { say: "Right, I've cancelled the card and ordered you a new one.", means: "Vale, he cancelado la tarjeta y te he pedido una nueva.", answers: ["When will the new one arrive?", "Thanks so much", "Can I take out some cash today?"], keys: ["when", "arrive", "thanks", "cash", "today"], whisper: "Pregunta cuándo llega: «When will the new one arrive?»" },
        ], "In about five working days. You can take cash out here at the counter till then."),
      },
      {
        id: "hairdresser",
        name: "Barber's",
        who: "el barbero",
        x: 3370,
        play: en("hairdresser", "En la barbería", "Pide un retoque, di cuánto, y charla un poco.", "home", "💇", [
          { say: "Alright? What are we doing today?", means: "¿Qué tal? ¿Qué te hacemos hoy?", answers: ["Just a trim, please", "Short back and sides, please", "Can you tidy it up a bit?"], keys: ["trim", "short", "sides", "tidy"], whisper: "Pide un retoque: «Just a trim, please.»" },
          { say: "How much do you want off? About an inch?", means: "¿Cuánto te quito? ¿Unos dos centímetros?", answers: ["Yeah, about an inch", "A bit more than that", "Not too much, please"], keys: ["inch", "more", "not too much"], whisper: "Di cuánto: «Yeah, about an inch.»" },
          { say: "Busy day? You off work today?", means: "¿Mucho lío hoy? ¿Libras hoy?", answers: ["No, I've just finished work", "Yeah, it's my day off", "I'm on holiday"], keys: ["work", "day off", "holiday"], whisper: "Charla un poco: «Yeah, it's my day off.»" },
        ], "Nice one. There you go, all done. What do you reckon?"),
      },
      {
        id: "icecream",
        name: "Ice cream",
        who: "el heladero",
        x: 3750,
        play: en("icecream", "En la heladería", "Elige cucurucho o tarrina, un sabor, y arregla lo del cambio.", "park", "🍦", [
          { say: "Hiya! Cone or tub?", means: "¡Hola! ¿Cucurucho o tarrina?", answers: ["A cone, please", "A small tub, please", "A tub, please"], keys: ["cone", "tub"], whisper: "Elige: «A cone, please.»" },
          { say: "Which flavour?", means: "¿De qué sabor?", answers: ["Chocolate, please", "Strawberry and vanilla", "What do you recommend?"], keys: ["chocolate", "strawberry", "vanilla", "recommend"], whisper: "Elige un sabor: «Chocolate, please.»" },
          { say: "Two fifty, please. Have you got anything smaller?", means: "Dos cincuenta. ¿Tienes algo más suelto?", answers: ["Yes, here's the exact money", "Sorry, I've only got a twenty", "No, sorry"], keys: ["exact", "twenty", "sorry", "here"], whisper: "Contesta sobre el cambio: «Sorry, I've only got a twenty.»" },
        ], "No worries. There's your change. Enjoy!"),
      },
      {
        id: "tourist",
        name: "Tourist info",
        who: "la oficina de turismo",
        x: 4130,
        play: en("tourist", "En la oficina de turismo", "Pregunta qué ver, compra entradas y encuentra la parada.", "park", "🗺️", [
          { say: "Hello, what are you looking for?", means: "Hola, ¿qué buscas?", answers: ["What do you recommend seeing today?", "Have you got a map of the city?", "What time does the museum open?"], keys: ["recommend", "map", "museum", "open"], whisper: "Pide ideas: «What do you recommend seeing today?»" },
          { say: "The museum's great, it's open ten till six. Want tickets?", means: "El museo está muy bien, abre de diez a seis. ¿Quieres entradas?", answers: ["Yes, two tickets, please", "Is there a student discount?", "How do I get there by bus?"], keys: ["tickets", "discount", "student", "bus"], whisper: "Compra entradas: «Yes, two tickets, please.»" },
          { say: "Here you go. The number five bus stops right outside.", means: "Aquí tienes. El autobús número cinco para justo en la puerta.", answers: ["Perfect, thanks a lot", "Where's the bus stop?", "Brilliant, cheers"], keys: ["thanks", "bus stop", "perfect", "cheers"], whisper: "Pregunta por la parada: «Where's the bus stop?»" },
        ], "Just across the road. Enjoy your visit!"),
      },
      {
        id: "clinic",
        name: "GP surgery",
        who: "la recepcionista",
        x: 4510,
        play: en("clinic", "En el centro de salud", "Pide que te vea un médico hoy, di qué te pasa y desde cuándo, y da tu nombre.", "home", "🩺", [
          { say: "Morning. Have you got an appointment?", means: "Buenos días. ¿Tiene cita?", answers: ["No, but I need to see a doctor today", "I'd like an urgent appointment", "No, it's urgent"], keys: ["doctor", "appointment", "urgent", "today"], whisper: "Pide que te vean hoy: «I need to see a doctor today.»" },
          { say: "What seems to be the problem?", means: "¿Qué le pasa?", answers: ["I've had a temperature for three days", "I've got a really sore throat", "I've cut my hand"], keys: ["temperature", "sore throat", "cut"], whisper: "Di qué te pasa y desde cuándo: «I've had a temperature for three days.»" },
          { say: "We can fit you in at five. Can I take your name?", means: "Le podemos ver a las cinco. ¿Me dice su nombre?", answers: ["Yes, it's Alex Martin", "Five's perfect", "Thanks so much"], keys: ["alex", "five", "thanks", "perfect"], whisper: "Da tu nombre: «Yes, it's Alex Martin.»" },
        ], "Lovely, see you at five. If you feel worse before then, don't wait: go to A&E."),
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
