/**
 * A third course, as a pilot (1 Jan, the ninth set #25): a European Portuguese starter for English speakers. Four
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
];
