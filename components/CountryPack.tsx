"use client";
/**
 * One country pack (31 Dec; grown by the 40 language-pack improvements): accent with slow notes and sound pairs,
 * "you", greetings, culture, words, six lessons, a slang ladder for adults, a swap drill, a street clip, a short audio
 * episode in two voices, seven scenes (slow, normal or real speed, or pair mode), a boss level and a completion badge.
 * Spoken by a recording when one exists, else by the device's voice from that country, else honestly by the nearest.
 * Speaking checks listen in that country's Spanish where the browser supports it; Loop Deck keeps no recordings of
 * your voice. English or Spanish screens (?ui=es).
 */
import { useEffect, useRef, useState } from "react";
import { hasCountryVoice, speak, type Country } from "@/lib/audio";
import { SayCheck } from "@/components/MakePlay";
import { inName, type Pack } from "@/content/countries";
import { EXTRA } from "@/content/countries-extra";
import { allLessons, allScenes, bossLines, BOSS_PASS, canDo, isReviewed, LESSON_TITLES_ES, recFor, recordingUrl } from "@/content/pack-tools";
import { markPack, readPacks } from "@/lib/packs";

export type PUi = "en" | "es";
const T = {
  en: { accent: "👂 The accent", slow: "Slow", pairs: "🔤 Written vs heard", you: '🫵 Saying "you"', greet: "👋 Greetings and goodbyes", culture: "💡 Culture in a minute", words: "📖 Everyday words", means: "Means", spain: "In Spain", lesson: "Lesson", slang: "🪜 Slang ladder (adults)", mild: "Mild: fine anywhere", casual: "Casual: friends", very: "Very casual: not to your boss", swap: "🔁 Swap drill", clip: "📻 Street listening", play: "Play", real: "Real speed", episode: "🎧 Audio episode", playAll: "Play the episode", scenes: "🌍 Real life", speed: "Speed", slower: "Slow", normal: "Normal", pair: "Pair mode", pairNote: "One of you reads the line on the left; the other answers without looking, then swap.", show: "Show me a way to say it", next: "Next →", done: "🎉 Done.", again: "Again", boss: "⚔️ Boss level", bossNote: `Say one line from each scene. Average ${BOSS_PASS}% or more (the phone's estimate) to complete the pack.`, start: "Start", passed: "Pack completed: your badge is on the badges page.", failed: "Not quite yet: try again when you're ready.", score: "Average", cando: "✅ Can-do", card: "🖨️ Phrase card", completedOn: "Completed on this device", diary: "Add to my diary →" },
  es: { accent: "👂 El acento", slow: "Despacio", pairs: "🔤 Se escribe y se oye", you: "🫵 Cómo se dice «tú»", greet: "👋 Saludos y despedidas", culture: "💡 La cultura en un minuto", words: "📖 Palabras de cada día", means: "Significa", spain: "En España", lesson: "Lección", slang: "🪜 Escalera de jerga (adultos)", mild: "Suave: vale en cualquier sitio", casual: "Informal: entre amigos", very: "Muy informal: no con tu jefe", swap: "🔁 Cambia la palabra", clip: "📻 Escucha callejera", play: "Escuchar", real: "Velocidad real", episode: "🎧 Episodio de audio", playAll: "Escuchar el episodio", scenes: "🌍 La vida real", speed: "Velocidad", slower: "Lenta", normal: "Normal", pair: "Modo pareja", pairNote: "Uno lee la frase de la izquierda; el otro responde sin mirar, y luego cambiáis.", show: "Enséñame una forma de decirlo", next: "Siguiente →", done: "🎉 Hecho.", again: "Otra vez", boss: "⚔️ Nivel final", bossNote: `Di una frase de cada escena. Con una media del ${BOSS_PASS} % o más (estimación del móvil) completas el paquete.`, start: "Empezar", passed: "Paquete completado: tu insignia está en la página de insignias.", failed: "Todavía no: inténtalo otra vez cuando quieras.", score: "Media", cando: "✅ Sé hacer", card: "🖨️ Tarjeta de frases", completedOn: "Completado en este dispositivo", diary: "Añadir a mi diario →" },
};

