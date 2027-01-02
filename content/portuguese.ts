import type { Branch } from "@/content/eighth";
/**
 * A third course, as a pilot (1 Jan, the ninth set #25): a European Portuguese starter for English speakers. Eight
 * short units of everyday lines. Not reviewed by a native speaker yet, so it's labelled a pilot and not indexed.
 */
export type PtLine = { pt: string; en: string; sounds: string };
export const PT_UNITS: { id: string; title: string; lines: PtLine[] }[] = [
  { id: "hello", title: "Hello and goodbye", lines: [
    { pt: "Olá, bom dia.", en: "Hello, good morning.", sounds: "oh-LAH, bong DEE-uh" },
    { pt: "Como está?", en: "How are you?", sounds: "KOH-moo shtah" },
    { pt: "Estou bem, obrigado.", en: "I'm well, thanks. (A woman says obrigada.)", sounds: "shtoh bayng, oh-bree-GAH-doo" },
    { pt: "Muito prazer.", en: "Nice to meet you.", sounds: "MWEEN-too pruh-ZEHR" },
    { pt: "Até logo.", en: "See you later.", sounds: "uh-TEH LOH-goo" },
  ] },
  { id: "cafe", title: "At the café", lines: [
    { pt: "Um café, por favor.", en: "A coffee, please.", sounds: "oong kuh-FEH, poor fuh-VOR" },
    { pt: "Queria um pastel de nata.", en: "I'd like a custard tart.", sounds: "kuh-REE-uh oong push-TEL duh NAH-tuh" },
    { pt: "Quanto é?", en: "How much is it?", sounds: "KWAN-too eh" },
    { pt: "Posso pagar com cartão?", en: "Can I pay by card?", sounds: "POH-soo puh-GAR kong kur-TOWNG" },
    { pt: "A conta, por favor.", en: "The bill, please.", sounds: "uh KONG-tuh, poor fuh-VOR" },
  ] },
  { id: "around", title: "Getting around", lines: [
    { pt: "Onde fica a estação?", en: "Where's the station?", sounds: "OND FEE-kuh uh shtuh-SOWNG" },
    { pt: "É longe?", en: "Is it far?", sounds: "eh LONZH" },
    { pt: "Sempre em frente.", en: "Straight on.", sounds: "SEM-pruh ayng FRENT" },
    { pt: "À direita.", en: "On the right.", sounds: "ah dee-RAY-tuh" },
    { pt: "À esquerda.", en: "On the left.", sounds: "ah shKEHR-duh" },
  ] },
  { id: "help", title: "When you're stuck", lines: [
    { pt: "Desculpe.", en: "Sorry / excuse me.", sounds: "dush-KOOLP" },
    { pt: "Não percebo.", en: "I don't understand.", sounds: "nowng pur-SEH-boo" },
    { pt: "Pode repetir, por favor?", en: "Could you repeat that, please?", sounds: "POD ruh-puh-TEER, poor fuh-VOR" },
    { pt: "Mais devagar, por favor.", en: "More slowly, please.", sounds: "mysh duh-vuh-GAR, poor fuh-VOR" },
    { pt: "Fala inglês?", en: "Do you speak English?", sounds: "FAH-luh een-GLESH" },
  ] },
  { id: "shop", title: "In a shop", lines: [
    { pt: "Quanto custa isto?", en: "How much is this?", sounds: "KWAN-too KOOSH-tuh EESH-too" },
    { pt: "Tem outro tamanho?", en: "Have you got another size?", sounds: "tayng OH-troo tuh-MAH-nyoo" },
    { pt: "Só estou a ver, obrigado.", en: "I'm just looking, thanks.", sounds: "soh shtoh uh vehr, oh-bree-GAH-doo" },
    { pt: "Vou levar este.", en: "I'll take this one.", sounds: "voh luh-VAR ESHT" },
    { pt: "Pode dar-me um saco?", en: "Could I have a bag?", sounds: "POD dar-muh oong SAH-koo" },
  ] },
  { id: "hotel", title: "At the hotel", lines: [
    { pt: "Tenho uma reserva.", en: "I have a booking.", sounds: "TAY-nyoo OO-muh ruh-ZEHR-vuh" },
    { pt: "A que horas é o pequeno-almoço?", en: "What time is breakfast?", sounds: "uh kee OH-rush eh oo puh-KAY-noo al-MOH-soo" },
    { pt: "Qual é a palavra-passe do wifi?", en: "What's the wifi password?", sounds: "kwal eh uh puh-LAH-vruh PAHSS doo wee-fee" },
    { pt: "O quarto está muito frio.", en: "The room is very cold.", sounds: "oo KWAR-too shtah MWEEN-too FREE-oo" },
    { pt: "Pode chamar um táxi?", en: "Could you call a taxi?", sounds: "POD shuh-MAR oong TAK-see" },
  ] },
  { id: "numbers", title: "Numbers and time", lines: [
    { pt: "Um, dois, três.", en: "One, two, three.", sounds: "oong, doysh, tresh" },
    { pt: "São duas horas.", en: "It's two o'clock.", sounds: "sowng DOO-ush OH-rush" },
    { pt: "Às nove e meia.", en: "At half past nine.", sounds: "ahsh NOV ee MAY-uh" },
    { pt: "Hoje, amanhã, ontem.", en: "Today, tomorrow, yesterday.", sounds: "OHZH, ah-muh-NYANG, ON-tayng" },
    { pt: "Dez euros, por favor.", en: "Ten euros, please.", sounds: "desh EH-oo-roosh, poor fuh-VOR" },
  ] },
  { id: "chat", title: "A first chat", lines: [
    { pt: "Como se chama?", en: "What's your name?", sounds: "KOH-moo suh SHUH-muh" },
    { pt: "Chamo-me Sam.", en: "My name's Sam.", sounds: "SHUH-moo-muh Sam" },
    { pt: "Sou de Inglaterra.", en: "I'm from England.", sounds: "soh duh een-gluh-TEH-ruh" },
    { pt: "Estou de férias.", en: "I'm on holiday.", sounds: "shtoh duh FEH-ree-ush" },
    { pt: "Gosto muito de Lisboa.", en: "I really like Lisbon.", sounds: "GOSH-too MWEEN-too duh leezh-BOH-uh" },
  ] },
];

