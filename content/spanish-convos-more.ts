/**
 * Six more conversations (27 Dec, growth #9: the Spanish course passes the English course's module count). Real-life
 * scenes in the usual shape; some turns accept two or three ways to answer, so you learn to steer.
 */
import type { EsLesson, EsSegment } from "@/lib/spanish";

const g = (id: string, text: string): EsSegment => ({ id, kind: "say", lang: "en", text });
const es = (id: string, text: string): EsSegment => ({ id, kind: "say", lang: "es", text });
const p = (id: string, cue: string, answers: string[], tip?: string): EsSegment => ({ id, kind: "prompt", cue, answers, think: 5, ...(tip ? { tip } : {}) });
const C = (n: number, title: string, goal: string, segments: EsSegment[]): EsLesson => ({ id: `esx${n}`, module: 0, title, goal, minutes: 9, tags: ["conversation"], segments });

export const ES_CONVOS_MORE: EsLesson[] = [
  C(1, "At the market", "Buy fruit and cheese by weight, ask what's good today and pay.", [
    g("s01", "A Saturday market in Madrid. Everyone asks who's last in the queue: ¿quién es el último?"),
    p("p01", "Who's last?", ["¿Quién es el último?", "¿Quién es la última?"], "Then you go after that person."),
    es("s02", "Hola, guapa. ¿Qué te pongo?"),
    p("p02", "A kilo of tomatoes, please.", ["Un kilo de tomates, por favor"]),
    p("p03", "What's good today?", ["¿Qué está bueno hoy?", "¿Qué me recomienda hoy?"]),
    es("s03", "Las fresas están buenísimas. ¿Te pongo medio kilo?"),
    p("p04", "Yes, half a kilo of strawberries.", ["Sí, medio kilo de fresas", "Vale, medio kilo"]),
    p("p05", "And two hundred grams of cheese.", ["Y doscientos gramos de queso"]),
    p("p06", "That's all, thanks. How much is it?", ["Nada más, gracias. ¿Cuánto es?", "Ya está, gracias. ¿Cuánto es?"]),
    es("s04", "Son ocho cincuenta."),
    p("p07", "Here you go. Keep the change.", ["Aquí tiene. Quédese con el cambio", "Tome. Quédese con el cambio"]),
  ]),
  C(2, "At the hairdresser's", "Book a cut, say what you want and how short, and say it's perfect.", [
    g("s01", "You need a haircut. First, call to book."),
    p("p01", "Hello, I'd like to book a haircut.", ["Hola, quería pedir cita para cortarme el pelo", "Hola, quería cita para cortar el pelo"]),
    p("p02", "Do you have anything on Saturday morning?", ["¿Tenéis algo el sábado por la mañana?", "¿Hay algo el sábado por la mañana?"]),
    g("s02", "Saturday, in the chair."),
    es("s03", "Bueno, ¿qué nos hacemos hoy?"),
    p("p03", "Just a trim, please.", ["Solo cortar las puntas, por favor", "Solo las puntas, por favor"], "Las puntas: the ends."),
    p("p04", "Not too short.", ["No muy corto", "Que no quede muy corto"]),
    p("p05", "A bit shorter at the sides.", ["Un poco más corto por los lados"]),
    es("s04", "¿Así está bien?"),
    p("p06", "Perfect, I love it.", ["Perfecto, me encanta", "Perfecto, me gusta mucho"]),
    p("p07", "How much do I owe you?", ["¿Cuánto le debo?", "¿Cuánto te debo?"]),
  ]),
  C(3, "Meeting people at a party", "Introduce yourself, ask how people know the host and keep the chat going.", [
    g("s01", "A birthday party where you only know the host. Introduce yourself."),
    p("p01", "Hi, I'm Sam, a friend of Lucía's.", ["Hola, soy Sam, un amigo de Lucía", "Hola, soy Sam, una amiga de Lucía", "Hola, soy Sam, amigo de Lucía"]),
    p("p02", "How do you know her?", ["¿Y tú de qué la conoces?", "¿De qué conoces a Lucía?"], "¿De qué la conoces?: how do you know her?"),
    es("s02", "Trabajamos juntas. ¿Y tú de dónde eres?"),
    p("p03", "I'm from England, but I've lived here for a year.", ["Soy de Inglaterra, pero llevo un año viviendo aquí", "Soy inglés, pero vivo aquí desde hace un año", "Soy inglesa, pero vivo aquí desde hace un año"]),
    es("s03", "¡Qué bien hablas español!"),
    p("p04", "Thanks, I'm learning little by little.", ["Gracias, estoy aprendiendo poco a poco", "Gracias, voy aprendiendo poco a poco"]),
    p("p05", "And what do you do?", ["¿Y tú a qué te dedicas?", "¿Y tú en qué trabajas?"], "¿A qué te dedicas?: what do you do for a living?"),
    p("p06", "Shall we get a drink?", ["¿Vamos a por algo de beber?", "¿Tomamos algo?"]),
    p("p07", "It was great to meet you.", ["Encantado de conocerte", "Encantada de conocerte", "Ha sido un placer conocerte"]),
  ]),
  C(4, "Booking a table by phone", "Book for a time and a number of people, ask about a terrace and spell your name.", [
    g("s01", "You're calling a restaurant to book for Friday."),
    es("s02", "Restaurante La Encina, ¿dígame?"),
    p("p01", "Hello, I'd like to book a table for Friday.", ["Hola, quería reservar una mesa para el viernes"]),
    es("s03", "¿Para cuántas personas y a qué hora?"),
    p("p02", "For four people, at nine.", ["Para cuatro personas, a las nueve"]),
    p("p03", "Could we sit on the terrace?", ["¿Podría ser en la terraza?", "¿Puede ser en la terraza?"]),
    es("s04", "Sí, sin problema. ¿A nombre de quién?"),
    p("p04", "In the name of Sam Taylor.", ["A nombre de Sam Taylor"]),
    p("p05", "I'll spell it: T, A, Y, L, O, R.", ["Se lo deletreo: te, a, i griega, ele, o, erre", "Te, a, i griega, ele, o, erre"], "Y is i griega; R is erre."),
    p("p06", "Perfect, thank you. See you on Friday.", ["Perfecto, gracias. Hasta el viernes"]),
  ]),
  C(5, "Opening a bank account", "Say what you need, ask about fees and the card, and check what to bring.", [
    g("s01", "You've got a job in Spain and need a bank account."),
    es("s02", "Buenos días. ¿En qué puedo ayudarle?"),
    p("p01", "I'd like to open an account.", ["Quería abrir una cuenta", "Me gustaría abrir una cuenta"]),
    p("p02", "Does it have any fees?", ["¿Tiene comisiones?", "¿Hay alguna comisión?"], "Comisiones: bank fees."),
    es("s03", "Si domicilia la nómina, no tiene comisiones."),
    p("p03", "Sorry, what does 'domiciliar la nómina' mean?", ["Perdone, ¿qué significa domiciliar la nómina?", "Perdone, ¿qué quiere decir domiciliar la nómina?"], "Asking what a word means is always fine."),
    es("s04", "Que le paguen el sueldo en esta cuenta."),
    p("p04", "Ah, okay. And when will I get the card?", ["Ah, vale. ¿Y cuándo me llega la tarjeta?", "Vale. ¿Y cuándo tendré la tarjeta?"]),
    p("p05", "What do I need to bring?", ["¿Qué tengo que traer?", "¿Qué documentos necesito?"]),
    p("p06", "Thank you, I'll come back tomorrow with everything.", ["Gracias, vuelvo mañana con todo"]),
  ]),
  C(6, "A day trip", "Buy return tickets, ask what to see, and get back in time.", [
    g("s01", "A day trip from Madrid to Toledo. First, the ticket."),
    p("p01", "A return ticket to Toledo, please.", ["Un billete de ida y vuelta a Toledo, por favor", "Ida y vuelta a Toledo, por favor"]),
    p("p02", "What time is the last train back?", ["¿A qué hora sale el último tren de vuelta?", "¿A qué hora es el último tren de vuelta?"]),
    g("s02", "In Toledo, at the tourist office."),
    p("p03", "What do you recommend seeing in one day?", ["¿Qué me recomienda ver en un día?", "¿Qué recomienda ver en un día?"]),
    es("s03", "La catedral, el casco antiguo y, si tiene tiempo, el mirador."),
    p("p04", "Is it far to walk?", ["¿Está lejos para ir andando?", "¿Se puede ir andando?"]),
    p("p05", "Where can we eat something typical?", ["¿Dónde podemos comer algo típico?"]),
    g("s04", "End of the day: you're short of time."),
    p("p06", "Excuse me, which is the quickest way to the station?", ["Perdone, ¿cuál es el camino más rápido a la estación?", "Perdone, ¿por dónde se va más rápido a la estación?"]),
    p("p07", "We made it just in time!", ["¡Hemos llegado justo a tiempo!", "¡Llegamos justo a tiempo!"]),
  ]),
];
