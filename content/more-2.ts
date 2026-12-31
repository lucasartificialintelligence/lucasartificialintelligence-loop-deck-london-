/**
 * The second 30 (30 Dec): branching conversations (#1), culture in a minute (#18), an audio series (#19), original
 * chants (#20), "say it without the word" cards (#5), learning together at home (#11) and goal tracks (#8).
 * Spain Spanish and London English; read in the other language. Invented names. Native review before schools.
 */
export type Two = { en: string; es: string };

// ---------- #1 Branching conversations ----------
export type BNode = { id: string; them: string; options?: { hint: string; you: string; next: string }[]; end?: string };
export type Branch = { id: string; icon: string; level: "A1" | "A2" | "B1" | "B2"; title: Two; start: string; nodes: BNode[] };

export const BRANCHES: Record<"en" | "es", Branch[]> = {
  es: [
    {
      id: "es-br-cafe",
      icon: "☕",
      level: "A1",
      title: { en: "The café: you choose", es: "La cafetería: tú eliges" },
      start: "a",
      nodes: [
        { id: "a", them: "Buenos días, ¿qué le pongo?", options: [{ hint: "Order a coffee", you: "Un café con leche, por favor.", next: "b" }, { hint: "Order a juice", you: "Un zumo de naranja, por favor.", next: "c" }] },
        { id: "b", them: "¿Algo para comer?", options: [{ hint: "Yes: a croissant", you: "Sí, un cruasán.", next: "d" }, { hint: "No, thanks", you: "No, gracias, nada más.", next: "e" }] },
        { id: "c", them: "Lo siento, no nos queda zumo.", options: [{ hint: "Then a coffee", you: "Vale, pues un café con leche.", next: "b" }, { hint: "Then water", you: "Entonces un agua, por favor.", next: "e" }] },
        { id: "d", them: "Son tres euros con veinte.", options: [{ hint: "Pay by card", you: "Con tarjeta, por favor.", next: "z" }, { hint: "Pay cash", you: "Aquí tiene, en efectivo.", next: "z" }] },
        { id: "e", them: "Son un euro con cincuenta.", options: [{ hint: "Pay and thank them", you: "Aquí tiene. Gracias.", next: "z" }] },
        { id: "z", them: "¡Gracias! Que aproveche.", end: "Done: you ordered, coped with a change, and paid." },
      ],
    },
    {
      id: "es-br-hotel",
      icon: "🏨",
      level: "A2",
      title: { en: "The hotel: a problem or not?", es: "El hotel: ¿problema o no?" },
      start: "a",
      nodes: [
        { id: "a", them: "Buenas tardes, ¿tiene reserva?", options: [{ hint: "Yes, under García", you: "Sí, a nombre de García.", next: "b" }, { hint: "No, ask for a room", you: "No, ¿tiene una habitación para esta noche?", next: "c" }] },
        { id: "b", them: "Mmm… no encuentro su reserva.", options: [{ hint: "Show the email on your phone", you: "Tengo el correo aquí, en el móvil.", next: "d" }, { hint: "Ask for any free room", you: "¿Tiene alguna habitación libre?", next: "c" }] },
        { id: "c", them: "Sí, una doble por ochenta euros.", options: [{ hint: "Take it", you: "Perfecto, me la quedo.", next: "e" }, { hint: "Ask for something cheaper", you: "¿Tiene algo más barato?", next: "f" }] },
        { id: "d", them: "Ah, sí, aquí está. Perdone.", options: [{ hint: "Say no problem", you: "No pasa nada.", next: "e" }] },
        { id: "f", them: "Una individual por sesenta.", options: [{ hint: "Take it", you: "Vale, la individual.", next: "e" }] },
        { id: "e", them: "Aquí tiene la llave. Habitación doscientos tres.", options: [{ hint: "Ask about breakfast", you: "¿A qué hora es el desayuno?", next: "z" }] },
        { id: "z", them: "De siete a diez. ¡Que descanse!", end: "Done: you checked in and sorted out the problem." },
      ],
    },
    {
      id: "es-br-way",
      icon: "🚌",
      level: "A2",
      title: { en: "Getting there: bus or walk?", es: "Cómo llegar: ¿autobús o andando?" },
      start: "a",
      nodes: [
        { id: "a", them: "Hola, ¿te ayudo?", options: [{ hint: "Ask the way to the museum", you: "Sí, ¿cómo llego al museo?", next: "b" }] },
        { id: "b", them: "Puedes ir andando o en autobús.", options: [{ hint: "Ask how long on foot", you: "¿Cuánto se tarda andando?", next: "c" }, { hint: "Ask which bus", you: "¿Qué autobús tengo que coger?", next: "d" }] },
        { id: "c", them: "Unos veinte minutos.", options: [{ hint: "Say you'll walk", you: "Vale, voy andando.", next: "e" }, { hint: "Too far: ask about the bus", you: "Es un poco lejos. ¿Y en autobús?", next: "d" }] },
        { id: "d", them: "El veintisiete. La parada está ahí.", options: [{ hint: "Ask how many stops", you: "¿Cuántas paradas son?", next: "f" }] },
        { id: "e", them: "Sigue recto y gira a la derecha en la plaza.", options: [{ hint: "Check you understood", you: "Recto y a la derecha en la plaza. Gracias.", next: "z" }] },
        { id: "f", them: "Cuatro paradas.", options: [{ hint: "Thank them", you: "Muchas gracias.", next: "z" }] },
        { id: "z", them: "¡De nada, que vaya bien!", end: "Done: you chose how to get there and checked the way." },
      ],
    },
    {
      id: "es-br-opinion",
      icon: "💬",
      level: "B1",
      title: { en: "Say what you think: city or village?", es: "Di lo que piensas: ¿ciudad o pueblo?" },
      start: "a",
      nodes: [
        { id: "a", them: "¿Tú prefieres vivir en la ciudad o en un pueblo?", options: [{ hint: "The city: there's more to do", you: "En la ciudad, porque hay más cosas que hacer.", next: "b" }, { hint: "A village: it's calmer", you: "En un pueblo, porque es más tranquilo.", next: "c" }] },
        { id: "b", them: "Ya, pero la ciudad es muy cara, ¿no?", options: [{ hint: "Agree, but say it's worth it", you: "Es verdad, pero creo que merece la pena.", next: "d" }, { hint: "Disagree politely", you: "No estoy de acuerdo; depende del barrio.", next: "d" }] },
        { id: "c", them: "Ya, pero en un pueblo hay menos trabajo, ¿no?", options: [{ hint: "Agree, but say you can work from home", you: "Es verdad, pero se puede trabajar desde casa.", next: "d" }, { hint: "Disagree politely", you: "No estoy seguro; hay pueblos con mucha vida.", next: "d" }] },
        { id: "d", them: "Bueno, cada uno tiene su opinión.", options: [{ hint: "Ask what they think", you: "¿Y tú qué opinas?", next: "z" }] },
        { id: "z", them: "Yo, la verdad, no lo tengo claro.", end: "Done: you gave a reason, answered back and asked their view." },
      ],
    },
  ],
  en: [
    {
      id: "en-br-cafe",
      icon: "☕",
      level: "A1",
      title: { en: "The café: you choose", es: "La cafetería: tú eliges" },
      start: "a",
      nodes: [
        { id: "a", them: "Morning! What can I get you?", options: [{ hint: "Pide un café", you: "A coffee, please.", next: "b" }, { hint: "Pide un zumo", you: "An orange juice, please.", next: "c" }] },
        { id: "b", them: "Anything to eat?", options: [{ hint: "Sí: un cruasán", you: "Yes, a croissant, please.", next: "d" }, { hint: "No, gracias", you: "No, that's all, thanks.", next: "e" }] },
        { id: "c", them: "Sorry, we've run out of juice.", options: [{ hint: "Entonces un café", you: "OK, a coffee then.", next: "b" }, { hint: "Entonces agua", you: "Just a water, then.", next: "e" }] },
        { id: "d", them: "That's three pounds twenty.", options: [{ hint: "Paga con tarjeta", you: "By card, please.", next: "z" }, { hint: "Paga en efectivo", you: "Here you go, cash.", next: "z" }] },
        { id: "e", them: "That's one fifty.", options: [{ hint: "Paga y da las gracias", you: "Here you go. Thanks.", next: "z" }] },
        { id: "z", them: "Cheers! Have a good one.", end: "Hecho: has pedido, te has adaptado a un cambio y has pagado." },
      ],
    },
    {
      id: "en-br-hotel",
      icon: "🏨",
      level: "A2",
      title: { en: "The hotel: a problem or not?", es: "El hotel: ¿problema o no?" },
      start: "a",
      nodes: [
        { id: "a", them: "Good afternoon, have you got a booking?", options: [{ hint: "Sí, a nombre de García", you: "Yes, it's under García.", next: "b" }, { hint: "No: pide una habitación", you: "No, have you got a room for tonight?", next: "c" }] },
        { id: "b", them: "Hmm… I can't find your booking.", options: [{ hint: "Enseña el correo en el móvil", you: "I've got the email here, on my phone.", next: "d" }, { hint: "Pide cualquier habitación libre", you: "Have you got any free rooms?", next: "c" }] },
        { id: "c", them: "Yes, a double for eighty pounds.", options: [{ hint: "Acéptala", you: "Perfect, I'll take it.", next: "e" }, { hint: "Pide algo más barato", you: "Have you got anything cheaper?", next: "f" }] },
        { id: "d", them: "Ah yes, here it is. Sorry about that.", options: [{ hint: "Di que no pasa nada", you: "No problem.", next: "e" }] },
        { id: "f", them: "A single for sixty.", options: [{ hint: "Acéptala", you: "OK, the single, please.", next: "e" }] },
        { id: "e", them: "Here's your key. Room two oh three.", options: [{ hint: "Pregunta por el desayuno", you: "What time's breakfast?", next: "z" }] },
        { id: "z", them: "Seven till ten. Enjoy your stay!", end: "Hecho: te has registrado y has resuelto el problema." },
      ],
    },
    {
      id: "en-br-way",
      icon: "🚌",
      level: "A2",
      title: { en: "Getting there: bus or walk?", es: "Cómo llegar: ¿autobús o andando?" },
      start: "a",
      nodes: [
        { id: "a", them: "Hi, are you OK?", options: [{ hint: "Pregunta cómo llegar al museo", you: "Yes, how do I get to the museum?", next: "b" }] },
        { id: "b", them: "You can walk or get the bus.", options: [{ hint: "Pregunta cuánto se tarda andando", you: "How long does it take to walk?", next: "c" }, { hint: "Pregunta qué autobús", you: "Which bus do I need?", next: "d" }] },
        { id: "c", them: "About twenty minutes.", options: [{ hint: "Di que vas andando", you: "OK, I'll walk.", next: "e" }, { hint: "Lejos: pregunta por el autobús", you: "That's a bit far. What about the bus?", next: "d" }] },
        { id: "d", them: "The 27. The stop's just there.", options: [{ hint: "Pregunta cuántas paradas", you: "How many stops is it?", next: "f" }] },
        { id: "e", them: "Go straight on and turn right at the square.", options: [{ hint: "Comprueba que lo has entendido", you: "Straight on, then right at the square. Thanks.", next: "z" }] },
        { id: "f", them: "Four stops.", options: [{ hint: "Da las gracias", you: "Thanks very much.", next: "z" }] },
        { id: "z", them: "No worries, enjoy!", end: "Hecho: has elegido cómo llegar y has comprobado el camino." },
      ],
    },
    {
      id: "en-br-opinion",
      icon: "💬",
      level: "B1",
      title: { en: "Say what you think: city or village?", es: "Di lo que piensas: ¿ciudad o pueblo?" },
      start: "a",
      nodes: [
        { id: "a", them: "Would you rather live in a city or a village?", options: [{ hint: "La ciudad: hay más que hacer", you: "A city, because there's more to do.", next: "b" }, { hint: "Un pueblo: es más tranquilo", you: "A village, because it's quieter.", next: "c" }] },
        { id: "b", them: "True, but cities are so expensive, aren't they?", options: [{ hint: "De acuerdo, pero merece la pena", you: "That's true, but I think it's worth it.", next: "d" }, { hint: "No estás de acuerdo (con educación)", you: "I'm not sure about that; it depends on the area.", next: "d" }] },
        { id: "c", them: "Fair enough, but there are fewer jobs in villages, aren't there?", options: [{ hint: "De acuerdo, pero se puede teletrabajar", you: "That's true, but you can work from home.", next: "d" }, { hint: "No estás seguro", you: "I'm not so sure; some villages are really lively.", next: "d" }] },
        { id: "d", them: "Well, everyone's different.", options: [{ hint: "Pregúntale su opinión", you: "What do you think?", next: "z" }] },
        { id: "z", them: "Honestly, I can't make up my mind.", end: "Hecho: has dado una razón, has contestado y has pedido su opinión." },
      ],
    },
  ],
};

