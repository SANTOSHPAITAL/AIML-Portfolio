// Keep external URLs and page-local fragments intact.
export function sitePath(url: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return url.startsWith("/") && !url.startsWith("//") ? base + url : url;
}
