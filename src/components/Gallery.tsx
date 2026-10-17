"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export type Photo = { src: string; alt: string; width: number; height: number };

/** Mosaic of the first 9 photos with a keyboard-friendly lightbox over all of them. */
export default function Gallery({ photos, label }: { photos: Photo[]; label: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, step]);

  const current = index === null ? null : photos[index];

  return (
    <>
      {/* 1 large (2x2) + 8 small = 12 cells: fills 4, 3 or 2 columns exactly. */}
      <ul className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
        {photos.slice(0, 9).map((p, i) => (
          <li key={p.src} data-reveal style={{ "--i": i % 4 } as React.CSSProperties} className={i === 0 ? "col-span-2 row-span-2" : ""}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block aspect-square w-full overflow-hidden rounded-sm bg-line"
              aria-label={`Open photo ${i + 1} of ${photos.length}`}
            >
              <Image
                src={p.src}
                alt={p.alt || label}
                fill
                sizes={i === 0 ? "(min-width: 1024px) 580px, (min-width: 768px) 66vw, 100vw" : "(min-width: 1024px) 290px, (min-width: 768px) 33vw, 50vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-ink/0 transition-colors group-hover:bg-ink/15" />
              {i === 8 && photos.length > 9 && (
                <span className="absolute inset-0 flex items-center justify-center bg-ink/55 font-heading text-[20px] text-white">
                  +{photos.length - 9} more
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={label}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          onClick={close}
        >
          <div className="relative h-full max-h-[85vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={current.src} alt={current.alt || label} fill sizes="100vw" className="object-contain" />
          </div>
          <button type="button" onClick={close} className="absolute top-4 right-4 size-11 text-3xl text-white" aria-label="Close">
            ×
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="absolute left-2 size-12 text-4xl text-white/80 hover:text-white md:left-6"
            aria-label="Previous photo"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="absolute right-2 size-12 text-4xl text-white/80 hover:text-white md:right-6"
            aria-label="Next photo"
          >
            ›
          </button>
          <p className="absolute bottom-4 text-[13px] text-white/70">
            {index! + 1} / {photos.length}
          </p>
        </div>
      )}
    </>
  );
}
