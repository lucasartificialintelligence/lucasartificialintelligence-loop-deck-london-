/**
 * Real life (30 Dec, the owner's 30-idea list): short spoken scenes for survival problems (#8), a day in Madrid or
 * London (#9), work (#11) and moving abroad (#12), with interruptions (#6) and a speed ladder (#5) on top.
 * A step: what they say to you (target language), what you say (the model, target language), and a hint in the
 * reading language. Phrases only: no official rules or legal facts. Invented names. Native review before schools.
 */
export type Two = { en: string; es: string };
export type Step = { them?: string; you: string; hint: string; alts?: string[]; interrupt?: boolean };
export type Scene = { id: string; group: "twist" | "day" | "work" | "moving"; icon: string; title: Two; steps: Step[] };

const ES: Scene[] = [
  // ---------- Survival, with a twist ----------
  {
    id: "es-twist-card",
    group: "twist",
    icon: "💳",
    title: { en: "Your card is declined", es: "Te rechazan la tarjeta" },
    steps: [
      { them: "Son veinticuatro euros.", you: "Con tarjeta, por favor.", hint: "Say you'll pay by card." },
      { them: "Lo siento, la tarjeta no funciona.", you: "¿Puede intentarlo otra vez?", hint: "Ask them to try again." },
      { them: "No, sigue sin funcionar.", you: "Vale, pago en efectivo.", hint: "Say OK, you'll pay cash.", interrupt: true },
      { them: "Perfecto. Su cambio.", you: "Gracias, perdone las molestias.", hint: "Thank them and say sorry for the trouble." },
    ],
  },
  {
    id: "es-twist-train",
    group: "twist",
    icon: "🚆",
    title: { en: "Your train is cancelled", es: "Cancelan tu tren" },
    steps: [
      { them: "El tren de las diez a Toledo está cancelado.", you: "Perdone, ¿cuándo sale el próximo?", hint: "Ask when the next one leaves." },
      { them: "A las once y media.", you: "¿Puedo usar el mismo billete?", hint: "Ask if you can use the same ticket." },
      { them: "Sí, pero tiene que cambiarlo en la taquilla.", you: "¿Dónde está la taquilla?", hint: "Ask where the ticket office is.", interrupt: true },
      { them: "Allí, al lado de la cafetería.", you: "Muchas gracias.", hint: "Thank them." },
    ],
  },
  {
    id: "es-twist-order",
    group: "twist",
    icon: "🍽️",
    title: { en: "The wrong order arrives", es: "Te traen otra cosa" },
    steps: [
      { them: "Aquí tiene, la tortilla.", you: "Perdone, yo pedí una ensalada.", hint: "Say you ordered a salad." },
      { them: "Uy, lo siento. Ahora se la cambio.", you: "No pasa nada, gracias.", hint: "Say it's no problem." },
      { them: "¿Quiere algo más mientras espera?", you: "Un agua sin gas, por favor.", hint: "Ask for a still water.", interrupt: true },
    ],
  },
  {
    id: "es-twist-room",
    group: "twist",
    icon: "🏨",
    title: { en: "The room isn't ready", es: "La habitación no está lista" },
    steps: [
      { them: "Lo siento, la habitación todavía no está lista.", you: "¿A qué hora estará lista?", hint: "Ask what time it will be ready." },
      { them: "Sobre las tres.", you: "¿Puedo dejar las maletas aquí?", hint: "Ask if you can leave your bags.", interrupt: true },
      { them: "Claro, sin problema.", you: "Perfecto, vuelvo a las tres.", hint: "Say you'll come back at three." },
    ],
  },
  {
    id: "es-twist-lost",
    group: "twist",
    icon: "📱",
    title: { en: "You've lost your phone", es: "Has perdido el móvil" },
    steps: [
      { them: "Hola, ¿qué le pasa?", you: "He perdido el móvil.", hint: "Say you've lost your phone." },
      { them: "¿Dónde lo tenía por última vez?", you: "En el autobús, esta mañana.", hint: "Say: on the bus, this morning.", interrupt: true },
      { them: "Llame a objetos perdidos.", you: "¿Me da el número, por favor?", hint: "Ask for the number." },
    ],
  },
  {
    id: "es-twist-noschange",
    group: "twist",
    icon: "💶",
    title: { en: "They've got no change", es: "No tienen cambio" },
    steps: [
      { them: "Son dos euros.", you: "Solo tengo un billete de cincuenta.", hint: "Say you've only got a fifty." },
      { them: "Uf, no tengo cambio.", you: "¿Puedo pagar con el móvil?", hint: "Ask if you can pay by phone.", interrupt: true },
      { them: "Sí, claro.", you: "Genial, gracias.", hint: "Say great, thanks." },
    ],
  },
  // ---------- A day in Madrid ----------
  {
    id: "es-day-1-breakfast",
    group: "day",
    icon: "☕",
    title: { en: "8:30 · Breakfast at the bar", es: "8:30 · Desayuno en el bar" },
    steps: [
      { them: "Buenos días, ¿qué le pongo?", you: "Un café con leche y una tostada, por favor.", hint: "Order a white coffee and toast." },
      { them: "¿Con tomate o con mantequilla?", you: "Con tomate.", hint: "Say: with tomato." },
      { them: "Son tres euros.", you: "Aquí tiene. Gracias.", hint: "Pay and say thanks." },
    ],
  },
  {
    id: "es-day-2-metro",
    group: "day",
    icon: "🚇",
    title: { en: "9:15 · The metro", es: "9:15 · El metro" },
    steps: [
      { them: "Hola, ¿le ayudo?", you: "Sí, ¿qué línea va a Sol?", hint: "Ask which line goes to Sol." },
      { them: "La línea uno, dirección Valdecarros.", you: "¿Cuántas paradas son?", hint: "Ask how many stops.", interrupt: true },
      { them: "Cuatro paradas.", you: "Gracias, muy amable.", hint: "Thank them warmly." },
    ],
  },
  {
    id: "es-day-3-way",
    group: "day",
    icon: "🗺️",
    title: { en: "10:00 · Finding the museum", es: "10:00 · Buscar el museo" },
    steps: [
      { you: "Perdone, ¿dónde está el museo?", hint: "Ask where the museum is." },
      { them: "Siga recto y gire a la izquierda.", you: "¿Está lejos?", hint: "Ask if it's far." },
      { them: "No, a cinco minutos andando.", you: "Vale, gracias.", hint: "Say OK, thanks." },
    ],
  },
  {
    id: "es-day-4-museum",
    group: "day",
    icon: "🖼️",
    title: { en: "10:15 · Museum tickets", es: "10:15 · Entradas del museo" },
    steps: [
      { them: "Hola, ¿cuántas entradas?", you: "Dos entradas, por favor.", hint: "Ask for two tickets." },
      { them: "¿Alguien tiene descuento?", you: "Sí, soy estudiante.", hint: "Say you're a student." },
      { them: "Muy bien, son quince euros.", you: "¿Dónde está el guardarropa?", hint: "Ask where the cloakroom is.", interrupt: true },
    ],
  },
  {
    id: "es-day-5-market",
    group: "day",
    icon: "🍅",
    title: { en: "12:30 · At the market", es: "12:30 · En el mercado" },
    steps: [
      { them: "¿Qué le pongo?", you: "Medio kilo de fresas, por favor.", hint: "Ask for half a kilo of strawberries." },
      { them: "¿Algo más?", you: "Y dos manzanas.", hint: "Add two apples." },
      { them: "Son cuatro euros veinte.", you: "Aquí tiene.", hint: "Pay." },
    ],
  },
  {
    id: "es-day-6-lunch",
    group: "day",
    icon: "🍲",
    title: { en: "14:00 · The set lunch", es: "14:00 · El menú del día" },
    steps: [
      { them: "¿Qué van a tomar de primero?", you: "Para mí, la sopa.", hint: "Say the soup for you." },
      { them: "¿Y de segundo?", you: "El pollo, por favor.", hint: "Choose the chicken.", interrupt: true },
      { them: "¿Y para beber?", you: "Agua, por favor.", hint: "Ask for water." },
    ],
  },
  {
    id: "es-day-7-chemist",
    group: "day",
    icon: "💊",
    title: { en: "17:00 · The chemist's", es: "17:00 · La farmacia" },
    steps: [
      { them: "Buenas tardes.", you: "Hola, ¿tiene algo para el dolor de cabeza?", hint: "Ask for something for a headache." },
      { them: "Sí, tome esto.", you: "¿Cuánto es?", hint: "Ask how much it is." },
      { them: "Son cuatro euros.", you: "Gracias, adiós.", hint: "Thank them and say goodbye." },
    ],
  },
  {
    id: "es-day-8-tapas",
    group: "day",
    icon: "🍷",
    title: { en: "21:30 · Tapas and the bill", es: "21:30 · Tapas y la cuenta" },
    steps: [
      { them: "¿Qué os pongo?", you: "Dos cañas y una ración de patatas bravas.", hint: "Order two small beers and patatas bravas." },
      { them: "¿Algo más?", you: "No, nada más. ¿Nos trae la cuenta?", hint: "Say nothing else and ask for the bill.", interrupt: true },
      { them: "Son nueve euros.", you: "Aquí tiene. ¡Hasta luego!", hint: "Pay and say see you." },
    ],
  },
  // ---------- Work ----------
  {
    id: "es-work-hospitality",
    group: "work",
    icon: "🍽️",
    title: { en: "Work: serving tables", es: "Trabajo: atender mesas" },
    steps: [
      { you: "Buenas noches, ¿tienen reserva?", hint: "Greet them and ask if they have a booking." },
      { them: "Sí, a nombre de Ruiz.", you: "Perfecto, síganme, por favor.", hint: "Ask them to follow you." },
      { them: "¿Qué nos recomienda?", you: "El pescado del día está muy bueno.", hint: "Recommend the fish of the day.", interrupt: true },
      { them: "Vale, dos, por favor.", you: "Muy bien. ¿Y para beber?", hint: "Ask what they'll drink." },
    ],
  },
  {
    id: "es-work-care",
    group: "work",
    icon: "🤝",
    title: { en: "Work: helping someone at home", es: "Trabajo: ayudar a alguien en casa" },
    steps: [
      { you: "Buenos días, ¿cómo se encuentra hoy?", hint: "Ask how they're feeling today." },
      { them: "Un poco cansada.", you: "¿Quiere sentarse un momento?", hint: "Ask if she wants to sit down for a moment." },
      { them: "Sí, gracias.", you: "¿Le traigo un vaso de agua?", hint: "Offer a glass of water.", interrupt: true },
      { them: "Sí, por favor.", you: "Ahora mismo.", hint: "Say: right away." },
    ],
  },
  {
    id: "es-work-trades",
    group: "work",
    icon: "🔧",
    title: { en: "Work: on site", es: "Trabajo: en la obra" },
    steps: [
      { you: "Buenos días. ¿Dónde dejo las herramientas?", hint: "Ask where to leave the tools." },
      { them: "En el cuarto del fondo.", you: "¿A qué hora empezamos?", hint: "Ask what time you start." },
      { them: "A las ocho en punto.", you: "¿Necesito el casco?", hint: "Ask if you need the helmet.", interrupt: true },
      { them: "Sí, siempre.", you: "Vale, entendido.", hint: "Say OK, understood." },
    ],
  },
  {
    id: "es-work-office",
    group: "work",
    icon: "💼",
    title: { en: "Work: the office", es: "Trabajo: la oficina" },
    steps: [
      { you: "Hola, ¿podemos mover la reunión?", hint: "Ask if you can move the meeting." },
      { them: "Sí, ¿cuándo te viene bien?", you: "¿El jueves a las diez?", hint: "Suggest Thursday at ten." },
      { them: "Perfecto.", you: "Te mando una invitación.", hint: "Say you'll send an invite.", interrupt: true },
      { them: "Genial, gracias.", you: "A ti.", hint: "Say: thank you (back)." },
    ],
  },
  // ---------- Moving abroad ----------
  {
    id: "es-moving-flat",
    group: "moving",
    icon: "🏠",
    title: { en: "Moving: viewing a flat", es: "Mudarse: ver un piso" },
    steps: [
      { you: "Hola, llamo por el piso de la calle Mayor.", hint: "Say you're calling about the flat on Calle Mayor." },
      { them: "Sí, ¿quiere verlo?", you: "Sí, ¿cuándo puedo ir?", hint: "Ask when you can go." },
      { them: "Mañana a las seis.", you: "¿Cuánto es el alquiler?", hint: "Ask how much the rent is.", interrupt: true },
      { them: "Ochocientos al mes.", you: "¿Están incluidos los gastos?", hint: "Ask if bills are included." },
    ],
  },
  {
    id: "es-moving-doctor",
    group: "moving",
    icon: "🩺",
    title: { en: "Moving: the health centre", es: "Mudarse: el centro de salud" },
    steps: [
      { you: "Hola, acabo de mudarme aquí.", hint: "Say you've just moved here." },
      { them: "Muy bien, ¿en qué le ayudo?", you: "Quería registrarme en el centro de salud.", hint: "Say you'd like to register at the health centre." },
      { them: "¿Qué documentos tiene?", you: "Tengo el pasaporte. ¿Necesito algo más?", hint: "Say you have your passport; ask if you need anything else.", interrupt: true },
    ],
  },
  {
    id: "es-moving-bank",
    group: "moving",
    icon: "🏦",
    title: { en: "Moving: opening a bank account", es: "Mudarse: abrir una cuenta" },
    steps: [
      { you: "Buenos días, quería abrir una cuenta.", hint: "Say you'd like to open an account." },
      { them: "¿Tiene cita?", you: "No, ¿puedo pedir una?", hint: "Say no, ask if you can make one." },
      { them: "Sí, ¿el martes?", you: "El martes me viene bien.", hint: "Say Tuesday suits you.", interrupt: true },
    ],
  },
  {
    id: "es-moving-neighbour",
    group: "moving",
    icon: "👋",
    title: { en: "Moving: meeting a neighbour", es: "Mudarse: conocer a un vecino" },
    steps: [
      { them: "Hola, ¿eres nuevo en el edificio?", you: "Sí, vivo en el tercero.", hint: "Say yes, you live on the third floor." },
      { them: "¡Bienvenido! Yo soy Carmen.", you: "Encantado, Carmen. Yo soy Alex.", hint: "Say nice to meet you, and your (invented) name." },
      { them: "Si necesitas algo, dímelo.", you: "Muchas gracias, eres muy amable.", hint: "Thank her: she's very kind.", interrupt: true },
    ],
  },
];

