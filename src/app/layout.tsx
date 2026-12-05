import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Plus_Jakarta_Sans, Noto_Sans_Malayalam } from "next/font/google";
import "./globals.css";
import { ORDINATION_DATA } from "@/data/ordination";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
});

const notoMalayalam = Noto_Sans_Malayalam({
  subsets: ["malayalam"],
  weight: ["400", "500", "600"],
  variable: "--font-malayalam",
});

export const metadata: Metadata = {
  title: `Priestly Ordination — ${ORDINATION_DATA.venue.church}, ${ORDINATION_DATA.venue.city}`,
  description: `${ORDINATION_DATA.hero.eyebrow} Priestly Ordination. Called by God, Chosen to Serve.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${jakarta.variable} ${notoMalayalam.variable}`}
    >
      <body className="min-h-screen parchment-canvas text-sepia selection:bg-gold/25 selection:text-sepia">
        {children}
      </body>
    </html>
  );
}
