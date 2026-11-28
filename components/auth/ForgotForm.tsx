"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { resetPassword, sendResetCode } from "@/lib/actions/auth";
import { withNext } from "@/lib/next-path";
import { PASSWORD_HINT } from "@/lib/password";
import { Field, FormError } from "./Fields";
import styles from "./Form.module.css";

/** Forgot password: an emailed 6-digit code, then a new password. Signs you in. */
export default function ForgotForm({ next }: { next: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  return (
    <>
      <h1 className={styles.title}>{sent ? "Check your email" : "Forgot password?"}</h1>
      <p className={styles.sub}>
        {sent
          ? `If there’s an account for ${email}, we’ve sent it a 6-digit code. Enter it below with a new password.`
          : "Enter your email and we’ll send you a code to reset your password."}
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setError(null);
          const form = new FormData(e.currentTarget);
          startTransition(async () => {
            if (!sent) {
              const failed = await sendResetCode(email);
              if (failed) setError(failed.error);
              else setSent(true);
              return;
            }
            const failed = await resetPassword(email, String(form.get("code")), String(form.get("password")));
            if (failed) setError(failed.error);
            else router.replace(next);
          });
        }}
      >
        <div className={styles.fields}>
          {sent ? (
            <>
              <Field key="code" label="Code" icon="mail" name="code" inputMode="numeric" autoComplete="one-time-code"
                pattern="[0-9]{6}" maxLength={6} required />
              <Field key="password" label="New password" icon="lock" name="password" type="password"
                autoComplete="new-password" minLength={8} required />
              <p className={styles.hint}>{PASSWORD_HINT}</p>
            </>
          ) : (
            <Field label="Email" icon="mail" type="email" autoComplete="email" required
              value={email} onChange={(e) => setEmail(e.target.value)} />
          )}
        </div>
        <FormError error={error} />
        <button className={styles.submit} type="submit" disabled={pending}>
          {pending ? "One moment…" : sent ? "Reset password" : "Send code"}
        </button>
      </form>
      <p className={styles.switch}>
        Remembered it? <Link href={withNext("/login", next)}>Log in</Link>
      </p>
    </>
  );
}
