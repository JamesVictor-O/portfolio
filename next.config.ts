import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // YouTube thumbnails, used as the poster for project demo videos.
    remotePatterns: [new URL("https://i.ytimg.com/vi/**")],
  },
  // Files in /public are served with max-age=0 by default, so every visit
  // re-checks each video and logo. Let browsers keep them for a day and
  // Vercel's CDN until the next deploy, which clears its cache anyway.
  headers: async () => [
    {
      source: "/:path*.:ext(mp4|jpg|jpeg|png|svg|webp)",
      headers: [
        {
          key: "Cache-Control",
          value:
            "public, max-age=86400, s-maxage=31536000, stale-while-revalidate=604800",
        },
      ],
    },
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
