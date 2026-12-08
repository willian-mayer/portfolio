"use client";

import { useState } from "react";
import { getYouTubeId } from "@/lib/video";

/**
 * Lightweight YouTube embed: shows the thumbnail first and only loads
 * the real player when clicked, so the page stays fast with 8 videos.
 */
export default function YouTubeCard({ url, index }: { url: string; index: number }) {
  const [playing, setPlaying] = useState(false);
  const id = getYouTubeId(url);

  if (!id) return <EmptySlot label={`YouTube video ${index + 1}`} ratio="aspect-video" />;

  return (
    <div className="group relative aspect-video overflow-hidden rounded-2xl bg-neutral-900 ring-1 ring-white/10">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={`YouTube video ${index + 1}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="absolute inset-0 h-full w-full cursor-pointer"
          aria-label={`Play YouTube video ${index + 1}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-black/30 transition group-hover:bg-black/10" />
          <span className="absolute left-1/2 top-1/2 flex h-14 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-red-600 shadow-lg transition group-hover:scale-110">
            <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-white" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}

export function EmptySlot({ label, ratio }: { label: string; ratio: string }) {
  return (
    <div
      className={`${ratio} flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-4 text-center text-sm text-neutral-500`}
    >
      <span className="font-medium text-neutral-400">{label}</span>
      <span className="text-xs">Add the link in src/data/portfolio.ts</span>
    </div>
  );
}