const EN: Scene[] = [
  {
    id: "en-twist-card",
    group: "twist",
    icon: "💳",
    title: { en: "Your card is declined", es: "Te rechazan la tarjeta" },
    steps: [
      { them: "That's twenty-four pounds.", you: "By card, please.", hint: "Di que pagas con tarjeta." },
      { them: "Sorry, it's been declined.", you: "Could you try again?", hint: "Pide que lo intenten otra vez." },
      { them: "No, still not working.", you: "OK, I'll pay cash.", hint: "Di que vale, pagas en efectivo.", interrupt: true },
      { them: "Lovely. Here's your change.", you: "Thanks, sorry about that.", hint: "Da las gracias y pide perdón." },
    ],
  },
  {
    id: "en-twist-train",
    group: "twist",
    icon: "🚆",
    title: { en: "Your train is cancelled", es: "Cancelan tu tren" },
    steps: [
      { them: "The ten o'clock to Brighton is cancelled.", you: "Excuse me, when's the next one?", hint: "Pregunta cuándo sale el siguiente." },
      { them: "Half past eleven.", you: "Can I use the same ticket?", hint: "Pregunta si vale el mismo billete." },
      { them: "Yes, it's still valid.", you: "Which platform is it?", hint: "Pregunta el andén.", interrupt: true },
      { them: "Platform four.", you: "Thanks a lot.", hint: "Da las gracias." },
    ],
  },
  {
    id: "en-twist-order",
    group: "twist",
    icon: "🍽️",
    title: { en: "The wrong order arrives", es: "Te traen otra cosa" },
    steps: [
      { them: "Here's your burger.", you: "Sorry, I ordered the salad.", hint: "Di que pediste la ensalada." },
      { them: "Oh, I'm so sorry. I'll change it.", you: "No worries, thanks.", hint: "Di que no pasa nada." },
      { them: "Can I get you anything while you wait?", you: "Just a glass of water, please.", hint: "Pide un vaso de agua.", interrupt: true },
    ],
  },
  {
    id: "en-twist-room",
    group: "twist",
    icon: "🏨",
    title: { en: "The room isn't ready", es: "La habitación no está lista" },
    steps: [
      { them: "Sorry, your room isn't ready yet.", you: "What time will it be ready?", hint: "Pregunta a qué hora estará lista." },
      { them: "Around three.", you: "Can I leave my bags here?", hint: "Pregunta si puedes dejar las maletas.", interrupt: true },
      { them: "Of course.", you: "Great, I'll come back at three.", hint: "Di que vuelves a las tres." },
    ],
  },
  {
    id: "en-twist-lost",
    group: "twist",
    icon: "📱",
    title: { en: "You've lost your phone", es: "Has perdido el móvil" },
    steps: [
      { them: "Hi, how can I help?", you: "I've lost my phone.", hint: "Di que has perdido el móvil." },
      { them: "Where did you last have it?", you: "On the bus, this morning.", hint: "Di: en el autobús, esta mañana.", interrupt: true },
      { them: "Try lost property.", you: "Could I have the number, please?", hint: "Pide el número." },
    ],
  },
  {
    id: "en-twist-nochange",
    group: "twist",
    icon: "💷",
    title: { en: "They've got no change", es: "No tienen cambio" },
    steps: [
      { them: "That's two pounds.", you: "I've only got a fifty.", hint: "Di que solo tienes un billete de cincuenta." },
      { them: "Oh, I haven't got change.", you: "Can I pay by phone?", hint: "Pregunta si puedes pagar con el móvil.", interrupt: true },
      { them: "Yes, of course.", you: "Brilliant, thanks.", hint: "Di genial, gracias." },
    ],
  },
  {
    id: "en-day-1-breakfast",
    group: "day",
    icon: "☕",
    title: { en: "8:30 · Breakfast at the café", es: "8:30 · Desayuno en la cafetería" },
    steps: [
      { them: "Morning! What can I get you?", you: "A tea and some toast, please.", hint: "Pide un té y unas tostadas." },
      { them: "Eat in or take away?", you: "Eat in, please.", hint: "Di que para tomar aquí." },
      { them: "That's four pounds.", you: "Here you go. Thanks.", hint: "Paga y da las gracias." },
    ],
  },
  {
    id: "en-day-2-tube",
    group: "day",
    icon: "🚇",
    title: { en: "9:15 · The Tube", es: "9:15 · El metro" },
    steps: [
      { them: "Hi, do you need a hand?", you: "Yes, which line goes to Oxford Circus?", hint: "Pregunta qué línea va a Oxford Circus." },
      { them: "The Victoria line, northbound.", you: "How many stops is it?", hint: "Pregunta cuántas paradas son.", interrupt: true },
      { them: "Just two.", you: "Thanks, that's really kind.", hint: "Da las gracias: muy amable." },
    ],
  },
  {
    id: "en-day-3-way",
    group: "day",
    icon: "🗺️",
    title: { en: "10:00 · Finding the museum", es: "10:00 · Buscar el museo" },
    steps: [
      { you: "Excuse me, where's the museum?", hint: "Pregunta dónde está el museo." },
      { them: "Go straight on and turn left.", you: "Is it far?", hint: "Pregunta si está lejos." },
      { them: "No, about five minutes' walk.", you: "OK, thanks.", hint: "Di vale, gracias." },
    ],
  },
  {
    id: "en-day-4-museum",
    group: "day",
    icon: "🖼️",
    title: { en: "10:15 · At the museum", es: "10:15 · En el museo" },
    steps: [
      { them: "Hi, are you here for the exhibition?", you: "Yes, two tickets, please.", hint: "Pide dos entradas." },
      { them: "Are either of you students?", you: "Yes, I am.", hint: "Di que tú sí." },
      { them: "Great, that's fifteen pounds.", you: "Where's the cloakroom?", hint: "Pregunta dónde está el guardarropa.", interrupt: true },
    ],
  },
  {
    id: "en-day-5-market",
    group: "day",
    icon: "🍓",
    title: { en: "12:30 · At the market", es: "12:30 · En el mercado" },
    steps: [
      { them: "What can I get you, love?", you: "A punnet of strawberries, please.", hint: "Pide una cajita de fresas." },
      { them: "Anything else?", you: "And two apples.", hint: "Añade dos manzanas." },
      { them: "Four pounds twenty.", you: "Here you go.", hint: "Paga." },
    ],
  },
  {
    id: "en-day-6-lunch",
    group: "day",
    icon: "🥪",
    title: { en: "13:30 · Lunch", es: "13:30 · La comida" },
    steps: [
      { them: "Hi there, what would you like?", you: "The soup of the day, please.", hint: "Pide la sopa del día." },
      { them: "With bread?", you: "Yes, please.", hint: "Di que sí, por favor.", interrupt: true },
      { them: "Anything to drink?", you: "Just water, thanks.", hint: "Pide solo agua." },
    ],
  },
  {
    id: "en-day-7-chemist",
    group: "day",
    icon: "💊",
    title: { en: "17:00 · The chemist's", es: "17:00 · La farmacia" },
    steps: [
      { them: "Hello, can I help?", you: "Have you got anything for a headache?", hint: "Pide algo para el dolor de cabeza." },
      { them: "Yes, try these.", you: "How much are they?", hint: "Pregunta cuánto cuestan." },
      { them: "That's four pounds.", you: "Thanks, bye.", hint: "Da las gracias y despídete." },
    ],
  },
  {
    id: "en-day-8-pub",
    group: "day",
    icon: "🍺",
    title: { en: "20:30 · At the pub", es: "20:30 · En el pub" },
    steps: [
      { them: "Evening! What are you having?", you: "Two lemonades and a bag of crisps, please.", hint: "Pide dos limonadas y una bolsa de patatas." },
      { them: "Anything else?", you: "No, that's everything, thanks.", hint: "Di que eso es todo.", interrupt: true },
      { them: "Seven pounds forty, please.", you: "Here you go. Cheers!", hint: "Paga y di gracias a lo británico." },
    ],
  },
  {
    id: "en-work-hospitality",
    group: "work",
    icon: "🍽️",
    title: { en: "Work: serving tables", es: "Trabajo: atender mesas" },
    steps: [
      { you: "Good evening, have you got a booking?", hint: "Saluda y pregunta si tienen reserva." },
      { them: "Yes, it's under Patel.", you: "Lovely, follow me, please.", hint: "Pide que te sigan." },
      { them: "What do you recommend?", you: "The fish of the day is really good.", hint: "Recomienda el pescado del día.", interrupt: true },
      { them: "Two of those, please.", you: "Great. And to drink?", hint: "Pregunta qué van a beber." },
    ],
  },
  {
    id: "en-work-care",
    group: "work",
    icon: "🤝",
    title: { en: "Work: helping someone at home", es: "Trabajo: ayudar a alguien en casa" },
    steps: [
      { you: "Morning, how are you feeling today?", hint: "Pregunta cómo se encuentra hoy." },
      { them: "A bit tired.", you: "Would you like to sit down for a minute?", hint: "Pregunta si quiere sentarse un momento." },
      { them: "Yes, please.", you: "Shall I get you a glass of water?", hint: "Ofrece un vaso de agua.", interrupt: true },
      { them: "That'd be lovely.", you: "Right away.", hint: "Di: ahora mismo." },
    ],
  },
  {
    id: "en-work-trades",
    group: "work",
    icon: "🔧",
    title: { en: "Work: on site", es: "Trabajo: en la obra" },
    steps: [
      { you: "Morning. Where shall I put the tools?", hint: "Pregunta dónde dejas las herramientas." },
      { them: "In the room at the back.", you: "What time do we start?", hint: "Pregunta a qué hora empezáis." },
      { them: "Eight o'clock sharp.", you: "Do I need a hard hat?", hint: "Pregunta si necesitas casco.", interrupt: true },
      { them: "Yes, always.", you: "OK, got it.", hint: "Di vale, entendido." },
    ],
  },
  {
    id: "en-work-office",
    group: "work",
    icon: "💼",
    title: { en: "Work: the office", es: "Trabajo: la oficina" },
    steps: [
      { you: "Hi, could we move the meeting?", hint: "Pregunta si podéis mover la reunión." },
      { them: "Sure, when suits you?", you: "How about Thursday at ten?", hint: "Propón el jueves a las diez." },
      { them: "Perfect.", you: "I'll send you an invite.", hint: "Di que le mandas una invitación.", interrupt: true },
      { them: "Great, thanks.", you: "No problem.", hint: "Di: no hay de qué." },
    ],
  },
  {
    id: "en-moving-flat",
    group: "moving",
    icon: "🏠",
    title: { en: "Moving: viewing a flat", es: "Mudarse: ver un piso" },
    steps: [
      { you: "Hi, I'm calling about the flat on Station Road.", hint: "Di que llamas por el piso de Station Road." },
      { them: "Yes, would you like to see it?", you: "Yes, when can I come?", hint: "Pregunta cuándo puedes ir." },
      { them: "Tomorrow at six.", you: "How much is the rent?", hint: "Pregunta cuánto es el alquiler.", interrupt: true },
      { them: "Twelve hundred a month.", you: "Are bills included?", hint: "Pregunta si los gastos están incluidos." },
    ],
  },
  {
    id: "en-moving-doctor",
    group: "moving",
    icon: "🩺",
    title: { en: "Moving: registering with a GP", es: "Mudarse: apuntarte al médico de cabecera" },
    steps: [
      { you: "Hi, I've just moved to the area.", hint: "Di que te acabas de mudar a la zona." },
      { them: "OK, how can I help?", you: "I'd like to register with the practice.", hint: "Di que quieres apuntarte al centro." },
      { them: "Have you filled in the form?", you: "Not yet. Could I have one, please?", hint: "Di que aún no; pide uno.", interrupt: true },
    ],
  },
  {
    id: "en-moving-bank",
    group: "moving",
    icon: "🏦",
    title: { en: "Moving: opening a bank account", es: "Mudarse: abrir una cuenta" },
    steps: [
      { you: "Morning, I'd like to open an account.", hint: "Di que quieres abrir una cuenta." },
      { them: "Have you got an appointment?", you: "No, can I make one?", hint: "Di que no; pregunta si puedes pedir una." },
      { them: "Yes, Tuesday?", you: "Tuesday's fine.", hint: "Di que el martes te va bien.", interrupt: true },
    ],
  },
  {
    id: "en-moving-neighbour",
    group: "moving",
    icon: "👋",
    title: { en: "Moving: meeting a neighbour", es: "Mudarse: conocer a un vecino" },
    steps: [
      { them: "Hi, are you new in the building?", you: "Yes, I'm on the third floor.", hint: "Di que sí, vives en el tercero." },
      { them: "Welcome! I'm Sue.", you: "Nice to meet you, Sue. I'm Alex.", hint: "Di encantado y tu nombre (inventado)." },
      { them: "If you need anything, just knock.", you: "Thanks very much, that's really kind.", hint: "Da las gracias: muy amable.", interrupt: true },
    ],
  },
];

