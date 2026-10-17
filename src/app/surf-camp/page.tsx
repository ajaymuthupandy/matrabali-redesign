import type { Metadata } from "next";
import Image from "next/image";
import Gallery from "@/components/Gallery";
import Locations from "@/components/Locations";
import MapEmbed from "@/components/MapEmbed";
import PageHero from "@/components/PageHero";
import RoomCard from "@/components/RoomCard";
import { Section, SectionHead } from "@/components/Section";
import gallery from "@/data/photos";
import { maps } from "@/data/site";
import { surfCampRooms } from "@/data/stays";

export const metadata: Metadata = {
  title: "Surf Camp",
  description: "Family-run surf camp in the heart of Canggu, minutes from Berawa, Batu Bolong, Old Man's and Echo Beach.",
};

const breaks = ["Berawa", "Batu Bolong", "Old Man's", "Echo Beach"];

export default function SurfCampPage() {
  return (
    <>
      <PageHero
        image="/images/generated/surfcamp-hero.jpg"
        position="30% 60%"
        title="Matra Bali Surf Camp"
        lead="Family-run, in the heart of Canggu, a few minutes from the waves."
      />

      <Section reveal>
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
          <div className="relative aspect-[3/2] overflow-hidden rounded md:order-2">
            <Image src="/images/generated/sc-pool.jpg" alt="Matra Bali Surf Camp" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="text-[30px] font-light md:text-[38px]">Surf in the morning, yoga at sunset</h2>
            <p className="mt-4 text-[16px]">
              Paddle out at the best breaks in Canggu, then come back to a pool, the rice fields and a room that
              feels like home.
            </p>
            <p className="mt-6 text-[12px] font-bold tracking-[0.08em] text-ink uppercase">Minutes from the breaks</p>
            <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-2">
              {breaks.map((b) => (
                <li key={b} className="flex items-center gap-2.5 rounded border border-line px-3 py-3">
                  <span className="size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span className="font-heading text-[15px] leading-tight text-ink">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="muted" id="rooms">
        <SectionHead title="Rooms & rates" />
        <div className="mt-6 space-y-6">
          {surfCampRooms.map((room) => (
            <RoomCard key={room.name} room={room} />
          ))}
        </div>
      </Section>

      <Section id="gallery">
        <SectionHead title="Around the camp" />
        <div className="mt-6">
          <Gallery photos={gallery["surf-camp"]} label="Matra Bali Surf Camp" />
        </div>
      </Section>

      <MapEmbed location={maps.surfCamp} />
      <Locations exclude="surf-camp" />
    </>
  );
}
