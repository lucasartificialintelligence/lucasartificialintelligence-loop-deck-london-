/**
 * Where a learner starts (the owner, 17 Dec): first the language they want, then their level (beginner A1–A2,
 * intermediate B1–B2, advanced C1–C2), then what they want out of it. From that, a short path: beginners start with
 * the alphabet, one small step at a time; everyone else starts where they'd learn most. The CEFR letters are the
 * learner's own description of their level, never a certificate or a test result.
 *
 * Kept on the phone only (localStorage), like everything else.
 */
import type { AlphaLang } from "./alphabet";
import { FOUNDATION } from "./foundation";
import { EN_TIPS } from "@/content/english-tips";
import { ES_ALL } from "@/content/spanish";
import { ALL_LESSONS } from "./lessons-list";
import { rolePlay, sceneFor } from "@/content/roleplays";

export type Level = "beginner" | "intermediate" | "advanced";
export type Goal = "conversation" | "fluent" | "travel" | "work" | "pronunciation";
export type Profile = { learn: AlphaLang; level: Level; goal: Goal; at: string };

export const PROFILE_KEY = "loopdeck.profile";

/** The words for each choice, in the language the learner reads (Spanish for learners of English, and the other way). */
export const LEVELS: Record<Level, { cefr: string; es: string; en: string; esLine: string; enLine: string }> = {
  beginner: { cefr: "A1–A2", es: "Principiante", en: "Beginner", esLine: "Desde cero, o sé muy poco.", enLine: "From zero, or I know very little." },
  intermediate: { cefr: "B1–B2", es: "Intermedio", en: "Intermediate", esLine: "Me defiendo, pero me cuesta hablar con fluidez.", enLine: "I get by, but speaking doesn't flow yet." },
  advanced: { cefr: "C1–C2", es: "Avanzado", en: "Advanced", esLine: "Hablo bien; quiero pulir el acento y entender a los nativos.", enLine: "I speak well; I want to polish my accent and follow native speed." },
};
export const GOALS: Record<Goal, { es: string; en: string }> = {
  conversation: { es: "Mantener una conversación", en: "Hold a conversation" },
  fluent: { es: "Hablar con fluidez", en: "Become fluent" },
  travel: { es: "Viajar o mudarme", en: "Travel or move there" },
  work: { es: "Trabajo", en: "Work" },
  pronunciation: { es: "Mejorar la pronunciación", en: "Better pronunciation" },
};

export type Step = { title: string; href: string; note: string; /** Why this step is B1–B2 (17 Dec): the skill it trains, in one line. */ focus?: string; /** How long, how many turns, and whether it throws a curveball. */ meta?: string; /** The one trap to watch on this step (17 Dec: B1–B2 Watch out lines). */ ojo?: string; /** First step of a stage (18 Dec): the stage heading shown above it. */ stage?: string; /** What kind of Watch out (18 Dec): how it lands socially, or how the words fit together. */ ojoKind?: "tone" | "built"; /** What the step trains, as a C1–C2 skill (18 Dec, Gemini: "tag each card by cognitive operation"). */ skill?: string };

/** The path for a profile: a few steps, in the reader's language, every one a real page. */
const OJO_BUILT = new Set(["/spanish/esh26", "/spanish/esh19", "/spanish/esh35", "/spanish/esh25", "/lesson/enh40", "/lesson/enh30", "/lesson/enh51", "/lesson/enh20", "/lesson/enh41", "/lesson/enh44", "/lesson/enh50", "/lesson/enh45", "/lesson/enh48", "/lesson/enh27"]);

