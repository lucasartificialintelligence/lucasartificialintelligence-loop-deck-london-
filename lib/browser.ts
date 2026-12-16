/**
 * Which browser this is, as far as listening goes, so the help is specific rather than generic. Read on the phone
 * after load (never during render, so the server and phone pages agree).
 */
export type BrowserKind = "ios-safari" | "ios-other" | "android-chrome" | "samsung" | "firefox" | "desktop-chrome" | "edge" | "desktop-safari" | "other";

export function browserKind(ua: string): BrowserKind {
  const ios = /iPhone|iPad|iPod/.test(ua);
  if (ios) return /CriOS|FxiOS|EdgiOS/.test(ua) ? "ios-other" : "ios-safari";
  if (/SamsungBrowser/.test(ua)) return "samsung";
  if (/Firefox\//.test(ua)) return "firefox";
  if (/Edg\//.test(ua)) return "edge";
  if (/Android/.test(ua) && /Chrome\//.test(ua)) return "android-chrome";
  if (/Chrome\//.test(ua)) return "desktop-chrome";
  if (/Safari\//.test(ua)) return "desktop-safari";
  return "other";
}

/** What to tell the learner about listening in this browser (null: nothing to say). */
export function listenNote(kind: BrowserKind, recognises: boolean): string | null {
  if (recognises) return kind === "ios-safari" ? "En iPhone: si el sonido pasa al auricular del teléfono, quita y vuelve a poner los auriculares." : null;
  if (kind === "firefox") return "Firefox no reconoce la voz: tendrás el ritmo y las pausas, pero no las palabras. Para todo, usa Chrome.";
  if (kind === "ios-other") return "En iPhone, el reconocimiento de voz funciona mejor en Safari.";
  if (kind === "samsung") return "El navegador de Samsung no reconoce bien la voz: prueba Chrome.";
  return "Este navegador no reconoce la voz: tendrás el ritmo y las pausas, pero no las palabras. Prueba Chrome o Safari.";
}

/** How to turn the microphone back on after "Block", for this browser. */
export function micHelp(kind: BrowserKind): string[] {
  if (kind === "ios-safari" || kind === "ios-other") return ["Toca «aA» en la barra de direcciones.", "Ajustes del sitio web → Micrófono → Permitir.", "Vuelve a cargar la página."];
  if (kind === "android-chrome" || kind === "samsung") return ["Toca el candado junto a la dirección.", "Permisos → Micrófono → Permitir.", "Vuelve a cargar la página."];
  return ["Haz clic en el candado junto a la dirección.", "Micrófono → Permitir.", "Vuelve a cargar la página."];
}
