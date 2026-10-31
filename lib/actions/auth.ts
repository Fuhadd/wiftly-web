"use server";

import { api, ApiError } from "../api";
import { passwordProblem } from "../password";
import { clearTokens, saveTokens, type Tokens } from "../session";

/** Same rules as the app's sign-up form. */
const MIN_AGE = 13;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type Failure = { error: string };

function failure(e: unknown, fallback = "Something went wrong. Please try again."): Failure {
  if (e instanceof ApiError) return { error: e.message };
  console.error(e);
  return { error: fallback };
}

function text(value: unknown, max = 320) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function logIn(email: string, password: string): Promise<Failure | null> {
  if (!EMAIL.test(text(email)) || typeof password !== "string" || !password) {
    return { error: "Enter your email and password." };
  }
  try {
    await saveTokens(await api<Tokens>("/auth/login", { method: "POST", body: { email: text(email), password } }));
    return null;
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) return { error: "That email and password don’t match." };
    return failure(e);
  }
}

/** Step 1 of signing up: what's wrong with each field, if anything. */
export async function checkSignUp(
  email: string,
  username: string,
  password: string,
): Promise<{ email?: string; username?: string; password?: string; error?: string }> {
  const problems: { email?: string; username?: string; password?: string } = {};
  if (text(username, 100).length < 2) problems.username = "Use at least 2 characters.";
  if (!EMAIL.test(text(email))) problems.email = "Enter a valid email.";
  const weak = passwordProblem(typeof password === "string" ? password : "");
  if (weak) problems.password = weak;
  if (problems.email || problems.username) return problems;
  try {
    const free = await api<{ email_available: boolean; username_available: boolean }>(
      `/auth/availability?${new URLSearchParams({ email: text(email), username: text(username, 100) })}`,
    );
    if (!free.username_available) problems.username = "That username is taken.";
    if (!free.email_available) problems.email = "There’s already an account with this email. Log in instead.";
    return problems;
  } catch (e) {
    return failure(e);
  }
}

/** Step 2: create the account (signed in straight away). `birthday` is YYYY-MM-DD. */
export async function signUp(input: {
  email: string;
  username: string;
  password: string;
  birthday: string;
}): Promise<Failure | null> {
  const problems = await checkSignUp(input.email, input.username, input.password);
  const first = problems.error ?? problems.username ?? problems.email ?? problems.password;
  if (first) return { error: first };

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text(input.birthday));
  const born = match && new Date(Date.UTC(+match[1], +match[2] - 1, +match[3]));
  if (!match || !born || born.getUTCDate() !== +match[3]) return { error: "Enter a real date." };
  const now = new Date();
  const cutoff = Date.UTC(now.getUTCFullYear() - MIN_AGE, now.getUTCMonth(), now.getUTCDate());
  if (born.getTime() > cutoff) return { error: `You need to be at least ${MIN_AGE} to use Wiftly.` };

  try {
    const tokens = await api<Tokens>("/auth/register", {
      method: "POST",
      body: {
        email: text(input.email),
        username: text(input.username, 100),
        password: input.password,
        date_of_birth: match[0],
      },
    });
    await saveTokens(tokens);
    return null;
  } catch (e) {
    return failure(e);
  }
}

export async function logOut() {
  await clearTokens();
}

/** Emails a 6-digit code if there's an account. Answers the same either way. */
export async function sendResetCode(email: string): Promise<Failure | null> {
  if (!EMAIL.test(text(email))) return { error: "Enter a valid email." };
  try {
    await api("/auth/forgot-password", { method: "POST", body: { email: text(email) } });
    return null;
  } catch (e) {
    return failure(e);
  }
}

export async function resetPassword(email: string, code: string, password: string): Promise<Failure | null> {
  if (!/^\d{6}$/.test(text(code))) return { error: "Enter the 6-digit code from the email." };
  const weak = passwordProblem(typeof password === "string" ? password : "");
  if (weak) return { error: weak };
  try {
    const tokens = await api<Tokens>("/auth/reset-password", {
      method: "POST",
      body: { email: text(email), code: text(code), new_password: password },
    });
    await saveTokens(tokens);
    return null;
  } catch (e) {
    return failure(e);
  }
}
