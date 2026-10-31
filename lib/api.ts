import { headers } from "next/headers";

/**
 * The Wiftly API, called from this website's server (never the browser).
 * Set WIFTLY_API_URL to the API's address, including /api/v1, e.g.
 * https://api.wiftly.app/api/v1, and WIFTLY_WEB_SECRET to the API's
 * WEB_PROXY_SECRET so its rate limits count each visitor separately.
 */
export const API_URL = process.env.WIFTLY_API_URL ?? "http://localhost:8000/api/v1";

/** The API said no. `message` is fit to show the visitor. */
export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

type Options = { method?: "GET" | "POST"; body?: unknown; token?: string };

/** The visitor's IP, as Vercel (or any proxy in front of us) reports it. */
async function visitorIp() {
  try {
    const h = await headers();
    return h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  } catch {
    return null; // Not answering a request (e.g. building the share image).
  }
}

export async function api<T>(path: string, { method = "GET", body, token }: Options = {}): Promise<T> {
  const h: Record<string, string> = { Accept: "application/json" };
  if (body !== undefined) h["Content-Type"] = "application/json";
  if (token) h.Authorization = `Bearer ${token}`;
  const secret = process.env.WIFTLY_WEB_SECRET;
  const ip = await visitorIp();
  if (secret && ip) {
    h["X-Wiftly-Web-Secret"] = secret;
    h["X-Wiftly-Client-IP"] = ip;
  }

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: h,
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (res.status === 204) return undefined as T;
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(res.status, messageOf(data, res.status));
  return data as T;
}

/** FastAPI's `detail`: a sentence, or a list of form errors. */
function messageOf(data: unknown, status: number) {
  const detail = (data as { detail?: unknown } | null)?.detail;
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail) && typeof detail[0]?.msg === "string") {
    return detail[0].msg.replace(/^Value error, /, "");
  }
  if (status === 429) return "Too many tries. Wait a minute and try again.";
  return "Something went wrong. Please try again.";
}
