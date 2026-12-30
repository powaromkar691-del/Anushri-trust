import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import StructuredData from "@/components/structured-data";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://anushri-trust-live-op-76b1.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Anushri Charitable Trust, Shahuwadi | Education with Purpose",
    template: "%s | Anushri Charitable Trust"
  },
  description: "Anushri Charitable Trust, Shahuwadi works to advance quality education, health awareness, social service and rural development, with a special focus on children and students.",
  applicationName: "Anushri Charitable Trust",
  keywords: [
    "Anushri Charitable Trust Shahuwadi",
    "Anushri Educational Academy Malkapur",
    "Anushri Bal Sanskar School Shahuwadi",
    "schools in Shahuwadi Kolhapur",
    "coaching classes Malkapur Kolhapur",
    "rural education Kolhapur"
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Anushri Charitable Trust",
    title: "Anushri Charitable Trust, Shahuwadi",
    description: "Service to humanity is service to God.",
    images: [{ url: "/brand/social-cover.svg", width: 1200, height: 630, alt: "Anushri Charitable Trust" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Anushri Charitable Trust, Shahuwadi",
    description: "Education, service and opportunity for every child.",
    images: ["/brand/social-cover.svg"]
  },
  robots: { index: true, follow: true },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#252B31"
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
