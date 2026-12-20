"use client";
/**
 * Better voices (20 Dec, the owner: "Why can't we have more human sounding voices? It sounds so electronic, and it's
 * only one voice for every character."). The voices are the device's own; most computers and phones come with one
 * basic voice per language and can download free, far more natural ones. This tip shows only when the device has no
 * natural-sounding voice (or only one voice) for the language, with the steps for that kind of device. Nothing is sent.
 */
import { useEffect, useState } from "react";

const NATURAL = /Premium|Enhanced|Siri|Natural|Neural|Online/i;
const NOVELTY = /Eddy|\bFlo\b|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Bad News|Good News|Bahh|Bells|Boing|Bubbles|Cellos|Wobble|Jester|Organ|Superstar|Trinoids|Whisper|Zarvox|Albert|Fred|Junior|Kathy|Ralph/i;

type Device = "mac" | "iphone" | "windows" | "android" | "other";
const T = {
  en: {
    h: (n: string) => `🗣️ Make the ${n} voices sound more human`,
    why: (one: boolean) => (one ? "Your device has only one voice for this language, so everyone sounds the same." : "Your device is using its basic voices, which sound electronic.") + " You can add free, much more natural voices:",
    lang: { es: "Spanish", en: "English" },
    steps: {
      mac: ["System Settings → Accessibility → Spoken Content", "System voice → Manage Voices…", "Find the language and download two voices marked Premium or Enhanced (a woman's and a man's)", "Restart the browser, then reload this page"],
      iphone: ["Settings → Accessibility → Spoken Content → Voices", "Pick the language, then download two voices marked Premium or Enhanced", "Close and reopen the browser"],
      windows: ["Settings → Time & language → Speech", "Add voices → pick the language", "Microsoft Edge also has natural online voices built in: try this page in Edge"],
      android: ["Settings → search for “Text-to-speech”", "Preferred engine → Speech Services by Google → Install voice data", "Download the language, then reload this page"],
      other: ["Your device's settings usually have a “Text-to-speech” or “Spoken content” section where more voices can be downloaded."],
    },
    after: "Loop Deck picks the most natural voices it finds and gives each person in a scene a different one.",
    close: "Got it",
  },
  es: {
    h: (n: string) => `🗣️ Que las voces en ${n} suenen más humanas`,
    why: (one: boolean) => (one ? "Tu dispositivo solo tiene una voz para este idioma, así que todos suenan igual." : "Tu dispositivo usa sus voces básicas, que suenan electrónicas.") + " Puedes añadir voces gratis, mucho más naturales:",
    lang: { es: "español", en: "inglés" },
    steps: {
      mac: ["Ajustes del Sistema → Accesibilidad → Contenido leído", "Voz del sistema → Gestionar voces…", "Busca el idioma y descarga dos voces marcadas como Premium o Mejorada (una de mujer y otra de hombre)", "Reinicia el navegador y vuelve a cargar esta página"],
      iphone: ["Ajustes → Accesibilidad → Contenido leído → Voces", "Elige el idioma y descarga dos voces marcadas como Premium o Mejorada", "Cierra el navegador y vuelve a abrirlo"],
      windows: ["Configuración → Hora e idioma → Voz", "Agregar voces → elige el idioma", "Microsoft Edge también trae voces naturales: prueba esta página en Edge"],
      android: ["Ajustes → busca «Texto a voz»", "Motor preferido → Servicios de voz de Google → Instalar datos de voz", "Descarga el idioma y vuelve a cargar esta página"],
      other: ["Los ajustes de tu dispositivo suelen tener una sección de «Texto a voz» o «Contenido leído» para descargar más voces."],
    },
    after: "Loop Deck elige las voces más naturales que encuentre y le da a cada persona de la escena una distinta.",
    close: "Entendido",
  },
};

function device(): Device {
  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  if (/iPhone|iPad|iPod/.test(ua)) return "iphone";
  if (/Android/.test(ua)) return "android";
  if (/Macintosh|Mac OS X/.test(ua)) return "mac";
  if (/Windows/.test(ua)) return "windows";
  return "other";
}

const KEY = "loopdeck.voicetip.closed";

export default function VoiceTip({ lang, ui }: { lang: "es" | "en"; ui: "es" | "en" }) {
  const [state, setState] = useState<null | { one: boolean }>(null);
  useEffect(() => {
    if (typeof speechSynthesis === "undefined") return;
    try {
      if (localStorage.getItem(KEY) === "1") return;
    } catch {
      /* private mode */
    }
    const check = () => {
      const mine = speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(lang) && !NOVELTY.test(v.name));
      if (!mine.length) return; // still loading, or none at all: the page says so elsewhere
      const natural = mine.some((v) => NATURAL.test(v.name));
      setState(natural && mine.length > 1 ? null : { one: mine.length === 1 });
    };
    check();
    speechSynthesis.addEventListener("voiceschanged", check);
    return () => speechSynthesis.removeEventListener("voiceschanged", check);
  }, [lang]);
  if (!state) return null;
  const t = T[ui];
  return (
    <details className="voice-tip" lang={ui}>
      <summary>{t.h(t.lang[lang])}</summary>
      <p>{t.why(state.one)}</p>
      <ol>
        {t.steps[device()].map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <p className="note">{t.after}</p>
      <button
        className="btn ghost small"
        onClick={() => {
          try {
            localStorage.setItem(KEY, "1");
          } catch {
            /* private mode */
          }
          setState(null);
        }}
      >
        {t.close}
      </button>
    </details>
  );
}