export function pathFor(p: Pick<Profile, "learn" | "level" | "goal">): Step[] {
  const steps: Step[] = [];
  if (p.learn === "en") {
    if (p.level === "beginner") {
      // The eight-step foundation: sounds and letters, building blocks, then the first conversation.
      for (const f of FOUNDATION.en) steps.push({ title: f.title, href: f.href, note: f.note });
      // Trucos y consejos (17 Dec): the English hints & tips; the start path shows only the next one (FoundationPath).
      for (const t of EN_TIPS) steps.push({ title: `Trucos: ${t.titleEs}`, href: `/lesson/${t.id}`, note: t.goalEs });
    } else if (p.level === "intermediate") {
      // B1–B2 (17 Dec, the owner's review: "intermediate" was repeating café basics). Real-life friction and storytelling.
      steps.push({ title: "Gana tiempo y no te quedes en blanco", href: "/lesson/enh40", note: "Well o let me think para ganar un segundo, the thing is para dar un motivo, I mean para reformular: pensar sin callarte.", focus: "Objetivo: no quedarte en blanco mientras piensas", ojo: "Ojo: nunca «it's that…» para es que: the thing is…", stage: "Etapa 1 · Mantén la conversación" });
      steps.push({ title: "Que no muera la charla", href: "/lesson/enh49", note: "What about you?, sorry to jump in, I'd better get going: entrar, moverse y salir.", focus: "Objetivo: mantener viva una charla, en pareja y en grupo", ojo: "Ojo: no esperes un silencio total para entrar; nunca llega." });
      steps.push({ title: "Historias y planes que cambian", href: "/lesson/enh30", note: "First, I was going to, in the end; he told me, I told him.", focus: "Objetivo: contar lo que ibas a hacer y lo que pasó al final", ojo: "Ojo: con persona, told: «he told me». Nunca «he said me»." });
      steps.push({ title: "Una historia con gancho", href: "/lesson/enh51", note: "You'll never guess…, turns out…, so anyway…: gancho, giro y final.", focus: "Objetivo: contarlo para que no desconecten", ojo: "Ojo: al final de una historia es «in the end», no «at the end»." });
      steps.push({ title: "Opiniones con matices", href: "/lesson/enh20", note: "Primero I agree o I don't agree; luego for me, I think o in my opinion, sin sonar a libro.", focus: "Objetivo: discrepar y matizar, no solo decir que sí", ojo: "Ojo: «I agree», nunca «I am agree»; y suaviza con «it depends» antes de un «no» seco." });
      steps.push({ title: "Errores y quejas, con educación", href: "/lesson/enh41", note: "Sorry, I think there's a mistake. Could you check the bill?", focus: "Objetivo: protestar con educación, sin sonar brusco", ojo: "Ojo: pedir en un restaurante es order (I ordered the fish); revise es repasar, no revisar.", stage: "Etapa 2 · Consigue lo que necesitas" });
      steps.push({ title: "Pedir favores y negociar", href: "/lesson/enh44", note: "Would you mind…?, … works better for me, y decir que no con cariño y otra opción.", focus: "Objetivo: pedir y ajustar sin sonar seco ni pedir perdón de más", ojo: "Ojo: «would you mind + -ing», nunca «would you mind to…»." });
      steps.push({ title: "Defiende tu caso", href: "/lesson/enh50", note: "What I'd like is…, the fair thing would be…, at the very least…: pide el resultado.", focus: "Objetivo: pedir un reembolso, un cambio o una fecha nueva, con calma", ojo: "Ojo: reembolso es refund; return es devolver el producto." });
      steps.push({ title: "Cuando no te sale la palabra", href: "/lesson/enh45", note: "It's a kind of…, it's for…, it's the place where…: descríbelo, no te pases al español.", focus: "Objetivo: seguir hablando aunque te falte una palabra", ojo: "Ojo: «it's for opening», nunca «it's for open»." });
      steps.push({ title: "Al teléfono", href: "/lesson/enh48", note: "I'm calling to…, could you say that again?, who's calling?", focus: "Objetivo: una llamada de verdad, sin cara ni gestos", ojo: "Ojo: al teléfono se dice «It's Ana», nunca «I am Ana»." });
      steps.push({ title: "Problemas de verdad", href: "/lesson/enh47", note: "I'm calling about…, I need someone to come out today, who should I speak to?", focus: "Objetivo: no perder la calma cuando te pasan de uno a otro", ojo: "Ojo: «that's not my department» no es un callejón sin salida: pregunta quién y pídelo por escrito." });
      steps.push({ title: "Lo que pudo ser", href: "/lesson/enh27", note: "I should have…, I could have…: oportunidades perdidas y consejos.", focus: "Objetivo: hablar de lo que pudo haber sido y de lo que harías", ojo: "Ojo: «I should have gone», nunca «I should have go».", stage: "Etapa 3 · Lee a la gente y adáptate" });
      steps.push({ title: "Lee entre líneas", href: "/lesson/enh46", note: "We'll see, it's up to you, it's not a big deal: lo que dicen y lo que quieren decir.", focus: "Objetivo: pillar los «no» educados y los avisos, y responder al sentimiento", ojo: "Ojo: «we'll see» casi nunca es un sí; no insistas y propón otro día." });
      steps.push({ title: "Inglés rápido", href: "/lesson/lab-mle", note: "El inglés rápido de Londres, a velocidad real.", focus: "Objetivo: entender la velocidad real, no la del libro", ojo: "Ojo: no esperes a entender cada palabra; pilla las clave y pide sorry? si hace falta." });
      steps.push({ title: "El reto: cuatro imprevistos, un café", href: "/roleplay/gauntlet-en", note: "Cambia el precio, falta un dato, una pregunta personal y las prisas, uno tras otro.", focus: "Objetivo: recuperarte rápido, no perfecto", ojo: "Ojo: no repases el imprevisto anterior; responde al nuevo." });
      steps.push({ title: "Escena de final de nivel: salir a cenar", href: "/roleplay/dinner-en", note: "Júntalo todo cuando el plan cambia a mitad de escena: pide, resuelve dos imprevistos y paga, en voz alta.", focus: "Objetivo: adaptarte cuando el plan cambia a mitad de la charla", ojo: "Ojo: un imprevisto no es un error. Pregunta, adáptate y sigue." });
    } else {
      // C1–C2 (18 Dec, the owner's review: "stop thinking in topics; nuance, persuasion, speed"). Three stages, then an optional warm-up.
      steps.push({ title: "Reto de 60 segundos", href: "/hotseat", note: "Un tema al azar, 10 segundos para pensar y un minuto sin parar. Luego: velocidad, conectores y muletillas.", focus: "Objetivo: no quedarte en blanco cuando la charla va rápido", ojo: "Ojo: «o sea» y «bueno» delatan al hispanohablante; cámbialos por «well» o «I mean».", stage: "Etapa 1 · Piensa sobre la marcha" });
      steps.push({ title: "Inglés rápido", href: "/lesson/lab-mle", note: "El inglés rápido de Londres, a velocidad real.", focus: "Objetivo: entender la velocidad real, no la del libro", ojo: "Ojo: no esperes a entender cada palabra; pilla las clave y pide sorry? si hace falta." });
      steps.push({ title: "No sueltes la palabra", href: "/interrupt", note: "Alguien te interrumpe a los pocos segundos: mantén la palabra con let me finish o hang on, y termina.", focus: "Objetivo: no ceder la palabra cuando te cortan", ojo: "Ojo: no te pares en seco; sigue hablando y nombra la interrupción con ligereza." });
      steps.push({ title: "El reto: cuatro imprevistos, un café", href: "/roleplay/gauntlet-en", note: "Cambia el precio, falta un dato, una pregunta personal y las prisas, uno tras otro.", focus: "Objetivo: recuperarte rápido, no perfecto", ojo: "Ojo: no repases el imprevisto anterior; responde al nuevo." });
      steps.push({ title: "Cuéntaselo", href: "/briefing", note: "Un audio rápido, una sola vez: pásale lo importante a alguien que no estaba, en su tono.", focus: "Objetivo: mediar, no traducir palabra por palabra", ojo: "Ojo: empieza por lo que necesita saber (la fecha, el cambio), no por el principio del audio.", stage: "Etapa 2 · Suena natural" });
      steps.push({ title: "Auditoría de versiones", href: "/audit", note: "Dos mensajes que no coinciden: lo que dicen los dos, lo que dice solo una parte y lo que no dice nadie.", focus: "Objetivo: contar un conflicto con justicia, sin tomar partido", ojo: "Ojo: «according to him…», «she says…»: di de quién es cada versión." });
      steps.push({ title: "Dilo sin la palabra", href: "/blind", note: "Una frase densa con sus tres palabras clave prohibidas: transmite la idea igualmente.", focus: "Objetivo: no quedarte en blanco nunca por una palabra", ojo: "Ojo: it's a kind of…, it's for…, the place where…: descríbelo, no te pares." });
      steps.push({ title: "Lo mismo, de tres maneras", href: "/lesson/ena1", note: "Un amigo, un cliente, un email: «sorry I'm running late», «apologies for the delay».", focus: "Objetivo: el registro justo para cada persona", ojo: "Ojo: en un email de trabajo, «I look forward to hearing from you», nunca «I wait your answer»." });
      steps.push({ title: "Decir que no sin decir no", href: "/lesson/ena2", note: "I'm afraid…, I see it a bit differently, let me have a think.", focus: "Objetivo: rechazar y discrepar a la británica", ojo: "Ojo: un «no» seco suena muy duro en Reino Unido; suaviza, da una razón y ofrece otra opción." });
      steps.push({ title: "El dial del tono", href: "/tone", note: "Un mensaje seco o demasiado servil: dilo un punto más cálido, o un punto más firme.", focus: "Objetivo: ajustar cómo suenas, no solo lo que dices", ojo: "Ojo: firme no es grosero: «I'm asking you to…, by Friday at the latest» es firme y educado." });
      steps.push({ title: "Cuando llegue: when I get", href: "/lesson/ena3", note: "I want you to come, when I get home, if I'd known: las trampas de siempre.", focus: "Objetivo: quitarte los fallos que delatan al hispanohablante", ojo: "Ojo: después de «when» y de «if», nada de «will» ni «would»." });
      steps.push({ title: "Defender tu opinión", href: "/lesson/ena4", note: "The thing is…, having said that, even so, all in all.", focus: "Objetivo: sostener un argumento de principio a fin", ojo: "Ojo: «I take your point» antes de discrepar suena firme y educado.", stage: "Etapa 3 · Lleva la voz cantante" });
      steps.push({ title: "Concede y gira", href: "/pivot", note: "Un argumento fuerte en contra: dale la razón en lo mejor y gira hacia lo tuyo, sin «but».", focus: "Objetivo: discrepar sin perder a la otra persona", ojo: "Ojo: «I take your point, however…» suena firme; «yes, but…» suena a que no has escuchado." });
      steps.push({ title: "La escalera del abogado del diablo", href: "/ladder", note: "Una postura, tres ataques: libre, sin muletillas y, al final, en formal ante alguien de más rango.", focus: "Objetivo: no perder el hilo cuando aprietan", ojo: "Ojo: sin «but» ni «like», usa «that said» o «even so» para girar." });
      steps.push({ title: "Lee entre líneas", href: "/lesson/enh46", note: "We'll see, it's up to you, it's not a big deal: lo que dicen y lo que quieren decir.", focus: "Objetivo: pillar los «no» educados y los avisos, y responder al sentimiento", ojo: "Ojo: «we'll see» casi nunca es un sí; no insistas y propón otro día." });
      steps.push({ title: "El radar del subtexto", href: "/radar", note: "We'll see, it's up to you, that's one option: elige lo que de verdad quieren decir y escucha una buena respuesta.", focus: "Objetivo: oír el «no» dentro de un «sí» educado", ojo: "Ojo: «it's up to you» a veces es un aviso, no un permiso." });
      steps.push({ title: "Taller de arreglos", href: "/repair", note: "Metiste la pata: reconócelo, di lo que querías decir y sigue, sin cambiar al español.", focus: "Objetivo: recuperarte de un patinazo con naturalidad", ojo: "Ojo: con un «sorry» basta; tres seguidos suenan a drama." });
      steps.push({ title: "La sala de acentos", href: "/dialects", note: "Londres, Nueva York, Dublín: lo mismo de tres maneras. Lift, elevator; cupboard, press.", focus: "Objetivo: entender más de un inglés", ojo: "Ojo: «grand» en Irlanda es «bien, sin problema», no «grandioso»." });
      steps.push({ title: "Escena de final de nivel: salir a cenar", href: "/roleplay/dinner-en", note: "Pide, resuelve dos imprevistos y paga, en voz alta, cuando el plan cambia.", focus: "Objetivo: adaptarte cuando el plan cambia a mitad de la charla", ojo: "Ojo: un imprevisto no es un error. Pregunta, adáptate y sigue." });
      steps.push({ title: "Jefes finales de pronunciación (opcional)", href: "/practice", note: "Un hábito cada vez: th, la t de Londres, la h, la s.", stage: "Calentamiento (opcional)" });
      steps.push({ title: "Prueba mensual (opcional)", href: "/test/month", note: "Dónde estás en cada parte del curso." });
    }
    const extra: Record<Goal, Step> = {
      conversation: { title: "Respuestas de reflejo", href: "/lesson/lab-reply", note: "You alright? Cheers! Contestar al momento." },
      fluent: { title: "Apagón de la schwa", href: "/lesson/lab-blackout", note: "Hablar y entender sin pararte en cada palabra." },
      travel: { title: "Rescates de 3 minutos", href: "/practice", note: "El médico, el piso, el transporte: lo urgente." },
      work: { title: "La oficina y las videollamadas", href: "/lesson/pack-office", note: "Reuniones, el micro silenciado, pedir con educación." },
      pronunciation: { title: "Jefe final: la th", href: "/lesson/boss-th", note: "Frases difíciles para un solo sonido." },
    };
    steps.push(extra[p.goal]);
  } else {
    if (p.level === "beginner") {
      // The eight-step foundation: sounds, letters, building blocks, then the first conversation.
      for (const f of FOUNDATION.es) steps.push({ title: f.title, href: f.href, note: f.note });
      // Hints & tips (17 Dec): a quick hack after the foundation, for talking about the past straight away.
      steps.push({ title: "Hints & tips: speak in the past in 1 minute", href: "/spanish/esh1", note: "Fui a, estaba, iba a: three chunks, no verb endings." });
      steps.push({ title: "Hints & tips: 4 words beginners overlook", href: "/spanish/esh2", note: "Había, hay, habrá, habría: one word for one or many." });
      steps.push({ title: "Hints & tips: sound fluent before you are", href: "/spanish/esh3", note: "Greet, hook, then your rehearsed answer: primero, también, y otra cosa." });
      steps.push({ title: "Hints & tips: the best and the worst", href: "/spanish/esh4", note: "El, la or lo with mejor and peor: six phrases from one idea." });
      steps.push({ title: "Hints & tips: 4 pairs of words not to confuse", href: "/spanish/esh5", note: "Tiempo or vez, tomar or llevar, salir or dejar, cualquier or cualquiera." });
      steps.push({ title: "Hints & tips: para or por in under a minute", href: "/spanish/esh6", note: "Para by default; por for how long and how much." });
      steps.push({ title: "Hints & tips: quick commands in 30 seconds", href: "/spanish/esh7", note: "-ar to -a, -er and -ir to -e: mira, escucha, come, abre." });
      steps.push({ title: "Hints & tips: never get stuck on a missing word", href: "/spanish/esh8", note: "La cosa: describe it, or say what it's for." });
      steps.push({ title: "Hints & tips: 5 rules your teacher hasn't taught you", href: "/spanish/esh9", note: "Hace, qué tan, the little a, llevo, and -ía for would." });
      steps.push({ title: "Hints & tips: the 4 meanings of que", href: "/spanish/esh10", note: "What, than, that, and so: one word, four jobs." });
      steps.push({ title: "Hints & tips: he sido or he estado", href: "/spanish/esh11", note: "Two ways to say I have been: who you've been, or how, where and doing." });
      steps.push({ title: "Hints & tips: bueno or bien, malo or mal", href: "/spanish/esh12", note: "A person or thing, or how it's done." });
      steps.push({ title: "Hints & tips: tú, te or ti", href: "/spanish/esh13", note: "Doing it, getting it, or after para, de, por, en." });
      steps.push({ title: "Hints & tips: eres or estás", href: "/spanish/esh14", note: "Who or what someone is, or how, where and doing." });
      steps.push({ title: "Hints & tips: reflexive verbs explained simply (me, te, se, nos)", href: "/spanish/esh15", note: "Me afeité, se bañaron: a little word in front." });
      steps.push({ title: "Hints & tips: why ¿, and how to ask questions", href: "/spanish/esh16", note: "Same words, rising voice." });
      steps.push({ title: "Hints & tips: who it's done for (me, te, le, nos, les)", href: "/spanish/esh17", note: "Le compré la cerveza: the little word goes in front." });
      steps.push({ title: "Hints & tips: what al means (a + el = al)", href: "/spanish/esh18", note: "Fui al parque, fui a la playa, and del." });
      steps.push({ title: "Hints & tips: how to give an opinion", href: "/spanish/esh19", note: "Agree or disagree, then para mí, pienso que, en mi opinión." });
      steps.push({ title: "Hints & tips: two ways to say it (lo or la)", href: "/spanish/esh20", note: "Quiero comprarlo, quiero comprarla." });
      steps.push({ title: "Hints & tips: 5 more pairs not to confuse", href: "/spanish/esh21", note: "Divertido / gracioso, mucho / muy, buscar / encontrar…" });
      steps.push({ title: "Hints & tips: a year of Spanish in 90 seconds", href: "/spanish/esh22", note: "Five rules at once, and cómpralo / cómprala." });
      steps.push({ title: "Hints & tips: 5 more rules (words running together, and I will)", href: "/spanish/esh23", note: "Dondestá, mijo, caminaré." });
      steps.push({ title: "Hints & tips: 4 ways to say I was", href: "/spanish/esh24", note: "Era, fui, estaba, estuve: one simple grid." });
      steps.push({ title: "Hints & tips: I should have, I could have", href: "/spanish/esh25", note: "Debería haber ganado, podría haber respondido." });
      steps.push({ title: "Hints & tips: past, present and future -ing", href: "/spanish/esh27", note: "Estaba, estoy, estaré + -ando / -iendo." });
      steps.push({ title: "Hints & tips: tell a story and share gossip", href: "/spanish/esh26", note: "Primero, fui a, me dijo, le dije…" });
      steps.push({ title: "Hints & tips: 2 ways to say to try", href: "/spanish/esh28", note: "Probar a thing, intentar an action: quiero probar la comida, quiero intentar nadar." });
      steps.push({ title: "Hints & tips: 4 simple phrases", href: "/spanish/esh29", note: "Acabo de, iba a, estoy, voy a: one real day in one sentence." });
      steps.push({ title: "Hints & tips: the general se", href: "/spanish/esh30", note: "¿Se puede entrar? Read se as the old-fashioned one." });
      steps.push({ title: "Hints & tips: stop saying yo quiero", href: "/spanish/esh31", note: "¿Me das…?, ¿me pones…?, ¿tendrás…?: order like a local." });
      steps.push({ title: "Hints & tips: 10 everyday commands", href: "/spanish/esh32", note: "Venga, fíjate, olvídalo, apúrate… with -te and -lo on the end." });
      steps.push({ title: "Hints & tips: entiendo vs comprendo", href: "/spanish/esh33", note: "Entiendo every day; comprendo, and te comprendo, when it runs deeper." });
    } else if (p.level === "intermediate") {
      // B1–B2 (17 Dec, the owner's review: "intermediate" was repeating café basics). Real-life friction and storytelling.
      steps.push({ title: "Buy thinking time and keep the floor", href: "/spanish/esh34", note: "A ver to buy a beat, es que for a reason, o sea to rephrase, digamos for a guess: no more freezing.", focus: "Focus: holding the floor while you build a sentence", ojo: "Watch out: one filler per sentence; «o sea» in every line sounds nervous.", stage: "Stage 1 · Keep the conversation going" });
      steps.push({ title: "Keep the chat going", href: "/spanish/esh43", note: "¿Y tú?, perdón que me meta, cambiando de tema, bueno, os dejo: in, around and out.", focus: "Focus: keeping a chat alive, in pairs and in groups", ojo: "Watch out: don't wait for total silence to join in; it never comes." });
      steps.push({ title: "Stories and changing plans", href: "/spanish/esh26", note: "Primero, iba a, al final; me dijo, le dije: what happened instead.", focus: "Focus: telling what you planned vs what really happened", ojo: "Watch out: le dije = I told him or her; le dijo = he or she told him or her." });
      steps.push({ title: "A story with a hook", href: "/spanish/esh45", note: "No te lo vas a creer, resulta que…, total, que…: hook, twist, landing.", focus: "Focus: telling it so people stay with you", ojo: "Watch out: no long setup; the hook goes first." });
      steps.push({ title: "Opinions with nuance", href: "/spanish/esh19", note: "Agree or disagree first, then add para mí, pienso que or en mi opinión.", focus: "Focus: disagreeing and softening, not just saying yes", ojo: "Watch out: «estoy de acuerdo», never «soy de acuerdo»; and soften with «depende» before a flat «no»." });
      steps.push({ title: "Mix-ups and polite pushback", href: "/spanish/esh35", note: "Creo que hay un error; esto no es lo que pedí. ¿Puedes revisar la cuenta?", focus: "Focus: pushing back politely without sounding harsh", ojo: "Watch out: «lo que pedí», keep the lo; and «podrías» sounds softer than «puedes».", stage: "Stage 2 · Get what you need" });
      steps.push({ title: "Requests, favours and negotiating", href: "/spanish/esh38", note: "¿Te importaría…?, me vendría mejor…, and saying no warmly with another option.", focus: "Focus: asking and adjusting without being blunt or over-apologising", ojo: "Watch out: a flat «no» sounds rude; lo siento + a reason + another option." });
      steps.push({ title: "Making your case", href: "/spanish/esh44", note: "Lo que quiero es…, lo justo sería…, al menos…: ask for the outcome.", focus: "Focus: asking for a refund, a swap or a new date, calmly", ojo: "Watch out: say what you want first, not the whole backstory." });
      steps.push({ title: "When the word won't come", href: "/spanish/esh39", note: "Es una especie de…, sirve para…, el sitio donde…: describe it, don't switch to English.", focus: "Focus: keeping going when you're missing a word", ojo: "Watch out: when they guess wrong, refine it: «no exactamente, es más bien…»." });
      steps.push({ title: "On the phone", href: "/spanish/esh42", note: "Le llamo para…, ¿me lo puede repetir?, ¿de parte de quién?", focus: "Focus: a real call, with no face and no gestures", ojo: "Watch out: before you hang up, say the key detail back." });
      steps.push({ title: "Real-life problems", href: "/spanish/esh41", note: "Le llamo porque…, necesito que alguien venga hoy, ¿con quién tengo que hablar?", focus: "Focus: staying calm and clear when you're passed from person to person", ojo: "Watch out: «eso no me toca a mí» isn't a dead end: ask who, and get it in writing." });
      steps.push({ title: "What ifs and regrets", href: "/spanish/esh25", note: "Debería haber…, podría haber…, and yo que tú: missed chances and advice.", focus: "Focus: talking about what could have been, and what you'd do", ojo: "Watch out: «debería haber estudiado», with -ado or -ido on the end.", stage: "Stage 3 · Read people and adapt" });
      steps.push({ title: "Reading the room", href: "/spanish/esh40", note: "Ya veremos, tú sabrás, tampoco es para tanto: what they say vs what they mean.", focus: "Focus: catching brush-offs and warnings, and answering the feeling", ojo: "Watch out: «ya veremos» is rarely a yes; don't push, offer another day." });
      steps.push({ title: "Fast speech", href: "/spanish/esrs", note: "Catch linked words and fillers at natural speed.", focus: "Focus: catching real speed, not textbook speed", ojo: "Watch out: don't wait for every word; catch the key ones and ask ¿perdona? if you need to." });
      steps.push({ title: "The gauntlet: four curveballs, one coffee", href: "/roleplay/gauntlet-es", note: "A price change, a missing detail, a personal question and a time crunch, back to back.", focus: "Focus: recovering fast, not perfectly", ojo: "Watch out: don't replay the last curveball in your head; answer the new one." });
      steps.push({ title: "End-of-level scene: going out for dinner", href: "/roleplay/dinner-es", note: "Pull it all together when the plan shifts mid-scene: order, cope with two curveballs, and pay, out loud.", focus: "Focus: adapting when the plan changes mid-conversation", ojo: "Watch out: a curveball isn't a mistake. Ask, adapt, and keep going." });
    } else {
      // C1–C2 (18 Dec, the owner's review: "stop thinking in topics; nuance, persuasion, speed"). Three stages, then an optional warm-up.
      steps.push({ title: "60-second hot seat", href: "/hotseat?c=es", note: "A random topic, 10 seconds to think, a minute without stopping. Then: speed, joining phrases and fillers.", focus: "Focus: not freezing when the conversation moves fast", ojo: "Watch out: «um» and «like» give you away; swap them for «bueno», «a ver» or «pues».", stage: "Stage 1 · Think on your feet" });
      steps.push({ title: "Fast speech", href: "/spanish/esrs", note: "Catch linked words and fillers at natural speed.", focus: "Focus: catching real speed, not textbook speed", ojo: "Watch out: don't wait for every word; catch the key ones and ask ¿perdona? if you need to." });
      steps.push({ title: "Hold your turn", href: "/interrupt?c=es", note: "Someone cuts in a few seconds into your answer: keep the floor with déjame terminar or a lo que voy es que, and finish.", focus: "Focus: not giving up the floor when you're interrupted", ojo: "Watch out: don't stop dead; keep your voice going and name the interruption lightly." });
      steps.push({ title: "The gauntlet: four curveballs, one coffee", href: "/roleplay/gauntlet-es", note: "A price change, a missing detail, a personal question and a time crunch, back to back.", focus: "Focus: recovering fast, not perfectly", ojo: "Watch out: don't replay the last curveball in your head; answer the new one." });
      steps.push({ title: "Pass it on", href: "/briefing?c=es", note: "A fast voice note, heard once: relay what matters to someone who wasn't there, in their tone.", focus: "Focus: mediating, not word-for-word translating", ojo: "Watch out: lead with what they need (the date, the change), not with the start of the note.", stage: "Stage 2 · Sound natural" });
      steps.push({ title: "Claim audit", href: "/audit?c=es", note: "Two messages that don't agree: sort what both say, what only one side says, and what nobody says.", focus: "Focus: relaying a dispute fairly, without taking sides", ojo: "Watch out: «según él…», «ella dice que…»: say whose version it is." });
      steps.push({ title: "Say it without the word", href: "/blind?c=es", note: "A dense line with its three key words banned: get the idea across anyway.", focus: "Focus: never freezing on a missing word", ojo: "Watch out: es una especie de…, sirve para…, el sitio donde…: describe it, don't stop." });
      steps.push({ title: "Same thing, three ways", href: "/spanish/esa1", note: "A friend, a client, an email: perdona que llego tarde, le pido disculpas por el retraso.", focus: "Focus: the right voice for each person", ojo: "Watch out: tú with a client sounds too familiar; usted with a friend sounds cold." });
      steps.push({ title: "Saying no without saying no", href: "/spanish/esa2", note: "Me temo que…, yo lo veo de otra manera, déjame que lo piense.", focus: "Focus: turning down and disagreeing warmly, and still clearly", ojo: "Watch out: a flat «no» sounds cold; a softener, a reason, another option." });
      steps.push({ title: "Tone dial", href: "/tone?c=es", note: "A blunt or grovelling message: say it one notch warmer, or one notch firmer.", focus: "Focus: tuning how you land, not just what you say", ojo: "Watch out: firm isn't rude: «le pido que…, a más tardar el viernes» is firm and polite." });
      steps.push({ title: "Real or wished-for", href: "/spanish/esa3", note: "Busco un piso que tenga…, cuando llegue…, aunque llueva…", focus: "Focus: the instinct for «que tenga» vs «que tiene»", ojo: "Watch out: «cuando llegue a casa», never «cuando llegaré»." });
      steps.push({ title: "Arguing your point", href: "/spanish/esa4", note: "Lo que pasa es que…, dicho esto, por mucho que, aun así, en resumen.", focus: "Focus: holding a whole argument, start to finish", ojo: "Watch out: «por mucho que te guste», with the wished-for form after it.", stage: "Stage 3 · Hold the floor" });
      steps.push({ title: "Concede and turn", href: "/pivot?c=es", note: "A strong objection: grant the best of it, then turn to your side, without «pero».", focus: "Focus: disagreeing without losing the other person", ojo: "Watch out: «reconozco que…, sin embargo…» sounds firm; «sí, pero…» sounds like you didn't listen." });
      steps.push({ title: "Devil's advocate ladder", href: "/ladder?c=es", note: "One stance, three pushes: your way, then no crutch words, then formally to someone who outranks you.", focus: "Focus: keeping your thread when they push", ojo: "Watch out: no «pero» or «bueno»: turn with «ahora bien» or «aun así»." });
      steps.push({ title: "Reading the room", href: "/spanish/esh40", note: "Ya veremos, tú sabrás, tampoco es para tanto: what they say vs what they mean.", focus: "Focus: catching brush-offs and warnings, and answering the feeling", ojo: "Watch out: «ya veremos» is rarely a yes; don't push, offer another day." });
      steps.push({ title: "Subtext radar", href: "/radar?c=es", note: "Ya veremos, tú sabrás, bueno, es una opción: pick what they really mean, then hear a good reply.", focus: "Focus: hearing the no inside a polite yes", ojo: "Watch out: «tú sabrás» isn't «you know best»; it's a warning." });
      steps.push({ title: "Repair clinic", href: "/repair?c=es", note: "You put your foot in it: name the slip, say what you meant, move on, without switching to English.", focus: "Focus: recovering from a slip naturally", ojo: "Watch out: one «perdona» is enough; three in a row sounds like drama." });
      steps.push({ title: "Dialect room", href: "/dialects?c=es", note: "Madrid, Mexico City, Buenos Aires: the same thing three ways. Coche, carro, auto.", focus: "Focus: understanding more than one Spanish", ojo: "Watch out: vosotros is only Spain; in Argentina it's vos tenés, not tú tienes." });
      steps.push({ title: "End-of-level scene: going out for dinner", href: "/roleplay/dinner-es", note: "Order, cope with two curveballs and pay, out loud, when the plan shifts.", focus: "Focus: adapting when the plan changes mid-conversation", ojo: "Watch out: a curveball isn't a mistake. Ask, adapt, and keep going." });
      steps.push({ title: "Small talk and everyday mix-ups (optional)", href: "/spanish/es03", note: "False friends inside real sentences: embarazada, actualmente, excitado.", stage: "Warm-up (optional)" });
      steps.push({ title: "Viewing a flat (optional)", href: "/spanish/es02", note: "Ser and estar, and words agreeing: the slips that last longest." });
      steps.push({ title: "Sounds refresher (optional)", href: "/sounds/es/3", note: "The rolled r, j, ll, ñ, qu and gu." });
    }
  }
  // C1–C2 steps carry the skill they train (18 Dec): a ladder of operations, not topics.
  if (p.level === "advanced") for (const s of steps) s.skill = skillOf(s.href, ui0(p));
  // B1–B2 steps say how long they take and what's in them (17 Dec: learners pick by the time they have).
  const ui = p.learn === "en" ? "es" : "en";
  for (const s of steps) if (s.focus) s.meta = stepMeta(s.href, ui);
  // Two kinds of Watch out (18 Dec): tone (how it lands) or how it's built (the words themselves).
  for (const s of steps) if (s.ojo) s.ojoKind = OJO_BUILT.has(s.href) ? "built" : "tone";
  return steps;
}

