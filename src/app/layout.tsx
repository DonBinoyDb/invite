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

const rawHost =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.VERCEL_URL ||
  "";

const siteUrl = rawHost
  ? rawHost.startsWith("http")
    ? rawHost
    : `https://${rawHost}`
  : undefined;

const shareTitle =
  "Priestly Ordination & First Holy Qurbana — Dn. Varghese MST (Nirmal Kunnath)";
const shareDescription =
  "You are cordially invited to the Priestly Ordination of Dn. Varghese MST on Saturday, 26 December 2026 at 9:30 AM at St. George Cathedral, Vazhathope. Your prayers are the greatest gift.";

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: shareTitle,
  description: shareDescription,
  openGraph: {
    type: "website",
    title: shareTitle,
    description: shareDescription,
    images: [
      {
        url: "/preview.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: shareTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: shareDescription,
    images: ["/preview.jpg"],
  },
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
