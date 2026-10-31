/**
 * Where to go after logging in or signing up: `?next=/w/abc`. Only paths on
 * this site, so a crafted link can't send people somewhere else.
 */
export function safeNext(next: string | string[] | undefined) {
  if (typeof next !== "string" || !next.startsWith("/") || next.startsWith("//") || next.includes("\\")) return "/";
  try {
    const url = new URL(next, "https://wiftly.app");
    return url.origin === "https://wiftly.app" ? url.pathname + url.search : "/";
  } catch {
    return "/";
  }
}

/** The shared wishlist a `next` path points at, if any. */
export function tokenOf(next: string) {
  return /^\/w\/([A-Za-z0-9_-]{1,40})(?:[/?]|$)/.exec(next)?.[1] ?? null;
}

/** "/login?next=…" */
export function withNext(path: string, next: string) {
  return next === "/" ? path : `${path}?next=${encodeURIComponent(next)}`;
}
