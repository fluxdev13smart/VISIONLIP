import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath: "/VISIONLIP",
  assetPrefix: "/VISIONLIP/",
};

export default nextConfig;
