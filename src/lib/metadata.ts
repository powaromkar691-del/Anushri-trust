import type { Metadata } from "next";

/**
 * One call per route keeps titles, canonicals and social cards consistent.
 * Give the whole title: link previews such as WhatsApp show it without the site name.
 */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const images = [{ url: "/brand/social-cover.jpg", width: 1200, height: 630, alt: "Anushri Charitable Trust" }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_IN", siteName: "Anushri Charitable Trust", url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images: ["/brand/social-cover.jpg"] }
  };
}
