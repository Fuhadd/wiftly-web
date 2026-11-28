"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import { reserveWish } from "@/lib/actions/reserve";
import Icon from "../Icon";
import styles from "./ReserveDialog.module.css";

export type ReserveWish = { id: string; title: string; image: string | null; tone: string };

type Props = {
  /** The share token, so the page refreshes after reserving. */
  token: string;
  first: string;
  /** "Held until 28 Dec" or "Held for 10 days". */
  hold: string;
  wish: ReserveWish | null;
  onClose: () => void;
};

/** "Buy it yourself": reserve the wish so nobody else gets it, as in the app. */
export default function ReserveDialog({ token, first, hold, wish, onClose }: Props) {
  const router = useRouter();
  const ref = useRef<HTMLDialogElement>(null);
  const switchId = useId();
  const [showName, setShowName] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    const dialog = ref.current;
    if (wish && dialog && !dialog.open) {
      setShowName(false);
      setError(null);
      dialog.showModal();
    }
  }, [wish]);

  const close = () => ref.current?.close();

  const reserve = () => {
    if (!wish) return;
    setError(null);
    startTransition(async () => {
      const failed = await reserveWish(token, wish.id, showName);
      if (failed) return setError(failed.error);
      close();
      router.refresh();
    });
  };

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="reserve-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget && !pending) close();
      }}
    >
      {wish && (
        <div className={styles.body}>
          <span className={styles.handle} aria-hidden="true" />
          <button className={styles.close} type="button" aria-label="Close" onClick={close} disabled={pending}>
            <Icon name="close" />
          </button>
          <span className={styles.mark}>
            <Icon name="bag" />
          </span>
          <h2 className={styles.title} id="reserve-title">Reserve this gift?</h2>
          <p className={styles.text}>
            It shows as reserved to everyone else, so nobody else buys it. You can cancel any time.
          </p>

          <div className={styles.wish}>
            <span className={`${styles.art} ${wish.tone}`}>
              {wish.image ? <img src={wish.image} alt="" /> : <Icon name="bag" />}
            </span>
            <span>
              <strong className={styles.wishTitle}>{wish.title}</strong>
              <span className={styles.hold}>
                <Icon name="calendar" />
                {hold}
              </span>
            </span>
          </div>

          <label className={styles.switchRow} htmlFor={switchId}>
            <span>
              <strong>Show {first} it’s me</strong>
              <span className={styles.small}>Otherwise {first} only sees that a friend reserved it.</span>
            </span>
            <input id={switchId} className={styles.switch} type="checkbox" role="switch" checked={showName}
              onChange={(e) => setShowName(e.target.checked)} />
          </label>

          {error && (
            <p className={styles.error} role="alert">
              <Icon name="info" />
              {error}
            </p>
          )}

          <button className={styles.primary} type="button" onClick={reserve} disabled={pending}>
            {pending ? "Reserving…" : "Reserve"}
          </button>
          <button className={styles.secondary} type="button" onClick={close} disabled={pending}>
            Not now
          </button>
        </div>
      )}
    </dialog>
  );
}
