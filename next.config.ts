import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    // Vercel Hobby image-optimisation quota ran out (402 errors), so serve
    // images directly from their source instead of through /_next/image.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "zwtzncewhigoqzforzjh.supabase.co",
      },
      {
        protocol: "https",
        hostname: "dhuahskektxsztgyetnl.supabase.co",
      },
    ],
  },
};

export default nextConfig;