/** Speak a line: a recording if there is one, else the device's voice for that country. Two speakers: f and m. */
export function useCountrySay(country: Country) {
  const ctl = useRef<AbortController | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  useEffect(
    () => () => {
      ctl.current?.abort();
      audio.current?.pause();
    },
    [],
  );
  return (t: string, rate = 0.92, sex: "f" | "m" = "f") => {
    ctl.current?.abort();
    audio.current?.pause();
    const url = recordingUrl(country, sex, t);
    if (url) {
      audio.current = new Audio(url);
      audio.current.playbackRate = Math.min(1, rate / 0.92);
      return new Promise<void>((done) => {
        audio.current!.onended = () => done();
        audio.current!.onerror = () => done();
        void audio.current!.play().catch(() => done());
      });
    }
    ctl.current = new AbortController();
    return speak(t, { lang: "es", voice: sex === "f" ? "a" : "b", sex, flavour: country, rate, signal: ctl.current.signal }).catch(() => {});
  };
}

export function VoiceNote({ pack, ui = "en" }: { pack: Pack; ui?: PUi }) {
  const [has, setHas] = useState<boolean | null>(null);
  useEffect(() => {
    if (typeof speechSynthesis === "undefined") return setHas(false);
    const check = () => setHas(hasCountryVoice(pack.voiceTag));
    check();
    speechSynthesis.addEventListener("voiceschanged", check);
    return () => speechSynthesis.removeEventListener("voiceschanged", check);
  }, [pack.voiceTag]);
  if (has === null) return null;
  const href = ui === "es" ? "/voices" : "/voices?c=es";
  if (ui === "es")
    return <p className="card">🔊 {has ? `Este dispositivo tiene una voz de ${pack.nameEs}: oirás el acento local.` : `Este dispositivo no tiene una voz de ${pack.nameEs}, así que oirás la voz española más cercana, sin el acento local. Usa las notas de acento y prueba otro navegador (Microsoft Edge suele tener más voces) o añade una voz en los ajustes del móvil.`} <a href={href}>Prueba de voces →</a></p>;
  if (pack.voiceNote)
    return (
      <p className="card">
        🔊 {pack.voiceNote} {has ? "This device has a Colombian voice." : "This device has no Colombian voice either, so you'll hear another Spanish one."} <a href={href}>Voice check →</a>
      </p>
    );
  return has ? (
    <p className="card">🔊 This device has a voice from {inName(pack)}: you&apos;ll hear the local accent.</p>
  ) : (
    <p className="card">
      🔊 This device has no voice from {inName(pack)}, so you&apos;ll hear the nearest Spanish voice it has, which won&apos;t have the local accent. Use the accent notes below, and try another browser (Microsoft Edge often has the widest choice) or add a voice in your phone&apos;s settings. <a href={href}>Voice check →</a>
    </p>
  );
}

const Say = ({ t, country, rate, label }: { t: string; country: Country; rate?: number; label?: string }) => {
  const say = useCountrySay(country);
  return (
    <button className="linklike small" aria-label={`${label ?? "Hear"}: ${t}`} onClick={() => void say(t, rate)}>
      {rate && rate < 0.8 ? "🐢" : "🔊"}
    </button>
  );
};

/** The whole pack page, header included, so the screens can switch language. */
export function PackPage({ pack, ui: initial = "en" }: { pack: Pack; ui?: PUi }) {
  const [ui, setUi] = useState<PUi>(initial);
  useEffect(() => {
    if (new URLSearchParams(location.search).get("ui") === "es") setUi("es");
  }, []);
  const x = EXTRA[pack.id];
  const reviewed = isReviewed(pack.id);
  return (
    <div lang={ui}>
      <p className="row">
        <a href={ui === "es" ? "/spanish-world?ui=es" : "/spanish-world"}>← {ui === "es" ? "El español en el mundo" : "Spanish around the world"}</a>
        <button className="rp-chip small" onClick={() => setUi(ui === "es" ? "en" : "es")} lang={ui === "es" ? "en" : "es"}>
          {ui === "es" ? "English screens" : "Ver en español"}
        </button>
      </p>
      <h1>
        {pack.flag} {ui === "es" ? `El español de ${pack.nameEs}` : `Spanish from ${inName(pack)}`}
      </h1>
      <p className="lead">{ui === "es" ? x.introEs : pack.intro}</p>
      {!reviewed && (
        <p className="note">
          {ui === "es"
            ? `Piloto: escrito a partir de rasgos conocidos del español de ${pack.nameEs} y pendiente de revisión por alguien de allí. La gente y las regiones varían; son tendencias, no reglas. Las comprobaciones de Loop Deck aceptan cualquier acento. El botón 🎙️ solo escucha cuando lo tocas; Loop Deck no guarda grabaciones de tu voz.`
            : `Pilot: written from well-known features of Spanish in ${inName(pack)} and still to be checked by a speaker from there. People and regions vary; these are common patterns, not rules. Your main course stays Spain Spanish, and every Loop Deck check accepts any accent. The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice.`}
        </p>
      )}
      <CountryPack pack={pack} ui={ui} />
    </div>
  );
}

