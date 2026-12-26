/**
 * "Now say one of your own" (26 Dec, #4): the last step of every Classroom lesson (and of its story chapter). A short
 * nudge about your own life, and the words that show you used the pattern. Any one key is enough. Nothing is kept.
 * `ask` is in the learner's own language.
 */
export type Own = { ask: string; keys: string[]; example: string };

export const YOUR_OWN: Record<string, Own> = {
  es_ser_vs_estar_basics: { ask: "Say one thing you are, and one way you are right now.", keys: ["soy", "estoy", "es ", "esta"], example: "Soy de Leeds y hoy estoy cansado." },
  es_fue_ir_o_ser: { ask: "Say where you went last weekend, and what it was like.", keys: ["fue", "fui", "fuimos"], example: "Fui a la playa y fue genial." },
  es_estar_estados_resultados: { ask: "Say how something near you is right now: a door, a shop, your coffee.", keys: ["esta abiert", "esta cerrad", "esta fri", "esta calient", "esta list", "esta "], example: "Mi café está frío." },
  es_tener_hacer: { ask: "Say how old you are, or how you feel, and what the weather's like today.", keys: ["tengo", "hace"], example: "Tengo frío porque hace frío." },
  es_me_gusta: { ask: "Say one thing you like, and some things you love.", keys: ["me gusta", "me gustan", "me encanta", "me encantan"], example: "Me gusta el té y me encantan los perros." },
  es_falsos_amigos: { ask: "Say that something embarrasses you, or that you've got a cold.", keys: ["verguenza", "constipad", "en realidad", "biblioteca", "libreria"], example: "Me da vergüenza cantar." },
  es_fui_iba: { ask: "Say what you used to do as a child, and one thing you did yesterday.", keys: ["iba", "comia", "jugaba", "fui", "comi", "vivia"], example: "De niño iba al parque. Ayer fui al cine." },
  es_por_para: { ask: "Say who something is for, or thank someone for something.", keys: ["para", "por"], example: "Gracias por el regalo. Es para mi madre." },
  es_saber_conocer: { ask: "Say something you can do, and a place or person you know.", keys: ["se ", "conozco", "no se"], example: "Sé cocinar y conozco Sevilla." },
  es_tu_usted: { ask: "Ask a stranger how they are, politely. Then a friend.", keys: ["como esta", "como estas", "digame", "dime"], example: "¿Cómo está? ¿Y tú, cómo estás?" },
  es_pedir: { ask: "Order something you'd really have in a café.", keys: ["me pone", "queria", "para mi", "me trae"], example: "¿Me pone un té con leche, por favor?" },
  es_medico: { ask: "Tell the doctor what hurts and for how long.", keys: ["me duele", "me duelen", "desde hace", "tengo fiebre", "tengo tos"], example: "Me duele la espalda desde hace una semana." },
  es_sonidos: { ask: "Say a short line with a rolled r, a silent h or a j in it.", keys: ["perro", "rr", "hola", "hasta", "j", "r"], example: "Hola, ¿dónde está el perro de Juan?" },
  es_hay_esta: { ask: "Say there's something near your home, and where something is.", keys: ["hay", "esta", "estan"], example: "Hay un parque cerca. Mis llaves están en la mesa." },
  es_pedir_preguntar: { ask: "Say what you'd ask for in a bar, or what you'd ask someone.", keys: ["pido", "pedir", "pregunto", "preguntar", "pregunta"], example: "Pido un café y pregunto la hora." },
  es_muy_mucho: { ask: "Say something is very something, and that you do something a lot.", keys: ["muy", "mucho", "mucha", "muchos", "muchas"], example: "Trabajo mucho y estoy muy cansada." },
  es_estaba_estuvo: { ask: "Say where you were when something happened, or how long you were somewhere.", keys: ["estaba", "estuve", "estuvo"], example: "Estaba en casa cuando llovió. Estuve en Roma dos días." },
  en_be_hungry_not_have: { ask: "Di cómo estás ahora mismo: hambre, frío, tu edad…", keys: ["i'm hungry", "i'm cold", "i'm hot", "i'm thirsty", "i'm ", "i am"], example: "I'm hungry and I'm cold." },
  en_make_or_do: { ask: "Di algo que haces hoy y algo que vas a crear.", keys: ["make", "do ", "doing", "making", "made", "did"], example: "I do my homework and I make dinner." },
  en_say_or_tell: { ask: "Cuenta qué te dijo alguien ayer.", keys: ["told me", "tell", "said", "say"], example: "My friend told me a secret." },
  en_false_friends: { ask: "Di que algo te da vergüenza, o que vas a la biblioteca.", keys: ["embarrassed", "actually", "library", "bookshop", "sensible", "sensitive", "nowadays"], example: "I was so embarrassed!" },
  en_there_is_its: { ask: "Di qué hay cerca de tu casa y qué tiempo hace.", keys: ["there's", "there is", "there are", "it's"], example: "There's a park near my house. It's sunny." },
  en_went_was_going: { ask: "Cuenta algo que pasó mientras hacías otra cosa.", keys: ["was", "were", "went", "used to"], example: "I was cooking when my phone rang." },
  en_for_since: { ask: "Di desde cuándo vives o trabajas donde estás.", keys: ["for ", "since"], example: "I've lived here for five years." },
  en_polite: { ask: "Pide algo con educación, como en una cafetería.", keys: ["could i", "can i", "i'd like", "would you mind", "please"], example: "Could I have a tea, please?" },
  en_doctor: { ask: "Dile al médico qué te duele y desde cuándo.", keys: ["i've got", "hurts", "sore", "for ", "i feel"], example: "I've got a sore throat. I've had it for three days." },
  en_sounds: { ask: "Di una frase con «th» o con una letra muda.", keys: ["th", "know", "knife", "wednesday", "island"], example: "I think it's Wednesday." },
  en_ask_ask_for: { ask: "Di qué pedirías en un restaurante, o qué le preguntarías a alguien.", keys: ["ask for", "asked for", "ask ", "asked"], example: "I asked for the bill." },
  en_very_a_lot: { ask: "Di algo que te gusta mucho y algo que es muy…", keys: ["very", "a lot", "lots of"], example: "I like football a lot. It's very exciting." },
  en_bored_boring: { ask: "Di cómo te sientes y cómo fue algo que viste.", keys: ["bored", "boring", "tired", "tiring", "interested", "interesting", "confused", "confusing"], example: "I was bored because the film was boring." },
  en_been_went: { ask: "Di un sitio donde has estado y cuándo fuiste a otro.", keys: ["i've been", "have been", "went", "been"], example: "I've been to Paris. I went to Rome last year." },
};
