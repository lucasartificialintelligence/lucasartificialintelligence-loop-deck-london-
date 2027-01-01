/**
 * A/B lesson versions (1 Jan, the ninth set #22): the same short lesson two ways. Only what differs is tested; the
 * lines are the same. Counts only, via the usage beacons.
 */
export type AbTest = { id: string; course: "en" | "es"; title: string; differs: string; lines: { cue: string; say: string }[]; a: { modelFirst: boolean; think: number }; b: { modelFirst: boolean; think: number } };
export const AB_TESTS: AbTest[] = [
  {
    id: "cafe-en",
    course: "en",
    title: "En la cafetería",
    differs: "A: hear the model first, then say it. B: try first (4 seconds), then hear the model.",
    lines: [
      { cue: "Pide un té.", say: "Could I have a tea, please?" },
      { cue: "Pregunta si aceptan tarjeta.", say: "Can I pay by card?" },
      { cue: "Pide la cuenta.", say: "Could I get the bill, please?" },
      { cue: "Da las gracias y despídete.", say: "Thanks, have a good day!" },
    ],
    a: { modelFirst: true, think: 0 },
    b: { modelFirst: false, think: 4 },
  },
  {
    id: "cafe-es",
    course: "es",
    title: "At the café",
    differs: "A: hear the model first, then say it. B: try first (4 seconds), then hear the model.",
    lines: [
      { cue: "Ask for a white coffee.", say: "Un café con leche, por favor." },
      { cue: "Ask if you can pay by card.", say: "¿Puedo pagar con tarjeta?" },
      { cue: "Ask for the bill.", say: "¿Me trae la cuenta, por favor?" },
      { cue: "Say thanks and goodbye.", say: "Gracias, ¡hasta luego!" },
    ],
    a: { modelFirst: true, think: 0 },
    b: { modelFirst: false, think: 4 },
  },
];
