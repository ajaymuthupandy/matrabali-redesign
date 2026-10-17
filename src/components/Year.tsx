import { cacheLife } from "next/cache";

// Cached so the page still prerenders statically; refreshed daily so the year rolls over.
export default async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
