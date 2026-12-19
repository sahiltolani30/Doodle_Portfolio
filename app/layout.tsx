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
  "Sahil designs websites, directs AI films and builds automations. This page starts as a doodle and ends as a room you can look around.";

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
        url: "/frames/frame_061.webp",
        width: 1600,
        height: 900,
        alt: "Sahil's studio at night, seen from his chair.",
      },
    ],
  },
  twitter: { card: "summary_large_image", title: "Sahil", description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07181d",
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
        {/* Decide before first paint whether the doodle intro may run,
            so returning / reduced-motion visitors never see it flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('doodle-opening-seen')==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.dataset.intro='skip'}catch(e){}",
          }}
        />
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
