import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, JetBrains_Mono, Newsreader, Tiro_Devanagari_Marathi } from "next/font/google";
import { BrandSprite } from "@/components/brand";
import StructuredData from "@/components/structured-data";
import { pageMetadata } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const serif = Newsreader({ weight: ["400"], subsets: ["latin"], variable: "--font-serif", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ weight: ["500"], subsets: ["latin"], variable: "--font-mono", display: "swap", preload: false });
/* Fetched only by pages that show the motto as text. */
const devanagari = Tiro_Devanagari_Marathi({ weight: "400", subsets: ["devanagari"], variable: "--font-devanagari", display: "swap", preload: false });

const description = "Anushri Charitable Trust, Shahuwadi works for quality education, health awareness, social service and rural development, with a special focus on children and students.";

export const metadata: Metadata = {
  ...pageMetadata("/", "Anushri Charitable Trust, Shahuwadi", description),
  metadataBase: new URL(siteUrl),
  title: { default: "Anushri Charitable Trust, Shahuwadi | Education, care and service", template: "%s | Anushri Charitable Trust" },
  alternates: undefined,
  applicationName: "Anushri Charitable Trust",
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] }
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#f7f7f5" };


export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-IN" className={[serif, sans, mono, devanagari].map((font) => font.variable).join(" ")}>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <BrandSprite />
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
