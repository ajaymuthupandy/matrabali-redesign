"use client";

import Image from "next/image";
import { useState } from "react";

export default function VideoTile({ id, poster, title }: { id: string; poster: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        className="absolute inset-0 size-full"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label={`Play video: ${title}`}>
      <Image src={poster} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      <span className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/40" />
      <span className="absolute top-1/2 left-1/2 flex size-18 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-lg transition-transform group-hover:scale-110">
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" className="ml-1 text-accent-strong">
          <path d="M6 4l14 8-14 8z" fill="currentColor" />
        </svg>
      </span>
    </button>
  );
}
