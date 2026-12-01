// The site is a static export, so Next.js can't resize images on request.
// scripts/optimize-images.mjs makes WebP copies of each photo at every width
// in image-widths.json, and this loader points each srcset entry at one.
import widths from "./image-widths.json";

const allWidths = [...widths.imageSizes, ...widths.deviceSizes].sort((a, b) => a - b);

export default function imageLoader({ src, width }: { src: string; width: number }) {
  const match = src.match(/^\/images\/([^/]+)\.(jpe?g|png|webp)$/i);
  if (!match) return src;
  const size = allWidths.find((w) => w >= width) ?? allWidths[allWidths.length - 1];
  return `/images/sized/${match[1]}-${size}.webp`;
}
