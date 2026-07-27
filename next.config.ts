import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.unsplash.com", // images.unsplash.com এবং plus.unsplash.com দুইটাই কভার করবে
      },
    ],
  },
};

export default nextConfig;