/**
 * Life packs (1 Jan, the seventh set #11–17): the Medellín pattern for other places and situations. Every card ends
 * in speech: hear it, say it, hear it fast, say the problem line. Well-known facts only; no prices, times or
 * distances; no league or club names; invented names. London packs are for the English course (Spanish screens),
 * the rest for the Spanish course (English screens).
 */
import type { Card, Group } from "@/content/medellin";

type Pair = [string, string];
const c = (id: string, title: string, hear: Pair, say: Pair, fast: Pair, problem: Pair, note?: string): Card => ({ id, title, hear, say, fast, problem, note });
export type Section = { id: string; title: string; cards?: Card[]; groups?: Group[] };
export type LifePack = { id: string; course: "en" | "es"; flag: string; title: string; intro: string; note: string; sections: Section[] };

export const LIFE_PACKS: LifePack[] = [
  {
    id: "london",
    course: "en",
    flag: "🇬🇧",
    title: "Vivir en Londres",
    intro: "El inglés que de verdad necesitas en Londres: el transporte, el médico, el piso, la tienda y el pub. Cada tarjeta termina contigo diciéndolo en voz alta.",
    note: "Piloto. Sin precios ni horarios: cambian, así que pregunta. Para urgencias, el 999; para algo que no es urgente, el NHS 111.",
    sections: [
      {
        id: "transport",
        title: "Metro y autobús",
        cards: [
          c("tap", "Pagar con tarjeta", ["You tap in and out on the Tube, and just tap in on the bus.", "En el metro se pasa la tarjeta al entrar y al salir; en el bus, solo al entrar."], ["Does this go to King's Cross?", "¿Este va a King's Cross?"], ["Mind the gap between the train and the platform.", "Cuidado con el hueco entre el tren y el andén."], ["Sorry, my card's not working.", "Perdona, mi tarjeta no funciona."]),
          c("bus", "El autobús", ["Buses stop when you ring the bell.", "Los buses paran si tocas el timbre."], ["Is this the stop for the hospital?", "¿Es esta la parada del hospital?"], ["This bus terminates here. All change, please.", "Este bus termina aquí. Bajen todos, por favor."], ["Could you tell me when we get there?", "¿Me avisa cuando lleguemos?"]),
        ],
        groups: [{ title: "Direcciones", lines: [["Is it far?", "¿Está lejos?"], ["Can I walk it?", "¿Se puede ir andando?"], ["Which way is the station?", "¿Por dónde se va a la estación?"]], fast: [["Just keep going, it's on your left.", "Sigue recto, está a tu izquierda."], ["It's about five minutes that way.", "Está a unos cinco minutos por ahí."]] }],
      },
      {
        id: "gp",
        title: "El médico (GP)",
        cards: [
          c("register", "Darse de alta", ["You register with a GP near where you live.", "Te das de alta con un médico de cabecera cerca de casa."], ["I'd like to register with the practice.", "Quiero darme de alta en el centro."], ["Can I take your postcode?", "¿Me da su código postal?"], ["Sorry, could you say that more slowly?", "Perdona, ¿puede decirlo más despacio?"]),
          c("appt", "Pedir cita", ["Most surgeries ask you to ring in the morning.", "Muchos centros piden que llames por la mañana."], ["I'd like to make an appointment, please.", "Quiero pedir cita, por favor."], ["The next one's on Thursday, is that alright?", "La próxima es el jueves, ¿le va bien?"], ["Is there anything sooner?", "¿Hay algo antes?"]),
        ],
      },
      {
        id: "flat",
        title: "El piso",
        cards: [
          c("viewing", "Ver un piso", ["Before renting, you go to a viewing.", "Antes de alquilar, vas a verlo."], ["Are bills included?", "¿Incluye las facturas?"], ["The landlord needs a deposit and references.", "El casero pide fianza y referencias."], ["Can I think about it and let you know?", "¿Puedo pensarlo y te digo?"]),
          c("fix", "Algo se rompe", ["You report repairs to the landlord or the agent.", "Las averías se avisan al casero o a la agencia."], ["The boiler isn't working.", "La caldera no funciona."], ["I'll get someone round on Monday.", "Mandaré a alguien el lunes."], ["Is there any way it could be sooner?", "¿Podría ser antes?"]),
        ],
      },
      {
        id: "shop",
        title: "La tienda y el pub",
        cards: [
          c("cornershop", "La tienda de la esquina", ["Corner shops sell a bit of everything.", "Las tiendas de la esquina venden un poco de todo."], ["Have you got any milk?", "¿Tiene leche?"], ["It's in the fridge at the back.", "Está en la nevera del fondo."], ["Can I pay by card?", "¿Puedo pagar con tarjeta?"]),
          c("pub", "El pub", ["In a pub, you order and pay at the bar.", "En un pub, se pide y se paga en la barra."], ["Could I have a lemonade, please?", "¿Me pone una limonada, por favor?"], ["Are you eating with us today?", "¿Va a comer hoy?"], ["Sorry, I think there's a mistake on the bill.", "Perdone, creo que hay un error en la cuenta."]),
        ],
      },
      {
        id: "speech",
        title: "El inglés de Londres, a velocidad real",
        groups: [{ title: "Lo que oirás", lines: [["You alright?", "¿Qué tal? (saludo)"], ["Cheers, mate.", "Gracias, tío."], ["No worries.", "No pasa nada."], ["Innit?", "¿Verdad? (muy informal)"]], fast: [["Wanna grab a coffee?", "¿Nos tomamos un café?"], ["I'm gonna head off.", "Me voy ya."], ["D'you know what I mean?", "¿Sabes lo que quiero decir?"], ["It's not bad, to be fair.", "No está mal, la verdad."]] }],
      },
    ],
  },
  {
    id: "madrid",
    course: "es",
    flag: "🇪🇸",
    title: "Madrid Life Pack",
    intro: "The Spanish you need in Madrid: the bar, the menú del día, the metro and the town hall. Every card ends with you saying it out loud.",
    note: "Pilot. No prices or times: they change, so ask.",
    sections: [
      {
        id: "bar",
        title: "The bar and tapas",
        cards: [
          c("cana", "A caña", ["Una caña es una cerveza pequeña de barril.", "A caña is a small draught beer."], ["Una caña y una de bravas, por favor.", "A caña and a portion of bravas, please."], ["¿Algo más? ¿Os pongo algo de picar?", "Anything else? Something to nibble?"], ["¿Esto qué es?", "What's this?"]),
          c("tapa", "Tapas", ["En muchos bares te ponen una tapa con la bebida.", "In many bars you get a tapa with your drink."], ["¿Qué tapas tenéis?", "What tapas have you got?"], ["Tenemos croquetas, tortilla y boquerones.", "We've got croquetas, tortilla and anchovies."], ["Sin gluten, ¿tenéis algo?", "Have you got anything gluten-free?"]),
        ],
      },
      {
        id: "menu",
        title: "El menú del día",
        cards: [
          c("menu", "Menú del día", ["El menú del día trae primero, segundo, postre y bebida.", "The menú del día has a starter, a main, dessert and a drink."], ["¿Tienen menú del día?", "Do you have a set lunch?"], ["De primero hay lentejas o ensalada.", "For the first course there's lentils or salad."], ["¿Me lo cambia por otra cosa?", "Could you swap it for something else?"]),
        ],
      },
      {
        id: "metro",
        title: "Metro and streets",
        groups: [{ title: "Metro", lines: [["¿Qué línea va a Sol?", "Which line goes to Sol?"], ["¿Dónde hago transbordo?", "Where do I change?"], ["¿Esta es la salida a la calle Mayor?", "Is this the exit for Calle Mayor?"]], fast: [["Próxima estación: Sol. Correspondencia con línea dos.", "Next station: Sol. Change for line two."], ["Cambia en Ópera y coge la línea cinco.", "Change at Ópera and take line five."]] }],
      },
      {
        id: "papers",
        title: "The town hall (empadronamiento)",
        cards: [c("padron", "Registering your address", ["Para muchos trámites te piden el empadronamiento.", "For lots of paperwork you're asked for your registration at the town hall."], ["Quería pedir cita para empadronarme.", "I'd like an appointment to register my address."], ["Traiga el pasaporte y el contrato de alquiler.", "Bring your passport and rental contract."], ["¿Me lo puede apuntar, por favor?", "Could you write it down for me, please?"], "Requirements change: check with your town hall.")],
      },
    ],
  },
  {
    id: "barcelona",
    course: "es",
    flag: "🇪🇸",
    title: "Barcelona Life Pack",
    intro: "Spanish for Barcelona, where you'll also see and hear Catalan. Most people speak both; a few Catalan words go a long way.",
    note: "Pilot. Signs are often in Catalan first. Your course stays Spanish; the Catalan here is for recognising, with a few courtesy words.",
    sections: [
      {
        id: "catalan",
        title: "Catalan you'll see and hear",
        groups: [{ title: "Courtesy words (Catalan)", lines: [["Bon dia.", "Good morning."], ["Gràcies.", "Thank you."], ["Si us plau.", "Please."], ["Adéu.", "Bye."]], fast: [["Sortida.", "Exit (sign)."], ["Obert / Tancat.", "Open / Closed (sign)."], ["Carrer.", "Street."]] }],
      },
      {
        id: "around",
        title: "Getting around",
        cards: [
          c("beach", "To the beach", ["La playa está cerca del centro.", "The beach is near the centre."], ["¿Cómo llego a la playa?", "How do I get to the beach?"], ["Coge el metro hasta Barceloneta.", "Take the metro to Barceloneta."], ["¿Me lo repite, por favor?", "Could you say that again, please?"]),
          c("market", "The market", ["En los mercados hay fruta, pescado y tapas.", "The markets have fruit, fish and tapas."], ["¿Me pone medio kilo de fresas?", "Could I have half a kilo of strawberries?"], ["¿Algo más, guapa?", "Anything else, love?"], ["No, nada más, gracias.", "No, that's all, thanks."]),
        ],
      },
    ],
  },
  {
    id: "interview-en",
    course: "en",
    flag: "💼",
    title: "Entrevista de trabajo en el Reino Unido",
    intro: "Las preguntas que te harán y cómo contestar con frases cortas y seguras. Cada tarjeta termina contigo hablando.",
    note: "Piloto. Cada empresa es distinta; esto te da las frases, no un guion fijo.",
    sections: [
      {
        id: "questions",
        title: "Las preguntas de siempre",
        cards: [
          c("about", "«Tell me about yourself»", ["They usually start by asking about you.", "Suelen empezar preguntando por ti."], ["I've worked in hospitality for three years.", "He trabajado en hostelería tres años."], ["So, tell me a bit about yourself.", "Bueno, háblame un poco de ti."], ["Sorry, could you repeat the question?", "Perdone, ¿puede repetir la pregunta?"]),
          c("why", "«Why this job?»", ["They want to hear why you chose them.", "Quieren oír por qué los elegiste."], ["I'd like to work somewhere I can learn and grow.", "Me gustaría trabajar donde pueda aprender y crecer."], ["What drew you to this role?", "¿Qué te atrajo de este puesto?"], ["Let me think for a second.", "Déjeme pensar un segundo."]),
          c("strength", "Puntos fuertes", ["Give one strength and an example.", "Da un punto fuerte y un ejemplo."], ["I'm reliable: I've never missed a shift.", "Soy fiable: nunca he faltado a un turno."], ["And what would you say is your biggest strength?", "¿Y cuál diría que es su mayor punto fuerte?"], ["Can I give you an example?", "¿Le pongo un ejemplo?"]),
          c("questions-back", "«Any questions for us?»", ["Always have one question ready.", "Ten siempre una pregunta preparada."], ["What would a typical day look like?", "¿Cómo sería un día normal?"], ["Is there anything you'd like to ask us?", "¿Quiere preguntarnos algo?"], ["When will I hear back?", "¿Cuándo sabré algo?"]),
        ],
      },
    ],
  },
  {
    id: "interview-es",
    course: "es",
    flag: "💼",
    title: "Job interview in Spain",
    intro: "The questions you'll be asked in a Spanish interview, and short, confident answers. Every card ends in speech.",
    note: "Pilot. Every company is different: these are the phrases, not a fixed script.",
    sections: [
      {
        id: "questions",
        title: "The usual questions",
        cards: [
          c("about", "«Háblame de ti»", ["Suelen empezar con una pregunta sobre ti.", "They usually start with a question about you."], ["Llevo tres años trabajando en atención al cliente.", "I've been working in customer service for three years."], ["Bueno, cuéntame un poco sobre ti.", "So, tell me a bit about yourself."], ["Perdona, ¿me repites la pregunta?", "Sorry, could you repeat the question?"]),
          c("why", "«¿Por qué este puesto?»", ["Quieren saber por qué los has elegido.", "They want to know why you chose them."], ["Me interesa porque puedo aprender mucho aquí.", "I'm interested because I can learn a lot here."], ["¿Qué te llamó la atención de la oferta?", "What caught your eye in the job advert?"], ["Déjame pensarlo un momento.", "Let me think about it for a moment."]),
          c("when", "Disponibilidad", ["Te preguntarán cuándo puedes empezar.", "They'll ask when you can start."], ["Puedo empezar el mes que viene.", "I can start next month."], ["¿Cuál es tu disponibilidad horaria?", "What hours are you available?"], ["¿El horario es de mañana o de tarde?", "Are the hours mornings or afternoons?"]),
        ],
      },
    ],
  },
  {
    id: "football-es",
    course: "es",
    flag: "⚽",
    title: "Football chat in Spanish",
    intro: "Fan talk for the bar, the office and the family: the match, the goal, the result. No club names needed.",
    note: "Pilot. Works whoever you support.",
    sections: [{ id: "match", title: "The match", groups: [{ title: "Say it", lines: [["¿Viste el partido?", "Did you see the match?"], ["¡Qué golazo!", "What a goal!"], ["¿De qué equipo eres?", "Who do you support?"], ["Íbamos ganando y al final empatamos.", "We were winning and in the end we drew."]], fast: [["¡Fuera de juego, hombre, fuera de juego!", "Offside, come on, offside!"], ["Perdimos dos a uno en el último minuto.", "We lost two-one in the last minute."]] }] }],
  },
  {
    id: "football-en",
    course: "en",
    flag: "⚽",
    title: "Hablar de fútbol en inglés",
    intro: "Para el pub, la oficina o la familia: el partido, el gol, el resultado. Sin nombres de clubes.",
    note: "Piloto. Vale seas de quien seas.",
    sections: [{ id: "match", title: "El partido", groups: [{ title: "Dilo", lines: [["Did you see the match?", "¿Viste el partido?"], ["What a goal!", "¡Qué golazo!"], ["Who do you support?", "¿De qué equipo eres?"], ["It finished two-nil.", "Acabó dos a cero."]], fast: [["We were robbed, that was never a penalty!", "¡Nos robaron, eso no era penalti!"], ["They scored right at the death.", "Marcaron en el último segundo."]] }] }],
  },
  {
    id: "seasons-es",
    course: "es",
    flag: "🎄",
    title: "Christmas and Reyes in Spain",
    intro: "Nochebuena, Nochevieja and the Three Kings: what people say, and what to say back.",
    note: "Pilot. Customs vary by family and region.",
    sections: [
      {
        id: "xmas",
        title: "The season",
        cards: [
          c("nochevieja", "Nochevieja", ["En Nochevieja se toman doce uvas a medianoche.", "On New Year's Eve people eat twelve grapes at midnight."], ["¡Feliz Año Nuevo!", "Happy New Year!"], ["¡Que te vaya muy bien este año!", "Have a great year!"], ["¿Cómo se comen las uvas?", "How do you eat the grapes?"]),
          c("reyes", "Reyes", ["El seis de enero llegan los Reyes Magos con regalos.", "On the sixth of January the Three Kings bring presents."], ["¿Qué te han traído los Reyes?", "What did the Kings bring you?"], ["¿Has probado el roscón?", "Have you tried the roscón?"], ["¿Qué es la sorpresa del roscón?", "What's the surprise in the roscón?"]),
        ],
      },
    ],
  },
  {
    id: "seasons-en",
    course: "en",
    flag: "🎆",
    title: "Fiestas en Londres",
    intro: "Bonfire Night, los bank holidays y la Navidad británica: lo que se dice y qué contestar.",
    note: "Piloto. Las costumbres cambian según la familia.",
    sections: [
      {
        id: "year",
        title: "El año",
        cards: [
          c("bonfire", "Bonfire Night", ["On the fifth of November there are fireworks everywhere.", "El cinco de noviembre hay fuegos artificiales por todas partes."], ["Are you going to see the fireworks?", "¿Vas a ver los fuegos?"], ["Wrap up warm, it's freezing out there!", "¡Abrígate, hace un frío que pela!"], ["Where's the best place to watch?", "¿Dónde se ven mejor?"]),
          c("bank", "Bank holiday", ["On a bank holiday Monday most people are off work.", "El lunes festivo casi todos libran."], ["Are you doing anything for the bank holiday?", "¿Haces algo el puente?"], ["Shops might have different hours today.", "Hoy las tiendas pueden tener otro horario."], ["Is it open today?", "¿Hoy abre?"]),
          c("xmas", "Christmas", ["Christmas crackers are pulled at dinner.", "En la cena se abren los «crackers» de Navidad."], ["Merry Christmas!", "¡Feliz Navidad!"], ["Have you done all your Christmas shopping?", "¿Ya has hecho todas las compras de Navidad?"], ["What do you usually do on Boxing Day?", "¿Qué se hace normalmente el 26?"]),
        ],
      },
    ],
  },
];
