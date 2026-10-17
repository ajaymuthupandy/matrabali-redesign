import { contact, type MapLocation } from "@/data/site";

/** Framed map with an address card: overlaid on desktop, stacked under the map on mobile. */
export default function MapEmbed({ location, tone = "muted" }: { location: MapLocation; tone?: "muted" | "white" }) {
  const { name, coords, address, phone } = location;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${coords}`;
  const phoneHref = `tel:${phone.replace(/[^+\d]/g, "")}`;

  return (
    <section className={`${tone === "muted" ? "bg-muted" : "bg-white"} py-10 md:py-12`}>
      <div className="container-site" data-reveal>
        <div className="group relative overflow-hidden rounded-lg bg-line shadow-[0_24px_50px_-28px_rgb(0_0_0/0.45)] ring-1 ring-black/5">
          <iframe
            title={`Map of ${name}`}
            src={`https://www.google.com/maps?q=${coords}&hl=en&z=16&output=embed`}
            className="h-[300px] w-full border-0 [filter:grayscale(0.45)_sepia(0.08)_contrast(1.02)] transition-[filter] duration-500 group-hover:[filter:none] md:h-[460px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          <div className="bg-white p-6 md:absolute md:top-6 md:left-6 md:w-[340px] md:rounded md:p-7 md:shadow-[0_18px_40px_-18px_rgb(0_0_0/0.4)]">
            <p className="text-[12px] font-bold tracking-[0.12em] text-accent-strong uppercase">Find us</p>
            <h2 className="mt-2 text-[24px] font-light md:text-[26px]">{name}</h2>

            <dl className="mt-5 space-y-4 text-[15px]">
              <div className="flex gap-3">
                <dt className="sr-only">Address</dt>
                <PinIcon />
                <dd className="text-ink">{address}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="sr-only">Phone</dt>
                <PhoneIcon />
                <dd>
                  <a href={phoneHref} className="text-ink hover:text-accent-strong">
                    {phone}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href={directions} target="_blank" rel="noopener noreferrer" className="btn btn-primary flex-1 whitespace-nowrap">
                Get directions
              </a>
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-outline flex-1 whitespace-nowrap">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-0.5 size-5 shrink-0 fill-none stroke-accent-strong stroke-[1.6]">
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-0.5 size-5 shrink-0 fill-none stroke-accent-strong stroke-[1.6]">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  );
}
