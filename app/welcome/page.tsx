import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import QRCode from "qrcode";
import AuthShell from "@/components/auth/AuthShell";
import styles from "@/components/auth/Form.module.css";
import Icon from "@/components/Icon";
import { safeNext, withNext } from "@/lib/next-path";
import { displayName, getSession, isVerified } from "@/lib/session";
import { appStoreLive, site } from "@/lib/site";
import { shareUrl, wishlistFromNext } from "@/lib/wishlist";

export const metadata: Metadata = { title: "Welcome", robots: { index: false } };

type Props = { searchParams: Promise<{ next?: string | string[] }> };

/** After signing up: back to the wishlist they're gifting from, and the app for the rest. */
export default async function WelcomePage({ searchParams }: Props) {
  const next = safeNext((await searchParams).next);
  const session = await getSession().catch(() => null);
  if (!session) redirect(withNext("/login", next));
  if (!isVerified(session.user)) redirect(withNext("/verify", withNext("/welcome", next)));
  const gifting = await wishlistFromNext(next);
  const first = displayName(session.user).split(/\s+/)[0];
  const qrSvg = await QRCode.toString(gifting ? shareUrl(gifting.token) : "https://wiftly.app", {
    type: "svg",
    margin: 0,
    color: { dark: "#1A1A1A", light: "#FFFFFF" },
  });

  return (
    <AuthShell title="You’re" highlight="in!" text="Your Wiftly account is ready.">
      <span className={styles.done}>
        <Icon name="check" />
      </span>
      <h1 className={styles.title}>Welcome, {first}!</h1>
      <p className={styles.sub}>
        {gifting
          ? `Your account is ready. Head back to send ${gifting.first} a gift, or get the app to make your own wishlist.`
          : "Your account is ready. Get the app to make your own wishlist and send surprises."}
      </p>
      <div className={styles.app}>
        <div className={styles.qr} dangerouslySetInnerHTML={{ __html: qrSvg }} />
        <div className={styles.appText}>
          <strong>Scan to get the app</strong>
          {appStoreLive ? (
            <a className="btn btn--dark" href={site.app.appStore}>App Store</a>
          ) : (
            <span className="btn btn--dark" aria-disabled="true" style={{ opacity: 0.55, cursor: "default" }}>
              App Store · soon
            </span>
          )}
          <a className="btn btn--dark" href={site.app.googlePlay}>Google Play</a>
        </div>
      </div>
      <Link className={`${styles.submit} ${styles.outline}`} href={next}>
        {gifting ? `Back to ${gifting.title}` : "Go to the homepage"}
      </Link>
    </AuthShell>
  );
}
