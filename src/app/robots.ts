import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/** /admin is kept out of search by the noindex on its page. Blocking it here as well would stop search engines from reading that. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: siteUrl + "/sitemap.xml"
  };
}
