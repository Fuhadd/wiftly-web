"use client";

import { useId, useState, type InputHTMLAttributes } from "react";
import Icon, { type IconName } from "../Icon";
import styles from "./Form.module.css";

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; icon: IconName; error?: string };

/** A labelled, pill-shaped text field with an icon. */
export function Field({ label, icon, error, type, ...input }: Props) {
  const id = useId();
  const [shown, setShown] = useState(false);
  const password = type === "password";
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>{label}</label>
      <div className={`${styles.box} ${error ? styles.invalid : ""}`}>
        <Icon name={icon} />
        <input
          id={id}
          className={styles.input}
          type={password && shown ? "text" : type}
          placeholder={label}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          {...input}
        />
        {password && (
          <button
            className={styles.eye}
            type="button"
            aria-label={shown ? "Hide password" : "Show password"}
            aria-pressed={shown}
            onClick={() => setShown(!shown)}
          >
            <Icon name={shown ? "eyeOff" : "eye"} />
          </button>
        )}
      </div>
      {error && <p className={styles.fieldError} id={`${id}-error`}>{error}</p>}
    </div>
  );
}

/** "Gifting Sarah something?" above the form, when they came from a wishlist. */
export function GiftBanner({ first, text }: { first: string; text: string }) {
  return (
    <div className={styles.banner}>
      <span className={styles.bannerMark}>
        <Icon name="gift" />
      </span>
      <p>
        <strong>Gifting {first} something?</strong> {text}
      </p>
    </div>
  );
}

export function FormError({ error }: { error: string | null }) {
  return error ? <p className={styles.error} role="alert">{error}</p> : null;
}
