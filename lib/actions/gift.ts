"use server";

import { api, ApiError } from "../api";
import { isCurrency, type Rates } from "../money";
import { isVerified, requireSession } from "../session";

/**
 * Gifting on the website: the same bank-transfer flow as the app. You see
 * the owner's bank details, pay from your own bank, then say "I've sent it".
 * They confirm it arrived. Wiftly never holds the money.
 */

export type BankAccount = {
  id: string;
  currency_code: string;
  bank_name: string;
  account_holder_name: string;
  account_number: string;
  extra_details: string | null;
};

export type GiftSetup =
  | { accounts: BankAccount[]; rates: Rates | null }
  | { blocked: string } // e.g. "Sarah only shares bank details with friends."
  | { signedOut: true };

const ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SIGNED_OUT = "You’ve been logged out. Log in again to send your gift.";
const UNVERIFIED = "Confirm your email first: enter the code we sent you.";

function message(e: unknown) {
  if (e instanceof ApiError) return e.message;
  console.error(e);
  return "Something went wrong. Please try again.";
}

/** The owner's bank accounts, and today's exchange rates. */
export async function giftSetup(ownerId: string): Promise<GiftSetup> {
  if (!ID.test(ownerId)) return { blocked: "We couldn’t find this person." };
  const session = await requireSession();
  if (!session) return { signedOut: true };
  if (!isVerified(session.user)) return { blocked: UNVERIFIED };
  try {
    const [accounts, rates] = await Promise.all([
      api<BankAccount[]>(`/users/${ownerId}/payout-accounts`, { token: session.token }),
      api<{ rates: Record<string, string> }>("/exchange-rates", { token: session.token }).catch(() => null),
    ]);
    return {
      accounts,
      rates: rates && Object.fromEntries(Object.entries(rates.rates).map(([code, rate]) => [code, Number(rate)])),
    };
  } catch (e) {
    return { blocked: message(e) };
  }
}

/** Ask someone with no bank details to add some. */
export async function askForBankDetails(ownerId: string): Promise<string | null> {
  if (!ID.test(ownerId)) return "We couldn’t find this person.";
  const session = await requireSession();
  if (!session) return SIGNED_OUT;
  if (!isVerified(session.user)) return UNVERIFIED;
  try {
    await api(`/users/${ownerId}/bank-details-request`, { method: "POST", token: session.token });
    return null;
  } catch (e) {
    return message(e);
  }
}

export type UploadTicket = { timestamp: number; signature: string; api_key: string; cloud_name: string };

/** Lets the browser upload a receipt straight to Cloudinary, as the app does. */
export async function receiptUpload(): Promise<UploadTicket | { error: string }> {
  const session = await requireSession();
  if (!session) return { error: SIGNED_OUT };
  if (!isVerified(session.user)) return { error: UNVERIFIED };
  try {
    return await api<UploadTicket>("/uploads/cloudinary-signature", { token: session.token });
  } catch (e) {
    return { error: message(e) };
  }
}

/** "I've sent it": tell the owner, who confirms when it arrives. */
export async function recordGift(input: {
  recipientId: string;
  wishlistId: string;
  wishId: string;
  payoutAccountId: string;
  amount: number;
  currency: string;
  message: string;
  proofUrl: string | null;
}): Promise<string | null> {
  const ids = [input.recipientId, input.wishlistId, input.wishId, input.payoutAccountId];
  if (!ids.every((id) => typeof id === "string" && ID.test(id))) return "Something went wrong. Please try again.";
  if (!isCurrency(input.currency) || !(input.amount > 0) || input.amount > 1_000_000_000) return "Enter an amount.";
  if (input.proofUrl !== null && !/^https:\/\/res\.cloudinary\.com\/[^\s]{1,900}$/.test(input.proofUrl)) {
    return "Couldn’t attach your receipt. Remove it and try again.";
  }
  const session = await requireSession();
  if (!session) return SIGNED_OUT;
  if (!isVerified(session.user)) return UNVERIFIED;
  const note = typeof input.message === "string" ? input.message.trim().slice(0, 500) : "";
  try {
    await api("/cash-gifts", {
      method: "POST",
      token: session.token,
      body: {
        recipient_id: input.recipientId,
        wishlist_id: input.wishlistId,
        wish_id: input.wishId,
        payout_account_id: input.payoutAccountId,
        amount: input.amount.toFixed(2),
        currency_code: input.currency,
        message: note || undefined,
        proof_url: input.proofUrl ?? undefined,
      },
    });
    return null;
  } catch (e) {
    return message(e);
  }
}
