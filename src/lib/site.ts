/** Single source for the public origin: metadata, sitemap, robots and structured data all read it. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://anushri-trust-live-op-76b1.vercel.app").replace(/\/$/, "");
