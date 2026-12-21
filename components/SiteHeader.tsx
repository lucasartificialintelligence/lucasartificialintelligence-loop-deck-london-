"use client";
/**
 * The top bar, matching the course you're in (Gemini's review, 17 Dec: "London English" above Spanish lessons confuses
 * learners). On the Spanish track (/spanish, the Spanish sounds and alphabet, /start for Spanish) it says Loop Deck
 * Spanish, in English, with that track's links; everywhere else, London English in Spanish, as before.
 */
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { spanishTrack } from "@/lib/track";
import { DIRECTION_KEY } from "@/lib/spanish";
import { inAppBrowser } from "@/lib/listen";
import LineIcon from "./LineIcon";

/**
 * The language switch at the top of every page (the owner, 17 Dec): English | Spanish, the language you're learning.
 * English opens the English course (screens in Spanish); Spanish opens the Spanish course (screens in English).
 */
function LangSwitch({ on }: { on: "en" | "es" }) {
  const pick = (d: "es_to_en" | "en_to_es") => {
    try {
      localStorage.setItem(DIRECTION_KEY, d);
    } catch {
      /* private mode */
    }
  };
  return (
    <nav className="langswitch" aria-label={on === "es" ? "Which language are you learning?" : "¿Qué idioma aprendes?"}>
      <a href="/" lang="es" className={on === "en" ? "on" : ""} aria-current={on === "en" ? "true" : undefined} onClick={() => pick("es_to_en")} title="Aprender inglés">
        English
      </a>
      <a href="/spanish" lang="en" className={on === "es" ? "on" : ""} aria-current={on === "es" ? "true" : undefined} onClick={() => pick("en_to_es")} title="Learn Spanish">
        Spanish
      </a>
    </nav>
  );
}


