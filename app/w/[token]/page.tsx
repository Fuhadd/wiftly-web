import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import Brand from "@/components/Brand";
import Confetti from "@/components/Confetti";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import { GetAppButton, GetAppProvider } from "@/components/wishlist/GetApp";
import WishGrid, { type WishCard } from "@/components/wishlist/WishGrid";
import { logOut } from "@/lib/actions/auth";
import { withNext } from "@/lib/next-path";
import { displayName, getSession, isVerified } from "@/lib/session";
import {
  appUrl, firstName, getSharedWishlist, initials, isGifted, isReserved, occasionLabel, ownerName, remainingOf,
  shareUrl,
  wishPrice, wishProgress,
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
  const [wishlist, session] = await Promise.all([
    getSharedWishlist(token),
    getSession().catch(() => null), // The API's having a moment: show the list signed out.
  ]);
  if (!wishlist) notFound();

  const name = ownerName(wishlist);
  const first = firstName(wishlist);
  const date = occasionLabel(wishlist.occasion_date);
  const count = wishlist.wishes.length;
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
      progress: wishProgress(wish),
      remainingUsd: remainingOf(wish),
    };
  });

  const logOutForm = (
    <form action={logOut}>
      <button className={styles.login} type="submit">Log out</button>
    </form>
  );

  return (
    <GetAppProvider firstName={first} shareUrl={shareUrl(token)} appUrl={appUrl(token)} path={path} qrSvg={qrSvg}>
      <header className={styles.hero}>
        <Confetti kind="dot" x="48%" y="18%" color="#FACC15" hideOnSmall />
        <Confetti kind="plus" x="60%" y="88%" color="#FFFFFF" hideOnSmall />
        <Confetti kind="wave" x="38%" y="76%" color="#FACC15" hideOnSmall />
        <div className={styles.ring} aria-hidden="true" />
        <div className="wrap">
          <nav className={styles.nav} aria-label="Main">
            <Brand />
            <div className={styles.navLinks}>
              {session ? logOutForm : <Link className={styles.login} href={withNext("/login", path)}>Log in</Link>}
              <GetAppButton className={styles.pill}>Get the app</GetAppButton>
            </div>
          </nav>

          <div className={styles.heroGrid}>
            <div>
              <span className="badge badge--yellow">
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
                {date && (
                  <span className="badge badge--yellow">
                    <Icon name="calendar" />
                    {date}
                  </span>
                )}
                <span className={`badge ${styles.glass}`}>
                  {count} {count === 1 ? "wish" : "wishes"}
                </span>
              </div>
            </div>

            <aside className={styles.giftCard} aria-labelledby="gift-title">
              <span className={styles.giftMark}>
                <Icon name="gift" />
              </span>
              {own ? (
                <>
                  <h2 className={styles.giftTitle} id="gift-title">This is your wishlist</h2>
                  <p className={styles.giftText}>
                    Share this link with friends so they can gift you. Add and edit wishes in the app.
                  </p>
                  <GetAppButton className={`btn btn--indigo ${styles.full}`} mode="open">
                    Open in the app
                  </GetAppButton>
                </>
              ) : unverified ? (
                <>
                  <h2 className={styles.giftTitle} id="gift-title">Confirm your email</h2>
                  <p className={styles.giftText}>
                    Enter the 6-digit code we emailed you, then you can gift {first} from this list.
                  </p>
                  <Link className={`btn btn--indigo ${styles.full}`} href={withNext("/verify", path)}>
                    Enter my code
                  </Link>
                </>
              ) : session ? (
                <>
                  <h2 className={styles.giftTitle} id="gift-title">Gift {first} something</h2>
                  <p className={styles.giftText}>
                    Pick one of {first}’s wishes below to pay for it or chip in. You pay {first} straight from your
                    bank; Wiftly never holds the money.
                  </p>
                  <a className={`btn btn--indigo ${styles.full}`} href="#wishes-title">
                    Choose a gift
                    <Icon name="arrow" />
                  </a>
                  <div className={styles.note}>
                    <Icon name="person" />
                    <span>Logged in as {displayName(session.user)}</span>
                    <form action={logOut}>
                      <button className={styles.textButton} type="submit">Log out</button>
                    </form>
                  </div>
                </>
              ) : (
                <>
                  <h2 className={styles.giftTitle} id="gift-title">Want to gift {first} something?</h2>
                  <p className={styles.giftText}>
                    Create a free account to pay for one of {first}’s wishes or chip in with friends. No app needed:
                    you pay {first} straight from your bank, and Wiftly never holds the money.
                  </p>
                  <Link className={`btn btn--indigo ${styles.full}`} href={withNext("/register", path)}>
                    Create account
                  </Link>
                  <Link className={`btn ${styles.outline} ${styles.full}`} href={withNext("/login", path)}>
                    I already have an account
                  </Link>
                  <p className={styles.note}>
                    <Icon name="sync" />
                    We’ll bring you back to this wishlist after you sign in.
                  </p>
                </>
              )}
            </aside>
          </div>
        </div>
      </header>

      <main>
        <section className={`band ${styles.wishes}`} aria-labelledby="wishes-title">
          <div className="wrap">
            <div className={styles.wishesHead}>
              <h2 className={styles.wishesTitle} id="wishes-title">{first}’s wishes</h2>
              <span className="badge badge--indigo">
                {count} {count === 1 ? "wish" : "wishes"}
              </span>
            </div>
            {count > 0 ? (
              <WishGrid
                wishes={wishes}
                recipient={recipient}
                own={own}
                giftOnLoad={typeof gift === "string" ? gift : null}
                loginHref={withNext(unverified ? "/verify" : "/login", path)}
              />
            ) : (
              <p className={styles.empty}>{first} hasn’t added any wishes yet. Check back soon.</p>
            )}
          </div>
        </section>

        <section className={`band ${styles.cta}`} aria-labelledby="cta-title">
          <Confetti kind="dot" x="14%" y="24%" color="#FACC15" />
          <Confetti kind="plus" x="86%" y="22%" color="#FFFFFF" hideOnSmall />
          <div className={styles.ctaRing} aria-hidden="true" />
          <div className="wrap">
            <h2 className={styles.ctaTitle} id="cta-title">Make your own wishlist</h2>
            <p className={styles.ctaText}>Share it with friends and get gifts you’ll love.</p>
            <div className={styles.ctaActions}>
              <GetAppButton className="btn btn--yellow">
                Get the app
                <Icon name="arrow" />
              </GetAppButton>
              <GetAppButton className="btn btn--ghost" mode="open">Open the app</GetAppButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <div className={styles.barSpace} aria-hidden="true" />

      <div className={styles.stickyBar}>
        {own ? (
          <>
            <span>
              <strong>Your wishlist</strong>
              Add and edit wishes in the app
            </span>
            <GetAppButton className="btn btn--indigo" mode="open">Open the app</GetAppButton>
          </>
        ) : (
          <>
            <span>
              <strong>Gift {first} something</strong>
              Pay or chip in by bank transfer
            </span>
            {session ? (
              <a className="btn btn--indigo" href="#wishes-title">Choose a gift</a>
            ) : (
              <Link className="btn btn--indigo" href={withNext("/register", path)}>Create account</Link>
            )}
          </>
        )}
      </div>
    </GetAppProvider>
  );
}
