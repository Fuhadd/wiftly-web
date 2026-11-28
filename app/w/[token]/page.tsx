import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import Brand from "@/components/Brand";
import Icon from "@/components/Icon";
import { GetAppButton, GetAppProvider } from "@/components/wishlist/GetApp";
import WishGrid, { type WishCard } from "@/components/wishlist/WishGrid";
import { logOut } from "@/lib/actions/auth";
import { withNext } from "@/lib/next-path";
import { displayName, getSession, isVerified } from "@/lib/session";
import { site } from "@/lib/site";
import {
  appUrl, daysUntil, firstName, getSharedWishlist, hasMoneyIn, holdLabel, initials, isGifted, isReserved,
  isReservedByMe, occasionDay, occasionLabel, ownerName, remainingOf, shareUrl, shortDate, wishPrice, wishProgress,
} from "@/lib/wishlist";
import styles from "./page.module.css";

type Props = { params: Promise<{ token: string }>; searchParams: Promise<{ gift?: string | string[] }> };

const tones = ["tone-violet", "tone-amber", "tone-green", "tone-pink", "tone-indigo", "tone-yellow"];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // A failure here skips this page's error screen, so the page reports it instead.
  const wishlist = await getSharedWishlist((await params).token).catch(() => undefined);
  if (wishlist === undefined) return { title: "Shared wishlist", robots: { index: false } };
  if (!wishlist) return { title: "Wishlist not found", robots: { index: false } };
  const count = wishlist.wishes.length;
  const date = occasionLabel(wishlist.occasion_date);
  const description = [`${count} ${count === 1 ? "wish" : "wishes"}`, date].filter(Boolean).join(" · ");
  return {
    title: wishlist.title,
    description: `${description}. See what ${firstName(wishlist)} wants and gift them something on Wiftly.`,
    // Shared lists are for the people they're sent to, not search engines.
    robots: { index: false },
    openGraph: { title: wishlist.title, description, url: shareUrl(wishlist.share_token), siteName: "Wiftly" },
    twitter: { card: "summary_large_image" },
  };
}

