"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { cancelReservation, extendReservation, markBought, type ReserveResult } from "@/lib/actions/reserve";
import Icon from "../Icon";
import { useGetApp, type PickedWish } from "./GetApp";
import GiftDialog, { type GiftWish, type Recipient } from "./GiftDialog";
import ReserveDialog from "./ReserveDialog";
import styles from "./WishGrid.module.css";

export type WishCard = PickedWish & GiftWish & {
  usd: string | null;
  ngn: string | null;
  /** Fully funded by friends, or delivered: nothing left to pay. */
  gifted: boolean;
  /** A friend is buying it themselves: it can't be paid for right now. */
  reserved: boolean;
  /** The signed-in visitor is the one buying it. */
  reservedByMe: boolean;
  /** "28 Dec": when the visitor's own hold ends. */
  reservedUntil: string | null;
  /** The visitor's 10-day hold is near its end and can be kept once more. */
  canExtend: boolean;
  /** Friends have put money towards it, so it can only be chipped in on. */
  moneyIn: boolean;
  progress: { label: string; funded: number; withPending: number } | null;
};

type Props = {
  wishes: WishCard[];
  /** "string's wishes". */
  heading: string;
  /** The share token: reservations refresh this page. */
  token: string;
  first: string;
  /** "Held until 28 Dec" or "Held for 10 days", for the reserve dialog. */
  hold: string;
  /** Signed in: who gifts go to. Null when signed out (gifting asks them to sign up first). */
  recipient: Recipient | null;
  /** The visitor's own wishlist: nothing to pay. */
  own: boolean;
  /** Open this wish's gift form straight away (?gift=<id>, back from logging in). */
  giftOnLoad: string | null;
  loginHref: string;
  /** Where Reserve goes when they can't reserve yet (sign up, or confirm their email). */
  reserveHref: string;
};

type Filter = "all" | "available";

const FIRST_SHOWN = 8;

function status(wish: WishCard) {
  if (wish.gifted) return { label: "Gifted", tone: styles.chipGifted };
  if (wish.reservedByMe) return { label: "Reserved by you", tone: styles.chipMine };
  if (wish.reserved) return { label: "Reserved", tone: styles.chipReserved };
  if (wish.moneyIn) return { label: "Part funded", tone: styles.chipPart };
  return { label: "Available", tone: styles.chipAvailable };
}