// ---------- #18 Culture in a minute ----------
export const CULTURE: Record<"en" | "es", { id: string; icon: string; title: string; lines: string[]; say: string; sayMeans: string }[]> = {
  es: [
    { id: "meal-times", icon: "🍽️", title: "Meal times", lines: ["Many people in Spain have lunch between two and four, and dinner after nine.", "Lunch is often the biggest meal of the day."], say: "¿A qué hora coméis?", sayMeans: "What time do you (all) have lunch?" },
    { id: "greetings", icon: "👋", title: "Two kisses", lines: ["Friends and family often greet with two kisses, one on each cheek.", "At work, a handshake is common the first time."], say: "¡Encantada de conocerte!", sayMeans: "Lovely to meet you!" },
    { id: "sobremesa", icon: "☕", title: "Sobremesa", lines: ["After a meal, people often stay at the table talking: that's the «sobremesa».", "Nobody rushes you out."], say: "¡Qué sobremesa más agradable!", sayMeans: "What a lovely chat after the meal!" },
    { id: "tapas", icon: "🫒", title: "Ordering at the bar", lines: ["In many bars you order at the counter and pay at the end.", "Calling the waiter with «¡Perdona!» is normal and polite."], say: "Perdona, ¿nos cobras?", sayMeans: "Excuse me, can we pay?" },
    { id: "tu-usted", icon: "🤝", title: "Tú or usted?", lines: ["Spain uses «tú» a lot, even with strangers your age.", "Use «usted» with older people or in formal places, until they say «tutéame»."], say: "¿Puedo tutearte?", sayMeans: "Can I call you «tú»?" },
    { id: "siesta", icon: "😴", title: "Shops at lunchtime", lines: ["Some small shops close in the early afternoon and open again in the evening.", "Big shops and centres usually stay open."], say: "¿A qué hora abren por la tarde?", sayMeans: "What time do they open in the afternoon?" },
  ],
  en: [
    { id: "queue", icon: "🧍", title: "La cola", lines: ["In Britain, people take queuing seriously: wait your turn.", "If you're not sure, ask: «Are you in the queue?»"], say: "Sorry, are you in the queue?", sayMeans: "Perdona, ¿estás en la cola?" },
    { id: "sorry", icon: "🙏", title: "Sorry, sorry, sorry", lines: ["People say «sorry» all the time: to get past, to ask something, even when it's not their fault.", "It's just polite."], say: "Sorry, could I just get past?", sayMeans: "Perdona, ¿me dejas pasar?" },
    { id: "small-talk", icon: "🌦️", title: "Hablar del tiempo", lines: ["Talking about the weather is the classic way to start a chat.", "It's friendly, not boring."], say: "Lovely day, isn't it?", sayMeans: "Qué día más bueno, ¿verdad?" },
    { id: "pub", icon: "🍺", title: "En el pub", lines: ["In a pub you usually order and pay at the bar; there's often no table service.", "Friends sometimes take turns buying a «round»."], say: "It's my round. What are you having?", sayMeans: "Me toca invitar. ¿Qué tomas?" },
    { id: "tea", icon: "🫖", title: "¿Un té?", lines: ["Offering a cup of tea is a way to welcome someone.", "People often ask how you take it: milk, sugar?"], say: "Do you fancy a cup of tea?", sayMeans: "¿Te apetece un té?" },
    { id: "cheers", icon: "😄", title: "Cheers y mate", lines: ["«Cheers» can mean thanks, not just a toast.", "Some people say «mate» or «love» to strangers: it's friendly."], say: "Cheers, mate!", sayMeans: "¡Gracias, tío!" },
  ],
};

