import type { Metadata } from "next";
import Image from "next/image";
import Locations from "@/components/Locations";
import MapEmbed from "@/components/MapEmbed";
import PageHero from "@/components/PageHero";
import RoomCard from "@/components/RoomCard";
import { Section, SectionHead } from "@/components/Section";
import { maps } from "@/data/site";
import { colivingRooms, coworkingFacilities, coworkingPerks, extras } from "@/data/stays";

export const metadata: Metadata = {
  title: "Coliving & Coworking Space",
  description:
    "Coliving rooms with pool-view balconies and a rooftop coworking space open 24 hours, 3 km from Echo Beach in Canggu.",
};

function PerkIcon({ name }: { name: "wifi" | "clock" | "view" }) {
  const common = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "wifi")
    return (
      <svg {...common}>
        <path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.6 15.9a5 5 0 0 1 6.8 0" />
        <circle cx="12" cy="19" r="1" fill="currentColor" />
      </svg>
    );
  if (name === "clock")
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M3 19h18M5 19l4.5-7 3 4 2.5-3.5L19 19" />
      <circle cx="16.5" cy="6.5" r="2" />
    </svg>
  );
}

export default function ColivingPage() {
  return (
    <>
      <PageHero
        image="/images/generated/coliving-view.jpg"
        title="Coliving & Coworking"
        lead="Pool-view rooms downstairs, a rooftop desk upstairs. 3 km from Echo Beach."
      />

      <Section tone="muted" id="rooms">
        <SectionHead
          title="Coliving rooms"
          lead="Every room has a balcony over the pool, a desk and a private bathroom."
        />
        <div className="mt-6 space-y-6">
          {colivingRooms.map((room) => (
            <RoomCard key={room.name} room={room} />
          ))}
        </div>
      </Section>

      <section className="grid bg-ink md:grid-cols-2">
        <div className="relative min-h-[300px]">
          <Image src="/images/generated/coworking.jpg" alt="People working in the rooftop coworking space" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div data-reveal className="px-4 py-12 sm:px-6 md:py-16 md:pl-12 lg:pr-[max(24px,calc((100vw-1320px)/2+24px))]">
          <h2 className="text-[30px] font-light text-white md:text-[38px]">Work with a rooftop view</h2>
          <p className="mt-3 text-[16px] text-white/75">A breeze, the rice fields and the ocean on the horizon. Not a bad office.</p>
          <ul className="mt-6 grid gap-5">
            {coworkingPerks.map((p) => (
              <li key={p.title} className="flex items-center gap-4">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <PerkIcon name={p.icon} />
                </span>
                <div>
                  <h3 className="text-[18px] text-white">{p.title}</h3>
                  <p className="text-[14px] text-white/65">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section reveal>
        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="text-[26px] font-light md:text-[32px]">What&apos;s included</h2>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {coworkingFacilities.map((f) => (
                <li key={f} className="flex items-center gap-3 py-3 text-ink">
                  <span className="size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[26px] font-light md:text-[32px]">Extras we can arrange</h2>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {extras.map((e) => (
                <li key={e.item} className="flex flex-wrap justify-between gap-x-4 py-3">
                  <span className="text-ink">{e.item}</span>
                  <span className="text-[14px]">{e.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <MapEmbed location={maps.coliving} />
      <Locations exclude="coliving" />
    </>
  );
}
