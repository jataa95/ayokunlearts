import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Manrope } from "next/font/google";
import { site, works } from "@/content/site";
import "lenis/dist/lenis.css";
import "./globals.css";

const serif = Fraunces({ variable: "--font-serif", subsets: ["latin"], axes: ["opsz", "SOFT", "WONK"], style: ["normal", "italic"], display: "swap" });
const sans = Manrope({ variable: "--font-sans", subsets: ["latin"], display: "swap" });
const hand = Caveat({ variable: "--font-hand", subsets: ["latin"], weight: ["500", "600"], display: "swap" });

const title = "Ayokunle Doherty — Fine Artist";
const description =
  "Paintings and drawings by Ayokunle Doherty (A.R. Doherty): rivers, fishermen, still life and portraits in charcoal, pastels, oil and acrylic. Commissions open.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s — Ayokunle Doherty" },
  description,
  keywords: ["Ayokunle Doherty", "A.R. Doherty", "ayokunle.d_art", "fine artist", "oil painting", "charcoal portrait", "commission a painting", "Nigerian artist"],
  authors: [{ name: site.name }],
  openGraph: {
    title,
    description,
    url: site.url,
    siteName: site.name,
    type: "website",
    images: [{ url: "/works/red-boat.webp", width: 1398, height: 1073, alt: "Untitled (Red Boat) by Ayokunle Doherty" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/works/red-boat.webp"] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#16120e" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.signature,
  jobTitle: site.role,
  url: site.url,
  sameAs: [site.instagram, site.threads],
  knowsAbout: site.mediums,
  subjectOf: works.map((w) => ({ "@type": "VisualArtwork", name: w.title, artMedium: w.medium, image: new URL(w.src, site.url).toString() })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${hand.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("js")` }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