// ---------- #19 An audio series ----------
export const SERIES: Record<"en" | "es", { title: string; episodes: { n: number; title: string; lines: [who: string, line: string][]; task: string; taskSay: string }[] }> = {
  es: {
    title: "El piso de Lavapiés",
    episodes: [
      { n: 1, title: "La llegada", lines: [["Lucía", "¡Hola! Tú debes de ser Alex."], ["Alex", "Sí, soy yo. Encantado."], ["Lucía", "Bienvenido al piso. Tu habitación es esa."]], task: "Introduce yourself to Lucía.", taskSay: "Hola, soy Alex. Encantado." },
      { n: 2, title: "La compra", lines: [["Marcos", "Alex, ¿vienes al mercado?"], ["Alex", "Vale. ¿Qué necesitamos?"], ["Marcos", "Pan, tomates y café."]], task: "Ask what you need to buy.", taskSay: "¿Qué necesitamos?" },
      { n: 3, title: "La cena", lines: [["Inés", "¿Cenamos juntos esta noche?"], ["Alex", "¡Genial! ¿Qué hago yo?"], ["Inés", "Tú, la ensalada."]], task: "Offer to make something.", taskSay: "Yo hago la ensalada." },
      { n: 4, title: "El problema", lines: [["Lucía", "Alex, no hay agua caliente."], ["Alex", "¿Llamamos al casero?"], ["Lucía", "Sí, llámalo tú, por favor."]], task: "Suggest calling the landlord.", taskSay: "¿Llamamos al casero?" },
      { n: 5, title: "La llamada", lines: [["Casero", "¿Dígame?"], ["Alex", "Hola, llamo del piso de Lavapiés. No hay agua caliente."], ["Casero", "Mañana voy."]], task: "Explain the problem on the phone.", taskSay: "No hay agua caliente." },
      { n: 6, title: "La fiesta", lines: [["Marcos", "¡Sorpresa! ¡Feliz cumpleaños, Alex!"], ["Alex", "¡No me lo puedo creer! ¡Gracias!"], ["Inés", "¡Que cumplas muchos más!"]], task: "Thank your flatmates for the party.", taskSay: "¡Muchas gracias a todos!" },
    ],
  },
  en: {
    title: "The flat in Camden",
    episodes: [
      { n: 1, title: "La llegada", lines: [["Amy", "Hi! You must be Alex."], ["Alex", "Yes, that's me. Nice to meet you."], ["Amy", "Welcome! That's your room."]], task: "Preséntate a Amy.", taskSay: "Hi, I'm Alex. Nice to meet you." },
      { n: 2, title: "La compra", lines: [["Ben", "Alex, are you coming to the shop?"], ["Alex", "Sure. What do we need?"], ["Ben", "Bread, milk and teabags."]], task: "Pregunta qué hay que comprar.", taskSay: "What do we need?" },
      { n: 3, title: "La cena", lines: [["Chloe", "Shall we have dinner together tonight?"], ["Alex", "Great! What shall I do?"], ["Chloe", "You do the salad."]], task: "Ofrécete a preparar algo.", taskSay: "I'll make the salad." },
      { n: 4, title: "El problema", lines: [["Amy", "Alex, there's no hot water."], ["Alex", "Shall we call the landlord?"], ["Amy", "Yes, could you call him?"]], task: "Propón llamar al casero.", taskSay: "Shall we call the landlord?" },
      { n: 5, title: "La llamada", lines: [["Landlord", "Hello?"], ["Alex", "Hi, I'm calling from the flat in Camden. There's no hot water."], ["Landlord", "I'll come tomorrow."]], task: "Explica el problema por teléfono.", taskSay: "There's no hot water." },
      { n: 6, title: "La fiesta", lines: [["Ben", "Surprise! Happy birthday, Alex!"], ["Alex", "I can't believe it! Thanks!"], ["Chloe", "Many happy returns!"]], task: "Da las gracias por la fiesta.", taskSay: "Thanks so much, everyone!" },
    ],
  },
};

