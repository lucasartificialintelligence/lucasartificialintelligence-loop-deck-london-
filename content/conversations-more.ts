/**
 * Ten more branching conversations per course (1 Jan, the ninth set #8), and one choose-your-story (#9). Same engine
 * as /conversations: keywords in what you say pick the branch; idea lines are always there. Invented names only.
 */
import type { Branch, Node } from "@/content/eighth";

type Ch = [keys: string[], next: string, model: string, gloss: string];
type N = [them: string, gloss: string, choices: Ch[]];
const conv = (id: string, title: string, nodes: Record<string, N>, bye: [string, string]): Branch => {
  const out: Record<string, Node> = {};
  for (const [k, [them, gloss, choices]] of Object.entries(nodes)) out[k] = { them, gloss, choices: choices.map(([keys, next, model, g]) => ({ keys, next, model, gloss: g })) };
  out.end = { them: bye[0], gloss: bye[1], choices: [], end: true };
  return { id, title, start: "a", nodes: out };
};

export const MORE_BRANCHES: { es: Branch[]; en: Branch[] } = {
  es: [
    conv("taxi", "A taxi", {
      a: ["Buenas, ¿a dónde vamos?", "Hi, where to?", [[["estación", "atocha"], "b", "A la estación de Atocha, por favor.", "To Atocha station, please."], [["aeropuerto"], "c", "Al aeropuerto, por favor.", "To the airport, please."]]],
      b: ["Vale. ¿Tiene prisa?", "OK. Are you in a hurry?", [[["sí", "prisa", "tren"], "d", "Sí, mi tren sale en media hora.", "Yes, my train leaves in half an hour."], [["no"], "d", "No, tranquilo.", "No, no rush."]]],
      c: ["¿Qué terminal?", "Which terminal?", [[["cuatro", "4", "uno", "dos", "terminal"], "d", "La terminal cuatro.", "Terminal four."]]],
      d: ["Llegamos. ¿Con tarjeta o efectivo?", "Here we are. Card or cash?", [[["tarjeta"], "end", "Con tarjeta, por favor.", "Card, please."], [["efectivo"], "end", "En efectivo.", "Cash."]]],
    }, ["Gracias. ¡Buen viaje!", "Thanks. Have a good trip!"]),
    conv("pharmacy", "At the chemist's", {
      a: ["Hola, ¿qué necesita?", "Hello, what do you need?", [[["cabeza", "dolor"], "b", "Algo para el dolor de cabeza.", "Something for a headache."], [["garganta", "tos"], "c", "Algo para la garganta.", "Something for my throat."]]],
      b: ["¿Es alérgico a algún medicamento?", "Are you allergic to any medicine?", [[["no"], "d", "No, a ninguno.", "No, none."], [["sí", "alérgico"], "d", "Sí, soy alérgico a la penicilina.", "Yes, I'm allergic to penicillin."]]],
      c: ["¿Tiene fiebre también?", "Have you got a temperature too?", [[["no"], "d", "No, solo me duele al tragar.", "No, it just hurts when I swallow."], [["sí", "fiebre"], "d", "Sí, un poco.", "Yes, a bit."]]],
      d: ["Tome esto y, si no mejora, vaya al médico.", "Take this and, if it doesn't get better, see a doctor.", [[["gracias", "vale"], "end", "Vale, muchas gracias.", "OK, thanks a lot."]]],
    }, ["De nada. ¡Que se mejore!", "You're welcome. Get well soon!"]),
    conv("hotel", "Checking into a hotel", {
      a: ["Buenas tardes, ¿tiene reserva?", "Good afternoon, have you got a booking?", [[["sí", "reserva", "nombre"], "b", "Sí, a nombre de Tom Harris.", "Yes, under the name Tom Harris."], [["no"], "c", "No, ¿tienen habitación libre?", "No, have you got a free room?"]]],
      b: ["Perfecto. ¿Me deja su pasaporte?", "Perfect. Could I have your passport?", [[["aquí", "tiene", "sí"], "d", "Sí, aquí tiene.", "Yes, here you are."]]],
      c: ["Nos queda una doble. ¿Para cuántas noches?", "We've got one double left. For how many nights?", [[["una", "dos", "tres", "noche"], "d", "Para dos noches.", "For two nights."]]],
      d: ["El desayuno es de siete a diez.", "Breakfast is from seven to ten.", [[["wifi", "contraseña"], "end", "¿Cuál es la contraseña del wifi?", "What's the wifi password?"], [["gracias", "vale"], "end", "Genial, gracias.", "Great, thanks."]]],
    }, ["Su habitación es la 204. ¡Que descanse!", "Your room is 204. Sleep well!"]),
    conv("directions", "Asking the way", {
      a: ["¿Te puedo ayudar?", "Can I help you?", [[["museo", "prado"], "b", "Sí, busco el museo del Prado.", "Yes, I'm looking for the Prado museum."], [["metro", "estación"], "b", "¿Dónde está el metro?", "Where's the metro?"]]],
      b: ["Sigue todo recto y gira a la derecha.", "Go straight on and turn right.", [[["lejos", "cerca"], "c", "¿Está lejos?", "Is it far?"], [["repite", "otra vez", "despacio"], "a", "Perdona, ¿me lo repites más despacio?", "Sorry, could you say it again more slowly?"]]],
      c: ["No, a cinco minutos andando.", "No, five minutes' walk.", [[["gracias"], "end", "¡Muchas gracias!", "Thanks a lot!"]]],
    }, ["¡De nada, que vaya bien!", "You're welcome, have a good one!"]),
    conv("return", "Returning something in a shop", {
      a: ["Hola, ¿en qué le ayudo?", "Hello, how can I help?", [[["devolver", "cambiar"], "b", "Quería devolver esta camisa.", "I'd like to return this shirt."]]],
      b: ["¿Tiene el tique?", "Have you got the receipt?", [[["sí", "aquí"], "c", "Sí, aquí lo tiene.", "Yes, here it is."], [["no"], "d", "No, lo he perdido.", "No, I've lost it."]]],
      c: ["¿Le devuelvo el dinero o prefiere cambiarla?", "Shall I refund you or would you rather exchange it?", [[["dinero", "devolver"], "end", "El dinero, por favor.", "A refund, please."], [["cambiar", "talla"], "end", "Prefiero cambiarla por otra talla.", "I'd rather change it for another size."]]],
      d: ["Sin tique solo puedo cambiarla.", "Without a receipt I can only exchange it.", [[["vale", "cambiar"], "end", "Vale, la cambio.", "OK, I'll exchange it."]]],
    }, ["Perfecto, ya está.", "Perfect, all done."]),
    conv("bar", "Drinks with friends", {
      a: ["¿Qué tomas?", "What are you having?", [[["caña", "cerveza"], "b", "Una caña, por favor.", "A small beer, please."], [["agua", "refresco", "zumo"], "b", "Un refresco.", "A soft drink."]]],
      b: ["¿Y qué tal el trabajo?", "And how's work?", [[["bien", "genial"], "c", "Muy bien, la verdad.", "Really good, actually."], [["cansado", "mucho", "mal"], "c", "Con mucho lío esta semana.", "Really busy this week."]]],
      c: ["¿Vamos luego a cenar?", "Shall we go for dinner later?", [[["sí", "vale", "venga"], "end", "¡Venga, vamos!", "Go on, let's go!"], [["no", "mañana"], "end", "Hoy no puedo, mejor mañana.", "I can't today, tomorrow's better."]]],
    }, ["¡Genial, pues brindamos!", "Great, cheers then!"]),
    conv("work", "Small talk at work", {
      a: ["¿Qué tal el fin de semana?", "How was the weekend?", [[["bien", "genial", "tranquilo"], "b", "Muy bien, tranquilo.", "Very good, quiet."], [["mal", "cansado"], "b", "Un poco cansado, la verdad.", "A bit tiring, to be honest."]]],
      b: ["¿Hiciste algo especial?", "Did you do anything special?", [[["fui", "visité", "comí", "vi"], "c", "Fui a la sierra con unos amigos.", "I went to the mountains with some friends."], [["no", "nada", "casa"], "c", "No, me quedé en casa.", "No, I stayed at home."]]],
      c: ["¡Qué bien! Bueno, a trabajar.", "Nice! Right, back to work.", [[["vale", "sí", "venga"], "end", "Sí, ¡a por el lunes!", "Yes, here's to Monday!"]]],
    }, ["¡Luego hablamos!", "Talk later!"]),
    conv("flat", "Viewing a flat", {
      a: ["Esta es la cocina. ¿Qué te parece?", "This is the kitchen. What do you think?", [[["bonita", "bien", "grande"], "b", "Es muy bonita.", "It's lovely."], [["pequeña"], "b", "Es un poco pequeña.", "It's a bit small."]]],
      b: ["¿Tienes alguna pregunta?", "Any questions?", [[["gastos", "agua", "luz", "incluido"], "c", "¿Los gastos están incluidos?", "Are bills included?"], [["fianza"], "c", "¿Cuánto es la fianza?", "How much is the deposit?"]]],
      c: ["Te lo mando todo por correo.", "I'll send you everything by email.", [[["gracias", "vale", "pienso"], "end", "Gracias, lo pienso y te digo.", "Thanks, I'll think about it and let you know."]]],
    }, ["Perfecto, hablamos.", "Perfect, talk soon."]),
    conv("train", "Buying a train ticket", {
      a: ["Buenos días, ¿a dónde viaja?", "Good morning, where are you travelling to?", [[["toledo", "sevilla", "valencia", "barcelona"], "b", "A Toledo, por favor.", "To Toledo, please."]]],
      b: ["¿Ida o ida y vuelta?", "Single or return?", [[["ida y vuelta", "vuelta"], "c", "Ida y vuelta.", "Return."], [["ida", "solo"], "c", "Solo ida.", "Just a single."]]],
      c: ["Hay uno a las diez. ¿Le va bien?", "There's one at ten. Does that suit you?", [[["sí", "perfecto", "vale"], "end", "Sí, perfecto.", "Yes, perfect."], [["antes", "más tarde", "otro"], "end", "¿Hay alguno antes?", "Is there an earlier one?"]]],
    }, ["Aquí tiene su billete. Andén tres.", "Here's your ticket. Platform three."]),
    conv("doctor-call", "Phoning for a doctor's appointment", {
      a: ["Centro de salud, dígame.", "Health centre, hello.", [[["cita", "médico"], "b", "Hola, quería pedir cita con el médico.", "Hi, I'd like an appointment with the doctor."]]],
      b: ["¿Me da su número de tarjeta sanitaria?", "Could I have your health card number?", [[["no tengo", "nuevo", "no"], "c", "No la tengo todavía, soy nuevo.", "I haven't got one yet, I'm new."], [["sí", "número", "es"], "d", "Sí, un momento.", "Yes, one moment."]]],
      c: ["Entonces tiene que venir a registrarse.", "Then you need to come and register.", [[["cuándo", "horario", "hora"], "end", "¿A qué hora puedo ir?", "What time can I come?"]]],
      d: ["Tengo el jueves a las nueve.", "I've got Thursday at nine.", [[["sí", "vale", "perfecto"], "end", "Perfecto, el jueves a las nueve.", "Perfect, Thursday at nine."], [["otro", "tarde"], "end", "¿Tiene algo por la tarde?", "Have you got anything in the afternoon?"]]],
    }, ["Apuntado. ¡Hasta el jueves!", "Booked. See you Thursday!"]),
  ],
  en: [
    conv("taxi", "Un taxi", {
      a: ["Hiya, where to?", "Hola, ¿a dónde?", [[["station", "euston", "king"], "b", "King's Cross station, please.", "A la estación de King's Cross."], [["airport", "heathrow"], "c", "Heathrow, please.", "A Heathrow, por favor."]]],
      b: ["No problem. In a rush?", "Sin problema. ¿Con prisa?", [[["yes", "train", "rush"], "d", "Yes, my train's in half an hour.", "Sí, mi tren sale en media hora."], [["no"], "d", "No, no rush.", "No, sin prisa."]]],
      c: ["Which terminal?", "¿Qué terminal?", [[["five", "two", "three", "terminal"], "d", "Terminal five, please.", "La terminal cinco."]]],
      d: ["Here we are. Card alright?", "Ya estamos. ¿Con tarjeta bien?", [[["yes", "card", "fine"], "end", "Yes, card's fine.", "Sí, con tarjeta."]]],
    }, ["Cheers, have a good one!", "¡Gracias, que vaya bien!"]),
    conv("pharmacy", "En la farmacia", {
      a: ["Hi there, how can I help?", "Hola, ¿en qué le ayudo?", [[["headache", "head"], "b", "Have you got anything for a headache?", "¿Tiene algo para el dolor de cabeza?"], [["throat", "cough"], "c", "Something for a sore throat, please.", "Algo para la garganta."]]],
      b: ["Are you taking any other medication?", "¿Toma algún otro medicamento?", [[["no"], "d", "No, nothing.", "No, nada."], [["yes"], "d", "Yes, I'll show you.", "Sí, se lo enseño."]]],
      c: ["Have you got a temperature as well?", "¿Tiene fiebre también?", [[["no"], "d", "No, it's just my throat.", "No, solo la garganta."], [["yes", "bit"], "d", "A bit, yes.", "Un poco, sí."]]],
      d: ["Try these, and see your GP if it doesn't clear up.", "Pruebe esto y vaya al médico si no mejora.", [[["thanks", "ok", "great"], "end", "Great, thanks.", "Genial, gracias."]]],
    }, ["No worries. Feel better soon!", "De nada. ¡Que se mejore!"]),
    conv("hotel", "El hotel", {
      a: ["Good evening, have you got a booking?", "Buenas noches, ¿tiene reserva?", [[["yes", "booking", "name"], "b", "Yes, it's under García.", "Sí, a nombre de García."], [["no"], "c", "No, have you got anything free?", "No, ¿tiene algo libre?"]]],
      b: ["Lovely. Can I see some ID?", "Perfecto. ¿Me enseña un documento?", [[["here", "yes", "passport"], "d", "Yes, here's my passport.", "Sí, aquí tiene mi pasaporte."]]],
      c: ["We've got one double left. How many nights?", "Nos queda una doble. ¿Cuántas noches?", [[["one", "two", "three", "night"], "d", "Just two nights, please.", "Solo dos noches."]]],
      d: ["Breakfast is from seven till ten.", "El desayuno es de siete a diez.", [[["wifi", "password"], "end", "What's the wifi password?", "¿Cuál es la contraseña del wifi?"], [["thanks", "great"], "end", "Great, thanks.", "Genial, gracias."]]],
    }, ["You're in room 204. Enjoy your stay!", "Está en la 204. ¡Disfrute!"]),
    conv("directions", "Preguntar el camino", {
      a: ["You look lost. Can I help?", "Pareces perdido. ¿Te ayudo?", [[["museum", "gallery"], "b", "Yes, I'm looking for the British Museum.", "Sí, busco el Museo Británico."], [["tube", "station"], "b", "Where's the nearest Tube station?", "¿Dónde está la estación de metro más cercana?"]]],
      b: ["Keep going and it's on your left.", "Sigue y está a tu izquierda.", [[["far", "walk"], "c", "Is it far?", "¿Está lejos?"], [["again", "slowly", "sorry"], "a", "Sorry, could you say that again more slowly?", "Perdona, ¿me lo repites más despacio?"]]],
      c: ["Nah, about five minutes.", "Qué va, unos cinco minutos.", [[["thanks", "cheers"], "end", "Brilliant, thanks!", "¡Genial, gracias!"]]],
    }, ["No worries!", "¡De nada!"]),
    conv("return", "Devolver algo en una tienda", {
      a: ["Hi, are you alright there?", "Hola, ¿le ayudo?", [[["return", "exchange", "back"], "b", "Hi, I'd like to return this jumper.", "Hola, quería devolver este jersey."]]],
      b: ["Have you got the receipt?", "¿Tiene el tique?", [[["yes", "here"], "c", "Yes, here you go.", "Sí, aquí tiene."], [["no", "lost"], "d", "No, I've lost it, sorry.", "No, lo he perdido."]]],
      c: ["Would you like a refund or an exchange?", "¿Quiere el dinero o cambiarlo?", [[["refund", "money"], "end", "A refund, please.", "El dinero, por favor."], [["exchange", "size"], "end", "Can I swap it for a bigger size?", "¿Lo puedo cambiar por una talla más?"]]],
      d: ["Without a receipt I can only do an exchange.", "Sin tique solo puedo cambiarlo.", [[["ok", "fine", "exchange"], "end", "That's fine, I'll exchange it.", "Vale, lo cambio."]]],
    }, ["Lovely, all sorted.", "Perfecto, listo."]),
    conv("pub", "En el pub con amigos", {
      a: ["What are you having?", "¿Qué tomas?", [[["pint", "beer", "lager"], "b", "I'll have a pint, please.", "Una pinta, por favor."], [["coke", "water", "lemonade", "juice"], "b", "Just a lemonade, thanks.", "Solo una limonada."]]],
      b: ["So how's work going?", "¿Y qué tal el trabajo?", [[["good", "fine", "great"], "c", "Pretty good, actually.", "Bastante bien, la verdad."], [["busy", "tired", "mad"], "c", "It's been mad this week.", "Ha sido una locura esta semana."]]],
      c: ["Fancy getting some food after?", "¿Comemos algo luego?", [[["yes", "go on", "sure"], "end", "Go on then!", "¡Venga, vale!"], [["no", "tomorrow"], "end", "Can't tonight, maybe tomorrow?", "Hoy no puedo, ¿mañana?"]]],
    }, ["Nice one. Cheers!", "¡Genial! ¡Salud!"]),
    conv("work", "Charla en el trabajo", {
      a: ["Good weekend?", "¿Qué tal el finde?", [[["yes", "good", "great", "lovely"], "b", "Yeah, really good, thanks.", "Sí, muy bien, gracias."], [["tired", "busy", "not"], "b", "Bit tiring, to be honest.", "Un poco cansado, la verdad."]]],
      b: ["Get up to anything?", "¿Hiciste algo?", [[["went", "saw", "visited", "had"], "c", "I went to Brighton with some friends.", "Fui a Brighton con unos amigos."], [["no", "nothing", "home"], "c", "Not much, just stayed in.", "No mucho, me quedé en casa."]]],
      c: ["Nice. Right, better get on.", "Qué bien. Bueno, a trabajar.", [[["yeah", "yes", "right"], "end", "Yeah, same here.", "Sí, yo también."]]],
    }, ["Catch you later!", "¡Luego hablamos!"]),
    conv("flat", "Ver un piso", {
      a: ["So this is the living room. What do you think?", "Este es el salón. ¿Qué te parece?", [[["nice", "lovely", "big"], "b", "It's really nice.", "Está muy bien."], [["small"], "b", "It's a bit small.", "Es un poco pequeño."]]],
      b: ["Any questions?", "¿Alguna pregunta?", [[["bills", "included"], "c", "Are bills included?", "¿Las facturas están incluidas?"], [["deposit"], "c", "How much is the deposit?", "¿Cuánto es la fianza?"]]],
      c: ["I'll email you all the details.", "Te mando todos los detalles por correo.", [[["thanks", "think"], "end", "Thanks, I'll have a think and let you know.", "Gracias, lo pienso y te digo."]]],
    }, ["Great, speak soon.", "Genial, hablamos."]),
    conv("train", "Un billete de tren", {
      a: ["Morning, where are you travelling to?", "Buenos días, ¿a dónde viaja?", [[["brighton", "oxford", "cambridge", "bath"], "b", "Oxford, please.", "A Oxford, por favor."]]],
      b: ["Single or return?", "¿Ida o ida y vuelta?", [[["return"], "c", "Return, please.", "Ida y vuelta."], [["single"], "c", "Just a single.", "Solo ida."]]],
      c: ["There's one at ten past. Does that work?", "Hay uno y diez. ¿Le va bien?", [[["yes", "great", "fine"], "end", "Yes, perfect.", "Sí, perfecto."], [["earlier", "later", "another"], "end", "Is there an earlier one?", "¿Hay alguno antes?"]]],
    }, ["Here's your ticket. Platform four.", "Aquí tiene. Andén cuatro."]),
    conv("gp-call", "Pedir cita con el médico por teléfono", {
      a: ["Good morning, surgery.", "Buenos días, centro de salud.", [[["appointment", "doctor", "gp"], "b", "Hi, I'd like to make an appointment, please.", "Hola, quería pedir cita."]]],
      b: ["Are you registered with us?", "¿Está dado de alta aquí?", [[["no", "new"], "c", "No, I've just moved here.", "No, me acabo de mudar."], [["yes"], "d", "Yes, I am.", "Sí."]]],
      c: ["You'll need to register first. I can send you the form.", "Primero tiene que darse de alta. Le mando el formulario.", [[["thanks", "great", "please"], "end", "Great, thank you.", "Genial, gracias."]]],
      d: ["I've got Thursday at nine.", "Tengo el jueves a las nueve.", [[["yes", "fine", "great"], "end", "Thursday at nine's great.", "El jueves a las nueve, perfecto."], [["afternoon", "later", "else"], "end", "Have you got anything in the afternoon?", "¿Tiene algo por la tarde?"]]],
    }, ["Lovely, see you then.", "Perfecto, hasta entonces."]),
  ],
};

