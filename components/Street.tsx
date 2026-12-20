"use client";
/**
 * The street (19 Dec): one illustrated street to walk along, three drawn characters to talk to. Tap a place (or use
 * ← → and Enter) to walk there and start the conversation, which runs on the call engine. Each finished conversation
 * stamps your passport. Single-player: no chat, no other people, nothing bought, nothing recorded. Our own drawings.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import CallFinale from "./CallFinale";
import { loadCall, type CallLen } from "@/lib/call";
import type { Place } from "@/content/street";
import type { RoleTurn } from "@/content/roleplays-types";

const T = {
  en: { passport: "Your passport", done: (n: number) => `🎉 Street complete! All ${n} stamps.`, hint: "Tap a place to walk there and talk. Keyboard: ← → to walk, Enter to talk.", talk: (who: string) => `Talk to ${who}`, back: "← Back to the street", close: "Close", safe: "Just you and the characters: no chat, no other players, nothing to buy.", you: "You", walkTo: (n: string) => `Walk to ${n} →`, start: "Start here:", nearTalk: (who: string) => `🗣️ Talk to ${who}`, all: "Every stop done. Come back any time for another go." },
  es: { passport: "Tu pasaporte", done: (n: number) => `🎉 ¡Calle completa! Los ${n} sellos.`, hint: "Toca un sitio para ir y hablar. Teclado: ← → para andar, Enter para hablar.", talk: (who: string) => `Habla con ${who}`, back: "← Volver a la calle", close: "Cerrar", safe: "Solo tú y los personajes: sin chat, sin otros jugadores, sin compras.", you: "Tú", walkTo: (n: string) => `Ir a ${n} →`, start: "Empieza aquí:", nearTalk: (who: string) => `🗣️ Habla con ${who}`, all: "Ya están todas las paradas. Vuelve cuando quieras a repetir." },
};

/** The street is long now (20 Dec: twelve stops): it scrolls, and the view follows you as you walk. */
const W = 4720;
const H = 520;
const INK = "#2a1a12";

