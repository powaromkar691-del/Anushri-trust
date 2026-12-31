import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Mukta, Tiro_Devanagari_Marathi } from "next/font/google";
import { BrandSprite } from "@/components/brand";
import StructuredData from "@/components/structured-data";
import { pageMetadata } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";
import "./globals.css";

/* Both families draw Latin and Devanagari together, so the motto and English text share one voice.
   Only Latin is preloaded; the browser fetches Devanagari when a page uses it. */
const display = Tiro_Devanagari_Marathi({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Mukta({ weight: ["400", "500", "600"], subsets: ["latin"], variable: "--font-body", display: "swap" });

const description = "Anushri Charitable Trust, Shahuwadi works for quality education, health awareness, social service and rural development, with a special focus on children and students.";

export const metadata: Metadata = {
  ...pageMetadata("/", "Anushri Charitable Trust, Shahuwadi", description),
  metadataBase: new URL(siteUrl),
  title: { default: "Anushri Charitable Trust, Shahuwadi | Education, care and service", template: "%s | Anushri Charitable Trust" },
  alternates: undefined,
  applicationName: "Anushri Charitable Trust",
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] }
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#173F32" };

/* Decides before first paint whether the opening plays: homepage, first visit in this tab, motion allowed. */
const openingScript = `try{if(location.pathname==="/"&&!sessionStorage.getItem("anushri-opening")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.opening="play";sessionStorage.setItem("anushri-opening","1")}}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-IN" className={display.variable + " " + body.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: openingScript }} />
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <BrandSprite />
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