// ---------- #20 Original chants (call and response, to a beat) ----------
export const CHANTS: Record<"en" | "es", { id: string; title: string; lines: string[] }[]> = {
  es: [
    { id: "ser", title: "Ser: who I am", lines: ["Yo soy, tú eres", "él es, ella es", "nosotros somos", "vosotros sois", "y ellos son"] },
    { id: "estar", title: "Estar: how and where", lines: ["Yo estoy en casa", "tú estás cansado", "ella está contenta", "estamos aquí", "¡y están allí!"] },
    { id: "days", title: "The days", lines: ["Lunes, martes", "miércoles, jueves", "viernes, sábado", "¡y domingo!"] },
    { id: "numbers", title: "Count to ten", lines: ["Uno, dos, tres", "cuatro, cinco, seis", "siete, ocho, nueve", "¡y diez!"] },
    { id: "cafe", title: "At the bar", lines: ["Un café, por favor", "¿con leche? Sí, con leche", "¿y para comer?", "¡una tostada!"] },
    { id: "hola", title: "Hello and goodbye", lines: ["Hola, ¿qué tal?", "Muy bien, ¿y tú?", "Hasta luego", "¡hasta mañana!"] },
  ],
  en: [
    { id: "be", title: "To be: soy, eres, es", lines: ["I am, you are", "he is, she is", "we are", "they are", "and it is!"] },
    { id: "have", title: "Have got", lines: ["I've got a bag", "you've got a key", "she's got a phone", "we've got the tea!"] },
    { id: "days", title: "Los días", lines: ["Monday, Tuesday", "Wednesday, Thursday", "Friday, Saturday", "and Sunday!"] },
    { id: "numbers", title: "Hasta diez", lines: ["One, two, three", "four, five, six", "seven, eight, nine", "and ten!"] },
    { id: "cafe", title: "En la cafetería", lines: ["A cup of tea, please", "milk? Yes, please", "anything else?", "some toast, please!"] },
    { id: "hello", title: "Hola y adiós", lines: ["Hello, how are you?", "Fine, thanks, and you?", "See you later", "see you soon!"] },
  ],
};

