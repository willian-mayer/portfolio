/**
 * Helpers to build the URLs each video card needs.
 *
 * If the video is hosted on Cloudinary (res.cloudinary.com), the preview clip
 * and the cover image are generated automatically from the same link:
 *   - preview: first 6 seconds, small and silent (loads fast)
 *   - poster:  a frame from the video, as a .jpg
 * For any other link (or a file in /public/videos) the full video is used.
 */

const CLOUDINARY = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/video\/upload\/)(.+)$/;

function isCloudinary(url: string) {
  return CLOUDINARY.test(url);
}

function cloudinaryTransform(url: string, transform: string, ext?: string) {
  const match = url.match(CLOUDINARY);
  if (!match) return url;
  let rest = match[2];
  if (ext) rest = rest.replace(/\.[a-z0-9]+$/i, "") + `.${ext}`;
  return `${match[1]}${transform}/${rest}`;
}

/** Short, light, silent clip used for the autoplay preview. */
export function getPreviewUrl(video: string) {
  if (isCloudinary(video)) return cloudinaryTransform(video, "so_0,du_6,w_480,q_auto,ac_none", "mp4");
  return video;
}

/** Full-quality video for the player (with sound). */
export function getFullUrl(video: string) {
  if (isCloudinary(video)) return cloudinaryTransform(video, "q_auto");
  return video;
}

/** Cover image: the one you set, or a frame taken from the video. */
export function getPosterUrl(video: string, poster?: string) {
  if (poster) return poster;
  if (isCloudinary(video)) return cloudinaryTransform(video, "so_1,w_480,q_auto", "jpg");
  return undefined;
}
