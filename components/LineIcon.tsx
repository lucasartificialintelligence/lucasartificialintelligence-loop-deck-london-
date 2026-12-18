/**
 * Small stroke icons (18 Dec, Gemini: "crisp 16–20px stroke icons on the stage headers, tags and the More menu, so
 * everything reads at a glance"). Our own 24×24 line drawings in the current text colour; no icon library.
 */
import type { ReactNode } from "react";

export type IconName =
  | "path"
  | "ear"
  | "alphabet"
  | "book"
  | "compass"
  | "bookmark"
  | "stopwatch"
  | "relay"
  | "uturn"
  | "ladder"
  | "repair"
  | "wave"
  | "mic"
  | "target"
  | "chat"
  | "hand"
  | "dial"
  | "nowords"
  | "eye"
  | "audit"
  | "globe";

const P: Record<IconName, ReactNode> = {
  path: (
    <>
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="5" r="2" />
      <path d="M8 19h6a3 3 0 0 0 0-6H10a3 3 0 0 1 0-6h6" />
    </>
  ),
  ear: (
    <>
      <path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-5.5 1.6" />
      <path d="M10 10a2 2 0 0 1 4 0" />
    </>
  ),
  alphabet: (
    <>
      <path d="M3 18l4.5-12L12 18M4.7 14h5.6" />
      <circle cx="17.5" cy="15" r="3" />
      <path d="M20.5 12v6" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
      <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v16h5.5a2.5 2.5 0 0 1 2.5 2.5z" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5l-2 5-5 2 2-5z" />
    </>
  ),
  bookmark: (
    <>
      <path d="M6 3h12v18l-6-4-6 4z" />
      <path d="M12.5 7l-2 3.5h3l-2 3.5" />
    </>
  ),
  stopwatch: (
    <>
      <circle cx="12" cy="13" r="8" />
      <path d="M12 13V9M10 2h4M12 2v3M18.5 6.5l1.5-1.5" />
    </>
  ),
  relay: (
    <>
      <path d="M3 5h8v6H6l-3 3z" />
      <path d="M21 11h-8v6h5l3 3z" />
      <path d="M13 7h4l-1.5-1.5M17 7l-1.5 1.5" />
    </>
  ),
  uturn: (
    <>
      <path d="M8 20V10a5 5 0 0 1 10 0v4" />
      <path d="M15 11l3 3 3-3" />
    </>
  ),
  ladder: (
    <>
      <path d="M7 3v18M17 3v18M7 7h10M7 12h10M7 17h10" />
    </>
  ),
  repair: (
    <>
      <rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-45 12 12)" />
      <path d="M10.5 10.5l3 3M12 9l3 3M9 12l3 3" />
    </>
  ),
  wave: (
    <>
      <path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 11v2M21 12h0" />
    </>
  ),
  mic: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" />
    </>
  ),
  hand: (
    <>
      <path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7a7 7 0 0 1-7 7h-.5A5.5 5.5 0 0 1 5 16.5V12a1.5 1.5 0 0 1 3 0" />
    </>
  ),
  dial: (
    <>
      <path d="M4 16a8 8 0 0 1 16 0" />
      <path d="M12 16l4-5" />
      <circle cx="12" cy="16" r="1.5" />
    </>
  ),
  nowords: (
    <>
      <rect x="3" y="7" width="18" height="10" rx="3" />
      <path d="M7 12h10M4 20L20 4" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  audit: (
    <>
      <rect x="3" y="4" width="8" height="14" rx="1.5" />
      <rect x="13" y="6" width="8" height="14" rx="1.5" />
      <path d="M5.5 9h3M5.5 12h3M15.5 11h3M15.5 14h3" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  chat: (
    <>
      <path d="M4 5h16v11H9l-5 4z" />
    </>
  ),
};

export default function LineIcon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg className="lineicon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {P[name]}
    </svg>
  );
}