/** Which Portuguese? Said plainly on the pilot page. */
export const WHICH_PT = [
  "This pilot is Portugal's Portuguese. Brazil's is the same language, but it sounds quite different and some everyday words change.",
  "In Portugal many unstressed vowels almost disappear, and an s before a consonant or at the end of a word often sounds like «sh».",
  "Everyday differences: breakfast is pequeno-almoço in Portugal and café da manhã in Brazil; a bus is autocarro in Portugal and ônibus in Brazil.",
  "People in both countries understand each other. If you're going to Brazil, this is still a start, but the voice and some words won't match.",
];

/** Three conversations for the pilot (2 Jan 2027, the eleventh set #30): keywords in what you say pick the branch. */
const ptc = (id: string, title: string, nodes: Record<string, [string, string, [string[], string, string, string][]]>, bye: [string, string]): Branch => ({
  id,
  title,
  start: "a",
  nodes: {
    ...Object.fromEntries(Object.entries(nodes).map(([k, [them, gloss, ch]]) => [k, { them, gloss, choices: ch.map(([keys, next, model, g]) => ({ keys, next, model, gloss: g })) }])),
    end: { them: bye[0], gloss: bye[1], choices: [], end: true },
  },
});
export const PT_BRANCHES: Branch[] = [
  ptc("cafe", "At the café", {
    a: ["Bom dia! O que vai ser?", "Good morning! What'll it be?", [[["café", "bica"], "b", "Um café, por favor.", "A coffee, please."], [["galão", "leite"], "b", "Um galão, por favor.", "A milky coffee, please."]]],
    b: ["Mais alguma coisa?", "Anything else?", [[["pastel", "nata"], "c", "Um pastel de nata também.", "A custard tart too."], [["não", "só"], "c", "Não, só isso, obrigado.", "No, just that, thanks."]]],
    c: ["São três euros.", "That's three euros.", [[["cartão"], "end", "Posso pagar com cartão?", "Can I pay by card?"], [["aqui", "tem"], "end", "Aqui tem.", "Here you are."]]],
  }, ["Obrigado, bom dia!", "Thanks, have a good day!"]),
  ptc("way", "Asking the way", {
    a: ["Precisa de ajuda?", "Do you need help?", [[["estação", "metro"], "b", "Sim, onde fica a estação de metro?", "Yes, where's the metro station?"], [["castelo"], "b", "Sim, onde fica o castelo?", "Yes, where's the castle?"]]],
    b: ["Siga sempre em frente e depois vire à direita.", "Keep going straight on, then turn right.", [[["longe"], "c", "É longe?", "Is it far?"], [["repetir", "devagar"], "a", "Desculpe, pode repetir mais devagar?", "Sorry, could you repeat that more slowly?"]]],
    c: ["Não, são cinco minutos a pé.", "No, it's five minutes on foot.", [[["obrigado", "obrigada"], "end", "Muito obrigado!", "Thanks very much!"]]],
  }, ["De nada, boa viagem!", "You're welcome, have a good trip!"]),
  ptc("hotel", "At the hotel", {
    a: ["Boa tarde. Tem reserva?", "Good afternoon. Have you got a booking?", [[["sim", "reserva", "nome"], "b", "Sim, em nome de Taylor.", "Yes, under Taylor."]]],
    b: ["Perfeito. Pode mostrar o passaporte?", "Perfect. Could you show your passport?", [[["sim", "aqui"], "c", "Sim, aqui está.", "Yes, here it is."]]],
    c: ["O pequeno-almoço é das sete às dez.", "Breakfast is from seven to ten.", [[["wifi", "palavra"], "end", "Qual é a palavra-passe do wifi?", "What's the wifi password?"], [["obrigado", "ótimo"], "end", "Ótimo, obrigado.", "Great, thanks."]]],
  }, ["Quarto 204. Boa estadia!", "Room 204. Enjoy your stay!"]),
];
