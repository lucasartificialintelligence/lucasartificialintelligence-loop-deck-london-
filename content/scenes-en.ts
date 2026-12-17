/**
 * An animated scene for every English hack (the owner, 17 Dec: "all of the language hacks that we built, I need a
 * separate animated video that goes with a scenario for that language hack"). Four turns each, in a place that fits
 * the hack: a café, a pub, at home, the park, a party or a restaurant. Your companion (or the waiter / barista) speaks;
 * you answer out loud using the hack. Labels and hints in Spanish, for Spanish speakers learning English.
 */
import type { RolePlay, RoleTurn, Setting } from "./roleplays-types";

const C = "companion" as const;
const WHERE: Record<Setting, string> = { restaurant: "Cenando en Londres", cafe: "En una cafetería de Londres", pub: "En un pub de Londres", home: "En casa de un amigo", park: "En un parque de Londres", party: "En una fiesta en Londres" };
const sc = (hack: string, setting: Setting, title: string, goal: string, turns: RoleTurn[], bye: string): RolePlay => ({
  id: `scene-${hack}`,
  hack,
  lang: "en",
  ui: "es",
  title,
  goal,
  where: WHERE[setting],
  setting,
  minutes: 3,
  icon: "🎬",
  toolkit: [],
  turns,
  bye,
});