// ---------- #5 Say it without the word: group cards ----------
export const TABOO: Record<"en" | "es", { word: string; banned: string[] }[]> = {
  es: [
    { word: "la playa", banned: ["mar", "arena", "agua"] },
    { word: "el café", banned: ["beber", "taza", "leche"] },
    { word: "el tren", banned: ["estación", "viajar", "vía"] },
    { word: "el médico", banned: ["enfermo", "hospital", "doctor"] },
    { word: "el verano", banned: ["calor", "sol", "julio"] },
    { word: "la cocina", banned: ["comer", "cocinar", "casa"] },
    { word: "el perro", banned: ["animal", "gato", "ladrar"] },
    { word: "el colegio", banned: ["clase", "profesor", "niños"] },
    { word: "el cumpleaños", banned: ["fiesta", "tarta", "años"] },
    { word: "el paraguas", banned: ["lluvia", "llover", "agua"] },
    { word: "el móvil", banned: ["llamar", "teléfono", "mensaje"] },
    { word: "el mercado", banned: ["comprar", "fruta", "puesto"] },
  ],
  en: [
    { word: "the beach", banned: ["sea", "sand", "water"] },
    { word: "coffee", banned: ["drink", "cup", "milk"] },
    { word: "the train", banned: ["station", "travel", "track"] },
    { word: "the doctor", banned: ["ill", "hospital", "GP"] },
    { word: "summer", banned: ["hot", "sun", "July"] },
    { word: "the kitchen", banned: ["eat", "cook", "house"] },
    { word: "a dog", banned: ["animal", "cat", "bark"] },
    { word: "school", banned: ["class", "teacher", "children"] },
    { word: "a birthday", banned: ["party", "cake", "years"] },
    { word: "an umbrella", banned: ["rain", "wet", "water"] },
    { word: "a phone", banned: ["call", "mobile", "message"] },
    { word: "the market", banned: ["buy", "fruit", "stall"] },
  ],
};

