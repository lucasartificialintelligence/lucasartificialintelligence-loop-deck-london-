"use client";
/**
 * The fifth set (31 Dec, afternoon): pattern ladders (#2), open answers (#3), the fast-speech decoder (#4), phone menus
 * (#5), the spoken journal (#6), fillers (#7), word partners (#8), word families (#9), pair mode (#10), the trip
 * countdown (#11), the phrase finder (#12), the daily mix (#13), marking standards (#15), the Year 6→7 passport (#17),
 * the wallet card (#22), the privacy dashboard (#25), lite mode (#26) and the mic troubleshooter (#27). The 🎙️ check
 * listens only on a tap; Loop Deck keeps no recordings of your voice.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { SayCheck } from "@/components/MakePlay";
import { useSay } from "@/components/More2";
import { hearFree } from "@/lib/say-check";
import { speak } from "@/lib/audio";
import { canRecognise } from "@/lib/listen";
import { tries } from "@/lib/traps";
import { lessonLines } from "@/lib/course-lines";
import { SCENES } from "@/content/real-life";
import { TRACKS } from "@/content/more-2";
import { RUBRIC } from "@/components/TeacherMore";
import { CARD_ITEMS, DECODE, FAMILIES, FILLERS, JOURNAL, LADDERS, MENUS, OPEN, PARTNERS, PASSPORT, STANDARDS } from "@/content/more-5";

type C = "en" | "es";
const ui = (c: C) => (c === "es" ? "en" : "es");
const q = (c: C) => (c === "es" ? "?c=es" : "");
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
    /* private mode */
  }
};
const shuffle = <X,>(a: X[], rnd = Math.random) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [b[i], b[j]] = [b[j]!, b[i]!];
  }
  return b;
};
const Next = ({ en, onClick, label }: { en: boolean; onClick: () => void; label?: string }) => (
  <button className="btn small" onClick={onClick}>
    {label ?? (en ? "Next →" : "Siguiente →")}
  </button>
);

/* ---------- #2 Pattern ladder ---------- */
export function PatternLadder({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const [l, setL] = useState(0);
  const [s, setS] = useState(0);
  const lad = LADDERS[course][l]!;
  const step = lad.steps[s]!;
  const names = en ? { repeat: "Repeat", swap: "Swap", change: "Change", ask: "Ask", free: "Your own" } : { repeat: "Repite", swap: "Cambia", change: "Transforma", ask: "Pregunta", free: "Libre" };
  return (
    <div className="mk-show">
      <div className="row mk-modes">
        {LADDERS[course].map((x, k) => (
          <button key={x.id} className={`rp-chip small ${k === l ? "on" : ""}`} onClick={() => (setL(k), setS(0))}>
            {x.pattern}
          </button>
        ))}
      </div>
      <p className="muted">
        {lad.means} · {en ? "Five steps, from copying to using it your way." : "Cinco pasos, de copiar a usarlo a tu manera."}
      </p>
      <ol className="ladder-steps">
        {lad.steps.map((x, k) => (
          <li key={k} className={k === s ? "on" : k < s ? "done" : ""}>
            {names[x.kind]}
          </li>
        ))}
      </ol>
      <p className="mk-big">{step.prompt}</p>
      {step.kind === "repeat" && (
        <button className="btn ghost small" onClick={() => void say(step.target)}>
          🔊 {en ? "Hear it" : "Escúchala"}
        </button>
      )}
      {step.kind === "free" ? (
        <FreeSay course={course} start={step.target} />
      ) : (
        <>
          <SayCheck key={`${l}-${s}`} target={step.target} lang={course} ui={ui(course)} />
          <details>
            <summary className="small">{en ? "Show the answer" : "Ver la respuesta"}</summary>
            <p lang={course}>
              <b>{step.target}</b>{" "}
              <button className="linklike small" onClick={() => void say(step.target)}>
                🔊
              </button>
            </p>
          </details>
        </>
      )}
      {s < lad.steps.length - 1 ? <Next en={en} onClick={() => setS(s + 1)} label={en ? "Next step →" : "Siguiente paso →"} /> : <p>🎉 {en ? "Ladder done." : "Escalera terminada."}</p>}
    </div>
  );
}
/** Free speech that must start with a given pattern: the phone checks the pattern is there, not the rest. */
function FreeSay({ course, start }: { course: C; start: string }) {
  const en = course === "es";
  const [busy, setBusy] = useState(false);
  const [said, setSaid] = useState<string | null>(null);
  const can = useCan();
  if (!can) return null;
  const ok = said !== null && norm(said).includes(norm(start)) && said.trim().split(/\s+/).length >= start.split(" ").length + 2;
  return (
    <>
      <button
        className="btn small"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          try {
            setSaid(await hearFree(course, { signal: new AbortController().signal, ms: 12000 }));
          } catch {
            setSaid("");
          } finally {
            setBusy(false);
          }
        }}
      >
        🎙️ {busy ? (en ? "Listening…" : "Escuchando…") : en ? "Say it your way" : "Dilo a tu manera"}
      </button>
      {said !== null && (
        <p aria-live="polite">
          {ok ? "✅ " : "👉 "}
          {ok ? (en ? `You used «${start}» in your own sentence.` : `Has usado «${start}» en tu propia frase.`) : en ? `Try again, starting with «${start}…» and adding a few words.` : `Otra vez: empieza con «${start}…» y añade unas palabras.`}
        </p>
      )}
    </>
  );
}
export const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}' ]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
function useCan() {
  const [can, setCan] = useState(false);
  useEffect(() => setCan(canRecognise()), []);
  return can;
}

