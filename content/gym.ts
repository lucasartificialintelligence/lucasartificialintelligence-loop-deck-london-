/** The speaking and listening gym (30 Dec): new tools, and the ones already in Loop Deck that train the same thing. */
export type GymTool = { id: string; icon: string; title: { en: string; es: string }; line: { en: string; es: string }; href?: string; kind: "speak" | "listen" };
export const GYM: GymTool[] = [
  { id: "shadow", kind: "speak", icon: "🎧", title: { en: "Shadowing", es: "Sombra" }, line: { en: "Speak at the same time as the voice, slow to fast.", es: "Habla a la vez que la voz, de despacio a rápido." } },
  { id: "three-ways", kind: "speak", icon: "🎩", title: { en: "Say it three ways", es: "Dilo de tres formas" }, line: { en: "Polite, casual and short: the same meaning.", es: "Formal, informal y corto: lo mismo." } },
  { id: "sprint", kind: "speak", icon: "⏱️", title: { en: "Number sprints", es: "Sprints de números" }, line: { en: "60 seconds of prices, times, dates and phone numbers.", es: "60 segundos de precios, horas, fechas y teléfonos." } },
  { id: "mixups", kind: "speak", icon: "🔀", title: { en: "Minimal pairs", es: "Parejas mínimas" }, line: { en: "pero / perro: the sounds that change the meaning.", es: "ship / sheep: los sonidos que cambian el significado." }, href: "/mixups" },
  { id: "tune", kind: "speak", icon: "🎵", title: { en: "Question or statement?", es: "¿Pregunta o afirmación?" }, line: { en: "The melody: up for questions, down for statements.", es: "La melodía: sube en preguntas, baja en afirmaciones." }, href: "/tune" },
  { id: "repair", kind: "speak", icon: "🛠️", title: { en: "Repair clinic", es: "Taller de arreglos" }, line: { en: "When they don't understand: say it another way.", es: "Cuando no te entienden: dilo de otra forma." }, href: "/repair" },
  { id: "noise", kind: "listen", icon: "☕", title: { en: "Real speech, real noise", es: "Habla real, ruido real" }, line: { en: "Hear it in a busy café, a street or a station.", es: "Escúchalo en una cafetería llena, en la calle o en una estación." } },
  { id: "spot", kind: "listen", icon: "🔍", title: { en: "Spot the difference", es: "Encuentra la diferencia" }, line: { en: "Two versions of a story: what changed?", es: "Dos versiones de una historia: ¿qué cambió?" } },
  { id: "escenas", kind: "listen", icon: "📞", title: { en: "Phone calls", es: "Llamadas" }, line: { en: "Each scene ends with a 1-minute call: audio only.", es: "Cada escena acaba con una llamada de 1 minuto: solo audio." }, href: "/escenas" },
];
export const GYM_PAGES = GYM.filter((g) => !g.href).map((g) => g.id);
