"use client";

import { useState } from "react";
import Icon from "../Icon";
import { GetAppButton, type PickedWish } from "./GetApp";
import styles from "./WishGrid.module.css";

export type WishCard = PickedWish & {
  id: string;
  usd: string | null;
  ngn: string | null;
  gifted: boolean;
};

const FIRST_SHOWN = 6;

export default function WishGrid({ wishes }: { wishes: WishCard[] }) {
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? wishes : wishes.slice(0, FIRST_SHOWN);
  const hidden = wishes.length - shown.length;

  return (
    <>
      <ul className={styles.grid}>
        {shown.map((wish) => (
          <li key={wish.id} className={styles.card}>
            <div className={`${styles.art} ${wish.tone}`}>
              {wish.image ? <img src={wish.image} alt="" loading="lazy" /> : <Icon name="bag" />}
              <span className={wish.gifted ? styles.gifted : styles.available}>
                {wish.gifted ? "Gifted" : "Available"}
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
                <span className={styles.ngn}>Price coming soon</span>
              )}
            </p>
            {wish.gifted ? (
              <span className={`${styles.action} ${styles.done}`}>
                <Icon name="checkCircle" />
                Gifted
              </span>
            ) : (
              <GetAppButton className={styles.action} wish={wish}>
                <Icon name="lock" />
                Gift this
              </GetAppButton>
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
    </>
  );
}
