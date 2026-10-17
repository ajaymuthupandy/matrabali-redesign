// Build public/ from assets/source/: upscale small photos (Lanczos), sharpen, lift contrast/colour slightly,
// re-encode at high quality. Paths are preserved so the site references the same URLs.
// If scripts/ai-upscale.mjs produced an AI version in assets/ai/, that is used instead.
// Usage: node scripts/enhance-images.mjs [--force]
import { mkdir, readdir, stat, copyFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "assets", "source");
const AI = path.join(ROOT, "assets", "ai");
const OUT = path.join(ROOT, "public");
const FORCE = process.argv.includes("--force");

const TARGET = 2048; // long edge we upscale small photos towards (max 2x)
const AI_TARGET = 2400; // long edge for AI-upscaled images (they come out at 4x)
const LOGO = /logo-green\.png$/;
const UNTOUCHED = /whatsapp-us\.png$/;

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

async function aiVersion(rel) {
  const p = path.join(AI, rel.replace(/\.\w+$/, ".png"));
  try {
    await stat(p);
    return p;
  } catch {
    return null;
  }
}

async function upToDate(inputs, dest) {
  if (FORCE) return false;
  try {
    const out = (await stat(dest)).mtimeMs;
    for (const i of inputs) if ((await stat(i)).mtimeMs > out) return false;
    return true;
  } catch {
    return false;
  }
}

let n = 0;
for await (const src of walk(SRC)) {
  if (!/\.(jpe?g|png)$/i.test(src)) continue;
  const rel = path.relative(SRC, src);
  const dest = path.join(OUT, rel);
  const ai = await aiVersion(rel);
  if (await upToDate(ai ? [src, ai] : [src], dest)) continue;
  await mkdir(path.dirname(dest), { recursive: true });

  if (ai) {
    const img = sharp(ai);
    const { width, height } = await img.metadata();
    const s = Math.min(1, AI_TARGET / Math.max(width, height));
    await img
      .resize({ width: Math.round(width * s), height: Math.round(height * s), kernel: "lanczos3" })
      .modulate({ saturation: 1.05 })
      .jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: "4:4:4" })
      .toFile(dest);
    n++;
    continue;
  }

  if (UNTOUCHED.test(src)) {
    await copyFile(src, dest);
    continue;
  }

  const img = sharp(src);
  const { width, height } = await img.metadata();

  if (LOGO.test(src)) {
    // 80x63 source: 4x so it stays crisp on retina screens.
    await img
      .resize({ width: width * 4, kernel: "lanczos3" })
      .sharpen({ sigma: 0.6 })
      .png({ compressionLevel: 9 })
      .toFile(dest);
    n++;
    continue;
  }

  const long = Math.max(width, height);
  const scale = Math.min(2, Math.max(1, TARGET / long));
  let pipeline = img.rotate();
  if (scale > 1.05) {
    pipeline = pipeline.resize({
      width: Math.round(width * scale),
      height: Math.round(height * scale),
      kernel: "lanczos3",
    });
  }
  pipeline = pipeline
    .modulate({ saturation: 1.05 })
    .linear(1.03, -3) // gentle contrast
    .sharpen({ sigma: 0.6, m1: 0.3, m2: 1.2 }); // light: heavy sharpening halos JPEG noise

  if (/\.png$/i.test(src)) await pipeline.png({ compressionLevel: 9 }).toFile(dest);
  else await pipeline.jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: "4:4:4" }).toFile(dest);
  n++;
}
console.log(`enhanced ${n} images into public/`);
