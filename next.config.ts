import type { NextConfig } from "next";

const isWpExport = process.env.BUILD_TARGET === "wordpress";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  ...(isWpExport
    ? {
        output: "export",
        distDir: "out-wp",
      }
    : {}),
  basePath: isWpExport ? basePath : "",
  assetPrefix: isWpExport && basePath ? basePath : undefined,
  images: {
    unoptimized: isWpExport,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dd.wordpressajansi.tr",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
