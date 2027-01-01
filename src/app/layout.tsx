import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, JetBrains_Mono, Newsreader, Tiro_Devanagari_Marathi } from "next/font/google";
import localFont from "next/font/local";
import { BrandSprite } from "@/components/brand";
import StructuredData from "@/components/structured-data";
import { pageMetadata } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const serif = Newsreader({ weight: ["400"], subsets: ["latin"], variable: "--font-serif", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ weight: ["500"], subsets: ["latin"], variable: "--font-mono", display: "swap", preload: false });
/* 23 KB with just the letters in our own Marathi and Sanskrit text. The whole face, 62 KB, is fetched only if a letter is missing here. */
const marathi = localFont({ src: "../fonts/tiro-devanagari-marathi-subset.woff2", weight: "400", variable: "--font-marathi", display: "swap", preload: false, adjustFontFallback: false });
const devanagari = Tiro_Devanagari_Marathi({ weight: "400", subsets: ["devanagari"], variable: "--font-devanagari", display: "swap", preload: false });

const description = "Anushri Charitable Trust, Shahuwadi works for quality education, health awareness, social service and rural development, with a special focus on children and students.";

export const metadata: Metadata = {
  ...pageMetadata("/", "Anushri Charitable Trust, Shahuwadi", description),
  metadataBase: new URL(siteUrl),
  title: { default: "Anushri Charitable Trust, Shahuwadi | Education, care and service", template: "%s | Anushri Charitable Trust" },
  alternates: undefined,
  applicationName: "Anushri Charitable Trust",
  /* Listing any icon here switches off the automatic ones, so every icon has to be listed. */
  icons: { icon: [{ url: "/favicon.ico", sizes: "48x48" }, { url: "/favicon.svg", type: "image/svg+xml" }], apple: { url: "/apple-icon.png", sizes: "180x180" } }
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#f7f7f5" };


export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-IN" className={[serif, sans, mono, marathi, devanagari].map((font) => font.variable).join(" ")}>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <BrandSprite />
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
