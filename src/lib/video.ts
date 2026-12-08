/** Extracts the video ID from any common YouTube URL (or returns the ID itself). */
export function getYouTubeId(input: string): string | null {
  const value = input.trim();
  if (!value) return null;
  if (/^[\w-]{11}$/.test(value)) return value;

  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\.|^m\./, "");

    if (host === "youtu.be") return url.pathname.slice(1, 12) || null;

    if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
      const v = url.searchParams.get("v");
      if (v) return v;
      const match = url.pathname.match(/\/(?:shorts|embed|live|v)\/([\w-]{11})/);
      if (match) return match[1];
    }
  } catch {
    return null;
  }
  return null;
}

/** Extracts the numeric video ID from a TikTok URL (or returns the ID itself). */
export function getTikTokId(input: string): string | null {
  const value = input.trim();
  if (!value) return null;
  if (/^\d{15,25}$/.test(value)) return value;
  const match = value.match(/\/(?:video|photo|v)\/(\d{15,25})/);
  return match ? match[1] : null;
}
