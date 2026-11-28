import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export -> folder `out/` disajikan nginx (lihat README)
  output: "export",
  trailingSlash: true,
  images: {
    // Unsplash & Pexels sudah punya CDN resize sendiri, jadi next/image
    // cukup membangun URL berukuran tepat lewat custom loader.
    loader: "custom",
    loaderFile: "./lib/imageLoader.ts",
  },
};

export default nextConfig;
