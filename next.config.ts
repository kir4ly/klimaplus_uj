import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Képek előre tömörítve a public/ mappában — Vercel Image Optimization kikapcsolva (free kvóta).
    unoptimized: true,
  },
};

export default nextConfig;
