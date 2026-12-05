import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/elaine-portfolio",
  assetPrefix: "/elaine-portfolio/",
  images: { unoptimized: true },
};

export default nextConfig;
