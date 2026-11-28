"use client";

import { useEffect, useState } from "react";
import Icon from "../Icon";
import { useGetApp, type PickedWish } from "./GetApp";
import GiftDialog, { type GiftWish, type Recipient } from "./GiftDialog";
import styles from "./WishGrid.module.css";

export type WishCard = PickedWish & GiftWish & {
  usd: string | null;
  ngn: string | null;
  /** Fully funded by friends, or delivered: nothing left to pay. */
  gifted: boolean;
  /** A friend is buying it themselves: it can't be paid for right now. */
  reserved: boolean;
  progress: { label: string; funded: number; withPending: number } | null;
};

type Props = {
  wishes: WishCard[];
  /** Signed in: who gifts go to. Null when signed out (gifting asks them to sign up first). */
  recipient: Recipient | null;
  /** The visitor's own wishlist: nothing to pay. */
  own: boolean;
  /** Open this wish's gift form straight away (?gift=<id>, back from logging in). */
  giftOnLoad: string | null;
  loginHref: string;
};

const FIRST_SHOWN = 6;

export default function WishGrid({ wishes, recipient, own, giftOnLoad, loginHref }: Props) {
  const openGetApp = useGetApp();
  const [giving, setGiving] = useState<WishCard | null>(null);
  const [showAll, setShowAll] = useState(false);

  const gift = (wish: WishCard) => {
    if (recipient) setGiving(wish);
    else openGetApp({ mode: "gift", wish });
  };

  useEffect(() => {
    if (!giftOnLoad) return;
    // Once only: a reload shouldn't open it again.
    const url = new URL(window.location.href);
    url.searchParams.delete("gift");
    window.history.replaceState(window.history.state, "", url);
    const wish = wishes.find((w) => w.id === giftOnLoad);
    if (wish && !wish.gifted && !wish.reserved && !own) gift(wish);
    // Only when the page loads.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const shown = showAll ? wishes : wishes.slice(0, FIRST_SHOWN);
  const hidden = wishes.length - shown.length;

  return (
    <>
      <ul className={styles.grid}>
        {shown.map((wish) => (
          <li key={wish.id} className={styles.card}>
            <div className={`${styles.art} ${wish.tone}`}>
              {wish.image ? <img src={wish.image} alt="" loading="lazy" /> : <Icon name="bag" />}
              <span className={wish.gifted || wish.reserved ? styles.gifted : styles.available}>
                {wish.gifted
                  ? "Fully funded"
                  : wish.reserved
                    ? "Reserved"
                    : wish.progress
                      ? "Friends chipping in"
                      : "Available"}
              </span>
            </div>
            <h3 className={styles.name}>{wish.title}</h3>
            <p className={styles.price}>
              {wish.usd ? (
                <>
                  <span className={styles.usd}>{wish.usd}</span>
                  {wish.ngn && <span className={styles.ngn}>{wish.ngn}</span>}
                </>
              ) : (
                <span className={styles.ngn}>No price set</span>
              )}
            </p>
            {wish.progress && (
              <div className={styles.progress}>
                <div className={styles.track} role="progressbar" aria-label={wish.progress.label}
                  aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(wish.progress.funded * 100)}>
                  <i className={styles.pending} style={{ width: `${wish.progress.withPending * 100}%` }} />
                  <i className={styles.funded} style={{ width: `${wish.progress.funded * 100}%` }} />
                </div>
                <span>{wish.progress.label}</span>
              </div>
            )}
            {wish.gifted ? (
              <span className={`${styles.action} ${styles.done}`}>
                <Icon name="checkCircle" />
                Fully funded
              </span>
            ) : wish.reserved ? (
              <span className={`${styles.action} ${styles.done}`}>
                <Icon name="lock" />
                {own ? "Reserved by a friend" : "Someone is getting this"}
              </span>
            ) : own ? (
              <span className={`${styles.action} ${styles.done}`}>Your wish</span>
            ) : (
              <button className={styles.action} type="button" aria-haspopup="dialog" onClick={() => gift(wish)}>
                <Icon name="gift" />
                Pay or chip in
              </button>
            )}
          </li>
        ))}
      </ul>
      {hidden > 0 && (
        <div className={styles.more}>
          <button type="button" onClick={() => setShowAll(true)}>
            Show {hidden} more {hidden === 1 ? "wish" : "wishes"}
          </button>
        </div>
      )}
      {recipient && (
        <GiftDialog recipient={recipient} wish={giving} loginHref={loginHref} onClose={() => setGiving(null)} />
      )}
    </>
  );
}
