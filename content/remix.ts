/**
 * Remixes and interruptions (17 Dec). The end-of-level dinner draws random twists each time (a vegetarian friend, the
 * wrong dish, a wrong bill, a train to catch, a broken card machine), and any scene can have someone cut in, after
 * which you take the floor back. A real mid-sentence interruption isn't reliable (the phone's mic would hear the app's
 * own voice), so the cut-in comes between turns.
 */
import type { RoleTurn } from "./roleplays-types";

export type Twist = RoleTurn & { at: "meal" | "bill" };
const C = "companion" as const;

export const TWISTS: Record<"en" | "es", Twist[]> = {
  es: [
    { at: "meal", by: C, say: "Oye, se me olvidó decirte que soy vegetariana… ¿hay algo sin carne?", means: "Hey, I forgot to tell you I'm vegetarian… is there anything without meat?", answers: ["¿Tienen algo vegetariano?", "¿Hay algo sin carne?", "¿Tenéis algo vegetariano?"], keys: ["vegetariano", "carne"], whisper: "Ask the waiter for something veggie: «¿Tienen algo vegetariano?»", curve: true },
    { at: "meal", say: "Aquí tenéis: ¡dos hamburguesas!", means: "Here you go: two burgers!", answers: ["Perdona, creo que hay un error", "Perdona, esto no es lo que pedí", "Perdone, creo que hay un error"], keys: ["error", "pedí"], whisper: "That's not your order. Politely: «Perdona, creo que hay un error.»", curve: true },
    { at: "meal", by: C, say: "¡Uy! Mi tren sale en veinte minutos…", means: "Oh no! My train leaves in twenty minutes…", answers: ["¿Nos traes la cuenta? Tenemos prisa", "La cuenta, por favor, tenemos prisa", "Perdona, tenemos un poco de prisa"], keys: ["prisa", "cuenta"], whisper: "Tell the waiter you're in a hurry: «¿Nos traes la cuenta? Tenemos prisa.»", curve: true },
    { at: "bill", say: "Son noventa euros, por favor.", means: "That's ninety euros, please.", answers: ["¿Puedes revisar la cuenta?", "Perdona, creo que hay un error", "Perdona, no tomamos el vino"], keys: ["revisar", "error", "vino"], whisper: "Too much! Ask them to check: «¿Puedes revisar la cuenta?»", curve: true, aside: "¿Noventa? ¡Si no tomamos vino!" },
    { at: "bill", say: "Lo siento, hoy no funciona la máquina de tarjetas.", means: "Sorry, the card machine isn't working today.", answers: ["¿Puedo pagar en efectivo?", "¿Hay un cajero cerca?", "Vale, pago en efectivo"], keys: ["efectivo", "cajero"], whisper: "Find another way to pay: «¿Puedo pagar en efectivo?»", curve: true },
  ],
  en: [
    { at: "meal", by: C, say: "Oh, I forgot to say, I'm vegetarian… is there anything without meat?", means: "Oye, se me olvidó decirte que soy vegetariana… ¿hay algo sin carne?", answers: ["Do you have anything vegetarian", "Is there anything without meat", "Have you got any vegetarian options"], keys: ["vegetarian", "meat"], whisper: "Pregunta por algo vegetariano: «Do you have anything vegetarian?»", curve: true },
    { at: "meal", say: "There you go: two burgers!", means: "Aquí tienen: ¡dos hamburguesas!", answers: ["Sorry, I think there's a mistake", "Sorry, this isn't what we ordered", "Excuse me, I think there's a mistake"], keys: ["mistake", "ordered"], whisper: "No es lo que pediste. Con educación: «Sorry, I think there's a mistake.»", curve: true },
    { at: "meal", by: C, say: "Oh no! My train's in twenty minutes…", means: "¡Uy! Mi tren sale en veinte minutos…", answers: ["Could we get the bill, please? We're in a bit of a rush", "Sorry, we're in a hurry, could we get the bill", "Can we have the bill, please? We're in a rush"], keys: ["rush", "hurry", "bill"], whisper: "Dile al camarero que tenéis prisa: «Could we get the bill, please? We're in a bit of a rush.»", curve: true },
    { at: "bill", say: "That's ninety pounds, please.", means: "Son noventa libras, por favor.", answers: ["Could you check the bill, please", "Sorry, I think there's a mistake", "Sorry, we didn't have the wine"], keys: ["check", "mistake", "wine"], whisper: "¡Demasiado! Pide que la revisen: «Could you check the bill, please?»", curve: true, aside: "Ninety? We didn't even have wine!" },
    { at: "bill", say: "Sorry, the card machine's not working today.", means: "Lo siento, hoy no funciona la máquina de tarjetas.", answers: ["Can I pay by cash", "Is there a cash machine nearby", "No worries, I'll pay cash"], keys: ["cash"], whisper: "Busca otra forma de pagar: «Can I pay by cash?»", curve: true },
  ],
};

/** Someone cuts in, then you take the floor back. The waiter where there is one; otherwise your companion's phone. */
export const CUTIN: Record<"en" | "es", { staff: RoleTurn; back: RoleTurn; phone: RoleTurn }> = {
  es: {
    staff: { say: "¡Perdón por interrumpir! ¿Os traigo más agua?", means: "Sorry to interrupt! Shall I bring you more water?", answers: ["Sí, por favor", "No, gracias, estamos bien", "Vale, gracias"], keys: ["sí", "no", "gracias", "vale"], whisper: "Answer quickly, then get back to your chat: «Sí, por favor.»", cutin: true },
    back: { by: C, say: "Bueno, ¿qué me estabas diciendo?", means: "So, what were you telling me?", answers: ["Como te decía", "Bueno, a lo que iba", "Pues nada, lo que te decía"], keys: ["decía", "iba"], whisper: "Take the floor back: «Como te decía…»", cutin: true },
    phone: { by: C, say: "¡Perdona, un segundo, que me escribe mi madre! Vale, ya. ¿Qué me decías?", means: "Sorry, one second, my mum's texting me! OK, done. What were you saying?", answers: ["Como te decía", "Bueno, a lo que iba", "Te decía que"], keys: ["decía", "iba"], whisper: "Take the floor back: «Bueno, a lo que iba…»", cutin: true },
  },
  en: {
    staff: { say: "Sorry to interrupt! More water for the table?", means: "¡Perdón por interrumpir! ¿Más agua para la mesa?", answers: ["Yes, please", "No thanks, we're fine", "Lovely, thanks"], keys: ["yes", "no", "thanks", "please", "lovely"], whisper: "Contesta rápido y vuelve a tu charla: «Yes, please.»", cutin: true },
    back: { by: C, say: "Sorry, what were you saying?", means: "Perdona, ¿qué me estabas diciendo?", answers: ["As I was saying", "Anyway, where was I", "Like I was saying"], keys: ["saying", "anyway"], whisper: "Recupera la palabra: «As I was saying…»", cutin: true },
    phone: { by: C, say: "Sorry, one sec, my mum's texting me! OK, done. What were you saying?", means: "¡Perdona, un segundo, que me escribe mi madre! Vale, ya. ¿Qué me decías?", answers: ["As I was saying", "Anyway, where was I", "Like I was saying"], keys: ["saying", "anyway"], whisper: "Recupera la palabra: «Anyway, where was I…»", cutin: true },
  },
};
