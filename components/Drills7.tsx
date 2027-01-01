"use client";
/**
 * The seventh set's drills (1 Jan): swap roles (#2), asking (#3), numbers at speed (#4), a 30-second opinion (#6),
 * say it another way (#7), the politeness ladder (#8), describe the picture (#9) and a bad phone line (#10).
 * Speaking checks run on the phone's own recogniser; Loop Deck keeps no recordings of your voice.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { speak } from "@/lib/audio";
import { SayCheck } from "@/components/MakePlay";
import { canRecognise } from "@/lib/listen";
import { hearFree } from "@/lib/say-check";
import { SCENES } from "@/content/real-life";
import { ANOTHER, ASK, BAD_LINE, gaveReason, numberItem, OPINIONS, PICTURES, POLITE, sameNumber, wordsUsed, type NumKind } from "@/content/seventh";

type C = "en" | "es";
function useVoice(course: C) {
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);
  return (t: string, rate = 0.92, sex: "f" | "m" = "f") => {
    ctl.current?.abort();
    ctl.current = new AbortController();
    return speak(t, { lang: course, voice: sex === "f" ? "a" : "b", sex, flavour: course === "es" ? "spain" : "neutral", rate, signal: ctl.current.signal }).catch(() => {});
  };
}
const U = (course: C) => (course === "es" ? "en" : "es");
const t2 = (course: C, en: string, es: string) => (course === "es" ? en : es);

/* #2 Swap roles: you play the other person. */
export function SwapRoles({ course }: { course: C }) {
  const scenes = SCENES[course].filter((s) => s.steps.filter((x) => x.them).length >= 3).slice(0, 8);
  const [k, setK] = useState(0);
  const [i, setI] = useState(0);
  const say = useVoice(course);
  const sc = scenes[k]!;
  const steps = sc.steps.filter((x): x is typeof x & { them: string } => !!x.them);
  const st = steps[i];
  const ui = U(course);
  return (
    <>
      <div className="row">
        {scenes.map((s, j) => (
          <button key={s.id} className={`rp-chip small ${j === k ? "on" : ""}`} onClick={() => (setK(j), setI(0))}>
            {s.icon} {s.title[ui]}
          </button>
        ))}
      </div>
      {st ? (
        <div className="card">
          <p className="small muted">{t2(course, "You're the other person now. The learner's line:", "Ahora eres la otra persona. La frase del cliente:")}</p>
          <p lang={course}>
            🙋 {st.you}{" "}
            <button className="linklike small" aria-label={`${t2(course, "Hear", "Oír")}: ${st.you}`} onClick={() => void say(st.you, 0.92, "m")}>
              🔊
            </button>
          </p>
          <p className="small muted">{t2(course, "Your line (say it):", "Tu frase (dila):")}</p>
          <p>
            <b lang={course}>{st.them}</b>
          </p>
          <SayCheck key={`${k}-${i}`} target={st.them} lang={course} ui={ui} />
          <button className="btn small" onClick={() => setI(i + 1)}>
            {t2(course, "Next →", "Siguiente →")}
          </button>
        </div>
      ) : (
        <p className="card">
          {t2(course, "🎉 Done: you played the whole other side.", "🎉 Hecho: has hecho todo el otro papel.")}{" "}
          <button className="linklike" onClick={() => setI(0)}>
            {t2(course, "Again", "Otra vez")}
          </button>
        </p>
      )}
    </>
  );
}

/* #3 Asking, not answering. */
export function AskDrill({ course }: { course: C }) {
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const say = useVoice(course);
  const it = ASK[course][i % ASK[course].length]!;
  return (
    <div className="card">
      <p className="small muted">{t2(course, "You hear the answer. Ask the question that gets it.", "Oyes la respuesta. Haz la pregunta que la consigue.")}</p>
      <p>
        <b lang={course}>{it.answer[0]}</b>{" "}
        <button className="linklike small" aria-label={`${t2(course, "Hear", "Oír")}: ${it.answer[0]}`} onClick={() => void say(it.answer[0])}>
          🔊
        </button>{" "}
        <span className="muted small">· {it.answer[1]}</span>
      </p>
      {show ? (
        <p>
          <b lang={course}>{it.ask[0]}</b> <span className="muted small">· {it.ask[1]}</span>
        </p>
      ) : (
        <button className="linklike small" onClick={() => setShow(true)}>
          {t2(course, "Show me a way to ask it", "Enséñame cómo preguntarlo")}
        </button>
      )}
      <SayCheck key={i} target={it.ask[0]} lang={course} ui={U(course)} />
      <button className="btn small" onClick={() => (setI(i + 1), setShow(false))}>
        {t2(course, "Next →", "Siguiente →")}
      </button>
    </div>
  );
}

