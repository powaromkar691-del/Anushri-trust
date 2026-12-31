import type { MetadataRoute } from "next";
import { navigation } from "@/lib/site-content";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...navigation.map((item) => item.href), "/donate"].map((path) => ({
    url: path === "/" ? siteUrl : siteUrl + path
  }));
}
