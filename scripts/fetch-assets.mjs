// One-off: mirror full-size images + gallery/schedule data from matrabali.com.
// Originals land in assets/source/; run scripts/enhance-images.mjs to build public/ from them.
// Usage: node scripts/fetch-assets.mjs && node scripts/enhance-images.mjs
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";

const ORIGIN = "https://www.matrabali.com";
const ROOT = path.resolve(import.meta.dirname, "..");
const SOURCE = path.join(ROOT, "assets", "source");
const DATA = path.join(ROOT, "src", "data");
const UA = { "User-Agent": "Mozilla/5.0", "X-Requested-With": "XMLHttpRequest" };

const STATIC = [
  "/images/logo-green.png",
  "/images/whatsapp-us.png",
  ...[
    "girl.jpg", "garden.jpg", "matragh.jpg", "matragh_2.jpg", "surfcamp.jpg",
    "surfcamp-banner.jpg", "coliving.jpeg", "coliving-header.jpeg", "coworking-header.jpg",
    "co-working.jpeg", "high-speed.jpg", "24hr.png", "good-view-2.jpg", "pranava.jpg",
    "pranava-header.jpg", "yoga-video-thumb.jpg", "room.jpg", "gym.jpg",
  ].map((f) => `/images/contents/${f}`),
  "/contents/media/pages/matra_apartment_03.jpg",
  "/contents/media/accomodation/sc1-312be8862b-69bef15b85.jpeg",
  "/contents/media/accomodation/whatsapp-image-2018-03-22-at-104-6890964782.jpeg",
  "/contents/media/accomodation/befd35ed-ecec-475d-b83b-7f75c308-c38ffe34d7.jpg",
  "/contents/media/accomodation/coworking-0e60da6275.png",
  "/contents/media/accomodation/co4-b3c2978e20.jpeg",
  ...[
    "img1278-1bfedc7762.jpg",
    "astra-95c7ece4cd.jpg",
    "aline-e669762634.jpg",
    "ari-4158a09909.jpg",
    "15838c75-351e-4935-85c4-4aaadf87-38d70df4ff.jpg",
    "d8fb375a-f198-4f00-bd20-b52248bc-150ca6348c.jpg",
    "76213ebc-2bf1-48ea-99a9-70870343-0d1e5da9a6.jpg",
    "7e8569ea-0dc0-4308-b41f-8ac4d530-ab1b75c982.jpg",
    "9713bbe6-5513-47ad-8f2d-1a0c2d3f-3400643b30.jpg",
    "89496a56-eafc-4b38-a8fc-573989f1-3f94d8490a.jpg",
    "mbk-luh-b2b7954bd8.jpg",
    "9e50cc9c-fe34-44d1-b58a-aa098d2d-c77015faf1.jpg",
    "julie-9343f50411.jpeg",
  ].map((f) => `/contents/media/instructor/${f}`),
];

const GALLERIES = { "guest-house": 2, "surf-camp": 2, yoga: 2 }; // pages per gallery

async function exists(p) {
  try { await access(p); return true; } catch { return false; }
}

async function download(urlPath) {
  const dest = path.join(SOURCE, decodeURIComponent(urlPath));
  if (await exists(dest)) return true;
  const res = await fetch(ORIGIN + urlPath, { headers: UA });
  if (!res.ok) { console.warn(`skip ${urlPath} (${res.status})`); return false; }
  await mkdir(path.dirname(dest), { recursive: true });
  await writeFile(dest, Buffer.from(await res.arrayBuffer()));
  console.log(`saved ${urlPath}`);
  return true;
}

async function json(urlPath) {
  const res = await fetch(ORIGIN + urlPath, { headers: UA });
  if (!res.ok) throw new Error(`${urlPath}: ${res.status}`);
  return res.json();
}

for (const p of STATIC) await download(p);

const galleries = {};
for (const [name, maxPages] of Object.entries(GALLERIES)) {
  galleries[name] = [];
  for (let page = 1; page <= maxPages; page++) {
    const { next, data } = await json(`/gallery/${name}?page=${page}`);
    for (const item of data) {
      if (await download(item.img)) {
        galleries[name].push({ src: item.img, alt: item.desc || "", width: item.size.width, height: item.size.height });
      }
    }
    if (!next) break;
  }
}

// One week of the yoga timetable (Mon 2026-10-12 .. Sun 2026-10-18), grouped by weekday.
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const events = await json("/schedule/get-schedule?start=2026-10-12&end=2026-10-19");
const schedule = DAYS.map((day) => ({ day, classes: [] }));
for (const e of events) {
  const d = new Date(e.start + "Z");
  if (d < new Date("2026-10-12T00:00:00Z") || d >= new Date("2026-10-19T00:00:00Z")) continue;
  const teacher = /Instructor : ([^<]+)/.exec(e.description)?.[1]?.trim() ?? "";
  schedule[(d.getUTCDay() + 6) % 7].classes.push({
    start: e.start.slice(11, 16), end: e.end.slice(11, 16), title: e.title.trim(), teacher,
  });
}
for (const s of schedule) s.classes.sort((a, b) => a.start.localeCompare(b.start));

await mkdir(DATA, { recursive: true });
await writeFile(path.join(DATA, "gallery.json"), JSON.stringify(galleries, null, 2));
await writeFile(path.join(DATA, "schedule.json"), JSON.stringify(schedule, null, 2));
console.log("done", Object.fromEntries(Object.entries(galleries).map(([k, v]) => [k, v.length])));