/* ---------- #3 Open answers ---------- */
export function checkOpen(said: string, checks: { label: string; any: string[] }[]) {
  const f = ` ${norm(said)} `;
  return checks.map((c) => ({ label: c.label, ok: c.any.some((w) => f.includes(` ${norm(w)} `) || (w.endsWith(" ") && f.includes(` ${norm(w)} `)) || f.includes(` ${norm(w)}`)) }));
}
export function OpenAnswer({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const [i, setI] = useState(0);
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<{ label: string; ok: boolean }[] | null>(null);
  const can = useCan();
  const p = OPEN[course][i % OPEN[course].length]!;
  return (
    <div className="mk-show">
      <p className="mk-big" lang={course}>
        ❓ {p.ask}{" "}
        <button className="linklike small" onClick={() => void say(p.ask)}>
          🔊
        </button>
      </p>
      <p className="rl-hint">👉 {p.hint}</p>
      <p className="small muted">{en ? "Answer in your own words. The phone listens for these, not for exact sentences:" : "Contesta con tus palabras. El móvil busca esto, no frases exactas:"}</p>
      <ul className="checks">
        {p.checks.map((c, k) => (
          <li key={c.label} className={res ? (res[k]!.ok ? "ok" : "no") : ""}>
            {res ? (res[k]!.ok ? "✅" : "⬜") : "⬜"} {c.label}
          </li>
        ))}
      </ul>
      {can && (
        <button
          className="btn"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            try {
              setRes(checkOpen(await hearFree(course, { signal: new AbortController().signal, ms: 25000 }), p.checks));
            } catch {
              setRes(p.checks.map((c) => ({ label: c.label, ok: false })));
            } finally {
              setBusy(false);
            }
          }}
        >
          🎙️ {busy ? (en ? "Listening… (up to 25 seconds)" : "Escuchando… (hasta 25 segundos)") : en ? "Answer out loud" : "Contesta en voz alta"}
        </button>
      )}
      {res && (
        <p className="small muted">
          {res.filter((r) => r.ok).length}/{res.length} · {en ? "the phone's estimate" : "la estimación del móvil"}
        </p>
      )}
      <Next en={en} onClick={() => (setRes(null), setI(i + 1))} label={en ? "Another question →" : "Otra pregunta →"} />
    </div>
  );
}

/* ---------- #4 Fast-speech decoder ---------- */
export function Decoder({ course }: { course: C }) {
  const en = course === "es";
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [right, setRight] = useState(0);
  const it = DECODE[course][i % DECODE[course].length]!;
  const options = useMemo(() => shuffle([it.said, ...it.wrong]), [it]);
  const play = (rate: number) => void speak(it.said, { lang: course, voice: "b", sex: "f", flavour: "spain", rate, signal: new AbortController().signal }).catch(() => {});
  return (
    <div className="mk-show">
      <p className="muted">{en ? "Real speech is fast and runs words together. Hear it at full speed, then pick exactly what was said." : "El habla real es rápida y une las palabras. Óyela a toda velocidad y elige exactamente lo que se dijo."}</p>
      <p className="row">
        <button className="btn" onClick={() => play(1.3)}>
          ⚡ {en ? "Hear it fast" : "Óyela rápido"}
        </button>
        <button className="btn ghost small" onClick={() => play(0.75)} disabled={!pick}>
          🐢 {en ? "Slow (after you choose)" : "Despacio (después de elegir)"}
        </button>
      </p>
      <div className="mk-point" lang={course}>
        {options.map((o) => (
          <button key={o} className={`mk-opt ${pick && o === it.said ? "ok" : pick === o ? "no" : ""}`} disabled={!!pick} onClick={() => (setPick(o), o === it.said && setRight((r) => r + 1))}>
            {o}
          </button>
        ))}
      </div>
      {pick && (
        <>
          <SayCheck key={i} target={it.said} lang={course} ui={ui(course)} />
          <Next en={en} onClick={() => (setPick(null), setI(i + 1))} />
        </>
      )}
      <p className="small muted">
        {right}/{i + (pick ? 1 : 0)}
      </p>
    </div>
  );
}

