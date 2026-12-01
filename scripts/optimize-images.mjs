// Makes small WebP copies of every photo in public/images, one per width in
// src/lib/image-widths.json, into public/images/sized/. Phones then download
// a copy sized for their screen instead of the full original.
// Runs before every build. Files that already exist are skipped, so after
// replacing a photo, delete its copies in public/images/sized first.
import { readdir, mkdir, stat } from "node:fs/promises";
import { readFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const srcDir = path.join(root, "public/images");
const outDir = path.join(srcDir, "sized");
const { deviceSizes, imageSizes } = JSON.parse(
  readFileSync(path.join(root, "src/lib/image-widths.json"), "utf8"),
);
const widths = [...imageSizes, ...deviceSizes];
// Social sharing preview, used as-is by Facebook etc. Not shown on the page.
const skip = new Set(["og.jpg"]);

const exists = (p) => stat(p).then(() => true, () => false);

await mkdir(outDir, { recursive: true });
let made = 0;
for (const file of await readdir(srcDir)) {
  if (skip.has(file) || !/\.(jpe?g|png|webp)$/i.test(file)) continue;
  const input = path.join(srcDir, file);
  const name = file.replace(/\.[^.]+$/, "");
  // The logo is text, so it needs a higher quality than the photos.
  const quality = name === "logo" ? 90 : 72;
  for (const w of widths) {
    const out = path.join(outDir, `${name}-${w}.webp`);
    if (await exists(out)) continue;
    // Never enlarge: a width bigger than the original gets the original size.
    await sharp(input).resize({ width: w, withoutEnlargement: true }).webp({ quality }).toFile(out);
    made++;
  }
}
console.log(`optimize-images: ${made} new image(s) in public/images/sized`);
