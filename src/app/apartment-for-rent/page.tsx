import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Locations from "@/components/Locations";
import MapEmbed from "@/components/MapEmbed";
import PageHero from "@/components/PageHero";
import { Section } from "@/components/Section";
import { contact, maps } from "@/data/site";

export const metadata: Metadata = {
  title: "Apartment for Rent in Canggu",
  description: "Matra Bali Apartment: an apartment for rent in Canggu, Bali, for longer stays.",
};

export default function ApartmentPage() {
  return (
    <>
      <PageHero image="/images/generated/apartment-hero.jpg" position="25% 60%" title="Matra Bali Apartment" lead="Apartment for rent in Canggu." />

      <Section reveal>
        <div className="grid items-center gap-8 md:grid-cols-[5fr_6fr] lg:gap-12">
          <div className="relative aspect-[3/4] overflow-hidden rounded">
            <Image
              src="/images/generated/apartment-living.jpg"
              alt="A light-filled living corner with a rattan chair and palm view"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col">
            <h2 className="text-[30px] font-light md:text-[38px]">Stay longer in Canggu</h2>
            <p className="mt-4 text-[16px]">
              A place of your own for a month or more, run by the same family behind Matra Bali Guest House. Message
              us for availability and monthly rates.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                WhatsApp us
              </a>
              <Link href="/contact" className="btn btn-outline">
                Send a message
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <MapEmbed location={maps.apartment} />
      <Locations />
    </>
  );
}
