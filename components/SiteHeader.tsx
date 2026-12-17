"use client";
/**
 * The top bar, matching the course you're in (Gemini's review, 17 Dec: "London English" above Spanish lessons confuses
 * learners). On the Spanish track (/spanish, the Spanish sounds and alphabet, /start for Spanish) it says Loop Deck
 * Spanish, in English, with that track's links; everywhere else, London English in Spanish, as before.
 */
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { spanishTrack } from "@/lib/track";


export default function SiteHeader() {
  const path = usePathname() || "/";
  const [learn, setLearn] = useState<string | null>(null);
  useEffect(() => setLearn(new URLSearchParams(location.search).get("learn")), [path]);
  if (spanishTrack(path, learn))
    return (
      <header className="top" lang="en">
        <a href="/spanish" className="brand">
          Loop Deck <span>Spanish</span>
        </a>
        <nav>
          <a href="/spanish">Lessons</a>
          <a href="/sounds/es">Sounds</a>
          <a href="/alphabet/es">Alphabet</a>
        </nav>
      </header>
    );
  return (
    <header className="top">
      <a href="/" className="brand">
        Loop Deck <span>London English</span>
      </a>
      <nav>
        <a href="/practice">Práctica</a>
        <a href="/capsule">Mi progreso</a>
        <a href="/mate">London Mate</a>
      </nav>
    </header>
  );
}