export default function Street({ c, name, places, plans }: { c: "es" | "en"; name: string; places: Place[]; plans: Record<string, Record<CallLen, RoleTurn[]>> }) {
  const ui = c === "es" ? "en" : "es";
  const t = T[ui];
  const [x, setX] = useState(120);
  const [walking, setWalking] = useState(false);
  const [dur, setDur] = useState(1000);
  const [open, setOpen] = useState<Place | null>(null);
  const [stamps, setStamps] = useState<Record<string, boolean>>({});
  const box = useRef<HTMLDivElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const readStamps = useCallback(() => setStamps(Object.fromEntries(places.map((p) => [p.id, !!loadCall(p.play.id)]))), [places]);
  useEffect(readStamps, [readStamps]);

  const walkTo = useCallback((to: number, then?: () => void) => {
    if (timer.current) clearTimeout(timer.current);
    const ms = Math.min(1600, Math.max(300, Math.abs(to - x) * 2));
    setDur(ms);
    setWalking(true);
    setX(to);
    timer.current = setTimeout(() => {
      setWalking(false);
      then?.();
    }, ms);
    // Keep the walker in view on narrow screens.
    const el = box.current;
    if (el) el.scrollTo({ left: (to / W) * el.scrollWidth - el.clientWidth / 2, behavior: "smooth" });
  }, [x]);
  const near = places.find((p) => Math.abs(p.x - x) < 120) ?? null;
  const goTalk = (p: Place) => walkTo(p.x - 70, () => setOpen(p));

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (open) return;
      if (e.key === "ArrowRight") walkTo(Math.min(W - 80, x + 90));
      if (e.key === "ArrowLeft") walkTo(Math.max(60, x - 90));
      if ((e.key === "Enter" || e.key === " ") && near) (e.preventDefault(), setOpen(near));
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [x, near, open, walkTo]);

  const all = places.every((p) => stamps[p.id]);

  return (
    <div className="street" lang={ui}>
      <div className="street-passport" aria-label={t.passport}>
        <b>🛂 {t.passport}</b>
        {places.map((p) => (
          <button key={p.id} className={`st-stamp ${stamps[p.id] ? "on" : ""} ${near?.id === p.id ? "here" : ""}`} title={t.talk(p.who)} onClick={() => goTalk(p)}>
            {p.play.icon} {p.name} {stamps[p.id] ? "✓" : ""}
          </button>
        ))}
        {all && <span className="street-done">{t.done(places.length)}</span>}
      </div>
      <p className="note">{t.hint}</p>
      <div className="street-box" ref={box}>
        <svg viewBox={`0 0 ${W} ${H}`} className="street-svg" role="img" aria-label={name}>
          <defs>
            <linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={c === "es" ? "#7cc4f0" : "#9fb4c8"} />
              <stop offset="1" stopColor={c === "es" ? "#fde7c2" : "#dfe6ec"} />
            </linearGradient>
          </defs>
          <rect width={W} height={H} fill="url(#st-sky)" />
          {/* Far rooftops */}
          <path d={`M0 250 ${Array.from({ length: Math.ceil(W / 100) + 1 }, (_, i) => `L${i * 100} ${200 + ((i * 37) % 60)} L${i * 100 + 100} ${200 + ((i * 37) % 60)}`).join(" ")} L${W} 250 Z`} fill={c === "es" ? "#e9c9a3" : "#b9c3cc"} opacity=".7" />
          {c === "es" && <circle cx="1480" cy="80" r="44" fill="#ffd166" opacity=".9" />}
          {c === "en" && (
            <g fill="#fff" opacity=".8">
              <ellipse cx="300" cy="80" rx="80" ry="22" />
              <ellipse cx="1200" cy="60" rx="110" ry="26" />
            </g>
          )}
          {/* Café */}
          <g>
            <rect x="200" y="150" width="270" height="250" fill={c === "es" ? "#f4a261" : "#6d597a"} stroke={INK} strokeWidth="4" />
            <rect x="215" y="170" width="240" height="40" rx="6" fill="#fff" stroke={INK} strokeWidth="3" />
            <text x="335" y="198" textAnchor="middle" fontSize="24" fontWeight="800" fill={INK}>{places[0]!.name}</text>
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} d={`M${200 + i * 34} 220 h34 l-6 34 h-22 z`} fill={i % 2 ? "#fff" : "#e63946"} stroke={INK} strokeWidth="2" />
            ))}
            <rect x="225" y="275" width="100" height="80" fill="#bde0fe" stroke={INK} strokeWidth="3" />
            <rect x="355" y="275" width="70" height="125" fill="#7f5539" stroke={INK} strokeWidth="3" />
            <rect x="240" y="372" width="70" height="8" fill={INK} />
            <path d="M250 380 v20 M300 380 v20" stroke={INK} strokeWidth="4" />
          </g>
          {/* Station */}
          <g>
            <rect x="620" y="130" width="360" height="270" fill={c === "es" ? "#e9d8a6" : "#a5a58d"} stroke={INK} strokeWidth="4" />
            <path d="M700 400 v-120 a100 100 0 0 1 200 0 v120 z" fill="#3d405b" stroke={INK} strokeWidth="4" />
            <circle cx="800" cy="185" r="34" fill="#fff" stroke={INK} strokeWidth="4" />
            {/* Quarter past ten: the train in the conversation. */}
            <path d="M800 185 l-13 -8 M800 185 h24" stroke={INK} strokeWidth="4" strokeLinecap="round" />
            <rect x="660" y="140" width="80" height="26" rx="4" fill="#fff" stroke={INK} strokeWidth="2" />
            <text x="700" y="159" textAnchor="middle" fontSize="16" fontWeight="800" fill={INK}>{places[1]!.name}</text>
            <rect x="860" y="290" width="70" height="40" rx="6" fill="#ffd166" stroke={INK} strokeWidth="3" />
            <text x="895" y="316" textAnchor="middle" fontSize="16" fontWeight="800" fill={INK}>🎫</text>
          </g>
          {/* Corner: a pharmacy, a lamp post, a bench */}
          <g>
            <rect x="1380" y="170" width="200" height="230" fill={c === "es" ? "#90be6d" : "#83c5be"} stroke={INK} strokeWidth="4" />
            <rect x="1445" y="190" width="70" height="70" rx="10" fill="#fff" stroke={INK} strokeWidth="3" />
            <path d="M1480 202 v46 M1457 225 h46" stroke="#2a9d8f" strokeWidth="14" />
            <text x="1480" y="290" textAnchor="middle" fontSize="20" fontWeight="800" fill={INK}>{c === "es" ? "Farmacia" : "Chemist"}</text>
            <path d="M1180 400 v-190 q0 -20 24 -20 h16" fill="none" stroke={INK} strokeWidth="8" />
            <rect x="1214" y="180" width="26" height="22" rx="4" fill="#ffd166" stroke={INK} strokeWidth="3" />
            <rect x="1290" y="365" width="70" height="10" fill="#7f5539" stroke={INK} strokeWidth="2" />
            <path d="M1298 375 v25 M1352 375 v25" stroke={INK} strokeWidth="4" />
          </g>
          {/* The shops further along (20 Dec): one drawn front per stop, each with its sign and a picture in the window. */}
          {places.slice(4).map((p) => (
            <Shop key={p.id} cx={p.x - 40} name={p.name} icon={p.play.icon} color={SHOP[p.id] ?? "#cdb4db"} />
          ))}
          {/* Pavement and road */}
          <rect y="400" width={W} height="60" fill="#d6ccc2" stroke={INK} strokeWidth="3" />
          <rect y="460" width={W} height="60" fill="#495057" />
          {Array.from({ length: Math.ceil(W / 100) }, (_, i) => (
            <rect key={i} x={i * 100 + 20} y="487" width="50" height="6" fill="#f8f9fa" />
          ))}
          {/* The characters */}
          {places.map((p, i) => (
            <g key={p.id} className="npc" onClick={() => goTalk(p)} role="button" aria-label={t.talk(p.who)} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && goTalk(p)}>
              <Person cx={p.x} skin={SKIN[i % SKIN.length]!} top={TOP[i % TOP.length]!} hair={HAIR[i % HAIR.length]!} />
              {/* The bounce lives on an inner group (20 Dec): a CSS animation on the translated group replaced its
                  translate, so every bubble sat in the top-left corner. */}
              <g transform={`translate(${p.x + 18} 236)`}>
                <g className={`bubble ${stamps[p.id] ? "done" : ""}`}>
                  <circle r="22" fill="#fff" stroke={INK} strokeWidth="3" />
                  <text y="9" textAnchor="middle" fontSize="26" fontWeight="900" fill={stamps[p.id] ? "#2a9d8f" : "#e63946"}>
                    {stamps[p.id] ? "✓" : "!"}
                  </text>
                </g>
              </g>
            </g>
          ))}
          {/* You */}
          <g className={`walker ${walking ? "walking" : ""}`} style={{ transform: `translateX(${x}px)`, transitionDuration: `${dur}ms` }}>
            <g className="walker-bob">
              <Person cx={0} skin="#e0ac69" top="#ffd166" hair="#5a3825" you />
              <g transform="translate(0 232)">
                <rect x="-26" y="-14" width="52" height="24" rx="12" fill="#7c3aed" stroke={INK} strokeWidth="2" />
                <text y="4" textAnchor="middle" fontSize="15" fontWeight="900" fill="#fff">
                  {t.you}
                </text>
              </g>
            </g>
          </g>
        </svg>
      </div>
      {/* What to do next, right under the street (20 Dec): talk if someone's close, otherwise where to go. */}
      <div className="street-next" aria-live="polite">
        {near && !open ? (
          <button className="btn" onClick={() => setOpen(near)}>
            {t.nearTalk(near.who)} <small>· Enter</small>
          </button>
        ) : all ? (
          <p>{t.all}</p>
        ) : (
          (() => {
            const nx = places.find((p) => !stamps[p.id])!;
            return (
              <>
                <span>{t.start}</span>
                <button className="btn" onClick={() => goTalk(nx)}>
                  {nx.play.icon} {t.walkTo(nx.name)}
                </button>
              </>
            );
          })()
        )}
      </div>
      <p className="note street-safe">{t.safe}</p>
      {open && (
        <div className="street-talk" role="dialog" aria-modal="true" aria-label={t.talk(open.who)}>
          <div className="street-talk-in">
            <button className="btn ghost small street-x" onClick={() => (setOpen(null), readStamps())} aria-label={t.close}>
              ✕
            </button>
            <h2>
              {open.play.icon} {open.play.title}
            </h2>
            <p className="note">{open.play.goal}</p>
            <CallFinale play={open.play} backHref="/calle" plans={plans[open.play.id]!} embedded={{ back: t.back, onBack: () => (setOpen(null), readStamps()) }} />
          </div>
        </div>
      )}
    </div>
  );
}

