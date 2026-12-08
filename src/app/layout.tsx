import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Instrument_Sans, Sora } from "next/font/google";
import "./globals.css";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { VisitorTracker } from "@/components/visitor-tracker";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

// ── Typography: Apple-grade editorial serif + modern grotesque sans ──────────
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://realfurniture-antigravity.pages.dev"),
  applicationName: "Le Bardo Home",
  title: "Le Bardo Home | Mobilier & Design d'Exception · Sidi M'Hamed, Alger",
  description:
    "Le Bardo Home à Sidi M'Hamed, Alger : Chambres à coucher, armoires, commodes, fauteuils et coiffeuses d'exception façonnés pour sublimer vos intérieurs.",
  openGraph: {
    type: "website",
    locale: "fr_DZ",
    siteName: "Le Bardo Home",
    title: "Le Bardo Home | Mobilier & Design d'Exception · Sidi M'Hamed, Alger",
    description:
      "Le Bardo Home à Sidi M'Hamed, Alger : Chambres à coucher, armoires, commodes, fauteuils et coiffeuses d'exception façonnés pour sublimer vos intérieurs.",
    images: [
      {
        url: "/images/bardo-showroom.jpg",
        width: 1024,
        height: 667,
        alt: "Showroom Le Bardo Home — Sidi M'Hamed, Alger",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Le Bardo Home | Mobilier & Design d'Exception · Sidi M'Hamed, Alger",
    description:
      "Le Bardo Home à Sidi M'Hamed, Alger : Chambres à coucher, armoires, commodes, fauteuils et coiffeuses d'exception façonnés pour sublimer vos intérieurs.",
    images: ["/images/bardo-showroom.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${instrumentSerif.variable} ${instrumentSans.variable} ${sora.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.cdnfonts.com" crossOrigin="anonymous" />
        <link href="https://fonts.cdnfonts.com/css/circular-std" rel="stylesheet" />
      </head>
      <body className="font-sans antialiased bg-[#FFFFFF] text-[#111827] selection:bg-[#111827] selection:text-white">
        {/* WCAG 2.1 AA Bypass Blocks: Skip to content for keyboard users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[9999] focus:px-4 focus:py-2.5 focus:bg-[#111827] focus:text-white focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider focus:shadow-2xl focus:outline-none focus:rounded-md"
        >
          Aller au contenu principal
        </a>
        <VisitorTracker />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