export default function SiteHeader() {
  const path = usePathname() || "/";
  const [learn, setLearn] = useState<string | null>(null);
  const [c, setC] = useState<string | null>(null);
  // London Mate is off on the server (paid AI on hold): only link to it when it's switched on (18 Dec).
  const [mate, setMate] = useState(false);
  useEffect(() => {
    fetch("/api/spar")
      .then((r) => r.json())
      .then((j: { on?: boolean }) => setMate(!!j.on))
      .catch(() => {});
  }, []);
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    setLearn(q.get("learn"));
    setC(q.get("c"));
  }, [path]);
  // Opened from an ad or a link inside Instagram, WhatsApp, Facebook, TikTok… (18 Dec, mic complaints): their built-in
  // browsers can't hear you. Say so on every page, before anyone tries to speak.
  const [inApp, setInApp] = useState(false);
  useEffect(() => setInApp(inAppBrowser()), []);
  const es = !spanishTrack(path, learn, c);
  const warn = inApp && (
    <p className="inapp-warn" role="alert">
      {es
        ? "🎙️ Estás dentro de otra app (Instagram, WhatsApp…), y aquí el micrófono no funciona. Toca ⋯ o ⋮ arriba y elige «Abrir en el navegador» (Chrome o Safari)."
        : "🎙️ You're inside another app (Instagram, WhatsApp…), and the microphone doesn't work here. Tap ⋯ or ⋮ at the top and choose \"Open in browser\" (Chrome or Safari)."}
    </p>
  );
  if (spanishTrack(path, learn, c))
    return (
      <>
      {warn}
      <header className="top" lang="en">
        <a href="/spanish" className="brand">
          Loop Deck <span>Spanish</span>
        </a>
        <LangSwitch on="es" />
        <nav className="topnav">
          <a href="/spanish" className={path === "/spanish" || path.startsWith("/spanish/") ? "on" : ""}>Lessons</a>
          <a href="/escenas?c=es" className={path.startsWith("/escenas") || path.startsWith("/roleplay") || path.startsWith("/llamada") ? "on" : ""}>Scenes</a>
          {/* 20 Dec, the owner: prices shouldn't be hidden in a menu. */}
          <a href="/pricing?c=es" className={`nav-price ${path.startsWith("/pricing") ? "on" : ""}`}>Prices</a>
          <details className="navmore">
            <summary>More</summary>
            <span>
              <a href="/start?learn=es"><LineIcon name="path" />Your path</a>
              {/* 21 Dec, the owner couldn't find them: their own group, near the top, in the words he uses */}
              <span className="navgroup">Books and audio</span>
              <a href="/cuentos?c=es"><LineIcon name="book" />📚 Animated storybooks (read with a child)</a>
              <a href="/chapters?c=es"><LineIcon name="ear" />🎧 Audio stories (listen and repeat)</a>
              <a href="/leer?c=es"><LineIcon name="book" />📖 Read along</a>
              <span className="navgroup">Practice</span>
              <a href="/sounds/es"><LineIcon name="ear" />Sounds</a>
              <a href="/alphabet/es"><LineIcon name="alphabet" />Alphabet</a>
              <a href="/direcciones?c=es"><LineIcon name="compass" />Directions</a>
              <a href="/calle?c=es"><LineIcon name="chat" />La Calle (walk and talk)</a>
              <a href="/aeropuerto?c=es"><LineIcon name="globe" />Passport control</a>
              <a href="/citizenship?c=es"><LineIcon name="globe" />Living in Spain for good (CCSE, A2)</a>
              <a href="/podcasts?c=es"><LineIcon name="ear" />Podcasts</a>
              <a href="/cine?c=es"><LineIcon name="ear" />Short films</a>
              <a href="/classroom?c=es"><LineIcon name="ear" />Classroom</a>
              <a href="/karaoke?c=es"><LineIcon name="ear" />Karaoke</a>
              <a href="/gcse"><LineIcon name="path" />GCSE Spanish speaking &amp; listening</a>
              <a href="/stars?c=es"><LineIcon name="path" />⭐ My stars</a>
              <a href="/novedades?c=es"><LineIcon name="path" />What's new</a>
              <a href="/revision?c=es"><LineIcon name="path" />Revision timetable</a>
              <a href="/terminaciones?c=es"><LineIcon name="relay" />Word switch (-tion → -ción)</a>
              <a href="/frases?c=es"><LineIcon name="bookmark" />Clutch phrases</a>
              <span className="navgroup">Advanced labs</span>
              <a href="/hotseat?c=es"><LineIcon name="stopwatch" />60-second hot seat</a>
              <a href="/briefing?c=es"><LineIcon name="relay" />Pass it on</a>
              <a href="/pivot?c=es"><LineIcon name="uturn" />Concede and turn</a>
              <a href="/ladder?c=es"><LineIcon name="ladder" />Devil's advocate ladder</a>
              <a href="/repair?c=es"><LineIcon name="repair" />Repair clinic</a>
              <a href="/interrupt?c=es"><LineIcon name="hand" />Hold your turn</a>
              <a href="/tone?c=es"><LineIcon name="dial" />Tone dial</a>
              <a href="/blind?c=es"><LineIcon name="nowords" />Say it without the word</a>
              <a href="/radar?c=es"><LineIcon name="eye" />Subtext radar</a>
              <a href="/audit?c=es"><LineIcon name="audit" />Claim audit</a>
              <a href="/dialects?c=es"><LineIcon name="globe" />Dialect room</a>
            </span>
          </details>
        </nav>
      </header>
      </>
    );
  return (
    <>
    {warn}
    <header className="top">
      <a href="/" className="brand">
        Loop Deck <span>London English</span>
      </a>
      <LangSwitch on="en" />
      <nav className="topnav">
        <a href="/" className={path === "/" || path.startsWith("/lesson/") ? "on" : ""}>Lecciones</a>
        <a href="/escenas" className={path.startsWith("/escenas") || path.startsWith("/roleplay") || path.startsWith("/llamada") ? "on" : ""}>Escenas</a>
        <a href="/capsule" className={path.startsWith("/capsule") ? "on" : ""}>Mi progreso</a>
        <a href="/pricing" className={`nav-price ${path.startsWith("/pricing") ? "on" : ""}`}>Precios</a>
        <details className="navmore">
          <summary>Más</summary>
          <span>
            <a href="/start?learn=en"><LineIcon name="path" />Tu camino</a>
            <span className="navgroup">Libros y audio</span>
            <a href="/cuentos"><LineIcon name="book" />📚 Cuentos animados (para leer con niños)</a>
            <a href="/chapters"><LineIcon name="ear" />🎧 Historias en audio (escucha y repite)</a>
            <a href="/leer"><LineIcon name="book" />📖 Lee a la vez</a>
            <span className="navgroup">Práctica</span>
            <a href="/practice"><LineIcon name="target" />Práctica</a>
            <a href="/direcciones"><LineIcon name="compass" />Indicaciones</a>
            <a href="/calle"><LineIcon name="chat" />La calle de Londres (pasea y habla)</a>
            <a href="/aeropuerto"><LineIcon name="globe" />Control de pasaportes</a>
            <a href="/citizenship"><LineIcon name="globe" />Vivir en el Reino Unido (Life in the UK, B1)</a>
            <a href="/podcasts"><LineIcon name="ear" />Pódcasts</a>
            <a href="/cine"><LineIcon name="ear" />Cortos</a>
            <a href="/classroom"><LineIcon name="ear" />Clase</a>
            <a href="/karaoke"><LineIcon name="ear" />Karaoke</a>
            <a href="/stars"><LineIcon name="path" />⭐ Mis estrellas</a>
            <a href="/revision"><LineIcon name="path" />Plan de repaso</a>
            <a href="/terminaciones"><LineIcon name="relay" />Cambia la palabra (-ción → -tion)</a>
            <a href="/frases"><LineIcon name="bookmark" />Frases clave</a>
            {mate && <a href="/mate"><LineIcon name="chat" />London Mate</a>}
            <span className="navgroup">Laboratorios avanzados</span>
            <a href="/hotseat"><LineIcon name="stopwatch" />Reto de 60 segundos</a>
            <a href="/briefing"><LineIcon name="relay" />Cuéntaselo</a>
            <a href="/pivot"><LineIcon name="uturn" />Concede y gira</a>
            <a href="/ladder"><LineIcon name="ladder" />Escalera del abogado del diablo</a>
            <a href="/repair"><LineIcon name="repair" />Taller de arreglos</a>
            <a href="/interrupt"><LineIcon name="hand" />No sueltes la palabra</a>
            <a href="/tone"><LineIcon name="dial" />El dial del tono</a>
            <a href="/blind"><LineIcon name="nowords" />Dilo sin la palabra</a>
            <a href="/radar"><LineIcon name="eye" />El radar del subtexto</a>
            <a href="/audit"><LineIcon name="audit" />Auditoría de versiones</a>
            <a href="/dialects"><LineIcon name="globe" />La sala de acentos</a>
          </span>
        </details>
      </nav>
    </header>
    </>
  );
}
