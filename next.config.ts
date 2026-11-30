import type { NextConfig } from "next";

// Static export: the build in /out is plain HTML, CSS and images,
// so it can be hosted anywhere (Vercel, Netlify, cPanel, S3).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
