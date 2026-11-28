"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { changeEmail, logOut, resendCode, verifyEmail } from "@/lib/actions/auth";
import Icon from "../Icon";
import { Field, FormError } from "./Fields";
import styles from "./Form.module.css";

const LENGTH = 6;
const WAIT = 60; // seconds between codes, as the API allows

/** "Check your email": six boxes for the code, resend, change the address, log out. */
export default function VerifyForm({ email: startEmail, next }: { email: string; next: string }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState(startEmail);
  const [code, setCode] = useState("");
  const [wrong, setWrong] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [wait, setWait] = useState(WAIT); // a code went out at sign-up
  const [changing, setChanging] = useState(false);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    if (wait <= 0) return;
    const timer = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  const verify = (value: string) => {
    if (value.length !== LENGTH || pending) return;
    setError(null);
    startTransition(async () => {
      const failed = await verifyEmail(value);
      if (!failed) return router.replace(next);
      if (failed.error.startsWith("That code")) setWrong(true);
      else setError(failed.error);
    });
  };

  const type = (raw: string) => {
    const value = raw.replace(/\D/g, "").slice(0, LENGTH);
    setCode(value);
    setWrong(false);
    setSent(false);
    if (value.length === LENGTH) verify(value);
  };

  const newCodeSent = () => {
    setCode("");
    setWrong(false);
    setSent(true);
    setWait(WAIT);
    input.current?.focus();
  };

  const resend = () =>
    startTransition(async () => {
      setError(null);
      const failed = await resendCode();
      if (failed) setError(failed.error);
      else newCodeSent();
    });

  const mm = `${Math.floor(wait / 60)}:${String(wait % 60).padStart(2, "0")}`;

  return (
    <>
      <span className={styles.done}>
        <Icon name="mail" />
      </span>
      <h1 className={styles.title}>Check your email</h1>
      <p className={styles.sub}>
        We sent a 6-digit code to <strong>{email}</strong>
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          verify(code);
        }}
      >
        <label className={styles.codeBoxes} data-state={pending ? "checking" : wrong ? "wrong" : "normal"}>
          <span className="sr-only">6-digit code</span>
          <input
            ref={input}
            className={styles.codeInput}
            value={code}
            onChange={(e) => type(e.target.value)}
            onFocus={() => wrong && type("")}
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]*"
            maxLength={LENGTH}
            autoFocus
            disabled={pending}
            aria-invalid={wrong || undefined}
          />
          {Array.from({ length: LENGTH }, (_, i) => (
            <span
              key={i}
              className={styles.codeBox}
              data-filled={i < code.length || undefined}
              data-next={i === code.length || undefined}
              aria-hidden="true"
            >
              {code[i] ?? ""}
            </span>
          ))}
        </label>
        {wrong && (
          <p className={styles.codeWrong} role="alert">
            <Icon name="info" /> That code is wrong or has expired
          </p>
        )}
        {sent && !wrong && (
          <p className={styles.codeSent} role="status">
            <Icon name="check" /> Code sent
          </p>
        )}
        <FormError error={error} />
        <button className={styles.submit} type="submit" disabled={pending || code.length !== LENGTH || wrong}>
          {pending ? "Checking your code…" : "Verify"}
        </button>
      </form>

      <p className={styles.switch}>
        {wait > 0 ? (
          <>Resend in <strong>{mm}</strong></>
        ) : (
          <button className={styles.linkButton} type="button" onClick={resend} disabled={pending}>
            Resend code
          </button>
        )}
      </p>

      {changing ? (
        <form
          className={styles.changeEmail}
          onSubmit={(e) => {
            e.preventDefault();
            const value = String(new FormData(e.currentTarget).get("email"));
            startTransition(async () => {
              setError(null);
              const result = await changeEmail(value);
              if ("error" in result) return setError(result.error);
              setEmail(result.email);
              setChanging(false);
              newCodeSent();
            });
          }}
        >
          <Field label="Email" icon="mail" name="email" type="email" autoComplete="email" required
            defaultValue={email} />
          <button className={`${styles.submit} ${styles.outline}`} type="submit" disabled={pending}>
            Send new code
          </button>
        </form>
      ) : (
        <p className={styles.legal}>
          Wrong email?{" "}
          <button className={styles.linkButton} type="button" onClick={() => setChanging(true)}>
            Change it
          </button>
        </p>
      )}

      <form action={async () => { await logOut(); router.replace("/login"); }}>
        <button className={`${styles.linkButton} ${styles.logOut}`} type="submit">
          Log out
        </button>
      </form>
    </>
  );
}
