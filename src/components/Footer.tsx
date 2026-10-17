import Image from "next/image";
import Link from "next/link";
import { contact, footerAddresses } from "@/data/site";
import Year from "./Year";

/** Compact footer; same 16px type as the header menu. */
export default function Footer() {
  return (
    <footer className="bg-ink text-[16px] leading-relaxed text-white/65">
      <div className="container-site grid gap-x-8 gap-y-5 py-8 sm:grid-cols-2 md:py-9 lg:grid-cols-[auto_1fr_1fr_1fr] lg:gap-x-12">
        <div className="flex items-center gap-5 sm:col-span-2 lg:col-span-1 lg:flex-col lg:items-start lg:gap-3">
          <Link href="/" aria-label="Matra Bali home">
            <Image src="/images/logo-green.png" alt="Matra" width={320} height={252} className="h-[52px] w-auto" />
          </Link>
          <a
            href={contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-bold text-accent hover:text-white"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.3Z" />
            </svg>
            WhatsApp us
          </a>
        </div>

        {footerAddresses.map((a) => (
          <div key={a.title}>
            <h2 className="text-[16px] font-medium text-white">{a.title}</h2>
            <p className="mt-1.5">{a.lines.join(", ")}</p>
            <p className="mt-1">
              {a.phones.map((p, i) => (
                <span key={p}>
                  {i > 0 && <span className="px-1.5 text-white/30">·</span>}
                  <a href={`tel:${p.replace(/\s/g, "")}`} className="whitespace-nowrap hover:text-accent">
                    {p}
                  </a>
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © <Year /> Matra Bali Guest House
          </span>
          <div className="flex gap-6">
            <a href={`mailto:${contact.email}`} className="hover:text-accent">
              {contact.email}
            </a>
            <Link href="/contact" className="hover:text-accent">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