export default function WishGrid(props: Props) {
  const { wishes, heading, token, first, hold, recipient, own, giftOnLoad, loginHref, reserveHref } = props;
  const router = useRouter();
  const openGetApp = useGetApp();
  const [giving, setGiving] = useState<WishCard | null>(null);
  const [reserving, setReserving] = useState<WishCard | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [showAll, setShowAll] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [, startTransition] = useTransition();

  const gift = (wish: WishCard) => {
    if (recipient) setGiving(wish);
    else openGetApp({ mode: "gift", wish });
  };

  const reserve = (wish: WishCard) => {
    if (recipient) setReserving(wish);
    else router.push(reserveHref);
  };

  /** "I've bought it", "Keep it reserved" or "Cancel reservation" on the visitor's own hold. */
  const act = (wish: WishCard, run: (token: string, id: string) => Promise<ReserveResult>, confirmText?: string) => {
    if (confirmText && !window.confirm(confirmText)) return;
    setBusy(wish.id);
    setErrors((e) => ({ ...e, [wish.id]: "" }));
    startTransition(async () => {
      const failed = await run(token, wish.id);
      setBusy(null);
      if (failed) setErrors((e) => ({ ...e, [wish.id]: failed.error }));
      else router.refresh();
    });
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

  const available = wishes.filter((w) => !w.gifted && !w.reserved);
  const listed = filter === "available" ? available : wishes;
  const shown = showAll ? listed : listed.slice(0, FIRST_SHOWN);
  const hidden = listed.length - shown.length;

  return (
    <>
      <div className={styles.head}>
        <h2 className={styles.heading} id="wishes-title">{heading}</h2>
        {wishes.length > 0 && (
          <div className={styles.filters} role="group" aria-label="Show">
            <button type="button" className={filter === "all" ? styles.on : undefined} aria-pressed={filter === "all"}
              onClick={() => setFilter("all")}>
              All <span>{wishes.length}</span>
            </button>
            <button type="button" className={filter === "available" ? styles.on : undefined}
              aria-pressed={filter === "available"} onClick={() => setFilter("available")}>
              Available <span>{available.length}</span>
            </button>
          </div>
        )}
      </div>

      {wishes.length === 0 ? (
        <p className={styles.empty}>{first} hasn’t added any wishes yet. Check back soon.</p>
      ) : listed.length === 0 ? (
        <p className={styles.empty}>Everything on this list is reserved or gifted. Check back soon.</p>
      ) : (
        <ul className={styles.grid}>
          {shown.map((wish) => {
            const chip = status(wish);
            const working = busy === wish.id;
            return (
              <li key={wish.id} className={styles.card}>
                <div className={`${styles.art} ${wish.tone}`}>
                  {wish.image ? <img src={wish.image} alt="" loading="lazy" /> : <Icon name="bag" />}
                  <span className={`${styles.chip} ${styles.onArt} ${chip.tone}`}>{chip.label}</span>
                </div>
                <div className={styles.info}>
                  <span className={`${styles.chip} ${styles.inline} ${chip.tone}`}>{chip.label}</span>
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
                  {wish.progress && !wish.reserved && (
                    <div className={styles.progress}>
                      <div className={styles.track} role="progressbar" aria-label={wish.progress.label}
                        aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(wish.progress.funded * 100)}>
                        <i className={styles.pending} style={{ width: `${wish.progress.withPending * 100}%` }} />
                        <i className={styles.funded} style={{ width: `${wish.progress.funded * 100}%` }} />
                      </div>
                      <span>{wish.progress.label}</span>
                    </div>
                  )}
                </div>

                <div className={styles.actions}>
                  {wish.gifted ? (
                    <span className={styles.done}>
                      <Icon name="checkCircle" />
                      Already gifted
                    </span>
                  ) : own ? (
                    <span className={styles.done}>
                      {wish.reserved && <Icon name="lock" />}
                      {wish.reserved ? "Reserved by a friend" : "Your wish"}
                    </span>
                  ) : wish.reservedByMe ? (
                    <div className={styles.mine}>
                      <p className={styles.mineNote}>
                        <Icon name="bag" />
                        <span>
                          <strong>You reserved this</strong>
                          {wish.reservedUntil ? ` · until ${wish.reservedUntil}` : ""}
                        </span>
                      </p>
                      <button className={styles.primary} type="button" disabled={working}
                        onClick={() => act(wish, markBought, `Mark ${wish.title} as bought? ${first}’s wish will show as granted.`)}>
                        I’ve bought it
                      </button>
                      {wish.canExtend && (
                        <button className={styles.soft} type="button" disabled={working}
                          onClick={() => act(wish, extendReservation)}>
                          Keep it reserved
                        </button>
                      )}
                      <button className={styles.textButton} type="button" disabled={working}
                        onClick={() => act(wish, cancelReservation, `Cancel your reservation? ${wish.title} goes back to available for everyone.`)}>
                        Cancel reservation
                      </button>
                      {errors[wish.id] && <p className={styles.error} role="alert">{errors[wish.id]}</p>}
                    </div>
                  ) : wish.reserved ? (
                    <span className={styles.done}>
                      <Icon name="lock" />
                      Someone is getting this
                    </span>
                  ) : wish.moneyIn ? (
                    <button className={`${styles.primary} ${styles.wide}`} type="button" aria-haspopup="dialog"
                      onClick={() => gift(wish)}>
                      Chip in
                    </button>
                  ) : (
                    <div className={styles.pair}>
                      <button className={styles.primary} type="button" aria-haspopup="dialog" onClick={() => gift(wish)}>
                        Pay or chip in
                      </button>
                      <button className={styles.soft} type="button" aria-haspopup="dialog" onClick={() => reserve(wish)}>
                        Reserve
                      </button>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {hidden > 0 && (
        <div className={styles.more}>
          <button type="button" onClick={() => setShowAll(true)}>
            Show {hidden} more {hidden === 1 ? "wish" : "wishes"}
          </button>
        </div>
      )}
      {recipient && (
        <>
          <GiftDialog recipient={recipient} wish={giving} loginHref={loginHref} onClose={() => setGiving(null)} />
          <ReserveDialog token={token} first={first} hold={hold} wish={reserving} onClose={() => setReserving(null)} />
        </>
      )}
    </>
  );
}
