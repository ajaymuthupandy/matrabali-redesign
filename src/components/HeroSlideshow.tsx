"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  { src: "/images/generated/garden.jpg", caption: "The garden" },
  { src: "/images/generated/gh-terrace.jpg", caption: "Deluxe room terrace" },
  { src: "/images/generated/sc-pool.jpg", caption: "The pool" },
  { src: "/images/generated/pranava-hero.jpg", caption: "Morning class" },
];

const INTERVAL = 6000;

export default function HeroSlideshow() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setActive((i) => (i + 1) % slides.length);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Matra Bali"
      className="relative isolate flex h-[100svh] max-h-[1000px] min-h-[600px] items-end overflow-hidden bg-ink"
    >
      {slides.map((s, i) => (
        <div
          key={s.src}
          aria-hidden={i !== active}
          className={`absolute inset-0 -z-20 transition-opacity duration-[1400ms] ease-out ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={s.src}
            alt=""
            fill
            preload={i === 0}
            sizes="100vw"
            className={`object-cover ${i === active ? "animate-kenburns" : ""}`}
          />
        </div>
      ))}
      {/* Darkens the nav strip and the text corner only, so the photos keep their colour. */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(0_0_0/0.5),transparent_22%),linear-gradient(to_top_right,rgb(0_0_0/0.8),rgb(0_0_0/0.35)_50%,transparent_75%)]" />

      <div className="container-site pb-10 md:pb-14">
        <div className="max-w-2xl">
          <h1 className="text-[44px] leading-[1.02] font-light text-white [text-shadow:0_2px_24px_rgb(0_0_0/0.35)] md:text-[76px]">
            Welcome to Matra Bali
          </h1>
          <p className="mt-6 max-w-lg text-[17px] text-white/90 [text-shadow:0_1px_12px_rgb(0_0_0/0.5)] md:text-[19px]">
            A peaceful hideaway in vibrant Canggu, where comfort doesn&apos;t cost a fortune.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/guest-house" className="btn btn-primary">
              See the rooms
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