export function CountryPack({ pack, ui = "en" }: { pack: Pack; ui?: PUi }) {
  const t = T[ui];
  const x = EXTRA[pack.id];
  const scenes = allScenes(pack);
  const lessons = allLessons(pack);
  const [scene, setScene] = useState(0);
  const [step, setStep] = useState(0);
  const [rate, setRate] = useState(0.92);
  const [pair, setPair] = useState(false);
  const [swap, setSwap] = useState(0);
  const [done, setDone] = useState<string | undefined>();
  useEffect(() => setDone(readPacks()[pack.id]), [pack.id]);
  const say = useCountrySay(pack.id);
  const sc = scenes[scene]!;
  const st = sc.steps[step];
  const q = ui === "es" ? "?ui=es" : "";
  const playEpisode = async () => {
    for (const [k, [, line]] of x.episode.lines.entries()) await say(line, 0.92, k % 2 ? "m" : "f");
  };
  return (
    <>
      <VoiceNote pack={pack} ui={ui} />
      {pack.id === "paisa" && (
        <p className="card">
          🇨🇴 <a href="/medellin">{ui === "es" ? "El paquete de vida en Medellín: comida, barrios, Comuna 13, metro y cable →" : "The Medellín Life Pack: food, barrios, Comuna 13, metro and cable →"}</a>
        </p>
      )}
      {done && (
        <p className="card">
          🏅 {t.completedOn}: {new Date(done).toLocaleDateString(ui === "es" ? "es-ES" : "en-GB")} · <a href={ui === "es" ? "/badges" : "/badges?c=es"}>{ui === "es" ? "Insignias" : "Badges"} →</a>
        </p>
      )}
      <nav className="row" aria-label={ui === "es" ? "Secciones" : "Sections"}>
        {[
          ["#accent", t.accent],
          ["#words", t.words],
          ["#lessons", `${t.lesson} 1–6`],
          ["#scenes", t.scenes],
          ["#boss", t.boss],
        ].map(([h, l]) => (
          <a key={h} className="rp-chip small" href={h}>
            {l}
          </a>
        ))}
        <a className="rp-chip small" href={`/spanish-world/${pack.id}/card${q}`}>
          {t.card}
        </a>
      </nav>
      <section className="card" id="accent">
        <h2>{t.accent}</h2>
        <ul className="pack-list">
          {pack.accent.map((a, k) => {
            const ex = a.example.split(" · ")[0]!.split(",")[0]!;
            return (
              <li key={a.feature}>
                <b>{ui === "es" ? x.accentEs[k]?.feature ?? a.feature : a.feature}</b>: <span lang="es">{a.example}</span> <Say t={ex} country={pack.id} /> <Say t={ex} country={pack.id} rate={0.6} label={t.slow} /> → {ui === "es" ? x.accentEs[k]?.sounds ?? a.sounds : a.sounds}
              </li>
            );
          })}
        </ul>
        <h3>{t.pairs}</h3>
        <ul className="pack-list">
          {x.pairs.map((p) => (
            <li key={p.written}>
              <span lang="es">{p.written}</span> → {p.sounds} <Say t={p.written.replace(/\s*\(.*\)$/, "")} country={pack.id} /> <Say t={p.written.replace(/\s*\(.*\)$/, "")} country={pack.id} rate={0.6} label={t.slow} />
            </li>
          ))}
        </ul>
      </section>
      <section className="card">
        <h2>{t.you}</h2>
        <p>{ui === "es" ? x.youEs : pack.you}</p>
        <h3>{t.greet}</h3>
        <p>{x.greet[ui]}</p>
        <h3>{t.culture}</h3>
        <ul className="pack-list">
          {x.culture.map((c) => (
            <li key={c.en}>{c[ui]}</li>
          ))}
        </ul>
      </section>
      <section className="card" id="words">
        <h2>{t.words}</h2>
        <table className="log pack-words">
          <thead>
            <tr>
              <th>{ui === "es" ? pack.nameEs : pack.name}</th>
              <th>{t.means}</th>
              <th>{t.spain}</th>
            </tr>
          </thead>
          <tbody>
            {pack.words.map((w) => (
              <tr key={w.word}>
                <td lang="es">
                  <b>{w.word}</b>
                  <br />
                  <span className="small">
                    {w.line} <Say t={w.line} country={pack.id} />
                  </span>
                </td>
                <td>{w.means}</td>
                <td lang="es" className="muted">
                  {w.spain}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <div id="lessons">
        {lessons.map((l, k) => (
          <section key={l.title} className="mk-topic">
            <h2>
              {t.lesson} {k + 1} · {ui === "es" ? LESSON_TITLES_ES[k] : l.title}
            </h2>
            <ul className="mine-list">
              {l.lines.map(([es, en]) => (
                <li key={es} className="card">
                  <p>
                    <b lang="es">{es}</b> <Say t={es} country={pack.id} /> <span className="muted small">· {en}</span>
                  </p>
                  <SayCheck target={es} lang="es" ui={ui} rec={recFor(pack)} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <section className="card">
        <h2>{t.slang}</h2>
        <ol className="ladder-steps">
          {(["mild", "casual", "very"] as const).map((k) => (
            <li key={k}>
              <span className="small muted">{t[k]}</span>
              <br />
              <b lang="es">{x.slang[k][0]}</b> <Say t={x.slang[k][0]} country={pack.id} /> <span className="small">· {x.slang[k][1]}</span>
            </li>
          ))}
        </ol>
        <h3>{ui === "es" ? "Modismos" : "Idioms"}</h3>
        <ul className="pack-list">
          {x.idioms.map(([es, en]) => (
            <li key={es}>
              <b lang="es">{es}</b> <Say t={es} country={pack.id} /> · {en}
            </li>
          ))}
        </ul>
        <h3>{ui === "es" ? "Diminutivos" : "Little words (diminutives)"}</h3>
        <ul className="pack-list">
          {x.diminutives.map(([es, en]) => (
            <li key={es}>
              <b lang="es">{es}</b> · {en}
            </li>
          ))}
        </ul>
      </section>
      <section className="card">
        <h2>{t.swap}</h2>
        <p className="small muted">{x.swap.means}</p>
        <p className="mk-huge" lang="es">
          {x.swap.frame.replace("___", x.swap.swaps[swap]!)} <Say t={x.swap.frame.replace("___", x.swap.swaps[swap]!)} country={pack.id} />
        </p>
        <div className="row">
          {x.swap.swaps.map((s, k) => (
            <button key={s} className={`rp-chip small ${k === swap ? "on" : ""}`} onClick={() => setSwap(k)} lang="es">
              {s}
            </button>
          ))}
        </div>
        <SayCheck key={swap} target={x.swap.frame.replace("___", x.swap.swaps[swap]!)} lang="es" ui={ui} rec={recFor(pack)} />
      </section>
      <section className="card">
        <h2>{t.clip}</h2>
        <p>
          <b>{x.clip.title}</b> · <button className="linklike" onClick={() => void say(x.clip.text, 1.05)}>▶️ {t.real}</button> · <button className="linklike" onClick={() => void say(x.clip.text, 0.75)}>🐢 {t.slow}</button>
        </p>
        <details>
          <summary className="small">{ui === "es" ? "Ver el texto" : "Show the words"}</summary>
          <p lang="es">{x.clip.text}</p>
        </details>
        <h2>{t.episode}</h2>
        <p>
          <b>{x.episode.title}</b> · <button className="linklike" onClick={() => void playEpisode()}>▶️ {t.playAll}</button>
        </p>
        <details>
          <summary className="small">{ui === "es" ? "Ver el guion" : "Show the script"}</summary>
          <ul className="pack-list" lang="es">
            {x.episode.lines.map(([who, line]) => (
              <li key={line}>
                <b>{who}:</b> {line}
              </li>
            ))}
          </ul>
        </details>
        <p className="small muted">{ui === "es" ? "Escrito para Loop Deck; nombres inventados. Dos voces cuando el dispositivo las tiene." : "Written for Loop Deck; invented names. Two voices where your device has them."}</p>
      </section>
      <section className="card" id="scenes">
        <h2>{t.scenes}</h2>
        <div className="row mk-modes">
          {scenes.map((s, k) => (
            <button key={s.title} className={`rp-chip small ${k === scene ? "on" : ""}`} onClick={() => (setScene(k), setStep(0))}>
              {s.title}
            </button>
          ))}
        </div>
        <div className="row">
          <span className="small">{t.speed}:</span>
          {(
            [
              [0.7, t.slower],
              [0.92, t.normal],
              [1.1, t.real],
            ] as const
          ).map(([r, l]) => (
            <button key={r} className={`rp-chip small ${rate === r ? "on" : ""}`} onClick={() => setRate(r)}>
              {l}
            </button>
          ))}
          <label className="small">
            <input type="checkbox" checked={pair} onChange={(e) => setPair(e.target.checked)} /> {t.pair}
          </label>
        </div>
        {pair ? (
          <>
            <p className="small">{t.pairNote}</p>
            <table className="log">
              <tbody>
                {sc.steps.map((s) => (
                  <tr key={s.them}>
                    <td lang="es">🗣️ {s.them}</td>
                    <td>
                      👉 {s.hint}
                      <details>
                        <summary className="small">{t.show}</summary>
                        <span lang="es">{s.you}</span>
                      </details>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        ) : st ? (
          <div className="rl-step">
            <p className="rl-them" lang="es">
              🗣️ {st.them}{" "}
              <button className="linklike small" aria-label={`${t.play}: ${st.them}`} onClick={() => void say(st.them, rate, step % 2 ? "m" : "f")}>
                🔊
              </button>
            </p>
            <p className="rl-hint">👉 {st.hint}</p>
            <details>
              <summary className="small">{t.show}</summary>
              <p lang="es">
                <b>{st.you}</b> <Say t={st.you} country={pack.id} />
              </p>
            </details>
            <SayCheck key={`${scene}-${step}`} target={st.you} lang="es" ui={ui} rec={recFor(pack)} />
            <button className="btn small" onClick={() => setStep(step + 1)}>
              {t.next}
            </button>
          </div>
        ) : (
          <p>
            {t.done}{" "}
            <button className="linklike" onClick={() => setStep(0)}>
              {t.again}
            </button>
          </p>
        )}
      </section>
      <Boss pack={pack} ui={ui} onPass={() => (markPack(pack.id), setDone(readPacks()[pack.id]))} />
      <section className="card">
        <h2>{t.cando}</h2>
        <ul className="pack-list">
          {canDo(pack).map((c) => (
            <li key={c.en}>{c[ui]}</li>
          ))}
        </ul>
        <p>
          <a href={ui === "es" ? "/diary" : "/diary?c=es"}>{t.diary}</a>
        </p>
      </section>
    </>
  );
}

function Boss({ pack, ui, onPass }: { pack: Pack; ui: PUi; onPass: () => void }) {
  const t = T[ui];
  const lines = bossLines(pack);
  const [i, setI] = useState(-1);
  const [scores, setScores] = useState<number[]>([]);
  const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  const finished = i >= lines.length;
  useEffect(() => {
    if (finished && avg >= BOSS_PASS) onPass();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);
  return (
    <section className="card" id="boss">
      <h2>{t.boss}</h2>
      <p className="small">{t.bossNote}</p>
      {i < 0 ? (
        <button className="btn" onClick={() => (setI(0), setScores([]))}>
          {t.start}
        </button>
      ) : finished ? (
        <p>
          {t.score}: {avg}% · {avg >= BOSS_PASS ? t.passed : t.failed}{" "}
          <button className="linklike" onClick={() => (setI(0), setScores([]))}>
            {t.again}
          </button>
        </p>
      ) : (
        <>
          <p>
            {i + 1}/{lines.length}: <b lang="es">{lines[i]}</b>
          </p>
          <SayCheck key={i} target={lines[i]!} lang="es" ui={ui} rec={recFor(pack)} onScore={(n) => (setScores((s) => [...s, n]), setI(i + 1))} />
          <button className="linklike small" onClick={() => (setScores((s) => [...s, 0]), setI(i + 1))}>
            {ui === "es" ? "Saltar" : "Skip"}
          </button>
        </>
      )}
    </section>
  );
}
