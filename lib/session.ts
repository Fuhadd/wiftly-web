import { cookies } from "next/headers";
import { cache } from "react";
import { api, ApiError } from "./api";

/**
 * Signing in on the website. The API's tokens live in httpOnly cookies, so
 * scripts on the page never see them; only this server sends them on.
 */
const ACCESS = "wiftly_at";
const REFRESH = "wiftly_rt";
const REFRESH_DAYS = 60; // the API's refresh_token_expire_days

export type Tokens = { access_token: string; refresh_token: string };

export type Me = {
  id: string;
  username: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  /** False until they enter the code emailed at sign-up. Older API: missing. */
  email_verified?: boolean;
};

export type Session = { user: Me; token: string };

export async function saveTokens(tokens: Tokens) {
  const jar = await cookies();
  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: REFRESH_DAYS * 86_400,
  };
  jar.set(ACCESS, tokens.access_token, options);
  jar.set(REFRESH, tokens.refresh_token, options);
}

export async function clearTokens() {
  const jar = await cookies();
  jar.delete(ACCESS);
  jar.delete(REFRESH);
}

/** Seconds since 1970 when a JWT stops working, without checking it (the API does). */
function expiresAt(jwt: string) {
  try {
    const payload = JSON.parse(Buffer.from(jwt.split(".")[1], "base64url").toString());
    return typeof payload.exp === "number" ? payload.exp : 0;
  } catch {
    return 0;
  }
}

async function load(): Promise<{ session: Session; refreshed: Tokens | null } | null> {
  const jar = await cookies();
  let token = jar.get(ACCESS)?.value;
  const refresh = jar.get(REFRESH)?.value;
  let refreshed: Tokens | null = null;

  // A minute's margin, so it doesn't expire on the way to the API.
  if ((!token || expiresAt(token) < Date.now() / 1000 + 60) && refresh) {
    try {
      refreshed = await api<Tokens>("/auth/refresh", { method: "POST", body: { refresh_token: refresh } });
      token = refreshed.access_token;
    } catch {
      return null; // Signed out elsewhere, or the password changed.
    }
  }
  if (!token) return null;
  try {
    const user = await api<Me>("/users/me", { token });
    return { session: { user, token }, refreshed };
  } catch (e) {
    if (e instanceof ApiError && (e.status === 401 || e.status === 403)) return null;
    throw e;
  }
}

/**
 * Who's signed in, for pages. Pages can't set cookies, so a refreshed token
 * is used for this request only; the next action saves it.
 */
export const getSession = cache(async (): Promise<Session | null> => (await load())?.session ?? null);

/** Who's signed in, for Server Functions: saves a refreshed token. */
export async function requireSession(): Promise<Session | null> {
  const loaded = await load();
  if (loaded?.refreshed) await saveTokens(loaded.refreshed);
  return loaded?.session ?? null;
}

/** Whether they've confirmed their email (accounts from before count as yes). */
export function isVerified(user: Me) {
  return user.email_verified !== false;
}

export function displayName(user: { username: string; full_name: string | null }) {
  return user.full_name?.trim() || user.username;
}
