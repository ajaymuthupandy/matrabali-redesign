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
import { guestHouseRooms } from "@/data/stays";

export const metadata: Metadata = {
  title: "Guest House in Canggu",
  description: "Affordable, clean and spacious rooms with private bathrooms and a green garden in the heart of Canggu, Bali.",
};

const highlights = [
  { title: "Family-run", text: "We live here too, and look after every guest ourselves." },
  { title: "2 km to the beach", text: "Cafés and restaurants around the corner, surf breaks close by." },
  { title: "Yoga on site", text: "Pranava Yoga's daily classes are a few steps from your room." },
];

export default function GuestHousePage() {
  return (
    <>
      <PageHero
        image="/images/generated/gh-terrace.jpg"
        title="Matra Bali Guest House"
        lead="Comfort that doesn't cost a fortune, in the heart of Canggu."
      />

      <Section reveal>
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="text-[30px] font-light md:text-[38px]">Your home in Canggu</h2>
            <p className="mt-4 text-[16px]">
              Clean rooms, a garden that feels like the jungle and a warm welcome. We keep our prices fair without
              cutting corners on comfort or style.
            </p>
            <ul className="mt-6 grid gap-5 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
              {highlights.map((h) => (
                <li key={h.title} className="border-t-2 border-accent pt-3">
                  <h3 className="text-[17px] font-medium">{h.title}</h3>
                  <p className="mt-1 text-[14px]">{h.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded">
            <Image src="/images/generated/gh-room-garden.jpg" alt="Deluxe room opening onto the garden" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </Section>

      <Section tone="muted" id="rooms">
        <SectionHead title="Rooms & rates" />
        <div className="mt-6 space-y-6">
          {guestHouseRooms.map((room) => (
            <RoomCard key={room.name} room={room} />
          ))}
        </div>
      </Section>

      <Section id="gallery">
        <SectionHead title="Around the house" />
        <div className="mt-6">
          <Gallery photos={gallery["guest-house"]} label="Matra Bali Guest House" />
        </div>
      </Section>

      <MapEmbed location={maps.guestHouse} />
      <Locations exclude="guest-house" />
    </>
  );
}