/** Choose-your-story (#9): an audio story in chapters where what you say changes the plot. */
export const STORIES_CHOICE: { es: Branch[]; en: Branch[] } = {
  es: [
    conv("keys", "The lost keys (a story you steer)", {
      a: ["Narrador: Son las once de la noche. Llegas a casa y no encuentras las llaves. ¿Qué haces?", "Narrator: It's eleven at night. You get home and can't find your keys. What do you do?", [[["llamo", "vecino", "vecina"], "b", "Llamo a la vecina.", "I call the neighbour."], [["bar", "vuelvo"], "c", "Vuelvo al bar a buscarlas.", "I go back to the bar to look for them."]]],
      b: ["Vecina: ¿Sí? Ah, eres tú. ¿Qué te pasa?", "Neighbour: Yes? Oh, it's you. What's wrong?", [[["llaves", "perdido"], "d", "He perdido las llaves.", "I've lost my keys."]]],
      c: ["Camarero: ¡Hombre! ¿Has olvidado algo?", "Waiter: Hey! Forgotten something?", [[["llaves"], "e", "¿Has visto unas llaves?", "Have you seen some keys?"]]],
      d: ["Vecina: ¡Yo tengo una copia! Me la dio tu compañero. ¿La quieres?", "Neighbour: I've got a spare! Your flatmate gave it to me. Do you want it?", [[["sí", "por favor", "gracias"], "end", "¡Sí, por favor! Muchas gracias.", "Yes, please! Thanks so much."]]],
      e: ["Camarero: ¿Estas? Estaban debajo de la mesa.", "Waiter: These? They were under the table.", [[["sí", "gracias", "esas"], "end", "¡Sí, esas! Te invito a un café mañana.", "Yes, those! Coffee's on me tomorrow."]]],
    }, ["Narrador: Por fin en casa. Fin de la historia… esta vez.", "Narrator: Home at last. The end… this time."]),
  ],
  en: [
    conv("keys", "Las llaves perdidas (una historia que eliges tú)", {
      a: ["Narrator: It's eleven at night. You get home and your keys aren't in your pocket. What do you do?", "Narrador: Son las once. Llegas a casa y no tienes las llaves. ¿Qué haces?", [[["knock", "neighbour", "next door"], "b", "I knock on my neighbour's door.", "Llamo a la puerta del vecino."], [["pub", "back", "go back"], "c", "I go back to the pub.", "Vuelvo al pub."]]],
      b: ["Neighbour: Oh, hi! Everything alright?", "Vecino: ¡Hola! ¿Todo bien?", [[["keys", "lost", "locked"], "d", "I've locked myself out.", "Me he quedado fuera."]]],
      c: ["Bar staff: Back again? Forget something?", "Camarera: ¿Otra vez por aquí? ¿Olvidaste algo?", [[["keys"], "e", "Have you seen some keys?", "¿Has visto unas llaves?"]]],
      d: ["Neighbour: I've got a spare! Your flatmate left it with me. Want it?", "Vecino: ¡Tengo una copia! Me la dejó tu compañero. ¿La quieres?", [[["yes", "please", "thanks"], "end", "Yes, please, you're a lifesaver!", "¡Sí, por favor, me salvas la vida!"]]],
      e: ["Bar staff: These? They were under your table.", "Camarera: ¿Estas? Estaban bajo tu mesa.", [[["yes", "thanks", "those"], "end", "Yes, those! Thank you so much.", "¡Sí, esas! Muchísimas gracias."]]],
    }, ["Narrator: Home at last. The end… this time.", "Narrador: Por fin en casa. Fin… por esta vez."]),
  ],
};
