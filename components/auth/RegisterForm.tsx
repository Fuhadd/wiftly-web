"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState, useTransition } from "react";
import { checkSignUp, signUp } from "@/lib/actions/auth";
import { withNext } from "@/lib/next-path";
import { PASSWORD_HINT, passwordProblem } from "@/lib/password";
import { site } from "@/lib/site";
import Icon from "../Icon";
import AuthShell from "./AuthShell";
import { Field, FormError, GiftBanner } from "./Fields";
import styles from "./Form.module.css";

type Props = { next: string; gifting: { first: string; title: string } | null };
type Problems = { email?: string; username?: string; password?: string };

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October",
  "November", "December"];

/** Sign up in two steps, as in the app: account details, then birthday. */
export default function RegisterForm({ next, gifting }: Props) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [details, setDetails] = useState({ username: "", email: "", password: "" });
  const [problems, setProblems] = useState<Problems>({});
  const [birthday, setBirthday] = useState({ day: "1", month: "1", year: "2000" });
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const ids = { day: useId(), month: useId(), year: useId() };

  const edit = (field: keyof typeof details) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setDetails({ ...details, [field]: e.target.value });
    if (problems[field]) setProblems({ ...problems, [field]: undefined });
  };

  const toStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const weak = passwordProblem(details.password);
    startTransition(async () => {
      const found = await checkSignUp(details.email, details.username, details.password);
      if (found.error) return setError(found.error);
      const all = { ...found, password: found.password ?? weak ?? undefined };
      setProblems(all);
      if (!all.email && !all.username && !all.password) setStep(2);
    });
  };

  const create = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const pad = (n: string) => n.padStart(2, "0");
    startTransition(async () => {
      const failed = await signUp({ ...details, birthday: `${birthday.year}-${pad(birthday.month)}-${pad(birthday.day)}` });
      if (failed) setError(failed.error);
      // Confirm the emailed code first, then the welcome page.
      else router.replace(withNext("/verify", withNext("/welcome", next)));
    });
  };

  if (step === 2) {
    return (
      <AuthShell
        title="When’s your"
        highlight="birthday?"
        text="One last step and you’re in."
        top={
          <>
            <button className={styles.backButton} type="button" aria-label="Back" onClick={() => setStep(1)}>
              <Icon name="back" />
            </button>
            <span className={styles.step}>Step 2 of 2</span>
          </>
        }
      >
        <h1 className={styles.title}>Your birthday</h1>
        <p className={styles.sub}>Friends get a reminder, so they never miss it.</p>
        <form onSubmit={create}>
          <div className={styles.dob}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor={ids.day}>Day</label>
              <div className={styles.box}>
                <input id={ids.day} className={styles.input} inputMode="numeric" autoComplete="bday-day" required
                  pattern="[0-9]{1,2}" maxLength={2} value={birthday.day}
                  onChange={(e) => setBirthday({ ...birthday, day: e.target.value.replace(/\D/g, "") })} />
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor={ids.month}>Month</label>
              <div className={styles.box}>
                <select id={ids.month} className={styles.input} autoComplete="bday-month" value={birthday.month}
                  onChange={(e) => setBirthday({ ...birthday, month: e.target.value })}>
                  {months.map((name, i) => <option key={name} value={i + 1}>{name}</option>)}
                </select>
                <Icon name="chevronDown" />
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor={ids.year}>Year</label>
              <div className={styles.box}>
                <input id={ids.year} className={styles.input} inputMode="numeric" autoComplete="bday-year" required
                  pattern="[0-9]{4}" maxLength={4} value={birthday.year}
                  onChange={(e) => setBirthday({ ...birthday, year: e.target.value.replace(/\D/g, "") })} />
              </div>
            </div>
          </div>
          <FormError error={error} />
          <button className={styles.submit} type="submit" disabled={pending}>
            {pending ? "Creating your account…" : "Create account"}
          </button>
        </form>
        <p className={styles.legal}>
          By creating an account you agree to our <Link href={site.links.terms}>Terms</Link> and{" "}
          <Link href={site.links.privacy}>Privacy Policy</Link>.
        </p>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Start your"
      highlight="journey"
      text="Make a wishlist, share it with friends, and get gifts you’ll love."
      top={<span className={styles.step}>Step 1 of 2</span>}
    >
      {gifting && (
        <GiftBanner first={gifting.first} text={`Create an account to gift them from ${gifting.title}. No app needed.`} />
      )}
      <h1 className={styles.title}>Create your account</h1>
      <p className={styles.sub}>It only takes a minute.</p>
      <form onSubmit={toStep2} noValidate>
        <div className={styles.fields}>
          <Field label="Username" icon="person" autoComplete="username" required maxLength={100}
            value={details.username} onChange={edit("username")} error={problems.username} />
          <Field label="Email" icon="mail" type="email" autoComplete="email" required
            value={details.email} onChange={edit("email")} error={problems.email} />
          <Field label="Password" icon="lock" type="password" autoComplete="new-password" required
            value={details.password} onChange={edit("password")}
            error={problems.password && `${problems.password} ${PASSWORD_HINT}`} />
          {!problems.password && <p className={styles.hint}>{PASSWORD_HINT}</p>}
        </div>
        <FormError error={error} />
        <button className={styles.submit} type="submit" disabled={pending}>
          {pending ? "Checking…" : "Continue"}
        </button>
      </form>
      <p className={styles.switch}>
        Already have an account? <Link href={withNext("/login", next)}>Login</Link>
      </p>
    </AuthShell>
  );
}
