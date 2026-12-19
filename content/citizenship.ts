/**
 * Living there for good (19 Dec): practice for the tests people take to settle or become citizens.
 *  - English course (Spanish speakers moving to the UK): Life in the UK practice questions + B1 speaking practice.
 *  - Spanish course (English speakers moving to Spain): CCSE practice questions + DELE A2-style speaking practice.
 * Every question is our own, written from facts in the official study material; none is copied from an official
 * bank. Formats checked on 19 Dec 2026 against GOV.UK and the Instituto Cervantes (sources below). Free, no account,
 * nothing sent anywhere. Practice only: not a prediction of a result, and not legal advice.
 */

export type Q = {
  /** The question, in the test's language. */
  q: string;
  /** The question in the learner's own language (tap to see). */
  qx: string;
  o: string[];
  /** Index of the right option. */
  a: number;
  /** Why, in the learner's own language. */
  why: string;
  topic: string;
};

export type Facts = { name: string; lines: string[]; sources: { label: string; href: string }[]; checked: string };

const TF_EN = ["True", "False"];
const TF_ES = ["Verdadero", "Falso"];

/** Life in the UK: in English; the learner's language (Spanish) for the help. 4 options or true/false, as in the test. */
export const UK_QUIZ: Q[] = [
  { topic: "Valores", q: "Which of these is a fundamental principle of British life?", qx: "¿Cuál de estos es un principio fundamental de la vida británica?", o: ["Democracy", "A compulsory state religion", "Rule by the army", "Votes only for landowners"], a: 0, why: "Los principios que destaca el manual: democracia, imperio de la ley, libertad individual, tolerancia y participación en la comunidad." },
  { topic: "Valores", q: "Is the following statement true or false? 'Everyone in the UK must follow the law.'", qx: "¿Verdadero o falso? «En el Reino Unido todo el mundo tiene que cumplir la ley.»", o: TF_EN, a: 0, why: "Verdadero: el imperio de la ley vale para todos, también para el Gobierno." },
  { topic: "Tradiciones", q: "When is St George's Day, the day of the patron saint of England?", qx: "¿Cuándo es San Jorge, el patrón de Inglaterra?", o: ["1 March", "17 March", "23 April", "30 November"], a: 2, why: "23 de abril. San David (Gales) es el 1 de marzo, San Patricio (Irlanda del Norte) el 17 de marzo y San Andrés (Escocia) el 30 de noviembre." },
  { topic: "Tradiciones", q: "Which country's patron saint is St Andrew?", qx: "¿De qué país es patrón San Andrés?", o: ["England", "Scotland", "Wales", "Northern Ireland"], a: 1, why: "Escocia. Su día es el 30 de noviembre." },
  { topic: "Tradiciones", q: "When is St David's Day, the day of the patron saint of Wales?", qx: "¿Cuándo es San David, el patrón de Gales?", o: ["1 March", "23 April", "5 November", "30 November"], a: 0, why: "El 1 de marzo." },
  { topic: "Tradiciones", q: "When is St Patrick's Day?", qx: "¿Cuándo es San Patricio?", o: ["1 March", "17 March", "23 April", "11 November"], a: 1, why: "El 17 de marzo. Es el patrón de Irlanda del Norte (y de Irlanda)." },
  { topic: "Tradiciones", q: "On which date is Bonfire Night?", qx: "¿Qué día es la Noche de las Hogueras (Bonfire Night)?", o: ["31 October", "5 November", "11 November", "26 December"], a: 1, why: "El 5 de noviembre: recuerda el fallido complot de la pólvora de 1605." },
  { topic: "Tradiciones", q: "Which flower do people wear to remember those who died in wars?", qx: "¿Qué flor se lleva para recordar a los que murieron en las guerras?", o: ["A rose", "A daffodil", "A poppy", "A thistle"], a: 2, why: "La amapola (poppy), en torno al Día del Recuerdo, el 11 de noviembre." },
  { topic: "Tradiciones", q: "On which date is Remembrance Day?", qx: "¿Qué día es el Día del Recuerdo?", o: ["11 November", "5 November", "25 December", "1 January"], a: 0, why: "El 11 de noviembre, el día en que terminó la Primera Guerra Mundial en 1918." },
  { topic: "Tradiciones", q: "What is the day after Christmas Day called?", qx: "¿Cómo se llama el día después de Navidad?", o: ["Good Friday", "Boxing Day", "Easter Monday", "Hogmanay"], a: 1, why: "Boxing Day, el 26 de diciembre. Es festivo." },
  { topic: "Historia", q: "In which year was the Battle of Hastings?", qx: "¿En qué año fue la batalla de Hastings?", o: ["1066", "1215", "1588", "1666"], a: 0, why: "1066: Guillermo de Normandía (el Conquistador) venció al rey Haroldo." },
  { topic: "Historia", q: "In which year was Magna Carta agreed?", qx: "¿En qué año se firmó la Carta Magna?", o: ["1066", "1215", "1415", "1688"], a: 1, why: "1215: limitó el poder del rey, que también tenía que cumplir la ley." },
  { topic: "Historia", q: "What did the Habeas Corpus Act of 1679 protect?", qx: "¿Qué protegía la ley de Habeas Corpus de 1679?", o: ["Free schooling", "The right not to be held in prison unlawfully", "Votes for women", "Freedom of the press"], a: 1, why: "Nadie puede estar detenido sin que un tribunal decida si la detención es legal." },
  { topic: "Historia", q: "In which year was the Great Fire of London?", qx: "¿En qué año fue el Gran Incendio de Londres?", o: ["1588", "1605", "1666", "1707"], a: 2, why: "1666. Después se reconstruyó gran parte de la ciudad, como la catedral de San Pablo." },
  { topic: "Historia", q: "Who built Hadrian's Wall?", qx: "¿Quién construyó el Muro de Adriano?", o: ["The Vikings", "The Romans", "The Normans", "The Saxons"], a: 1, why: "Los romanos, en el norte de Inglaterra." },
  { topic: "Historia", q: "In which year did women get the vote at the same age as men?", qx: "¿En qué año pudieron votar las mujeres a la misma edad que los hombres?", o: ["1918", "1928", "1945", "1969"], a: 1, why: "1928. En 1918 ya votaban algunas mujeres mayores de 30 años." },
  { topic: "Historia", q: "Who became Prime Minister in 1940 and led Britain in the Second World War?", qx: "¿Quién fue primer ministro desde 1940 y dirigió el país en la Segunda Guerra Mundial?", o: ["Winston Churchill", "Clement Attlee", "Margaret Thatcher", "Tony Blair"], a: 0, why: "Winston Churchill." },
  { topic: "Historia", q: "In which year was the National Health Service (NHS) set up?", qx: "¿En qué año se creó el Servicio Nacional de Salud (NHS)?", o: ["1918", "1948", "1966", "1997"], a: 1, why: "1948, después de la Segunda Guerra Mundial." },
  { topic: "Cultura", q: "Who wrote 'Romeo and Juliet'?", qx: "¿Quién escribió «Romeo y Julieta»?", o: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Robert Burns"], a: 1, why: "William Shakespeare." },
  { topic: "Cultura", q: "Which sport is the Wimbledon Championships famous for?", qx: "¿De qué deporte es famoso el torneo de Wimbledon?", o: ["Golf", "Cricket", "Tennis", "Rugby"], a: 2, why: "Tenis." },
  { topic: "Cultura", q: "What is 'Big Ben'?", qx: "¿Qué es «Big Ben»?", o: ["A bridge in London", "The great bell of the clock at the Houses of Parliament", "A royal palace", "A football stadium"], a: 1, why: "Es el nombre de la gran campana del reloj del Parlamento, aunque mucha gente lo usa para la torre." },
  { topic: "Gobierno y ley", q: "Who is the head of state of the United Kingdom?", qx: "¿Quién es el jefe del Estado del Reino Unido?", o: ["The Prime Minister", "The monarch", "The Speaker", "The Lord Chancellor"], a: 1, why: "El monarca. El primer ministro dirige el Gobierno." },
  { topic: "Gobierno y ley", q: "How many Members of Parliament (MPs) sit in the House of Commons?", qx: "¿Cuántos diputados (MP) hay en la Cámara de los Comunes?", o: ["350", "500", "650", "800"], a: 2, why: "650, uno por cada circunscripción." },
  { topic: "Gobierno y ley", q: "Who keeps order during debates in the House of Commons?", qx: "¿Quién mantiene el orden en los debates de la Cámara de los Comunes?", o: ["The Prime Minister", "The Speaker", "The monarch", "The leader of the opposition"], a: 1, why: "El Speaker, que es neutral." },
  { topic: "Gobierno y ley", q: "Where is the Prime Minister's official home?", qx: "¿Cuál es la residencia oficial del primer ministro?", o: ["Buckingham Palace", "10 Downing Street", "Windsor Castle", "Chequers"], a: 1, why: "10 Downing Street, en Londres." },
  { topic: "Gobierno y ley", q: "Is the following statement true or false? 'The Prime Minister is elected directly by all voters.'", qx: "¿Verdadero o falso? «Todos los votantes eligen directamente al primer ministro.»", o: TF_EN, a: 1, why: "Falso: se vota a un diputado (MP); suele ser primer ministro quien dirige el partido con más diputados." },
  { topic: "Gobierno y ley", q: "Is the following statement true or false? 'A general election must be held at least every five years.'", qx: "¿Verdadero o falso? «Tiene que haber elecciones generales al menos cada cinco años.»", o: TF_EN, a: 0, why: "Verdadero." },
  { topic: "Gobierno y ley", q: "Where does the Scottish Parliament sit?", qx: "¿Dónde está el Parlamento escocés?", o: ["Glasgow", "Edinburgh", "Aberdeen", "London"], a: 1, why: "En Edimburgo (Holyrood)." },
  { topic: "Gobierno y ley", q: "What is the capital city of Wales?", qx: "¿Cuál es la capital de Gales?", o: ["Swansea", "Cardiff", "Newport", "Bangor"], a: 1, why: "Cardiff, donde se reúne el Parlamento galés (Senedd)." },
  { topic: "Gobierno y ley", q: "Where does the Northern Ireland Assembly sit?", qx: "¿Dónde se reúne la Asamblea de Irlanda del Norte?", o: ["Belfast", "Derry/Londonderry", "Dublin", "Armagh"], a: 0, why: "En Belfast (Stormont)." },
  { topic: "Gobierno y ley", q: "How many people sit on a jury in England and Wales?", qx: "¿Cuántas personas forman un jurado en Inglaterra y Gales?", o: ["6", "10", "12", "15"], a: 2, why: "12. En Escocia son 15." },
  { topic: "Gobierno y ley", q: "Which court deals with most minor criminal cases in England and Wales?", qx: "¿Qué tribunal ve la mayoría de los delitos menores en Inglaterra y Gales?", o: ["The Supreme Court", "A magistrates' court", "The Court of Appeal", "A county court"], a: 1, why: "Un magistrates' court (tribunal de magistrados)." },
  { topic: "Gobierno y ley", q: "Which country's cross is NOT on the Union Flag?", qx: "¿La cruz de qué país NO está en la bandera de la Unión?", o: ["England", "Scotland", "Wales", "Ireland (St Patrick)"], a: 2, why: "Gales: la bandera une las cruces de San Jorge, San Andrés y San Patricio." },
  { topic: "Vida diaria", q: "Is the following statement true or false? 'The UK is a member of the Commonwealth.'", qx: "¿Verdadero o falso? «El Reino Unido es miembro de la Commonwealth.»", o: TF_EN, a: 0, why: "Verdadero." },
];

/** CCSE (Spain): in Spanish; the learner's language (English) for the help. 3 options or true/false, as in the test. */
export const ES_QUIZ: Q[] = [
  { topic: "Government", q: "¿De qué año es la Constitución española?", qx: "What year is the Spanish Constitution from?", o: ["1975", "1978", "1986"], a: 1, why: "1978. It was approved in a referendum on 6 December 1978." },
  { topic: "Government", q: "¿Cuántos artículos tiene la Constitución española?", qx: "How many articles does the Spanish Constitution have?", o: ["99", "169", "250"], a: 1, why: "169." },
  { topic: "Government", q: "¿Qué día se celebra el Día de la Constitución?", qx: "When is Constitution Day?", o: ["El 12 de octubre", "El 6 de diciembre", "El 1 de mayo"], a: 1, why: "6 December." },
  { topic: "Government", q: "La forma política del Estado español es…", qx: "The political form of the Spanish State is…", o: ["la república federal.", "la monarquía parlamentaria.", "la monarquía absoluta."], a: 1, why: "A parliamentary monarchy (article 1 of the Constitution)." },
  { topic: "Government", q: "¿Quién es el jefe del Estado en España?", qx: "Who is the head of state in Spain?", o: ["El presidente del Gobierno", "El Rey", "El presidente del Congreso"], a: 1, why: "The King. The President of the Government leads the government." },
  { topic: "Government", q: "Verdadero o falso: «El Rey es el jefe del Gobierno».", qx: "True or false: 'The King is the head of the government.'", o: TF_ES, a: 1, why: "False: the King is head of state; the President of the Government leads the government." },
  { topic: "Government", q: "Las Cortes Generales están formadas por…", qx: "The Cortes Generales (parliament) are made up of…", o: ["el Congreso de los Diputados y el Senado.", "el Gobierno y el Senado.", "el Congreso y el Tribunal Supremo."], a: 0, why: "The Congress of Deputies and the Senate." },
  { topic: "Government", q: "¿Cuántos diputados tiene el Congreso?", qx: "How many deputies sit in the Congress?", o: ["250", "350", "450"], a: 1, why: "350." },
  { topic: "Government", q: "¿Quién elige al presidente del Gobierno?", qx: "Who chooses the President of the Government?", o: ["El Rey", "El Congreso de los Diputados", "El Senado"], a: 1, why: "The Congress of Deputies votes on the candidate." },
  { topic: "Government", q: "Las elecciones generales se celebran normalmente cada…", qx: "General elections are normally held every…", o: ["cuatro años.", "cinco años.", "seis años."], a: 0, why: "Four years." },
  { topic: "Government", q: "¿Cuántas comunidades autónomas hay en España?", qx: "How many autonomous communities does Spain have?", o: ["15", "17", "19"], a: 1, why: "17, plus two autonomous cities, Ceuta and Melilla." },
  { topic: "Government", q: "¿Cuáles son las dos ciudades autónomas?", qx: "Which are the two autonomous cities?", o: ["Ceuta y Melilla", "Madrid y Barcelona", "Cádiz y Málaga"], a: 0, why: "Ceuta and Melilla." },
  { topic: "Rights", q: "¿A qué edad se es mayor de edad en España?", qx: "At what age do you become an adult in law in Spain?", o: ["A los 16 años", "A los 18 años", "A los 21 años"], a: 1, why: "18 (article 12 of the Constitution)." },
  { topic: "Rights", q: "La lengua oficial del Estado es…", qx: "The official language of the State is…", o: ["el castellano.", "el inglés.", "el latín."], a: 0, why: "Castilian Spanish (article 3)." },
  { topic: "Rights", q: "Verdadero o falso: «Algunas comunidades autónomas tienen otra lengua oficial además del castellano».", qx: "True or false: 'Some autonomous communities have another official language as well as Castilian.'", o: TF_ES, a: 0, why: "True: for example Catalan, Galician and Basque in their communities." },
  { topic: "Rights", q: "El Defensor del Pueblo…", qx: "The Ombudsman (Defensor del Pueblo)…", o: ["defiende los derechos de los ciudadanos ante la Administración.", "dirige la policía.", "elige a los jueces."], a: 0, why: "Defends people's rights in their dealings with public bodies." },
  { topic: "Daily life", q: "¿Cuál es el teléfono de emergencias en toda Europa?", qx: "What is the emergency phone number across Europe?", o: ["091", "112", "999"], a: 1, why: "112." },
  { topic: "Daily life", q: "Verdadero o falso: «En España la educación es obligatoria hasta los 16 años».", qx: "True or false: 'In Spain, school is compulsory until 16.'", o: TF_ES, a: 0, why: "True: from 6 to 16." },
  { topic: "Daily life", q: "El documento de identidad de los españoles se llama…", qx: "Spanish citizens' identity card is called…", o: ["DNI.", "NIE.", "TIE."], a: 0, why: "DNI. The NIE and TIE are for foreign residents." },
  { topic: "Daily life", q: "¿Qué moneda se usa en España?", qx: "Which currency is used in Spain?", o: ["La peseta", "El euro", "La libra"], a: 1, why: "The euro." },
  { topic: "Culture", q: "¿Cuál es la capital de España?", qx: "What is the capital of Spain?", o: ["Barcelona", "Madrid", "Sevilla"], a: 1, why: "Madrid." },
  { topic: "Culture", q: "¿Qué día es la Fiesta Nacional de España?", qx: "When is Spain's National Day?", o: ["El 12 de octubre", "El 6 de diciembre", "El 25 de julio"], a: 0, why: "12 October." },
  { topic: "Culture", q: "¿En qué año entró España en la Comunidad Europea (hoy la Unión Europea)?", qx: "When did Spain join the European Community (now the EU)?", o: ["1978", "1986", "2002"], a: 1, why: "1986." },
  { topic: "Culture", q: "¿Cuál es el río más largo de la península ibérica?", qx: "Which is the longest river in the Iberian Peninsula?", o: ["El Ebro", "El Tajo", "El Guadalquivir"], a: 1, why: "The Tajo (Tagus)." },
  { topic: "Culture", q: "¿Cuál es la montaña más alta de España?", qx: "What is Spain's highest mountain?", o: ["El Teide", "El Mulhacén", "El Aneto"], a: 0, why: "El Teide, on Tenerife (Canary Islands)." },
  { topic: "Culture", q: "Las islas Canarias están en el océano…", qx: "The Canary Islands are in the … Ocean.", o: ["Atlántico.", "Pacífico.", "Índico."], a: 0, why: "Atlantic." },
  { topic: "Culture", q: "Mallorca, Menorca e Ibiza forman parte de…", qx: "Mallorca, Menorca and Ibiza are part of…", o: ["las islas Canarias.", "las islas Baleares.", "Andalucía."], a: 1, why: "The Balearic Islands." },
  { topic: "Culture", q: "¿Quién escribió «Don Quijote de la Mancha»?", qx: "Who wrote 'Don Quixote'?", o: ["Lope de Vega", "Miguel de Cervantes", "Federico García Lorca"], a: 1, why: "Miguel de Cervantes." },
  { topic: "Culture", q: "¿Quién pintó el «Guernica»?", qx: "Who painted 'Guernica'?", o: ["Pablo Picasso", "Salvador Dalí", "Francisco de Goya"], a: 0, why: "Pablo Picasso. It hangs in the Museo Reina Sofía in Madrid." },
  { topic: "Culture", q: "¿En qué ciudad está el Museo del Prado?", qx: "Which city is the Prado Museum in?", o: ["Madrid", "Barcelona", "Bilbao"], a: 0, why: "Madrid." },
  { topic: "Culture", q: "¿En qué ciudad está la Alhambra?", qx: "Which city is the Alhambra in?", o: ["Córdoba", "Granada", "Toledo"], a: 1, why: "Granada." },
  { topic: "Culture", q: "¿Qué arquitecto diseñó la Sagrada Familia de Barcelona?", qx: "Which architect designed the Sagrada Familia in Barcelona?", o: ["Antoni Gaudí", "Santiago Calatrava", "Rafael Moneo"], a: 0, why: "Antoni Gaudí." },
  { topic: "Culture", q: "La paella es un plato típico de…", qx: "Paella is a typical dish from…", o: ["Valencia.", "Galicia.", "Asturias."], a: 0, why: "Valencia." },
];

/** Speaking practice: open questions, as an examiner might ask. In the test's language; tips in the learner's. */
export type TalkTopic = { id: string; title: string; asks: string[]; one: string[] };
export const TALK: Record<"en" | "es", { who: string; level: string; words: number; topics: TalkTopic[]; rescue: string[] }> = {
  // English course: B1 speaking and listening for settlement and citizenship.
  en: {
    who: "The examiner",
    level: "B1",
    words: 20,
    rescue: ["Sorry, could you say that again?", "Could you speak more slowly, please?", "Let me think for a moment…", "Do you mean…?"],
    topics: [
      { id: "day", title: "You and your day", asks: ["Tell me about a normal day for you.", "What do you usually do at the weekend?", "What did you do last weekend?"], one: ["I usually get up at seven and go to work by bus. In the evening I cook dinner and call my family.", "At the weekend I often go to the park with my children, because they love it.", "Last weekend I visited a friend in Brighton and we walked by the sea."] },
      { id: "home", title: "Where you live", asks: ["Tell me about the place where you live.", "What do you like about it, and why?", "How is it different from your home town?"], one: ["I live in a small flat in north London, near the station.", "I like it because it's quiet and the neighbours are friendly.", "My home town is much smaller and hotter, but London has more jobs."] },
      { id: "plans", title: "Your plans", asks: ["What are you going to do next year?", "Why is that important to you?", "Where would you like to travel, and why?"], one: ["Next year I'm going to start a course to improve my English.", "It's important because I want a better job.", "I'd like to go to Scotland, because I want to see the mountains."] },
      { id: "work", title: "Work or study", asks: ["What do you do for work, or what are you studying?", "What do you like most about it?", "What was your first job?"], one: ["I work in a hotel. I help guests at reception.", "I like meeting people from different countries.", "My first job was in a café when I was eighteen."] },
    ],
  },
  // Spanish course: DELE A2-style speaking (the level Spain asks for nationality).
  es: {
    who: "El examinador",
    level: "A2",
    words: 15,
    rescue: ["¿Puede repetir, por favor?", "Más despacio, por favor.", "Un momento, déjeme pensar…", "¿Quiere decir…?"],
    topics: [
      { id: "yo", title: "You and your day", asks: ["Hábleme de usted: ¿de dónde es y a qué se dedica?", "¿Qué hace normalmente un día de semana?", "¿Qué hizo el fin de semana pasado?"], one: ["Soy de Manchester y trabajo en una oficina en Málaga.", "Normalmente me levanto a las siete, trabajo hasta las tres y después paseo por la playa.", "El fin de semana pasado fui a Granada con unos amigos y visitamos la Alhambra."] },
      { id: "casa", title: "Your home and area", asks: ["¿Cómo es su casa?", "¿Qué le gusta de su barrio y por qué?", "¿Dónde vivía antes?"], one: ["Vivo en un piso pequeño con dos habitaciones y una terraza.", "Me gusta mi barrio porque hay muchas tiendas y la gente es simpática.", "Antes vivía en Londres, en una casa con jardín."] },
      { id: "viajes", title: "Trips and plans", asks: ["Hábleme de un viaje que recuerde.", "¿Qué hizo allí?", "¿Adónde le gustaría viajar y por qué?"], one: ["Recuerdo un viaje a Sevilla en primavera.", "Vimos la catedral, comimos tapas y paseamos por el río.", "Me gustaría ir a Galicia porque quiero ver el mar y comer marisco."] },
      { id: "trabajo", title: "Work and free time", asks: ["¿En qué trabaja o qué estudia?", "¿Qué hace en su tiempo libre?", "¿Qué le gustaba hacer de pequeño?"], one: ["Trabajo en un hotel, en la recepción.", "En mi tiempo libre leo y juego al pádel con mis vecinos.", "De pequeño me gustaba jugar al fútbol con mis amigos."] },
    ],
  },
};

/** The format, as the official pages give it (checked 19 Dec 2026). The learner's own language. */
export const FACTS: Record<"en" | "es", Facts[]> = {
  // English course → shown in Spanish.
  en: [
    {
      name: "Life in the UK Test",
      lines: ["24 preguntas en 45 minutos, sobre el manual oficial «Life in the United Kingdom: A Guide for New Residents».", "Para aprobar hace falta un 75 % o más (18 de 24).", "Se reserva solo en GOV.UK y se hace en un centro de examen del Reino Unido."],
      sources: [{ label: "GOV.UK: What happens at the test", href: "https://www.gov.uk/life-in-the-uk-test/what-happens-test" }],
      checked: "19 dic 2026",
    },
    {
      name: "Inglés B1 (hablar y escuchar)",
      lines: ["Para la residencia permanente y la ciudadanía piden demostrar inglés de nivel B1 al hablar y escuchar, por ejemplo con un examen SELT de un proveedor aprobado.", "Comprueba en GOV.UK si te toca y qué exámenes valen."],
      sources: [{ label: "GOV.UK: Prove your knowledge of English", href: "https://www.gov.uk/english-language/approved-english-language-qualifications" }],
      checked: "19 dic 2026",
    },
  ],
  // Spanish course → shown in English.
  es: [
    {
      name: "CCSE (Spanish constitution and society)",
      lines: ["25 questions in 45 minutes, in five tasks: 15 on government, law and citizenship, 10 on culture, history and society.", "Questions have three options or are true/false. To pass you need 15 of 25 (60%).", "Set and marked by the Instituto Cervantes, which publishes its own official study material."],
      sources: [
        { label: "Instituto Cervantes: CCSE specification", href: "https://agenda.cervantes.es/sites/default/files/especificaciones_prueba_ccse.pdf" },
        { label: "Instituto Cervantes: CCSE results", href: "https://agenda.cervantes.es/es/node/27335513" },
      ],
      checked: "19 Dec 2026",
    },
    {
      name: "DELE A2 (Spanish language)",
      lines: ["For nationality by residence Spain generally asks for Spanish at A2 (the DELE A2) as well as the CCSE, unless you're exempt.", "The speaking part lasts about 12 minutes, with about 12 minutes to prepare."],
      sources: [{ label: "Instituto Cervantes: DELE A2 specification", href: "https://agenda.cervantes.es/sites/default/files/Especificaciones_DELE_A2_2020.pdf" }],
      checked: "19 Dec 2026",
    },
  ],
};

export const quizFor = (c: "en" | "es") => (c === "en" ? UK_QUIZ : ES_QUIZ);
/** The real test's length, time and pass mark (from FACTS), used by the timed practice test. */
export const MOCK: Record<"en" | "es", { n: number; mins: number; pass: number }> = { en: { n: 24, mins: 45, pass: 18 }, es: { n: 25, mins: 45, pass: 15 } };