// Twelve people, all different (the first three as before).
const SKIN = ["#c68a5c", "#f1c9a5", "#8d5a3b", "#e0ac69", "#ffdbac", "#a1665e", "#f1c27d", "#6b4226", "#d4a373", "#c58c85", "#8d5524", "#ead7c3"];
const TOP = ["#2a9d8f", "#e76f51", "#457b9d", "#2a9d8f", "#9b5de5", "#f15bb5", "#00bbf9", "#fb8500", "#06d6a0", "#ef476f", "#118ab2", "#8338ec"];
const HAIR = ["#2b1b12", "#e3b860", "#120c09", "#6b4423", "#c0c0c0", "#1b1b1b", "#a0522d", "#3b2414", "#d4a017", "#2b1b12", "#7b3f00", "#4a4a4a"];
const SHOP: Record<string, string> = { bakery: "#e9c46a", hotel: "#a8dadc", clothes: "#f4acb7", bank: "#adb5bd", hairdresser: "#cdb4db", icecream: "#ffc8dd", tourist: "#90be6d", clinic: "#bde0fe" };

/** A shop front centred on cx: sign, window with a picture, door. */
function Shop({ cx, name, icon, color }: { cx: number; name: string; icon: string; color: string }) {
  const x = cx - 150;
  return (
    <g>
      <rect x={x} y="160" width="300" height="240" fill={color} stroke={INK} strokeWidth="4" />
      <rect x={x + 18} y="176" width="264" height="42" rx="6" fill="#fff" stroke={INK} strokeWidth="3" />
      <text x={cx} y="205" textAnchor="middle" fontSize={name.length > 13 ? 20 : 24} fontWeight="800" fill={INK}>
        {name}
      </text>
      <rect x={x + 24} y="240" width="130" height="100" rx="6" fill="#e0fbfc" stroke={INK} strokeWidth="3" />
      <text x={x + 89} y="306" textAnchor="middle" fontSize="48">
        {icon}
      </text>
      <rect x={x + 190} y="250" width="80" height="150" fill="#7f5539" stroke={INK} strokeWidth="3" />
      <circle cx={x + 256} cy="330" r="5" fill="#ffd166" stroke={INK} strokeWidth="2" />
    </g>
  );
}

/** A drawn person standing on the pavement at cx (feet at y 400). */
function Person({ cx, skin, top, hair, you }: { cx: number; skin: string; top: string; hair: string; you?: boolean }) {
  return (
    <g transform={`translate(${cx} 0)`}>
      <ellipse cx="0" cy="402" rx="26" ry="6" fill="#0003" />
      <path d="M-12 360 v38 M12 360 v38" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <path d="M-26 362 q0 -64 26 -64 q26 0 26 64 z" fill={top} stroke={INK} strokeWidth="3" />
      {you && <rect x="-34" y="312" width="16" height="36" rx="5" fill="#e63946" stroke={INK} strokeWidth="2.5" />}
      <circle cx="0" cy="282" r="22" fill={skin} stroke={INK} strokeWidth="3" />
      <path d="M-22 278 q2 -26 22 -26 q20 0 22 26 q-10 -12 -22 -12 q-12 0 -22 12 z" fill={hair} stroke={INK} strokeWidth="2.5" />
      <circle cx="-7" cy="284" r="2.6" fill={INK} />
      <circle cx="7" cy="284" r="2.6" fill={INK} />
      <path d="M-6 293 q6 5 12 0" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}