export default async function SharedWishlistPage({ params, searchParams }: Props) {
  const { token } = await params;
  const { gift } = await searchParams;
  // Signed in first, so the list can say which reservation is the visitor's.
  const session = await getSession().catch(() => null); // The API's having a moment: show the list signed out.
  const wishlist = await getSharedWishlist(token, session?.token);
  if (!wishlist) notFound();

  const name = ownerName(wishlist);
  const first = firstName(wishlist);
  const day = occasionDay(wishlist.occasion_date);
  const days = daysUntil(wishlist.occasion_date);
  const count = wishlist.wishes.length;
  const reservedCount = wishlist.wishes.filter(isReserved).length;
  const path = `/w/${token}`;
  const own = session?.user.id === wishlist.owner.id;
  // Signed up but hasn't entered the emailed code: they can look, not gift.
  const unverified = session !== null && !isVerified(session.user);
  const recipient = session && !own && !unverified ? {
    id: wishlist.owner.id,
    name,
    first,
    initials: initials(name),
    avatar: wishlist.owner.avatar_url,
    wishlistId: wishlist.id,
  } : null;
  const qrSvg = await QRCode.toString(shareUrl(token), { type: "svg", margin: 0, color: { dark: "#1A1A1A", light: "#FFFFFF" } });

  const wishes: WishCard[] = wishlist.wishes.map((wish, i) => {
    const price = wishPrice(wish, wishlist.ngn_per_usd);
    const mine = isReservedByMe(wish);
    return {
      id: wish.id,
      title: wish.title,
      image: wish.image_url,
      tone: tones[i % tones.length],
      usd: price?.usd ?? null,
      ngn: price?.ngn ?? null,
      price: price ? [price.usd, price.ngn].filter(Boolean).join(" · ") : null,
      gifted: isGifted(wish),
      reserved: isReserved(wish),
      reservedByMe: mine,
      reservedUntil: mine && wish.reservation ? shortDate(wish.reservation.expires_at) : null,
      canExtend: mine && Boolean(wish.reservation?.can_extend),
      moneyIn: hasMoneyIn(wish),
      progress: wishProgress(wish),
      remainingUsd: remainingOf(wish),
    };
  });

  const occasion = wishlist.title;
  const countdown = days === null ? null : days === 0 ? `${occasion} is today!` : `${occasion} is in ${days} ${days === 1 ? "day" : "days"}.`;
  const reportHref = `mailto:${site.supportEmail}?subject=${encodeURIComponent(`Report wishlist ${token}`)}`;

  const steps = (
    <ol className={styles.steps}>
      <li>
        <span>1</span>
        <div>
          <strong>Pick a wish</strong>
          Pay it in full, chip in, or reserve it and buy it yourself.
        </div>
      </li>
      <li>
        <span>2</span>
        <div>
          <strong>Send it straight to {first}</strong>
          You pay from your own bank. Wiftly never holds the money.
        </div>
      </li>
      <li>
        <span>3</span>
        <div>
          <strong>{first} confirms</strong>
          Once it arrives, the wish is marked as granted.
        </div>
      </li>
    </ol>
  );

  return (
    <GetAppProvider firstName={first} shareUrl={shareUrl(token)} appUrl={appUrl(token)} path={path} qrSvg={qrSvg}>
      <header className={styles.hero}>
        <div className={styles.ring} aria-hidden="true" />
        <div className="wrap">
          <nav className={styles.nav} aria-label="Main">
            <Brand />
            <div className={styles.navLinks}>
              {session ? (
                <form action={logOut}>
                  <button className={styles.login} type="submit">Log out</button>
                </form>
              ) : (
                <Link className={styles.login} href={withNext("/login", path)}>Log in</Link>
              )}
              <GetAppButton className={styles.pill}>Get the app</GetAppButton>
            </div>
          </nav>

          <div className={styles.heroGrid}>
            <div>
              <span className={`badge badge--yellow ${styles.badge}`}>
                <Icon name="link" />
                Shared wishlist
              </span>
              <div className={styles.owner}>
                <span className={styles.avatar}>
                  {wishlist.owner.avatar_url ? <img src={wishlist.owner.avatar_url} alt="" /> : initials(name)}
                </span>
                <div>
                  <h1 className={styles.title}>{wishlist.title}</h1>
                  <p className={styles.by}>A wishlist by {name}</p>
                </div>
              </div>
              <div className={styles.chips}>
                {day && (
                  <span className={`${styles.chip} ${styles.chipYellow}`}>
                    <Icon name="calendar" />
                    {day}
                  </span>
                )}
                <span className={styles.chip}>
                  {count} {count === 1 ? "wish" : "wishes"}
                </span>
                {reservedCount > 0 && <span className={styles.chip}>{reservedCount} reserved</span>}
              </div>
              {countdown && (
                <div className={styles.daysBanner}>
                  <span className={styles.daysSmall}>
                    <strong>{days}</strong>
                    {days === 1 ? "day" : "days"}
                  </span>
                  <p>{countdown} Pick something from {first}’s list.</p>
                </div>
              )}
            </div>
            {days !== null && (
              <div className={styles.daysCircle} aria-label={countdown ?? undefined}>
                <strong>{days}</strong>
                <span>{days === 0 ? "today!" : days === 1 ? "day to go" : "days to go"}</span>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <div className={`wrap ${styles.layout}`}>
          <section className={styles.list} aria-labelledby="wishes-title">
            <WishGrid
              wishes={wishes}
              heading={`${first}’s wishes`}
              token={token}
              first={first}
              hold={holdLabel(wishlist.occasion_date)}
              recipient={recipient}
              own={own}
              giftOnLoad={typeof gift === "string" ? gift : null}
              loginHref={withNext(unverified ? "/verify" : "/login", path)}
              reserveHref={withNext(unverified ? "/verify" : "/register", path)}
            />
          </section>

          <aside className={styles.side} aria-labelledby="gift-title">
            <span className={styles.giftMark}>
              <Icon name="gift" />
            </span>
            {own ? (
              <>
                <h2 className={styles.sideTitle} id="gift-title">This is your wishlist</h2>
                <p className={styles.sideText}>
                  Share this link with friends so they can gift you. Add and edit wishes in the app.
                </p>
                <GetAppButton className={`${styles.full} ${styles.primary}`} mode="open">Open in the app</GetAppButton>
              </>
            ) : unverified ? (
              <>
                <h2 className={styles.sideTitle} id="gift-title">Confirm your email</h2>
                <p className={styles.sideText}>
                  Enter the 6-digit code we emailed you, then you can gift {first} from this list.
                </p>
                <Link className={`${styles.full} ${styles.primary}`} href={withNext("/verify", path)}>
                  Enter my code
                </Link>
              </>
            ) : session ? (
              <>
                <h2 className={styles.sideTitle} id="gift-title">Gift {first} something</h2>
                <p className={styles.sideText}>Pick one of {first}’s wishes to pay for it, chip in or reserve it.</p>
                <hr className={styles.rule} />
                {steps}
                <div className={styles.signedIn}>
                  <Icon name="person" />
                  <span>Logged in as {displayName(session.user)}</span>
                  <form action={logOut}>
                    <button className={styles.textButton} type="submit">Log out</button>
                  </form>
                </div>
              </>
            ) : (
              <>
                <h2 className={styles.sideTitle} id="gift-title">Want to gift {first} something?</h2>
                <p className={styles.sideText}>
                  Create a free account to pay for a wish, chip in or reserve one. No app needed.
                </p>
                <Link className={`${styles.full} ${styles.primary}`} href={withNext("/register", path)}>
                  Create account
                </Link>
                <Link className={`${styles.full} ${styles.soft}`} href={withNext("/login", path)}>
                  I already have an account
                </Link>
                <p className={styles.back}>We will bring you back to this wishlist after you sign in.</p>
                <hr className={styles.rule} />
                {steps}
              </>
            )}
          </aside>
        </div>

        <section className={styles.cta} aria-labelledby="cta-title">
          <div className={styles.ctaRing} aria-hidden="true" />
          <div className="wrap">
            <h2 className={styles.ctaTitle} id="cta-title">Make your own wishlist</h2>
            <p className={styles.ctaText}>Share it with friends and get gifts you will love.</p>
            <GetAppButton className={styles.ctaButton}>Get Wiftly, it is free</GetAppButton>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`wrap ${styles.footerRow}`}>
          <p>Wiftly, the wishlist your friends can gift from.</p>
          <nav aria-label="Legal">
            <Link href={site.links.privacy}>Privacy</Link>
            <span aria-hidden="true">·</span>
            <Link href={site.links.terms}>Terms</Link>
            <span aria-hidden="true">·</span>
            <a href={reportHref}>Report this wishlist</a>
          </nav>
        </div>
      </footer>

      {!session && !own && (
        <>
          <div className={styles.barSpace} aria-hidden="true" />
          <div className={styles.stickyBar}>
            <span>
              <strong>Gift {first} something</strong>
              Pay, chip in or reserve
            </span>
            <Link className={styles.barButton} href={withNext("/register", path)}>Create account</Link>
          </div>
        </>
      )}
    </GetAppProvider>
  );
}
