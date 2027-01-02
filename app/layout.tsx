import UsageCount from "@/components/UsageCount";
import StorageCheck from "@/components/StorageCheck";
import { englishTitle } from "@/lib/brand";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import RegisterSW from "@/components/RegisterSW";
import InstallNudge from "@/components/InstallNudge";
import StorageUpgrade from "@/components/StorageUpgrade";
import { A11yApply } from "@/components/ProductExtras";
import SiteHeader from "@/components/SiteHeader";
import StarToast from "@/components/StarToast";
import WhereAmI from "@/components/WhereAmI";
import { features } from "@/lib/features";
import PackGate from "@/components/PackGate";

/** Lucas Deck, the music side of the switch at the top (NEXT_PUBLIC_MUSIC_URL to move it). */
const MUSIC_URL = process.env.NEXT_PUBLIC_MUSIC_URL || "https://lucasdeck.com";

export const metadata: Metadata = {
  title: englishTitle,
  description: "Habla inglés de Londres sin apuntes: solo auriculares, tu voz y el ritmo de la calle.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon-192.png", apple: "/icon-192.png" },
  // 2 Jan 2027 (the owner's screenshot: a song page crashed after Chrome auto-translated it): machine translation
  // rewrites the page under React and would also turn the language being learnt into the learner's own.
  other: { google: "notranslate" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#14112b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" translate="no" className="notranslate">
      <body>
        {/* The switch shared with Lucas Deck: Music (lucasdeck.com) and Learn English (here). Hidden unless
            LOOP_DECK_ENABLE_MUSIC_TOOLS=true (lib/features.ts). */}
        {features().musicTools && (
          <nav className="switch" aria-label="Lucas Deck sites">
            <div>
              <a href={MUSIC_URL}>🎵 Music</a>
              <a href="/" aria-current="page" className="on">
                🇬🇧 Learn English
              </a>
            </div>
          </nav>
        )}
        <a className="skip-link" href="#main">
          Saltar al contenido · Skip to content
        </a>
        <SiteHeader />
        <WhereAmI />
        <main id="main" tabIndex={-1}>
          <StorageCheck />
          <PackGate>{children}</PackGate>
          <UsageCount />
        </main>
        <RegisterSW />
        <InstallNudge />
        <StorageUpgrade />
        <A11yApply />
        <StarToast />
      </body>
    </html>
  );
}
