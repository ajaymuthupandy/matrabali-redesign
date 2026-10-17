import Image from "next/image";

/**
 * The original site's hero: a full-bleed photo with a white text card sitting on it.
 * On phones the card overlaps the bottom of the photo instead.
 */
export default function PageHero({
  image,
  title,
  lead,
  children,
  position = "center",
  align = "right",
}: {
  image: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
  position?: string;
  align?: "left" | "right";
}) {
  return (
    <section className="relative isolate bg-white md:bg-ink">
      <div className="relative h-[360px] sm:h-[420px] md:absolute md:inset-0 md:h-auto">
        <Image
          src={image}
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: position }}
        />
        {/* Only darkens the strip under the nav so the photo keeps its colour. */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/45 to-transparent" />
      </div>

      <div className="container-site relative -mt-20 pb-2 md:mt-0 md:flex md:min-h-[500px] md:items-end md:pt-36 md:pb-10">
        <div
          data-reveal
          className={`rounded bg-white p-7 shadow-[0_24px_60px_-20px_rgb(20_40_38/0.35)] md:max-w-[460px] md:p-10 ${
            align === "right" ? "md:ml-auto" : ""
          }`}
        >
          <h1 className="text-[32px] leading-[1.1] font-light md:text-[42px]">{title}</h1>
          <span className="mt-4 block h-0.5 w-12 bg-accent" aria-hidden="true" />
          {lead && <p className="mt-4 text-[16px]">{lead}</p>}
          {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}
