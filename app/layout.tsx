import type { Metadata, Viewport } from "next";
import { Anybody, Caveat, Familjen_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const anybody = Anybody({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display",
  display: "swap",
});

const familjen = Familjen_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-hand",
  display: "swap",
});

const description =
  "Sahil makes AI videos, websites, automations and AI mockups. Drawn by hand, made real.";

export const metadata: Metadata = {
  metadataBase: new URL("https://github.com/sahiltolani30/Doodle_Portfolio"),
  title: "Sahil — websites, AI films and automations",
  description,
  authors: [{ name: "Sahil", url: "https://github.com/sahiltolani30" }],
  openGraph: {
    title: "Sahil — websites, AI films and automations",
    description,
    type: "website",
    images: [
      {
        url: "/hero/hero-poster.webp",
        width: 2048,
        height: 1152,
        alt: "Illustrated man and woman holding SA and HIL signs, with two cats.",
      },
    ],
  },
  twitter: { card: "summary_large_image", title: "Sahil", description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fae3e2",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sahil",
  url: "https://github.com/sahiltolani30",
  sameAs: ["https://github.com/sahiltolani30"],
  knowsAbout: ["Web design", "AI film", "Automation"],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${anybody.variable} ${familjen.variable} ${caveat.variable}`}
    >
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
