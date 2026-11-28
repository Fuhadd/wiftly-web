"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { logIn } from "@/lib/actions/auth";
import { withNext } from "@/lib/next-path";
import { Field, FormError, GiftBanner } from "./Fields";
import styles from "./Form.module.css";

type Props = { next: string; gifting: { first: string; title: string } | null };

export default function LoginForm({ next, gifting }: Props) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  return (
    <>
      {gifting && (
        <GiftBanner first={gifting.first} text={`Log in and we’ll take you back to ${gifting.title}.`} />
      )}
      <h1 className={styles.title}>Log in</h1>
      <p className={styles.sub}>Welcome back.</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          startTransition(async () => {
            const result = await logIn(String(form.get("email")), String(form.get("password")));
            if ("error" in result) setError(result.error);
            else router.replace(result.verify ? withNext("/verify", next) : next);
          });
        }}
      >
        <div className={styles.fields}>
          <Field label="Email" icon="mail" name="email" type="email" autoComplete="email" required />
          <Field label="Password" icon="lock" name="password" type="password" autoComplete="current-password" required />
          <Link className={styles.forgot} href={withNext("/forgot-password", next)}>Forgot password?</Link>
        </div>
        <FormError error={error} />
        <button className={styles.submit} type="submit" disabled={pending}>
          {pending ? "Logging in…" : "Log in"}
        </button>
      </form>
      <p className={styles.switch}>
        Don’t have an account? <Link href={withNext("/register", next)}>Register</Link>
      </p>
    </>
  );
}
