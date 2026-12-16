import type { Metadata, Viewport } from "next";
import "./globals.css";
import RegisterSW from "@/components/RegisterSW";

/** Lucas Deck, the music side of the switch at the top (NEXT_PUBLIC_MUSIC_URL to move it). */
const MUSIC_URL = process.env.NEXT_PUBLIC_MUSIC_URL || "https://lucasdeck.com";

export const metadata: Metadata = {
  title: "Loop Deck · London English",
  description: "Habla inglés de Londres sin apuntes: solo auriculares, tu voz y el ritmo de la calle.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon-192.png", apple: "/icon-192.png" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#14112b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        {/* The switch shared with Lucas Deck: Music (lucasdeck.com) and Learn English (here). */}
        <nav className="switch" aria-label="Lucas Deck sites">
          <div>
            <a href={MUSIC_URL}>🎵 Music</a>
            <a href="/" aria-current="page" className="on">
              🇬🇧 Learn English
            </a>
          </div>
        </nav>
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
        <main>{children}</main>
        <RegisterSW />
      </body>
    </html>
  );
}
