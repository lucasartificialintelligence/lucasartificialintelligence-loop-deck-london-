"use client";
/**
 * Mi progreso: the London readiness radar (from the learner's own attempts), the time capsule (Day 1 against today:
 * the same phrase recorded on the first day and later, played back to back), and a backup file to move all of it to a
 * new phone. Recordings stay on this phone (IndexedDB) and are never uploaded.
 */
import CanDoPanel from "@/components/CanDoPanel";
import { useEffect, useRef, useState } from "react";
import { capsuleKeys, firstAndLast, getCapsule, loadAttempts, loadSettings, putCapsule, type Capsule, type CapsuleKey } from "@/lib/store";
import { speak } from "@/lib/audio";
import CoachFace from "@/components/CoachFace";
import { canRecognise, listen, releaseMic } from "@/lib/listen";
import { readiness, type Readiness } from "@/lib/placement";
import { isBackup, mergeLocal, type BackupFile } from "@/lib/backup";
import { makeClip } from "@/lib/clip";
import { hashPin, isSealed, pinMatches, seal, unseal } from "@/lib/crypto";
import { newDeviceId, wipeEverything } from "@/lib/store";
import { envelopeOf, scoreAttempt } from "@/lib/score";
import type { PromptSegment } from "@/lib/types";

const PHRASE: PromptSegment = {
  id: "capsule",
  kind: "prompt",
  es: "Hola, quiero hablar inglés como un londinense. Voy a tomar un café.",
  answers: [{ text: "Hi I want to speak English like a Londoner I'm going to get a coffee" }, { text: "Hi I wanna speak English like a Londoner I'm gonna get a coffee", street: true }],
  tags: ["wanna", "gonna", "stress"],
};