/** 1 Jan (review #3): three steps for the goal, shown first on /start, for both courses. The path below is unchanged. */
const gs = (title: string, href: string, note: string): Step => ({ title: `🎯 ${title}`, href, note });
export const GOAL_STEPS: Record<"en" | "es", Record<Goal, Step[]>> = {
  en: {
    conversation: [gs("Respuestas de reflejo", "/lesson/lab-reply", "You alright? Cheers! Contestar al momento."), gs("Taller de arreglos", "/repair", "Cuando te equivocas: arreglarlo y seguir."), gs("Compañeros de charla", "/partners", "Charla corta, llevar la conversación.")],
    fluent: [gs("Apagón de la schwa", "/lesson/lab-blackout", "Sin pararte en cada palabra."), gs("Descifra el habla rápida", "/decode", "Entender a velocidad de calle."), gs("Muletillas", "/fillers", "Ganar tiempo como un nativo.")],
    travel: [gs("Rescates de 3 minutos", "/practice", "El médico, el piso, el transporte: lo urgente."), gs("Menús telefónicos", "/phone-menus", "«Press one for…»."), gs("Tarjeta para la cartera", "/wallet-card", "Lo esencial, a mano.")],
    work: [gs("La oficina y las videollamadas", "/lesson/pack-office", "Reuniones, el micro silenciado, pedir con educación."), gs("Recepción", "/work/reception", "Atender con frases cortas."), gs("Tienda", "/work/retail", "Atender en la caja y resolver problemas.")],
    pronunciation: [gs("Jefe final: la th", "/lesson/boss-th", "Frases difíciles para un solo sonido."), gs("Sonidos que se confunden", "/mixups", "ship/sheep: oye la diferencia."), gs("Mis puntos débiles", "/weak-spots", "Los sonidos que más te cuestan.")],
  },
  es: {
    conversation: [gs("Conversation partners", "/partners?c=es", "Short chats, keeping it going."), gs("Fillers", "/fillers?c=es", "Buy time like a native speaker."), gs("Real life", "/real-life?c=es", "The café, the flat, the shop.")],
    fluent: [gs("Fast-speech decoder", "/decode?c=es", "Follow real-speed Spanish."), gs("Long talk", "/long?c=es", "Keep talking for a minute."), gs("Daily mix", "/mix", "A bit of everything, every day.")],
    travel: [gs("Rescue: the train's been cancelled", "/spanish/esr5", "What to say when the plan falls apart."), gs("Trip countdown", "/trip?c=es", "A day-by-day plan to your trip."), gs("Which Spanish?", "/spanish-world/which", "Spain or Latin America: what changes.")],
    work: [gs("Workplace: hospitality", "/work/hospitality?c=es", "Front of house, politely."), gs("Workplace: retail", "/work/retail?c=es", "The till and the fitting room."), gs("Offices", "/offices?c=es", "The town hall, the bank, the doctor's.")],
    pronunciation: [gs("Sound mix-ups", "/mixups?c=es", "pero/perro: hear the difference."), gs("Stress taps", "/stress?c=es", "Where the beat falls."), gs("My weak spots", "/weak-spots?c=es", "The sounds you find hardest.")],
  },
};

