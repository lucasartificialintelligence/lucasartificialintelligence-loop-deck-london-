"use client";
import { ENGLISH_COURSE } from "@/lib/brand";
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
  // 1 Jan (review #9): inside a lesson, switching course asks first, so a tap by mistake doesn't drop the lesson.
  const pick = (d: "es_to_en" | "en_to_es", e?: { preventDefault: () => void }) => {
    const inLesson = /^\/(lesson|spanish)\/[\w-]+/.test(location.pathname);
    const switching = (d === "es_to_en" && on === "es") || (d === "en_to_es" && on === "en");
    if (inLesson && switching && !confirm(d === "es_to_en" ? "Switch to learning English? Your place in this lesson is saved." : "¿Cambiar a aprender español? Tu sitio en esta lección queda guardado.")) return e?.preventDefault();
    try {
      localStorage.setItem(DIRECTION_KEY, d);
    } catch {
      /* private mode */
    }
  };
  return (
    <nav className="langswitch" aria-label={on === "es" ? "Which language are you learning?" : "¿Qué idioma aprendes?"}>
      <a href="/" lang="es" className={on === "en" ? "on" : ""} aria-current={on === "en" ? "true" : undefined} onClick={(e) => pick("es_to_en", e)} title="Aprender inglés">
        English
      </a>
      <a href="/spanish" lang="en" className={on === "es" ? "on" : ""} aria-current={on === "es" ? "true" : undefined} onClick={(e) => pick("en_to_es", e)} title="Learn Spanish">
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
  // 2 Jan 2027 (review of /teach/turns): teacher and studio tools get a plain tool bar in the tools' own language,
  // not the learner site's navigation and prices.
  if (/^\/(teach|studio)(\/|$)/.test(path) && path !== "/teach") {
    const studio = path.startsWith("/studio");
    return (
      <>
        {warn}
        <header className="top tool-top" lang="en">
          <a href={studio ? "/studio" : "/teach"} className="brand">
            Loop Deck <span>{studio ? "Studio" : "Teachers"}</span>
          </a>
          <nav className="topnav" aria-label={studio ? "Studio" : "Teacher tools"}>
            <a href={studio ? "/studio" : "/teach"}>← {studio ? "All studio tools" : "All teacher tools"}</a>
          </nav>
        </header>
      </>
    );
  }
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
              <a href="/today?c=es" className="nav-today"><LineIcon name="path" />☀️ Today: your 15 minutes</a>
              <a href="/search?c=es"><LineIcon name="path" />🔎 Search everything</a>
              {/* 26 Dec (#28): five hubs instead of one long list */}
              <details className="navhub">
                <summary>🏫 Learn</summary>
                <a href="/patterns?c=es"><LineIcon name="path" />🔎 Pattern index</a>
                <a href="/sounds/es"><LineIcon name="ear" />Sounds</a>
                <a href="/alphabet/es"><LineIcon name="alphabet" />Alphabet</a>
                <a href="/classroom?c=es"><LineIcon name="ear" />Classroom</a>
                <a href="/terminaciones?c=es"><LineIcon name="relay" />Word switch (-tion → -ción)</a>
                <a href="/frases?c=es"><LineIcon name="bookmark" />Clutch phrases</a>
                <a href="/hub/learn?c=es" className="nav-hub-all">All of it →</a>
              </details>
              <details className="navhub">
                <summary>🗣️ Speak</summary>
                <a href="/outandabout?c=es" className="nav-module"><LineIcon name="compass" />🧭 Out and about (module)</a>
                <a href="/mixups?c=es"><LineIcon name="ear" />👂 Sound mix-ups (pero / perro)</a>
                <a href="/tune?c=es"><LineIcon name="ear" />❓ Question or statement?</a>
                <a href="/natural?c=es"><LineIcon name="chat" />💬 Natural conversations (B1+)</a>
                <a href="/direcciones?c=es"><LineIcon name="compass" />Directions</a>
                <a href="/calle?c=es"><LineIcon name="chat" />La Calle (walk and talk)</a>
                <a href="/aeropuerto?c=es"><LineIcon name="globe" />Passport control</a>
                <a href="/advanced?c=es" className="nav-module"><LineIcon name="ladder" />🎓 Advanced speaking (C1–C2)</a>
                <a href="/hub/speak?c=es" className="nav-hub-all">All of it →</a>
              </details>
              <details className="navhub">
                <summary>🎧 Listen and read</summary>
                <a href="/cuentos?c=es"><LineIcon name="book" />📚 Animated storybooks (read with a child)</a>
                <a href="/chapters?c=es"><LineIcon name="ear" />🎧 Audio stories (listen and repeat)</a>
                <a href="/leer?c=es"><LineIcon name="book" />📖 Read along</a>
                <a href="/listen?c=es"><LineIcon name="ear" />🎧 Listening room (3 speeds, accents)</a>
                <a href="/podcasts?c=es"><LineIcon name="ear" />Podcasts</a>
                <a href="/cine?c=es"><LineIcon name="ear" />Short films</a>
                <a href="/karaoke?c=es"><LineIcon name="ear" />Karaoke</a>
                <a href="/hub/listen?c=es" className="nav-hub-all">All of it →</a>
              </details>
              <details className="navhub">
                <summary>📝 Exams and tests</summary>
                <a href="/teach?c=es"><LineIcon name="path" />👩‍🏫 For teachers (board, sheets, plans)</a>
                <a href="/placement?c=es"><LineIcon name="path" />📍 Where should I start? (5 min)</a>
                <a href="/citizenship?c=es"><LineIcon name="globe" />Living in Spain for good (CCSE, A2)</a>
                <a href="/gcse"><LineIcon name="path" />GCSE Spanish speaking &amp; listening</a>
                <a href="/revision?c=es"><LineIcon name="path" />Revision timetable</a>
                <a href="/hub/exams?c=es" className="nav-hub-all">All of it →</a>
              </details>
              <details className="navhub">
                <summary>📈 Your progress</summary>
                <a href="/start?learn=es"><LineIcon name="path" />Your path</a>
                <a href="/map?c=es"><LineIcon name="path" />🗺️ Course map (A1–C1)</a>
                <a href="/review?c=es"><LineIcon name="path" />🔁 Your review</a>
                <a href="/weekly?c=es"><LineIcon name="path" />🗓️ Weekly check: can you now…?</a>
                <a href="/stars?c=es"><LineIcon name="path" />⭐ My stars</a>
                <a href="/novedades?c=es"><LineIcon name="path" />What's new</a>
                <a href="/hub/progress?c=es" className="nav-hub-all">All of it →</a>
              </details>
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
        Loop Deck <span>{ENGLISH_COURSE}</span>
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
            <a href="/today" className="nav-today"><LineIcon name="path" />☀️ Hoy: tus 15 minutos</a>
            <a href="/search"><LineIcon name="path" />🔎 Buscar en todo</a>
            {/* 26 Dec (#28): five hubs instead of one long list */}
            <details className="navhub">
              <summary>🏫 Aprender</summary>
              <a href="/patterns"><LineIcon name="path" />🔎 Índice de frases</a>
              <a href="/practice"><LineIcon name="target" />Práctica</a>
              <a href="/classroom"><LineIcon name="ear" />Clase</a>
              <a href="/terminaciones"><LineIcon name="relay" />Cambia la palabra (-ción → -tion)</a>
              <a href="/frases"><LineIcon name="bookmark" />Frases clave</a>
              <a href="/hub/learn" className="nav-hub-all">Todo →</a>
            </details>
            <details className="navhub">
              <summary>🗣️ Hablar</summary>
              <a href="/outandabout" className="nav-module"><LineIcon name="compass" />🧭 Por ahí (módulo)</a>
              <a href="/mixups"><LineIcon name="ear" />👂 Sonidos que se confunden (ship / sheep)</a>
              <a href="/tune"><LineIcon name="ear" />❓ ¿Pregunta o afirmación?</a>
              <a href="/natural"><LineIcon name="chat" />💬 Conversaciones naturales (B1+)</a>
              <a href="/direcciones"><LineIcon name="compass" />Indicaciones</a>
              <a href="/calle"><LineIcon name="chat" />La calle de Londres (pasea y habla)</a>
              <a href="/aeropuerto"><LineIcon name="globe" />Control de pasaportes</a>
              {mate && <a href="/mate"><LineIcon name="chat" />London Mate</a>}
              <a href="/advanced" className="nav-module"><LineIcon name="ladder" />🎓 Inglés avanzado (C1–C2)</a>
              <a href="/hub/speak" className="nav-hub-all">Todo →</a>
            </details>
            <details className="navhub">
              <summary>🎧 Escuchar y leer</summary>
              <a href="/cuentos"><LineIcon name="book" />📚 Cuentos animados (para leer con niños)</a>
              <a href="/chapters"><LineIcon name="ear" />🎧 Historias en audio (escucha y repite)</a>
              <a href="/leer"><LineIcon name="book" />📖 Lee a la vez</a>
              <a href="/listen"><LineIcon name="ear" />🎧 Sala de escucha (3 velocidades)</a>
              <a href="/podcasts"><LineIcon name="ear" />Pódcasts</a>
              <a href="/cine"><LineIcon name="ear" />Cortos</a>
              <a href="/karaoke"><LineIcon name="ear" />Karaoke</a>
              <a href="/hub/listen" className="nav-hub-all">Todo →</a>
            </details>
            <details className="navhub">
              <summary>📝 Exámenes y pruebas</summary>
              <a href="/teach"><LineIcon name="path" />👩‍🏫 Para profesores (pizarra, fichas, planes)</a>
              <a href="/placement"><LineIcon name="path" />📍 ¿Por dónde empiezo? (5 min)</a>
              <a href="/citizenship"><LineIcon name="globe" />Vivir en el Reino Unido (Life in the UK, B1)</a>
              <a href="/revision"><LineIcon name="path" />Plan de repaso</a>
              <a href="/hub/exams" className="nav-hub-all">Todo →</a>
            </details>
            <details className="navhub">
              <summary>📈 Tu progreso</summary>
              <a href="/start?learn=en"><LineIcon name="path" />Tu camino</a>
              <a href="/map"><LineIcon name="path" />🗺️ Mapa del curso (A1–C1)</a>
              <a href="/review"><LineIcon name="path" />🔁 Tu repaso</a>
              <a href="/weekly"><LineIcon name="path" />🗓️ Repaso semanal: ¿ya sabes…?</a>
              <a href="/stars"><LineIcon name="path" />⭐ Mis estrellas</a>
              <a href="/novedades"><LineIcon name="path" />Novedades</a>
              <a href="/hub/progress" className="nav-hub-all">Todo →</a>
            </details>
          </span>
        </details>
      </nav>
    </header>
    </>
  );
}