export const SCENES: Record<"en" | "es", Scene[]> = { es: ES, en: EN };
export const sceneById = (id: string) => [...ES, ...EN].find((s) => s.id === id) ?? null;
export const GROUPS: Record<Scene["group"], Two & { icon: string }> = {
  twist: { icon: "⚠️", en: "Survival, with a twist", es: "Sobrevivir, con sorpresa" },
  day: { icon: "🌞", en: "A day in…", es: "Un día en…" },
  work: { icon: "🧰", en: "Work packs", es: "Para el trabajo" },
  moving: { icon: "📦", en: "Moving abroad", es: "Mudarse" },
};
/** The "excuse me?" the voice cuts in with on an interrupt step (#6). */
export const SORRY: Record<"en" | "es", string[]> = { es: ["¿Perdona, cómo?", "¿Cómo dice?", "Perdone, no le he oído."], en: ["Sorry, what was that?", "Pardon?", "Sorry, I didn't catch that."] };
/** Every line you say in the scenes: for shadowing, noise practice and the speed ladder. */
export const sceneLines = (course: "en" | "es") => [...new Set(SCENES[course].flatMap((s) => s.steps.map((x) => x.you)))];

/** Say it three ways (#2): the same meaning, polite, casual and short. */
export const THREE_WAYS: Record<"en" | "es", { meaning: string; polite: string; casual: string; brief: string }[]> = {
  es: [
    { meaning: "Asking for a coffee", polite: "¿Me podría poner un café, por favor?", casual: "Ponme un café.", brief: "Un café, porfa." },
    { meaning: "Asking someone to repeat", polite: "¿Podría repetirlo, por favor?", casual: "¿Me lo repites?", brief: "¿Cómo?" },
    { meaning: "Saying thank you", polite: "Muchísimas gracias, es usted muy amable.", casual: "Gracias, eres un sol.", brief: "¡Gracias!" },
    { meaning: "Saying you don't understand", polite: "Perdone, no le he entendido.", casual: "Perdona, no te pillo.", brief: "No entiendo." },
    { meaning: "Asking where the toilet is", polite: "Disculpe, ¿dónde están los servicios?", casual: "Oye, ¿dónde está el baño?", brief: "¿El baño?" },
    { meaning: "Saying goodbye", polite: "Ha sido un placer. Hasta pronto.", casual: "Venga, nos vemos.", brief: "¡Chao!" },
    { meaning: "Saying sorry", polite: "Le pido disculpas.", casual: "Perdona, de verdad.", brief: "¡Uy, perdón!" },
    { meaning: "Asking the price", polite: "¿Me podría decir cuánto cuesta?", casual: "¿Cuánto es esto?", brief: "¿Cuánto?" },
  ],
  en: [
    { meaning: "Pedir un café", polite: "Could I have a coffee, please?", casual: "Can I get a coffee?", brief: "Coffee, please." },
    { meaning: "Pedir que repitan", polite: "Sorry, could you say that again?", casual: "Sorry, what was that?", brief: "Pardon?" },
    { meaning: "Dar las gracias", polite: "Thank you so much, that's very kind of you.", casual: "Cheers, you're a star.", brief: "Ta!" },
    { meaning: "Decir que no entiendes", polite: "I'm sorry, I didn't quite understand.", casual: "Sorry, I'm not with you.", brief: "Sorry?" },
    { meaning: "Preguntar por el baño", polite: "Excuse me, where are the toilets, please?", casual: "Where's the loo?", brief: "Toilets?" },
    { meaning: "Despedirte", polite: "It was lovely to meet you. Goodbye.", casual: "See you later.", brief: "Bye!" },
    { meaning: "Pedir perdón", polite: "I do apologise.", casual: "Sorry, my bad.", brief: "Oops, sorry!" },
    { meaning: "Preguntar el precio", polite: "Could you tell me how much this is?", casual: "How much is this?", brief: "How much?" },
  ],
};