/* #4 Numbers at speed. */
export function NumbersDrill({ course }: { course: C }) {
  const [kind, setKind] = useState<NumKind>("price");
  const [item, setItem] = useState<{ say: string; type: string } | null>(null);
  const [typed, setTyped] = useState("");
  const [shown, setShown] = useState(false);
  const [score, setScore] = useState({ ok: 0, of: 0 });
  const [rate, setRate] = useState(1.1);
  const say = useVoice(course);
  const next = (k = kind) => {
    const n = numberItem(course, k);
    setItem(n);
    setTyped("");
    setShown(false);
    void say(n.say, rate);
  };
  const K: [NumKind, string, string][] = [["price", "Prices", "Precios"], ["time", "Times", "Horas"], ["phone", "Phone numbers", "Teléfonos"], ["date", "Dates", "Fechas"]];
  const right = item ? sameNumber(typed, item.type) : false;
  return (
    <div className="card">
      <div className="row">
        {K.map(([k, a, b]) => (
          <button key={k} className={`rp-chip small ${k === kind ? "on" : ""}`} onClick={() => (setKind(k), next(k))}>
            {t2(course, a, b)}
          </button>
        ))}
        <label className="small">
          <input type="checkbox" checked={rate > 1} onChange={(e) => setRate(e.target.checked ? 1.1 : 0.85)} /> {t2(course, "At speed", "Rápido")}
        </label>
      </div>
      {!item ? (
        <button className="btn" onClick={() => next()}>
          ▶ {t2(course, "Start", "Empezar")}
        </button>
      ) : (
        <>
          <p className="row">
            <button className="btn ghost small" onClick={() => void say(item.say, rate)}>
              🔊 {t2(course, "Again", "Otra vez")}
            </button>
            <button className="btn ghost small" onClick={() => void say(item.say, 0.7)}>
              🐢
            </button>
          </p>
          <label>
            {t2(course, "Type the number you heard", "Escribe el número que has oído")}{" "}
            <input
              inputMode="numeric"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !shown) (setShown(true), setScore((s) => ({ ok: s.ok + (right ? 1 : 0), of: s.of + 1 })));
              }}
            />
          </label>{" "}
          {!shown && (
            <button className="btn small" onClick={() => (setShown(true), setScore((s) => ({ ok: s.ok + (right ? 1 : 0), of: s.of + 1 })))}>
              {t2(course, "Check", "Comprobar")}
            </button>
          )}
          {shown && (
            <div aria-live="polite">
              <p>
                {right ? "✅" : "❌"} <b>{item.type}</b> · <span lang={course}>{item.say}</span>
              </p>
              <p className="small muted">{t2(course, "Now say it back:", "Ahora dilo tú:")}</p>
              <SayCheck key={item.say} target={item.say} lang={course} ui={U(course)} />
              <button className="btn small" onClick={() => next()}>
                {t2(course, "Next →", "Siguiente →")}
              </button>
            </div>
          )}
          <p className="small muted">
            {score.ok}/{score.of}
          </p>
        </>
      )}
    </div>
  );
}

/* #6 Thirty-second opinion. */
export function Opinion30({ course }: { course: C }) {
  const [i, setI] = useState(0);
  const [said, setSaid] = useState("");
  const [left, setLeft] = useState(0);
  const ctl = useRef<AbortController | null>(null);
  const say = useVoice(course);
  const q = OPINIONS[course][i % OPINIONS[course].length]!;
  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  useEffect(() => () => ctl.current?.abort(), []);
  const go = async () => {
    setSaid("");
    setLeft(30);
    ctl.current = new AbortController();
    const txt = await hearFree(course, { signal: ctl.current.signal, ms: 30000, onWords: (w) => setSaid(w) });
    setSaid(txt);
    setLeft(0);
  };
  return (
    <div className="card">
      <p className="mk-huge" lang={course}>
        {q.q[0]}{" "}
        <button className="linklike small" aria-label={`${t2(course, "Hear", "Oír")}: ${q.q[0]}`} onClick={() => void say(q.q[0])}>
          🔊
        </button>
      </p>
      <p className="small muted">
        {q.q[1]} · {t2(course, "Start:", "Empieza:")} <span lang={course}>{q.starter}</span>
      </p>
      {canRecognise() ? (
        <button className="btn" onClick={() => void go()} disabled={left > 0}>
          🎙️ {left > 0 ? `${left}s` : t2(course, "Speak for 30 seconds", "Habla 30 segundos")}
        </button>
      ) : (
        <p className="small">{t2(course, "This phone can't listen here: say it out loud anyway, with a timer.", "Este móvil no puede escuchar aquí: dilo en voz alta igualmente.")}</p>
      )}
      {said && (
        <p aria-live="polite">
          <span lang={course}>«{said}»</span>
          <br />
          {gaveReason(course, said) ? t2(course, "✅ You gave a reason.", "✅ Has dado una razón.") : t2(course, "Add a reason next time: «porque…».", "La próxima vez añade una razón: «because…».")} <span className="muted small">({said.split(/\s+/).filter(Boolean).length} {t2(course, "words", "palabras")})</span>
        </p>
      )}
      <button className="linklike" onClick={() => (setI(i + 1), setSaid(""))}>
        {t2(course, "Another question →", "Otra pregunta →")}
      </button>
    </div>
  );
}

