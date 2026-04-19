import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "api.microlink.io" },
      { protocol: "https", hostname: "pro.microlink.io" },
      { protocol: "https", hostname: "iad.microlink.io" },
      { protocol: "https", hostname: "image.thum.io" },
    ],
  },
};

export default nextConfig;
