import Image from "next/image";
import Link from "next/link";
import Gallery from "@/components/Gallery";
import HeroSlideshow from "@/components/HeroSlideshow";
import Locations from "@/components/Locations";
import { Section, SectionHead } from "@/components/Section";
import gallery from "@/data/photos";
import { passes } from "@/data/yoga";

const reasons = [
  { title: "Run by our family", text: "We live here and look after every guest ourselves." },
  { title: "Fair prices", text: "Comfort, cleanliness and style without the Canggu mark-up." },
  { title: "Open bathrooms", text: "Every room has its own bathroom, AC and fast Wi-Fi." },
  { title: "A real garden", text: "Palms, tropical plants and a shaded bale to read in." },
];

// A mix from all three places, starting with the guest house sign.
const g = gallery;
const mix = [g["guest-house"][0], g.yoga[1], g["surf-camp"][0], g["guest-house"][6], g.yoga[3], g["surf-camp"][3], g["guest-house"][5], g.yoga[5], g["surf-camp"][6], ...g["guest-house"].slice(7)];

export default function Home() {
  return (
    <>
      <HeroSlideshow />

      <Section tone="muted">
        <div className="grid items-stretch gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
          <div data-reveal className="relative min-h-[340px] overflow-hidden rounded sm:min-h-[440px]">
            <Image
              src="/images/contents/girl.jpg"
              alt="A girl running up the garden path at Matra Bali"
              fill
              sizes="(min-width: 1024px) 620px, 100vw"
              className="object-cover object-[50%_45%]"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h2 data-reveal className="text-[30px] font-light md:text-[38px]">
              Make yourself at home
            </h2>
            <p data-reveal className="mt-3 text-[16px]">
              Spacious rooms opening onto the garden, a short walk from the cafés of Berawa.
            </p>
            <ul className="mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {reasons.map((r, i) => (
                <li key={r.title} data-reveal style={{ "--i": i } as React.CSSProperties} className="border-l-2 border-accent pl-4">
                  <h3 className="text-[17px] font-medium">{r.title}</h3>
                  <p className="mt-1 text-[14px]">{r.text}</p>
                </li>
              ))}
            </ul>
            <div data-reveal className="mt-6">
              <Link href="/guest-house" className="btn btn-primary">
                View the guest house
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <section className="grid bg-ink md:grid-cols-2">
        <div className="relative min-h-[340px] md:order-2">
          <Image src="/images/generated/pranava-hero.jpg" alt="Class at Pranava Yoga" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex items-center">
          <div data-reveal className="w-full px-4 py-12 sm:px-6 md:ml-auto md:max-w-[660px] md:py-16 md:pr-12">
            <h2 className="text-[30px] font-light text-white md:text-[38px]">Yoga next to the rice fields</h2>
            <p className="mt-3 text-[16px] text-white/70">
              Pranava Yoga runs four classes a day with our local teachers. Drop in, any level.
            </p>
            <div className="mt-7 grid grid-cols-3 gap-px overflow-hidden rounded bg-white/10">
              {passes.columns.map((c, i) => (
                <div key={c} className="bg-ink px-4 py-4">
                  <p className="font-heading text-[24px] font-light text-white">{passes.rows[0].prices[i]}</p>
                  <p className="text-[12.5px] text-white/55">{c}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/pranava-yoga#schedule" className="btn btn-primary">
                See the schedule
              </Link>
              <Link href="/pranava-yoga" className="btn btn-ghost">
                Meet the teachers
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Section>
        <SectionHead title="A look around" lead="The guest house, the surf camp and the yoga shala." />
        <div className="mt-6">
          <Gallery photos={mix} label="Matra Bali" />
        </div>
      </Section>

      <Locations />
    </>
  );
}
