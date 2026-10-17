import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Locations from "@/components/Locations";
import PageHero from "@/components/PageHero";
import { Section, SectionHead } from "@/components/Section";
import VideoTile from "@/components/VideoTile";
import gallery from "@/data/photos";
import schedule from "@/data/schedule.json";
import { groupPhoto, passes, styles, teachers, videoId } from "@/data/yoga";

export const metadata: Metadata = {
  title: "Pranava Yoga | Yoga Schedule",
  description:
    "Daily yoga classes next to the rice fields in Canggu with local Balinese and Indonesian teachers. All levels welcome.",
};

const week = schedule.filter((d) => d.day !== "Sunday");
const sunday = schedule.find((d) => d.day === "Sunday")?.classes ?? [];
const slots = [...new Set(week.flatMap((d) => d.classes.map((c) => c.start)))].sort();
const teacherName = (t: string) => (t === "Diaz Diaz" ? "Diaz" : t);
const shala = gallery.yoga.slice(0, 4);

export default function PranavaYogaPage() {
  return (
    <>
      <PageHero
        image="/images/generated/pranava-hero.jpg"
        title="Pranava Yoga"
        lead="Daily classes beside the rice fields, taught by our local teachers."
      >
        <Link href="#schedule" className="btn btn-primary">
          This week&apos;s classes
        </Link>
        <Link href="#passes" className="btn btn-outline">
          Prices
        </Link>
      </PageHero>

      <Section id="passes" reveal>
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded">
            <Image src={groupPhoto} alt="The Pranava Yoga teachers" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="text-[30px] font-light md:text-[38px]">Class passes</h2>
            <p className="mt-3 text-[16px]">Drop in to any class. Every level is welcome.</p>
            <table className="mt-6 w-full text-left text-[15px]">
              <thead>
                <tr className="border-b-2 border-accent text-[12px] tracking-[0.06em] uppercase">
                  <th className="py-2 font-normal" />
                  {passes.columns.map((c) => (
                    <th key={c} className="py-2 text-right font-bold text-ink">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {passes.rows.map((r) => (
                  <tr key={r.label} className="border-b border-line">
                    <th className="py-3 font-normal">{r.label}</th>
                    {r.prices.map((p, i) => (
                      <td key={i} className="py-3 text-right font-heading text-[17px] text-ink">
                        {p}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-[14px]">Staying at Matra? You get 20% off daily classes.</p>
          </div>
        </div>
      </Section>

      <Section tone="muted" id="schedule">
        <SectionHead
          title="This week's classes"
          lead="90-minute classes, Bali time."
          action={
            sunday.length > 0 && (
              <p className="rounded bg-white px-4 py-2.5 text-[14px] ring-1 ring-line">
                <span className="font-bold text-ink">Sunday</span> · {sunday.map((c) => `${c.start} ${c.title} with ${teacherName(c.teacher)}`).join(" · ")}
              </p>
            )
          }
        />

        <div data-reveal className="mt-6 hidden overflow-hidden rounded border border-line bg-white lg:block">
          <table className="w-full table-fixed text-[13.5px]">
            <thead>
              <tr className="bg-ink text-white">
                <th className="w-20 py-3 font-normal" />
                {week.map((d) => (
                  <th key={d.day} className="py-3 font-heading font-normal">
                    {d.day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {slots.map((slot) => (
                <tr key={slot} className="border-t border-line">
                  <th className="bg-muted py-3 font-heading font-normal text-ink">{slot}</th>
                  {week.map((d) => {
                    const c = d.classes.find((x) => x.start === slot);
                    return (
                      <td key={d.day} className="border-l border-line px-4 py-3.5 align-top transition-colors hover:bg-muted">
                        {c && (
                          <>
                            <span className="block leading-snug font-bold text-ink">{c.title}</span>
                            <span className="mt-0.5 block text-[12.5px]">{teacherName(c.teacher)}</span>
                          </>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:hidden">
          {week.map((d) => (
            <div key={d.day} className="rounded border border-line bg-white p-4">
              <h3 className="text-[18px]">{d.day}</h3>
              <ul className="mt-2 divide-y divide-line">
                {d.classes.map((c) => (
                  <li key={c.start} className="flex gap-3 py-2 text-[14px]">
                    <span className="w-12 shrink-0 font-heading text-ink">{c.start}</span>
                    <span>
                      <span className="font-bold text-ink">{c.title}</span>
                      <span className="block text-[12.5px]">{teacherName(c.teacher)}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-10">
          <div data-reveal className="relative min-h-[320px] overflow-hidden rounded">
            <Image src="/images/contents/pranava.jpg" alt="Class at Pranava Yoga" fill sizes="(min-width: 1024px) 420px, 100vw" className="object-cover" />
          </div>
          <div>
            <SectionHead title="Find your style" lead="Teachers adjust every class to your body and your energy that day." />
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {styles.map((s, i) => (
                <li key={s.name} data-reveal style={{ "--i": i % 2 } as React.CSSProperties} className="border-t border-line py-4">
                  <h3 className="text-[18px]">{s.name}</h3>
                  <p className="mt-1 text-[14px]">{s.text}</p>
                </li>
              ))}
              <li data-reveal className="border-t border-line py-4">
                <h3 className="text-[18px]">Not sure where to start?</h3>
                <p className="mt-1 text-[14px]">
                  <Link href="/contact" className="link">
                    Ask us
                  </Link>{" "}
                  and we&apos;ll suggest a class.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <section className="grid grid-cols-2 bg-ink md:grid-cols-4 md:grid-rows-2" aria-label="Inside the shala">
        <div className="relative col-span-2 aspect-video md:row-span-2 md:aspect-auto">
          <VideoTile id={videoId} poster="/images/contents/yoga-video-thumb.jpg" title="Pranava Yoga Bali" />
        </div>
        {shala.map((p) => (
          <div key={p.src} className="relative aspect-square">
            <Image src={p.src} alt={p.alt || "Pranava Yoga shala"} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
          </div>
        ))}
      </section>

      <Section tone="muted">
        <SectionHead title="Our teachers" lead="Every one of them is Indonesian, with practice rooted in Balinese culture." />
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {teachers.map((t, i) => (
            <li key={t.name} data-reveal style={{ "--i": i % 6 } as React.CSSProperties} className="group text-center">
              <div className="relative mx-auto aspect-square w-full max-w-[168px] overflow-hidden rounded-full bg-sand ring-4 ring-white shadow-[0_12px_30px_-16px_rgb(20_40_38/0.5)] transition-shadow group-hover:ring-accent/40">
                <Image
                  src={t.photo}
                  alt={t.name}
                  fill
                  sizes="(min-width: 1024px) 168px, (min-width: 640px) 30vw, 45vw"
                  className="object-cover"
                  style={
                    t.focus
                      ? { objectPosition: "50% 30%", transform: `scale(${t.focus.zoom})`, transformOrigin: `${t.focus.x}% ${t.focus.y}%` }
                      : { transform: "scale(1.04)" }
                  }
                />
              </div>
              <h3 className="mt-3 text-[16px]">{t.name}</h3>
            </li>
          ))}
        </ul>
      </Section>

      <Locations exclude="yoga" />
    </>
  );
}
