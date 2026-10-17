import Image from "next/image";
import Link from "next/link";
import type { Room } from "@/data/stays";

export default function RoomCard({ room }: { room: Room }) {
  return (
    <article data-reveal className="grid overflow-hidden rounded bg-white shadow-[0_14px_40px_-22px_rgb(20_40_38/0.45)] ring-1 ring-black/5 md:grid-cols-[340px_1fr] lg:grid-cols-[380px_1fr_270px]">
      <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[280px]">
        <Image src={room.image} alt={room.name} fill sizes="(min-width: 1024px) 380px, (min-width: 768px) 340px, 100vw" className="object-cover" />
      </div>

      <div className="p-6 md:p-7">
        <h3 className="text-[24px] font-light">{room.name}</h3>
        <p className="mt-2">{room.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {room.features.map((f) => (
            <li key={f} className="rounded-full bg-muted px-3 py-1 text-[12.5px] text-ink ring-1 ring-line">
              {f}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col border-t border-line bg-muted p-6 md:col-span-2 lg:col-span-1 lg:border-t-0 lg:border-l">
        <div className="flex-1">
        {room.rates ? (
          <>
            <p className="text-[13px] tracking-[0.06em] uppercase">From</p>
            <p className="font-heading text-[26px] text-ink">
              {room.from}
              <span className="text-[14px] text-body"> / night</span>
            </p>
            <dl className="mt-3 space-y-1 text-[14px]">
              {room.rates.map((r) => (
                <div key={r.label} className="flex justify-between gap-3">
                  <dt>{r.label}</dt>
                  <dd className="text-right text-ink">{r.price}</dd>
                </div>
              ))}
            </dl>
            {room.note && <p className="mt-3 text-[12.5px] leading-snug">{room.note}</p>}
          </>
        ) : (
          <>
            <p className="font-heading text-[22px] text-ink">Rates on request</p>
            <p className="mt-2 text-[14px]">Tell us your dates and we&apos;ll send our best price.</p>
          </>
        )}
        </div>
        <Link href="/contact" className="btn btn-primary mt-5">
          Check availability
        </Link>
      </div>
    </article>
  );
}