// ---------- #11 Learning together at home (two generations) ----------
export const TOGETHER: Record<"en" | "es", { icon: string; title: string; how: string; say: string[] }[]> = {
  es: [
    { icon: "👵", title: "Teach-back", how: "The child learns a phrase in the app, then teaches it to the grandparent. The grandparent asks it back.", say: ["¿Cómo se dice…?", "Otra vez, por favor.", "¡Muy bien!"] },
    { icon: "🍳", title: "Cook and say", how: "Make something simple together. Name each thing in Spanish as you use it.", say: ["Pásame la sal, por favor.", "¿Está rico?", "¡Qué rico!"] },
    { icon: "📷", title: "When I was little", how: "The older one tells one thing about when they were young; the younger one asks a question back.", say: ["Cuando era pequeño…", "¿Y qué hacías?", "¿Dónde vivías?"] },
    { icon: "🎲", title: "Family dice", how: "Print the question cube from Cut and make and take turns at the table.", say: ["¿Qué te gusta hacer?", "¿Y a ti?", "A mí también."] },
    { icon: "🎵", title: "Chant together", how: "Do a chant at the speed of the slower speaker, then the faster one.", say: ["Lunes, martes…", "¡Otra vez!", "¡Más rápido!"] },
    { icon: "🛒", title: "Shopping list", how: "Say the week's shopping list in Spanish before going out.", say: ["Necesitamos pan.", "¿Algo más?", "Y leche."] },
  ],
  en: [
    { icon: "👵", title: "Enséñale", how: "El niño aprende una frase en la app y se la enseña al abuelo, que se la pregunta de vuelta.", say: ["How do you say…?", "Again, please.", "Well done!"] },
    { icon: "🍳", title: "Cocinar y decir", how: "Preparad algo sencillo juntos. Nombrad cada cosa en inglés al usarla.", say: ["Pass the salt, please.", "Is it nice?", "It's delicious!"] },
    { icon: "📷", title: "Cuando era pequeño", how: "El mayor cuenta una cosa de cuando era joven; el pequeño le hace una pregunta.", say: ["When I was little…", "What did you do?", "Where did you live?"] },
    { icon: "🎲", title: "El dado familiar", how: "Imprime el cubo de preguntas de Recorta y monta y jugad por turnos en la mesa.", say: ["What do you like doing?", "What about you?", "Me too."] },
    { icon: "🎵", title: "Cantar juntos", how: "Haced un ritmo a la velocidad del más lento y luego del más rápido.", say: ["Monday, Tuesday…", "Again!", "Faster!"] },
    { icon: "🛒", title: "La lista de la compra", how: "Decid en inglés la lista de la compra antes de salir.", say: ["We need some bread.", "Anything else?", "And some milk."] },
  ],
};

