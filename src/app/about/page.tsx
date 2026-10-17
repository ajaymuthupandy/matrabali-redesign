import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Locations from "@/components/Locations";
import PageHero from "@/components/PageHero";
import { Section, SectionHead } from "@/components/Section";
import { groupPhoto } from "@/data/yoga";

export const metadata: Metadata = {
  title: "About Us",
  description: "Matra Bali is a family-run guest house, yoga studio and surf camp in the heart of Canggu, Bali.",
};

const facts = [
  { title: "We live here", text: "The family is on site, so there's always someone to ask." },
  { title: "Fair prices", text: "Clean, comfortable rooms without the Canggu mark-up." },
  { title: "2 km to the beach", text: "Berawa's cafés around the corner, surf and sunset close by." },
];

const places = [
  { name: "Guest House", text: "Garden rooms with private bathrooms, AC and Wi-Fi. Where it all started.", href: "/guest-house" },
  { name: "Pranava Yoga", text: "Four classes a day with our Indonesian teachers, a few steps from the rooms.", href: "/pranava-yoga" },
  { name: "Surf Camp", text: "Private and dorm rooms, a pool and rice paddy views, close to the breaks.", href: "/surf-camp" },
  { name: "Coliving & Coworking", text: "Pool-view rooms and a rooftop workspace that stays open 24 hours.", href: "/coliving-and-coworking-space" },
  { name: "Apartment", text: "A place of your own for longer stays in Canggu.", href: "/apartment-for-rent" },
  { name: "Nyom Nyom Coffee & Vegan", text: "Our café for breakfast, coffee and plant-based food.", href: "https://nyomnyomcoffee.com/", external: true },
];

export default function AboutPage() {
  return (
    <>
      <PageHero image="/images/contents/garden.jpg" position="50% 60%" title="About Matra Bali" lead="A peaceful hideaway in vibrant Canggu, run by our family." />

      <Section>
        <div className="grid items-center gap-8 md:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <div>
            <h2 data-reveal className="text-[30px] font-light md:text-[38px]">
              A family home with the gate left open
            </h2>
            <div data-reveal className="mt-4 space-y-4 text-[16px]">
              <p>
                Matra Bali began as our family&apos;s guest house on Jl. Pantai Berawa: a handful of rooms around a garden of
                palms, tropical plants and a shaded bale. We still live here, and we still look after every guest ourselves.
              </p>
              <p>
                Over the years the house grew a yoga shala, then a surf camp, a coliving space and a café. The
                idea has stayed the same: a quiet, green place to come back to after a day in busy Canggu.
              </p>
            </div>
            <ul className="mt-7 grid gap-5 sm:grid-cols-3">
              {facts.map((f, i) => (
                <li key={f.title} data-reveal style={{ "--i": i } as React.CSSProperties} className="border-t-2 border-accent pt-3">
                  <h3 className="text-[17px] font-medium">{f.title}</h3>
                  <p className="mt-1 text-[14px]">{f.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="relative aspect-[4/5] overflow-hidden rounded md:aspect-auto md:h-[440px]">
            <Image
              src="/contents/media/photos/img1769-7cdf90d39c.jpg"
              alt="The Matra Bali Guest House sign on the garden wall"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover object-[50%_40%]"
            />
          </div>
        </div>
      </Section>

      <section className="grid bg-ink md:grid-cols-2">
        <div className="relative min-h-[300px] md:min-h-[420px]">
          <Image src={groupPhoto} alt="The Pranava Yoga teachers in the shala" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex items-center">
          <div data-reveal className="w-full max-w-[660px] px-4 py-12 sm:px-6 md:px-12 md:py-16">
            <h2 className="text-[30px] font-light text-white md:text-[38px]">The people you&apos;ll meet</h2>
            <p className="mt-3 text-[16px] text-white/70">
              Every teacher at Pranava Yoga is Indonesian, and their practice is rooted in Balinese culture. The same goes
              for the team at the front desk, in the garden and in the kitchen: neighbours, friends and family.
            </p>
            <p className="mt-3 text-[16px] text-white/70">Staying with us? You get 20% off daily yoga classes.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/pranava-yoga" className="btn btn-primary">
                Meet the teachers
              </Link>
              <Link href="/contact" className="btn btn-ghost">
                Say hello
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Section tone="muted">
        <SectionHead title="What we look after" lead="All of it in and around Berawa, Canggu." />
        <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((p, i) => (
            <li key={p.name} data-reveal style={{ "--i": i % 3 } as React.CSSProperties} className="border-t border-line py-5">
              <h3 className="text-[19px]">{p.name}</h3>
              <p className="mt-1 text-[14px]">{p.text}</p>
              {p.external ? (
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-block text-[14px]">
                  Visit the café ↗
                </a>
              ) : (
                <Link href={p.href} className="link mt-2 inline-block text-[14px]">
                  Take a look →
                </Link>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Locations title="We hope to see you soon" />
    </>
  );
}
