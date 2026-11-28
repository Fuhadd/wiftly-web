import { cache } from "react";
import { API_URL } from "./api";
import { tokenOf } from "./next-path";
import { site } from "./site";

/** Shared wishlists come from the Wiftly API's public share endpoint (GET /wishlists/shared/<token>). */

export type SharedWish = {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  admin_price: string | null;
  estimated_price: string | null;
  price_status: "pending" | "priced";
  // USD friends have paid that the owner confirmed, and still waiting to be.
  funded_amount: string;
  pending_amount?: string;
  status: "open" | "funded" | "purchased" | "delivered";
  sort_order: number;
  // Set while a friend has reserved it to buy themselves. Anonymous visitors
  // never learn who; a signed-in visitor learns whether it's theirs.
  reservation?: SharedReservation | null;
};

export type SharedReservation = {
  expires_at: string;
  created_at?: string;
  /** The signed-in visitor reserved it. */
  is_mine?: boolean;
  /** A 10-day hold near its end that hasn't been extended yet. */
  can_extend?: boolean;
  held_for_date?: boolean;
};

export type SharedWishlist = {
  id: string;
  title: string;
  occasion: string;
  occasion_date: string | null; // YYYY-MM-DD
  owner: { id: string; username: string; full_name: string | null; avatar_url: string | null };
  wishes: SharedWish[];
  share_token: string;
  ngn_per_usd: string | null;
};

export const SHARE_TOKEN = /^[A-Za-z0-9_-]{1,40}$/;

/**
 * The wishlist, or null if the link is wrong or the list isn't public. Cached
 * per request. With the visitor's access token, reservations say whether
 * they're the visitor's own.
 */
export const getSharedWishlist = cache(async (token: string, accessToken?: string): Promise<SharedWishlist | null> => {
  if (!SHARE_TOKEN.test(token)) return null;
  const res = await fetch(`${API_URL}/wishlists/shared/${token}`, {
    cache: "no-store",
    headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined,
    signal: AbortSignal.timeout(8000),
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Wiftly API returned ${res.status} for a shared wishlist`);
  const wishlist: SharedWishlist = await res.json();
  wishlist.wishes.sort((a, b) => a.sort_order - b.sort_order);
  return wishlist;
});

export function shareUrl(token: string) {
  return `https://wiftly.app/w/${token}`;
}

/** Opens the app straight on this wishlist (works in in-app browsers too). */
export function appUrl(token: string) {
  return `${site.app.scheme}://app/w/${token}`;
}

export function ownerName(w: SharedWishlist) {
  return w.owner.full_name?.trim() || w.owner.username;
}

export function firstName(w: SharedWishlist) {
  return ownerName(w).split(/\s+/)[0];
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/** Friends have covered it (or it's been gifted). Nothing more to pay. */
export function isGifted(wish: SharedWish) {
  return wish.status === "funded" || wish.status === "delivered";
}

/** A friend is buying it themselves: nobody else can pay for it for now. */
export function isReserved(wish: SharedWish) {
  return !isGifted(wish) && Boolean(wish.reservation);
}

/** The signed-in visitor is the one buying it. */
export function isReservedByMe(wish: SharedWish) {
  return isReserved(wish) && Boolean(wish.reservation?.is_mine);
}

/** Friends have put money towards it (confirmed or on its way), so it can't be reserved. */
export function hasMoneyIn(wish: SharedWish) {
  return Number(wish.funded_amount ?? 0) > 0 || Number(wish.pending_amount ?? 0) > 0;
}

/** The admin's price if set, otherwise the owner's estimate, in USD. */
export function priceOf(wish: SharedWish) {
  const amount = Number(wish.admin_price ?? wish.estimated_price ?? NaN);
  return amount > 0 ? amount : null;
}

/** "$80 of $249 raised" (from $0), with how far along it is (0–1) and money on its way. */
export function wishProgress(wish: SharedWish) {
  const price = priceOf(wish);
  const funded = Number(wish.funded_amount ?? 0);
  const pending = Number(wish.pending_amount ?? 0);
  if (price === null || isGifted(wish)) return null;
  return {
    label: `${usd.format(funded)} of ${usd.format(price)} raised`,
    funded: Math.min(funded / price, 1),
    withPending: Math.min((funded + pending) / price, 1),
  };
}

/**
 * What's left to pay, in USD, counting money on its way as paid so nobody
 * pays for the same part twice. Null until it has a price.
 */
export function remainingOf(wish: SharedWish) {
  const price = priceOf(wish);
  if (price === null) return null;
  const left = price - Number(wish.funded_amount ?? 0) - Number(wish.pending_amount ?? 0);
  return Math.min(Math.max(left, 0), price);
}

/** For the login and sign-up pages: the wishlist someone's gifting from, if `next` is one. */
export async function wishlistFromNext(next: string) {
  const token = tokenOf(next);
  if (!token) return null;
  const wishlist = await getSharedWishlist(token).catch(() => null);
  return wishlist && { first: firstName(wishlist), title: wishlist.title, token };
}

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const ngn = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });

/** "$249" and "≈ ₦338,640", using Wiftly's price when set, else the owner's estimate. */
export function wishPrice(wish: SharedWish, ngnPerUsd: string | null) {
  const amount = priceOf(wish);
  if (amount === null) return null;
  const rate = ngnPerUsd ? Number(ngnPerUsd) : NaN;
  return {
    usd: usd.format(amount),
    ngn: rate > 0 ? `≈ ${ngn.format(amount * rate)}` : null,
  };
}

function lagosToday() {
  const now = new Date(Date.now() + site.draw.utcOffset * 3600_000);
  return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
}

function utcDate(dateStr: string) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

/** "Dec 26", or null without a date. */
export function occasionDay(dateStr: string | null) {
  if (!dateStr) return null;
  return utcDate(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
}

/** Whole days until the occasion (0 on the day), or null without a date or once it's passed. */
export function daysUntil(dateStr: string | null) {
  if (!dateStr) return null;
  const days = Math.round((utcDate(dateStr).getTime() - lagosToday()) / 86_400_000);
  return days < 0 ? null : days;
}

/**
 * How long a reservation made now would last, as the server works it out:
 * until the occasion plus 3 days if it's still ahead, otherwise 10 days.
 */
export function holdLabel(dateStr: string | null) {
  if (dateStr && daysUntil(dateStr) !== null) {
    const until = new Date(utcDate(dateStr).getTime() + 3 * 86_400_000);
    return `Held until ${until.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })}`;
  }
  return "Held for 10 days";
}

/** "28 Dec" from an ISO timestamp. */
export function shortDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
}

/** "Oct 23 · 5 days to go", counted in Lagos time. Null when the list has no date. */
export function occasionLabel(dateStr: string | null) {
  if (!dateStr) return null;
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  const lagosNow = new Date(Date.now() + site.draw.utcOffset * 3600_000);
  const today = Date.UTC(lagosNow.getUTCFullYear(), lagosNow.getUTCMonth(), lagosNow.getUTCDate());
  const days = Math.round((date.getTime() - today) / 86_400_000);
  const day = date.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
  if (days < 0) return day;
  if (days === 0) return `${day} · Today!`;
  return `${day} · ${days} ${days === 1 ? "day" : "days"} to go`;
}