/* ---------- #5 Automated phone menus ---------- */
export function PhoneMenu({ course }: { course: C }) {
  const en = course === "es";
  const [m, setM] = useState(0);
  const [pressed, setPressed] = useState<string | null>(null);
  const menu = MENUS[course][m]!;
  const ctl = useRef<AbortController | null>(null);
  const play = () => {
    ctl.current?.abort();
    ctl.current = new AbortController();
    void speak(menu.voice, { lang: course, voice: "b", sex: "f", flavour: "spain", rate: 1, signal: ctl.current.signal }).catch(() => {});
  };
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];
  return (
    <div className="mk-show">
      <div className="row mk-modes">
        {MENUS[course].map((x, k) => (
          <button key={x.id} className={`rp-chip small ${k === m ? "on" : ""}`} onClick={() => (setM(k), setPressed(null))}>
            {x.title[en ? "en" : "es"]}
          </button>
        ))}
      </div>
      <p className="rl-hint">🎯 {menu.task}</p>
      <button className="btn" onClick={play}>
        📞 {en ? "Call: hear the menu" : "Llama: oye el menú"}
      </button>
      <div className="keypad" role="group" aria-label={en ? "Phone keypad" : "Teclado del teléfono"}>
        {keys.map((k) => (
          <button key={k} className={`key ${pressed === k ? (k === menu.answer ? "ok" : "no") : ""}`} onClick={() => setPressed(k)}>
            {k}
          </button>
        ))}
      </div>
      {pressed &&
        (pressed === menu.answer ? (
          <>
            <p>✅ {en ? "Right option. Now you're through to a person. Say:" : "Opción correcta. Ya hablas con una persona. Di:"}</p>
            <p className="mk-big" lang={course}>
              {menu.then}
            </p>
            <SayCheck key={m} target={menu.then} lang={course} ui={ui(course)} />
          </>
        ) : (
          <p>👉 {en ? "Not that one. Listen again for the key word in your task." : "Esa no. Escucha otra vez la palabra clave de tu tarea."}</p>
        ))}
      <details>
        <summary className="small">{en ? "Show the menu text" : "Ver el texto del menú"}</summary>
        <ul lang={course}>
          {menu.options.map((o) => (
            <li key={o.key}>
              {o.key}: {o.text}
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

/* ---------- #6 Spoken journal: only the count is kept ---------- */
export const JOURNAL_KEY = "loopdeck.journal";
export function Journal({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const key = `${JOURNAL_KEY}.${course}`;
  const [log, setLog] = useState<Record<string, number>>({});
  const [busy, setBusy] = useState(false);
  const [words, setWords] = useState<number | null>(null);
  const can = useCan();
  const today = new Date().toISOString().slice(0, 10);
  const prompt = JOURNAL[course][new Date().getDate() % JOURNAL[course].length]!;
  useEffect(() => setLog(get(key, {})), [key]);
  const days = Object.keys(log).sort().slice(-14);
  return (
    <div className="mk-show">
      <p className="mk-big" lang={course}>
        📝 {prompt}{" "}
        <button className="linklike small" onClick={() => void say(prompt)}>
          🔊
        </button>
      </p>
      <p className="muted">{en ? "Answer in three sentences or more, out loud. Up to 40 seconds." : "Contesta en tres frases o más, en voz alta. Hasta 40 segundos."}</p>
      {can && (
        <button
          className="btn"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            try {
              const said = await hearFree(course, { signal: new AbortController().signal, ms: 40000 });
              const n = said.trim() ? said.trim().split(/\s+/).length : 0;
              setWords(n);
              const next = { ...log, [today]: (log[today] ?? 0) + n };
              setLog(next);
              put(key, next);
            } catch {
              setWords(0);
            } finally {
              setBusy(false);
            }
          }}
        >
          🎙️ {busy ? (en ? "Listening…" : "Escuchando…") : en ? "Tell your journal" : "Cuéntaselo a tu diario"}
        </button>
      )}
      {words !== null && <p aria-live="polite">{words >= 20 ? (en ? `🎉 About ${words} words. Great.` : `🎉 Unas ${words} palabras. Genial.`) : en ? `About ${words} words. Try adding one more sentence tomorrow.` : `Unas ${words} palabras. Mañana prueba a añadir una frase más.`}</p>}
      {days.length > 0 && (
        <p className="diary-trend">
          {days.map((d) => (
            <span key={d} className="diary-bar" style={{ ["--h" as string]: `${Math.min(100, (log[d]! / 60) * 100)}%` }} title={`${d}: ${log[d]}`}>
              <span className="small">{d.slice(8)}</span>
            </span>
          ))}
        </p>
      )}
      <p className="note">{en ? "Only how many words you said each day is kept, on this phone. Never what you said." : "Solo se guarda cuántas palabras dijiste cada día, en este móvil. Nunca lo que dijiste."}</p>
    </div>
  );
}

/* ---------- #7 #8 #9 Fillers, word partners, word families ---------- */
export function Fillers({ course }: { course: C }) {
  const say = useSay(course);
  return (
    <div className="mk-grid">
      {FILLERS[course].map((f) => (
        <section key={f.word} className="card">
          <h2 lang={course}>{f.word}</h2>
          <p className="muted">{f.use}</p>
          <p lang={course}>
            {f.line}{" "}
            <button className="linklike small" aria-label="🔊" onClick={() => void say(f.line)}>
              🔊
            </button>
          </p>
          <SayCheck target={f.line} lang={course} ui={ui(course)} />
        </section>
      ))}
    </div>
  );
}
export function Partners({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const it = PARTNERS[course][i % PARTNERS[course].length]!;
  const opts = useMemo(() => shuffle([it.right, it.wrong]), [it]);
  return (
    <div className="mk-show">
      <p className="mk-big">{it.means}</p>
      <p className="muted">{en ? "Which words go together?" : "¿Qué palabras van juntas?"}</p>
      <div className="mk-point" lang={course}>
        {opts.map((o) => (
          <button key={o} className={`mk-opt ${pick && o === it.right ? "ok" : pick === o ? "no" : ""}`} disabled={!!pick} onClick={() => (setPick(o), void say(it.right))}>
            {o}
          </button>
        ))}
      </div>
      {pick && (
        <>
          <p>
            {pick === it.right ? "✅" : "👉"} <b lang={course}>{it.right}</b>
          </p>
          <SayCheck key={i} target={it.right} lang={course} ui={ui(course)} />
          <Next en={en} onClick={() => (setPick(null), setI(i + 1))} />
        </>
      )}
    </div>
  );
}
export function Families({ course }: { course: C }) {
  const say = useSay(course);
  return (
    <div className="mk-grid">
      {FAMILIES[course].map((f) => (
        <section key={f.root} className="card">
          <h2 lang={course}>{f.root}</h2>
          <ul lang={course}>
            {f.words.map(([w, m]) => (
              <li key={w}>
                <b>{w}</b> <span className="muted small">· {m}</span>
              </li>
            ))}
          </ul>
          <p lang={course}>
            {f.line}{" "}
            <button className="linklike small" aria-label="🔊" onClick={() => void say(f.line)}>
              🔊
            </button>
          </p>
          <SayCheck target={f.line} lang={course} ui={ui(course)} />
        </section>
      ))}
    </div>
  );
}

/* ---------- #10 Pair mode: each phone plays one side, no server ---------- */
export function pairLines(course: C, sceneId: string, role: "A" | "B") {
  const s = SCENES[course].find((x) => x.id === sceneId);
  if (!s) return [];
  // A says the learner's lines; B says the local's. Turn order follows the scene.
  return s.steps.flatMap((st) => [...(st.them ? [{ who: "B" as const, line: st.them }] : []), { who: "A" as const, line: st.you }]).map((t) => ({ ...t, mine: t.who === role }));
}
export function PairMode({ course, scene, role }: { course: C; scene: string; role: "A" | "B" | "" }) {
  const en = course === "es";
  const say = useSay(course);
  const s = SCENES[course].find((x) => x.id === scene) ?? SCENES[course][0]!;
  const [i, setI] = useState(0);
  if (!role) {
    const link = (r: string) => `/pair?${course === "es" ? "c=es&" : ""}s=${s.id}&r=${r}`;
    return (
      <div className="mk-show">
        <label>
          {en ? "Scene" : "Escena"}{" "}
          <select value={s.id} onChange={(e) => (location.href = `/pair?${course === "es" ? "c=es&" : ""}s=${e.target.value}`)}>
            {SCENES[course].map((x) => (
              <option key={x.id} value={x.id}>
                {x.icon} {x.title[en ? "en" : "es"]}
              </option>
            ))}
          </select>
        </label>
        <p>{en ? "Each person opens one side on their own phone. Nothing connects the phones: you just take turns." : "Cada persona abre un lado en su móvil. Los móviles no se conectan: solo os turnáis."}</p>
        <p className="row">
          <a className="btn" href={link("A")}>
            🙋 {en ? "Side A: the learner" : "Lado A: quien aprende"}
          </a>
          <a className="btn ghost" href={link("B")}>
            🧑‍🍳 {en ? "Side B: the local" : "Lado B: el local"}
          </a>
        </p>
        <p className="small muted">{en ? "Tip: open this page on both phones (send the link, or scan the screen with the other phone's camera app), then each taps a side." : "Truco: abre esta página en los dos móviles (manda el enlace) y que cada uno elija un lado."}</p>
      </div>
    );
  }
  const turns = pairLines(course, s.id, role);
  const t = turns[i];
  return (
    <div className="mk-show">
      <p className="muted">
        {s.icon} {s.title[en ? "en" : "es"]} · {en ? "you are side" : "eres el lado"} {role} · {Math.min(i + 1, turns.length)}/{turns.length}
      </p>
      {!t ? (
        <p className="mk-big">🎉 {en ? "Done! Swap sides and play again." : "¡Hecho! Cambiad de lado y otra vez."}</p>
      ) : t.mine ? (
        <>
          <p className="pair-you">🗣️ {en ? "Your turn:" : "Te toca:"}</p>
          <p className="mk-huge" lang={course}>
            {t.line}
          </p>
          <button className="btn ghost small" onClick={() => void say(t.line)}>
            🔊 {en ? "Hear it first" : "Óyela antes"}
          </button>
          <Next en={en} onClick={() => setI(i + 1)} label={en ? "Said it →" : "Dicha →"} />
        </>
      ) : (
        <>
          <p className="pair-them">👂 {en ? "Listen to your partner…" : "Escucha a tu pareja…"}</p>
          <details>
            <summary className="small">{en ? "Peek at their line" : "Mira su frase"}</summary>
            <p lang={course}>{t.line}</p>
          </details>
          <Next en={en} onClick={() => setI(i + 1)} label={en ? "They said it →" : "Ya la ha dicho →"} />
        </>
      )}
    </div>
  );
}

/* ---------- #11 Trip countdown ---------- */
export const TRIP_KEY = "loopdeck.trip";
export function tripPlan(course: C, daysLeft: number) {
  const steps = TRACKS.find((t) => t.id === "holiday")!.steps[course];
  const n = Math.max(1, daysLeft);
  return Array.from({ length: Math.min(n, 60) }, (_, d) => {
    const left = n - d;
    if (left <= 1) return { day: d, label: { en: "Travel day: read your wallet card and the scene you'll need first", es: "Día del viaje: repasa tu tarjeta y la escena que necesitarás primero" }, href: `/wallet-card${q(course)}` };
    if (left <= 3) return { day: d, label: { en: "Final run-through: problems on the road", es: "Último repaso: problemas por el camino" }, href: `/real-life${q(course)}` };
    const step = steps[Math.floor((d / Math.max(1, n - 3)) * steps.length) % steps.length]!;
    return { day: d, label: step.label, href: step.href };
  });
}
export function TripCountdown({ course }: { course: C }) {
  const en = course === "es";
  const [date, setDate] = useState("");
  useEffect(() => setDate(get<string>(`${TRIP_KEY}.${course}`, "")), [course]);
  const daysLeft = date ? Math.ceil((Date.parse(`${date}T12:00:00`) - Date.now()) / 86_400_000) : NaN;
  const plan = Number.isFinite(daysLeft) && daysLeft > 0 ? tripPlan(course, daysLeft) : [];
  return (
    <>
      <label className="row">
        {en ? "I travel on" : "Viajo el"}{" "}
        <input
          type="date"
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            put(`${TRIP_KEY}.${course}`, e.target.value);
          }}
        />
      </label>
      {Number.isFinite(daysLeft) && daysLeft <= 0 && <p>{en ? "Pick a date in the future." : "Elige una fecha futura."}</p>}
      {plan.length > 0 && (
        <>
          <p className="mk-huge">
            ✈️ {daysLeft} {en ? (daysLeft === 1 ? "day to go" : "days to go") : daysLeft === 1 ? "día" : "días"}
          </p>
          <p className="card">
            {en ? "Today: " : "Hoy: "}
            <a href={plan[0]!.href}>{plan[0]!.label[en ? "en" : "es"]}</a>
          </p>
          <ol className="track">
            {plan.slice(0, 21).map((p) => (
              <li key={p.day}>
                <span className="muted small">{new Date(Date.now() + p.day * 86_400_000).toLocaleDateString(en ? "en-GB" : "es-ES", { weekday: "short", day: "numeric", month: "short" })}</span> · <a href={p.href}>{p.label[en ? "en" : "es"]}</a>
              </li>
            ))}
          </ol>
          {plan.length > 21 && <p className="small muted">{en ? `…and ${plan.length - 21} more days.` : `…y ${plan.length - 21} días más.`}</p>}
        </>
      )}
      <p className="note">{en ? "The date stays on this phone." : "La fecha se queda en este móvil."}</p>
    </>
  );
}

/* ---------- #12 Phrase finder ---------- */
type Hit = { t: string; where: string; href: string };
export function findPhrases(index: Hit[], query: string, max = 30): Hit[] {
  const words = norm(query).split(" ").filter((w) => w.length > 1);
  if (!words.length) return [];
  return index
    .map((h) => {
      // A word in the line itself counts double a word in the scene's title or its meaning.
      const t = norm(h.t);
      const w2 = norm(h.where);
      return { h, s: words.reduce((a, w) => a + (t.includes(w) ? 2 : 0) + (w2.includes(w) ? 1 : 0), 0) };
    })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || a.h.t.length - b.h.t.length)
    .slice(0, max)
    .map((x) => x.h);
}
export function PhraseFinder({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const [index, setIndex] = useState<Hit[] | null>(null);
  const [qy, setQy] = useState("");
  useEffect(() => {
    const q0 = new URLSearchParams(location.search).get("q");
    if (q0) setQy(q0.slice(0, 60));
  }, []);
  useEffect(() => {
    fetch(`/phrases-${course}.json`)
      .then((r) => r.json() as Promise<Hit[]>)
      .then(setIndex)
      .catch(() => setIndex([]));
  }, [course]);
  const hits = index ? findPhrases(index, qy) : [];
  return (
    <>
      <label className="verify-box">
        <b>{en ? "What's the situation? (in English or Spanish)" : "¿Cuál es la situación? (en español o en inglés)"}</b>
        <input type="search" value={qy} onChange={(e) => setQy(e.target.value)} placeholder={en ? "e.g. lost bag, train, card, doctor" : "p. ej. tren, tarjeta, médico, cuenta"} />
      </label>
      {index === null && <p className="muted">…</p>}
      {qy && hits.length === 0 && index && <p>{en ? "Nothing yet. Try another word, or a word in Spanish." : "Nada aún. Prueba otra palabra, o una en inglés."}</p>}
      <ul className="finder">
        {hits.map((h) => (
          <li key={`${h.href}-${h.t}`}>
            <span lang={course}>{h.t}</span>{" "}
            <button className="linklike small" aria-label="🔊" onClick={() => void say(h.t)}>
              🔊
            </button>{" "}
            <a className="small" href={h.href}>
              {h.where} →
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

/* ---------- #13 Daily mix ---------- */
export function mixLines(course: C, lessonIds: string[], rnd = Math.random, n = 10): { line: string; from: string }[] {
  const pools = lessonIds.map((id) => shuffle(lessonLines(course, id), rnd).map((line) => ({ line, from: id })));
  const out: { line: string; from: string }[] = [];
  // Round-robin across lessons, so no two lines in a row come from the same lesson when it can be helped.
  for (let k = 0; out.length < n && pools.some((p) => p.length); k++) {
    const p = pools[k % pools.length]!;
    const x = p.shift();
    if (x) out.push(x);
  }
  return out;
}
export function DailyMix({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const [lines, setLines] = useState<{ line: string; from: string }[] | null>(null);
  const [i, setI] = useState(0);
  useEffect(() => {
    const seen = [...new Set(tries(course).map((t) => t.key.split(":")[0]!))].filter(Boolean);
    setLines(seen.length >= 2 ? mixLines(course, seen) : []);
  }, [course]);
  if (!lines) return null;
  if (lines.length < 3)
    return (
      <p className="card">
        {en ? "The mix uses lessons you've already done. Do two lessons first, then come back." : "La mezcla usa lecciones que ya has hecho. Haz antes dos lecciones y vuelve."}{" "}
        <a href={`/map${q(course)}`}>{en ? "Your map →" : "Tu mapa →"}</a>
      </p>
    );
  const it = lines[i];
  return (
    <div className="mk-show">
      <p className="muted">{en ? `${lines.length} lines from ${new Set(lines.map((l) => l.from)).size} different lessons, mixed. Mixing makes you remember which tool fits, not just the last one you used.` : `${lines.length} frases de ${new Set(lines.map((l) => l.from)).size} lecciones distintas, mezcladas. Mezclar te obliga a recordar qué herramienta toca, no solo la última.`}</p>
      {it ? (
        <>
          <p className="muted small">
            {i + 1}/{lines.length}
          </p>
          <p className="mk-big" lang={course}>
            {it.line}{" "}
            <button className="linklike small" onClick={() => void say(it.line)}>
              🔊
            </button>
          </p>
          <SayCheck key={i} target={it.line} lang={course} ui={ui(course)} />
          <Next en={en} onClick={() => setI(i + 1)} />
        </>
      ) : (
        <p className="mk-big">🎉 {en ? "Today's mix done." : "Mezcla de hoy hecha."}</p>
      )}
    </div>
  );
}

/* ---------- #15 Marking standards ---------- */
export function Standards({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const [p, setP] = useState(0);
  const [k, setK] = useState(0);
  const [guess, setGuess] = useState<number | null>(null);
  const pr = STANDARDS[course][p]!;
  const order = useMemo(() => shuffle(pr.samples), [pr]);
  const s = order[k];
  return (
    <div className="mk-show">
      <div className="row mk-modes">
        {STANDARDS[course].map((x, j) => (
          <button key={x.prompt} className={`rp-chip small ${j === p ? "on" : ""}`} onClick={() => (setP(j), setK(0), setGuess(null))}>
            {x.prompt}
          </button>
        ))}
      </div>
      <p className="muted">{en ? "Hear a sample answer and choose its band on the rubric (1–4). Do it as a department, then compare. Sample answers are written for Loop Deck and read by the voice: they aren't pupils." : "Escucha una respuesta de ejemplo y elige su banda en la rúbrica (1–4). Hacedlo como departamento y comparad. Las respuestas están escritas para Loop Deck y las lee la voz: no son de alumnos."}</p>
      {s ? (
        <>
          <button className="btn" onClick={() => void say(s.text, 0.9)}>
            🔊 {en ? `Sample ${k + 1} of ${order.length}` : `Ejemplo ${k + 1} de ${order.length}`}
          </button>
          <div className="row">
            {[1, 2, 3, 4].map((b) => (
              <button key={b} className={`rp-chip ${guess === b ? "on" : ""}`} disabled={guess !== null} onClick={() => setGuess(b)}>
                {b}
              </button>
            ))}
          </div>
          {guess !== null && (
            <section className="card">
              <p>
                {guess === s.band ? "✅" : "👉"} {en ? "Band" : "Banda"} <b>{s.band}</b>
              </p>
              <p lang={course}>«{s.text}»</p>
              <p className="small">{s.why}</p>
              <Next en={en} onClick={() => (setGuess(null), setK(k + 1))} />
            </section>
          )}
        </>
      ) : (
        <p className="mk-big">🏁 {en ? "All samples done." : "Todos los ejemplos hechos."}</p>
      )}
      <details>
        <summary className="small">{en ? "The rubric" : "La rúbrica"}</summary>
        <ul className="small">
          {RUBRIC.map((r) => (
            <li key={r.id}>
              <b>{r[en ? "en" : "es"]}:</b> {r.bands.map((b) => b[en ? "en" : "es"]).join(" · ")}
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

/* ---------- #17 The Year 6→7 passport ---------- */
export function Passport({ course }: { course: C }) {
  const en = course === "es";
  return (
    <>
      <section className="passport">
        <h2>🛂 {en ? "My language passport" : "Mi pasaporte de idiomas"}</h2>
        <p className="small">{en ? "Year 6 → Year 7 · Seat or class code: ______" : "Sexto → primero de ESO · Puesto o código de clase: ______"}</p>
        <table className="trial-table">
          <thead>
            <tr>
              <th>{en ? "I can…" : "Sé…"}</th>
              <th>{en ? "With help" : "Con ayuda"}</th>
              <th>{en ? "On my own" : "Solo"}</th>
            </tr>
          </thead>
          <tbody>
            {PASSPORT[course].map((x) => (
              <tr key={x}>
                <td>{x}</td>
                <td>☐</td>
                <td>☐</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="small">{en ? "My favourite word: ____________  ·  A song or chant I know: ____________" : "Mi palabra favorita: ____________  ·  Una canción que sé: ____________"}</p>
      </section>
      <section className="card noprint">
        <h2>{en ? "For the two schools" : "Para los dos centros"}</h2>
        <ul>
          <li>{en ? "Primary: pupils fill in the passport in their last half-term and take it with them. Their own record, on paper." : "Primaria: los alumnos rellenan el pasaporte el último trimestre y se lo llevan. Es su registro, en papel."}</li>
          <li>{en ? "Secondary: in the first week, pupils show their passport to a partner and say three things from it." : "Secundaria: la primera semana, cada alumno enseña su pasaporte a un compañero y dice tres cosas."}</li>
          <li>{en ? "Teachers share which topics the class covered (by class code, never names), using the term plan." : "El profesorado comparte qué temas vio la clase (por código de clase, nunca nombres), con el plan trimestral."}</li>
        </ul>
      </section>
      <button className="btn noprint" onClick={() => print()}>
        🖨️ {en ? "Print passports" : "Imprime los pasaportes"}
      </button>
    </>
  );
}

/* ---------- #22 Wallet card ---------- */
export function WalletCard({ course }: { course: C }) {
  const en = course === "es";
  const [picked, setPicked] = useState<string[]>([]);
  const [other, setOther] = useState("");
  const target = course;
  const home: C = course === "es" ? "en" : "es";
  const lines = CARD_ITEMS.filter((x) => picked.includes(x.id));
  return (
    <>
      <fieldset className="noprint wallet-pick">
        <legend>{en ? "What do people need to know? (not saved)" : "¿Qué tienen que saber los demás? (no se guarda)"}</legend>
        {CARD_ITEMS.map((x) => (
          <label key={x.id}>
            <input type="checkbox" checked={picked.includes(x.id)} onChange={() => setPicked((p) => (p.includes(x.id) ? p.filter((y) => y !== x.id) : [...p, x.id]))} /> {x[home]}
          </label>
        ))}
        <label>
          {en ? "Anything else, in your words (optional)" : "Algo más, con tus palabras (opcional)"} <input value={other} maxLength={80} onChange={(e) => setOther(e.target.value)} />
        </label>
      </fieldset>
      {lines.length > 0 && (
        <div className="wallet-cards">
          {[0, 1].map((k) => (
            <div key={k} className="wallet">
              <p className="small">{target === "es" ? "Por favor, lea esto:" : "Please read this:"}</p>
              <ul lang={target}>
                {lines.map((x) => (
                  <li key={x.id}>
                    <b>{x[target]}</b>
                  </li>
                ))}
              </ul>
              <ul className="small" lang={home}>
                {lines.map((x) => (
                  <li key={x.id}>{x[home]}</li>
                ))}
                {other && <li>{other}</li>}
              </ul>
            </div>
          ))}
        </div>
      )}
      {lines.length > 0 && (
        <button className="btn noprint" onClick={() => print()}>
          🖨️ {en ? "Print two cards" : "Imprime dos tarjetas"}
        </button>
      )}
      <p className="note noprint">{en ? "This card tells people what you need; it isn't medical advice and doesn't replace a doctor's letter. In an emergency in Spain, call 112." : "Esta tarjeta dice lo que necesitas; no es un consejo médico ni sustituye un informe del médico. En una emergencia en Reino Unido, llama al 999."}</p>
    </>
  );
}

/* ---------- #25 Privacy dashboard: everything Loop Deck keeps on this phone ---------- */
export const DATA_GROUPS: { id: string; en: string; es: string; match: (k: string) => boolean }[] = [
  { id: "answers", en: "Your answers and scores (no audio, no words)", es: "Tus respuestas y notas (sin audio ni palabras)", match: (k) => /attempts|results|score/.test(k) },
  { id: "progress", en: "Progress: badges, boss levels, map, tracks", es: "Progreso: insignias, niveles finales, mapa, caminos", match: (k) => /badge|boss|placed|tracks|progress|stage|done/.test(k) },
  { id: "review", en: "Review queue", es: "Cola de repaso", match: (k) => /review|cards/.test(k) },
  { id: "phrases", en: "Your phrases and decks", es: "Tus frases y barajas", match: (k) => /mine|decks|phrases/.test(k) },
  { id: "plans", en: "Plans and diaries (week, trip, diary, journal counts)", es: "Planes y diarios (semana, viaje, diario, recuento)", match: (k) => /myweek|trip|diary|journal|weektarget|spoken/.test(k) },
  { id: "teacher", en: "Teacher tools (log, lesson plans)", es: "Herramientas del profesor (diario, planes)", match: (k) => /teach/.test(k) },
  { id: "settings", en: "Settings (voices, accessibility, family profiles)", es: "Ajustes (voces, accesibilidad, perfiles)", match: (k) => /voice|a11y|lite|family|fam\.|schema|course|lang/.test(k) },
];
export function groupKeys(keys: string[]) {
  const out: Record<string, string[]> = { other: [] };
  for (const k of keys.filter((k) => k.startsWith("loopdeck"))) {
    const g = DATA_GROUPS.find((d) => d.match(k));
    (out[g?.id ?? "other"] ??= []).push(k);
  }
  return out;
}
export function PrivacyDash({ course }: { course: C }) {
  const en = course === "es";
  const [groups, setGroups] = useState<Record<string, string[]>>({});
  const [sizes, setSizes] = useState<Record<string, number>>({});
  const load = () => {
    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i++) keys.push(localStorage.key(i)!);
    const g = groupKeys(keys);
    setGroups(g);
    setSizes(Object.fromEntries(Object.entries(g).map(([id, ks]) => [id, ks.reduce((a, k) => a + (localStorage.getItem(k)?.length ?? 0), 0)])));
  };
  useEffect(() => load(), []);
  const del = (id: string) => {
    if (!confirm(en ? "Delete this from this phone? It can't be undone." : "¿Borrar esto de este móvil? No se puede deshacer.")) return;
    for (const k of groups[id] ?? []) localStorage.removeItem(k);
    load();
  };
  const rows = [...DATA_GROUPS, { id: "other", en: "Other", es: "Otros" }].filter((g) => (groups[g.id]?.length ?? 0) > 0);
  return (
    <>
      {rows.length === 0 ? (
        <p className="card">{en ? "Loop Deck has nothing stored on this phone." : "Loop Deck no tiene nada guardado en este móvil."}</p>
      ) : (
        <table className="log">
          <tbody>
            {rows.map((g) => (
              <tr key={g.id}>
                <td>{(g as { en: string; es: string })[en ? "en" : "es"]}</td>
                <td className="muted small">{Math.max(1, Math.round((sizes[g.id] ?? 0) / 1024))} KB</td>
                <td>
                  <button className="btn ghost small" onClick={() => del(g.id)}>
                    🗑️ {en ? "Delete" : "Borrar"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p className="row">
        {rows.length > 0 && (
          <button
            className="btn small"
            onClick={() => {
              // 1 Jan 2027 (review #13): one button for everything: profile, scores, progress, settings.
              if (!confirm(en ? "Delete everything Loop Deck keeps on this phone: your profile, scores, progress and settings? It can't be undone." : "¿Borrar todo lo que Loop Deck guarda en este móvil: tu perfil, notas, progreso y ajustes? No se puede deshacer.")) return;
              for (const ks of Object.values(groups)) for (const k of ks) localStorage.removeItem(k);
              load();
            }}
          >
            🗑️ {en ? "Delete everything" : "Borrarlo todo"}
          </button>
        )}
        <a className="btn ghost small" href="/backup">
          ⬇️ {en ? "Back it all up first" : "Haz antes una copia"}
        </a>
      </p>
    </>
  );
}

/* ---------- #26 Lite mode ---------- */
export const LITE_KEY = "loopdeck.lite";
export function LiteToggle() {
  const [on, setOn] = useState(false);
  const [save, setSave] = useState(false);
  useEffect(() => {
    setOn(get(LITE_KEY, false));
    setSave(!!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
  }, []);
  return (
    <div className="card">
      <label className="row">
        <input
          type="checkbox"
          checked={on}
          onChange={(e) => {
            setOn(e.target.checked);
            put(LITE_KEY, e.target.checked);
            document.body.classList.toggle("lite", e.target.checked);
          }}
        />{" "}
        <b>Lite mode · Modo ligero</b>
      </label>
      <p className="small">Hides decorative pictures and animations, and keeps pages simpler. Lessons and voices work the same. · Oculta dibujos decorativos y animaciones y simplifica las páginas. Las lecciones y voces funcionan igual.</p>
      {save && <p className="small">📶 Your phone asks to save data, so lite mode is already on. · Tu móvil pide ahorrar datos, así que ya está activado.</p>}
    </div>
  );
}

/* ---------- #27 Mic and voice troubleshooter ---------- */
type Step = { id: string; ok: boolean | null; en: string; es: string; fixEn: string; fixEs: string };
export function MicHelp({ course }: { course: C }) {
  const en = course === "es";
  const [steps, setSteps] = useState<Step[]>([]);
  const [heard, setHeard] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    void (async () => {
      const rec = canRecognise();
      let perm: boolean | null = null;
      try {
        const p = await navigator.permissions.query({ name: "microphone" as PermissionName });
        perm = p.state === "denied" ? false : p.state === "granted" ? true : null;
      } catch {
        perm = null;
      }
      const voices = typeof speechSynthesis !== "undefined" ? speechSynthesis.getVoices() : [];
      const vLang = voices.filter((v) => v.lang.toLowerCase().startsWith(course)).length;
      setSteps([
        { id: "secure", ok: location.protocol === "https:" || location.hostname === "localhost", en: "The page is secure (https)", es: "La página es segura (https)", fixEn: "Open Loop Deck from its https address.", fixEs: "Abre Loop Deck desde su dirección https." },
        { id: "rec", ok: rec, en: "This browser can turn speech into words", es: "Este navegador puede pasar la voz a texto", fixEn: "Use Chrome or Edge (Android, Windows, Mac) or Safari (iPhone, iPad, Mac). Firefox can't do this yet.", fixEs: "Usa Chrome o Edge (Android, Windows, Mac) o Safari (iPhone, iPad, Mac). Firefox aún no puede." },
        { id: "perm", ok: perm, en: "The page is allowed to use the microphone", es: "La página puede usar el micrófono", fixEn: "Tap the padlock or the 'aA' by the address bar → Microphone → Allow, then reload. On iPhone: Settings → Safari → Microphone.", fixEs: "Toca el candado o «aA» junto a la dirección → Micrófono → Permitir y recarga. En iPhone: Ajustes → Safari → Micrófono." },
        { id: "voice", ok: vLang > 0, en: `The phone has a ${course === "es" ? "Spanish" : "English"} voice`, es: `El móvil tiene una voz en ${course === "es" ? "español" : "inglés"}`, fixEn: "Add one in your phone's settings, under text-to-speech or Spoken Content. The voice check page lists them.", fixEs: "Añade una en los ajustes del móvil, en síntesis de voz o Contenido leído. La página de prueba de voces las enseña." },
      ]);
    })();
  }, [course]);
  const test = async () => {
    setBusy(true);
    setHeard(null);
    try {
      setHeard(await hearFree(course, { signal: new AbortController().signal, ms: 6000 }));
    } catch (e) {
      setHeard(`⚠️ ${(e as Error).message || "error"}`);
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      <ol className="mic-steps">
        {steps.map((s) => (
          <li key={s.id}>
            <span aria-hidden="true">{s.ok === true ? "✅" : s.ok === false ? "❌" : "❔"}</span> {en ? s.en : s.es}
            {s.ok !== true && <p className="small">👉 {en ? s.fixEn : s.fixEs}</p>}
          </li>
        ))}
      </ol>
      <button className="btn" disabled={busy} onClick={() => void test()}>
        🎙️ {busy ? (en ? "Say something now…" : "Di algo ahora…") : en ? "Test the microphone" : "Prueba el micrófono"}
      </button>
      {heard !== null && (
        <p aria-live="polite">
          {heard && !heard.startsWith("⚠️") ? `✅ ${en ? "Heard" : "Oído"}: «${heard}»` : heard.startsWith("⚠️") ? heard : en ? "Nothing heard. Get closer, check nothing else is using the mic, and try again." : "No se oyó nada. Acércate, mira que nada más use el micrófono y prueba otra vez."}
        </p>
      )}
      <p className="small">
        <a href={`/voices${q(course)}`}>{en ? "Voice check →" : "Prueba de voces →"}</a>
      </p>
      <p className="note">{en ? "Nothing from this test is saved. Loop Deck keeps no recordings of your voice." : "No se guarda nada de esta prueba. Loop Deck no guarda grabaciones de tu voz."}</p>
    </>
  );
}
