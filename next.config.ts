import type { NextConfig } from "next";
import { IMAGE_HOSTS } from "./src/lib/images";

const nextConfig: NextConfig = {
  // Hide the floating "N" dev-tools indicator; compile/runtime errors
  // still surface as overlays.
  devIndicators: false,

  images: {
    // Posters and covers are resized and re-encoded (WebP) by next/image.
    // Card.tsx falls back to the original URL for any host not listed in
    // IMAGE_HOSTS, so a new source never breaks the mat.
    remotePatterns: IMAGE_HOSTS.map((hostname) => ({ protocol: "https" as const, hostname })),
    // Posters never change at a given URL (Letterboxd versions them with
    // ?v=), so the optimized copies can be kept for a long time.
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
