import type { NextConfig } from "next";
import widths from "./src/lib/image-widths.json";

// Static export: the build in /out is plain HTML, CSS and images,
// so it can be hosted anywhere (Vercel, Netlify, cPanel, S3).
// Images use pre-resized copies (see scripts/optimize-images.mjs).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // Put the CSS in the page itself so it doesn't block the first paint.
  experimental: { inlineCss: true },
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: widths.deviceSizes,
    imageSizes: widths.imageSizes,
  },
};

export default nextConfig;
