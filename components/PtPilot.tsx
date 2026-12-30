"use client";
/**
 * Pilot: London English for Portuguese speakers (30 Dec, #28), in Brazilian Portuguese. Three short spoken lessons on
 * the same engine: hear it, say it, the phone's estimate. A pilot to test before a full course; native review needed.
 */
import { useEffect, useRef, useState } from "react";
import { speak } from "@/lib/audio";
import { canRecognise, listen } from "@/lib/listen";
import { recLang } from "@/lib/say-check";
import { checkLine } from "@/components/MakePlay";

export const PT_LESSONS: { title: string; lines: [en: string, pt: string][] }[] = [
  {
    title: "Lição 1 · Cumprimentos",
    lines: [
      ["Hi, how are you?", "Oi, tudo bem?"],
      ["I'm fine, thanks. And you?", "Tudo bem, obrigado. E você?"],
      ["My name's Ana.", "Meu nome é Ana."],
      ["Nice to meet you.", "Prazer em conhecer."],
      ["Where are you from?", "De onde você é?"],
      ["I'm from Brazil.", "Sou do Brasil."],
    ],
  },
  {
    title: "Lição 2 · No café",
    lines: [
      ["Could I have a coffee, please?", "Pode me dar um café, por favor?"],
      ["To take away, please.", "Para viagem, por favor."],
      ["How much is it?", "Quanto é?"],
      ["Can I pay by card?", "Posso pagar com cartão?"],
      ["Sorry, could you say that again?", "Desculpe, pode repetir?"],
      ["Thanks, have a nice day.", "Obrigado, tenha um bom dia."],
    ],
  },
  {
    title: "Lição 3 · Pela cidade",
    lines: [
      ["Excuse me, where's the station?", "Com licença, onde fica a estação?"],
      ["Is it far?", "É longe?"],
      ["Go straight on.", "Siga em frente."],
      ["Turn left.", "Vire à esquerda."],
      ["Which bus goes to the centre?", "Qual ônibus vai para o centro?"],
      ["Thanks a lot.", "Muito obrigado."],
    ],
  },
];

export type LineUI = { hear: string; slow: string; speak: string; listening: string; estimate: string };
const PT_UI: LineUI = { hear: "🔊 Ouça em inglês", slow: "🐢 Devagar", speak: "🎙️ Fale e receba uma estimativa", listening: "Ouvindo…", estimate: "a estimativa do celular" };

export function Line({ en, pt, ui = PT_UI }: { en: string; pt: string; ui?: LineUI }) {
  const ctl = useRef<AbortController | null>(null);
  const [show, setShow] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [can, setCan] = useState(false);
  useEffect(() => setCan(canRecognise()), []);
  const say = (rate = 0.9) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    void speak(en, { lang: "en", voice: "a", sex: "f", flavour: "spain", rate, signal: c.signal }).catch(() => {});
  };
  const check = async () => {
    setBusy(true);
    try {
      const h = await listen({ ms: 6000, signal: new AbortController().signal, lang: recLang("en"), expect: en.split(" ").length });
      setScore(checkLine("en", en, [h.text, ...h.alts]).score);
    } catch {
      setScore(null);
    } finally {
      setBusy(false);
    }
  };
  return (
    <li className="card pt-line">
      <p>
        <b>{pt}</b>
      </p>
      <p className="row">
        <button className="btn ghost small" onClick={() => (setShow(true), say())}>
          {ui.hear}
        </button>
        <button className="btn ghost small" onClick={() => say(0.65)}>
          {ui.slow}
        </button>
        {can && (
          <button className="btn small" onClick={() => void check()} disabled={busy}>
            {busy ? ui.listening : ui.speak}
          </button>
        )}
      </p>
      {show && <p lang="en">{en}</p>}
      {score !== null && (
        <p>
          <b>{score}%</b> <span className="muted small">· {ui.estimate}</span>
        </p>
      )}
    </li>
  );
}

export default function PtPilot() {
  return (
    <div className="pt">
      {PT_LESSONS.map((l) => (
        <section key={l.title} className="mk-topic">
          <h2>{l.title}</h2>
          <ul className="mine-list">
            {l.lines.map(([en, pt]) => (
              <Line key={en} en={en} pt={pt} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
