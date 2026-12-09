import type { Metadata } from "next";
import { Archivo_Black, Modak, Space_Mono } from "next/font/google";
import "./globals.css";

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: "400",
  display: "swap",
});

const modak = Modak({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-modak",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Freebies Paris — Pop-ups gratuits & tickets à détacher",
  description:
    "Les pop-ups, drops et événements gratuits autour de toi. Détache ton ticket pour réserver ta place et aider les marques à s'organiser.",
  openGraph: {
    title: "Freebies Paris — Tout ce qui est gratuit, autour de toi",
    description: "Pop-ups, drops, beauté, food, concerts gratuits et merch à Paris.",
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
      className={`${archivoBlack.variable} ${modak.variable} ${spaceMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
