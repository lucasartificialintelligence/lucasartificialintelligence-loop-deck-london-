"use client";
/** The podcast list (19 Dec): topic chips, level and length badges, what you've done on this device. */
import { useEffect, useState } from "react";
import { TOPIC_LABEL, episodes, loadProgress, mmss, type Progress } from "@/lib/podcasts";

const T = {
  en: { all: "All", play: "▶ Listen", listened: "✓ Listened", hot: "🔥 Hot seat", school: "School-safe episodes only (for class).", none: "No episodes here yet." },
  es: { all: "Todos", play: "▶ Escuchar", listened: "✓ Escuchado", hot: "🔥 Reto", school: "Solo episodios aptos para clase.", none: "Todavía no hay episodios aquí." },
};

export default function PodcastList({ c, school }: { c: "es" | "en"; school: boolean }) {
  const ui = c === "es" ? "en" : "es";
  const t = T[ui];
  const all = episodes(c, { school });
  const topics = [...new Set(all.map((e) => e.topic))];
  const [topic, setTopic] = useState("");
  const [prog, setProg] = useState<Progress>({});
  useEffect(() => setProg(loadProgress()), []);
  const shown = all.filter((e) => !topic || e.topic === topic);
  const q = (id: string) => `/podcasts/${id}${school ? "?school=1" : ""}`;
  return (
    <div lang={ui}>
      {school && <p className="note">🏫 {t.school}</p>}
      <div className="row pod-topics" role="tablist">
        {["", ...topics].map((x) => (
          <button key={x || "all"} role="tab" aria-selected={topic === x} className={`rp-chip small ${topic === x ? "on" : ""}`} onClick={() => setTopic(x)}>
            {x ? (TOPIC_LABEL[x]?.[ui] ?? x) : t.all}
          </button>
        ))}
      </div>
      {!shown.length && <p className="note">{t.none}</p>}
      <div className="pod-cards">
        {shown.map((e) => (
          <a key={e.episode_id} className="pod-card card" href={q(e.episode_id)}>
            <span className="pod-card-top">
              <span className="pod-badge">{e.level}</span>
              <span className="pod-badge">⏱ {mmss(e.duration_seconds)}</span>
              {e.audience === "school_safe" && <span className="pod-badge">🏫</span>}
            </span>
            <b lang={c}>{e.title}</b>
            <small>{TOPIC_LABEL[e.topic]?.[ui] ?? e.topic}</small>
            <span className="pod-card-foot">
              <span className="pod-go">{t.play}</span>
              {prog[e.episode_id]?.listened && <span className="pod-badge ok">{t.listened}</span>}
              {prog[e.episode_id]?.quiz && <span className="pod-badge ok">❓ {prog[e.episode_id]!.quiz}</span>}
              {prog[e.episode_id]?.hotSeat && <span className="pod-badge ok">{t.hot}</span>}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
