// Shrink the images in public/ in place so the repo and Vercel deployment stay small.
// Next's image optimizer still serves resized AVIF/WebP to browsers; this only trims the source files.
// Paths and extensions are preserved, and a file is only replaced when the result is smaller.
// Usage: node scripts/optimize-images.mjs
import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "public");
const MAX_EDGE = 2400;
sharp.cache(false);

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

let before = 0;
let after = 0;
for await (const file of walk(OUT)) {
  const ext = path.extname(file).toLowerCase();
  if (![".jpg", ".jpeg", ".png"].includes(ext)) continue;
  const size = (await stat(file)).size;
  before += size;

  const img = sharp(await readFile(file)).rotate().resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true });
  const buf =
    ext === ".png"
      ? await img.png({ compressionLevel: 9, palette: true, quality: 90, effort: 10 }).toBuffer()
      : await img.jpeg({ quality: 82, mozjpeg: true, progressive: true }).toBuffer();

  if (buf.length < size) {
    await writeFile(file, buf);
    after += buf.length;
  } else {
    after += size;
  }
}

const mb = (n) => (n / 1e6).toFixed(1) + " MB";
console.log(`public/ images: ${mb(before)} -> ${mb(after)}`);
