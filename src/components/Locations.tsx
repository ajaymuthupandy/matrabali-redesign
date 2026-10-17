import Image from "next/image";
import Link from "next/link";
import { properties, type PropertyKey } from "@/data/site";

/** The original garden band with the property cards. Always the last block before the footer. */
export default function Locations({
  exclude,
  title = "Our beautiful locations",
}: {
  exclude?: PropertyKey;
  title?: string;
}) {
  const items = properties.filter((p) => p.key !== exclude);
  const cols = items.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section className="relative isolate overflow-hidden bg-ink pt-10 pb-12 md:pt-12 md:pb-16">
      <Image src="/images/generated/locations-bg.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/50 via-black/30 to-transparent" />
      {/* Eased fade into the footer colour, starting behind the cards, so the photo dissolves with no visible seam. */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[55%] bg-[linear-gradient(to_bottom,rgb(37_37_37/0)_0%,rgb(37_37_37/0.15)_20%,rgb(37_37_37/0.45)_45%,rgb(37_37_37/0.8)_72%,rgb(37_37_37/0.95)_88%,var(--color-ink)_100%)]" />
      <div className="container-site">
        <h2 data-reveal className="text-center text-[30px] font-light text-white [text-shadow:0_2px_16px_rgb(0_0_0/0.4)] md:text-[38px]">
          {title}
        </h2>
        <div className={`mt-6 grid gap-5 md:mt-8 ${cols}`}>
          {items.map((p, i) => (
            <article
              key={p.key}
              data-reveal
              style={{ "--i": i } as React.CSSProperties}
              className="group flex flex-col overflow-hidden rounded bg-white shadow-[0_18px_40px_-18px_rgb(0_0_0/0.5)]"
            >
              <Link href={p.href} className="relative block aspect-[3/2] overflow-hidden" tabIndex={-1} aria-hidden="true">
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col px-5 pt-5">
                <h3 className="text-[20px]">{p.name}</h3>
                <hr className="my-3 border-[#ddd]" />
                <p className="flex-1 pb-5 text-[14px]">{p.blurb}</p>
              </div>
              <Link href={p.href} className="btn btn-primary rounded-none">
                View {p.short}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