const ui0 = (p: Pick<Profile, "learn">): "en" | "es" => (p.learn === "en" ? "es" : "en");
export type SkillKey = "load" | "mediate" | "register" | "reframe" | "subtext" | "adapt";
export const SKILL_KEYS: SkillKey[] = ["load", "mediate", "register", "reframe", "subtext", "adapt"];
export const SKILL_LABEL = {
  en: { load: "⚡ Under pressure", mediate: "📨 Mediate", register: "🎭 Register", reframe: "↪️ Reframe", subtext: "👀 Subtext", adapt: "🧭 Adapt" },
  es: { load: "⚡ Bajo presión", mediate: "📨 Mediar", register: "🎭 Registro", reframe: "↪️ Reencuadrar", subtext: "👀 Leer entre líneas", adapt: "🧭 Adaptarse" },
} as const;
/** Which C1–C2 skill a step trains, if any. */
export function skillKey(href: string): SkillKey | undefined {
  const h = href.split("?")[0]!;
  return /hotseat|esrs|lab-mle|gauntlet|interrupt/.test(h) ? "load" : /briefing|blind|audit/.test(h) ? "mediate" : /esa1|ena1|esa2|ena2|esa3|ena3|tone/.test(h) ? "register" : /pivot|ladder|esa4|ena4/.test(h) ? "reframe" : /esh40|enh46|radar/.test(h) ? "subtext" : /dinner|repair|dialects/.test(h) ? "adapt" : undefined;
}
/** The C1–C2 skill a step trains, as a label. */
export function skillOf(href: string, ui: "en" | "es"): string | undefined {
  const k = skillKey(href);
  return k ? SKILL_LABEL[ui][k] : undefined;
}

