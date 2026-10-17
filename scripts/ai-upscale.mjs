// AI upscale (Real-ESRGAN x4plus) for images that are shown large or are low-res at source.
// Writes PNGs to assets/ai/<same path>.png; enhance-images.mjs prefers these over assets/source.
// Needs realesrgan-ncnn-vulkan (https://github.com/xinntao/Real-ESRGAN/releases), path via ESRGAN env var.
// Usage: ESRGAN=/path/to/realesrgan-ncnn-vulkan.exe node scripts/ai-upscale.mjs
import { execFileSync } from "node:child_process";
import { access, mkdir } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "assets", "source");
const OUT = path.join(ROOT, "assets", "ai");
const exe = process.env.ESRGAN;
if (!exe) throw new Error("Set ESRGAN to the realesrgan-ncnn-vulkan executable");

// Most important first: home slideshow, then page heroes, then features and small portraits.
export const AI_LIST = [
  "images/contents/garden.jpg",
  "images/contents/matragh_2.jpg",
  "images/contents/surfcamp.jpg",
  "images/contents/pranava-header.jpg",
  "images/contents/girl.jpg",
  "images/contents/surfcamp-banner.jpg",
  "images/contents/coliving-header.jpeg",
  "images/contents/matragh.jpg",
  "images/contents/room.jpg",
  "images/contents/gym.jpg",
  "images/contents/pranava.jpg",
  "images/contents/yoga-video-thumb.jpg",
  "contents/media/pages/matra_apartment_03.jpg",
  "contents/media/photos/img1769-7cdf90d39c.jpg",
  "contents/media/photos/sc1-312be8862b.jpeg",
  "contents/media/instructor/9e50cc9c-fe34-44d1-b58a-aa098d2d-c77015faf1.jpg",
  "contents/media/instructor/mbk-luh-b2b7954bd8.jpg",
  "contents/media/instructor/d8fb375a-f198-4f00-bd20-b52248bc-150ca6348c.jpg",
];

const models = path.join(path.dirname(exe), "models");
for (const rel of AI_LIST) {
  const out = path.join(OUT, rel.replace(/\.\w+$/, ".png"));
  try {
    await access(out);
    console.log(`skip ${rel}`);
    continue;
  } catch {}
  await mkdir(path.dirname(out), { recursive: true });
  const t = Date.now();
  execFileSync(exe, ["-i", path.join(SRC, rel), "-o", out, "-n", "realesrgan-x4plus", "-m", models], { stdio: "ignore" });
  console.log(`done ${rel} in ${Math.round((Date.now() - t) / 1000)}s`);
}
console.log("all done");