/* #7 Say it another way. */
export function AnotherWay({ course }: { course: C }) {
  const [i, setI] = useState(0);
  const [which, setWhich] = useState<"past" | "future">("past");
  const it = ANOTHER[course][i % ANOTHER[course].length]!;
  const target = it[which];
  return (
    <div className="card">
      <p>
        <b lang={course}>{it.now[0]}</b> <span className="muted small">· {it.now[1]}</span>
      </p>
      <div className="row">
        <button className={`rp-chip small ${which === "past" ? "on" : ""}`} onClick={() => setWhich("past")}>
          {t2(course, "Say it for yesterday", "Dilo en pasado (ayer)")}
        </button>
        <button className={`rp-chip small ${which === "future" ? "on" : ""}`} onClick={() => setWhich("future")}>
          {t2(course, "Say it for tomorrow", "Dilo en futuro (mañana)")}
        </button>
      </div>
      <details>
        <summary className="small">{t2(course, "Show me", "Enséñamelo")}</summary>
        <span lang={course}>{target}</span>
      </details>
      <SayCheck key={`${i}-${which}`} target={target} lang={course} ui={U(course)} />
      <button className="btn small" onClick={() => setI(i + 1)}>
        {t2(course, "Next →", "Siguiente →")}
      </button>
    </div>
  );
}

