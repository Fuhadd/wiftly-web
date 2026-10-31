"use client";

import Brand from "@/components/Brand";
import styles from "./page.module.css";

/** The Wiftly API couldn't be reached (down, slow, or WIFTLY_API_URL not set). */
export default function WishlistError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  console.error(error);
  return (
    <header className={`${styles.hero} ${styles.missing}`}>
      <div className={styles.ring} aria-hidden="true" />
      <div className="wrap">
        <nav className={styles.nav} aria-label="Main">
          <Brand />
        </nav>
        <div className={styles.missingBody}>
          <h1 className={styles.title}>We couldn’t load this wishlist</h1>
          <p className={styles.by}>Something went wrong on our side. Give it a moment and try again.</p>
          <div className={styles.ctaActions}>
            <button className="btn btn--yellow" type="button" onClick={reset}>
              Try again
            </button>
            <a className="btn btn--ghost" href="/">
              About Wiftly
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
