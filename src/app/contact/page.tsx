import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import MapEmbed from "@/components/MapEmbed";
import PageHero from "@/components/PageHero";
import { Section } from "@/components/Section";
import { contact, maps } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Visit us in Canggu, Bali, or send us a message about rooms, the surf camp, coliving or yoga.",
};

const details = [
  { label: "Phone & WhatsApp", value: contact.phone, href: contact.phoneHref },
  { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { label: "Address", value: contact.address },
];

export default function ContactPage() {
  return (
    <>
      <PageHero image="/images/generated/contact-hero.jpg" position="15% 65%" title="Get in touch" lead="Visit us in Bali, or send a message and we'll reply soon." />

      <Section reveal>
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr] lg:gap-12">
          <ContactForm />
          <aside className="flex flex-col rounded bg-ink p-7 text-white/70">
            <dl className="flex-1 space-y-5">
              {details.map((d) => (
                <div key={d.label}>
                  <dt className="text-[12px] tracking-[0.08em] text-white/50 uppercase">{d.label}</dt>
                  <dd className="mt-1 text-[15px] text-white">
                    {d.href ? (
                      <a href={d.href} className="hover:text-accent">
                        {d.value}
                      </a>
                    ) : (
                      d.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-7">
              Chat on WhatsApp
            </a>
          </aside>
        </div>
      </Section>

      <MapEmbed location={maps.guestHouse} />
    </>
  );
}
