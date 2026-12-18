/**
 * The people on the other end of a practice call (18 Dec, the owner: "an emoji placeholder next to a real video call").
 * Drawn characters only, no photos, no real people. One is picked per scene, the same every time for that scene.
 */
export type HairStyle = "curly" | "bob" | "short" | "bun";
export type Caller = { name: string; skin: string; shade: string; hair: string; style: HairStyle; top: string; iris: string; glasses?: boolean; beard?: boolean; earrings?: boolean };

const LOOKS: Omit<Caller, "name">[] = [
  { skin: "#c68a5c", shade: "#a86f45", hair: "#2b1b12", style: "curly", top: "#d9a441", iris: "#5b3a1e", glasses: true, beard: true },
  { skin: "#f1c9a5", shade: "#dcaa83", hair: "#e3b860", style: "bob", top: "#14b8a6", iris: "#3b6e8f" },
  { skin: "#d9a57c", shade: "#bd8760", hair: "#1c1410", style: "short", top: "#1e3a8a", iris: "#4a3222", beard: true },
  { skin: "#8d5a3b", shade: "#734629", hair: "#120c09", style: "bun", top: "#dc2626", iris: "#2d1b10", earrings: true },
];
const NAMES: Record<"en" | "es", string[]> = {
  es: ["Javi", "Lucía", "Dani", "Marta"],
  en: ["Tom", "Ellie", "Sam", "Priya"],
};

/** The caller for a scene: the same scene always rings the same person. `lang` is the language of the call. */
export function callerFor(sceneId: string, lang: "en" | "es"): Caller {
  let h = 0;
  for (const ch of sceneId) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const i = h % LOOKS.length;
  return { ...LOOKS[i]!, name: NAMES[lang][i]! };
}
