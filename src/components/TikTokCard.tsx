import { getTikTokId } from "@/lib/video";
import { EmptySlot } from "./YouTubeCard";

/** Embeds a TikTok video with TikTok's official embed player. */
export default function TikTokCard({ url, index }: { url: string; index: number }) {
  const id = getTikTokId(url);

  if (!id) return <EmptySlot label={`TikTok video ${index + 1}`} ratio="aspect-[9/16]" />;

  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-neutral-900 ring-1 ring-white/10">
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`https://www.tiktok.com/player/v1/${id}?rel=0&description=0&music_info=0`}
        title={`TikTok video ${index + 1}`}
        loading="lazy"
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