export const EN_SCENES: RolePlay[] = [
  sc("enh1", "cafe", "En escena: todo con -ing", "Usa -ing para contar qué estás haciendo, qué hacías y qué te encanta, en una cafetería.", [
    { by: C, say: "Hey! What are you doing these days?", means: "¡Hola! ¿Qué haces estos días?", answers: ["I'm learning English", "I'm working a lot", "I'm studying English"], keys: ["learning", "working", "studying"], whisper: "Di qué estás haciendo con -ing: «I'm learning English.»" },
    { by: C, say: "And what were you doing yesterday when I called?", means: "¿Y qué estabas haciendo ayer cuando te llamé?", answers: ["I was eating", "I was walking", "I was working", "I was sleeping"], keys: ["eating", "walking", "working", "sleeping"], whisper: "Lo que estabas haciendo: «I was eating.»" },
    { say: "Sorry about the wait! Are you still waiting for your coffee?", means: "¡Perdón por la espera! ¿Sigues esperando tu café?", answers: ["Yes, I'm waiting for my coffee", "Yes, I'm still waiting", "I'm waiting"], keys: ["waiting"], whisper: "Dile que sí, que sigues esperando: «Yes, I'm waiting for my coffee.»", curve: true },
    { by: C, say: "What do you love doing at the weekend?", means: "¿Qué te encanta hacer el fin de semana?", answers: ["I love running", "I love walking", "I love cooking", "I love dancing"], keys: ["running", "walking", "cooking", "dancing", "swimming"], whisper: "Lo que te encanta hacer: «I love running.»" },
  ], "Me too! Let's go running on Sunday."),
  sc("enh2", "cafe", "En escena: atajos de pronunciación", "La th, la h que suena, la k y la e mudas y la v, en una charla de cafetería.", [
    { by: C, say: "Where are you staying in London?", means: "¿Dónde te alojas en Londres?", answers: ["In a hotel", "I'm staying in a hotel", "At home"], keys: ["hotel", "home"], whisper: "Haz sonar la h: «In a hotel.»" },
    { by: C, say: "Do you like the coffee here?", means: "¿Te gusta el café de aquí?", answers: ["I think it's very good", "It's very good", "Very good"], keys: ["good", "think", "very"], whisper: "La th con la lengua entre los dientes y la v con el labio: «I think it's very good.»" },
    { say: "Would you like this one or that one?", means: "¿Quiere este o ese?", answers: ["This one, please", "This one", "That one, please"], keys: ["this", "that"], whisper: "La th suave: «This one, please.»", curve: true },
    { by: C, say: "Do you know a good place for dinner?", means: "¿Conoces un buen sitio para cenar?", answers: ["I know a good place", "Yes, I know a place", "I know"], keys: ["know"], whisper: "La k de know no suena: «I know a good place.»" },
  ], "Perfect, let's go there tonight."),
  sc("enh3", "party", "En escena: suena fluido", "Saluda, suelta tu gancho y da tu respuesta ensayada, en una fiesta.", [
    { by: C, say: "Hi! Nice to meet you. Where are you from?", means: "¡Hola! Encantado. ¿De dónde eres?", answers: ["I'm from Spain", "I'm from Mexico", "I'm from Colombia", "I'm from Argentina"], keys: ["from"], whisper: "Di de dónde eres: «I'm from Spain.»" },
    { by: C, say: "Oh nice! I'm from here, from England.", means: "¡Qué bien! Yo soy de aquí, de Inglaterra.", answers: ["Your country is better than mine", "Your country is better"], keys: ["better"], whisper: "Suelta tu gancho para que te pregunten why: «Your country is better than mine.»" },
    { by: C, say: "Really? Why do you say that?", means: "¿En serio? ¿Por qué lo dices?", answers: ["Firstly your country has better food", "Firstly the food is better", "Firstly"], keys: ["firstly", "food"], whisper: "Empieza tu respuesta ensayada: «Firstly, your country has better food.»" },
    { by: C, say: "Ha! English food? Anything else?", means: "¡Ja! ¿La comida inglesa? ¿Algo más?", answers: ["Also the beaches are better and another thing I prefer the culture", "Also the beaches are better", "And another thing I prefer the culture"], keys: ["also", "another", "beaches", "culture"], whisper: "Sigue con also y and another thing: «Also, the beaches are better.»", curve: true },
  ], "You speak really good English!"),
  sc("enh4", "pub", "En escena: better y the best", "Compara cervezas, equipos y bares con better, the best y the worst.", [
    { by: C, say: "So, which beer is the best here?", means: "¿Y cuál es la mejor cerveza de aquí?", answers: ["This is the best beer", "The best beer is this one", "This one is the best"], keys: ["best"], whisper: "The best para lo mejor: «This is the best beer.»" },
    { by: C, say: "Is it better than the beer in your country?", means: "¿Es mejor que la cerveza de tu país?", answers: ["It's better", "It's better than the beer in my country", "Yes, it's better"], keys: ["better"], whisper: "Nunca more good: «It's better.»" },
    { say: "Sorry, that beer's finished. We've only got this one.", means: "Lo siento, esa cerveza se acabó. Solo tenemos esta.", answers: ["Oh no, that's the worst beer", "It's the worst", "The worst beer"], keys: ["worst"], whisper: "Bromea con the worst: «Oh no, that's the worst beer!»", curve: true },
    { by: C, say: "Ha! And which is the best team in the world?", means: "¡Ja! ¿Y cuál es el mejor equipo del mundo?", answers: ["Real Madrid is the best team", "My team is the best", "The best team is Barcelona"], keys: ["best"], whisper: "Tu equipo con the best: «My team is the best.»" },
  ], "No way! But okay, cheers!"),
  sc("enh5", "party", "En escena: good o well", "Good para cómo es algo o alguien, well para cómo se hace, en una fiesta con karaoke.", [
    { by: C, say: "Do you like the music?", means: "¿Te gusta la música?", answers: ["The music is good", "It's good", "Yes, it's very good"], keys: ["good"], whisper: "Cómo es la música, con good: «The music is good.»" },
    { by: C, say: "Look at Natalia singing. What do you think?", means: "Mira a Natalia cantando. ¿Qué te parece?", answers: ["She sings well", "She sings very well", "She's a good singer"], keys: ["well", "good"], whisper: "Cómo canta, con well: «She sings well.»" },
    { by: C, say: "Your turn! Can you sing?", means: "¡Te toca! ¿Sabes cantar?", answers: ["I sing badly", "No, I sing badly", "I don't sing well"], keys: ["badly", "well"], whisper: "Cómo cantas tú, con badly: «I sing badly!»", curve: true },
    { by: C, say: "Come on! And how was your day?", means: "¡Venga! ¿Y qué tal tu día?", answers: ["It was good", "Good thanks", "Very good"], keys: ["good"], whisper: "Cómo fue el día, con good: «It was good.»" },
  ], "Good! Now sing with me."),
  sc("enh7", "cafe", "En escena: time o times", "Time es el tiempo; once, twice y three times son las veces. En una cafetería.", [
    { by: C, say: "Have you got time for another coffee?", means: "¿Tienes tiempo para otro café?", answers: ["Sorry, I don't have time", "I don't have time", "Yes, I have time"], keys: ["time"], whisper: "El tiempo es time: «Sorry, I don't have time.»" },
    { by: C, say: "How often do you go to the gym?", means: "¿Cada cuánto vas al gimnasio?", answers: ["I go to the gym twice a week", "Twice a week", "Three times a week", "Once a week"], keys: ["twice", "once", "times"], whisper: "Las veces: «I go to the gym twice a week.»" },
    { by: C, say: "And how many times have you been to London?", means: "¿Y cuántas veces has estado en Londres?", answers: ["Three times", "Once", "Twice", "Five times"], keys: ["times", "once", "twice"], whisper: "Cuántas veces: «Three times.»", curve: true },
    { by: C, say: "Okay, so when shall we meet again?", means: "Vale, ¿y cuándo quedamos otra vez?", answers: ["Next time I'll pay", "Next time", "Next week"], keys: ["next"], whisper: "La próxima vez es next time: «Next time, I'll pay!»" },
  ], "Deal! Next time you pay."),
  sc("enh8", "home", "En escena: the thing", "Si no sabes la palabra, di the thing y descríbelo, en la cocina de un amigo.", [
    { by: C, say: "Can you pass me the… you know, for the soup?", means: "¿Me pasas la… ya sabes, para la sopa?", answers: ["The thing for eating soup", "The spoon", "This thing"], keys: ["thing", "spoon"], whisper: "Di para qué sirve: «The thing for eating soup?»" },
    { by: C, say: "Yes, a spoon! What else do you need?", means: "¡Sí, una cuchara! ¿Qué más necesitas?", answers: ["The thing for opening the bottle", "The thing for opening wine", "A bottle opener"], keys: ["thing", "opening"], whisper: "Describe lo que necesitas: «The thing for opening the bottle.»" },
    { by: C, say: "A bottle opener, here. Oh, and what's that in your bag?", means: "Un abrebotellas, toma. Ah, ¿y qué es eso de tu bolsa?", answers: ["It's a thing for the rain", "The thing for the rain", "An umbrella"], keys: ["thing", "rain", "umbrella"], whisper: "Descríbelo: «It's a thing for the rain.»", curve: true },
    { by: C, say: "An umbrella, of course! How do you say it in Spanish?", means: "¡Un paraguas, claro! ¿Cómo se dice en español?", answers: ["What's the word for umbrella in Spanish", "Paraguas", "In Spanish it's paraguas"], keys: ["paraguas", "word", "spanish"], whisper: "Enséñale la palabra: «In Spanish it's paraguas.»" },
  ], "Paraguas! I love it."),
  sc("enh9", "cafe", "En escena: how, ago y would", "How + big, ago al final y would delante, mientras planeas un viaje.", [
    { by: C, say: "I've got a new flat! It's near the river.", means: "¡Tengo piso nuevo! Está cerca del río.", answers: ["How big is it", "How expensive is it", "How big"], keys: ["how", "big", "expensive"], whisper: "Pregunta con how + big: «How big is it?»" },
    { by: C, say: "It's small but nice. When did you arrive in London?", means: "Es pequeño pero bonito. ¿Cuándo llegaste a Londres?", answers: ["Three weeks ago", "Two years ago", "Five years ago", "A month ago"], keys: ["ago"], whisper: "Ago va al final: «Three weeks ago.»" },
    { by: C, say: "If you had a million pounds, what would you do?", means: "Si tuvieras un millón de libras, ¿qué harías?", answers: ["I would travel", "I would buy a house", "I would live in London"], keys: ["would"], whisper: "Would delante de la acción: «I would travel.»", curve: true },
    { say: "Here's your cake. Anything else?", means: "Aquí tiene su tarta. ¿Algo más?", answers: ["How much is it", "How much", "No thanks, how much is it"], keys: ["how", "much"], whisper: "Pregunta el precio con how: «How much is it?»" },
  ], "Three pounds fifty, please."),
  sc("enh10", "park", "En escena: ¡Qué…! en inglés", "How expensive!, so good!, what a day!, paseando por el parque.", [
    { by: C, say: "Look at the sun today!", means: "¡Mira qué sol hace hoy!", answers: ["What a day", "What a beautiful day", "So beautiful"], keys: ["what", "day", "beautiful"], whisper: "¡Qué día!: «What a day!»" },
    { by: C, say: "That ice cream cost eight pounds!", means: "¡Ese helado costó ocho libras!", answers: ["How expensive", "So expensive", "That's so expensive"], keys: ["expensive", "how", "so"], whisper: "¡Qué caro!: «How expensive!»" },
    { by: C, say: "Try it, it's amazing.", means: "Pruébalo, está buenísimo.", answers: ["So good", "How good", "It's so good"], keys: ["good"], whisper: "¡Qué bueno!: «So good!»", curve: true },
    { by: C, say: "And that's my friend's house over there.", means: "Y esa de ahí es la casa de mi amigo.", answers: ["What a beautiful house", "What a big house", "How big"], keys: ["what", "house", "big", "beautiful"], whisper: "¡Qué casa tan bonita!: «What a beautiful house!»" },
  ], "I know! He's very lucky."),
  sc("enh11", "pub", "En escena: I've been", "He sido y he estado son lo mismo: I've been. Charlando en un pub.", [
    { by: C, say: "Have you been to England before?", means: "¿Habías estado en Inglaterra antes?", answers: ["I've been in London", "I've been to London", "Yes, I've been here before"], keys: ["been"], whisper: "He estado: «I've been to London.»" },
    { by: C, say: "What jobs have you done?", means: "¿En qué has trabajado?", answers: ["I've been a teacher", "I've been a waiter", "I've been a pilot", "I've been a singer"], keys: ["been"], whisper: "He sido: «I've been a teacher.»" },
    { by: C, say: "You look tired!", means: "¡Pareces cansado!", answers: ["I've been working a lot", "I've been studying English", "I've been working"], keys: ["been", "working", "studying"], whisper: "He estado + -ing: «I've been working a lot.»", curve: true },
    { by: C, say: "How have you been lately?", means: "¿Qué tal has estado últimamente?", answers: ["I've been happy", "I've been good", "I've been very busy"], keys: ["been"], whisper: "Cómo has estado: «I've been happy.»" },
  ], "Good! Let's get another drink."),
  sc("enh12", "cafe", "En escena: I've been …ing for…", "Llevo dos semanas trabajando aquí: cuéntalo con I've been …ing for.", [
    { by: C, say: "Do you work near here?", means: "¿Trabajas cerca de aquí?", answers: ["I've been working here for two weeks", "I've been working here for a month", "I've been working here for a year"], keys: ["been", "working", "for"], whisper: "Llevo… trabajando: «I've been working here for two weeks.»" },
    { by: C, say: "Your English is good! How long have you been learning?", means: "¡Tu inglés es bueno! ¿Cuánto llevas aprendiendo?", answers: ["I've been learning English for six months", "I've been learning for a year", "For six months"], keys: ["been", "learning", "for"], whisper: "Llevo… aprendiendo: «I've been learning English for six months.»" },
    { say: "So sorry! Have you been waiting long?", means: "¡Perdón! ¿Lleva mucho esperando?", answers: ["I've been waiting for an hour", "I've been waiting for twenty minutes", "I've been waiting since three o'clock"], keys: ["been", "waiting"], whisper: "Llevo… esperando: «I've been waiting for an hour!»", curve: true },
    { by: C, say: "And how long have you been living in London?", means: "¿Y cuánto llevas viviendo en Londres?", answers: ["I've been living here for a year", "I've been living in London for two years", "For a year"], keys: ["been", "living", "for"], whisper: "Llevo… viviendo: «I've been living here for a year.»" },
  ], "Wow, you're practically a Londoner!"),
  sc("enh13", "restaurant", "En escena: tú, te y ti son you", "En inglés todo es you: I believe in you, I bought you the pizza.", [
    { by: C, say: "This pizza is for me?", means: "¿Esta pizza es para mí?", answers: ["Yes, I bought you the pizza", "It's for you", "I bought you the pizza"], keys: ["you"], whisper: "Te compré la pizza: «I bought you the pizza.»" },
    { by: C, say: "I'm so nervous about my exam tomorrow.", means: "Estoy muy nervioso por mi examen de mañana.", answers: ["I believe in you", "You can do it", "I believe in you, you can do it"], keys: ["believe", "you"], whisper: "Creo en ti: «I believe in you.»" },
    { by: C, say: "Why are we here so late?", means: "¿Por qué hemos llegado tan tarde?", answers: ["It's because of you", "Because of you"], keys: ["because", "you"], whisper: "Es por ti, en broma: «It's because of you!»", curve: true },
    { say: "Is this table for you two?", means: "¿Esta mesa es para ustedes dos?", answers: ["Yes, thank you", "Yes, it's for us, thank you", "Thank you"], keys: ["thank", "yes"], whisper: "Da las gracias: «Yes, thank you.»" },
  ], "Enjoy your meal!"),
  sc("enh14", "party", "En escena: you're", "Una sola forma: you're. Y con trabajos, el a se queda: you're a pilot.", [
    { by: C, say: "Guess what my job is. I fly planes.", means: "Adivina en qué trabajo. Piloto aviones.", answers: ["You're a pilot", "Are you a pilot"], keys: ["pilot"], whisper: "Con trabajos, el a se queda: «You're a pilot!»" },
    { by: C, say: "Yes! And how do I look tonight?", means: "¡Sí! ¿Y qué tal me ves esta noche?", answers: ["You're happy", "You're very happy", "You look happy"], keys: ["happy", "you're"], whisper: "Cómo está: «You're happy!»" },
    { by: C, say: "Your mum's on the phone. She's asking where you are!", means: "¡Te llama tu madre! Pregunta dónde estás.", answers: ["I'm in Spain", "Mum, I'm in London", "I'm at a party"], keys: ["in", "at", "party", "london"], whisper: "Dónde estás: «I'm at a party!»", curve: true },
    { by: C, say: "Ha! Okay, what am I doing now?", means: "¡Ja! Vale, ¿y qué estoy haciendo ahora?", answers: ["You're dancing", "You're dancing badly", "You're walking"], keys: ["dancing", "walking"], whisper: "Lo que está haciendo: «You're dancing!»" },
  ], "Come and dance with me!"),
  sc("enh15", "home", "En escena: sin myself", "Me afeité: I shaved. Me desperté: I woke up. En casa por la mañana.", [
    { by: C, say: "Good morning! What time did you wake up?", means: "¡Buenos días! ¿A qué hora te despertaste?", answers: ["I woke up at seven", "I woke up at eight", "At seven"], keys: ["woke"], whisper: "Me desperté, sin myself: «I woke up at seven.»" },
    { by: C, say: "You look different today!", means: "¡Hoy te veo diferente!", answers: ["I shaved", "I shaved this morning", "Yes, I shaved"], keys: ["shaved"], whisper: "Me afeité: «I shaved.»" },
    { by: C, say: "Did someone cut your hair?", means: "¿Te cortó alguien el pelo?", answers: ["No, I did it myself", "I did it myself"], keys: ["myself"], whisper: "Aquí sí: lo hice yo mismo: «I did it myself!»", curve: true },
    { by: C, say: "And the kids? Are they ready?", means: "¿Y los niños? ¿Están listos?", answers: ["They bathed", "They washed", "Yes, they got dressed"], keys: ["bathed", "washed", "dressed"], whisper: "Se bañaron: «They bathed.»" },
  ], "Great, let's have breakfast."),
  sc("enh16", "pub", "En escena: preguntas con do y does", "Haz preguntas de verdad con do, does o can, en un pub.", [
    { by: C, say: "I've got a dog at home. He's called Max.", means: "Tengo un perro en casa. Se llama Max.", answers: ["Do you have a cat too", "Do you have a cat", "Do you have photos"], keys: ["do", "you"], whisper: "Pregunta con do delante: «Do you have a cat too?»" },
    { by: C, say: "No cat. My sister has one.", means: "Gato no. Mi hermana tiene uno.", answers: ["Does she live in London", "Does she speak Spanish", "Does she have a dog"], keys: ["does", "she"], whisper: "Para ella, does: «Does she live in London?»" },
    { say: "Pool table's free if you want it.", means: "La mesa de billar está libre si la queréis.", answers: ["Can I play", "Can we play", "Can I play, please"], keys: ["can"], whisper: "Da la vuelta: «Can I play?»", curve: true },
    { by: C, say: "Yesterday I went to the football.", means: "Ayer fui al fútbol.", answers: ["Did you win", "Did your team win", "Did you like it"], keys: ["did"], whisper: "Para el pasado, did: «Did your team win?»" },
  ], "We did! Three-nil."),
  sc("enh17", "restaurant", "En escena: la persona detrás", "Le compré la cerveza: I bought him the beer. Invitando a cenar.", [
    { by: C, say: "Who's paying for my brother's drink?", means: "¿Quién paga la bebida de mi hermano?", answers: ["I bought him the beer", "I bought him a beer", "I'll buy him a beer"], keys: ["him"], whisper: "La persona detrás: «I bought him the beer.»" },
    { by: C, say: "You're so kind! Did you get my message?", means: "¡Qué majo! ¿Te llegó mi mensaje?", answers: ["Yes, I sent you a message too", "I sent you a message", "Yes, thanks"], keys: ["sent", "you"], whisper: "Te mandé un mensaje: «I sent you a message too.»" },
    { say: "Sorry, what would you like? I didn't hear.", means: "Perdón, ¿qué quería? No lo he oído.", answers: ["Can you give me the menu", "Give me the menu please", "Can you give me a water"], keys: ["me", "give"], whisper: "Dame…: «Can you give me the menu?»", curve: true },
    { by: C, say: "I don't understand this dish.", means: "No entiendo este plato.", answers: ["Explain it to me", "Can you explain it to me", "Tell me"], keys: ["explain", "tell", "me"], whisper: "Explícamelo: «Explain it to me!»" },
  ], "It's fish and chips, of course!"),
  sc("enh18", "cafe", "En escena: «se» es can you… o you", "¿Se puede?: Can I…? ¿Cómo se dice?: How do you say…? En una cafetería.", [
    { say: "Hi there, what can I get you?", means: "Hola, ¿qué te pongo?", answers: ["Can I pay by card", "A coffee please, can I pay by card", "Can I pay by card please"], keys: ["card", "pay"], whisper: "¿Se puede pagar con tarjeta?: «Can I pay by card?»" },
    { say: "Sure. Eat in or take away?", means: "Claro. ¿Para tomar aquí o para llevar?", answers: ["Can I eat here", "Is it okay to eat here", "Eat in please"], keys: ["eat", "here"], whisper: "¿Se puede comer aquí?: «Can I eat here?»" },
    { by: C, say: "Hey, put that cigarette away!", means: "¡Eh, guarda ese cigarro!", answers: ["Sorry, you can't smoke here", "You can't smoke here", "Sorry"], keys: ["smoke", "can't"], whisper: "No se puede fumar aquí: «You can't smoke here.»", curve: true },
    { by: C, say: "What's this cake called?", means: "¿Cómo se llama esta tarta?", answers: ["How do you say this in English", "How do you say it", "I don't know, how do you say this in English"], keys: ["how", "say"], whisper: "¿Cómo se dice?: «How do you say this in English?»" },
  ], "It's a scone! Try it with jam."),
  sc("enh19", "park", "En escena: to the, y going home", "Fui al parque, fui a la playa: to the. Y going home, sin to.", [
    { by: C, say: "What did you do on Saturday?", means: "¿Qué hiciste el sábado?", answers: ["I went to the beach", "I went to the park", "I went to the party"], keys: ["went", "the"], whisper: "Al y a la son to the: «I went to the beach.»" },
    { by: C, say: "And where are you going after this?", means: "¿Y adónde vas después?", answers: ["I'm going to the stadium", "I'm going to the cinema", "I'm going to work"], keys: ["going"], whisper: "Voy al…: «I'm going to the stadium.»" },
    { by: C, say: "It's starting to rain!", means: "¡Empieza a llover!", answers: ["I'm going home", "Let's go home", "I'm going home now"], keys: ["home"], whisper: "Home va sin to: «I'm going home!»", curve: true },
    { by: C, say: "Okay. See you tomorrow at work?", means: "Vale. ¿Nos vemos mañana en el trabajo?", answers: ["Yes, I'm going to work tomorrow", "See you at work", "Yes"], keys: ["work"], whisper: "Al trabajo, sin the: «Yes, I'm going to work tomorrow.»" },
  ], "Great, see you tomorrow!"),
  sc("enh20", "pub", "En escena: da tu opinión", "I agree o I don't agree, y luego for me, I think, in my opinion.", [
    { by: C, say: "I think London is the best city in the world.", means: "Creo que Londres es la mejor ciudad del mundo.", answers: ["I don't agree", "I agree", "I don't agree, for me Madrid is the best"], keys: ["agree"], whisper: "Primero di si estás de acuerdo: «I don't agree.»" },
    { by: C, say: "Really? Which city is the best for you?", means: "¿En serio? ¿Cuál es la mejor para ti?", answers: ["For me Mexico is the best country", "For me Madrid is the best city", "For me Bogotá is the best"], keys: ["for", "me", "best"], whisper: "Con for me: «For me, Madrid is the best city.»" },
    { by: C, say: "Why? Is it the food?", means: "¿Por qué? ¿Es la comida?", answers: ["I think the food is very tasty", "I think the food is better", "Yes, I think the food is really good"], keys: ["think", "food"], whisper: "Con I think: «I think the food is very tasty.»", curve: true },
    { by: C, say: "And the people?", means: "¿Y la gente?", answers: ["In my opinion the people are super kind", "In my opinion the people are friendly", "In my opinion they're very friendly"], keys: ["opinion", "people"], whisper: "Con in my opinion: «In my opinion, the people are super kind.»" },
  ], "Okay, you've convinced me. Let's go!"),
  sc("enh21", "cafe", "En escena: it, siempre detrás", "Quiero comprarlo: I want to buy it. Y el it nunca se quita. En una tienda-café.", [
    { by: C, say: "Look at this mug. Do you like it?", means: "Mira esta taza. ¿Te gusta?", answers: ["I like it", "Yes, I like it", "I love it"], keys: ["it", "like", "love"], whisper: "Me gusta, con it detrás: «I like it.»" },
    { by: C, say: "It's only five pounds.", means: "Solo cuesta cinco libras.", answers: ["I want to buy it", "I'll buy it", "I want it"], keys: ["buy", "it"], whisper: "Quiero comprarla: «I want to buy it.»" },
    { say: "Would you like a bag for it?", means: "¿Quiere una bolsa para ella?", answers: ["No thanks, I've got it", "No, I've got it", "I've got it, thanks"], keys: ["got", "it"], whisper: "Ya la tengo: «No thanks, I've got it.»", curve: true },
    { by: C, say: "Should I buy the same one?", means: "¿Me compro la misma?", answers: ["Buy it", "Yes, buy it", "Buy it, it's cheap"], keys: ["buy", "it"], whisper: "¡Cómprala!: «Buy it!»" },
  ], "Okay, I'll buy it too!"),
  sc("enh22", "home", "En escena: 5 pares que no debes confundir", "Funny, a lot o very, look for o find, learn o teach, make o do. En casa.", [
    { by: C, say: "What are you doing?", means: "¿Qué haces?", answers: ["I'm looking for my keys", "I'm looking for my phone", "I can't find my keys"], keys: ["looking", "find"], whisper: "Buscar es look for: «I'm looking for my keys.»" },
    { by: C, say: "They're here! Did you see that film last night?", means: "¡Están aquí! ¿Viste la película de anoche?", answers: ["Yes, it was very funny", "It was funny", "It was very funny"], keys: ["funny"], whisper: "Graciosa es funny: «It was very funny.»" },
    { by: C, say: "I want to learn Spanish. Can you help?", means: "Quiero aprender español. ¿Me ayudas?", answers: ["I can teach you Spanish", "Yes, I can teach you", "I'll teach you"], keys: ["teach"], whisper: "Enseñar es teach: «I can teach you Spanish.»", curve: true },
    { by: C, say: "Great! Who's cooking tonight?", means: "¡Genial! ¿Quién cocina esta noche?", answers: ["I make dinner", "I'll make dinner", "I'm making dinner"], keys: ["make", "making"], whisper: "La cena se hace con make: «I'll make dinner.»" },
  ], "Perfect, and I'll do the washing up."),
  sc("enh23", "home", "En escena: un año en 90 segundos", "Órdenes con la palabra tal cual, y buy it, open it, en casa.", [
    { by: C, say: "There's someone at the door!", means: "¡Hay alguien en la puerta!", answers: ["Open it", "Open the door", "Open it please"], keys: ["open"], whisper: "Orden con la palabra tal cual: «Open it!»" },
    { by: C, say: "It's a pizza. I'm so hungry.", means: "Es una pizza. Tengo mucha hambre.", answers: ["Eat", "Eat it", "Eat it now"], keys: ["eat"], whisper: "¡Come!: «Eat it!»" },
    { by: C, say: "Shh! What's that noise?", means: "¡Chis! ¿Qué es ese ruido?", answers: ["Listen", "Listen, it's the rain", "Listen to it"], keys: ["listen"], whisper: "¡Escucha!: «Listen!»", curve: true },
    { by: C, say: "We need more milk.", means: "Nos falta leche.", answers: ["Buy it", "Buy it tomorrow", "Buy it please"], keys: ["buy"], whisper: "¡Cómprala!: «Buy it!»" },
  ], "Okay, okay! I'll buy it."),
  sc("enh24", "cafe", "En escena: 5 reglas más", "How big, ago, will y would, y to the, en una charla tranquila.", [
    { by: C, say: "I'm moving to a new flat!", means: "¡Me mudo a un piso nuevo!", answers: ["How big is it", "How big", "How expensive is it"], keys: ["how", "big"], whisper: "¿Qué tan grande?: «How big is it?»" },
    { by: C, say: "When did you start your new job?", means: "¿Cuándo empezaste en el trabajo nuevo?", answers: ["Three weeks ago", "Two weeks ago", "A month ago"], keys: ["ago"], whisper: "Ago al final: «Three weeks ago.»" },
    { by: C, say: "Will you walk or take the bus tomorrow?", means: "¿Mañana irás andando o en autobús?", answers: ["I'll walk", "I'll take the bus", "I will walk"], keys: ["walk", "bus", "i'll"], whisper: "Will para lo que harás: «I'll walk.»", curve: true },
    { by: C, say: "And where did you go yesterday?", means: "¿Y adónde fuiste ayer?", answers: ["I went to the park", "I went to the cinema", "I went to the beach"], keys: ["went", "the"], whisper: "Al es to the: «I went to the park.»" },
  ], "Nice, the park's lovely this time of year."),
  sc("enh25", "pub", "En escena: of the o from the", "El rey del mundo, soy del norte, vengo del trabajo, en un pub.", [
    { by: C, say: "Where in your country are you from?", means: "¿De qué parte de tu país eres?", answers: ["I'm from the north", "I'm from the south", "From the north"], keys: ["from", "north", "south"], whisper: "Soy del norte: «I'm from the north.»" },
    { by: C, say: "Where have you come from now?", means: "¿De dónde vienes ahora?", answers: ["I'm coming from work", "From work", "I'm coming from the gym"], keys: ["coming", "from", "work"], whisper: "Vengo del trabajo, sin the: «I'm coming from work.»" },
    { by: C, say: "Look! My team scored!", means: "¡Mira! ¡Ha marcado mi equipo!", answers: ["You're the king of the world", "The king of the world"], keys: ["king", "world"], whisper: "El rey del mundo: «You're the king of the world!»", curve: true },
    { by: C, say: "Where shall we go after this?", means: "¿Adónde vamos después?", answers: ["The city centre", "To the city centre", "Let's go to the city centre"], keys: ["centre", "city"], whisper: "Al centro de la ciudad: «The city centre.»" },
  ], "Perfect, let's go."),
  sc("enh27", "pub", "En escena: should have y could have", "I should have won, I could have won: después del partido, en el pub.", [
    { by: C, say: "We lost the match again!", means: "¡Hemos vuelto a perder el partido!", answers: ["We should have won", "We could have won", "We should've won"], keys: ["should", "could", "won"], whisper: "Deberíamos haber ganado: «We should have won.»" },
    { by: C, say: "You didn't come to the game. Why?", means: "No viniste al partido. ¿Por qué?", answers: ["I should have gone", "I could have come", "I should've gone"], keys: ["should", "could", "gone", "come"], whisper: "Debería haber ido: «I should have gone.»" },
    { by: C, say: "And why didn't you answer my message?", means: "¿Y por qué no contestaste mi mensaje?", answers: ["I should have answered", "Sorry, I should have answered", "I could have answered"], keys: ["should", "answered"], whisper: "Debería haber contestado: «Sorry, I should have answered.»", curve: true },
    { by: C, say: "Never mind. Next week?", means: "No pasa nada. ¿La semana que viene?", answers: ["Yes, next week", "Next week I'll come", "Definitely"], keys: ["next", "week", "yes"], whisper: "Queda para la próxima: «Yes, next week.»" },
  ], "Great. And this time we'll win!"),
  sc("enh28", "home", "En escena: pronunciación con -ing", "La h, la th, la k muda y el -ing, todo junto en casa.", [
    { by: C, say: "Something smells good! What are you doing?", means: "¡Qué bien huele! ¿Qué haces?", answers: ["I'm making dinner", "I'm cooking", "I'm making pasta"], keys: ["making", "cooking"], whisper: "Con -ing: «I'm making dinner.»" },
    { by: C, say: "You look serious. What's up?", means: "Te veo serio. ¿Qué pasa?", answers: ["I'm thinking", "Nothing, I'm thinking", "I'm thinking about work"], keys: ["thinking"], whisper: "La th con la lengua: «I'm thinking.»" },
    { by: C, say: "My friend's in hospital. I'm going to see him.", means: "Mi amigo está en el hospital. Voy a verle.", answers: ["I'm going to the hospital too", "I'm going to the hospital", "Can I come to the hospital"], keys: ["hospital"], whisper: "Haz sonar la h: «I'm going to the hospital too.»", curve: true },
    { by: C, say: "Is the dinner ready?", means: "¿Está lista la cena?", answers: ["I know it's very good", "Yes, and I know it's very good", "It's very good"], keys: ["know", "good"], whisper: "La k muda y la v: «I know it's very good!»" },
  ], "Mmm, you're right, it's very good."),
  sc("enh29", "cafe", "En escena: ayer, hoy y mañana con -ing", "Yesterday I was working, today I'm learning, tomorrow I'll be travelling.", [
    { by: C, say: "I didn't see you yesterday!", means: "¡Ayer no te vi!", answers: ["Yesterday I was working", "I was working", "Yesterday I was studying"], keys: ["was", "working", "studying"], whisper: "Ayer estaba…: «Yesterday I was working.»" },
    { by: C, say: "And what are you doing today?", means: "¿Y qué haces hoy?", answers: ["Today I'm learning English", "I'm learning English", "Today I'm studying"], keys: ["learning", "studying"], whisper: "Hoy estoy…: «Today I'm learning English.»" },
    { by: C, say: "Can we meet tomorrow?", means: "¿Quedamos mañana?", answers: ["Tomorrow I'll be travelling", "Sorry, tomorrow I'll be working", "I'll be travelling"], keys: ["be", "travelling", "working"], whisper: "Mañana estaré…: «Tomorrow I'll be travelling.»", curve: true },
    { by: C, say: "Where are you going?", means: "¿Adónde vas?", answers: ["I'm going to Spain", "To Paris", "I'm going to Scotland"], keys: ["going", "to"], whisper: "Adónde vas: «I'm going to Spain.»" },
  ], "Lucky you! Have a great trip."),
  sc("enh30", "party", "En escena: cuenta una historia", "First, afterwards, in the end; he told me, I told him: el cotilleo de la fiesta.", [
    { by: C, say: "How was the party on Friday?", means: "¿Qué tal la fiesta del viernes?", answers: ["First I went to a party", "First I was talking with my friend", "It was good"], keys: ["first", "went", "was"], whisper: "Empieza con first: «First, I was talking with my friend.»" },
    { by: C, say: "Ooh, and what did he say?", means: "Uy, ¿y qué te dijo?", answers: ["He told me that Natalia has a boyfriend", "He told me a secret"], keys: ["told", "me"], whisper: "Me dijo que…: «He told me that Natalia has a boyfriend.»" },
    { by: C, say: "No way! What did you say?", means: "¡No me digas! ¿Y tú qué le dijiste?", answers: ["I told him that's crazy", "I told him wow"], keys: ["told", "him", "crazy"], whisper: "Le dije: «I told him that's crazy!»", curve: true },
    { by: C, say: "And then?", means: "¿Y luego?", answers: ["Afterwards I was going to dance but I was tired", "In the end I went home", "Afterwards I was going to dance"], keys: ["afterwards", "end", "home", "dance"], whisper: "Termina con afterwards e in the end: «In the end, I went home.»" },
  ], "What a story!"),
  sc("enh31", "restaurant", "En escena: try y try to", "Try the food, try to drive: probando cosas nuevas en un restaurante.", [
    { say: "Have you ever had our fish pie?", means: "¿Ha probado alguna vez nuestro pastel de pescado?", answers: ["No, I want to try the fish pie", "I want to try it", "I want to try the food"], keys: ["try"], whisper: "Probar una cosa: «I want to try the fish pie.»" },
    { by: C, say: "What do you want to do this summer?", means: "¿Qué quieres hacer este verano?", answers: ["I want to try to swim", "I want to try to surf", "I want to try to drive"], keys: ["try", "to"], whisper: "Intentar una acción, con to: «I want to try to surf.»" },
    { say: "Would you like a taste of this English beer?", means: "¿Quiere probar esta cerveza inglesa?", answers: ["Yes, I want to try the beer", "Yes, I'll try it", "I want to try it"], keys: ["try"], whisper: "Probar la cerveza: «Yes, I want to try the beer.»", curve: true },
    { by: C, say: "Your English is getting so good!", means: "¡Tu inglés va genial!", answers: ["I try to speak English every day", "I try to speak every day", "Thanks, I try"], keys: ["try"], whisper: "Intento hablar: «I try to speak English every day.»" },
  ], "Keep trying, it's working!"),
  sc("enh32", "park", "En escena: 4 frases sencillas", "I've just, I was going to, I'm, I'm going to: tu tarde en una sola frase.", [
    { by: C, say: "Do you want a sandwich?", means: "¿Quieres un sándwich?", answers: ["No thanks, I've just eaten", "I've just eaten", "No, I've just had lunch"], keys: ["just"], whisper: "Acabo de comer: «No thanks, I've just eaten.»" },
    { by: C, say: "Shall we go for a run?", means: "¿Vamos a correr?", answers: ["I was going to run but I'm tired", "I was going to run", "I'm tired"], keys: ["going", "tired"], whisper: "Iba a…: «I was going to run, but I'm tired.»" },
    { by: C, say: "Tired? So what's your plan?", means: "¿Cansado? ¿Y qué plan tienes?", answers: ["I'm going to study Spanish", "I'm going to sleep", "I'm going to go home"], keys: ["going"], whisper: "Voy a…: «I'm going to sleep.»", curve: true },
    { by: C, say: "Tell me your whole afternoon in one sentence!", means: "¡Cuéntame toda tu tarde en una frase!", answers: ["I've just eaten and I was going to run but I'm tired so I'm going to study Spanish", "I've just eaten and I was going to run but I'm tired so I'm going to sleep"], keys: ["just", "going", "tired"], whisper: "Junta las cuatro: «I've just eaten and I was going to run, but I'm tired, so I'm going to sleep.»" },
  ], "Ha! Perfect English. Go and sleep!"),
  sc("enh33", "pub", "En escena: there is, there was, there'll be", "Hay, había, habrá, habría: hablando del partido en el pub.", [
    { by: C, say: "Did you see the match yesterday?", means: "¿Viste el partido de ayer?", answers: ["There were lots of people at the match yesterday", "There were lots of people", "Yes, there were lots of people"], keys: ["there", "were"], whisper: "Había mucha gente: «There were lots of people at the match.»" },
    { by: C, say: "Is there a game on tonight?", means: "¿Hay partido esta noche?", answers: ["There's another match today", "Yes, there's a match today", "There's a match tonight"], keys: ["there's", "there", "match"], whisper: "Hoy hay otro partido: «There's another match today.»" },
    { by: C, say: "And the big one, the final?", means: "¿Y el importante, la final?", answers: ["There'll be an important match tomorrow", "There will be a match tomorrow", "It's tomorrow"], keys: ["there'll", "will", "tomorrow"], whisper: "Habrá: «There'll be an important match tomorrow.»", curve: true },
    { by: C, say: "The stadium is always half empty.", means: "El estadio siempre está medio vacío.", answers: ["There would be more people if the tickets were free", "There would be more people", "There would be more people if it was cheaper"], keys: ["would", "people"], whisper: "Habría más gente si…: «There would be more people if the tickets were free.»" },
  ], "True! Free tickets for everyone."),
  sc("enh34", "cafe", "En escena: time, take, leave y any", "Cuatro parejas del español que en inglés son una sola palabra, en una cafetería.", [
    { say: "Coffee to have here or to take away?", means: "¿El café para tomar aquí o para llevar?", answers: ["I'm going to take a coffee to my friend", "To take away please", "Take away please"], keys: ["take"], whisper: "Llevar un café: «I'm going to take a coffee to my friend.»" },
    { by: C, say: "Can you leave your bag here for a minute?", means: "¿Puedes dejar tu bolsa aquí un minuto?", answers: ["Yes, I want to leave my bag here", "I'll leave it here", "Okay, I'll leave my bag here"], keys: ["leave"], whisper: "Dejar: «Okay, I'll leave my bag here.»" },
    { by: C, say: "Which taxi do we need? There are three.", means: "¿Qué taxi cogemos? Hay tres.", answers: ["Any taxi", "Any of them", "Any taxi is fine"], keys: ["any"], whisper: "Cualquiera: «Any of them.»", curve: true },
    { by: C, say: "Last time I paid! Who's paying now?", means: "¡La última vez pagué yo! ¿Quién paga ahora?", answers: ["This time I'll pay", "This time I pay", "I'll pay this time"], keys: ["time", "pay"], whisper: "Esta vez es this time: «This time, I'll pay.»" },
  ], "Thank you! Next time it's me again."),
  sc("enh37", "cafe", "En escena: pide como un nativo", "Pide en una cafetería de Londres con can I get…?, could I have…? y do you happen to have…?.", [
    { say: "Hiya, what can I get you?", means: "Hola, ¿qué te pongo?", answers: ["Can I get a coffee please", "Could I have a coffee please", "Can I get a flat white please"], keys: ["get", "have"], whisper: "Pide sin «give me»: «Can I get a coffee, please?»" },
    { by: C, say: "I'm starving. Can you order us something to eat?", means: "Me muero de hambre. ¿Pides algo de comer?", answers: ["Can I get two chicken sandwiches", "Could I have two chicken sandwiches please", "Can I get two toasties please"], keys: ["get", "have"], whisper: "Nada de «put me»: «Can I get two chicken sandwiches?»" },
    { say: "There you go. Anything else?", means: "Aquí tienes. ¿Algo más?", answers: ["Do you happen to have any hot sauce", "Do you happen to have any ketchup", "Do you happen to have any oat milk"], keys: ["happen"], whisper: "Pregunta si tienen algo, con educación: «Do you happen to have any hot sauce?»", curve: true, aside: "Ooh, I love spicy food!" },
    { by: C, say: "Lovely. How do I ask for the bill politely?", means: "Genial. ¿Cómo pido la cuenta con educación?", answers: ["Could I have the bill please", "Can I get the bill please", "Could we have the bill please"], keys: ["bill"], whisper: "Más formal, con could: «Could I have the bill, please?»" },
  ], "Of course, I'll bring it right over."),
  sc("enh38", "park", "En escena: 10 órdenes, sin yourself", "Relax!, Forget it!, Leave it!, Hurry up!: tranquiliza a tu amigo y corred al autobús.", [
    { by: C, say: "Ugh, I've got an exam tomorrow and I'm so nervous!", means: "¡Uf! Mañana tengo un examen y estoy nerviosísimo.", answers: ["Relax", "Relax, you'll be fine", "Just relax"], keys: ["relax"], whisper: "Relájate, sin yourself: «Relax!»" },
    { by: C, say: "Sorry, I forgot to bring your book.", means: "Perdona, se me olvidó traer tu libro.", answers: ["Forget it", "Don't worry, forget it", "Forget it, it's fine"], keys: ["forget"], whisper: "Olvídalo, con it: «Forget it.»" },
    { by: C, say: "Oh, what's this broken bottle? I'll pick it up…", means: "Uy, ¿y esta botella rota? La recojo…", answers: ["Leave it", "Leave it, don't touch it", "No, leave it"], keys: ["leave"], whisper: "Déjalo es leave it: «Leave it!»", curve: true },
    { by: C, say: "The bus leaves in two minutes and I can't find my keys!", means: "¡El autobús sale en dos minutos y no encuentro mis llaves!", answers: ["Hurry up", "Come on, hurry up", "Let's go, hurry up"], keys: ["hurry"], whisper: "Apúrate, sin yourself: «Hurry up!»" },
  ], "I'm coming, I'm coming! Run!"),
  sc("enh39", "cafe", "En escena: entiendo y comprendo", "En una cafetería: entiende el problema, para al camarero que habla rápido y apoya a tu amigo, sin «I comprehend».", [
    { by: C, say: "So the problem is, my boss wants me to work on Saturday.", means: "El problema es que mi jefe quiere que trabaje el sábado.", answers: ["I understand the problem", "I get it", "I understand"], keys: ["understand", "get"], whisper: "Entiendo, lo normal: «I understand the problem.»" },
    { say: "Wholemeal or white for the sarnie, love?", means: "¿Integral o blanco para el sándwich, cariño?", answers: ["Sorry, I don't understand", "Sorry, could you say that again", "Sorry, can you speak more slowly"], keys: ["understand", "again", "slowly"], whisper: "Habla rapidísimo. Di que no entiendes: «Sorry, I don't understand.»", curve: true },
    { by: C, say: "And my grandma's in hospital… I'm really sad.", means: "Y encima, mi abuela está en el hospital… Estoy muy triste.", answers: ["I completely understand", "I know how you feel", "I really understand"], keys: ["understand", "know"], whisper: "El comprendo con cariño, nunca «I comprehend»: «I completely understand.»" },
    { by: C, say: "Thanks. Do you get why I don't want to work on Saturday?", means: "Gracias. ¿Entiendes por qué no quiero trabajar el sábado?", answers: ["Yes, I get it", "Of course I understand", "Yes, I completely understand"], keys: ["get", "understand"], whisper: "Sí, lo entiendes: «Yes, I get it.»" },
  ], "Thanks for listening. You're a star."),
  sc("enh40", "party", "En escena: gana tiempo", "En una fiesta te hacen preguntas difíciles muy rápido. No te quedes en blanco: well, the thing is, let's say, I mean.", [
    { by: C, say: "So what do you think of English food?", means: "¿Y tú qué opinas de la comida inglesa?", answers: ["Well, it depends", "Let me think, it depends", "Well, kind of"], keys: ["well", "depends", "think"], whisper: "Gana un segundo: «Well, it depends.»" },
    { by: C, say: "Why were you so late?", means: "¿Por qué llegaste tan tarde?", answers: ["The thing is, there was loads of traffic", "The thing is, I was working", "The thing is, I missed the bus"], keys: ["thing"], whisper: "Es que, para tu excusa: «The thing is, there was loads of traffic.»" },
    { by: C, say: "Quick! How much is a flat in London?", means: "¡Rápido! ¿Cuánto cuesta un piso en Londres?", answers: ["Let me think, let's say two thousand pounds", "Let's say two thousand a month", "Let's see, let's say a lot"], keys: ["say", "think"], whisper: "Gana tiempo y calcula: «Let's say two thousand a month.»", curve: true, tones: [{ tone: "polite", say: "Let me think… let's say two thousand pounds", means: "A ver… digamos dos mil libras", reply: "Wow, that's a lot!" }, { tone: "firm", say: "Let's say two thousand a month, at least", means: "Digamos dos mil al mes, como mínimo", reply: "At least? Blimey!" }, { tone: "casual", say: "Honestly? An arm and a leg, mate!", means: "¿Sinceramente? ¡Un riñón, tío!", reply: "Ha! I bet." }] },
    { by: C, say: "And do you like living here?", means: "¿Y te gusta vivir aquí?", answers: ["I mean, it's not bad", "Well, kind of", "Well, yeah, I love it"], keys: ["mean", "kind", "well"], whisper: "Suavízalo: «I mean, it's not bad.»" },
  ], "Ha! You sound like a proper Londoner."),
  sc("enh41", "restaurant", "En escena: el plato equivocado", "El camarero trae el plato equivocado y luego una cuenta demasiado alta. Arréglalo con educación.", [
    { say: "There you go: the steak!", means: "Aquí tiene: ¡el filete!", answers: ["Sorry, I think there's a mistake", "Excuse me, I think there's a mistake", "Sorry, this isn't what I ordered"], keys: ["mistake", "ordered"], whisper: "Avísale con educación: «Sorry, I think there's a mistake.»" },
    { say: "Oh, really? What did you order?", means: "¿Ah, sí? ¿Qué pidió?", answers: ["I ordered the fish, not the steak", "I ordered the fish", "The fish, not the steak"], keys: ["fish"], whisper: "Di lo que pediste: «I ordered the fish, not the steak.»" },
    { by: C, say: "Aren't you going to ask him to change it?", means: "¿No le vas a pedir que te lo cambie?", answers: ["Excuse me, could you change it, please", "Could you change it, please", "Could I swap it, please"], keys: ["change", "swap"], whisper: "Pide el cambio al camarero: «Excuse me, could you change it, please?»" },
    { say: "Here's your bill: ninety pounds.", means: "Aquí tiene la cuenta: noventa libras.", answers: ["Could you check the bill, please", "Sorry, we didn't have the wine", "Can you check the bill"], keys: ["check", "wine"], whisper: "Pide que revisen la cuenta: «Could you check the bill, please?»", curve: true, aside: "Ninety? We didn't even have the wine!", tones: [{ tone: "polite", say: "Sorry, could you check the bill? I think there's a mistake", means: "Perdone, ¿podría revisar la cuenta? Creo que hay un error", reply: "Of course, I'll have a look right away." }, { tone: "firm", say: "This isn't right. We didn't have the wine", means: "Esto no está bien. No tomamos el vino", reply: "You're right, I do apologise. I'll take it off." }, { tone: "casual", say: "Hang on, what's this wine? We never ordered it!", means: "Espera, ¿y este vino? ¡No lo pedimos!", reply: "Oops, my bad! I'll sort that out." }] },
  ], "You're right, sorry! It's seventy. And dessert's on the house."),
  sc("enh42", "home", "En escena: ¿qué quieres decir?", "Tu amigo se enrolla con el finde y su gato. Comprueba lo que quiere decir y vuelve al tema.", [
    { by: C, say: "I can't do Saturday… well, the weekend, you know.", means: "El sábado no puedo… bueno, el finde, ya sabes.", answers: ["Do you mean Saturday", "Do you mean the whole weekend", "So you're not coming"], keys: ["mean", "coming"], whisper: "Comprueba qué quiere decir: «Do you mean the whole weekend?»" },
    { by: C, say: "Yeah… it's my cat, he's ill, and the vet says he eats too much, and…", means: "Sí… es mi gato, está malo, y el veterinario dice que come demasiado, y…", answers: ["So what you're saying is you're not coming", "So you're not coming", "So you can't come"], keys: ["saying", "coming", "come"], whisper: "Comprueba que lo has pillado: «So what you're saying is you're not coming?»" },
    { by: C, say: "Oh, sorry! I got sidetracked. What were we talking about?", means: "¡Ay, perdona! Me he liado. ¿De qué estábamos hablando?", answers: ["Anyway, as I was saying, the party", "Anyway, back to the party", "The point is, the party's on Saturday"], keys: ["anyway", "point"], whisper: "Vuelve al tema: «Anyway, as I was saying, the party.»", curve: true, tones: [{ tone: "polite", say: "Anyway, as I was saying, the party on Saturday", means: "Bueno, a lo que iba: la fiesta del sábado", reply: "Oh yes, the party! Sorry." }, { tone: "firm", say: "OK, but let's stick to the point: the party", means: "Vale, pero centrémonos: la fiesta", reply: "Fair enough, I'll focus." }, { tone: "casual", say: "Mate, the party! You're going off on one", means: "¡Tío, la fiesta! Te vas por las ramas", reply: "Ha, true! The party." }] },
    { by: C, say: "OK, OK. So what happened with your keys yesterday?", means: "Vale, vale. ¿Y qué pasó al final con tus llaves ayer?", answers: ["So anyway, I went home", "The point is, I lost my keys", "So in the end, I found them"], keys: ["anyway", "point", "end"], whisper: "Ve al grano: «So anyway, I went home.»" },
  ], "Ha! Right, see you at the party."),
  sc("enh43", "park", "En escena: cambian los planes", "Tienes que cancelar el cine, buscar otro día y darle un consejo a tu amigo.", [
    { by: C, say: "Hey, are we still on for the cinema this afternoon?", means: "Oye, ¿seguimos con el plan del cine esta tarde?", answers: ["Sorry, something's come up", "I'm so sorry, something's come up", "Sorry, I can't make it, something's come up"], keys: ["come"], whisper: "Cancela como un nativo: «Sorry, something's come up.»" },
    { by: C, say: "Oh well… so when shall we go?", means: "Vaya… ¿y cuándo vamos?", answers: ["Shall we do Monday instead", "Can we move it to Friday", "How about tomorrow"], keys: ["monday", "friday", "tomorrow", "instead"], whisper: "Propón otro día: «Shall we do Monday instead?»" },
    { by: C, say: "I can't do Monday either. And I've got a terrible headache!", means: "El lunes tampoco puedo. ¡Y me duele muchísimo la cabeza!", answers: ["If I were you, I'd go to the doctor", "If I were you, I'd go home", "You'd be better off resting"], keys: ["were", "better"], whisper: "Dale un consejo: «If I were you, I'd go to the doctor.»", curve: true, tones: [{ tone: "polite", say: "If I were you, I'd go to the doctor", means: "Yo que tú, iría al médico", reply: "Yeah, I think you're right." }, { tone: "firm", say: "You really should see a doctor today", means: "De verdad deberías ir al médico hoy", reply: "OK, OK, I'll book an appointment." }, { tone: "casual", say: "Mate, go home and get some rest", means: "Tío, vete a casa y descansa", reply: "Yeah, sofa time." }] },
    { by: C, say: "You're right. So when suits you?", means: "Tienes razón. Entonces, ¿cuándo te viene bien?", answers: ["How about Saturday", "Saturday works for me", "Shall we do Saturday"], keys: ["saturday"], whisper: "Ofrece un día: «How about Saturday?»" },
  ], "Perfect! Saturday, cinema. And popcorn!"),
];
