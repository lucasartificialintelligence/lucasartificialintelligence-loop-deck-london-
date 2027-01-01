"use client";
/**
 * Product pieces from the seventh set (1 Jan): the 7-day crash course before a trip (#27) and the shareable
 * "I can say this now" card (#28): an image of the phrase only, no voice and no name.
 */
import { useEffect, useRef, useState } from "react";
import { CRASH, crashDay } from "@/content/seventh";
import { phraseOfDay } from "@/components/More6";

type C = "en" | "es";
const KEY = "loopdeck.crashDate";

export function CrashCourse({ course }: { course: C }) {
  const en = course === "es";
  const [fly, setFly] = useState("");
  const [done, setDone] = useState<Record<string, boolean>>({});
  useEffect(() => {
    try {
      setFly(localStorage.getItem(KEY) || "");
      setDone(JSON.parse(localStorage.getItem(`${KEY}.done.${course}`) || "{}"));
    } catch {
      /* nothing kept */
    }
  }, [course]);
  const day = fly ? crashDay(fly) : null;
  const tick = (k: number, v: boolean) => {
    const d = { ...done, [k]: v };
    setDone(d);
    try {
      localStorage.setItem(`${KEY}.done.${course}`, JSON.stringify(d));
    } catch {
      /* not kept */
    }
  };
  return (
    <>
      <label>
        ✈️ {en ? "I fly on" : "Vuelo el"}{" "}
        <input
          type="date"
          value={fly}
          onChange={(e) => {
            setFly(e.target.value);
            try {
              localStorage.setItem(KEY, e.target.value);
            } catch {
              /* not kept */
            }
          }}
        />
      </label>
      {fly && day === null && <p className="card">{en ? "The crash course runs the 7 days before you fly: start it within a week of your date. Until then, your normal lessons are the best preparation." : "El curso exprés son los 7 días antes del vuelo: empiézalo a menos de una semana. Hasta entonces, tus lecciones normales son la mejor preparación."}</p>}
      <ol className="track">
        {CRASH[course].map((s, k) => (
          <li key={s.href} className={`card ${day === k + 1 ? "on" : ""}`}>
            <label>
              <input type="checkbox" checked={!!done[k]} onChange={(e) => tick(k, e.target.checked)} />{" "}
              <b>
                {en ? "Day" : "Día"} {k + 1}
                {day === k + 1 ? (en ? " · today" : " · hoy") : ""}
              </b>
            </label>{" "}
            <a href={s.href}>{s.title} →</a>
          </li>
        ))}
      </ol>
      <p className="note">{en ? "About 15 minutes a day. Day 7 is the day you fly: a review you can do at the airport." : "Unos 15 minutos al día. El día 7 es el del vuelo: un repaso que puedes hacer en el aeropuerto."}</p>
    </>
  );
}

/** Draws the card: the phrase, what it means, and the Loop Deck name. No voice, no name. */
export function drawCard(cv: HTMLCanvasElement, phrase: string, meaning: string) {
  const W = 1080;
  const H = 1080;
  cv.width = W;
  cv.height = H;
  const g = cv.getContext("2d");
  if (!g) return;
  const grad = g.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, "#2b1f6b");
  grad.addColorStop(1, "#5b47d6");
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  g.fillStyle = "#ffd84d";
  g.font = "bold 44px system-ui, sans-serif";
  g.fillText("I can say this now · ¡Ya sé decirlo!", 80, 150);
  g.fillStyle = "#fff";
  const wrap = (t: string, size: number, y0: number) => {
    g.font = `bold ${size}px system-ui, sans-serif`;
    const words = t.split(" ");
    let line = "";
    let y = y0;
    for (const w of words) {
      if (g.measureText(`${line} ${w}`).width > W - 160 && line) {
        g.fillText(line, 80, y);
        line = w;
        y += size * 1.25;
      } else line = line ? `${line} ${w}` : w;
    }
    g.fillText(line, 80, y);
    return y;
  };
  const y = wrap(phrase, 92, 420);
  g.fillStyle = "#d9d3ff";
  g.font = "48px system-ui, sans-serif";
  g.fillText(meaning.slice(0, 60), 80, y + 110);
  g.fillStyle = "#fff";
  g.font = "bold 40px system-ui, sans-serif";
  g.fillText("🔁 Loop Deck", 80, H - 90);
}

export function ShareCard({ course }: { course: C }) {
  const en = course === "es";
  const cv = useRef<HTMLCanvasElement>(null);
  const [phrase, setPhrase] = useState("");
  const [meaning, setMeaning] = useState("");
  useEffect(() => {
    const [p, m] = phraseOfDay(course);
    setPhrase(p);
    setMeaning(m);
  }, [course]);
  useEffect(() => {
    if (cv.current && phrase) drawCard(cv.current, phrase, meaning);
  }, [phrase, meaning]);
  const share = async () => {
    const c = cv.current;
    if (!c) return;
    const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/png"));
    if (!blob) return;
    const file = new File([blob], "loop-deck-phrase.png", { type: "image/png" });
    if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file] }).catch(() => {});
    else {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "loop-deck-phrase.png";
      a.click();
    }
  };
  return (
    <>
      <label>
        {en ? "The phrase" : "La frase"} <input lang={course} value={phrase} maxLength={80} onChange={(e) => setPhrase(e.target.value)} style={{ width: "100%" }} />
      </label>
      <label>
        {en ? "What it means" : "Lo que significa"} <input value={meaning} maxLength={60} onChange={(e) => setMeaning(e.target.value)} style={{ width: "100%" }} />
      </label>
      <canvas ref={cv} className="share-canvas" role="img" aria-label={`${phrase} · ${meaning}`} />
      <button className="btn" onClick={() => void share()}>
        📤 {en ? "Share or save the image" : "Compartir o guardar la imagen"}
      </button>
      <p className="note">{en ? "Just an image of the phrase: no voice, no name, no score." : "Solo una imagen de la frase: sin voz, sin nombre y sin nota."}</p>
    </>
  );
}
