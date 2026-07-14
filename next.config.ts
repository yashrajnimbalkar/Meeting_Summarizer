import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow larger audio uploads through the App Router body parser
  experimental: {
    serverActions: {
      bodySizeLimit: "32mb",
    },
  },
};

export default nextConfig;