/* #8 Politeness ladder. */
export function PoliteLadder({ course }: { course: C }) {
  const say = useVoice(course);
  const L = [t2(course, "Direct", "Directo"), t2(course, "Polite", "Educado"), t2(course, "Very polite", "Muy educado")];
  return (
    <div className="mk-grid">
      {POLITE[course].map((p) => (
        <section key={p.en} className="card">
          <h3>{p.en}</h3>
          <ol className="ladder-steps">
            {p.steps.map((s, k) => (
              <li key={s}>
                <span className="small muted">{L[k]}</span>
                <br />
                <b lang={course}>{s}</b>{" "}
                <button className="linklike small" aria-label={`${t2(course, "Hear", "Oír")}: ${s}`} onClick={() => void say(s)}>
                  🔊
                </button>
                {k > 0 && <SayCheck target={s} lang={course} ui={U(course)} />}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

/* #9 Describe the picture: drawn scenes, no text on them. */
function Scene({ kind }: { kind: "park" | "cafe" | "station" }) {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label={kind === "park" ? "A park on a sunny day" : kind === "cafe" ? "Two people at a café table" : "A train at a station platform"} className="scene-svg">
      {kind === "park" && (
        <>
          <rect width="320" height="200" fill="#bfe3ff" />
          <rect y="140" width="320" height="60" fill="#7cc36b" />
          <circle cx="270" cy="40" r="22" fill="#ffd84d" />
          <rect x="60" y="80" width="14" height="62" fill="#8a5a2b" />
          <circle cx="67" cy="72" r="34" fill="#2f8f3a" />
          <rect x="150" y="130" width="70" height="8" fill="#8a5a2b" />
          <rect x="155" y="138" width="6" height="14" fill="#8a5a2b" />
          <rect x="209" y="138" width="6" height="14" fill="#8a5a2b" />
          <ellipse cx="250" cy="160" rx="18" ry="9" fill="#6b4226" />
          <circle cx="266" cy="152" r="7" fill="#6b4226" />
          <circle cx="120" cy="120" r="8" fill="#f1c27d" />
          <rect x="114" y="128" width="12" height="20" fill="#e8505b" />
        </>
      )}
      {kind === "cafe" && (
        <>
          <rect width="320" height="200" fill="#f6e7d0" />
          <rect x="90" y="120" width="140" height="10" fill="#8a5a2b" />
          <rect x="155" y="130" width="10" height="60" fill="#8a5a2b" />
          <circle cx="70" cy="90" r="14" fill="#c68642" />
          <rect x="58" y="104" width="24" height="40" fill="#3a6ea5" />
          <circle cx="250" cy="90" r="14" fill="#f1c27d" />
          <rect x="238" y="104" width="24" height="40" fill="#9b59b6" />
          <rect x="120" y="106" width="16" height="14" rx="3" fill="#fff" />
          <rect x="185" y="106" width="16" height="14" rx="3" fill="#fff" />
          <path d="M126 100 q4 -8 0 -14" stroke="#aaa" fill="none" />
        </>
      )}
      {kind === "station" && (
        <>
          <rect width="320" height="200" fill="#dfe6ee" />
          <rect y="150" width="320" height="50" fill="#9aa5b1" />
          <rect x="20" y="90" width="200" height="60" rx="10" fill="#c0392b" />
          <rect x="35" y="100" width="30" height="20" fill="#d6eaf8" />
          <rect x="80" y="100" width="30" height="20" fill="#d6eaf8" />
          <rect x="125" y="100" width="30" height="20" fill="#d6eaf8" />
          <circle cx="270" cy="50" r="22" fill="#fff" stroke="#333" strokeWidth="3" />
          <line x1="270" y1="50" x2="270" y2="35" stroke="#333" strokeWidth="3" />
          <line x1="270" y1="50" x2="282" y2="50" stroke="#333" strokeWidth="3" />
          <circle cx="260" cy="118" r="8" fill="#f1c27d" />
          <rect x="254" y="126" width="12" height="24" fill="#2c3e50" />
          <rect x="272" y="136" width="18" height="14" rx="2" fill="#16a085" />
        </>
      )}
    </svg>
  );
}
export function DescribePicture({ course }: { course: C }) {
  const [i, setI] = useState(0);
  const [said, setSaid] = useState("");
  const [busy, setBusy] = useState(false);
  const p = PICTURES[course][i % PICTURES[course].length]!;
  const used = useMemo(() => wordsUsed(said, p.words), [said, p.words]);
  const go = async () => {
    setBusy(true);
    setSaid(await hearFree(course, { signal: new AbortController().signal, ms: 20000, onWords: setSaid }));
    setBusy(false);
  };
  return (
    <div className="card">
      <Scene kind={p.scene} />
      <p>{p.prompt}</p>
      {canRecognise() ? (
        <button className="btn" onClick={() => void go()} disabled={busy}>
          🎙️ {busy ? t2(course, "Listening…", "Te escucho…") : t2(course, "Describe it", "Descríbela")}
        </button>
      ) : (
        <p className="small">{t2(course, "This phone can't listen here: describe it out loud anyway.", "Este móvil no puede escuchar aquí: descríbela en voz alta igualmente.")}</p>
      )}
      {said && (
        <p aria-live="polite">
          <span lang={course}>«{said}»</span>
          <br />
          {used.length ? `${t2(course, "Words you used", "Palabras que usaste")}: ${used.join(", ")}` : t2(course, "Try naming what you see.", "Prueba a nombrar lo que ves.")}
        </p>
      )}
      <details>
        <summary className="small">{t2(course, "Words that help", "Palabras que ayudan")}</summary>
        <span lang={course}>{p.words.join(" · ")}</span>
      </details>
      <button className="linklike" onClick={() => (setI(i + 1), setSaid(""))}>
        {t2(course, "Another picture →", "Otra imagen →")}
      </button>
    </div>
  );
}

/* #10 A bad phone line: the voice quieter, with a crackle underneath. Made on the phone, no recordings. */
function crackle(ms: number) {
  try {
    const ctx = new AudioContext();
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * (ms / 1000)), ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let k = 0; k < d.length; k++) d[k] = (Math.random() * 2 - 1) * (Math.random() < 0.02 ? 0.6 : 0.12);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1800;
    const g = ctx.createGain();
    g.gain.value = 0.35;
    src.connect(bp).connect(g).connect(ctx.destination);
    src.start();
    src.onended = () => void ctx.close();
  } catch {
    /* no Web Audio: the line just plays clean */
  }
}
export function BadLine({ course }: { course: C }) {
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const say = useVoice(course);
  const l = BAD_LINE[course][i % BAD_LINE[course].length]!;
  const play = () => {
    crackle(Math.max(2500, l[0].length * 90));
    void say(l[0], 1.02);
  };
  return (
    <div className="card">
      <p className="row">
        <button className="btn" onClick={play}>
          📞 {t2(course, "Play the call", "Escuchar la llamada")}
        </button>
        <button className="btn ghost" onClick={() => void say(l[0], 0.8)}>
          {t2(course, "Clear line", "Línea limpia")}
        </button>
      </p>
      {show ? (
        <p>
          <b lang={course}>{l[0]}</b> <span className="muted small">· {l[1]}</span>
        </p>
      ) : (
        <button className="linklike small" onClick={() => setShow(true)}>
          {t2(course, "Show what they said", "Ver lo que dijeron")}
        </button>
      )}
      <p className="small muted">{t2(course, "Say it back, as if checking on the phone:", "Repítelo, como para confirmar por teléfono:")}</p>
      <SayCheck key={i} target={l[0]} lang={course} ui={U(course)} />
      <button className="btn small" onClick={() => (setI(i + 1), setShow(false))}>
        {t2(course, "Next →", "Siguiente →")}
      </button>
    </div>
  );
}
