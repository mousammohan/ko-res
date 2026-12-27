import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath: "/ko-res",
  assetPrefix: "/ko-res",
  trailingSlash: true,
};
export default nextConfig;
