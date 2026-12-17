"use client";
/**
 * Pick a voice from the ones on this device (the owner, 17 Dec: the man "sounds so electronic"). One picker for the
 * model voice and one for the guide; each choice is remembered on the phone. Only shows when there's a choice.
 */
import { useEffect, useState } from "react";
import { preferredVoice, setPreferredVoice, speak } from "@/lib/audio";

const SKIP = /Eddy|\bFlo\b|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Bad News|Good News|Bahh|Bells|Boing|Bubbles|Cellos|Wobble|Jester|Organ|Superstar|Trinoids|Whisper|Zarvox|Albert|Fred|Junior|Kathy|Ralph/i;

export default function VoicePicker({ lang, role, label, auto, sample }: { lang: "en" | "es"; role: "model" | "guide"; label: string; auto: string; sample: string }) {
  const key = role === "guide" ? (`${lang}.guide` as const) : lang;
  const [names, setNames] = useState<string[]>([]);
  const [value, setValue] = useState("");
  useEffect(() => {
    if (typeof speechSynthesis === "undefined") return;
    const load = () => setNames(speechSynthesis.getVoices().filter((x) => x.lang.toLowerCase().startsWith(lang) && !SKIP.test(x.name)).map((x) => x.name));
    load();
    speechSynthesis.addEventListener("voiceschanged", load);
    setValue(preferredVoice(key) || "");
    return () => speechSynthesis.removeEventListener("voiceschanged", load);
  }, [lang, key]);
  if (names.length < 2) return null;
  return (
    <label className="pillctl">
      {label}
      <select
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setPreferredVoice(key, e.target.value || null);
          // Hear it straight away.
          const c = new AbortController();
          void speak(sample, { lang, voice: role === "guide" ? "guide" : "a", flavour: "spain", rate: 0.9, signal: c.signal }).catch(() => undefined);
        }}
      >
        <option value="">{auto}</option>
        {names.map((n) => (
          <option key={n} value={n}>
            {n}
          </option>
        ))}
      </select>
    </label>
  );
}
