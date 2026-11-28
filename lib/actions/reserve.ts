"use server";

import { revalidatePath } from "next/cache";
import { api, ApiError, EMAIL_UNVERIFIED } from "../api";
import { isVerified, requireSession } from "../session";
import { SHARE_TOKEN } from "../wishlist";

/**
 * Reserving a wish on the website: the same rules as the app. A friend
 * reserves it so nobody else pays for it or buys it, then marks it bought
 * (it's granted) or cancels (it's available again). The server decides how
 * long the hold lasts.
 */

export type ReserveResult = { error: string } | null;

const ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SIGNED_OUT = "You’ve been logged out. Log in again to reserve this.";
const UNVERIFIED = "Confirm your email first: enter the code we sent you.";

async function call(
  token: string,
  wishId: string,
  path: string,
  method: "POST" | "DELETE",
  body?: unknown,
): Promise<ReserveResult> {
  if (!ID.test(wishId) || !SHARE_TOKEN.test(token)) return { error: "We couldn’t find this wish." };
  const session = await requireSession();
  if (!session) return { error: SIGNED_OUT };
  if (!isVerified(session.user)) return { error: UNVERIFIED };
  try {
    await api(`/wishes/${wishId}/reservation${path}`, { method, body, token: session.token });
  } catch (e) {
    if (e instanceof ApiError) return { error: e.code === EMAIL_UNVERIFIED ? UNVERIFIED : e.message };
    console.error(e);
    return { error: "Something went wrong. Please try again." };
  } finally {
    revalidatePath(`/w/${token}`);
  }
  return null;
}

/** Reserve it. `showName`: the owner sees who reserved it (otherwise "A friend"). */
export async function reserveWish(token: string, wishId: string, showName: boolean) {
  return call(token, wishId, "", "POST", { show_name: Boolean(showName) });
}

export async function cancelReservation(token: string, wishId: string) {
  return call(token, wishId, "", "DELETE");
}

/** Keep a 10-day hold for another 10 days (once, near its end). */
export async function extendReservation(token: string, wishId: string) {
  return call(token, wishId, "/extend", "POST");
}

/** "I've bought it": the wish is granted. */
export async function markBought(token: string, wishId: string) {
  return call(token, wishId, "/bought", "POST");
}
