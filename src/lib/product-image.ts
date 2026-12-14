/** Same product file Fake Store hosts, served from the image CDN when that host is blocked. */
export function mirrorProductImage(image: string): string | null {
  try {
    const url = new URL(image);
    if (url.hostname !== "fakestoreapi.com") return null;
    const file = url.pathname.split("/").pop();
    if (!file) return null;
    return `https://m.media-amazon.com/images/I/${encodeURIComponent(file)}`;
  } catch {
    return null;
  }
}
