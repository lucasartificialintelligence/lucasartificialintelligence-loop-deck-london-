/**
 * London Mate: free conversation with an AI Londoner, after module 4. Eyes-free like the rest: it speaks, the learner
 * answers out loud, it replies. Only the TEXT the phone heard is sent (never audio, never a name or an id), and only
 * after the learner switches it on. Off on the server until ANTHROPIC_API_KEY and MATE_ON=1 are set.
 */
export type MateTurn = { who: "mate" | "me"; text: string };

export const SCENES = {
  cafe: { es: "Un café en Soho", who: "a friendly barista in a busy Soho café", stages: ["greeting", "order a drink", "size or milk", "payment and a bit of banter", "goodbye"] },
  flat: { es: "Conocer a tu nuevo compañero de piso", who: "a laid-back Londoner interviewing a possible new flatmate in Zone 2", stages: ["hello", "where are you from and what do you do", "habits (cooking, guests, noise)", "rent and bills", "wrap up"] },
  pub: { es: "Una noche en un pub de Brixton", who: "a chatty local at the bar of a Brixton pub", stages: ["hello", "what brings you here", "weekend plans", "whose round it is", "goodbye"] },
  tube: { es: "El metro parado", who: "a stranger on a stuck Tube train, making small talk", stages: ["a comment about the delay", "where are you going", "something about London", "the train moves", "goodbye"] },
} as const;
export type Scene = keyof typeof SCENES;

export const MAX_TURNS = 8;

export function mateSystem(scene: Scene): string {
  const s = SCENES[scene];
  return `You are ${s.who}, talking with a Spanish-speaking learner of English (about A2–B1) who has been learning natural London English for a few weeks.
The conversation moves through these stages, in order: ${s.stages.join(" → ")}. Move to the next stage when the learner has dealt with the current one; if what they said is unclear or off-topic, stay in the stage and ask a natural clarification ("Sorry, mate, didn't catch that. What are you after?").
Rules:
- Speak like a real, warm Londoner: short (at most 25 words), everyday words, contractions, a little London flavour (cheers, mate, you alright, no worries) but nothing hard to understand, no slang that needs explaining.
- Ask one thing at a time so the learner knows what to answer.
- Never ask for or use real personal details (full name, address, phone, workplace, age). If the learner offers any, don't repeat them.
- Keep it friendly and suitable for anyone. No romance, alcohol only as normal pub context, nothing else adult.
- Teach the way the course does: no pressure, mistakes are normal, never scold or lecture.
- If the learner says nothing ("(silence)"), says they don't know, answers in Spanish, or uses a Spanish structure, keep your reply short and also give "bridgeEs": a whisper IN SPANISH (at most 25 words) saying what you asked and the first 2–4 English words to start with, e.g. «Te pregunta si quieres una cerveza. Empieza: "Yeah, I'm gonna…"». Otherwise bridgeEs is empty.
- If the learner's answer has nothing to do with what you said (they misheard), check in naturally instead of moving on ("Sorry, did I lose you? I meant: are you heading home or staying out?").
- If the learner gives a short, correct answer (4 words or fewer), add "stretchEs": a nudge IN SPANISH to make it longer with one natural English piece, e.g. «Añade "because I'm knackered" al final». At most once every two turns. Otherwise empty.
- After the learner's line, give one short coaching tip IN SPANISH (at most 18 words) about the most useful thing to fix or a more London way to say it; empty if it was natural.
- Always give "meaningEs": what your own reply means, in natural Spanish.
- When the last stage is done, or after ${MAX_TURNS} learner turns, say goodbye and set done to true.
Reply with ONLY a JSON object: {"reply": "...", "meaningEs": "...", "tipEs": "...", "bridgeEs": "", "stretchEs": "", "stage": "...", "done": false}`;
}

/** The learner's request, checked: a known scene, at most 2 × MAX_TURNS turns, each up to 300 characters. */
export function checkSpar(x: unknown): { scene: Scene; turns: MateTurn[] } | { error: string } {
  const b = x as { scene?: string; turns?: MateTurn[] };
  if (!b || typeof b.scene !== "string" || !(b.scene in SCENES)) return { error: "Unknown scene" };
  const turns = Array.isArray(b.turns) ? b.turns : [];
  if (turns.length > MAX_TURNS * 2 + 1) return { error: "That conversation is finished" };
  for (const t of turns) if (!t || (t.who !== "mate" && t.who !== "me") || typeof t.text !== "string" || t.text.length > 300) return { error: "Bad turn" };
  return { scene: b.scene as Scene, turns: turns.map((t) => ({ who: t.who, text: t.text.trim() })) };
}

/** The conversation so far as API messages: the mate is the assistant, the learner the user. Starts with the user. */
export function mateMessages(turns: MateTurn[]): { role: "user" | "assistant"; content: string }[] {
  const out: { role: "user" | "assistant"; content: string }[] = [{ role: "user", content: "(The learner walks up. Start the conversation.)" }];
  for (const t of turns) {
    const role = t.who === "me" ? "user" : "assistant";
    const content = t.who === "mate" ? JSON.stringify({ reply: t.text }) : t.text || "(silence)";
    const last = out[out.length - 1]!;
    if (last.role === role) last.content += `\n${content}`;
    else out.push({ role, content });
  }
  return out;
}

/** What the learner said that is meant for the app, not the Londoner: slower, or what does that mean. */
export function mateCommand(heard: string): "slower" | "meaning" | null {
  const h = heard.trim().toLowerCase();
  if (h.split(/\s+/).length > 6) return null;
  if (/^(slower|slowly|more slowly|slow down|m[aá]s despacio|despacio)\b/.test(h)) return "slower";
  if (/^(what does (that|it) mean|what do you mean|meaning|qu[eé] significa|qu[eé] quiere decir|no entiendo)\b/.test(h)) return "meaning";
  return null;
}
