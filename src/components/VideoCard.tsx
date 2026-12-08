"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { getFullUrl, getPosterUrl, getPreviewUrl } from "@/lib/video";
import EmptySlot from "./EmptySlot";

export type WorkItem = { video: string; poster?: string; tiktok?: string; title?: string };

/**
 * Shows a silent looping preview while the card is on screen (nothing is
 * downloaded until the card is near the viewport). Clicking opens the full
 * video with sound in a lightbox.
 */
export default function VideoCard({ item, index }: { item: WorkItem; index: number }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [open, setOpen] = useState(false);

  const hasVideo = Boolean(item.video?.trim());
  const poster = hasVideo ? getPosterUrl(item.video, item.poster) : undefined;

  const [inView, setInView] = useState(false);

  // Load the preview only when the card gets close to the screen
  // and keep track of whether it is actually visible.
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || !hasVideo) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
        setInView(entry.intersectionRatio >= 0.4);
      },
      { threshold: [0, 0.4, 0.6, 1], rootMargin: "200px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasVideo]);

  // Play the silent preview while visible, pause it when it scrolls away
  // or while the full video is open.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !near) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (inView && !open && !reduceMotion) video.play().catch(() => {});
    else video.pause();
  }, [near, inView, open]);

  if (!hasVideo) return <EmptySlot label={`Video ${index + 1}`} ratio="aspect-[9/16]" />;

  return (
    <>
      <div
        ref={wrapperRef}
        className="group relative aspect-[9/16] overflow-hidden rounded-2xl bg-neutral-900 ring-1 ring-white/10"
      >
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
          src={near ? getPreviewUrl(item.video) : undefined}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
        />

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="absolute inset-0 flex cursor-pointer items-center justify-center bg-gradient-to-t from-black/60 via-transparent to-transparent"
          aria-label={`Play ${item.title ?? `video ${index + 1}`}`}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/40 backdrop-blur-md transition group-hover:scale-110 group-hover:bg-white/30">
            <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-white" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>

        {(item.title || item.tiktok) && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3">
            {item.title ? (
              <span className="line-clamp-2 text-sm font-medium text-white drop-shadow">{item.title}</span>
            ) : (
              <span />
            )}
            {item.tiktok && <TikTokLink href={item.tiktok} small />}
          </div>
        )}
      </div>

      {open && createPortal(<Lightbox item={item} poster={poster} onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}

function Lightbox({ item, poster, onClose }: { item: WorkItem; poster?: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-black/90 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
        aria-label="Close"
      >
        ×
      </button>
      <video
        className="max-h-[80vh] w-auto max-w-full rounded-2xl bg-black"
        style={{ aspectRatio: "9 / 16" }}
        src={getFullUrl(item.video)}
        poster={poster}
        controls
        autoPlay
        playsInline
        onClick={(e) => e.stopPropagation()}
      />
      {item.tiktok && (
        <div onClick={(e) => e.stopPropagation()}>
          <TikTokLink href={item.tiktok} />
        </div>
      )}
    </div>
  );
}

function TikTokLink({ href, small = false }: { href: string; small?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className={`pointer-events-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-black/60 font-medium text-white ring-1 ring-white/20 backdrop-blur hover:bg-black/80 ${
        small ? "px-2.5 py-1 text-xs" : "px-5 py-2.5 text-sm"
      }`}
    >
      <svg viewBox="0 0 24 24" className={small ? "h-3.5 w-3.5 fill-white" : "h-4 w-4 fill-white"} aria-hidden>
        <path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2V2h-3.4v13.4a2.9 2.9 0 1 1-2-2.7V9.2a6.3 6.3 0 1 0 5.4 6.2V8.6a8.2 8.2 0 0 0 4.8 1.5V6.7h-1z" />
      </svg>
      {small ? "TikTok" : "View on TikTok"}
    </a>
  );
}