/** Spot the difference by ear (#15): two versions of a short story; one detail changes. */
export const SPOT: Record<"en" | "es", { a: string; b: string; change: string }[]> = {
  es: [
    { a: "Ana va al mercado el sábado y compra tomates y pan.", b: "Ana va al mercado el domingo y compra tomates y pan.", change: "sábado → domingo (the day)" },
    { a: "El tren sale a las diez del andén tres.", b: "El tren sale a las diez del andén cinco.", change: "tres → cinco (the platform)" },
    { a: "Marcos pide un café con leche y una tostada.", b: "Marcos pide un té con leche y una tostada.", change: "café → té (the drink)" },
    { a: "El museo está a la izquierda, al lado del banco.", b: "El museo está a la derecha, al lado del banco.", change: "izquierda → derecha (the side)" },
    { a: "Mi hermana tiene veinte años y vive en Sevilla.", b: "Mi hermana tiene treinta años y vive en Sevilla.", change: "veinte → treinta (her age)" },
    { a: "Hoy hace sol y vamos a la playa con unos amigos.", b: "Hoy hace frío y vamos a la playa con unos amigos.", change: "sol → frío (the weather)" },
  ],
  en: [
    { a: "Amy goes to the market on Saturday and buys tomatoes and bread.", b: "Amy goes to the market on Sunday and buys tomatoes and bread.", change: "Saturday → Sunday (el día)" },
    { a: "The train leaves at ten from platform three.", b: "The train leaves at ten from platform five.", change: "three → five (el andén)" },
    { a: "Ben orders a coffee with milk and some toast.", b: "Ben orders a tea with milk and some toast.", change: "coffee → tea (la bebida)" },
    { a: "The museum is on the left, next to the bank.", b: "The museum is on the right, next to the bank.", change: "left → right (el lado)" },
    { a: "My sister is twenty and lives in Leeds.", b: "My sister is thirty and lives in Leeds.", change: "twenty → thirty (la edad)" },
    { a: "It's sunny today, so we're going to the beach with friends.", b: "It's cold today, so we're going to the beach with friends.", change: "sunny → cold (el tiempo)" },
  ],
};

/**
 * Role swap (30 Dec, the third 30 #7): you play the other side. The voice says what the learner said; you say the
 * local's line. A scene's first step with no «them» line is left out; the hint stays in the learner's language.
 */
export function swapScene(s: Scene, ui: "en" | "es"): Scene {
  const steps: Step[] = [];
  s.steps.forEach((st, i) => {
    if (!st.them) return;
    const prev = s.steps[i - 1];
    steps.push({ them: prev?.you, you: st.them, hint: ui === "en" ? "You're the local now: say their line." : "Ahora eres tú el de aquí: di su frase." });
  });
  return { ...s, steps: steps.length ? steps : s.steps };
}
