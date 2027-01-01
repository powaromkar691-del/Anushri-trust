import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    /* The pictures are enlarged from a 1672px original, so widths above 1920 add bytes and no detail. */
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    /* Keep resized pictures for 31 days. Give a replacement picture a new file name. */
    minimumCacheTTL: 2678400
  },
  /* Pictures in public/images are otherwise checked again on every visit, one round trip each. By the Next.js
     docs the resized copies follow this header too; check that on the live site. Same rule as above: a replacement picture needs a new file name. */
  async headers() {
    return [{ source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2678400" }] }];
  },
  poweredByHeader: false,
  reactStrictMode: true
};

export default nextConfig;
