import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ibb.co.com", // ✅ fixed
        pathname: "/**",      // ✅ allow all paths
      },
    ],
  },
};

export default nextConfig;