/** "~6 min · 12 spoken turns · curveball scene" for a lesson, hack or scene link. */
export function stepMeta(href: string, ui: "en" | "es"): string | undefined {
  const rp = /^\/roleplay\/(.+)$/.exec(href)?.[1];
  if (rp) {
    const r = rolePlay(rp);
    if (!r) return undefined;
    const curves = r.turns.filter((t) => t.curve).length;
    return ui === "es" ? `~${r.minutes} min · ${r.turns.length} turnos · ${curves} imprevistos` : `~${r.minutes} min · ${r.turns.length} turns · ${curves} curveballs`;
  }
  const id = /^\/(?:lesson|spanish)\/(.+)$/.exec(href)?.[1];
  if (!id) return undefined;
  const l: { minutes: number; segments: { kind: string }[] } | undefined = ALL_LESSONS.find((x) => x.id === id) ?? ES_ALL.find((x) => x.id === id);
  if (!l) return undefined;
  const n = l.segments.filter((x) => x.kind === "prompt").length;
  const scene = !!sceneFor(id);
  return ui === "es"
    ? `~${l.minutes} min · ${n} frases en voz alta${scene ? " · escena con imprevisto" : ""}`
    : `~${l.minutes} min · ${n} spoken turns${scene ? " · scene with a curveball" : ""}`;
}
