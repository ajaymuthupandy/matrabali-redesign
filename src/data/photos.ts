import raw from "./gallery.json";

type Photo = { src: string; alt: string; width: number; height: number };

// Only photos that are at least 1000px wide; smaller ones look soft at gallery sizes.
const good = (list: Photo[]) => list.filter((p) => Math.min(p.width, p.height) >= 680 && Math.max(p.width, p.height) >= 1000);

const gallery = {
  "guest-house": good(raw["guest-house"]),
  "surf-camp": good(raw["surf-camp"]),
  yoga: good(raw.yoga),
};

export default gallery;
