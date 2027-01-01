"use client";
/**
 * The second 30 (30 Dec), for learners at home: goal tracks (#8), "My week" (#9), family profiles (#10) and the
 * voice check (#23). Everything stays on this phone.
 */
import { useEffect, useState } from "react";
import { preferredVoice, setPreferredVoice } from "@/lib/audio";
import { COURSE_MAP } from "@/content/course-map";
import { TRACKS } from "@/content/more-2";
import { weekIcs } from "@/components/TeacherMore4";

type C = "en" | "es";
const get = <X,>(k: string, d: X): X => {
  try {
    return (JSON.parse(localStorage.getItem(k) || "null") as X) ?? d;
  } catch {
    return d;
  }
};
const put = (k: string, v: unknown) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* private mode or full */
  }
};

/* ---------- #8 Goal tracks ---------- */
export function Tracks({ course }: { course: C }) {
  const en = course === "es";
  const ui = en ? "en" : "es";
  const key = `loopdeck.tracks.${course}`;
  const [done, setDone] = useState<Record<string, string[]>>({});
  const [placed, setPlaced] = useState<number | null>(null);
  useEffect(() => {
    setDone(get(key, {}));
    setPlaced(get<{ stage?: number } | null>(`loopdeck.placed.${course}`, null)?.stage ?? null);
  }, [key, course]);
  const tick = (track: string, href: string) => {
    const now = new Set(done[track] ?? []);
    if (now.has(href)) now.delete(href);
    else now.add(href);
    const next = { ...done, [track]: [...now] };
    setDone(next);
    put(key, next);
  };
  const st = placed !== null ? COURSE_MAP[course][placed] : null;
  return (
    <>
      {st ? (
        <p className="card">
          📍 {en ? `Your level check put you at ${st.cefr} · ${st.title.en}. Earlier stages count as tested out; the tracks below work at any level.` : `Tu comprobación de nivel te situó en ${st.cefr} · ${st.title.es}. Las etapas anteriores cuentan como superadas; estos caminos sirven para cualquier nivel.`}{" "}
          <a href={`/map${course === "es" ? "?c=es" : ""}`}>{en ? "See the map →" : "Ver el mapa →"}</a>
        </p>
      ) : (
        <p className="card">
          📍 {en ? "Not sure of your level? " : "¿No sabes tu nivel? "}
          <a href={`/placement${course === "es" ? "?c=es" : ""}`}>{en ? "Take the 5-minute level check" : "Haz la comprobación rápida de nivel (5 minutos)"}</a>
        </p>
      )}
      <div className="mk-grid">
        {TRACKS.map((t) => {
          const steps = t.steps[course];
          const n = steps.filter((s) => done[t.id]?.includes(s.href)).length;
          const mins = steps.reduce((a, s) => a + s.mins, 0);
          return (
            <section key={t.id} id={t.id} className="card">
              <h2>
                {t.icon} {t.title[ui]}
              </h2>
              <p className="muted">{t.line[ui]}</p>
              <p className="small">
                {n}/{steps.length} · {en ? `about ${mins} minutes in all` : `unos ${mins} minutos en total`}
              </p>
              <ol className="track">
                {steps.map((s) => (
                  <li key={s.href} className={done[t.id]?.includes(s.href) ? "on" : ""}>
                    <label>
                      <input type="checkbox" checked={!!done[t.id]?.includes(s.href)} onChange={() => tick(t.id, s.href)} aria-label={en ? "Done" : "Hecho"} />
                    </label>{" "}
                    <a href={s.href}>{s.label[ui]}</a> <span className="muted small">· {s.mins} min</span>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </>
  );
}

/* ---------- #9 My week ---------- */
export const WEEK_KEY = "loopdeck.myweek";
const DAYS = { en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], es: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"] };
export function weekMenu(course: C) {
  const q = course === "es" ? "?c=es" : "";
  const en = course === "es";
  return [
    { id: "lesson", icon: "🎧", label: en ? "A lesson (15 min)" : "Una lección (15 min)", href: `/map${q}` },
    { id: "scene", icon: "🌍", label: en ? "A real-life scene (5 min)" : "Una escena real (5 min)", href: `/real-life${q}` },
    { id: "branch", icon: "🔀", label: en ? "A choose-your-path chat (5 min)" : "Una conversación con caminos (5 min)", href: `/branch${q}` },
    { id: "gym", icon: "🏋️", label: en ? "The gym (5 min)" : "El gimnasio (5 min)", href: `/gym${q}` },
    { id: "series", icon: "📻", label: en ? "An episode of the series (5 min)" : "Un episodio de la serie (5 min)", href: `/series${q}` },
    { id: "chant", icon: "🥁", label: en ? "A chant (3 min)" : "Un ritmo (3 min)", href: `/chants${q}` },
    { id: "culture", icon: "🧭", label: en ? "Culture in a minute" : "Cultura en un minuto", href: `/culture${q}` },
    { id: "boss", icon: "⚔️", label: en ? "A boss level (3 min)" : "Un nivel final (3 min)", href: `/boss${q}` },
    { id: "rest", icon: "😌", label: en ? "Rest day" : "Día de descanso", href: "" },
  ];
}
export function MyWeek({ course }: { course: C }) {
  const en = course === "es";
  const key = `${WEEK_KEY}.${course}`;
  const menu = weekMenu(course);
  const [plan, setPlan] = useState<string[]>(["lesson", "scene", "lesson", "gym", "lesson", "series", "rest"]);
  const [today, setToday] = useState(-1);
  const [hour, setHour] = useState(18);
  useEffect(() => {
    const p = get<string[] | null>(key, null);
    if (p?.length === 7) setPlan(p);
    setToday((new Date().getDay() + 6) % 7);
  }, [key]);
  const set = (d: number, id: string) => {
    const next = plan.map((x, i) => (i === d ? id : x));
    setPlan(next);
    put(key, next);
  };
  const mins = plan.reduce((a, id) => a + (Number(/\((\d+) min\)/.exec(menu.find((m) => m.id === id)?.label ?? "")?.[1]) || (id === "culture" ? 2 : 0)), 0);
  const t = menu.find((m) => m.id === plan[today]);
  return (
    <>
      {t && (
        <p className="card mk-big">
          {en ? "Today: " : "Hoy: "}
          {t.href ? (
            <a href={t.href}>
              {t.icon} {t.label}
            </a>
          ) : (
            <>
              {t.icon} {t.label}
            </>
          )}
        </p>
      )}
      <ol className="myweek">
        {plan.map((id, d) => (
          <li key={d} className={d === today ? "on" : ""}>
            <b>{DAYS[en ? "en" : "es"][d]}</b>
            <select value={id} onChange={(e) => set(d, e.target.value)} aria-label={DAYS[en ? "en" : "es"][d]}>
              {menu.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.icon} {m.label}
                </option>
              ))}
            </select>
          </li>
        ))}
      </ol>
      <p className="muted">{en ? `About ${mins} minutes this week. Little and often beats a long session once a week.` : `Unos ${mins} minutos esta semana. Poco y a menudo funciona mejor que una sesión larga a la semana.`}</p>
      <p className="row noprint">
        <button className="btn ghost" onClick={() => print()}>
          🖨️ {en ? "Print for the fridge" : "Imprímelo para la nevera"}
        </button>
        {/* 31 Dec, #23: reminders as a calendar file, no email and no push */}
        <label className="small">
          {en ? "Remind me at" : "Avísame a las"}{" "}
          <select value={hour} onChange={(e) => setHour(Number(e.target.value))}>
            {[7, 8, 12, 17, 18, 19, 20, 21].map((h) => (
              <option key={h} value={h}>
                {h}:00
              </option>
            ))}
          </select>
        </label>
        <button
          className="btn ghost"
          onClick={() => {
            const days = plan.map((id, d) => ({ d, m: menu.find((x) => x.id === id)! })).filter((x) => x.m.href);
            const ics = weekIcs(days.map((x) => ({ day: x.d, label: x.m.label, href: x.m.href })), hour, location.origin);
            const a = document.createElement("a");
            a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
            a.download = en ? "loop-deck-my-week.ics" : "loop-deck-mi-semana.ics";
            a.click();
          }}
        >
          📅 {en ? "Add to my calendar" : "Añadir a mi calendario"}
        </button>
      </p>
      <p className="note noprint">{en ? "The calendar file repeats every week on your phone's own calendar. Nothing is sent: no email, no notifications from us." : "El archivo se repite cada semana en el calendario de tu móvil. No se envía nada: ni emails ni avisos nuestros."}</p>
    </>
  );
}

/* ---------- #10 Family profiles: up to 4 on one phone, icons not names ---------- */
export const FAMILY_KEY = "loopdeck.family";
export const FAMILY_ICONS = ["🦊", "🐢", "🦉", "🐬", "🦁", "🐝", "🐙", "🌻"];
/** Kept for the whole phone, not per person. */
export const SHARED = (k: string) => k === FAMILY_KEY || k.startsWith("loopdeck.fam.") || k === "loopdeck.schema" || k === "loopdeck.a11y" || k.startsWith("loopdeck.voice.") || k.startsWith("loopdeck.studio.") || k.startsWith("loopdeck.teach");
export type Family = { icons: string[]; active: number };

/** Put the active person's things away and bring out another's. Pure over a Storage, for tests. */
export function switchProfile(store: Storage, to: number): Family {
  const fam = (JSON.parse(store.getItem(FAMILY_KEY) || "null") as Family | null) ?? { icons: [FAMILY_ICONS[0]!], active: 0 };
  if (to === fam.active || to < 0 || to >= fam.icons.length) return fam;
  const mine: Record<string, string> = {};
  const keys: string[] = [];
  for (let i = 0; i < store.length; i++) {
    const k = store.key(i)!;
    if (k.startsWith("loopdeck.") && !SHARED(k)) keys.push(k);
  }
  for (const k of keys) mine[k] = store.getItem(k)!;
  store.setItem(`loopdeck.fam.${fam.active}`, JSON.stringify(mine));
  for (const k of keys) store.removeItem(k);
  const theirs = JSON.parse(store.getItem(`loopdeck.fam.${to}`) || "{}") as Record<string, string>;
  for (const [k, v] of Object.entries(theirs)) store.setItem(k, v);
  store.removeItem(`loopdeck.fam.${to}`);
  const next = { ...fam, active: to };
  store.setItem(FAMILY_KEY, JSON.stringify(next));
  return next;
}

export function FamilyProfiles({ course }: { course: C }) {
  const en = course === "es";
  const [fam, setFam] = useState<Family | null>(null);
  useEffect(() => setFam(get<Family>(FAMILY_KEY, { icons: [FAMILY_ICONS[0]!], active: 0 })), []);
  if (!fam) return null;
  const save = (f: Family) => (setFam(f), put(FAMILY_KEY, f));
  return (
    <>
      <div className="fam">
        {fam.icons.map((ic, i) => (
          <button
            key={i}
            className={`fam-icon ${i === fam.active ? "on" : ""}`}
            aria-pressed={i === fam.active}
            aria-label={`${en ? "Profile" : "Perfil"} ${i + 1}`}
            onClick={() => {
              if (i === fam.active) return;
              setFam(switchProfile(localStorage, i));
              location.reload();
            }}
          >
            {ic}
          </button>
        ))}
        {fam.icons.length < 4 && (
          <button className="fam-icon add" onClick={() => save({ ...fam, icons: [...fam.icons, FAMILY_ICONS.find((x) => !fam.icons.includes(x))!] })}>
            ＋
          </button>
        )}
      </div>
      <p>
        {en ? "Change the picture for the active profile: " : "Cambia el dibujo del perfil activo: "}
        {FAMILY_ICONS.filter((x) => !fam.icons.includes(x) || x === fam.icons[fam.active]).map((x) => (
          <button key={x} className="linklike" onClick={() => save({ ...fam, icons: fam.icons.map((y, i) => (i === fam.active ? x : y)) })}>
            {x}
          </button>
        ))}
      </p>
      <p className="note">{en ? "Up to four people on one phone, each with their own progress. Pictures only, no names. Everything stays on this phone, and anyone using it can switch profile, so this is for sharing at home, not for privacy." : "Hasta cuatro personas en un móvil, cada una con su progreso. Solo dibujos, sin nombres. Todo se queda en este móvil y cualquiera que lo use puede cambiar de perfil: es para compartir en casa, no para privacidad."}</p>
    </>
  );
}

/* ---------- #23 Voice check for this device ---------- */
export type VoiceGrade = "good" | "ok" | "robotic";
export function gradeVoice(v: { name: string; localService: boolean }): VoiceGrade {
  if (/espeak|compact|\bfred\b|zarvox|novelty/i.test(v.name)) return "robotic";
  if (/enhanced|premium|natural|neural|online|google|siri/i.test(v.name)) return "good";
  return "ok";
}
export function VoiceCheck({ lang, ui }: { lang: C; ui: C }) {
  const en = ui === "en";
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [chosen, setChosen] = useState<string | null>(null);
  useEffect(() => {
    if (typeof speechSynthesis === "undefined") return;
    const load = () => setVoices(speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(lang)));
    load();
    setChosen(preferredVoice(lang));
    speechSynthesis.addEventListener("voiceschanged", load);
    return () => speechSynthesis.removeEventListener("voiceschanged", load);
  }, [lang]);
  const sample = lang === "es" ? "Hola, ¿qué tal? Un café con leche, por favor." : "Hi, how are you? Could I have a tea with milk, please?";
  const play = (v: SpeechSynthesisVoice) => {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(sample);
    u.voice = v;
    u.lang = v.lang;
    u.rate = 0.92;
    speechSynthesis.speak(u);
  };
  const region = (l: string) => (/^es-es/i.test(l) ? (en ? "Spain" : "España") : /^en-gb/i.test(l) ? (en ? "UK" : "Reino Unido") : l);
  const want = lang === "es" ? /^es-es/i : /^en-gb/i;
  const local = voices.filter((v) => want.test(v.lang));
  const G = { good: en ? "🟢 natural" : "🟢 natural", ok: en ? "🟡 fine" : "🟡 aceptable", robotic: en ? "🔴 robotic" : "🔴 robótica" };
  if (!voices.length) return <p>{en ? "This browser has no voices for this language. Try Chrome, Safari or Edge, or add a voice in your phone's settings." : "Este navegador no tiene voces para este idioma. Prueba Chrome, Safari o Edge, o añade una voz en los ajustes del móvil."}</p>;
  return (
    <>
      <p className={local.length ? "" : "card"}>
        {local.length
          ? en
            ? `${local.length} voice(s) from ${lang === "es" ? "Spain" : "the UK"} on this device.`
            : `${local.length} voz/voces de ${lang === "es" ? "España" : "Reino Unido"} en este aparato.`
          : en
            ? "⚠️ No voice from Spain on this device: you'll hear another accent. On iPhone: Settings → Accessibility → Spoken Content → Voices → Spanish (Spain). On Android: Settings → Text-to-speech → install voice data."
            : "⚠️ No hay ninguna voz del Reino Unido en este aparato: oirás otro acento. En iPhone: Ajustes → Accesibilidad → Contenido leído → Voces → Inglés (Reino Unido). En Android: Ajustes → Síntesis de voz → instalar datos de voz."}
      </p>
      <ul className="mine-list">
        {voices
          .slice()
          .sort((a, b) => Number(want.test(b.lang)) - Number(want.test(a.lang)))
          .map((v) => (
            <li key={v.name} className="card row">
              <span>
                <b>{v.name}</b> <span className="muted small">· {region(v.lang)} · {G[gradeVoice(v)]}</span>
              </span>
              <button className="btn ghost small" onClick={() => play(v)}>
                🔊 {en ? "Hear it" : "Escúchala"}
              </button>
              <button
                className={`btn small ${chosen === v.name ? "" : "ghost"}`}
                onClick={() => {
                  setPreferredVoice(lang, v.name);
                  setChosen(v.name);
                }}
              >
                {chosen === v.name ? "✓ " : ""}
                {en ? "Use this one" : "Usar esta"}
              </button>
            </li>
          ))}
      </ul>
      {chosen && (
        <button className="linklike small" onClick={() => (setPreferredVoice(lang, null), setChosen(null))}>
          {en ? "Back to automatic" : "Volver a automática"}
        </button>
      )}
      <p className="note">{en ? "The grade is a rough guide from the voice's name, not a test of its sound: trust your ears." : "La nota es una guía aproximada por el nombre de la voz, no una prueba de su sonido: fíate de tu oído."}</p>
    </>
  );
}
