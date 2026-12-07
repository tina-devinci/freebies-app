import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Caveat, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Freebies — La carte de tout ce qui est gratuit autour de toi",
  description:
    "Échantillons, pop-ups, dégustations et musées gratuits autour de toi en ce moment. Demande ton freebie en un clic selon ton profil.",
  openGraph: {
    title: "Freebies — Tout ce qui est gratuit autour de toi, en ce moment",
    description:
      "La carte en direct des échantillons, pop-ups café, dégustations et musées gratuits près de chez toi.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${jakarta.variable} ${caveat.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased text-ink bg-canvas">
        {children}
      </body>
    </html>
  );
}
