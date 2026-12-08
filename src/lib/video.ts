/** Extracts the numeric video ID from a TikTok URL (or returns the ID itself). */
export function getTikTokId(input: string): string | null {
  const value = input.trim();
  if (!value) return null;
  if (/^\d{15,25}$/.test(value)) return value;
  const match = value.match(/\/(?:video|photo|v)\/(\d{15,25})/);
  return match ? match[1] : null;
}