// ---------- #8 Goal tracks ----------
export type TrackStep = { href: string; label: Two; mins: number };
export type Track = { id: string; icon: string; title: Two; line: Two; steps: { es: TrackStep[]; en: TrackStep[] } };
const L = (href: string, en: string, es: string, mins = 10): TrackStep => ({ href, label: { en, es }, mins });
export const TRACKS: Track[] = [
  {
    id: "holiday",
    icon: "🏖️",
    title: { en: "A holiday", es: "Unas vacaciones" },
    line: { en: "Cafés, the way, shops and problems on the road.", es: "Cafeterías, el camino, tiendas y problemas por el camino." },
    steps: {
      es: [L("/spanish/es01", "First conversation", "Primera conversación"), L("/spanish/es10", "At the café", "En la cafetería"), L("/day?c=es", "A day in Madrid", "Un día en Madrid", 20), L("/spanish/es11", "Asking the way", "Preguntar el camino"), L("/real-life/es-twist-card?c=es", "Card declined", "Te rechazan la tarjeta", 5), L("/gym/sprint?c=es", "Number sprints", "Sprints de números", 5), L("/real-life/es-twist-train?c=es", "Train cancelled", "Tren cancelado", 5)],
      en: [L("/lesson/l01", "First conversation", "Primera conversación"), L("/lesson/l04", "At the café", "En la cafetería"), L("/day", "A day in London", "Un día en Londres", 20), L("/direcciones", "Asking the way", "Preguntar el camino"), L("/real-life/en-twist-card", "Card declined", "Te rechazan la tarjeta", 5), L("/gym/sprint", "Number sprints", "Sprints de números", 5), L("/real-life/en-twist-train", "Train cancelled", "Tren cancelado", 5)],
    },
  },
  {
    id: "moving",
    icon: "📦",
    title: { en: "Moving abroad", es: "Mudarme" },
    line: { en: "A flat, the doctor's, the bank, neighbours.", es: "Un piso, el médico, el banco, los vecinos." },
    steps: {
      es: [L("/spanish/es01", "First conversation", "Primera conversación"), L("/real-life/es-moving-flat?c=es", "Viewing a flat", "Ver un piso", 5), L("/real-life/es-moving-doctor?c=es", "The health centre", "El centro de salud", 5), L("/real-life/es-moving-bank?c=es", "The bank", "El banco", 5), L("/real-life/es-moving-neighbour?c=es", "A neighbour", "Un vecino", 5), L("/spanish/esr1", "At the chemist's", "En la farmacia"), L("/gym/three-ways?c=es", "Polite and casual", "Formal e informal", 5)],
      en: [L("/lesson/l01", "First conversation", "Primera conversación"), L("/real-life/en-moving-flat", "Viewing a flat", "Ver un piso", 5), L("/real-life/en-moving-doctor", "Registering with a GP", "Apuntarte al médico", 5), L("/real-life/en-moving-bank", "The bank", "El banco", 5), L("/real-life/en-moving-neighbour", "A neighbour", "Un vecino", 5), L("/lesson/rescue-gp", "At the GP", "En el médico"), L("/gym/three-ways", "Polite and casual", "Formal e informal", 5)],
    },
  },
  {
    id: "work",
    icon: "🧰",
    title: { en: "A job", es: "Un trabajo" },
    line: { en: "Serving, caring, building, the office, and the phone.", es: "Atender, cuidar, construir, la oficina y el teléfono." },
    steps: {
      es: [L("/real-life/es-work-hospitality?c=es", "Serving tables", "Atender mesas", 5), L("/real-life/es-work-care?c=es", "Care work", "Cuidar", 5), L("/real-life/es-work-trades?c=es", "On site", "En la obra", 5), L("/real-life/es-work-office?c=es", "The office", "La oficina", 5), L("/gym/sprint?c=es", "Times and numbers", "Horas y números", 5), L("/gym/noise?c=es", "Hearing in noise", "Oír con ruido", 5)],
      en: [L("/real-life/en-work-hospitality", "Serving tables", "Atender mesas", 5), L("/real-life/en-work-care", "Care work", "Cuidar", 5), L("/real-life/en-work-trades", "On site", "En la obra", 5), L("/real-life/en-work-office", "The office", "La oficina", 5), L("/gym/sprint", "Times and numbers", "Horas y números", 5), L("/gym/noise", "Hearing in noise", "Oír con ruido", 5)],
    },
  },
  {
    id: "study",
    icon: "🎓",
    title: { en: "A year of study abroad", es: "Un año de estudios fuera" },
    line: { en: "Classes, flatmates, opinions and the phone.", es: "Clases, compañeros de piso, opiniones y el teléfono." },
    steps: {
      es: [L("/spanish/esx3", "Meeting people", "Conocer a gente"), L("/series?c=es", "The flat series", "La serie del piso", 15), L("/branch/es-br-opinion?c=es", "Say what you think", "Di lo que piensas", 5), L("/make/es-dominoes-basics?c=es", "Dominoes with classmates", "Dominó con compañeros", 10), L("/gym/shadow?c=es", "Shadowing", "Sombra", 5), L("/natural?c=es", "Natural conversations", "Conversaciones naturales")],
      en: [L("/lesson/enh42", "Keeping a conversation going", "Mantener una conversación"), L("/series", "The flat series", "La serie del piso", 15), L("/branch/en-br-opinion", "Say what you think", "Di lo que piensas", 5), L("/make/en-dominoes-basics", "Dominoes with classmates", "Dominó con compañeros", 10), L("/gym/shadow", "Shadowing", "Sombra", 5), L("/natural", "Natural conversations", "Conversaciones naturales")],
    },
  },
];