export default function CapsulePage() {
  const [day1, setDay1] = useState<Capsule | null>(null);
  const [latest, setLatest] = useState<Capsule | null>(null);
  const [busy, setBusy] = useState(false);
  const ctrl = useRef<AbortController | null>(null);
  const [radar, setRadar] = useState<Readiness | null>(null);
  const [recognises, setRecognises] = useState(true);
  const [note, setNote] = useState("");
  const [clipping, setClipping] = useState(false);
  const [pass, setPass] = useState("");
  // The optional lock on this page (a shared family phone): the PIN is kept only as a salted hash.
  const LOCK = "loopdeck.lock";
  const [locked, setLocked] = useState(false);
  const [pinTry, setPinTry] = useState("");
  const [newPin, setNewPin] = useState("");
  useEffect(() => {
    try {
      setLocked(!!localStorage.getItem(LOCK));
    } catch {
      /* private mode */
    }
  }, []);
  const [pairs, setPairs] = useState<{ id: string; first: Capsule; last: Capsule }[]>([]);
  const [playing, setPlaying] = useState<string | null>(null);
  useEffect(() => {
    void firstAndLast().then(setPairs).catch(() => {});
  }, []);
  // Lesson 1 takes are kept only if the learner turns it on (18 Dec): no recordings by default.
  const [keep, setKeep] = useState(false);
  useEffect(() => {
    try {
      setKeep(localStorage.getItem("loopdeck.capsule.keep") === "1");
    } catch {
      /* private mode */
    }
  }, []);
  const pickKeep = (v: boolean) => {
    setKeep(v);
    try {
      localStorage.setItem("loopdeck.capsule.keep", v ? "1" : "0");
    } catch {
      /* private mode */
    }
  };
  /** The coach plays your first take, a beat, today's, then says what changed. */
  const compare = async (p: { id: string; first: Capsule; last: Capsule }) => {
    setPlaying(p.id);
    const ctl = new AbortController();
    const playBlob = (b: Blob) => new Promise<void>((res) => {
      const a = new Audio(URL.createObjectURL(b));
      a.onended = () => res();
      a.onerror = () => res();
      void a.play().catch(() => res());
    });
    const st = loadSettings();
    const say = (t: string) => speak(t, { lang: "es", voice: "guide", flavour: st.flavour, rate: 1, signal: ctl.signal }).catch(() => {});
    try {
      await say("Tu primer día:");
      await playBlob(p.first.blob);
      await new Promise((r) => setTimeout(r, 600));
      await say("Y hoy:");
      await playBlob(p.last.blob);
      const a = p.first.scores?.overall;
      const b = p.last.scores?.overall;
      const fa = p.first.scores?.flow;
      const fb = p.last.scores?.flow;
      await say(a !== undefined && b !== undefined ? (b > a ? `¿Lo oyes? Has subido ${b - a} puntos${fa !== undefined && fb !== undefined && fb > fa ? `, y tu fluidez ${fb - fa}` : ""}. Suenas mucho más a Londres.` : b === a ? "Lo mantienes. La próxima vez, más rápido y más unido." : "Hoy te ha costado un poco más. Es normal: repítela en la lección uno y vuelve.") : "Escucha la diferencia.");
    } finally {
      setPlaying(null);
    }
  };
  /** Day 1 then today, in one vertical video to share: the before-and-after flex. */
  const shareBeforeAfter = async () => {
    if (!day1 || !latest) return;
    setClipping(true);
    try {
      await makeClip({
        parts: [
          { label: "Día 1", src: day1.blob, color: "#a9a3d6", big: day1.scores ? `${day1.scores.overall}%` : "Día 1" },
          { label: `Día ${days}`, src: latest.blob, color: "#fbbf24", big: latest.scores ? `${latest.scores.overall}%` : `Día ${days}` },
        ],
        quote: "Hi, I wanna speak English like a Londoner. I'm gonna get a coffee.",
        big: "",
        file: "loop-deck-antes-y-ahora",
        text: `Mi inglés de Londres: día 1 vs día ${days} · Loop Deck`,
      });
    } finally {
      setClipping(false);
    }
  };
  const refresh = () => {
    void getCapsule("day1").then(setDay1);
    void getCapsule("latest").then(setLatest);
    setRadar(readiness(loadAttempts()));
  };
  useEffect(() => {
    refresh();
    setRecognises(canRecognise());
  }, []);

  /** Everything this app keeps on the phone, in one file. */
  const exportFile = async () => {
    const local: Record<string, unknown> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)!;
      if (!k.startsWith("loopdeck.")) continue;
      try {
        local[k] = JSON.parse(localStorage.getItem(k) || "null");
      } catch {
        /* not ours */
      }
    }
    const asData = (b: Blob) => new Promise<string>((res) => {
      const r = new FileReader();
      r.onload = () => res(String(r.result));
      r.readAsDataURL(b);
    });
    const capsules: BackupFile["capsules"] = {};
    for (const k of await capsuleKeys()) {
      const c = await getCapsule(k);
      if (c) capsules[k] = { at: c.at, scores: c.scores, target: c.target, data: await asData(c.blob) };
    }
    const file: BackupFile = { app: "loopdeck-london", v: 1, at: new Date().toISOString(), local, capsules };
    // With a passphrase, the whole file (recordings included) is encrypted on the phone before it's saved.
    const body = pass ? JSON.stringify(await seal(JSON.stringify(file), pass)) : JSON.stringify(file);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([body], { type: "application/json" }));
    a.download = `loopdeck-progreso-${file.at.slice(0, 10)}.loopdeck`;
    a.click();
    setNote("Copia descargada. Ábrela en el móvil nuevo, en esta misma página.");
  };

  /** Bring a backup in: scores and recall merged with what's here; recordings only where this phone has none. */
  const importFile = async (f: File) => {
    try {
      let b: unknown = JSON.parse(await f.text());
      if (isSealed(b)) {
        const open = await unseal(b, pass);
        if (open === null) return setNote("Esta copia tiene contraseña: escríbela arriba y vuelve a abrirla.");
        b = JSON.parse(open);
      }
      if (!isBackup(b)) return setNote("Ese archivo no es una copia de Loop Deck.");
      const mine: Record<string, unknown> = {};
      for (const k of Object.keys(b.local)) {
        const v = localStorage.getItem(k);
        if (v !== null) mine[k] = JSON.parse(v);
      }
      for (const [k, v] of Object.entries(mergeLocal(mine, b.local))) if (k.startsWith("loopdeck.")) localStorage.setItem(k, JSON.stringify(v));
      // A first take keeps the earlier one; a latest take keeps the newer one.
      for (const [key, c] of Object.entries(b.capsules)) {
        if (!/^(day1|latest|first:[\w.-]+|last:[\w.-]+)$/.test(key)) continue;
        const k = key as CapsuleKey;
        const here = await getCapsule(k);
        const earliest = k === "day1" || k.startsWith("first:");
        if (here && (earliest ? here.at <= c.at : here.at >= c.at)) continue;
        await putCapsule(k, { at: c.at, scores: c.scores as Capsule["scores"], target: c.target, blob: await (await fetch(c.data)).blob() });
      }
      setNote("Progreso recuperado.");
      refresh();
    } catch {
      setNote("No se pudo leer el archivo.");
    }
  };

  const take = async () => {
    setBusy(true);
    ctrl.current = new AbortController();
    try {
      const h = await listen({ ms: 12_000, signal: ctrl.current.signal, keepAudio: true });
      if (!h.blob) return;
      const env = envelopeOf(h.samples, h.rate);
      const scores = h.recognised && h.text ? scoreAttempt({ lessonId: "capsule", prompt: PHRASE, heard: h.text, ms: env.voicedMs || h.ms, pauses: env.pauses, rhythm: null }).scores : undefined;
      const c: Capsule = { at: new Date().toISOString(), blob: h.blob, scores };
      if (!day1) {
        await putCapsule("day1", c);
        setDay1(c);
      } else {
        await putCapsule("latest", c);
        setLatest(c);
      }
    } finally {
      releaseMic();
      setBusy(false);
    }
  };
  const days = day1 && latest ? Math.max(0, Math.round((new Date(latest.at).getTime() - new Date(day1.at).getTime()) / 86_400_000)) : 0;
  const row = (label: string, c: Capsule | null) =>
    c ? (
      <div className="seg">
        <div>
          <strong>{label}</strong> <small>{new Date(c.at).toLocaleDateString("es")}</small>
          {c.scores && (
            <div className="note">
              Londres {c.scores.accuracy}% · Fluidez {c.scores.flow}% · Total {c.scores.overall}%
            </div>
          )}
        </div>
        <button className="btn ghost" onClick={() => void new Audio(URL.createObjectURL(c.blob)).play()}>
          ▶
        </button>
      </div>
    ) : null;
  if (locked)
    return (
      <section className="card">
        <h1>Mi progreso</h1>
        <p className="note">Esta página tiene un PIN para que nadie más escuche tus grabaciones.</p>
        <input type="password" inputMode="numeric" value={pinTry} onChange={(e) => setPinTry(e.target.value)} placeholder="PIN" />
        <div className="row">
          <button className="btn" onClick={async () => setLocked(!(await pinMatches(pinTry, localStorage.getItem(LOCK) || "")))}>
            Abrir
          </button>
        </div>
      </section>
    );
  return (
    <>
      <h1>Mi progreso</h1>
      {/* 26 Dec (#33): what you can do comes before the counts */}
      <CanDoPanel course="en" />
      <section className="card">
        <h3>Mis resultados</h3>
        <p className="note">Dónde estás, cuánto te falta para aprobar cada módulo y tu objetivo, en diapositivas o en voz alta.</p>
        <div className="row">
          <a className="btn" href="/results">
            Ver y escuchar mis resultados
          </a>
          <a className="btn ghost" href="/test/week">
            Prueba de la semana
          </a>
          <a className="btn ghost" href="/test/month">
            Prueba del mes
          </a>
          <a className="btn ghost" href="/tap">
            Modo tocar
          </a>
        </div>
      </section>
      <section className="card">
        <h3>¿Listo para Londres?</h3>
        <div className="radar">
          {(
            [
              ["Entender la calle", radar?.comprehension, "Haz «¿Qué acaba de decir?» en Práctica."],
              ["Ritmo y fluidez", radar?.rhythmFlow, "Sigue con las lecciones y los ritmos."],
              ["Control de hábitos del español", radar?.habits, "Haz «Trampas del español» en Práctica."],
              ["Reaccionar en la calle", radar?.recovery, "Haz una simulación (módulos 4 y 8)."],
            ] as const
          ).map(([label, v, how]) => (
            <div key={label}>
              <strong>{v === null || v === undefined ? "—" : `${v}%`}</strong>
              {label}
              {(v === null || v === undefined) && <small className="note"> · {how}</small>}
            </div>
          ))}
        </div>
        <p className="note">Calculado en tu móvil con tus propias respuestas (cada número necesita al menos tres).</p>
      </section>
      <p className="note">Graba esta frase hoy y vuelve en 14 o 30 días. Escucharás tu voz de antes y de ahora, una detrás de otra. Las grabaciones se quedan en tu móvil.</p>
      <section className="card">
        <p>
          <strong>{PHRASE.es}</strong>
        </p>
        <p className="note">En inglés, a tu manera: “Hi, I wanna speak English like a Londoner. I'm gonna get a coffee.”</p>
        <div className="row">
          <button className="btn" disabled={busy} onClick={() => void take()}>
            {busy ? "🎙️ Grabando…" : day1 ? "Grabar hoy" : "Grabar mi día 1"}
          </button>
        </div>
        {!recognises && <p className="note">Este navegador no reconoce la voz: se guarda la grabación, sin nota.</p>}
      </section>
      {(day1 || latest) && (
        <section className="card">
          {row("Día 1", day1)}
          {row(`Hoy (día ${days})`, latest)}
          {day1?.scores && latest?.scores && (
            <p className="flag">
              Total: {day1.scores.overall}% → {latest.scores.overall}% ({latest.scores.overall - day1.scores.overall >= 0 ? "+" : ""}
              {latest.scores.overall - day1.scores.overall})
            </p>
          )}
          {day1 && latest && (
            <div className="row">
              <button className="btn" disabled={clipping} onClick={() => void shareBeforeAfter()}>
                {clipping ? "Creando vídeo…" : "Compartir antes y ahora"}
              </button>
            </div>
          )}
        </section>
      )}
      <section className="card">
        <h3>Tu primer día vs hoy</h3>
        <label className="row" style={{ alignItems: "center", gap: 8 }}>
          <input type="checkbox" checked={keep} onChange={(e) => pickKeep(e.target.checked)} />
          <span>Guardar en este móvil mi primera y mi última toma de cada frase de la lección 1, para comparar.</span>
        </label>
        <p className="note">Desactivado por defecto. Las grabaciones se quedan en este móvil y nunca se suben. Las borras con «Borrar todos mis datos».</p>
      </section>
      {pairs.length > 0 && (
        <section className="card">
          <h3>Tus frases de la lección 1</h3>
          <p className="note">Las frases de la lección 1: tu primera vez y la última. El coach te las pone una detrás de otra.</p>
          {playing && <CoachFace listening={false} shape={null} size={110} />}
          {pairs.map((p) => (
            <div key={p.id} className="seg">
              <div>
                <strong>{p.last.target || p.id}</strong>
                <small className="note">
                  {" "}
                  {p.first.scores ? `${p.first.scores.overall}%` : "—"} → {p.last.scores ? `${p.last.scores.overall}%` : "—"}
                </small>
              </div>
              <div className="row" style={{ marginTop: 0 }}>
                <button className="btn ghost" disabled={!!playing} onClick={() => void compare(p)}>
                  ▶ Antes y ahora
                </button>
                <button
                  className="btn ghost"
                  disabled={!!playing}
                  onClick={() =>
                    void makeClip({
                      parts: [
                        { label: "Primer día", src: p.first.blob, color: "#a9a3d6", big: p.first.scores ? `${p.first.scores.overall}%` : "Antes" },
                        { label: "Hoy", src: p.last.blob, color: "#fbbf24", big: p.last.scores ? `${p.last.scores.overall}%` : "Hoy" },
                      ],
                      quote: p.last.target || "",
                      big: "",
                      file: "loop-deck-antes-y-ahora",
                      text: "Mi inglés de Londres: primer día vs hoy · Loop Deck",
                    })
                  }
                >
                  Compartir
                </button>
              </div>
            </div>
          ))}
        </section>
      )}
      <section className="card">
        <h3>Cambiar de móvil</h3>
        <p className="note">Sin cuenta ni contraseña: descarga una copia con tus notas, tu repaso y tu grabación del día 1, y ábrela en el móvil nuevo.</p>
        <label className="row">
          Contraseña (opcional)
          <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="Para cifrar la copia" />
        </label>
        <div className="row">
          <button className="btn ghost" onClick={() => void exportFile()}>
            Descargar copia
          </button>
          <label className="btn ghost">
            Abrir copia
            <input type="file" accept=".loopdeck,application/json" hidden onChange={(e) => e.target.files?.[0] && void importFile(e.target.files[0])} />
          </label>
        </div>
        {note && <p className="flag">{note}</p>}
      </section>
      <section className="card">
        <h3>Privacidad</h3>
        <p className="note">Loop Deck no guarda grabaciones de tu voz (las de esta cápsula se quedan en tu móvil). No hay cuentas ni rastreadores. <a href="/privacidad">Más detalles</a></p>
        <label className="row">
          PIN para esta página
          <input type="password" inputMode="numeric" value={newPin} onChange={(e) => setNewPin(e.target.value)} placeholder="4 o más cifras" />
        </label>
        <div className="row">
          <button
            className="btn ghost"
            disabled={newPin.length < 4}
            onClick={async () => {
              localStorage.setItem(LOCK, await hashPin(newPin));
              setNewPin("");
              setNote("PIN puesto: la próxima vez que abras esta página te lo pedirá.");
            }}
          >
            Poner PIN
          </button>
          <button className="btn ghost" onClick={() => (localStorage.removeItem(LOCK), setNote("PIN quitado."))}>
            Quitar PIN
          </button>
          <button className="btn ghost" onClick={() => (newDeviceId(), setNote("Número al azar cambiado: tus notas compartidas empiezan de cero."))}>
            Cambiar mi número al azar
          </button>
          <button
            className="btn ghost"
            onClick={async () => {
              if (!window.confirm("¿Borrar todo lo que Loop Deck guarda en este móvil? Notas, repaso, grabaciones y lecciones sin conexión. No se puede deshacer.")) return;
              await wipeEverything();
              window.location.href = "/";
            }}
          >
            Borrar todos mis datos
          </button>
        </div>
      </section>
    </>
  );
}
