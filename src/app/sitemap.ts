import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://anushri-trust.example";
  const routes = ["", "/about", "/our-work", "/academy", "/school", "/gallery", "/contact", "/donate"];
  return routes.map((route) => ({
    url: base + route,
    lastModified: new Date("2026-12-30"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/academy" || route === "/school" ? 0.9 : 0.7
  }));
}